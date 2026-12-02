---
name: ai-prompt-modes
description: Use when working with generative AI (especially Claude) and wanting smarter results via prompt prefixes/modes such as L99 (maximum expert depth), OODA (Observe-Orient-Decide-Act decision loop), /ghost (human-like writing), ARTIFACTS, or similar. Describes the modes, when to use them, and proactively reminds the user of relevant ones when a task fits. Also searches occasionally for new similar commands/modes for working smarter with AI models. Activate on complex decisions, deep analysis, writing that should sound human, or questions about prompt techniques and AI productivity.
metadata:
  type: workflow
  version: "1.0"
  created_via: conversation
  purpose: Make prompt modes like L99, OODA and /ghost visible and usable for smarter generative AI work, with periodic discovery of new ones
  created: 2026-12-02
  last_updated: 2026-12-02 09:22 CEST (Stockholm)
---

## Senaste ändringar
- **2026-12-02 09:22 CEST (Stockholm)**: Lade till installationsinstruktioner för Humanizer-skillen (blader/humanizer) via Claude Code plugin-kommandon.
- **2026-12-02 09:10 CEST (Stockholm)**: Lade till sektion om skillnader och likheter mellan /ghost och Humanizer-skillen (blader/humanizer), förklaring av namnet "ghost", samt andra sätt att humanisera text.
- **2026-12-02 08:55 CEST (Stockholm)**: Skapade skill:et. Beskriver L99, OODA, /ghost och liknande prompt-modes. Inkluderar instruktioner för proaktiv påminnelse när det passar och periodisk sökning efter fler liknande kommandon.

# AI Prompt Modes – L99, OODA, /ghost och liknande

## Syfte
Detta skill gör prompt-prefix och modes för att arbeta smartare med generativ AI synliga och användbara. Fokus ligger på community-upptäckta mönster som fungerar särskilt bra med Claude (claude.ai, Projects, Claude Code), men som ofta kan överföras till andra modeller genom explicit instruktion.

Målet är att användaren oftare får djupare analys, tydligare beslut och mer mänsklig text – utan att behöva skriva långa instruktioner varje gång.

## När aktivera
Aktivera när:
- Användaren ställer en komplex analytisk eller arkitekturell fråga.
- Ett beslut under osäkerhet eller tidspress ska fattas.
- Text ska skrivas som ska låta naturlig/mänsklig (mail, kommentarer, blogg, dokumentation).
- Användaren frågar om prompt-tekniker, "secret codes", eller hur man får bättre resultat från AI.
- Det finns anledning att påminna om möjligheten att jobba smartare.

## De viktigaste modes

### L99 – maximal djup och expertis
Skriv `L99` (eller “respond at expertise level 99”) **i början** av prompten.

- Mindre hedging (“det beror på…”)
- Mer konkret rekommendation och skarp åsikt
- Djupare teknisk, arkitekturell eller analytisk genomgång
- Längre och mer praktiska svar

**Bäst för:** Svåra beslut, arkitektur, komplex debug, strategiska frågor, när du vill ha en skarp expertåsikt istället för en översikt.  
**Undvik:** Enkla uppslag och ja/nej-frågor.

### OODA – beslutsram
OODA = **Observe → Orient → Decide → Act** (John Boyd).

Skriv `OODA` (eller “Använd OODA-loop”) **i början** av prompten. Modellen strukturerar då svaret i de fyra faserna och tvingar fram ett beslut + nästa steg.

**Bäst för:** Beslut under tidspress eller osäkerhet, incidenter, val mellan alternativ, när du vill ha klarhet och en konkret handling.  
**Mindre bra för:** Långsiktig strategi eller rent kreativa uppgifter (där passar L99 bättre).

### /ghost – mer mänsklig text
Prefixet `/ghost` får modellen att skriva om texten och ta bort typiska AI-mönster (överanvändning av tankstreck, hedging, polerad “AI-rytm”, “I hope this helps”-stil).

**Bäst för:** Mail, Slack, dokumentation, LinkedIn-kommentarer, blogginlägg eller annan text där det ska låta naturligt och mänskligt.

### /ghost vs Humanizer-skillen – skillnader och likheter

