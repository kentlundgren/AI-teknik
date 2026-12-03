# Startprompten

En förtydligad version av det som beställdes i chatten den 3 december 2026, inte ordagrann. Den kan användas som mall för ett liknande uppdrag.

```text
Jag vill sätta upp en simulerad politisk debatt där flera AI-agenter både argumenterar och samarbetar.

ÄMNE
Sveriges energianvändning och energiförsörjning. Internationella jämförelser får användas.

DELTAGARE (en agentfil per roll, i debattmappens .claude/agents/)
- En regissör: huvudagenten som leder (orkestrerar) de andra. Den ska ha en egen fil.
- En neutral debattledare som ställer frågor och kontrollerar siffror.
- Åtta riksdagspartier. De företräder partier, inte namngivna personer.
- En oberoende domare som bara bedömer efteråt.

BLOCK
- Regeringen: M, C, KD, L.
- De rödgröna: S, V, MP.
- SD: eget block.

UPPLÄGG
- Tre debattomgångar.
- Före varje omgång förhandlar partierna inom sitt block om en gemensam linje.
  Dokumentera vad varje parti ville från början och vad det gav upp.
- Debatten ska vara levande: repliker, medgivanden och motfrågor.

MÅL
1. En energiöverenskommelse till 2045 som får majoritet i riksdagen (minst 175 av 349 mandat).
2. Domaren avgör vilket block som argumenterade bäst, efter kriterier som bestäms före debatten.

REGLER
- Inga påhittade citat eller siffror. Varje påstående om fakta behöver en läst källa.
- Säg vad som är osäkert. Det är tillåtet att inte komma överens.
- Regissören tar inte ställning och loggar hur den styr.

LÄRANDE
Jag vill också förstå hur agenterna samarbetar: spara blockrum, förhandling och
regissörens val så att det går att läsa efteråt.

INNAN DU BYGGER
Fråga mig om det som är oklart, och föreslå ett svar på varje fråga.
```

Prompten bygger agentfilerna. Själva debatten startas sedan i den här mappen:

```powershell
claude --agent debatt-regissor
```

Skriv därefter: `Kör debatten enligt ditt uppdrag.`
