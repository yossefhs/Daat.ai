#!/usr/bin/env python3
"""gen-beit-yossef.py — génère le parcours « Beit Yossef : le mahalakh du Mehaber » (/beit-yossef).

  python3 scripts/gen-beit-yossef.py            # l'introduction-catalogue + tous les simanim de data/beit-yossef/
  python3 scripts/gen-beit-yossef.py 242        # un siman (et l'introduction, qui porte le catalogue)

Sorties (trois langues chacune) : beit-yossef/index{,-he,-en}.html et beit-yossef/siman-N{,-he,-en}.html.

CE QUI EST ÉCRIT À LA MAIN vit dans data/beit-yossef/ : introduction.json et siman-N.json (traductions,
explications, étapes du mahalakh). CE QUI NE L'EST JAMAIS : l'hébreu source. Le texte du Beit Yossef, du Tour
et du Choul'han Aroukh est tiré de Sefaria par scripts/sefaria-extrait.py au moment de la génération — nikoud,
ktiv et ponctuation compris. Dans la prose, un extrait s'écrit

    [[BY 5|premiers mots|derniers mots]]     (aussi : TUR, SA ; le second champ est le segment / séif)

et le générateur rend la sous-chaîne RÉELLE de la source, de la première occurrence des premiers mots à la
première occurrence des derniers mots qui suit. Un repère introuvable arrête la génération (code 2) : une
citation ne peut donc pas être inventée, seulement mal bornée. La porte scripts/verify-beit-yossef.py
re-confronte ensuite les pages produites à Sefaria.
"""
import glob
import importlib.util
import json
import os
import re
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(ICI)
sys.path.insert(0, ICI)
import daat_gabarit as G  # noqa: E402

_spec = importlib.util.spec_from_file_location('sefaria_extrait', os.path.join(ICI, 'sefaria-extrait.py'))
SE = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(SE)

DATA = os.path.join(ROOT, 'data', 'beit-yossef')
SORTIE = os.path.join(ROOT, 'beit-yossef')
SEFARIA = {'BY': 'Beit_Yosef,_Orach_Chayim', 'TUR': 'Tur,_Orach_Chayim', 'SA': 'Shulchan_Arukh,_Orach_Chayim'}

