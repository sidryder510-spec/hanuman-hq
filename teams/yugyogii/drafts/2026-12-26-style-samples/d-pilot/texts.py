import re, json, base64, io
from PIL import Image, ImageDraw, ImageFont
src = open('scene.jsx').read()
T = {m[0]: ('#ffd25a' if m[1] else '#fff') for m in re.findall(r"\['([^']+)', -?[\d.]+, [\d.]+, \d+, \d+(, Y)?\]", src)}
ex = re.search(r"EXTRA = \{(.*?)\};", src).group(1); T.update({a: b for a, b in re.findall(r"'([^']+)': '([^']+)'", ex)})
f = ImageFont.truetype('/home/claude/w/fonts/Poppins-ExtraBold.ttf', 160, layout_engine=ImageFont.Layout.RAQM)
o = {}
for s, c in T.items():
    sw = 0 if c == 'd' else 17; tick = s.endswith('✓'); q = s.replace('✓', '').strip()
    b = f.getbbox(q, stroke_width=sw); w, h = b[2] - b[0] + 20 + (150 if tick else 0), 330
    im = Image.new('RGBA', (w, h)); d = ImageDraw.Draw(im)
    d.text((10 - b[0], 60), q, font=f, fill='#3a1210' if c == 'd' else c, stroke_width=sw, stroke_fill='#1a0810')
    if tick: d.line([(w - 130, 170), (w - 85, 215), (w - 15, 120)], fill='#fff', width=30, joint='curve')
    B = io.BytesIO(); im.save(B, 'PNG'); o[s] = {"w": w, "h": h, "u": "data:image/png;base64," + base64.b64encode(B.getvalue()).decode()}
json.dump(o, open('texts.json', 'w')); print(len(o), [s for s in o if o[s]['w']/160*100 > 1000*1.0][:20])
