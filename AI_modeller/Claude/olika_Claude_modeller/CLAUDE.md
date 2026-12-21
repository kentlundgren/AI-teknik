# Projekt: Syntestext + kodning — Claudes ekosystem, Cursor, Git, GitHub

## Vad detta är
Arbetsmapp för att skriva en bloggtext och bygga en liten kodningsövning ("Claude-kompassen")
om hur man hittar rätt bland Claudes olika ingångar (claude.ai webb, Claude-appen,
kommandotolken/Cursor), verktyg (Chat, Projects, Artifacts, Cowork, Code), AI-modeller, samt
hur det kopplar vidare till Cursor, Git och GitHub — och hur styrfiler (CLAUDE.md, AGENTS.md,
SKILL.md) formar samarbetet. Skrivs av Kent Lundgren, publiceras på klel.wordpress.com.

Denna fil är själv ett exempel på ämnet: den visar hur CLAUDE.md ger Claude Code persistent
projektkontext mellan sessioner.

## Käll-inlägg som syntesen bygger på
- [Claude Cowork, Cursor och Claude Code – tre verktyg, ett arbetsflöde](https://klel.wordpress.com/2026/06/01/claude-cowork-cursor-och-claude-code-tre-verktyg-ett-arbetsflode/) (1/6 2026)
- [Tappade bort mig i Claudes ekosystem](https://klel.wordpress.com/2026/07/27/tappade-bort-mig-i-claudes-ekosystem/) (27/7 2026)
- [Namnet 'main' betyder inte alltid main](https://klel.wordpress.com/2026/07/28/namnet-main-betyder-inte-alltid-main/) (28/7 2026)

## Bilder (i `Bilder/`-mappen, ska väva in i text + kod, inte bara illustrera)

**Tillägg 2/8 2026:** alla bilder som tidigare låg direkt i projektroten flyttades
till en egen `Bilder/`-mapp, för att hålla rotmappen ren. Alla kopplingar
(index.html, denna fil, bloggtextutkast, skillen `claude-kompassen-konventioner`)
uppdaterades samtidigt.

1. `Bilder/Clalude_ai_tre_saker_i_en__260729.jpg` — claude.ai webb: Chat/Code/Cowork på en startsida
2. `Bilder/Clalude_appen_tre_saker_i_en__260729.jpg` — Claude-appen: samma tre, annan layout
3. `Bilder/kör_igång_Clalude_i_kommandotolken_260729.jpg` — Claude Code i fristående kommandotolk
4. `Bilder/GitHub_CLI_authentication_expired_260729.jpg` — gh-autentisering, ej inloggad (diagnostiserat)
5. `Bilder/Claude_i_Cursor.jpg` — Claude Code dubbelt inuti Cursor (sidopanel + terminal samtidigt)

Även invävda i index.html: `Bilder/Globala_Claude_skills_260729.jpg` och
`Bilder/projektet_i_GitHub_260729.jpg` (repo-skärmdumpen).

Används bara i `bloggtext-utkast-surface-harness.md` (utkast, inte
publicerat): `Bilder/Claude_i_Cursor_steg2.jpg`, `Bilder/projektet_i_GitHub_bild2_260729.jpg`.

**Tillägg 2/8 2026, samma dag: två nya, illustrerade bilder tillkom, kopplade
till dagens PRD/SPEC.md-arbete.** Används i LinkedIn-artikeln
[Min "samvaro" med Claude](https://www.linkedin.com/pulse/min-samvaro-med-claude-kent-lundgren-gdjee/)
(2/8 2026) — inte (ännu) i `index.html`. Kandidater för återanvändning direkt
i kompassen, särskilt den andra:

- `Bilder/Claude_kompassens_fas0_260802.jpg` — illustration i tre steg: "Fråga
  hellre en gång för mycket" → "Riktigt samtal innan kod" → "Formell PRD
  (Fas 0) + ibland SPEC". Speglar den personliga utvecklingsresan i
  LinkedIn-artikeln, inte kompassens fulla struktur.
- `Bilder/Claude_kompassens_tre_faser_260802.jpg` — en lagrad
  översiktsbild av hela kompassen: Fas 0 (PRD, ibland SPEC.md) i kärnan,
  Fas 1 (levande styrfiler: CLAUDE.md/AGENTS.md/SKILL.md), Fas 2 (val av
  yta: CLI/desktop/Cursor), Fas 3 (Cursor + Git → GitHub Pages) som yttre
  lager, med "Claude-kompassen" märkt som kompassnålen överst. Den här är
  den starkaste kandidaten att väva in direkt i kompassen — den visar i
  bildform exakt det index.html redan beskriver i text och kort, men har
  ingen egen samlad översiktsbild av idag.

Ej refererade någonstans ännu (flyttade oförändrat, ingen koppling att
uppdatera): `Bilder/Claude_Cowork_och_Claude_Code.jpg`,
`Bilder/Filer_som_styr_samarbetet_bl_a_Skills_på_tre_olika_nivåer.jpg`,
`Bilder/Globala_Claude_skills__260729.jpg` (obs, dubblett-likt filnamn —
dubbelt understreck, skilj från punkten ovan), `Bilder/ratt_mapp.jpg`.

## Status
**Klart och publicerat** (29–30/7 2026): bloggtext, verktyg och LinkedIn-inlägg alla
publicerade. Filer och länkar:
- `bloggtext-utkast-surface-harness.md` — källan till bloggtexten. Publicerad:
  [En bild av Claudes ekosystem](https://klel.wordpress.com/2026/07/29/en-bild-av-claudes-ekosystem/)
  (29/7 2026, disposition "B" — speglar verktygets Fas-struktur).
- `index.html` — Claude-kompassen, publicerad live via GitHub Pages på
  https://kentlundgren.github.io/AI-teknik/AI_modeller/Claude/olika_Claude_modeller/
  Åtta sektioner med ankarlänkar: `#kedjan`, `#styrfiler`, `#ytor`, `#steg2`, `#steg3`,
  `#steg4`, `#sammanfattning`, `#kallor` (`#fas0`–`#fas3` finns kvar som alias).
  Sedan version 2.0 (21/12 2026) finns en enda numrering, stegen i `#kedjan`:
  1 grilla, 2 PRD med djupa moduler, 3 kod, 4 Cursor och GitHub, 5 förbättrad
  arkitektur vid behov. Styrfiler och ytor är onumrerade förutsättningar. Bilderna
  i `Bilder/` använder den tidigare indelningen i Fas 0–3.
- LinkedIn: [Vilken är din Claude favorit](https://www.linkedin.com/pulse/vilken-%C3%A4r-din-claude-favorit-kent-lundgren-atqye/)
  (30/7 2026, Kents egen slutredigering).
- `README.md` (denna mapp), `../README.md` (Claude-mappen) och repots rot-`README.md`
  alla uppdaterade för att spegla Fas-strukturen och de publicerade länkarna.
- Projektnivå-skills i `.claude/skills/`: `claude-kompassen-konventioner` (struktur för
  `index.html`) och `kent-advanced-rag` (kopia, se nedan).

**Tillägg efter 30/7 2026 (Fas 0 vuxit, PRD-process etablerad):** Fas 0
utökades från ett PRD-kort till två — PRD och `SPEC.md` (2/8 2026, se
`PRD/PRD_spec.md` och blogginlägget
[Behöver jag en spec.md?](https://klel.wordpress.com/2026/08/02/behover-jag-en-spec-md/)).
Fas 1 fick ett fjärde kort, RAG (1/8 2026, se `PRD/PRD_rag.md`). PRD-processen
själv är nu dokumenterad i `PRD/PRD_generell.md` — inklusive en stående
delfråga som varje ny PRD i vilket projekt som helst ska ställa: *"Behövs
ett SPEC.md-steg härifrån?"* Tre PRD:er är klara i mappen `PRD/`:
`PRD_mappkontroll.md`, `PRD_rag.md`, `PRD_spec.md`.

Fullständig, löpande plan (med all bakgrund/research) finns i:
`C:\Users\kentl\.claude\plans\abstract-leaping-lark.md`

## Skill-inventering

Skills finns på tre nivåer och fyra mappar. Vilka verktyg som når en skill beror på
var den lagras — inte bara på nivån. Matris nedan:

| Mapp/plats | Claude Code | Cursor agent | Claude Cowork |
|---|---|---|---|
| `.claude/skills/` (projekt) | ✓ | ✓ | ✗ |
| `C:\..\.claude\skills\` (global) | ✓ | ✓ | ✗ |
| `C:\..\.cursor\skills\` | ✗ | ✓ | ✗ |
| `C:\..\.cursor\skills-cursor\` | ✗ | ✓ | ✗ |
| Cowork AppData-mapp | ✗ | ✗ | ✓ |
| Kontoanknuten (claude.ai) | ✗ | ✗ | ✓ |

**Placeringsregel (2026-10-02):** repo-skills ligger direkt under repots rot, i `.claude/skills/`, inte i en undermapp. Cursor läser också `.agents/skills/`, `.cursor/skills/` och `.codex/skills/`. Grok Build läser `.grok/skills/` på projektnivå. Claude Code läser inte `.agents/skills/` än. Tabellen ovan har inte någon kolumn för Grok. Fullständigt resonemang med källor: Regel 4 i `kent-meta-regler-for-code`.

**Nivå 1 — Projektnivå** — `.claude/skills/` i den här mappen:
- Når dem: **Claude Code** och **Cursor agent**. Inte Cowork.
- `claude-kompassen-konventioner` — konventioner för index.html i detta projekt
- `kent-advanced-rag` — **kopia** (ej auktoritativ, se varningsruta i filen) av
  den globala skillen med samma namn. Ligger här bara för synlighet/länkbarhet
  på GitHub, eftersom den globala `.claude`-mappen inte ingår i något repo.
  Tillkom 1/8 2026 under `PRD/PRD_rag.md`.

**Nivå 2 — Global på datorn:**
- `C:\Users\kentl\.claude\skills\` — når dem: **Claude Code** och **Cursor agent**:
  `humanizer_ton`, `kent-advanced-rag` (ny, 1/8 2026 — Advanced RAG-policy från
  `AI-teknik/RAG/agents.md`/`skills.md`, tillämpad manuellt), `kent-bygg-sidor`,
  `kent-meta-regler-for-code`, `kent-respons`, `kent-skrivstil`, `skills-meta-guide`
- `C:\Users\kentl\.cursor\skills\` — når dem: **Cursor agent** (ej Claude Code):
  `bjerred-firebase-sync`, `firebase-backend`
- `C:\Users\kentl\.cursor\skills-cursor\` — når dem: **Cursor agent** (ej Claude Code):
  automate, canvas, create-hook, create-rule, create-skill, loop, sdk m.fl.

**Nivå 3 — Kontoanknuten/Cowork** — når dem: **Claude Cowork** och **claude.ai** (ej Claude Code, ej Cursor):
- `kent-ekosystem-analys` — sammanfattar Claudes ekosystem-förståelse.
  Skapad 30/7 2026, Kent anser att den är korrekt.

**Regel vid all skill-hantering:**
När vi diskuterar, uppdaterar, justerar eller skapar en skill — oavsett anledning —
ska Claude Code alltid tydligt ange:
1. **Skillens namn** (t.ex. `kent-skrivstil`)
2. **Nivå** (1 = projektnivå, 2 = global på datorn, 3 = kontoanknuten)
3. **Exakt sökväg** (t.ex. `C:\Users\kentl\.claude\skills\kent-skrivstil\SKILL.md`)

Detta för att undvika att fel skill redigeras — samma skillnamn kan förekomma på flera
nivåer samtidigt utan att vara synkade, vilket redan inträffat (kent-skrivstil, 30/7 2026).
Om det råder minsta tvekan om vilken skill som avses: fråga Kent innan något redigeras.

## Arbetsregler (generella, gäller detta och liknande projekt i AI-teknik-repot)

- **Git commit/push: normalt gör Kent detta själv via Cursor.** Det ger kontroll och
 medvetenhet varje gång något publiceras. Claude Code föreslår aldrig commit/push
 proaktivt och kör det aldrig utan att bli tillfrågad. Read-only git-kommandon
 (status, diff, log, remote -v) för diagnostik är alltid okej.
 **Undantag:** om Kent uttryckligen ber Claude Code att committa och/eller pusha — t.ex.
 om Cursors egna commit/push-funktion hänger sig (inträffade 30/7 2026) — kör Claude
 Code dessa kommandon direkt. Det är Kents explicita önskan som avgör.
- **README-konvention:** så fort ett nytt delprojekt eller en ny uppsättning filer skapas
  i ett repo (särskilt ett som publiceras via GitHub Pages) ska en `README.md` skapas i
  samma mapp — kort projektbeskrivning + länk till Live Page-URL:en. Mönster redan etablerat
  i samma repo: `Skills/README.md`, `RAG/README.md`.

## Källhantering
Harvard-format, klickbara länkar i löptext, inga gissade URL:er. Modellnamn och tekniska
påståenden (t.ex. CLAUDE.md vs AGENTS.md-stöd i olika verktyg) verifieras mot primärkälla
innan publicering — sekundära SEO-blogg-källor har visat sig motsägelsefulla sinsemellan.
Källförteckningar listas alltid i alfabetisk ordning (författare/organisation/titel),
aldrig kronologisk — standard Harvard-praxis. Flera verk av samma författare grupperas
ihop och behåller sin inbördes a/b/c-ordning (kronologisk, för disambiguering), men
gruppen som helhet placeras enligt författarnamnets bokstavsordning. Se `sourcesData`
i `index.html` för tillämpningen (uppdaterat 31/7 2026, efter tidigare kronologisk ordning).
**Annoterad källförteckning (tillagt 1/8 2026):** varje referens avslutas med en kort,
egen mening inom parentes som sammanfattar vad källan handlar om och/eller varför den är
med — inte bara ren Harvard-referens. Se `PRD/PRD_rag.md`, avsnitt 4e, för exempel och
bakgrund. Gäller nya källor framåt, skriver inte om befintliga poster retroaktivt.
**Källförteckningar i WordPress-blogginlägg (tillagt 1/8 2026):** skriv varje källa som
ett fristående stycke (tom rad mellan, ingen punktlista, ingen kursiv titel) — aldrig en
punktlista med flerradiga, indragna poster, det tolkas olika beroende på om Kent klistrar
in renderat innehåll eller rå markdown-text. Fullständig bakgrund och felsökning i
`kent-skrivstil`-skillen (nivå 2, global,
`C:\Users\kentl\.claude\skills\kent-skrivstil\SKILL.md`, avsnitt "Källhantering") och i
minnet `feedback-wordpress-paste-long-lines`.
