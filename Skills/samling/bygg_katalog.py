#!/usr/bin/env python3
"""Bygger katalogen över mina skills (PRD.md, byggsteg 1).

Körs utan argument:

    python bygg_katalog.py

Läser kallor_privat.json (vilka mappar och listor som ska läsas) och
skills_privat.json (mina omdömen, om den finns). Skriver:

    katalog_privat.json  hela katalogen, ignoreras av Git
    skills.json          bara de kort jag markerat som publika

Modulens gränssnitt är bygg_katalog() och kor(). Resten är intern.
"""

import json
import re
import subprocess
import sys
from pathlib import Path

# De enda fälten som någonsin får hamna i skills.json.
PUBLIKA_FALT = ("id", "namn", "beskrivning", "kallor", "version", "andrad", "kategori")


class Stopp(Exception):
    """Körningen avbryts utan att skills.json skrivs."""


# --- Källor (adaptrar). Varje källa har las() -> (poster, varningar) ---

class MappKalla:
    """En mapp på disk med en undermapp per skill."""

    def __init__(self, etikett, mapp):
        self.etikett = etikett
        self.mapp = Path(mapp).expanduser()

    def las(self):
        if not self.mapp.is_dir():
            return [], [f"Mappen saknas: {self.mapp}"]
        poster, varningar = [], []
        manifest = _las_manifest(self.mapp / "manifest.json", varningar)
        # Mappen synced/ (Claude-kontot) har en extra nivå med konto-id.
        filer = sorted(self.mapp.glob("*/SKILL.md")) or sorted(self.mapp.glob("*/*/SKILL.md"))
        if not manifest:
            for underliggande in self.mapp.glob("*/manifest.json"):
                manifest.update(_las_manifest(underliggande, varningar))
        for fil in filer:
            try:
                poster.append(self._las_skill(fil, manifest))
            except (OSError, UnicodeDecodeError, ValueError) as fel:
                varningar.append(f"Kunde inte läsa {fil}: {fel}")
        return poster, varningar

    def _las_skill(self, fil, manifest):
        text = fil.read_text(encoding="utf-8-sig")
        huvud, brodtext = _dela_frontmatter(text)
        namn = huvud.get("name") or fil.parent.name
        beskrivning = huvud.get("description", "")
        konto = manifest.get(fil.parent.name, {})
        return {
            "namn": namn,
            "beskrivning": beskrivning,
            "version": huvud.get("version") or _version_i_rubrik(brodtext),
            "andrad": (
                huvud.get("last_updated")
                or huvud.get("updated")
                or konto.get("updatedAt")
                or _git_datum(fil)
            )[:10],
            "kalla": self.etikett,
            "sokvag": str(fil),
            "upphov": "Anthropic" if str(konto.get("source", "")).startswith("anthropic") else "egen",
            "pekare": huvud.get("type") == "pointer"
            or bool(re.match(r"\s*(pekar|pekare|legacy)", beskrivning, re.IGNORECASE)),
            "innehall": " ".join(brodtext.split()),
        }


class ListKalla:
    """En handskriven JSON-lista, till exempel skills som bara finns i ett moln.

    Format: [{"namn": "...", "beskrivning": "...", "version": "", "andrad": ""}]
    """

    def __init__(self, etikett, fil):
        self.etikett = etikett
        self.fil = Path(fil).expanduser()

    def las(self):
        if not self.fil.is_file():
            return [], [f"Listan saknas: {self.fil}"]
        try:
            rader = json.loads(self.fil.read_text(encoding="utf-8-sig"))
            poster = [
                {
                    "namn": rad["namn"],
                    "beskrivning": rad.get("beskrivning", ""),
                    "version": str(rad.get("version", "")),
                    "andrad": str(rad.get("andrad", ""))[:10],
                    "kalla": self.etikett,
                    "sokvag": str(self.fil),
                    "upphov": rad.get("upphov", "egen"),
                    "pekare": False,
                    "innehall": "",
                }
                for rad in rader
            ]
        except (OSError, ValueError, KeyError, TypeError) as fel:
            return [], [f"Kunde inte läsa {self.fil}: {fel!r}"]
        return poster, []


# --- Gränssnitt ---

def bygg_katalog(kallor, omdomen):
    """Returnerar (hela_katalogen, publika_katalogen, varningar).

    En skill är publik bara om omdömet säger "publik": true.
    """
    grupper, varningar = {}, []
    for kalla in kallor:
        poster, nya = kalla.las()
        varningar += nya
        for post in poster:
            grupper.setdefault(_id(post["namn"]), []).append(post)

    bedomningar = omdomen.get("skills", {})
    ordning = {skill_id: plats for plats, skill_id in enumerate(omdomen.get("ordning", []))}

    hela = []
    for skill_id in sorted(grupper, key=lambda i: (ordning.get(i, len(ordning)), i)):
        kopior = grupper[skill_id]
        fulla = [k for k in kopior if not k["pekare"]] or kopior
        huvudkopia = max(fulla, key=lambda k: k["andrad"])
        eget = bedomningar.get(skill_id, {})
        hela.append({
            "id": skill_id,
            "namn": huvudkopia["namn"],
            "beskrivning": eget.get("beskrivning") or huvudkopia["beskrivning"],
            "kallor": sorted({k["kalla"] for k in kopior}),
            "version": huvudkopia["version"],
            "andrad": huvudkopia["andrad"],
            "kategori": eget.get("kategori", ""),
            "upphov": huvudkopia["upphov"],
            "skiljer_sig": len({k["innehall"] for k in fulla if k["innehall"]}) > 1,
            "sokvagar": [k["sokvag"] for k in kopior],
        })

    publika = [
        {falt: kort[falt] for falt in PUBLIKA_FALT}
        for kort in hela
        if bedomningar.get(kort["id"], {}).get("publik") is True
    ]
    return hela, publika, varningar


