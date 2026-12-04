/*
  script.js – Agents-sidan (index.html).
  UPPDATERING 2026-12-02: två delar (A–B), fokus på styrfiler.
  UPPDATERING 2026-12-02 (version 1.21): tre delar (A–C). Del C handlar om agentfiler och flera roller i samma uppdrag, med källor, tabell över filformat och förklaringar vid hovring, delningsbild (og-agentfiler.jpg, rubriken agentfiler i gemener), Tabell 1 med agentfil före skill, bildtext i samma ordning, ?v=2 på delningsbildens adress, raden Tre sorters filer i Del A och Del C, länkar till delningsbilderna i Tabell 1, delningsbild för hela sidan (og-agents.jpg: styrfil och agentfiler), länk till LinkedIn-artikeln, ordningen styrfil, agentfil, skill överallt, debatten som tydligt exempel och källa i Del C.
  UPPDATERING 2026-12-03 (version 1.19): debattens agentfiler ligger i debattmappen; tio agenter, varav nio med fil; rubriken Hur syns det om en agent leder andra.
  UPPDATERING 2026-12-03 (version 1.19): Diagram 1 visar regissören den 2 december och en tydligare regissör; rubriken Tre sätt att utse regissören.
  UPPDATERING 2026-12-03 (version 1.20): rubriken heter Så utses den som leder (orkestrerar) och utgår från Anthropics källor; ny källa Anthropic 2024.
  UPPDATERING 2026-12-03 (version 1.21): kortet Nästa steg: agenter som också samarbetar, med länkar till debatten 3 december.
  UPPDATERING 2026-12-04 (version 1.22): kortet om samarbete uppdaterat i index.html; ingen ändring i skriptet.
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
    else if (hash.startsWith("b-")) index = 1;
    else if (hash.startsWith("c-") || /^tabell-c\d$/.test(hash) || hash === "diagram-c1" || hash.startsWith("ref-")) index = 2;
    else if (hash.startsWith("a-")) index = 0;
    // Gamla ankare från tidigare Del B/C på Agents – innehållet flyttades till Skills
    const gamla = ["b-diagram-rubrik", "b-vagar-rubrik", "c-exempel-rubrik", "c-intro-rubrik", "c-skapa-rubrik"];
    if (gamla.indexOf(hash) !== -1) {
      window.location.href = "../Skills/#a-ai-teknik-diagram-rubrik";
      return;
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