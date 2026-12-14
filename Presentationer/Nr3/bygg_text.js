/*
 * Skriver bildspelets text som vanlig HTML i index.html, så att den kan läsas utan JavaScript,
 * till exempel av sökmotorer. Skriver också sidans strukturerade data (JSON-LD).
 *
 * Kör efter varje ändring i data.js eller versionsraden:  node bygg_text.js
 * Kontrollera utan att skriva:                             node bygg_text.js --kontroll
 *
 * UPPDATERING 2026-12-14: raden "Om samma ämne". Version 1.26.
 * UPPDATERING 2026-12-14: projektlista. Version 1.24.
 * UPPDATERING 2026-12-14: sammanfattning och källbild. Version 1.23.
 * UPPDATERING 2026-12-14: analystexten, ingen efterfrågerad. Version 1.18.
 * UPPDATERING 2026-12-14: efterfrågan och månadstolkningar i texten. Version 1.17.
 * UPPDATERING 2026-12-14: summakolumn i Tabell 1. Version 1.16.
 * UPPDATERING 2026-12-14: intäkter, kostnader och bilden om minustecknet. Version 1.15.
 * UPPDATERING 2026-12-14: ny fil. Version 1.14.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const fil = path.join(__dirname, 'index.html');
const data = fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8');
const { BILDER, KEDJOR, INTAKTER, KOSTNADER, RESULTAT, FORMER, MOTTAGARE, TECKENVAL, ANALYS, MANADSANALYS } =
  new Function(data + '\nreturn { BILDER, KEDJOR, INTAKTER, KOSTNADER, RESULTAT, FORMER, MOTTAGARE, TECKENVAL, ANALYS, MANADSANALYS };')();

const ADRESS = 'https://kentlundgren.github.io/AI-teknik/Presentationer/Nr3/';

const rent = (text) => String(text)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const lank = (l) => '<a href="' + rent(l.href) + '">' + rent(l.text) + '</a>';
const stycke = (text) => '<p>' + rent(text) + '</p>';
const rubrik3 = (text) => '<h3>' + rent(text) + '</h3>';
const lista = (poster, tagg = 'ul') => [
  '<' + tagg + '>',
  ...poster.map((p) => '  <li>' + p + '</li>'),
  '</' + tagg + '>'
];
const medTecken = (v) => (v > 0 ? '+' + v : v < 0 ? '−' + Math.abs(v) : '0');

const medSumma = (lista) => [...lista, lista.reduce((a, v) => a + v, 0)];
const talrad = (namn, tal) => '  <tr><th>' + rent(namn) + '</th>' +
  tal.map((v) => '<td>' + rent(v) + '</td>').join('') + '</tr>';

/* En funktion per slags bild. Var och en ger raderna under bildens rubrik. */
const TEXT = {
  titel: (b) => [stycke(b.lead), stycke('Modellen: ' + b.skiss.join(', ') + '.')],

  modell: (b) => [
    ...b.zoner.flatMap((z) => [
      rubrik3(z.etikett + ': ' + z.rubrik),
      stycke(z.text),
      ...lista(z.punkter.map((p) => (
        p.href ? lank(p) : '<a href="#' + p.till + '">' + rent(p.text) + '</a>'
      )))
    ]),
    stycke(b.ai + ' ' + b.aiband),
    '<p>' + lank(b.huvudlank) + ' · ' + lank(b.bilank) + '</p>',
    '<p>' + rent(b.kalla.fore) + lank(b.kalla) + rent(b.kalla.efter) + '</p>'
  ],

  berattelse: (b) => [stycke(b.lead), ...lista(b.steg.map(rent), 'ol'), stycke(b.lardom)],

  kedjor: (b) => [
    stycke(b.lead),
    ...lista(KEDJOR.map((k) => rent(
      k.org + '. Indata: ' + k.indata + '. Omvandling: ' + k.omvandling + '. Utdata: ' + k.rapporter + '.'
    ))),
    '<p>' + rent(b.lardom.fore) + lank(b.lardom) + rent(b.lardom.efter) + '</p>'
  ],

  ansvar: (b) => [
    stycke(b.lead),
    ...KEDJOR.flatMap((k) => [
      rubrik3(k.system + ' (' + k.org + ')'),
      stycke(k.fokus + '. ' + k.anvandning),
      stycke('Mitt ansvar: ' + k.ansvar)
    ]),
    stycke(b.lardom)
  ],

  probono: (b) => [
    stycke(b.lead),
    ...b.kedjor.flatMap((k) => [
      rubrik3(k.namn),
      stycke('Indata: ' + k.indata + '. Omvandling: ' + k.omvandling + '. Utdata: ' + k.ut + '.'),
      ...lista(k.lankar.map(lank))
    ]),
    stycke(b.lardom)
  ],

  former: (b) => [
    stycke(b.lead),
    '<table>',
    '  <tr><th>Månad</th>' + [...RESULTAT.manader, 'Summa'].map((m) => '<th>' + m + '</th>').join('') + '</tr>',
    ...[['Intäkter', INTAKTER], ['Kostnader', KOSTNADER], ['Resultat', RESULTAT]].flatMap(([namn, tal]) => [
      talrad(namn + ', budget', medSumma(tal.budget)),
      talrad(namn + ', utfall', medSumma(tal.utfall)),
      talrad(namn + ', avvikelse', medSumma(tal.utfall.map((u, i) => u - tal.budget[i])).map(medTecken))
    ]),
    '</table>',
    stycke(ANALYS),
    ...lista(MANADSANALYS.map(rent)),
    stycke(b.not),
    stycke(b.lardom)
  ],

  tecken: (b) => [
    stycke(b.lead),
    ...lista(TECKENVAL.map((v) => rent(v.text + '. ' + v.formel))),
    stycke(b.not),
    '<p>' + lank(b.lank) + '</p>',
    stycke(b.lardom)
  ],

  nat: () => [
    stycke('På den bilden gäller Minus = sämre än budget.'),
    stycke('Tre steg: 1 Indata (data), 2 Omvandling (tabeller, diagram, text), 3 Utdata (mottagarna).'),
    rubrik3('Former'),
    ...lista(FORMER.map((f) => rent(f.namn + ': ' + f.ger))),
    rubrik3('Mottagare'),
    ...lista(MOTTAGARE.map((m) => rent(m.vem + ': ' + m.behov)))
  ],

  avslutning: (b) => [
    ...b.spalter.flatMap((s) => [rubrik3(s.etikett), ...lista(s.punkter.map(rent))]),
    stycke(b.ai),
    stycke(b.lead)
  ],

  kallor: (b) => [
    rubrik3('Mina projekt i bildspelet'),
    ...lista(b.projekt.map((p) => lank(p) + ' ' + rent(p.vad) + ' ' +
      p.bilder.map(([nr, id]) => '<a href="#' + id + '">bild ' + nr + '</a>').join(' '))),
    rubrik3('Övriga källor'),
    ...lista(b.kallor.map((k) => rent(k.fore) + lank(k) + rent(k.efter) + ' <i>(' + rent(k.varfor) + ')</i>')),
    '<p><b>Om samma ämne:</b> ' + b.vidare.map((v) => lank(v)).join(' · ') + '</p>'
  ]
};

