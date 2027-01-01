#!/usr/bin/env python3
"""Page-pont (🌉) du niveau 4 pour un siman servi sous /oh/N que le Choul'han Aroukh HaRav ne porte pas.

usage : gen-pont-oh.py [--racine DIR] [--date AAAA-MM-JJ] [--section CLE] N [N ...]

Écrit sources/shabbat/siman-N/niveau-4-daat-harav{,-he,-en}.html. Décision de l'utilisateur, 3 décembre 2026 :
page SOBRE qui renvoie aux seuls niveaux 1-3 — aucune citation reconstruite, aucune position prêtée au Rav, et pas
de renvoi au Siddour (gen-bridge.py, écrit pour Orah Haïm quotidien, y renvoie « où sa pratique sur la tefila est
consignée », ce qui ne vaut pas ici). La page dit que le siman ne figure pas dans le Choul'han Aroukh de l'Admour
HaZaken tel qu'il nous est parvenu : c'est ce qui se MESURE (Sefaria ne sert aucun séif) ; la page ne dit pas
pourquoi. Cette réserve est dans CHAQUE entête qui énonce l'absence — description, og:description ET
twitter:description, dans les trois langues : jusqu'au 24 décembre 2026, le texte Twitter (champ tw) l'omettait et
énonçait l'absence sans réserve (relevé par les trois vérificateurs du lot 425-428).

Charpente : le niveau 4 publié du siman 407 (CSS figé de 365, empreintes admises par verify-oh-source.py ; en-tête,
fil d'Ariane, navigation et pied au format des pages /oh/ ; le lien « suivant » reste en nav-spacer, posé à la
publication par liens-suivant.py — celui que le modèle porte depuis la publication de 408 y est remis en nav-spacer). Le sujet est lu dans le <title> de l'index du siman, dans chaque langue : les
niveaux 1-3 et l'index doivent donc exister avant la page-pont.

Garde : le siman doit être une lacune MESURÉE — dans LACUNES_MESUREES de verifier-alignement.py — sans quoi rien
n'est écrit. Après génération : verify-oh-source.py N (0 séif attendu, 0 bloc), audit-simanim.py (🌉), etc.
"""
import argparse, importlib.util, json, pathlib, re, sys

ICI = pathlib.Path(__file__).resolve().parent
MODELE_N, MODELE_HE = 407, 'ת״ז'

SECTIONS = {
    'eruvei-techumin': {'': "Hilkhot Érouvei Te'houmin", '-he': 'הלכות עירובי תחומין', '-en': 'Hilchos Eruvei Techumin'},
    'rosh-chodesh': {'': "Hilkhot Roch 'Hodech", '-he': 'הלכות ראש חודש', '-en': 'Hilchos Rosh Chodesh'},
}
SECTION_MODELE = {'': "Hilkhot Te'houmin", '-he': 'הלכות תחומין', '-en': 'Hilchos Techumin'}

UNITES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט']
DIZAINES = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ']
CENTAINES = ['', 'ק', 'ר', 'ש', 'ת', 'תק', 'תר', 'תש', 'תת', 'תתק']


def num_he(n):
    c, d, u = n // 100, (n // 10) % 10, n % 10
    if d == 1 and u in (5, 6):
        s = CENTAINES[c] + ('טו' if u == 5 else 'טז')
    else:
        s = CENTAINES[c] + DIZAINES[d] + UNITES[u]
    return s[:-1] + '״' + s[-1] if len(s) > 1 else s + '׳'


def lacunes():
    spec = importlib.util.spec_from_file_location('va', ICI / 'verifier-alignement.py')
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return {n for (o, n) in m.LACUNES_MESUREES if o == m._HARAV}


def sujet(racine, n, suf):
    t = (racine / f'sources/shabbat/siman-{n}/index{suf}.html').read_text(encoding='utf-8')
    return re.search(r'<title>(.*?) \| ', t).group(1).split(' — ', 1)[1]


