# Min skill-samling

- **Live:** [https://kentlundgren.github.io/AI-teknik/Skills/samling/](https://kentlundgren.github.io/AI-teknik/Skills/samling/)

De skills jag använder med mina AI-verktyg, samlade på en sida som jag kan rangordna och bedöma, med sök, filter och sortering. Planen står i [PRD.md](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/PRD.md).

Sidan är en undersida till [Skills](https://kentlundgren.github.io/AI-teknik/Skills/), som förklarar hur skills fungerar (mappen beskrivs i [Skills README](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/README.md)).

## Så används den

1. Kopiera [kallor.exempel.json](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/kallor.exempel.json) till `kallor_privat.json` och ange mapparna.
2. Kör `python bygg_katalog.py` i mappen.
3. Öppna sidan och välj `katalog_privat.json` längst ned, tillsammans med `skills_privat.json` om den finns.
4. Rangordna, bedöm och markera vad som ska vara publikt. Skills ur en mapp med `"publik": true` i `kallor_privat.json` är publika från början.
5. Exportera och spara filen som `skills_privat.json` i mappen.
6. Kör `python bygg_katalog.py` igen, så att `skills.json` uppdateras.

Filer som slutar på `_privat.json` ignoreras av Git.

## Filer

| Fil | Roll |
| --- | --- |
| [index.html](https://kentlundgren.github.io/AI-teknik/Skills/samling/) | Sidan |
| [styles.css](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/styles.css) | Utseende |
| [tillstand.js](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/tillstand.js) | Rangordning, omdömen, filter och sortering |
| [script.js](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/script.js) | Ritar korten |
| [skills.json](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/skills.json) | De publika korten |
| [bygg_katalog.py](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/bygg_katalog.py) | Bygger katalogen |
| [test_bygg_katalog.py](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/test_bygg_katalog.py) | Tester: `python -m unittest test_bygg_katalog` |
| [tillstand.test.js](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/tillstand.test.js) | Tester: `node --test` |

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/Skills/samling
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\Skills\samling`
