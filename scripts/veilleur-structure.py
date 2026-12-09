#!/usr/bin/env python3
"""Contrôles en lecture seule : titres FR/EN et présence du texte primaire.
Pas de réseau, de modèle, ni de dépôt de signalements. Les écarts de source
signalent une comparaison à faire, pas l'absence certaine d'un séif.
"""
import argparse
from collections import Counter
from html import unescape
import json
from pathlib import Path
import re
import unicodedata

ROOT = Path(__file__).resolve().parent.parent
BOOKS = {"shabbat": "Orach_Chayim", "orah-haim": "Orach_Chayim",
         "yoreh-deah": "Yoreh_De'ah"}
HEAD = re.compile(r"<h([23])\b[^>]*>(.*?)</h\1>", re.I | re.S)
BLOCK = re.compile(r'<(blockquote|div|p)\b[^>]*\bclass=["\'][^"\']*\b(?:text-source|sacred-text)\b[^"\']*["\'][^>]*>(.*?)</\1>', re.I | re.S)
TAG = re.compile(r"<[^>]+>")
EDITIONS = re.compile(r"<(small|sup)\b[^>]*>.*?</\1>", re.I | re.S)
SUFFIX = re.compile(r"-(en|he)$")
BASE = re.compile(r"niveau-1-base(?:-(?:en|he))?\.html$")
INTRO = re.compile(r"^.{0,180}?\bובו\s+[^ :]{1,12}\s+סעיפ(?:ים|ין)?(?:\s+(?:אחד|אחת))?[ :]+")
ABBREVIATIONS = {
    "הגולל ס״ת": "הגולל ספר תורה", "נר של ב״ה": "נר של בית הכנסת", "א״א הזמירות": "אין אומרים הזמירות",
    "בט׳ באב": "בתשעה באב", "וע״ל סי׳": "ועיין לעיל סימן",
}
HEBREW = re.compile("[א-ת]")
LATIN_WORD = re.compile("[A-Za-zÀ-ÖØ-öø-ÿ]{3,}")


def plain(text):
    return " ".join(unescape(TAG.sub(" ", text)).split())


def headings(html):
    return [plain(m[2]) for m in HEAD.finditer(html)]


def foreign_headings(html):
    titles = headings(html)
    foreign = [t for t in titles if len(HEBREW.findall(t)) >= 6 and not LATIN_WORD.search(t)]
    return (len(titles), foreign if len(foreign) >= 5 and len(foreign) / len(titles) >= .65 else [])


def consonants(text):
    return "".join(HEBREW.findall(unicodedata.normalize("NFKD", text)))


def sample(text, first=False):
    # Garder la glose Rama, ignorer notes éditoriales et préambule du siman.
    text = plain(EDITIONS.sub(" ", text))
    if first:
        # Supprimer le nikoud avant de reconnaître l'en-tête.
        text = "".join(c for c in unicodedata.normalize("NFKD", text) if not unicodedata.combining(c))
        text = INTRO.sub("", text, count=1)
    # Des graphies brèves récurrentes, toujours comparées comme texte entier.
    text = "".join(c for c in unicodedata.normalize("NFKD", text) if not unicodedata.combining(c))
    text = re.sub(r'(?<=[א-ת])"(?=[א-ת])', "״", text)
    text = re.sub(r"(?<=[א-ת])'", "׳", text)
    for short, long in ABBREVIATIONS.items():
        text = re.sub(r"(?<![א-ת])" + re.escape(short) + r"(?![א-ת])", long, text)
    return consonants(text)


def words_without_matres(text):
    return text.translate(str.maketrans("", "", "יו"))


def detect_seifim(html, source):
    blocks = [(sample(m[2]), sample(m[2].split("<br", 1)[0])) for m in BLOCK.finditer(html)]
    # La version sans notes et la version avec notes sont deux témoins.
    full = [x for pair in blocks for x in pair if x] + [
        consonants(plain(m[2])) for m in BLOCK.finditer(html)]
    relaxed = [words_without_matres(b) for b in full]
    keys = [sample(txt, first=i == 1) for i, txt in enumerate(source, 1)]
    multiplicity = Counter(map(words_without_matres, keys))
    out = []
    for i, key in enumerate(keys, 1):
        if not key:
            out.append((i, "source_vide"))
            continue
        if any(key in b for b in full):
            continue
        # Sur un texte très court, ni numéro, ni début partiel ne font preuve.
        # Sur le reste, une graphie pleine ou défective n'est pas une omission.
        short = len(key) < 25
        alt = words_without_matres(key)
        if ((not short or (len(alt) >= 8 and multiplicity[alt] == 1))
                and alt and any(alt in b for b in relaxed)):
            continue
        # Un extrait reconnaissable est différent d'un texte non retrouvé.
        if not short and any(alt[:18] in b or alt[-18:] in b for b in relaxed):
            out.append((i, "extrait_ou_variante"))
        else:
            out.append((i, "seif_court_non_retrouve" if short else "texte_non_retrouve"))
    return out


