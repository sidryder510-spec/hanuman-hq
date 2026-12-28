import json, base64, io
from PIL import Image, ImageDraw, ImageFont
T = {"मरते रावण की": "#fff", "3 सीख": "#ffd25a", "पहले चुप क्यों?": "#fff", "लोक कथा": "#ffd25a", "वाल्मीकि रामायण": "#fff", "में नहीं": "#ffd25a", "युद्ध खत्म": "#fff", "श्रीराम का बाण": "#ffd25a", "अंतिम साँसें...": "#fff"}
f = ImageFont.truetype('/home/claude/w/fonts/Poppins-ExtraBold.ttf', 160, layout_engine=ImageFont.Layout.RAQM)
o = {}
for s, c in T.items():
    b = f.getbbox(s, stroke_width=17); w, h = b[2] - b[0] + 20, 330
    im = Image.new('RGBA', (w, h)); d = ImageDraw.Draw(im)
    d.text((10 - b[0], 60), s, font=f, fill=c, stroke_width=17, stroke_fill='#1a0810')
    B = io.BytesIO(); im.save(B, 'PNG'); o[s] = {"w": w, "h": h, "u": "data:image/png;base64," + base64.b64encode(B.getvalue()).decode()}
json.dump(o, open('texts.json', 'w'))