def textes(suf, N, he, suj):
    if suf == '':
        return dict(
            title=f"Siman {he} · Niveau 4 — page-passerelle : {suj} | {{SEC}}",
            desc=(f"Niveau 4 (Daat HaRav) du Siman {he} — page-passerelle : ce siman ne figure pas dans le Choulhan Aroukh de "
                  f"l'Admour HaZaken tel qu'il nous est parvenu. Pour l'étudier : niveaux 1 à 3 (Choulhan Aroukh, Orah Haïm {N}). Sujet : {suj}."),
            og=f"Siman {he} · Niveau 4 — page-passerelle",
            tw=f"Siman {he} : ce siman ne figure pas dans le Choulhan Aroukh de l'Admour HaZaken tel qu'il nous est parvenu ; l'étudier aux niveaux 1 à 3.",
            lrt='Page-passerelle (niveau 4)',
            h1=f"Daat HaRav — page-passerelle pour le Siman {he}",
            sub=(f"Ce siman — {suj} — ne figure pas dans le Choulhan Aroukh de l'Admour HaZaken tel qu'il nous est parvenu. "
                 "Cette page ne reconstruit aucun texte : elle oriente vers les niveaux 1 à 3."),
            main=f'''
  <div class="intro-block">
    <p><strong>🌉 Page-passerelle.</strong> Le Choulhan Aroukh de l'Admour HaZaken ne couvre pas tout Orah Haïm : ce siman n'y figure pas, dans le texte tel qu'il nous est parvenu. Fidèlement à la règle du site, cette page ne reconstruit aucun texte du Rav et ne lui attribue aucune position.</p>
    <p>Pour étudier ce siman — {suj} —, voir les niveaux 1 à 3 : le texte du Choulhan Aroukh, sa traduction, les commentateurs et la synthèse.</p>
    <p style="margin-top:14px;"><a href="../../../chitah-admour-hazaken.html" style="color:var(--habad);font-weight:600;">→ Lire la préface générale sur la chitah de l'Admour HaZaken</a></p>
  </div>

  <section class="section-block">
    <span class="section-num">לימוד הסימן</span>
    <h2 class="section-title-fr" id="etudier-ce-siman">Étudier ce siman</h2>
    <div class="section-divider"></div>
    <ul>
      <li><a href="/oh/{N}/base">Niveau 1 — Base</a> : le texte du Choulhan Aroukh, traduit et expliqué.</li>
      <li><a href="/oh/{N}/lamdan">Niveau 2 — Lamdan</a> : la sougya, les Richonim et les A'haronim.</li>
      <li><a href="/oh/{N}/synthese">Niveau 3 — Synthèse</a> : la synthèse, pour la révision.</li>
    </ul>
    <p style="margin-top: 22px; font-size: 13px; color: var(--text-muted); font-style: italic; padding-top: 14px; border-top: 1px dashed var(--border);">⚠ Pour toute question concrète : <strong>consulter ton Rav</strong>.</p>
  </section>
''')
    if suf == '-he':
        return dict(
            title=f"סימן {he} · רמה 4 — דף מעבר: {suj} | דעת",
            desc=(f"רמה 4 (דעת הרב) של סימן {he} — דף מעבר: סימן זה אינו מופיע בשולחן ערוך אדמו״ר הזקן כפי שהגיע לידינו. "
                  f"ללימודו: רמות 1 עד 3 (שולחן ערוך אורח חיים סימן {he}). הנושא: {suj}."),
            og=f"סימן {he} · רמה 4 — דף מעבר",
            tw=f"סימן {he}: סימן זה אינו מופיע בשולחן ערוך אדמו״ר הזקן כפי שהגיע לידינו; ללמוד אותו ברמות 1 עד 3.",
            lrt='דף מעבר (רמה 4)',
            h1=f"דעת הרב — דף מעבר לסימן {he}",
            sub=f"סימן זה — {suj} — אינו מופיע בשולחן ערוך אדמו״ר הזקן כפי שהגיע לידינו. עמוד זה אינו משחזר שום טקסט: הוא מפנה לרמות 1 עד 3.",
            main=f'''
  <div class="intro-block">
    <p><strong>🌉 דף מעבר.</strong> שולחן ערוך אדמו״ר הזקן אינו מקיף את כל אורח חיים: סימן זה אינו מופיע בו, בטקסט כפי שהגיע לידינו. בנאמנות לכלל האתר, עמוד זה אינו משחזר שום טקסט של הרב ואינו מייחס לו שום שיטה.</p>
    <p>ללימוד סימן זה — {suj} — ראה רמות 1 עד 3: לשון השולחן ערוך, ביאורה, המפרשים והסיכום.</p>
    <p style="margin-top:14px;"><a href="../../../chitah-admour-hazaken-he.html" style="color:var(--habad);font-weight:600;">← קרא את ההקדמה הכללית על שיטת אדמו״ר הזקן</a></p>
  </div>

  <section class="section-block">
    <span class="section-num">לימוד הסימן</span>
    <h2 class="section-title-he" id="ללמוד-את-הסימן">ללמוד את הסימן</h2>
    <div class="section-divider"></div>
    <ul>
      <li><a href="/oh/{N}/base/he">רמה 1 — בסיס</a>: לשון השולחן ערוך, מבוארת.</li>
      <li><a href="/oh/{N}/lamdan/he">רמה 2 — למדן</a>: הסוגיה, הראשונים והאחרונים.</li>
      <li><a href="/oh/{N}/synthese/he">רמה 3 — סיכום</a>: הסיכום, לחזרה.</li>
    </ul>
    <p style="margin-top: 22px; font-size: 13px; color: var(--text-muted); font-style: italic; padding-top: 14px; border-top: 1px dashed var(--border);">⚠ לכל שאלה למעשה: <strong>היעזר ברב שלך</strong>.</p>
  </section>
''')
    return dict(
        title=f"Siman {he} · Level 4 — bridge page: {suj} | {{SEC}}",
        desc=(f"Level 4 (Daat HaRav) of Siman {he} — bridge page: this siman does not appear in the Shulchan Aruch HaRav as it "
              f"has come down to us. To study it: Levels 1 to 3 (Shulchan Aruch, Orach Chayim {N}). Subject: {suj}."),
        og=f"Siman {he} · Level 4 — bridge page",
        tw=f"Siman {he}: this siman does not appear in the Shulchan Aruch HaRav as it has come down to us; study it at Levels 1 to 3.",
        lrt='Bridge page (Level 4)',
        h1=f"Daat HaRav — bridge page for Siman {N}",
        sub=(f"This siman — {suj} — does not appear in the Shulchan Aruch HaRav as it has come down to us. "
             "This page reconstructs no text: it points to Levels 1 to 3."),
        main=f'''
  <div class="intro-block">
    <p><strong>🌉 Bridge page.</strong> The Shulchan Aruch HaRav does not cover all of Orach Chayim: this siman does not appear in it, in the text as it has come down to us. True to the site's rule, this page reconstructs no text of the Rav and attributes no position to him.</p>
    <p>To study this siman — {suj} — see Levels 1 to 3: the text of the Shulchan Aruch, its translation, the commentators and the synthesis.</p>
    <p style="margin-top:14px;"><a href="../../../chitah-admour-hazaken-en.html" style="color:var(--habad);font-weight:600;">→ Read the general preface on the shitah of the Alter Rebbe</a></p>
  </div>

  <section class="section-block">
    <span class="section-num">לימוד הסימן</span>
    <h2 class="section-title-fr" id="studying-this-siman">Studying this siman</h2>
    <div class="section-divider"></div>
    <ul>
      <li><a href="/oh/{N}/base/en">Level 1 — Base</a>: the text of the Shulchan Aruch, translated and explained.</li>
      <li><a href="/oh/{N}/lamdan/en">Level 2 — Lamdan</a>: the sugya, the Rishonim and the Acharonim.</li>
      <li><a href="/oh/{N}/synthese/en">Level 3 — Synthesis</a>: the synthesis, for review.</li>
    </ul>
    <p style="margin-top: 22px; font-size: 13px; color: var(--text-muted); font-style: italic; padding-top: 14px; border-top: 1px dashed var(--border);">⚠ For any practical question: <strong>consult your Rav</strong>.</p>
  </section>
''')


