/*
  script.js – Debatter/Politik/261203
  VERSION 2.2 · VERSIONSDATUM 2026-12-04
  UPPDATERING 2026-12-04: version 2.2. Replikscen för omgång 1.
  UPPDATERING 2026-12-04: version 2.1. Delningstaggar i index.html; ingen ändring i skriptet.
  UPPDATERING 2026-12-04: version 2.0. Filter per parti.
  UPPDATERING 2026-12-03: version 1.1. Ingen ändring i skriptet.
  UPPDATERING 2026-12-03: version 1.0. Rutan "</> teknik".
*/
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  replikscen();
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

// Replikerna i omgång 1 som scen. Texten hämtas ur inläggskorten på sidan.
function replikscen() {
  "use strict";
  var scen = document.getElementById("replikscen");
  var kort = document.querySelectorAll("#repliker1 article.kort");
  if (!scen || !kort.length) return;
  var NAMN = { S: "Socialdemokraterna", M: "Moderaterna", SD: "Sverigedemokraterna", V: "Vänsterpartiet",
    C: "Centerpartiet", KD: "Kristdemokraterna", MP: "Miljöpartiet", L: "Liberalerna" };
  function ny(tag, klass, text) {
    var e = document.createElement(tag);
    if (klass) e.className = klass;
    if (text) e.textContent = text;
    return e;
  }
  var bord = ny("div", "bord"), platser = {};
  [["Regeringsblocket", ["M", "C", "KD", "L"]], ["Rödgröna", ["S", "V", "MP"]], ["SD", ["SD"]]].forEach(function (b) {
    var grupp = ny("div", "block");
    grupp.appendChild(ny("span", "blocknamn", b[0]));
    b[1].forEach(function (kod) {
      var p = ny("span", "plats", kod);
      p.title = NAMN[kod];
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
  var nr = -1, timer = null, fran, till;

  function stoppa() { clearInterval(timer); timer = null; spela.textContent = "Spela"; }
  function ritaPil() {
    var pil = svg.querySelector(".pil");
    if (!fran || !till) return;
    var o = bord.getBoundingClientRect(), a = fran.getBoundingClientRect(), b = till.getBoundingClientRect();
    var x1 = a.left + a.width / 2 - o.left, y1 = a.bottom - o.top;
    var x2 = b.left + b.width / 2 - o.left, y2 = b.bottom - o.top;
    pil.setAttribute("d", "M" + x1 + " " + y1 + " Q" + (x1 + x2) / 2 + " " + (Math.max(y1, y2) + 45) + " " + x2 + " " + (y2 + 3));
  }
  function visa(n) {
    nr = (n + kort.length) % kort.length;
    var k = kort[nr];
    var rubrik = k.querySelector("h4").textContent;
    var koder = rubrik.match(/\((S|M|SD|V|C|KD|MP|L)\)/g).map(function (x) { return x.slice(1, -1); });
    Object.keys(platser).forEach(function (p) { platser[p].classList.remove("talar", "tillfragad"); });
    fran = platser[koder[0]]; till = platser[koder[1]];
    fran.classList.add("talar"); till.classList.add("tillfragad");
    ritaPil();
    var hela = Array.prototype.filter.call(k.children, function (c) { return c.tagName === "P"; })
      .map(function (c) { return c.textContent; }).join(" ");
    var meningar = hela.match(/[^.?!]+[.?!]+(\s|$)/g) || [hela];
    var borjan = meningar.slice(0, 2).join("").trim();
    bubbla.textContent = "";
    bubbla.appendChild(ny("strong", "", "Replik " + (nr + 1) + " av " + kort.length + ": " + rubrik));
    var text = ny("p", "", borjan + (borjan.length < hela.trim().length ? " […]" : ""));
    bubbla.appendChild(text);
    var extra = k.querySelector("details");
    if (borjan.length < hela.trim().length) {
      var mer = ny("button", "mer", "Läs hela");
      mer.type = "button";
      mer.addEventListener("click", function () {
        stoppa();
        text.textContent = hela;
        mer.remove();
        if (extra) bubbla.appendChild(extra.cloneNode(true));
      });
      bubbla.appendChild(mer);
    }
  }
  knapp("Föregående", function () { stoppa(); visa(nr - 1); });
  var spela = knapp("Spela", function () {
    if (timer) { stoppa(); return; }
    visa(nr + 1);
    spela.textContent = "Pausa";
    timer = setInterval(function () {
      if (nr >= kort.length - 1) { stoppa(); return; }
      visa(nr + 1);
    }, 9000);
  });
  knapp("Nästa", function () { stoppa(); visa(nr + 1); });

  scen.appendChild(bord);
  scen.appendChild(knappar);
  scen.appendChild(bubbla);
  scen.hidden = false;
  visa(0);
  window.addEventListener("resize", ritaPil);
}
