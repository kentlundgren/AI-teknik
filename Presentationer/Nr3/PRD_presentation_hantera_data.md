# PRD: Förstå först, räkna sedan (Nr3)

Version 1.14 · 2026-12-14

## Vad och för vem

Ett bildspel om hur jag hanterar data: indata, omvandling, utdata. Läsaren är nyfiken på hur data blir beslutsunderlag.

## Budskap

1. **A, huvudbudskapet:** förstå först, räkna sedan.
2. **B, beviset:** hela kedjan från indata till rapport, i fyra organisationer.
3. **C, avslutningen:** rätt form för rätt mottagare.

## Form

Bildspel med tio bilder, bläddras för hand (pilar, tangenter, svep). Ingen automatisk uppspelning.

| Bild | Ankare | Innehåll | Roll |
|---|---|---|---|
| 1 | `#titel` | Förstå först, räkna sedan, med modellen som skiss | Budskapet |
| 2 | `#modellen` | Indata, omvandling, utdata, med raden om AI. Exemplen visas på begäran och leder till bilderna (`#exemplen` öppnar dem direkt) | Kartan |
| 3 | `#nychef` | En ny chef | A |
| 4 | `#utomhusbad` | Utomhusbadet | A |
| 5 | `#kedjan` | Fyra kedjor, fyra organisationer, med pilar som visar flödet och en lärdom om att beslutsstöd sällan används fullt ut | B |
| 6 | `#ansvaret` | Systemen och mitt extra ansvar | B |
| 7 | `#probono` | Samma kedja, pro bono: Kalmar Nation, Bjerreds saltsjöbad och vindkraft, med en lärdom om generativ AI | B |
| 8 | `#formerna` | Samma data som text, tabell och kurva | C |
| 9 | `#mottagarna` | Klickbart nät: data, form (tabeller, diagram, text) och mottagare (politisk nämnd, ledning, enhetschefer), med förhandsvisning av vald form | C |
| 10 | `#avslutning` | Tillbaka till budskapet, länkar och källor | Avslutning |

"Roll" är bildens uppgift i berättelsen: budskapet säger vad det handlar om, kartan visar hur bilderna hänger ihop, A, B och C är de tre delarna av budskapet och avslutningen knyter ihop.

## Beslut

- Berättelserna och kedjorna kommer från [modellsidan](https://kentlundgren.github.io/Ovrigt/Test/sjofart/modell/). Inga nya fall, utom pro bono-arbetet på bild 7 (Kalmar Nation, Bjerreds saltsjöbad och vindkraftskalkylerna), som visas utan siffror eller uppgifter ur föreningarna.
- Talen på bild 8 är påhittade och märkta så.
- Bild 2 byggs ut i två steg i stället för att få en egen bild: först tre rutor, sedan exemplen ur [modellsidans Diagram 1](https://kentlundgren.github.io/Ovrigt/Test/sjofart/modell/#Diagram1) som länkar. Översättningstabellen och Generativ AI finns inte som bilder här och länkar ut.
- AI får en rad på bild 2, med Nr1 som huvudlänk och Nr2 som mindre länk.
- Nr2 har en annan målgrupp än Nr3. Jag har ändå valt att länka dit.
- Färglogik i alla bilder: indata gul, omvandling blå, utdata grön. Lärdomsrutorna är grå, så att de inte läses som utdata.
- Bild 6 ordnar systemen efter fokus: Jeeves och Planacy (indata), Hypergene (alla tre stegen), QlikView (utdata).
- Sidan ska gå att hitta: titel och beskrivning med sökorden, strukturerade data och all text som vanlig HTML, byggd ur `data.js` av `bygg_text.js`.
- Delningsbilden visar modellen: indata, omvandling, utdata.

## Öppet

- Texterna på bild 9 (vad varje form ger och vad varje mottagare behöver) är ett förslag som jag ska läsa igenom.

## SPEC.md?

Behövs ett SPEC-steg härnäst? Mitt förslag: nej, bildtabellen ovan räcker för en sida i den här storleken.
