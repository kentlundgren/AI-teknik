/*
  script.js – Debatter/Politik/261203
  VERSION 2.4 · VERSIONSDATUM 2026-12-04
  UPPDATERING 2026-12-04: version 2.4. Ny delningsbild i index.html; ingen ändring i skriptet.
  UPPDATERING 2026-12-04: version 2.3. Debattscenen för hela samtalet.
  UPPDATERING 2026-12-04: version 2.2. Replikscen för omgång 1.
  UPPDATERING 2026-12-04: version 2.1. Delningstaggar i index.html; ingen ändring i skriptet.
  UPPDATERING 2026-12-04: version 2.0. Filter per parti.
  UPPDATERING 2026-12-03: version 1.1. Ingen ändring i skriptet.
  UPPDATERING 2026-12-03: version 1.0. Rutan "</> teknik".
*/
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  debattscen();
  var filter = document.querySelectorAll(".filter button");
  var status = document.getElementById("filterStatus");
  filter.forEach(function (b) {
    b.addEventListener("click", function () {
      var kod = b.getAttribute("data-kod"), antal = 0;
      filter.forEach(function (k) { k.setAttribute("aria-pressed", k === b ? "true" : "false"); });
      document.querySelectorAll("article.kort").forEach(function (a) {
        a.hidden = kod !== "alla" && a.getAttribute("data-kod") !== kod;
        if (!a.hidden) antal++;
      });
      status.textContent = kod === "alla" ? "" : "Visar " + antal + " inlägg från " + kod + ".";
    });
  });
  var ruta = document.getElementById("techModal");
  var knapp = document.getElementById("techBtn");
  var stang = document.getElementById("techClose");
  function visa(pa) { ruta.classList.toggle("show", pa); (pa ? stang : knapp).focus(); }
  knapp.addEventListener("click", function () { visa(true); });
  stang.addEventListener("click", function () { visa(false); });
  ruta.addEventListener("click", function (e) { if (e.target === ruta) visa(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ruta.classList.contains("show")) visa(false); });
});