L = {
    'meta': {'fr': 'Beit Yossef · Le mahalakh du Mehaber', 'he': 'בית יוסף · מהלך המחבר', 'en': 'Beit Yosef · The path of the Mechaber'},
    'siman': {'fr': 'Ora\'h \'Haïm, siman %d', 'he': 'אורח חיים סימן %s', 'en': 'Orach Chayim, siman %d'},
    'h_question': {'fr': 'La question du siman', 'he': 'שאלת הסימן', 'en': 'The question of the siman'},
    'h_mahalakh': {'fr': 'Le mahalakh en un coup d\'œil', 'he': 'המהלך במבט אחד', 'en': 'The mahalakh at a glance'},
    'p_mahalakh': {
        'fr': 'Le chemin, étape par étape, de la Guemara à la décision du Choul\'han Aroukh.',
        'he': 'הדרך, שלב אחר שלב, מן הגמרא ועד הכרעת השולחן ערוך.',
        'en': 'The path, step by step, from the Gemara to the ruling of the Shulchan Arukh.'},
    'h_tur': {'fr': 'Le point de départ : le Tour', 'he': 'נקודת המוצא: הטור', 'en': 'The starting point: the Tur'},
    'p_tur': {
        'fr': 'Le Beit Yossef est un commentaire du Tour : il le suit phrase après phrase. Il faut donc lire d\'abord le Tour.',
        'he': 'הבית יוסף הוא פירוש על הטור והולך אחריו לשון אחר לשון; לפיכך יש להקדים ולעיין בדברי הטור.',
        'en': 'The Beit Yosef is a commentary on the Tur: it follows it sentence by sentence. The Tur must therefore be read first.'},
    'tur_ouvrir': {'fr': 'Lire le texte du Tour (hébreu)', 'he': 'לשון הטור', 'en': 'Read the text of the Tur (Hebrew)'},
    'h_passages': {'fr': 'Le Beit Yossef, passage par passage', 'he': 'הבית יוסף, קטע אחר קטע', 'en': 'The Beit Yosef, passage by passage'},
    'passage': {'fr': 'Passage %d', 'he': 'קטע %s', 'en': 'Passage %d'},
    'trad': {'fr': 'Traduction', 'he': 'ביאור הדברים', 'en': 'Translation'},
    'expl': {'fr': 'Ce que fait ici le Beit Yossef', 'he': 'מה מחדש כאן הבית יוסף', 'en': 'What the Beit Yosef does here'},
    'nature': {
        'aggada': {'fr': 'Aggada', 'he': 'אגדה', 'en': 'Aggadah'},
        'halakha': {'fr': 'Halakha', 'he': 'הלכה', 'en': 'Halakha'}},
    'h_psak': {'fr': 'Du Beit Yossef au Choul\'han Aroukh', 'he': 'מן הבית יוסף אל השולחן ערוך', 'en': 'From the Beit Yosef to the Shulchan Arukh'},
    'p_psak': {
        'fr': 'Voici le séif tel que le Mehaber l\'a rédigé, puis, proposition par proposition, d\'où vient chacune.',
        'he': 'לפנינו לשון הסעיף כפי שכתבו המחבר, ולאחריו — מקורו של כל חלק וחלק.',
        'en': 'Here is the se\'if as the Mechaber wrote it, and then, clause by clause, where each one comes from.'},
    'psak_label': {'fr': 'Choul\'han Aroukh, Ora\'h \'Haïm %d:%d', 'he': 'שולחן ערוך אורח חיים סימן %s סעיף %s', 'en': 'Shulchan Arukh, Orach Chayim %d:%d'},
    'th_sa': {'fr': 'Le Choul\'han Aroukh écrit', 'he': 'לשון השולחן ערוך', 'en': 'The Shulchan Arukh writes'},
    'th_or': {'fr': 'D\'où cela vient', 'he': 'מקורו', 'en': 'Where it comes from'},
    'h_retenir': {'fr': 'Ce qu\'il faut retenir', 'he': 'סיכום', 'en': 'What to remember'},
    'h_suite': {'fr': 'Poursuivre l\'étude', 'he': 'להמשך הלימוד', 'en': 'Continue the study'},
    'b_siman': {'fr': 'Étudier le siman %d (4 niveaux)', 'he': 'ללמוד את סימן %s (ארבע רמות)', 'en': 'Study siman %d (4 levels)'},
    'b_intro': {'fr': 'Comment le Choul\'han Aroukh a été écrit', 'he': 'כיצד נכתב השולחן ערוך', 'en': 'How the Shulchan Arukh was written'},
    'b_maitres': {'fr': 'Les maîtres cités', 'he': 'החכמים הנזכרים', 'en': 'The masters cited'},
    'src': {'fr': 'Texte hébreu : %s, édition « %s », d\'après Sefaria.', 'he': 'הנוסח: %s, מהדורת “%s”, על פי ספריא.', 'en': 'Hebrew text: %s, “%s” edition, from Sefaria.'},
    'note': {
        'fr': 'Traduction et explications proposées pour l\'étude ; elles ne remplacent ni le texte ni la décision d\'un Rav. Signalez toute erreur : elle sera corrigée.',
        'he': 'הביאור נועד ללימוד בלבד, ואינו בא במקום העיון במקור ולא במקום הוראת חכם. מי שמצא טעות — יודיענו ונתקן.',
        'en': 'Translation and explanations offered for study; they replace neither the text nor the ruling of a Rav. Please report any error: it will be corrected.'},
    'nom_ouvrage': {
        'BY': {'fr': 'Beit Yossef', 'he': 'בית יוסף', 'en': 'Beit Yosef'},
        'TUR': {'fr': 'Tour', 'he': 'טור', 'en': 'Tur'},
        'SA': {'fr': 'Choul\'han Aroukh', 'he': 'שולחן ערוך', 'en': 'Shulchan Arukh'}},
    'cat_h': {'fr': 'Les simanim étudiés', 'he': 'הסימנים שנלמדו', 'en': 'The simanim studied'},
    'cat_p': {
        'fr': 'Le parcours commence au début des Hilkhot Chabbat et avancera siman après siman.',
        'he': 'המסלול פותח בתחילת הלכות שבת ויתקדם סימן אחר סימן.',
        'en': 'The track begins at the start of Hilkhot Shabbat and will advance siman by siman.'},
    'cat_soon': {'fr': 'Siman %d — à venir', 'he': 'סימן %s — בקרוב', 'en': 'Siman %d — coming soon'},
    'cat_num': {'fr': 'Siman %d', 'he': 'סימן %s', 'en': 'Siman %d'},
}

