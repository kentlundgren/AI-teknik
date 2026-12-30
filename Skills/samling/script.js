/*
  script.js
  Ritar korten och tar emot klick. Urvalet görs i tillstand.js.

  UPPDATERING 2026-12-30: första versionen. Version 1.0.
  UPPDATERING 2026-12-30: rangordna, bedöma, importera och exportera. Redigeringen
  visas bara när en egen katalogfil är öppnad. Version 1.1.
  UPPDATERING 2026-12-30: rangordning, värde, status och kommentar går att använda
  direkt i den publika vyn. Publikval och publik beskrivning kräver egen fil. Version 1.2.
*/
(function () {
  "use strict";

  let lagring = null;
  try { lagring = window.localStorage; } catch (fel) { /* lagring avstängd */ }
  const samling = window.Samling.skapa(lagring);
  const el = function (id) { return document.getElementById(id); };
  const reglage = ["sok", "kalla", "kategori", "upphov", "filterStatus", "filterPublik", "sortering"];
  const BESKRIVNING_MAX = 180; // tecken som visas innan resten fälls ut
  let privat = false;
  const oppna = new Set(); // vilka korts omdömen som är utfällda
  let dras = null;
  let platsnummer = new Map();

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

  function marken(k) {
    const rad = skapaElement("p", "marken");
    k.kallor.forEach(function (namn) { rad.append(skapaElement("span", "marke", namn)); });
    if (k.kategori) { rad.append(skapaElement("span", "marke kategori", k.kategori)); }
    if (k.upphov === "Anthropic") { rad.append(skapaElement("span", "marke", "från Anthropic")); }
    if (k.skiljer_sig) { rad.append(skapaElement("span", "marke skiljer", "kopiorna skiljer sig åt")); }
    if (privat) {
      if (k.publik) { rad.append(skapaElement("span", "marke kategori", "publik")); }
      if (k.varde) { rad.append(skapaElement("span", "marke", "värde " + k.varde)); }
      if (k.status) { rad.append(skapaElement("span", "marke", k.status)); }
      if (k.borttagen) { rad.append(skapaElement("span", "marke skiljer", "borttagen")); }
    }
    return rad;
  }

  function falt(etikett, reglaget) {
    const omslag = skapaElement("label", "", etikett);
    omslag.append(reglaget);
    return omslag;
  }

  function lista(varden, valt) {
    const nod = document.createElement("select");
    varden.forEach(function (par) { nod.add(new Option(par[1], par[0])); });
    nod.value = String(valt);
    return nod;
  }

  function textruta(varde) {
    const nod = document.createElement("textarea");
    nod.rows = 3;
    nod.value = varde;
    return nod;
  }

  // Den publika vyn visar bara skills som finns i den inlästa katalogen.
  function synliga(filter, sortering) {
    return samling.visa(filter, sortering).filter(function (k) { return privat || !k.borttagen; });
  }

  // Sparar ett fält och uppdaterar bara kortets märken, så att markören ligger kvar.
  function bedom(k, namn, varde, rad) {
    const andring = {};
    andring[namn] = varde;
    samling.bedom(k.id, andring);
    const nytt = samling.visa().find(function (x) { return x.id === k.id; });
    rad.querySelector(".marken").replaceWith(marken(nytt));
    if (namn === "kategori") { fyllListor(); }
    visaLage();
  }

  function omdomen(k, rad) {
    const detaljer = skapaElement("details", "omdomen");
    detaljer.open = oppna.has(k.id);
    detaljer.addEventListener("toggle", function () {
      if (detaljer.open) { oppna.add(k.id); } else { oppna.delete(k.id); }
    });

    const publik = document.createElement("input");
    publik.type = "checkbox";
    publik.checked = k.publik;
    publik.addEventListener("change", function () { bedom(k, "publik", publik.checked, rad); });

    const varde = lista([["", "–"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]], k.varde);
    varde.addEventListener("change", function () {
      bedom(k, "varde", varde.value ? Number(varde.value) : "", rad);
    });

    const status = lista([["", "–"], ["aktiv", "Aktiv"], ["historisk", "Historisk"], ["rensas", "Rensas"]], k.status);
    status.addEventListener("change", function () { bedom(k, "status", status.value, rad); });

    const kategori = document.createElement("input");
    kategori.value = k.kategori;
    kategori.setAttribute("list", "kategorier");
    kategori.addEventListener("change", function () { bedom(k, "kategori", kategori.value.trim(), rad); });

    const kommentar = textruta(k.kommentar);
    kommentar.addEventListener("input", function () { bedom(k, "kommentar", kommentar.value, rad); });

    const egen = textruta(k.egenBeskrivning);
    egen.addEventListener("input", function () { bedom(k, "beskrivning", egen.value, rad); });

    const publikRad = skapaElement("label", "kryss");
    publikRad.append(publik, "Visa publikt");

    detaljer.append(
      skapaElement("summary", "", "Kommentera och bedöm"),
      falt("Värde 1–5", varde),
      falt("Status", status),
      falt("Kategori", kategori),
      falt("Kommentar (sparas i din webbläsare)", kommentar)
    );
    if (privat) {
      detaljer.append(publikRad, falt("Publik beskrivning (ersätter originalet)", egen));
    }
    return detaljer;
  }

  function flytta(k, plats, knapp) {
    samling.flytta(k.id, plats);
    rita();
    const rad = document.getElementById("skill-" + k.id).parentElement;
    const mal = knapp && rad.querySelector('[data-knapp="' + knapp + '"]');
    if (mal) { (mal.disabled ? rad.querySelector(".flytt button:not(:disabled)") : mal).focus(); }
  }

  // kort = det som syns, i rangordning. Pilarna byter plats med närmaste synliga granne.
  function flyttrad(k, i, kort, rad) {
    const nod = skapaElement("div", "flytt");
    const knapp = function (namn, tecken, text, plats) {
      const b = skapaElement("button", "", tecken);
      b.type = "button";
      b.dataset.knapp = namn;
      b.setAttribute("aria-label", text + ": " + k.namn);
      b.title = text;
      b.disabled = plats === null;
      b.addEventListener("click", function () { flytta(k, plats, namn); });
      return b;
    };
    const handtag = skapaElement("span", "handtag", "⠿");
    handtag.draggable = true;
    handtag.title = "Dra för att flytta";
    handtag.addEventListener("dragstart", function (h) {
      dras = k;
      h.dataTransfer.effectAllowed = "move";
      h.dataTransfer.setData("text/plain", k.id);
      h.dataTransfer.setDragImage(rad, 20, 20);
    });
    handtag.addEventListener("dragend", function () { dras = null; });
    rad.addEventListener("dragover", function (h) {
      if (dras && dras.id !== k.id) { h.preventDefault(); rad.classList.add("mal"); }
    });
    rad.addEventListener("dragleave", function () { rad.classList.remove("mal"); });
    rad.addEventListener("drop", function (h) {
      if (!dras) { return; }
      h.preventDefault();
      flytta(dras, k.plats);
    });
    nod.append(
      handtag,
      skapaElement("span", "plats", "Plats " + platsnummer.get(k.id)),
      knapp("topp", "⤒", "Flytta överst", i > 0 || k.plats > 0 ? 0 : null),
      knapp("upp", "↑", "Flytta upp", i > 0 ? kort[i - 1].plats : null),
      knapp("ner", "↓", "Flytta ner", i < kort.length - 1 ? kort[i + 1].plats : null)
    );
    return nod;
  }

  function ritaKort(k, i, kort) {
    const rad = skapaElement("li", "kortet");
    const ankare = "skill-" + k.id;
    const rubrik = skapaElement("h3");
    const lank = skapaElement("a", "ankare", k.namn);
    rubrik.id = ankare;
    lank.href = "#" + ankare;
    rubrik.append(lank);

    const fakta = [];
    if (k.version) { fakta.push("version " + k.version); }
    if (k.andrad) { fakta.push("ändrad " + k.andrad); }

    if (el("sortering").value === "ordning") { rad.append(flyttrad(k, i, kort, rad)); }
    rad.append(rubrik, marken(k), beskrivning(k.beskrivning));
    if (fakta.length) { rad.append(skapaElement("p", "fakta", fakta.join(" · "))); }
    rad.append(omdomen(k, rad));
    return rad;
  }

  function visaLage() {
    const lage = samling.lage();
    el("sparlage").textContent = lage.sparfel
      ? "Webbläsaren kan inte spara. Exportera innan du stänger sidan."
      : !lage.harOmdomen
        ? "Inget ändrat än."
        : lage.osparat ? "Ändringar som inte är exporterade." : "Allt är exporterat.";
  }

  function rita() {
    const filter = {
      sok: el("sok").value,
      kalla: el("kalla").value,
      kategori: el("kategori").value,
      upphov: el("upphov").value,
      status: el("filterStatus").value,
      publik: privat ? el("filterPublik").value : ""
    };
    const kort = synliga(filter, el("sortering").value);
    const alla = synliga();
    const antal = alla.length;
    platsnummer = new Map(alla.map(function (k, i) { return [k.id, i + 1]; }));
    el("kort").replaceChildren.apply(el("kort"), kort.map(ritaKort));
    el("status").textContent = antal === 0
      ? "Inga skills är publicerade än."
      : "Visar " + kort.length + " av " + antal + " skills" + (privat ? " ur din egen fil." : ".");
    el("verktyg").hidden = antal === 0;
    visaLage();
  }

  function fyllVal(id, varden) {
    const nod = el(id);
    const valt = nod.value;
    nod.replaceChildren(new Option("Alla", ""));
    varden.forEach(function (varde) { nod.add(new Option(varde, varde)); });
    nod.value = varden.includes(valt) ? valt : "";
  }

  function fyllListor() {
    const val = samling.val();
    fyllVal("kalla", val.kalla);
    fyllVal("kategori", val.kategori);
    fyllVal("upphov", val.upphov);
    el("upphovFalt").hidden = val.upphov.length === 0;
    el("kategorier").replaceChildren.apply(el("kategorier"),
      val.kategori.map(function (namn) { return new Option(namn); }));
  }

  function ladda(katalog, nyaOmdomen) {
    samling.ladda(katalog, nyaOmdomen);
    document.querySelectorAll(".egetFalt").forEach(function (nod) { nod.hidden = !privat; });
    fyllListor();
    rita();
  }

  let senasteKatalog = null;

  // En lista är en katalog, ett objekt är en omdömesfil.
  function oppnaFiler() {
    const filer = Array.from(el("fil").files);
    if (!filer.length) { return; }
    el("filfel").textContent = "";
    Promise.all(filer.map(function (fil) { return fil.text().then(JSON.parse); }))
      .then(function (innehall) {
        const egenKatalog = innehall.find(Array.isArray);
        const katalog = egenKatalog || senasteKatalog;
        const nya = innehall.find(function (data) { return !Array.isArray(data); });
        if (!katalog) { throw new Error("Katalogen är inte inläst än."); }
        if (nya && samling.lage().osparat &&
            !window.confirm("Ändringar i webbläsaren är inte exporterade. Ersätta dem med filen?")) {
          return;
        }
        const varPrivat = privat;
        privat = privat || Boolean(egenKatalog);
        try {
          ladda(katalog, nya);
        } catch (fel) {
          privat = varPrivat;
          throw fel;
        }
        senasteKatalog = katalog;
        el("samlingen").scrollIntoView();
      })
      .catch(function (fel) {
        el("filfel").textContent = "Filen kunde inte öppnas. " + fel.message;
      });
    el("fil").value = ""; // samma fil ska gå att välja igen
  }

  function exportera() {
    const lank = document.createElement("a");
    lank.href = URL.createObjectURL(new Blob([samling.exportera()], { type: "application/json" }));
    lank.download = "skills_privat.json";
    lank.click();
    setTimeout(function () { URL.revokeObjectURL(lank.href); }, 0);
    visaLage();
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
  el("fil").addEventListener("change", oppnaFiler);
  el("exportera").addEventListener("click", exportera);
  teknikrutan();
  ankarlankar();

  fetch("skills.json", { cache: "no-cache" })
    .then(function (svar) {
      if (!svar.ok) { throw new Error("HTTP " + svar.status); }
      return svar.json();
    })
    .then(function (katalog) {
      if (privat) { return; } // en egen fil har redan öppnats
      senasteKatalog = katalog;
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