def kor(mapp):
    """Läser konfiguration och omdömen i mappen och skriver de två katalogerna."""
    mapp = Path(mapp)
    konfiguration = _las_json(mapp / "kallor_privat.json")
    if konfiguration is None:
        raise Stopp("kallor_privat.json saknas. Utgå från kallor.exempel.json.")

    omdomen = _las_json(mapp / "skills_privat.json")
    if omdomen is None:
        if _las_json(mapp / "skills.json"):
            raise Stopp("skills_privat.json saknas men skills.json har kort. Inget skrivet.")
        omdomen = {}

    typer = {"mapp": MappKalla, "lista": ListKalla}
    kallor = [typer[k["typ"]](k["etikett"], _fran(mapp, k["sokvag"])) for k in konfiguration]
    hela, publika, varningar = bygg_katalog(kallor, omdomen)

    _skriv_json(mapp / "katalog_privat.json", hela)
    _skriv_json(mapp / "skills.json", publika)
    return hela, publika, varningar


# --- Internt ---

def _fran(mapp, sokvag):
    sokvag = Path(sokvag).expanduser()
    return sokvag if sokvag.is_absolute() else mapp / sokvag


def _las_json(fil):
    if not fil.is_file():
        return None
    try:
        return json.loads(fil.read_text(encoding="utf-8-sig"))
    except ValueError as fel:
        raise Stopp(f"{fil.name} går inte att tolka ({fel}). Inget skrivet.")


def _skriv_json(fil, data):
    fil.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")


def _las_manifest(fil, varningar):
    """Claude-kontots manifest: datum och upphov per skill."""
    if not fil.is_file():
        return {}
    try:
        data = json.loads(fil.read_text(encoding="utf-8-sig"))
        return {rad["name"]: rad for rad in data["skills"]}
    except (OSError, ValueError, KeyError, TypeError) as fel:
        varningar.append(f"Kunde inte läsa {fil}: {fel!r}")
        return {}


def _dela_frontmatter(text):
    """Liten tolk för frontmatter: enkla värden, blocktext (> och |) och metadata."""
    traff = re.match(r"---\r?\n(.*?)\r?\n---\r?\n?(.*)", text, re.DOTALL)
    if not traff:
        raise ValueError("frontmatter saknas")
    huvud, nyckel = {}, None
    for rad in traff.group(1).splitlines():
        par = re.match(r"\s*([A-Za-z_]+):(?:\s+(.*))?$", rad)
        indragen = rad.startswith((" ", "\t"))
        if nyckel and indragen:
            huvud[nyckel] = f"{huvud[nyckel]} {rad.strip()}".strip()
        elif par:
            namn, varde = par.group(1), (par.group(2) or "").strip()
            nyckel = None
            if varde in (">", "|", ">-", "|-"):
                nyckel, varde = namn, ""
            # Indragna nycklar (under metadata) skriver inte över huvudets egna.
            if not (indragen and namn in ("name", "description")):
                huvud[namn] = _utan_citattecken(varde)
    return huvud, traff.group(2)


def _utan_citattecken(varde):
    if len(varde) > 1 and varde[0] == varde[-1] and varde[0] in "\"'":
        return varde[1:-1].replace('\\"', '"')
    return varde


def _version_i_rubrik(brodtext):
    traff = re.search(r"^#\s.*?\bversion\s+([\d.]*\d)", brodtext, re.MULTILINE | re.IGNORECASE)
    return traff.group(1) if traff else ""


def _git_datum(fil):
    try:
        svar = subprocess.run(
            ["git", "log", "-1", "--format=%cs", "--", fil.name],
            cwd=fil.parent, capture_output=True, text=True, timeout=10,
        )
    except (OSError, subprocess.TimeoutExpired):
        return ""
    return svar.stdout.strip() if svar.returncode == 0 else ""


def _id(namn):
    return re.sub(r"[^a-z0-9åäö_]+", "-", namn.lower()).strip("-")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        hela, publika, varningar = kor(Path(__file__).parent)
    except Stopp as fel:
        sys.exit(f"STOPP: {fel}")
    for varning in varningar:
        print(f"VARNING: {varning}")
    skiljer = [k["id"] for k in hela if k["skiljer_sig"]]
    print(f"{len(hela)} skills i katalogen, {len(publika)} publika.")
    if skiljer:
        print(f"Kopior som skiljer sig åt ({len(skiljer)}): {', '.join(skiljer)}")
