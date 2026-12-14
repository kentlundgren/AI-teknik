/*
 * Motorn: bygger bilderna av data.js och sköter bläddringen.
 * UPPDATERING 2026-12-14: summakolumn, gemensamt teckenval, röda minusvärden. Version 1.16.
 * UPPDATERING 2026-12-14: rött bara för sämre än budget, efterfrågan och tolkning per månad. Version 1.17.
 * UPPDATERING 2026-12-14: samlad analys, månadstolkning vid hovring, Minus rött bara för sämre. Version 1.18.
 * UPPDATERING 2026-12-14: större diagram och förklaringen direkt under tabellen på bild 8. Version 1.19.
 * UPPDATERING 2026-12-14: AI-band på bild 2, tre steg på bild 10 med blå omvandling. Version 1.20.
 * UPPDATERING 2026-12-14: samlad tabell och diagram, teckenval. Version 1.15.
 * UPPDATERING 2026-12-14: tar bort den statiska texten innan bilderna byggs. Version 1.14.
 * UPPDATERING 2026-12-14: lärdomsruta på bild 7. Version 1.13.
 * UPPDATERING 2026-12-14: lärdomsruta på bild 5. Version 1.11.
 * UPPDATERING 2026-12-14: exempel på bild 2 som leder till bilderna. Version 1.9.
 * UPPDATERING 2026-12-14: bild 9 visar vald form med talen från bild 8. Version 1.8.
 * UPPDATERING 2026-12-14: Indata, omvandling, utdata överallt; bild 9 är ett klickbart nät. Version 1.7.
 * UPPDATERING 2026-12-14: modellskiss på bild 1, vindkraft på bild 7. Version 1.6.
 * UPPDATERING 2026-12-14: bild 6 ordnad efter systemens fokus. Version 1.5.
 * UPPDATERING 2026-12-14: färger efter indata, omvandling, utdata. Version 1.4.
 * UPPDATERING 2026-12-14: ny bild om pro bono. Version 1.2.
 * UPPDATERING 2026-12-14: pilar på bild 5, systemen på bild 6. Version 1.1.
 * UPPDATERING 2026-12-14: ny fil. Version 1.0.
 */

'use strict';

// ---------------------------------------------------------------------------
// Byggstenar
// ---------------------------------------------------------------------------

/** Skapar ett element. Text sätts med textContent, så ingen HTML tolkas. */
function el(tagg, attribut, barn) {
  const e = document.createElement(tagg);
  Object.entries(attribut || {}).forEach(([nyckel, varde]) => {
    if (nyckel === 'text') e.textContent = varde;
    else e.setAttribute(nyckel, varde);
  });
  (barn || []).forEach((b) => e.append(b));
  return e;
}

function lank(text, href, klass) {
  const a = el('a', { href: href, target: '_blank', rel: 'noopener', text: text });
  if (klass) a.className = klass;
  return a;
}

/** Text där systemnamn och förkortningar får en förklaring. */
function medOrd(text) {
  const monster = new RegExp('(' + Object.keys(ORD).join('|') + ')', 'g');
  return text.split(monster).map((del) => (
    ORD[del] ? el('span', { class: 'term', tabindex: '0', 'data-tip': ORD[del], text: del }) : del
  ));
}

/** Tal med tecken, till exempel +28 eller −15. */
function medTecken(v) {
  if (v > 0) return '+' + v;
  return v < 0 ? '−' + Math.abs(v) : '0';
}

// ---------------------------------------------------------------------------
// En byggare per slags bild
// ---------------------------------------------------------------------------

/** En ruta i en kedja, och pilen som visar riktningen till nästa. */
function chip(klass, etikett, text) {
  return el('span', { class: 'chip ' + klass }, [
    el('small', { text: etikett }),
    el('span', {}, medOrd(text))
  ]);
}

function kedjepil() {
  return el('span', { class: 'kedjepil', 'aria-hidden': 'true', text: '➜' });
}

/** Samma färger i alla bilder: indata gul, omvandling blå, utdata grön. */
const STEGFARG = ['in', 'mitten', 'ut'];

/** Systemen från indata till utdata. Ett system som täcker alla steg står i mitten. */
function iFlodesordning(kedjor) {
  const plats = { in: 0, alla: 1, ut: 2 };
  return [...kedjor].sort((a, b) => plats[a.systemsteg] - plats[b.systemsteg]);
}

/* Ett exempel på bild 2: länk till en bild här, eller (med pil) till en annan sida. */
function exempel(p) {
  if (p.href) return el('li', {}, [lank(p.text + ' ↗', p.href)]);
  const nummer = BILDER.findIndex((b) => b.id === p.till) + 1;
  return el('li', {}, [
    el('a', { href: '#' + p.till }, [el('span', { text: p.text }), el('small', { text: 'bild ' + nummer })])
  ]);
}

