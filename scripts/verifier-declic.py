#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Le pilote « DAAT : le déclic » cite-t-il ses sources mot pour mot ?

Confronte l'hébreu de declic/oh-253/ aux textes de Sefaria, et NON au fichier
lui-même : un contrôle qui compare data-253.js à data-253.js sort vert sur un
texte inventé. Les textes de référence sont gardés dans audit/declic-253-sources/
(dossier exclu du déploiement) pour que le contrôle tourne hors ligne.

    python3 scripts/verifier-declic.py              # compare au cache
    python3 scripts/verifier-declic.py --rafraichir # re-télécharge d'abord Sefaria
    python3 scripts/verifier-declic.py --lignes     # détaille chaque passage

Ce qui est contrôlé :
  A. les champs de texte source de data-253.js (segments, mots, séif complet,
     phrase inédite, contrastes, citations de la Michna Beroura, glossaire) ;
  B. que les 7 mouvements du « séif complet », mis bout à bout, redonnent tout
     Ora'h Haïm 253:1 (רנ״ג), sans trou ni ajout ;
  C. tout passage hébreu placé entre guillemets (« », “ ”) dans data-253.js,
     schemas-253.js et app.js : les guillemets sont réservés au mot pour mot.

Le nikoud est retiré avant comparaison (il est ajouté pour l'étude, l'édition de
Lemberg n'en porte pas) ; une coupe signalée par « … » découpe le passage en
segments contrôlés un par un.

Ce que ce contrôle NE dit PAS : que les traductions, le nikoud ajouté, les gloses
mot à mot, le décodage des abréviations ou les résumés sont justes. Cela reste à
la relecture rabbinique. Sortie 0 si tout est retrouvé, 1 sinon.
"""
import html
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.request

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PILOTE = os.path.join(RACINE, "declic", "oh-253")
CACHE = os.path.join(RACINE, "audit", "declic-253-sources")

LEMBERG = "Maginei_Eretz:_Shulchan_Aruch_Orach_Chaim,_Lemberg,_1893"
# clé -> (nom affiché, référence Sefaria, version hébraïque imposée ou None)
SOURCES = {
    "oh-253-1": ("Ora'h Haïm 253:1", "Shulchan_Arukh,_Orach_Chayim.253.1", LEMBERG),
    "mb-253": ("Michna Beroura 253", "Mishnah_Berurah.253", None),
    "oh-254-2": ("Ora'h Haïm 254:2", "Shulchan_Arukh,_Orach_Chayim.254.2", LEMBERG),
    # Wikisource (CC-BY-SA) et non William Davidson (CC-BY-NC) : ce cache vit dans un dépôt public.
    "chabbat-18b": ("Chabbat 18b", "Shabbat.18b", "Wikisource_Talmud_Bavli"),
}
# Sources où un champ « texte du séif » a le droit de se trouver.
SEIF_OU_MB = ("oh-253-1", "mb-253")

# Paroles rapportées (ce que dirait un camarade d'étude), entre guillemets sans
# être une citation. Liste fermée : toute nouvelle occurrence fait échouer le contrôle.
PAROLES_RAPPORTEES = {
    "ברגע שהתבשיל מבושל לגמרי אין שום חשש לדעה הראשונה",
}

HEBREU = re.compile(r"[\u05d0-\u05ea]")
LATIN = re.compile(r"[A-Za-zÀ-ÿ]")
CHAMP_SOURCE = re.compile(
    r"(\.hePlain$|\.plain$|\.voc$|\.movements\[\d+\]\.he$|\.reasonHe$|\.quoteHe$|\.aHe$|\.bHe$"
    r"|\.segments\[\d+\]\.he$|\.heVocalized$|\.glossary\[\d+\]\.term$|\.abbr$)"
)


def normaliser(s):
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    s = re.sub(r"[\u0591-\u05C7]", "", s)  # nikoud et téamim
    s = s.replace('"', "״").replace("'", "׳").replace("\u05be", " ")
    s = re.sub(r"[.,:;!?()\[\]…·–—\-«»“”]", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def aplatir(x):
    return " ".join(aplatir(i) for i in x) if isinstance(x, list) else (x or "")


def rafraichir():
    os.makedirs(CACHE, exist_ok=True)
    for cle, (nom, ref, version) in SOURCES.items():
        url = f"https://www.sefaria.org/api/texts/{ref}?context=0&commentary=0"
        if version:
            url += f"&vhe={version}"
        req = urllib.request.Request(url, headers={
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
                          "(KHTML, like Gecko) Chrome/126.0 Safari/537.36",
            "Accept": "application/json",
        })
        with urllib.request.urlopen(req, timeout=40) as rep:
            d = json.loads(rep.read().decode("utf-8"))
        garde = {k: d.get(k) for k in ("ref", "heRef", "he", "heVersionTitle", "heLicense")}
        garde["adresse"] = url
        with open(os.path.join(CACHE, cle + ".json"), "w", encoding="utf-8") as f:
            json.dump(garde, f, ensure_ascii=False, indent=1)
        print(f"  téléchargé : {nom} — {garde['heVersionTitle']}")


def charger_references():
    refs, editions = {}, {}
    for cle, (nom, _ref, _v) in SOURCES.items():
        chemin = os.path.join(CACHE, cle + ".json")
        if not os.path.exists(chemin):
            sys.exit(f"Référence absente : {chemin}\nLancer : python3 scripts/verifier-declic.py --rafraichir")
        d = json.load(open(chemin, encoding="utf-8"))
        refs[cle] = normaliser(aplatir(d["he"]))
        editions[cle] = f"{nom} — {d.get('heVersionTitle')} ({d.get('heLicense')})"
    return refs, editions


def charger_donnees():
    node = os.environ.get("NODE") or next(
        (p for p in ("/opt/homebrew/opt/node@22/bin/node", shutil.which("node")) if p and os.path.exists(p)), None)
    if not node:
        sys.exit("node introuvable (définir la variable NODE)")
    code = ("global.window={};require(process.argv[1]);"
            "process.stdout.write(JSON.stringify(window.DAAT_253));")
    sortie = subprocess.run([node, "-e", code, os.path.join(PILOTE, "data-253.js")],
                            capture_output=True, text=True, encoding="utf-8")
    if sortie.returncode:
        sys.exit("data-253.js illisible :\n" + sortie.stderr[:400])
    return json.loads(sortie.stdout)


def feuilles(o, chemin=""):
    if isinstance(o, dict):
        for k, v in o.items():
            yield from feuilles(v, f"{chemin}.{k}")
    elif isinstance(o, list):
        for i, v in enumerate(o):
            yield from feuilles(v, f"{chemin}[{i}]")
    elif isinstance(o, str) and HEBREU.search(o):
        yield chemin, o


def ou_trouve(n, refs, parmi=None):
    n = re.sub(r"^(ז|לז|לח)\s", "", n)  # numéro de ס״ק en tête d'une citation de la Michna Beroura
    # Mots ENTIERS : « מאכל » ne doit pas passer parce que la source écrit « כמאכל ».
    return [c for c in (parmi or refs) if f" {n} " in f" {refs[c]} "]


PREFIXES = "ובכלמשהד"


def lemme(n, refs):
    """Entrée de glossaire donnée sans sa particule : « מאכל בן דרוסאי » pour « כמאכל בן דרוסאי »."""
    for c, texte in refs.items():
        m = re.search(rf"(?<![\u05d0-\u05ea])([{PREFIXES}]){re.escape(n)}(?![\u05d0-\u05ea])", texte)
        if m:
            return c, m.group(0)
    return None


def segments(passage):
    return [x for x in re.split(r"…|\.\.\.", passage) if HEBREU.search(x)]


def citations_entre_guillemets(texte):
    for m in re.finditer(r"«\s*([^«»]*?)\s*»|“\s*([^“”]*?)\s*”", texte):
        q = m.group(1) if m.group(1) is not None else m.group(2)
        if q and HEBREU.search(q) and not LATIN.search(q) and "${" not in q:
            yield q


def main():
    lignes = "--lignes" in sys.argv
    if "--rafraichir" in sys.argv:
        print("Téléchargement des références sur Sefaria…")
        rafraichir()
    refs, editions = charger_references()
    D = charger_donnees()
    print("Références :")
    for e in editions.values():
        print("  ·", e)
    ecarts = []

    # A. champs de texte source
    ok, lemmes = 0, []
    for chemin, s in feuilles(D):
        if not CHAMP_SOURCE.search(chemin):
            continue
        glossaire = ".glossary[" in chemin
        for part in segments(s):
            n = normaliser(part)
            hit = ou_trouve(n, refs, None if glossaire else SEIF_OU_MB)
            if hit:
                ok += 1
                if lignes:
                    print(f"  ✓ {chemin} [{SOURCES[hit[0]][0]}] {part.strip()[:70]}")
            elif glossaire and lemme(n, refs):
                # Une entrée de glossaire est un mot-vedette : la particule peut manquer, on le dit.
                c, forme = lemme(n, refs)
                lemmes.append(f"{part.strip()} — la source écrit « {forme} » [{SOURCES[c][0]}]")
            else:
                ecarts.append(("champ source", chemin, part.strip()))
    print(f"\nA. Champs de texte source : {ok} retrouvés mot pour mot"
          + (f" ; {len(lemmes)} entrée(s) de glossaire données sans leur particule :" if lemmes else ""))
    for x in lemmes:
        print("     ·", x)

    # B. le séif complet est-il complet ?
    bout_a_bout = normaliser(" ".join(m["he"] for m in D["fullSeif"]["movements"]))
    seif = refs["oh-253-1"]
    # L'édition de Lemberg place le chapeau du siman (« דיני כירה … ובו ה סעיפים ») en tête du
    # séif 1 : ce n'est pas le texte du séif, on l'écarte et on le dit.
    mots = seif.split()
    if "סעיפים" in mots[:20] and not bout_a_bout.startswith(" ".join(mots[:4])):
        k = mots.index("סעיפים") + 1
        print(f"   (chapeau du siman écarté de la comparaison : « {' '.join(mots[:k])} »)")
        seif = " ".join(mots[k:])
    if bout_a_bout == seif:
        print(f"B. Séif complet : les {len(D['fullSeif']['movements'])} mouvements redonnent tout Ora'h Haïm 253:1 "
              f"({len(seif.split())} mots), sans trou ni ajout")
    else:
        a, b = bout_a_bout.split(), seif.split()
        i = next((k for k in range(min(len(a), len(b))) if a[k] != b[k]), min(len(a), len(b)))
        ecarts.append(("séif complet", ".fullSeif.movements",
                       f"{len(a)} mots contre {len(b)} dans Sefaria ; premier écart au mot {i + 1} : "
                       f"pilote « {' '.join(a[i:i + 6])} » / Sefaria « {' '.join(b[i:i + 6])} »"))
        print("B. Séif complet : ÉCART (voir plus bas)")

    # C. guillemets = mot pour mot, dans les trois fichiers
    okq, vues, rapportees, mixtes = 0, set(), set(), 0
    textes = [(chemin, s) for chemin, s in feuilles(D)]
    for nom in ("schemas-253.js", "app.js"):
        with open(os.path.join(PILOTE, nom), encoding="utf-8") as f:
            for i, ligne in enumerate(f, 1):
                if HEBREU.search(ligne):
                    textes.append((f"{nom}:{i}", ligne))
    for chemin, s in textes:
        for q in citations_entre_guillemets(s):
            for part in segments(q):
                n = normaliser(part)
                if not n:
                    continue
                if n in PAROLES_RAPPORTEES:
                    rapportees.add(n)
                    continue
                hit = ou_trouve(n, refs)
                if hit:
                    okq += 1
                    if lignes and (n, hit[0]) not in vues:
                        vues.add((n, hit[0]))
                        print(f"  ✓ « {part.strip()[:60]} » [{SOURCES[hit[0]][0]}]")
                else:
                    ecarts.append(("guillemets", chemin, q.strip()))
    print(f"C. Passages hébreux entre guillemets : {okq} retrouvés mot pour mot"
          f" ; {len(rapportees)} parole(s) rapportée(s) admise(s) par la liste fermée")
    for perime in sorted(PAROLES_RAPPORTEES - rapportees):
        ecarts.append(("liste fermée périmée", "PAROLES_RAPPORTEES", perime))

    if ecarts:
        print(f"\n✗ {len(ecarts)} écart(s) :")
        for nature, chemin, texte in ecarts:
            print(f"  [{nature}] {chemin}\n      {texte[:240]}")
        print("\nUn passage entre guillemets doit exister mot pour mot dans une source en cache ; "
              "sinon retirer les guillemets ou corriger le texte.")
        return 1
    print("\n✓ Aucun écart. Rappel : ce contrôle ne valide ni traductions, ni nikoud, ni gloses "
          "(relecture rabbinique en attente).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
