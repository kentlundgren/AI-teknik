# PRD: Förstå först, räkna sedan (Nr3)

Version 1.27 · 2026-12-14

## Vad och för vem

Ett bildspel om hur jag hanterar data: indata, omvandling, utdata. Läsaren är nyfiken på hur data blir beslutsunderlag.

## Budskap

1. **A, huvudbudskapet:** förstå först, räkna sedan.
2. **B, beviset:** hela kedjan från indata till rapport, i fyra organisationer.
3. **C, avslutningen:** rätt form för rätt mottagare.

## Form

Bildspel med tolv bilder, bläddras för hand (pilar, tangenter, svep). Ingen automatisk uppspelning.

| Bild | Ankare | Innehåll | Roll |
|---|---|---|---|
| 1 | `#titel` | Förstå först, räkna sedan, med modellen som skiss | Budskapet |
| 2 | `#modellen` | Indata, omvandling, utdata, med raden om AI. Exemplen visas på begäran och leder till bilderna (`#exemplen` öppnar dem direkt) | Kartan |
| 3 | `#nychef` | En ny chef | A |
| 4 | `#utomhusbad` | Utomhusbadet | A |
| 5 | `#kedjan` | Fyra kedjor, fyra organisationer, med pilar som visar flödet och en lärdom om att beslutsstöd sällan används fullt ut | B |
| 6 | `#ansvaret` | Systemen och mitt extra ansvar | B |
| 7 | `#probono` | Samma kedja, pro bono: Kalmar Nation, Bjerreds saltsjöbad och vindkraft, med en lärdom om generativ AI | B |
| 8 | `#formerna` | Samma data som text, tabell och diagram: intäkter, kostnader och resultat med summakolumn, klickbart teckenval och en lärdom om BI-system | C |
| 9 | `#minus` | Vad minustecknet betyder: två sätt att räkna, klickbara, med samma månad | C |
| 10 | `#mottagarna` | Klickbart nät: data, form (tabeller, diagram, text) och mottagare (politisk nämnd, ledning, enhetschefer), med förhandsvisning av vald form | C |
| 11 | `#avslutning` | Sammanfattning i tre steg, AI-raden och slutfrågan | Avslutning |
| 12 | `#kallor` | Mina projekt i bild 1–10, med bildnummer, och övriga källor | Bilaga |

"Roll" är bildens uppgift i berättelsen: budskapet säger vad det handlar om, kartan visar hur bilderna hänger ihop, A, B och C är de tre delarna av budskapet och avslutningen knyter ihop.

## Beslut

- Berättelserna och kedjorna kommer från [modellsidan](https://kentlundgren.github.io/Ovrigt/Test/sjofart/modell/). Inga nya fall, utom pro bono-arbetet på bild 7 (Kalmar Nation, Bjerreds saltsjöbad och vindkraftskalkylerna), som visas utan siffror eller uppgifter ur föreningarna.
- Talen på bild 8 och 9 är påhittade och märkta så. De är samma som på [modellsidan](https://kentlundgren.github.io/Ovrigt/Test/sjofart/modell/#Ut).
- Kostnader skrivs som negativa tal och "Minus = sämre än budget" är förvalt. Det andra sättet går att välja på bild 8 och 9 (samma val på båda), eftersom organisationer gör olika.
- Rött betyder bara att något är sämre än budget, i båda lägena. En vanlig kostnad har minustecken men är svart. Ordet "Minus" är rött bara i valet "Minus = sämre än budget". Båda valen har blå bakgrund.
- Bild 8 samlar utdata i text i en ruta, "Analys av halvåret". Tolkningen av varje månad visas bara vid hovring, fokus eller tryck på månadens namn.
- Bild 2 har ett AI-band under omvandling och utdata ("sedan 2023", sammanställa, tolka, presentera) med länkar till Nr1 och Nr2.
- Bild 10 visar samma tre steg: data (gul), tabeller, diagram och text som omvandling (blå) och mottagarna som utdata (grön).
- Bild 10 visar samma data som bild 8 (tabellen, diagrammet och analysen), så att skillnaden mellan mottagarna handlar om form och inte om innehåll. Tabellen heter Tabell 2 och diagrammet Diagram 3, med samma ankare som förut.
- Bild 10 har alltid "Minus = sämre än budget", oavsett vad som valts på bild 8 och 9, och skriver ut det. Det är den logik jag finner mest naturlig.
- Bild 11 är en sammanfattning i samma tre steg och färger som bild 2, med slutfrågan. Den hänvisar inte vidare till andra sidor, så att bildspelet står för sig självt. Källorna står på en egen bild 12 (`#kallor`).
- AI-raden på bild 11 säger att ändarna blir viktigare när AI gör mer i mitten: vad som går in, och om mottagaren förstår.
- Bild 12 slutar med raden "Om samma ämne": blogginlägget och mitt inlägg på LinkedIn. De står skilda från källorna och projekten.
- Bild 9 har lärdomen att organisationen behöver en fast standard för hur data omvandlas (minustecken för kostnader, rödmarkering), annars tolkas samma rapport olika. BI-system gör olika, och ett eget val av logik kan kosta den gemensamma standarden.
- Bild 2 byggs ut i två steg i stället för att få en egen bild: först tre rutor, sedan exemplen ur [modellsidans Diagram 1](https://kentlundgren.github.io/Ovrigt/Test/sjofart/modell/#Diagram1) som länkar. Översättningstabellen och Generativ AI finns inte som bilder här och länkar ut.
- AI får en rad på bild 2, med Nr1 som huvudlänk och Nr2 som mindre länk.
- Nr2 har en annan målgrupp än Nr3. Jag har ändå valt att länka dit.
- Färglogik i alla bilder: indata gul, omvandling blå, utdata grön. Lärdomsrutorna är grå, så att de inte läses som utdata.
- Bild 6 ordnar systemen efter fokus: Jeeves och Planacy (indata), Hypergene (alla tre stegen), QlikView (utdata).
- Sidan ska gå att hitta: titel och beskrivning med sökorden, strukturerade data och all text som vanlig HTML, byggd ur `data.js` av `bygg_text.js`.
- Delningsbilden visar modellen: indata, omvandling, utdata.

## Öppet

- Texterna på bild 10 (vad varje form ger och vad varje mottagare behöver) är ett förslag som jag ska läsa igenom.

## SPEC.md?

Behövs ett SPEC-steg härnäst? Mitt förslag: nej, bildtabellen ovan räcker för en sida i den här storleken.
