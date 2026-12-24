#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
verifier-citations.py — confronte chaque citation hébraïque « verbatim » du site
à sa source réelle sur Sefaria.

Le gate structurel (audit-simanim.py) ne regarde que la forme des pages : il passe
à 174/174 sur une page truffée de citations inventées. Ce script est le gate de
*contenu* correspondant.

Principe
--------
1. Extraire de chaque page les fragments hébreux présentés comme des citations :
   <blockquote>, ou texte entre guillemets « … » / " … ". La classe `he-q` n'en
   fait pas partie — c'est une classe typographique (RTL + police hébraïque),
   appliquée aussi bien à une citation qu'à la thèse propre de l'auteur.
   DEUX PASSES, et la seconde est nouvelle : le CORPS de la page, ligne à ligne,
   puis ses CHAMPS D'ENTÊTE — meta description, og:, twitter:, JSON-LD. Ces
   derniers ne s'affichent pas à la lecture, mais Google et tout aperçu de partage
   ne lisent que ceux-là, et ce fichier a longtemps écrit noir sur blanc qu'ils
   « n'ont pas à être jugés comme une citation ». Ils portaient 25 occurrences
   d'un verbatim FABRIQUÉ, dont les 15 de « הא קא מתהני ממאור » au siman 69,
   confrontées à rien du tout. Mesuré : 0 → 7 432 citations d'entête examinées
   (Orah Haïm 5 502, Yoré Déa 1 928, Chabbat 2 ; json-ld 5 806, description 895,
   og:description 730, twitter:description 1). Le rapport les compte à part et
   nomme le champ dans le CSV, parce qu'un correcteur qui ne voit que les lignes
   du corps corrige le corps et laisse la fabrication dans la vitrine.
   Est « présenté comme une citation » ce que précède une formule d'annonce
   (תניא, וז״ל, כלשון…) **ou une référence nommée** — « רמב״ם (הלכות תפלה פי״ב
   הי״ג) — "…" ». Nommer sa source revendique le littéral au moins autant qu'une
   formule ; tant que ce second cas manquait, ces citations n'étaient pas
   seulement non résolues, elles n'étaient pas extraites.
2. Résoudre la référence qui les accompagne (daf talmudique — guemara, Rachi ou
   Tossefot —, séif du Choulhan Aroukh, ס״ק de la Michna Beroura, perek/halakha du
   Mishné Torah) en référence Sefaria canonique.
3. Récupérer le texte réel et comparer après normalisation (nikoud, ponctuation,
   guillemets, noms divins, orthographes pleine/défective).

Verdicts
--------
  OK           la citation figure telle quelle dans la source
  VARIANTE     très proche (≥ SEUIL_VARIANTE) — écart orthographique ou coupe
  REF_FAUSSE   le texte existe bien, mais pas là où la page le situe (la vraie
               référence est indiquée) — corriger le renvoi
  INTROUVABLE  absent de la source citée *et* du reste de Sefaria — citation
               vraisemblablement fabriquée, à réécrire. Le reste de Sefaria est
               interrogé par la recherche plein-texte, relancée avec une lettre
               servile en tête (citation d'au moins 4 mots) ; une citation trop
               courte pour cette recherche reste INTROUVABLE dans la source citée,
               mais le rapport la compte à part — « NON CHERCHÉE ailleurs ».
  NON_RESOLU   aucune des références n'a pu être comparée : source injoignable,
               adresse sans texte sur Sefaria, recherche plein-texte muette. Le
               rapport donne la cause par ouvrage, et la porte sort en 3.

Une citation de 3 à 5 mots à qui UN mot manque ou diffère sort VARIANTE (et non plus
INTROUVABLE) si ses mots se retrouvent dans l'ordre, dans une fenêtre à peine plus
large qu'elle, dont deux au moins à l'identique (voir `mots_proches`). Une citation à
ellipse dont chaque côté est court voit ses côtés confrontés séparément.

La langue examinée et le nombre de pages HORS examen sont imprimés : par défaut la porte
ne lit que le français, et ses totaux ne comptent pas les pages -he et -en.

Un fragment de moins de MIN_CITATION lettres n'est pas jugé : entre guillemets,
« תשמישי קדושה » ou « אמירה לנכרי שבות » sont des termes techniques, pas des
citations, et rien n'oblige à les retrouver mot pour mot dans la source voisine.

Usage
-----
  python3 scripts/verifier-citations.py                    # tout le site, FR
  python3 scripts/verifier-citations.py --langues fr,he,en
  python3 scripts/verifier-citations.py --path sources/shabbat/siman-297
  python3 scripts/verifier-citations.py --only-absent      # n'affiche que REF_FAUSSE / INTROUVABLE
  python3 scripts/verifier-citations.py --csv audit/citations-verifiees.csv

Codes de sortie (utilisable comme gate CI)
-----------------------------------------
  0   tout ce qui a été confronté est conforme
  1   il reste des REF_FAUSSE ou des INTROUVABLE — la porte a comparé, et c'est faux
  3   LA PORTE N'A PAS PU COMPARER — prime sur 1. Trois cas :
      · une citation au moins est NON_RESOLU, QUEL QUE SOIT L'OUVRAGE (jusqu'au
        7 octobre 2026, seule la Michna Beroura était surveillée, et NON_RESOLU
        n'entrait pas dans le code de sortie). Le rapport donne la cause par ouvrage :
        « indisponible » (réseau, réponse illisible, recherche plein-texte muette) se
        rejoue ; « illisible » (marqueurs « (א) » de la Michna Beroura) demande
        d'élargir le lecteur ; « adresse_sans_texte » (Sefaria répond que l'adresse
        n'a pas de texte, ou le ס״ק n'existe pas) demande d'OUVRIR la citation ;
      · aucune page examinée (mauvais --path, copie lancée hors du dépôt) ;
      · aucune citation confrontée à un texte.
      Le vert est alors impossible — une porte qui ne compare rien et sort verte est
      pire qu'une porte absente.

Portée du recalage — LIMITE À DÉCLARER
--------------------------------------
Le recalage positionnel des ס״ק ne couvre QUE la Michna Beroura. Quatre ouvrages
frères de la table OUVRAGES sont adressés par la même hypothèse — un ס״ק supposé égal
à l'index du segment — et restent NON RECALÉS. Mesuré sur les simanim 242, 246 et 253,
en lisant les trois premiers segments et en comptant les marqueurs que
RE_MB_MARQUEUR reconnaît :
  · `Magen_Avraham.S.N`        4 / 16 / 43 segments,  0 marqueur lu
  · `Turei_Zahav_on_…OH.S.N`   1 /  6 / 18 segments,  0 marqueur lu
  · `Siftei_Kohen_on_…YD.S.N` 71 / 28 / 12 segments,  0 marqueur lu
    Ces trois-là ouvrent leurs segments sur le lemme commenté (« מצטמק. פי׳ … »),
    sans numéro : aucun décalage n'y est LISIBLE, donc aucun corrigeable par lecture
    de marqueur. S'il en existe un, ce contrôle ne peut pas le voir — ce n'est pas
    « il n'y en a pas ».
  · `Kaf_HaChayim_on_…OH.S.N` 32 / 76 / 103 segments, 0 marqueur lu — et pour une
    autre raison : il MARQUE, « א) [סעיף א׳] אפי׳ מי שצריך לאחרים », mais SANS
    parenthèse ouvrante. Élargir RE_MB_MARQUEUR n'y suffirait pas : au siman 253 le
    marqueur « א) » ouvre DEUX segments consécutifs (le second « א) שם. »), si bien
    qu'un numéro n'y désigne pas un segment unique.
  · Repère de comparaison, même mesure : `Mishnah_Berurah` rend 7/7, 34/34 et 105/106
    marqueurs lus — le seul segment sans marqueur du siman 253 étant sa פתיחה.
Et la limite plus générale, qui vaut pour tout ce fichier : `hebrew_versions()` est
elle aussi un point de défaillance unique, mais ANCIEN — sa panne rend une liste
d'éditions vide, et le code de sortie n'en tient pas compte. Ce n'est pas traité ici.

Numéraux de quatre lettres — ce qui n'était pas lu (24 décembre 2026)
---------------------------------------------------------------------
`gem()` s'arrêtait à trois lettres, donc à 499, et RE_SIMAN_COLLE à deux lettres avant le
gershayim : « תקמ״ז », « תרפ״ה » rendaient None, et une adresse écrite en lettres au-delà
de 499 n'était pas lue — le résolveur retombait sur le siman de la PAGE. Lus désormais, de
« ת״ק » à « תתקע״ד », le gershayim étant exigé au-delà de trois lettres (תקנה, תקלה,
תרצה ne sont pas des nombres) ; la lecture d'un à trois caractères est inchangée,
vérifiée sur les 40 878 chaînes possibles.
⚠️ Le relevé qui avait motivé le correctif comptait « 0 occurrence » : `grep` en locale
POSIX lit `[א-ת]` comme une plage d'OCTETS. Compté en Python : 2 210 numéraux de quatre
lettres ou plus, 124 distincts, dans 1 096 fichiers de 443 simanim.
MESURE, site entier, trois langues, même cache, rapport complet (OK et « sans référence »
compris) : 154 830 citations ; 13 changent de verdict ou de référence, 5 de verdict.
  · gem() seul : 6 changent — 3 gagnées (393, les trois langues : « (שו״ע או״ח תקכ״ח:א) »
    était « sans référence », sort OK contre SA 528:1) et 1 PERDUE (425, page hébraïque :
    un Peri Megadim exact, OK contre son siman 425, cherché au 549 d'une glose de la
    page et sorti non confronté), plus 2 OK dont une des trois références passait à 674
    ou 684. Cause de la perte : le siman de FENÊTRE lu dans une glose entre crochets —
    défaut antérieur, qui touchait déjà 10 citations à trois lettres (voir
    `_sans_gloses`).
  · gem() et la glose écartée (état de ce fichier) : 13 changent, AUCUNE n'est perdue —
    5 passent de « sans référence » à OK (393 ×3, 425 niveau-2-lamdan-he l. 376, Yoré Déa
    106 niveau-4-halakha-he l. 531), 8 gardent leur verdict avec la bonne adresse (243
    index ×6, le Beit Yossef lu au 245 d'une glose « [ב"י סי' רמ"ה …] » ; 252 niveau-1-
    base-he, un Tour lu au 130 d'une responsa « [מהר״י וייל סימן ק״ל] » ; 425 l. 455). Les trois
    citations de 425 touchées par gem() seul retrouvent leur adresse d'avant.
  · RE_SIMAN_COLLE élargi : 0 citation changée.
Jetons lus autrement, journal de la passe : 17, tous des adresses réelles dans leur contexte
— renvois d'Orah Haïm (« סי׳ תקפ״ב », « לקמן סי' תרפ״ה ») et numéros de responsa
(« הריב״ש סי׳ תקי״ג », « הרשב״א סימן תתל״ט ») ; aucun mot, aucune année (תשפ״ו paraît
513 fois et n'est jamais lu en position d'adresse). Cette mesure n'a pas pu départager
REF_FAUSSE et INTROUVABLE : la recherche plein-texte a répondu 403 tout du long (pare-feu
de Sefaria contre l'User-Agent de urllib, depuis la session de mesure) : 346 citations
absentes de leur source sont sorties NON_RESOLU dans les trois passes, à l'identique, à côté
de 65 adresses sans texte.

Ce que la seconde passe NE juge PAS — limite assumée et chiffrée
---------------------------------------------------------------
Dans un champ d'entête, seuls les guillemets TYPOGRAPHIQUES « … » / „ … ” délimitent
une citation. Le « " » n'y est pas un délimiteur, et c'est mesuré : écrit ``&quot;``
dans un attribut et ``\"`` en JSON, il sert de gershayim à l'intérieur d'un mot —
« Rem"a », « אדמו"ר », « הרמ"א », « פ"ט:א ». 987 champs d'entête du dépôt portent un
nombre IMPAIR de « " » hors des blocs « … » ; sur les autres, l'appariement
séquentiel rend 59 fragments dont la plupart commencent AU MILIEU d'un mot. C'est le
défaut documenté au siman 10, et il fabriquerait des citations que la page n'a jamais
écrites. Une minorité de ces 59 sont de vraies citations (vues au siman 89 de Yoré
Déa) : elles ne sont donc pas jugées, et c'est un trou connu, non un trou ignoré.

Le cache disque (scripts/.cache-sefaria/) rend les passages suivants instantanés.
Les deux correctifs de cette révision ne changent RIEN à ce qui est demandé à Sefaria
pour une référence donnée — ils changent ce qui est lu dans la PAGE, et les adresses
nouvelles sont de nouvelles clés. Aucune version de cache n'est donc à incrémenter.
"""

import argparse
import difflib
import hashlib
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, 'scripts', '.cache-sefaria')

SEUIL_VARIANTE = 0.86   # ratio difflib au-dessus duquel on parle de variante et non d'absence
MIN_LETTRES = 12        # en deçà, un fragment est trop court pour conclure quoi que ce soit
# Une vraie citation est une phrase. En deçà de ce seuil on a affaire à un terme
# technique mis entre guillemets par l'auteur (« תשמישי קדושה », « אמירה לנכרי שבות »),
# que rien n'oblige à figurer mot pour mot dans la source voisine.
MIN_CITATION = 25
# …MAIS UNE CITATION COURTE MUNIE D'UNE RÉFÉRENCE PRÉCISE SE JUGE QUAND MÊME.
#
# Le 19 septembre 2026, quatre citations fabriquées ont été trouvées dans Yoré Déa, sur
# des pages en ligne et vertes à toutes les portes. La plus grave — « אין אנו נוהגין
# להוציאה », attribuée au Rama, 136 occurrences, sur une LIGNE DE PSAK du niveau 4
# référencée « Choul'han Aroukh YD 187:1 » — compte VINGT-DEUX lettres. Le seuil de 25 la
# couvrait, et avec elle un psak inversé : la glose réelle du Rama au séif 1 est une
# rigueur (ונאסרה על בעלה), la page en faisait un allègement. La dernière des quatre en
# compte vingt-trois.
#
# Le seuil existe pour ne pas accuser un terme technique mis entre guillemets — et un
# terme technique ne porte pas de référence. Quand l'auteur ÉCRIT la référence à côté de
# sa citation, il ne nomme plus un concept : il affirme que la source dit ces mots-là. Ce
# seuil-ci s'applique alors, et il est bien plus bas.
MIN_CITATION_REFERENCEE = 12
# La référence doit se trouver au voisinage de la citation, pas n'importe où sur la ligne.
FENETRE_REF = 200


# ─────────────────────────────── Sefaria ───────────────────────────────

def _get(url, tries=3):
    """GET JSON. Un 400/404 qui PORTE un message d'erreur Sefaria est une RÉPONSE, pas une panne.

    Sefaria répond 404 avec un corps JSON à une adresse qui n'existe pas — « We have no
    text for Shulchan Arukh, Orach Chayim 239:6. », « Mishnah Berakhot ends at Chapter
    9. » (mesuré le 7 octobre 2026 sur l'API v3). Ce corps était jeté : l'exception
    rendait « HTTP Error 404 », indiscernable d'une coupure réseau, rejouée trois fois
    avec six secondes d'attente à CHAQUE exécution (une erreur n'est jamais mise en
    cache). On garde désormais le message, marqué `http`, ce qui le sort de `_echec` :
    « cette adresse n'a pas de texte » et « Sefaria n'a pas répondu » ne se confondent
    plus, et ils n'appellent pas la même conduite (voir ECHECS_SOURCE).
    """
    for i in range(tries):
        try:
            with urllib.request.urlopen(url, timeout=45) as r:
                return json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            if e.code in (400, 404):
                try:
                    corps = json.loads(e.read().decode())
                except Exception:
                    corps = None
                if isinstance(corps, dict) and corps.get('error'):
                    return {'error': str(corps['error']), 'http': e.code}
            if i == tries - 1:
                return {'error': str(e)}
            time.sleep(2 * (i + 1))
        except Exception as e:
            if i == tries - 1:
                return {'error': str(e)}
            time.sleep(2 * (i + 1))


def _echec(data):
    """Une réponse d'erreur réseau, pas un verdict sur le texte."""
    return isinstance(data, dict) and set(data) == {'error'}


def _cached(key, produce):
    """Cache disque — mais JAMAIS une erreur réseau.

    Un 503/504 de Sefaria mis en cache se comporte ensuite comme un verdict :
    le daf devient introuvable pour toutes les exécutions suivantes, et des
    citations parfaitement exactes ressortent INTROUVABLE ou NON_RESOLU. C'est
    arrivé — 36 entrées d'erreur figées empoisonnaient Berakhot 59a pour tout
    le dépôt. On relit donc l'erreur à chaque fois plutôt que de la mémoriser,
    et une entrée d'erreur déjà présente est purgée à la lecture.
    """
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, hashlib.sha1(key.encode()).hexdigest()[:20] + '.json')
    if os.path.exists(path):
        try:
            data = json.load(open(path, encoding='utf-8'))
        except Exception:
            os.remove(path)
        else:
            if not _echec(data):
                return data
            os.remove(path)   # entrée empoisonnée héritée d'une exécution précédente
    data = produce()
    if not _echec(data):
        json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False)
    return data


def hebrew_versions(book):
    """Titres de toutes les éditions hébraïques d'un ouvrage.

    Indispensable : Sefaria sert par défaut l'édition Davidson du Talmud, dont le
    texte diffère par endroits du Vilna imprimé auquel se réfèrent les pages du site
    (ברכות ג׳ ע״א : « אוי שהחרבתי » chez Davidson, « אוי לבנים שבעונותיהם החרבתי »
    dans le Vilna/Wikisource). Comparer à une seule édition fabrique des faux positifs.
    """
    data = _cached('versions::' + book, lambda: _get(
        'https://www.sefaria.org/api/texts/versions/' + urllib.parse.quote(book, safe=',._-')))
    if not isinstance(data, list):
        return []
    return [v['versionTitle'] for v in data
            if v.get('language') == 'he' and v.get('versionTitle')]


def locate(frag):
    """Où ce texte se trouve-t-il réellement dans Sefaria ? (recherche exacte)

    Permet de distinguer les deux cas que « absent de la source citée » recouvre :
    une citation *fabriquée* (introuvable nulle part) et une citation *exacte
    rattachée à la mauvaise référence* — qui appellent des corrections différentes.
    """
    q = re.sub(r'\s+', ' ', re.sub(r'[«»"„”\[\]]', '', frag)).strip()
    q = max((p.strip() for p in re.split(r'…|\.\.\.', q)), key=len)[:180]
    if n_letters(q) < MIN_CITATION_REFERENCEE:
        # ⚠️ REFUS DE CHERCHER, et non « rien trouvé ». Rendre [] ici faisait conclure
        # INTROUVABLE — « absente de tout Sefaria » — sur une citation que l'on n'avait
        # cherchée nulle part : c'est le cas de toute citation à ellipse dont chaque
        # côté fait moins de MIN_CITATION_REFERENCEE lettres (« וקשרתם… ודברת בם »).
        LOCATE_STATS['refus'] += 1
        return None

    def ask(q):
        def produire():
            body = json.dumps({'query': q, 'type': 'text', 'field': 'exact',
                               'size': 4}).encode()
            req = urllib.request.Request('https://www.sefaria.org/api/search-wrapper',
                                         data=body,
                                         headers={'Content-Type': 'application/json'})
            for i in range(3):
                try:
                    with urllib.request.urlopen(req, timeout=45) as r:
                        return json.loads(r.read().decode())
                except Exception as e:
                    if i == 2:
                        return {'error': str(e)}
                    time.sleep(2 * (i + 1))
        data = _cached('search::' + q, produire)
        if not isinstance(data, dict) or 'error' in data:
            return None
        out = []
        for h in data.get('hits', {}).get('hits', []):
            ref = re.sub(r'\s*\(.*$', '', h.get('_id', ''))
            if ref:
                out.append(ref)
        return out

    LOCATE_STATS['recherches'] += 1
    out = ask(q)
    if out is None:
        # La recherche n'a pas répondu : on ne sait pas, et INTROUVABLE serait un
        # verdict rendu sur une panne. L'appelant en fait un NON_RESOLU « indisponible ».
        LOCATE_STATS['pannes'] += 1
        return None
    if out:
        return out
    # ─── LE PRÉFIXE SERVILE ───
    # `field: exact` apparie des JETONS ENTIERS. Une citation qui commence au milieu
    # d'un mot de la source — la page coupe la particule — n'y est donc pas trouvée :
    # « חל עליו שם בית הכסא » rend 0 hit, quand « שחל עליו שם בית הכסא » rend
    # Shulchan Arukh HaRav OH 83:1 (mesuré le 7 octobre 2026). Le verdict était
    # INTROUVABLE (« absente de tout Sefaria ») au lieu de REF_FAUSSE. On relance avec
    # chacune des lettres serviles collée au premier mot. Seulement après un zéro, et
    # le cache rend les passages suivants gratuits.
    # ⚠️ PAS SOUS QUATRE MOTS. Mesuré au siman 9 : « כל המינים מדאורייתא » (trois mots,
    # attribué aux Tossefot de Menahot 39b) devenait, une fois préfixé d'un ב, un hit
    # dans Penei Yehoshua sur Chabbat 27b — trois mots génériques retrouvés par hasard
    # dans un autre livre, et une piste de correction fausse. Le témoin réel en a cinq.
    if len(q.split()) < SERVILE_MIN_MOTS:
        return []
    for lettre in SERVILES:
        res = ask(lettre + q)
        if res:
            LOCATE_STATS['par_servile'] += 1
            return [r + ' (avec « %s » servile en tête)' % lettre for r in res]
    return []


# Les lettres qui se collent en tête d'un mot hébreu (ו, ש, ד, ב, כ, ל, ה, מ).
SERVILES = 'שודבכלהמ'
SERVILE_MIN_MOTS = 4
# Ce que `locate` a fait, pour que le rapport le dise : une recherche refusée (trop
# courte) ou en panne n'est pas une recherche vide.
LOCATE_STATS = {'recherches': 0, 'refus': 0, 'pannes': 0, 'par_servile': 0}


