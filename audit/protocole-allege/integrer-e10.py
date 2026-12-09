#!/usr/bin/env python3
"""Intègre 402-405 au catalogue et aux données (dépôt principal), dans la section « Hilkhot Te'houmin » (396-401 publiés).

Chaque remplacement est compté ; arrêt avant toute écriture si un compte diffère.
  1. data/simanim/siman-N.json sur le gabarit du 401, niveaux lus sur l'index du siman ;
  2. cartes 402-405 après la carte du 401 ; entête « 396 à 405 », « 10 simanim », « 162 des 164 » ;
  3. compteur de l'accueil 549 → 553 ; siman-nav (liste et commentaire) ; llms.txt (entrées après le 401).
"""
import json, re, pathlib, os
R = pathlib.Path(os.environ.get('RACINE', '/home/user/Daat.ai'))
NUM_HE = {402: 'ת״ב', 403: 'ת״ג', 404: 'ת״ד', 405: 'ת״ה'}


def lire(p): return (R / p).read_text()


def hero(n, suf):
    return re.search(r'<p class="daat-hero-subtitle">(.*?)</p>', lire(f'sources/shabbat/siman-{n}/index{suf}.html')).group(1)


def phrases(n, suf):
    h = hero(n, suf); k = h.index('. ')
    comptes, reste = h[:k], h[k + 2:]
    return comptes, re.search(r'^(.*?[?.])(\s|$)', reste).group(1)


def titre(n, suf):
    x = re.search(r'<title>(.*?) \| ', lire(f'sources/shabbat/siman-{n}/index{suf}.html')).group(1)
    return x.split(' — ', 1)[1]


DESC = {n: {lang: phrases(n, suf)[1] for suf, lang in (('', 'fr'), ('-he', 'he'), ('-en', 'en'))} for n in NUM_HE}
SUBTITLE = {n: phrases(n, '')[1].rstrip('.') + ' — ' + phrases(n, '')[0] for n in NUM_HE}
ecrits = {}

# 1. données
gabarit = json.loads(lire('data/simanim/siman-401.json'))
for n in NUM_HE:
    idx = lire(f'sources/shabbat/siman-{n}/index.html')
    d = json.loads(json.dumps(gabarit))
    d['number'] = n; d['numberHe'] = NUM_HE[n]
    d['titleHe'] = titre(n, '-he'); d['titleFr'] = titre(n, '')
    d['subtitle'] = SUBTITLE[n]
    d['description'] = re.search(r'<meta name="description" content="([^"]*)"', idx).group(1).replace('&#39;', "'")
    d['keywords'] = re.search(r'<meta name="keywords" content="([^"]*)"', idx).group(1)
    descs = re.findall(r'<p style="color: var\(--daat-text-mid\); margin-bottom: 16px;">(.*?)</p>', idx)
    assert len(descs) == 4, (n, len(descs))
    for lv, ds in zip(d['levels'], descs):
        lv['desc'] = ds
    ecrits[f'data/simanim/siman-{n}.json'] = json.dumps(d, ensure_ascii=False, indent=2) + '\n'

# 2. catalogue
CARTE = {
    '': ('/oh/{n}/', 'Siman {n}', 'Complet', '4 niveaux : Base · Lamdan · Synthèse · ', 'Étudier →', 'fr'),
    '-he': ('/oh/{n}/he', 'סימן {n}', 'שלם', '4 רמות: בסיס · למדן · סיכום · ', 'ללמוד ←', 'he'),
    '-en': ('/oh/{n}/en', 'Siman {n}', 'Complete', '4 levels: Base · Lamdan · Synthesis · ', 'Study →', 'en'),
}
REMPL = {
    '': [("Hilkhot Te'houmin · simanim 396 à 401", "Hilkhot Te'houmin · simanim 396 à 405"),
         ("<div class=\"section-count\">6 simanim · la suite paraît dans l'ordre du Mehaber</div>", "<div class=\"section-count\">10 simanim · la suite paraît dans l'ordre du Mehaber</div>"),
         ('disponible sur 158 des 160 simanim', 'disponible sur 162 des 164 simanim')],
    '-he': [('הלכות תחומין · סימנים שצ״ו–ת״א', 'הלכות תחומין · סימנים שצ״ו–ת״ה'),
            ('<div class="section-count">6 סימנים · ההמשך יתפרסם לפי סדר המחבר</div>', '<div class="section-count">10 סימנים · ההמשך יתפרסם לפי סדר המחבר</div>'),
            ('זמינה ב־158 מתוך 160 הסימנים', 'זמינה ב־162 מתוך 164 הסימנים')],
    '-en': [('Hilchos Techumin · simanim 396 to 401', 'Hilchos Techumin · simanim 396 to 405'),
            ('<div class="section-count">6 simanim · more to follow in the order of the Mechaber</div>', '<div class="section-count">10 simanim · more to follow in the order of the Mechaber</div>'),
            ('available on 158 of the 160 simanim', 'available on 162 of the 164 simanim')],
}


