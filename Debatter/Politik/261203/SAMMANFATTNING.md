# Energidebatten 3–4 december 2026: start, paus, resultat och samarbete

En simulerad debatt där AI-agenter företräder riksdagspartier. Inläggen är inte partiernas uttalanden, protokollen är inte granskade och siffrorna är inte kvalitetssäkrade.

## Hör ihop med

- [Sidan för 3 december](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261203/), med [protokollen i läsordning](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261203/#debatten)
- [Debatten 2 december](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/), där chatten var regissör
- [Agents, Del C](https://kentlundgren.github.io/AI-teknik/Agents/#delC), om agentfiler

## Läget

**Klar.** Debatten startades 3 december, pausades mitt i omgång 3 och slutfördes 4 december. Hela samtalet finns på [sidan](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261203/).

- **Överenskommelse:** 297 av 349 mandat (gränsen är 175). S, M, SD, C, KD och L sa ja, V och MP nej. Den är inte underskriven: effektredovisningen som ska komma före underskrift finns inte. Se [överenskommelsen](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261203/korning/overenskommelse.md).
- **Domarna:** alla tre sa oavgjort. Se [domarnas utslag](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261203/korning/domare.md).
- **Fel och avvikelser:** se [regissörens logg](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261203/korning/regissorens-logg.md).

## Så fortsattes körningen

Regissören startades igen med samma samtal:

```powershell
cd C:\Users\kentl\OneDrive\AI\AI-teknik\Debatter\Politik\261203; claude --agent debatt-regissor --resume fc037d18-468b-46a0-8109-43e15668f643
```

I Claude Codes ruta skrevs att debatten skulle fortsätta enligt `korning/overlamning.md`. Enligt loggen gick alla nio agenter att återuppta med minnet i behåll.

## Vad som gjordes

- Elva agentfiler skrevs: en regissör, en debattledare, åtta partier och en domare. Regissören är den enda som får starta andra.
- Målet: en energiöverenskommelse till 2045 med minst 175 mandat, och en domare som bedömer argumentationen.
- [Startprompten](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261203/PROMPT.md) skrevs ned så att uppdraget går att upprepa.
- Körningen startades i Cursors terminal 3 december, pausades efter ungefär en kvart och slutfördes 4 december.

## Starten i bilder

Meningar till regissören skrivs i Claude Codes ruta. Raden `PS C:\...>` tar bara kommandon.

![Claude Code har startat med regissören, men är inte inloggad. Inloggning görs med claude auth login --claudeai.](Bilder/start_i_Cursors_terminal_01.jpg)

*Bild 1. Claude Code har startat med regissören, men är inte inloggad. Inloggning görs med claude auth login --claudeai.*

![Efter inloggning: startkommandot för regissören. Kontouppgifter är övertäckta.](Bilder/start_i_Cursors_terminal_02_.jpg)

*Bild 2. Efter inloggning: startkommandot för regissören. Kontouppgifter är övertäckta.*

![Regissören är startad. @debatt-regissor syns överst.](Bilder/start_i_Cursors_terminal_03.jpg)

*Bild 3. Regissören är startad. @debatt-regissor syns överst.*

![Uppdraget skrivs i Claude Codes ruta.](Bilder/start_i_Cursors_terminal_04.jpg)

*Bild 4. Uppdraget skrivs i Claude Codes ruta.*

## Under körningen

![En fråga om läsning utanför arbetsmappen. Regissören läste gårdagens sida. Val 4 släpper igenom en gång utan att ändra inställningar.](Bilder/start_i_Cursors_terminal_05.jpg)

*Bild 5. En fråga om läsning utanför arbetsmappen. Regissören läste gårdagens sida. Val 4 släpper igenom en gång utan att ändra inställningar.*

![Regissören startar debattledaren.](Bilder/start_i_Cursors_terminal_06.jpg)

*Bild 6. Regissören startar debattledaren.*

![Flera subagenter arbetar samtidigt med öppningsanförandena.](Bilder/start_i_Cursors_terminal_07.jpg)

*Bild 7. Flera subagenter arbetar samtidigt med öppningsanförandena.*

![Debattledaren är klar och rapporterar till regissören.](Bilder/start_i_Cursors_terminal_08.jpg)

*Bild 8. Debattledaren är klar och rapporterar till regissören.*

![Ett parti är klart och ett annat skickar sitt svar.](Bilder/start_i_Cursors_terminal_09.jpg)

*Bild 9. Ett parti är klart och ett annat skickar sitt svar.*

![En ensam partiagent hämtar underlag.](Bilder/start_i_Cursors_terminal_10.jpg)

*Bild 10. En ensam partiagent hämtar underlag.*

![Cursor visar protokollen som nya filer medan terminalen arbetar.](Bilder/start_i_Cursors_terminal_11.jpg)

*Bild 11. Cursor visar protokollen som nya filer medan terminalen arbetar.*

![Regissören skriver protokoll, och en fråga om paus skrivs in under körningen.](Bilder/start_i_Cursors_terminal_12.jpg)

*Bild 12. Regissören skriver protokoll, och en fråga om paus skrivs in under körningen.*

![Pausen: regissören redovisar var filerna ligger.](Bilder/start_i_Cursors_terminal_13.jpg)

*Bild 13. Pausen: regissören redovisar var filerna ligger.*

![Regissörens kortfattade läge vid pausen.](Bilder/start_i_Cursors_terminal_14.jpg)

*Bild 14. Regissörens kortfattade läge vid pausen.*

![Cursor efter pausen, med protokollen som ännu inte var committade.](Bilder/start_i_Cursors_terminal_15.jpg)

*Bild 15. Cursor efter pausen, med protokollen som ännu inte var committade.*

## Vad körningen visade om samarbetet

Bygger på protokollen, överenskommelsen, domarnas utslag och regissörens logg.

- **Allt gick via regissören.** Offentliga inlägg läste agenterna ordagrant ur filerna. Förslagen i förhandlingen gjordes synliga för alla.
- **Blocken samordnade sig i tre steg:** egen ståndpunkt, ett utkast av ett av partierna, sedan godkännande eller invändning. I [omgång 3](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261203/korning/blockrum_omgang3_efter.md) jämkades inte alla ändringsförslag; V:s två ändringar prövades till exempel inte av S och MP.
- **Blocklinjen syntes utåt.** I omgång 3 använde S, V och MP till stora delar samma formuleringar i sina svar.
- **Ingen sa ja direkt.** I första röstningen svarade alla åtta JA OM (ja på villkor). I den andra sa sex JA och två NEJ.
- **En gemensam punkt:** alla åtta svarade ja, några på villkor, till att alla kraftslag prövas mot samma kalla, vindstilla vecka.
- **En konflikt gick inte att jämka:** V och MP ville inte ha ny statlig kärnkraftsrisk, medan M, KD, L och SD krävde att den beslutade modellen ligger fast.
- **Regissören hade stort inflytande.** Den valde lydelser när ändringar krockade, och loggen kallar det möjligen avgörande för S.
- **Eftergifter utan stöd.** Flera partiagenter godtog sådant de själva uppgav sakna stöd i lästa partidokument.
- **Svagheter i upplägget:** blocken hölls isär bara genom instruktion, domarna fick identiska underlagsfiler, och en domare uppgav att projektinstruktioner och minnesanteckningar om användaren fanns i dess kontext.

## Efter körningen

Ett samtal som får stå stilla kan komprimeras: Claude Code sammanfattar då det tidigare samtalet ("Compacted while idle" i bilden). Fortsätter man efter det har regissören en sammanfattning att gå på, inte hela samtalet. Det är värt att veta när ett samarbete mellan agenter pausas. Det som ska finnas kvar bör stå i filer.

![Regissörens terminal: samtalet har komprimerats medan det stod stilla.](Bilder/start_i_Cursors_terminal_16.jpg)

*Bild 16. Regissörens terminal: samtalet har komprimerats medan det stod stilla.*

## Förbrukning

Siffrorna gäller 3 december fram till pausen. Fortsättningen 4 december är inte räknad.

Räknat ur de sparade samtalsloggarna. En token är ungefär en del av ett ord.

| | Debattkörningen (cirka 15 minuter) | Chatten som byggde (2–3 december) |
| --- | --- | --- |
| Modellanrop | 264 | 576 |
| Utdata | 174 000 | 554 000 |
| Ny indata som lagrades i cache | 963 000 | 3,2 miljoner |
| Indata återläst ur cache | 23 miljoner | 106 miljoner |

Cacheläsningen är samma text som läses om vid varje anrop. Den väger lättare i kvoten än ny text, så raderna ska inte läggas ihop. Chatten omfattar även annat arbete än denna debatt.

Kvoten 3 december vid pausen: 55 % av femtimmarsgränsen använd (45 % kvar) och 8 % av veckogränsen. Debattens andel går inte att skilja från chattens.

## Att göra senare

- Lägga ett utdrag av underlaget från 2 december i den här mappen, så att läsfrågorna försvinner.
- Ge domarna underlag i olika ordning och utan projektinstruktioner nästa gång.