HE_LETTRES = 'אבגדהוזחטיכלמנסעפצקרשת'


def he_ord(n):
    """1 → א, 2 → ב … pour numéroter les passages."""
    return HE_LETTRES[n - 1] if 1 <= n <= 22 else str(n)


class Sources:
    """Les segments de Sefaria pour un siman, chargés une fois ; et l'extraction bornée."""

    def __init__(self, siman, cache):
        self.siman, self.cache, self._segs = siman, cache, {}

    def segs(self, ouvrage):
        if ouvrage not in self._segs:
            ref, edition, segs = SE.segments(ouvrage, self.siman, cache=self.cache)
            self._segs[ouvrage] = (ref, edition, [SE.nettoyer(s) for s in segs])
        return self._segs[ouvrage]

    def texte(self, ouvrage, seg):
        _, _, segs = self.segs(ouvrage)
        if not 1 <= seg <= len(segs):
            sys.exit('SEGMENT ABSENT : %s %s:%s (la source en a %d)' % (ouvrage, self.siman, seg, len(segs)))
        return segs[seg - 1]

    def extrait(self, ouvrage, seg, debut, fin, gloses=False):
        """gloses=True : garde les <small> de la source (les gloses du Rama dans le Choul'han Aroukh), rééquilibrés si
        l'extrait commence ou finit à l'intérieur d'une glose — pour qu'elles ne se confondent pas avec le Mehaber."""
        src = self.texte(ouvrage, seg)
        d = SE.trouver(src, debut)
        if not d:
            sys.exit('REPÈRE INTROUVABLE : « %s » dans %s %s:%s' % (debut, ouvrage, self.siman, seg))
        a = d[0][0]
        f = [o for o in SE.trouver(src, fin) if o[0] >= a and o[1] >= d[0][1]]
        if not f:
            sys.exit('REPÈRE DE FIN INTROUVABLE : « %s » après « %s » dans %s %s:%s' % (fin, debut, ouvrage, self.siman, seg))
        e = f[0][1]
        # le repère s'arrête à la dernière lettre : reprendre le geresh d'abréviation qui la suit (« מות' »), puis le
        # crochet ou la parenthèse que l'extrait a ouvert et que la source referme aussitôt (« [כל בו] »)
        while e < len(src) and src[e] in "'׳":
            e += 1
        for o, c in (('[', ']'), ('(', ')')):
            if e < len(src) and src[e] == c and src[a:e].count(o) > src[a:e].count(c):
                e += 1
        # et, de même, la parenthèse ou le crochet qui précède le premier mot et que l'extrait referme (« (אם) העכו״ם »)
        for o, c in (('[', ']'), ('(', ')')):
            if a > 0 and src[a - 1] == o and src[a:e].count(c) > src[a:e].count(o):
                a -= 1
        s = src[a:e]
        if gloses:
            dans = src[:a].count('<small>') > src[:a].count('</small>')
            s = re.sub(r'</?b>|<br\s*/?>', ' ', s)
            if dans:
                s = '<small>' + s
            if s.count('<small>') > s.count('</small>'):
                s += '</small>'
            return re.sub(r'\s+', ' ', s).strip()
        return re.sub(r'</?(?:b|small|br)\s*/?>', ' ', s).strip()


