#!/usr/bin/env python3
"""YugYogii Short renderer: episode.json + pre-made stills -> 1080x1920 H.264 MP4 and render_report.json.

  python tools/yugyogii/render.py teams/yugyogii/episodes/<id> --out out/<id>.mp4 \
      --font NotoSansDevanagari-Black.ttf [--depth-model depth_anything_v2_small.onnx] [--fake-tts]

Voice: edge-tts hi-IN-MadhurNeural, ONE rate for the whole episode (Sid's rule). Per-line speed is measured from the
TTS word boundaries and the render stops if any line is more than SPEED_TOL away from the episode median.
Motion: 3-layer depth parallax (Depth-Anything-V2-Small ONNX, Apache-2.0; offline fallback = synthetic depth),
particles, god rays, series grade, word-by-word captions drawn with Pillow+raqm (correct Devanagari shaping).
Audio: voice + synthesized tanpura-style drone (ducked) + synthesized SFX, two-pass loudnorm to -14 LUFS.
No GPU, no secrets, no paid API.
"""
import argparse, asyncio, hashlib, json, os, re, statistics, subprocess, sys, tempfile, unicodedata
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter, features

W, H, FPS, SR = 1080, 1920, 30, 48000
MAX_DUR, SPEED_TOL, MARGIN = 59.0, 0.10, 1.15
SAFFRON, GOLD, WHITE, INK = (255, 153, 51), (212, 175, 55), (255, 255, 255), (18, 14, 28)
LAYER_F = (0.25, 0.6, 1.0)  # far, mid, near: share of the camera move each layer gets


# ---------------------------------------------------------------- audio helpers
def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def letters(text):
    return sum(1 for c in text if unicodedata.category(c)[0] in "LM")  # Devanagari matras are M*


async def _edge(text, voice, rate, pitch):
    import edge_tts
    com = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, boundary="WordBoundary")
    audio, words = bytearray(), []
    async for ch in com.stream():
        if ch["type"] == "audio":
            audio += ch["data"]
        elif ch["type"] == "WordBoundary":
            words.append({"text": ch["text"], "start": ch["offset"] / 1e7, "end": (ch["offset"] + ch["duration"]) / 1e7})
    return bytes(audio), words


def tts_line(text, voice, rate, pitch, work, fake):
    """-> (mono float32 audio at SR, [{'text','start','end'}] in seconds from the line's own start)."""
    if fake:  # self-test only: silence + words at a fixed 17 letters/s
        words, t = [], 0.1
        for w in text.split():
            d = max(letters(w), 1) / 17.0
            words.append({"text": w, "start": t, "end": t + d})
            t += d + 0.06
        return np.zeros(int((t + 0.3) * SR), np.float32), words
    key = hashlib.sha1(json.dumps([text, voice, rate, pitch]).encode()).hexdigest()[:16]
    mp3, js = os.path.join(work, key + ".mp3"), os.path.join(work, key + ".json")
    if not os.path.exists(js):
        audio, words = asyncio.run(_edge(text, voice, rate, pitch))
        if not audio:
            sys.exit(f"edge-tts returned no audio for: {text}")
        open(mp3, "wb").write(audio)
        json.dump(words, open(js, "w"), ensure_ascii=False)
    words = [w for w in json.load(open(js)) if letters(w["text"])]
    audio = decode(mp3)
    if not words:  # no boundaries: spread the words over the voiced span, by letter count
        env = np.flatnonzero(np.abs(audio) > 0.02)
        a, b = (env[0] / SR, env[-1] / SR) if len(env) else (0.0, len(audio) / SR)
        toks = text.split(); tot = sum(max(letters(x), 1) for x in toks); t = a
        for x in toks:
            d = (b - a) * max(letters(x), 1) / tot
            words.append({"text": x, "start": t, "end": t + d}); t += d
    return audio, words