def hebrew_title(book):
    """Titres hébreux d'un ouvrage Sefaria (« Job » → [« איוב »])."""
    data = _cached('index::' + book, lambda: _get(
        'https://www.sefaria.org/api/v2/index/' + urllib.parse.quote(book, safe=',._-')))
    if not isinstance(data, dict):
        return []
    return [x for x in ([data.get('heTitle')] + (data.get('heTitleVariants') or [])) if x]


def bien_attribuee(frag, window):
    """La page situe-t-elle correctement ce texte, dans un ouvrage que le
    résolveur de références ne sait pas lire ?

    Le résolveur couvre le Talmud, le Choulhan Aroukh et la Michna Beroura ; il
    ignore le Tanakh et les nossei kelim. Un verset correctement attribué — « ועליו
    נאמר \'לאחז בכנפות הארץ\' (איוב ל״ח) » — se retrouvait donc confronté au daf cité
    à côté. On demande à Sefaria où le texte se trouve réellement, et si le nom de
    cet ouvrage figure au voisinage de la citation, l'attribution de la page est juste.
    """
    for ref in locate(frag) or []:
        book = re.split(r'\s+\d|:', ref)[0].strip()
        if any(he in window for he in hebrew_title(book)):
            return ref
        if book and book.lower() in window.lower():
            return ref
    return ''


def _flat(x, out):
    if isinstance(x, str):
        out.append(x)
    elif isinstance(x, list):
        for y in x:
            _flat(y, out)
    return out


def fetch(ref):
    """Segments hébreux d'une référence Sefaria, **toutes éditions hébraïques réunies**.

    Un ס״ק de Michna Beroura passe d'abord par ``mb_recale`` : l'adresse Sefaria
    d'un ס״ק n'est pas son numéro (voir la note de ce résolveur). Une adresse que
    l'on ne sait pas recaler rend None — donc NON_RESOLU — plutôt qu'un texte
    voisin ramassé au hasard.
    """
    demande = ref
    ref = mb_recale(ref)
    if ref is None:
        _echec_source(demande, *MB_DERNIER_ECHEC)
        return None
    book = re.split(r'[.]\d|[.][א-ת]', ref)[0].replace('_', ' ')
    titles = hebrew_versions(book)
    qs = '?return_format=text_only&version=hebrew'
    for t in titles[:6]:
        qs += '&version=' + urllib.parse.quote('hebrew|' + t)
    data = _cached(ref + '::multi', lambda: _get(
        'https://www.sefaria.org/api/v3/texts/' + urllib.parse.quote(ref, safe=',._-') + qs))
    if not isinstance(data, dict):
        _echec_source(demande, 'indisponible', 'réponse non JSON')
        return None
    if 'error' in data:
        if data.get('http'):
            # Sefaria a RÉPONDU : cette adresse n'a pas de texte (« ends at Siman 697 »,
            # « We have no text for … »). La source est jointe ; c'est l'adresse qui
            # est vide — lue de travers par le résolveur, ou fausse dans la page.
            _echec_source(demande, 'adresse_sans_texte', data['error'])
        else:
            _echec_source(demande, 'indisponible', data['error'])
        return None
    # Le « ref » servi doit être celui demandé : Sefaria rend 200 et un texte plus large
    # (le livre, le siman) sur une adresse mal formée. On compare les numéros de fin.
    servi = str(data.get('ref') or '')
    voulu = re.findall(r'\d+[ab]?', ref.split(',')[-1].split('.', 1)[-1]) if '.' in ref else []
    if voulu and servi and re.findall(r'\d+[ab]?', servi)[-len(voulu):] != voulu:
        # Sefaria a répondu, mais pour autre chose (au siman 174, « Berakhot.174b » —
        # le traité n'a que 64 folios — sert le LIVRE ENTIER, ref « Berakhot ») : ce
        # n'est pas une panne à rejouer, c'est une adresse que la source n'a pas.
        _echec_source(demande, 'adresse_sans_texte', 'ref servi inattendu : %r' % servi)
        return None
    segs = []
    for v in data.get('versions') or []:
        if v.get('language') == 'he':
            segs += _flat(v.get('text'), [])
    if not segs:
        # Adresse juste, réponse sans erreur, texte VIDE : l'ouvrage ou le siman n'est
        # pas numérisé à cet endroit (Yoré Déa 169 dans le Choul'han Aroukh).
        _echec_source(demande, 'adresse_sans_texte', 'réponse sans segment hébreu')
        return None
    return segs


# ─────────── Ce que la porte n'a PAS pu comparer, et pourquoi — TOUT OUVRAGE ───────────
#
# Le détecteur « PORTE AVEUGLE » ne couvrait que la Michna Beroura. Or la panne d'UN appel
# à Sefaria, pour n'importe quel ouvrage, envoie la citation en NON_RESOLU, et le code de
# sortie ignorait NON_RESOLU : la porte pouvait rendre 0 en n'ayant rien comparé. Chaque
# échec de `fetch` est désormais consigné avec sa cause, et le rapport les rend par
# ouvrage. Trois causes, qui n'appellent pas la même conduite :
#   · indisponible       — réseau, réponse illisible, recherche muette : REJOUER ;
#   · illisible          — Michna Beroura sans marqueurs « (א) » : ÉLARGIR le lecteur ;
#   · adresse_sans_texte — Sefaria a répondu que cette adresse n'a pas de texte, ou a
#                          servi un autre ref (le livre entier), ou le ס״ק n'existe
#                          pas dans ce siman : OUVRIR la citation — le
#                          résolveur a mal lu la référence, ou la page la donne fausse.
ECHECS_SOURCE = {}


def _echec_source(ref, cause, detail=''):
    ECHECS_SOURCE.setdefault(ref, (cause, detail))


def _ouvrage(ref):
    """« Mishnah_Berurah.237.3 » → « Mishnah_Berurah » ; « Berakhot.26a » → « Berakhot »."""
    return re.split(r'\.(?=\d)', ref.split(' (')[0], maxsplit=1)[0]


# ─────────────────────────── Normalisation hébraïque ───────────────────────────

NIKUD = re.compile(r'[֑-ׇ]')
NONHEB = re.compile(r'[^א-ת]')

# Abréviations développées avant comparaison : les pages écrivent « הקב״ה » là
# où l'édition Sefaria imprime « הקדוש ברוך הוא ».
#
# Les trois graphies du gershayim doivent être couvertes : ״ (U+05F4) que le
# site emploie, " (ASCII) que Sefaria imprime, et ׳׳ (deux geresh). Elles
# étaient auparavant listées à la main, et plusieurs sigles n'existaient qu'en
# U+05F4 — une citation exacte contenant « כ"ש » ou « ר"ל » tel que Sefaria
# l'imprime ressortait alors en VARIANTE. On dérive donc les variantes.
_ABBREV_BASE = [
    ('הקב״ה', 'הקדוש ברוך הוא'),
    ('ת״ר', 'תנו רבנן'),
    ('ב״ש', 'בית שמאי'),
    ('ב״ה', 'בית הלל'),
    ('רשב״י', 'רבי שמעון בר יוחאי'),
    ('ריב״ל', 'רבי יהושע בן לוי'),
    ('רנב״י', 'רב נחמן בר יצחק'),
    ('ר״ל', 'ריש לקיש'),
    ('אעפ״י', 'אף על פי'),
    ('אע״פ', 'אף על פי'),
    ('כ״ש', 'כל שכן'),
    ('ק״ו', 'קל וחומר'),
    ('אא״כ', 'אלא אם כן'),
]


def _graphies(sigle):
    """Les trois écritures d'un sigle : ״ (U+05F4), " (ASCII), ׳׳ (deux geresh)."""
    return [sigle, sigle.replace('\u05f4', '"'), sigle.replace('\u05f4', '\u05f3\u05f3')]


_ABBREV = [(g, dev) for sig, dev in _ABBREV_BASE for g in dict.fromkeys(_graphies(sig))]
_ABBREV += [('ה\u05f3', 'ה'), ("ה'", 'ה')]

# Variantes graphiques qui ne changent pas le texte
_SUBS = [
    ('אלהים', 'אלקים'), ('אלוקים', 'אלקים'),
    ('ירושלים', 'ירושלם'),
]
# Le Tétragramme doit être borné par des non-lettres. Appliqué sans borne et APRÈS
# suppression des espaces, il mutilait des citations exactes : « …אָסוּר בַּהֲנָיָה.
# וְהַשּׁוֹתֶה… » se réduisait à `בהניהוהשותה`, où la suite `יהוה` naît de la seule
# soudure de deux mots — et la citation, amputée, était déclarée absente de sa
# source. N'importe quel « …יה ו… » produisait le même faux négatif : 98 citations
# du site sont dans ce cas.
_TETRA = re.compile(r'(?<![א-ת])יהוה(?![א-ת])')


def norm(s):
    """Réduit un texte hébreu à ses seules consonnes, pour comparaison."""
    s = html.unescape(s)
    for a, b in _ABBREV:
        s = s.replace(a, b)
    s = NIKUD.sub('', s)
    # tant que les espaces sont là, les frontières de mots ont encore un sens
    s = _TETRA.sub('ה', s)
    for a, b in _SUBS:
        s = s.replace(a, b)
    return NONHEB.sub('', s)


def n_letters(s):
    return len(NONHEB.sub('', NIKUD.sub('', s)))


# ─────────────────────────── Résolution des références ───────────────────────────

GEMATRIA = {'א': 1, 'ב': 2, 'ג': 3, 'ד': 4, 'ה': 5, 'ו': 6, 'ז': 7, 'ח': 8, 'ט': 9,
            'י': 10, 'כ': 20, 'ך': 20, 'ל': 30, 'מ': 40, 'ם': 40, 'נ': 50, 'ן': 50,
            'ס': 60, 'ע': 70, 'פ': 80, 'ף': 80, 'צ': 90, 'ץ': 90, 'ק': 100, 'ר': 200,
            'ש': 300, 'ת': 400}


# Un numéral de QUATRE LETTRES OU PLUS ne peut s'écrire que d'une seule façon : la
# centaine en tête est un ת (une ou deux fois), éventuellement complété d'un ק, ר ou ש,
# puis au plus une dizaine et au plus une unité — ou ט״ו / ט״ז à leur place.
#   תקמ״ז = ת־ק־מ־ז = 400+100+40+7 = 547 · תרצ״ז = 697 · תקט״ו = 515 · תתקע״ד = 974
# (Les dizaines vont de י à צ dans l'alphabet, les unités de א à ט, finales comprises.)
_RE_GEM_LONG = re.compile(r'ת{1,2}[קרש]?(?:ט[וז]|[י-צ]?[א-ט]?)')


def gem(s):
    """Valeur d'un nombre écrit en lettres hébraïques, ou None si ce n'en est pas un.

    Le contrôle de forme est indispensable : sans lui, « ספק ברכות להקל » se lit
    « Berakhot » + gematria(להקל)=165, et l'outil part chercher un folio 165 dans un
    traité qui en compte 64. Un numéral hébreu s'écrit par valeurs décroissantes
    (ק־י־ז), ce que « להקל » (30-5-100-30) ne respecte pas.

    ⚠️ JUSQU'AU 24 DÉCEMBRE 2026, CETTE FONCTION S'ARRÊTAIT À TROIS LETTRES, donc à 499 :
    « תקמ״ז » rendait None, et toute adresse écrite en lettres au-delà de 499 — un siman
    d'Orah Haïm entre 500 et 697 — n'était pas lue. Le résolveur retombait alors sur le
    siman de la PAGE. Mesure avant/après : voir « Numéraux de quatre lettres » dans
    l'entête de ce fichier.

    Quatre lettres et plus : deux exigences, et aucune ne vaut pour trois lettres ou
    moins, dont la lecture n'a pas changé.
      · LE GERSHAYIM AVANT LA DERNIÈRE LETTRE. Sans lui, la seule forme ne suffit pas :
        des mots ordinaires de quatre lettres décroissent comme un numéral — תקנה (555),
        תקלה (535), תרצה (695), תשכח (728), תשלח (738). Un numéral porte son gershayim,
        un mot non : c'est le garde-fou de RE_SK_NU et de RE_SIMAN_COLLE.
      · LA FORME `_RE_GEM_LONG` (ת en tête, une lettre par ordre de grandeur). La simple
        décroissance admettrait deux dizaines à la suite — « תקלי״ז » (400-100-30-10-7)
        — comme elle admet, à trois lettres, « ששה » (300-300-5 = 605).
    La valeur est rendue telle quelle, même au-delà de 697 (תתקע״ד = 974) : dire si une
    adresse existe revient à l'appelant et à Sefaria, pas au lecteur de nombres.
    """
    brut = s
    s = re.sub(r'["\'״׳]', '', s)
    if not s or any(c not in GEMATRIA for c in s):
        return None
    if len(s) > 3:
        if not re.fullmatch(r'[א-ת]+["״][א-ת]', brut) or not _RE_GEM_LONG.fullmatch(s):
            return None
        return sum(GEMATRIA[c] for c in s)
    vals = [GEMATRIA[c] for c in s]
    if vals in ([10, 6], [10, 7]):        # ט״ו / ט״ז s'écrivent ainsi par convention
        return sum(vals)
    if any(a < b for a, b in zip(vals, vals[1:])):
        return None
    return sum(vals)


# ───────────── Michna Beroura : l'adresse d'un ס״ק n'est pas son numéro ─────────────
#
# Dans `Mishnah_Berurah.N`, Sefaria sert les segments du siman dans l'ordre du
# livre — et ce premier segment est PARFOIS la פתיחה, l'introduction non numérotée
# que le Hafets Haïm place en tête de certains simanim. Quand elle est là, tout
# est décalé d'un cran : l'adresse `Mishnah_Berurah.248.36` ne sert pas le ס״ק לו
# mais le ס״ק לה. MESURÉ, et c'est le cas témoin de ce correctif :
#
#   page  sources/shabbat/siman-248/niveau-2-lamdan.html:551
#         « אבל במקום שלא נהגו להקל אין כדאי לכתחלה להקל … » (משנה ברורה רמ״ח ס״ק ל״ו)
#   Sefaria, Mishnah_Berurah.248.36 → « (לה) והליכת שיירא — ודעת מ״א … אין להקל »
#   Sefaria, segment portant le marqueur (לו) → « … אבל במקום שלא נהגו להקל … »
#
# La citation est exacte et la page a raison ; c'est le résolveur qui la confrontait
# au ס״ק voisin. Toutes les citations de Michna Beroura d'un siman à פתיחה étaient
# dans ce cas — dans les DEUX sens : une citation juste opposée au mauvais texte, et
# une citation réellement mal rattachée absoute parce que le décalage la ramenait
# par hasard sur le ס״ק qui la porte.
#
# ⚠️ LE DÉCALAGE SE MESURE, JAMAIS NE SE SUPPOSE, et « +1 partout » serait faux :
# la פתיחה est là au siman 248, elle n'y est PAS aux simanim 250 et 251. On ne
# calcule donc aucun décalage — ON LIT LE MARQUEUR « (א) », « (לה) » que le texte
# porte lui-même, et on cherche le segment qui porte le numéro revendiqué.
#
# RECENSEMENT, et il est EXHAUSTIF, non un plancher : les 697 simanim d'Orah Haïm de
# `Mishnah_Berurah` interrogés un par un, « a une פתיחה » signifiant que le marqueur
# « (א) » n'ouvre PAS le segment d'index 0. ONZE simanim : 69, 178, 211, 243, 248,
# 253, 308, 317, 319, 337, 645 — et zéro siman illisible une fois les deux formes de
# marqueur lues. Le recensement ne dit pas combien de citations en dépendent : les
# simanim que le dépôt NOMME avec un ס״ק de Michna Beroura sont 224, et cinq d'entre
# eux sont dans cette liste (211, 243, 248, 253, 308). Au 308, aucune citation réelle
# n'est en jeu — ce qui pointe vers lui est le faux positif de guématrie de RE_MB.
#
# Un siman dont les marqueurs ne se lisent pas est déclaré NON RECALABLE et compté :
# sa citation part en NON_RESOLU, ET LA PORTE SORT EN 3 — n'avoir rien comparé n'est
# pas un résultat vert. Deviner vaudrait confronter au mauvais texte, ce qui est
# précisément le défaut réparé ici.
RE_MB_REF = re.compile(r'^Mishnah_Berurah\.(\d{1,3})\.(\d{1,3})$')
# Le marqueur ouvre le segment : « (כח) והעולה לארץ ישראל - … ». Une lettre à
# quatre caractères n'est pas un numéral ; le gershayim est accepté sans être exigé,
# Sefaria imprimant « (לה) » sans lui.
#
# ⚠️ DEUX FORMES, ET N'EN LIRE QU'UNE RENDAIT 35 SIMANIM ILLISIBLES. Sefaria écrit le
# marqueur entre PARENTHÈSES sur la quasi-totalité de l'ouvrage — mais entre ACCOLADES
# sur un bloc entier : « {א} ביום נ׳ לספירת העומר וכו׳ - … ». Mesuré sur les 697
# simanim : 32 simanim du bloc 494-529 emploient « {n} » (le 525 est le seul de sa
# plage à employer « (n) »), et ils étaient TOUS déclarés sans marqueur lisible. Tant
# que le code de sortie ignorait ce cas, cela ne coûtait « que » des citations non
# confrontées ; maintenant qu'une source illisible fait sortir la porte en 3, c'eût été
# une classe entière de rouges imaginaires — le mutisme échangé contre du bruit.
# Aucune autre forme n'a été relevée : ni crochets, ni chevrons.
#
# ⚠️ ET LE MARQUEUR N'OUVRE PAS TOUJOURS LE SEGMENT. Aux simanim 505, 509 et 515,
# Sefaria colle le ס״ק א à la fin de la פתיחה, sans séparateur :
# « …ויתבאר לקמיה:{א} עומדת לאכילה - … ». Le ס״ק א EST dans le segment 0, et l'y
# rattacher est la vérité ; l'ignorer le faisait passer pour inexistant. On accepte
# donc un marqueur en tête de segment OU immédiatement après un deux-points — la
# ponctuation par laquelle la Michna Beroura ferme chacun de ses ס״ק —, la lecture en
# tête gardant la priorité pour qu'un marqueur intérieur ne puisse que COMBLER un trou,
# jamais déplacer un ס״ק déjà situé.
RE_MB_MARQUEUR = re.compile(r'^[({]\s*([א-ת]{1,3}["\u05f4\u05f3\']?[א-ת]?)\s*[)}]')
RE_MB_MARQUEUR_INTERNE = re.compile(r':\s*[({]\s*([א-ת]{1,3}["\u05f4\u05f3\']?[א-ת]?)\s*[)}]')
RE_BALISE = re.compile(r'<[^>]+>')

# Compteurs de transparence. Une porte qui ne dit pas combien de fois elle a
# comparé, et sur quoi, ne se relit pas.
#
# ⚠️ ET CE RECALAGE A INTRODUIT UN POINT DE DÉFAILLANCE UNIQUE DONT L'ÉCHEC LAISSAIT
# LA PORTE VERTE — le défaut le plus grave qu'un garde-fou puisse avoir, et il est né
# de sa propre réparation. Interroger `Mishnah_Berurah.N` avant toute citation de
# Michna Beroura veut dire que la panne de ce seul endpoint fait partir TOUTES les
# citations MB du siman en « Référence non résolue », lesquelles ne comptent ni dans
# INTROUVABLE ni dans REF_FAUSSE : le code de sortie restait 0. MESURÉ — `_get`
# forcé à un 503 sur les seules URL /texts/Mishnah_Berurah.*, cache des marqueurs
# purgé, siman 248 : « Référence non résolue : 17 · non recalables : 16 » et
# « CODE DE SORTIE : 0 ». L'entête annonce « utilisable comme gate CI » : un gate lu
# par son code de sortie passait donc au vert en n'ayant RIEN comparé, et ce mode de
# défaillance n'existait pas pour la Michna Beroura avant le recalage.
#
# On sépare donc trois choses que « non recalable » confondait, parce qu'elles
# appellent trois conduites différentes :
#   · SOURCE INDISPONIBLE — réseau muet, réponse portant un autre ref, aucun segment.
#     La porte n'a pas comparé ; elle doit le dire et SORTIR NON NULLE (code 3).
#     Rejouer suffit d'ordinaire.
#   · MARQUEURS ILLISIBLES — Sefaria sert bien le siman, mais son texte ne porte pas
#     les « (א) » sur lesquels le recalage se fonde. La porte n'a pas comparé non
#     plus : même sortie non nulle, mais le remède est ici d'élargir le lecteur de
#     marqueurs, pas de rejouer.
#   · ס״ק REVENDIQUÉ INEXISTANT — la source est lue, ses ס״ק sont connus, et le
#     résolveur en nomme un qui n'y est pas. Ce n'est PAS une panne de la porte, et
#     ce n'est PAS un constat sur la page non plus : compté et dénombré pour que
#     « non recalables » ne cache rien, et sans être présenté comme un défaut.
#     (Révision du 7 octobre 2026 : il fait sortir en 3 — « adresse_sans_texte » —
#     QUAND LA CITATION N'A RIEN D'AUTRE À QUOI ÊTRE CONFRONTÉE ; c'est alors une
#     citation non comparée, et le code de sortie ne peut plus l'ignorer.) MESURÉ — 14 couples (siman, ס״ק) sur les 1 077 que le
#     dépôt nomme ; SEPT ouverts à la main, SEPT faux, tous de la même cause, qui est
#     ANTÉRIEURE à ce recalage : RE_MB n'a AUCUNE frontière de mot, ni à gauche ni à
#     droite, et se déclenche À L'INTÉRIEUR de « רמב״ם ». Dans « רמב״ם : שלא תהא שבת
#     קלה », elle lit le « מב » de Rambam, prend le « ״ם » qui suit pour un siman
#     (guématria 40), le deux-points pour le séparateur, et « שלא » pour un ס״ק
#     (ש=300 + ל=30 + א=1 = 331) : d'où « MB 40 ס״ק 331 ». La table OUVRAGES, elle,
#     écrit bien « (?<![א-ת])מ["״]ב(?![א-ת]) ». RE_MB n'est PAS corrigée ici : la
#     réparer déplacerait l'extraction de références de tout le dépôt, ce qui est un
#     autre chantier et ne doit pas être mêlé à celui-ci. La cause est nommée pour
#     qu'il soit pris. `verifier-etiquettes.py` reste le contrôle qui répond de
#     l'existence d'un ס״ק.
MB_STATS = {'refs': 0, 'recalees': 0, 'identiques': 0, 'non_recalables': 0,
            'simanim_petiha': set(), 'simanim_indisponibles': {},
            'simanim_sans_marqueur': set(), 'sk_absents': []}