def un(s, a, b, n=1):
    c = s.count(a)
    if c != n:
        raise SystemExit(f'compte {c} != {n} :: {a[:80]}')
    return s.replace(a, b)


def sous(s, pat, repl, n=1):
    s2, k = re.subn(pat, lambda m: repl, s)
    if k != n:
        raise SystemExit(f'motif {k} != {n} :: {pat[:80]}')
    return s2


def attr(v):
    return v.replace('&', '&amp;').replace('"', '&quot;')


def page(racine, N, suf, date, cle):
    mod = (racine / f'sources/shabbat/siman-{MODELE_N}/niveau-4-daat-harav{suf}.html').read_text(encoding='utf-8')
    i, j, k = mod.index('<main>'), mod.index('<nav class="niveau-nav"'), mod.index('</main>')
    tete, nav, queue = mod[:i], mod[j:k], mod[k:]
    he = num_he(N)
    t = textes(suf, N, he, sujet(racine, N, suf))
    sec = SECTIONS[cle][suf]
    t['title'] = t['title'].replace('{SEC}', sec)
    # tête : entêtes, JSON-LD, en-tête, fil d'Ariane, héros
    tete = sous(tete, r'<title>.*?</title>', f'<title>{t["title"]}</title>')
    tete = sous(tete, r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{attr(t["desc"])}">')
    tete = sous(tete, r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{attr(t["og"])}">')
    tete = sous(tete, r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{attr(t["desc"])}">')
    tete = sous(tete, r'<meta name="twitter:title" content="[^"]*">', f'<meta name="twitter:title" content="{attr(t["og"])}">')
    tete = sous(tete, r'<meta name="twitter:description" content="[^"]*">', f'<meta name="twitter:description" content="{attr(t["tw"])}">')
    tete = sous(tete, r'"headline": "[^"]*"', '"headline": ' + json.dumps(t['title'], ensure_ascii=False))
    tete, k = re.subn(r'("headline": "[^"]*",\s*)"description": "[^"]*"',
                      lambda m: m.group(1) + '"description": ' + json.dumps(t['desc'], ensure_ascii=False), tete, count=1)
    if k != 1:
        raise SystemExit('description du JSON-LD introuvable')
    tete = sous(tete, r'"learningResourceType": "[^"]*"', '"learningResourceType": ' + json.dumps(t['lrt'], ensure_ascii=False))
    tete = sous(tete, r'"datePublished": "[^"]*"', f'"datePublished": "{date}"')
    tete = sous(tete, r'"dateModified": "[^"]*"', f'"dateModified": "{date}"')
    for pat, val in ((r'(<h1 class="hero-title"[^>]*>).*?(</h1>)', t['h1']), (r'(<p class="hero-subtitle">).*?(</p>)', t['sub'])):
        tete, k = re.subn(pat, lambda m, v=val: m.group(1) + v + m.group(2), tete, count=1, flags=re.S)
        if k != 1:
            raise SystemExit('héros introuvable : ' + pat)
    tete = tete.replace(SECTION_MODELE[suf], sec)
    tete = tete.replace(f'/oh/{MODELE_N}/', f'/oh/{N}/').replace(f'siman-{MODELE_N}.png', f'siman-{N}.png')
    tete = tete.replace(f'/oh/{MODELE_N}"', f'/oh/{N}"')
    tete = tete.replace(MODELE_HE, he).replace(f'Siman {MODELE_N}', f'Siman {N}').replace(f'· {MODELE_N}', f'· {N}')
    # navigation : précédent N-1, niveaux de N, « suivant » laissé en nav-spacer
    nav = nav.replace(f'/oh/{MODELE_N - 1}/', f'/oh/{N - 1}/').replace(f'/oh/{MODELE_N}/', f'/oh/{N}/')
    nav = nav.replace(f'Siman {MODELE_N - 1}', f'Siman {N - 1}').replace(f'{num_he(MODELE_N - 1)} · {MODELE_N - 1}', f'{num_he(N - 1)} · {N - 1}')
    # Le modèle publié porte un lien « suivant » vers MODELE_N + 1 depuis la publication de ce siman (liens-suivant.py) :
    # on le rend à l'état d'avant, un nav-spacer — exactement un remplacement, sinon arrêt.
    if '<span class="nav-spacer"></span>' not in nav:
        nav, k = re.subn(r'<a href="/oh/' + str(MODELE_N + 1) + r'/[^"]*" class="nav-next">[^<]*</a>(\s*</nav>)',
                         lambda m: '<span class="nav-spacer"></span>' + m.group(1), nav)
        if k != 1:
            raise SystemExit('ni nav-spacer ni lien « suivant » unique dans le modèle')
    html = tete + '<main>\n' + t['main'] + '\n' + nav + queue
    for reste in (str(MODELE_N), MODELE_HE, SECTION_MODELE[suf]):
        if reste in html.replace(f'"{date}"', ''):
            raise SystemExit(f'reste du modèle dans la page {N}{suf} : {reste}')
    return html


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--racine', default=str(ICI.parent))
    ap.add_argument('--date', required=True)
    ap.add_argument('--section', default='eruvei-techumin', choices=sorted(SECTIONS))
    ap.add_argument('simanim', type=int, nargs='+')
    a = ap.parse_args()
    racine = pathlib.Path(a.racine)
    lac = lacunes()
    for N in a.simanim:
        if N not in lac:
            raise SystemExit(f'{N} n\'est pas dans LACUNES_MESUREES : aucune page-pont sans mesure')
    for N in a.simanim:
        pages = {suf: page(racine, N, suf, a.date, a.section) for suf in ('', '-he', '-en')}
        for suf, html in pages.items():
            (racine / f'sources/shabbat/siman-{N}/niveau-4-daat-harav{suf}.html').write_text(html, encoding='utf-8')
        print(f'siman {N} ({num_he(N)}) : 3 pages-pont écrites')


if __name__ == '__main__':
    main()
