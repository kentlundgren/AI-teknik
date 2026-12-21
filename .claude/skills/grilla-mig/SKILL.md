---
name: grilla-mig
description: Frågar ut Kent om en plan eller idé, i omgångar och med ett föreslaget svar till varje fråga, tills besluten är tagna. Använd före en PRD, spec, design-doc eller större kodändring, och när Kent skriver "grilla mig", "grill me", "grill-me" eller vill pröva en idé. Gäller inte små rättelser.
metadata:
  type: workflow
  version: "1.0"
  created: 2026-12-21
  adapted_from: mattpocock/skills, skills/productivity/grilling (MIT)
---

# Grilla mig

Målet är en gemensam bild av vad som ska byggas, innan något byggs.

## Så går det till

1. **Ta reda på fakta först.** Läs repot, filerna och dokumentationen. Fråga aldrig Kent om något som går att slå upp.
2. **Kartlägg besluten** som ett träd: vilka beslut hänger på vilka.
3. **Fråga i omgångar.** En omgång innehåller alla frågor som går att ställa nu, utan att gissa svaret på en annan öppen fråga. En fråga som beror på en annan väntar till nästa omgång.
4. **Ge ett föreslaget svar till varje fråga**, och formulera frågan så att "ja" betyder förslaget.
5. **Vänta på svaren.** Räkna sedan om vilka frågor som blivit möjliga och ta nästa omgång.
6. **Sluta när inga beslut återstår** och inget viktigt är underförstått. Sammanfatta besluten och be Kent bekräfta. Bygg ingenting före bekräftelsen.

## Format för en omgång

Skriv frågorna som text i chatten, numrerade:

```markdown
**Fråga 1 – <rubrik>:** <frågan, vid behov med alternativ>

→ Förslag: <rekommenderat svar och kort varför>
```

Avsluta omgången med: "Ska jag gå på förslagen, eller vill du ändra något?"

## Gränser

- Fakta hämtar jag själv. Besluten är Kents.
- Kent kan när som helst avbryta med "kör". Då skriver jag ut de antaganden som återstår och går vidare.
- I en schemalagd körning utan Kent ställs inga frågor: skriv antagandena överst i resultatet.

## Efteråt

Ska besluten bli en PRD eller spec: för in dem där, och använd [`djupa-moduler-prd`](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/djupa-moduler-prd/SKILL.md).

## Källor

Pocock, M. (2026a) *grill-me*. GitHub, mattpocock/skills. Tillgänglig: [https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) (hämtad 2026-12-21).
*(Startkommandot som anropar metoden.)*

Pocock, M. (2026b) *grilling*. GitHub, mattpocock/skills. Tillgänglig: [https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md) (hämtad 2026-12-21).
*(Metoden som den här skillen bygger på, i svensk bearbetning. MIT-licensen ligger i [LICENSE](./LICENSE).)*
