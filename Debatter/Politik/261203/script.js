/*
  script.js – Debatter/Politik/261203
  VERSION 2.1 · VERSIONSDATUM 2026-12-04
  UPPDATERING 2026-12-04: version 2.1. Delningstaggar i index.html; ingen ändring i skriptet.
  UPPDATERING 2026-12-04: version 2.0. Filter per parti.
  UPPDATERING 2026-12-03: version 1.1. Ingen ändring i skriptet.
  UPPDATERING 2026-12-03: version 1.0. Rutan "</> teknik".
*/
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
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
