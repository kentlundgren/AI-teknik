---
name: skill-analys
description: "Analysera användarens skills objektivt och subjektivt. Visar användning, värdering, utvecklingspotential och rensningskandidater. Bygger vidare på tidigare analyser. Aktiveras när användaren ber om skill-analys, skillanalys, analysera mina skills eller liknande."
metadata:
  type: workflow
  version: "1.4"
  created_via: conversation
  purpose: Recurring meta-analysis of the user's skills with both usage tracking and subjective value
  created: 2026-12-30
  last_updated: 2026-12-30 12:10 CEST (Stockholm)
---

# Skill-analys (version 1.4 – senast uppdaterad 2026-12-30 12:10 CEST)

Producera en tydlig, konsekvent rapport över användarens skills varje gång han ber om en "skill-analys".

**Aktuell version:** 1.4  
**Senast uppdaterad:** 2026-12-30 12:10 CEST (Stockholm)

## När du ska använda detta skill
- Användaren skriver "skill-analys", "analysera mina skills", "vilka skills används mest/minst" eller liknande.

## Arbetsgång

1. Läs in den senaste analysen från `references/usage-and-value.md` (om den finns).
2. **Radera skills på raderingslistan:** Läs `references/deletion-list.md`. För varje skill i listan, om katalogen finns under `/root/.grok/server-skills/<namn>/` → radera den med `rm -rf`. Verifiera att de är borta.
3. **Uppdatera användningsräknare (för närvarande bara LinkedIn):** Om `linkedin-ai-feedback-generator` har använts i den aktuella konversationen (användaren bad om LinkedIn-kommentar, feedback eller svar och skillen aktiverades), lägg till en kort daterad rad i `references/usage-counter.md`.

   **Not om användningsräknare (generellt, för flera modeller):**  
   En enkel användningsräknare kan skapas för valfri modell (Grok, Claude, Gemini m.fl.) genom att agenten skriver en kort daterad rad i en `usage-counter.md` varje gång en skill aktiveras. Detta gör skill-analys mer generell och jämförbar mellan olika AI-modeller. Börja med en eller några skills för att hålla token-användningen låg, och utöka efter behov.

4. Räkna aktuellt antal skills dynamiskt: kör `ls /root/.grok/server-skills/ | wc -l` (eller motsvarande) och notera närhet till maxgränsen 50.
5. Extrahera metadata från alla `SKILL.md` (created, last_updated, version där det finns) för att identifiera äldre, nyligen uppdaterade och aldrig uppdaterade skills.
6. Uppdatera loggen med eventuell ny information från den aktuella konversationen (vilka skills som använts, nya värderingar, markeringar som "historisk" m.m.).
7. Producera rapporten enligt formatet nedan.
8. Lägg till 1–2 konkreta förslag på hur själva analysen kan förbättras nästa gång.
9. Spara den uppdaterade loggen i `references/usage-and-value.md`.

## Rapportformat

### Översikt
Kort sammanfattning (dynamiskt räknat antal skills, närmar vi oss 50-gränsen?).

### Skills med högt subjektivt värde
Lista skills som användaren uttryckligen värderar högt, även om de används sällan.  
Exempel: `lordags-dagens-dubbel`, `kolstad-land-besok`.

### Mest använda (bedömt)
Topp 5 baserat på tillgänglig information och mönster.

### Minst använda + lågt värde
Topp 5 kandidater för eventuell borttagning (låg användning + lågt uttryckt värde + inte uppdaterad på länge).

### Historiska skills
Skills som användaren markerat som enbart historiskt intressanta (t.ex. från tidigare jobb). Dessa kan ha pedagogiskt värde för att se hur man arbetade, men prioriteras för borttagning om gränsen på 50 nås och utrymme behövs. Exempel: `bad-uppfoljning-controller` (användes i tidigare jobb i Simrishamns kommun, har nu endast historiskt intresse).

### Utvecklingspotential
Skills som användaren vill göra bättre över tid.

### Förbättringsförslag för nästa analys
1–2 konkreta idéer (t.ex. "lägg till datum för senaste uppdatering", "be användaren sätta värde 1–5 på 3 skills").

### Rensningsprotokoll (vid närhet till 50-gränsen)
När antalet skills är 48–50: producera en prioriterad rensningslista. Prioritera först historiska skills, sedan tidsbundna/specifika med lågt uttryckt värde. Fråga alltid användaren innan något föreslås tas bort. Motivera varje kandidat med värde + ålder + användning.

### Problem med borttagning av skills
Användaren har upprepade gånger haft problem med att skills återskapas efter radering (både via UI på grok.com/skills och via lokal radering i `/root/.grok/server-skills/`). Exempel: berlin-schillerkiez-trip och intervju-skillsen (18–21 aug 2026) har återkommit flera gånger efter borttagning.

