# Så startades och pausades energidebatten 3 december 2026

En simulerad debatt där AI-agenter företräder riksdagspartier. Inläggen är inte partiernas uttalanden, protokollen är inte granskade och siffrorna är inte kvalitetssäkrade.

## Hör ihop med

- [Sidan för 3 december](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261203/), med [protokollen i läsordning](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261203/#debatten)
- [Debatten 2 december](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/), där chatten var regissör
- [Agents, Del C](https://kentlundgren.github.io/AI-teknik/Agents/#delC), om agentfiler

## Läget

**Pausad mitt i omgång 3.** Öppningar och omgång 1 och 2 är klara. Kvar: resten av omgång 3, förhandlingen om en överenskommelse, tre domare och loggens turräkning. Se [överlämningen](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261203/korning/overlamning.md).

## Fortsätta senare

1. Öppna Cursors terminal. Står Claude Code redan öppet med `debatt-regissor`, gå till steg 3.
2. Starta regissören med samma samtal:

```powershell
cd C:\Users\kentl\OneDrive\AI\AI-teknik\Debatter\Politik\261203; claude --agent debatt-regissor --resume fc037d18-468b-46a0-8109-43e15668f643
```

3. Skriv i Claude Codes ruta: `Fortsätt debatten enligt korning/overlamning.md`

Att de tidigare partiagenterna går att väcka med minnet kvar är inte prövat. Går det inte säger överlämningen att de startas om och får det de har sett.

## Vad som gjordes

- Elva agentfiler skrevs: en regissör, en debattledare, åtta partier och en domare. Regissören är den enda som får starta andra.
- Målet: en energiöverenskommelse till 2045 med minst 175 mandat, och en domare som bedömer argumentationen.
- [Startprompten](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261203/PROMPT.md) skrevs ned så att uppdraget går att upprepa.
- Körningen startades i Cursors terminal och pausades efter ungefär en kvart.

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

## Vad körningen lärde om samarbete (hittills)

Bygger på regissörens logg och överlämning, inte på en genomläsning av alla inlägg.

- Före varje omgång fick varje block ett blockrum: egen ståndpunkt, ett utkast av en av partierna, sedan godkännande eller invändning.
- Blocken hölls isär genom instruktion, inte genom en teknisk spärr. Agenterna kunde i princip läsa varandras filer.
- I blockrummet för omgång 3 anger partierna vad de kan ge upp och vad de kräver.
- Alla åtta har enligt överlämningen sagt ja till att vintereffekten och statens största möjliga förlust redovisas före underskrift.
- Regissören kunde inte lägga till text sist i en fil och delade därför upp protokollen i flera filer.

## Förbrukning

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

- Köra klart debatten.
- Lägga resultatet på [sidan](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261203/) och i [Agents, Del C](https://kentlundgren.github.io/AI-teknik/Agents/#delC).
- Lägga ett utdrag av gårdagens underlag i den här mappen, så att läsfrågorna försvinner.
- Göra en delningsbild.
