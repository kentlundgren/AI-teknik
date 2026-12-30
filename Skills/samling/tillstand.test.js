// Tester genom gränssnittet. Kör: node --test
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const Samling = require("./tillstand.js");

const katalog = [
  { id: "b", namn: "beta", beskrivning: "Andra", kallor: ["A"], andrad: "2026-01-01", kategori: "x" },
  { id: "a", namn: "alfa", beskrivning: "Första", kallor: ["A", "B"], andrad: "2026-05-01", kategori: "" },
  { id: "c", namn: "gamma", beskrivning: "Tredje", kallor: ["B"], andrad: "", kategori: "x" }
];

function laddad() {
  const samling = Samling.skapa();
  samling.ladda(katalog);
  return samling;
}
const idn = (kort) => kort.map((k) => k.id);

test("filter och sortering ändrar inte min ordning", () => {
  const samling = laddad();
  assert.deepStrictEqual(idn(samling.visa({}, "namn")), ["a", "b", "c"]);
  assert.deepStrictEqual(idn(samling.visa({}, "andrad")), ["a", "b", "c"]);
  assert.deepStrictEqual(idn(samling.visa()), ["b", "a", "c"]);
});

test("filter på sökord, källa och kategori kan kombineras", () => {
  const samling = laddad();
  assert.deepStrictEqual(idn(samling.visa({ sok: "FÖRSTA" })), ["a"]);
  assert.deepStrictEqual(idn(samling.visa({ kalla: "B", kategori: "x" })), ["c"]);
});

test("val listar det som finns att filtrera på", () => {
  assert.deepStrictEqual(laddad().val(), { antal: 3, kalla: ["A", "B"], kategori: ["x"], upphov: [] });
});

test("fel format avvisas och läget ligger kvar", () => {
  const samling = laddad();
  assert.throws(() => samling.ladda({ fel: true }), /inte en skill-katalog/);
  assert.throws(() => samling.ladda([{ id: "utan namn" }]));
  assert.strictEqual(samling.val().antal, 3);
});

function minne() {
  const data = {};
  return {
    getItem: (n) => (n in data ? data[n] : null),
    setItem: (n, v) => { data[n] = String(v); }
  };
}

test("flytta ändrar rangordningen och sparas i lagringen", () => {
  const lagring = minne();
  const samling = Samling.skapa(lagring);
  samling.ladda(katalog);
  samling.flytta("c", 0);
  assert.deepStrictEqual(idn(samling.visa()), ["c", "b", "a"]);
  assert.strictEqual(samling.lage().osparat, true);

  const senare = Samling.skapa(lagring);
  senare.ladda(katalog.concat({ id: "d", namn: "ny", kallor: ["A"] }));
  assert.deepStrictEqual(idn(senare.visa()), ["c", "b", "a", "d"]);
});

test("export följd av import ger samma läge", () => {
  const samling = laddad();
  samling.flytta("a", 0);
  samling.bedom("a", { publik: true, varde: 5, status: "aktiv", kommentar: "bra", kategori: "y" });
  const fil = samling.exportera();
  assert.strictEqual(samling.lage().osparat, false);

  const annan = Samling.skapa(minne());
  annan.ladda(katalog, JSON.parse(fil));
  assert.deepStrictEqual(annan.visa(), samling.visa());
  assert.strictEqual(annan.exportera(), fil);
});

test("filter på omdömen och sortering på värde", () => {
  const samling = laddad();
  samling.bedom("c", { varde: 4, publik: true, status: "historisk" });
  assert.deepStrictEqual(idn(samling.visa({ publik: "ja" })), ["c"]);
  assert.deepStrictEqual(idn(samling.visa({ publik: "nej" })), ["b", "a"]);
  assert.deepStrictEqual(idn(samling.visa({ status: "historisk" })), ["c"]);
  assert.deepStrictEqual(idn(samling.visa({}, "varde")), ["c", "b", "a"]);
});

test("en försvunnen skill behåller sina omdömen", () => {
  const samling = laddad();
  samling.bedom("c", { kommentar: "kvar" });
  samling.ladda(katalog.slice(0, 2));
  const c = samling.visa().find((k) => k.id === "c");
  assert.strictEqual(c.borttagen, true);
  assert.strictEqual(c.kommentar, "kvar");
});

test("otillåtna värden och trasiga filer avvisas utan att läget ändras", () => {
  const samling = laddad();
  assert.throws(() => samling.bedom("a", { varde: 9 }));
  assert.throws(() => samling.bedom("a", { okant: "x" }));
  assert.throws(() => samling.bedom("finns-inte", { varde: 1 }));
  assert.throws(() => samling.ladda(katalog, { skills: {} }), /omdömesfil/);
  assert.strictEqual(samling.lage().harOmdomen, false);
});

test("trasig eller full lagring markeras", () => {
  const trasig = Samling.skapa({ getItem: () => "{", setItem: () => { throw new Error("full"); } });
  assert.strictEqual(trasig.lage().sparfel, true);
  trasig.ladda(katalog);
  trasig.bedom("a", { varde: 1 });
  assert.strictEqual(trasig.lage().sparfel, true);
});
