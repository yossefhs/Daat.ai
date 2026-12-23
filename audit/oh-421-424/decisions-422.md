# Orah Haïm 422 (תכ״ב) — décisions

**Niveau 1 construit par script** : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e15/s422/build422n1.py`
(champs d'entête et queue dans `s422/n1-meta.json` ; corps dans `s422/n1-corps-{fr,he,en}.html` ; charpente tirée de
`sources/shabbat/siman-420/niveau-1-base*.html`, dernier siman publié, nav-spacer). Toute correction va dans ces sources, puis
`cd wt-e15 && python3 ../oh366/memoire-e15/s422/build422n1.py`. Aucun hébreu retapé : marqueurs [[t|q|qd|q1:…]] résolus par sefaria-extrait.
Sources Sefaria vidées dans `s422/mb.txt` (MB 1-28) et `s422/bh-ma-taz.txt` (BH 1-6, MA 1-11, Taz 1-4).

## Mesures (Sefaria, 23 décembre 2026)
- SA 422 : 7 séifim (chapeau « סדר התפלה והלל בר״ח. ובו ז סעיפים »), Maginei Eretz et Torat Emet 363 alignées (7/7).
- Gloses « הגה » aux séifim א (doute ; ש״ץ → 126), ב (même le particulier bénit ; ראשי פרקים), ד (ודוקא… ; 488:1). Petits caractères SANS הגה aux séifim א (renvoi 294:4-5), ב (ואם בירך לגמור…), ו (טעה יחזור… רבינו ירוחם) : attribués à personne.
- Coquille de Maginei Eretz, séif א : « אבל לא אמרו שחרית) ומנחה » — parenthèse fermante sans ouvrante ; absente de Torat Emet 363. Signalée [ainsi dans le texte] dans les trois langues, non corrigée.
- SAH 422 : api/texts `he` vide, ref juste ; v3 404 → niveau 4 page-pont (cahier 0-quinquies).
- MB 422 : 28 ס״ק, première entrée « (א) ». BH : 6 segments (le cahier 0-quinquies en annonce 4 — on suit la source). MA : 11. Taz : 4.
- Ancrage MB : א-יא séif א ; יב-יח séif ב ; יט-כ séif ג ; כא-כג séif ד ; כד-כה séif ה ; כו-כז séif ו ; כח séif ז. MA 1-4 א, 5-7 ב, 8 ג, 9 ה, 10 ו, 11 ז. Taz 1 א, 2-3 ב, 4 ז.
- Voisins : 421 titre « קריאת ובראשי חדשיכם בפסוקי דזמרה » ; 423 titre « סדר קריאת התורה בר״ח ».

## Choix de fond (une ligne chacun, avec la source)
- « ע״ל » non développé (294 et 126 sont avant, 488 est après) : « voir [ע״ל] » partout.
- Séif א, doute (glose du Rama) : forme courte « les commentateurs divergent : niveau 2 » partout ; l'encadré rend MB ס״ק י avec sa conclusion (« להלכה לא נקטינן כן … רוב האחרונים » + l'exception de 114 ס״ק לח, et « אם נתעורר … מיד … יש לו לחזור ») ; Taz ס״ק א et MA ס״ק ד nommés sans contenu → niveau 2.
- Séif א, Cha'harit oublié et souvenir après Moussaf : MB ס״ק ד rapporte des avis qui divergent (Knesset HaGedola / Chiyourei Berakha-Rachba, Mor ouKetsi'a) → « les avis divergent : niveau 2 » partout où la règle « on le fait reprendre » est énoncée ; l'encadré rend le cas tranché (« בודאי יש להורות שיסיים … בשל שחרית ואח״כ יתפלל מוסף »).
- Séif א, supplications : MB ס״ק ח-ט rendus dans l'encadré ; MA ס״ק ב discute → partout ailleurs « sur celui qui a déjà achevé ses supplications, les commentateurs précisent ou discutent la règle : niveau 2 ».
- Séif א, petit texte → 294:4-5 : rendu des mots du Mehaber à 294:4 et 294:5 ; MB ס״ק ב rendu littéralement, avec « [qui conclut la bénédiction] » d'après MB 294 ס״ק ז (« שהזכיר השם של סיום הברכה »).
- Séif ב : MB ס״ק יב (Arakhin 10 ; ce qu'on saute), יג-יח rendus ; MA ס״ק ז (avis qui limite ראשי פרקים aux jours sans Hallel complet, contesté) → niveau 2, sans nommer l'auteur de l'avis (« הל״ח » non développé).
- Séif ד : la restriction du Rama (« ודוקא בר״ח ופסח בימים שאין גומרים הלל ») accompagne la règle de l'interruption partout (entêtes, sujet, contexte, définition, concepts, tableau, cœur, cas, synthèse) ; BH ד״ה אבל בענין אחר rendu (Eliya Rabba ; le Mehaber déduit que la règle vaut selon tous).
- Séif ה : MB ס״ק כה (« ויש מחמירין … טוב לחזור ולקרותו בלי ברכה ») accompagne la règle partout ; MA ס״ק ט (BY, Ba'h, Darkei Moché) → « avis qui divergent : niveau 2 ». Mesure « même le temps de le terminer en entier » gardée partout (cœur corrigé : « même longue » retiré).
- Séif ו : MB ס״ק כו + conclusion du BH ד״ה למפרע (relire ; ne pas reprendre la bénédiction) ; partout ailleurs « sur la portée de la règle, et sur la bénédiction quand il reprend, les commentateurs précisent ou discutent la règle : niveau 2 ». Petit texte : MB ס״ק כז ; BH ד״ה למקום שטעה בו (« וצ״ע ») → niveau 2.
- Séif ז : MB ס״ק כח (sauf la nuit de Pessa'h ; après coup assis, quitte [Peri Megadim]) accompagne la règle ; BH ד״ה מעומד (MA interdit l'appui, Beit Méir conteste, le BH penche vers lui ; appui léger permis) → « sur le fait de s'appuyer, les commentateurs divergent : niveau 2 ».
- Section 2 : Chabbat 24a (baraita de R. Ochaya jusqu'à « ואם לא אמר מחזירין אותו ») ; Berakhot 30b de Rav Anan jusqu'à « אלא לא שנא » (Amemar et Rav Achi compris : la limite d'Amemar est réfutée, d'où « בין שר״ח יום אחד בין שהוא שני ימים ») ; Ta'anit 28b jusqu'à « תנא: יחיד לא יתחיל ואם התחיל גומר » (la baraita sur le particulier n'est pas coupée) — l'accord avec « בין יחיד בין צבור » renvoyé au niveau 2.
- Encadrés HE : guillemets retirés autour des mots hébreux d'autres ouvrages (verifier-encadres lit « … » ≥ 8 caractères) ; FR/EN translittèrent.
- EN : la Michna Beroura au neutre (« it »), comme 418.
- Non rendus au niveau 1 (sans promesse d'exhaustivité) : BH ד״ה וקורין (temps du Hallel, manger avant, maison de deuil → MB 131 ס״ק כ), BH ד״ה הלל (femmes, faire acquitter autrui, « וצ״ע »), Taz ס״ק ב-ג, MA ס״ק ה-ו, ח, י-יא.

## Ce que le niveau 2 doit couvrir (renvois « niveau 2 » du niveau 1, sans numéro de section)
1. Séif א, glose du doute : Taz ס״ק א (soupçon de faute de copiste, puis conciliation « ונכון כן להלכה »), MA ס״ק ד (Darkei Moché ; Ba'h, Rokéa'h, « הל״ח » ; « וכן יש להורות »), MB ס״ק י.
2. Séif א, Cha'harit omis et souvenir après Moussaf : MB ס״ק ד (Knesset HaGedola ; Chiyourei Berakha au nom du Rachba ; Mor ouKetsi'a).
3. Séif א, supplications : MA ס״ק ב et MB ס״ק ח-ט.
4. Séif ב : Ta'anit 28b « יחיד לא יתחיל » et « בין יחיד בין צבור » ; MA ס״ק ז sur ראשי פרקים.
5. Séif ה : MA ס״ק ט, MB ס״ק כה.
6. Séif ו : MB ס״ק כו et BH ד״ה למפרע (passages ; bénédiction) ; BH ד״ה למקום שטעה בו.
7. Séif ז : BH ד״ה מעומד (appui), MA ס״ק יא.

## Niveau 2 (23 décembre 2026)
**Construit par script** : `oh366/memoire-e15/s422n2/build422n2.py` (META dans le script ; corps dans `s422n2/n2-corps-{fr,he,en}.html` ;
charpente tirée de `sources/shabbat/siman-420/niveau-2-lamdan*.html`, nav-spacer, « précédent » → 421 ; marqueurs résolus par
`s422/build422n1.py`). Toute correction va dans ces sources, puis `cd wt-e15 && python3 ../oh366/memoire-e15/s422n2/build422n2.py`
(`--verifier` résout chaque marqueur à part et liste les échecs). Sources Sefaria vidées dans `s422n2/*.txt` (dump.py) : TUR, BY, SA,
Shabbat.24a, Berakhot.14a/29b/30b, Taanit.28b, Arakhin.10a/10b, Megillah.17a, Rosh_Hashanah.34b, Tos.Berakhot.14a, Rambam.Hanukkah.3.

Plan (9 sections, ordre des séifim) : 1 Arvit (Chabbat 24a, Berakhot 30b, BY sur la seconde nuit, MB ג) · 2 où il revient (Berakhot 29b,
Tour, BY : Rif/Rambam/Roch selon la dernière version ; MA ב / MB ח-ט) · 3 Cha'harit/Moussaf/officiant (Berakhot 30b « בצבור שנו », Tour :
Rif et Rachi ; MB יא ; MB ד) · 4 le doute (BY, Taz א, MA ד, MB י) · 5 Hallel : usage, saut, bénédiction (Ta'anit 28b, Arakhin 10b, Tossafot
Berakhot 14a, Rambam Hanoucca 3:7, Tour, BY, MB יב-טו ; Kol Bo dans BY ; MB טז) · 6 ראשי פרקים et répons (BY, MA ז, MB יח ; Tour ; Rambam
3:14 ; MB כ) · 7 interruption et attente (Berakhot 14a, BY : Roch / R. Yona / Rambam / Maggid Michné ; Tour ; BH אבל בענין אחר ; RH 34b ;
BY ; Rambam 3:9 ; MA ט ; MB כה) · 8 à rebours et debout (Méguila 17a, toutes les voix ; MB כו ; BH למפרע ; BY ר״י ; BH למקום שטעה בו ; BY ;
MB כח ; MA יא ; BH מעומד) · 9 récapitulatif.

Choix de fond (une ligne chacun) :
- Les sept renvois « niveau 2 » du niveau 1 sont couverts : doute (s.4), Moussaf (s.3), supplications (s.2), Ta'anit 28b « יחיד לא יתחיל »
  et « בין יחיד בין צבור » (s.5, kashya : la page ne dit pas comment le Mehaber lit la baraita), MA ז (s.6), MA ט / MB כה (s.7), MB כו / BH
  למפרע / BH למקום שטעה בו (s.8), BH מעומד / MA יא (s.8). Chaque cas disputé a son machloket-box « dans leurs mots », qui ne tranche pas.
- Sigles non développés, signalés tels : « א״ח » et « ריב״ט » (BY 6), « מ״ד » (MA ב), « דלא כע״ש » (MA ד), « הל״ח » (MA ד, ז), « ס״ב » (MA ט),
  « רד״א » (BH 3), « הר״פ » (BY 10), « ר״י » (BY 10, 20 — au BY 20, le BH ד״ה למקום שטעה בו l'attribue à Rabbénou Yero'ham).
- BY 20 : la citation de « ר״י » s'arrête à « יחזור לאותו פסוק » ; « כך פשוט בתוספתא » non rendu (ponctuation douteuse : la suite « בתוספתא
  ברפ״ב דמגילה … למפרע לא יצא » paraît être une autre phrase ; le BH dit ne pas savoir d'où vient la règle).
- Taz א : « ונכון בן להלכה » — « בן » [ainsi dans le texte], signalé dans les trois langues, non corrigé.
- Taz א : la suite (Levouch rejeté ; preuve pour Yoré Déa 69) non rendue, sauf la phrase « לאו מלתא הוא » ; la conciliation (savait avant
  l'endroit de la mention) rendue entière, avec « ונכון בן להלכה ».
- Tour « שני פירושים » (Rif / Rachi sur « בצבור שנו ») et la phrase du Tour « ואין הלשון משמע כן » rendues ; le cas du particulier qui prie
  avec la communauté (lecture de Rachi) n'est pas repris ailleurs.
- MB ד : rendu entier en trois citations ; la page tranche seulement ce que la MB tranche (souvenu pendant les trois premières avec
  l'intention de Moussaf), formulé « alors qu'il priait les trois premières bénédictions avec l'intention de prier Moussaf ».
- MB יח : le crochet intermédiaire (« ומש״כ הרמ״א דאז הוי כרבים … ») non cité, résumé comme tel entre les deux citations (trois langues).
- Le séif ד « reprend la fin » du passage du Tour, « à quelques mots près » (comparaison des textes) ; pas d'attribution « selon le Roch ».
- Méguila 17a : les quatre versets (Rabba, Rav Yossef, Rav Avya, Rav Na'hman bar Its'hak) cités, la MB ne nommant que celui de Rabba.
- Entêtes : réserves des séifim ה (MB כה), ו (portée et bénédiction), ז (MB כח : nuit de Pessa'h, assis après coup ; appui) ajoutées.
- Portes : verifier-citations 363/363 conformes (3 langues), 0 REF_FAUSSE, 0 INTROUVABLE ; troncatures 0 trou, 0 coupure ; langues, balises,
  classes, url-langue, liens-langue, résidus, alignement, étiquettes, ancrage (2/2) à 0 ; liens : 12 liens vers /oh/422/synthese et
  /daat-harav (pages non encore écrites). Le « sans référence » restant est au niveau 1 HE (« בין יחיד בין צבור », l.445), hors de ma tâche.

## Niveau 3 et index (23 décembre 2026)
**Construits par script** : `oh366/memoire-e15/s422n3/build422n3.py` (META dans le script ; corps dans `s422n3/n3-corps-{fr,he,en}.html` ;
charpente `sources/shabbat/siman-420/niveau-3-synthese*.html`, nav-spacer, « précédent » → 421) et `s422n3/build422idx.py` (dict T ;
charpente `siman-420/index*.html`, carte N4 « page-passerelle » de 420 gardée, voisin précédent → 421, pas de suivant). Marqueurs résolus
par `s422/build422n1.py`. Toute correction va dans ces sources, puis `cd wt-e15 && python3 ../oh366/memoire-e15/s422n3/build422n3.py &&
python3 ../oh366/memoire-e15/s422n3/build422idx.py`.

Choix de fond (une ligne chacun) :
- Sujet : FR « L'ordre de la prière et du Hallel à Roch 'Hodech », HE « סדר התפלה וההלל בראש חודש » (celui du niveau 1 HE, non le
  chapeau), EN « The order of prayer and of Hallel on Rosh Chodesh » ; héros HE = chapeau extrait « סדר התפלה והלל בר״ח ».
- Cas disputés exposés en détail au seul tableau de la section 9 (rangées reprises des paragraphes « dans leurs mots » du niveau 2) :
  supplications achevées (N2 s.2), après Moussaf (s.3), doute (s.4), particulier et baraita de Ta'anit (s.5), têtes de chapitres (s.6),
  attente due à une contrainte (s.7), portée de l'ordre et bénédiction + BH למקום שטעה בו (s.8), appui (s.8). Ailleurs : forme courte
  + « section 9 » (± « niveau 2, section N »), entêtes des quatre champs compris.
- Têtes de chapitres : forme courte « les commentateurs divergent » (N2 : le הל״ח limite aux jours sans Hallel complet, le MA conteste,
  la MB : pas de différence, a priori) ; dans la ligne des concepts, la MB ס״ק יח est rendue avec ses deux conclusions.
- Attente (séif ה) : réserve MB ס״ק כה partout + « sur l'attente due à une contrainte, les avis divergent » (N1 : MA ס״ק ט, N2 s.7).
- Taz ס״ק א : conclusion rendue avec « [le texte porte ici בן : ainsi dans le texte] » (trois langues) ; הל״ח non développé.
- Coquille de Maginei Eretz au séif א (parenthèse fermante après שחרית) : signalée dans le tableau 9 et au piège 1, trois langues.
- Piège 1 : la citation « בין שר״ח … בלילה » est suivie de « אבל לא אמרו שחרית) ומנחה מחזירין אותו » (troncatures signalait la coupure
  avant « אבל ») ; la réserve de Moussaf y est jointe.
- Piège 3 : « comme si le séif suivait Rav Amram » ; le séif pose les deux conditions (BY : Rif, Rambam, Roch, lichna batra).
- Officiant : MB ס״ק יא toujours suivi de 126:3 (« s'il s'en souvient avant d'avoir achevé sa prière, il revient à Retsé »).
- MB ס״ק כח : le crochet [Chibbolei HaLeket] n'est pas recollé à la seule première raison (nuit de Pessa'h) ; [Peri Megadim] gardé.
- HE : guillemets retirés autour d'hébreu retapé (בצבור שנו, הללו עבדי ה׳ → paraphrase) ; « בין יחיד בין צבור » et « העומדים בבית ד׳ »
  extraits par marqueur (la porte avait relevé « ה׳ » pour « ד׳ » du BH).
- Mnémonique י-ב-כ-ה-ש-ל-מ (un mot extrait de chaque séif) ; deux arbres (A : séif א ; B : séifim ב-ז), chaque question avec ses branches.
- Portes (N3 + index, trois langues) : alignement 0 ; citations 392 examinées, 391 confrontées, 391 conformes, 0 variante, 0 REF_FAUSSE,
  0 INTROUVABLE, 1 sans référence (niveau 1 HE l.445, hors de ma tâche) ; troncatures 0 trou, 0 coupure ; dénombrements 0 FAUX,
  0 DÉSACCORD (À VÉRIFIER : « les deux conditions », mesuré) ; langues, balises, classes, liens-langue, url-langue, résidus, étiquettes,
  ancrage à 0 ; liens : aucun lien mort vers 422. CSV des portes supprimé.
- Niveau 4 de 422 : page-pont generee par scripts/gen-pont-oh.py --date 2026-12-23 --section rosh-chodesh 422 (non retouchee a la main) ; lacune SAH confirmee par verify-oh-source.py.

## Vérification allégée, passe 1 (arbitre, 23 décembre 2026)
Sources vérifiées identiques aux pages avant correction (reconstruction à blanc : 0 différence). Corrections faites dans les SOURCES des
scripts (n1-corps-*, n1-meta.json, build422n2.py + n2-corps-*, build422n3.py + n3-corps-*, build422idx.py) par
`scratchpad/arb422/fix1.py` et `fix2.py` (remplacements comptés), puis reconstruction des quatre pages ; niveau 4 inchangé.
- Obj. 1 (réserve MB ס״ק כה collée à toute attente) — FONDÉE. MB ס״ק כד « אפילו שהה מחמת אונס » et ס״ק כה « ואפילו לפי פסק הרמ״א בסימן
  ס״ה … מחמת אונס … ויש מחמירין בזה » ; MA ס״ק ט « צריך לחזור לראש אם הפסיק מחמת אונס ושהה … והמחמיר יחזיר לקרותו בלא ברכה » ; SA 65:1 : sans
  contrainte, nul ne fait reprendre. Correction : « si l'attente était due à une contrainte, » / « אם השהייה הייתה מחמת אונס, » / « if the
  pause was due to constraint, » devant la réserve, 19 occurrences par langue (entêtes des quatre niveaux, JSON-LD, héros, sujet, contexte,
  concepts, tableaux, cœur, synthèses, axiome, schémas, mnémonique ש, piège 8, règle d'or, commandements, récapitulatif N2) ; formes
  courtes « certains sont rigoureux (: niveau 2) » → « si elle était due à une contrainte, certains sont rigoureux », 6 par langue
  (HE « אם הייתה מחמת אונס, יש מחמירין » / « בשהייה מחמת אונס יש מחמירין » ; EN « if it was due to constraint, … » / « on a pause due to
  constraint ») ; redondance « ; sur l'attente due à une contrainte, les avis divergent » → « ; sur ce cas, les avis divergent » (N3, 3 par
  langue) ; cas pratique du N1 : « …, l'endroit n'étant pas propre » / « שלא היה המקום נקי » / « the place not being clean », comme au N3.
  Laissés tels : les rendus complets de MB ס״ק כה et les paragraphes et rangées « attente due à une contrainte » (N1 l.126, N2 s.7, N3 tableau 9),
  qui nomment déjà le cas.
- Obj. 2 (divergence sur les têtes de chapitres sans son cas, N3) — FONDÉE. MA ס״ק ז : le הל״ח limite aux « ימים שאין גומרין », le MA conteste
  pour les jours où l'on complète ; MB ס״ק יח : « אין נ״מ בזה בין ר״ח לימים שגומרין ». Correction aux cinq endroits du N3 (déroulement séif ב,
  arbre B, cas pratique, mnémonique ב, commandement), trois langues : « sur les jours où cela vaut, les commentateurs divergent » (mnémonique :
  « sur les têtes de chapitres, aux jours où cela vaut, … ») / « בימים שבהם הדין נוהג, המפרשים חלוקים » / « on the days on which this applies,
  the commentators differ ». N1, N2, index mesurés : aucune autre occurrence non qualifiée.
- Portes après correction : verifier-citations (fr,he,en) 392 examinées, 391 conformes, 0 variante, 0 REF_FAUSSE, 0 INTROUVABLE, 1 sans
  référence (inchangé, N1 HE) ; verifier-troncatures 0 trou, 0 coupure. CSV supprimé.

## Vérification allégée, passe 2
- FONDÉE (a_corriger) — cas pratique « Il lit seul, chez lui, le Hallel » (niveau 1 et niveau 3, trois langues) : « sur la bénédiction du particulier, le Mehaber rapporte des avis qui divergent ». Preuve : SA 422:2, « וי״א שהצבור מברכין … והיחיד אין מברך עליו ויש אומרי' שאף הצבור אין מברך עליו » : les deux avis du Mehaber portent sur la communauté et s'accordent sur le particulier (il ne bénit pas) ; seule la glose « הגה ויש אומרים דגם יחיד מברך עליו » ouvre l'autre avis. Correction : « selon les deux avis que rapporte le Mehaber, le particulier ne bénit pas (selon le second, même la communauté ne bénit pas), et le Rama écrit… » (HE « לפי שתי הדעות שמביא המחבר, היחיד אינו מברך (ולפי השנייה, אף הציבור אינו מברך), ו… » ; EN « according to both opinions the Mechaber reports, the individual does not bless (according to the second, even the community does not), and… »), dans s422/n1-corps-{fr,he,en}.html, s422n3/n3-corps-{fr,he,en}.html et les six pages ; reconstruction par build422n1.py et build422n3.py octet pour octet identique aux pages corrigées. Mesure : grep de « bénédiction du particulier / individual's blessing / blessing of the individual / ברכת היחיד » sur les 15 fichiers : ces six occurrences seules. Les autres formes « sur la bénédiction [du Hallel], le Mehaber rapporte des avis qui divergent » (entêtes, sujets, cœur, index, niveau 2) restent : vraies, la divergence portant sur la bénédiction de la communauté.
- Portes : verifier-citations.py --langues fr,he,en (391 conformes, 0 référence fausse, 0 introuvable, code 0) ; verifier-troncatures.py (0 trou, 0 coupure, code 0).
