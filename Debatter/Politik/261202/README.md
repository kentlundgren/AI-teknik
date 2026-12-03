# Partidebatt om ekonomi och politik (simulering, 2 december 2026)

- **Live:** [https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/)

Version 2.1. En simulerad debatt där varje riksdagsparti (S, M, SD, V, C, KD, MP, L) och en journalist som debattledare är var sin agent. Debattledaren ställer tre sakfrågor (jobb och arbetslöshet, statsfinanserna, el och kärnkraft), partierna svarar och följer upp varandra, och debattledaren kontrollerar siffror, ställer motfrågor och sammanfattar. Inläggen är skrivna utifrån partiernas egna källor men är inte partiernas uttalanden. Siffrorna är hämtade ur källförteckningen på sidan, är inte kvalitetssäkrade och bör kontrolleras mot källan.

## Filer

| Fil | Innehåll |
| --- | --- |
| [index.html](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/) | Sidan: läget, agentkorten, metod med Diagram 1, öppningsanförandena, den ledda debatten (43 numrerade turer), sammanfattning med Tabell 2 och 3, begränsningar och källförteckning |
| [styles.css](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261202/styles.css) | Utseende |
| [script.js](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261202/script.js) | Förklaringar av termer och partiförkortningar, filter per agent och rutan `</> teknik` |
| [old/](https://github.com/kentlundgren/AI-teknik/tree/main/Debatter/Politik/261202/old) | Version 1.0 av sidan (tre rundor utan debattledare), kvar som arkiv |
| [README.md](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261202/README.md) | Den här filen |

Agenternas instruktionsfiler ligger i `.claude/agents/` i projektets rot (nio filer: `debatt-journalist.md` och `debatt-s.md`, `debatt-m.md`, `debatt-sd.md`, `debatt-v.md`, `debatt-c.md`, `debatt-kd.md`, `debatt-mp.md`, `debatt-l.md`).

## Så gjordes debatten

1. Nio agenter fick var sin roll och instruktionsfil: åtta partier (partiets röst, inga påhittade citat, bara siffror med källa) och en debattledare (neutral, en fråga i taget, faktakontroll).
2. Partierna skrev öppningsanföranden samtidigt och utan insyn.
3. Per sakfråga: fyra partier svarade utan att se varandra (våg 1), fyra efter att ha sett de första (våg 2). Debattledaren fick alla svar, kontrollerade en siffra, ställde en motfråga till två partier och lät två andra kommentera i en mening.
4. Debattledaren sammanfattade efter varje fråga och gjorde en slutsammanfattning.

Huvudagenten fungerade som regissör och skickade frågor och svar mellan agenterna. Vid vidarebefordran användes sammandrag av tidigare svar.

## Begränsningar

- Flera partitexter gick inte att läsa i originaltext (V:s webbplats 403, SD:s, C:s och M:s manifest) eller lästes bara delvis. De berörda inläggen bygger på pressmeddelanden, motioner och nyhetssidor.
- KI:s siffror och regeringens underlag för kärnkraftsmodellen återges via nyhetssidor och söksammandrag.
- Tre uppgifter rättades av agenterna själva under debatten (V:s 110 miljarder, 440 miljarder för kärnkraften, KD:s "goda skäl"). De redovisas på sidan.
- Antalet inlägg är inte helt lika: S och V fick fem inlägg efter öppningen, övriga fyra.
- Läget är den 2 december 2026, två dagar före regeringsskiftet.

Delningsbild: [og-debatt.jpg](https://kentlundgren.github.io/AI-teknik/delning/og-debatt.jpg), byggd av [bygg_og_debatt.py](https://github.com/kentlundgren/AI-teknik/blob/main/delning/bygg_og_debatt.py). Debatten är exemplet på agentfiler på [Agents, Del C](https://kentlundgren.github.io/AI-teknik/Agents/#delC).

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/Debatter/Politik/261202
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\Debatter\Politik\261202`
