# Överlämning: paus i debatten 3 december 2026 (för regissören)

## Läget

Klart: öppningar, omgång 1 och omgång 2 (blockrum, svar, repliker, motfråga och svar), samt journalistens fråga för omgång 3.
Pågår: blockrum omgång 3. Steg A är inlämnat (nedan). Steg B: KD (`aa38216049ccc6f5d`) och MP (`aa15cc996e7c9e3ca`) har ombetts skriva utkast.

**Kvar:**
1. Omgång 3: utkasten (steg B), steg C (godkänn/invänd och offentligt svar), repliker, journalistens motfråga, svar, sammanfattning.
2. Förhandling: utkast till överenskommelse i högst åtta punkter, högst två varv, JA/NEJ/JA OM, mandaträkning (`overenskommelse.md`).
3. Domaren: tre nya instanser med olika blockordning (`domare.md`).
4. Logg: turräkning, fel och avvikelser (`regissorens-logg.md`).

**Omgång 3, journalistens fråga:** En kall, vindstilla vecka med ansträngd import: vad säkrar elen till hushåll och industri? Ange vad ni gör med nät, utlandsförbindelser, beredskap och elområden, vad som kräver EU-beslut och när det är klart.

**Ordning för svaren enligt journalisten:** V, SD, MP, KD, S, M, L, C.

## Agenternas id (fortsätt med SendMessage)

| Agent | id |
|---|---|
| journalist | a739860a37a2aab35 |
| S | afcd0f79fc88efef8 |
| M | ab56b73dca3838421 |
| SD | ab8a20fc84158a0de |
| V | a0b022b3a05f0f571 |
| C | a9664f8721b550eb1 |
| KD | aa38216049ccc6f5d |
| MP | aa15cc996e7c9e3ca |
| L | a423d27c9b5a5fd0c |

Går agenterna inte att återuppta: starta om dem, skicka med allt de har sett (offentliga filer och det egna blockets blockrum, aldrig andra blocks) och skriv det i loggen.

## Filer i `korning/`

Offentligt (får läsas av partierna): `debatt.md`, `debatt_omgang1*.md`, `debatt_omgang2*.md`.
Hemligt för partierna: `blockrum.md`, `blockrum_omgang2.md`, denna fil.

## Blockrum omgång 3, steg A

**Regeringsblocket**
- M: Planerbar kraft, vatten och kraftvärme, nät, utlandsförbindelser, lagring, flexibilitet, beredskap; ny kärnkraft hinner inte till nästa vinter. Kan ge upp: leveranssäkerhetsmål och oberoende effektredovisning (KD:s krav). Kräver: inga politiska stängningar; elområden ändras inte utan konsekvensanalys.
- C: Starkare nät, kraftvärme, vattenkraftseffekt, lagring, flexibilitet, behållna utlandsförbindelser; effektredovisning före underskrift; inga datumlöften utan underlag. Kan ge upp: fast slutdatum för nätåtgärder före redovisningen. Kräver: teknikneutral ersättning för beredskap och flexibilitet; elområden ändras bara efter konsekvensanalys.
- KD: Värna vattenkraft och kraftvärme, snabbare nät, fullfölj kärnkraften; ny kärnkraft löser inte nästa vinter. Kan ge upp: oberoende effektredovisning; öppet pröva flexibilitet, lagring, utlandsförbindelser. Kräver: leveranssäkerhetsmålet; kraftvärmen i beredskapen; ompröva löftet om elkundsnotan.
- L: Nationell nätprioritet, planerbar kraft nära förbrukningen, skyddad vattenkraftsreglering, flexibla nätavtal, öppna utlandsförbindelser; effektredovisning före underskrift. Kan ge upp: elområdena ses över först efter redovisningen. Kräver: inga ensidiga exportbegränsningar; datum och ansvarig för varje åtgärd.

**Rödgröna**
- S: Bygg bort flaskhalsar, mer produktion söderut, effekt i vatten och kraftvärme, lagring, flexibilitet, beredskap; Svenska kraftnät redovisar vintereffekten före underskrift; EU-frihet för flaskhalsintäkter. Kan ge upp: nya utlandsförbindelser prövas var för sig; elområdena behålls tills utrett. Kräver: fortsatt elhandel, inget exportstopp; effektreserv oavsett kraftslag.
- V: Vattenkraft och befintliga reaktorer säkras med stamnät, lagring, flexibel förbrukning, beredskap; export fortsätter; Sverigepriser ger ingen ny effekt och kräver EU-process. Kan ge upp: Sverigepriser och eget exportelområde i effektfrågan. Kräver: effektredovisning före underskrift; stamnätet prioriteras; hushållen skyddas.
- MP: 10 GW grön baskraft till 2030, lagring, flexibilitet, kraftvärme, effektivisering, halverad byggtid för elnät, totalförsvarsperspektiv; inget besked om elområden och utlandsförbindelser. Kan ge upp: utlandsförbindelser prövas från fall till fall; 10 GW prövas oberoende. Kräver: effektredovisning före underskrift; mätbart flexibilitetsmål.

**SD (eget block)**
- Befintlig kärnkraft, vattenkraft och kraftvärme säkrar vinterveckan; ny kärnkraft senare; nordiskt samordnade reservsystem. Kan ge upp: nät, lagring och flexibilitet får ingå. Kräver: leveranssäkerhetsmål, effektredovisning före underskrift, inga politiska reaktorstängningar, nya utlandsförbindelser prövas mot pris och försörjning här.

## Att ta med till förhandlingen

- Alla åtta har svarat ja till redovisning av effekten vintertid före underskrift (MP vill ha en expertgrupp, övriga Svenska kraftnät).
- Alla åtta har svarat ja till redovisning av statens största möjliga förlust före underskrift.
- Skiljelinjen: om beslutad kärnkraftsmodell ligger fast. Ja: M, SD, KD, L. På villkor: S, C, MP. Nej (inget löfte): V.
