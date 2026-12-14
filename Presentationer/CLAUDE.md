# Presentationer — självspelande, datadrivna presentationer

## Vad detta är

En samlingsmapp för Kents HTML/CSS/JS-presentationer, byggda i mönstret som
etablerades i `Nr1` (portfolio-genomgång av AI/webb-projekt).
`Nr1` görs inte för jobbsökning — Kent bygger och delar den för att han
tycker det är roligt, intressant och viktigt att testa, leka och lära
tillsammans med generativ AI (se hans egen formulering: "innan generativ AI,
testar och 'leker' med oss människor..."). Varje undermapp (`Nr1`, `Nr2`,
`Nr3` ...) är en egen presentation med sin egen PRD, som fångar just den
presentationens beslutshistorik.

**Undantag sedan 2026-09-29: `Nr2` ("Provbänken") är byggd för arbetsgivare.**
Den vänder sig till rekryterare, ekonomichefer och konsultkunder som vill se
vad Kent kan göra med AI i ekonomi- och controllerarbete, och länkas från
hans ansökningar (första gången AI-Controller, Invicis konsultnätverk, sista
ansökningsdag 2026-10-13). Därför gäller extra regler för Nr2: inga interna
uppgifter från uppdragsgivare (serveradresser, saldon, hyresobjekt,
budgetunderlag), inga personuppgifter, påhittade siffror ska sägas vara
påhittade, och CV:t får inte länka Nr2 förrän sidan svarar. Se
`Nr2/PRD_presentation_ai_arbetsgivare.md`. `Nr1` är fortfarande den
personliga visningen.

Denna fil är repo-lokal (inte global) av samma skäl som skillet nedan:
synlighet och länkbarhet på GitHub när mappen är pushad, och en pekpunkt
för framtida sessioner som öppnas direkt här utan att ha läst hela
AI-teknik-repots historik.

## Skill-inventering

**Nivå 1 — Projektnivå (repots rot, flyttad dit 2026-10-02):** `AI-teknik/.claude/skills/kent-presentationer/`
— mönster och beslut specifika för den här sortens presentationer (motor+
data-separation, hastighetsvarianter via URL-parameter, skärmdumpsflöde,
säkerhet i återanvänd kod, källhantering, milestone-avbrott). Når Claude
Code och Cursor agent när man arbetar var som helst i AI-teknik-repot,
inklusive den här mappen.

**Projektnivå, andra skillet:** `AI-teknik/.claude/skills/kent-ai-arbetssatt/`
(tillagt 2026-09-30) — hur Kent arbetar med generativ AI, som han själv
bekräftat: lära känna modeller och harness genom upprepning,
kvalitetssäkring, planera skriftligt först, vilka verktyg till vad. Läs det
innan text skrivs i Kents namn om hans arbetssätt (Provbänken, LinkedIn,
ansökningar). Bara det Kent bekräftat ska stå där.

**Nivå 2 — Global:** tunna pekar-skills finns kvar i
`C:\Users\kentl\.claude\skills\kent-presentationer\` och
`C:\Users\kentl\.claude\skills\kent-ai-arbetssatt\` för sessioner som
öppnas utanför AI-teknik-repot. Innehållet hålls bara här, inte där.

Se även `kent-bygg-sidor` (global, nivå 2) för Kents allmänna regler för
interaktiva sidor — gäller alltid tillsammans med det lokala skillet.

## Underhållsregel — versionsdatum i varje NrX-presentation

Varje gång innehållet i en presentationsmapp (`Nr1/`, `Nr2/` ...) ändras
— nytt projekt läggs till, en slide redigeras, ordning ändras, texter
uppdateras — **uppdatera alltid datumet i varumärkestexten** i mappens
`index.html`. För `Nr1` är det rad 15:

```html
<div id="brand">Kent Lundgren
  <span>— AI-projekt, en resa — version Nr1 per den [DATUM]</span>
</div>
```

Sätt `[DATUM]` till ändringsdagen (format: `5 aug 2026`).
Versionsnumret (`Nr1`, `Nr2` ...) ändras bara vid en strukturellt ny
generation av presentationen — **inte** vid löpande innehållsuppdateringar.

Syftet: besökaren ska direkt se att presentationen är levande och aktuell.
Datumet är den enda signalen om när innehållet senast ändrades.

Regeln finns även dokumenterad lokalt i respektive `NrX/README.md` under
rubriken "Underhållsregler".

## Arbetsregler (samma som övriga AI-teknik-repot)

- **Kents egen röst (tillagd 2026-09-30):** all text i presentationernas
  brödtext (svar, kortbeskrivningar, knappar) skrivs i första person ("jag",
  "mig"). **Undantag (2026-10-01, Kents begäran):** varumärkesrubriker och
  sidhuvuden som ska identifiera Kent för externa besökare (rekryterare,
  konsultkunder) får använda "Kent Lundgren" — se Nr2:s huvudrubrik
  "Hur Kent Lundgren arbetar med generativ AI". Håll annars samma röst
  genom hela sidan. Sanningskravet gäller ändå: bara sådant Kent bekräftat.
- **Git commit/push: Kent gör det själv, via Cursor.** Claude Code föreslår
  aldrig commit/push proaktivt och kör det aldrig utan att bli tillfrågad.
  Read-only git-kommandon för diagnostik är alltid okej.
- **Samma ämne i flera medier (tillagd 2026-09-30):** Kent speglar ofta ett
  ämne som program/app, bloggtext och LinkedIn-inlägg, ibland även YouTube och
  podd, för att lära sig mer om generativ AI. När Kent nämner **ett** av dem:
  sök upp och fråga efter de andra medierna om samma ämne, och notera
  kopplingarna (Provbänken fråga 5, fältet `medier`). Påstå aldrig att ett
  medium finns när det inte gör det. Se skillen `kent-ai-arbetssatt`, avsnitt 7.
- **Startsida och hörnlänkar:** varje presentationsmapp (`NrX`, `10`, `11` ...)
  har `index.html` som startsida (adressen `.../Presentationer/<mapp>/` på
  GitHub Pages visar då sidan), plus **båda** hörnlänkarna i samma leverans:
  `{ } GitHub` nedre vänster och `</> teknik` (modal med "Tekniken" och
  "Metoden") nedre höger, kopierade från `Nr1/`. Lokalt visar `file:///…/mapp/`
  bara en fillista: öppna `index.html`. Regel 6 i `kent-bygg-sidor`.