# Mémo de session. Le cache DISQUE ne retient jamais une panne — et c'est la bonne
# règle — mais sans mémo un siman en panne était réinterrogé à chaque citation : le
# siman 248 en porte dix-sept, soit dix-sept appels à un endpoint déjà connu muet.
_MB_MEMO = {}
# Cause du dernier refus de `mb_recale`, relue par `fetch` pour ECHECS_SOURCE.
MB_DERNIER_ECHEC = ('indisponible', '')


def _mb_marqueurs(siman):
    """{numéro de ס״ק → index 0 du segment} lu DANS le texte de Mishnah_Berurah.N.

    On interroge l'édition par défaut, en un seul appel : c'est elle que l'API
    adresse par `Mishnah_Berurah.N.k`, et c'est donc son indexation qu'il faut lire.
    Réunir plusieurs éditions comme le fait ``fetch`` concaténerait leurs segments
    et détruirait justement l'index qu'on cherche.

    Le cache ne retient JAMAIS un résultat vide : un unique 503 de Sefaria rendrait
    sinon la Michna Beroura non recalable pour toujours, et la porte muette.

    Rend le dictionnaire `{'idx': …, 'total': …}` en cas de succès, ou
    `{'panne': 'indisponible'|'sans_marqueur', 'motif': '…'}` — jamais None : le
    motif de l'échec est ce qui décide du code de sortie, et l'écraser en None était
    précisément ce qui laissait la porte verte sur une source injoignable.
    """
    def produire():
        data = _get('https://www.sefaria.org/api/texts/Mishnah_Berurah.%d'
                    '?context=0&pad=0' % siman)
        if _echec(data) or not isinstance(data, dict):
            return {'error': 'indisponible/réseau: %s'
                    % (data.get('error') if isinstance(data, dict) else type(data).__name__)}
        he = data.get('he') or []
        he = _flat(he, [])
        # Le « ref » qui ne trompe pas : la réponse doit porter sur CE siman.
        # `Mishnah_Berurah_on_Shulchan_Arukh,_Orach_Chayim.N` rend 200 et le LIVRE
        # ENTIER ; le bon ref finit par le numéro du siman.
        if not re.search(r'\b%d$' % siman, str(data.get('ref', ''))):
            return {'error': 'indisponible/ref inattendu: %r' % data.get('ref')}
        if not he:
            return {'error': 'indisponible/aucun segment'}
        propres = [RE_BALISE.sub('', NIKUD.sub('', seg)).strip() for seg in he]
        idx = {}
        for i, seg in enumerate(propres):
            m = RE_MB_MARQUEUR.match(seg)
            if not m:
                continue
            n = gem(m.group(1))
            if n and str(n) not in idx:
                idx[str(n)] = i
        # Second passage : un ס״ק collé à la fin du segment précédent (cf. la note de
        # RE_MB_MARQUEUR_INTERNE). Il ne peut que combler un trou.
        for i, seg in enumerate(propres):
            for m in RE_MB_MARQUEUR_INTERNE.finditer(seg):
                n = gem(m.group(1))
                if n and str(n) not in idx:
                    idx[str(n)] = i
        if not idx:
            return {'error': 'sans_marqueur/aucun marqueur lisible'}
        return {'idx': idx, 'total': len(he)}

    # Le mémo de session épargne les appels répétés à un siman déjà connu en panne,
    # sans jamais écrire une panne sur le disque.
    if siman in _MB_MEMO:
        return _MB_MEMO[siman]
    data = _cached('mb-marqueurs-v2::%d' % siman, produire)
    if isinstance(data, dict) and 'idx' in data:
        out = data
    else:
        motif = (data or {}).get('error', 'indisponible/inconnu') \
            if isinstance(data, dict) else 'indisponible/inconnu'
        genre, _, detail = motif.partition('/')
        out = {'panne': genre if genre in ('indisponible', 'sans_marqueur') else 'indisponible',
               'motif': detail or motif}
        _MB_MEMO[siman] = out
    return out


def mb_recale(ref):
    """`Mishnah_Berurah.S.N` → l'adresse Sefaria du segment qui porte le ס״ק N.

    Rend la référence inchangée pour tout ce qui n'est pas un ס״ק de Michna
    Beroura, et None quand le siman n'est pas recalable — en consignant AU PASSAGE
    laquelle des trois causes a joué, parce que deux d'entre elles signifient que la
    porte n'a rien comparé et doivent la faire sortir non nulle (voir MB_STATS).
    """
    m = RE_MB_REF.match(ref or '')
    if not m:
        return ref
    siman, sk = int(m.group(1)), int(m.group(2))
    MB_STATS['refs'] += 1
    global MB_DERNIER_ECHEC
    table = _mb_marqueurs(siman)
    if 'idx' not in table:
        MB_STATS['non_recalables'] += 1
        if table.get('panne') == 'sans_marqueur':
            MB_STATS['simanim_sans_marqueur'].add(siman)
            MB_DERNIER_ECHEC = ('illisible', 'Mishnah_Berurah.%d sans marqueur lisible' % siman)
        else:
            MB_STATS['simanim_indisponibles'].setdefault(siman, table.get('motif', ''))
            MB_DERNIER_ECHEC = ('indisponible', table.get('motif', ''))
        return None
    if table['idx'].get('1') not in (0, None):
        MB_STATS['simanim_petiha'].add(siman)
    i = table['idx'].get(str(sk))
    if i is None:
        # La source est lue et ses ס״ק sont connus, et la référence EXTRAITE nomme un
        # ס״ק que ce siman ne porte pas. Ce n'est pas une panne — mais ce n'est pas
        # non plus un défaut de la page tant qu'on n'a pas écarté le faux positif de
        # RE_MB décrit dans la note de MB_STATS : sept sur sept l'étaient.
        MB_STATS['non_recalables'] += 1
        hi = max((int(k) for k in table['idx']), default=0)
        MB_STATS['sk_absents'].append((siman, sk, hi))
        MB_DERNIER_ECHEC = ('adresse_sans_texte',
                            'MB %d n\'a pas de ס״ק %d (il s\'arrête à %d)' % (siman, sk, hi))
        return None
    if i + 1 == sk:
        MB_STATS['identiques'] += 1
    else:
        MB_STATS['recalees'] += 1
    return 'Mishnah_Berurah.%d.%d' % (siman, i + 1)


MASSEKHTOT = {
    'שבת': 'Shabbat', 'ברכות': 'Berakhot', 'פסחים': 'Pesachim', 'עירובין': 'Eruvin',
    'ביצה': 'Beitzah', 'מנחות': 'Menachot', 'חולין': 'Chullin', 'יבמות': 'Yevamot',
    'נדה': 'Niddah', 'סוכה': 'Sukkah', 'מגילה': 'Megillah', 'תענית': 'Taanit',
    'יומא': 'Yoma', 'סנהדרין': 'Sanhedrin', 'כתובות': 'Ketubot', 'גיטין': 'Gittin',
    'קידושין': 'Kiddushin', 'קדושין': 'Kiddushin', 'בבא קמא': 'Bava Kamma',
    'בבא מציעא': 'Bava Metzia', 'בבא בתרא': 'Bava Batra', 'מועד קטן': 'Moed Katan',
    'ראש השנה': 'Rosh Hashanah', 'עבודה זרה': 'Avodah Zarah', 'סוטה': 'Sotah',
    'נדרים': 'Nedarim', 'שבועות': 'Shevuot', 'זבחים': 'Zevachim', 'בכורות': 'Bekhorot',
    'ערכין': 'Arakhin', 'תמורה': 'Temurah', 'כריתות': 'Keritot', 'מכות': 'Makkot',
    'הוריות': 'Horayot', 'חגיגה': 'Chagigah', 'פסחים ': 'Pesachim',
    # translittérations françaises / anglaises rencontrées dans les pages
    'chabbat': 'Shabbat', 'shabbat': 'Shabbat', 'berakhot': 'Berakhot',
    'berachot': 'Berakhot', 'pesachim': 'Pesachim', 'pessahim': 'Pesachim',
    'menachot': 'Menachot', 'menahot': 'Menachot', 'houlin': 'Chullin',
    'chullin': 'Chullin', 'yevamot': 'Yevamot', 'beitzah': 'Beitzah',
    'beitsa': 'Beitzah', 'eruvin': 'Eruvin', 'erouvin': 'Eruvin',
    'moed katan': 'Moed Katan', 'niddah': 'Niddah', 'nidda': 'Niddah',
}

TOURIM = {'או״ח': 'Orach Chayim', 'אורח חיים': 'Orach Chayim', 'oh': 'Orach Chayim',
          'oc': 'Orach Chayim', 'orah haim': 'Orach Chayim',
          'יו״ד': 'Yoreh Deah', 'יורה דעה': 'Yoreh Deah', 'yd': 'Yoreh Deah',
          'אה״ע': 'Even HaEzer', 'חו״מ': 'Choshen Mishpat'}

# daf : « קי״ז ע״ב », « מ״ג: », « לד ע״א », « 43b », « 117b »
RE_DAF_HE = re.compile(
    r'(?P<mass>' + '|'.join(sorted((k for k in MASSEKHTOT if re.search(r'[א-ת]', k)),
                                   key=len, reverse=True)) + r')'
    r'[\s‏]*\(?[\s]*'
    r'(?P<daf>[א-ת]{1,4}["״\'׳]?[א-ת]?)'
    # L'amoud ne doit pas etre suivi d'une lettre hebraique : sans cette garde, le
    # « עב » de « העבודה » se lisait comme « ע״ב ». Au siman 120, « בקשת השבת
    # העבודה » rendait Shabbat.5b — ה = 5, עב = amoud ב — et la page, qui citait le
    # texte de la tefila sans pretendre a aucune source, ressortait en REF_FAUSSE
    # contre un folio tire de sa propre prose.
    r'[\s]*(?:(?P<amud>ע["״]?[אב])(?![א-ת])|(?P<colon>[.:]))')
RE_DAF_LAT = re.compile(
    r'\b(?P<mass>' + '|'.join(sorted((k for k in MASSEKHTOT if not re.search(r'[א-ת]', k)),
                                     key=len, reverse=True)) + r')\b'
    # « . » et « : » ne marquent un amoud que s'ils ne sont pas suivis d'un chiffre : sans cette
    # garde, « Chabbat (268:2) » — un séif du Choul'han Aroukh HaRav nommé après le mot Chabbat —
    # se lisait Shabbat 268b, un folio qui n'existe pas, et une citation verbatim sortait en
    # NON_RESOLU (simanim 268 et 279, octobre 2026) ; de même « Berakhot 6:1 » (Yerouchalmi, Michna).
    r'[\s,]*\(?(?P<num>\d{1,3})\s*(?P<ab>[ab]|[.:](?!\d))', re.I)
# Choulhan Aroukh : « OH 131:1 », « או״ח קל״א:א », « שו״ע י:א », « YD 89:1 »
# « SAR OH 273:6 » est le Choulhan Aroukh HARAV, pas le Choulhan Aroukh. Sans ce
# garde, le siman 273 — qui donne la bonne reference — sortait en REF_FAUSSE
# contre le seif du Mehaber, qui porte tout autre chose.
RE_SA_LAT = re.compile(r'(?<![A-Za-z])(?<!SAR )(?<!SAH )(?<!Rav )(?P<tour>OH|OC|YD|EH|CM)\s*(?P<siman>\d{1,3})\s*:\s*(?P<seif>\d{1,3})', re.I)
# Le groupe `seif` doit accepter le gershayim : sans lui, « ק״כ:ט״ז » s'arrêtait à
# `ט` et le seif 16 était lu comme le seif 9. Une référence juste ressortait alors en
# REF_FAUSSE, contre un seif qui n'avait rien à voir. Même défaut pour י״ב lu 10,
# כ״ו lu 20, etc. — soit tous les seifim à deux lettres, c'est-à-dire la majorité.
# Les quatre Tourim, et non deux. חושן משפט manquait : `RE_SA_HE` n'acceptait que
# או״ח et יו״ד, si bien qu'une citation verbatim de « חו״מ שס״ז:ה » sortait « sans
# référence » — donc NON VÉRIFIÉE, ce qui est pire qu'un refus. Trouvé au siman 223,
# où l'agent a préféré remplacer deux verbatim par un résumé plutôt que de publier
# de l'hébreu que le contrôle ne pouvait pas confronter. Mesuré : 215 renvois à
# חושן משפט dans les pages françaises, tous en Yoré Déa — ce traité renvoie sans
# cesse au droit monétaire.
# ⚠️ Les sigles courts EXIGENT leur gershayim et refusent une lettre hébraïque
# derrière : sans cette garde, « חומרא », « חומה » et « חומרתם » se lisaient comme
# « חו״מ » (2 212 fausses correspondances mesurées avant la garde, contre 215 vraies).
RE_SA_HE = re.compile(r'(?P<tour>או["״]?ח(?![א-ת])|אורח חיים|יו["״]?ד(?![א-ת])|יורה דעה'
                      r'|חו["״]מ(?![א-ת])|ח["״]מ(?![א-ת])|חושן משפט'
                      r'|אה["״]ע(?![א-ת])|אבן העזר)\s*(?:סימן\s*)?'
                      r'(?P<siman>[א-ת]{1,4}["״\'׳]?[א-ת]?)\s*[:׃]\s*'
                      r'(?:ס(?:עיף)?["״\'׳]?\s*)?'
                      r'(?P<seif>[א-ת]{1,3}["״\'׳]?[א-ת]?)')
# Du sigle au nom de section Sefaria. L'ancien code devinait par « 'ח' in tour »,
# ce qui ne pouvait pas survivre à l'arrivée de חו״מ (qui contient aussi un ח).
_TOUR_SEFARIA = [('חושן משפט', 'Choshen_Mishpat'), ('חו', 'Choshen_Mishpat'),
                 ('אבן העזר', 'Even_HaEzer'), ('אה', 'Even_HaEzer'),
                 ('אורח חיים', 'Orach_Chayim'), ('או', 'Orach_Chayim'),
                 ('יורה דעה', 'Yoreh_Deah'), ('יו', 'Yoreh_Deah'),
                 ('ח', 'Choshen_Mishpat')]


def _section_sefaria(sigle):
    for prefixe, nom in _TOUR_SEFARIA:
        if sigle.startswith(prefixe):
            return nom
    return 'Yoreh_Deah'
# L'Aroukh HaChoul'han cité par siman:seif — « ערוך השולחן יורה דעה ר״ב:ג ».
#
# Il est resté invisible au contrôle jusqu'au lot 201-208, parce qu'il n'avait
# jamais été DISPONIBLE : sur les cinquante premiers simanim de Yoré Déa, Sefaria
# renvoie `he: []` (lacune de numérisation 123-182). Au siman 201 il donne 218
# seifim, au 202 treize, et il devient d'un coup la source la plus utile du lot.
#
# Deux formes circulent, et AUCUNE ne se résolvait :
#   · « ערוך השולחן יו״ד ר״ב:י »  → RE_SA_HE capturait « יו״ד ר״ב:י » et jugeait la
#     citation contre le CHOUL'HAN AROUKH — un autre ouvrage, dont le siman 202 n'a
#     que 9 seifim là où l'Aroukh HaChoul'han en a 13 ;
#   · « ערוך השולחן יורה דעה ר״ב:ג » → pas reconnu du tout : « sans référence »,
#     c'est-à-dire NON VÉRIFIÉ. Mesuré sur un cas construit : la citation exacte et
#     sa jumelle délibérément mal référencée sortaient toutes deux au même verdict.
#
# La table OUVRAGES ne pouvait pas rattraper cela : elle n'est essayée QU'EN REPLI,
# sur une citation déjà déclarée absente — or « sans référence » n'est pas
# « absente », et rien n'était donc essayé.
RE_AHS = re.compile(r'(?:ערוה["״]ש|ערוך השולחן)\s*'
                    r'(?P<tour>או["״]?ח|אורח חיים|יו["״]?ד|יורה דעה)\s*'
                    r'(?P<siman>[א-ת]{1,4}["״\'׳]?[א-ת]?)\s*[:׃]\s*'
                    r'(?P<seif>[א-ת]{1,3}["״\'׳]?[א-ת]?)')
# Michna Beroura : « MB 10:11 », « מ״ב י:יא », « ס״ק ג »
RE_MB = re.compile(r'(?:MB|מ["״]?ב)\s*(?P<siman>[\dא-ת"״\'׳]{1,5})\s*:\s*'
                   r'(?P<sk>[\dא-ת"״\'׳]{1,4})')


# ─────────────────────────────── Mishné Torah ───────────────────────────────
#
# Le résolveur savait lire un daf de guemara et un séif du Choulhan Aroukh, mais
# n'avait AUCUN motif pour le Rambam : une référence de la forme
# « (הלכות תפלה פי״ב הי״ג) » ne résolvait rien, et la citation qu'elle porte était
# rangée en « sans référence — non vérifiable automatiquement ». Le docstring
# promettait pourtant le Rambam depuis le début.
#
# C'est par ce trou qu'est passée, sur le siman 284, une clause entièrement
# fabriquée prêtée au Rambam — « וצריך שיהא הענין שמפטיר בו דומה למה שקרא בתורה »,
# absente de tout Sefaria — et sur laquelle la page appuyait sa remarque. Elle a
# été trouvée à la relecture, pas par ce script.
#
# La table est celle de Sefaria elle-même (api/index, 88 livres), pour qu'un
# titre ne soit jamais deviné.
HILKHOT_RAMBAM = {
    'ביכורים ושאר מתנות כהונה שבגבולין': 'First Fruits and other Gifts to Priests Outside the Sanctuary',
    'סנהדרין והעונשין המסורין להם': 'The Sanhedrin and the Penalties within Their Jurisdiction',
    'עבודה זרה וחוקות הגויים': 'Foreign Worship and Customs of the Nations',
    'תפילין ומזוזה וספר תורה': 'Tefillin, Mezuzah and the Torah Scroll',
    'כלי המקדש והעובדין בו': 'Vessels of the Sanctuary and Those Who Serve Therein',
    'מסירת תורה שבעל פה': 'Transmission of the Oral Law',
    'מעשר שני ונטע רבעי': "Second Tithes and Fourth Year's Fruit",
    'עבודת יום הכפורים': 'Service on the Day of Atonement',
    'תפילה וברכת כהנים': 'Prayer and the Priestly Blessing',
    'מטמאי משכב ומושב': 'Those Who Defile Bed or Seat',
    'שאר אבות הטומאות': 'Other Sources of Defilement',
    'שופר וסוכה ולולב': 'Shofar, Sukkah and Lulav',
    'רוצח ושמירת נפש': 'Murderer and the Preservation of Life',
    'פסולי המוקדשין': 'Sacrifices Rendered Unfit',
    'שלוחין ושותפין': 'Agents and Partners',
    'תמידים ומוספין': 'Daily Offerings and Additional Offerings',
    'מאכלות אסורות': 'Forbidden Foods',
    'מלכים ומלחמות': 'Kings and Wars',
    'מצוות לא תעשה': 'Negative Mitzvot',
    'שביתת יום טוב': 'Rest on a Holiday',
    'איסורי המזבח': 'Things Forbidden on the Altar',
    'גזילה ואבידה': 'Robbery and Lost Property',
    'טומאת אוכלים': 'Defilement of Foods',
    'מגילה וחנוכה': 'Scroll of Esther and Hanukkah',
    'מעשה הקרבנות': 'Sacrificial Procedure',
    'ערכים וחרמין': 'Appraisals and Devoted Property',
    'שאלה ופיקדון': 'Borrowing and Deposit',
    'איסורי ביאה': 'Forbidden Intercourse',
    'זכייה ומתנה': 'Ownerless Property and Gifts',
    'יבום וחליצה': 'Levirate Marriage and Release',
    'יסודי התורה': 'Foundations of the Torah',
    'מחוסרי כפרה': 'Offerings for Those with Incomplete Atonement',
    'מלווה ולווה': 'Creditor and Debtor',
    'מתנות עניים': 'Gifts to the Poor',
    'קידוש החודש': 'Sanctification of the New Month',
    'שמיטה ויובל': 'Sabbatical Year and the Jubilee',
    'תוכן החיבור': 'Overview of Mishneh Torah Contents',
    'בית הבחירה': 'The Chosen Temple',
    'חובל ומזיק': 'One Who Injures a Person or Property',
    'טומאת צרעת': 'Defilement by Leprosy',
    'טוען ונטען': 'Plaintiff and Defendant',
    'נערה בתולה': 'Virgin Maiden',
    'סדר התפילה': 'The Order of Prayer',
    'שביתת עשור': 'Rest on the Tenth of Tishrei',
    'תלמוד תורה': 'Torah Study',
    'ביאת מקדש': 'Admission into the Sanctuary',
    'מצוות עשה': 'Positive Mitzvot',
    'נזקי ממון': 'Damages to Property',
    'פרה אדומה': 'Red Heifer',
    'קריאת שמע': 'Reading the Shema',
    'חמץ ומצה': 'Leavened and Unleavened Bread',
    'טומאת מת': 'Defilement by a Corpse',
    'קרבן פסח': 'Paschal Offering',
    'גירושין': 'Divorce',
    'עירובין': 'Eruvin',
    'בכורות': 'Firstlings',
    'מעשרות': 'Tithes',
    'מקואות': 'Immersion Pools',
    'נזירות': 'Nazariteship',
    'שבועות': 'Oaths',
    'שכירות': 'Hiring',
    'תעניות': 'Fasts',
    'תרומות': 'Heave Offerings',
    'אישות': 'Marriage',
    'ברכות': 'Blessings',
    'גניבה': 'Theft',
    'חגיגה': 'Festival Offering',
    'כלאים': 'Diverse Species',
    'מכירה': 'Sales',
    'ממרים': 'Rebels',
    'מעילה': 'Trespass',
    'נדרים': 'Vows',
    'נחלות': 'Inheritances',
    'עבדים': 'Slaves',
    'ציצית': 'Fringes',
    'שגגות': 'Offerings for Unintentional Transgressions',
    'שחיטה': 'Ritual Slaughter',
    'שכנים': 'Neighbors',
    'שקלים': 'Sheqel Dues',
    'תמורה': 'Substitution',
    'תשובה': 'Repentance',
    'דעות': 'Human Dispositions',
    'כלים': 'Vessels',
    'מילה': 'Circumcision',
    'סוטה': 'Woman Suspected of Infidelity',
    'עדות': 'Testimony',
    'אבל': 'Mourning',
    'שבת': 'Sabbath',
}