**Möjliga orsaker:** Asynkron synkronisering mellan UI och filsystem, automatisk återställning från backup/session-minne, eller annan process som återregistrerar skills.

**Arbetsregel vid borttagning:**
- När användaren ber om att ta bort en eller flera skills: radera katalogerna under `/root/.grok/server-skills/<skill-namn>/` med `rm -rf`.
- Lägg till skillen i `references/deletion-list.md` så att den raderas automatiskt nästa gång skill-analys körs (om den återskapas).
- Verifiera omedelbart med `ls` att de är borta.
- Uppdatera loggen i `references/usage-and-value.md`.
- Notera i rapporten att raderingen skett och att återskapande kan förekomma.
- Om skills återkommer: radera igen och dokumentera det som ett känt problem.

**Framtida förbättring:** Undersök om det finns ett mer permanent sätt att markera skills som "raderade" (t.ex. via en ignore-lista i loggen eller meta-skill) så att de inte återskapas automatiskt. Tills vidare: upprepa radering vid behov och var transparent om problemet.

## Viktiga principer

- Skilj alltid på **objektiv användning** och **subjektiv värdering**.
- En skill med låg användning men högt värde ska inte föreslås för borttagning.
- Historiska skills kan tas bort vid behov av utrymme, men behåll dem tills användaren godkänner.
- Bygg alltid vidare på tidigare analys – upprepa inte från noll.
- Var transparent om vad som är uppmätt och vad som är bedömt.
- Föreslå vid behov 2–3 konkreta cross-references som saknas mellan skills (enligt meta-skill-global-persistence).

## Cross-references

- GitHub-version (tillgänglig för flera LLM:er): https://github.com/kentlundgren/AI-teknik/tree/main/.claude/skills/skill-analys
- Använd `controllerutangranser-blog-generator` om du vill skriva ett inlägg om meta-användning av skills.
- Använd `ai-minne-formagor-organisation` när analysen handlar om hur skills, minne och organisation hänger ihop.
- Använd `meta-skill-global-persistence` för regler om cross-references och uppdatering av skills.

## Referenser

Ingen extern källa. Analysen bygger på användarens egna skills och uttryckta värderingar.

## Senaste ändringar
- **2026-12-30 12:10 CEST (Stockholm)**: Uppdaterade till version 1.4. Införde enkel användningsräknare (`references/usage-counter.md`) som för närvarande bara loggar `linkedin-ai-feedback-generator`. Lade till generell not om att samma typ av räknare kan skapas för andra modeller (t.ex. Claude) så att skill-analys blir mer modelloberoende.
- **2026-12-30 11:40 CEST (Stockholm)**: Uppdaterade till version 1.3. Införde permanent raderingslista (`references/deletion-list.md`). Arbetsgången raderar nu automatiskt skills på listan vid varje körning. Lade till de tre problematiska skillsen (berlin + intervju-18-19 och 18-21).
- **2026-12-30 11:30 CEST (Stockholm)**: Uppdaterade till version 1.2. Lade till sektion om problem med borttagning av skills (återskapande efter radering). Dokumenterade arbetsregel för radering via rm -rf och verifiering. Noterade kända exempel (berlin och intervju-skills).
- **2026-12-30 11:05 CEST (Stockholm)**: Uppdaterade till version 1.1. Införde dynamisk räkning av skills, metadata-extraktion, kategori för historiska skills (med exempel bad-uppfoljning-controller), rensningsprotokoll som prioriterar historiska vid 50-gränsen, och förstärkta principer. Uppdaterade arbetsgång och rapportformat.

## Framtida optimering med SkillOpt (när du sitter vid dator)

När du har tillgång till en dator med Python-miljö och LLM API-nycklar (OpenAI, Claude m.fl.), använd **Microsoft SkillOpt** (https://github.com/microsoft/SkillOpt/tree/main) för att optimera detta skill.

**Varför SkillOpt?** Det behandlar SKILL.md som en trainable text-parameter för frusna LLM-agenter. Med trajectory-driven edits, validation-gated updates, epochs och bounded edits (add/delete/replace) förbättras instruktionerna iterativt – endast validerade förbättringar accepteras. Ger kompaktare, mer pålitliga `best_skill.md` som deployas direkt.

**Snabbstart:**
1. `git clone https://github.com/microsoft/SkillOpt.git && cd SkillOpt`
2. `pip install skillopt` (eller med WebUI: `pip install -e ".[webui]"`)
3. Förbered task/benchmark för detta skill + valideringskriterier (t.ex. korrekt rapportformat, korrekt prioritering av historiska skills).
4. Kör optimiseringsloop (rollout → reflect → edit → validate).
5. Testa `best_skill.md`, deploya efter review.
6. För automatisk evolution: SkillOpt-Sleep.