RE_EXTRAIT = re.compile(r'\[\[(BY|TUR|SA) (\d+)\|([^|\]]+)\|([^|\]]+)\]\]')


def resoudre(html_, src):
    return RE_EXTRAIT.sub(lambda m: '<span class="by-hb" lang="he">%s</span>' % src.extrait(
        m.group(1), int(m.group(2)), m.group(3), m.group(4)), html_)


def lien_sefaria(ouvrage, siman, seg=None):
    return 'https://www.sefaria.org/%s.%s%s?lang=he' % (SEFARIA[ouvrage], siman, ('.%d' % seg) if seg else '')


def ligne_source(lang, ouvrage, siman, seg, edition):
    nom = '%s %s' % (L['nom_ouvrage'][ouvrage][lang], siman)
    return '<p class="by-src">%s <a href="%s" rel="noopener" target="_blank">Sefaria ↗</a></p>' % (
        L['src'][lang] % (nom, G.e(edition or '')), lien_sefaria(ouvrage, siman, seg))


def page_siman(c, lang, src):
    n, hn = c['siman'], c['he_num']
    num = hn if lang == 'he' else n
    R = lambda d: resoudre(d[lang], src)  # noqa: E731
    out = []
    out.append('<div class="by-hero"><div class="by-hero-inner"><div class="by-hero-meta">%s · %s</div>' % (
        L['meta'][lang], L['siman'][lang] % num))
    if lang != 'he':
        out.append('<p class="by-hero-he" lang="he">בית יוסף · סימן %s</p>' % hn)
    out.append('<h1>%s</h1><p class="by-hero-sub">%s</p></div></div>' % (c['titre'][lang], c['resume'][lang]))
    out.append('<main id="main" class="by-main">')
    # 1. la question
    out.append('<section class="by-section"><h2>%s</h2>%s</section>' % (L['h_question'][lang], R(c['question'])))
    # 2. le mahalakh
    out.append('<section class="by-section"><h2>%s</h2><p>%s</p><ol class="by-steps">' % (L['h_mahalakh'][lang], L['p_mahalakh'][lang]))
    for et in c['etapes']:
        out.append('<li%s><div class="by-step-label">%s</div><div class="by-step-title">%s</div>'
                   '<div class="by-step-body">%s</div><div class="by-step-src">%s</div></li>' % (
                       ' class="by-step-final"' if et.get('final') else '', et['label'][lang], et['titre'][lang],
                       R(et['corps']), et['source'][lang]))
    out.append('</ol></section>')
    # 3. le Tour
    _, ed_tur, segs_tur = src.segs('TUR')
    out.append('<section class="by-section"><h2>%s</h2><p>%s</p>%s' % (L['h_tur'][lang], L['p_tur'][lang], R(c['tur_resume'])))
    out.append('<details class="by-tur"><summary>%s</summary>' % L['tur_ouvrir'][lang])
    for i, s in enumerate(segs_tur, 1):
        out.append('<div class="by-he by-source" lang="he" data-ouvrage="TUR" data-siman="%d" data-seg="%d">%s</div>' % (n, i, s))
    out.append(ligne_source(lang, 'TUR', n, None, ed_tur) + '<p class="by-src">&nbsp;</p></details></section>')
    # 4. les passages
    _, ed_by, segs_by = src.segs('BY')
    if sorted(p['seg'] for p in c['passages']) != list(range(1, len(segs_by) + 1)):
        sys.exit('PASSAGES ≠ SOURCE : le Beit Yossef %d a %d segments sur Sefaria, le contenu en traite %s' % (
            n, len(segs_by), sorted(p['seg'] for p in c['passages'])))
    out.append('<section class="by-section"><h2>%s</h2>' % L['h_passages'][lang])
    for p in c['passages']:
        k = p['seg']
        out.append('<article class="by-passage" id="passage-%d"><div class="by-passage-head"><h3>%s — %s</h3>'
                   '<span class="by-tag%s">%s</span></div>' % (
                       k, L['passage'][lang] % (he_ord(k) if lang == 'he' else k), p['titre'][lang],
                       ' by-tag-halakha' if p['nature'] == 'halakha' else '', L['nature'][p['nature']][lang]))
        out.append('<div class="by-he by-source" lang="he" data-ouvrage="BY" data-siman="%d" data-seg="%d">%s</div>' % (n, k, segs_by[k - 1]))
        out.append('<div class="by-trad"><div class="by-block-label">%s</div>%s</div>' % (L['trad'][lang], R(p['trad'])))
        out.append('<div class="by-expl"><div class="by-block-label">%s</div>%s</div>' % (L['expl'][lang], R(p['expl'])))
        out.append('</article>')
    out.append(ligne_source(lang, 'BY', n, None, ed_by) + '</section>')
    # 5. le psak — un ou plusieurs séifim (« psak » est un objet, ou une liste d'objets)
    pss = c['psak'] if isinstance(c['psak'], list) else [c['psak']]
    _, ed_sa, _ = src.segs('SA')
    out.append('<section class="by-section"><h2>%s</h2><p>%s</p>' % (L['h_psak'][lang], L['p_psak'][lang]))
    for ps in pss:
        sf = ps['seif']
        out.append('<div class="by-psak"><div class="by-trad" style="padding-bottom:0;border:none"><div class="by-block-label">%s</div></div>' % (
            L['psak_label'][lang] % ((hn, he_ord(sf)) if lang == 'he' else (n, sf))))
        out.append('<div class="by-he by-extrait" lang="he" data-ouvrage="SA" data-siman="%d" data-seg="%d">%s</div>' % (
            n, sf, src.extrait('SA', sf, ps['debut'], ps['fin'], gloses=True)))
        out.append('<div class="by-trad"><div class="by-block-label">%s</div>%s</div></div>' % (L['trad'][lang], ps['trad'][lang]))
    out.append('<div class="by-table-wrap"><table class="by-table"><thead><tr><th>%s</th><th>%s</th></tr></thead><tbody>' % (
        L['th_sa'][lang], L['th_or'][lang]))
    for r in c['table']:
        sf = r.get('seif', pss[0]['seif'])
        out.append('<tr><td class="by-td-he by-extrait" lang="he" data-ouvrage="SA" data-siman="%d" data-seg="%d">%s</td><td>%s</td></tr>' % (
            n, sf, src.extrait('SA', sf, r['sa'][0], r['sa'][1]), R(r['origine'])))
    out.append('</tbody></table></div>' + ligne_source(lang, 'SA', n, pss[0]['seif'] if len(pss) == 1 else None, ed_sa)
               + R(c['apres_table']) + '</section>')
    # 6. à retenir
    out.append('<section class="by-section by-retenir"><h2>%s</h2><ul>%s</ul></section>' % (
        L['h_retenir'][lang], ''.join('<li>%s</li>' % x for x in c['retenir'][lang])))
    # 7. suite
    u = G.URL_LANG[lang]
    out.append('<section class="by-section"><h2>%s</h2><div class="by-cta">'
               '<a class="by-btn" href="/oh/%d%s">%s</a>'
               '<a class="by-btn by-btn-ghost" href="/beit-yossef%s">%s</a>'
               '<a class="by-btn by-btn-ghost" href="/maitres%s">%s</a></div>'
               '<p class="by-note">%s</p></section>' % (
                   L['h_suite'][lang], n, u, L['b_siman'][lang] % num, u, L['b_intro'][lang], u, L['b_maitres'][lang], L['note'][lang]))
    out.append('</main>')
    titre = '%s — %s' % (L['nom_ouvrage']['BY'][lang] + ' ' + (L['siman'][lang] % num), c['titre'][lang])
    fil = [(G.T['by'][lang], '/beit-yossef' + u), (L['cat_num'][lang] % num, None)]
    return G.page(lang, '/beit-yossef/%d' % n, titre, c['resume'][lang], fil, '\n'.join(out))


