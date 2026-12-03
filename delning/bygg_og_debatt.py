# -*- coding: utf-8 -*-
"""
bygg_og_debatt.py
Delningsbild (1200x630) för partidebatten: nio agentfiler (en debattledare, åtta partier)
runt en huvudagent. Partifärgerna är ungefärliga markeringar; inga logotyper används.
Kör: python bygg_og_debatt.py   (kräver Pillow).
"""
import pathlib
from PIL import Image, ImageDraw, ImageFont

UT = pathlib.Path(__file__).parent
F = pathlib.Path(r"C:\Windows\Fonts")
def font(namn, px): return ImageFont.truetype(str(F / namn), px)

BG, YTA, LINJE = "#0f172a", "#1e293b", "#334155"
TEXT, DAMPAD, ACCENT = "#e2e8f0", "#94a3b8", "#38bdf8"

# filnamn, ungefärlig partifärg (ljusare där originalet inte syns mot mörk bakgrund)
PARTIER = [
    ("debatt-s.md", "#e8112d"), ("debatt-m.md", "#52bdec"), ("debatt-sd.md", "#ddc000"), ("debatt-v.md", "#b3261e"),
    ("debatt-c.md", "#009933"), ("debatt-kd.md", "#4a5bd4"), ("debatt-mp.md", "#83cf39"), ("debatt-l.md", "#006ab3"),
]

b = Image.new("RGB", (1200, 630), BG)
d = ImageDraw.Draw(b)

def mitt(x, y, t, f, farg):
    d.text((x - d.textlength(t, font=f) / 2, y), t, font=f, fill=farg)

def pil(x, y0, y1):
    d.line((x, y0, x, y1), fill=DAMPAD, width=3)
    d.polygon([(x - 6, y0 + 8), (x + 6, y0 + 8), (x, y0)], fill=DAMPAD)
    d.polygon([(x - 6, y1 - 8), (x + 6, y1 - 8), (x, y1)], fill=DAMPAD)

d.text((60, 30), "AI-TEKNIK  ·  AGENTFILER", font=font("segoeuib.ttf", 22), fill=ACCENT)
d.text((60, 60), "Nio agentfiler, en debatt", font=font("segoeuib.ttf", 58), fill=TEXT)
d.text((60, 134), "En huvudagent och nio subagenter: en debattledare och åtta partier",
       font=font("segoeui.ttf", 28), fill=DAMPAD)

mono = font("consola.ttf", 25)
# debattledaren
d.rounded_rectangle((420, 188, 780, 242), radius=12, fill="#0c3a57", outline=ACCENT, width=3)
mitt(600, 202, "debatt-journalist.md", font("consolab.ttf", 26), TEXT)
pil(600, 244, 270)
# huvudagenten
d.rounded_rectangle((60, 272, 1140, 322), radius=12, fill=YTA, outline=LINJE, width=2)
mitt(600, 282, "Huvudagenten (chatten, ingen egen fil) för frågor och svar vidare", font("segoeui.ttf", 25), TEXT)
# partierna, två rader om fyra
bredd, lucka = 255, 20
for i, (namn, farg) in enumerate(PARTIER):
    kol, rad = i % 4, i // 4
    x = 60 + kol * (bredd + lucka)
    y = 354 + rad * 76
    if rad == 0:
        pil(x + bredd // 2, 324, 352)
    d.rounded_rectangle((x, y, x + bredd, y + 62), radius=12, fill=YTA, outline=farg, width=3)
    d.rounded_rectangle((x + 12, y + 13, x + 24, y + 49), radius=5, fill=farg)
    d.text((x + 40, y + 18), namn, font=mono, fill=TEXT)

d.text((60, 520), "Simulering, inte partiernas uttalanden", font=font("segoeuib.ttf", 30), fill=ACCENT)
d.text((60, 578), "kentlundgren.github.io/AI-teknik/Debatter/Politik/261202", font=font("segoeui.ttf", 24), fill=DAMPAD)
n = "Kent Lundgren"
f = font("segoeuib.ttf", 26)
d.text((1140 - d.textlength(n, font=f), 576), n, font=f, fill=TEXT)
b.save(UT / "og-debatt.jpg", "JPEG", quality=88, optimize=True)
print((UT / "og-debatt.jpg").stat().st_size // 1024, "kB")
