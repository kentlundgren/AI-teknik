/*
  tillstand.js
  Samlingens tillstånd (PRD.md, "Arkitektur och moduler"). Ingen DOM här.

  Gränssnitt:
    const samling = Samling.skapa(lagring);  // lagring: { getItem, setItem }, kan utelämnas
    samling.ladda(katalog, omdomen);         // omdomen utelämnat = det som finns i lagringen
    samling.flytta(id, plats);               // plats i hela rangordningen, 0 = överst
    samling.bedom(id, falt);                 // { publik, varde, status, kommentar, kategori, beskrivning }
    samling.visa(filter, sortering);         // ändrar aldrig rangordningen
    samling.val();                           // värden att filtrera på
    samling.exportera();                     // innehållet till skills_privat.json
    samling.lage();                          // { harOmdomen, osparat, sparfel }

  filter:    { sok, kalla, kategori, upphov, status, publik: "ja"|"nej" }  (tomt = alla)
  sortering: "ordning" (förvalt), "namn", "andrad" eller "varde"

  En ny skill hamnar sist. En bedömd skill som försvunnit ur katalogen visas med
  borttagen: true och behåller sina omdömen.

  Fel: ladda() och bedom() kastar Error vid fel format och behåller läget.

  UPPDATERING 2026-12-30: första versionen, byggsteg 2.
  UPPDATERING 2026-12-30: omdömen, rangordning, lagring och export, byggsteg 3.
  UPPDATERING 2026-12-30: publik_forvald (skills ur publika mappar) räknas som publik.
*/
(function (rot) {
  "use strict";

  const NYCKEL = "skill-samling-omdomen";
  const STATUS = ["", "aktiv", "historisk", "rensas"];
  const TEXTFALT = ["kommentar", "kategori", "beskrivning"];

  function kontrolleraKatalog(katalog) {
    const rattFormat = Array.isArray(katalog) && katalog.every(function (kort) {
      return kort && typeof kort.id === "string" && typeof kort.namn === "string" &&
        Array.isArray(kort.kallor);
    });
    if (!rattFormat) {
      throw new Error("Filen är inte en skill-katalog (skills.json eller katalog_privat.json).");
    }
  }

  function arObjekt(varde) {
    return varde !== null && typeof varde === "object" && !Array.isArray(varde);
  }

  // Ett fält i taget. Returnerar false om värdet inte är tillåtet.
  function giltigt(falt, varde) {
    if (falt === "publik") { return typeof varde === "boolean"; }
    if (falt === "varde") { return varde === "" || [1, 2, 3, 4, 5].includes(varde); }
    if (falt === "status") { return STATUS.includes(varde); }
    return TEXTFALT.includes(falt) && typeof varde === "string";
  }

  function kontrolleraBedomning(falt) {
    if (!arObjekt(falt)) { throw new Error("Ett omdöme har fel format."); }
    Object.keys(falt).forEach(function (namn) {
      if (!giltigt(namn, falt[namn])) { throw new Error("Otillåtet värde i fältet " + namn + "."); }
    });
  }

  function lasOmdomen(data) {
    if (!arObjekt(data) || !arObjekt(data.skills) || !Array.isArray(data.ordning) ||
        !data.ordning.every(function (id) { return typeof id === "string"; })) {
      throw new Error("Filen är inte en omdömesfil (skills_privat.json).");
    }
    Object.values(data.skills).forEach(kontrolleraBedomning);
    return JSON.parse(JSON.stringify({ version: 1, ordning: data.ordning, skills: data.skills }));
  }

  function unika(lista) {
    return Array.from(new Set(lista.filter(Boolean))).sort(function (a, b) {
      return a.localeCompare(b, "sv");
    });
  }

  function unikaId(lista) {
    return Array.from(new Set(lista));
  }

  const jamforelser = {
    namn: function (a, b) { return a.namn.localeCompare(b.namn, "sv"); },
    andrad: function (a, b) { return (b.andrad || "").localeCompare(a.andrad || ""); },
    varde: function (a, b) { return (b.varde || 0) - (a.varde || 0); }
  };

  function skapa(lagring) {
    let katalog = new Map();
    let omdomen = { version: 1, ordning: [], skills: {} };
    let harOmdomen = false;
    let osparat = false;
    let sparfel = false;

    try {
      const sparat = lagring && lagring.getItem(NYCKEL);
      if (sparat) {
        const data = JSON.parse(sparat);
        omdomen = lasOmdomen(data.omdomen);
        osparat = data.osparat === true;
        harOmdomen = true;
      }
    } catch (fel) {
      sparfel = true;
    }

    function spara() {
      if (!lagring) { return; }
      try {
        lagring.setItem(NYCKEL, JSON.stringify({ omdomen: omdomen, osparat: osparat }));
        sparfel = false;
      } catch (fel) {
        sparfel = true;
      }
    }

    function andrat() {
      osparat = true;
      harOmdomen = true;
      spara();
    }

    // Hela rangordningen: mina sparade platser först, nya skills sist.
    function ordning() {
      const kanda = omdomen.ordning.filter(function (id) {
        return katalog.has(id) || omdomen.skills[id];
      });
      const sedda = new Set(kanda);
      const ovriga = unikaId(Array.from(katalog.keys()).concat(Object.keys(omdomen.skills)));
      return unikaId(kanda).concat(ovriga.filter(function (id) { return !sedda.has(id); }));
    }

    function kort(id) {
      const post = katalog.get(id) ||
        { id: id, namn: id, beskrivning: "", kallor: [], borttagen: true };
      const eget = omdomen.skills[id] || {};
      return Object.assign({}, post, {
        kategori: eget.kategori !== undefined ? eget.kategori : (post.kategori || ""),
        beskrivning: eget.beskrivning || post.beskrivning || "",
        publik: eget.publik !== undefined ? eget.publik : post.publik_forvald === true,
        varde: eget.varde || "",
        status: eget.status || "",
        kommentar: eget.kommentar || "",
        egenBeskrivning: eget.beskrivning || ""
      });
    }

    return {
      ladda: function (nyKatalog, nyaOmdomen) {
        kontrolleraKatalog(nyKatalog);
        const last = nyaOmdomen === undefined ? null : lasOmdomen(nyaOmdomen);
        katalog = new Map(nyKatalog.map(function (k) { return [k.id, k]; }));
        if (last) {
          omdomen = last;
          harOmdomen = true;
          osparat = false;
          spara();
        }
      },

      flytta: function (id, plats) {
        const lista = ordning();
        const fran = lista.indexOf(id);
        if (fran < 0 || !Number.isInteger(plats)) { throw new Error("Kan inte flytta " + id + "."); }
        lista.splice(fran, 1);
        lista.splice(Math.max(0, Math.min(plats, lista.length)), 0, id);
        omdomen.ordning = lista;
        andrat();
      },

      bedom: function (id, falt) {
        kontrolleraBedomning(falt);
        if (!katalog.has(id) && !omdomen.skills[id]) { throw new Error("Okänd skill: " + id + "."); }
        omdomen.skills[id] = Object.assign({}, omdomen.skills[id], falt);
        andrat();
      },

      visa: function (filter, sortering) {
        const f = filter || {};
        const sok = (f.sok || "").trim().toLocaleLowerCase("sv");
        const traffar = ordning().map(function (id, plats) {
          return Object.assign(kort(id), { plats: plats });
        }).filter(function (k) {
          return (!sok || (k.namn + " " + k.beskrivning + " " + k.kommentar).toLocaleLowerCase("sv").includes(sok)) &&
            (!f.kalla || k.kallor.includes(f.kalla)) &&
            (!f.kategori || k.kategori === f.kategori) &&
            (!f.upphov || k.upphov === f.upphov) &&
            (!f.status || k.status === f.status) &&
            (!f.publik || k.publik === (f.publik === "ja"));
        });
        return jamforelser[sortering] ? traffar.sort(jamforelser[sortering]) : traffar;
      },

      val: function () {
        const alla = ordning().map(kort);
        return {
          antal: alla.length,
          kalla: unika(alla.flatMap(function (k) { return k.kallor; })),
          kategori: unika(alla.map(function (k) { return k.kategori; })),
          upphov: unika(alla.map(function (k) { return k.upphov; }))
        };
      },

      exportera: function () {
        const data = { version: 1, ordning: ordning(), skills: omdomen.skills };
        osparat = false;
        spara();
        return JSON.stringify(data, null, 2) + "\n";
      },

      lage: function () {
        return { harOmdomen: harOmdomen, osparat: osparat, sparfel: sparfel };
      }
    };
  }

  rot.Samling = { skapa: skapa };
  if (typeof module !== "undefined") { module.exports = rot.Samling; }
})(typeof window !== "undefined" ? window : globalThis);