- **README-konvention:** varje presentationsmapp (`NrX`) ska ha en
  `README.md` med kort beskrivning och länk till Live Page-URL:en, så fort
  den publicerats.
- **PRD innan produktion:** varje ny presentation (`NrX`) får en egen
  `PRD_<ämne>.md` i sin mapp, enligt Claude-kompassens
  `PRD_generell.md`-mall (se `AI_modeller/Claude/olika_Claude_modeller/PRD/`).

## Status

- **`Nr1`** — klar, byggd 2026-08-04, utökad löpande sedan dess. Årskort
  (två per år 2023–2026: "Vad som hände"/"Hur jag jobbade", innehållsmängd
  växer med vald hastighet), projekt, läslistor och två avslutande
  referens-slides, tre hastighetsvarianter (rapp/lagom/seriös, rapp är
  standard), manuell styrning (pilar, svep på mobil, paus/spela-knapp). Se
  `Nr1/README.md` för aktuell omfattning och
  `Nr1/PRD_presentation_ai_projekt.md` för fullständig beslutshistorik.
  Publicerad (svarar 200 på GitHub Pages, kontrollerat 2026-09-29).
- **`Nr2` — "Provbänken" / "Hur Kent Lundgren arbetar med generativ AI"** —
  byggd och publicerad. Publik för arbetsgivare och konsultkunder; frågeguide
  med fem frågor och öppningsbara exempelkort. Rubrik på sidan (2026-10-01):
  "Hur Kent Lundgren arbetar med generativ AI" (huvudrubrik) med undertiteln
  "Denna presentation kallas 'Provbänken' – version Nr2 per den 1 okt 2026".
  Innehåller bild på bokslutskort, pulsande "Siffrorna är påhittade"-märkning,
  kategorin "Kul och lärande" (fredagsquiz 23 veckor), länkade termer i
  `arbetssatt`-text (första förekomst per kort, Regel 12), och ett nytt kort
  för Ekonomikommunikation. Se `Nr2/PRD_presentation_ai_arbetsgivare.md` och
  `Nr2/SPEC.md`. Publicerad (svarar 200 på GitHub Pages, kontrollerat 2026-10-01).
- **`10` — "2026 är året det blev normalt och moget"** — en *undersökning*,
  inte en presentation av Kents arbetssätt som `Nr1` och `Nr2`. Argumenterande
  text om generativ AI i civilingenjörsutbildningen, med tre tester (Claude
  Code och Grok löser samma tenta och värmeledningsuppgift mot ett facit
  låst i förväg). Ligger under `Presentationer/` men har ingen versionsserie:
  `10` är mappens nummer, inte en version, och sidhuvudet säger därför
  "uppdaterad den [datum]" (ändras vid varje innehållsändring, format
  `22 okt 2026`). Publicerad 2026-10-22 (svarar 200 på GitHub Pages). Se
  `10/PRD_presentation_generation_2005.md`, `10/SPEC.md` och `10/README.md`.
- **`11` — tentan i endimensionell analys (LTH 2026-10-30), steg för steg** —
  en *guide*, varken undersökning eller presentation av Kents arbetssätt: ett
  guidekort per uppgift (ledtråd, delsteg, kontrollerad lösning), med
  kontrollfält, figurer och en svårighetsbedömning. Sidhuvudet säger
  "uppdaterad den [datum]". Publicerad (svarar 200 på GitHub Pages,
  kontrollerat 2026-11-01); rätten att återge tentan publikt är inte klarlagd.
  Sidan `prompt.html` har prompter för att testa andra AI-modeller; första
  testet (ChatGPT, variant B, 2026-11-01) är rapporterat i
  `11/RESULTAT_test1_ChatGPT_variant_B_261101.md`. Se `11/PRD_presentation_tenta_endimensionell_analys.md`
  och `11/META_svara_pa_tentauppgifter.md`.
- **`Nr3` — "Förstå först, räkna sedan"** — bildspel i tolv bilder om hur jag
  hanterar data (input, omvandling, output), för nyfikna läsare. Bläddras för
  hand. Länkar medvetet till `Nr2`. Sidfoten har versionsnummer och datum.
  Byggd 2026-12-14. Se `Nr3/PRD_presentation_hantera_data.md`.
- **Öppen fråga (2026-10-22): egen mapp `Undersokningar/`?** Vi har funderat på
  en toppmapp för undersökningar som `10`, men väntar. Påminn Kent när en
  *andra* undersökning påbörjas, och ta då beslutet tillsammans med PRD
  punkt 4i (`10` eller `Nr10`). Länkarna till `/Presentationer/10/` (21
  ställen i repot, sannolikt även bloggen och LinkedIn) måste hanteras vid en
  flytt.