def page_intro(intro, simanim, lang):
    u = G.URL_LANG[lang]
    out = ['<div class="by-hero"><div class="by-hero-inner"><div class="by-hero-meta">%s</div>' % intro['meta'][lang]]
    if lang != 'he':
        out.append('<p class="by-hero-he" lang="he">%s</p>' % intro['titre']['he'])
    out.append('<h1>%s</h1><p class="by-hero-sub">%s</p></div></div><main id="main" class="by-main">' % (
        intro['titre'][lang], intro['sous_titre'][lang]))
    for s in intro['sections']:
        out.append('<section class="by-section"%s><h2>%s</h2>%s' % (
            (' id="%s"' % s['id']) if s.get('id') else '', s['titre'][lang], s['corps'][lang]))
        if s.get('chaine'):
            out.append('<ol class="by-chain">')
            for m in intro['chaine']:
                out.append('<li><div class="by-chain-date">%s</div><div class="by-chain-name">%s</div>'
                           '<div class="by-chain-desc">%s</div></li>' % (m['date'][lang], m['nom'][lang], m['desc'][lang]))
            out.append('</ol>')
        if s.get('catalogue'):
            out.append('<p>%s</p><div class="by-cards">' % L['cat_p'][lang])
            for c in simanim:
                num = c['he_num'] if lang == 'he' else c['siman']
                out.append('<a class="by-card" href="/beit-yossef/%d%s"><span class="by-card-num">%s</span>'
                           '<span class="by-card-title">%s</span><span class="by-card-desc">%s</span></a>' % (
                               c['siman'], u, L['cat_num'][lang] % num, c['titre'][lang], c['resume'][lang]))
            out.append('</div>')
        out.append('</section>')
    out.append('<section class="by-section"><p class="by-note">%s</p></section></main>' % L['note'][lang])
    return G.page(lang, '/beit-yossef', intro['titre'][lang], intro['sous_titre'][lang], [(G.T['by'][lang], None)], '\n'.join(out))


