# Partidebatt om ekonomi och politik (simulering, 2 december 2026)

- **Live:** [https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/)

Simulerad debatt där varje riksdagsparti (S, M, SD, V, C, KD, MP, L) är en egen agent. Agenterna debatterar Sveriges ekonomi och politik i tre rundor: öppningsanförande, replik och slutanförande. Alla åtta får alltså tala tre gånger. Inläggen är skrivna utifrån partiernas egna källor men är inte partiernas uttalanden. Siffrorna är hämtade ur källförteckningen på sidan, är inte kvalitetssäkrade och bör kontrolleras mot källan.

## Filer

| Fil | Innehåll |
| --- | --- |
| [index.html](https://kentlundgren.github.io/AI-teknik/Debatter/Politik/261202/) | Sidan: läget, metod, de tre rundorna, sammanfattning, begränsningar och källförteckning |
| [styles.css](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261202/styles.css) | Utseende |
| [script.js](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261202/script.js) | Förklaringar av termer och partiförkortningar vid hovring, fokus och tryck, samt rutan `</> teknik` |
| [README.md](https://github.com/kentlundgren/AI-teknik/blob/main/Debatter/Politik/261202/README.md) | Den här filen |

## Så gjordes debatten

1. En agent per parti fick en roll, regler (partiets röst, inga påhittade citat, bara siffror med källa) och uppgiften att läsa partiets egna källor.
2. Runda 1: öppningsanförande, skrivet parallellt utan insyn.
3. Runda 2: replik efter att alla läst alla öppningsanföranden.
4. Runda 3: slutanförande efter att alla läst alla repliker.

Varje agent behöll sitt eget minne mellan rundorna. Under varje inlägg på sidan står underlag och vad som är osäkert.

## Begränsningar

- V:s webbplats svarade 403, och SD:s, C:s och M:s manifest gick inte att läsa i originaltext. De berörda inläggen bygger på pressmeddelanden, motioner och nyhetssidor.
- Läget är den 2 december 2026, två dagar före regeringsskiftet.
- Två formuleringar är redaktionellt ändrade (S och MP, runda 1). De redovisas på sidan under Begränsningar.

## Repo

- GitHub: https://github.com/kentlundgren/AI-teknik/tree/main/Debatter/Politik/261202
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\AI-teknik\Debatter\Politik\261202`
