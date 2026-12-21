---
name: djupa-moduler-prd
description: Säkerställer att PRD:er och designunderlag redan i planeringsstadiet kräver djupa moduler med litet stabilt gränssnitt som är lätta att testa via gränssnittet. Använd när en PRD, design-doc, arkitekturbrief eller spec skrivs eller granskas för att baka in principer från Ousterhout och codebase-design så att kodningen får bra förutsättningar.
metadata:
  type: workflow
  version: "1.0"
  created_via: conversation
  purpose: Embed deep-module and testability requirements already at PRD stage
  created: 2026-12-21
  last_updated: 2026-12-21 11:00 CEST (Stockholm)
---

## Senaste ändringar
- **2026-12-21 11:00 CEST (Stockholm)**: Skapade skillen. Definierade syfte, checklista för PRD, exempel på formuleringar, principer från Ousterhout/codebase-design och korsreferenser.

# Djupa moduler i PRD-stadiet

Skapa förutsättningar för bra, testbar kod redan när PRD eller designunderlag skrivs. Kräv **djupa moduler**: litet stabilt gränssnitt som döljer betydande implementation, så att funktionaliteten kan testas via gränssnittet.

Aktivera när någon skriver, granskar eller förbättrar en PRD, design-doc, arkitekturbrief eller spec och vill att kodningen ska få tydliga riktlinjer för djup, locality och testbarhet.

## Kärnprinciper att baka in

Använd dessa begrepp konsekvent (från codebase-design och Ousterhout):

| Begrepp | Betydelse | Krav i PRD |
|---------|-----------|------------|
| **Djup modul** | Litet gränssnitt + stor implementation | Centrala domänbegrepp ska vara djupa |
| **Gränssnitt** | Allt anroparen måste veta | Litet, stabilt, tydligt |
| **Testyta** | Gränssnittet är den primära testytan | Funktionalitet testas via publika gränssnittet |
| **Locality** | Relaterad logik och förändringar samlade | Undvik utspridd komplexitet |
| **Leverage** | Mycket funktionalitet per enhet gränssnitt | Hög payoff för anroparen |
| **Deletion test** | Om modulen tas bort – försvinner komplexiteten eller sprids den? | Bara moduler som döljer verklig komplexitet |

Klassiskt exempel: Unix fil-I/O (open, read, write, lseek, close) döljer enorm komplexitet bakom fem anrop.

## Checklista när PRD eller design-doc skrivs

1. Identifiera centrala domänbegrepp / moduler.
2. För varje sådan modul: formulera krav på djup.
3. Kräv att gränssnittet är den primära testytan.
4. Undvik grunda pass-through-lager.
5. Ange önskad locality och leverage.
6. Koppla till hur tester ska se ut (via gränssnitt, inte interna detaljer).

## Exempel på formuleringar i PRD

**Bra (djup):**
> Modulen `OrderIntake` ska ha ett litet, stabilt gränssnitt (max 3–5 publika metoder). Komplexitet kring validering, prisberäkning, lagerkontroll och idempotens döljs bakom gränssnittet. Funktionaliteten ska kunna testas fullt ut via de publika metoderna utan att nå interna hjälpfunktioner. Relaterad logik hålls samlad (hög locality).

**Sämre (grund):**
> Skapa separata klasser för Validering, Pris, Lager och Idempotens som anropas i sekvens från en tunn OrderService.

**Krav på testbarhet:**
> Alla acceptance criteria för domänlogik ska kunna verifieras genom modulens publika gränssnitt. Tester får inte bero på interna implementationdetaljer.

## Arbetsgång

1. Läs eller skriv PRD/design-doc.
2. Gå igenom checklistan ovan.
3. Lägg till eller förstärk avsnitt om arkitekturkrav / moduldesign med de formuleringar som passar.
4. Om det finns en befintlig kodbas: överväg att peka improve-codebase-architecture-skillen mot specen för att hitta förberedande förbättringar.
5. Dokumentera beslut som ADR om något viktigt avvisas.

## Cross-references

- Använd tillsammans med `kodsatt-agentic-engineering` när det gäller skillnaden mellan vibe-coding och agentic engineering för data/auth/publicering.
- Principer från Matt Pococks `codebase-design` och `improve-codebase-architecture` (https://github.com/mattpocock/skills).
- För controller-relaterad analys eller uppföljning: se `controller-orchestrator`.

## Framtida optimering med SkillOpt (när du sitter vid dator)

När du har tillgång till en dator med Python-miljö och LLM API-nycklar, använd **Microsoft SkillOpt** (https://github.com/microsoft/SkillOpt) för att optimera detta skill. Behandla SKILL.md som en trainable text-parameter, kör trajectory-driven edits med validation gates och deploya den validerade best_skill.md.

## Referenser

Ousterhout, J. (2018) *A Philosophy of Software Design*. Yaknyam Press. Djupa moduler och information hiding. Se även sammanfattning: https://softengbook.org/articles/deep-modules (hämtad 2026-12-21).

Pocock, M. (2026) Skills for Real Engineers – improve-codebase-architecture och codebase-design. Tillgänglig på: https://github.com/mattpocock/skills (hämtad 2026-12-21).

*(Egen praktik: Skillen skapad för att baka in djupa-modul-principer redan i PRD-stadiet så att kodning får bättre förutsättningar för testbarhet och navigerbarhet.)*
