/*
  tillstand.js
  Samlingens tillstånd (PRD.md, "Arkitektur och moduler"). Ingen DOM här.

  Gränssnitt:
    const samling = Samling.skapa();
    samling.ladda(katalog);                 // katalogens ordning är min ordning
    samling.visa(filter, sortering);        // ändrar aldrig den laddade ordningen
    samling.val();                          // värden att filtrera på

  filter:    { sok, kalla, kategori, upphov }  (tomt värde = alla)
  sortering: "ordning" (förvalt), "namn" eller "andrad" (senast ändrad först)

  Fel: ladda() kastar Error vid fel format och behåller det tidigare läget.

  UPPDATERING 2026-12-30: första versionen, byggsteg 2.
*/
(function (rot) {
  "use strict";

  function kontrollera(katalog) {
    const rattFormat = Array.isArray(katalog) && katalog.every(function (kort) {
      return kort && typeof kort.id === "string" && typeof kort.namn === "string" &&
        Array.isArray(kort.kallor);
    });
    if (!rattFormat) {
      throw new Error("Filen är inte en skill-katalog (skills.json eller katalog_privat.json).");
    }
  }

  function unika(lista) {
    return Array.from(new Set(lista.filter(Boolean))).sort(function (a, b) {
      return a.localeCompare(b, "sv");
    });
  }

  const jamforelser = {
    namn: function (a, b) { return a.namn.localeCompare(b.namn, "sv"); },
    andrad: function (a, b) { return (b.andrad || "").localeCompare(a.andrad || ""); }
  };

  function skapa() {
    let kort = [];

    return {
      ladda: function (katalog) {
        kontrollera(katalog);
        kort = katalog.slice();
      },

      visa: function (filter, sortering) {
        const f = filter || {};
        const sok = (f.sok || "").trim().toLocaleLowerCase("sv");
        const traffar = kort.filter(function (k) {
          return (!sok || (k.namn + " " + (k.beskrivning || "")).toLocaleLowerCase("sv").includes(sok)) &&
            (!f.kalla || k.kallor.includes(f.kalla)) &&
            (!f.kategori || k.kategori === f.kategori) &&
            (!f.upphov || k.upphov === f.upphov);
        });
        return jamforelser[sortering] ? traffar.sort(jamforelser[sortering]) : traffar;
      },

      val: function () {
        return {
          antal: kort.length,
          kalla: unika(kort.flatMap(function (k) { return k.kallor; })),
          kategori: unika(kort.map(function (k) { return k.kategori; })),
          upphov: unika(kort.map(function (k) { return k.upphov; }))
        };
      }
    };
  }

  rot.Samling = { skapa: skapa };
  if (typeof module !== "undefined") { module.exports = rot.Samling; }
})(typeof window !== "undefined" ? window : globalThis);