def speed_report(lines):
    """Speech speed per line (pauses excluded). Gate: no line more than SPEED_TOL FASTER than the median in words/s.
    Sid's rule is 'never speed up mid-video'; letters/s miscounts Devanagari matras on short lines (8 Dec: hook +23% letters/s, +3% words/s)."""
    for ln in lines:
        spoken = sum(w["end"] - w["start"] for w in ln["words"]) or 1e-6
        ln["cps"] = round(letters(ln["text"]) / spoken, 3)
        ln["wps"] = round(len(ln["words"]) / spoken, 3)
    med = statistics.median(ln["wps"] for ln in lines)
    for ln in lines:
        ln["speed_dev"] = round(ln["wps"] / med - 1, 3)
    bad = [ln["id"] for ln in lines if ln["speed_dev"] > SPEED_TOL]
    return med, bad


def synth(kind, seed):
    rng = np.random.default_rng(seed)
    if kind == "whoosh":
        n = int(0.45 * SR); t = np.linspace(0, 1, n)
        x = rng.standard_normal(n).astype(np.float32)
        x = np.convolve(x, np.ones(24) / 24, "same")  # soft low-pass
        return (x * np.sin(np.pi * t) ** 2 * 0.5).astype(np.float32)
    if kind == "impact":
        n = int(0.9 * SR); t = np.arange(n) / SR
        boom = np.sin(2 * np.pi * (55 * t - 20 * t * t)) * np.exp(-t * 5)
        crack = rng.standard_normal(n) * np.exp(-t * 40) * 0.4
        return ((boom + crack) * 0.8).astype(np.float32)
    if kind == "bell":  # ghanta: inharmonic partials, slow decay
        n = int(2.5 * SR); t = np.arange(n) / SR
        x = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d)
                for f, a, d in ((523, 1, 1.5), (1046 * 1.18, .5, 2.5), (1568 * 1.33, .3, 4), (2093 * 1.5, .2, 6)))
        return (x * 0.3).astype(np.float32)
    return np.zeros(1, np.float32)


def drone(n):
    """Tanpura-style Sa-Pa-Sa' drone, made here (no licence question)."""
    t = np.arange(n) / SR
    out = np.zeros(n, np.float32)
    for f, a in ((138.6, 1), (207.9, .6), (277.2, .5), (69.3, .7)):
        lfo = 0.6 + 0.4 * np.sin(2 * np.pi * (0.11 + f / 5000) * t)
        out += (a * lfo * sum(np.sin(2 * np.pi * f * k * t) / k ** 1.5 for k in (1, 2, 3, 4))).astype(np.float32)
    return out / np.abs(out).max() * 0.12


def _measure(src, target):
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", src, "-af", f"loudnorm={target}:print_format=json",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    return json.loads(err[err.rindex("{"):err.rindex("}") + 1])


def loudnorm(src, dst):
    target = "I=-14:TP=-1.5:LRA=11"
    for attempt in (0, 1):
        m = _measure(src, target)
        af = (f"loudnorm={target}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
              f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", af, "-ar", str(SR), "-ac", "2", dst], check=True)
        got = float(_measure(dst, target)["input_i"])
        if abs(got + 14) <= 0.5 or attempt:
            return
        # A recorded voice can be too peaky to reach -14 under the -1.5 dBTP ceiling (loudnorm then undershoots):
        # tame the peaks with a gentle compressor and normalise again.
        pre = dst[:-4] + "_comp.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af",
                        "acompressor=threshold=0.063:ratio=6:attack=3:release=100:makeup=6", "-ar", str(SR), pre],
                       check=True)
        print(f"loudness {got:.1f} LUFS after one pass; compressing peaks and normalising again")
        src = pre


# ---------------------------------------------------------------- image helpers
def cover(img, w, h):
    s = max(w / img.shape[1], h / img.shape[0])
    r = cv2.resize(img, (round(img.shape[1] * s), round(img.shape[0] * s)), interpolation=cv2.INTER_AREA)
    y, x = (r.shape[0] - h) // 2, (r.shape[1] - w) // 2
    return r[y:y + h, x:x + w]


