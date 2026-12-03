# delning: delningsbilder för AI-teknik

Fem delningsbilder (Open Graph, 1200×630 px, JPEG) som visar samma tabell med tre sorters filer i ordningen **styrfil**, **agentfiler** och **skill**. I varje bild är en annan kolumn markerad, så att de läses som tre delar av samma helhet (jämför Tabell 1 på [Agents, Del C](https://kentlundgren.github.io/AI-teknik/Agents/#c-agent-rubrik)).

| Bild | Markerad kolumn | Avsedd sida | Kopplad till sidan |
| --- | --- | --- | --- |
| [og-ai-teknik.jpg](https://kentlundgren.github.io/AI-teknik/delning/og-ai-teknik.jpg) | alla tre | [AI-teknik](https://kentlundgren.github.io/AI-teknik/) | via [`_config.yml`](https://github.com/kentlundgren/AI-teknik/blob/main/_config.yml) i roten (ej verifierat live) |
| [og-styrfiler.jpg](https://kentlundgren.github.io/AI-teknik/delning/og-styrfiler.jpg) | styrfil | [Agents/styrfiler/](https://kentlundgren.github.io/AI-teknik/Agents/styrfiler/) (Del A) | ja, via en egen delningssida |
| [og-skills-filtyper.jpg](https://kentlundgren.github.io/AI-teknik/delning/og-skills-filtyper.jpg) | skill | [Skills](https://kentlundgren.github.io/AI-teknik/Skills/) | ja, ersätter den äldre `Skills/delning/og-skills.jpg`, som ligger kvar |
| [og-agents.jpg](https://kentlundgren.github.io/AI-teknik/delning/og-agents.jpg) | styrfil och agentfiler | [Agents](https://kentlundgren.github.io/AI-teknik/Agents/) (hela sidan) | ja |
| [og-agentfiler.jpg](https://kentlundgren.github.io/AI-teknik/delning/og-agentfiler.jpg) | agentfiler | [Agents/agentfiler/](https://kentlundgren.github.io/AI-teknik/Agents/agentfiler/) (Del C) | ja, via en egen delningssida |

Bilderna byggs av [bygg_og_filtyper.py](https://github.com/kentlundgren/AI-teknik/blob/main/delning/bygg_og_filtyper.py) (Pillow, teckensnitt från Windows). Kör `python bygg_og_filtyper.py` i den här mappen. Ändra texterna och vilka kolumner som markeras i listorna `KOLUMNER` och `BILDER` överst i skriptet.

`og-styrfiler.jpg` hör till `Agents/styrfiler/`, en liten sida som skickar vidare till `Agents/#delA`. Delningsbilden hör till en hel sida, inte till ett avsnitt: en adress med `#delC` skickas inte till servern, så en länk till `Agents/#delC` visar samma bild som `Agents/`.

## Så länkar du

Dela den adress som har rätt bild. Besökaren hamnar på rätt ställe i alla fyra fallen.

| Du vill visa | Dela den här adressen | Bild | Besökaren hamnar på |
| --- | --- | --- | --- |
| Hela projektet (alla tre kolumner) | `https://kentlundgren.github.io/AI-teknik/` | alla tre markerade | Rotsidan |
| Styrfiler | `https://kentlundgren.github.io/AI-teknik/Agents/styrfiler/` | styrfil markerad | Agents, Del A |
| Agentfiler | `https://kentlundgren.github.io/AI-teknik/Agents/agentfiler/` | agentfiler markerad | Agents, Del C |
| Agents (hela sidan) | `https://kentlundgren.github.io/AI-teknik/Agents/` | styrfil och agentfiler markerade | Agents, Del A |
| Skills | `https://kentlundgren.github.io/AI-teknik/Skills/` | skill markerad | Skills |

Dela inte `Agents/#delA` när styrfil-bilden ska följa med: delen efter `#` skickas inte till servern, så den adressen visar bilden för hela Agents-sidan (agentfiler). `Agents/#delC` visar likaså bilden för hela Agents-sidan (styrfil och agentfiler). Dela `Agents/agentfiler/` för att få bilden med bara agentfiler. Länkarna med `#` fungerar fortfarande för den som klickar.

## Om en bild redan är delad

X, LinkedIn och andra sparar bilden under dess adress. Ändras en bild efter att den delats: höj `?v=N` på bildadressen i sidans `og:image` och `twitter:image` (nu `?v=2`) och dela sidan med ett nytt `?v=N` sist, så att både kortet och bilden hämtas om.

Bilderna används i LinkedIn-artikeln [AGENT:er som styrfil, agentfiler och SKILL](https://www.linkedin.com/pulse/agenter-som-styrfil-agentfiler-och-skill-kent-lundgren-0z2te/), där de tre delningsadresserna länkas.

## Debattbilden

[og-debatt.jpg](https://kentlundgren.github.io/AI-teknik/delning/og-debatt.jpg) hör till [partidebatten](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/) och byggs av [bygg_og_debatt.py](https://github.com/kentlundgren/AI-teknik/blob/main/delning/bygg_og_debatt.py). Den visar de nio agentfilerna och huvudagenten (sessionen, utan egen fil), med ungefärliga partifärger och utan logotyper.

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/delning
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\delning`