# Le site n'écrit pas toujours le titre complet du livre : « הלכות תפלה » pour
# « הלכות תפילה וברכת כהנים », « הלכות תפילין » pour le livre qui couvre aussi la
# mezouza et le sefer Torah. Ces alias-là sont sûrs.
#
# Ce qui n'y figure PAS est délibéré : « הלכות נדה » n'est pas un livre du Mishné
# Torah (le Rambam traite la nidda dans הלכות איסורי ביאה) — sur ce site, c'est
# le Tour ou le Choulhan Aroukh ; « הלכות גדולות » et « הלכות קטנות » sont d'autres
# ouvrages entièrement ; « הלכות ברכות השחר », « הלכות קריאת התורה », « הלכות
# נטילת ידים » sont des intitulés du Tour / Choulhan Aroukh, pas du Rambam.
# Les faire pointer vers le Rambam produirait des REF_FAUSSE contre des pages
# justes — exactement le défaut que la seconde moitié de ce correctif répare.
ALIAS_RAMBAM = {
    'תפילה': 'תפילה וברכת כהנים', 'תפלה': 'תפילה וברכת כהנים',
    'תפילה ונשיאת כפים': 'תפילה וברכת כהנים',
    'תפלה ונשיאת כפים': 'תפילה וברכת כהנים',
    'תפילה וברכת כוהנים': 'תפילה וברכת כהנים',
    'תפילין': 'תפילין ומזוזה וספר תורה',
    'תפלין': 'תפילין ומזוזה וספר תורה',
    'מזוזה': 'תפילין ומזוזה וספר תורה',
    'ספר תורה': 'תפילין ומזוזה וספר תורה',
    'ציצית ועטיפתו': 'ציצית',
    'תמידין ומוספין': 'תמידים ומוספין',
    'מקוואות': 'מקואות',
    'שביתת יום טוב': 'שביתת יום טוב',
    'קריאת שמע': 'קריאת שמע', 'ק״ש': 'קריאת שמע',
}

# « הלכות תפלה פי״ב הי״ג », « הלכות שבת פרק ג׳ הלכה ה׳ », « הלכות ציצית פ״ג ».
# Le perek est obligatoire : sans lui, « הלכות ברכות » n'est pas une référence,
# c'est la locution courante « les lois des berakhot », qui revient 2745 fois sur
# le site et ne renvoie à rien de précis.
RE_RAMBAM = re.compile(
    r'הלכות\s+(?P<livre>[א-ת]+(?:\s+[א-ת]+){0,4}?)\s*'
    r'(?:פרק\s*(?P<perek1>[א-ת]{1,4}["״\'׳]?[א-ת]?)'
    r'|פ["״\'׳]?(?P<perek2>[א-ת]{1,3}["״\'׳]?[א-ת]?)'
    r'|(?P<perek3>[א-ת]{0,3}["״\'׳][א-ת]?)(?![א-ת]))'
    r'(?:\s*[,\s]\s*(?:הלכה\s*(?P<hal1>[א-ת]{1,4}["״\'׳]?[א-ת]?)'
    r'|ה["״\'׳]?(?P<hal2>[א-ת]{1,3}["״\'׳]?[א-ת]?)))?')

# Un titre de livre du Mishné Torah revendiqué comme tel : sans cette marque, une
# référence « הלכות שבת פרק ג הלכה ה » peut aussi bien viser le Tour. On n'exige la
# marque que lorsque la halakha manque — perek ET halakha ensemble sont la forme
# de citation propre au Mishné Torah.
RE_MARQUE_RAMBAM = re.compile(r'רמב["״]?ם|רמבם|Rambam|Ramba"m|Ma[ïi]monide|Mishneh\s+Torah', re.I)


# La table porte la graphie PLEINE de Sefaria (« הלכות מלווה ולווה »). Le Tour et
# le Beit Yossef écrivent la défective (« הלכות מלוה ולוה »), et une page qui les
# suit citait un livre que la table ne reconnaissait pas : la référence tombait
# alors en « sans référence », donc n'était jamais confrontée — silencieusement.
# Plutôt que d'énumérer les deux graphies de chaque titre, on compare sur un
# squelette où les doubles vav et yod sont réduits.
def _squelette_titre(nom):
    return nom.replace('וו', 'ו').replace('יי', 'י')


_RAMBAM_SQUELETTE = {_squelette_titre(k): v for k, v in HILKHOT_RAMBAM.items()}


def _livre_rambam(nom):
    """Le nom cité est-il un livre du Mishné Torah ? (titre exact ou alias sûr)"""
    nom = re.sub(r'\s+', ' ', nom.replace('״', '"').replace('׳', "'")).strip(' "\'')
    nom = ALIAS_RAMBAM.get(nom, nom)
    return HILKHOT_RAMBAM.get(nom) or _RAMBAM_SQUELETTE.get(_squelette_titre(nom))


# « משנה סוטה ז׳:א » n'est PAS le folio 7b. Le motif de daf lisait le geresh puis
# les deux-points comme un amoud, et rendait Sotah.7b : le siman 185 citait
# correctement « אלו נאמרין בכל לשון … וברכת המזון » de la Michna Sotah ז׳:א —
# verbatim, reference juste — et ressortait trois fois en INTROUVABLE contre un
# folio qui n'a rien a voir. C'est la pire espece de signalement : celui qui
# envoie corriger une page qui a raison.
RE_MISHNAH = re.compile(
    r'(?:משנה|מתני[\'׳])\s+(?P<mass>' +
    '|'.join(sorted((k for k in MASSEKHTOT if re.search(r'[א-ת]', k)), key=len, reverse=True)) +
    r')\s*(?P<perek>[א-ת]{1,4}["״\'׳]?[א-ת]?)\s*[:׃]\s*(?P<mish>[א-ת]{1,3}["״\'׳]?[א-ת]?)')
# Un daf precede de « משנה » / « מתני׳ » n'est pas un daf.
RE_AVANT_MISHNAH = re.compile(r'(?:משנה|מתני[\'׳])\s+[א-ת\s]{0,14}$')


def _num(tok):
    """Un jeton numérique, chiffres arabes ou lettres hébraïques."""
    tok = tok.strip()
    if re.fullmatch(r'\d+', tok):
        return int(tok)
    return gem(tok)


SENTINELLE = '\x00'


def fenetre_ref(plain, at, n):
    """Contexte d'une citation, borné par les citations voisines.

    La fenêtre symétrique de ``FENETRE_REF`` caractères était trop large : sur
    une ligne portant deux citations — « כל הטמאים קורין בתורה » … puis
    « דברי תורה אינן מקבלין טומאה » (ברכות כ״ב.) — le daf de la seconde était
    attribué à la première, qui n'en avait aucun, et la première ressortait en
    REF_FAUSSE. Un sondage sur cinq cas en a montré trois de cette espèce.

    Une référence appartient à la citation qu'elle jouxte : on arrête donc la
    fenêtre avant la citation suivante (``«``) et après la précédente (``»``).
    """
    fin = at + n
    apres = plain[fin:fin + FENETRE_REF]
    if apres.startswith('»'):
        apres = apres[1:]
    coupe = apres.find('«')
    if coupe >= 0:
        apres = apres[:coupe]

    avant = plain[max(0, at - FENETRE_REF):at]
    if avant.endswith('«'):
        avant = avant[:-1]
    coupe = avant.rfind('»')
    if coupe >= 0:
        avant = avant[coupe + 1:]
        # La citation précédente porte sa référence APRÈS son guillemet fermant :
        # « … » (מ״ב רכ״ז:יב). Couper au « » » la laissait dans notre fenêtre, et
        # une citation dont la référence suit — le cas ordinaire ici — se voyait
        # attribuer celle de sa voisine. Vu sur le siman 227 : le Taz, cité
        # « … » (ט״ז או״ח רכ״ז), héritait du מ״ב de la citation précédente et
        # sortait en REF_FAUSSE alors que la page était juste.
        avant = re.sub(r'^\s*\([^()]*\)', '', avant)

    # Le garde ci-dessus ne se déclenche que si la fenêtre COMMENCE par « ( ».
    # Quand la citation précédente est hors de portée des 200 caractères, la
    # fenêtre s'ouvre au MILIEU de sa parenthèse de référence, et celle-ci était
    # alors attribuée à notre citation. Une parenthèse fermante rencontrée avant
    # toute ouvrante appartient nécessairement à ce qui précède la fenêtre : on
    # coupe jusqu'à elle. Vu au siman 127, où une citation du Chakh, exacte et
    # correctement référencée, héritait du « (שו״ע יו״ד קכ״ז:א) » de sa voisine.
    ouvre, ferme = avant.find('('), avant.find(')')
    if ferme >= 0 and (ouvre < 0 or ferme < ouvre):
        avant = avant[ferme + 1:]

    # Le texte de la citation lui-même est EXCLU : une citation peut mentionner un
    # siman dans ses propres mots — le Chakh écrit « צ״ע … דמה שהוציא הב״י בסימן
    # קכ״ד מהרמב״ם » — et ce siman n'est pas la référence de la citation, c'est son
    # contenu. Résolue depuis l'intérieur du verbatim, la citation était confrontée
    # au Chakh du siman 124 au lieu du 125, et déclarée introuvable alors que la
    # page portait la bonne référence juste à côté.
    # Le séparateur est un sentinelle : la référence d'une citation suit la citation
    # (« … » (ש״ך … ס״ק ל)), et les consommateurs doivent pouvoir préférer ce qui la
    # suit à ce qui la précède quand une ligne porte plusieurs citations.
    return avant + SENTINELLE + apres


# Un commentaire du daf est un TEXTE DISTINCT de la guemara. « תוספות עבודה זרה
# ע״ה ע״ב ד״ה … » citait pourtant, jusqu'ici, le folio de guemara : le texte des
# Tossefot n'y figurant évidemment pas, toute citation de Tossefot correctement
# référencée ressortait en REF_FAUSSE. Quatre l'ont fait sur le seul siman 120, et
# deux agents successifs ont été renvoyés « corriger » du verbatim exact.
COMMENTATEURS = [
    # « תוספות על עבודה זרה » est aussi correct que « תוספות עבודה זרה » : le
    # « על » optionnel évite que la forme la plus naturelle en hébreu casse
    # silencieusement le résolveur et fasse ressortir du verbatim en VARIANTE.
    (re.compile(r'(?:תוספות|תוס[\'׳])\s*(?:על\s*)?$'), 'Tosafot_on_'),
    (re.compile(r'(?:רש["״]י)\s*(?:על\s*)?$'),          'Rashi_on_'),
    # Le Roch et le Mordekhi s'indexent en perek:siman, pas en daf : aucune
    # référence ne peut être construite depuis un folio. Ils reçoivent None —
    # la citation retombe en « sans référence », donc NON JUGÉE, au lieu d'être
    # confrontée au folio de guemara homonyme et déclarée fausse.
    # Ne rien dire vaut mieux que dire faux.
    (re.compile(r'(?:הרא["״]ש|רא["״]ש)\s*(?:על\s*)?$'), None),
    (re.compile(r'(?:המרדכי|מרדכי)\s*(?:על\s*)?$'),      None),
    # Les Richonim paginés comme leur support : le Rif et le Ran sur les pages du
    # Rif, le Rachba et le Ritva sur celles de la guemara. Sans eux, « רי״ף עבודה
    # זרה ל״ד ע״ב » était confronté au folio de guemara homonyme — même défaut que
    # pour les Tossefot. Les quatre slugs ont été vérifiés contre l'API.
    (re.compile(r'(?:רי["״]ף)\s*(?:על\s*)?$'),          'Rif_'),
    (re.compile(r'(?:הר["״]ן|ר["״]ן)\s*(?:על\s*)?$'),   'Ran_on_'),
    (re.compile(r'(?:הרשב["״]א|רשב["״]א)\s*(?:על\s*)?$'), 'Rashba_on_'),
    (re.compile(r'(?:הריטב["״]א|ריטב["״]א)\s*(?:על\s*)?$'), 'Ritva_on_'),
]


def _prefixe_commentateur(ctx, debut):
    """Le nom d'un commentateur précède-t-il immédiatement la référence de daf ?"""
    avant = ctx[max(0, debut - 24):debut]
    for rx, prefixe in COMMENTATEURS:
        if rx.search(avant):
            return prefixe          # peut valoir None : « ne pas construire de référence »
    return ''


# Le Roch, au niveau du PEREK. Son second niveau sur Sefaria ne coïncide pas
# toujours avec le numéro de siman imprimé (פ״ד de עבודה זרה : 7/12/20 là où les
# pages citent ט״ו/כ׳/ל״ג) — construire « Rosh_on_X.perek.siman » dirait donc
# parfois faux. Le perek entier, lui, est sûr : la citation y est cherchée parmi
# tous ses segments. Les 24 traités ci-dessous ont été vérifiés contre l'API ; les
# noms de perek ne sont tabulés que pour les traités que les pages citent ainsi.
ROSH_TRAITES = {'Avodah_Zarah', 'Gittin', 'Chullin', 'Pesachim', 'Shabbat', 'Berakhot',
                'Bava_Kamma', 'Bava_Metzia', 'Bava_Batra', 'Ketubot', 'Kiddushin',
                'Yevamot', 'Nedarim', 'Beitzah', 'Megillah', 'Rosh_Hashanah', 'Sukkah',
                'Taanit', 'Moed_Katan', 'Niddah', 'Bekhorot', 'Eruvin', 'Sanhedrin',
                'Makkot'}
ROSH_PERAKIM = {
    'Avodah_Zarah': {'לפני אידיהן': 1, 'אין מעמידין': 2, 'כל הצלמים': 3,
                     'רבי ישמעאל': 4, 'ר׳ ישמעאל': 4, 'השוכר את הפועל': 5, 'השוכר': 5},
    'Gittin': {'המביא גט': 1, 'המביא ראשון': 1, 'המביא שני': 2, 'כל הגט': 3, 'השולח': 4,
               'הניזקין': 5, 'האומר': 6, 'מי שאחזו': 7, 'הזורק': 8, 'המגרש': 9},
}
RE_ROSH = re.compile(
    r'(?:ה?רא["״]ש)\s*(?:על\s*)?(?:מסכת\s*)?(?P<mass>[א-ת ]{3,20}?)\s*,?\s*'
    r'פרק\s*(?P<perek>[א-ת]{1,3}["״׳\']?(?![א-ת])|[א-ת ׳]{3,24}?)\s*,?\s*(?=סימן|סי[׳\'])')


def refs_rosh(ctx):
    """« רא״ש על עבודה זרה פרק ד׳ סימן ט״ו » → Rosh_on_Avodah_Zarah.4 (perek entier)."""
    out = []
    for m in RE_ROSH.finditer(ctx):
        nom = m.group('mass').strip()
        livre = (MASSEKHTOT.get(nom) or '').replace(' ', '_')   # « Avodah Zarah » → slug
        if not livre or livre not in ROSH_TRAITES:
            continue
        pk = m.group('perek').strip()
        n = _num(pk) if re.fullmatch(r'[א-ת]{1,3}["״׳\']?', pk) else ROSH_PERAKIM.get(livre, {}).get(pk)
        if n:
            out.append(f"Rosh_on_{livre}.{n}")
    return out


def refs_in(ctx):
    """Toutes les références Sefaria détectées dans un contexte textuel."""
    out = []
    for m in RE_PASSOUK.finditer(ctx):
        ch, v = _num(m.group('ch')), _num(m.group('v'))
        if ch and v:
            out.append(f"{TANAKH[m.group('livre')]}.{ch}.{v}")
    out += refs_rosh(ctx)
    for m in RE_PEREK_MISHNAH.finditer(ctx):
        pe, mi = _num(m.group('p')), _num(m.group('m'))
        if pe and mi:
            livre = MISHNAYOT[m.group('mass')]
            out.append(f"{livre}.{pe}.{mi}" if livre.startswith('Pirkei')
                       else f"Mishnah_{livre.replace(' ', '_')}.{pe}.{mi}")
    for m in RE_MISHNAH.finditer(ctx):
        pe, mi = _num(m.group('perek')), _num(m.group('mish'))
        if pe and mi:
            out.append(f"Mishnah_{MASSEKHTOT[m.group('mass')].replace(' ', '_')}.{pe}.{mi}")
    for m in RE_DAF_HE.finditer(ctx):
        if RE_AVANT_MISHNAH.search(ctx[max(0, m.start() - 24):m.start()]):
            continue
        d = _num(m.group('daf'))
        if not d or d > 180:
            continue
        if m.group('amud'):
            ab = 'a' if m.group('amud').endswith('א') else 'b'
        else:
            ab = 'a' if m.group('colon') == '.' else 'b'
        pre = _prefixe_commentateur(ctx, m.start())
        if pre is None:      # commentateur non adressable par folio : on n'invente pas
            continue
        out.append(f"{pre}{MASSEKHTOT[m.group('mass')].replace(' ', '_')}.{d}{ab}")
    for m in RE_DAF_LAT.finditer(ctx):
        ab = {'a': 'a', 'b': 'b', '.': 'a', ':': 'b'}[m.group('ab').lower()]
        pre = _prefixe_commentateur(ctx, m.start())
        if pre is None:
            continue
        out.append(f"{pre}{MASSEKHTOT[m.group('mass').lower()].replace(' ', '_')}.{int(m.group('num'))}{ab}")
    for m in RE_SA_LAT.finditer(ctx):
        tour = {'oh': 'Orach Chayim', 'oc': 'Orach Chayim', 'yd': 'Yoreh Deah',
                'eh': 'Even HaEzer', 'cm': 'Choshen Mishpat'}[m.group('tour').lower()]
        out.append(f"Shulchan_Arukh,_{tour.replace(' ', '_')}.{m.group('siman')}.{m.group('seif')}")
    # L'Aroukh HaChoul'han AVANT le Choul'han Aroukh, et les positions qu'il a
    # prises sont retirées à RE_SA_HE : « ערוך השולחן יו״ד ר״ב:י » nomme son
    # ouvrage, et ce n'est pas le Mehaber.
    pris_ahs = []
    for m in RE_AHS.finditer(ctx):
        pris_ahs.append((m.start(), m.end()))
        tour = 'Orach_Chaim' if 'ח' in m.group('tour') else "Yoreh_De'ah"
        si, se = _num(m.group('siman')), _num(m.group('seif'))
        if si and se:
            out.append(f"Arukh_HaShulchan,_{tour}.{si}.{se}")
    for m in RE_SA_HE.finditer(ctx):
        if any(a <= m.start() < b for a, b in pris_ahs):
            continue
        tour = _section_sefaria(m.group('tour'))
        si, se = _num(m.group('siman')), _num(m.group('seif'))
        if si and se:
            out.append(f"Shulchan_Arukh,_{tour}.{si}.{se}")
    for m in RE_MB.finditer(ctx):
        si, sk = _num(m.group('siman')), _num(m.group('sk'))
        if si and sk:
            out.append(f"Mishnah_Berurah.{si}.{sk}")
    marque = bool(RE_MARQUE_RAMBAM.search(ctx))
    for m in RE_RAMBAM.finditer(ctx):
        livre = _livre_rambam(m.group('livre'))
        if not livre:
            continue
        # « הלכות תפילין ד׳ » : le perek écrit sans « פרק » ni « פ ». La forme est
        # ambiguë — un nombre nu après un intitulé peut désigner un siman du Tour —
        # donc on ne l'accepte que sous la marque « רמב״ם », et seulement écrit avec
        # un geresh, comme le site l'écrit (117 fois pour les seuls tefillin).
        nu = m.group('perek3')
        if nu and not marque:
            continue
        perek = _num(m.group('perek1') or m.group('perek2') or nu or '')
        hal = _num(m.group('hal1') or m.group('hal2') or '')
        if not perek:
            continue
        # perek seul et aucune marque « רמב״ם » : la référence peut viser le Tour
        # aussi bien que le Mishné Torah. On s'abstient plutôt que de dénoncer une
        # page juste.
        if not hal and not marque:
            continue
        ref = f"Mishneh_Torah,_{livre.replace(' ', '_')}.{perek}"
        out.append(f"{ref}.{hal}" if hal else ref)
    # dédoublonne en gardant l'ordre
    seen, uniq = set(), []
    for r in out:
        if r not in seen:
            seen.add(r); uniq.append(r)
    return uniq


# ─────────────────────────── Extraction des citations ───────────────────────────

TAG = re.compile(r'<[^>]+>')
# Marqueurs de citation dans le balisage du site.
#
# `span.he-q` n'en est PAS un : la feuille de style du site ne lui donne que
# `direction: rtl` et la police Frank Ruhl Libre. C'est une classe typographique,
# appliquée aussi bien à une citation qu'à l'amorce d'un paragraphe où l'auteur
# énonce sa propre thèse (« סומא חייב בציצית — שהראייה גדר בכסות ולא תנאי בגברא »).
# La traiter comme un marqueur de citation confrontait ces thèses au daf cité à
# côté et les déclarait fabriquées. Seul <blockquote> encadre une citation.
# `blockquote.comment-source` en est un, en revanche : la classe a été créée pour
# distinguer la citation d'un commentateur du texte source, et c'est donc une
# revendication de littéralité. `blockquote.text-source` reste exclu : ce sont les
# seifim, que verify-yd-source.py confronte déjà à la source, mot pour mot.
#
# ⚠️ Portée réelle de ce marqueur : l'extraction est LIGNE À LIGNE, si bien qu'un
# blockquote réparti sur plusieurs lignes n'est jamais reconnu comme un tout. Sur
# les simanim 123-129, les 564 blocs `comment-source` sont tous multilignes et
# l'élargissement ci-dessus n'y change donc rien (mesuré : 3 446 citations extraites
# avant comme après). Ce qui protège réellement ces blocs, c'est la convention :
# tout hébreu verbatim y est encadré de « … ». Un bloc qui s'en dispense échappe au
# contrôle, quel que soit ce motif.
RE_MARK = re.compile(
    r'<blockquote(?:\s+class="comment-source"[^>]*)?>(.*?)</blockquote>()', re.S)
