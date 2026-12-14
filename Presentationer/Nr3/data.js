/*
 * Allt innehåll i bildspelet. Kör node bygg_text.js efter en ändring.
 * UPPDATERING 2026-12-14: bild 12 länkar sist till blogginlägget och LinkedIn-inlägget. Version 1.26.
 * UPPDATERING 2026-12-14: bild 11 säger att ändarna blir viktigare när AI gör mer i mitten. Version 1.25.
 * UPPDATERING 2026-12-14: bild 12 listar alla projekt i bild 1–10 och källorna. Version 1.24.
 * UPPDATERING 2026-12-14: bild 11 sammanfattar, källorna på en egen bild 12. Version 1.23.
 * UPPDATERING 2026-12-14: teckenval på bild 8, alla minusvärden i rött. Version 1.16.
 * UPPDATERING 2026-12-14: rött bara för sämre än budget, tolkning av månaderna, lärdom om BI-system. Version 1.17.
 * UPPDATERING 2026-12-14: samlad analys på bild 8, efterfrågan visas vid hovring över månaden. Version 1.18.
 * UPPDATERING 2026-12-14: utvecklad lärdom om gemensam standard på bild 9. Version 1.19.
 * UPPDATERING 2026-12-14: AI-band över omvandling och utdata på bild 2. Version 1.20.
 * UPPDATERING 2026-12-14: intäkter och kostnader på bild 8; ny bild om minustecknet. Version 1.15.
 * UPPDATERING 2026-12-14: IPO-modellen nämns på bild 2. Version 1.14.
 * UPPDATERING 2026-12-14: lärdom om generativ AI och två länkar på bild 7. Version 1.13.
 * UPPDATERING 2026-12-14: allmännare exempel i lärdomen på bild 5. Version 1.12.
 * UPPDATERING 2026-12-14: lärdom om beslutsstöd på bild 5; vattenverket på bild 4. Version 1.11.
 * UPPDATERING 2026-12-14: tydligare bakgrund på bild 4. Version 1.10.
 * UPPDATERING 2026-12-14: exempel på bild 2 som leder till bilderna. Version 1.9.
 * UPPDATERING 2026-12-14: bild 9 visar vald form med talen från bild 8. Version 1.8.
 * UPPDATERING 2026-12-14: Indata, omvandling, utdata överallt; bild 9 är ett klickbart nät. Version 1.7.
 * UPPDATERING 2026-12-14: modellskiss på bild 1, vindkraft på bild 7. Version 1.6.
 * UPPDATERING 2026-12-14: bild 6 ordnad efter systemens fokus. Version 1.5.
 * UPPDATERING 2026-12-14: varje system har sitt steg, för färgen. Version 1.4.
 * UPPDATERING 2026-12-14: ny bild om pro bono. Version 1.2.
 * UPPDATERING 2026-12-14: systembeskrivningar till bild 6. Version 1.1.
 * UPPDATERING 2026-12-14: ny fil. Version 1.0.
 */

'use strict';

const BAS = 'https://kentlundgren.github.io/';
const MODELL = BAS + 'Ovrigt/Test/sjofart/modell/';

/* Förklaringar som visas vid hovring, fokus och tryck. */
const ORD = {
  SCA: 'Det producerande företaget i den första kedjan.',
  SiS: 'Statens institutionsstyrelse, en statlig myndighet.',
  Jeeves: 'Affärssystem (ERP). Som jag har använt det: produktion, tillverkning och lager.',
  Agresso: 'Ekonomisystem.',
  Excel: 'Kalkylprogram.',
  QlikView: 'BI-verktyg (business intelligence): samlar data och visar den i tabeller och diagram.',
  QlikSense: 'BI-verktyg från samma leverantör som QlikView.',
  UB4: 'Systemet där ekonomidatan fanns.',
  Planacy: 'System för budget och prognoser.',
  Stratsys: 'System för rapporter och uppföljning.',
  Raindance: 'Systemet där ekonomidatan fanns.',
  Hypergene: 'BI-system (beslutsstöd) för budget, prognoser och analys av utfall.',
  Word: 'Ordbehandlingsprogram.'
};

