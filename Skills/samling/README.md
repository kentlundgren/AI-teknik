# Min skill-samling

- **Live:** [https://kentlundgren.github.io/AI-teknik/Skills/samling/](https://kentlundgren.github.io/AI-teknik/Skills/samling/)

De skills jag använder med mina AI-verktyg, samlade på en sida med sök, filter och sortering. Planen står i [PRD.md](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/PRD.md).

## Så används den

1. Kopiera [kallor.exempel.json](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/kallor.exempel.json) till `kallor_privat.json` och ange mapparna.
2. Kör `python bygg_katalog.py` i mappen.
3. Öppna sidan och välj `katalog_privat.json` längst ned för att se hela katalogen.

Filer som slutar på `_privat.json` ignoreras av Git.

## Filer

| Fil | Roll |
| --- | --- |
| [index.html](https://kentlundgren.github.io/AI-teknik/Skills/samling/) | Sidan |
| [styles.css](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/styles.css) | Utseende |
| [tillstand.js](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/tillstand.js) | Filter och sortering |
| [script.js](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/script.js) | Ritar korten |
| [skills.json](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/skills.json) | De publika korten |
| [bygg_katalog.py](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/bygg_katalog.py) | Bygger katalogen |
| [test_bygg_katalog.py](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/test_bygg_katalog.py) | Tester: `python -m unittest test_bygg_katalog` |
| [tillstand.test.js](https://github.com/kentlundgren/AI-teknik/blob/main/Skills/samling/tillstand.test.js) | Tester: `node --test` |

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/Skills/samling
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\Skills\samling`