const BYGGARE = {
  titel: (b) => [
    el('p', { class: 'lead', text: b.lead }),
    el('div', { class: 'skiss', role: 'img', 'aria-label': 'Modellen: ' + b.skiss.join(', ') }, [
      el('span', { class: 'skissruta in', text: b.skiss[0] }),
      el('span', { class: 'skisspil fran-in', 'aria-hidden': 'true', text: '➜' }),
      el('span', { class: 'skissruta mitten', text: b.skiss[1] }),
      el('span', { class: 'skisspil fran-mitten', 'aria-hidden': 'true', text: '➜' }),
      el('span', { class: 'skissruta ut', text: b.skiss[2] })
    ])
  ],

  modell: (b) => {
    const rad = el('div', { class: 'modell' });
    b.zoner.forEach((z, i) => {
      rad.append(el('div', { class: 'zon ' + z.klass }, [
        el('p', { class: 'etikett', text: z.etikett }),
        el('h3', { text: z.rubrik }),
        el('p', { text: z.text }),
        el('ul', { class: 'exempel' }, z.punkter.map(exempel))
      ]));
      if (i < b.zoner.length - 1) rad.append(el('div', { class: 'pil', 'aria-hidden': 'true' }));
    });
    const knapp = el('button', {
      type: 'button', class: 'visaexempel', id: 'exemplen', 'aria-expanded': 'false', text: 'Visa exemplen'
    });
    knapp.addEventListener('click', () => {
      const oppen = rad.classList.toggle('oppen');
      knapp.setAttribute('aria-expanded', String(oppen));
      knapp.textContent = oppen ? 'Dölj exemplen' : 'Visa exemplen';
    });
    /* AI-bandet ligger under omvandling och utdata, i samma kolumner som rutorna. */
    const band = el('div', { class: 'aiband' }, [
      el('p', { class: 'aitext', text: b.ai }),
      el('span', { class: 'pil', 'aria-hidden': 'true' }),
      el('div', { class: 'aistracka' }, [
        el('p', { text: b.aiband }),
        el('div', { class: 'ailankar' }, [
          lank(b.huvudlank.text, b.huvudlank.href, 'knapp'),
          lank(b.bilank.text, b.bilank.href, 'knapp')
        ])
      ]),
      /* Håller andra pilkolumnens bredd, så att bandet linjerar med rutorna. */
      el('span', { class: 'pil fyll', 'aria-hidden': 'true' })
    ]);
    return [
      rad,
      band,
      knapp,
      el('p', { class: 'kalla' }, [b.kalla.fore, lank(b.kalla.text, b.kalla.href), b.kalla.efter])
    ];
  },

  berattelse: (b) => [
    el('p', { class: 'lead', text: b.lead }),
    el('ol', { class: 'stegrad' }, b.steg.map((s, i) => el('li', { class: 'steg ' + STEGFARG[i], text: s }))),
    el('p', { class: 'lardom', text: b.lardom })
  ],

  kedjor: (b) => {
    const rader = KEDJOR.map((k) => el('div', { class: 'kedjarad' }, [
      el('span', { class: 'kedjaorg' }, medOrd(k.org)),
      chip('in', 'Indata', k.indata),
      kedjepil(),
      chip('mitten', 'Omvandling', k.omvandling),
      kedjepil(),
      chip('ut', 'Utdata', k.rapporter)
    ]));
    const l = b.lardom;
    return [
      el('p', { class: 'lead', text: b.lead }),
      el('div', { class: 'kedjor' }, rader),
      el('p', { class: 'lardom' }, [l.fore, lank(l.text, l.href), l.efter])
    ];
  },

  ansvar: (b) => [
    el('p', { class: 'lead', text: b.lead }),
    el('div', { class: 'kortrad' }, iFlodesordning(KEDJOR).map((k) => el('div', { class: 'kort ' + k.systemsteg }, [
      el('p', { class: 'fokus', text: k.fokus }),
      el('h3', {}, medOrd(k.system)),
      el('p', { class: 'kortorg' }, medOrd(k.org)),
      el('p', {}, medOrd(k.anvandning)),
      el('p', { class: 'mittansvar' }, [el('b', { text: 'Mitt ansvar' }), el('span', {}, medOrd(k.ansvar))])
    ]))),
    el('p', { class: 'lardom', text: b.lardom })
  ],

  probono: (b) => [
    el('p', { class: 'lead', text: b.lead }),
    el('div', { class: 'kedjor' }, b.kedjor.map((k) => el('div', { class: 'engagemang' }, [
      el('div', { class: 'engagemanghuvud' }, [
        el('h3', { text: k.namn }),
        el('p', { class: 'flodeslankar' }, k.lankar.map((l) => lank(l.text, l.href)))
      ]),
      el('div', { class: 'flode' }, [
        chip('in', 'Indata', k.indata),
        kedjepil(),
        chip('mitten', 'Omvandling', k.omvandling),
        kedjepil(),
        chip('ut', 'Utdata: vem får det', k.ut)
      ])
    ]))),
    el('p', { class: 'lardom', text: b.lardom })
  ],

  former: (b) => {
    const not = el('p', { class: 'not' });
    const bada = el('div', { class: 'bada' });
    narTeckenBytsGor(() => {
      bada.replaceChildren(el('div', { class: 'tabelldel' }, [samladTabell(), not]), samlatDiagram());
      not.replaceChildren(...rodaMinus(valtTecken().formel + ' ' + valtTecken().text + '. ' + b.not));
    });
    return [
      el('p', { class: 'lead', text: b.lead }),
      teckenknappar(),
      bada,
      analysruta(),
      el('p', { class: 'lardom', text: b.lardom })
    ];
  },

  tecken: (b) => [
    el('p', { class: 'lead', text: b.lead }),
    ...teckenexempel(b),
    el('p', { class: 'not' }, rodaMinus(b.not)),
    el('p', { class: 'modellank' }, [lank(b.lank.text, b.lank.href)]),
    el('p', { class: 'lardom', text: b.lardom })
  ],

  nat: (b) => [
    el('p', { class: 'lead', text: b.lead }),
    byggNat(b.namn)
  ],

  avslutning: (b) => [
    el('p', { class: 'lead', text: b.lead }),
    el('p', { class: 'lankrad' }, b.lankar.map((l) => lank(l.text, l.href, 'knapp'))),
    el('h3', { class: 'kallrubrik', text: 'Källor' }),
    el('ul', { class: 'kallista' }, b.kallor.map((k) => el('li', {}, [
      k.fore, lank(k.text, k.href), k.efter + ' ', el('i', { text: '(' + k.varfor + ')' })
    ]))),
    el('p', { class: 'not', text: 'Uppgifterna är inte kvalitetssäkrade. Kontrollera mot källan.' })
  ]
};

