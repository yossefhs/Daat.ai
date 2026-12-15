#!/usr/bin/env python3
"""gen-maitres.py — génère le dictionnaire biographique des maîtres (/maitres) et les données du lieur.

  python3 scripts/gen-maitres.py           # écrit les pages et les données
  python3 scripts/gen-maitres.py --verifier  # contrôle data/maitres.json sans rien écrire (code 1 si défaut)

Source unique : data/maitres.json (notices rédigées à la main, trois langues, et les graphies sous lesquelles
chaque maître est nommé sur le site). Sorties :
  · maitres/index{,-he,-en}.html — une notice par maître, ancrée par son identifiant (/maitres#roch) ;
  · assets/data/maitres-{fr,he,en}.json — ce que lit assets/js/maitres.js pour transformer en lien, sur
    toutes les pages, la mention d'un maître (voir l'entête de ce script-là pour ce qu'il ne touche jamais).

Contrôles (toujours faits, bloquants) : identifiants uniques ; les trois langues présentes partout ; aucune
graphie attribuée à deux maîtres ; aucune apostrophe ni guillemet ASCII à l'intérieur d'un mot hébreu ;
aucune graphie latine de moins de trois lettres (trop de faux positifs).

« motifs.sauf_suivi » (facultatif) : mots qui, placés juste après une graphie LATINE, annulent le lien —
« Rosh Hachana », « Rosh 'Hodech » ne sont pas le Roch.
"""
import json
import os
import re
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(ICI)
sys.path.insert(0, ICI)
import daat_gabarit as G  # noqa: E402

SOURCE = os.path.join(ROOT, 'data', 'maitres.json')
CHAMPS = ('nom', 'dates', 'lieu', 'oeuvres', 'bio')

L = {
    'titre': {'fr': 'Les maîtres de la halakha — notices biographiques',
              'he': 'חכמי ההלכה — תולדותיהם בקצרה',
              'en': 'The masters of halakha — biographical notes'},
    'meta': {'fr': 'Richonim · A\'haronim · Décisionnaires', 'he': 'ראשונים · אחרונים · פוסקים', 'en': 'Rishonim · Acharonim · Decisors'},
    'he': 'חכמי ההלכה',
    'sous': {
        'fr': 'Qui sont le Roch, le Tour, le Beit Yossef, le Maguen Avraham ? Une courte notice pour chaque maître cité sur le site : son époque, son lieu, ses œuvres, et sa place dans la chaîne de la halakha.',
        'he': 'מי הם הרא״ש, הטור, הבית יוסף והמגן אברהם? תולדות קצרות של כל חכם הנזכר באתר: זמנו, מקומו, חיבוריו ומקומו בשלשלת ההלכה.',
        'en': 'Who are the Rosh, the Tur, the Beit Yosef, the Magen Avraham? A short note for each master cited on the site: his era, his place, his works, and his position in the chain of halakha.'},
    'intro': {
        'fr': 'Sur les pages d\'étude, le nom d\'un maître est souligné d\'un pointillé doré : un clic ouvre sa notice. Pour comprendre comment ces maîtres se répondent, lire <a href="/beit-yossef">Comment le Choul\'han Aroukh a été écrit</a>.',
        'he': 'בדפי הלימוד מסומן שמו של כל חכם בקו מנוקד זהוב, ולחיצה עליו פותחת את תולדותיו. להבנת הקשר שבין החכמים ראו <a href="/beit-yossef/he">כיצד נכתב השולחן ערוך</a>.',
        'en': 'On the study pages, a master\'s name is underlined with a golden dotted line: a click opens his note. To understand how these masters answer one another, read <a href="/beit-yossef/en">How the Shulchan Arukh was written</a>.'},
    'oeuvres': {'fr': 'Œuvres', 'he': 'חיבוריו', 'en': 'Works'},
    'lire': {'fr': 'Lire la notice complète →', 'he': 'לתולדותיו ←', 'en': 'Read the full note →'},
    'fermer': {'fr': 'Fermer', 'he': 'סגירה', 'en': 'Close'},
    'note': {
        'fr': 'Notices brèves, à but d\'étude. Les dates sont celles que retient l\'usage ; plusieurs sont approximatives. Signalez toute erreur : elle sera corrigée.',
        'he': 'תולדות קצרות לצורך הלימוד. התאריכים הם המקובלים, וקצתם משוערים. מי שמצא טעות — יודיענו ונתקן.',
        'en': 'Brief notes, for study. The dates are those commonly accepted; several are approximate. Please report any error: it will be corrected.'},
}

ASCII_DANS_HEBREU = re.compile(r'[א-ת]["\'][א-ת]')


