# Orah Haïm 431 (תל״א) — décisions

Scripts de construction (toute correction va dans leurs sources, puis on relance) : N1 `s431/build431n1.py` ; N4 `s431n4/build431n4.py` ; N2 `s431n2/build431n2.py` (corps `s431n2/n2-corps-{fr,he,en}.html`, entêtes `s431n2/meta431n2.py`, charpente `sources/shabbat/siman-428/niveau-2-lamdan*.html`) ; N3 `s431n3/build431n3.py` (corps `s431n3/n3-corps-{fr,he,en}.html`, entêtes `s431n3/gen431n3meta.py` → `n3-meta.json`, charpente `siman-428/niveau-3-synthese*`) ; index `s431n3/build431idx.py` (SOURCE `s431n3/gen431idx.py` → `idx-corps-*.html` + `idx-meta.json`, charpente `siman-428/index*`), tous sous `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e17/`.

## Niveau 1

**Construit par script** : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e17/s431/build431n1.py`
(entête et queue : `s431/n1-meta.json` ; corps : `s431/n1-corps-{fr,he,en}.html` ; charpente tirée de
`sources/shabbat/siman-428/niveau-1-base*.html`, nav-spacer gardé, « précédent » → 430). Toute correction va dans ces sources, puis
`cd wt-e17 && python3 ../oh366/memoire-e17/s431/build431n1.py`. Aucun hébreu retapé dans les citations : marqueurs [[t|q|q1|qd:…]] résolus
par sefaria-extrait. Dumps : `s431/bh-ma-taz.txt` (BH 1, MA 1-8, Taz 1-4), `s431/tur-by.txt` (Tour 1 segment, BY 1-11).

### Mesures (Sefaria, 24 décembre 2026)
- SA 431 : 2 séifim (chapeau « זמן בדיקת החמץ. ובו ב סעיפים »), Maginei Eretz et Torat Emet 363 alignées (2/2).
- Pas de glose « הגה ». Fin du séif ב en petits caractères, entre parenthèses, SANS הגה : « (ויש אומרים שצריך להפסיק וכן נראה לי עיקר) » ;
  Torat Emet : petits caractères, sans parenthèses ni הגה. La page ne l'attribue à personne (leçon du lot) ; Taz ס״ק ד : « וי״א… הוא הטור ».
- SAH 431 : 11 séifim (chapeau « ובו י״א סעיפים ») ; KA : 2 segments (pour le niveau 4).
- MB 431 : 12 ס״ק, première entrée « (א) » ; א-ד sur le séif א, ה-יב sur le séif ב. BH : 1 entrée (« ולא יאכל »). MA : 8. Taz : 4.

### Choix de fond (une ligne chacun, avec la source)
- « ליל י״ד » rendu « la nuit qui ouvre le quatorze » / « the night that begins the fourteenth » (leçon 425-428) ; appui : Tour « פי' לילה שמחרתו יהיה י״ד ».
- Forme fixe du temps, à chaque énoncé (entêtes, encadré, tableau, cœur, cas, synthèse) : « le séif ne fixe pas d'heure ; sur le moment précis,
  les commentateurs divergent : niveau 2 » — MA ס״ק א (« סמוך לכניסת הלילה ») et ס״ק ה (« זמן בדיקה הוא קודם צ״ה ») contre MB ס״ק א
  (« תיכף אחר יציאת הכוכבים »). Aucune heure, aucun calcul dans la page.
- « יזהר » rendu « qu'il prenne garde » partout (pas « interdit ») ; « ולא יאכל » rendu littéralement « ne pas manger ».
- Forme fixe des interdits : « à partir de quand, et ce qui compte comme manger, le séif ne le dit pas : niveau 2 » (MB ס״ק ה : demi-heure avant,
  pour le travail ; ס״ק ו + BH : dégustation, fruits ; ס״ק ז : deux avis pour l'étude) ; la mesure de la MB (« פת כביצה », « חצי שעה »)
  n'est donnée qu'au nom de la MB, avec la restriction du BH qu'elle cite elle-même (« משהגיע זמן הבדיקה… אין נכון לשהות הרבה »).
- Forme fixe de l'étude commencée de jour : « il n'a pas à s'interrompre — en petits caractères, sans « הגה » : certains disent qu'il doit
  s'interrompre, « et c'est ce qui me paraît l'avis principal » (sur ce cas, les commentateurs divergent : niveau 2) ». Voix connues : Tour
  (rapporte R. Yona, le conteste), BY (répond au Tour), Taz ס״ק ג (= R. Yona ; ne permet qu'avec שיעור קבוע) et ד (= le Tour), MB ס״ק י-יב
  (« מבעוד יום » = בזמן ההיתר ; וה״ה לשאר מלאכות ; ne s'interrompt qu'à צאת הכוכבים), MA ס״ק ז-ח (Ba'h, R. Hanalish, sa propre lecture :
  demi-heure proche du soir). Partout où la MB est citée sur ce point, sa conclusion (ס״ק י״ב) est rendue.
- Travail/repas commencé de jour : le séif ne parle que de l'étude. MA ס״ק ו (« מדבר הרשות לכ״ע פוסק ») contre MB ס״ק ט (« וה״ה שאר
  מלאכות ») → « pour un travail commencé de jour, les commentateurs divergent » ; repas : Taz ס״ק ג (« לאכילה פשיטא צריך להפסיק ») et MA ס״ק ו.
  Entêtes : forme neutre « pour un travail ou un repas commencé de jour, voir le niveau 2 ».
- Prière du soir et recherche : MB ס״ק ח (cas distingués) + 'Hok Ya'akov (« לעולם יתפלל תחלה ») → « les commentateurs divergent ».
- MB ס״ק ד (« לאו דוקא… וכמבואר לקמן סי' תל״ג ») et MB ס״ק ב (annuler aussi, siman 434:2) rendus avec leurs renvois.
- Cas qu'un autre siman règle (vérifiés sur Sefaria) : 432 (bénédiction), 433 (lois de la recherche ; 433:2 la bougie), 434 (après la
  recherche ; 434:2 annulation), 435 (n'a pas recherché la nuit), 436 (part en mer ou en caravane), 444:1 (14 qui tombe un Chabbat : « בודקין
  ליל י״ג ») — listes ouvertes (« notamment »).
- Source de l'interdit d'étudier : Abbayé, Pessa'him 4a (« הילכך האי צורבא מרבנן… ממצוה »), que le BY cite sur les mots du Tour « לכן יזהר ».
- Citation du Tour prolongée jusqu'à « לא ילמוד עד שיבדוק » (verifier-troncatures : la phrase enchaînait sur « ולכן »).
- Ancre du FR « place-dans-hilkhot-pessah » (forme de 429, 430, 432).

### Portes (niveau 1, 24 décembre 2026)
verify-chabbat-source 431 : IDENTIQUE ×3, découpe ✅, parité ✅ · verifier-alignement : 0 · verifier-citations (fr,he,en) : 189 confrontées
(N1 + N4 sur disque), 189 conformes, 0 variante/réf. fausse/introuvable · verifier-troncatures : 0 trou, 0 coupure · verifier-encadres : 23/0 ·
couverture : 2/2 · denombrements : 0 FAUX, 9 À VÉRIFIER (N1) mesurés (2 séifim SA, 11 SAH) · langues, url-langue, balises, classes,
liens-langue, résidus : 0 · verifier-ancrage : 0 (un faux écart « séif ב (MB ס״ק ב) » levé en réordonnant le renvoi au siman 434) ·
verifier-etiquettes : 0 · verifier-liens : 9 liens vers les niveaux 2-4 de 431 non encore produits (N4 depuis écrit), rien d'autre.

### Pour le niveau 2 (renvois que le niveau 1 fait sans numéro de section)
Le niveau 1 renvoie au niveau 2 pour : le moment précis du début de la recherche ; le début des interdits et ce qui compte comme manger
(MB ה-ז, BH, MA ג-ד) ; l'étude avant le temps et le cours de halakha au בית המדרש (MB ז, MA ה) ; l'ordre de la prière du soir et de la
recherche (MB ח, MA ה, Ba'h) ; l'étude commencée de jour (Tour, BY, Taz ג-ד, MA ז-ח, MB י-יב) ; le travail commencé de jour (MA ו, MB ט) ;
ce que la Torah exige (bitoul / recherche : Tour, Ran, Rambam dans le BY). Le niveau 2 doit porter chacun de ces points.

## Niveau 4

**Construit par script** : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e17/s431n4/build431n4.py`
(extraits : `s431n4/q431n4.py` ; contenu rédigé : `s431n4/contenu431n4.py`, `_he.py`, `_en.py` ; charpente et CSS : `siman-406/niveau-4-daat-harav*`,
empreintes 2e669a21ccbdd11b / 968911cb178d015d / 1d2510c6af80c6bb ; accordéon du Kountress Aharon : forme et styles de `siman-345`).
Toute correction va dans ces sources, puis `python3 …/s431n4/build431n4.py` (réécrit les trois niveau-4-daat-harav*.html, rien d'autre).

- Mesure : SAH 431 = 11 segments Kehot (chapeau « וּבוֹ י״א סְעִיפִים ») ; KA = 2 entrées (lemmes « ושיעור אותו זמן כו' אפילו פרק אחד כו' », séif 5 ;
  « ואומר לחבירו כו' », séif 11), servies et recopiées en accordéon (forme 345 ; « deux entrées », jamais « entrée(s) »), traduites FR/EN.
- Texte du Rav recopié tel que l'extracteur le rend : `<b>` du chapeau gardé, guillemets de citation de Kehot gardés (« בְּ"בַל », comme 242, 366) ;
  crochet « [כְּשֶׁיֵּשׁ עֲדַיִן אוֹר הַיּוֹם קְצָת] » et parenthèse homonyme du séif 5, parenthèses des séifim 3 et 4 : dans les DEUX éditions de Kehot (mesuré),
  signalés dans le paragraphe Source.
- Parenthèse en petits caractères de SA 431:2 : citée avec le séif sous « Ce qu'écrit le Choul'han Aroukh », jamais attribuée au Rama (même choix que le
  niveau 1) ; h2 de la section 2 sans « והרמ״א » (« לשון הרב מול סעיפי המחבר »).
- « ליל י״ד » = « la nuit qui ouvre le 14 Nissan » / « the night that begins the fourteenth » partout ; « ליל ט״ו » de même.
- Le temps : le Rav fixe « צאת הכוכבים [כשיש עדיין אור היום קצת] » (431:5) et « בצאת הכוכבים מיד, כשיש עדיין אור היום קצת » (431:6) ; KA א :
  « והיינו מיד אחר צאת הכוכבים … דלא כב״ח ומגן אברהם ». Exposé court à la section 2, point ב (MA ס״ק א et ה, MB ס״ק א), réserve « les commentateurs
  divergent » partout ailleurs (entêtes, héros, למעשה ②). Aucune heure, aucun calcul.
- La demi-heure : « כמו חצי שעה » (431:5) rendu « environ une demi-heure », toujours avec sa définition (de l'entrée à la maison à la sortie des étoiles).
  L'étude dans cette demi-heure : réserve (MB ס״ק ז rapporte יש אוסרין / יש מתירין) + exception du Rav 431:11 (ami qui rappelle) dans entêtes et למעשה ③.
- Dégustation : le Rav n'en parle pas dans ce siman (relu : séifim 1-11, KA) ; MB ס״ק ו cité en entier (avec le renvoi au BH qu'il contient).
- Celui qui a commencé : le Rav (431:6) tranche sans « יש אומרים » qu'il interrompt, même avant la demi-heure, pour toutes ces choses ; KA א : « ומהאי טעמא
  אם התחיל בהיתר נמי פוסק », « ואין חילוק בין לימוד לשאר דברים … דלא כחק יעקב », et sur la distinction du MA (ס״ק ח) « … וכן עיקר ». Exposé à la section 2,
  point ד (Taz ס״ק ד « הוא הטור », MA ס״ק ח, MB ס״ק י״א-י״ב) ; réserve ailleurs ; travail/repas commencé : « les commentateurs divergent » (aligné sur le N1).
- Exceptions de 431:9 (cours fixe de halakhot à la synagogue, sans pilpoul 431:10) et 431:11 (rappel) renvoyées depuis les points ③ et ④ du למעשה et les
  points ג, ד de la section 2 (une règle « il n'étudie pas / il interrompt » sans elles serait plus large que le Rav).
- Ordre recherche / Chéma-Arvit : 431:6-8 avec leurs deux exceptions ; KA א contre le 'Hok Yaakov (« דתדיר קודם, זה אינו ») ; MB ס״ק ח cité en entier ;
  « les commentateurs divergent ».
- 431:11 : le KA ב (« … משמע אבל לדבר הרשות לא מהני ») rendu partout où la permission est énoncée en conduite (למעשה ⑦, section 2, point ז).
- למעשה ② : « quand le 14 Nissan tombe un Chabbat, ce siman n'en traite pas : voir le siman 444 » (SA 444:1 « בודקין ליל י״ג », vérifié).
- Adresse du KA dans les citations : « (קונטרס אחרון, אות א) » — verifier-citations n'a pas cet ouvrage dans OUVRAGES : ces citations sortent « sans
  référence » (27 sur le seul niveau 4), non confrontées ; elles sont extraites par sefaria-extrait (KA 431:1-2), donc verbatim.
- Navigation : « précédent » → /oh/430/daat-harav ; « suivant » laissé en nav-spacer.

### Portes (niveau 4, 24 décembre 2026)
verify-oh-source 431 (sans --rendu) : FR/HE/EN 11 blocs, IDENTIQUE ×3, parité ✅, CSS admis · verifier-apercus 431 : 33/33 conformes (30 incipit,
3 coupes déclarées — le séif 5 : début + « לְפִיכָךְ אֵחֲרוּ … [כְּשֶׁיֵּשׁ עֲדַיִן אוֹר הַיּוֹם קְצָת] ») · verifier-classes : 0 · verifier-citations --langues
fr,he,en (N1+N4 sur disque) : 219 examinées, 189 confrontées, 189 conformes, 0 variante / réf. fausse / introuvable / non résolue ; N4 seul (copie) :
154 examinées, 127 confrontées et conformes, 27 sans référence (KA) · verifier-troncatures : 0 trou, 0 coupure · balises, langues, liens-langue,
url-langue : 0 · denombrements : 0 FAUX, 0 DÉSACCORD (À VÉRIFIER du N4 : « 11 séifim », « deux séifim », « deux raisons » = SAH 431:4 « ב' דברים », mesurés).


## Niveau 2

**Construit par script** : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e17/s431n2/build431n2.py`
(corps : `s431n2/n2-corps-{fr,he,en}.html` ; entêtes, JSON-LD et queue : `s431n2/meta431n2.py` ; charpente, CSS et JSON-LD : `sources/shabbat/siman-428/niveau-2-lamdan*.html` ;
marqueurs de `s431/build431n1.py`, importé ; dumps de sources : `s431n2/src/`). Toute correction va dans ces sources, puis
`cd wt-e17 && python3 ../oh366/memoire-e17/s431n2/build431n2.py` (réécrit les trois niveau-2-lamdan*.html, rien d'autre). « précédent » → /oh/430/lamdan ; nav-spacer.

- Plan (7 sections + texte) dans l'ordre du séif : 1 « בתחלת ליל » (Pessa'him 2a, 4a ; le moment précis) · 2 « בודקין » (Pessa'him 4b ; Torah : Tour, Ran, Rambam dans le BY ; MA ב ; MB ב)
  · 3 « שלא יתחיל… ולא יאכל » (Abbayé 4a ; BY 9 ; à partir de quand : MA ג, Ba'h, MB ה ; manger : MA ד, Taz ד, MB ו, BH) · 4 « לא ילמוד » (MB ז, MA ה, Taz ב) · 5 prière du soir
  (MB ח, MA ה, SAH 6-8) · 6 « ואם התחיל » et les petits caractères (Tour, BY 10-11, Taz ג-ד, MA ו-ח, MB ט-יב, Ba'h, SAH 6, KA) · 7 récapitulatif. Chaque point renvoyé « niveau 2 » par le N1 y est.
- Chaque cas disputé : cartes « rishon-card » une voix par carte, puis une boîte « dans leurs mots » qui nomme chaque voix séparément, sans phrase qui rassemble, et « la page ne tranche pas ».
- Le temps : aucune heure, aucun calcul ; voix : BY 9 (« ר״י » au nom du Raavad, laissé tel quel), Ba'h (Rabbénou Yerou'ham et le Ran au nom du Raavad ; Maharil « בלילה ממש » ; conclusion
  « נראה עיקר כדברי הראב״ד » rendue), MA א et ה (avant צ״ה), Taz א, MB א, BH, SAH 5 + KA (« דלא כב״ח ומגן אברהם »).
- Taz ס״ק א : « ב״ה » (« רגיל להיות ב״ה בעוד קצת יום ») laissé non traduit, entre crochets, en FR et EN (sens incertain) → doute.
- Taz ס״ק ג : « קודה » (pour קודם ?) signalé « [ainsi dans le texte] » dans les trois langues, non corrigé.
- Ba'h (Tour 431, segment 8) écrit « וכ״כ בהגה׳ ש״ע דלא כב״י » : rendu tel quel, avec la note « le Ba'h nomme ainsi les mots en petits caractères ; la page ne les attribue à personne » (3 langues) → doute.
- Ba'h cité sous « (ב״ח על הטור או״ח תל״א) » (forme des lots 426-428) et KA sous « (קונטרס אחרון, אות א) » (forme du N4) : hors de `OUVRAGES`, ils sortent « sans référence » (6 par langue),
  mais sont extraits par sefaria-extrait (`REF@Bach, Orach Chaim 431`, `KA`), donc verbatim.
- MA ח : « ול״נ דמ״ש ואם התחיל מבע״י מיירי… » traduit « ce qui est écrit, « … » » (antécédent non restreint) ; sa lecture rendue « le cas visé est la demi-heure proche du soir ».
- Travail ou repas commencé de jour : MA ו, MB ט (et יב), Taz ג (repas), Ba'h (selon R. Yona, le repas aussi ; selon le Tour, a fortiori), KA → « la page ne tranche pas » (aligné sur N1).
- Siman 444 (14 qui tombe un Chabbat) : ajouté au résumé du séif א, au récapitulatif et aux trois entêtes (description, og, twitter), dans les trois langues.
- « la nuit du quatorze » évité : « la nuit [qui ouvre le] quatorze » dans les traductions (Tour, Taz, BY 10).
- Renvois au niveau 4 vérifiés contre ses titres : point א (séifim 1-4), ב (le temps), ג (demi-heure), ד (celui qui a commencé), ה (Chéma et Arvit), ו (cours fixe), ז (rappel).

### Portes (niveau 2, 24 décembre 2026)
verifier-citations --langues fr,he,en (N1+N2+N4) : 402 examinées, 354 confrontées, 354 conformes, 0 variante / réf. fausse / introuvable / non résolue, 48 sans référence (Ba'h, KA) ·
verifier-troncatures : 0 trou, 0 coupure · verifier-alignement : 0 · etiquettes : 0 · ancrage : 0 écart · denombrements : 0 FAUX, 0 DÉSACCORD (À VÉRIFIER du N2 mesurés :
« deux séifim », « les deux raisons » = Taz א « צריכי תרווייהו », « les deux avis » = Taz ד « שני הדיעות », « onze séifim », « les deux entrées » du KA, « l'une des deux » = MB ב « באחד מהן ») ·
langues, url-langue, balises, classes, liens-langue, résidus : 0 · verifier-liens : seuls manquent /oh/431/synthese* et /oh/431/ (N3 et index non encore produits) ·
audit-simanim : 431 « N3 : fichier absent » seulement · verify-chabbat-source, encadres, couverture : inchangés (verts). CSV d'audit supprimé.


## Niveau 3 et index

**Construits par script** : N3 `s431n3/build431n3.py` (corps `s431n3/n3-corps-{fr,he,en}.html` ; entêtes : `s431n3/gen431n3meta.py`, qui écrit
`n3-meta.json`) ; index `s431n3/build431idx.py` (SOURCE DE VÉRITÉ `s431n3/gen431idx.py`, qui écrit `idx-corps-{fr,he,en}.html` et `idx-meta.json`).
Charpente : `siman-428` (dernier publié). Toute correction va dans ces sources, puis
`cd wt-e17 && python3 ../oh366/memoire-e17/s431n3/gen431n3meta.py && python3 ../oh366/memoire-e17/s431n3/build431n3.py` et
`python3 ../oh366/memoire-e17/s431n3/gen431idx.py && python3 ../oh366/memoire-e17/s431n3/build431idx.py`. Marqueurs résolus par `s431/build431n1.py`.

- Plan du N3 (forme 407, conventions 426/428) : 1 axiome · 2 concepts (9 lignes, dans l'ordre du séif ; MB ס״ק ח « ולענין תפלת מעריב » pour la prière
  du soir) · 3 déroulement + paragraphe des onze séifim du Rav (d'après l'intro du N4) · 4 arbre (Q1 14 = Chabbat → 444 ; Q2 veut commencer ; Q3 avait
  commencé de jour ; « Non » partout ; étape finale = la recherche + 432/433/434/435) · 5 tableau Mehaber / SAH / commentateurs, 7 lignes dans l'ordre du
  Mehaber (moment ; « בודקין » et Torah/décret ; lieux ; à partir de quand/manger ; étude et cours ; prière du soir ; commencé de jour) · 6 mnémonique
  ב-נ-ח-י-ע-א-ו · 7 dix pièges · 8 neuf cas pratiques (repris du N1, plus le rappel par un ami de SAH 431:11) · 9 tableau final · 10 commandements.
- Forme courte partout hors du tableau de la section 5 : « les commentateurs divergent » + renvoi (N2, section N) ; aucune solution d'un seul
  commentateur sur un cas disputé. Dans le tableau, la colonne « commentateurs » NOMME les voix (« notamment ») sans leurs solutions, sauf la MB ס״ק ז, qui
  rapporte elle-même les deux avis, et la MB ס״ק ב / ד (non disputées) ; la colonne SAH cite le Rav (son texte, niveau 4).
- MB ס״ק י״ב : la MB n'est jamais citée sur le cas « commencé de jour » sans ses mots ; elle n'est que NOMMÉE parmi les voix (règle du N1 respectée).
- « מבעוד יום » traduit littéralement ; « ce que visent ces mots, les commentateurs ne le lisent pas de la même façon (MB י ; MA ח) » (N1 l'écrit déjà).
- Exceptions du Rav (431:9-11) jointes à chaque énoncé de l'interdit d'étudier dans la demi-heure (tableau, piège 5, cas pratiques) ; KA ב rendu avec
  sa forme « l'Eliya Zouta a recopié… ce qui laisse entendre » (pas « le Rav écrit que »), dans les trois langues.
- Le cas « oublié de rechercher la nuit » : renvoi au siman 435 ; MB ס״ק ה et SAH 431:5 disent la même chose (non disputé).
- Siman 444 (14 = Chabbat), 435 (pas recherché la nuit), 432, 433 (bougie : 433:2), 434:2 : vérifiés sur Sefaria (sefaria-extrait, 24 décembre 2026).
- Index : carte N4 de 428 (page-pont) remplacée par celle de 407 (vrai N4) : « 11 séifim, et deux entrées du Kountress Aharon » ; libellé de section
  Hilkhot Pessa'h / הלכות פסח / Hilchos Pesach dans le menu, le fil d'Ariane et la BreadcrumbList (3 occurrences contrôlées par langue) ; voisin
  « précédent » → 430 (Chabbat HaGadol / שבת הגדול / Shabbos HaGadol, titres de son N1) ; pas de « suivant ».
- Marqueur SAH 431:5 : le fragment de fin doit porter le crochet fermant (« קְצָת]]] ») — corrigé après la première construction, qui l'avait perdu.
- Fragments SAH : écrits sans nikud quand la fin du fragment tomberait sur un signe (bords() de build431n1) ; ktiv de Kehot respecté.

### Portes (N3 + index, 24 décembre 2026)
verifier-alignement --siman 431 : 15 fichiers, 39 blocs, 0 · verifier-citations --langues fr,he,en (15 pages) : 481 examinées, 423 confrontées, 423
conformes, 0 variante / réf. fausse / introuvable / non résolue, 58 sans référence (KA, Ba'h) · verifier-troncatures : 0 trou, 0 coupure ·
verifier-denombrements --a-verifier : 0 FAUX, 0 DÉSACCORD (À VÉRIFIER mesurés : « 11 / onze séifim » SAH, « deux séifim » Mehaber, « deux raisons »
SAH 431:4, « one of the two » = MB ב et les deux voix du séif ב, « four levels ») · verifier-langues, balises, classes, liens-langue, url-langue, résidus : 0 ·
verifier-etiquettes 431 : 0 · verifier-ancrage 431 : 3 conformes, 0 écart · verifier-liens : aucun lien mort de/vers 431 (les 16 restants visent 429) ·
audit-simanim : 431 conforme (seule erreur : 429 N3 EN absente, autre agent) · contrôle structurel : 15 fichiers, </html>, canonical = og:url, JSON-LD
parse. CSV d'audit supprimé.


## Vérification allégée, passe 1 (arbitrage, 24 décembre 2026)

Corrections faites dans les SOURCES des scripts (`s431n2/n2-corps-{fr,he,en}.html`, `s431n4/contenu431n4{,_he,_en}.py`), puis
`build431n2.py` et `build431n4.py` relancés (réécrivent les seuls niveau-2-lamdan* et niveau-4-daat-harav* de 431). Occurrences mesurées
par grep sur les 15 fichiers : chaque défaut n'existait qu'au N2 (obj. 1-3) ou qu'au twitter:description du N4 (obj. 4) ; N3 et N4 portaient
déjà la forme juste du KA ב.

1. FONDÉE (a_corriger) — N2 § 3, Ba'h « même au crépuscule, c'est interdit ». Preuve : Ba'h Tour 431 seg. 7 : « שאין קובעין מדרש בסוף יום י״ג …
   בין השמשות נמי אסור וכ״כ בכל בו וסיים וכל שכן שלא יתעסק בדברים אחרים וכה״ג כתב גם הסמ״ק וסיים וכמו כן אסור לאכול מתחלת הלילה עד לאחר הבדיקה
   … וזו היא דעת רבינו … והוא נלמד במכ״ש מן הלימוד שהוא אסור » : la borne du crépuscule est dite de l'ÉTUDE ; le Smak, pour manger, « מתחלת הלילה ».
   Correction (3 langues) : citation du corps prolongée jusqu'à « מן הלימוד שהוא אסור » (traduite FR/EN : Kol Bo, Smak, Agouda, Mordekhaï, Maguid
   Michné, « c'est l'avis du Tour… a fortiori de l'étude ») ; récapitulatif : « l'étude est interdite même au crépuscule ; Kol Bo : a fortiori les
   autres choses ; Smak : manger interdit depuis le début de la nuit jusqu'après la recherche ; c'est, écrit-il, l'avis du Tour, appris a fortiori
   de l'étude ».
2. FONDÉE (a_corriger) — N2 § 4, « le Kountress Aharon écrit qu'il en ressort ». Preuve : KA אות ב « באלי' זוטא העתיק מותר ללמוד, משמע אבל לדבר
   הרשות לא מהני, וכן הוא במ״א סי' ער״ה לחד שינויא, וע״ש בט״ז » ; forme arrêtée plus haut (N3/N4). Correction (3 langues) : « au Kountress Aharon,
   le Rav note que l'Eliya Zouta a recopié « il est permis d'étudier », ce qui laisse entendre que, pour une chose profane, cela ne sert pas (ainsi
   le Magen Avraham au siman 275, selon l'une des réponses ; et voir là le Taz) » ; HE « סימן ער״ה · 275 ».
3. FONDÉE (a_corriger) — N2 § 6, Ba'h sur le repas sans sa conclusion. Preuve : Ba'h seg. 8 « ולפיכך יש להפסיק אפילו מן הלימוד כמ״ש רבינו וכ״ש
   באכילה ואף ע״ג דמדינא נראה כדברי ה״ר יונה ראוי לחוש לדברי רבינו שמחמיר ». La phrase « selon le Tour, à plus forte raison » faisait d'une
   conclusion du Ba'h une hypothèse. Correction (3 langues) : « … ; et il conclut qu'il faut s'interrompre, même de l'étude, comme l'a écrit le
   Tour, et à plus forte raison d'un repas, et que, bien que selon la stricte règle cela paraisse comme Rabbi Yona, il convient de tenir compte
   des paroles du Tour, qui est sévère ». (Le N3 ne fait que nommer le Ba'h parmi les voix : inchangé.)
4. FONDÉE (a_corriger) — N4 twitter:description, « à la sortie des étoiles » sans « quand il y a encore un peu de lumière du jour » ni la réserve.
   Preuve : SAH 431:5 « צֵאת הַכּוֹכָבִים [כְּשֶׁיֵּשׁ עֲדַיִן אוֹר הַיּוֹם קְצָת] », 431:6 ; KA א « דלא כב״ח ומגן אברהם » ; MA ס״ק ה ; desc et og du même
   fichier la portaient. Correction (3 langues, dans contenu431n4*.py) : « …, quand il y a encore un peu de lumière du jour (sur ce moment, les
   commentateurs divergent) ». Les autres twitter:description des 15 fichiers relus : ils portent la forme fixe du temps.

Portes après correction : verifier-citations --langues fr,he,en (15 pages) : 423 confrontées, 423 conformes, 0 variante / réf. fausse /
introuvable / non résolue, 58 sans référence (Ba'h, KA) ; verifier-troncatures : 0 trou, 0 coupure ; verify-oh-source 431 (sans --rendu) :
conforme ; verifier-langues : 0. CSV d'audit supprimé.

### Doute ajouté (passe 1)
- Ba'h seg. 7, « וזו היא דעת רבינו שכתב שלא יתחיל בשום מלאכה ולא יאכל עד שיבדוק והוא נלמד במכ״ש מן הלימוד » : le Ba'h tient-il que travail et
  repas sont interdits dès le crépuscule (comme l'étude), ou seulement « מתחלת הלילה » comme le Smak qu'il cite ? La page rend ses mots et ne tranche pas.


## Vérification allégée, passe 2 (arbitrage, 24 décembre 2026)

Corrections faites dans les SOURCES (`s431n2/n2-corps-{fr,he,en}.html` ; `s431n4/contenu431n4{,_he,_en}.py`), puis `build431n2.py` et
`build431n4.py` relancés (toutes les corrections de la passe 1 étaient déjà dans ces sources). Occurrences mesurées par grep sur les 15 fichiers.

1. FONDÉE (a_corriger) — N2 § 3, Ba'h « והסמ״ק בעשה ל״ט » rendu « le Smak » sans signalement. Preuve : Smag, Positive Commandments 39 (Sefaria)
   porte « שאין קובעין מדרש בסוף יום י״ג וכן החכם לא יתחיל לקרות בעת ההיא » ; le Smak n'est pas divisé en « עשה » ; Smak 98 dit
   « בסוף יום שלשה עשר שהוא תחילת ליל ארבעה עשר » (ce qui ne porte pas l'inférence « בין השמשות » du Ba'h) et « וכמו כן אסור לאכול מתחילת הלילה »,
   que le Ba'h cite ensuite par « וכה״ג כתב גם הסמ״ק » ; KA אות א : « הרמב״ם וסמ״ג ». Seule occurrence : N2 (traduction § 3 et récapitulatif
   « dans leurs mots »), trois langues ; la seconde mention du Smak (manger dès le début de la nuit) est juste (Smak 98), inchangée. Hébreu cité
   intact. Correction : FR « le Smak [הסמ״ק, ainsi dans le texte ; ce passage se lit au Smag, commandement positif 39] » ; EN « [הסמ״ק, so in the
   text; this passage is found in the Smag, positive commandment 39] » ; HE « [״והסמ״ק בעשה ל״ט״ — כך בנוסח; הדברים נמצאים בסמ״ג, עשה ל״ט] » après
   la citation, et « [״הסמ״ק״ — כך בנוסח; …] » au récapitulatif — même forme aux deux endroits.
2. FONDÉE (a_corriger) — N4 description et og:description : permission du Rav réduite à « de le lui rappeler ». Preuve : SAH 431:11 « אִם הוּא יוֹשֵׁב
   וְלוֹמֵד קֹדֶם צֵאת הַכּוֹכָבִים וְאוֹמֵר לַחֲבֵרוֹ שֶׁאֵינוֹ לוֹמֵד … יַזְכִּיר אוֹתוֹ וְיַפְסִיקוֹ מִלִּמּוּדוֹ » ; « שיזכירנו » est la forme de MB ס״ק ז. Héros, point ז et
   למעשה ⑦ portaient déjà la condition ; ailleurs (titres de point, renvois « voir le point ז », listes de sujets du N3) seul le cas est nommé, sans
   énoncé de la permission : inchangés. Correction (3 langues) : « le Rav la permet à qui, étudiant avant la sortie des étoiles, a demandé à un ami
   qui n'étudie pas de le lui rappeler et de l'interrompre quand le temps arrive » (desc + og) ; fin de desc « … de le lui rappeler et de
   l'interrompre » (EN « remind him and stop him » ; HE « שיזכירנו ויפסיקנו »).
3. FONDÉE (a_corriger) — N4 desc, og, héros, למעשה ④ : « le séif du Mehaber écrit qu'il n'a pas à interrompre » accolé au sujet du Rav (« l'une de
   ces choses »). Preuve : SA 431:2 « ואם התחיל ללמוד מבעוד יום אין צריך להפסיק » (l'étude seule) ; MA ס״ק ו, Taz ס״ק ג, MB ס״ק ט sur le travail et le
   repas ; N4 § 2 point ד le disait déjà ; N1-N3 et l'index portent la forme juste (relu par grep « n'a pas à »). Twitter : ne cite pas le Mehaber,
   inchangé. Correction (3 langues, 4 endroits chacune) : « le séif du Mehaber, qui parle de l'étude commencée alors qu'il faisait encore jour, écrit
   qu'il n'a pas à interrompre, et une parenthèse rapporte l'avis contraire ; pour un travail ou un repas commencé de jour, les commentateurs
   divergent » (héros et ④ : « … : section 2, point ד ») ; EN « which speaks of study begun while it was still day … ; on work or a meal begun by
   day, the commentators differ » ; HE « המדבר בלימוד שהתחיל בו מבעוד יום … ; במלאכה או בסעודה שהתחיל בהן מבעוד יום המפרשים חלוקים ».

Portes après correction : verifier-citations --langues fr,he,en (15 pages) : 423 confrontées, 423 conformes, 0 variante / réf. fausse /
introuvable / non résolue, 58 sans référence (Ba'h, KA) · verifier-troncatures : 0 trou, 0 coupure · verify-oh-source 431 (sans --rendu) :
conforme · verifier-langues : 0 · verifier-balises : 0. CSV d'audit supprimé.

### Doute ajouté (passe 2)
- Ba'h seg. 7 « והסמ״ק בעשה ל״ט » : coquille de l'édition servie par Sefaria, ou de l'imprimé du Ba'h ? La page la signale « ainsi dans le texte »
  et renvoie au Smag, sans corriger l'hébreu. À confirmer sur une édition imprimée du Ba'h.


## Corrections du coordinateur après les trois passes (24 décembre 2026)

Sauvegarde : `s431-avant-coord/` (15 pages). Reconstruction à blanc avant toute correction (build431n1, build431n2, gen431n3meta + build431n3,
gen431idx + build431idx, build431n4) : les 15 pages identiques à l'octet près. Sources d'avant : `s431n4/contenu431n4{,_he,_en}.py.avant-coord`,
`s431n3/n3-corps-{fr,he,en}.html.avant-coord`.

- G1 — FONDÉE, CORRIGÉE (3 langues). Le N4 donnait comme loi de la Torah, sans réserve, que l'annulation (et la déclaration sans maître) suffit avant le
  temps de l'interdit d'en tirer profit (431:2). Le N2, section 2 (titre « « On recherche » : ce que la Torah exige — l'annulation suffit (Pessa'him 4b) — … »,
  HE « מה מן התורה », EN « what the Torah requires ») porte le débat (Tour et Ran selon le BY, Rambam selon le BY, deux versions) : renvoi « niveau 2, section 2 »
  (HE « רמה 2, פרק 2 », forme des pages hébraïques du siman ; EN « Level 2, section 2 », avec la majuscule des pages anglaises).
  Mesure (mesure-e17.py 431, mots « suffi|annul|nullif|renounc|ביטול|הפקר|מועיל|סגי|de la Torah|by Torah law|מן התורה|rabbini|décret… », condition
  « divergent|differ|חלוקים|נחלקו|ne tranche pas »), 15 pages, entêtes compris : énoncés non réservés au N4 = description, héros, intro, point א « La différence »,
  למעשה ① (og, twitter et JSON-LD ne portent pas ce point) ; au N3 = le paragraphe des onze séifim du Rav (section 3) ; N1 et index : aucun (le N1 n'a que
  la citation de MB ס״ק ב et « il faut aussi annuler », non prescriptif sur la Torah). Laissés intacts : la traduction de SAH 431:2 (parole du Rav), celle de
  MA ס״ק ב (parole du MA), la MB ס״ק ב du tableau du N3 (attribuée, suivie dans la même cellule de « Sur ce que la Torah exige, les Richonim divergent »).
  Corrigé, dans contenu431n4{,_he,_en}.py et n3-corps-{fr,he,en}.html :
  · N4, 5 énoncés par langue, forme R accolée : « (selon le Rav ; sur ce que la Torah exige, les Richonim divergent : niveau 2, section 2) » /
    « (לדעת הרב; במה שהתורה מחייבת נחלקו הראשונים: רמה 2, פרק 2) » / « (according to the Rav; on what the Torah requires, the Rishonim differ:
    Level 2, section 2) » — à ① fondue dans la parenthèse « (431:2 ; … ) » / « (תל״א:ב; …) » / « (431:2; …) » ;
  · N4, point א (fin de « Ce qui se lit ailleurs »), 1 phrase par langue : « Sur ce que la Torah exige, les Richonim divergent : voir le niveau 2, section 2. » /
    « במה שהתורה מחייבת נחלקו הראשונים: ראה רמה 2, פרק 2. » / « On what the Torah requires, the Rishonim differ: see Level 2, section 2. » ;
  · N3, 1 énoncé par langue (attribué aux séifim du Rav) : même forme R, avec « selon le Rav ».
  Total : 7 insertions par langue (6 N4, 1 N3), 21 en tout. Aucun hébreu cité ajouté ; le texte du Rav intact.
  Mesure finale : plus aucun énoncé de ce point sans la réserve dans le N4 ni le N3 (les seuls segments restants sans « divergent » sont les paroles du Rav,
  du MA et de la MB citées et traduites). Diff des pages avant/après : seules ces 21 insertions (N3 et N4, 6 fichiers ; N1, N2 et index inchangés).

Portes après correction : verifier-citations --langues fr,he,en : 481 examinées, 423 confrontées, 423 conformes, 0 variante / réf. fausse / introuvable /
non résolue, 58 sans référence (inchangé ; CSV dans `s431-chk/`) · verifier-troncatures : 0 trou, 0 coupure · verifier-encadres : 23/0 · verifier-alignement :
39 étiquettes, 0 · verifier-langues, balises, classes, liens-langue : 0 · verifier-denombrements : 0 FAUX, 0 DÉSACCORD, 51 À VÉRIFIER (51 avant) ·
verify-chabbat-source 431 : IDENTIQUE ×3, 0 découpe/parité · verify-oh-source 431 (sans --rendu) : IDENTIQUE ×3, parité ✅ · verifier-apercus 431 : 33/33 ·
JSON-LD parse, canonical = og:url, </html> : 15/15.


## Corrections du coordinateur après la confirmation c1 (24 décembre 2026)

Sauvegarde : `s431-avant-c1/` (15 pages). Reconstruction à blanc avant toute correction (build431n1, build431n2, gen431n3meta + build431n3,
gen431idx + build431idx, build431n4) : les 15 pages identiques à l'octet près. Corrections appliquées par `s431-c1-corrige.py` (remplacements exacts,
nombre d'occurrences attendu contrôlé, tout ou rien) dans les SOURCES ; sources d'avant : `*.avant-c1` à côté de chaque source touchée
(`s431/n1-corps-{fr,he,en}.html`, `s431n2/n2-corps-{fr,he,en}.html`, `s431n2/meta431n2.py`, `s431n3/n3-corps-{fr,he,en}.html`). Sources revérifiées sur
Sefaria le 24 décembre : MA 431:5 et 431:6, MB 431:7 et 431:9 (« וה״ה שאר מלאכות »), SAH 431:9-10.

- G1 — FONDÉE, CORRIGÉE (3 langues, à parité). Le cours de halakha dit à la synagogue / maison d'étude après la prière était rangé parmi les cas
  disputés. Mesure (mesure-e17.py et sa variante « mots ET condition » `mesure-et-431.py`, mots cours|class|lesson|שיעור|synagog|בית הכנסת|בית המדרש…,
  15 pages, entêtes compris) : énoncés fautifs au N2 (description, og:description, intro « Sujet », récapitulatif §7) et au N3 (concept, déroulement,
  arbre, tableau §5 colonne commentateurs, mnémonique ע, piège 5, cas pratique « Il a un cours fixe chaque soir », commandement « L'étude », tableau
  final) ; aucun au N1, au N4, à l'index ni dans les twitter:description (qui ne nomment pas le cours).
  · Forme C, par langue : N2 4 énoncés, N3 8 énoncés (le cas pratique n'attribue plus à la MB ס״ק ז de divergence sur le cours : la divergence
    attribuée à ס״ק ז est celle de l'étude chez soi avant le temps) ;
  · tableau final du N3, retiré de la liste des cas disputés : « l'étude chez soi avant le temps de la recherche (section 4 ; non le cours dit à la
    synagogue après la prière, que le Magen Avraham, la Michna Beroura et le Rav permettent sans pilpoul) » (EN, HE de même) ;
  · N2 §4, boîte « L'étude avant le temps, dans leurs mots » : « La page ne tranche pas » → « Sur l'étude chez soi avant le temps de la recherche, la page
    ne tranche pas » (EN « On study at home… », HE « בלימוד בביתו קודם זמן הבדיקה הדף אינו מכריע »).
  Total : 14 modifications par langue (12 forme C, 1 exclusion, 1 précision), 42 en tout. Hébreu : paraphrase sans guillemets.
  Laissés : titres et table des matières du N2 §4 et du N3 §5 (« l'étude …, et le cours de halakha » : sujets, non dispute), renvoi entre crochets du
  résumé du séif au N2, question d'ouverture du N2 §4, et le N1 (ligne « ואפי׳ אם יש לו עת קבוע » et cas pratique « la Michna Beroura rapporte des
  avis et des distinctions » : la page n'y dit pas que le cours est disputé ; voir les doutes).
  Mesure finale : plus aucun énoncé qui joint le cours et « divergent / differ / חלוקים » (restent 3 faux positifs : N1 FR/EN « traite du cours »,
  N4 EN « The difference »).
- G2 — FONDÉE, CORRIGÉE (3 langues, à parité). MA ס״ק ו « משמע דמדבר הרשות לכ״ע פוסק » rendu « selon tous ». Mesure (selon tous|according to
  all|לכולי עלמא|לכ״ע|facultati|optional|דבר הרשות) : 3 énoncés par langue (N1 §3 ; N2 §6 traduction de la citation ; N2 §6 « dans leurs mots »).
  · N1 : forme G, avec deux ajustements déclarés : « la même règle QUE POUR L'ÉTUDE vaut pour les autres travaux » (sans ces mots, « la même règle »
    juste après le MA se lisait comme la sienne, l'inverse de MB ס״ק ט) ; « même selon cet avis » (Taz) → « même selon l'avis de Rabbénou Yona » (Taz
    ס״ק ג « אפי' לדיעה זו » : l'avis de R. Yona ; « cet avis » devenait ambigu après « les deux avis du séif ») ; le crochet [דבר הרשות] gardé ;
  · N2, traduction : « selon tous [les deux avis du séif] » / « according to all [both views of the seif] » ; HE : après la citation
    « (כלומר לשתי הדעות שבסעיף) », citation intacte ;
  · N2, « dans leurs mots » : forme G (même ajustement « que pour l'étude », ס״ק ט et י״ב gardés).
  Total : 3 par langue, 9 en tout. Non touchés (mineures M1/M5, non appliquées) : les « selon tous » du MA ס״ק ז et de la MB ס״ק י.

Portes après correction : verifier-citations --langues fr,he,en : 481 examinées, 423 confrontées, 423 conformes, 0 variante / réf. fausse / introuvable /
non résolue, 58 sans référence (inchangé ; CSV dans `s431-chk/citations-431-apres-c1.csv`) · verifier-troncatures : 0 trou, 0 coupure · verifier-encadres :
23/0 · verifier-alignement : 39 étiquettes, 0 · verifier-langues, balises, classes, liens-langue : 0 · verifier-denombrements : 0 FAUX, 0 DÉSACCORD,
54 À VÉRIFIER (51 avant : les 3 nouveaux sont « les deux avis [du séif] », mesurés : SA 431:2 a deux avis, le texte principal et la parenthèse en petits
caractères) · verify-chabbat-source 431 : IDENTIQUE ×3, découpe/parité 0 · verify-oh-source 431 (sans --rendu) : IDENTIQUE ×3, parité ✅ (N4 inchangé à
l'octet) · verifier-apercus 431 : 33/33 · </html>, canonical = og:url, JSON-LD parse : 15/15. Diff des pages avant/après : seules ces corrections
(N1, N2, N3 : 9 fichiers ; index et N4 identiques à l'octet).

### Doutes ajoutés (c1)
- N1, cas pratique « Il a un cours fixe chaque soir » et ligne « ואפי׳ אם יש לו עת קבוע » : « sur l'étude avant le temps, et sur le cours de halakha …, la
  Michna Beroura rapporte des avis et des distinctions » — exact, et la page n'y range pas le cours parmi les cas disputés ; mais le même cas pratique du N3
  porte désormais la forme C. Aligner le N1 (forme C) ? Non fait : hors des objections.


## Corrections du coordinateur après la confirmation c2 (24 décembre 2026)

Sauvegarde : `s431-avant-c2/` (15 pages). Reconstruction à blanc avant toute correction (build431n1, build431n2, gen431n3meta + build431n3,
gen431idx + build431idx, build431n4) : les 15 pages identiques à l'octet près. Corrections appliquées par `s431-c2-corrige.py` puis
`s431-c2-corrige-b.py` (remplacements exacts, nombre d'occurrences contrôlé, tout ou rien) dans les SOURCES ; sources d'avant : `*.avant-c2` à côté de
chaque source touchée (`s431/n1-corps-{fr,he,en}.html`, `s431n3/n3-corps-{fr,he,en}.html`, `s431n4/contenu431n4{,_he,_en}.py`). Sources revérifiées
sur Sefaria (sefaria-extrait, 24 décembre) : SAH 431:5 (« … הֲרֵי הוּא אָסוּר בְּכָל הַדְּבָרִים הַלָּלוּ עַד שֶׁיִּבְדֹּק »), MB 431 ס״ק ה (« ומי ששכח לבדוק בלילה
אסור ביום בכל הדברים עד שיבדוק [אחרונים] »), SA 435:1. Aucun hébreu cité ajouté ; texte du Rav intact.

- G1 + G3 — FONDÉES, CORRIGÉES (3 langues, à parité). N1, section 7, cas pratique « Il a un cours fixe chaque soir » : la seconde phrase (« … la Michna
  Beroura rapporte des avis et des distinctions ») remplacée par la forme C, mot pour mot celle des N2/N3 (FR « Le cours de halakha dit à la synagogue ou à
  la maison d'étude après la prière est permis, sans pilpoul, selon le Magen Avraham (ס״ק ה), la Michna Beroura — même selon ceux qui interdisent l'étude
  (ס״ק ז) — et le Choulhan Aroukh HaRav (431:9-10) ; sur l'étude chez soi avant le temps de la recherche, les commentateurs divergent (niveau 2, section 4). » ;
  HE « … (רמה 2, פרק 4) » ; EN « … (Level 2, section 4) ») : 1 énoncé par langue. En outre, la ligne « ואפי׳ אם יש לו עת קבוע » de la section 3 (« … rapporte
  que les avis divergent, et traite du cours … ») : « et traite du cours » → « et, même selon ceux qui interdisent, elle permet le cours de halakha qu'on étudie
  à la maison d'étude [בית המדרש] après la prière, à celui qui étudie sans pilpoul (ס״ק ז ; niveau 2) » (forme du concept du N3 ; HE « ואף להאוסרין היא מתירה
  … ללומד בלא פלפול » ; EN « and, even according to those who forbid, it permits … to one who studies without pilpul ») : 1 énoncé par langue — la tâche
  l'autorisait à rester ; changé pour que le N1 ne dise plus deux choses différentes du cours. Total N1 : 2 par langue, 6 en tout.
  Mesure (mesure-e17.py 431 'cours|shiur|שיעור|lesson|class' sans 'permis|permitted|מותר|מתיר|permet|permit', et mesure-et-431.py cours ET
  'divergent|differ|חלוקים|avis et des distinctions|…') : plus aucun énoncé qui range le cours parmi les cas disputés ; restent les titres de sujets
  (N2 §4, N3 §5), les listes de séifs du Rav, les citations, et le N4 EN « The difference » (faux positif déjà noté en c1). Non touchés (mineures) : og du N4 (M5/M12).
- G2 — FONDÉE, CORRIGÉE (3 langues, à parité). N3, forme J (FR « selon la Michna Beroura (ס״ק ה, au nom des A'haronim) et le Choulhan Aroukh HaRav (431:5), il
  est interdit, le jour, en toutes ces choses, jusqu'à ce qu'il recherche » ; EN « according to the Mishnah Berurah (ס״ק ה, in the name of the Acharonim) and the
  Shulchan Aruch HaRav (431:5), he is forbidden, by day, in all these things, until he searches » ; HE « לפי המשנה ברורה (ס״ק ה, בשם האחרונים) ושולחן ערוך הרב
  (תל״א:ה), אסור ביום בכל הדברים הללו, עד שיבדוק ») :
  · piège 10 : l'erreur restreinte à ce que le siman ne règle pas (« ou y chercher quand et comment recherche, le jour, celui qui n'a pas recherché la nuit. Ce
    siman ne les règle pas : voir le siman 444, séif א, et le siman 435, séif א ») ; puis « Ce n'est pas une erreur, en revanche, de lui appliquer les interdits de
    ce siman : » + forme J + « ; le moment et la manière de rechercher le jour : siman 435 » ;
  · commandement « S'il n'a pas recherché la nuit » : « ce siman n'en traite pas : voir… » → forme J + « ; le moment et la manière de rechercher le jour : siman
    435, séif א » ;
  · étape finale de l'arbre (§4, « → La recherche ») — même défaut trouvé par la mesure, hors de l'objection : « ni de celui qui n'a pas recherché cette nuit-là
    (siman 435, séif א) » → « ni de la recherche du jour, pour celui qui n'a pas recherché cette nuit-là (siman 435, séif א) ; mais, » + forme J.
  Total : 3 par langue, 9 en tout. Mesure (« recherché la nuit|search at night|לא בדק בלילה|שכח לבדוק|435… » sans « jusqu'à ce qu'il recherche|until he
  searches|עד שיבדוק ») : restent les listes de renvois « D'autres simanim règlent… (435) » (N1, N2 ; descriptives, exactes) et les cas pratiques du N1 et du N3,
  dont la phrase suivante porte la règle (MB ס״ק ה ; au N3 aussi SAH 431:5). Index et N4 : déjà justes.
- G4 — FONDÉE, CORRIGÉE (3 langues, à parité). N4, contenu431n4{,_he,_en}.py : og FR « ni repas » → « ni manger » ; et, après l'interdit de manger, la réserve
  FR « (sur la simple dégustation, dont le Rav ne parle pas ici : section 2, point ג) » / EN « (on mere tasting, of which the Rav does not speak here: section 2,
  point ג) » / HE « (בטעימה בעלמא, שאין הרב מדבר בה כאן: פרק 2, נקודה ג) » (forme de ③), dans la description, l'og:description et le héros : 3 par langue, 9 en
  tout. Le twitter:description n'énonce pas l'interdit de manger (« la demi-heure qui précède ») : rien à y accoler, inchangé. Point ג et ③ portaient déjà la note.
- Mineures M1-M15 : non appliquées (consigne).

Portes après correction : verifier-citations --langues fr,he,en : 481 examinées, 423 confrontées, 423 conformes, 0 variante / réf. fausse / introuvable /
non résolue, 58 sans référence (inchangé ; CSV dans `s431-chk/citations-431-apres-c2.csv`) · verifier-troncatures : 0 trou, 0 coupure · verifier-encadres :
23/0 · verifier-alignement : 15 fichiers, 39 étiquettes, 0 · verifier-langues, balises, classes, liens-langue : 0 · verifier-denombrements : 0 FAUX,
0 DÉSACCORD, 54 À VÉRIFIER (54 avant) · verify-chabbat-source 431 : IDENTIQUE ×3, découpe/parité 0 · verify-oh-source 431 (sans --rendu) : IDENTIQUE ×3,
parité ✅ · verifier-apercus 431 : 33/33 · </html>, canonical = og:url, JSON-LD parse : 15/15. Diff des pages avant/après (contrôlé en rejouant les
remplacements sur `s431-avant-c2/`) : seules ces corrections — N1 2, N3 3, N4 3 par langue (9 fichiers) ; N2 et index identiques à l'octet.


## Corrections du coordinateur après la confirmation c3 (24 décembre 2026)

Sauvegarde : `s431-avant-c3/` (15 pages). Reconstruction à blanc avant toute correction (build431n1, build431n2, gen431n3meta + build431n3,
gen431idx + build431idx, build431n4) : les 15 pages identiques à l'octet près. Corrections appliquées par `s431-c3-corrige.py` (remplacements exacts,
nombre d'occurrences contrôlé, tout ou rien, `--essai` d'abord) dans les SOURCES ; sources d'avant : `*.avant-c3` à côté de chaque source touchée
(`s431/n1-corps-*`, `s431n2/n2-corps-*`, `s431n3/n3-corps-*`, `s431n4/contenu431n4{,_he,_en}.py`). Sources revérifiées sur Sefaria (24 décembre) :
MA 431:8 (« ול"נ דמ"ש ואם התחיל מבע"י מיירי חצי שעה סמוך לערב … והרב"י ס"ל דא"צ להפסיק דס"ל דלא הוי דאורייתא דהרי עדיין לא הגיע זמן ביעור חמץ »),
MB 431:10, Ba'h sur le Tour 431, segment 8 (« …ראוי לחוש לדברי רבינו שמחמיר וכ"כ בהגה' ש"ע דלא כב"י »). Aucun hébreu cité ajouté hors « הגה׳ ש״ע »
(Ba'h, verbatim) ; texte du Rav intact.

- G1 — FONDÉE, CORRIGÉE (3 langues, à parité). « Selon tous » de la MB ס״ק י borné : FR « selon tous [les deux avis du séif, tels qu'elle lit « alors
  qu'il faisait encore jour » ; le Magen Avraham lit autrement ces mots, ס״ק ח] » ; EN « according to all [both views of the seif, as it reads “while it
  was still day”; the Magen Avraham reads these words otherwise, ס״ק ח] » ; HE « (כלומר לשתי הדעות שבסעיף, כפי שהיא מפרשת ״מבעוד יום״; המגן אברהם מפרש
  אחרת, ס״ק ח) » (après la référence pour la citation du N2, après « לכולי עלמא » ailleurs). Ajout de la lecture du MA mis dans le crochet (et non en
  « ; » libre) pour ne pas l'insérer dans la traduction de la MB ni couper l'énumération de l'encadré. Endroits : N1 §3 (ligne « ואם התחיל ללמוד מבעוד
  יום ») ; N2 §6 traduction de la MB (FR, EN ; HE : glose après la réf.) ; N2 §6 encadré « dans leurs mots ». 3 par langue. Mesure (selon tous|according
  to all|לכולי עלמא|לכו״ע|לכ״ע…) : aucune autre occurrence de la MB ס״ק י (N3, N4, index, entêtes : aucune).
  Encadré du N2, MA ס״ק ח rendu entier (3 langues) : « … où il a commencé dans l'interdit, et c'est pourquoi il doit s'interrompre ; et le Beit Yossef
  tient qu'il n'a pas à s'interrompre, parce que, selon lui, ce n'est pas de la Torah, le temps de faire disparaître le 'hamets n'étant pas encore venu
  (ס״ק ח) » — ÉCART DÉCLARÉ à la forme donnée : « [un interdit] » omis, car le MA (ס״ק ז) dit de la RECHERCHE qu'elle est de la Torah (« דבדיקת חמץ הוי
  דאורייתא ») ; la forme retenue est celle de la traduction de la citation à la même section (« car il tient que ce n'est pas de la Torah »).
  Total G1 : 4 par langue (N1 1, N2 3), 12 en tout.
- G2 — FONDÉE, CORRIGÉE (3 langues). N3 piège 8 reformulé : « Présenter les mots en petits caractères du séif ב comme une glose introduite par « הגה ».
  Le texte que sert Sefaria les imprime sans « הגה », et la page ne les attribue à personne (niveau 1, section 6) ; le Ba'h les appelle « הגה׳ ש״ע »
  (niveau 2, section 6) ; le Taz écrit que ces « certains » sont le Tour (ס״ק ד). » Renvoi vérifié : le N2 §6 cite le Ba'h jusqu'à « דלא כב״י ».
- S1 (balayage « selon tous ») : 7 formes par langue relevées. Bornées : MB ס״ק י (G1). Déjà bornée : MA ס״ק ו. Laissées : Pessa'him 4a « דלכולי עלמא
  אור אורתא » (aucun auteur cité n'écrit autrement) ; MA ס״ק ז (« בלילה באיסור לכ״ע פוסק », restreint par le MA lui-même à la nuit ; aucun auteur cité
  n'écrit autrement sur la nuit — voir doute) ; KA « לכל הפוסקים » et « tous les autres décisionnaires » (paroles du Rav, qui nomme lui-même l'avis
  contraire). Aucune dans les entêtes.
- S2 (balayage des pièges, N3, seuls pièges du siman) : 4 reformulés par langue, 12 en tout. Piège 8 (G2) ; piège 1 « Fixer une heure… ou la calculer »
  → « Présenter une heure, ou un calcul, comme le temps que fixe le séif » (la MB et le Rav fixent un moment, la sortie des étoiles) ; piège 3 « Croire
  que l'annulation dispense de la recherche, ou la recherche de l'annulation » → « Présenter, dans ce qu'ont exigé les Sages, l'annulation comme
  dispensant de la recherche, ou la recherche comme dispensant de l'annulation » (le Ran et la MB ס״ק ב écrivent que, de la Torah, l'une des deux
  suffit) ; piège 7 « Étendre au travail ou au repas, sans le dire, … » → « Présenter comme écrit dans le séif, pour un travail ou un repas, ce qu'il
  écrit de l'étude commencée de jour » (la MB ס״ק ט étend, « וה״ה »). Pièges 2, 4, 5, 6, 9, 10 : rien de ce qu'un commentateur cité tient n'y est déclaré
  fautif ; inchangés.
- S3 (balayage des cas disputés au N2 : moment précis ; Torah ; à partir de quand / manger ; étude chez soi avant le temps ; prière du soir ; étude
  commencée de jour ; travail ou repas commencé de jour). Mesure phrase par phrase (`mesphr.py`) sur N1, N3, N4, index, entêtes compris. Trouvés et corrigés :
  · N4, l'énoncé du Rav « celui qui avait commencé… interrompt quand le temps arrive » (description, og:description, héros, למעשה ④) : « selon le Rav »
    ajouté, et la réserve étendue de « pour un travail ou un repas commencé de jour » à « sur ce cas, et sur un travail ou un repas commencé de jour, les
    commentateurs divergent » + « niveau 2, section 6 » (desc/og : seul renvoi ; héros/④ : après « section 2, point ד »). 4 énoncés par langue, 8
    remplacements par langue (même cas que la mineure M3 : appliqué au titre du balayage S3, non au titre de M3) ;
  · N3, mnémonique ו (les petits caractères) : « ; sur ce cas, les commentateurs divergent : section 5 ; niveau 2, section 6 » (forme de la lettre א).
    1 par langue.
  Laissés : moment précis, Torah, étude dans la demi-heure, ordre de la prière — tous les énoncés portent déjà la réserve ; « à partir de quand / ce qui
  compte comme manger » : le N2 n'y écrit pas « divergent » (forme arbitrée « le séif ne le dit pas »), les énoncés du Rav au N4 sont attribués (« écrit le
  Rav ») ; tw du N4 et entêtes du N1 (« voir le niveau 2 ») : ne posent pas de règle. Mineures (M1-M11) : non appliquées.
Total c3 : N1 1, N2 3, N3 5, N4 8 remplacements par langue ; 51 en tout ; index inchangé.

Portes après correction : verifier-citations --langues fr,he,en : 481 examinées, 423 confrontées, 423 conformes, 0 variante / réf. fausse / introuvable /
non résolue, 58 sans référence (inchangé ; CSV dans `s431-chk/citations-431-apres-c3.csv`) · verifier-troncatures : 0 · verifier-encadres : 23/0 ·
verifier-alignement : 15 fichiers, 39 blocs, 0 · langues, balises, classes, liens-langue : 0 · verifier-denombrements : 0 FAUX, 0 DÉSACCORD, 57 À VÉRIFIER
(54 avant : les 3 nouveaux sont « les deux avis du séif » du FR, N1 et N2 ×2, mesurés : SA 431:2, texte principal et parenthèse) · verify-chabbat-source
431 : IDENTIQUE ×3, découpe/parité 0 · verify-oh-source 431 (sans --rendu) : IDENTIQUE ×3, parité ✅ · verifier-apercus 431 : 33/33 · </html>,
canonical = og:url : 15/15. Diff des pages avant/après (contrôlé en rejouant les remplacements à rebours sur les pages construites : les 15 retombent à
l'octet sur `s431-avant-c3/`) : seules ces corrections.

### Doute ajouté (c3)
- MA ס״ק ז « לכ״ע פוסק » la nuit : la raison que le MA prête au Beit Yossef au ס״ק ח (« דהרי עדיין לא הגיע זמן ביעור חמץ ») vaudrait aussi la nuit ;
  la page laisse le « selon tous » du ס״ק ז tel quel (le MA l'écrit, aucun auteur cité n'écrit autrement sur la nuit). À trancher par le Rav.

### Corrections du coordinateur après la confirmation c4 (24 décembre 2026)
Faites par le coordinateur lui-même, dans les sources de build (script s431-c4-src/c4.py, 23 remplacements comptés, puis trois retouches de
sens de renvoi « ci-dessous » au N2) ; sauvegarde des pages : s431-avant-c4/ ; reconstruction vérifiée à l'octet avant correction.
- G1 (Kountress Aharon 431 אות ב coupé avant « וכן הוא במ״א סי׳ ער״ה לחד שינויא, וע״ש בט״ז ») : N4 ⑦ (FR, EN : la parenthèse « ainsi le Magen
  Avraham au siman 275, selon l'une des réponses ; et voir là le Taz » ; HE : la citation va jusqu'à « בט״ז », marqueur ka2b) ; N3 tableau §5
  (marqueur prolongé jusqu'à « וע״ש בט״ז » et traduction complétée) ; N3 cas pratique « demande à un ami » (même parenthèse, trois langues).
- G2 (« la nuit du quatorze ») : N1, traduction du Tour → « la nuit [qui ouvre le] quatorze » / « the night [that begins the] fourteenth ».
- G3 (« לכ״ע » du Magen Avraham ס״ק ו) : N1 §3 et N2 §6 (traduction et résumé), trois langues : « selon les deux avis du séif, tels qu'il les lit
  (ס״ק ו ; le Ba'h lit autrement l'avis de Rabbénou Yona : niveau 2, section 6 / ci-dessous) ». La forme ne prête au Ba'h aucune conclusion : son
  « ה״ה באכילה נמי א״צ להפסיק » est suivi, dans le même passage, de « ומ״מ … אפשר דלא התירו רבותינו בהתחיל בהיתר » ; le détail reste au N2.
Portes après : citations 481/423/0 fausse/0 introuvable ; troncatures 0 ; encadrés, alignement, langues, balises, classes, liens-langue 0 ;
dénombrements 0 FAUX, 57 À VÉRIFIER ; verify-chabbat-source et verify-oh-source IDENTIQUE ×3 ; aperçus 33/33.
