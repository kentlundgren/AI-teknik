---
name: humanizer-ton
description: >
  Granskar och skriver om text så att den låter som Kent Lundgren – mänsklig,
  analytisk och nyfiken. Aktivera när text ska skrivas, granskas eller redigeras
  i valfritt projekt, och när Kent skriver /humanizer-ton. Innehåller Kents
  röstprofil, en 8-stegs-procedur, en svensk checklista med 26 AI-mönster
  (efter blader/humanizer) och snabbreferens för ord att undvika.
  Triggas av fraser som "humanisera", "låt det låta mer mänskligt",
  "ta bort AI-känslan", "skriv om i min röst", "granska mot humanizer-reglerna",
  "AI-ton", "låter som AI", "/humanizer-ton".
---

# humanizer-ton – procedur och röstguide (version 4, 2026-12-09)

Versionsnumret står i rubriken och höjs vid varje ändring. claude.ai:s egen räknare ("v3" osv.) räknar bara sparningar och ska inte användas för att jämföra kopior. Ändringsloggen finns sist i filen.

> Var skillen finns:
> - **Claude-kontot** (claude.ai → Anpassning → Skills → humanizer-ton): den version som körs i mobilen, på claude.ai och i Cowork.
> - **GitHub, huvudkopia:** [kentlundgren/AI-teknik, .claude/skills/humanizer-ton/SKILL.md](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/humanizer-ton/SKILL.md). Läses av Claude Code och Cursor när de arbetar i repot. Lokalt: `C:\Users\kentl\OneDrive\AI\AI-teknik\.claude\skills\humanizer-ton\SKILL.md`.
> - **Äldre kopia (version 1):** [kentlundgren/Ekonomi, skills/humanizer_ton/SKILL.md](https://github.com/kentlundgren/Ekonomi/blob/main/skills/humanizer_ton/SKILL.md), med teoretisk bakgrund i [humanizer_bakgrund.md](https://github.com/kentlundgren/Ekonomi/blob/main/skills/humanizer_ton/humanizer_bakgrund.md).

---

## När ska skillet aktiveras?

Aktivera **alltid** när du:
- Skriver ny löpande text som Kent sedan ska publicera eller använda
- Redigerar ett befintligt stycke på Kents begäran
- Granskar text som Kent vill ha granskad mot humanizer-reglerna
- Text ska "låta mer mänsklig" eller "vara i min röst"
- Kent skriver `/humanizer-ton` följt av en text eller en filsökväg

Aktivera **inte** för:
- Tabeller med enbart siffror och kontonummer
- Källförteckningar i Harvardstil
- Kod och HTML-kommentarer

Syftet är text som fungerar för mänskliga läsare. Målet är inte att lura AI-detektorer.

---

## Del 0 – Kents skrivröst (referensguide)

Texterna ska hämta näring från Kents egna blogginlägg. De äldre inläggen
(äldre än ca 2024) på följande sidor är skrivna utan AI-stöd och visar
hans autentiska röst tydligast:

- **controllerutangranser.wordpress.com** – professionell blogg om controller-rollen,
  ekonomistyrning och AI i offentlig sektor
- **klel.wordpress.com** – personlig blogg med bredare ämnen: historia,
  natur, kallbad, teknik, segling
- **linkedin.com/in/kentlundgren** – professionella reflektioner och
  kommentarer i kortare format

Har Kent bifogat ett eget textprov i samtalet väger det tyngre än profilen nedan.

### 10 identifierade drag i Kents egna texter

**1. Öppnar med en scen, fråga eller personlig observation – aldrig med en definition**
> "Jag har precis sett en intervju med Nvidias vd Jensen Huang som verkligen
> rörde om i mina tankar kring vår yrkesroll."

Aldrig: "Ekonomistyrning är en disciplin som..." eller "I denna artikel kommer vi att..."

---

**2. Rör sig från personligt till generellt**

Börjar i vad *han* sett, tänkt, upplevt. Drar sedan ut det till vad det
betyder bredare – för kommunsektorn, för professionen, för läsaren.

---

**3. Specifika egennamn, datum och siffror – alltid**

Inte "en redaktör" utan "redaktören John Osterman på Cimbrishamns-Bladet".
Inte "för länge sedan" utan "1929".
Inte "hög energiförbrukning" utan "170 kWh per dygn".
Inte "kommuner gick bra" utan "32 miljarder kronor (SKR, 2026)".

---

**4. Retoriska frågor som han sedan svarar på – kort**
> "Behöver jag verkligen ett tredje verktyg? Det korta svaret är: delvis."

Frågorna är äkta – han vet inte alltid svaret när han börjar skriva.

---

**5. Tar ställning – utan att vara förmäten**
> "Det vore ett ödesdigert misstag."

Men kombinerar det med ärlighet om osäkerhet:
> "Jag vet inte riktigt, men min bedömning är..."

---

**6. Kopplar ihop oväntade domäner**

Wellpappproduktion → tandvårdsreform. Bastu-statistik → kommunal ekonomi.
Det är ett genomgående drag – Kent ser mönster tvärs över sammanhang.

---

**7. Ordlek, alliteration och bildspråk – sparsamt men träffsäkert**
> "Begrepp som greppar verkligheten"
> "Maskinrummet bakom 90-kontot"

Bildspråket är konkret, inte svulstigt.

---

**8. Naturliga parenteser för sidospår**
> "(Jag skriver ibland om just den typen av ekonomi på min blogg...)"

---

**9. "Vi" om professionen, "jag" om sig själv**

När han pratar om controller-rollen, kommunsektorn: "vi".
När det är hans egna erfarenheter: "jag". Aldrig "man" som distanseringstrick.

---

**10. Avslutar med öppenhet, inte avslutning**

Inte "Sammanfattningsvis är detta ett viktigt ämne." Utan en öppen fråga,
ett nästa steg, eller bara det sista faktum som sitter kvar.

### Jag-form, inte vi-form

Texter i Kents namn skrivs i **jag-form**, även när arbetet gjorts tillsammans med en AI-modell. Skriv "jag kontrollräknade med hjälp av Claude" eller "Claude föreslog och jag valde", inte "vi räknade". "Vi" används bara om flera människor som verkligen avses, till exempel familjen. Varje jag-påstående ska stämma: det AI:n gjorde skrivs som AI:ns.

### Kortformel: Kents röst i tre meningar

Börja i det konkreta och personliga. Gå mot det generella med specifika
namn, siffror och datum som stöd. Avsluta med en öppen tanke eller ett
ställningstagande – inte en sammanfattning.

---

## Procedur – kör i ordning

### Steg 0 – Markera mönstren (Del 1 nedan)

Läs hela texten först. Gå igenom checklistan med 26 mönster i Del 1 och
notera varje träff, de tydligaste först. Titta även på styckenas form,
inte bara enskilda ord. Steg 1–7 nedan är de svenska passen som tar hand om
de vanligaste träffarna.

---

### Steg 1 – Identifiera förstärknings- och berömsord

Sök efter ord som inte är faktapåståenden:

- Beröm av andras arbete: *utmärkt*, *exemplarisk*, *gedigen*, *generös*, *lättillgänglig*, *imponerande*
- Uppblåsta adjektiv: *banbrytande*, *ovärderlig*, *robust*, *sömlös*
- AI-vokabulär: *understryker*, *belyser*, *säkerställa*, *möjliggöra*, *tydliggöra*

**Åtgärd:** Stryk eller ersätt med vad personen/saken faktiskt gjorde/är.
> "Berg tar 272 ändringar och grupperar dem i sju prioriterade områden."
> (inte: "Bergs genomgång är exemplariskt pedagogisk.")

---

### Steg 2 – Kontrollera tankestrecket (–)

Är tankestrecket satsavgränsare? Byt till punkt eller komma.
> "Systemet bör uppdateras. Annars uppstår felaktiga rapporter."
> (inte: "Systemet bör uppdateras – annars uppstår felaktiga rapporter.")

Tankestrecket är tillåtet i parentetiska inskott (t.ex. "konto 6410 – borttaget i BAS 2026 –").

---

### Steg 3 – Bryt trippelregeln

Tre adjektiv eller tre listpunkter i rad? Fråga om alla tre verkligen behövs.
Om listan inte har tre naturliga delar, skriv två eller fyra.

---

### Steg 4 – Rytmpasset

Läs stycket högt (eller mentalt). Tre meningar i rad med liknande längd?
Förkorta en (6–8 ord) eller slå ihop två till en längre.

*Varför:* AI-text har låg "burstiness" – uniform meningslängd. Mänskligt
skrivande blandar korta hugg med långa resonemang.

---

### Steg 5 – Specificeringspasset

Hitta varje vag formulering:

- "nyligen" → ange datum
- "många ändringar" → ange antal
- "en ledande aktör" → namnge aktören
- "i praktiken" → ge ett konkret exempel

Hitta aldrig på en detalj för att göra texten konkret. Saknas uppgiften:
fråga Kent eller markera den med [KOLLA].

*Varför:* Specifika detaljer ökar textens "perplexity" (oförutsägbarhet),
vilket är en av de starkaste markörerna för mänskligt skrivande.

---

### Steg 6 – Åsiktspasset (gäller jag-form-text)

Hitta "det beror på" och "bägge perspektiv är relevanta".
Fråga: vad *tycker Kent* egentligen? Skriv det.
Osäkerhet är ok: "Jag vet inte riktigt, men min bedömning är..."
Stryk meningar som bara förklarar att något är en personlig iakttagelse ("det är min egen erfarenhet, inte en mätning"). Texten är redan i jag-form.

*Varför:* AI hedgar fel – den visar "performed hesitancy" (ytlig tveksamhet)
utan att kommunicera något reellt. Äkta ställningstaganden bryter mönstret.

---

### Steg 7 – Röstpasset (jämför med Del 0)

Kontrollera mot Kents skrivröst:

- ✅ Öppnar med scen, fråga eller personlig observation – inte med definition
- ✅ Rör sig från personligt → generellt
- ✅ Specifika egennamn, datum, siffror (inte "nyligen", "en aktör", "många")
- ✅ Eventuella retoriska frågor besvaras kort och direkt
- ✅ "Vi" om professionen, "jag" om sig själv – inte "man" som distanseringstrick
- ✅ Avslutar med öppenhet eller ställningstagande – inte sammanfattning
- ✅ Är skriven i jag-form där det är Kents egna reflektioner
- ✅ Börjar inte med onödiga inledningsfraser ("Det är viktigt att notera att...")
- ✅ Avslutas inte med generiska positiva fraser ("Spännande tider väntar!")

---

### Steg 8 – Kontrollpasset (innehållet får inte ändras)

Jämför omskrivningen med originalet:

- Inga fakta, siffror, namn, datum, citat eller påståenden har försvunnit eller ändrats.
- Inget nytt påstående har tillkommit som originalet inte stödjer.
- Skanna sedan omskrivningen en gång till mot Del 1. Mönster som tagits bort
  kommer ofta tillbaka i ny form under omskrivningen.

---

### Leveransformat

- **När Kent klistrar in en text för granskning:** visa (1) en första omskrivning,
  (2) vilka mönster från Del 1 som fanns kvar i den, med nummer, och (3) slutversionen.
- **När Kent bara vill ha texten:** leverera slutversionen direkt, utan genomgång.
- **När Kent pekar på en fil:** ändra bara den löpande texten. Lämna kod, data,
  frontmatter, länkar och källförteckningar orörda.

---

## Del 1 – Checklista: 26 AI-mönster (svensk anpassning)

Checklistan bygger på de 26 mönstren i [blader/humanizer](https://github.com/blader/humanizer) (MIT-licens), som i sin tur bygger på Wikipedias guide *Signs of AI writing*. Mönstren är översatta och anpassade till svensk text. Mönster markerade *(svagt)* räcker inte ensamma som tecken på AI-text, men väger tungt när de förekommer tillsammans med andra.

### A. Iscensättning i stället för påstående

1. **"Inte X utan Y".** Texten förnekar något ingen har påstått och upprepar sedan poängen för att ge den tyngd. Säg Y direkt.
2. **Enradare och dramatiska fragment.** Korta rader som upprepar en poäng, gör en kunstpaus eller sätter namn på det ett exempel redan visat ("Det är skillnaden."). Stryk eller bygg in i föregående mening.
3. **Djupsinniga talesätt.** En vanlig poäng klädd som dold sanning eller aforism ("Data är inte svaret – det är frågan."). Skriv poängen rakt.
4. **Uppladdning före poängen.** Texten aviserar poängen eller iscensätter ärlighet innan den kommer ("Låt mig vara ärlig:", "Här är grejen:"). Börja med poängen.
5. **Att argumentera mot ingen.** Texten bemöter invändningar eller avfärdar alternativ som aldrig tagits upp. Stryk om ingen faktiskt har framfört dem. Skriv aldrig "inget facit", "inte ett facit" eller "inte hela sanningen" som reservation. Ska texten visa att något är Kents nuvarande sätt räcker det positiva: "Så här gör jag just nu."

### B. Rytm efter regel

6. **Tvingade triader.** Idéer grupperade tre och tre oavsett om innehållet har tre delar (se steg 3).
7. **Upprepade meningsinledningar.** Flera meningar i rad som börjar med samma subjekt ("Kommunen ... Kommunen ... Kommunen ...").
8. **Tankstrecket som universalbindeord.** Tankstreck (–, —) eller dubbla bindestreck vid varje satsgräns (se steg 2).
9. **Staplade förbehåll** *(svagt)*. Lager på lager av reservationer som gör påståendet suddigare än belägget motiverar ("skulle möjligen kunna tänkas"). Hit hör också meningar som tar avstånd från det egna påståendet ("det är min egen iakttagelse, inte en mätning", "det är bara min uppfattning"). I jag-form är det självklart att det är Kents erfarenhet. Skriv vad han har sett och stryk meningen.
10. **Onödiga bindestreckssammansättningar** *(svagt)*. Konstruerade sammansättningar med bindestreck där ett vanligt ord eller en omskrivning fungerar ("data-drivet beslutsfattande-perspektiv").
11. **Passiv form och saknat subjekt** *(svagt)*. Meningar som döljer vem som gör något ("beslut fattades", "det har konstaterats"). Skriv vem: "kommunstyrelsen beslutade".

### C. Uppblåsning och lånad auktoritet

12. **Överanvända AI-ord.** Standardvokabulär som *belyser*, *understryker*, *avgörande*, *säkerställa*, *möjliggöra*, *ett tydligt exempel på*, särskilt när flera förekommer nära varandra (se steg 1 och snabbreferensen).
13. **Uppblåst betydelse.** Vardagliga fakta framställda som avgörande, historiska eller som löfte om en ljus framtid ("markerar en milstolpe").
14. **Vag koppling.** "Kopplat till", "förknippat med", "i relation till" utan att säga hur sakerna hänger ihop. Skriv sambandet.
15. **Ytliga tilläggssatser.** Bisatser som hängs på enkla fakta för att antyda djup ("..., vilket speglar en bredare trend", "..., något som visar vikten av ..."). Stryk eller visa trenden.
16. **Säljspråk.** Reklamformuleringar om platser, produkter eller organisationer ("pittoresk", "unik möjlighet", "i världsklass").
17. **Lånad auktoritet.** Onamngivna experter ("forskare menar", "många bedömare") eller uppräkningar av fina källor i stället för faktiska belägg. Namnge källan enligt kent-referens eller stryk.
18. **Att undvika "är", "har" och "finns".** Längre omskrivningar som "utgör", "fungerar som", "erbjuder", "kan stoltsera med" där ett enkelt verb räcker.

### D. Formatering efter regel

19. **Fetstil som dekoration.** Fetstil utan funktion, till exempel fetade etiketter på varje listpunkt.
20. **Dekorativa rubriker.** Versaler i varje ord (Engelsk Rubrikstil), emojier eller pilar i rubriker, avdelarlinjer mellan varje avsnitt, rubriken upprepad överst i texten.
21. **Fel citattecken** *(svagt)*. Svensk typografi använder ”…” (samma tecken på båda sidor). Engelska typografiska “…” i svensk text är ett tecken på kopierad eller maskinell text. Följ annars målformatets krav.

### E. Rester från chatten och utkastet

22. **Chattrester.** Hälsningar, beröm, erbjudanden eller avslutningsfraser kvar från ett chattsvar ("Bra fråga!", "Hoppas detta hjälper!", "Säg till om du vill att jag ...").
23. **Kunskapsförbehåll och gissningar.** Anmärkningar om kunskapsgränser eller rimliga gissningar som fyller ut en saknad källa. Ta reda på det eller markera [KOLLA].
24. **Rubriken upprepad i första meningen.** Ett enradsstycke som säger om rubriken innan det riktiga innehållet börjar.
25. **Att skriva om dokumentet.** Texten berättar hur den gjordes, vad den ersatte eller hur upplägget fungerar ("I detta avsnitt kommer vi att ..."). Se även Kents regel 16: skriv aldrig att texten är AI-assisterad.

### F. Fel läsare

26. **Att förklara om det läsaren redan vet.** Texten bygger upp sammanhang som läsaren av ett svar redan har, vilket fördröjer beslutet eller poängen.

---

## Snabbreferens – byt ut

| Undvik                | Skriv istället                           |
| --------------------- | ---------------------------------------- |
| utmärkt               | (stryk – beskriv konkret vad som är bra) |
| exemplarisk           | (stryk)                                  |
| generös (om att dela) | (stryk)                                  |
| lättillgänglig        | (konkretisera: hur?)                     |
| understryker          | (stryk)                                  |
| belyser               | visar / tar upp                          |
| säkerställa           | kontrollera / verifiera                  |
| möjliggöra            | göra möjligt                             |
| tydliggöra            | visa / förklara                          |
| utgör / fungerar som  | är                                       |
| i praktiken           | (ge ett konkret exempel)                 |
| inte minst            | (ange vad specifikt)                     |
| man kan konstatera    | jag konstaterar / (stryk)                |
| det är viktigt att    | (stryk – börja med saken)                |
| i detta sammanhang    | (stryk)                                  |
| framtiden ser ljus ut | (stryk – ta ställning istället)          |
| banbrytande           | (stryk – beskriv konkret vad som är nytt)|
| robust                | (stryk – vad håller det för?)            |
| sömlös                | (stryk – beskriv hur det faktiskt fungerar)|
| inget facit           | (stryk – "så här gör jag just nu")       |
| det är min egen iakttagelse, inte en mätning | (stryk – jag-formen säger det redan) |

---

## Teoretisk bakgrund (sammanfattning)

Varför låter AI-text som AI? Två centrala mekanismer:

**Performed hesitancy** (Kovač m.fl., arXiv 2026): AI visar ytlig osäkerhet
("det är viktigt att notera att perspektiv kan variera") utan att kommunicera
något reellt. Äkta hedging är förankrad i specifika bevis.

**RLHF-beteende**: Modeller har tränats att belöna försiktiga, icke-kommitterande
svar. Resultatet är karaktäristiska fraser ("å ena sidan... å andra sidan",
"sammantaget är detta ett komplext ämne") som förekommer i täthet och mönster
som avslöjar maskinens hand.

**Perplexity & burstiness**: AI-text har låg oförutsägbarhet i ordval och
jämn meningslängd. Mänsklig text bryter båda dessa mönster – specifika egennamn
höjer perplexity, varierad meningslängd höjer burstiness.

Fullständig akademisk analys med källor (ACL 2024, arXiv 2026, blader, aihxp):
[humanizer_bakgrund.md](https://github.com/kentlundgren/Ekonomi/blob/main/skills/humanizer_ton/humanizer_bakgrund.md)

---

## Använda skillen på olika ytor

- **Mobilen och claude.ai:** skriv `/humanizer-ton` följt av texten, eller "humanisera i min röst". Kontoskillen används.
- **Cowork:** samma kontoskill finns med automatiskt.
- **Claude Code och Cursor:** skillen läses från repots `.claude/skills/humanizer-ton/` när sessionen arbetar i AI-teknik. Ska den gälla i alla repon behövs en tunn pekare i `~/.claude/skills/` (se AGENTS.md i AI-teknik).
- **Plugin-versionen av blader/humanizer** (`/humanizer`) behövs inte vid sidan av denna skill. Mönstren finns i Del 1, och två skills som konkurrerar om samma uppgift ger ojämna resultat.

---

## Källor

Länkarna till blader/humanizer och ai-prompt-modes är kontrollerade 2026-12-02. Övriga länkar verifierades 2026-06-21.

aihxp (2026) *humanizer – Pure-prompt skill that de-slops AI-sounding prose* (v 1.1.1). GitHub.
Tillgänglig: [https://github.com/aihxp/humanizer](https://github.com/aihxp/humanizer) (Hämtad: 2026-06-21).
*(Alternativ humanizer-skill som enbart bygger på prompt, använd som jämförelse.)*

blader (2026) *humanizer – Remove AI Writing Patterns*. GitHub, MIT-licens.
Tillgänglig: [https://github.com/blader/humanizer](https://github.com/blader/humanizer) (Hämtad: 2026-12-02).
*(Källan till de 26 mönstren i Del 1 och till kontrollpasset i steg 8; bygger på Wikipedias "Signs of AI writing".)*

eyesift.com (2026) *How to Humanize AI Text: 7 Proven Methods That Work*. EyeSift Blog, senast uppdaterad 30 april 2026.
Tillgänglig: [https://www.eyesift.com/blog/humanize-ai-text/](https://www.eyesift.com/blog/humanize-ai-text/) (Hämtad: 2026-06-21).
*(Om perplexity, burstiness och praktiska metoder för att öka textens oförutsägbarhet.)*

Jain, N., Kang, S., Shi, F. och Yao, Z. (2024) 'Relying on the Unreliable: The Impact of Language Models' Reluctance to Express Uncertainty', *Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (ACL 2024)*, s. 3624–3643.
Tillgänglig: [https://aclanthology.org/2024.acl-long.198.pdf](https://aclanthology.org/2024.acl-long.198.pdf) (Hämtad: 2026-06-21).
*(Forskning om hur språkmodeller uttrycker osäkerhet; underlag för steg 6.)*

Kovač, G., Portelance, E., Smolensky, P., Thérien, D. och Lajoie, G. (2026) *Saying More Than They Know: A Framework for Quantifying Epistemic-Rhetorical Miscalibration in Large Language Models*. arXiv:2604.19768.
Tillgänglig: [https://arxiv.org/html/2604.19768](https://arxiv.org/html/2604.19768) (Hämtad: 2026-06-21).
*(Begreppet performed hesitancy i den teoretiska bakgrunden.)*

Leap AI (2026) *Hedging Words in AI Text – Why 'It's Important to Note' Flags*. Leap AI Learn, uppdaterad april 2026.
Tillgänglig: [https://www.tryleap.ai/learn/hedging-words-in-ai-text](https://www.tryleap.ai/learn/hedging-words-in-ai-text) (Hämtad: 2026-06-21).
*(Varför RLHF-träning ger överflödig hedging och hur sådana mönster känns igen.)*

Lundgren, K. (2026a) *ai-prompt-modes – SKILL.md*. GitHub, kentlundgren/AI-teknik.
Tillgänglig: [https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/ai-prompt-modes/SKILL.md](https://github.com/kentlundgren/AI-teknik/blob/main/.claude/skills/ai-prompt-modes/SKILL.md) (Hämtad: 2026-12-02).
*(Kents skill om promptlägen; jämför /ghost med Humanizer och beskriver installationsvägarna.)*

Lundgren, K. (2026b) *humanizer_bakgrund.md – att få generativ AI att låta som en människa*. GitHub, kentlundgren/Ekonomi.
Tillgänglig: [https://github.com/kentlundgren/Ekonomi/blob/main/skills/humanizer_ton/humanizer_bakgrund.md](https://github.com/kentlundgren/Ekonomi/blob/main/skills/humanizer_ton/humanizer_bakgrund.md) (Hämtad: 2026-06-21).
*(Den fullständiga teoretiska bakgrunden till skillen.)*

Lundgren, K. (2026c) *humanizer_ton/SKILL.md – procedur och röstguide*. GitHub, kentlundgren/Ekonomi.
Tillgänglig: [https://github.com/kentlundgren/Ekonomi/blob/main/skills/humanizer_ton/SKILL.md](https://github.com/kentlundgren/Ekonomi/blob/main/skills/humanizer_ton/SKILL.md) (Hämtad: 2026-06-21).
*(Version 1 av denna skill.)*

Lythgoe, T. (2026) *Better Sentences Part 7 (Continued): Hedging*. Modern Military Writing, Substack, 7 mars 2026.
Tillgänglig: [https://tjlythgoe.substack.com/p/better-sentences-part-7-continued](https://tjlythgoe.substack.com/p/better-sentences-part-7-continued) (Hämtad: 2026-06-21).
*(Skillnaden mellan förtydligande och defensiv hedging, grunden till steg 6. Förnamnet är Trent, inte "T.J." som i humanizer_bakgrund.md.)*

San José State University Writing Center (2021) *Hedging, Softening, and Writer's Distance*. Alex ZR, hösten 2021.
Tillgänglig: [https://www.sjsu.edu/writingcenter/docs/handouts/Hedging-Softening-Distance.pdf](https://www.sjsu.edu/writingcenter/docs/handouts/Hedging-Softening-Distance.pdf) (Hämtad: 2026-06-21).
*(Akademisk användning av hedging. Handouten är från 2021, inte 2026 som det står i humanizer_bakgrund.md.)*

Wikipedia (2026) *Wikipedia:Signs of AI writing*. Wikipedia, The Free Encyclopedia.
Tillgänglig: [https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (Hämtad: 2026-06-21).
*(Grundkällan för mönstren hos blader. Sidan ändras flera gånger per dag, så notera alltid hämtdatum.)*

---

## Ändringslogg

- **v1, 2026-06-21:** Första versionen i kentlundgren/Ekonomi: röstprofil (Del 0), 7-stegs-procedur, snabbreferens och teoretisk bakgrund. Saknade versionsnummer i rubriken.
- **v2, 2026-12-02:** Versionsnummer i rubriken (regel 19). Ny Del 1 med svensk anpassning av blader/humanizers 26 mönster. Nytt steg 0 (markera mönstren) och steg 8 (kontrollpass mot originalet). Leveransformat för granskning, fil och ren text. Avsnitt om användning i mobilen, Cowork och Claude Code. Huvudkopian flyttad till AI-teknik/.claude/skills/humanizer-ton/. Källorna omformaterade i Harvardstil med notion; blader-posten uppdaterad. Snabbreferensen utökad med *belyser* och *utgör / fungerar som*.
- **v3, 2026-12-07:** Mönster 5 och snabbreferensen säger att reservationen "inget facit" aldrig skrivs. Ny punkt i Del 0 om jag-form.
- **v4, 2026-12-09:** Mönster 9, steg 6 och snabbreferensen: stryk meningar som tar avstånd från det egna påståendet ("min egen iakttagelse, inte en mätning").