# Guillemets typographiques dans le texte rendu (pas dans les attributs : les balises
# sont supprimées avant extraction, ce qui écarte href="…", class="…", etc.)
RE_GUILL = re.compile(r'«([^«»]{5,900})»|„([^„”]{5,900})”')


def straight_pairs(s):
    """Contenus entre guillemets droits, appariés **séquentiellement**.

    Un appariement par expression régulière avec longueur minimale saute les paires
    trop courtes et décale toutes les suivantes : la « citation » extraite devient
    alors la prose située *entre* deux citations. On apparie donc 1er-2e, 3e-4e, …
    et on filtre sur la longueur seulement après coup.
    """
    pos = [m.start() for m in re.finditer(r'"', s)]
    # Un nombre IMPAIR décale TOUTES les paires, et ce qu'on extrait alors n'est
    # pas une citation mais la prose SITUÉE ENTRE deux citations. Au siman 10,
    # « ש״ארבע" ממעט פחות… » ouvre sur un gershayim et ferme sur un guillemet
    # droit : trois guillemets droits sur la ligne, et le garde-fou dénonçait
    # comme citation fabriquée une phrase que la page n'a jamais citée.
    # Mieux vaut ne rien extraire de cette ligne que d'y inventer une citation.
    if len(pos) % 2:
        return []
    return [s[a + 1:b] for a, b in zip(pos[0::2], pos[1::2]) if 0 < b - a - 1 <= 900]
# Préfixe de référence en tête de citation : « גמ' ברכות (נ״ג ע״א): », « OH 131:1 — », …
RE_PREFIX = re.compile(r'^[^"«„]{0,90}?[:—–-]\s*(?=["«„])')


# ⚠️ « C'EST UNE MÉTADONNÉE SEO, PAS DU CONTENU AFFICHÉ : ELLE N'A PAS À ÊTRE JUGÉE
# COMME UNE CITATION. » C'est ce qu'a dit cette ligne pendant des mois, et c'était
# faux sur les deux moitiés. Une meta description et un JSON-LD ne sont pas affichés
# À LA LECTURE DE LA PAGE, mais ils sont lus par Google et par tout aperçu de
# partage : ce sont les seules lignes du dépôt qu'un lecteur voit AVANT d'ouvrir la
# page. Et le lot qui a ouvert à la main les 16 verdicts INTROUVABLE d'Orah Haïm y a
# trouvé SEPT FABRICATIONS RÉELLES, dont « הא קא מתהני ממאור » au siman 69 : neuf
# phrases fautives distinctes, 134 occurrences dans 35 fichiers, et 25 DE CES
# OCCURRENCES VIVENT DANS UNE meta, UNE og: OU LE JSON-LD. Un correcteur qui suivait
# le CSV ne voyait que les lignes du corps : il corrigeait le corps et laissait la
# fabrication dans la vitrine.
#
# Le corps continue d'ignorer le JSON-LD (il est neutralisé ci-dessous, et les
# balises meta disparaissent avec leur attribut content au nettoyage des balises) :
# les champs d'entête sont lus par une SECONDE passe, `champs_entete`, de façon à
# ne rien compter deux fois et à pouvoir dire combien de verdicts en viennent.
SCRIPT_LD = re.compile(r'<script[^>]+application/ld\+json[^>]*>.*?</script>', re.S | re.I)

# ───────────────────── Les champs d'entête (meta, og:, twitter:, JSON-LD) ─────────
#
# Un attribut HTML est du TEXTE ÉCHAPPÉ : « &quot; », « &#39; », « &laquo; », « &lt;em&gt; ».
# On déséchappe donc avant d'extraire, sans quoi « &laquo;…&raquo; » n'est pas un
# guillemet pour le motif. Un attribut entre guillemets doubles ne peut pas contenir
# de « " » littéral — d'où `[^"]*`, qui est exact et non approximatif — mais il peut
# contenir un « > », et c'est pourquoi la balise n'est PAS découpée sur `[^>]*>` :
# on consomme ses attributs un par un. (Mesuré : 0 fichier du dépôt porte aujourd'hui
# un « > » brut dans un content=, mais 8 en portent un « &gt; » et 97 un « &quot; ».)
RE_BALISE_META = re.compile(
    r'<meta\b(?P<attrs>(?:\s+[\w:.-]+'
    r'(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s"\'>]+))?)*)\s*/?>', re.I)
RE_ATTR_META = re.compile(
    r'([\w:.-]+)\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s"\'>]+))')
