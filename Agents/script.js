/*
  script.js – Agents-sidan (index.html).
  UPPDATERING 2026-12-02: tre delar (A–C), teknikmodal, rubrikankare.
  Växling mellan delar + #delA / #delB / #delC. Ingen extern kod.
*/

document.addEventListener("DOMContentLoaded", function () {

  const flikar = [
    { knapp: document.getElementById("btn-a"), del: document.getElementById("part-a"), hash: "delA" },
    { knapp: document.getElementById("btn-b"), del: document.getElementById("part-b"), hash: "delB" },
    { knapp: document.getElementById("btn-c"), del: document.getElementById("part-c"), hash: "delC" }
  ];

  function visaDel(valtIndex) {
    flikar.forEach(function (flik, index) {
      const vald = index === valtIndex;
      flik.del.classList.toggle("is-hidden", !vald);
      flik.knapp.classList.toggle("is-active", vald);
      flik.knapp.setAttribute("aria-selected", String(vald));
    });
  }

  flikar.forEach(function (flik, index) {
    flik.knapp.addEventListener("click", function () {
      visaDel(index);
      history.replaceState(null, "", "#" + flik.hash);
    });
  });

  function visaFranAdress() {
    const hash = location.hash.replace("#", "");
    let index = 0;
    if (hash === "delB") index = 1;
    else if (hash === "delC") index = 2;
    else if (hash.startsWith("b-") || hash.startsWith("c-") || hash.startsWith("a-")) {
      if (hash.startsWith("b-")) index = 1;
      else if (hash.startsWith("c-")) index = 2;
    }
    visaDel(index);
    if (hash && document.getElementById(hash)) {
      setTimeout(function () {
        document.getElementById(hash).scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }

  flikar.forEach(function (flik) {
    flik.del.querySelectorAll("h2[id], h3[id]").forEach(function (rubrik) {
      const ankare = document.createElement("a");
      ankare.className = "ankare";
      ankare.href = "#" + rubrik.id;
      ankare.textContent = "#";
      ankare.setAttribute("aria-label", "Länk till rubriken " + rubrik.textContent.trim());
      rubrik.classList.add("har-ankare");
      rubrik.appendChild(ankare);
      rubrik.addEventListener("click", function (e) {
        if (e.target.closest("a, button") || String(window.getSelection())) return;
        ankare.click();
      });
    });
  });

  visaFranAdress();
  window.addEventListener("hashchange", visaFranAdress);

  const techBtn = document.getElementById("techBtn");
  const techModal = document.getElementById("techModal");
  const techClose = document.getElementById("techClose");

  function oppnaRuta() {
    techModal.classList.add("show");
    techClose.focus();
  }

  function stangRuta() {
    techModal.classList.remove("show");
    techBtn.focus();
  }

  techBtn.addEventListener("click", oppnaRuta);
  techClose.addEventListener("click", stangRuta);
  techModal.addEventListener("click", function (e) {
    if (e.target === techModal) stangRuta();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && techModal.classList.contains("show")) stangRuta();
  });
});