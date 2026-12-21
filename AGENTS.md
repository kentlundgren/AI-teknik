# AGENTS.md — överliggande agentminne för AI-teknik

Den här filen gäller **hela repot**, inte bara RAG-delen. Den är avsiktligt kort. Detaljerade Git-regler står i [`RAG/WORKFLOW.md`](./RAG/WORKFLOW.md). RAG-retrievalpolicyn står i [`RAG/agents.md`](./RAG/agents.md).

## Fråga vid minsta tvekan

Innan du kodar, skapar filer, ändrar styrdokument eller skriver till GitHub:

1. Finns det mer än en rimlig tolkning? Fråga.
2. Saknas mapp, filnamn, gren, publik eller omfattning? Fråga.
3. Är det oklart om användaren själv ska committa, eller om agenten ska pusha? Fråga.
4. Gissa inte viktiga val. En konkret fråga slår en felplacerad leverans.

Om du ändå går vidare: skriv antagandet högst upp («jag tolkar X som Y») så att det går att rätta.

Samma regel finns som globalt Grok-skill `fraga-forst` och som Regel 2 i `RAG/WORKFLOW.md`.

## Git

- Standard: användaren committar och pushar själv.
- Undantag: uttrycklig begäran («pusha till GitHub», «lägg filen i repot»).
- Nya HTML-sidor ska ha `index.html` som startsida i sin mapp och **båda** hörn-länkarna `{ } GitHub` (nedre vänster) och `</> teknik` (nedre höger) i samma leverans, enligt `.cursor/rules/horn-lankar-github-teknik.mdc`.

## README: live-sida överst, avsnittet `## Repo` sist

Varje mapp-`README.md` har två fasta platser:

1. **Överst, direkt under rubriken:** live-sidan, om mappen har en GitHub Pages-sida (`index.html`). Klickbar länk:
   `**Live-sida (GitHub Pages):** [https://kentlundgren.github.io/AI-teknik/<sökväg>/](https://kentlundgren.github.io/AI-teknik/<sökväg>/)`
2. **Sist, som sista avsnitt:** `## Repo` med två rader, GitHub-adressen och den lokala sökvägen på Kents dator (som kod, inte länk):
   ```markdown
   ## Repo

   - GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/<sökväg>
   - Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\<sökväg med \>`
   ```

Ingen annan rad i README:n anger repo, GitHub-adress eller lokal sökväg till mappen själv, och ingenting står efter `## Repo`. En `**Lokal mapp:**`-rad överst används inte. Regeln gäller även README-filer som skript genererar eller uppdaterar.

Överliggande README som listar mappen ska också ha live-länken. Finns ingen live-sida än, ska README inte låtsas det. Se Regel 6 i `RAG/WORKFLOW.md` och Grok-skill:et `readme-live-lank`.

## Skills

