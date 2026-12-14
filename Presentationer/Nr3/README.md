# Förstå först, räkna sedan (Nr3)

- **Live:** [https://kentlundgren.github.io/AI-teknik/Presentationer/Nr3/](https://kentlundgren.github.io/AI-teknik/Presentationer/Nr3/)

Version 1.21 · 2026-12-14

Ett bildspel i elva bilder om hur jag hanterar data: indata, omvandling och utdata. Bläddra med knappar, piltangenter eller svep. Berättelserna och kedjorna av IT-system kommer från [modellsidan](https://kentlundgren.github.io/Ovrigt/Test/sjofart/modell/).

## Filer

| Fil | Vad den gör |
|---|---|
| [index.html](https://kentlundgren.github.io/AI-teknik/Presentationer/Nr3/index.html) | Skalet: styrfält, hörnlänkar och teknikruta |
| [data.js](https://github.com/kentlundgren/AI-teknik/blob/main/Presentationer/Nr3/data.js) | Alla texter och tal. Ändra innehåll här |
| [script.js](https://github.com/kentlundgren/AI-teknik/blob/main/Presentationer/Nr3/script.js) | Bygger bilderna och sköter bläddringen |
| [bygg_text.js](https://github.com/kentlundgren/AI-teknik/blob/main/Presentationer/Nr3/bygg_text.js) | Skriver bildtexten i `index.html`, för sökmotorer och läsare utan JavaScript |
| [style.css](https://github.com/kentlundgren/AI-teknik/blob/main/Presentationer/Nr3/style.css) | Utseendet, även smal skärm och utskrift |
| [og-bild.jpg](https://kentlundgren.github.io/AI-teknik/Presentationer/Nr3/og-bild.jpg) | Bilden som visas när länken delas |
| [PRD](https://github.com/kentlundgren/AI-teknik/blob/main/Presentationer/Nr3/PRD_presentation_hantera_data.md) | Vad sidan ska göra och varför |

## Underhåll

Vid varje ändring höjs versionen och datumet i `index.html` och här. Kör sedan `node bygg_text.js` i mappen, så att den läsbara texten och sidans strukturerade data följer med (`node bygg_text.js --kontroll` säger om det är gjort).

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/Presentationer/Nr3
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\Presentationer\Nr3`
