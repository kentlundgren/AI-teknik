/*
  script.js
  Interaktivitet för partidebatten (Debatter/Politik/261202).
  VERSION 2.4 · VERSIONSDATUM 2026-12-04
  UPPDATERING 2026-12-03: version 2.2. Agentfilerna i debattmappen och förtydligat antal i index.html; ingen ändring i skriptet.
  UPPDATERING 2026-12-03: version 2.1. Delningsbild och delningstaggar i index.html; ingen ändring i skriptet.
  UPPDATERING 2026-12-02: version 2.0. Nytt: filter per agent i den ledda debatten (visar bara valda turer) och fler
  förklarade termer (reformutrymme, differenskontrakt, riskreserv, prissäkring, arbetsgivaravgift, megawattimme).
  Förklarar facktermer och partiförkortningar vid hovring, fokus och tryck, och öppnar och stänger rutan "</> teknik".
  Texten i sidan ligger i HTML och syns även utan JavaScript.
*/
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // ---- Partiförkortningar (förklaras första gången per kort) ----
  var PARTI = {
    S: "Socialdemokraterna",
    M: "Moderaterna",
    SD: "Sverigedemokraterna",
    V: "Vänsterpartiet",
    C: "Centerpartiet",
    KD: "Kristdemokraterna",
    MP: "Miljöpartiet",
    L: "Liberalerna"
  };

  // ---- Facktermer (förklaras första gången per kort) ----
  var TERMER = [
    { re: /a-kassa(?:n)?/i, tip: "Arbetslöshetsförsäkringen: ersättning till den som blir arbetslös." },
    { re: /\bISK\b/, tip: "Investeringssparkonto: ett konto för sparande i till exempel aktier och fonder där skatten räknas på kontots värde i stället för på vinster." },
    { re: /\bKPIF\b/, tip: "Konsumentprisindex med fast ränta: ett inflationsmått som inte påverkas av ränteändringar." },
    { re: /\bbalanskrav(?:et)?\b/i, tip: "Kravet eller målet att statens budget ska gå ihop. Här avses de finanspolitiska ramarna, som partierna tolkar olika." },
    { re: /\bkarens(?:en|dag(?:en)?)?\b/i, tip: "Karensavdrag: avdrag på sjuklönen för den första sjukdagen." },
    { re: /\bSFI\b/, tip: "Svenska för invandrare: språkutbildning för vuxna nyanlända." },
    { re: /\bSBAB\b/, tip: "Statligt ägd bank som erbjuder bolån." },
    { re: /\bTidö\w*/i, tip: "Tidöavtalet: överenskommelsen mellan M, KD, L och SD som låg till grund för regeringen 2022 till 2026." },
    { re: /\bKonjunkturinstitutet\b/, tip: "Myndighet som gör prognoser för svensk ekonomi." },
    { re: /\bFinanspolitiska rådet\b/, tip: "Myndighet som granskar regeringens finanspolitik." },
    { re: /\bförmögenhetsskatt\w*/i, tip: "Skatt på någons samlade förmögenhet. Den svenska skatten avskaffades 2007." },
    { re: /\bmarknadshyror\b/i, tip: "Hyror som sätts efter vad marknaden tål i stället för efter värdet av lägenhetens användning." },
    { re: /\bhögkostnadsskydd\w*/i, tip: "Tak för hur mycket en patient betalar under en period. Resten bekostas av det allmänna." },
    { re: /\bberedskapsjobb\b/i, tip: "Anställningar med offentligt stöd för personer som står utanför arbetsmarknaden." },
    { re: /\bjobbskatteavdrag\b/i, tip: "Skattereduktion för den som har inkomst av arbete." },
    { re: /\bförsörjningsstöd\b/i, tip: "Ekonomiskt bistånd från kommunen, tidigare kallat socialbidrag." },
    { re: /\breformutrymm\w*/i, tip: "Det belopp som enligt Konjunkturinstitutet finns kvar för nya reformer utan att statens finanser försämras." },
    { re: /\bdifferenskontrakt\w*/i, tip: "Avtal där staten och en producent delar skillnaden mellan ett överenskommet elpris och marknadspriset, åt båda hållen." },
    { re: /\briskreserv\w*/i, tip: "Ett belopp som reserveras för att täcka fördyringar om ett projekt blir dyrare än beräknat." },
    { re: /\bprissäkring\w*/i, tip: "Statens åtagande att garantera en producent ett visst elpris i ett avtal som löper länge." },
    { re: /\barbetsgivaravgift\w*/i, tip: "Avgift som arbetsgivaren betalar utöver lönen, bland annat till pensioner och socialförsäkringar." },
    { re: /\bMWh\b|\bmegawattimme\w*/i, tip: "Megawattimme: enhet för energi, tusen kilowattimmar." },
    { re: /\binvesteringsutrymme\w*/i, tip: "MP:s förslag om utrymme i budgeten för statliga investeringar som finansieras med lån." }
  ];

  var PARTIRE = /(?<![\wåäöÅÄÖ-])(KD|MP|SD|S|M|V|C|L)(?![\wåäöÅÄÖ-])/;

  function wrap(textNode, match, tip) {
    var rest = textNode.splitText(match.index);
    rest.splitText(match[0].length);
    var span = document.createElement("span");
    span.className = "term";
    span.tabIndex = 0;
    span.setAttribute("data-tip", tip);
    span.setAttribute("aria-label", match[0] + ": " + tip);
    span.textContent = match[0];
    rest.parentNode.replaceChild(span, rest);
  }

  function textNoder(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var lista = [];
    while (walker.nextNode()) { lista.push(walker.currentNode); }
    return lista;
  }

  document.querySelectorAll(".inlagg").forEach(function (kort) {
    var anvanda = {};
    // Termer först, därefter förkortningar, i dokumentordning, bara första träffen per kort
    var regler = TERMER.map(function (t, i) { return { id: "t" + i, re: t.re, tip: function () { return t.tip; } }; });
    regler.push({ id: "p", re: PARTIRE, tip: function (m) { return PARTI[m[0]]; }, perMatch: true });

    regler.forEach(function (regel) {
      var nycklar = {};
      textNoder(kort).forEach(function (node) {
        if (node.parentNode.classList && node.parentNode.classList.contains("term")) { return; }
        var m = regel.re.exec(node.nodeValue);
        if (!m) { return; }
        var nyckel = regel.perMatch ? "p:" + m[0] : regel.id;
        if (nycklar[nyckel] || anvanda[nyckel]) { return; }
        nycklar[nyckel] = true; anvanda[nyckel] = true;
        wrap(node, m, regel.tip(m));
      });
      if (regel.perMatch) {
        // Flera olika förkortningar kan finnas: upprepa tills inga nya förkortningar hittas
        var fler = true, skydd = 0;
        while (fler && skydd < 20) {
          fler = false; skydd++;
          textNoder(kort).forEach(function (node) {
            if (node.parentNode.classList && node.parentNode.classList.contains("term")) { return; }
            var m = regel.re.exec(node.nodeValue);
            if (!m) { return; }
            var nyckel = "p:" + m[0];
            if (anvanda[nyckel]) { return; }
            anvanda[nyckel] = true; fler = true;
            wrap(node, m, regel.tip(m));
          });
        }
      }
    });
  });

  // ---- Tryck på en term på pekskärm: fokus visar förklaringen ----
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest(".term") : null;
    if (t) { t.focus(); }
  });

  // ---- Filter per agent i den ledda debatten ----
  var filterKnappar = document.querySelectorAll(".filter button");
  var filterStatus = document.getElementById("filterStatus");
  filterKnappar.forEach(function (knapp) {
    knapp.addEventListener("click", function () {
      var kod = knapp.getAttribute("data-kod");
      var antal = 0;
      filterKnappar.forEach(function (k) { k.setAttribute("aria-pressed", k === knapp ? "true" : "false"); });
      document.querySelectorAll(".tur").forEach(function (tur) {
        var visa = kod === "alla" || tur.getAttribute("data-kod") === kod;
        tur.hidden = !visa;
        if (visa) { antal++; }
      });
      if (filterStatus) {
        filterStatus.textContent = kod === "alla" ? "" : "Visar " + antal + " turer från " + (kod === "DL" ? "debattledaren" : kod) + ".";
      }
    });
  });

  // ---- Teknik-rutan ----
  var techBtn = document.getElementById("techBtn");
  var techModal = document.getElementById("techModal");
  var techClose = document.getElementById("techClose");

  function oppna() { techModal.classList.add("show"); techClose.focus(); }
  function stang() { techModal.classList.remove("show"); techBtn.focus(); }

  techBtn.addEventListener("click", oppna);
  techClose.addEventListener("click", stang);
  techModal.addEventListener("click", function (e) { if (e.target === techModal) { stang(); } });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && techModal.classList.contains("show")) { stang(); }
  });
});