def load_sources(root, reference_dir=None):
    known = {}
    for book in set(BOOKS.values()):
        for path in sorted((root / "scripts/.cache-sefaria-alignement").glob(f"Shulchan_Arukh_{book}-*.json")):
            n = path.stem.rsplit("-", 1)[-1]
            if n.isdigit():
                values = json.loads(path.read_text())
                if isinstance(values, list) and any(isinstance(v, str) and v.strip() for v in values):
                    known[book, int(n)] = values
    # Les éditions complètes conservent les notes comme balises, donc le texte
    # court n'est pas perdu dans un compteur ou un fragment de longueur minimale.
    reference = root / "data/reference/choulhan-aroukh-oh-242-365.json"
    if reference.exists():
        for n, values in json.loads(reference.read_text())["simanim"].items():
            if values and all(isinstance(v, str) for v in values):
                known["Orach_Chayim", int(n)] = values
    if reference_dir:
        for book in sorted(set(BOOKS.values())):
            path = reference_dir / f"{book}.json"
            if not path.exists():
                continue
            export = json.loads(path.read_text(encoding="utf-8"))
            if export.get("title") != f"Shulchan Arukh, {book.replace('_', ' ')}" or export.get("language") != "he":
                raise ValueError(f"Export de référence inattendu : {path}")
            for n, values in enumerate(export["text"], 1):
                if values and isinstance(values, list) and all(isinstance(v, str) for v in values):
                    known[book, n] = values
    return known


def audit(root, reference_dir=None):
    sources = load_sources(root, reference_dir)
    stats, findings, unavailable = Counter(), [], set()
    for path in sorted((root / "sources").glob("*/siman-*/*.html")):
        rel = path.relative_to(root)
        section, num = rel.parts[1], rel.parts[2].removeprefix("siman-")
        if section not in BOOKS or not num.isdigit():
            continue
        i = int(num)
        lang = SUFFIX.search(path.stem)
        lang = lang.group(1) if lang else "fr"
        html = path.read_text(encoding="utf-8")
        stats["pages_inventoriees"] += 1
        where = dict(page=rel.as_posix(), section=section, siman=i, langue=lang)
        if lang != "he":
            count, foreign = foreign_headings(html)
            stats["pages_titres"] += 1
            if foreign:
                findings.append(dict(where, type="titres_hebreux_majoritaires", titres=count, titres_hebreux=foreign))
        if BASE.fullmatch(path.name):
            stats["pages_base"] += 1
            source = sources.get((BOOKS[section], i))
            if not source:
                unavailable.add(f"{section}/{i}")
                stats["pages_base_sans_reference"] += 1
            else:
                stats["pages_base_comparees"] += 1
                stats["seifim_comparaisons"] += len(source)
                findings.extend(dict(where, type=kind, seif=n) for n, kind in detect_seifim(html, source))
    short = sorted({(f["section"], f["siman"], f["seif"]) for f in findings
                    if f["type"] == "seif_court_non_retrouve"})
    return {"priorite_seifim_courts": [dict(section=s, siman=n, seif=i) for s, n, i in short],
            "mesures": dict(stats), "signaux": dict(Counter(f["type"] for f in findings)),
            "references_indisponibles": sorted(unavailable), "candidats": findings}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", action="store_true", help="rapport détaillé sur stdout")
    parser.add_argument("--reference-dir", type=Path, help="exports Sefaria hébreux, une copie par ouvrage")
    args = parser.parse_args()
    report = audit(ROOT, args.reference_dir)
    if not args.json:
        report = {k: v for k, v in report.items() if k not in {"candidats", "references_indisponibles"}}
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