RE_LD_BLOC = re.compile(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', re.S | re.I)
# Les chaînes littérales d'un JSON — repli quand le bloc ne se parse pas (il est
# arrivé que l'échappement de ces blocs soit cassé dans ce dépôt).
RE_LD_CHAINE = re.compile(r'"((?:[^"\\]|\\.)*)"')
# Champs d'entête retenus. `<title>` n'y est PAS : son texte survit au nettoyage des
# balises et la passe du corps le lit déjà — l'ajouter compterait deux fois.
CHAMPS_META = ('description', 'keywords', 'abstract', 'news_keywords')


def _ligne_de(text, pos):
    return text.count('\n', 0, pos) + 1


def champs_entete(text):
    """(nom du champ, numéro de ligne, texte déséchappé) pour chaque champ d'entête.

    Deux familles. Les balises ``meta`` — ``description``, ``og:*``, ``twitter:*`` —
    dont le contenu est du texte échappé dans un attribut. Et le JSON-LD, qui est du
    JSON dans une balise ``script`` : les guillemets y délimitent les chaînes, donc
    un « " » de citation y est écrit ``\\"`` et les guillemets typographiques, eux,
    y sont littéraux.
    """
    for mb in RE_BALISE_META.finditer(text):
        attrs = {}
        for ma in RE_ATTR_META.finditer(mb.group('attrs')):
            val = next((g for g in ma.groups()[1:] if g is not None), '')
            attrs[ma.group(1).lower()] = val
        cle = (attrs.get('name') or attrs.get('property') or '').strip().lower()
        contenu = attrs.get('content')
        if contenu is None or not cle:
            continue
        if not (cle.startswith('og:') or cle.startswith('twitter:') or cle in CHAMPS_META):
            continue
        yield cle, _ligne_de(text, mb.start()), html.unescape(contenu)

    for mld in RE_LD_BLOC.finditer(text):
        bloc = mld.group(1)
        base = mld.start(1)
        try:
            json.loads(bloc)
            valide = True
        except Exception:
            valide = False
        # Qu'il soit valide ou non, on relit les chaînes À LEUR POSITION : c'est le
        # numéro de ligne qui rend le signalement corrigeable. Le parse ne sert donc
        # qu'à dire si le bloc est sain ; l'extraction est positionnelle.
        for mc in RE_LD_CHAINE.finditer(bloc):
            brut = mc.group(1)
            if not re.search(r'[א-ת]', brut):
                continue
            try:
                val = json.loads('"' + brut + '"')
            except Exception:
                val = brut.replace('\\"', '"').replace('\\n', ' ').replace('\\/', '/')
            yield ('json-ld' if valide else 'json-ld (bloc illisible)'), \
                _ligne_de(text, base + mc.start(1)), val


def flatten_html(text):
    """Rend le texte visible en conservant les marqueurs de citation sous forme « … »."""
    def repl(m):
        inner = m.group(1) if m.group(1) is not None else m.group(2)
        return '«' + TAG.sub(' ', inner) + '»'
    out = RE_MARK.sub(repl, text)
    # on conserve <em>résumé</em> : c'est le marqueur de convention, il doit
    # rester visible après suppression des balises
    out = re.sub(r'<em>\s*(résumé|תמצית|summary)\s*</em>',
                 lambda m: f'<em>{m.group(1)}</em>', out)
    return html.unescape(re.sub(r'<(?!/?em\b)[^>]+>', ' ', out))


LATIN = re.compile(r'[A-Za-zÀ-ÿ]')

# Convention du site : les guillemets sont réservés au texte littéral. Une
# condensation d'un séif est annoncée par « résumé / תמצית / summary » et n'est
# donc pas jugée — c'est ce qui rend le verdict d'une citation guillemetée sans
# ambiguïté, et ce qui empêche une paraphrase de se faire passer pour la langue
# d'un auteur. Voir CLAUDE.md et scripts/README.md.
RESUME = re.compile(r'<em>\s*(?:résumé|תמצית|summary)\s*</em>\s*:?\s*$', re.I)

# Marqueurs qui présentent explicitement ce qui suit comme une citation. Sans l'un
# d'eux (ou sans référence collée juste avant), des guillemets encadrent tout aussi
# bien un résumé de l'auteur — « הברכה הולכת אחר השמחה » — qu'aucune source n'est
# censée contenir mot pour mot.
CUE = re.compile(
    'גמ[׳\']|תנן|תניא|תנו רבנן|ת[״"]ר|דתניא|דתנן|איתא|ברייתא|במשנה|משנת|'
    'וז[״"]ל|וזה לשון|לשון ה|כלשון|שנאמר|כתיב|דכתיב|אמרו|ואמר|אמר ר|'
    'מקור|לשון המחבר|לשון הרמ|ע[״"]פ|כדאיתא|וכלשון|הגמרא|הסוגיא|'
    r'[א-ת][״"][א-ת]\s*[:.]\s*$|\d\s*[:.]\s*$|[.:]\s*$')


def has_cue(before):
    """Le contexte immédiat annonce-t-il une citation ?

    Deux façons d'annoncer. La liste ``CUE`` couvre les formules — תניא, וז״ל,
    כלשון… Mais la façon la plus courante sur ce site n'y figurait pas : **nommer
    la source**. « רמב״ם (הלכות תפלה פי״ב הי״ג) — "…" » ne porte aucune formule
    d'annonce ; il porte une référence, ce qui revendique bien plus clairement une
    citation littérale qu'un « כלשון » ne le ferait.

    Faute de quoi ces citations n'étaient pas seulement non résolues : elles
    n'étaient **pas extraites du tout**, donc jamais comptées, pas même dans les
    « sans référence ». C'est le vrai verrou par lequel est passée la clause
    fabriquée du siman 284 — le défaut de résolution du Rambam n'en était que la
    seconde moitié.
    """
    tail = before[-90:]
    return bool(CUE.search(tail)) or bool(refs_in(tail))


def is_hebrew_quote(frag):
    """Écarte la prose française/anglaise : une citation doit être majoritairement hébraïque."""
    h, l = n_letters(frag), len(LATIN.findall(frag))
    return h >= MIN_LETTRES and h >= 2 * l


def quotes_in(text, path=None):
    """Chaque fragment hébreu présenté comme une citation, avec son numéro de ligne.

    ``path`` sert au repli d'ouvrage sur les citations COURTES : sans lui, le
    filtre ci-dessous les écarte avant que le site d'appel puisse les résoudre.

    L'extraction se fait **ligne par ligne** : le balisage du site place chaque
    citation sur sa propre ligne, et un guillemet non apparié ailleurs dans la page
    ne peut donc pas décaler l'appariement de toutes les suivantes.
    """
    corps = SCRIPT_LD.sub(lambda m: '\n' * m.group(0).count('\n'), text)
    for lineno, line in enumerate(corps.split('\n'), 1):
        for frag, plain in _citations_du_texte(flatten_html(line), path, droits=True):
            yield frag, lineno, plain, ''

    # ─── SECONDE PASSE : LES CHAMPS D'ENTÊTE ───
    # Invisibles à la lecture, lus par Google et par les aperçus de partage. Ils
    # portaient 25 occurrences de verbatim FABRIQUÉ confrontées à rien du tout.
    for champ, lineno, contenu in champs_entete(text):
        # Un `&lt;em&gt;` déséchappé redevient une balise : on la retire, comme le
        # fait le nettoyage du corps. (Un arbitre a relevé des `<em>` à l'intérieur
        # d'un `content=` de meta description dans ce dépôt.)
        contenu = re.sub(r'<[^>]+>', ' ', contenu)
        for frag, plain in _citations_du_texte(contenu, path, droits=False):
            yield frag, lineno, plain, champ


def _citations_du_texte(plain, path, droits):
    """Les citations hébraïques d'UN texte déjà mis à plat, avec ce texte.

    ``droits`` dit si les guillemets DROITS appariés comptent comme délimiteurs.
    Ils comptent dans le corps ; ils ne comptent PAS dans un champ d'entête, et
    c'est mesuré, non supposé : dans ces champs le « " » (écrit ``&quot;`` ou, en
    JSON, ``\\"``) sert de gershayim à l'intérieur d'un mot translittéré —
    « Rem"a », « Ba"h », « אדמו"ר », « הרמ"א ». 987 champs d'entête du dépôt ont un
    nombre IMPAIR de « " » hors des blocs « … » ; sur les autres, l'appariement
    séquentiel rend 59 fragments dont la plupart commencent au MILIEU d'un mot
    (« ט לשבח) / עכברא דמתא… », « ר הזקן על 63 הסעיפים… ») : c'est exactement le
    défaut documenté au siman 10, et il fabriquerait des citations que la page n'a
    jamais écrites. La convention du dépôt met le verbatim des entêtes entre « … ».
    LIMITE ASSUMÉE ET CHIFFRÉE : une citation d'entête délimitée par des guillemets
    droits seuls n'est donc pas jugée — au plus 59 fragments, dont une minorité de
    vraies citations (vues au siman 89 de Yoré Déa).
    """
    if not re.search(r'[א-ת]', plain):
        return
    marked = [next(g for g in m.groups() if g is not None).strip()
              for m in RE_GUILL.finditer(plain)]
    blocks = [(b, True) for b in marked]
    if droits:
        # les guillemets droits hors de tout bloc marqué sont eux aussi des citations
        outside = plain
        for b in marked:
            outside = outside.replace(b, ' ')
        blocks += [(b, False) for b in straight_pairs(outside)]

    for block, from_marked in blocks:
        # Un bloc marqué (<blockquote>, span.he-q) contient souvent un préfixe de
        # référence, la citation entre guillemets droits, puis un commentaire de
        # l'auteur. Dans ce cas seule la portion entre guillemets est la citation.
        inner = [s for s in straight_pairs(block) if is_hebrew_quote(s)] if droits else []
        for frag in (inner or [block]):
            frag = RE_PREFIX.sub('', frag).strip(' —–-:.«»')
            if not is_hebrew_quote(frag):
                continue
            # écarte les identifiants d'ancre (mots collés par des tirets)
            if re.fullmatch(r'[\wא-ת֐-׿-]+', frag):
                continue
            at = plain.find(frag)
            # Un terme technique entre guillemets n'est pas une citation — sauf si
            # une référence l'accompagne : alors c'est une affirmation sur la source.
            nl = n_letters(frag)
            if nl < MIN_CITATION:
                if nl < MIN_CITATION_REFERENCEE:
                    continue
                deb = max(0, (at if at > 0 else 0) - FENETRE_REF)
                fin = (at if at > 0 else 0) + len(frag) + FENETRE_REF
                # `refs_in` ne reconnaît pas la forme conventionnelle du dépôt
                # pour les nossei kelim — « (ט״ז יורה דעה קפ״ז ס״ק ב) » — qui n'a
                # pas de deux-points. Le site d'appel le sait et se rabat sur
                # `candidats_ouvrages` ; mais la citation COURTE était écartée
                # ici, en amont, et n'y parvenait jamais. Le repli était donc
                # sans effet sur elle. 1 200 citations de 12 à 24 lettres
                # portant une référence d'ouvrage n'étaient vérifiées par rien
                # — 1 018 en Yoré Déa, la classe même où la clause fabriquée du
                # siman 187 a été trouvée le 19 septembre.
                if not refs_in(plain[deb:fin]) and not (
                        path and candidats_ouvrages(path, plain[deb:fin])):
                    continue
            if at > 0 and RESUME.search(plain[:at]):
                continue          # résumé assumé : pas une citation
            if at > 0 and not (from_marked or has_cue(plain[:at])):
                continue
            yield frag, plain


# ─────────────────────────── Comparaison ───────────────────────────

def best_ratio(needle, haystack):
    """Meilleur ratio de similarité entre `needle` et une fenêtre de `haystack`."""
    if not needle or not haystack:
        return 0.0, ''
    n = len(needle)
    if n > len(haystack):
        return difflib.SequenceMatcher(None, needle, haystack).ratio(), haystack
    step = max(1, n // 6)
    # `quick_ratio` compare des multi-ensembles de caractères : il ignore
    # l'ordre. Sur de l'hébreu — vingt-deux lettres, distribution stable d'un
    # texte à l'autre — deux passages sans rapport y atteignent couramment 0,80.
    # S'en servir comme mesure finale faisait ressortir des « similarités » de
    # 0,79 à 0,85 entre une citation et un folio qui ne la contient pas, avec
    # pour « source » une suite de consonnes sans le moindre mot commun. Il ne
    # sert donc qu'à présélectionner des positions ; la valeur rendue est
    # toujours un ratio mesuré, qui tient compte de l'ordre.
    grossier = sorted(
        ((difflib.SequenceMatcher(None, needle, haystack[i:i + n]).quick_ratio(), i)
         for i in range(0, len(haystack) - n + 1, step)),
        reverse=True,
    )[:8]
    a_mesurer = set()
    for _, i in grossier:
        a_mesurer.update(range(max(0, i - step), min(len(haystack) - n, i + step) + 1))
    best, at = 0.0, (grossier[0][1] if grossier else 0)
    for i in sorted(a_mesurer):
        r = difflib.SequenceMatcher(None, needle, haystack[i:i + n]).ratio()
        if r > best:
            best, at = r, i
    return best, haystack[at:at + n]


# Plus longue suite de mots communs en deçà de laquelle deux textes hébreux
# n'ont rien à voir. Calibré sur les 123 signalements relus un à un par le Rav :
# les 46 variantes qu'il a reconnues partagent 7 mots suivis en médiane, les
# 68 faux positifs 1.
MIN_MOTS_SUIVIS = 3


def mots_he(s):
    return [w for w in re.sub(r'[^\wא-ת\s]', ' ', s).split() if re.search(r'[א-ת]', w)]


def suite_de_mots(frag, sources):
    """Plus longue suite de mots communs entre la citation et ses sources.

    Le ratio sur les consonnes ne peut pas, seul, décider : il garde un
    plancher de bruit élevé, et son seuil avait été calibré sur des valeurs
    surévaluées. Une suite de mots partagée, elle, ne se produit pas par
    hasard — c'est la trace d'un même texte, à la variante d'édition près.
    """
    q = mots_he(frag)
    s = mots_he(' '.join(sources))
    if not q or not s:
        return 0
    blocs = difflib.SequenceMatcher(None, q, s, autojunk=False).get_matching_blocks()
    return max((b.size for b in blocs), default=0)


def verdict(frag, sources):
    """Confronte un fragment (éventuellement coupé par des « … ») à ses sources."""
    hay = ''.join(norm(s) for s in sources)
    if not hay:
        return 'NON_RESOLU', 0.0, ''
    # « … », « וכו׳ », « כו׳ » marquent une coupe : chaque tronçon est vérifié séparément
    troncons = [p for p in re.split(r'…|\.\.\.|וכו[׳\']|\bכו[׳\']', frag)
                if n_letters(p) > 0]
    parts = [p for p in troncons if n_letters(p) >= MIN_LETTRES]
    # ⚠️ ELLIPSE DONT AUCUN CÔTÉ N'ATTEINT MIN_LETTRES. L'ancien repli `parts or [frag]`
    # RECOLLAIT la citation entière, ellipse comprise, et la comparait d'un bloc : `norm`
    # efface le « … », si bien que « נשים ועבדים… חייבין בתפלה » était cherché comme
    # « נשיםועבדיםחייביןבתפלה », suite qui n'existe nulle part puisque l'ellipse dit
    # justement qu'un passage manque entre les deux. AUCUNE citation à ellipse courte ne
    # pouvait être acquittée. Chaque côté est désormais confronté SÉPARÉMENT — c'est ce
    # que l'ellipse affirme. Un côté court absent garde un ratio bas et la citation ne
    # passe pas : rien n'est acquitté qui ne soit trouvé.
    if not parts and len(troncons) >= 2:
        parts = troncons
    parts = parts or [frag]
    ratios, worst_extract = [], ''
    for p in parts:
        np = norm(p)
        if np in hay:
            ratios.append(1.0)
            continue
        r, extract = best_ratio(np, hay)
        ratios.append(r)
        if not worst_extract or r == min(ratios):
            worst_extract = extract
    lo = min(ratios)
    if lo >= 0.999:
        return 'OK', lo, ''
    if lo >= SEUIL_VARIANTE:
        return 'VARIANTE', lo, worst_extract
    # Sous le seuil, le ratio ne suffit pas à conclure à une absence : une
    # citation abrégée, ou reprise d'une autre édition, fait chuter la
    # similarité sur les consonnes tout en gardant des phrases entières en
    # commun. « טעה בכל הברכות כולן אין מחזירין אותו » contre « …אין מעלין
    # אותו » partage neuf mots suivis pour un ratio de 0,83 : c'est une
    # variante d'édition, pas un texte introuvable.
    if suite_de_mots(frag, sources) >= MIN_MOTS_SUIVIS:
        return 'VARIANTE', lo, worst_extract
    return 'ABSENT', lo, worst_extract


# Bornes de la règle des citations courtes : de 3 à 5 mots hébreux. En deçà, « n − 1 »
# mot commun ne prouve rien ; au-delà, MIN_MOTS_SUIVIS couvre déjà le cas.
MOTS_COURTE = (3, 5)
# Deux mots « se répondent » à partir de ce ratio sur leurs consonnes (שבאה/שבאת 0,75,
# באה/באתה 0,86, הודאה/תודה 0,67).
SEUIL_MOT = 0.6
SEUIL_MOT_3 = 0.5
# …mais il faut AUSSI deux mots IDENTIQUES (au préfixe servile près : בעלי = לבעלי).
# MESURÉ, et c'est cette exigence qui sépare la variante du bruit. Sans elle, sur les
# simanim 9, 69, 83, 106, 127 et 246, la règle requalifiait en VARIANTE des citations
# dont la fenêtre ne partageait qu'UN mot avec elles : « הזמנה מילתא היא » contre
# « דילמא … היא » (מילתא/דילמא valent 0,6), « דהוי דברים שבקדושה » contre « כל דבר
# שבקדושה » — deux REF_FAUSSE réelles (texte existant, mais ailleurs que là où la
# page le situe) éteintes en « variante de la source citée ».
MOTS_IDENTIQUES = 2
# Gershayim / geresh À L'INTÉRIEUR d'un mot (« מק״ש », « מק"ש », « ר׳ל »).
RE_SIGLE_INTERNE = re.compile(r'(?<=[א-ת])["\u05f4\u05f3\'](?=[א-ת])')


def _meme_mot(a, b):
    """Identiques, ou identiques une fois ôtée UNE lettre servile en tête de l'un."""
    if a == b:
        return True
    return (len(a) > 2 and a[0] in SERVILES and a[1:] == b) or \
        (len(b) > 2 and b[0] in SERVILES and b[1:] == a)


def _sans_servile(w):
    """Le mot sans sa première lettre si elle est servile. La proximité de deux mots se
    mesure sur leur RACINE apparente : une lettre servile commune gonflait le ratio —
    בעשרה/ביה valaient 0,5 sur le seul ב, et « בעשרה בני ישראל » (siman 55) passait pour
    une variante de « קרינן ביה בתוך בני ישראל » (mesuré sur Orah Haïm)."""
    return w[1:] if len(w) > 2 and w[0] in SERVILES else w


def _se_repondent(x, y, seuil, communes=0):
    sm = difflib.SequenceMatcher(None, _sans_servile(x), _sans_servile(y))
    if sm.ratio() < seuil:
        return False
    return sum(b.size for b in sm.get_matching_blocks()) >= communes


def mots_proches(frag, sources):
    """Une citation de 3 à 5 mots dont tous les mots sauf un au plus ont, DANS L'ORDRE et
    dans une fenêtre de la source à peine plus large qu'elle, un répondant proche — et
    dont au moins MOTS_IDENTIQUES mots y figurent à l'identique. Rend l'extrait de la
    source, ou ''.

    La fenêtre est la garde contre le bruit : des mots courants dispersés dans tout un
    daf ne font pas une citation ; il faut qu'ils se suivent à deux mots près.
    """
    # Un sigle est UN mot : « מק״ש » coupé en « מק » + « ש » comptait pour deux mots
    # identiques avec n'importe quelle source qui l'écrit, et suffisait à lui seul à
    # remplir MOTS_IDENTIQUES (vu au siman 106).
    def mots(t):
        return mots_he(RE_SIGLE_INTERNE.sub('', t))
    q = [w for w in (norm(w) for w in mots(frag)) if w]
    if not (MOTS_COURTE[0] <= len(q) <= MOTS_COURTE[1]):
        return ''
    brut = mots(' '.join(sources))
    s = [norm(w) for w in brut]
    # Trois mots : les TROIS doivent se répondre (seuil abaissé à SEUIL_MOT_3). « n − 1 »
    # y revenait à n'exiger que deux mots identiques voisins, et un binôme banal suffisait :
    # « בעשרה בני ישראל » (siman 55) passait pour une variante de « בתוך בני ישראל »
    # (Sanhedrin 74b) sur le seul « בני ישראל ». טובלין/טבילה vaut 0,55.
    exige = len(q) if len(q) == 3 else len(q) - 1
    seuil = SEUIL_MOT_3 if len(q) == 3 else SEUIL_MOT
    # …et à trois mots, le mot qui diffère doit garder TROIS consonnes communes avec son
    # répondant : עושה/עלות vaut 0,5 sur deux lettres (« אומר לעכו״ם ועושה », Chabbat
    # 307), טובלין/טבילה 0,55 sur trois.
    communes = 3 if len(q) == 3 else 0
    largeur = len(q) + 2
    vus, meilleur = set(), None
    for i, w in enumerate(s):
        if not any(_meme_mot(w, x) for x in q):
            continue                     # une fenêtre doit contenir un mot identique
        for deb in range(max(0, i - largeur + 1), i + 1):
            if deb in vus:
                continue
            vus.add(deb)
            fen = s[deb:deb + largeur]
            # plus longue sous-suite commune, mots « proches » ; on compte à part les
            # appariements identiques le long du meilleur chemin
            t = [[(0, 0)] * (len(fen) + 1) for _ in range(len(q) + 1)]
            for a in range(1, len(q) + 1):
                for b in range(1, len(fen) + 1):
                    x, y = q[a - 1], fen[b - 1]
                    cands = [t[a - 1][b], t[a][b - 1]]
                    if _meme_mot(x, y):
                        p = t[a - 1][b - 1]
                        cands.append((p[0] + 1, p[1] + 1))
                    elif y and _se_repondent(x, y, seuil, communes):
                        p = t[a - 1][b - 1]
                        cands.append((p[0] + 1, p[1]))
                    t[a][b] = max(cands)
            proches, identiques = t[len(q)][len(fen)]
            if proches >= exige and identiques >= MOTS_IDENTIQUES:
                cle = (proches, identiques)
                if meilleur is None or cle > meilleur[0]:
                    meilleur = (cle, ' '.join(brut[deb:deb + largeur]))
    return meilleur[1] if meilleur else ''


# ─────────────────────────── Passage sur le site ───────────────────────────

def pages(base, langues):
    for dirpath, _dirs, files in os.walk(base):
        for f in sorted(files):
            if not f.endswith('.html'):
                continue
            lang = 'he' if f.endswith('-he.html') else 'en' if f.endswith('-en.html') else 'fr'
            if lang in langues:
                yield os.path.join(dirpath, f)


# Une référence talmudique collée à la citation : la page la revendique.
# ⚠️ LA LISTE ÉTAIT ÉCRITE À LA MAIN ET IL Y MANQUAIT DES TRAITÉS — סוטה, נדה, חגיגה,
# זבחים, מכות, עבודה זרה… Une citation suivie de « (סוטה ד:) » n'était donc pas reconnue
# comme revendiquant ce folio, et le repli sur le siman de la page pouvait l'acquitter.
# Vu au siman 158 dès que les ellipses courtes ont été lues côté par côté : « המזלזל… בא
# לידי עניות » (סוטה ד:) sortait OK contre le Mehaber 158, quand Sotah 4b ne porte que
# « כל המזלזל בנטילת ידים נעקר מן העולם ». On complète la liste par MASSEKHTOT.
_TRAITES_COLLES = ['ברכות', 'שבת', 'מגילה', 'יבמות', 'פסחים', 'חולין', 'סוכה', 'ביצה',
                   'ר״ה', 'ראש השנה', 'בבא', 'יומא', 'תענית', 'כתובות', 'עירובין', 'מנחות',
                   'סנהדרין', 'נדרים', 'גיטין', 'קידושין', 'מועד קטן']
_TRAITES_COLLES += [k.strip() for k in MASSEKHTOT
                    if re.search(r'[א-ת]', k) and k.strip() not in _TRAITES_COLLES]
RE_REF_COLLEE = re.compile(
    r"^[»\"'\s):.]{0,6}\((?:[^)]{0,30})"
    r"(" + '|'.join(sorted(_TRAITES_COLLES, key=len, reverse=True)) + r")"
)


def ref_collee(plain, at, n):
    """La page place-t-elle une référence talmudique juste après la citation ?

    C'est ce qui distingue « la page se trompe de source » — auquel cas
    l'écart doit ressortir — de « la fenêtre a ramassé une référence voisine
    qui portait sur autre chose », auquel cas il n'y a rien à signaler.
    """
    if at < 0:
        return False
    return bool(RE_REF_COLLEE.match(plain[at + n: at + n + 60]))


# « המשנ״ב (ס״ק ג) » : sur une page de siman, un ס״ק sans numéro de siman en
# désigne un du siman de la page — c'est la façon naturelle d'écrire, et la seule
# que RE_MB ne savait pas lire (elle exige « מ״ב siman:ס״ק »). La citation était
# alors rapportée au folio de guemara qui traînait dans la même fenêtre : au
# siman 348, la page attribuait correctement « כדי שלא יתקיים מחשבתו… » au Michna
# Beroura ס״ק ג, et ressortait en REF_FAUSSE contre Chabbat ו ע״א.
# Les frontières de mot sont obligatoires : sans elles, « ס״ק » se retrouvait à
# l'intérieur de פוסקים, et le mot était lu comme une référence de sa′if katan.
#
# ⚠️ MAIS CETTE FRONTIÈRE AVEUGLAIT LA PORTE AUX FORMES COMPACTES. Le dépôt écrit
# aussi le ס״ק COLLÉ à son numéral — « (משנה ברורה מ״ו סקי״ד) », « סקכ״ו », « סקל״ב »
# — et `(?![א-ת])` les rejetait toutes : « סקי״ד » n'est pas un mot, c'est le ס״ק 14.
# Mesuré sur le dépôt entier : 89 occurrences, 58 fichiers, 17 formes.
#
# LE GERSHAYIM EST OBLIGATOIRE DANS LA FORME COMPACTE, et c'est tout le garde-fou.
# Sans lui, le même motif lit 227 occurrences au lieu de 89, et les 138 de plus sont
# des MOTS HÉBREUX ORDINAIRES qui commencent par les deux lettres ס et ק :
# סקירה (43), סקילה (36) — la lapidation —, סקירת (30), סקרנות (6), ס״קים (6),
# סקרה (3), סקריפטי (2), סקאלה/סקאלות (4)… Un numéral hébreu porte son gershayim ;
# un mot n'en porte pas. La frontière de droite reste exigée dans les deux formes.
RE_SK_NU = re.compile(
    r'(?<![א-ת])(?:ס["״]?ק|סעיף\s*קטן)'
    r'(?:'
    r'(?![א-ת])\s*'                                  # « ס״ק י״ד », « ס״ק 14 », « ס״ק ב »
    r'|'
    r'(?=[א-ת]{1,2}["״][א-ת](?![א-ת])'               # « סקי״ד », « סקל״ב » (compacte)
    r'|[א-ת][\'׳](?![א-ת]))'                         # « סקא׳ » (compacte, geresh)
    r')'
    r'(?P<sk>[\dא-ת"״\'׳]{1,4})')


def ref_mb_du_siman(path, ctx):
    """Le ס״ק nu d'une page de siman, résolu sur le siman de cette page."""
    m = re.search(r'siman-(\d+)', path)
    if not m or '/yoreh-deah/' in path.replace(os.sep, '/'):
        return None            # la Michna Beroura ne couvre qu'Orah Haim
    k = RE_SK_NU.search(ctx)
    if not k:
        return None
    sk = _num(k.group('sk'))
    return f"Mishnah_Berurah.{int(m.group(1))}.{sk}" if sk else None


# ───────────────────── Beit Yosef, Tour et Aharonim ─────────────────────
#
# Deuxieme tranche de l'angle mort. Apres le Mishne Torah et les commentaires du
# daf, restaient sans motif les ouvrages que ces pages citent le plus : le Beit
# Yosef, le Tour, le Magen Avraham, le Taz, le Chakh, le Choulhan Aroukh HaRav,
# le Kaf HaHaim, le Aroukh HaChoulhan, le Peri Megadim, le Biour Halakha.
#
# Ces candidats ne sont essayes QU'EN REPLI, quand la citation est deja declaree
# absente de ses references resolues. C'est deliberé : un candidat en repli ne
# peut que RESOUDRE une citation reelle, jamais accuser une page juste — au pire
# il ne trouve rien et le verdict d'origine tient. Les mettre en references
# primaires ferait courir le risque inverse, et « ט״ז » est aussi la guematria de
# 16 : sur ce site, la sigle du Taz et le numero du seif seize s'ecrivent
# exactement pareil.
OUVRAGES = [
    # (sigle, gabarit Orah Haim, gabarit Yoreh Deah, second niveau requis)
    # ⚠️ LA MICHNA BEROURA MANQUAIT A CETTE TABLE, et c'est l'ouvrage le plus cité du
    # compartiment. RE_MB ne lit que la forme à deux-points (« מ״ב רמ״ו:ב ») ; la forme
    # conventionnelle du dépôt, « (משנה ברורה רמ״ו ס״ק ב) » ou « (מ״ב רמ״ו ס״ק ב) »,
    # n'en produisait AUCUNE référence — ni par RE_MB, qui exige le deux-points, ni par
    # cette table, où elle ne figurait pas. Ces citations partaient donc en « sans
    # référence » et n'étaient JAMAIS confrontées à quoi que ce soit. Deux agents de
    # contrôle l'ont signalé indépendamment sur les simanim 246 et 247 ; mesuré ensuite
    # sur tout le dépôt : 648 références nomment la seule Michna Beroura avec un ס״ק et
    # sans deux-points, 642 dans Hilkhot Chabbat et 6 dans Orah Haïm.
    # Le sigle doit être écrit ici avec ses frontières et sans marque de folio : « מ״ב »
    # est aussi la guématria 42, et « מנחות מ״ב. » est un DAF, pas la Michna Beroura.
    (r'משנה ברורה|משנ["״]ב|(?<![א-ת])מ["״]ב(?![א-ת])(?!\s*[.:\u05C3]|\s*ע["״][אב])',
     'Mishnah_Berurah.{s}.{n}', None, True),
    # ⚠️ L'ELIYA RABBA MANQUAIT AUSSI — le défaut même de la Michna Beroura ci-dessus,
    # sur un autre ouvrage. Un lot l'a déclaré « non numérisé » ; son arbitre a montré
    # l'inverse, et c'est vérifié le 7 octobre 2026 :
    # `Eliyah_Rabbah_on_Shulchan_Arukh,_Orach_Chayim.237` rend le bon ref, error nul,
    # 4 segments ; l'index va jusqu'au siman 697. Ses citations partaient donc en « sans
    # référence », ou — pire — leur numéro était ANNEXÉ par l'ouvrage voisin : au siman
    # 237, « (אליה רבה רל״ז:ג) » devenait Mishnah_Berurah.237.3, siman qui n'a que deux
    # ס״ק, et la citation, verbatim dans l'Eliya Rabba 237:3, sortait NON_RESOLU.
    # EXPOSITION MESURÉE (lignes de sources/, trois langues confondues) : « אליהו? רבה »
    # paraît sur 1 064 lignes d'Orah Haïm, 49 de Chabbat, 0 de Yoré Déa (la seule graphie
    # « אליה רבה » : 1 063 et 47 — recompté par l'arbitre). Le « 1 219 »
    # annoncé par le lot se reproduit (1 223 aujourd'hui) par un comptage de « אליה רבה »
    # OU de « א״ר » SANS FRONTIÈRE : avec frontière (et « אליהו? רבה ») il tombe à 1 124 lignes, et les ~100
    # lignes d'écart portent le sigle préfixé (« בא״ר » 40, « הא״ר » 27, « והא״ר » 6) ou
    # des mots étrangers qui finissent en א״ר (« סוקא״ר » 19, « ציטווא״ר » 6). C'est un
    # plafond d'exposition, trois langues confondues, non un compte de citations.
    # ADRESSAGE : l'index de segment EST le ס״ק — mesuré sur les 101 simanim que le dépôt
    # nomme avec cet ouvrage : 1 092 segments ouverts par « [n] » avec n = index, 0
    # décalé, 3 sans marqueur (133:1, 162:5, 240:11). Aucun recalage n'est nécessaire.
    # LE SIGLE « א״ר » N'EST PAS RETENU, et c'est mesuré : sur les pages françaises
    # d'Orah Haïm et de Chabbat il paraît 32 fois, dont 3 pour l'Eliya Rabba et 29 pour
    # « אמר רבי/רב » (א״ר יוחנן, א״ר חסדא, א״ר יפה תענית…) ; et 0 fois, toutes langues
    # et tous compartiments, en position de référence (suivi d'un siman:ס״ק ou d'un ס״ק).
    # Les formes préfixées (« בא״ר », « הא״ר » : 181 occurrences, elles désignent bien
    # l'Eliya Rabba) n'y sont pas davantage : 0 en position de référence.
    # Le retenir n'aurait rien résolu et aurait fait extraire comme « citations
    # référencées » des fragments courts de guemara.
    (r'אליהו? רבה(?![א-ת])', 'Eliyah_Rabbah_on_Shulchan_Arukh,_Orach_Chayim.{s}.{n}',
     None, True),
    (r'מג["״]א|מגן אברהם', 'Magen_Avraham.{s}.{n}', None, True),
    (r'ט["״]ז|טורי זהב', 'Turei_Zahav_on_Shulchan_Arukh,_Orach_Chayim.{s}.{n}',
     "Turei_Zahav_on_Shulchan_Arukh,_Yoreh_De'ah.{s}.{n}", True),
    (r'ש["״]ך|שפתי כהן', None,
     "Siftei_Kohen_on_Shulchan_Arukh,_Yoreh_De'ah.{s}.{n}", True),
    (r'כה["״]ח|כף החיים', 'Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.{s}.{n}', None, True),
    (r'שוע["״]ר|שו["״]ע הרב|שולחן ערוך הרב|אדמו["״]ר הזקן',
     'Shulchan_Arukh_HaRav,_Orach_Chayim.{s}.{n}', None, True),
    (r'ערוה["״]ש|ערוך השולחן', 'Arukh_HaShulchan,_Orach_Chaim.{s}.{n}',
     "Arukh_HaShulchan,_Yoreh_De'ah.{s}.{n}", True),
    (r'פמ["״]ג|פרי מגדים',
     'Peri_Megadim_on_Orach_Chayim,_Eshel_Avraham.{s}.{n}', None, True),
    (r'ב["״]י|בית יוסף', 'Beit_Yosef,_Orach_Chayim.{s}', 'Beit_Yosef,_Yoreh_Deah.{s}', False),
    (r'(?<![א-ת])טור(?![א-ת])', 'Tur,_Orach_Chayim.{s}', 'Tur,_Yoreh_Deah.{s}', False),
    (r'ביה["״]ל|ביאור הלכה', 'Biur_Halacha.{s}', None, False),
    # Le Pit'hei Techouva et le Baer Hetev sont les deux appareils les plus cités
    # des niveaux 4 de Yoré Déa, et ils manquaient à cette table : leurs citations
    # partaient toutes en « sans référence ». Les deux slugs n'existent que pour
    # Yoré Déa (l'endpoint Orah Haïm renvoie une erreur), d'où le gabarit OH à None.
    (r'פת["״]ש|פתחי תשובה', None,
     "Pitchei_Teshuva_on_Shulchan_Arukh,_Yoreh_De'ah.{s}.{n}", True),
    (r'באר היטב|ב["״]ה(?![א-ת])', None,
     "Beer_Hetev_on_Shulchan_Arukh,_Yoreh_De'ah.{s}.{n}", True),
    # Les Nekoudot HaKessef sont la reponse du Chakh au Taz : sur plusieurs simanim
    # ce sont elles qui tranchent, et deux agents de production ont du renoncer a
    # les citer mot a mot faute de reference resolvable — ils sont passes par le
    # report verbatim du Baer Hetev. Le gabarit s'arrete au SIMAN, sans second
    # niveau : l'index de Sefaria y est un simple numero d'ordre, pas le sk du Taz
    # ni le seif du Mehaber (chaque segment nomme lui-meme son ancrage). Un second
    # niveau produirait donc des references fausses.
    (r'נקודות הכסף|נקה["״]כ', None,
     "Nekudot_HaKesef_on_Shulchan_Arukh,_Yoreh_De'ah.{s}", False),
]
_OUVRAGES = [(re.compile(sig), oh, yd, n2) for sig, oh, yd, n2 in OUVRAGES]

# « או״ח רמ״ז », « סימן רמ״ז », « סי׳ ק״ל » — le siman explicitement nomme.
# « אבות פ״ב מי״ג » — perek et michna, la forme classique de renvoi a une michna.
# Le resolveur ne la lisait pas : le siman 1 ecrivait « מקורו במשנה (אבות פ״ב מי״ג) »,
# reference parfaitement exacte et collee a la citation, et se voyait tout de meme
# opposer le « (ברכות ה׳:) » d'une proposition suivante.
# MASSEKHTOT ne contient que les traités qui ont un Talmud Bavli. Une michna des
# ordres Zeraïm ou Tohorot n'y est donc pas, et une citation qui la nomme avec sa
# référence exacte — « משנה תרומות פ״ח מי״ב », que le Rama nomme au siman 157 —
# sortait en « sans référence », donc n'était jamais confrontée. On complète ici
# les traités mishnaïques manquants.
MISHNAYOT = dict(MASSEKHTOT, **{
    'אבות': 'Pirkei_Avot', 'אבות דרבי נתן': 'Pirkei_Avot',
    # Zeraïm
    'פאה': 'Peah', 'דמאי': 'Demai', 'כלאים': 'Kilayim', 'שביעית': 'Sheviit',
    'תרומות': 'Terumot', 'מעשרות': 'Maasrot', 'מעשר שני': 'Maaser Sheni',
    'חלה': 'Challah', 'ערלה': 'Orlah', 'ביכורים': 'Bikkurim', 'בכורים': 'Bikkurim',
    # Moed, Nezikin, Kodachim sans Bavli
    'שקלים': 'Shekalim', 'עדיות': 'Eduyot', 'עדויות': 'Eduyot',
    'מדות': 'Middot', 'מידות': 'Middot', 'קינים': 'Kinnim', 'תמיד': 'Tamid',
    # Tohorot
    'כלים': 'Kelim', 'אהלות': 'Oholot', 'נגעים': 'Negaim', 'פרה': 'Parah',
    'טהרות': 'Tahorot', 'מקואות': 'Mikvaot', 'מכשירין': 'Makhshirin',
    'זבים': 'Zavim', 'טבול יום': 'Tevul Yom', 'עוקצין': 'Oktzin',
    'ידים': 'Yadayim', 'ידיים': 'Yadayim',
})
RE_PEREK_MISHNAH = re.compile(
    r'(?P<mass>' + '|'.join(sorted((k for k in MISHNAYOT if re.search(r'[א-ת]', k)),
                                   key=len, reverse=True)) + r')\s*'
    r'פ["״\'׳]?(?P<p>[א-ת]{1,3}["״\'׳]?[א-ת]?)\s*,?\s*'
    r'מ["״\'׳]?(?P<m>[א-ת]{1,3}["״\'׳]?[א-ת]?)(?![א-ת])')


# Les livres du Tanakh, que le résolveur ne connaissait pas du tout : une citation
# de verset accompagnée de sa référence — « (שמות ל״ד:ט״ז) » — sortait en « sans
# référence », donc n'était jamais confrontée à la source. Les pages en citent
# beaucoup : c'est le socle des simanim d'idolâtrie.
TANAKH = {
    'בראשית': 'Genesis', 'שמות': 'Exodus', 'ויקרא': 'Leviticus',
    'במדבר': 'Numbers', 'דברים': 'Deuteronomy', 'יהושע': 'Joshua',
    'שופטים': 'Judges', 'שמואל א': 'I_Samuel', 'שמואל ב': 'II_Samuel',
    'מלכים א': 'I_Kings', 'מלכים ב': 'II_Kings', 'ישעיה': 'Isaiah',
    'ישעיהו': 'Isaiah', 'ירמיה': 'Jeremiah', 'ירמיהו': 'Jeremiah',
    'יחזקאל': 'Ezekiel', 'הושע': 'Hosea', 'יואל': 'Joel', 'עמוס': 'Amos',
    'עובדיה': 'Obadiah', 'יונה': 'Jonah', 'מיכה': 'Micah', 'נחום': 'Nahum',
    'חבקוק': 'Habakkuk', 'צפניה': 'Zephaniah', 'חגי': 'Haggai',
    'זכריה': 'Zechariah', 'מלאכי': 'Malachi', 'תהלים': 'Psalms',
    'משלי': 'Proverbs', 'איוב': 'Job', 'שיר השירים': 'Song_of_Songs',
    'רות': 'Ruth', 'איכה': 'Lamentations', 'קהלת': 'Ecclesiastes',
    'אסתר': 'Esther', 'דניאל': 'Daniel', 'עזרא': 'Ezra',
    'נחמיה': 'Nehemiah', 'דברי הימים א': 'I_Chronicles',
    'דברי הימים ב': 'II_Chronicles',
}
RE_PASSOUK = re.compile(
    r'(?<![א-ת])(?P<livre>' + '|'.join(sorted(TANAKH, key=len, reverse=True)) + r')'
    r'\s*(?P<ch>[\dא-ת"״\'׳]{1,6})\s*[:׃]\s*(?P<v>[\dא-ת"״\'׳]{1,5})(?![א-ת])')


RE_VERSET = re.compile(r'(?:שנאמר|ואומר|דכתיב|כדכתיב|וכתיב|כמו שנאמר)\s*[:"«„]?\s*$')
RE_SIMAN_SEIF = re.compile(r'(?P<s>[\dא-ת"״\'׳]{1,6})\s*[:׃]\s*(?P<n>[\dא-ת"״\'׳]{1,4})')
# Idem, et le cas est spectaculaire : sans frontière, « יו״ד » sans gershayim
# matchait les trois premières lettres de יוֹדֵעַ, et la lettre suivante — le ע de
# יודע — était lue comme le numéro du siman, soit 70. Une citation exacte du Chakh
# sur le siman 129 ressortait ainsi en REF_FAUSSE contre le Chakh du siman 70.
RE_SIMAN_NOMME = re.compile(r'(?<![א-ת])(?:או["״]?ח|יו["״]?ד|סימן|סי[\'׳])(?![א-ת])\s*'
                            r'(?P<s>[\dא-ת"״\'׳]{1,6})')
# La forme complète, qui nomme le recueil avec le siman.
RE_TOUR_SIMAN = re.compile(r'(?<![א-ת])(?:או["״]?ח|יו["״]?ד)(?![א-ת])\s*'
                           r'(?:סימן\s*|סי[\'׳]\s*)?(?P<s>[\dא-ת"״\'׳]{1,6})')


def _apres_deux_points(ctx, m):
    """La correspondance est-elle la seconde moitié d'un « chapitre:verset » ?"""
    return re.search(r'[:׃]\s*$', ctx[:m.start()]) is not None


def _plus_proche(rx, ctx, rejeter=None):
    """La correspondance la plus proche de la citation, avant ou après elle.

    Une ligne portant plusieurs citations donne plusieurs ס״ק dans la fenêtre, et
    la référence peut être écrite avant la citation (« Le Chakh (ס״ק נ׳) : “…” »)
    comme après (« “…” (ס״ק נ׳) »). Le dépôt emploie les deux tournures. Prendre la
    première correspondance de la fenêtre revenait donc à hériter du ס״ק de la
    citation voisine — trois fois sur le seul siman 124, contre des pages qui
    portaient pourtant la bonne référence juste à côté.

    On mesure la distance à la citation : pour ce qui la précède, ce qui reste
    après la correspondance ; pour ce qui la suit, ce qui la précède.

    La recherche porte sur la fenêtre ENTIÈRE, et non sur les deux moitiés
    découpées autour de la sentinelle : un appelant qui lit ce qui SUIT la
    correspondance (`ctx[m.end():…]`, pour y trouver le siman collé à la sigle)
    a besoin de positions valables dans la fenêtre. Découpée, la moitié d'après
    rendait des positions décalées de toute la longueur de la moitié d'avant, et
    « (ט״ז יו״ד קל״א ס״ק ג) » se voyait lire le siman ק״ל d'une phrase précédente.
    """
    pivot = ctx.find(SENTINELLE)
    if pivot < 0:
        pivot = len(ctx)
    meilleur, distance = None, None
    for m in rx.finditer(ctx):
        if rejeter is not None and rejeter(ctx, m):
            continue
        if m.start() > pivot:
            d = m.start() - (pivot + len(SENTINELLE))
        elif m.end() <= pivot:
            d = pivot - m.end()
        else:
            continue          # à cheval sur la citation : ce n'est pas une référence
        if distance is None or d < distance:
            meilleur, distance = m, d
    return meilleur


# « (משנה ברורה מ״ו סקי״ד) », « (משנה ברורה שנ״ח סקי״א) » — LA SIGLE, PUIS UN NUMÉRAL
# DE SIMAN NU, PUIS LE ס״ק. C'est la forme conventionnelle du dépôt, et le siman y est
# écrit sans « סימן » ni « או״ח » : aucun des deux lecteurs de siman ne le voyait, et le
# siman retenu était celui de la PAGE. Tant que le ס״ק compact n'était pas lu non plus,
# ces références ne produisaient rien et partaient en « sans référence ». Dès que le ס״ק
# est lu, elles produisent une adresse FAUSSE — MB 290:14 pour un renvoi au siman 46, MB
# 359:11 pour un renvoi au siman 358 : dix occurrences mesurées sur les 21 simanim à
# forme compacte, toutes de cette seule espèce. On ferme donc la classe plutôt que de la
# déclarer.
#
# DEUX EXIGENCES, et ce sont elles qui empêchent la guématrie de tout avaler : le numéral
# doit porter son GERSHAYIM, et il doit être IMMÉDIATEMENT SUIVI du marqueur de ס״ק. Sans
# la seconde, « (ט״ז יו״ד קפ״ז ס״ק ב) » ferait lire « יו״ד » comme le siman 20 ; sans la
# première, n'importe quel mot hébreu court deviendrait un numéro de siman.
# Jusqu'au 24 décembre 2026 le motif s'arrêtait à DEUX lettres avant le gershayim, donc
# à 499, comme gem() : « (מגן אברהם תקמ״ז ס״ק ח) » n'était pas lu. Il en admet quatre
# (תתקע״ד) ; c'est gem() qui écarte ce qui n'est pas un numéral (« רמב״ם ס״ק » → None).
# Effet mesuré le même jour sur les 154 830 citations du site : nul — aucune page
# n'emploie encore cette forme compacte au-delà de 499.
RE_SIMAN_COLLE = re.compile(
    r'^[\s(\[]*(?!ס["״]?ק(?![א-ת])|סעיף)'
    r'(?P<s>[א-ת]{1,4}["״][א-ת](?![א-ת]))'
    r'\s*(?=ס["״]?ק|סעיף\s*קטן)')


def _sans_gloses(ctx):
    """La fenêtre, gloses entre crochets blanchies à longueur égale (les positions, donc
    la distance à la citation, ne bougent pas). Un crochet qui contient la citation
    elle-même est laissé tel quel."""
    return re.sub(r'\[[^\[\]]*\]', lambda g: g.group(0) if SENTINELLE in g.group(0)
                  else ' ' * len(g.group(0)), ctx)


def candidats_ouvrages(path, ctx):
    """Références de repli pour les ouvrages nommés dans la fenêtre.

    Le siman vient de la fenêtre s'il y est nommé, sinon de la page — une page de
    siman qui écrit « הט״ז (ס״ק א) » parle du Taz de SON siman. Le second niveau
    (ס״ק, séif) vient du ס״ק de la fenêtre ou de la forme « siman:séif ».
    """
    p = path.replace(os.sep, '/')
    yd = '/yoreh-deah/' in p
    m = re.search(r'siman-(\d+)', p)
    siman_page = int(m.group(1)) if m else None

    # « ש״ך יו״ד קכ״ד ס״ק ע״א » nomme le recueil ET le siman : c'est une référence
    # complète. « תשובת מהרי״ל סימן ל״ח », cité au passage dans la prose, n'est
    # qu'un numéro. À proximité égale la seconde forme l'emportait, et la citation
    # partait chercher le Chakh du siman 38. La forme complète prime donc, où
    # qu'elle soit dans la fenêtre.
    #
    # ⚠️ ET JAMAIS DANS UNE GLOSE ENTRE CROCHETS. Les pages expliquent entre [ ] le
    # renvoi intérieur d'une citation — « … ובתקמ״ט כתב … » (פרי מגדים אשל אברהם תכ״ה
    # ס״ק ב) [סימן תקמ״ט · 549] — et ce renvoi n'est pas l'adresse de la citation. Tant
    # que gem() ne lisait pas quatre lettres, la glose au-delà de 499 était muette et la
    # page de 425 retombait par chance sur son siman ; dès qu'il les a lues, ce Peri
    # Megadim a été cherché au siman 549 et la citation, exacte, est sortie non confrontée.
    # Le défaut existait déjà à trois lettres. Mesuré le 24 décembre 2026, site entier,
    # trois langues : 10 citations prenaient leur siman dans une glose (243 index ×6 → Beit
    # Yossef 245 ; 252 → Tour 130 ; 425 ×2 → 422, 428 ; Yoré Déa 106 → Taz 92). La glose
    # écartée, 2 passent de « sans référence » à OK (425 l. 376, Yoré Déa 106 l. 531), les
    # 8 autres gardent leur verdict avec la bonne adresse, et aucune n'en perd. La lecture
    # LOCALE, après la sigle, n'est pas touchée : une référence écrite entre crochets
    # juste après son ouvrage reste lue.
    nu = _sans_gloses(ctx)
    m = _plus_proche(RE_TOUR_SIMAN, nu) or _plus_proche(RE_SIMAN_NOMME, nu)
    siman = (_num(m.group('s')) if m else None) or siman_page
    if not siman:
        return []

    # Une ligne portant plusieurs citations donne plusieurs ס״ק dans la fenêtre.
    # Celui de NOTRE citation est le premier de ce qui la SUIT ; prendre le premier
    # de toute la fenêtre revenait à hériter du ס״ק de la citation précédente. Vu au
    # siman 127, où « … דנשים עצלניות הן » (ש״ך ס״ק ל) était confronté au ס״ק כ״ט
    # de la clause voisine, et au siman 125 pour le ס״ק ב lu comme ס״ק א.
    k = _plus_proche(RE_SK_NU, ctx)
    n = _num(k.group('sk')) if k else None
    if n is None:
        m2 = RE_SIMAN_SEIF.search(ctx)
        n = _num(m2.group('n')) if m2 else None

    out = []
    for rx, oh, ydg, n2 in _OUVRAGES:
        # La sigle à retenir est celle qui accompagne LA citation, pas la première
        # de la fenêtre. « והש״ך מבאר … : “…” (ש״ך יו״ד קכ״ט ס״ק ל״ד) » nomme le
        # Chakh deux fois : dans la prose d'abord, dans la référence ensuite. La
        # première occurrence n'est suivie d'aucun numéro, et c'est pourtant elle
        # qui fixait la fenêtre où lire le siman.
        # Un numéral qui SUIT un deux-points n'est pas une sigle : c'est la
        # seconde moitié d'une référence « livre chapitre:verset ». Sans cette
        # garde, « (שמות ל״ד:ט״ז) » — Chemot 34:16 — était lu comme la sigle du
        # Taz, et une citation exacte du verset partait chercher un ס״ק ט״ז qui
        # n'existe pas. Tout verset dont le numéro s'écrit comme une sigle connue
        # était dans ce cas.
        m = _plus_proche(rx, ctx, rejeter=_apres_deux_points)
        if not m:
            continue
        gabarit = ydg if yd else oh
        if not gabarit:
            continue
        # Les chiffres qui SUIVENT la sigle priment sur ceux qui traînent ailleurs
        # dans la fenêtre : « (שו״ע הרב קי״ד:א) » désigne le séif א du siman קי״ד,
        # et non le premier « X:Y » rencontré soixante caractères plus tôt, qui
        # appartient à une autre proposition de la même ligne.
        # La coupure à 60 caractères ne doit pas tomber AU MILIEU d'un numéral
        # hébreu : « … יו״ד ק|כ״ט … » laissait lire ק seul, soit le siman 100, et
        # le Chakh du siman 129 était cherché sur le siman 100. On prolonge donc
        # jusqu'à la fin du mot commencé.
        fin = min(len(ctx), m.end() + 60)
        while fin < len(ctx) and re.match(r'[א-ת"״\'׳]', ctx[fin]):
            fin += 1
        proche = ctx[m.end():fin]
        # Le siman local ne peut être qu'une forme COMPLÈTE (« יו״ד קכ״ד »), jamais
        # un « סימן ל״ח » nu : la fenêtre au niveau supérieur a déjà donné priorité
        # à la forme complète, et un numéro nu cité au passage dans la prose la
        # renverserait. Vu au siman 124 : « (ש״ך יו״ד קכ״ד ס״ק ע״א) … תשובת מהרי״ל
        # סימן ל״ח … “citation” » envoyait le Chakh du siman 124 chercher sa
        # קבלה dans le siman 38.
        s_loc = RE_TOUR_SIMAN.search(proche)
        m_loc = RE_SIMAN_SEIF.search(proche)
        k_loc = RE_SK_NU.search(proche)
        c_loc = RE_SIMAN_COLLE.match(proche)
        si = (_num(s_loc.group('s')) if s_loc else None) \
             or (_num(c_loc.group('s')) if c_loc else None) \
             or (_num(m_loc.group('s')) if m_loc else None) or siman
        ni = (_num(k_loc.group('sk')) if k_loc else None) \
             or (_num(m_loc.group('n')) if m_loc else None) or n
        if not si:
            continue
        if n2:
            if ni:
                out.append(gabarit.format(s=si, n=ni))
        else:
            out.append(gabarit.format(s=si))
    return out


def ref_du_siman(path):
    """Référence Sefaria de l'ouvrage dont cette page est l'exposé.

    Le niveau 4 expose le Choul'han Aroukh HaRav ; les autres, le Mehaber.
    """
    m = re.search(r"siman-(\d+)", path)
    if not m:
        return None
    num = m.group(1)
    if "/yoreh-deah/" in path.replace(os.sep, "/"):
        section = "Yoreh_Deah"
    else:
        section = "Orach_Chayim"
    if "niveau-4-daat-harav" in path:
        return f"Shulchan_Arukh_HaRav,_{section}.{num}"
    return f"Shulchan_Arukh,_{section}.{num}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--path', default='sources', help='répertoire à parcourir')
    ap.add_argument('--langues', default='fr', help='fr, he, en (séparés par des virgules)')
    ap.add_argument('--csv', default=None,
                    help='fichier de rapport ; par défaut audit/citations-verifiees.csv '
                         'pour un passage complet, audit/citations-<cible>.csv pour --path')
    ap.add_argument('--only-absent', action='store_true')
    ap.add_argument('--quiet', action='store_true')
    args = ap.parse_args()

    # Un passage ciblé n'écrase plus le rapport du site entier. Deux fois, un
    # « --path sources/shabbat/siman-284 » a réduit audit/citations-verifiees.csv
    # à quatre lignes, et le rapport complet — le seul document qui dise ce qui
    # reste à corriger — a été perdu en silence jusqu'à ce qu'on le remarque.
    if args.csv is None:
        cible = os.path.normpath(args.path)
        # Un chemin ABSOLU — vu quand un agent vérifiait une copie de son scratchpad —
        # produisait un nom de rapport tiré du chemin entier :
        # « audit/citations-home-user-Daat.ai-scratchpad-yd-128-niveau4-check-siman-128.csv ».
        # Un CSV parasite dans audit/, aussitôt emporté par le prochain git add -A.
        # On ramène la cible au dépôt, et hors de sources/ on n'écrit aucun rapport.
        try:
            cible = os.path.relpath(os.path.abspath(cible), ROOT)
        except ValueError:
            cible = cible
        cible = cible.strip(os.sep)
        if cible in ('sources', '.', ''):
            args.csv = 'audit/citations-verifiees.csv'
        elif cible.startswith('sources' + os.sep):
            args.csv = 'audit/citations-%s.csv' % re.sub(r'[^\w.-]+', '-', cible).strip('-')
        else:
            args.csv = None      # hors du contenu du site : contrôle sans rapport

    langues = set(args.langues.split(','))
    base = args.path if os.path.isabs(args.path) else os.path.join(ROOT, args.path)

    rows, stats = [], {'OK': 0, 'VARIANTE': 0, 'REF_FAUSSE': 0, 'INTROUVABLE': 0,
                       'NON_RESOLU': 0, 'SANS_REF': 0}
    # Ce que la SECONDE PASSE a réellement confronté. Sans ce décompte, élargir la
    # lecture aux metas serait une affirmation et non une mesure : une passe qui
    # n'extrait rien et une passe absente rendent le même vert.
    entete = {'OK': 0, 'VARIANTE': 0, 'REF_FAUSSE': 0, 'INTROUVABLE': 0,
              'NON_RESOLU': 0, 'SANS_REF': 0}
    champs_vus = {}
    cache_src = {}
    # NON_RESOLU par cause, et par ouvrage → cause → adresses (voir ECHECS_SOURCE).
    causes_nr, ouvrages_nr = {}, {}
    non_cherchees = 0          # INTROUVABLE dont la recherche plein-texte a été refusée
    n_pages = {}               # pages examinées, par langue

    for path in pages(base, langues):
        lg = 'he' if path.endswith('-he.html') else 'en' if path.endswith('-en.html') else 'fr'
        n_pages[lg] = n_pages.get(lg, 0) + 1
        text = open(path, encoding='utf-8').read()

        for frag, lineno, plain, champ in quotes_in(text, path):
            if champ:
                champs_vus[champ] = champs_vus.get(champ, 0) + 1
            # la référence doit accompagner la citation, pas simplement figurer
            # quelque part sur la même ligne
            at = plain.find(frag)
            window = fenetre_ref(plain, at, len(frag)) if at >= 0 else plain
            refs = refs_in(window)
            if not refs:
                # `candidats_ouvrages` n'intervenait qu'en REPLI, après un verdict
                # ABSENT — donc jamais quand AUCUNE référence primaire n'avait été
                # résolue. Or la forme conventionnelle du dépôt pour les nossei
                # kelim, « (ש״ך יו״ד קכ״ח ס״ק ג) », n'en produit aucune : elle n'a
                # pas de deux-points, que RE_SA_HE exige. Ces citations partaient
                # donc en « sans référence » et n'étaient JAMAIS vérifiées — 85 des
                # 221 citations d'un seul siman, et la totalité du Chakh et du Taz
                # sur les 50 simanim de Yoré Déa déjà en ligne.
                # L'ouvrage nommé dans la fenêtre devient donc une résolution de
                # PREMIER rang quand il n'y en a pas d'autre.
                refs = [c for c in candidats_ouvrages(path, window) if c]
            if not refs:
                stats['SANS_REF'] += 1
                if champ:
                    entete['SANS_REF'] += 1
                continue
            segs = []
            for r in refs[:3]:
                if r not in cache_src:
                    cache_src[r] = fetch(r) or []
                segs += cache_src[r]
            v, ratio, extract = verdict(frag, segs)
            essayees = [segs]

            # Repli sur l'ouvrage dont la page EST l'exposé. Une page de siman
            # cite d'abord son propre siman ; si la prose voisine mentionne au
            # passage un folio de Guemara, la fenêtre le ramasse et la citation
            # du Mehaber est déclarée absente d'un traité qu'elle n'a jamais
            # revendiqué. Trente-huit REF_FAUSSE sur cinquante-six venaient de
            # là, la référence talmudique portant sur une autre proposition de
            # la même ligne.
            #
            # Le repli n'est tenté QUE si aucune référence talmudique ne colle
            # à la citation : quand la page place elle-même « (ברכות כ״ב.) »
            # juste après les guillemets, elle revendique ce folio, et l'écart
            # doit ressortir — c'est le défaut relevé au siman 267.
            if v == 'ABSENT' and not ref_collee(plain, at, len(frag)):
                propre = ref_du_siman(path)
                if propre and propre not in refs:
                    if propre not in cache_src:
                        cache_src[propre] = fetch(propre) or []
                    if cache_src[propre]:
                        essayees.append(cache_src[propre])
                        v2, ratio2, extract2 = verdict(frag, cache_src[propre])
                        if v2 in ('OK', 'VARIANTE'):
                            v, ratio, extract = v2, ratio2, extract2
                            refs = refs + [propre + ' (siman de la page)']
            # Repli sur les commentaires imprimés sur le daf. Un daf porte la
            # guemara ET Rachi ET les Tossefot ; le résolveur ne ramenait que la
            # guemara. Une page qui cite les Tossefot correctement — « פירש
            # בקונטרס… (עבודה זרה ע״ו ע״א) » — se voyait donc reprocher un texte
            # verbatim, en REF_FAUSSE, contre un daf où il figure réellement.
            #
            # Le mécanisme COMMENTATEURS existant ne couvre que le cas où le nom du
            # commentateur JOUXTE la référence ; le cas courant est que la page
            # nomme le commentateur dans sa prose et ne mette que le daf entre
            # parenthèses. Six signalements sur six, mesurés le 27/08, étaient de
            # cette espèce — quatre Tossefot sur Avoda Zara, un Rachi, une Michna
            # dont le chapitre ז׳ avait été lu comme le folio 7b.
            if v == 'ABSENT':
                for cand in ([ref_mb_du_siman(path, window)]
                             + candidats_ouvrages(path, window)):
                    if not cand or cand in refs:
                        continue
                    if cand not in cache_src:
                        cache_src[cand] = fetch(cand) or []
                    if not cache_src[cand]:
                        continue
                    essayees.append(cache_src[cand])
                    v2, ratio2, extract2 = verdict(frag, cache_src[cand])
                    if v2 in ('OK', 'VARIANTE'):
                        v, ratio, extract = v2, ratio2, extract2
                        refs = refs + [cand + ' (ouvrage nommé dans la fenêtre)']
                        break

            if v == 'ABSENT':
                for r in refs[:3]:
                    if '_on_' in r or '.' not in r:
                        continue
                    for pre in ('Rashi_on_', 'Tosafot_on_'):
                        cand = pre + r
                        if cand not in cache_src:
                            cache_src[cand] = fetch(cand) or []
                        if not cache_src[cand]:
                            continue
                        essayees.append(cache_src[cand])
                        v2, ratio2, extract2 = verdict(frag, cache_src[cand])
                        if v2 in ('OK', 'VARIANTE'):
                            v, ratio, extract = v2, ratio2, extract2
                            refs = refs + [cand + ' (commentaire du daf)']
                            break
                    if v != 'ABSENT':
                        break

            # LA PAGE A-T-ELLE SEULEMENT REVENDIQUÉ UNE SOURCE POUR CETTE CITATION ?
            #
            # La fenêtre de contexte est large : elle ramasse les références de
            # toute la ligne. Quand la citation n'en porte aucune à son contact,
            # ce qu'on lui oppose est la référence d'une proposition VOISINE — et
            # l'accusation vise une page qui n'a rien revendiqué du tout.
            #
            # Mesuré sur le tri du 27/08 : douze signalements sur vingt-six
            # étaient de cette espèce. Le siman 1 écrivait « מקורו במשנה (אבות פ״ב
            # מי״ג) », parfaitement exact, et se voyait opposer le « (ברכות ה׳:) »
            # d'une clause suivante. Le 52 et le 116 citaient un verset introduit
            # par « ואומר », sans renvoi ; le 120 citait le texte de la tefila.
            #
            # On exige donc qu'une référence jouxte la citation — trente caractères
            # avant l'ouverture, soixante après la fermeture. À défaut, la citation
            # rejoint les « sans référence » : non vérifiable, mais non accusée.
            # C'est le principe déjà appliqué par ref_collee(), étendu de la seule
            # guemara à toutes les références que le résolveur sait lire.
            if v == 'ABSENT' and at >= 0:
                avant30 = plain[max(0, at - 30):at]
                proche = avant30 + ' § ' + plain[at + len(frag):at + len(frag) + 60]
                # « שנאמר … », « ואומר … », « דכתיב … » annoncent un VERSET. La
                # référence qui traîne à portée est celle d'autre chose : au siman
                # 52, la page cite « פדה בשלום נפשי מקרב לי כי ברבים היו עמדי » —
                # Tehilim נ״ה:י״ט, verbatim — et se voyait opposer le renvoi au
                # Rambam de la proposition suivante. Le résolveur ne lit pas le
                # Tanakh ; tant qu'il ne le lira pas, il doit se taire ici.
                if RE_VERSET.search(avant30) or not refs_in(proche):
                    stats['SANS_REF'] += 1
                    if champ:
                        entete['SANS_REF'] += 1
                    continue

            ailleurs = ''
            if v == 'ABSENT':
                juste = bien_attribuee(frag, window)
                if juste:
                    v, ailleurs = 'OK', juste          # la page cite un ouvrage non résolu
                else:
                    pannes_avant = LOCATE_STATS['pannes']
                    found = locate(frag)
                    if found is None and LOCATE_STATS['pannes'] > pannes_avant:
                        # La recherche plein-texte n'a pas répondu : « absente de tout
                        # Sefaria » serait un verdict rendu sur une panne.
                        v = 'NON_RESOLU'
                        causes_nr['indisponible'] = causes_nr.get('indisponible', 0) + 1
                        ouvrages_nr.setdefault('recherche Sefaria', {}).setdefault(
                            'indisponible', set()).add('search-wrapper')
                        ailleurs = 'recherche plein-texte Sefaria indisponible'
                    elif found:
                        v = 'REF_FAUSSE'
                        ailleurs = ' · '.join([r for r in found if r][:3])
                    else:
                        # ⚠️ LA CITATION COURTE, À UN MOT PRÈS — et SEULEMENT ICI, au
                        # moment où le verdict serait INTROUVABLE. Sur trois à cinq mots,
                        # UN mot changé ferme les deux voies de `verdict` (le ratio tombe
                        # sous SEUIL_VARIANTE, la suite commune n'atteint plus trois mots)
                        # et la recherche exacte rend 0 : « טובלין בעלי קריין » (Bava Kamma
                        # 82a : « טבילה לבעלי קריין »), « כיון שבאה עבודה באה הודאה »
                        # (Megillah 18a : « וכיון שבאת עבודה באתה תודה ») sortaient
                        # « absentes de tout Sefaria ». Ce sont des VARIANTES — jamais OK.
                        # Placée plus tôt (dans `verdict`), la règle a été MESURÉE nuisible
                        # sur Orah Haïm et Chabbat en français : 17 OK et 19 REF_FAUSSE
                        # devenaient VARIANTE — « צרכי עמך מרובים », verbatim dans la Michna
                        # Berakhot 4:4, rabattu en « variante » de la guemara 29b. Elle ne
                        # remplace donc que le verdict qu'elle vise.
                        proche = next((e for e in (mots_proches(frag, x) for x in essayees)
                                       if e), '')
                        if proche:
                            v, extract = 'VARIANTE', proche
                            ailleurs = ''
                        elif found is None:
                            # Refusée : citation (ou plus long côté d'ellipse) trop courte
                            # pour être cherchée. Absente de la source citée, NON CHERCHÉE
                            # ailleurs.
                            v = 'INTROUVABLE'
                            non_cherchees += 1
                            ailleurs = 'non cherchée ailleurs dans Sefaria (trop courte)'
                        else:
                            v = 'INTROUVABLE'
            if v == 'NON_RESOLU' and not ailleurs:
                # Pourquoi rien n'a-t-il été comparé ? Toutes les références essayées ont
                # échoué ; on garde la plus grave des causes (une panne se rejoue, une
                # adresse vide s'ouvre).
                cs = [ECHECS_SOURCE.get(r, ('indisponible', 'cause non consignée'))
                      for r in refs[:3]]
                rang = {'indisponible': 0, 'illisible': 1, 'adresse_sans_texte': 2}
                cause = min((c for c, _ in cs), key=lambda c: rang.get(c, 0),
                            default='indisponible')
                causes_nr[cause] = causes_nr.get(cause, 0) + 1
                for r, (c, d) in zip(refs[:3], cs):
                    ouvrages_nr.setdefault(_ouvrage(r), {}).setdefault(c, set()).add(r)
                ailleurs = ' · '.join('%s : %s (%s)' % (r, c, d[:80])
                                      for r, (c, d) in zip(refs[:3], cs))
            stats[v] = stats.get(v, 0) + 1
            if champ:
                entete[v] = entete.get(v, 0) + 1
            if v == 'OK' or (args.only_absent and v not in ('INTROUVABLE', 'REF_FAUSSE')):
                continue

            rows.append({
                'fichier': os.path.relpath(path, ROOT), 'ligne': lineno,
                'champ': champ,
                'refs': ' | '.join(refs[:3]), 'verdict': v, 'ratio': f'{ratio:.2f}',
                'citation': re.sub(r'\s+', ' ', frag)[:400],
                'source_reelle': re.sub(r'\s+', ' ', extract)[:400],
                'texte_trouve_en': ailleurs,
            })

    if args.csv and not n_pages:
        # Aucune page : aucun rapport. Une --path erronée créait sinon dans audit/ un CSV
        # vide au nom de la cible (vu le 7 octobre 2026 avec « siman-9999 »).
        args.csv = None
    if args.csv:
        import csv as _csv
        champs = ['fichier', 'ligne', 'champ', 'refs', 'verdict', 'ratio', 'citation',
                  'source_reelle', 'texte_trouve_en']
        out = args.csv if os.path.isabs(args.csv) else os.path.join(ROOT, args.csv)
        os.makedirs(os.path.dirname(out), exist_ok=True)

        # Une exécution restreinte par --path FUSIONNE dans le CSV au lieu de l'écraser :
        # sans cela, vérifier un siman effaçait les constats de tous les autres. Plusieurs
        # agents travaillant en parallèle se sont ainsi effacé mutuellement leurs relevés.
        anciennes = []
        if args.path and os.path.exists(out):
            portee = os.path.relpath(os.path.abspath(args.path), ROOT).replace(os.sep, '/')
            with open(out, newline='', encoding='utf-8') as fh:
                for r in _csv.DictReader(fh):
                    f = (r.get('fichier') or '').replace(os.sep, '/')
                    if not (f == portee or f.startswith(portee.rstrip('/') + '/')):
                        anciennes.append({k: r.get(k, '') for k in champs})

        with open(out, 'w', newline='', encoding='utf-8') as fh:
            w = _csv.DictWriter(fh, fieldnames=champs)
            w.writeheader()
            w.writerows(sorted(anciennes + rows,
                               key=lambda r: (r['verdict'] != 'INTROUVABLE', r['fichier'], int(r['ligne']))))

    if not args.quiet:
        for r in sorted(rows, key=lambda r: (r['verdict'] != 'INTROUVABLE', r['fichier'])):
            ou = f" [{r['champ']}]" if r.get('champ') else ''
            print(f"[{r['verdict']:9}] {r['fichier']}:{r['ligne']}{ou}"
                  f"  ← {r['refs']}  (r={r['ratio']})")
            print(f"    page   : {r['citation'][:160]}")
            if r['source_reelle']:
                print(f"    source : {r['source_reelle'][:160]}")
        print()
    total = sum(stats.values())
    confrontees = stats['OK'] + stats['VARIANTE'] + stats['REF_FAUSSE'] + stats['INTROUVABLE']
    print('=== Vérification des citations (Sefaria) ===')
    # ─── QUELLES PAGES CES TOTAUX COUVRENT-ILS ? ───
    # La porte tourne en FRANÇAIS par défaut, et son CSV ne contient alors qu'une langue
    # sur trois : dix des onze verdicts graves de Chabbat existent À L'IDENTIQUE dans les
    # fichiers -he et -en, que ce passage n'a pas ouverts. Le défaut reste le français
    # (l'hébreu cité est le même dans les trois langues, et tripler les comptes ne dirait
    # rien de plus sur la source) — mais aucun total ne doit se lire comme un compte de
    # PAGES ATTEINTES : on imprime la langue examinée et ce qui est resté hors examen.
    hors = {}
    for path in pages(base, {'fr', 'he', 'en'} - langues):
        lg = 'he' if path.endswith('-he.html') else 'en' if path.endswith('-en.html') else 'fr'
        hors[lg] = hors.get(lg, 0) + 1
    print('  Langue(s) examinée(s): ' + (', '.join(
        f'{lg} ({n_pages.get(lg, 0)} pages)' for lg in sorted(langues)) or 'aucune'))
    if hors:
        print('  HORS EXAMEN         : ' + ', '.join(f'{lg} ({n} pages)' for lg, n in sorted(hors.items()))
              + ' — les verdicts ci-dessous ne les couvrent pas ;')
        print('                        une citation fautive y est d\'ordinaire répétée '
              '(--langues fr,he,en)')
    print(f"  Citations examinées : {total}")
    print(f"  CONFRONTÉES à un texte : {confrontees}  (conformes + variantes + réf. fausse + introuvables)")
    print(f"  Sans référence      : {stats['SANS_REF']}  (non vérifiables automatiquement)")
    print(f"  Référence non résolue: {stats['NON_RESOLU']}"
          + (('  (' + ' · '.join(f'{c} {n}' for c, n in sorted(causes_nr.items())) + ')')
             if causes_nr else ''))
    print(f"  Conformes           : {stats['OK']}")
    print(f"  Variantes           : {stats['VARIANTE']}")
    print(f"  Référence fausse    : {stats['REF_FAUSSE']}  (texte réel, mais pas là où la page le situe)")
    print(f"  INTROUVABLES        : {stats['INTROUVABLE']}  (absentes de la source citée et de la recherche Sefaria)")
    if non_cherchees:
        print(f"    dont NON CHERCHÉES ailleurs : {non_cherchees}  (trop courtes pour la recherche"
              " plein-texte : « absente de tout Sefaria » n'est PAS établi)")
    print(f"  Recherche plein-texte : {LOCATE_STATS['recherches']} lancées"
          f" · {LOCATE_STATS['refus']} refusées (trop courtes)"
          f" · {LOCATE_STATS['pannes']} en panne"
          f" · {LOCATE_STATS['par_servile']} trouvées par préfixe servile")
    # ─── CE QUE LA SECONDE PASSE A COMPARÉ ───
    # Les champs d'entête ne sont pas affichés à la lecture, mais Google et les
    # aperçus de partage ne lisent QUE ceux-là. Ce bloc dit combien de citations y
    # ont été trouvées, et combien de verdicts en viennent : une passe muette ne
    # doit pas pouvoir ressembler à une passe propre.
    n_ent = sum(entete.values())
    print('--- Champs d\'entête (meta, og:, twitter:, JSON-LD) ---')
    print(f"  Citations examinées : {n_ent}")
    if n_ent:
        print('  par champ           : '
              + ' · '.join(f'{k} {v}' for k, v in sorted(champs_vus.items(),
                                                         key=lambda kv: -kv[1])))
        # NON_RESOLU était compté dans le total mais absent du détail : un bloc dont
        # toutes les citations étaient non résolues affichait SIX ZÉROS sous un total
        # non nul, ce qui se lit comme « tout est sans défaut ». On l'imprime, et on dit
        # combien ont réellement été confrontées.
        ent_conf = entete['OK'] + entete['VARIANTE'] + entete['REF_FAUSSE'] + entete['INTROUVABLE']
        print(f"  CONFRONTÉES {ent_conf} · sans référence {entete['SANS_REF']}"
              f" · NON RÉSOLUES {entete['NON_RESOLU']}"
              f" · conformes {entete['OK']}"
              f" · variantes {entete['VARIANTE']}"
              f" · référence fausse {entete['REF_FAUSSE']}"
              f" · INTROUVABLES {entete['INTROUVABLE']}")
        if not ent_conf:
            print('  ⚠ AUCUNE citation d\'entête n\'a été confrontée à un texte.')
    else:
        print('  AUCUNE — soit ces pages n\'ont pas de citation en entête, soit la')
        print('  seconde passe ne lit rien. Les deux se distinguent en comptant les')
        print('  « … » des balises meta et du JSON-LD de la cible.')
    # Ce que la porte a réellement confronté du côté de la Michna Beroura. Sans ce
    # bloc, un recalage muet (Sefaria indisponible, marqueurs illisibles) ressemble
    # à un passage vert : les citations partent en NON_RESOLU et personne ne le voit.
    print('--- Michna Beroura : recalage des ס״ק ---')
    # Ce compteur dénombre les ADRESSES DISTINCTES résolues (le site mémorise le
    # texte déjà rapatrié) : deux citations du même ס״ק n'en font qu'une ici.
    print(f"  adresses résolues   : {MB_STATS['refs']}"
          f"  (adresse déjà juste : {MB_STATS['identiques']}"
          f" · recalés : {MB_STATS['recalees']}"
          f" · non recalables : {MB_STATS['non_recalables']})")
    if MB_STATS['simanim_petiha']:
        print("  simanim à פתיחה     : "
              + ', '.join(str(n) for n in sorted(MB_STATS['simanim_petiha'])))
    if MB_STATS['sk_absents']:
        # Ni panne de la porte, ni défaut de la page : le siman est lu, ses ס״ק sont
        # connus, et la référence extraite en nomme un qui n'y figure pas. Imprimé
        # pour que « non recalables » ne cache rien — et étiqueté pour ce que c'est,
        # les sept cas ouverts à la main étant sept faux positifs de guématrie dus à
        # RE_MB (voir la note de MB_STATS).
        vus = sorted(set(MB_STATS['sk_absents']))
        print(f"  ס״ק extraits inexistants : {len(vus)}  "
              '— candidats FAIBLES, faux positifs de guématrie préexistants attendus')
        print('      ' + ' · '.join(f'MB {si} ס״ק {sk} (ce siman s\'arrête à {hi})'
                                    for si, sk, hi in vus[:8])
              + (' …' if len(vus) > 8 else ''))
    if MB_STATS['simanim_sans_marqueur']:
        print("  MARQUEURS ILLISIBLES: "
              + ', '.join(str(n) for n in sorted(MB_STATS['simanim_sans_marqueur'])))
    for n, motif in sorted(MB_STATS['simanim_indisponibles'].items()):
        print(f"  SOURCE INDISPONIBLE : Mishnah_Berurah.{n} — {motif}")
    if args.csv:
        print(f"  Détail              : {args.csv}")

    # ─── LA PORTE N'A-T-ELLE RIEN COMPARÉ ? ───
    # Une porte qui ne compare rien et sort verte est pire qu'une porte absente.
    #
    # ⚠️ LE DÉTECTEUR NE COUVRAIT QUE LA MICHNA BEROURA, et le code de sortie ignorait
    # NON_RESOLU. La panne d'un seul appel à Sefaria — pour le Talmud, le Choul'han
    # Aroukh, l'Eliya Rabba, n'importe quel ouvrage — envoyait les citations en
    # « Référence non résolue », qui ne comptait ni dans INTROUVABLE ni dans REF_FAUSSE :
    # la porte rendait 0. Toute citation NON_RESOLU fait désormais sortir en 3, avec sa
    # cause et son ouvrage. Le code 3 garde son sens — « je n'ai pas pu comparer » — et
    # prime sur le code 1, un gate lu par son code de sortie échouant sur les deux.
    #
    # Ce qui change pour la Michna Beroura : un ס״ק revendiqué que le siman ne porte
    # pas (`sk_absents`) ne faisait pas rougir la porte. Il le fait désormais QUAND LA
    # CITATION N'A RIEN D'AUTRE À QUOI ÊTRE CONFRONTÉE — c'est alors une citation non
    # comparée, et c'est ce que le code 3 dit. Quand une autre référence de la même
    # citation a répondu, elle est comparée et rien ne change.
    code = 1 if (stats['INTROUVABLE'] or stats['REF_FAUSSE']) else 0
    if stats['NON_RESOLU']:
        print()
        aveugle = sum(n for c, n in causes_nr.items() if c in ('indisponible', 'illisible'))
        if aveugle:
            print('!!! PORTE AVEUGLE — %d citation(s) n\'ont pu être confrontées à RIEN, '
                  'la source n\'ayant pas répondu ou pas été lisible.' % aveugle)
        if causes_nr.get('adresse_sans_texte'):
            print('!!! %d citation(s) renvoient à une ADRESSE SANS TEXTE sur Sefaria — '
                  'à ouvrir : le résolveur a mal lu la référence, ou la page la donne fausse.'
                  % causes_nr['adresse_sans_texte'])
        print('    par ouvrage :')
        conduite = {'indisponible': 'rejouer', 'illisible': 'élargir le lecteur de marqueurs',
                    'adresse_sans_texte': 'ouvrir la citation'}
        for ouv, par_cause in sorted(ouvrages_nr.items()):
            for c, adresses in sorted(par_cause.items()):
                ex = sorted(adresses)
                print('      %-40s %-19s %d adresse(s) — %s : %s%s'
                      % (ouv, c, len(ex), conduite.get(c, ''), ', '.join(ex[:4]),
                         ' …' if len(ex) > 4 else ''))
        if MB_STATS['simanim_indisponibles'] or MB_STATS['simanim_sans_marqueur']:
            print('    Michna Beroura, simanim non recalés : %s'
                  % ', '.join(str(n) for n in sorted(set(MB_STATS['simanim_indisponibles'])
                                                     | MB_STATS['simanim_sans_marqueur'])))
        print('    Le vert est impossible ici : %d citation(s) n\'ont été comparées à rien.'
              % stats['NON_RESOLU'])
        code = 3
    if not n_pages:
        # Le piège qui a coûté trois fois dans une même séance : une copie lancée hors
        # du dépôt, ou une --path erronée, rend « 0 page » — ce qui RESSEMBLE à un succès.
        print()
        print('!!! AUCUNE PAGE examinée sous %s (langues : %s) — rien n\'a été comparé.'
              % (base, ','.join(sorted(langues))))
        code = 3
    elif not confrontees:
        print()
        print('!!! AUCUNE CITATION CONFRONTÉE à un texte (%d page(s), %d citation(s) '
              'examinée(s)) — la porte n\'a rien comparé, elle ne sort pas en 0.'
              % (sum(n_pages.values()), total))
        code = 3
    return code


if __name__ == '__main__':
    sys.exit(main())