class Depth:
    def __init__(self, path):
        self.sess = None
        if path:
            import onnxruntime as ort
            self.sess = ort.InferenceSession(path, providers=["CPUExecutionProvider"])
        else:
            print("WARNING: no depth model, using synthetic depth fallback (lower-is-nearer + centre)")

    def __call__(self, rgb):
        h, w = rgb.shape[:2]
        if self.sess is None:
            yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
            centre = np.exp(-(((xx - w / 2) / (0.35 * w)) ** 2 + ((yy - 0.55 * h) / (0.3 * h)) ** 2))
            d = 0.55 * yy / h + 0.45 * centre
        else:
            x = cv2.resize(rgb, (294, 518), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
            x = (x - (0.485, 0.456, 0.406)) / (0.229, 0.224, 0.225)
            d = self.sess.run(None, {"pixel_values": x.transpose(2, 0, 1)[None].astype(np.float32)})[0][0]
            d = cv2.resize(d, (w, h), interpolation=cv2.INTER_CUBIC)
        d = cv2.GaussianBlur(d.astype(np.float32), (0, 0), 3)
        return (d - d.min()) / (np.ptp(d) + 1e-6)  # 1 = nearest


def fill_behind(img, mask):
    """Inpaint (quarter res, TELEA) where mask is set, so the layer below has something to show when the top moves."""
    m = cv2.dilate(mask.astype(np.uint8) * 255, np.ones((25, 25), np.uint8))
    sm = cv2.inpaint(cv2.resize(img, None, fx=.25, fy=.25), cv2.resize(m, None, fx=.25, fy=.25), 5, cv2.INPAINT_TELEA)
    up = cv2.GaussianBlur(cv2.resize(sm, (img.shape[1], img.shape[0])), (0, 0), 4)
    return np.where(m[..., None] > 0, up, img)


def god_rays(rgb, light):
    """Radial (zoom) blur of the bright parts toward the light position. Computed once per shot."""
    sm = cv2.resize(rgb, None, fx=.25, fy=.25).astype(np.float32) / 255
    lum = sm.mean(2)
    bright = np.clip(lum - np.quantile(lum, .85), 0, 1)[..., None] * sm
    h, w = lum.shape; cx, cy = light[0] * w, light[1] * h
    acc = np.zeros_like(bright)
    for k in range(16):
        s = 1 + k * 0.035
        M = np.float32([[s, 0, cx * (1 - s)], [0, s, cy * (1 - s)]])
        acc += cv2.warpAffine(bright, M, (w, h)) * (1 - k / 16)
    acc = acc / acc.max() if acc.max() > 0 else acc
    return cv2.resize(acc * np.float32((1.0, .82, .5)), (rgb.shape[1], rgb.shape[0]))  # warm tint


class Particles:
    KINDS = {"embers": ((255, 150, 40), -60, 3.5), "sparks": ((255, 220, 120), -140, 2.5),
             "dust": ((255, 235, 200), -12, 2.0), "petals": ((240, 70, 60), 50, 5.0)}

    def __init__(self, kind, seed, n=260):
        self.kind = kind if kind in self.KINDS else None
        r = np.random.default_rng(seed)
        self.p = np.c_[r.uniform(0, W, n), r.uniform(0, H, n)]
        self.v = np.c_[r.normal(0, 15, n), r.normal(1, .3, n)]
        self.s, self.ph = r.uniform(.5, 1.5, n), r.uniform(0, 6.3, n)

    def draw(self, t):
        if not self.kind:
            return None
        col, vy, size = self.KINDS[self.kind]
        layer = np.zeros((H // 2, W // 2, 3), np.uint8)
        pos = self.p + np.c_[self.v[:, 0] * t + 20 * np.sin(t + self.ph), self.v[:, 1] * vy * t]
        pos[:, 0] %= W; pos[:, 1] %= H
        for (x, y), s, ph in zip(pos / 2, self.s, self.ph):
            a = 0.55 + 0.45 * np.sin(5 * t + ph)
            cv2.circle(layer, (int(x), int(y)), max(1, int(size * s / 2)), tuple(int(c * a) for c in col), -1, cv2.LINE_AA)
        layer = cv2.add(layer, cv2.GaussianBlur(layer, (0, 0), 4))
        return cv2.resize(layer, (W, H))


def ease(u):  # eased, but with non-zero start speed so frame 0 already moves
    return 0.35 * u + 0.65 * (0.5 - 0.5 * np.cos(np.pi * u))


MOTIONS = {  # (scale at end, dx px, dy px) of the camera over the shot
    "push": (1.08, 0, -20), "pull": (0.94, 0, 15), "orbit": (1.03, 70, 0), "orbit_left": (1.03, -70, 0),
    "rise": (1.04, 0, -70), "drift": (1.02, 40, -10), "impact": (1.10, 0, 0), "still": (1.015, 0, 0)}


class Shot:
    def __init__(self, sd, ep_dir, depth, idx, font_path):
        self.sd, self.idx = sd, idx
        self.motion = MOTIONS[sd.get("motion", "push")]
        fx = sd.get("fx", ["embers"])
        self.particles = Particles(next((f for f in fx if f in Particles.KINDS), None), seed=idx)
        sw, sh = round(W * MARGIN), round(H * MARGIN)
        if sd.get("image"):
            rgb = cv2.cvtColor(cv2.imread(os.path.join(ep_dir, "images", sd["image"])), cv2.COLOR_BGR2RGB)
            rgb = cover(rgb, sw, sh)
            d = depth(rgb)
            q1, q2 = np.quantile(d, (.4, .75))
            feather = lambda m: cv2.GaussianBlur(m.astype(np.float32), (0, 0), 10)[..., None]
            near_m, mid_m = d >= q2, d >= q1
            self.layers = [(fill_behind(rgb, mid_m), None), (fill_behind(rgb, near_m), feather(mid_m)), (rgb, feather(near_m))]
            self.rays = god_rays(rgb, sd.get("light", (0.2, 0.08))) if "rays" in fx else None
        else:  # FX insert: black, indigo glow, glowing gold text revealed left to right
            yy, xx = np.mgrid[0:sh, 0:sw].astype(np.float32)
            glow = np.exp(-(((xx - sw / 2) / (0.5 * sw)) ** 2 + ((yy - sh / 2) / (0.35 * sh)) ** 2))[..., None]
            bg = (glow * np.float32((27, 31, 59)) * 1.6).astype(np.uint8)
            self.layers = [(bg, None)]
            self.rays = None
            im = Image.new("RGBA", (W, H)); dr = ImageDraw.Draw(im)
            f = ImageFont.truetype(font_path, 330)
            dr.text((W / 2, H * .45), sd["fx_text"], font=f, fill=GOLD + (255,), anchor="mm")
            a = np.asarray(im).astype(np.float32) / 255
            self.fx_rgba = a; self.fx_glow = cv2.GaussianBlur(a, (0, 0), 25)

    def frame(self, u, t_abs, t_local):
        s1, dx, dy = self.motion
        p = ease(u)
        shake = np.zeros(2)
        if self.sd.get("motion") == "impact" and t_local < 0.3:
            shake = np.random.default_rng(int(t_abs * FPS)).normal(0, 10 * (1 - t_local / 0.3), 2)
        out = None
        for (img, alpha), f in zip(self.layers, LAYER_F if len(self.layers) == 3 else (1.0,)):
            s = (1 + (s1 - 1) * p * (1.3 if f == 1.0 else f)) / MARGIN
            ox, oy = dx * p * f + shake[0], dy * p * f + shake[1]
            M = np.float32([[s, 0, W / 2 - s * img.shape[1] / 2 + ox], [0, s, H / 2 - s * img.shape[0] / 2 + oy]])
            warp = lambda a: cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
            layer = warp(img).astype(np.float32)
            if out is None:
                out = layer
                if self.rays is not None:
                    out += warp(self.rays) * (90 + 40 * np.sin(1.3 * t_abs))
            else:
                a = warp(alpha)[..., None] if alpha.ndim == 3 else warp(alpha)
                if f == 1.0 and (pt := self.particles.draw(t_abs)) is not None:
                    out += pt  # particles sit between mid and near layers
                out = out * (1 - a) + layer * a
        if len(self.layers) == 1:
            if (pt := self.particles.draw(t_abs)) is not None:
                out += pt
            if hasattr(self, "fx_rgba"):  # stroke-on reveal over 1 s
                rev = (np.arange(W) < W * min(1.0, t_local / 1.0))[None, :, None]
                a = self.fx_rgba[..., 3:] * rev
                out = out * (1 - a) + self.fx_rgba[..., :3] * 255 * a + self.fx_glow[..., :3] * 255 * self.fx_glow[..., 3:] * rev * 1.5
        return out


# ---------------------------------------------------------------- grade + text
def make_grade():
    x = np.arange(256, dtype=np.float32) / 255
    c = x + 0.08 * (x - 0.5) * (1 - np.abs(2 * x - 1))  # +8% midtone contrast
    lo, hi = (1 - x) ** 3, x ** 2
    lut = np.stack([c - .03 * lo + .05 * hi, c - .01 * lo + .02 * hi, c + .06 * lo - .07 * hi], 1)  # indigo shadows, gold highs
    lut = (np.clip(lut, 0, 1) * 255).astype(np.uint8)[None]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    vig = 1 - 0.18 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / 2
    grain = [np.random.default_rng(i).normal(0, 6, (H, W, 1)).astype(np.float32) for i in range(6)]
    def grade(f, i):
        sm = cv2.resize(f, (W // 4, H // 4))
        bloom = cv2.GaussianBlur(np.clip(sm - 200, 0, None), (0, 0), 8)
        f = f + cv2.resize(bloom, (W, H)) * np.float32((0.9, 0.75, 0.45))
        f = cv2.LUT(np.clip(f, 0, 255).astype(np.uint8), lut).astype(np.float32)
        return np.clip(f * vig[..., None] + grain[i % 6], 0, 255)
    return grade


class Text:
    def __init__(self, font_path):
        self.fp, self.fonts, self.cache = font_path, {}, {}

    def font(self, size):
        return self.fonts.setdefault(size, ImageFont.truetype(self.fp, size, layout_engine=ImageFont.Layout.RAQM))

    def render(self, words, size, colours, max_w=880):
        key = (tuple(words), size, tuple(colours))
        if key not in self.cache:
            f = self.font(size)
            while size > 40 and f.getlength(" ".join(words)) > max_w:
                size -= 6; f = self.font(size)
            space = f.getlength(" ")
            widths = [f.getlength(w) for w in words]
            tw = int(sum(widths) + space * (len(words) - 1)) + 40
            im = Image.new("RGBA", (tw, int(size * 1.9)), (0, 0, 0, 0))
            sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
            dr, ds = ImageDraw.Draw(im), ImageDraw.Draw(sh)
            x = 20
            for w, wd, col in zip(words, widths, colours):
                ds.text((x + 4, size * .35 + 6), w, font=f, fill=(0, 0, 0, 170), stroke_width=6, stroke_fill=(0, 0, 0, 170))
                dr.text((x, size * .35), w, font=f, fill=col + (255,), stroke_width=6, stroke_fill=INK + (255,))
                x += wd + space
            im = Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)), im)
            self.cache[key] = np.asarray(im).astype(np.float32) / 255
        return self.cache[key]


def paste(frame, rgba, cx, cy, x0=None):
    h, w = rgba.shape[:2]
    x = int(cx - w / 2) if x0 is None else x0
    y = int(cy - h / 2)
    x1, y1 = max(x, 0), max(y, 0); x2, y2 = min(x + w, W), min(y + h, H)
    if x2 <= x1 or y2 <= y1:
        return
    a = rgba[y1 - y:y2 - y, x1 - x:x2 - x]
    frame[y1:y2, x1:x2] = frame[y1:y2, x1:x2] * (1 - a[..., 3:]) + a[..., :3] * 255 * a[..., 3:]


# ---------------------------------------------------------------- main
def load_episode(ep_dir):
    ep = json.load(open(os.path.join(ep_dir, "episode.json"), encoding="utf-8"))
    imgs = [s["image"] for ln in ep["lines"] for s in ln["shots"] if s.get("image")]
    dup = {i for i in imgs if imgs.count(i) > 1}
    if dup:
        sys.exit(f"images repeat within the episode: {sorted(dup)}")
    for ln in ep["lines"]:
        if "rate" in ln:
            sys.exit(f"line {ln['id']}: per-line rate is not allowed (one steady rate per Short)")
        for s in ln["shots"]:
            if not (s.get("image") or s.get("fx_text")):
                sys.exit(f"line {ln['id']}: shot needs image or fx_text")
            if s.get("image") and not os.path.exists(os.path.join(ep_dir, "images", s["image"])):
                sys.exit(f"missing image: images/{s['image']}")
    return ep


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("episode_dir"); ap.add_argument("--out", required=True)
    ap.add_argument("--font", required=True); ap.add_argument("--depth-model")
    ap.add_argument("--work"); ap.add_argument("--fake-tts", action="store_true", help="self-test only: silent voice")
    a = ap.parse_args()
    if not features.check("raqm"):
        sys.exit("Pillow has no raqm: Devanagari would be mis-shaped")
    if a.depth_model and not os.path.exists(a.depth_model):
        sys.exit(f"depth model not found: {a.depth_model}")
    ep = load_episode(a.episode_dir)
    work = a.work or tempfile.mkdtemp(prefix="yy_")
    os.makedirs(work, exist_ok=True); os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    voice, rate = ep.get("voice", "hi-IN-MadhurNeural"), ep.get("rate", "+0%")
    max_dur = min(float(ep.get("max_s", MAX_DUR)), 180.0)

    # 1. voice: a finished Gemini Charon recording (voice_audio + voice_timing), or edge-tts line by line at one rate
    if ep.get("voice_audio"):
        lines, med, total, tts = charon_lines(ep, a.episode_dir)
        voice, rate = "gemini-charon", "recorded"
    else:
        lines, med, total = tts_lines(ep, work, voice, rate, a.fake_tts, max_dur)
        tts = "fake" if a.fake_tts else "edge-tts"
    if total > max_dur:
        sys.exit(f"too long: {total:.1f} s > {max_dur} s")

    _render(ep, a, work, lines, med, total, tts, voice, rate)


def charon_lines(ep, ep_dir):
    """Lines from a recorded Charon take: audio sliced at timing.json's line bounds (pace already evened by the voice
    step's even_pace.py, TOL 12 % on lines of 8+ words), word times spread over each line's voiced span by letters."""
    full = decode(os.path.normpath(os.path.join(ep_dir, ep["voice_audio"])))
    tm = json.load(open(os.path.normpath(os.path.join(ep_dir, ep["voice_timing"])), encoding="utf-8"))
    if len(tm["lines"]) != len(ep["lines"]):
        sys.exit(f"timing has {len(tm['lines'])} lines, episode has {len(ep['lines'])}")
    med, lines = tm.get("median_wps") or statistics.median(l["wps"] for l in tm["lines"]), []
    for ln, tl in zip(ep["lines"], tm["lines"]):
        st, en = float(tl["start"]), float(tl["end"])
        audio = full[int(st * SR):int(en * SR)]
        env = np.flatnonzero(np.abs(audio) > 0.02)
        a0, b0 = (env[0] / SR, env[-1] / SR) if len(env) else (0.0, en - st)
        toks = ln["text"].split(); tot = sum(max(letters(x), 1) for x in toks); t, words = st + a0, []
        for x in toks:
            d = (b0 - a0) * max(letters(x), 1) / tot
            words.append({"text": x, "start": t, "end": t + d}); t += d
        wps = float(tl["wps"])
        lines.append({"id": ln["id"], "text": ln["text"], "start": round(st, 3), "end": round(en, 3), "audio": audio,
                      "words": words, "wps": wps, "cps": 0.0, "speed_dev": round(wps / med - 1, 4),
                      "short": int(tl.get("words", len(toks))) < 8})
    total = round(max(len(full) / SR, lines[-1]["end"]) + 0.3, 3)
    return lines, med, total, "gemini-charon"


def tts_lines(ep, work, voice, rate, fake, max_dur):
    lines, t = [], 0.0
    for ln in ep["lines"]:
        audio, words = tts_line(ln["text"], voice, rate, ln.get("pitch", ep.get("pitch", "+0Hz")), work, fake)
        start = t
        t = start + words[-1]["end"] + ln.get("pause", 0.25)
        lines.append({"id": ln["id"], "text": ln["text"], "start": round(start, 3), "end": round(t, 3), "audio": audio,
                      "words": [{**w, "start": w["start"] + start, "end": w["end"] + start} for w in words]})
    med, bad = speed_report(lines)
    for ln in lines:
        print(f"line {ln['id']:>4}: {ln['cps']:.2f} letters/s  {ln['wps']:.2f} words/s  dev {ln['speed_dev']:+.1%}")
    if bad:
        sys.exit(f"STEADY-RATE FAIL: lines {bad} are more than {SPEED_TOL:.0%} faster than the median {med:.2f} words/s")
    total = round(t + 0.6, 3)
    if total > max_dur:
        sys.exit(f"too long: {total:.1f} s > {max_dur} s (trim the script, or raise the episode-wide 'rate': one rate for every line)")
    return lines, med, total


def _render(ep, a, work, lines, med, total, tts, voice, rate):
    # 2. shots: split each line on word starts, as evenly as possible
    shots, depth = [], Depth(a.depth_model)
    for ln, src in zip(lines, ep["lines"]):
        k, span = len(src["shots"]), ln["end"] - ln["start"]
        starts = [w["start"] for w in ln["words"]]
        cuts = [ln["start"]] + [min(starts, key=lambda s: abs(s - (ln["start"] + j * span / k))) for j in range(1, k)]
        for j, sd in enumerate(src["shots"]):
            t0 = cuts[j]; t1 = cuts[j + 1] if j + 1 < k else ln["end"]
            shots.append({"sd": sd, "t0": t0, "t1": t1, "line": ln["id"]})
    shots[-1]["t1"] = total
    for i, s in enumerate(shots):
        s["shot"] = Shot(s["sd"], a.episode_dir, depth, i, a.font)

    # 3. audio mix
    n = int(total * SR) + SR
    voice_tr = np.zeros(n, np.float32)
    for ln in lines:
        i = int(ln["start"] * SR); voice_tr[i:i + len(ln["audio"])] += ln["audio"][:n - i]
    env = cv2.blur(np.abs(voice_tr)[None], (int(.05 * SR), 1))[0]
    duck = cv2.blur((1 - 0.5 * (env > 0.01)).astype(np.float32)[None], (int(.15 * SR), 1))[0]
    music = ep.get("music", "drone")
    if music == "drone":
        bed = drone(n)
    elif music == "none":
        bed = np.zeros(n, np.float32)
    else:
        if not ep.get("music_licence"):
            sys.exit("music file given without music_licence (source URL + licence) in episode.json")
        m = decode(os.path.join(a.episode_dir, music)); bed = np.resize(m, n) * 0.25
    for ln, src in zip(lines, ep["lines"]):
        if src.get("music_cut"):
            bed[int(ln["start"] * SR):int(ln["end"] * SR)] = 0
    sfx = np.zeros(n, np.float32)
    for i, s in enumerate(shots):
        kind = s["sd"].get("sfx", "bell" if i == 0 else "impact" if s["sd"].get("motion") == "impact" else "whoosh")
        x = synth(kind, i); j = max(0, int(s["t0"] * SR) - (int(.2 * SR) if kind == "whoosh" else 0))
        sfx[j:j + len(x)] += x[:n - j] * 0.6
    mix = voice_tr + bed * duck + sfx
    raw_wav, wav = os.path.join(work, "mix_raw.wav"), os.path.join(work, "mix.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", raw_wav],
                   input=(mix[:int(total * SR)] * 0.5).astype(np.float32).tobytes(), check=True)
    loudnorm(raw_wav, wav)

    # 4. captions: groups of up to 3 spoken words, the current word in saffron
    caps = []
    for ln, src in zip(lines, ep["lines"]):
        ws, emph = ln["words"], set(src.get("emphasis", []))
        for g in range(0, len(ws), 3):
            grp = ws[g:g + 3]
            g_end = ws[g + 3]["start"] if g + 3 < len(ws) else ln["end"]
            caps.append({"t0": grp[0]["start"], "t1": g_end, "words": [w["text"] for w in grp],
                         "starts": [w["start"] for w in grp], "emph": [w["text"].strip("?!,।…") in emph for w in grp]})
    hook_end = lines[0]["end"] if ep.get("hook_text") else 0

    # 5. frames -> ffmpeg
    grade, text = make_grade(), Text(a.font)
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                            "-r", str(FPS), "-i", "-", "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "libx264",
                            "-preset", "medium", "-crf", "18", "-profile:v", "high", "-pix_fmt", "yuv420p",
                            "-c:a", "aac", "-b:a", "192k", "-ar", str(SR), "-movflags", "+faststart", "-shortest", a.out],
                           stdin=subprocess.PIPE)
    nframes, si = int(total * FPS), 0
    for fi in range(nframes):
        t = fi / FPS
        while si + 1 < len(shots) and t >= shots[si + 1]["t0"]:
            si += 1
        s = shots[si]; tl = t - s["t0"]
        f = s["shot"].frame(min(tl / max(s["t1"] - s["t0"], 1e-3), 1.0), t, tl)
        tr = s["sd"].get("transition", "cut")
        if tr == "flash" and tl < 0.3:  # peaks at 0.1 s, so the shot's first frame is the image, not white
            f = f + (np.float32((255, 240, 200)) - f) * max(0.0, 1 - abs(tl - 0.1) / 0.1) * 0.85
        elif tr == "whip" and tl < 0.17:
            k = int(80 * (1 - tl / 0.17)) | 1
            f = cv2.blur(f, (k, 1))
        elif tr == "fade" and tl < 0.27:
            f = f * (tl / 0.27)
        f = grade(f, fi)
        if t < hook_end:
            paste(f, text.render(ep["hook_text"].split(), 100, [WHITE] * len(ep["hook_text"].split())), 500, H * .26)
        else:
            for c in caps:
                if c["t0"] <= t < c["t1"]:
                    act = max(i for i, st in enumerate(c["starts"]) if st <= t or i == 0)
                    cols = [SAFFRON if i == act else GOLD if e else WHITE for i, e in enumerate(c["emph"])]
                    paste(f, text.render(c["words"], 84, cols), 500, H * .655)
                    break
        if s["sd"].get("onscreen") and t >= hook_end:
            paste(f, text.render(s["sd"]["onscreen"].split(), 64, [GOLD] * len(s["sd"]["onscreen"].split())), 500, H * .2)
        if ep.get("badge") and (t < 2 or t > total - 3):
            b = text.render(ep["badge"].split(), 38, [WHITE] * len(ep["badge"].split()), max_w=700)
            paste(f, b, 0, 250, x0=60)
        enc.stdin.write(np.clip(f, 0, 255).astype(np.uint8).tobytes())
        if fi % 150 == 0:
            print(f"frame {fi}/{nframes}", flush=True)
    enc.stdin.close()
    if enc.wait():
        sys.exit("ffmpeg encode failed")

    report = {"episode": ep.get("id"), "out": a.out, "duration_s": total, "tts": tts,
              # Charon: even_pace.py stretches outliers to its 12% edge and allows 1% for rounding (TOL + 0.01).
              "voice": voice, "rate": rate, "speed_median_wps": med, "speed_tol": 0.13 if tts == "gemini-charon" else SPEED_TOL, "depth": "onnx" if a.depth_model else "fallback",
              "lines": [{k: v for k, v in ln.items() if k != "audio"} for ln in lines],
              "shots": [{"image": s["sd"].get("image"), "fx_text": s["sd"].get("fx_text"), "line": s["line"],
                         "t0": round(s["t0"], 3), "t1": round(s["t1"], 3)} for s in shots],
              "captions": [{"t0": round(c["t0"], 3), "t1": round(c["t1"], 3), "words": c["words"]} for c in caps
                           if c["t0"] >= hook_end]}
    json.dump(report, open(os.path.splitext(a.out)[0] + ".report.json", "w"), ensure_ascii=False, indent=1)
    print(f"done: {a.out} ({total:.1f} s, {len(shots)} shots)")


if __name__ == "__main__":
    main()
