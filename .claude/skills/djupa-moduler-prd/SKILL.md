---
name: djupa-moduler-prd
description: Säkerställer att PRD:er och designunderlag redan i planeringsstadiet kräver djupa moduler med litet stabilt gränssnitt som är lätta att testa via gränssnittet. Använd när en PRD, design-doc, arkitekturbrief eller spec skrivs eller granskas för att baka in principer från Ousterhout och codebase-design så att kodningen får bra förutsättningar.
metadata:
  type: workflow
  version: "1.1"
  created_via: conversation
  purpose: Embed deep-module and testability requirements already at PRD stage
  created: 2026-12-21
  last_updated: 2026-12-21
---

## Senaste ändringar

- **Version 1.1, 2026-12-21:** direkta länkar till Matt Pococks källskills, steget `grilla-mig` före PRD:n, begreppen seam och adapter, vidare definition av gränssnitt och djup, krav på att beroenden skickas in.
- **Version 1.0, 2026-12-21:** skillen skapad.

# Djupa moduler i PRD-stadiet

Skapa förutsättningar för bra, testbar kod redan när PRD eller designunderlag skrivs. Kräv **djupa moduler**: mycket beteende bakom ett litet, stabilt gränssnitt, så att funktionaliteten kan testas genom gränssnittet.

Aktivera när någon skriver, granskar eller förbättrar en PRD, design-doc, arkitekturbrief eller spec och vill att kodningen ska få tydliga riktlinjer för djup, locality och testbarhet.

## Var den här skillen hör hemma

| Steg | Skill | När |
| --- | --- | --- |
| 1 | [`grilla-mig`](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/grilla-mig/SKILL.md) | Före PRD:n: fråga tills besluten är tagna |
| 2 | `djupa-moduler-prd` (den här) | När PRD:n skrivs eller granskas |
| 3 | [Pococks `improve-codebase-architecture`](https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md) | Senare, på befintlig kod: letar efter grunda moduler att fördjupa |

Begreppen kommer från [Pococks `codebase-design`](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md). Läs originalet när ett begrepp är oklart eller när ett gränssnitt ska utformas i detalj.

## Kärnprinciper att baka in

Använd dessa begrepp konsekvent. De engelska orden behålls, så att de går att matcha mot originalet.

| Begrepp | Betydelse | Krav i PRD |
| --- | --- | --- |
| **Djup modul** (deep module) | Anroparen får mycket gjort i förhållande till vad den behöver lära sig | Centrala domänbegrepp ska vara djupa |
| **Gränssnitt** (interface) | Allt anroparen måste veta: typer, invarianter, anropsordning, felfall, konfiguration och prestanda | Litet, stabilt och fullständigt beskrivet |
| **Seam** | Stället där gränssnittet ligger, där beteendet kan bytas utan att koden på platsen ändras | Säg var den ligger. Återanvänd befintliga och ha så få som möjligt |
| **Adapter** | Det konkreta som fyller platsen vid en seam | Inför en seam först när något faktiskt varierar (två adaptrar) |
| **Testyta** | Gränssnittet är den primära testytan | Funktionaliteten testas genom det publika gränssnittet |
| **Locality** | Ändringar, fel och kunskap samlas på ett ställe | Undvik utspridd komplexitet |
| **Leverage** | Det anroparen vinner på djupet | En implementation ska löna sig vid många anrop och tester |
| **Deletion test** | Om modulen tas bort, försvinner komplexiteten eller sprids den till anroparna? | Behåll moduler vars komplexitet annars skulle spridas |

Mät inte djup som antal rader implementation mot antal rader gränssnitt. Det belönar utfyllnad.

Klassiskt exempel: Unix fil-I/O (`open`, `read`, `write`, `lseek`, `close`) döljer mycket komplexitet bakom fem anrop.

## Utforma för testbarhet

- **Skicka in beroenden** i stället för att skapa dem inne i modulen (till exempel en betalningstjänst som parameter).
- **Returnera resultat** i stället för att ändra på det som skickades in.
- **Håll ytan liten:** färre metoder och parametrar ger enklare tester.

## Checklista när PRD eller design-doc skrivs

1. Identifiera centrala domänbegrepp och moduler.
2. Formulera krav på djup för varje modul.
3. Beskriv hela gränssnittet, också felfall och anropsordning.
4. Ange var seams ligger och vilka beroenden som skickas in.
5. Kräv att gränssnittet är den primära testytan.
6. Undvik grunda pass-through-lager (kör deletion test).
7. Ange önskad locality och leverage.

## Exempel på formuleringar i PRD

**Bra (djup):**

> Modulen `OrderIntake` ska ha ett litet, stabilt gränssnitt. Validering, prisberäkning, lagerkontroll och idempotens döljs bakom det. Betalningstjänsten skickas in utifrån. Gränssnittet beskriver vilka fel anroparen kan få. Relaterad logik hålls samlad (hög locality).

**Sämre (grund):**

> Skapa separata klasser för Validering, Pris, Lager och Idempotens som anropas i sekvens från en tunn `OrderService`.

**Krav på testbarhet:**

> Alla acceptanskriterier för domänlogiken ska kunna verifieras genom modulens publika gränssnitt. Tester får inte bero på interna implementationsdetaljer.

## Arbetsgång

1. Är besluten inte tagna än: kör `grilla-mig` först.
2. Läs eller skriv PRD/design-doc.
3. Gå igenom checklistan ovan.
4. Lägg till eller förstärk avsnittet om arkitekturkrav och moduldesign.
5. Finns en befintlig kodbas: överväg `improve-codebase-architecture` för att hitta förberedande förbättringar.
6. Dokumentera ett beslut som ADR (architecture decision record) när det är dyrt att ändra, förvånar utan sammanhang och var ett verkligt vägval.

## Framtida optimering med SkillOpt (när du sitter vid dator)

När du har tillgång till en dator med Python-miljö och LLM API-nycklar, använd **Microsoft SkillOpt** ([https://github.com/microsoft/SkillOpt](https://github.com/microsoft/SkillOpt)) för att optimera den här skillen. Behandla `SKILL.md` som en trainable text-parameter, kör trajectory-driven edits med validation gates och deploya den validerade `best_skill.md`.

## Referenser

Ousterhout, J. (2018) *A Philosophy of Software Design*. Yaknyam Press. Sammanfattning: [https://softengbook.org/articles/deep-modules](https://softengbook.org/articles/deep-modules) (hämtad 2026-12-21).
*(Ursprunget till djupa moduler och information hiding.)*

Pocock, M. (2026a) *codebase-design*. GitHub, mattpocock/skills. Tillgänglig: [https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md) (hämtad 2026-12-21).
*(Begreppen och principerna för djupa moduler i den här skillen.)*

Pocock, M. (2026b) *improve-codebase-architecture*. GitHub, mattpocock/skills. Tillgänglig: [https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md) (hämtad 2026-12-21).
*(Genomgång av befintlig kod, steg 3 i tabellen ovan.)*