// ---------------------------------------------------------------------------
// Tabell, diagram och text av samma tal, för bild 8 till 10
// ---------------------------------------------------------------------------

/** Avvikelse = utfall − budget, månad för månad. */
function avvikelser() {
  return RESULTAT.utfall.map((u, i) => u - RESULTAT.budget[i]);
}

/* Valet mellan de två sätten att skriva avvikelsen, gemensamt för bild 8 och 9. */
let tecken = 'samre';
const teckenlyssnare = [];
const valtTecken = () => TECKENVAL.find((v) => v.nyckel === tecken);
const vand = () => tecken === 'battre';

function narTeckenBytsGor(funktion) {
  teckenlyssnare.push(funktion);
  funktion();
}

/* Ordet Minus skrivs i rött bara där det betyder sämre än budget. */
function rodaMinus(text) {
  return text.split(/(Minus(?= = sämre))/).map((del) => (
    del === 'Minus' ? el('span', { class: 'minus', text: del }) : del
  ));
}

function teckenknappar() {
  const knappar = TECKENVAL.map((v) => el('button', { type: 'button', 'data-tecken': v.nyckel }, rodaMinus(v.text)));
  knappar.forEach((k) => k.addEventListener('click', () => {
    tecken = k.dataset.tecken;
    teckenlyssnare.forEach((f) => f());
  }));
  narTeckenBytsGor(() => knappar.forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.tecken === tecken))));
  return el('div', { class: 'teckenval', role: 'group', 'aria-label': 'Tecken på avvikelsen' }, knappar);
}

/* Rött betyder sämre än budget (utfall − budget under noll), inte bara ett minustecken. */
const rott = (diff) => (diff < 0 ? 'minus' : '');
const visaTal = (v) => (v < 0 ? '−' + Math.abs(v) : String(v));
const talcell = (v, klass = '') => el('td', { class: klass, text: visaTal(v) });
const avvikelsecell = (diff, klass = '') =>
  el('td', { class: (rott(diff) + ' ' + klass).trim(), text: medTecken(skriven(diff)) });

const summa = (lista) => lista.reduce((a, v) => a + v, 0);
const skillnad = (tal) => tal.utfall.map((u, i) => u - tal.budget[i]);
/* Avvikelsen så som den skrivs med det valda tecknet. */
const skriven = (v) => (vand() ? -v : v);

function resultatMening(omvand) {
  const utfall = summa(RESULTAT.utfall);
  const budget = summa(RESULTAT.budget);
  const avvikelse = omvand ? budget - utfall : utfall - budget;
  const samre = avvikelser().filter((a) => a < 0).length;
  return [
    'Halvåret slutar på ' + utfall + ' tkr mot budget ' + budget + ' tkr (',
    el('span', { class: rott(utfall - budget), text: medTecken(avvikelse) }),
    '). Bakom siffran ligger ' + samre + ' månader som var sämre än budget.'
  ];
}