const KEDJOR = [
  {
    org: 'Producerande företag: SCA',
    indata: 'Jeeves',
    omvandling: 'Agresso',
    rapporter: 'Excel',
    system: 'Jeeves',
    systemsteg: 'in',
    fokus: 'Indata',
    anvandning: 'Produktionsdata för att ha koll på produktion, tillverkning och lager. Datan blev underlag till ekonomisystemet Agresso.',
    ansvar: 'Jag var med i en utvecklingsgrupp för Jeeves.'
  },
  {
    org: 'Statlig myndighet: SiS',
    indata: 'Agresso',
    omvandling: 'QlikView',
    rapporter: 'Excel och QlikView',
    system: 'QlikView',
    systemsteg: 'ut',
    fokus: 'Utdata',
    anvandning: 'QlikView och QlikSense: snygga och uppdaterade rapporter om både ekonomi, nyckeltal och mål. Jag uppfattar det som ett klassiskt BI-system.',
    ansvar: 'Jag införde QlikView vid SiS institutioner i södra Sverige och utbildade enhets- och avdelningschefer.'
  },
  {
    org: 'Landskrona stad',
    indata: 'UB4',
    omvandling: 'Planacy',
    rapporter: 'Stratsys',
    system: 'Planacy',
    systemsteg: 'in',
    fokus: 'Indata',
    anvandning: 'Ett budget- och prognossystem, med fokus på inmatning av budget- och prognosvärden.',
    ansvar: 'Jag var med och införde Planacy och utbildade enhets- och avdelningschefer.'
  },
  {
    org: 'Simrishamns kommun',
    indata: 'Raindance',
    omvandling: 'Hypergene',
    rapporter: 'Word',
    system: 'Hypergene',
    systemsteg: 'alla',
    fokus: 'Indata · omvandling · utdata',
    anvandning: 'Det tydligaste BI-systemet, som jag ser det. Det är tredelat: här matar man in data, omvandlar och analyserar, och skriver rapporter.',
    ansvar: 'Jag gjorde alla enhetschefer mer förtrogna med Hypergene, inför prognoser och budget.'
  }
];

/* Påhittade tal i tkr per månad. Kostnader är negativa tal. */
const INTAKTER = {
  budget: [540, 540, 540, 560, 560, 560],
  utfall: [548, 535, 510, 600, 540, 585]
};

const KOSTNADER = {
  budget: [-500, -500, -500, -520, -520, -520],
  utfall: [-480, -510, -485, -545, -495, -565]
};

/* Resultat = intäkter + kostnader. */
const RESULTAT = {
  manader: ['jan', 'feb', 'mar', 'apr', 'maj', 'jun'],
  budget: INTAKTER.budget.map((v, i) => v + KOSTNADER.budget[i]),
  utfall: INTAKTER.utfall.map((v, i) => v + KOSTNADER.utfall[i])
};

/* Bild 8: tolkningen av varje månad, samma som i bildspelet på modellsidan. */
const MANADSANALYS = [
  'Januari: både intäkter och kostnader blev bättre än budget.',
  'Februari: både intäkter och kostnader blev sämre än budget.',
  'Mars, låg efterfrågan: färre besök gav lägre intäkter. Mindre personal behövdes, så kostnaderna blev lägre än budget, men besparingen räckte inte.',
  'April, hög efterfrågan: fler besök gav högre intäkter. Mer personal behövdes, så kostnaderna blev högre än budget, men resultatet blev ändå bättre.',
  'Maj, låg efterfrågan igen: lägre intäkter, men personalen anpassades i tid. Kostnaderna sjönk mer än intäkterna, så resultatet blev bättre än budget.',
  'Juni, hög efterfrågan: högre intäkter, men extra personal och övertid gjorde kostnaderna betydligt högre. Resultatet blev sämre trots högre intäkter.'
];

/* Bild 8: analysen under tabellen och diagrammet. Första stycket räknas fram i script.js. */
const ANALYS = 'Skillnaden ligger i hur bemanningen följde efterfrågan. Hög efterfrågan gav mer intäkter i både april och juni, ' +
  'men i juni åt extrapersonal och övertid upp ökningen. Vid låg efterfrågan i mars räckte inte besparingen, ' +
  'medan personalen i maj anpassades i tid.';

/* Bild 8 och 9: två sätt att skriva avvikelsen. Valet är gemensamt för båda bilderna. */
const TECKENVAL = [
  { nyckel: 'samre', text: 'Minus = sämre än budget', formel: 'Avvikelse = utfall − budget.' },
  { nyckel: 'battre', text: 'Minus = bättre än budget', formel: 'Avvikelse = budget − utfall.' }
];

