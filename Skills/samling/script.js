/*
  script.js
  Ritar korten och tar emot klick. Urvalet görs i tillstand.js.

  UPPDATERING 2026-12-30: första versionen. Version 1.0.
*/
(function () {
  "use strict";

  const samling = window.Samling.skapa();
  const el = function (id) { return document.getElementById(id); };
  const reglage = ["sok", "kalla", "kategori", "upphov", "sortering"];
  const BESKRIVNING_MAX = 180; // tecken som visas innan resten fälls ut
  let privat = false;

  function skapaElement(tagg, klass, text) {
    const nod = document.createElement(tagg);
    if (klass) { nod.className = klass; }
    if (text !== undefined) { nod.textContent = text; }
    return nod;
  }

  function beskrivning(text) {
    if (text.length <= BESKRIVNING_MAX) { return skapaElement("p", "beskrivning", text); }
    const detaljer = skapaElement("details", "beskrivning");
    const kort = text.slice(0, text.lastIndexOf(" ", BESKRIVNING_MAX)) + " …";
    detaljer.append(skapaElement("summary", "", kort), skapaElement("p", "", text));
    return detaljer;
  }

  function ritaKort(k) {
    const rad = skapaElement("li", "kortet");
    const ankare = "skill-" + k.id;
    const rubrik = skapaElement("h3");
    const lank = skapaElement("a", "ankare", k.namn);
    rubrik.id = ankare;
    lank.href = "#" + ankare;
    rubrik.append(lank);

    const marken = skapaElement("p", "marken");
    k.kallor.forEach(function (namn) { marken.append(skapaElement("span", "marke", namn)); });
    if (k.kategori) { marken.append(skapaElement("span", "marke kategori", k.kategori)); }
    if (k.upphov === "Anthropic") { marken.append(skapaElement("span", "marke", "från Anthropic")); }
    if (k.skiljer_sig) { marken.append(skapaElement("span", "marke skiljer", "kopiorna skiljer sig åt")); }

    const fakta = [];
    if (k.version) { fakta.push("version " + k.version); }
    if (k.andrad) { fakta.push("ändrad " + k.andrad); }

    rad.append(rubrik, marken, beskrivning(k.beskrivning || ""));
    if (fakta.length) { rad.append(skapaElement("p", "fakta", fakta.join(" · "))); }
    return rad;
  }

  function rita() {
    const filter = {
      sok: el("sok").value,
      kalla: el("kalla").value,
      kategori: el("kategori").value,
      upphov: el("upphov").value
    };
    const kort = samling.visa(filter, el("sortering").value);
    const antal = samling.val().antal;
    el("kort").replaceChildren.apply(el("kort"), kort.map(ritaKort));
    el("status").textContent = antal === 0
      ? "Inga skills är publicerade än."
      : "Visar " + kort.length + " av " + antal + " skills" + (privat ? " ur din egen fil." : ".");
  }

  function fyllVal(id, varden) {
    const lista = el(id);
    lista.replaceChildren(new Option("Alla", ""));
    varden.forEach(function (varde) { lista.add(new Option(varde, varde)); });
  }

  function ladda(katalog) {
    samling.ladda(katalog);
    const val = samling.val();
    fyllVal("kalla", val.kalla);
    fyllVal("kategori", val.kategori);
    fyllVal("upphov", val.upphov);
    el("upphovFalt").hidden = val.upphov.length === 0;
    rita();
  }

  function oppnaFil() {
    const fil = el("fil").files[0];
    if (!fil) { return; }
    el("filfel").textContent = "";
    fil.text()
      .then(function (text) {
        const katalog = JSON.parse(text);
        privat = true;
        ladda(katalog);
        el("samlingen").scrollIntoView();
      })
      .catch(function (fel) {
        el("filfel").textContent = "Filen kunde inte öppnas. " + fel.message;
      });
  }

  function teknikrutan() {
    const ruta = el("techModal");
    const stang = function () { ruta.classList.remove("show"); el("techBtn").focus(); };
    el("techBtn").addEventListener("click", function () {
      ruta.classList.add("show");
      el("techClose").focus();
    });
    el("techClose").addEventListener("click", stang);
    ruta.addEventListener("click", function (h) { if (h.target === ruta) { stang(); } });
    document.addEventListener("keydown", function (h) {
      if (h.key === "Escape" && ruta.classList.contains("show")) { stang(); }
    });
  }

  // Ett klick på en rubrik sätter adressen (webbläsaren) och kopierar den.
  function ankarlankar() {
    document.addEventListener("click", function (h) {
      const lank = h.target.closest("a.ankare");
      if (!lank || !navigator.clipboard) { return; }
      navigator.clipboard.writeText(lank.href).then(function () {
        const besked = skapaElement("div", "besked", "Direktlänk kopierad");
        besked.setAttribute("role", "status");
        document.body.append(besked);
        setTimeout(function () { besked.remove(); }, 1800);
      }, function () { /* adressen står ändå i adressfältet */ });
    });
  }

  reglage.forEach(function (id) { el(id).addEventListener("input", rita); });
  el("fil").addEventListener("change", oppnaFil);
  teknikrutan();
  ankarlankar();

  fetch("skills.json", { cache: "no-cache" })
    .then(function (svar) {
      if (!svar.ok) { throw new Error("HTTP " + svar.status); }
      return svar.json();
    })
    .then(function (katalog) {
      if (privat) { return; } // en egen fil har redan öppnats
      ladda(katalog);
      // Kortens ankare finns först nu.
      const mal = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (mal) { mal.scrollIntoView(); }
    })
    .catch(function () {
      el("status").textContent = "Katalogen kunde inte läsas in. Öppna sidan via en webbserver, " +
        "eller välj en katalogfil längst ned.";
    });
})();