/* De tre måtten i samma ordning som i tabellen. */
function matten() {
  return [
    { namn: 'Intäkter', tal: INTAKTER },
    { namn: 'Kostnader', tal: KOSTNADER },
    { namn: 'Resultat', tal: RESULTAT }
  ];
}

/* Tolkningen av en månad, med avvikelserna skrivna på det valda sättet. */
function manadsText(i) {
  const tal = matten().flatMap((m) => {
    const diff = skillnad(m.tal)[i];
    return [' ' + m.namn.toLowerCase() + ' ', el('span', { class: rott(diff), text: medTecken(skriven(diff)) }), ','];
  });
  tal[tal.length - 1] = ' tkr.';
  return [MANADSANALYS[i] + ' Avvikelse mot budget:', ...tal];
}

/* Analysen i ord (bättre, sämre), så att den gäller vilket tecken man än har valt. */
function analysruta() {
  const jamfor = (diff) => [
    Math.abs(diff) + ' tkr ',
    el('span', { class: rott(diff), text: diff < 0 ? 'sämre' : 'bättre' })
  ];
  return el('div', { class: 'analys' }, [
    el('h3', { text: 'Analys av halvåret' }),
    el('p', {}, [
      'Resultatet blev ' + summa(RESULTAT.utfall) + ' tkr, ',
      ...jamfor(summa(skillnad(RESULTAT))),
      ' än budget. Intäkterna blev ',
      ...jamfor(summa(skillnad(INTAKTER))),
      ', kostnaderna ',
      ...jamfor(summa(skillnad(KOSTNADER))),
      '.'
    ]),
    el('p', { text: ANALYS })
  ]);
}

function samladTabell() {
  /* Månadens namn visar tolkningen vid hovring, fokus och tryck. */
  const manader = RESULTAT.manader.map((m, i) => {
    const tips = 'tips' + (i + 1);
    const knapp = el('button', { type: 'button', 'aria-describedby': tips, text: m });
    knapp.addEventListener('click', () => knapp.focus());
    return el('th', { class: i < 3 ? 'manad' : 'manad hoger' }, [
      knapp,
      el('span', { class: 'manadstips', role: 'tooltip', id: tips }, manadsText(i))
    ]);
  });
  const huvud = el('tr', {}, [el('th', { text: 'Månad' }), ...manader, el('th', { text: 'Summa' })]);
  const rad = (namn, celler) => el('tr', {}, [el('th', { scope: 'row', text: namn }), ...celler]);
  const talrad = (namn, lista) => rad(namn, [...lista.map((v) => talcell(v)), talcell(summa(lista), 'summa')]);
  const grupper = matten().map((m) => {
    const diff = skillnad(m.tal);
    return el('tbody', {}, [
      el('tr', { class: 'grupp' }, [el('th', { colspan: '8', scope: 'colgroup', text: m.namn })]),
      talrad('Budget', m.tal.budget),
      talrad('Utfall', m.tal.utfall),
      rad('Avvikelse', [
        ...diff.map((v) => avvikelsecell(v)),
        avvikelsecell(summa(diff), 'summa')
      ])
    ]);
  });
  return el('table', { class: 'samlad' }, [
    el('caption', { id: 'Tabell1', text: 'Tabell 1. Intäkter, kostnader och resultat (tkr)' }),
    el('thead', {}, [huvud]),
    ...grupper
  ]);
}

