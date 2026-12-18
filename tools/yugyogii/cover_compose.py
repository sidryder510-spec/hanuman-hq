# compose.py <art> <out.png> <zone top|bot|mid:Y> <title> <pill> [shift_px] [zoom]
# shift moves the art down (+) or up (-); zoom enlarges it. The art is clamped to always cover the frame, so no band shows.
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
art, out, zone, title, pill = sys.argv[1:6]
shift = int(sys.argv[6]) if len(sys.argv) > 6 else 0
zoom = float(sys.argv[7]) if len(sys.argv) > 7 else 1.0
W, H = 1080, 1920
F = os.environ.get('COVER_FONTS', 'fonts/')  # NotoSansDevanagari-Black/Bold + Poppins-ExtraBold
ML = int(os.environ.get('COVER_LINES', '2'))  # most title lines; 1 keeps a short title low and clear of faces
src = Image.open(art).convert('RGB')
s = max(W / src.width, H / src.height) * zoom
src = src.resize((round(src.width * s), round(src.height * s)), Image.LANCZOS)
im = Image.new('RGB', (W, H))
# blurred fill behind, so a shift never leaves a dead band
bg = src.resize((W, H)).filter(ImageFilter.GaussianBlur(40))
im.paste(bg, (0, 0))
top = min(0, max(H - src.height, (H - src.height) // 2 + shift))
im.paste(src, ((W - src.width) // 2, top))
# soft dark gradient behind the text zone
grad = Image.new('L', (1, H))
for y in range(H):
    if zone == 'top':
        a = 0 if y > 900 else int(200 * min(1, (900 - y) / 420))
    elif zone.startswith('mid:'):  # text block starting at a given y, for art with faces above and below
        m0 = int(zone[4:]); m1 = m0 + 360
        a = int(185 * max(0, min(1, (y - (m0 - 150)) / 130, ((m1 + 150) - y) / 130)))
    else:
        a = 0 if y < 1000 else int(215 * min(1, (y - 1000) / 380))
    grad.putpixel((0, y), a)
shade = Image.new('RGB', (W, H), (14, 8, 22))
im = Image.composite(shade, im, grad.resize((W, H)))
d = ImageDraw.Draw(im)
# wrap title to fit 960 px, at most ML lines
def fit(text):
    for size in range(124, 70, -4):
        f = ImageFont.truetype(F + 'NotoSansDevanagari-Black.ttf', size)
        words, lines, cur = text.split(), [], ''
        for w in words:
            t = (cur + ' ' + w).strip()
            if d.textlength(t, font=f) <= 960: cur = t
            else: lines.append(cur); cur = w
        lines.append(cur)
        if len(lines) <= ML and all(d.textlength(l, font=f) <= 960 for l in lines): return f, lines
    return f, lines
f, lines = fit(title)
lh = int(f.size * 1.28)
pf = ImageFont.truetype(F + 'NotoSansDevanagari-Bold.ttf', 54)
pw = d.textlength(pill, font=pf) + 64; ph = 92
MG, MH = 16, 44  # mark sits a fixed gap under the pill on every cover
block = len(lines) * lh + 24 + ph + MG + MH
y0 = 470 if zone == 'top' else int(zone[4:]) if zone.startswith('mid:') else 1470 - block
for i, l in enumerate(lines):
    d.text((W / 2, y0 + i * lh), l, font=f, fill='#ffffff', anchor='ma', stroke_width=12, stroke_fill='#1a0f24')
py = y0 + len(lines) * lh + 24
d.rounded_rectangle(((W - pw) / 2, py, (W + pw) / 2, py + ph), radius=46, fill='#e8731c', outline='#fff3d6', width=4)
d.text((W / 2, py + ph / 2), pill, font=pf, fill='#ffffff', anchor='mm')
# small channel mark, always just under the pill (inside the 1:1 square)
mf = ImageFont.truetype(F + 'Poppins-ExtraBold.ttf', 34)
mark = 'YugYogii'
mx = (W / 2, py + ph + MG + MH / 2)
d.text(mx, mark, font=mf, fill='#ffe7b0', anchor='mm', stroke_width=5, stroke_fill='#1a0f24')
im.save(out)
# checks: 3:4 and 1:1 crops side by side with 9:16
a = im.resize((360, 640)); b = im.crop((0, 240, W, 1680)).resize((360, 480)); c = im.crop((0, 420, W, 1500)).resize((360, 360))
sheet = Image.new('RGB', (1100, 640), (40, 40, 40)); sheet.paste(a, (0, 0)); sheet.paste(b, (370, 0)); sheet.paste(c, (740, 0))
sheet.save(out.replace('.png', '-crops.png'))
print('lines', lines, 'size', f.size, 'block', y0, py + ph)