Skills ligger direkt under repots rot, i `.claude/skills/<namn>/`. Det läses av Claude Code och Cursor. Ska Grok Build också använda en skill behövs en tunn pekare i `.grok/skills/<namn>/` som pekar på den fullständiga filen. Det finns ännu inga sådana pekare här, och om Grok hittar `.claude/skills/` själv är inte verifierat: kör `grok inspect` i repot för att se. Skills som gäller alla repon har en tunn pekare globalt i `~/.claude/skills/` (t.ex. `humanizer-ton`, `ai-prompt-modes` — se [Agents/](https://kentlundgren.github.io/AI-teknik/Agents/), Del C). Fullständigt resonemang, källor och vad som är osäkert: Regel 4 i skillen `kent-meta-regler-for-code`. Pedagogik om `AGENTS.md` kontra `CLAUDE.md`: live-sidan [Agents/](https://kentlundgren.github.io/AI-teknik/Agents/).

Här skedde en uppdatering 2026-10-02: avsnittet lades till.

## Grilla före planering

Före en PRD, spec, design-doc eller större kodändring: läs och följ skillen [grilla-mig](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/grilla-mig/SKILL.md) (frågor i omgångar med föreslagna svar, inget byggs före bekräftelse). När PRD:n skrivs gäller [djupa-moduler-prd](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/djupa-moduler-prd/SKILL.md). Gäller inte små rättelser.

Här skedde en uppdatering 2026-12-21: avsnittet lades till.

## Text och prompt-lägen i det här repot

`AGENTS.md` ska förbli kort: **läs inte in hela skill-filer i varje session**. Ladda full [`SKILL.md`](./.claude/skills/) först när uppgiften kräver det.

- **Löpande text åt Kent** (blogg, LinkedIn, PRD, README-brödtext, kommentarer i hans namn): läs och följ [humanizer-ton](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/humanizer-ton/SKILL.md). Gäller inte ren kod, HTML-kommentarer, källförteckningar eller tabeller med bara siffror.
- **Komplex analys, beslut under osäkerhet, prompt-teknik eller när text ska låta mänsklig med snabba lägen** (L99, OODA, `/ghost`): läs [ai-prompt-modes](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/ai-prompt-modes/SKILL.md) och påminn kort om passande mode när det tydligt hjälper.
- **humanizer-ton före blader/humanizer** i det här repot; kör inte två humanizer-skills parallellt.

Här skedde en uppdatering 2026-12-02: avsnittet lades till.

## Månadsrapport

Skriver Kent nyckelordet **månadsrapport** (eventuellt med månad), eller frågar "vad har jag gjort den här månaden?": läs skillen [kent-manadsrapport](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/kent-manadsrapport/SKILL.md) och följ den. Den räknar projekt över alla Kents repon och kräver att du kan köra Python och Git på hans dator. Färdiga rapporter finns i [Manadsrapport/](https://github.com/kentlundgren/AI-teknik/blob/main/Manadsrapport/README.md). Lokalt ligger skillen i `C:\Users\kentl\OneDrive\AI\AI-teknik\.claude\skills\kent-manadsrapport`. Committa och pusha inte på eget initiativ.

## AutoHotkey

Master är [`IT/AutoHotkey/kents_Autohotkey.ahk`](https://github.com/kentlundgren/AI-teknik/blob/main/IT/AutoHotkey/kents_Autohotkey.ahk) (lokalt `C:\Users\kentl\OneDrive\AI\AI-teknik\IT\AutoHotkey\`). Läs skillen [kent-autohotkey](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/kent-autohotkey/SKILL.md) innan filen ändras.

**Påminn alltid om omladdning.** Varje svar där `.ahk`-filen har ändrats slutar med: tryck **Ctrl+Alt+R** och kontrollera med **Ctrl+Alt+K** att rubriken visar det nya versionsnumret (skriv ut numret). Utan omladdning kör AutoHotkey den gamla versionen.

Repot är publikt: inga lösenord, personnamn bara som initialer.

Här skedde en uppdatering 2026-12-16: avsnittet lades till.

## Källor

Harvardstil enligt Grok-skill:et `kent-referens` och Regel 3 i `RAG/WORKFLOW.md`.
Synlig hel URL är standard. **Den utskrivna URL:en ska vara klickbar** — i HTML `<a href="URL">URL</a>`, i Markdown `[URL](URL)`. En adress som bara står som text är fel. Kontrollera att länken fungerar innan den publiceras. Relevansnot i kursiv parentes efter varje post. Noten säger vad källan innehåller och varför den är med, aldrig vad som är läst ("abstract läst", "sidan läst", "hela artikeln inte"); förbehåll om själva källan (förtryck, ingen metod redovisad) står kvar. Detaljer: punkt 15 i skillen `kent-referens-skill`.

## Formaterad kod, inte minifierad (bekräftat 2026-12-09)

Kent följer ändringar som diff i Cursor och läser koden.

- Skriv HTML, CSS, JavaScript och JSON formaterat: ett element, stycke eller en tabellrad per rad, med tydliga avsnitt.
- Gäller även kod som skript genererar: låt skriptet lägga in radbrytningar, och skriv JSON med `indent`.
- Minifiera bara när Kent ber om det.
- Kontrollera före leverans att filen inte har orimligt långa rader.

## Ton

Pedagogisk, precist om status och osäkerhet, inga påhittade bibliotek eller citat.
På live-sidor och tillhörande README (Skills, Agents, RAG): text till **vem som helst**,
inte chatt-tilltal – t.ex. ”en tumregel är …”, inte ”din tumregel …”. Se `.cursor/rules/horn-lankar-github-teknik.mdc`, avsnittet om ton.

*Uppdaterad 2026-09-12: klickbara URL:er i källförteckning.*
*Uppdaterad 2026-10-29: README har live-sidan överst och avsnittet `## Repo` (GitHub och lokal sökväg) sist.*
*Uppdaterad 2026-12-02: avsnittet «Text och prompt-lägen i det här repot» (när humanizer-ton och ai-prompt-modes ska läsas, utan att alltid ladda dem).*
*Uppdaterad 2026-12-02: länk till pedagogiska sidan Agents/ och pekar-skills humanizer-ton och ai-prompt-modes.*
*Uppdaterad 2026-12-02: ton för live-sidor (neutral adressering, hänvisning till horn-lankar-regeln).*
*Uppdaterad 2026-12-09: formaterad kod, inte minifierad.*
*Uppdaterad 2026-12-16: avsnittet «AutoHotkey» (master, skillen kent-autohotkey och påminnelsen om omladdning).*
*Uppdaterad 2026-12-21: avsnittet «Grilla före planering» (skillsen grilla-mig och djupa-moduler-prd).*