/* Intäkter som linjer och kostnader som staplar (positiva belopp), resultatet under. */
function samlatDiagram() {
  const bild = svg('svg', {
    viewBox: '0 0 560 370',
    class: 'samlat',
    role: 'img',
    'aria-label': 'Intäkter och kostnader per månad, januari till juni, med resultatet under. Värdena står i Tabell 1.'
  });
  const x = (i) => 68 + i * 92;
  const yOvre = (v) => 225 - v * 0.3;
  const yUndre = (v) => 335 - v * 0.95;
  const rita = (tagg, attribut, text) => bild.append(svg(tagg, attribut, text));
  const skriv = (tx, ty, klass, text, ankare = 'middle') =>
    rita('text', { x: tx, y: ty, class: klass, 'text-anchor': ankare }, text);
  const avvikelsetal = (tx, ty, diff) => skriv(tx, ty, ('avv ' + rott(diff)).trim(), medTecken(skriven(diff)));
  const axel = (varden, y) => varden.forEach((v) => {
    rita('line', { x1: 36, x2: 552, y1: y(v), y2: y(v), class: 'rutnat' });
    skriv(30, y(v) + 4, 'axel', v, 'end');
  });
  const linje = (varden, y, klass) =>
    rita('polyline', { points: varden.map((v, i) => x(i) + ',' + y(v)).join(' '), class: klass });
  const punkter = (varden, y, klass) =>
    varden.forEach((v, i) => rita('circle', { cx: x(i), cy: y(v), r: 4, class: klass }));

  /* Ytan mellan utfall och budget: rosa när resultatet är sämre, blå när det är bättre. */
  const ytor = () => {
    const diff = skillnad(RESULTAT);
    const yta = (punkterna, samre) =>
      rita('polygon', { points: punkterna.map((p) => p.join(',')).join(' '), class: samre ? 'yta samre' : 'yta battre' });
    for (let i = 0; i < diff.length - 1; i++) {
      const u0 = [x(i), yUndre(RESULTAT.utfall[i])];
      const u1 = [x(i + 1), yUndre(RESULTAT.utfall[i + 1])];
      const b0 = [x(i), yUndre(RESULTAT.budget[i])];
      const b1 = [x(i + 1), yUndre(RESULTAT.budget[i + 1])];
      if (diff[i] * diff[i + 1] < 0) {
        const andel = diff[i] / (diff[i] - diff[i + 1]);
        const kors = [u0[0] + andel * (u1[0] - u0[0]), u0[1] + andel * (u1[1] - u0[1])];
        yta([b0, u0, kors], diff[i] < 0);
        yta([kors, u1, b1], diff[i + 1] < 0);
      } else {
        yta([b0, u0, u1, b1], diff[i] < 0 || diff[i + 1] < 0);
      }
    }
  };

  axel([0, 200, 400, 600], yOvre);
  axel([0, 40, 80], yUndre);
  RESULTAT.manader.forEach((m, i) => {
    const budget = -KOSTNADER.budget[i];
    const utfall = -KOSTNADER.utfall[i];
    rita('rect', { x: x(i) - 20, width: 18, y: yOvre(budget), height: yOvre(0) - yOvre(budget), class: 'stapel budget' });
    rita('rect', { x: x(i), width: 18, y: yOvre(utfall), height: yOvre(0) - yOvre(utfall), class: 'stapel' });
  });
  ytor();
  linje(INTAKTER.budget, yOvre, 'budget');
  linje(INTAKTER.utfall, yOvre, 'intakt');
  punkter(INTAKTER.budget, yOvre, 'punkt budgetpunkt');
  punkter(INTAKTER.utfall, yOvre, 'punkt ut');
  linje(RESULTAT.budget, yUndre, 'budget');
  linje(RESULTAT.utfall, yUndre, 'intakt');
  punkter(RESULTAT.budget, yUndre, 'punkt budgetpunkt');
  punkter(RESULTAT.utfall, yUndre, 'punkt ut');
  RESULTAT.manader.forEach((m, i) => {
    avvikelsetal(x(i), yOvre(Math.max(INTAKTER.utfall[i], INTAKTER.budget[i])) - 10, skillnad(INTAKTER)[i]);
    avvikelsetal(x(i), yOvre(0) - 6, skillnad(KOSTNADER)[i]);
    avvikelsetal(x(i), yUndre(Math.max(RESULTAT.utfall[i], RESULTAT.budget[i])) - 8, skillnad(RESULTAT)[i]);
    skriv(x(i), 360, 'axel', m);
  });
  skriv(36, 14, 'panel', 'Intäkter (linjer) och kostnader (staplar)', 'start');
  skriv(36, 244, 'panel', 'Resultat', 'start');

  return el('figure', {}, [
    el('figcaption', { id: 'Diagram1', text: 'Diagram 1. Intäkter och kostnader, med resultatet under' }),
    bild,
    el('p', { class: 'forkl', text: 'Streckat = budget, heldraget = utfall. Blått = bättre, rosa = sämre. Kostnader som positiva belopp.' })
  ]);
}

/* Bild 9: en månad räknad på det valda sättet. */
function teckenexempel(b) {
  const i = b.manad;
  const kropp = el('tbody', {});
  const formel = el('p', { class: 'formel', role: 'status' });
  const knappar = teckenknappar();
  narTeckenBytsGor(() => {
    formel.textContent = valtTecken().formel;
    kropp.replaceChildren(...matten().map((m) => el('tr', {}, [
      el('th', { scope: 'row', text: m.namn }),
      talcell(m.tal.budget[i]),
      talcell(m.tal.utfall[i]),
      avvikelsecell(skillnad(m.tal)[i])
    ])));
  });
  return [
    knappar,
    el('table', { class: 'teckentabell' }, [
      el('caption', { id: 'Tabell3', text: 'Tabell 3. April, räknad på valt sätt (tkr)' }),
      el('thead', {}, [el('tr', {}, ['April', 'Budget', 'Utfall', 'Avvikelse'].map((t) => el('th', { text: t })))]),
      kropp
    ]),
    formel
  ];
}

