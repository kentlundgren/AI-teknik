/*
  script.js – Debatter/Politik/261203
  VERSION 1.2 · VERSIONSDATUM 2026-12-03
  UPPDATERING 2026-12-03: version 1.1. Ingen ändring i skriptet.
  UPPDATERING 2026-12-03: version 1.0. Rutan "</> teknik".
*/
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var ruta = document.getElementById("techModal");
  var knapp = document.getElementById("techBtn");
  var stang = document.getElementById("techClose");
  function visa(pa) { ruta.classList.toggle("show", pa); (pa ? stang : knapp).focus(); }
  knapp.addEventListener("click", function () { visa(true); });
  stang.addEventListener("click", function () { visa(false); });
  ruta.addEventListener("click", function (e) { if (e.target === ruta) visa(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ruta.classList.contains("show")) visa(false); });
});