def controler(d):
    fautes, ids, graphies = [], set(), {}
    epoques = {e['id'] for e in d['epoques']}
    for m in d['maitres']:
        i = m.get('id', '?')
        if i in ids:
            fautes.append('identifiant en double : %s' % i)
        ids.add(i)
        if not re.fullmatch(r'[a-z0-9-]+', i):
            fautes.append('identifiant non conforme : %s' % i)
        if m.get('epoque') not in epoques:
            fautes.append('%s : époque inconnue « %s »' % (i, m.get('epoque')))
        for c in CHAMPS:
            for lg in G.LANGUES:
                v = (m.get(c) or {}).get(lg)
                if not v or not v.strip():
                    fautes.append('%s : champ %s.%s vide' % (i, c, lg))
                elif ASCII_DANS_HEBREU.search(v):
                    fautes.append('%s : %s.%s — guillemet/apostrophe ASCII dans un mot hébreu' % (i, c, lg))
        mot = m.get('motifs') or {}
        if not mot.get('lat') and not mot.get('he'):
            fautes.append('%s : aucune graphie' % i)
        for p in mot.get('lat', []):
            if len(p) < 3:
                fautes.append('%s : graphie latine trop courte « %s »' % (i, p))
        for p in mot.get('he', []):
            if ASCII_DANS_HEBREU.search(p):
                fautes.append('%s : graphie hébraïque « %s » — guillemet/apostrophe ASCII' % (i, p))
        for p in mot.get('lat', []) + mot.get('he', []):
            if p in graphies and graphies[p] != i:
                fautes.append('graphie « %s » attribuée à %s et à %s' % (p, graphies[p], i))
            graphies[p] = i
    return fautes


def page(d, lang):
    u = G.URL_LANG[lang]
    out = ['<div class="by-hero"><div class="by-hero-inner"><div class="by-hero-meta">%s</div>' % L['meta'][lang]]
    if lang != 'he':
        out.append('<p class="by-hero-he" lang="he">%s</p>' % L['he'])
    out.append('<h1>%s</h1><p class="by-hero-sub">%s</p></div></div><main id="main" class="by-main">' % (L['titre'][lang], L['sous'][lang]))
    out.append('<section class="by-section"><p>%s</p></section>' % L['intro'][lang])
    for ep in d['epoques']:
        fiches = [m for m in d['maitres'] if m['epoque'] == ep['id']]
        if not fiches:
            continue
        out.append('<section class="by-section" id="%s"><h2>%s</h2><div class="mt-toc">%s</div>' % (
            ep['id'], ep['titre'][lang],
            ''.join('<a href="#%s">%s</a>' % (m['id'], G.e(m['nom'][lang].split(' — ')[0])) for m in fiches)))
        for m in fiches:
            out.append('<article class="mt-fiche" id="%s"><h3>%s</h3><p class="mt-meta">%s · %s</p><p>%s</p>'
                       '<p class="mt-oeuvres"><strong>%s :</strong> %s</p></article>' % (
                           m['id'], G.e(m['nom'][lang]), G.e(m['dates'][lang]), G.e(m['lieu'][lang]),
                           G.e(m['bio'][lang]), L['oeuvres'][lang], G.e(m['oeuvres'][lang])))
        out.append('</section>')
    out.append('<section class="by-section"><p class="by-note">%s</p></section></main>' % L['note'][lang])
    return G.page(lang, '/maitres', L['titre'][lang], L['sous'][lang], [(G.T['maitres'][lang], None)], '\n'.join(out),
                  type_ld='CollectionPage')


def donnees(d, lang):
    return {
        'base': '/maitres' + G.URL_LANG[lang],
        'lire': L['lire'][lang], 'fermer': L['fermer'][lang],
        'maitres': [{'id': m['id'], 'n': m['nom'][lang], 'd': m['dates'][lang], 'l': m['lieu'][lang], 'b': m['bio'][lang],
                     'lat': m['motifs'].get('lat', []), 'he': m['motifs'].get('he', []),
                     'x': m['motifs'].get('sauf_suivi', [])} for m in d['maitres']],
    }


def main():
    with open(SOURCE, encoding='utf-8') as f:
        d = json.load(f)
    fautes = controler(d)
    for x in fautes:
        print('DÉFAUT :', x)
    print('%d maîtres, %d époques, %d défaut(s)' % (len(d['maitres']), len(d['epoques']), len(fautes)))
    if fautes:
        sys.exit(1)
    if '--verifier' in sys.argv:
        return
    os.makedirs(os.path.join(ROOT, 'maitres'), exist_ok=True)
    os.makedirs(os.path.join(ROOT, 'assets', 'data'), exist_ok=True)
    for lang in G.LANGUES:
        ch = os.path.join(ROOT, 'maitres', 'index%s.html' % G.SUFFIXE[lang])
        with open(ch, 'w', encoding='utf-8') as f:
            f.write(page(d, lang))
        print('  écrit', os.path.relpath(ch, ROOT))
        ch = os.path.join(ROOT, 'assets', 'data', 'maitres-%s.json' % lang)
        with open(ch, 'w', encoding='utf-8') as f:
            json.dump(donnees(d, lang), f, ensure_ascii=False, separators=(',', ':'))
        print('  écrit', os.path.relpath(ch, ROOT))


if __name__ == '__main__':
    main()
