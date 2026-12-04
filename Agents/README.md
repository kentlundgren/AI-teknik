# Agents – AGENTS.md och CLAUDE.md

**Live-sida (GitHub Pages):** [https://kentlundgren.github.io/AI-teknik/Agents/](https://kentlundgren.github.io/AI-teknik/Agents/)

Pedagogisk sida om **styrfiler**: vad som ligger i kontexten hela sessionen
(`AGENTS.md`, `CLAUDE.md`, Cursor-regler) kontra **skills** som laddas vid behov.

Skill-diagram, fyra vägar till master och pekar-tabell finns på
[Skills/, Del A](https://kentlundgren.github.io/AI-teknik/Skills/#a-ai-teknik-diagram-rubrik).

## Delar på live-sidan

- **Del A** – styrfiler vs skills; en tumregel är att styrfiler känns ”alltid inlästa”, med nyans om workspace och närmaste `CLAUDE.md`.
- **Del B** – var i repot styrfiler och skills placeras; länkar till Skills för pekare och diagram.
- **Del C** – agentfiler: tre sorters filer (styrfil, agentfil, skill, Tabell 1), vad en agentfil i `.claude/agents/` innehåller, hur flera agenter placeras i ett projekt och var de ligger i Claude Code, Cursor, Codex och Gemini CLI (Tabell 2), frontmatter kontra TOML (Tabell 3, med förklaringar vid hovring), perspektiv-agenter med [partidebatten 2 december 2026](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/) som prövat exempel (en huvudagent och nio subagenter, filerna i debattmappen), hur man ser om en agent får leda andra, Diagram 1 med hur den ledande agenten utses, vad debatten visade, energidebatten 3–4 december med resultat och iakttagelser om samarbetet och sju källor.

Kanonisk kort text för Cursor i AI-teknik: [`../AGENTS.md`](../AGENTS.md).

## Filer i mappen

| Fil | Roll |
| --- | --- |
| [index.html](https://kentlundgren.github.io/AI-teknik/Agents/) | Innehåll Del A–C, sidram (version 1.22) |
| [styles.css](https://github.com/kentlundgren/AI-teknik/blob/main/Agents/styles.css) | Utseende (importerar Skills-tema) |
| [script.js](https://github.com/kentlundgren/AI-teknik/blob/main/Agents/script.js) | Tre flikar, teknikmodal, omdirigering av gamla `#b-` och `#c-`-ankare till Skills |

## Länkar att dela (med rätt delningsbild)

Delningsbilden hör till en hel sida. Delen efter `#` skickas inte till servern, så `Agents/#delA` och `Agents/#delC` visar samma bild som `Agents/`, nämligen den med styrfil och agentfiler markerade. Därför finns två små delningssidor som skickar vidare till rätt del, var och en med en bild för just den delen.

| Du vill visa | Dela den här adressen | Bild | Besökaren hamnar på |
| --- | --- | --- | --- |
| Styrfiler | [Agents/styrfiler/](https://kentlundgren.github.io/AI-teknik/Agents/styrfiler/) | [styrfil](https://kentlundgren.github.io/AI-teknik/delning/og-styrfiler.jpg) | Del A |
| Agentfiler | [Agents/agentfiler/](https://kentlundgren.github.io/AI-teknik/Agents/agentfiler/) | [agentfiler](https://kentlundgren.github.io/AI-teknik/delning/og-agentfiler.jpg) | Del C |
| Hela sidan | [Agents/](https://kentlundgren.github.io/AI-teknik/Agents/) | [styrfil och agentfiler](https://kentlundgren.github.io/AI-teknik/delning/og-agents.jpg) | Del A |

Skills har egen adress och bild: [Skills/](https://kentlundgren.github.io/AI-teknik/Skills/) med [skill-bilden](https://kentlundgren.github.io/AI-teknik/delning/og-skills-filtyper.jpg). Alla fem bilderna och hur de byggs finns i [delning/](https://github.com/kentlundgren/AI-teknik/tree/main/delning).

LinkedIn-artikeln om samma ämne: [AGENT:er som styrfil, agentfiler och SKILL](https://www.linkedin.com/pulse/agenter-som-styrfil-agentfiler-och-skill-kent-lundgren-0z2te/).

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/Agents
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\Agents`