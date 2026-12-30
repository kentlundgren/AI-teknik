"""Tester genom gränssnittet: bygg_katalog() och kor(). Påhittade skills.

    python -m unittest test_bygg_katalog
"""

import json
import tempfile
import unittest
from pathlib import Path

from bygg_katalog import PUBLIKA_FALT, ListKalla, MappKalla, Stopp, bygg_katalog, kor


def skriv_skill(mapp, namn, huvud, brodtext="Instruktion."):
    fil = Path(mapp) / namn / "SKILL.md"
    fil.parent.mkdir(parents=True, exist_ok=True)
    fil.write_text(f"---\nname: {namn}\n{huvud}\n---\n{brodtext}\n", encoding="utf-8")


class KatalogTest(unittest.TestCase):
    def setUp(self):
        tillfallig = tempfile.TemporaryDirectory()
        self.addCleanup(tillfallig.cleanup)
        self.rot = Path(tillfallig.name)
        self.a = self.rot / "a"
        self.b = self.rot / "b"

    def bygg(self, omdomen=None):
        return bygg_katalog([MappKalla("A", self.a), MappKalla("B", self.b)], omdomen or {})

    def test_utan_publikval_ar_inget_publikt(self):
        skriv_skill(self.a, "hemlig", "description: Text")
        hela, publika, _ = self.bygg({"skills": {"hemlig": {"kommentar": "x"}}})
        self.assertEqual(len(hela), 1)
        self.assertEqual(publika, [])

    def test_publika_kort_har_bara_publika_falt(self):
        skriv_skill(self.a, "oppen", "description: Text")
        omdomen = {"skills": {"oppen": {"publik": True, "kommentar": "privat", "varde": 5}}}
        _, publika, _ = self.bygg(omdomen)
        self.assertEqual(set(publika[0]), set(PUBLIKA_FALT))

    def test_publik_mapp_publiceras_utan_att_lacka_privata_kopior(self):
        skriv_skill(self.a, "x", "description: Privat text")
        skriv_skill(self.b, "x", "description: Öppen text")
        skriv_skill(self.b, "nej", "description: T")
        skriv_skill(self.b, "dold", "description: T")
        kallor = [MappKalla("Privat", self.a), MappKalla("Repo", self.b, publik=True, utom=["dold"])]
        hela, publika, _ = bygg_katalog(kallor, {"skills": {"nej": {"publik": False}}})
        self.assertEqual([k["id"] for k in publika], ["x"])
        self.assertEqual(publika[0]["beskrivning"], "Öppen text")
        self.assertEqual(publika[0]["kallor"], ["Repo"])
        self.assertEqual({k["id"]: k["publik_forvald"] for k in hela}, {"x": True, "nej": True, "dold": False})

    def test_pekare_och_fullversion_blir_ett_kort(self):
        skriv_skill(self.a, "x", "description: 'Pekar-skill: se B'\nversion: 9")
        skriv_skill(self.b, "x", "description: >\n  Den fulla\n  texten\nmetadata:\n  version: \"2.0\"")
        hela, _, _ = self.bygg()
        self.assertEqual(len(hela), 1)
        self.assertEqual(hela[0]["kallor"], ["A", "B"])
        self.assertEqual(hela[0]["version"], "2.0")
        self.assertEqual(hela[0]["beskrivning"], "Den fulla texten")
        self.assertFalse(hela[0]["skiljer_sig"])

    def test_olika_fullversioner_markeras(self):
        skriv_skill(self.a, "x", "description: T", "Ett")
        skriv_skill(self.b, "x", "description: T", "Två")
        hela, _, _ = self.bygg()
        self.assertTrue(hela[0]["skiljer_sig"])

    def test_egen_ordning_och_nya_sist(self):
        for namn in ("a-ny", "b", "c"):
            skriv_skill(self.a, namn, "description: T")
        hela, _, _ = self.bygg({"ordning": ["c", "b"]})
        self.assertEqual([k["id"] for k in hela], ["c", "b", "a-ny"])

    def test_trasig_skill_och_saknad_mapp_ger_varning(self):
        (self.a / "trasig").mkdir(parents=True)
        (self.a / "trasig" / "SKILL.md").write_text("inget huvud", encoding="utf-8")
        skriv_skill(self.a, "hel", "description: T")
        hela, _, varningar = self.bygg()
        self.assertEqual([k["id"] for k in hela], ["hel"])
        self.assertEqual(len(varningar), 2)

    def test_handskriven_lista(self):
        lista = self.rot / "lista.json"
        lista.write_text(json.dumps([{"namn": "moln"}]), encoding="utf-8")
        hela, _, _ = bygg_katalog([ListKalla("Moln", lista)], {})
        self.assertEqual(hela[0]["kallor"], ["Moln"])


class KorTest(unittest.TestCase):
    def setUp(self):
        tillfallig = tempfile.TemporaryDirectory()
        self.addCleanup(tillfallig.cleanup)
        self.mapp = Path(tillfallig.name)
        skriv_skill(self.mapp / "skills", "x", "description: T")
        self.skriv("kallor_privat.json", [{"typ": "mapp", "etikett": "A", "sokvag": "skills"}])

    def skriv(self, namn, data):
        (self.mapp / namn).write_text(json.dumps(data), encoding="utf-8")

    def test_forsta_korningen_ger_tom_publik_katalog(self):
        kor(self.mapp)
        self.assertEqual(json.loads((self.mapp / "skills.json").read_text(encoding="utf-8")), [])

    def test_toemmer_inte_publik_katalog_utan_omdomen(self):
        self.skriv("skills.json", [{"id": "x"}])
        with self.assertRaises(Stopp):
            kor(self.mapp)
        self.assertIn('"x"', (self.mapp / "skills.json").read_text(encoding="utf-8"))

    def test_olasbara_omdomen_stoppar(self):
        (self.mapp / "skills_privat.json").write_text("{", encoding="utf-8")
        with self.assertRaises(Stopp):
            kor(self.mapp)
        self.assertFalse((self.mapp / "skills.json").exists())


if __name__ == "__main__":
    unittest.main()
