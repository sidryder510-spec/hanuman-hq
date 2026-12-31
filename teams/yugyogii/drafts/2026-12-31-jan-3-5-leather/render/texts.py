"""texts.py: words as pictures (Poppins ExtraBold), from words.json in the reel's folder: {"y": yellow, "w": white, "k": dark}"""
import json, base64, io, os, sys
from PIL import Image, ImageDraw, ImageFont
F = os.environ.get('POPPINS', os.path.expanduser('~/w/fonts/Poppins-ExtraBold.ttf')); W = json.load(open('words.json')); T = {('k' + s if k == 'k' else s): k for k, v in W.items() for s in v}
f = ImageFont.truetype(F, 160, layout_engine=ImageFont.Layout.RAQM); o = {}
for s, c in T.items():
    q = s[1:] if c == 'k' else s; sw = 0 if c == 'k' else 17; b = f.getbbox(q, stroke_width=sw); im = Image.new('RGBA', (b[2] - b[0] + 20, 330))
    ImageDraw.Draw(im).text((10 - b[0], 60), q, font=f, fill={'k': '#3a1210', 'y': '#ffd25a', 'w': '#fff'}[c], stroke_width=sw, stroke_fill='#1a0810')
    B = io.BytesIO(); im.save(B, 'PNG'); o[s] = {'w': im.width, 'h': 330, 'u': 'data:image/png;base64,' + base64.b64encode(B.getvalue()).decode()}
json.dump(o, open('texts.json', 'w')); print(len(o))
