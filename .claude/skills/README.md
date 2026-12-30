# Skills i AI-teknik

**Huvudplatsen** för Kent Lundgrens skills som hör till repot [AI-teknik](https://github.com/kentlundgren/AI-teknik). Varje undermapp har minst en `SKILL.md` som Claude Code och Cursor kan läsa när uppgiften matchar skillens `description` i frontmatter.

Pedagogisk översikt om *vad* en skill är, *var* skills bor globalt kontra per projekt, och hur agentiska arbetsflöden byggs: live-sidan [Skills](https://kentlundgren.github.io/AI-teknik/Skills/) (särskilt Del A–C). Den sidan **länkar hit**; den innehåller inga kopior av `SKILL.md`.

Överliggande agentminne för hela repot: [`AGENTS.md`](../../AGENTS.md).

## Mappstruktur

| Del | Roll |
| --- | --- |
| `SKILL.md` | Kärnan: frontmatter (`name`, `description`) + instruktioner som laddas vid behov |
| `README.md` | Valfri mänsklig översikt (fem skills har egen README; se tabellen nedan) |
| `references/` | Fördjupning som läses vid behov (t.ex. [`kent-agentiska-arbetsfloden`](./kent-agentiska-arbetsfloden/references/)) |
| `LOGG.md`, skript, exempel | Uppföljning, verktyg eller publika exempel utan privat data |

**Version** står i rubriken eller metadata i `SKILL.md`, eller i uppdateringsloggen där. Git-historiken visar ändringar rad för rad.

**Fler läsare, en kopia:** vissa skills finns också som `.skill`-fil eller tunn pekare på Claude-kontot eller i `~/.claude/skills/`. Repot här är den **läsbara masterkopian** för AI-teknik. När kontot och repot skiljer sig åt står det i skillens egen README eller i `SKILL.md`.

**Publik kontra privat:** uppgiftsskills som hanterar persondata (t.ex. jobbsök) har metod och exempel här; riktiga profiler och tillstånd ligger utanför repot. Agentiska exempel som Långkatekesen använder initialer och platshållare i GitHub-versionen.

## Alla skills i den här mappen

| Skill | Version | Kort om vad den gör | Egen README |
| --- | --- | --- | --- |
| [`ai-prompt-modes`](./ai-prompt-modes/) | v1.0 | Prompt-lägen och prefix (L99, OODA, /ghost m.fl.), proaktiva påminnelser och koppling till humanizer-ton | [ja](./ai-prompt-modes/README.md) |
| [`djupa-moduler-prd`](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/djupa-moduler-prd/SKILL.md) | v1.1 | Kräver redan i PRD eller designunderlag djupa moduler med litet gränssnitt som går att testa | — |
| [`grilla-mig`](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/grilla-mig/SKILL.md) | v1.0 | Frågor i omgångar med föreslagna svar före PRD eller större kodändring (efter Matt Pococks `grilling`) | — |
| [`humanizer-ton`](./humanizer-ton/) | v2 | Granskar och skriver om text till Kents röst; 26 AI-mönster och åtta steg utan att ändra fakta | [ja](./humanizer-ton/README.md) |
| [`kent-agentiska-arbetsfloden`](./kent-agentiska-arbetsfloden/) | v7.3 | Metaskill / playbook: designa återkommande flöden med connectorer, riskklassning och tio faser | [ja](./kent-agentiska-arbetsfloden/README.md) |
| [`langkatekesen-protokoll`](./langkatekesen-protokoll/) | v6 | Uppgiftsskill: protokollembryo vid kallelse och granskning före justering (referensexempel ovan) | [ja](./langkatekesen-protokoll/README.md) |
| [`kent-jobbsok-sortering`](./kent-jobbsok-sortering/) | v0.3 | Agent under uppbyggnad: tre jobbförslag per runda, människan väljer och skickar själv | [ja](./kent-jobbsok-sortering/README.md) |
| [`kent-ai-arbetssatt`](./kent-ai-arbetssatt/) | v4 | Bekräftat arbetssätt med generativ AI (verktyg, PRD, verifiering, samma ämne i flera medier) | — |
| [`kent-autohotkey`](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/kent-autohotkey/SKILL.md) | v1.0 | Ändra AutoHotkey-skriptet: nytt kommando, versionsrutin, påminnelse om omladdning, felsökning | — |
| [`kent-hitta-projekt`](./kent-hitta-projekt/) | — | Bred sökning i kända platser efter tidigare AI-projekt («sök:», «var har jag gjort X») | — |
| [`kent-interaktiv-rangordning`](./kent-interaktiv-rangordning/) | v1.3 | Rangordning på webbsida med valfritt namn och Supabase (referens: `AI_anvandning/NF`) | — |
| [`kent-manadsrapport`](./kent-manadsrapport/) | v1.4 | Topplista över månadens projekt via Git-historik (`manadsrapport.py` + skill) | — |
| [`kent-paverka-ai-verktyg`](./kent-paverka-ai-verktyg/) | v5 | Hitta, rösta och kommentera feature requests; logg i `LOGG.md` | — |
| [`kent-presentationer`](./kent-presentationer/) | v15 | Mönster för självspelande presentationer (motor + data, hastigheter, `Nr1`/`Nr2`) | — |
| [`kent-projektstruktur`](./kent-projektstruktur/) | v1.0 | Var ny kod, fil eller mapp ska ligga; redovisa alternativ när något skapas | — |
| [`skill-analys`](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/skill-analys/SKILL.md) | v1.5 | Rapport över skills (användning, värde, rensning) med underlag från [skill-samlingen](https://kentlundgren.github.io/AI-teknik/Skills/samling/); frågar före radering | — |

Skills som bara gäller **en del av repot** kan ligga närmare innehållet, till exempel [`kent-advanced-rag`](../../AI_modeller/Claude/olika_Claude_modeller/.claude/skills/kent-advanced-rag/) under Claude-kompassen.

## Hur skills grupperas

| Grupp | Skills |
| --- | --- |
| Agentiskt arbete | `kent-agentiska-arbetsfloden`, `langkatekesen-protokoll`, `kent-jobbsok-sortering` |
| Arbetssätt och struktur | `kent-ai-arbetssatt`, `kent-projektstruktur`, `kent-paverka-ai-verktyg`, `kent-autohotkey`, `djupa-moduler-prd`, `grilla-mig` |
| Innehåll och webb | `kent-presentationer`, `kent-interaktiv-rangordning`, `humanizer-ton`, `ai-prompt-modes` |
| Översikt och uppföljning | `kent-hitta-projekt`, `kent-manadsrapport`, `skill-analys` |

## Ny skill här

1. Skapa mappen `.claude/skills/<namn>/` med `SKILL.md` (frontmatter med tydlig `description`: *vad* och *när*).
2. Lägg till `README.md` om skillen är större, har referensfiler eller behöver förklara publik/privat gräns.
3. Uppdatera vid behov live-sidan under [`Skills/`](../../Skills/) om skillen hör till agentiska arbetsflöden eller ska vara pedagogiskt synlig.
4. För skills som ska gälla **alla** Kents repon: tunn pekare i `~/.claude/skills/` enligt [`AGENTS.md`](../../AGENTS.md). Steg-för-steg och diagram: live-sidan [`Agents/`](../../Agents/).

## Pekar-skills (globalt, alla repon)

Master ligger här; på datorn finns tunna kopior under `C:\Users\kentl\.claude\skills\`:

| Namn | Master i det här repot | Global pekare |
| --- | --- | --- |
| `humanizer-ton` | [`humanizer-ton/`](./humanizer-ton/) | `~/.claude/skills/humanizer-ton/` |
| `ai-prompt-modes` | [`ai-prompt-modes/`](./ai-prompt-modes/) | `~/.claude/skills/ai-prompt-modes/` |
| `djupa-moduler-prd` | [`djupa-moduler-prd/`](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/djupa-moduler-prd/SKILL.md) | `~/.claude/skills/djupa-moduler-prd/` |
| `grilla-mig` | [`grilla-mig/`](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/grilla-mig/SKILL.md) | `~/.claude/skills/grilla-mig/` |
| `kent-ai-arbetssatt` m.fl. | respektive mapp | pekare enligt samma mönster |

Legacy: `humanizer_ton` (underscore) är avvecklad och ska inte konkurrera med `humanizer-ton`.

## Relaterat

- Projektets startsida: [`README.md`](../../README.md)
- Skills-live-sida: [https://kentlundgren.github.io/AI-teknik/Skills/](https://kentlundgren.github.io/AI-teknik/Skills/)
- Agents-live-sida (AGENTS.md, CLAUDE.md, pekare): [https://kentlundgren.github.io/AI-teknik/Agents/](https://kentlundgren.github.io/AI-teknik/Agents/)
- Färdiga månadsrapporter: [`Manadsrapport/`](../../Manadsrapport/)

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/.claude/skills
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\.claude\skills`