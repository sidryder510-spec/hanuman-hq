# comp.py out a b [step]: node frames -> lamp light -> captions -> mp4 (or png sheet frames when out is a folder)
import sys, json, subprocess, os, numpy as np, cv2; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import post
cv2.setNumThreads(1)
out, a, b = sys.argv[1:4]; step = sys.argv[4] if len(sys.argv) > 4 else '1'
SAY = json.load(open('say.json')) if os.path.exists('say.json') else []
CAP = [(cv2.imread(f'cap{i}.png', cv2.IMREAD_UNCHANGED).astype(np.float32) / 255, *s) for i, s in enumerate(SAY)]
n = subprocess.Popen(['node', '../render.mjs', a, b, step], stdout=subprocess.PIPE)
v = None if os.path.isdir(out) else subprocess.Popen(f'ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -c:v libx264 -preset veryfast -crf 13 -pix_fmt yuv420p {out}'.split(), stdin=subprocess.PIPE)
g = np.random.default_rng(int(a)); i = 0
while True:
    h = n.stdout.read(512)
    if len(h) < 512: break
    t, lamps = json.loads(h); p = np.frombuffer(n.stdout.read(1080 * 1920 * 4), np.uint8).reshape(1920, 1080, 4)[..., :3].astype(np.float32) / 255
    c = post.light(p, lamps)
    for im, t0, t1, y in CAP:
        if t0 <= t < t1:
            k = min(1, (t - t0) / .16); k = 1 - (1 - k) ** 3; al = im[..., 3:] * min(1, k * 1.6) * min(1, (t1 - t) / .1); yy = int(y + 46 * (1 - k)); hh = im.shape[0]
            c[yy:yy + hh] = c[yy:yy + hh] * (1 - al) + im[..., 2::-1] * al
    c = c + (cv2.resize(g.standard_normal((960, 540), np.float32), (1080, 1920)) * .013)[..., None]
    c = (np.clip(c, 0, 1) * 255).astype(np.uint8)
    if v: v.stdin.write(c.tobytes())
    else: cv2.imwrite(f'{out}/{round(t * 30):05d}.jpg', c[..., ::-1], [1, 92])
if v: v.stdin.close(); v.wait()
sys.exit(n.wait())