/* Bild 10: varje form går att ge till varje mottagare. */
const FORMER = [
  { namn: 'Tabeller', ikon: 'tabell', ger: 'Exakta värden, rad för rad.' },
  { namn: 'Diagram', ikon: 'diagram', ger: 'Utvecklingen, synlig direkt.' },
  { namn: 'Text', ikon: 'text', ger: 'Vad siffrorna betyder, förklarat i ord.' }
];

const MOTTAGARE = [
  { vem: 'Politisk nämnd', behov: 'Utfallet mot beslutad budget, förklarat i klartext.' },
  { vem: 'Ledning', behov: 'Helheten och prognosen för året.' },
  { vem: 'Enhetschefer', behov: 'Den egna enhetens poster och vad som går att påverka.' }
];

const BILDER = [
  {
    id: 'titel',
    typ: 'titel',
    rubrik: 'Förstå först, räkna sedan',
    skiss: ['Indata', 'Omvandling', 'Utdata'],
    lead: 'Så har jag hanterat data som ekonom och controller: från indata, via omvandling, till rapporter för chefer, ledning och nämnd.'
  },
  {
    id: 'modellen',
    typ: 'modell',
    rubrik: 'Indata, omvandling, utdata',
    zoner: [
      { klass: 'in', etikett: '1 Indata', rubrik: 'Jag förstår och validerar', text: 'Först tar jag reda på vad siffran betyder.',
        punkter: [
          { text: 'En ny chef', till: 'nychef' },
          { text: 'Ett utomhusbad med läckage', till: 'utomhusbad' },
          { text: 'Översättningstabellen för hyresobjekt', href: MODELL + '#Diagram1' }
        ] },
      { klass: 'mitten', etikett: '2 Omvandling', rubrik: 'Jag jobbar verksamhetsnära', text: 'Här behandlas data, och här ser jag var rutiner, system och kunskap behöver utvecklas.',
        punkter: [
          { text: 'Behov av utveckling', till: 'ansvaret' },
          { text: 'Införda IT-system', till: 'kedjan' },
          { text: 'BI-system', till: 'kedjan' },
          { text: 'Excel', till: 'kedjan' },
          { text: 'Generativ AI', href: BAS + 'AI-teknik/Presentationer/Nr1/' }
        ] },
      { klass: 'ut', etikett: '3 Utdata', rubrik: 'Jag anpassar till mottagaren', text: 'Samma data kan visas på många sätt.',
        punkter: [
          { text: 'Tabell: budget, utfall, avvikelse', till: 'formerna' },
          { text: 'Diagram över tid', till: 'formerna' },
          { text: 'Utbilda chefer', till: 'ansvaret' },
          { text: 'Coacha och undervisa', till: 'ansvaret' }
        ] }
    ],
    ai: 'Sedan 2023 tar jag också hjälp av AI-agenter i omvandling och presentation:',
    aiband: 'Generativ AI hjälper mig att sammanställa, tolka och presentera data.',
    huvudlank: { text: 'AI-projekt, en resa (Nr1)', href: BAS + 'AI-teknik/Presentationer/Nr1/' },
    bilank: { text: 'Provbänken (Nr2)', href: BAS + 'AI-teknik/Presentationer/Nr2/' },
    kalla: { fore: 'Modellen, ofta kallad IPO-modellen: ', text: 'Wikipedia (u.å.b)', href: 'https://en.wikipedia.org/wiki/IPO_model', efter: ', IPO model.' }
  },
  {
    id: 'nychef',
    typ: 'berattelse',
    rubrik: 'En ny chef',
    lead: 'Chefen var ny och osäker på uppdraget, på intäkterna och på kostnaderna, och en del av kostnaderna låg på fel ställe.',
    steg: [
      'Jag undersökte själv allt underlag och alla bakomliggande fakta, för att förstå chefens och avdelningens verklighet.',
      'Jag gjorde en sammanställning.',
      'När jag var redo satte jag mig ner med chefen och gick igenom den tillsammans.'
    ],
    lardom: 'Det är bra att ibland gå igenom redovisningen mer i detalj. En ny chef kan behöva extra stöd av en ekonom och verksamhetsutvecklare.'
  },
  {
    id: 'utomhusbad',
    typ: 'berattelse',
    rubrik: 'Ett utomhusbad med läckage',
    lead: 'Under några månader hade vi märkt ökade driftskostnader vid ett utomhusbad, främst för vatten. ' +
      'Jag tittade först på underlaget från vattenverket: hade vi kanske blivit dubbelfakturerade? ' +
      'Eller visade någon av de flera vattenmätarna fel?',
    steg: [
      'Jag kontaktade vattenverket och fick vattenåtgången under ungefär två år, för att se vad som var normalt.',
      'Jag räknade på vad läckaget kostade i vatten, energi och kemikalier. Det blev flera hundra tusen kronor extra.',
      'Sedan satte jag mig ner med den ansvarige, som fick ett konkret underlag att ta vidare i organisationen.'
    ],
    lardom: 'Som controller behöver jag förstå underlaget och verksamheten: vad ligger bakom kostnaden, och vad ' +
      'kan vara fel? Först när jag visste vad som var normalt gick det att säga vad läckaget kostade.'
  },
  {
    id: 'kedjan',
    typ: 'kedjor',
    rubrik: 'Hela kedjan, i fyra organisationer',
    lead: 'Samma tre steg har sett olika ut, med olika IT-system, bland annat BI-system (beslutsstödsystem).',
    lardom: {
      fore: 'En lärdom: IT-system som ska underlätta beslut, till exempel BI-system och annat ',
      text: 'beslutsstöd',
      href: 'https://sv.wikipedia.org/wiki/Beslutsst%C3%B6d',
      efter: ', används sällan fullt ut. Jag har varit med om att beslutsstödsystem har köpts in men knappt använts, ' +
        'att Excel används fast det går att arbeta i andra IT-system, och att rapporter skrivs för hand i ' +
        'ordbehandlare, fast underlaget redan finns i ett verksamhetssystem.'
    }
  },
  {
    id: 'ansvaret',
    typ: 'ansvar',
    rubrik: 'Systemen och mitt extra ansvar',
    lead: 'Ett system ger nytta först när de som ska använda det förstår det.',
    lardom: 'Originaldatan är viktig, och det är kanske extra tydligt i ett tillverkande bolag.'
  },
  {
    id: 'probono',
    typ: 'probono',
    rubrik: 'Samma kedja, pro bono',
    lead: 'Data går att följa upp även utanför arbetet.',
    lardom: 'Lärdom: i pro bono-arbetet har det varit lättare att testa, leka och lära tillsammans med generativ AI ' +
      'för att få fram bra rapporter, sammanställningar och diagram. Jag har kunnat följa hur mycket bättre ' +
      'AI-modellerna har blivit det senaste året. En AI-modell analyserar lätt 8 760 datapunkter, alla timmar ' +
      'på ett år, för att se när och varför elanvändningen är så hög, bland annat beroende på utetemperaturen.',
    kedjor: [
      {
        namn: 'Kalmar Nation, lekmannarevisor',
        indata: 'Bokföring, bokslut och styrelseprotokoll',
        omvandling: 'Jag granskar, stämmer av och ställer frågor',
        ut: 'Nationens medlemmar, genom en revisionsberättelse',
        lankar: [
          { text: 'Min sida om revisionen', href: BAS + 'foreningar/KalmarNation/revision/' },
          { text: 'Kalmar Nation', href: 'https://kalmarnation.nu/' }
        ]
      },
      {
        namn: 'Bjerreds saltsjöbad',
        indata: 'Medlems- och inpasseringsuppgifter samt elförbrukning',
        omvandling: 'Jag sammanställer och gör diagram',
        ut: 'Styrelsen, genom öppna webbsidor',
        lankar: [
          { text: 'Statistiken', href: BAS + 'foreningar/BjerredsSaltsjobad/' },
          { text: 'Elförbrukningen', href: BAS + 'Bjerred-el/index.html' },
          { text: 'Öppettiderna och elkostnaden', href: BAS + 'Bjerred-el/oppettider/' },
          { text: 'Utetemperaturen och elen', href: BAS + 'Bjerred-el/temperatur/' },
          { text: 'Bjerreds saltsjöbad', href: 'https://bjerredskallbadhus.se/' }
        ]
      },
      {
        namn: 'Vindkraft, egna kalkyler',
        indata: 'Uppgifter om verk, produktion, elpris och kostnader',
        omvandling: 'Kalkyler i Excel och på webben. De tidiga, med tidig AI, utgick bara från investeraren',
        ut: 'Fem parter får var sin information: investeraren, markägaren, kommunen, andelsägaren och den närboende',
        lankar: [
          { text: 'Sammanställningen för fem parter', href: BAS + 'Vindkraft/vindkraftskalkyl/' },
          { text: 'En tidig kalkyl', href: 'https://kentlundgren.se/kalkyler/vindkraftskalkyl.html' }
        ]
      }
    ]
  },
  {
    id: 'formerna',
    typ: 'former',
    rubrik: 'Samma data, tabell och diagram',
    lead: 'Tabellen passar den som vill läsa av exakta värden, diagrammet den som vill se utvecklingen. ' +
      'Olika människor föredrar olika. Talen är påhittade.',
    not: 'Kostnader har minustecken i tabellen. Rött betyder sämre än budget. Håll över en månad för att läsa vad som hände.',
    lardom: 'Min erfarenhet är att många BI-system är bra på att presentera data som tabeller, men att det är ' +
      'svårare att få fram diagram och grafer som passar mottagaren.'
  },
  {
    id: 'minus',
    typ: 'tecken',
    rubrik: 'Vad betyder minus?',
    lead: 'Samma avvikelse kan skrivas med plus eller minus. Det beror på hur organisationen räknar. Välj sätt:',
    manad: 3,
    not: 'Rött betyder sämre än budget, oavsett om tecknet är plus eller minus. En vanlig kostnad har minustecken men är svart. Talen är påhittade.',
    lank: { text: 'Fler mått och samma val, i bildspelet på modellsidan', href: MODELL + 'bildspel/#Ut' },
    lardom: 'Lärdom: det blir svårt om organisationen inte har kommit överens om hur data ska omvandlas. Ska kostnader skrivas med ' +
      'minustecken eller inte? Ska det som är sämre än budget rödmarkeras? Praxisen styr hur siffrorna visas och tolkas, och utan en fast ' +
      'standard kan olika personer läsa samma rapport på olika sätt. Även BI-system (beslutsstödsystem) gör olika, och ibland kan ' +
      'användaren själv byta logik. Det är bra att kunna anpassa visningen, men inte om den gemensamma standarden saknas.'
  },
  {
    id: 'mottagarna',
    typ: 'nat',
    rubrik: 'Rätt form för rätt mottagare',
    lead: 'Vem vill ha vad? Klicka på en form, en mottagare eller båda.',
    namn: 'Diagram 2. Från data till mottagare'
  },
  {
    id: 'avslutning',
    typ: 'avslutning',
    rubrik: 'Förstå först, räkna sedan',
    lead: 'Vilken siffra i din verksamhet skulle behöva förstås bättre innan någon räknar vidare på den?',
    spalter: [
      { klass: 'in', etikett: '1 Indata', punkter: [
        'Jag förstår siffran och verksamheten bakom den innan jag räknar.',
        'En ny chef kan behöva extra stöd.'
      ] },
      { klass: 'mitten', etikett: '2 Omvandling', punkter: [
        'Kom överens om hur data omvandlas, till exempel vad minus och rött betyder.',
        'Systemen räcker inte alltid: rapporter skrivs för hand fast underlaget finns.'
      ] },
      { klass: 'ut', etikett: '3 Utdata', punkter: [
        'Samma data kan visas som tabell, diagram eller text.',
        'Olika mottagare föredrar olika former.'
      ] }
    ],
    ai: 'Sedan 2023 hjälper generativ AI mig att sammanställa, tolka och presentera. ' +
      'Ju mer AI gör i mitten, desto viktigare blir ändarna: vad som går in, och om mottagaren förstår.'
  },
  {
    id: 'kallor',
    typ: 'kallor',
    rubrik: 'Projekt och källor',
    /* Mina projekt som tas upp i bild 1–10, i bokstavsordning. bilder: [nummer, ankare]. */
    projekt: [
      { text: 'AI-projekt, en resa (Nr1)', href: BAS + 'AI-teknik/Presentationer/Nr1/',
        vad: 'AI- och webbprojekt jag byggt sedan 2023, som självspelande visning.', bilder: [[2, 'modellen']] },
      { text: 'Bjerreds saltsjöbad: elförbrukningen', href: BAS + 'Bjerred-el/index.html',
        vad: 'Elförbrukning och elkostnad månad för månad.', bilder: [[7, 'probono']] },
      { text: 'Bjerreds saltsjöbad: statistiken', href: BAS + 'foreningar/BjerredsSaltsjobad/',
        vad: 'Inpassering, medlemmar och elförbrukning för kallbadhuset och bastun.', bilder: [[7, 'probono']] },
      { text: 'Bjerreds saltsjöbad: temperaturen och elen', href: BAS + 'Bjerred-el/temperatur/',
        vad: 'Hur utetemperaturen hänger ihop med elförbrukningen och effekten 2026.', bilder: [[7, 'probono']] },
      { text: 'Bjerreds saltsjöbad: öppettiderna och elkostnaden', href: BAS + 'Bjerred-el/oppettider/',
        vad: 'Scenarioanalys av vad ändrade öppettider skulle betyda för elkostnaden.', bilder: [[7, 'probono']] },
      { text: 'Kalmar Nation: revision', href: BAS + 'foreningar/KalmarNation/revision/',
        vad: 'Min ingång till lekmannarevisionen av nationens bokslut.', bilder: [[7, 'probono']] },
      { text: 'Provbänken (Nr2)', href: BAS + 'AI-teknik/Presentationer/Nr2/',
        vad: 'Hur jag arbetar med generativ AI, med exempel att öppna och kontrollera.', bilder: [[2, 'modellen']] },
      { text: 'Så hanterar jag data: in, omvandla, ut', href: MODELL,
        vad: 'Klickbar modell med berättelserna, kedjorna och översättningstabellen för hyresobjekt.',
        bilder: [[2, 'modellen']] },
      { text: 'Så hanterar jag data: bildspelet', href: MODELL + 'bildspel/',
        vad: 'Samma data visad på olika sätt, med val av tecken för avvikelsen.', bilder: [[9, 'minus']] },
      { text: 'Vindkraft: en tidig kalkyl', href: 'https://kentlundgren.se/kalkyler/vindkraftskalkyl.html',
        vad: 'En tidig version av vindkraftskalkylen, på min webbplats.', bilder: [[7, 'probono']] },
      { text: 'Vindkraftens ekonomi: vem får vad?', href: BAS + 'Vindkraft/vindkraftskalkyl/',
        vad: 'Öppna kalkyler för hur fem parter påverkas av en vindkraftspark.', bilder: [[7, 'probono']] }
    ],
    /* Mina egna texter om bildspelet. De är varken källor eller projekt i bilderna. */
    vidare: [
      { text: 'blogginlägget',
        href: 'https://controllerutangranser.wordpress.com/2026/12/14/forsta-forst-rakna-sedan/' },
      { text: 'inlägget på LinkedIn',
        href: 'https://se.linkedin.com/posts/kentlundgren_indata-omvandling-utdata-activity-7538351390406938624-DCXc' }
    ],
    kallor: [
      {
        fore: 'Bjerreds saltsjöbad (u.å.) ',
        text: 'Bjerreds saltsjöbad',
        href: 'https://bjerredskallbadhus.se/',
        efter: ' (hämtad 2026-12-14).',
        varfor: 'Föreningens egen webbplats. Länkas på bild 7.'
      },
      {
        fore: 'Kalmar Nation (u.å.) ',
        text: 'Kalmar Nation',
        href: 'https://kalmarnation.nu/',
        efter: ' (hämtad 2026-12-14).',
        varfor: 'Nationens egen webbplats. Länkas på bild 7.'
      },
      {
        fore: 'Wikipedia (u.å.a) ',
        text: 'Beslutsstöd',
        href: 'https://sv.wikipedia.org/wiki/Beslutsst%C3%B6d',
        efter: ' (hämtad 2026-12-14).',
        varfor: 'Förklarar begreppet beslutsstöd och släktskapet med BI. Artikeln saknar egna källor.'
      },
      {
        fore: 'Wikipedia (u.å.b) ',
        text: 'IPO model',
        href: 'https://en.wikipedia.org/wiki/IPO_model',
        efter: ' (hämtad 2026-12-14).',
        varfor: 'Förklarar modellen, där stegen heter input, process och output.'
      }
    ]
  }
];
