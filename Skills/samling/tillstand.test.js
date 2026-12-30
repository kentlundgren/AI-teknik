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
