#!/usr/bin/env python3
"""Garde-fou des corrections SEO : le diff ne touche-t-il QUE des balises SEO de l'entête ?

Usage, depuis le dépôt corrigé (Daat.ai ou rav-abichid-platform) :
    python3 /home/claude/audit/verifier-diff-seo.py [REF]      # REF par défaut : origin/main

Pour chaque fichier .html modifié, on retire des deux versions (avant / après) tout ce qui
est une balise SEO admise, puis on compare ce qui reste : ce reste doit être IDENTIQUE,
octet pour octet. Sinon la correction a touché autre chose (le corps de la page, le texte
d'étude, une citation) et ne doit pas être publiée.

Balises admises : <title>, <meta name="description|robots|twitter:*">, <meta property="og:*">,
<link rel="canonical|alternate">, <script type="application/ld+json">, et l'attribut
lang / dir de <html>. Fichiers non HTML admis : vercel.json, sitemap*.xml, robots.txt,
et les sources de génération listées dans SOURCES_ADMISES (à confirmer au cas par cas).

Sortie 0 : diff conforme. Sortie 1 : au moins un fichier sort du périmètre (liste imprimée).
"""
import re
import subprocess
import sys

REF = sys.argv[1] if len(sys.argv) > 1 else "origin/main"
NON_HTML_ADMIS = re.compile(r"(^|/)(vercel\.json|robots\.txt|sitemap[^/]*\.xml)$")
SOURCES_ADMISES = re.compile(r"^(scripts/generate-siman\.js|app/.*(metadata|layout|sitemap|robots|opengraph)[^/]*\.(ts|tsx))$")

SEO = [
    r"<title[^>]*>[\s\S]*?</title>",
    r"<meta\s[^>]*(name|property)=[\"'](description|robots|og:[^\"']+|twitter:[^\"']+)[\"'][^>]*>",
    r"<link\s[^>]*rel=[\"'](canonical|alternate)[\"'][^>]*>",
    r"<script[^>]*application/ld\+json[^>]*>[\s\S]*?</script>",
]


def squelette(html: str) -> str:
    for motif in SEO:
        html = re.sub(motif, "", html, flags=re.I)
    html = re.sub(r"(<html\b[^>]*?)\s+(lang|dir)=[\"'][^\"']*[\"']", r"\1", html, flags=re.I)
    html = re.sub(r"(<html\b[^>]*?)\s+(lang|dir)=[\"'][^\"']*[\"']", r"\1", html, flags=re.I)
    return re.sub(r"\s+", " ", html).strip()


def show(ref: str, path: str) -> str:
    r = subprocess.run(["git", "show", f"{ref}:{path}"], capture_output=True)
    return r.stdout.decode("utf-8", "replace") if r.returncode == 0 else ""


def main() -> int:
    noms = subprocess.run(["git", "diff", "--name-only", REF], capture_output=True, text=True, check=True).stdout.split()
    hors, html_ok, autres_ok = [], 0, 0
    for p in noms:
        if p.endswith(".html"):
            avant = show(REF, p)
            try:
                apres = open(p, encoding="utf-8").read()
            except FileNotFoundError:
                hors.append(f"{p} : fichier supprimé")
                continue
            if not avant:
                hors.append(f"{p} : fichier nouveau")
            elif squelette(avant) != squelette(apres):
                hors.append(f"{p} : modification hors des balises SEO")
            else:
                html_ok += 1
        elif NON_HTML_ADMIS.search(p) or SOURCES_ADMISES.search(p):
            autres_ok += 1
        else:
            hors.append(f"{p} : fichier hors périmètre SEO")
    print(f"Diff SEO contre {REF} : {len(noms)} fichiers · {html_ok} HTML conformes · {autres_ok} config/sources admises")
    if hors:
        print(f"\n❌ {len(hors)} fichier(s) hors périmètre — NE PAS PUBLIER :")
        for h in hors[:60]:
            print("  ·", h)
        if len(hors) > 60:
            print(f"  · … et {len(hors) - 60} autres")
        return 1
    print("✅ Seules des balises SEO de l'entête ont changé.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