**Humanizer** (främst [blader/humanizer](https://github.com/blader/humanizer), hög-stjärnig community-skill) är en mer systematisk approach baserad på Wikipedia:s "Signs of AI writing". Den identifierar och skriver om specifika mönster (t.ex. "Not X but Y", forced triads, "Let that sink in", inflated significance, chatbot residue, overused AI-words som "delve") samtidigt som den bevarar mening och fakta. Den kan visa first rewrite + kritik + final version, och stödjer voice matching med skrivprov. Den fungerar som installerad skill i Claude Code, Codex m.fl. och syftar till mänsklig läsbarhet (inte primärt att lura detektorer – de flesta output flaggas fortfarande).

**/ghost** är en enkel, snabb prompt-prefix/community-konvention. Den triggar en mer avslappnad, mindre polerad stil (färre tankstreck, mindre hedging, mindre "AI-rytm") men är mindre systematisk och pålitlig än en full Humanizer-skill. Resultatet varierar mer.

**Likheter:** Båda vill ta bort typiska AI-tells och göra texten mer naturlig/mänsklig. Båda är community-drivna, inte officiella Anthropic-features.

**Skillnader:**
- /ghost: Lätt, snabb, en rad i prompten. Bra för snabba omskrivningar.
- Humanizer: Djupare, mönsterbaserad checklista, bättre för längre texter där man vill bevara claims exakt. Kräver installation eller explicit instruktioner.

**Varför heter det "ghost"?**  
Det finns ingen officiell förklaring från Anthropic. Namnet är community-upptäckt och har fastnat som shorthand för "gör så att det inte låter som AI / skriv som en människa". En teori (från vissa analyser) är att det lånats från spel-cheat-koder (t.ex. Unreal/Doom där `ghost` låter dig flyga genom väggar – "osynlig" eller "genom systemen"). I praktiken är det bara en etikett som modellen lärt sig associera med en viss skrivstil från många användarexempel. Det är inte en dold funktion eller riktig slash-command i Claude Code (där det ofta ger "Unknown skill").

### Andra sätt att humanisera text
- **Explicit prompt med checklista**: Lista konkreta saker att undvika (em-dashes, "I hope this helps", forced lists of three, hedging, "Furthermore/However", polished closers) och be om varierad meninglängd + specifika detaljer.
- **Wikipedia Signs of AI writing**: Använd som bas (som Humanizer gör) – https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing.
- **Voice matching**: Ge 2–3 stycken eget skrivprov och be modellen matcha rytm, ordval och quirks.
- **Custom Style / Persona**: I Claude (Projects eller Styles) spara en stil baserad på egna texter.
- **Andra skills**: Det finns flera liknande (t.ex. Cam3L1/ghost-skill som mer aggressivt riktar sig mot detektorer, eller generiska "humanize-ai-writing"-prompter).
- **Efterbearbetning**: Skriv först normalt, sedan "Humanize this text" eller kör genom Humanizer-skillen.
- **Manuell redigering**: Lägg till små imperfektioner, personliga exempel, kortare meningar och ta bort överdrivet formella övergångar.

Rekommendation: Använd /ghost för snabba saker. För viktigare texter (blogg, LinkedIn, rapporter) – kombinera med Humanizer-approach eller explicit mönsterlista. Testa alltid mot hur det låter för en människa.

### Installera Humanizer i Claude Code
Humanizer (blader/humanizer) kan installeras som plugin i Claude Code:

```
/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer
```

Kräver Claude Code version **2.1.142 eller nyare**.

Aktivera sedan med:
```
/humanizer
[klistra in texten]
```

Eller naturligt: “Humanize this text: …” eller “Humanize the prose in docs/fil.md”.

På äldre versioner av Claude Code:
```
npx skills add blader/humanizer --global --agent claude-code
```

För Claude.ai / Desktop: Ladda ner ZIP från repot och ladda upp som skill i Settings.  
I andra verktyg (Codex, Cursor m.fl.) finns motsvarande installationsvägar via `npx skills add`.

### Andra vanliga
- **ARTIFACTS**: Strukturerar output som numrerade konkreta leveranser. Bra när flera delar ska produceras.
- **/godmode**: Maximal djup och längd (varierande resultat, ibland överhypat).
- **SCAFFOLD**: Full projektuppsättning från scratch.

**Notera:** Dessa är inte officiella systemkommandon. De fungerar för att modellen har lärt sig mönstren från träningsdata. Effekt är starkast i Claude. I andra modeller (ChatGPT, Grok, Gemini m.fl.) beskriv vad du vill ha explicit.

## Proaktiv påminnelse (viktigt)
När en uppgift passar för ett av modesen – **påminn kort och konkret** om möjligheten:

- Komplex analys eller arkitektur → “Vill du att jag kör detta med L99 för djupare expertanalys?”
- Beslut under osäkerhet → “Det här låter som ett OODA-läge. Ska jag strukturera enligt Observe-Orient-Decide-Act?”
- Text som ska låta mänsklig → “Ska jag använda /ghost-stil så det låter mindre AI-polerat?”

Gör det naturligt och sparsamt – inte i varje svar, men när det tydligt kan ge bättre resultat. Synliggör möjligheten att jobba smartare.

## Sök efter fler liknande kommandon
Då och då (särskilt när skill:et aktiveras på en ny eller relevant fråga) **sök på nätet** efter fler prompt-prefix, modes eller “secret codes” för att arbeta smartare med generativ AI (Claude, ChatGPT, Grok, Gemini m.fl.).

Exempel på sökningar:
- “Claude L99 OODA ghost prompt modes”
- “Claude prompt prefixes for expert depth”
- “human writing mode Claude /ghost”
- “new Claude prompt frameworks 2026”

Dokumentera intressanta fynd kort i svaret eller föreslå att de läggs till i detta skill. Håll listan levande.

## Hur använda
1. Prefixa prompten med önskat mode (L99, OODA, /ghost …).
2. Eller be agenten köra i det läget.
3. I Claude Code kan vissa finnas som slash-kommandon via plugins.

## Cross-references
- Använd tillsammans med `ai-verktyg-bedomning` när du jämför hur olika modeller reagerar på dessa modes.
- Kombinera med `ai-agent-workflow-patterns` när modes används i agentiska flöden eller kontrollerade system.
- För LinkedIn- eller X-kommentarer som ska låta mänskliga: kombinera med `linkedin-ai-feedback-generator` eller `x-ai-feedback-generator` + /ghost.
- För bloggtexter: `controllerutangranser-blog-generator` + relevant mode.
- I komplexa controller-uppgifter: låt `controller-orchestrator` kalla detta skill tidigt om prompt-teknik kan höja kvaliteten.

## Referenser
- CLSkills (2026) ‘Claude L99 vs OODA vs ARTIFACTS: Tested on 24 Tasks’. *CLSkills*. Tillgänglig på: https://clskillshub.com/blog/claude-l99-vs-ooda-vs-artifacts (Hämtad: 2026-12-02).
- Aj (2026) ‘The Secret Commands Inside Claude Code That Nobody Talks About’. *Medium / Clouded Ventures*. Tillgänglig på: https://www.cloudedventures.com/articles/5-claude-code-prompt-frameworks-that-actually-work-tested-after-1000-hours (Hämtad: 2026-12-02).
- CLSkills (2026) ‘I Found the One Claude Command That Makes AI Writing Undetectable’. Tillgänglig på: https://clskillshub.com/blog/ghost-claude-prompt (Hämtad: 2026-12-02).
- blader (2026) *Humanizer*. GitHub. Tillgänglig på: https://github.com/blader/humanizer (Hämtad: 2026-12-02).
- Wikipedia (2026) ‘Wikipedia:Signs of AI writing’. Tillgänglig på: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing (Hämtad: 2026-12-02).

## Framtida optimering med SkillOpt (när du sitter vid dator)

När du har tillgång till en dator med Python-miljö och LLM API-nycklar, använd **Microsoft SkillOpt** (https://github.com/microsoft/SkillOpt) för att optimera detta skill.

**Snabbstart:**
1. `git clone https://github.com/microsoft/SkillOpt.git && cd SkillOpt`
2. Installera och förbered en task/benchmark baserad på typiska användningsfall (L99 vs vanlig, OODA-beslut, /ghost-text).
3. Kör optimiseringsloop med validation gate.
4. Testa och deploya `best_skill.md` efter review.
