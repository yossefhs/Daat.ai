# Décisions — Orah Haïm 423 (תכ״ג), Hilkhot Roch 'Hodech

**Niveau 1 construit par script.** Script : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e15/s423/build423n1.py` ;
sources : `s423/n1-423-{fr,he,en}.body.html` (corps, marqueurs `{{SEIF:K}}`, `{{MB:K}}`, `{{Q:…}}`, `{{QW:…}}`) et
`s423/meta423n1.json` (entêtes). Charpente : `sources/shabbat/siman-420/niveau-1-base*.html`. Toute correction du
niveau 1 va dans ces sources, puis on relance le script.

**Niveau 2 construit par script.** Script : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e15/s423n2/build423n2.py` ;
sources : `s423n2/n2-423-{fr,he,en}.body.html` (corps, marqueurs du niveau 1 + `{{T:OUV:SIMAN:K}}` = segment entier) et le
dict META du script (title, description, og, twitter, JSON-LD). Charpente : `sources/shabbat/siman-420/niveau-2-lamdan*.html`
(nav-spacer ; « précédent » → /oh/422/lamdan). Résolveur importé de `s423/build423n1.py`. Textes téléchargés pour la
rédaction : `s423n2/*.txt` (SA, MB, BH, MA, TAZ, BY, TUR 423 ; Meguila 21a-22b ; Rachba et 'Hidouchei haRamban Meguila 22a ;
Soferim 17 ; Ba'h 423 ; Peri Megadim, Echel Avraham et Michbetsot Zahav 423 ; Eliya Rabba 423). Toute correction du
niveau 2 va dans ces sources, puis `python3 oh366/memoire-e15/s423n2/build423n2.py` (depuis wt-e15).

**Niveau 3 et index construits par script.** Scripts : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e15/s423n3/build423n3.py`
(sources : `s423n3/n3-423-{fr,he,en}.body.html` + dict META du script) et `s423n3/build423idx.py` (source : dict T du
script). Charpente : `sources/shabbat/siman-420/niveau-3-synthese*.html` et `index*.html` (nav-spacer ; « précédent » →
/oh/422/…). Résolveur importé de `s423/build423n1.py`. Toute correction du niveau 3 ou de l'index va dans ces sources, puis
`python3 oh366/memoire-e15/s423n3/build423n3.py` / `build423idx.py` (depuis le scratchpad).

## Mesures (Sefaria, 23 décembre 2026)
- Mehaber : 4 séifim (chapeau « סדר קריאת התורה בר״ח. ובו ד סעיפים »), Maginei Eretz et Torat Emet 363 ; aucune
  glose du Rama, aucun `<small>` (lecture brute de Maginei Eretz).
- Michna Beroura : 10 ס״ק, première entrée « (א) » ; ancres : א séif 1 · ב, ג séif 2 · ד-ט séif 3 · י séif 4.
- Biour Halakha : 1 entrée (ד״ה ולוי חוזר וקורא, séif 2). Magen Avraham 6, Taz 2.
- Choul'han Aroukh HaRav : pas de siman 423 (niveau 4 = page-pont, cahier 0-quater / 0-quinquies).
- Versets du séif ב vérifiés sur Nombres 28 (Sefaria) : וידבר 28:1, צו 28:2, ואמרת 28:3, את הכבש אחד 28:4,
  ועשירית האיפה 28:5, עולת תמיד 28:6, וביום השבת 28:9, ובראשי חדשיכם 28:11, fin du passage 28:15.
  « יענך ה׳ ביום צרה » = Psaumes 20:2 ; « ברכי נפשי את ה׳ » ici = Psaumes 104 (la MB ט nomme « עשה ירח
  למועדים », Ps 104:19 ; Ps 103 commence aussi par « לדוד ברכי נפשי », d'où le renvoi à la MB).

## Choix de fond (une ligne chacun, avec la source)
- Séif ב (répartition des versets) : cas disputé — MB ס״ק ג (Ba'h et Peri 'Hadach ; le Gaon de Vilna « חולק אעיקר
  דינא דמחבר ») et Biour Halakha. Forme courte partout « sur la répartition des versets, les commentateurs
  divergent : section 5 et niveau 2 » ; détail, avec les conclusions des auteurs (MB : « מפמ״ג משמע שעדיף לעשות
  כמנהגנו » ; BH : « ומ״מ למעשה נסיים במה שכתב הרמב״ן … אין ליגע במה שהונהג ע״פ הגאונים »), en section 5 seule.
- Séif ד (tefillin) : la raison est attribuée à la MB (ס״ק י) ; la glose du Rama au siman 25:13 rattache l'usage à
  la Kedoucha « Keter » et conclut « מיהו נוהגים לסלקם קודם מוסף בכל מקום » — citée en entier (section 2).
  Cas disputé : le moment (Levouch, MA ס״ק ו, Peri Megadim dans la MB ס״ק י) et l'usage là où l'on ne dit pas
  « Keter » (Taz 423 ס״ק ב et Taz 25 ס״ק טז : « הנוהג כן שאינו חולצן אין עליו תלונה »). Forme courte partout.
- « ואומר כתר » : MB ס״ק ז (usage séfarade ; les Ashkénazes disent « נקדש ») accompagne la règle partout où elle est
  énoncée. « ברכי נפשי » : MB ס״ק ט (Magen Avraham : en certains lieux on ne le dit pas) de même.
- « אומר קדיש » du séif ג : la MB ס״ק ד le lit comme le demi-Kaddich sur le Sefer Torah, suivi d'Achrei, Ouva
  leTsion et d'un demi-Kaddich ; rendu « selon la Michna Beroura ».
- « ומחזיר ספר תורה למקומו » : MB ס״ק ה (chez nous, aussitôt après la lecture, « כמו שכתב הרמ״א בסוף סי׳ כ״ה »)
  — renvoi vérifié : glose du Rama à 25:13 « לפי מנהג מדינות אלו שמכניסים התורה מיד לאחר הקריאה ».
- Le séif א ne dit pas « jour de semaine » ; Roch 'Hodech qui tombe un Chabbat : renvoi au titre du siman 425
  (« דיני ר״ח שחל להיות בשבת », vérifié), sans rien affirmer de plus.
- Sujet de « אומר » (séifim א, ג) non nommé par le Mehaber : traduit « il dit », sans restreindre ; le Tour écrit
  « ואומר ש״צ קדיש תתקבל ».
- Renvois au niveau 2 sans numéro de section (le niveau 2 n'est pas encore écrit).
- Glose du Rama 25:13 rendue « cela ne vaut que là où l'on dit Keter (ודוקא) … toutefois l'usage est de les ôter avant
  Moussaf en tout lieu (מיהו) » — jamais l'une sans l'autre ; « [ב״י] » final rendu « [le Rama nomme le Beit Yossef] ».
- Biour Halakha : la phrase citée « אלא שאין ליגע במה שהונהג ע״פ הגאונים » est la fin des mots du Ramban que le BH
  rapporte (jusqu'à « עכ״ל ») : rendue « les mots par lesquels le Ramban achève sa discussion ».
- Encadré HE du séif ג : pas de « עשה ירח למועדים » entre guillemets (verifier-encadres) ; paraphrase + [תהלים ק״ד:י״ט],
  et le crochet [Psaumes 104:19] posé aussi en FR et EN.
- Outil : l'extracteur s'arrête avant l'apostrophe ASCII finale (« ד' », « ה' », « שחרי' ») ; build423n1.py la reprend
  de la source quand le fragment demandé finit par « ' » (vérifié dans le séif servi).

## Portes (23 décembre 2026, niveau 1 seul)
verify-chabbat-source 423 : 3 pages IDENTIQUE, découpe ✅, parité ✅ · verifier-alignement --siman 423 : 12 blocs, 0 ·
verifier-citations (fr,he,en) : 45 examinées, 42 confrontées, 42 conformes, 3 sans réf. (incipits courts en HE),
0 réf. fausse, 0 introuvable · verifier-troncatures : 60 confrontées, 0 trou, 0 coupure · verifier-encadres : 0 ·
verifier-couverture-encadres : 4/4 · balises 0 · classes 0 · langues 0 · url-langue 0 · liens-langue 0 · résidus 0 ·
dénombrements : 0 faux, 5 « à vérifier » (4 séifim, mesuré) · étiquettes 0 · ancrage 0 confrontation (aucune étiquette
« Seif N » + ס״ק adjacente ; ancrages relus à la main : א→1, ב-ג→2, ד-ט→3, י→4, conformes) · verifier-liens : 11 liens
vers des pages pas encore écrites (N2-N4 de 423, base de 422 HE/EN).

## Doutes / pour le coordinateur
- Le niveau 2 doit porter les deux cas que le niveau 1 renvoie au « niveau 2 » : la répartition des versets (MB ס״ק ג,
  BH ; Ba'h, Peri 'Hadach, Gra, Peri Megadim, Ramban) et les tefillin (moment : Levouch, MA ס״ק ו, Peri Megadim ;
  usage là où l'on ne dit pas « Keter » : Rama 25:13, Taz 423 ס״ק ב, Taz 25 ס״ק טז).
- Question au Rav : communauté qui dit « Nekadech » à Moussaf — ôte-t-on les tefillin avant Moussaf ? (Rama 25:13
  « ודוקא … מיהו נוהגים לסלקם … בכל מקום » ; Taz 25 ס״ק טז ; raison de la MB ס״ק י indépendante de « Keter »).

## Niveau 2 (23 décembre 2026)
Plan (8 sections + texte) : texte (4 séifim) · 1 michna Meguila 21a et « Titkabal » (séif א) · 2 sougya Meguila 21b-22a
(Oula bar Rav, Rav « doleg » / Chemouel « posek », baraïta, R. Tan'houm, « מאן דעייל שיולי משייל », halakha de Rav Yossef)
· 3 « ואמצעי דולגן » (Rachba : Rif et Gueonim ; Tour ; BY ; MB ב ; Chibbolei haLeket via BY, Taz ס״ק א, Eliya Rabba ס״ק ב ;
question du Ramban via Rachba ; Rachba ; MA ס״ק ב ; Taz ס״ק א ; ER ס״ק ג) · 4 répartition des versets (BY ; Ba'h ; MB ג ;
Peri Megadim MZ א et EA ב ; Gra via MB ג ; Rachba ; BH ; machloket-box) · 5 après la lecture (MB ד ; PMG EA א ; MB ה +
Rama 25:13 ; MB ו) · 6 « Keter » et « Barkhi nafchi » (BY : Tour 281 / Rav Natronaï, Chibbolei haLeket ; MA ד ; MB ז ;
Tour ; MB ט ; MA ה) · 7 tefillin (SA et Rama 25:13 ; MB י ; MB 25 סא, סב ; Taz 25 טז ; PMG MZ ב ; Taz ב ; MA ו ; MA 25 ל ;
MB 25 נט ; PMG EA ו ; machloket-box) · 8 récapitulatif.
- Les deux cas disputés sont exposés en détail seulement en sections 4 et 7 ; ailleurs (résumés du §0, récapitulatif,
  entêtes) la forme courte du niveau 1 (« sur la répartition des versets… les commentateurs divergent : section 4 » ;
  « sur le moment où on les ôte, et sur l'usage là où l'on ne dit pas Keter… : section 7 »), et en section 3 une phrase
  « Sur la règle même du séif — le Lévi, ou le troisième, qui revient — … : section 4 ».
- Le Rachba se cite des deux côtés : « ומסתברא לי כדברי הגאונים » (section 3) ET « אלא שאני תמה… » avec sa conclusion
  « וצריך לי עיון… אלא אם כן נאמר דאמצעי סתם משמע הראשון שבאמצעים… » (section 4) ; le BH dit « ונשאר בצ״ע ».
- La position du Ramban est donnée par ce que rapportent le Rachba (« ועל כן פירש הוא נ״ר דאפלוגתא… בפרשת בראשית קאי »)
  et le BH (sa conclusion « אלא שאין ליגע… ») : les 'Hidouchei haRamban ne sont pas cités directement, car
  verifier-citations confronterait « (… מגילה כ״ב ע״א) » au folio de guemara homonyme (pas de préfixe Ramban dans
  COMMENTATEURS) ; le texte de Sefaria du Ramban contient en outre un passage étranger (ventes de synagogues) au milieu.
- BH « וכ״פ הרמב״ן » rendu « et c'est ainsi qu'a expliqué le Ramban » (וכן פירש), appuyé par le Rachba qui rapporte que le
  Ramban explique doleg sur Berechit ; le sigle est laissé visible entre crochets.
- BY « …או שיקרא השלישי… וכמ״ש הרמב״ם ורבינו וכן נהגו » traduit littéralement, antécédent non tranché ; le Ba'h écrit
  « לאותן שנוהגין שהרביעי מתחיל… כדמשמע בב״י ».
- « Keter » : le BY écrit « ונראה שעל זה סמכו בספרד » — rendu « le Beit Yossef propose d'où vient cet usage », non « la
  source ». Le Tour ne nomme pas « Keter » au siman 423 (vérifié dans son texte) et écrit « Barkhi nafchi » comme usage
  de l'Espagne (« ונוהגין בספרד »).
- MB ו : « ואין לשנות שום מנהג », puis « צריך לומר ומנחתם ונסכיהם » (rendu comme une règle, non comme une variante), puis
  « ובכל אלה נהרא נהרא ופשטיה… » ; la règle « אם התפלל תפלת י״ח במקום מוסף… מיהו… יצא » citée avec son « מיהו ».
- Degrés : « אין לשנות » → « il ne faut pas changer » ; « אין עליו תלונה » → « n'encourt pas de reproche » ; « בודאי לא
  ישנה » → « certainement, ne changera pas » ; Taz 423 ב « אפי׳ בשעת מוסף אין לחלצם » → « il n'y a pas lieu de les ôter »,
  renvoi au siman 25 rendu tel qu'il l'écrit (« ואני כתבתי בסי׳ כ״ה »), sans l'identifier au Taz 25 ס״ק טז.
- Coquilles et leçons signalées, non corrigées, dans les trois langues : Taz 423 ס״ק א « בכל ר״ת » [le texte que sert
  Sefaria porte « ר״ת »] ; Rachba « לשאול לר׳ יוסי » [la guemara porte « Rav Yossef »] ; BH « שאין כמנהג שלהם » contre
  'Hidouchei haRamban « שאין במנהג שלהם ».
- Michbetsot Zahav 423 ב « ובסימן כ״ה אות ט״ו » rendu tel quel (« au siman 25, ot 15 »), sans dire à quel ouvrage ce
  numéro renvoie (le Taz que sert Sefaria numérote ce passage ס״ק טז ; l'Echel Avraham 25 ס״ק לב écrit aussi
  « בט״ז אות ט״ו »).
- Adresses : Ba'h « (ב״ח על הטור או״ח תכ״ג) » et Michbetsot Zahav « (משבצות זהב תכ״ג ס״ק א/ב) » restent « sans référence »
  pour verifier-citations (aucune entrée OUVRAGES ; « פרי מגדים » y résout l'Echel Avraham seul, d'où l'adresse sans ce
  nom pour le Michbetsot Zahav) : extraits par l'outil, non confrontés par la porte.
- Eliya Rabba ס״ק ב : deux extraits, le milieu (« דשאני התם… ופירוש רש״י שם ») résumé « il distingue la guemara, où il est
  possible de lire trois fois » ; ce n'est pas une clause qui retourne.

### Portes (niveau 2, 23 décembre 2026)
verifier-citations (fr,he,en, 6 pages) : 323 examinées, 299 confrontées, 299 conformes, 0 variante, 0 réf. fausse,
0 introuvable, 24 sans réf. (N2 : Ba'h ×2 et Michbetsot Zahav ×3 par langue, plus incipits courts) · verifier-troncatures :
377 extraites, 198 confrontées, 0 trou, 0 coupure (132 non confrontables : guemara, Rachba, siman 25, Ba'h, PMG — relues
à la main contre leur source pour les coupures ; ajouts faits : conclusion du Rachba, fin du Ba'h ס״ק א) ·
verifier-alignement --siman 423 : 13 blocs, 0 · balises 0 · classes 0 · langues 0 · url-langue 0 · liens-langue 0 ·
résidus 0 · dénombrements : 0 faux, 0 désaccord, « à vérifier » N2 : « four seifim » (4, mesuré), « the only concern »
(traduction du Rachba « דליכא חששא אלא… ») · étiquettes 0 · ancrage 0 confrontation · audit-simanim : 423 N3/N4 absents
(hors de ma tâche), N2 sans erreur · verifier-liens : liens vers /oh/423/synthese, /oh/423/daat-harav (pas encore écrits) et
/oh/422/lamdan/he (en cours) · TOC = h2 dans les trois langues · canonical == og:url · JSON-LD parse.

### Doutes (niveau 2)
- MB ס״ק י attribue au Peri Megadim « שיש לחלוץ התפילין בובא לציון קודם יהי רצון שנשמור חוקיך », alors que l'Echel
  Avraham 423 ס״ק ו que sert Sefaria écrit « המנהג בר״ח לחלוץ אחר קדיש קודם תפלת י״ח » (et le Michbetsot Zahav 25 ס״ק טז
  parle de « קודם ובא לציון אחר חזרת ס״ת בהיכל » pour qui met les tefillin de Rabbénou Tam). La page rapporte l'un et
  l'autre sans les opposer ; où la MB lit-elle le PMG ?
- Question au Rav (répartition) : dans une communauté donnée, le troisième lit-il « Ouvyom haChabbat » (Tour, PMG « וכן
  מנהגינו… ואין לשנות המנהג ») ou le quatrième (Ba'h, Peri 'Hadach) ? Et l'avis du Gra (le troisième revient sur les trois
  derniers versets) se pratique-t-il quelque part ? La page ne tranche pas.
- « בחג » du Rachba rendu « à la fête [de Souccot] » (sens courant de « החג ») — à confirmer.

## Niveau 3 et index (23 décembre 2026)
- Plan du niveau 3 (gabarit 420) : axiome · concepts (13 lignes, ordre des séifim) · déroulement · arbre (Q1-Q6) · section 5
  page-passerelle (une ligne, aucun avis prêté au Rav) · mnémonique א-ו-א-נ (lettre initiale de chaque séif ; au séif א, après
  le titre) · 10 pièges (ordre des séifim : Moussaf/MB ו avant « Keter » et « Barkhi nafchi ») · 7 cas pratiques · tableau
  final · commandements.
- Forme courte unique, partout (axiome, concepts, schéma, arbre, mnémonique, pièges, cas, tableau, commandements, entêtes des
  deux pages) : « sur qui revient — le Lévi, ou le troisième — et sur la répartition des versets, les commentateurs divergent :
  niveau 2, section 4 » (le Gra, MB ס״ק ג, conteste la règle même : la forme « répartition » seule du niveau 1 ne le couvrait
  pas) ; « sur le moment où on les ôte, et sur l'usage là où l'on ne dit pas « Keter », les commentateurs divergent : niveau 2,
  section 7 ». Aucune voix isolée sur ces deux cas (ni Ba'h, ni PMG, ni BH, ni Taz, ni MB 25 ס״ק סב).
- « Keter » porte partout MB ס״ק ז (usage séfarade ; Ashkénazes « Nekadech ») ; « Barkhi nafchi », MA ס״ק ה / MB ס״ק ט ;
  « il remet le Sefer Torah à sa place » porte au corps du niveau 3 MB ס״ק ה (dans ses lieux, aussitôt après la lecture) —
  pas dans les entêtes, comme aux niveaux 1 et 2.
- Glose du Rama 25:13 toujours entière (« ודוקא … מיהו … ») ; MB ס״ק ו (18 à la place de Moussaf) cité avec son « מיהו »
  (piège 5) ; MB ס״ק ח (Kaddich complet avec Titkabal) et ס״ק ד (demi-Kaddich) attribués à la MB.
- Halakha de Rav Yossef (Meguila 22a) rendue neutre ; « à quelle lecture elle se rapporte, et la question du Ramban : niveau 2,
  section 3 » — le Ramban n'est pas cité sans sa conclusion (rapportée par le BH, niveau 2 section 4) ; le niveau 3 ne le cite pas.
- Piège 2 tourné dans les deux sens (« comme celle de tous, ou fautive ») : un piège ne donne pas pour erreur l'avis du Gra.
- Cas pratiques : « comme ici » pour le Lévi qui relit « VeAmarta » (cas de la section 4) et pour la communauté qui dit
  « Nekadech » et les tefillin (cas de la section 7).
- HE : « : רמה N » remplacé par « ; רמה N » après un nom d'ouvrage ou un numéral (רמ״א, רמב״ן, בית יוסף, כ״ה סעיף י״ג).
- Index : titres et sujet identiques au lien « précédent » déjà posé par l'index 424 (« L'ordre de la lecture de la Torah à
  Roch 'Hodech » / « סדר קריאת התורה בראש חודש » / « The order of the Torah reading on Rosh Chodesh ») ; lien précédent vers
  422 avec le sujet du niveau 1 de 422 ; carte N4 du gabarit (page-passerelle) inchangée ; pas d'index.md (coordinateur).

### Portes (niveau 3 + index, 23 décembre 2026)
verifier-alignement --siman 423 : 12 fichiers, 13 blocs, 0 · verifier-citations (fr,he,en, siman entier) : 392 examinées,
356 confrontées, 356 conformes, 0 variante, 0 réf. fausse, 0 introuvable ; sur le niveau 3 + index seuls (copie isolée) :
69 examinées, 57 confrontées, 57 conformes, 12 sans réf. (les 4 lettres du mnémonique × 3 langues) ; entête : 0 citation
confrontée (une sans réf., niveau 2) · verifier-troncatures : 0 trou, 0 coupure · verifier-denombrements : 0 faux, 0 désaccord,
13 « à vérifier » (« quatre séifim » = 4, mesuré ; « The four levels » du gabarit) · verifier-langues 0 · verifier-balises 0 ·
verifier-classes 0 · url-langue 0 · liens-langue 0 · résidus 0 · étiquettes 0 · canonical == og:url == JSON-LD url, JSON-LD
parse, </html> final, aucun « ' » / « " » ASCII dans un mot hébreu, aucun « סימן » suivi de chiffres seuls en HE ·
verifier-liens : 18 liens vers des pages pas encore écrites (N4 de 423, index et N3 de 422) · audit-simanim : 423 « N4 :
fichier absent » (page-pont à générer par le coordinateur, gen-pont-oh.py --section rosh-chodesh).

### Doutes (niveau 3 + index)
- Aucun nouveau doute de fond ; les questions au Rav restent celles du niveau 1 (« Nekadech » et tefillin) et du niveau 2
  (répartition dans une communauté donnée ; Gra).
- Pour le coordinateur : la forme courte du niveau 1 sur le séif ב dit seulement « sur la répartition des versets, les
  commentateurs divergent : … niveau 2 » ; les niveaux 2 et 3 et l'index nomment aussi « qui revient — le Lévi, ou le troisième »
  (le Gra, MB ס״ק ג, « חולק אעיקר דינא דמחבר »). Aligner le niveau 1 (s423/n1-423-*.body.html + meta423n1.json) si l'on veut la
  même forme partout ; je ne l'ai pas touché (hors de ma tâche).
- niveau 4 : page-pont generee par scripts/gen-pont-oh.py --date 2026-12-23 --section rosh-chodesh 423 (SAH 423 vide sur Sefaria, lacune confirmee par verify-oh-source.py) ; aucune retouche a la main.

## Vérification allégée, passe 1 (arbitre, 23 décembre 2026)
Toutes les corrections sont dans les SOURCES des scripts (s423/n1-423-{fr,he,en}.body.html, s423/meta423n1.json,
s423n2/build423n2.py (META), s423n2/n2-423-{fr,he,en}.body.html) ; build423n1.py et build423n2.py relancés (rebuild à vide
vérifié identique avant correction). Patchs : scratchpad/arb423/patch.py, patch2.py.
- Objections 1 et 2 (forme courte du séif ב au niveau 1, et dans les entêtes et le résumé du séif ב du niveau 2) — FONDÉES.
  Preuve : MB תכ״ג ס״ק ג « ודע עוד דהגר״א חולק אעיקר דינא דמחבר … והשלישי חוזר וקורא ג׳ פסוקים האחרונים » ; BH ד״ה ולוי חוזר
  וקורא « עיין במ״ב דעת הגר״א בזה ». Correction : forme de l'index et du niveau 3 partout — FR « sur qui revient — le Lévi, ou le
  troisième — et sur la répartition des versets, les commentateurs divergent », HE « במי שחוזר — הלוי או השלישי — ובחלוקת
  הפסוקים, המפרשים חלוקים », EN « on who goes back — the Levi, or the third — and on the division of the verses, the
  commentators differ ». Niveau 1 : 10 occurrences par langue dans le corps + 2 par langue dans les entêtes (description,
  twitter ; l'og:description du niveau 1 est générique), renvoi précisé « niveau 2, section 4 » ; réserve posée aussi sur la
  ligne du Lévi de l'encadré « Ce que dit ce séif » (séif ב) ; « Ces avis sont présentés au niveau 2 » → « …, section 4 ».
  Niveau 2 : description, og:description, twitter:description (3 langues), résumé du séif ב (§0), plan d'introduction, titre
  de la section 4 et son entrée de sommaire (« Qui revient, et la répartition des versets : les commentateurs divergent »).
  Laissés : la phrase-source « sur la répartition des versets, le Biour Halakha de ce siman » (liste de lectures), la phrase
  du MB ג (« Au ס״ק ג, sur la répartition… », qui expose ensuite le Gra), et au niveau 3 l'étape du schéma « l'Israël et le
  quatrième » (renvoi « Sur la répartition des versets : niveau 2, section 4 », l'étape précédente portant la forme entière).
- Objection 3 (Ba'h cité par son seul « ומיהו ») — FONDÉE. Preuve : Ba'h או״ח תכ״ג (sur « ובקריא׳ הפרשה הילכתא כרב ») :
  « וגם אין כאן קושיא כלל כיון דב׳ פסוקים דוביום השבת היא פרשה בפני עצמה … אבל בב׳ פרשיות ליכא חששא כלל ומיהו לאותן שנוהגין
  … הוה ניחא טפי ». Correction (niveau 2, section 4, trois langues) : citation ajoutée avant le « ומיהו »,
  {{Q:REF:Bach,_Orach_Chaim.423:3:וגם אין כאן קושיא כלל|ליכא חששא כלל}}, avec « et leur réponse, qu'il discute » (le Ba'h
  rapporte le תירוץ des Tossafot et en conteste l'explication : « ולא ידעתי מאין ראה לפרש כן ») et la traduction en FR/EN ;
  récapitulatif de la section 4 : « Le Ba'h écrit qu'il n'y a ici aucune difficulté, les deux versets de « Ouvyom haChabbat »
  formant une section à part, et que, pour ceux dont l'usage est …, c'est plus satisfaisant » (HE : « שאין כאן קושיא כלל, כיון
  ששני הפסוקים של «וביום השבת» פרשה בפני עצמה, ושלאותן שנוהגין … הוה ניחא טפי »). Aucune autre page ne cite ce passage du Ba'h
  (niveau 3 et index : le Ba'h n'y est nommé que dans la liste des sources ; niveau 1 : seulement par le rapport de la MB ס״ק ג).
- Portes après correction : verifier-citations (fr,he,en, siman entier) : 394 examinées, 356 confrontées, 356 conformes,
  0 variante, 0 réf. fausse, 0 introuvable, 38 sans réf. (dont le Ba'h, sans entrée OUVRAGES, extrait par le résolveur) ·
  verifier-troncatures : 0 trou, 0 coupure · verify-chabbat-source 423 : 0 divergence · balises 0 · langues 0.
- Doute (inchangé, au Rav) : dans une communauté donnée, qui lit « Ouvyom haChabbat » (troisième ou quatrième), et l'ordre du
  Gra se pratique-t-il quelque part ? Les pages ne tranchent pas.

## Vérification allégée, passe 2 (arbitre, 23 décembre 2026)

- Objections 1 et 2 (même défaut, lentilles source et halakha) — FONDÉES. Niveau 1, section 7, cas pratique « au moment de Moussaf » /
  « at the time of the Mussaf » / « בשעת מוסף » couvre celui qui a déjà commencé Moussaf avec ses tefillin, auquel la page répondait par
  l'usage de les ôter ; or MB 25 ס״ק סא : « ופשוט דאם שכח והתחיל להתפלל בהם לא יחלצם באמצע דאינו רק מנהגא », et SA 423:4 dit
  « כשרוצי׳ להתפלל מוסף ». Le niveau 3 portait déjà la bonne situation. Correction (forme courte, par retrait de l'ambiguïté, sans
  ajout) : la situation du niveau 1 reprend celle du niveau 3 — « quand la communauté s'apprête à prier Moussaf de Roch 'Hodech » /
  « when the congregation is about to pray the Mussaf of Rosh Chodesh » / « כשהציבור עומד להתפלל מוסף של ראש חודש » —, dans les
  trois pages ET dans les sources du script (s423/n1-423-{fr,he,en}.body.html). Mesure par grep : aucune autre occurrence du cas
  dans les 15 fichiers (les autres « au moment de Moussaf » / « בשעת מוסף » sont la traduction de MB 423 ס״ק י et du Taz ס״ק ב, à
  leur adresse). Page non reconstruite (édition identique page + source).
- Portes après correction : verifier-citations.py --langues fr,he,en : 356 conformes, 0 variante, 0 référence fausse, 0 introuvable,
  rc 0 ; verifier-troncatures.py : 0 trou, 0 coupure, rc 0.

## Corrections du coordinateur après les trois passes (23 décembre 2026)
Sauvegarde des 15 pages : `oh366/memoire-e15/s423-avant-coord/` ; rebuild à vide des quatre scripts (N1, N2, N3, index) vérifié
identique à l'octet avant correction. Sources avant correction : `scratchpad/coord423/s423*-src-avant/` ; patch :
`scratchpad/coord423/patch.py`. Toutes les corrections sont dans les sources des scripts, puis rebuild. niveau-4 non touché.
- [grave] Ramban cité contre l'ordre du séif ב sans sa conclusion. Source re-téléchargée (Sefaria, 23 déc.) : 'Hidouchei
  haRamban Meguila 22a, fin du passage « אבל המנהג שהנהיגו הגאונים … אלא שאין ליגע במה שהונהג על פי הגאונים ז״ל … וכבר שנינו אל
  ישנה אדם מפני המחלוקת » ; BH 423 « ומ״מ למעשה נסיים במה שכתב הרמב״ן … מסיים בזה הלשון אלא שאין ליגע … עכ״ל ». Vérifié : le
  niveau 2, section 4, porte cette conclusion (citation du BH en entier et machloket-box « Le Ramban … conclut qu'il ne faut pas
  toucher à ce qui a été établi selon les Gueonim »). Mesure (mesure-e15.py, Ramban/רמב״ן/Berechit/Bereishis/בראשית, Rachba
  compris) : 71 phrases ; énoncés de la position du Ramban contre l'ordre du séif sans conclusion = 6 par langue, tous corrigés :
  N2 introduction (« la question du Ramban … et les réponses »), N2 section 3 kashya-box (après « ועל כן פירש הוא נ״ר… »), N2
  section 3 carte du Taz (« והקשה הר״ן בשם הרמב״ן … מאי מהני תקנה »), N2 section 8 séif ב, N3 tableau des concepts (séif ב), N3
  tableau final (« Cas où les avis divergent »). Forme : FR « (il conclut toutefois / Le Ramban conclut toutefois qu'il ne faut
  pas toucher à l'usage établi selon les Gueonim : section 4) » (N3 : « niveau 2, section 4 » ; tableau final : « et la conclusion
  du Ramban, qu'il ne faut pas toucher… (section 4) ») ; HE « (ומסיים / והרמב״ן מסיים שאין ליגע במה שהונהג על פי הגאונים: פרק 4) »
  (N3 « רמה 2, פרק 4 » ; « ואת מסקנת הרמב״ן, שאין ליגע… (פרק 4) ») ; EN « (he concludes, however / The Ramban concludes, however,
  that one should not touch the custom established according to the Geonim: section 4) » (N3 « Level 2, section 4 » ; « and the
  Ramban's conclusion, that… (section 4) »). « Le Ramban » nommé là où « il » se lirait comme le Rachba ou le Ran. Laissés : les
  titres de la section 3 et leur entrée de sommaire (annonce de la section, qui porte la conclusion), la carte du Rachba (sa
  propre position), les phrases du BH en section 4 (conclusion dans le même paragraphe). N1 et index : aucun énoncé du Ramban
  contre l'ordre (le N1 ne le nomme que par la conclusion que rapporte le BH).
- [mineur] Eliya Rabba, récapitulatif de la section 7 du N2 : « on les ôte après la Kedoucha d'Ouva leTsion, avant « Yehi ratson » »
  (HE « חולצן אחר קדושת ובא לציון קודם «יהי רצון» », EN « they are removed after the Kedushah of Uva LeTziyon, before “Yehi
  ratzon” » — graphie de la page). 1 énoncé par langue (mesure : seul énoncé tronqué de l'ER sur les tefillin ; la citation de MB 25
  ס״ק נט au-dessus est entière).
- [mineur ×2] Renvoi du séif ד au N1 : « niveau 2 » → « niveau 2, section 7 » (HE « רמה 2, פרק 7 », EN « Level 2, section 7 »).
  Vérifié : titre de la section 7 du N2 « Les tefillin à Moussaf … (séif ד) ». 12 énoncés du corps + 2 d'entête (description,
  twitter, dans meta423n1.json) par langue ; plus aucun « niveau 2 » sans section après la forme courte du séif ד.
- [mineur] « Le Tour appelle cette manière de faire « doleg » » → « Le Tour tranche comme Rav, qui dit « doleg », et explique ce mot »
  (HE « הטור פוסק כרב, שאומר «דולג», ומבאר מילה זו », EN « The Tur rules like Rav, who says “doleg”, and explains this word ») : 2
  énoncés par langue (encadré « Ce que dit ce séif » et concepts-clés) ; la question de compréhension qui reposait sur la même
  lecture (« Comment le Tour appelle-t-il cette manière de faire ? ») devient « Selon quel avis le Tour tranche-t-il, et comment
  explique-t-il le mot « doleg » (section 2) ? » (HE « כדעת מי פוסק הטור, וכיצד הוא מבאר את המילה «דולג» (פרק 2)? », EN « Whose view
  does the Tur follow, and how does he explain the word “doleg” (section 2)? ») : 1 par langue.
- [mineur] N1 section 5, MB ס״ק ג : FR « termine à » → « termine jusqu'à « Ouvyom haChabbat » », EN « finish at » → « finish until »
  (forme du N2 EN) ; HE inchangé, il porte déjà « לסיים לשלישי עד «וביום השבת» », les mots de la MB. 1 énoncé en FR, 1 en EN.
Mesure finale (mesure-e15.py sur les pages construites) : « Tour appelle|Tur calls|הטור קורא|קורא הטור » 0 ; « termine à|finish
at » 0 ; Keter/כתר + « divergent/differ/חלוקים » sans « section 7/פרק 7 » : 0 au N1 (restent 3 phrases internes au N2, dans sa
section 7 même) ; Ramban/רמב״ן sans « ליגע/toucher/touch » ni phrase-source : 28 phrases, toutes des titres, des fragments de
phrases qui portent la conclusion dans le même paragraphe, ou des citations du BH suivies de sa conclusion.
Portes après correction : verifier-citations (fr,he,en) 394 examinées, 356 confrontées, 356 conformes, 0 variante, 0 réf. fausse,
0 introuvable, 38 sans réf. (identique à la passe 1 ; CSV dans s423-chk/citations-423-apres-coord.csv) · troncatures 0 trou,
0 coupure · encadres 0/39 · alignement 0 · langues 0 · balises 0 · classes 0 · liens-langue 0 · dénombrements 0 faux, 0 désaccord,
13 « à vérifier » (aucun dans le texte ajouté) · verify-chabbat-source 423 : 3 pages IDENTIQUE, découpe et parité conformes ·
canonical == og:url, JSON-LD parse, </html> final. Diff des pages avant/après : seulement N1, N2, N3 (9 fichiers), seules ces
corrections.