function textblock() {
  return BILDER.flatMap((b) => {
    const niva = b.typ === 'titel' ? 'h1' : 'h2';
    return [
      '<section class="statisk" id="' + b.id + '">',
      '  <' + niva + '>' + rent(b.rubrik) + '</' + niva + '>',
      ...TEXT[b.typ](b).map((rad) => '  ' + rad),
      '</section>'
    ];
  });
}

function strukturerade(html) {
  const version = html.match(/class="ver">[^<]*Version ([\d.]+) · (\d{4}-\d\d-\d\d)</);
  const beskrivning = html.match(/<meta name="description" content="([^"]*)">/);
  const titel = html.match(/<title>([^<]*)<\/title>/);
  if (!version || !beskrivning || !titel) throw new Error('Hittar inte titel, beskrivning eller versionsrad.');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: titel[1],
    description: beskrivning[1],
    url: ADRESS,
    image: ADRESS + 'og-bild.jpg',
    inLanguage: 'sv',
    author: { '@type': 'Person', name: 'Kent Lundgren', url: 'https://kentlundgren.se/' },
    version: version[1],
    dateModified: version[2],
    keywords: ['IPO-modellen', 'indata, omvandling, utdata', 'ekonomistyrning', 'nyckeltal', 'BI-system',
      'beslutsstöd', 'generativ AI']
  };
  return ['<script type="application/ld+json">', ...JSON.stringify(ld, null, 2).split('\n'), '</script>'];
}

/* Byter innehållet mellan <!-- namn:start --> och <!-- namn:slut -->. */
function byt(html, namn, rader) {
  const monster = new RegExp('^([ \\t]*)<!-- ' + namn + ':start -->[\\s\\S]*?<!-- ' + namn + ':slut -->', 'm');
  if (!monster.test(html)) throw new Error('Hittar inte blocket ' + namn + ' i index.html.');
  return html.replace(monster, (hela, indrag) => [
    '<!-- ' + namn + ':start -->',
    ...rader,
    '<!-- ' + namn + ':slut -->'
  ].map((rad) => indrag + rad).join('\n'));
}

const original = fs.readFileSync(fil, 'utf8');
const radslut = original.includes('\r\n') ? '\r\n' : '\n';
let html = original.replace(/\r\n/g, '\n');
html = byt(html, 'ld', strukturerade(html));
html = byt(html, 'text', textblock());
html = html.replace(/\n/g, radslut);

if (process.argv.includes('--kontroll')) {
  const ajour = html === original;
  console.log(ajour ? 'index.html är ajour.' : 'index.html är inte ajour: kör node bygg_text.js');
  process.exit(ajour ? 0 : 1);
}
fs.writeFileSync(fil, html);
console.log('index.html uppdaterad.');