function svg(tagg, attribut, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tagg);
  Object.entries(attribut).forEach(([nyckel, varde]) => e.setAttribute(nyckel, varde));
  if (text !== undefined) e.textContent = text;
  return e;
}

/* steg = avståndet mellan två månader; större steg ger en bredare kurva. */
function kurvbild(beskrivning, steg = 62) {
  const r = RESULTAT;
  const x = (i) => 40 + i * steg;
  const y = (v) => 190 - v * 2.2;
  const bild = svg('svg', {
    viewBox: '0 0 ' + (x(5) + 40) + ' 220',
    role: 'img',
    'aria-label': beskrivning
  });
  [0, 20, 40, 60].forEach((v) => {
    bild.append(svg('line', { x1: 30, x2: x(5) + 22, y1: y(v), y2: y(v), class: 'rutnat' }));
    bild.append(svg('text', { x: 24, y: y(v) + 4, class: 'axel', 'text-anchor': 'end' }, v));
  });
  ['budget', 'utfall'].forEach((serie) => {
    bild.append(svg('polyline', { points: r[serie].map((v, i) => x(i) + ',' + y(v)).join(' '), class: serie }));
  });
  r.manader.forEach((m, i) => {
    bild.append(svg('circle', { cx: x(i), cy: y(r.utfall[i]), r: 4, class: 'punkt' }));
    bild.append(svg('text', { x: x(i), y: 212, class: 'axel', 'text-anchor': 'middle' }, m));
  });
  return bild;
}

/* Förhandsvisningarna på bild 9, i samma ordning som FORMER. */
function formvyer() {
  const tal = avvikelser();
  const rad = (namn, celler) => el('tr', {}, [el('th', { scope: 'row', text: namn }), ...celler]);
  const tabell = el('table', {}, [
    el('caption', { id: 'Tabell2', text: 'Tabell 2. Resultat i tkr, som tabell' }),
    el('thead', {}, [rad('Månad', RESULTAT.manader.map((m) => el('th', { text: m })))]),
    el('tbody', {}, [
      rad('Budget', RESULTAT.budget.map((v) => el('td', { text: String(v) }))),
      rad('Utfall', RESULTAT.utfall.map((v) => el('td', { text: String(v) }))),
      rad('Avvikelse', tal.map((v) => el('td', { class: v < 0 ? 'minus' : '', text: medTecken(v) })))
    ])
  ]);
  return [
    [tabell, el('p', { class: 'forkl', text: 'Avvikelse = utfall − budget. Minus, i rött, betyder sämre än budget.' })],
    [
      el('p', { class: 'vyrubrik', id: 'Diagram3', text: 'Diagram 3. Resultat i tkr, som kurva' }),
      kurvbild('Kurva över budget och utfall per månad, januari till juni. Värdena står i Tabell 2.', 100),
      el('p', { class: 'forkl', text: 'Heldragen linje: utfall. Streckad linje: budget. Talen är påhittade.' })
    ],
    [el('p', { class: 'textform' }, [el('b', { text: 'Som text: ' }), ...resultatMening(false)])]
  ].map((innehall, i) => el('div', { class: 'formvy', 'data-form': String(i) }, innehall));
}

// ---------------------------------------------------------------------------
// Nätet på bild 9: data, form och mottagare
// ---------------------------------------------------------------------------

/* Enkla ikoner, ritade i en ruta på 40 × 30. */
const IKONER = {
  tabell: 'M2 2H38V28H2Z M2 11H38 M2 20H38 M14 2V28 M26 2V28',
  diagram: 'M3 2V28H38 M7 21L15 10L21 19L28 7L36 14',
  text: 'M3 5H37 M3 12H32 M3 19H36 M3 26H26'
};

/* Mitten av rad 1, 2 och 3 i linjernas koordinater (bredd 100, höjd 300). */
const RADMITT = [50, 150, 250];