def carte(n, suf):
    href, numfr, statut, niv, btn, lang = CARTE[suf]
    nom = titre(n, '-he') if lang == 'he' else titre(n, suf)
    return f'''
    <a href="{href.format(n=n)}" class="siman-card available full-4" style="text-decoration:none; color:inherit;">
      <div class="siman-card-top">
        <div class="siman-num"><span class="siman-num-fr">{numfr.format(n=n)}</span><span class="siman-num-he">סימן {NUM_HE[n]}</span></div>
        <span class="siman-status status-ready">{statut}</span>
      </div>
      <div class="siman-name-he">{titre(n, '-he')}</div>
      <div class="siman-name-fr">{nom}</div>
      <div class="siman-desc">{DESC[n][lang]}</div>
      <div class="siman-card-bottom">
        <span class="siman-levels-info">{niv}<strong style="color:#3851A3;">{'דעת הרב' if lang == 'he' else 'Daat HaRav'}</strong></span>
        <span class="btn-study">{btn}</span>
      </div>
    </a>
'''


for suf, (href, *_rest) in CARTE.items():
    p = f'sources/shabbat/index{suf}.html'
    s = lire(p)
    assert 'href="' + href.format(n=402) + '"' not in s, ('déjà intégré', p)
    ancre = re.compile(r'(<a href="' + re.escape(href.format(n=401)) + r'" class="siman-card[^"]*".*?</a>\n)', re.S)
    s, k = ancre.subn(lambda m: m.group(1) + ''.join(carte(n, suf) for n in NUM_HE), s); assert k == 1, (p, k)
    for a, b in REMPL[suf]:
        assert s.count(a) == 1, (p, a, s.count(a)); s = s.replace(a, b)
    ecrits[p] = s

# 3. accueil, navigation, llms.txt
for suf in ('', '-he', '-en'):
    p = f'index{suf}.html'; s = lire(p)
    a = '<span class="social-proof-num" id="hp-simanim-total">549</span>'
    assert s.count(a) == 1, p; ecrits[p] = s.replace(a, a.replace('549', '553'))
p = 'assets/js/siman-nav.js'; s = lire(p)
for a, b in [('(160 simanim, 242 → 401 contigus', '(164 simanim, 242 → 405 contigus'), ('400,401];', '400,401,402,403,404,405];')]:
    assert s.count(a) == 1, (p, a, s.count(a)); s = s.replace(a, b)
ecrits[p] = s
p = 'llms.txt'; s = lire(p)
bloc = ''.join(f'### Siman {n} — {titre(n, "")} (siman {NUM_HE[n]})\n\n- [Vue d\'ensemble](https://daattorah.com/oh/{n}/) — Niveau 4 disponible\n'
               f'- [Niveau 4 Daat HaRav](https://daattorah.com/oh/{n}/daat-harav)\n\n' for n in NUM_HE)
a = '- [Niveau 4 Daat HaRav](https://daattorah.com/oh/401/daat-harav)\n\n'
assert s.count(a) == 1 and '/oh/402/' not in s, p
ecrits[p] = s.replace(a, a + bloc)

for p, s in ecrits.items():
    (R / p).write_text(s)
print(len(ecrits), 'fichiers écrits')