def ecrire(chemin, contenu):
    os.makedirs(os.path.dirname(chemin), exist_ok=True)
    with open(chemin, 'w', encoding='utf-8') as f:
        f.write(contenu)
    print('  écrit', os.path.relpath(chemin, ROOT))


def main():
    voulus = [int(a) for a in sys.argv[1:] if a.isdigit()]
    cache = SE.CACHE_DEFAUT
    tous = []
    for f in sorted(glob.glob(os.path.join(DATA, 'siman-*.json'))):
        with open(f, encoding='utf-8') as fh:
            tous.append(json.load(fh))
    tous.sort(key=lambda c: c['siman'])
    for c in tous:
        if voulus and c['siman'] not in voulus:
            continue
        src = Sources(c['siman'], cache)
        for lang in G.LANGUES:
            ecrire(os.path.join(SORTIE, 'siman-%d%s.html' % (c['siman'], G.SUFFIXE[lang])), page_siman(c, lang, src))
    with open(os.path.join(DATA, 'introduction.json'), encoding='utf-8') as fh:
        intro = json.load(fh)
    for lang in G.LANGUES:
        ecrire(os.path.join(SORTIE, 'index%s.html' % G.SUFFIXE[lang]), page_intro(intro, tous, lang))


if __name__ == '__main__':
    main()