function byggNat(namn) {
  const val = { form: null, vem: null };

  const ikon = (nyckel) => {
    const bild = svg('svg', { viewBox: '0 0 40 30', class: 'ikon', 'aria-hidden': 'true' });
    bild.append(svg('path', { d: IKONER[nyckel] }));
    return bild;
  };

  const nod = (klass, barn, vidKlick) => {
    const knapp = el('button', { type: 'button', class: 'natnod ' + klass, 'aria-pressed': 'false' }, barn);
    knapp.addEventListener('click', vidKlick);
    return knapp;
  };

  const linje = (fran, till, klass) => {
    const d = 'M0 ' + fran + ' L100 ' + till;
    return svg('path', { d: d, class: klass, 'vector-effect': 'non-scaling-stroke' });
  };

  const linjeyta = () => svg('svg', {
    viewBox: '0 0 100 300', preserveAspectRatio: 'none', class: 'natlinjer', 'aria-hidden': 'true'
  });

  const formknappar = FORMER.map((f, i) => nod('form', [ikon(f.ikon), el('span', { text: f.namn })], () => {
    val.form = val.form === i ? null : i;
    rita();
  }));

  const vemknappar = MOTTAGARE.map((m, i) => nod('vem', [el('span', { text: m.vem })], () => {
    val.vem = val.vem === i ? null : i;
    rita();
  }));

  // Data till varje form (omvandlingen).
  const vanster = linjeyta();
  const fran = FORMER.map((f, i) => {
    const l = linje(150, RADMITT[i], 'natlinje omvandling');
    vanster.append(l);
    return l;
  });

  // Varje form till varje mottagare. En bred, osynlig linje gör den lätt att klicka på.
  const hoger = linjeyta();
  const vagar = [];
  FORMER.forEach((f, i) => {
    MOTTAGARE.forEach((m, j) => {
      const synlig = linje(RADMITT[i], RADMITT[j], 'natlinje');
      const traff = linje(RADMITT[i], RADMITT[j], 'nattraff');
      traff.addEventListener('click', () => {
        const samma = val.form === i && val.vem === j;
        val.form = samma ? null : i;
        val.vem = samma ? null : j;
        rita();
      });
      hoger.append(synlig, traff);
      vagar.push({ form: i, vem: j, synlig: synlig });
    });
  });

  const vyer = formvyer();
  vyer.forEach((vy, i) => vy.addEventListener('visaform', () => {
    val.form = i;
    rita();
  }));
  const tips = el('p', { class: 'formtips', text: 'Välj en form, så visas den här med talen från bild 8.' });

  const forklaring = el('p', { class: 'natforklaring', role: 'status' });
  const allaKnapp = el('button', { type: 'button', class: 'natalla', text: 'Visa alla' });
  allaKnapp.addEventListener('click', () => {
    val.form = null;
    val.vem = null;
    rita();
  });

  function markera(element, vald, dampad) {
    element.classList.toggle('vald', vald);
    element.classList.toggle('dampad', dampad);
    if (element.tagName === 'BUTTON') element.setAttribute('aria-pressed', String(vald));
  }

  function rita() {
    const nagot = val.form !== null || val.vem !== null;
    const formAktiv = (i) => val.form === null || val.form === i;
    const vemAktiv = (j) => val.vem === null || val.vem === j;

    formknappar.forEach((k, i) => markera(k, val.form === i, !formAktiv(i)));
    vemknappar.forEach((k, j) => markera(k, val.vem === j, !vemAktiv(j)));
    fran.forEach((l, i) => markera(l, nagot && formAktiv(i), nagot && !formAktiv(i)));
    vagar.forEach((v) => {
      const aktiv = formAktiv(v.form) && vemAktiv(v.vem);
      markera(v.synlig, nagot && aktiv, nagot && !aktiv);
      // Den framhävda linjen ritas sist, så att den hamnar överst.
      if (nagot && aktiv) hoger.insertBefore(v.synlig, hoger.querySelector('.nattraff'));
    });
    allaKnapp.disabled = !nagot;
    vyer.forEach((vy, i) => vy.classList.toggle('visas', val.form === i));
    tips.hidden = val.form !== null;

    const delar = [];
    if (val.form !== null) delar.push(FORMER[val.form].namn + ': ' + FORMER[val.form].ger);
    if (val.vem !== null) delar.push(MOTTAGARE[val.vem].vem + ': ' + MOTTAGARE[val.vem].behov);
    forklaring.textContent = delar.join(' ') || 'Alla former kan gå till alla mottagare.';
  }

  rita();

  return el('figure', { class: 'natfigur' }, [
    el('figcaption', { id: 'Diagram2', text: namn }),
    el('div', { class: 'natsteg', 'aria-hidden': 'true' }, [
      el('span', { class: 'in', text: '1 Indata' }),
      el('span'),
      el('span', { class: 'mitten', text: '2 Omvandling' }),
      el('span'),
      el('span', { class: 'ut', text: '3 Utdata' })
    ]),
    el('div', { class: 'nat' }, [
      el('div', { class: 'natkol ensam' }, [el('span', { class: 'natnod data', text: 'Data' })]),
      vanster,
      el('div', { class: 'natkol' }, formknappar),
      hoger,
      el('div', { class: 'natkol' }, vemknappar)
    ]),
    el('div', { class: 'natfot' }, [forklaring, allaKnapp]),
    el('div', { class: 'formyta' }, [tips, ...vyer])
  ]);
}

// ---------------------------------------------------------------------------
// Bygg alla bilder
// ---------------------------------------------------------------------------

