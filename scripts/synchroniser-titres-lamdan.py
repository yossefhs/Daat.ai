#!/usr/bin/env python3
"""Synchronise les titres relus et le sommaire FR/EN sans toucher au corps hébreu."""
import argparse
from html import escape, unescape
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
HEADING = re.compile(r'(<h([23])\b[^>]*\bid="([^"]+)"[^>]*>)(.*?)(</h\2>)', re.S)
TOC = re.compile(r'(<div class="index-box")(?: lang="[a-z]+")?(?: dir="(?:rtl|ltr)")?(>)\s*<ol>.*?</ol>(\s*</div>)', re.S)
NOTICE = re.compile(r'\n<p data-lamdan-lang="(?:fr|en)"[^>]*>[^<]*</p>')
DIRECTION = re.compile(r'\s(?:lang|dir)="[^"]+"')
NOTICES = {"fr": "L’étude Lamdan de cette page est en hébreu. Les titres et le sommaire sont en français.",
           "en": "The Lamdan study on this page is in Hebrew. The headings and contents are in English."}


def sync(html, translations, lang):
    seen = set()
    numbered = []

    def heading(m):
        key = m[3]
        if key not in translations:
            return m[0]
        if key in seen:
            raise ValueError(f"Titre répété : {key}")
        seen.add(key)
        record = translations[key]
        if unescape(m[4]) not in (record["he"], record[lang]):
            raise ValueError(f"Le titre à relire a changé : {key}")
        title = record[lang]
        if m[2] == "2" and re.match(r"^\d+\. ", title):
            numbered.append((key, re.sub(r"^\d+\. ", "", title)))
        return DIRECTION.sub("", m[1][:-1]) + f' lang="{lang}" dir="ltr">' + escape(title, quote=False) + m[5]

    result = HEADING.sub(heading, html)
    if seen != set(translations) or len(numbered) != 10:
        raise ValueError("Structure Lamdan changée : relire avant synchronisation.")
    toc = "\n<ol>\n" + "".join(
        f'  <li><a class="intra-ref" href="#{escape(key)}">{escape(title)}</a></li>\n'
        for key, title in numbered) + "</ol>"
    result, count = TOC.subn(lambda m: m[1] + f' lang="{lang}" dir="ltr"' + m[2] + toc + m[3], result)
    if count != 1 or result.count("<main>") != 1:
        raise ValueError("Sommaire ou zone principale Lamdan introuvable.")
    result = NOTICE.sub("", result)
    notice = f'\n<p data-lamdan-lang="{lang}" lang="{lang}" dir="ltr">{NOTICES[lang]}</p>'
    return result.replace("<main>", "<main>" + notice, 1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    data = json.loads((ROOT / "data/lamdan-titres-localises.json").read_text(encoding="utf-8"))
    changes = []
    for n, mapping in data.items():
        for lang, suffix in [("fr", ""), ("en", "-en")]:
            path = ROOT / f"sources/shabbat/siman-{n}/niveau-2-lamdan{suffix}.html"
            current = path.read_text(encoding="utf-8")
            updated = sync(current, mapping, lang)
            if current != updated:
                changes.append((path, updated))
    for path, updated in changes:
        if args.write:
            path.write_text(updated, encoding="utf-8")
        print(path.relative_to(ROOT))
    return int(bool(changes) and not args.write)


if __name__ == "__main__":
    raise SystemExit(main())
