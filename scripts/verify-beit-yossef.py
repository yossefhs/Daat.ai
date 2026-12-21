#!/usr/bin/env python3
"""verify-beit-yossef.py — porte de source du parcours /beit-yossef.

  python3 scripts/verify-beit-yossef.py            # tous les simanim de beit-yossef/, Sefaria re-téléchargé
  python3 scripts/verify-beit-yossef.py 242 --cache # un siman, contre le cache de sefaria-extrait.py

Elle RE-TÉLÉCHARGE le Beit Yossef, le Tour et le Choul'han Aroukh du siman et confronte les pages PRODUITES
(pas le contenu de data/) — dans les trois langues :
  1. chaque bloc source (.by-source : Beit Yossef et Tour) est le segment de Sefaria, À L'IDENTIQUE, caractère
     pour caractère après le nettoyage de sefaria-extrait.py ;
  2. les passages du Beit Yossef sont TOUS là, dans l'ordre : autant de blocs que Sefaria sert de segments ;
  3. chaque extrait (.by-extrait, et chaque citation .by-hb de la prose) est une sous-chaîne CONTINUE de la
     source, au squelette consonantique : ni mot changé, ni trou recollé ;
  4. parité : les trois langues portent exactement les mêmes textes hébreux source, dans le même ordre ;
  5. le fichier finit par </html>, canonical == og:url, aucun guillemet ASCII dans un mot hébreu.
Code 0 : tout est conforme. Code 1 : un défaut. Code 3 : la source n'a pas pu être lue (rien n'est certifié).
Ce que la porte ne juge pas : la justesse des traductions et des explications — c'est la relecture du Rav.
"""
import glob
import html
import importlib.util
import os
import re
import sys
import tempfile

ICI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(ICI)
_spec = importlib.util.spec_from_file_location('sefaria_extrait', os.path.join(ICI, 'sefaria-extrait.py'))
SE = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(SE)

DOSSIER = os.path.join(ROOT, 'beit-yossef')
SUFFIXES = ('', '-he', '-en')
RE_BLOC = re.compile(r'<(div|td)\b([^>]*\bclass="[^"]*\bby-(source|extrait)\b[^"]*"[^>]*)>(.*?)</\1>', re.S)
RE_HB = re.compile(r'<span class="by-hb"[^>]*>(.*?)</span>', re.S)
ATTR = lambda s, a: (re.search(r'\b%s="([^"]*)"' % a, s) or [None, None])[1]  # noqa: E731


def sq(s):
    return SE.squelette(s)[0]


def examiner(siman, cache):
    fautes = []
    try:
        src = {o: [SE.nettoyer(x) for x in SE.segments(o, siman, cache=cache)[2]] for o in ('BY', 'TUR', 'SA')}
    except SystemExit as e:
        print('SOURCE NON LUE pour le siman %s : %s' % (siman, e))
        return None
    tout = ' | '.join(sq(x) for o in src for x in src[o])
    reference = None
    for suf in SUFFIXES:
        nom = 'siman-%s%s.html' % (siman, suf)
        ch = os.path.join(DOSSIER, nom)
        if not os.path.exists(ch):
            fautes.append('%s : fichier absent' % nom)
            continue
        page = open(ch, encoding='utf-8').read()
        if not page.rstrip().endswith('</html>'):
            fautes.append('%s : ne finit pas par </html>' % nom)
        can = re.search(r'<link rel="canonical" href="([^"]+)"', page)
        og = re.search(r'<meta property="og:url" content="([^"]+)"', page)
        if not can or not og or can.group(1) != og.group(1):
            fautes.append('%s : canonical ≠ og:url' % nom)
        if re.search(r'[א-ת]["\'][א-ת]', re.sub(r'<[^>]+>', ' ', page)):
            fautes.append('%s : guillemet ou apostrophe ASCII dans un mot hébreu' % nom)
        hebreux, vus_by = [], []
        for m in RE_BLOC.finditer(page):
            attrs, genre, corps = m.group(2), m.group(3), html.unescape(m.group(4)).strip()
            o, seg = ATTR(attrs, 'data-ouvrage'), int(ATTR(attrs, 'data-seg') or 0)
            hebreux.append((genre, o, seg, corps))
            if o not in src or not 1 <= seg <= len(src[o]):
                fautes.append('%s : bloc %s %s:%s sans source' % (nom, o, siman, seg))
                continue
            if genre == 'source':
                if corps != src[o][seg - 1]:
                    fautes.append('%s : %s %s:%s DIFFÈRE de Sefaria (%d caractères contre %d)' % (
                        nom, o, siman, seg, len(corps), len(src[o][seg - 1])))
                if o == 'BY':
                    vus_by.append(seg)
            elif sq(corps) not in sq(src[o][seg - 1]):
                fautes.append('%s : extrait de %s %s:%s absent de la source : « %s… »' % (nom, o, siman, seg, corps[:50]))
        if vus_by != list(range(1, len(src['BY']) + 1)):
            fautes.append('%s : passages du Beit Yossef %s ; Sefaria sert %d segments' % (nom, vus_by, len(src['BY'])))
        for m in RE_HB.finditer(page):
            c = html.unescape(m.group(1))
            hebreux.append(('hb', None, 0, c))
            if not any(sq(c) in sq(x) for o in src for x in src[o]):
                fautes.append('%s : citation absente des sources du siman : « %s »' % (nom, c[:60]))
        if reference is None:
            reference = hebreux
        elif hebreux != reference:
            fautes.append('%s : les textes hébreux source ne sont pas ceux de la page française (%d contre %d)' % (
                nom, len(hebreux), len(reference)))
        print('  %-22s %2d blocs source/extraits, %2d citations' % (
            nom, sum(1 for h in hebreux if h[0] != 'hb'), sum(1 for h in hebreux if h[0] == 'hb')))
    del tout
    return fautes


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    simanim = [int(a) for a in args] or sorted({int(re.search(r'siman-(\d+)', f).group(1))
                                                 for f in glob.glob(os.path.join(DOSSIER, 'siman-*.html'))})
    if '--cache' in sys.argv:
        cache, tmp = SE.CACHE_DEFAUT, None
    else:
        tmp = tempfile.TemporaryDirectory()
        cache = tmp.name
    code = 0
    for n in simanim:
        print('Beit Yossef, Ora\'h \'Haïm %d' % n)
        f = examiner(n, cache)
        if f is None:
            code = 3
            continue
        for x in f:
            print('  DÉFAUT :', x)
        if f and code == 0:
            code = 1
        if not f:
            print('  CONFORME')
    print('RÉSULTAT : %s' % {0: 'tout est conforme', 1: 'des défauts restent', 3: 'source non lue — rien n\'est certifié'}[code])
    sys.exit(code)


if __name__ == '__main__':
    main()