// Debattscenen: hela samtalet ett inlägg i taget. Texten hämtas ur inläggen på sidan.
function debattscen() {
  "use strict";
  var scen = document.getElementById("debattscen");
  if (!scen) return;
  var NAMN = { S: "Socialdemokraterna", M: "Moderaterna", SD: "Sverigedemokraterna", V: "Vänsterpartiet",
    C: "Centerpartiet", KD: "Kristdemokraterna", MP: "Miljöpartiet", L: "Liberalerna" };
  function ny(tag, klass, text) {
    var e = document.createElement(tag);
    if (klass) e.className = klass;
    if (text) e.textContent = text;
    return e;
  }
  function alla(rot, vad) { return Array.prototype.slice.call(rot.querySelectorAll(vad)); }

  // Samla stegen i den ordning de står på sidan
  var steg = [], delar = [], del = "", moment = "";
  Array.prototype.forEach.call(scen.parentNode.children, function (e) {
    if (e.tagName === "H3" && e.id && e !== scen) {
      del = e.textContent.replace("#", "").trim();
      moment = e.id === "oppning" ? "Anföranden" : "";
      delar.push({ namn: e.id === "oppning" ? "Öppning" : del.split(":")[0], start: steg.length });
    } else if (e.classList.contains("fraga")) {
      steg.push({ del: del, moment: "Frågan", rubrik: "Debattledaren", text: e.textContent });
    } else if (e.tagName === "H4") {
      moment = /^Svaren/.test(e.textContent) ? "Svar" : /^Replikerna/.test(e.textContent) ? "Repliker" :
        /^Svar på/.test(e.textContent) ? "Svar på motfrågan" : "Debattledaren";
    } else if (e.classList.contains("debattledare")) {
      var p = alla(e, "p").filter(function (x) { return /^Motfråga/.test(x.textContent); })[0];
      if (p) steg.push({ del: del, moment: "Motfrågan", rubrik: "Debattledaren", text: p.textContent });
    } else if (e.classList.contains("inlaggen")) {
      var kort = alla(e, "article.kort");
      kort.forEach(function (k, i) {
        var rubrik = k.querySelector("h4").textContent;
        var koder = (rubrik.match(/\((S|M|SD|V|C|KD|MP|L)\)/g) || []).map(function (x) { return x.slice(1, -1); });
        steg.push({ del: del, moment: moment + " " + (i + 1) + " av " + kort.length, rubrik: rubrik, fran: koder[0], till: koder[1],
          text: Array.prototype.filter.call(k.children, function (c) { return c.tagName === "P"; })
            .map(function (c) { return c.textContent; }).join(" "),
          extra: k.querySelector("details") });
      });
    }
  });
  if (!steg.length) return;

  var delknappar = ny("div", "scenknappar");
  var bord = ny("div", "bord"), platser = {};
  [["Debattledaren", ["DL"]], ["Regeringsblocket", ["M", "C", "KD", "L"]], ["Rödgröna", ["S", "V", "MP"]], ["SD", ["SD"]]].forEach(function (b) {
    var grupp = ny("div", "block");
    grupp.appendChild(ny("span", "blocknamn", b[0]));
    b[1].forEach(function (kod) {
      var p = ny("span", "plats", kod);
      p.title = NAMN[kod] || "Debattledaren";
      platser[kod] = p;
      grupp.appendChild(p);
    });
    bord.appendChild(grupp);
  });
  var NS = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = '<defs><marker id="pilspets" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e8743b"/></marker></defs><path class="pil" fill="none" stroke="#e8743b" stroke-width="3" marker-end="url(#pilspets)"/>';
  bord.appendChild(svg);

  var knappar = ny("div", "scenknappar");
  function knapp(text, gor) {
    var k = ny("button", "", text);
    k.type = "button";
    k.addEventListener("click", gor);
    knappar.appendChild(k);
    return k;
  }
  var bubbla = ny("div", "bubbla");
  bubbla.setAttribute("aria-live", "polite");
  var nr = 0, timer = null, fran = null, till = null;

  function stoppa() { clearInterval(timer); timer = null; spela.textContent = "Spela"; }
  function ritaPil() {
    var pil = svg.querySelector(".pil");
    if (!fran || !till) { pil.setAttribute("d", ""); return; }
    var o = bord.getBoundingClientRect(), a = fran.getBoundingClientRect(), b = till.getBoundingClientRect();
    var x1 = a.left + a.width / 2 - o.left, x2 = b.left + b.width / 2 - o.left;
    var y1, y2, cy;
    if (Math.abs(a.top - b.top) < a.height) { // samma rad: båge under platserna
      y1 = a.bottom - o.top; y2 = b.bottom - o.top + 3; cy = Math.max(y1, y2) + 45;
    } else if (b.top > a.top) { // frågan går nedåt
      y1 = a.bottom - o.top; y2 = b.top - o.top - 3; cy = (y1 + y2) / 2;
    } else { // frågan går uppåt
      y1 = a.top - o.top; y2 = b.bottom - o.top + 3; cy = (y1 + y2) / 2;
    }
    pil.setAttribute("d", "M" + x1 + " " + y1 + " Q" + (x1 + x2) / 2 + " " + cy + " " + x2 + " " + y2);
  }
  function visa(n) {
    nr = Math.max(0, Math.min(n, steg.length - 1));
    var s = steg[nr];
    Object.keys(platser).forEach(function (p) { platser[p].classList.remove("talar", "tillfragad"); });
    var talare = platser[s.fran || "DL"];
    talare.classList.add("talar");
    fran = till = null;
    if (s.till) { fran = talare; till = platser[s.till]; till.classList.add("tillfragad"); }
    ritaPil();
    var nu = 0;
    delar.forEach(function (d, i) { if (nr >= d.start) nu = i; });
    alla(delknappar, "button").forEach(function (k, i) { k.setAttribute("aria-pressed", i === nu ? "true" : "false"); });

    var hela = s.text.trim();
    var meningar = hela.match(/[^.?!]+[.?!]+(\s|$)/g) || [hela];
    var borjan = s.rubrik === "Debattledaren" ? hela : meningar.slice(0, 2).join("").trim();
    var kortad = borjan.length < hela.length;
    bubbla.textContent = "";
    bubbla.appendChild(ny("span", "scenlage", s.del + " · " + s.moment));
    bubbla.appendChild(ny("strong", "", s.rubrik));
    var text = ny("p", "", borjan + (kortad ? " […]" : ""));
    bubbla.appendChild(text);
    if (!kortad && !s.extra) return;
    var mer = ny("button", "mer", kortad ? "Läs hela" : "Källor och osäkerhet");
    mer.type = "button";
    mer.addEventListener("click", function () {
      stoppa();
      text.textContent = hela;
      mer.remove();
      if (s.extra) bubbla.appendChild(s.extra.cloneNode(true));
    });
    bubbla.appendChild(mer);
  }
  function knapp(rad, text, gor) {
    var k = ny("button", "", text);
    k.type = "button";
    k.addEventListener("click", gor);
    rad.appendChild(k);
    return k;
  }
  delar.forEach(function (d) { knapp(delknappar, d.namn, function () { stoppa(); visa(d.start); }); });
  var knappar = ny("div", "scenknappar");
  knapp(knappar, "Föregående", function () { stoppa(); visa(nr - 1); });
  var spela = knapp(knappar, "Spela", function () {
    if (timer) { stoppa(); return; }
    visa(nr >= steg.length - 1 ? 0 : nr + 1);
    spela.textContent = "Pausa";
    timer = setInterval(function () {
      if (nr >= steg.length - 1) { stoppa(); return; }
      visa(nr + 1);
    }, 9000);
  });
  knapp(knappar, "Nästa", function () { stoppa(); visa(nr + 1); });

  [delknappar, bord, knappar, bubbla].forEach(function (e) { scen.appendChild(e); });
  scen.hidden = false;
  visa(0);
  window.addEventListener("resize", ritaPil);
}