function byggBilder() {
  const yta = document.getElementById('bilder');
  // Texten för läsare utan JavaScript (byggd av bygg_text.js) ersätts av bilderna.
  yta.textContent = '';
  BILDER.forEach((b) => {
    const titel = el(b.typ === 'titel' ? 'h1' : 'h2', { class: 'harankare' }, [
      b.rubrik,
      el('a', { class: 'ankarlank', href: '#' + b.id, 'aria-label': 'Direktlänk till bilden', text: '#' })
    ]);
    titel.addEventListener('click', (e) => {
      e.preventDefault();
      kopieraAdress(location.href.split('#')[0] + '#' + b.id);
    });
    yta.append(el('section', { class: 'bild typ-' + b.typ, id: b.id, 'aria-label': b.rubrik }, [titel, ...BYGGARE[b.typ](b)]));
  });
}

function kopieraAdress(adress) {
  history.replaceState(null, '', '#' + adress.split('#')[1]);
  const visa = (text) => {
    let ruta = document.getElementById('meddelande');
    if (!ruta) {
      ruta = el('div', { id: 'meddelande', role: 'status' });
      document.body.append(ruta);
    }
    ruta.textContent = text;
    ruta.classList.add('visas');
    clearTimeout(visa.timer);
    visa.timer = setTimeout(() => ruta.classList.remove('visas'), 3000);
  };
  if (!navigator.clipboard) {
    visa('Direktlänken står i adressfältet.');
    return;
  }
  navigator.clipboard.writeText(adress).then(
    () => visa('Direktlänk kopierad: ' + adress),
    () => visa('Direktlänken står i adressfältet.')
  );
}

// ---------------------------------------------------------------------------
// Bläddring
// ---------------------------------------------------------------------------

let nu = 0;

function visa(i, skrivAdress) {
  nu = Math.max(0, Math.min(BILDER.length - 1, i));
  document.querySelectorAll('.bild').forEach((s, n) => {
    s.classList.toggle('visas', n === nu);
    if (n === nu) s.scrollTop = 0;
  });
  document.getElementById('raknare').textContent = (nu + 1) + ' av ' + BILDER.length;
  document.getElementById('bak').disabled = nu === 0;
  document.getElementById('fram').disabled = nu === BILDER.length - 1;
  if (skrivAdress) history.replaceState(null, '', '#' + BILDER[nu].id);
}

function visaAdressen() {
  const id = location.hash.slice(1);
  let i = BILDER.findIndex((b) => b.id === id);
  if (i < 0) {
    // Ankare inne i en bild, till exempel en tabell.
    const mal = id && document.getElementById(id);
    i = mal ? BILDER.findIndex((b) => b.id === mal.closest('.bild').id) : 0;
  }
  visa(i, false);
  // Ett ankare i en förhandsvisning på bild 9 väljer först den formen.
  const mal = id && document.getElementById(id);
  const vy = mal && mal.closest('[data-form]');
  if (vy) vy.dispatchEvent(new Event('visaform'));
  // Direktlänken till exemplen på bild 2 öppnar dem.
  if (id === 'exemplen' && mal.getAttribute('aria-expanded') === 'false') mal.click();
}

function modalOppen() {
  return document.getElementById('techModal').classList.contains('show');
}

function startaBladdring() {
  document.getElementById('bak').addEventListener('click', () => visa(nu - 1, true));
  document.getElementById('fram').addEventListener('click', () => visa(nu + 1, true));
  document.getElementById('helskarm').addEventListener('click', () => (
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()));
  window.addEventListener('hashchange', visaAdressen);

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || modalOppen()) return;
    const mellanslag = e.key === ' ' && e.target.tagName !== 'BUTTON';
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || mellanslag) {
      e.preventDefault();
      visa(nu + 1, true);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      visa(nu - 1, true);
    } else if (e.key === 'f' || e.key === 'F') {
      document.getElementById('helskarm').click();
    } else if (/^[0-9]$/.test(e.key)) {
      // 0 går till bild 10.
      visa((Number(e.key) || 10) - 1, true);
    }
  });

  // Svep åt vänster och höger.
  let start = null;
  document.addEventListener('touchstart', (e) => {
    start = e.touches.length === 1 && !modalOppen()
      ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() }
      : null;
  }, { passive: true });
  document.addEventListener('touchcancel', () => { start = null; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    const snabbt = Date.now() - start.t < 800;
    start = null;
    if (snabbt && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) visa(nu + (dx < 0 ? 1 : -1), true);
  }, { passive: true });
}

function startaModal() {
  const ruta = document.getElementById('techModal');
  const stang = () => ruta.classList.remove('show');
  document.getElementById('techBtn').addEventListener('click', () => ruta.classList.add('show'));
  document.getElementById('techClose').addEventListener('click', stang);
  ruta.addEventListener('click', (e) => { if (e.target === ruta) stang(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') stang(); });
}

byggBilder();
startaBladdring();
startaModal();
visaAdressen();
