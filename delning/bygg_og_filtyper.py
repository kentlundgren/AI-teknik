# -*- coding: utf-8 -*-
"""
bygg_og_filtyper.py
Skapar tre delningsbilder (Open Graph, 1200x630, JPEG) som visar samma tabell med tre
sorters filer: styrfil, skill och agentfil. I varje bild är en annan kolumn markerad.
Kör: python bygg_og_filtyper.py   (kräver Pillow). Bilderna hamnar i samma mapp.
"""
import pathlib
from PIL import Image, ImageDraw, ImageFont

UT = pathlib.Path(__file__).parent
F = pathlib.Path(r"C:\Windows\Fonts")
def font(namn, px): return ImageFont.truetype(str(F / namn), px)

BG, YTA, LINJE = "#0f172a", "#1e293b", "#334155"
TEXT, DAMPAD, ACCENT = "#e2e8f0", "#94a3b8", "#38bdf8"
LYS_YTA = "#0c3a57"      # markerad kolumn
DIM_TEXT = "#64748b"     # ej markerad kolumn

KOLUMNER = [
    ("STYRFIL", "AGENTS.md, CLAUDE.md", "Regler · alltid på"),
    ("agentfiler", "debatt-m.md, debatt-s.md …", "Roller · eget minne"),
    ("SKILL", "SKILL.md", "Metod · vid behov"),
]

BILDER = [
    # filnamn, rubrik, underrubrik, markerade kolumner, adress, alt-text
    ("og-ai-teknik.jpg", "AI-teknik", "Styrfiler, skills och agentfiler för AI-agenter",
     (0, 1, 2), "kentlundgren.github.io/AI-teknik"),
    ("og-agents.jpg", "Agents", "Styrfiler och agentfiler: regler och roller",
     (0, 1), "kentlundgren.github.io/AI-teknik/Agents"),
    ("og-skills-filtyper.jpg", "Skills", "Metoder som läses först när uppgiften passar",
     (2,), "kentlundgren.github.io/AI-teknik/Skills"),
    ("og-agentfiler.jpg", "Agentfiler", "Flera roller i samma uppdrag",
     (1,), "kentlundgren.github.io/AI-teknik/Agents/#delC"),
    ("og-styrfiler.jpg", "Styrfiler", "Regler som gäller hela sessionen",
     (0,), "kentlundgren.github.io/AI-teknik/Agents/#delA"),
]

def bygg(filnamn, rubrik, under, lysta, adress):
    b = Image.new("RGB", (1200, 630), BG)
    d = ImageDraw.Draw(b)
    d.text((60, 44), "AI-TEKNIK  ·  TRE SORTERS FILER", font=font("segoeuib.ttf", 22), fill=ACCENT)
    d.text((60, 78), rubrik, font=font("segoeuib.ttf", 76), fill=TEXT)
    d.text((60, 172), under, font=font("segoeui.ttf", 34), fill=DAMPAD)

    # tabellen: en gemensam ram, tre kolumner, tre rader
    x0, y0, x1, y1 = 60, 250, 1140, 530
    bredd = (x1 - x0) // 3
    rader = [y0, y0 + 80, y0 + 170, y1]     # rubrikrad, filrad, rollrad
    d.rounded_rectangle((x0, y0, x1, y1), radius=18, fill=YTA, outline=LINJE, width=2)
    for i, (namn, fil, roll) in enumerate(KOLUMNER):
        xa = x0 + i * bredd
        xb = xa + bredd
        lyst = i in lysta
        if lyst:
            d.rounded_rectangle((xa + 3, y0 + 3, xb - 3, y1 - 3), radius=15, fill=LYS_YTA, outline=ACCENT, width=3)
        tc = TEXT if lyst else DIM_TEXT
        ac = ACCENT if lyst else DIM_TEXT
        d.text((xa + 28, rader[0] + 16), namn, font=font("segoeuib.ttf", 38), fill=ac)
        d.text((xa + 28, rader[1] + 28), fil, font=font("consola.ttf", 21), fill=tc)
        d.text((xa + 28, rader[2] + 36), roll, font=font("segoeui.ttf", 30), fill=tc)
    # raderna går igenom hela tabellen, så den läses som en tabell
    for y in rader[1:3]:
        d.line((x0 + 3, y, x1 - 3, y), fill=LINJE, width=2)
    for i in (1, 2):
        d.line((x0 + i * bredd, y0 + 3, x0 + i * bredd, y1 - 3), fill=LINJE, width=2)

    d.text((60, 566), adress, font=font("segoeui.ttf", 26), fill=DAMPAD)
    t = "Kent Lundgren"
    f = font("segoeuib.ttf", 26)
    d.text((1140 - d.textlength(t, font=f), 566), t, font=f, fill=TEXT)
    b.save(UT / filnamn, "JPEG", quality=88, optimize=True)
    print(filnamn, (UT / filnamn).stat().st_size // 1024, "kB")

for fn, r, u, l, a in BILDER:
    bygg(fn, r, u, l, a)
