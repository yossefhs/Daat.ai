# Décisions — Orah Haïm 426 (תכ״ו), Hilkhot Roch 'Hodech — ברכת הלבנה וזמנה

**Niveau 1 construit par script.** Script : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e16/s426/build426n1.py` ;
sources : `s426/n1-426-{fr,he,en}.body.html` (corps, marqueurs `{{SEIF:K}}`, `{{MB:K}}`, `{{Q:OUV:SIMAN:K:debut|fin}}`,
`{{QW:OUV:SIMAN:K:fragment}}`) et `s426/meta426n1.json` (entêtes). Charpente : `sources/shabbat/siman-424/niveau-1-base*.html`
(nav-spacer ; « précédent » → /oh/425/base). Toute correction du niveau 1 va dans ces sources, puis
`python3 oh366/memoire-e16/s426/build426n1.py` (depuis le scratchpad). Textes téléchargés : `s426/*.txt` (SA, MB, BH, TUR, BY,
MA, TAZ 426 ; Sanhedrin 41b, 42a).

**Niveau 2 construit par script.** Script : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e16/s426n2/build426n2.py` ;
sources : `s426n2/n2-426-{fr,he,en}.body.html` (corps ; marqueurs du niveau 1 + `{{T:OUV:SIMAN:K}}` = segment entier, lemme gras
retiré) et le dict META du script (title, description, og, twitter, JSON-LD). Charpente : `sources/shabbat/siman-424/niveau-2-lamdan*.html`
(nav-spacer ; « précédent » → /oh/425/lamdan). Résolveur importé de `s426/build426n1.py`. Textes téléchargés : `s426n2/*.txt`
(Rachi Sanhedrin 41b/42a, Soferim 20, Ba'h 426, Eliya Rabba 426, Yad Rama 41b/42a ; Ma'asseh Rav servi par l'API, §159). Toute
correction du niveau 2 va dans ces sources, puis `python3 oh366/memoire-e16/s426n2/build426n2.py` (depuis le scratchpad).
Copie des corps avant le réordonnancement selon l'ordre des séifim : `s426n2/avant-ordre/`.

## Mesures (Sefaria, 23 décembre 2026)
- Mehaber : 4 séifim (chapeau « ברכת הלבנה וזמנה. ובו ד סעיפים »), Maginei Eretz et Torat Emet 363.
- Gloses du Rama introduites par « הגה » : séif א (une), séif ב (deux : « הגה ודוקא… » jusqu'à « (מהרי״ל הל׳ י״ט) », puis
  « הגה ורוקד… » jusqu'à « (בחיי פרשת וישב וד״ע) »), séif ד (une). En petits caractères SANS « הגה » : séif ב « (מעומד) (טור) »,
  séif ג « (ואין לקדש אלא עד חצי כ״ט י״ב תשצ״ג מן המולד) (תשובת מהרי״ל) » — mêmes dans les deux éditions.
- Michna Beroura : 21 ס״ק, première entrée « (א) ». Ancres : א-ג séif 1 · ד-טז séif 2 · יז-יט séif 3 · כ-כא séif 4.
- Biour Halakha : 9 dibourim. Choul'han Aroukh HaRav : pas de siman 426 (niveau 4 = page-pont, cahier 0-quater / 0-quinquies).
- « ד״ע » (séif ב, deux fois) : l'édition Torat Emet 363 le développe « דִּבְרֵי עַצְמוֹ » ; « י״ה » : Torat Emet « יוֹם הַכִּפּוּרִים ».

## Choix de fond (une ligne chacun, avec la source)
- Gloses : décrites « introduite(s) par הגה » aux séifim א, ב (deux) et ד ; « (מעומד) (טור) » (séif ב) et la parenthèse du séif ג
  (« חצי כ״ט י״ב תשצ״ג ») ne sont attribuées à personne ; la page dit seulement que la MB les lit comme du Rama (ס״ק ו « בהג״ה »,
  ס״ק יט « להרמ״א »).
- « אין מברכין … אלא במוצאי שבת » (séif ב) traduit littéralement ; partout accompagné de MB ס״ק ד « למצוה מן המובחר … וכדמסיים בהג״ה »
  et de la condition du Rama (« ודוקא אם ליל מוצאי שבת הוא קודם י׳ בחדש »).
- « כשהוא מבושם ובגדיו נאים » : traduit « quand il est parfumé et que ses vêtements sont beaux » (pronom non restreint) ; résumés
  « parfumé et en beaux vêtements » (la glose « וכשמקדשין אותה בחול יש ללבוש בגדים נאים » vise la personne). Doute noté.
- MB ס״ק ז « ועכשיו אין נוהגין לדקדק בזה » : traduit « et maintenant » dans la citation, « de son temps » dans les résumés (règle du
  présent pour le passé) ; rattaché à la seule glose « בחול » sur laquelle il est ancré.
- Points renvoyés au niveau 2 (forme courte « les commentateurs divergent : niveau 2 », sans numéro de section — le niveau 2 n'est
  pas encore écrit ; le coordinateur doit vérifier que le niveau 2 les porte) :
  1. l'attente de la sortie du Chabbat (BH ד״ה במוצאי שבת : Ba'h, Ma'asseh Rav ; MB ס״ק כ) ;
  2. l'attente avant Yom Kippour (BH ד״ה ולא קודם יוהכ״פ : Levouch, Beit Méïr) ;
  3. la sortie de Tisha beAv ou d'un autre jeûne (MB ס״ק יא : « כ״ז לדעת רמ״א אבל דעת האחרונים… ») ;
  4. la sortie d'un Chabbat où tombe un Yom Tov (Taz ס״ק א : « וכן עיקר » ; MA ס״ק ז : « בענין אחר אין להקל » ; MB ס״ק יב) ;
  5. le regard porté vers la lune pendant la bénédiction (MB ס״ק יג : Chiyourei Knesset haGuedola, Sefer 'Haredim, MA au nom du Chla) ;
  6. la manière de compter les seize jours et celui qui a laissé passer le temps (MA ס״ק יב « מיום המולד » vs MB ס״ק יז ; BH ד״ה ולא ט״ז בכלל) ;
  7. le délai de sept jours du séif ד (MB ס״ק כ ; Taz ס״ק ג au nom du Ba'h ; Levouch ; MA ס״ק יג).
- MB ס״ק יא rendu avec ses conditions (goûter d'abord ; sortie de Kippour même avant de goûter ; Tisha beAv : pas sans chaussures)
  partout où l'avis des A'haronim est rapporté (encadré, cas pratique).
- MB ס״ק יב (« אם … יעבור הזמן בודאי מותר … וכן הוא מסקנת הפוסקים ») rendu ; le Taz (« וכן עיקר ») non rendu au niveau 1 (renvoi).
- MB ס״ק א renvoie au BH sur l'aveugle : la conclusion du BH (« וע״כ נראה לענין סומא דיותר טוב שלא יברך בעצמו… ») citée en section 5.
- Sources de la section 2 vérifiées sur Sefaria : Sanhedrin 42a (R. Yo'hanan ; tanna devei R. Ichmaël + Abaye ; Rav Yehouda), Sanhedrin 41b
  (« עד כמה מברכין… נהרדעי אמרי עד ששה עשר »), BY 426 (Agour ; R. Yossef Gikatilla), Tour 426 (Soferim ; « והלכתא כנהרדעי… »).
  Exode 15:16 (« תפול עליהם ») et Psaumes 84:12 (« שמש ומגן ה׳ ») vérifiés ; Psaumes 84:12 est aussi la référence de Torat Emet 363.
- HE : « חי וקים » (graphie de la source) dans la prose ; saut de ligne avant « ואומר שלוש פעמים » dans le ביאור du séif ב, pour que
  la citation « סימן טוב… » ne soit pas rattachée au « (טור) » qui précède (verifier-citations lit ligne par ligne).
- ס״ק à deux lettres écrits avec gershayim (« ס״ק י״ט ») selon le cahier 9.3 ; les modèles 416-424 écrivent « ס״ק יט ».
- Script : apostrophe, parenthèse et crochet de bord repris de la source quand l'extracteur les retire ; refus d'un extrait à cheval sur un <small>.

## Niveau 2 — choix de fond (une ligne chacun, avec la source)
- Plan (8 sections + texte), dans l'ordre des séifim et, dans chaque séif, des propositions : 1 bénédiction (séif א) · 2 glose du séif א
  (nuit, nuée, aveugle) · 3 « אלא במוצאי שבת » puis la condition du Rama (séif ב) · 4 avant TB/YK, endeuillé, sortie d'un jeûne, sortie d'un
  Chabbat-Yom Tov (glose du séif ב) · 5 « ותולה עיניו » puis « (מעומד) (טור) », puis la seconde glose · 6 jusqu'au seize, « מיום המולד »,
  « ולא ט״ז בכלל », puis la parenthèse (séif ג) · 7 sept jours, le toit (séif ד) · 8 récapitulatif (formes courtes + renvois).
- Renvois à donner au niveau 1 (qui écrit « niveau 2 » sans numéro) : attente de la sortie du Chabbat → sections 3 et 7 ; avant YK / avant TB /
  sortie d'un jeûne / sortie d'un Chabbat où tombe un Yom Tov → section 4 ; regard vers la lune → section 5 ; manière de compter et celui qui
  a laissé passer le temps → section 6 ; délai de sept jours → section 7.
- Ma'asseh Rav §159 (« וכן מקדשין קודם ט״ב וקודם יה״כ ») cité en entier : « avant Tisha beAv » devient un point disputé au niveau 2 ; le
  niveau 1 ne le signale pas (il ne dit disputé que « avant Yom Kippour ») — au coordinateur d'ajouter la réserve au niveau 1 (et 3, index).
- Ba'h : BH ד״ה במוצאי שבת le lit « שלא להחמיץ המצוה עד מו״ש » ; ses propres mots disent « ולקדש אותה במוצאי שבת לאחר שעברו עליה ג׳ ימים »,
  et le MA ס״ק יג le cite avec la sortie du Chabbat : la page rapporte la lecture du BH « selon le Biour Halakha » et cite le Ba'h lui-même.
- Taz ס״ק א « וכן עיקר ע״כ לא הביאו רמ״א » : rendu tel quel, « ע״כ » = « c'est pourquoi » ou « jusqu'ici », la page ne tranche pas, et note
  que le Rama imprimé porte la restriction (« ואין מקדשין אותה במוצאי שבת שחל בו י״ט »).
- MA ס״ק ז : la citation du Ba'h s'arrête à « עכ״ל » ; « אבל בענין אחר אין להקל » est rendu comme la parole du MA.
- BH ד״ה ונהנין מאורה : le passage « שז״ל בתשובתו … הרי בהדיא שצריך להביט בה » attribué au Radbaz (sujet de la phrase ; « מכל זה משמע לכאורה
  דפליג על רש״ל »), et non au Maharikach.
- Rachal sur l'aveugle : cité dans le Taz, segment 4 de Sefaria (après « תחת הגג »), adressé « (ט״ז תכ״ו ס״ק ד) », décrit « à la fin de ses
  gloses sur le siman » (numérotation imprimée non vérifiée).
- Coquilles signalées « ainsi dans le texte », non corrigées, dans les trois langues : BH « אהינו », BY « תליא תליא », BY « דמ״ם », MA
  « (בהגמ״י)[במגימ״י] ». Massekhet Soferim (Sefaria) porte « ובכלים נאים » quand le Tour cite « ובגדיו נאים » : signalé.
- La parenthèse du séif ג n'est attribuée à personne ; MB ס״ק ו (« בהג״ה ») et ס״ק יט (« להרמ״א ») la lisent comme le Rama ; le MA aussi
  écrit « לדברי רמ״א » (dans sa citation).
- MA ס״ק יב traduit avec deux crochets : « ביום ב׳ » = le seizième jour ; « תחלת ליל ב׳ » = deux semaines plus tard (selon MB ס״ק יט).
- « (מעומד) (טור) » : la page cite le Tour (« אמר אביי הלכך מברכין מעומד ») sans écrire « d'où » (pas de causalité fabriquée).
- Pas de Yad Rama cité directement (adresse « סנהדרין מ״ב ע״א » résolue vers la guemara par verifier-citations) : rapporté par le BH.
- Ba'h, Soferim, Ma'asseh Rav : sans entrée dans OUVRAGES → « sans réf. » à la porte, extraits par le résolveur (verbatim garanti).
- Portes (niveau 2, 23 décembre 2026) : verifier-citations fr,he,en 330 examinées, 302 confrontées, 302 conformes, 0 variante, 0 réf. fausse,
  0 introuvable, 28 sans réf. (Ba'h, Soferim, Ma'asseh Rav) ; « MB 426 ס״ק 40 » non recalable = faux positif de guématrie hors niveau 2 ;
  troncatures 0 trou, 0 coupure ; langues, balises, classes, liens-langue, url-langue, alignement (12 étiquettes), résidus : 0 ;
  dénombrements 0 faux, 6 « à vérifier » (« quatre séifim » : mesuré, chapeau « ובו ד סעיפים ») ; ancrage 1 confronté, 0 écart ;
  audit-simanim : 426 en erreur seulement pour N3/N4 absents.

## Niveau 3 et index (agent N3/index, 23 décembre 2026)
**Construits par script.** Niveau 3 : `/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e16/s426n3/build426n3.py`
(sources : `s426n3/n3-426-{fr,he,en}.body.html` + dict META du script ; charpente `sources/shabbat/siman-424/niveau-3-synthese*.html`,
nav-spacer, « précédent » → /oh/425/synthese). Index : `s426n3/build426idx.py` (dict T = source de vérité ; charpente
`sources/shabbat/siman-424/index*.html`, un seul voisin « ← Siman 425 — Roch 'Hodech qui tombe un Chabbat », pas de « suivant »,
carte N4 « page-passerelle » du gabarit inchangée). Résolveur importé de `s426/build426n1.py`. Toute correction : dans ces sources,
puis `python3 oh366/memoire-e16/s426n3/build426n3.py && python3 oh366/memoire-e16/s426n3/build426idx.py` (depuis le scratchpad).
- Réserves (forme courte + renvoi exact, partout, entêtes compris) prises au NIVEAU 2 (et non au niveau 1, qui n'a pas de numéros) :
  attente de la sortie du Chabbat → sections 3 et 7 ; sanctification avant Tisha beAv ET avant Yom Kippour (Ma'asseh Rav §159 pour
  Tisha beAv ; Levouch / Beit Méïr pour Yom Kippour), sortie de Tisha beAv ou d'un autre jeûne, endeuillé, sortie d'un Chabbat où
  tombe un Yom Tov → section 4 ; regard porté vers la lune, « mekhatfi » → section 5 ; manière de compter, celui qui a laissé
  passer le temps → section 6 ; délai de sept jours, raison de la glose sur le toit → section 7 ; « po'el emet » → section 1 ;
  aveugle, celui qui n'avait pas encore commencé quand la lune s'est couverte → section 2. Chaque renvoi relu contre les h2 du N2.
- Chabbat où tombe un Yom Tov : la divergence est rattachée au cas « quand on pourrait encore la sanctifier ensuite » (récapitulatif
  du N2 : Taz « וכן עיקר », Ba'h, MA « בענין אחר אין להקל ») ; quand le temps passerait, MB ס״ק י״ב rendue avec sa conclusion
  (« וכן הוא מסקנת הפוסקים »). Le N1 dit « sur la sortie d'un Chabbat où tombe un Yom Tov, les commentateurs divergent » sans ce
  cas : au coordinateur de l'aligner (ou de garder la forme du N1 ; voir doutes).
- Endeuillé : la divergence est rattachée au cas « dont le deuil ne s'achève pas avant le dix du mois » (récapitulatif du N2 : MA ס״ק ד
  vs Cha'arei Efrayim, MB ס״ק י״א ; BH « ולענ״ד הדין עם בעל שערי אפרים »), exposée en détail dans le seul tableau des cas pratiques.
- Forme courte, sans la solution d'un seul commentateur, dans les tableaux du N3 (leçon 382-424) : aveugle (la conclusion du BH, que
  donnent le N1 section 5 et le récapitulatif du N2, n'est PAS reprise au N3), nuée (R. 'Hayim Tsanzer / BH « יש לדחות קצת » non
  repris), sept jours (MB ס״ק כ réduite à « la plupart des A'haronim sont en désaccord avec ce délai »).
- MB ס״ק י״א (Rama vs « דעת האחרונים », avec « צריך לטעום קודם » et « שלא לקדש בלי מנעלים ») citée en entier, comme au N1 ; sortie de
  Yom Kippour « même avant d'avoir goûté » attribuée à ce que la MB rapporte des A'haronim, non au Rama.
- « (מעומד) » et la parenthèse du séif ג : « en petits caractères, sans הגה », attribués à personne, partout (entêtes compris) ; la MB
  lit la parenthèse comme le Rama (ס״ק י״ט). « Debout » : Abaye (Sanhedrin 42a), Rachi (N2 section 5).
- Vieillard qui ne peut se tenir debout : BH ד״ה ומברך מעומד (Yad Rama ; « ומשמע מזה » rendu « il en ressort ») ; « והיינו בדאפשר לו
  בלא״ה » attribué au Biour Halakha (« c'est-à-dire, écrit le Biour Halakha… ») — voir doutes.
- MB ס״ק ז « ועכשיו » : « de son temps » dans les résumés, « et maintenant [de son temps] » dans la traduction (comme le N1).
- Mnémonique ה-א-ע-א : premières lettres des séifim (séif א après le chapeau) ; ordre des concepts, pièges, cas et commandements =
  ordre des séifim et des propositions du séif ב (règle du 243).
- HE : saut de ligne avant « מברכין עד ט״ז » dans l'axiome (la porte lisait « ט״ז … רמה 2 » comme « Taz 426:245 » et rattachait la
  citation « דוד מלך ישראל חי וקים » à cette adresse fictive). Logo des pages -he/-en vers index-he/index-en (verifier-liens-langue).
- Portes (23 décembre 2026, état final) : alignement 12 fichiers, 0 anomalie ; citations fr,he,en sur le siman : 415 examinées, 382
  confrontées, 382 conformes, 0 variante / réf. fausse / introuvable / non résolue, 33 sans réf. (dont 5 au N3+index : 85 examinées,
  80 conformes) ; « MB 426 ס״ק 40 » non recalable = faux positif préexistant, absent du N3 et de l'index (vérifié sur copie isolée) ;
  troncatures siman 0 trou, 0 coupure (N3+index : 72 jugeables, 72 confrontées) ; dénombrements 0 faux, 0 désaccord, 9 « à
  vérifier » (« quatre séifim » mesuré : chapeau « ובו ד סעיפים » ; « four levels » du gabarit) ; langues, balises, classes,
  liens-langue, url-langue, résidus : 0 ; ancrage 2 conformes ; étiquettes 0 ; canonical = og:url, JSON-LD, </html> ×6.
- Niveau 4 : page-pont generee par scripts/gen-pont-oh.py --date 2026-12-24 --section rosh-chodesh 426 (lacune SAH confirmee par verify-oh-source.py) ; non retouchee a la main.

## Vérification allégée, passe 1 (arbitre, 23 décembre 2026)
Copie des pages et sources avant arbitrage : `oh366/memoire-e16/bak-arbitre1/` (rebuild préalable : pages identiques aux sources).
Toutes les corrections sont faites dans les SOURCES des scripts (n1-426-*.body.html, meta426n1.json, n2-426-*.body.html, META de
build426n2.py, n3-426-*.body.html, META de build426n3.py, dict T / *_REGLE de build426idx.py), puis les quatre builds relancés.
Niveau 4 (page-pont) non touché, identique octet pour octet.
- Obj. 1, 5, 9 (N1, « attente avant Yom Kippour » ; Tisha beAv présenté comme non discuté) — FONDÉE. Ma'asseh Rav §159 « וכן מקדשין
  קודם ט״ב וקודם יה״כ » ; BH ד״ה ולא קודם יוהכ״פ (Levouch : « יש לו לקיים המצוה בימים כאלו ») ; N2 section 4, N3 et index disent les
  deux disputés. Correction : partout au N1 (9 occurrences par langue, entêtes compris) « sur la sanctification avant Tisha beAv et
  avant Yom Kippour » / « בקידוש קודם תשעה באב וקודם יום הכפורים » / « on sanctifying before Tishah B'Av and before Yom Kippur » ;
  même rectification du mot « attente » dans le résumé du séif ב du N2 (« sur la sanctification avant Yom Kippour — et, selon le
  Ma'asseh Rav, avant Tisha beAv — »).
- Obj. 2, 7, 10 (N1, divergence sur le Chabbat où tombe un Yom Tov sans son cas) — FONDÉE. MB ס״ק י״ב « ויעבור הזמן בודאי מותר … וכן
  הוא מסקנת הפוסקים » ; Ba'h « ואין להקפיד אלא לכתחלה דאפשר לקדשה אח״כ » ; MA ס״ק ז « מאחר דא״א לקדשה אח״כ … אבל בענין אחר אין להקל ».
  Correction : au N1 (10 occurrences par langue, entêtes compris) la divergence est rattachée au cas « quand on pourrait encore la
  sanctifier ensuite » (forme de l'index et du N3) ; même rattachement dans les entêtes du N2 (description, og, twitter : « sur
  chacun » précisé) et dans son résumé du séif ב et son récapitulatif (section 8, « sur chacun de ces jours »).
- Obj. 6 (index et N3 : entête qui énonce l'interdit du Rama sans le cas où le temps passerait) — FONDÉE. Même preuve (MB ס״ק י״ב).
  Correction, forme courte, après l'énoncé « ni à la sortie d'un Chabbat où tombe un Yom Tov » : « (si le temps va passer, la Michna
  Beroura écrit qu'il est assurément permis de la sanctifier, ס״ק י״ב) » — dans *_REGLE de l'index (hero, description, og, twitter,
  JSON-LD), dans la META du N3, dans le schéma, l'axiome et le piège 5 du N3, dans les entêtes du N2, et au N1 (description, Sujet,
  tableau de la section 4, section 6, « Les jours écartés » de la section 8), trois langues.
- Obj. 3, 11 (N2 section 7, récapitulatif : « le Ba'h : mais pas si elle tombe avant trois ») — FONDÉE. Ba'h sur le Tour 426 (seg. 4)
  s'arrête à « ולקדש אותה במוצאי שבת לאחר שעברו עליה ג׳ ימים » ; la phrase « אבל אם מ״ש קודם ג׳ ימים אין מקדשין דיכולין להמתין עד מ״ש
  הבא כמ״ש ס״ב » est dans le MA ס״ק י״ג, après « וכ״כ הב״ח שלא להחמיץ המצוה ». Correction : « le Magen Avraham, après « et ainsi l'a
  écrit le Ba'h : ne pas laisser la mitsva s'aigrir », poursuit : mais pas si elle tombe avant trois [jours], car on peut attendre la
  sortie du Chabbat suivante (ס״ק י״ג) », trois langues. La traduction suivie de la citation du MA (même section) est laissée telle
  quelle : elle rend l'ordre du texte sans nommer de locuteur pour « אבל ».
- Obj. 4, 8 (N1 section 5 : seule la conclusion du BH sur l'aveugle, sans la MB ni la divergence) — FONDÉE. MB ס״ק א « וסומא חייב
  בקידוש הלבנה … כ״כ האחרונים ועיין בבה״ל » ; BH ד״ה ונהנין מאורה (Rachal ; Maharikach « חולק » ; MA, ER, Peri 'Hadach suivent le
  Rachal) ; N3 : forme courte. Correction : la citation du BH est RETIRÉE du N1 ; section 5 : la MB ס״ק א traduite (l'aveugle est tenu,
  raison, « ainsi l'ont écrit les A'haronim », renvoi au BH) puis « sur l'aveugle, les commentateurs divergent : niveau 2, section 2 » ;
  encadré du séif א : « voir la Michna Beroura (ס״ק א) : section 5 ; sur l'aveugle, les commentateurs divergent : niveau 2, section 2 ».
- Portes après correction : verifier-citations --langues fr,he,en sur le siman : 412 examinées (−3 : la citation du BH retirée du N1
  dans les trois langues), 379 confrontées, 379 conformes, 0 variante / réf. fausse / introuvable / non résolue, 33 sans réf. ;
  « MB 426 ס״ק 40 » = faux positif préexistant. verifier-troncatures : 0 trou, 0 coupure.

## Vérification allégée, passe 2 (arbitre, 24 décembre 2026)
Copie des pages et sources avant arbitrage : `oh366/memoire-e16/bak-arbitre2/` (rebuild préalable : pages identiques aux sources).
Corrections faites dans les SOURCES (n1-426-*.body.html, n2-426-*.body.html, n3-426-*.body.html ; script d'édition :
`scratchpad/edits426p2.py`), puis les quatre builds relancés. Index et niveau 4 (page-pont) inchangés, octet pour octet.
- Obj. 1 et 5 (N2 section 4, « ובכ״ה כ׳ » du MA ס״ק ו traduit « le Kol Bo ») — FONDÉES. Dans ce même siman, le MA écrit
  « (רדב״ז ח״א קנ״ז כ״ה) » (ס״ק ב), que l'Eliya Rabba ס״ק ו rend « כתב כנסת הגדולה בשם רדב״ז » ; et l'Eliya Rabba ס״ק ט״ז, sur
  ce passage-ci, écrit « ובסדר היום וכנסת הגדולה מתירין בכל מוצאי תעניות » puis la conclusion du MA. Le Kol Bo est écrit
  « הכלבו » en toutes lettres (BY, section 6). Correction : FR « le Knesset haGuedola [« כ״ה » ; l'Eliya Rabba, ס״ק ט״ז, le nomme en
  toutes lettres] » ; EN idem ; HE : crochet après la source « [כ״ה: כנסת הגדולה, וכך מפורש באליה רבה ס״ק ט״ז] ». Aucune autre
  occurrence (grep « Kol Bo / כלבו » sur les 15 fichiers : seule la citation du BY, juste).
- Obj. 2 (N3, concept « שבעת ימים » et piège 8 : « la MB écrit que la plupart des A'haronim sont en désaccord », sans sa propre
  conclusion) — FONDÉE. MB ס״ק כ poursuit « ולדידהו עכ״פ לאחר ג׳ ימים … אכן אם הג׳ לחודש הוא באחד מימי השבוע נכון להמתין עד מו״ש …
  הנוהג כן בודאי יש לו על מי לסמוך ». Correction par retrait, trois langues : la phrase de la MB est supprimée aux deux endroits ;
  reste « sur ce délai, les commentateurs divergent : niveau 2, section 7 » (forme du N1 ; le N2 section 7 et 8 rend la MB en entier).
- Obj. 3 (N1 encadré du séif א et cas pratique du nuage ; N2 récapitulatif : nuée sans la réserve) — FONDÉE. BH ד״ה ונהנין מאורה :
  R. 'Hayim Tsanzer (« אפילו לא התחיל עדיין לברך עד שנתכסה … יכול לכתחלה להתחיל ») et « ויש לדחות קצת » ; le N3 portait déjà la
  réserve. Correction, trois langues : N1 (encadré, cas pratique) « sur celui qui n'avait pas encore commencé quand la lune s'est
  couverte, les commentateurs divergent : niveau 2, section 2 » ; N2 section 8, même forme courte avant « sur l'aveugle » (renvoi
  « section 2 » commun). Les autres mentions (N1 concepts « voir la section 1 », N1 section 5, N3 récapitulatif) sont des renvois
  qui n'énoncent pas la règle.
- Obj. 4 (calcul de la MB ס״ק ו rattaché à la seule branche « après le dix ») — FONDÉE. MB ס״ק ו « צריך לחשוב אם ישארו עוד חמשה
  לילות … ממולד » et MA ס״ק ג « ולפי מ״ש ס״ג בהג״ה צריך לחשוב » : le calcul décide de l'attente ; le N2 section 3 le rattache à la
  règle d'attente. Correction, trois langues : arbre Q2 du N3 — la branche « avant le dix → on l'attend » porte « pour décider de
  l'attente, la MB écrit qu'il faut compter s'il restera encore cinq nuits … depuis le molad (ס״ק ו) », la branche « après » garde le
  seul Rama ; même ajout aux cas pratiques « avant le dix » du N1 et du N3. Laissés : l'encadré du N1 et le concept du N3 (la MB y est
  rendue à son ancrage, « אבל אם הוא אח״כ », en entier), le piège 4 et les cas « après le dix » (la MB écrite sur cette clause même).
- Portes après correction : verifier-citations --langues fr,he,en sur le siman : 412 examinées, 379 confrontées, 379 conformes,
  0 variante / réf. fausse / introuvable / non résolue, 33 sans réf. ; « MB 426 ס״ק 40 » = faux positif préexistant ;
  verifier-troncatures : 0 trou, 0 coupure.

## Corrections du coordinateur après les trois passes (24 décembre 2026)
Copie des pages avant correction : `oh366/memoire-e16/s426-avant-coord/` ; copie des sources : `oh366/memoire-e16/s426-src-avant-coord/`
(rebuild préalable : pages identiques à la copie, octet pour octet). Script d'édition : `oh366/coord426/edits426c.py` (remplacements
exacts à compte vérifié + insertion réglée) et `oh366/coord426/fix2.py` ; mesure par élément : `oh366/coord426/mesure-elem.py`.
Toutes les corrections dans les SOURCES (n1/n2/n3-426-*.body.html, meta426n1.json, META de build426n2.py et build426n3.py, T de
build426idx.py), puis les quatre builds. Niveau 4 (page-pont) inchangé, octet pour octet. Sources revérifiées sur Sefaria le
24 décembre (`oh366/memoire-e16/sefaria-coord426/` : Mishnah_Berurah.426, Magen_Avraham.426, Biur_Halacha.426, Taz 426).
- GRAVE, parité (twitter:description des N1 et N3 sans la réserve de la MB ס״ק י״ב) — FAITE. MB ס״ק י״ב vérifiée (« ויעבור הזמן בודאי
  מותר לקדש … וכן הוא מסקנת הפוסקים »). Ajout, après l'énoncé des jours écartés : « (à la sortie d'un Chabbat où tombe un Yom Tov, si le
  temps va passer, la Michna Beroura écrit qu'il est assurément permis de la sanctifier, ס״ק י״ב) » / « (במוצאי שבת שחל בו יום טוב, ואם
  יעבור הזמן, המשנה ברורה כותבת שבודאי מותר לקדש, ס״ק י״ב) » / « (on a Motzaei Shabbos on which Yom Tov falls, if the time would pass, the
  Mishnah Berurah writes that it is certainly permitted to sanctify it, ס״ק י״ב) ». Entêtes : twitter N1 et N3 (2 par langue). Mesure de
  TOUS les entêtes des 15 fichiers (title, description, og:*, twitter:*, JSON-LD) : 6 sans réserve avant (ces deux twitter × 3 langues),
  0 après. Corps, mesuré par élément : même ajout aux énoncés génériques des jours écartés qui ne la portaient pas — N1 « Ce siman
  traite », « La question fondamentale », « Le cœur du siman », « Pour les cas pratiques précis » (4) ; N2 résumé du séif ב (crochet) et
  sous-titre de la page (2) ; N3 mnémonique א, règle d'or, « cas où les avis divergent » (3) : 9 énoncés par langue. Restent sans la
  réserve, à dessein : le texte source (blocs SA), les traductions du Rama (N1 « Traduction » ; l'encadré qui suit la porte), les titres
  de section du N2 et la question de compréhension du N1 (« Quels jours le Rama écarte-t-il… ? »), qui n'énoncent pas de règle.
- « Avant le dix » (N3 arbre Q2, concept, et tous les énoncés) — FAITE, trois langues. Vérifié : MA ס״ק ג (« ומ״ש קודם י׳ בחדש ה״ק דהלילה
  הוא קודם יום י׳ דהיינו שיום א׳ הוא י׳ … אבל אם הוא אח״כ וכו׳ פי׳ שביום השבת הוא יום י׳ אין ממתינין ») ; MB ס״ק ו (« ר״ל שליל מו״ש הוא ליל
  י״א אין להמתין ») ; BH ד״ה אלא (« עד ליל עשירי צריך להמתין ויותר לא וכמו שכתב בהג״ה לענין מוצאי שבת »). Les trois vont dans le même sens
  (le MA écarte lui-même le « משמע » qu'il relève d'abord) ; la page ne dit pas qu'il n'y a pas d'autre avis. Précision ajoutée, attribuée :
  « (selon le Magen Avraham, ס״ק ג, et la Michna Beroura, ס״ק ו, la nuit du dix compte comme avant, la nuit du onze comme après) » — EN
  « according to the Magen Avraham, ס״ק ג, and the Mishnah Berurah, ס״ק ו, the night of the tenth counts as before, the night of the eleventh
  as after » — HE « לפי המגן אברהם, ס״ק ג, והמשנה ברורה, ס״ק ו, ליל העשירי נחשב קודם, וליל י״א — אחר כך » ; fondue dans la parenthèse
  suivante quand il y en a une (« … comme après ; sur cette attente, les commentateurs divergent : … ») ; entre crochets dans les traductions
  du Rama. Occurrences dans les pages, par langue : index 5 (hero, description, og, twitter, JSON-LD), N1 16, N2 6, N3 16, plus la branche
  « Elle est après » de l'arbre Q2 (« la nuit du onze, selon … ») : 44 par langue. Exclus à dessein : l'endeuillé (règle propre du MA ס״ק ד,
  « עד י׳ בחדש … ליל י״א »), la lecture du MA citée au N2 section 3, les mots-clés, le texte source. HE N3 : la précision posée d'abord sur
  le titre du concept (« קודם עשרה בחודש (הגהת הרמ״א) ») a été retirée et placée au piège 3, comme en FR/EN.
- N1, crochet « vingt-neuf » — FAITE : « la moitié de vingt-neuf [jours], douze [heures] » / « עד חצי כ״ט [ימים,] י״ב [שעות] » / « half of
  twenty-nine [days], twelve [hours] » (1 par langue).
- Abaye (N1 encadré du séif ב et concept ; N3 concept et cas du fidèle âgé ; les deux objections) — FAITE. Sanhedrin 42a vérifié
  (« תנא דבי רבי ישמעאל … אמר אביי: הלכך נימרינהו מעומד ») ; N2 section 5 porte « Abaye le tire de l'enseignement de l'école de Rabbi
  Ichmaël ». « Dans la guemara, Abaye conclut, de l'enseignement de l'école de Rabbi Ichmaël, qu'on dit ces bénédictions debout (Sanhedrin
  42a, section 2 ; niveau 2, section 5) » (N1) / « (Sanhedrin 42a ; niveau 2, section 5) » (N3) ; HE « אביי מסיק/לומד מדברי תנא דבי רבי
  ישמעאל שאומרים ברכות אלה מעומד (…; רמה 2, פרק 5) » ; EN « Abaye concludes, from the teaching of the school of Rabbi Yishmael, that … ».
  4 énoncés par langue (aucune autre occurrence).
- N2 section 7, récapitulatif du Taz — FAITE. Taz ס״ק ג vérifié. Le récapitulatif donne maintenant la règle du Levouch que le Taz rapporte
  (même si la première sortie du Chabbat tombe le cinq du mois, avec une lumière abondante et douce, on s'appuie sur Rabbénou Yona et l'on
  bénit ; on n'attend pas après sept jours pour bénir en semaine, ni une sortie du Chabbat qui serait après plus de onze jours) puis « et
  écrit que c'est ce qui lui paraît pour la pratique », puis le principe (1 par langue ; condensation, sans guillemets).
- N2 section 6, MB ס״ק י״ז — FAITE en FR et EN (la page HE cite le texte seul, sans traduction) : « au milieu du dimanche [יום הראשון], il est
  permis de sanctifier la nuit du lundi [ליל יום שני ; deux semaines plus tard, le seizième jour] » ; EN « in the middle of Sunday [יום
  הראשון] … on the night of Monday [ליל יום שני; two weeks later, the sixteenth day] ». MB ס״ק י״ז vérifiée. Les mots ajoutés sont tous
  entre crochets.
- N2 section 8, « chacun de ces jours » — FAITE : « sur chacun des jours où il écrit qu'on ne la sanctifie pas (…) » / « בכל אחד מן הימים
  שהוא כותב שאין מקדשין בהם (…) » / « on each of the days on which he writes that one does not sanctify it (…) » (1 par langue).
- N2 HE section 3, crochet sur « בהג״ה » — FAITE : après la référence de la MB ס״ק ו, « [״בהג״ה״: המשנה ברורה קוראת בסוגריים שבסעיף ג את
  הרמ״א.] » (forme du N3 HE, « קוראת בזה את הרמ״א »).
- Objections non appliquées : aucune.
- Mesure finale (pages construites, `mesure-elem.py`) : entêtes portant les jours écartés sans « ס״ק י״ב » : 0 ; énoncés de « avant / après
  le dix » sans la précision : 0 hors exclusions déclarées (l'endeuillé : N2 « Sur quoi portent les divergences » ×3 langues, N3 concept de Tisha beAv et « cas où les avis divergent » en FR et EN — en HE, « עד עשרה בחודש », hors du motif ; mots-clés de l'index FR et EN). Diff pages avant/après :
  seuls les passages ci-dessus ; niveau-4-daat-harav* : 0 ligne changée.
- Portes, avant → après (sorties identiques, ligne à ligne) : verifier-citations fr,he,en 412 examinées, 379 confrontées, 379 conformes,
  0 variante / réf. fausse / introuvable / non résolue, 33 sans réf. → identique (CSV identique hors numéros de ligne, déplacé dans
  `s426-chk/`) ; troncatures 0 trou, 0 coupure ; encadrés 86, 0 hors séif ; alignement 12 étiquettes, 0 anomalie ; langues, balises,
  classes, liens-langue : 0 ; dénombrements 0 faux, 0 désaccord, 9 à vérifier ; verify-chabbat-source 426 : 0 divergence.
- Doute pour le Rav : le Levouch rapporté par le Taz (« ולא ימתין על מ״ש שיהיה יותר מי״א ימים ») pourrait compter autrement que le MA et la MB
  (nuit du onze : on n'attend pas) ; la page le rend sans l'interpréter, sous le renvoi « sur l'attente, les commentateurs divergent ».

## Corrections du coordinateur après la confirmation c1 (24 décembre 2026)
Copie des pages avant correction : `oh366/memoire-e16/s426-avant-c2/` ; copie des sources : `oh366/memoire-e16/s426-src-avant-c2/`
(rebuild préalable des quatre builds : pages identiques à la copie, octet pour octet). Scripts d'édition : `oh366/coord426c2/edits426c2.py`
(remplacements à compte vérifié, motif tolérant les coupures de littéraux Python) et `oh366/coord426c2/edits426c2b.py` ; mesure des entêtes :
`oh366/coord426c2/reserves-entetes.py`. Toutes les corrections dans les SOURCES (n1/n2/n3-426-*.body.html, meta426n1.json, META de
build426n2.py et build426n3.py, T de build426idx.py), puis les quatre builds. Niveau 4 (page-pont) inchangé, octet pour octet. Sources
revérifiées sur Sefaria le 24 décembre par `scripts/sefaria-extrait.py` : Rama 426:2 « ואין מקדשין אותה במוצאי שבת שחל בו י״ט », Taz ס״ק א
(« כגון חג השבועות ש[חל בא׳] »), MA ס״ק ג, MB ס״ק ו, י״ז, כ.
- G1 (« à la sortie d'un Chabbat où tombe un Yom Tov ») — FAITE, FR et EN ; HE inchangé (formule de la source « במוצאי שבת שחל בו יום טוב »).
  FR « à la sortie du Chabbat quand Yom Tov tombe ce soir-là » ; « … où tombe un Yom Tov (,) quand on pourrait » → « … quand Yom Tov tombe
  ce soir-là et qu'on pourrait » (et « et qu'il serait encore possible ») pour éviter « quand … quand » ; titre et sommaire du N2 section 4
  « à la sortie d'un jeûne, et à la sortie du Chabbat quand Yom Tov tombe ce soir-là ». EN « (on) Motzaei Shabbos when Yom Tov falls that night »
  (N2 garde sa graphie « Motza'ei ») ; « … falls (,) when one could / when it would » → « … falls that night and one could / and it would » ;
  N2 section 4 « on the night after a fast, and on Motza'ei Shabbos when Yom Tov falls that night ». Mesure dans les pages : ancienne forme
  72 → 0 en FR, 72 → 0 en EN (index 10, N1 25, N2 15, N3 22, entêtes compris : meta426n1.json, META, T) ; nouvelle forme 72 par langue.
  Les autres mentions de Yom Tov (MB ס״ק ה et י״ב, Maharil rapporté au N2) visent d'autres cas et sont justes : inchangées.
- G2 (N3, arbre Q5, seconde branche) — FAITE, trois langues : « sur la manière de compter ce temps, et sur celui qui l'a laissé passer, les
  commentateurs divergent : niveau 2, section 6 » / « on how this time is counted, and on one who has let it pass, the commentators differ: Level 2,
  section 6 » / « בדרך חשבון הזמן הזה, ובמי שעבר עליו הזמן, המפרשים חלוקים: רמה 2, פרק 6 » (formes déjà employées par le site). MESURE par élément de
  tous les énoncés du seize (« le seize non compris / Le seize / seize, ou » et équivalents) sans la réserve sur la manière de compter : deux de
  plus portaient la seule réserve sur celui qui a laissé passer le temps — l'entrée « Le seize non compris » des concepts du N1 et l'entrée
  « ולא י״ו בכלל » des concepts du N3 — corrigées à l'identique (edits426c2b.py), 1 par langue et par niveau. Restent, à dessein : les
  traductions du séif ג (N1 « Traduction »), la section 6 du N2 elle-même (c'est là que la divergence est exposée).
  Total : 3 énoncés par langue.
- G3, G4 (twitter:description du N1) — FAITES, trois langues, dans meta426n1.json : « (sur la manière de compter ce temps, et sur celui qui l'a
  laissé passer, les commentateurs divergent : niveau 2) » / « (on how this time is counted, and on one who has let it pass, the commentators
  differ: Level 2) » / « (בדרך חשבון הזמן הזה, ובמי שעבר עליו הזמן, המפרשים חלוקים: רמה 2) » (1 par langue). MESURE de tous les entêtes des 12 pages
  (description, og:description, twitter:description, JSON-LD), chaque règle confrontée à sa réserve : seize → « laissé passer » ET « manière de
  compter » ; cas de Yom Tov → « ס״ק י״ב » ; avant le dix → précision du MA/MB ET réserve sur l'attente ; sept jours, autre jeûne, regard → réserve ;
  toit → « a priori / lechatchilah ». Avant : 3 entêtes sans réserve (twitter du N1 × 3 langues), hors M1 ; après : 220 confrontations, 0 manque
  (les variantes de forme « on how to count, and on one who let the time pass », « באופן החשבון, ובמי שעבר הזמן », « lechatchilah » du N2 et de l'index
  EN lues une à une : réserve présente).
- M1, M5, M9 (attribution des deux moitiés de la précision du dix) — FAITE, trois langues, substitution d'une même chaîne : FR « selon le Magen
  Avraham, ס״ק ג, la nuit du dix compte comme avant ; selon lui et la Michna Beroura, ס״ק ו, la nuit du onze comme après » ; HE « לפי המגן אברהם, ס״ק
  ג, ליל העשירי נחשב קודם; לפיו ולפי המשנה ברורה, ס״ק ו, ליל י״א — אחר כך » ; EN « according to the Magen Avraham, ס״ק ג, the night of the tenth
  counts as before; according to him and the Mishnah Berurah, ס״ק ו, the night of the eleventh as after ». La consigne écrivait « (ס״ק ג) » entre
  parenthèses ; la précision étant toujours elle-même entre parenthèses ou entre crochets, les références restent entre virgules (forme du site),
  pour éviter des parenthèses imbriquées : même contenu. Ancienne forme dans les pages : 43 → 0 par langue (37 dans les sources) ; nouvelle forme
  42 par langue (index 5, N1 16, N2 6, N3 15 ; la 43e est l'occurrence du titre retirée par M3). La branche « Elle est après (la nuit du onze, selon
  le MA et la MB) » de l'arbre Q2 attribue juste : inchangée.
- M2 (titre du piège 7 du N3) — FAITE : « Bénir au-delà de la limite du séif ג. » / « Blessing beyond the limit of seif ג. » / « לברך אחר הגבול
  שבסעיף ג. » ; corps inchangé (1 par langue).
- M3, M7, M10 (N3 section 3, parenthèse répétée) — FAITE : retirée du titre de l'étape, gardée dans le corps (1 par langue).
- M4 (piège 4 du N3, cas « après le dix » du N1 et du N3) — FAITE, fondue dans la parenthèse de la précision : « … la nuit du onze comme après ;
  sur l'attente de la sortie du Chabbat, les commentateurs divergent : niveau 2, sections 3 et 7 » / « …; on waiting for Motzaei Shabbos, the
  commentators differ: Level 2, sections 3 and 7 » / « …; בהמתנה למוצאי שבת המפרשים חלוקים: רמה 2, פרקים 3 ו־7 » (3 par langue). MESURE par élément
  des énoncés « après le dix / après » sans réserve sur l'attente : restent les seules traductions du Rama (N1) et la branche « Elle est après » de
  l'arbre Q2 du N3, couverte par la ligne commune « Sur l'attente de la sortie du Chabbat → les commentateurs divergent : niveau 2, sections 3 et 7 ».
- M6 (N2 section 7, récapitulatif de la MB ס״ק כ) — FAITE, trois langues : « … celui qui se conduit ainsi a certainement sur qui s'appuyer ; et
  surtout en hiver et aux jours de pluie, celui qui s'empresse de sanctifier est digne d'éloge (ס״ק כ) » ; HE « והנוהג כן בודאי יש לו על מי לסמוך;
  ובפרט בימי החורף וגשם, הזריז לקדש הרי זה משובח (ס״ק כ) » ; EN « … certainly has on whom to rely; and especially in winter and on rainy days, one who
  hastens to sanctify is praiseworthy (ס״ק כ) ». MB ס״ק כ vérifiée sur Sefaria. Mesure (hiver / pluie / משובח, 15 fichiers) : la traduction de la
  citation (N2 section 7) et la section 8 rendaient déjà juste ; aucune autre occurrence.
- M8 (N2 HE, MB ס״ק י״ז) — FAITE : « [״בליל יום שני״: כעבור שני שבועות, היום השישה עשר] » après la référence (1, HE seul, parité avec FR et EN).
- M11 — NON APPLIQUÉE, sur consigne (précision facultative de « the night of the tenth ») ; versée aux doutes.
- Mesure finale : formes anciennes de G1 (FR, EN) et de M1 (trois langues) : 0 dans les pages ; entêtes : 220 confrontations, 0 réserve
  manquante ; énoncés du seize sans réserve sur le compte : 0 hors traductions et N2 section 6. Diff pages avant/après (mots) : seuls les passages
  ci-dessus ; niveau-4-daat-harav* : 0 ligne changée ; JSON-LD valide, canonical == og:url, </html> en fin de fichier.
- Portes, avant → après (identiques) : verifier-citations fr,he,en 412 examinées, 379 confrontées, 379 conformes, 0 variante / réf. fausse /
  introuvable / non résolue, 33 sans réf. (« MB 426 ס״ק 40 » = faux positif préexistant ; CSV dans `s426-chk/citations-sources-shabbat-siman-426-c2.csv`) ;
  troncatures 0 trou, 0 coupure ; encadrés 86, 0 hors séif ; alignement 12 étiquettes, 0 anomalie ; langues, balises, classes, liens-langue : 0 ;
  dénombrements 0 faux, 0 désaccord, 9 à vérifier ; verify-chabbat-source 426 : 3 pages IDENTIQUES, 0 divergence.
- Doute (M11) : « la nuit du dix » / « the night of the tenth » peut se lire comme le soir qui suit le dixième jour ; l'hébreu « ליל העשירי » est sans
  ambiguïté. Une précision « la nuit qui ouvre le dix (quand le dimanche est le dix) » à une première occurrence serait utile ; non faite.

## Corrections du coordinateur après la confirmation c2 (24 décembre 2026)
Copie des pages avant correction : `oh366/memoire-e16/s426-avant-c3/` ; copie des sources : `oh366/memoire-e16/s426-src-avant-c3/` (rebuild
préalable des quatre builds : pages identiques à la copie, octet pour octet). Script d'édition : `oh366/coord426c3/edits426c3.py` (remplacements
à compte vérifié, arrêt si le compte diffère ; motif tolérant les coupures de littéraux Python) ; mesure par élément : `oh366/coord426c3/ou.py`,
diff par mots : `oh366/coord426c3/wdiff.py`, réserves des entêtes : `oh366/coord426c3/reserves-entetes-c3.py` (motif « nuit qui ouvre le dix »).
Toutes les corrections dans les SOURCES (n1/n2/n3-426-*.body.html, meta426n1.json, META de build426n2.py et build426n3.py, T de build426idx.py),
puis les quatre builds. Niveau 4 (page-pont) inchangé, octet pour octet. Sources revérifiées : MA ס״ק ג et MB ס״ק ו (`dl426/`, « דהלילה הוא קודם
יום י׳ דהיינו שיום א׳ הוא י׳ … שביום השבת הוא יום י׳ אין ממתינין » ; « ר״ל שליל מו״ש הוא ליל י״א ») ; MA ס״ק י״ב « תחלת ליל ב׳ » ; MB ס״ק י״ב
« בליל שבת », י״ז « בליל יום שני », י״ט « בתחלת ליל שני » ; BH ד״ה ולא ט״ז בכלל « יקדש בליל ט״ז » ; MA ס״ק ג « ליל ט״ו » ; SA 426:2-3.
- G1 (« ליל (יום) שני ») — FAITE, FR et EN ; HE inchangé (ליל שני est sans ambiguïté). N2 FR : MA ס״ק י״ב « au début de la nuit qui ouvre le lundi
  [ליל ב׳ : le dimanche soir ; deux semaines plus tard, …] » ; MB ס״ק י״ז « la nuit qui ouvre le lundi [ליל יום שני : le dimanche soir ; deux semaines
  plus tard, le seizième jour] » ; MB ס״ק י״ט « au début de la nuit qui ouvre le lundi [ליל שני : le dimanche soir] ». N2 EN : « the night that opens
  Monday [ליל ב׳: Sunday night; …] », « [ליל יום שני: Sunday night; …] », « at the beginning of the night that opens Monday [ליל שני: Sunday night] »
  (l'ancien « Sunday night [the night of Monday] » remplacé). N1 : « [ליל שני : le dimanche soir] » / « [ליל שני: Sunday night] », pour la parité
  avec le N2. Écart déclaré : « au début » n'est posé que là où la source dit « תחלת » (MA ס״ק י״ב, MB ס״ק י״ט), pas pour la MB ס״ק י״ז (« בליל יום
  שני ») ; le crochet du MA porte le mot du MA, « ליל ב׳ ». 4 énoncés par langue (FR, EN).
- G2 (« la nuit du dix / du onze ») — FAITE. Chaîne remplacée partout, 42 par langue (index 5, N1 16, N2 6, N3 15) : FR « selon le Magen Avraham,
  ס״ק ג, la nuit qui ouvre le dix compte comme avant ; selon lui et la Michna Beroura, ס״ק ו, la nuit qui ouvre le onze, comme après » ; EN
  « according to the Magen Avraham, ס״ק ג, the night that begins the tenth counts as before; according to him and the Mishnah Berurah, ס״ק ו, the
  night that begins the eleventh, as after ». Ancrage du MA « — quand le dimanche est le dix — » / « — when Sunday is the tenth — » sur 16 des 42
  par langue : chaque champ d'entête qui porte la précision (index : description, og, twitter, JSON-LD, et le héros, qui vient de la même chaîne T ;
  N1 : description, twitter ; N2 et N3 : description, og, twitter) et la première occurrence du corps de chaque niveau (vérifiée avant toute autre,
  par position). Tirets au lieu des parenthèses de la consigne : la précision est toujours déjà entre parenthèses ou crochets (même choix qu'en c2 pour
  les ס״ק) ; même contenu. HE : « ליל העשירי », « ליל י״א » inchangés ; pour la parité de contenu, l'ancrage « — כשיום ראשון הוא העשירי — » est posé aux
  mêmes 16 places (écart déclaré à la lettre de la consigne, qui disait le HE « tel quel » ; doute ci-dessous). Autres nuits datées, FR et EN, mesurées
  et corrigées à l'identique : « nuit du onze » 6 (N1 MB ס״ק ו ; N2 MB ס״ק ו et l'endeuillé ; N3 branche « Elle est après », MB ס״ק ו, l'endeuillé), « nuit
  du dix » 2 (N2 : BH/Echel Avraham « jusqu'à la nuit qui ouvre le dix », 'Hayei Adam). Même famille, hors de la lettre de la consigne, corrigées et
  déclarées : « nuit du quinze » 5 (N2 : MA ס״ק ג, Ba'h, Maharil, Souccot) et « nuit du seize » 2 (N2 : BH « בליל ט״ז ») → « nuit qui ouvre le quinze /
  le seize » ; EN « night that begins the fifteenth / sixteenth ». Total « nuits datées » hors chaîne : 15 par langue (FR, EN).
- G3 (et M1, même point) — FAITE : N1 EN, cas pratique « Motzaei Shabbos is a Yom Tov night, and the moon has not yet been sanctified » (forme du N3
  EN). Mesure « eve of Yom Tov », « Yom Tov eve », « erev » sur les cinq pages anglaises : 1 → 0.
- M2 — FAITE, trois langues : og:description du N2 « à la sortie de Tisha beAv ou d'un autre jeûne » / « on the night after Tishah b'Av or another
  fast » / « במוצאי תשעה באב או שאר תענית » (1 par langue). La mesure a trouvé la même condensation au titre et au sommaire de la section 4 du N2
  (« l'endeuillé ; à la sortie d'un jeûne, et … ») : corrigés à l'identique (2 par langue). Total 3 par langue.
- M3 (ordre du Rama) — FAITE, trois langues : la sortie de Yom Kippour suit « ni avant Yom Kippour », puis « mais non à la sortie de Tisha beAv ou
  d'un autre jeûne, ni à la sortie du Chabbat quand Yom Tov tombe ce soir-là » (HE « ובמוצאי יום הכפורים מקדשין, אבל לא במוצאי תשעה באב או שאר תענית,
  ולא במוצאי שבת שחל בו יום טוב », ordre et tournure du Rama). Sources : T de build426idx.py (héros, description, og, twitter, JSON-LD), meta426n1.json
  (description), corps du N1 (« Sujet »), META de build426n3.py (description, og) ; la mesure a trouvé en plus le récapitulatif du N2 (section 8,
  « … et on la sanctifie à la sortie de Yom Kippour, car on est alors dans la joie (séif ב) »), remis dans l'ordre avec sa raison. Là où la phrase
  enchaînait deux parenthèses, la note de la MB ס״ק י״ב et la réserve « sur la sanctification avant Tisha beAv … les commentateurs divergent : niveau
  2, section 4 » sont fondues dans une seule parenthèse (rien de retiré). 10 énoncés par langue dans les pages (index 5, N1 2, N2 1, N3 2). Mesure :
  énoncés où la sortie de Yom Kippour suit le cas de Yom Tov : 30 → 0.
- M5 (« מיום ») — FAITE : « seize depuis le molad » → « seize depuis le jour du molad » (FR 11 : N1 6, N2 5, entêtes compris), « sixteenth from the
  molad » → « … from the day of the molad » (EN 11), « ט״ז מן המולד » → « ט״ז מיום המולד » (HE 6, N1 ; le N2 HE portait déjà מיום). Réserve conservée
  partout. Non touchés, à dessein : la mesure du Rama « … 793 parts depuis le molad » (« מן המולד ») et les « trois jours depuis le molad ».
- M6 — FAITE : FR « on ne la sanctifie pas le vendredi soir (ליל שבת) » (N1 et N2, 2) ; EN N2 « on Friday night » (1, comme le N1 EN).
- M4 — NON APPLIQUÉE (aucune correction demandée). M7 — NON APPLIQUÉE : le twitter:description des pages-ponts vient du générateur commun
  (gen-pont-oh.py), hors du lot ; versée aux doutes. M8 — NON APPLIQUÉE (accord du genre de « המשנה ברורה » au N2 HE, style).
- Mesure finale (pages construites) : « nuit du dix/onze/quinze/seize/lundi », « night of the tenth/eleventh/fifteenth/sixteenth », « night of
  Monday », « Monday night », « lundi soir », « la nuit du Chabbat », « night of Shabbos », « eve of Yom Tov », « sortie d'un jeûne », « after a fast »,
  « במוצאי תענית, », « seize depuis le molad », « sixteenth from the molad », « ט״ז מן המולד » : 0 chacun ; `mesure-e16.py` sur les mêmes familles :
  TOTAL 0 ; ordre Yom Tov → Yom Kippour : 0 ; entêtes (reserves-entetes-c3.py) : 223 confrontations, 0 réserve manquante (220 avant : trois de plus,
  l'og du N2 portant désormais « autre jeûne », avec sa réserve). Diff pages avant/après (mots) : seuls les passages ci-dessus ; niveau-4-daat-harav* :
  identiques ; JSON-LD valide sur les 15 pages, canonical == og:url, </html> en fin de fichier, aucun guillemet ASCII dans un mot hébreu.
- Portes, avant → après (sorties identiques, ligne à ligne) : verifier-citations fr,he,en 412 examinées, 379 confrontées, 379 conformes, 0 variante /
  réf. fausse / introuvable / non résolue, 33 sans réf. (« MB 426 ס״ק 40 » = faux positif préexistant ; CSV `s426-chk/citations-426-{avant,apres}-c3.csv`) ;
  troncatures 0 trou ; encadrés 0 hors séif ; alignement 0 écart ; langues, balises, classes, liens-langue : 0 ; dénombrements 0 faux ;
  verify-chabbat-source 426 : 3 pages IDENTIQUES, 0 divergence.
- Doutes : (1) l'ancrage hébreu « כשיום ראשון הוא העשירי » est posé pour la parité alors que la consigne disait le HE « tel quel » — à retirer si le
  coordinateur préfère la lettre ; (2) « la nuit du jeûne » (Magen Avraham sur « או שאר תענית », « בליל תענית », N2 FR ; EN « the night of the fast ») et « la nuit du premier [jour]
  de Souccot » (Ba'h, « ליל א׳ של סוכות ») n'ont pas été touchées : pas de numéro de jour, mais la même question de lecture peut se poser ; (3) M7, le
  twitter:description des pages-ponts, est à traiter dans gen-pont-oh.py pour toutes les pages-ponts.

## Corrections du coordinateur après la confirmation c3 (24 décembre 2026)
Copie des pages avant correction : `oh366/memoire-e16/s426-avant-c4/` ; copie des sources : `oh366/memoire-e16/s426-src-avant-c4/` (rebuild préalable des
quatre builds : pages identiques à la copie, octet pour octet). Script d'édition : `oh366/coord426c4/edits426c4.py` (remplacements exacts, compte vérifié,
arrêt si différent) ; relevé de la famille : `oh366/coord426c4/nuits.py` (sorties `nuits-avant.txt`, `nuits-apres.txt`). Corrections dans les SOURCES
(n1-426-*.body.html, n2-426-*.body.html, n3-426-*.body.html), puis les quatre builds. Index et niveau 4 (page-pont) inchangés, octet pour octet. Sources
revérifiées sur Sefaria le 24 décembre (`scratchpad/dl426c4/`) : MA 426 ס״ק ז « וב״ח כ׳ שפעם א׳ לא נראית הלבנה עד ליל א׳ של סוכות » ; Ba'h sur le Tour 426
« לא היתה נראה עד ליל ט״ו והיינו מקדשין אותה בליל י״ט … יש לברך בליל ט״ו » ; MA ס״ק ו « לקדש בליל תענית … יקדשו בליל התענית » ; Eliya Rabba 426 ס״ק ט״ז
« מתירין בכל מוצאי תעניות … יקדשו בליל תענית (מגן אברהם) » ; MB ס״ק י « עד מו״ש שהוא י״ב לחודש », ס״ק י״א « עד הלילה שלאחריה שהוא י״ב לחודש ».
- G1, G2, M1 (N2 section 4, MA ס״ק ז, « ליל א׳ של סוכות ») — FAITE, FR et EN ; HE inchangé. FR « jusqu'à la nuit qui ouvre le premier [jour] de Souccot
  [ליל א׳ של סוכות : la nuit qui ouvre le quinze] » ; EN « until the night that begins the first [day] of Sukkos [ליל א׳ של סוכות: the night that begins the
  fifteenth] ». 1 énoncé par langue.
- Famille « nuit datée par un jour », mesurée sur les pages FR et EN des 15 fichiers (corps et entêtes ; 233 occurrences relevées par nuits.py, toutes lues),
  corrigée à parité FR/EN là où la tournure se lit comme le soir qui SUIT le jour quand la source vise la nuit qui l'OUVRE :
  · N2, Ba'h « בליל י״ט » : « la nuit de Yom Tov » / « on the night of Yom Tov » → « la nuit qui ouvre Yom Tov » / « on the night that begins Yom Tov » (1 + 1) ;
  · MB ס״ק י « מו״ש שהוא י״ב לחודש » (N1 et N2) : « la sortie du Chabbat, qui est le douze du mois » / « Motza(e)i Shabbos, which is the twelfth of the month »
    → « la sortie du Chabbat, la nuit qui ouvre le douze du mois » / « Motza(e)i Shabbos, the night that begins the twelfth of the month » (2 + 2) ;
  · MB ס״ק י״א « הלילה שלאחריה שהוא י״ב לחודש » (N1 et N2) : « la nuit d'après / suivante, qui est le douze du mois » / « the night after / the following night,
    which is the twelfth of the month » → « … qui ouvre le douze du mois » / « … which begins the twelfth of the month » (2 + 2).
  Laissées, avec la raison : « la nuit de la sortie du Chabbat » / « the night of Motza(e)i Shabbos » (ליל מוצאי שבת : nuit qui suit le Chabbat par définition) ;
  « le vendredi soir (ליל שבת) » / « Friday night » (le soir du vendredi ouvre le Chabbat) ; « [ליל שני / ליל ב׳ / ליל יום שני : le dimanche soir] » / « Sunday
  night » (gloses posées en c3) ; « la nuit suivante » / « the following night » du Ba'h (relative à la nuit qui ouvre le quinze, « בלילה שלאחריו ») ; « les
  quatre nuits suivantes » / « the four following nights » (MB ס״ק ו, relatives à la sortie du Chabbat) ; « nuits de nuages » / « nights of clouds » ; « deux ou
  trois heures de / dans la nuit » / « into the night » ; « la nuit est avant le dixième jour » / « the night is before the tenth day » (MA ס״ק ג) ; « la nuit
  de la sortie du Chabbat qui vient » / « the night of the coming Motza'ei Shabbos » (Taz) ; « un soir de semaine » ; « un soir de Yom Tov » / « a Yom Tov
  night » (nuit qui est Yom Tov) ; « le jour du quinze » (un jour, non une nuit) ; « the night after Yom Kippur / Tishah B'Av / another fast », « à la sortie de… »
  (sorties) ; « la nuit » / « at night » sans date (glose du Rama, séif א) ; les formes « la nuit qui ouvre… » / « the night that begins / opens… » posées en c3.
- M2, M5 (cas pratique « Le quinze du mois, tard dans la nuit », N1 et N3) — FAITE, trois langues. Le cas porte « du mois » dans les trois langues (« בט״ו
  בחודש ») et son analyse expose le compte depuis le molad : « du mois » est gardé. FR « Tard dans la nuit qui ouvre le quinze du mois, on n'a pas encore
  sanctifié la lune » ; EN « Late in the night that begins the fifteenth of the month, the moon has not yet been sanctified » (N3 : « one has not yet
  sanctified the moon ») ; HE, pour la parité de contenu (forme ליל ט״ו) : « מאוחר בליל ט״ו בחודש, עדיין לא קידשו / קידש את הלבנה ». 2 par langue (N1, N3).
- M4, M6 (N2 section 4, MA ס״ק ו, « ליל תענית ») — FAITE, FR et EN ; HE inchangé (texte seul). Première occurrence : « de sanctifier la nuit du jeûne [ליל
  תענית : le soir qui termine le jeûne ; l'Eliya Rabba, ס״ק ט״ז, écrit « מוצאי תעניות »] » / « to sanctify on the night of the fast [ליל תענית: the evening
  that ends the fast; the Eliyah Rabbah, ס״ק ט״ז, writes “מוצאי תעניות”] » ; seconde : « sanctifiera le soir qui termine le jeûne » / « should sanctify on
  the evening that ends the fast ». 2 par langue. Aucune autre occurrence (« nuit du jeûne », « night of the fast » sur les 15 fichiers : 2 → 1 par langue,
  la restante portant le crochet). « מוצאי תעניות » est verbatim dans l'Eliya Rabba ס״ק ט״ז (« בכל מוצאי תעניות ») ; la porte de citations ne le juge pas
  (412 citations examinées avant et après).
- M3, M7 — NON APPLIQUÉES, sur consigne : le twitter:description des pages-ponts vient de scripts/gen-pont-oh.py, commun à toutes les pages-ponts publiées ;
  travail à part, hors du lot. Ni le générateur ni les pages-ponts n'ont été touchés.
- Mesure finale (pages construites) : « nuit du premier », « night of the first », « nuit de Yom Tov », « night of Yom Tov », « qui est le douze », « which is
  the twelfth », « tard dans la nuit », « late at night », « בט״ו בחודש, מאוחר » : 0 chacun ; « nuit du jeûne », « night of the fast » : 1 chacun (avec le
  crochet) ; « nuit du » 1, « night of the » 3 (le crochet et les deux « the night of the coming Motza'ei Shabbos » du Taz) ; `mesure-e16.py 426` (nuits datées
  sans « qui ouvre / that begins / sortie du Chabbat / Motza / ליל תענית ») : TOTAL 0 (16 sur la copie d'avant). nuits.py : 233 → 228 occurrences relevées
  (les 5 en moins sont les formes corrigées). Diff pages avant/après (mots) : seuls les passages ci-dessus, dans 8 pages (N1 ×3, N2 FR et EN, N3 ×3) ;
  index* et niveau-4-daat-harav* : identiques ; </html> en fin de fichier.
- Portes, avant → après (sorties identiques, ligne à ligne) : verifier-citations fr,he,en 412 examinées, 379 confrontées, 379 conformes, 0 variante / réf.
  fausse / introuvable / non résolue, 33 sans réf. (« MB 426 ס״ק 40 » = faux positif préexistant ; CSV `s426-chk/citations-426-{avant,apres}-c4.csv`,
  identiques hors numéros de ligne) ; troncatures, encadrés, alignement, langues, balises, classes, liens-langue, dénombrements, verify-chabbat-source 426 :
  sorties identiques, code 0.
- Doute : les corrections du douze (MB ס״ק י et י״א, N1 et N2) vont au-delà de la lettre de c3 ; elles appliquent la règle du siman à la même famille et
  rendent « שהוא י״ב לחודש » par la nuit qui ouvre le douze (MA ס״ק ג : « דהלילה הוא קודם יום »). Les pages HE (« שהוא י״ב לחודש ») sont inchangées.

## Corrections du coordinateur après la confirmation c4 (24 décembre 2026)
Copie des pages avant correction : `oh366/memoire-e16/s426-avant-c5/` ; copie des sources : `oh366/memoire-e16/s426-src-avant-c5/` (rebuild préalable des
quatre builds : pages identiques à la copie, octet pour octet). Script d'édition : `scratchpad/coord426c5/edits426c5.py` (remplacements exacts, compte
vérifié, arrêt si différent) ; le crochet hébreu de G1/G2 posé par un remplacement exact à compte vérifié (1). Corrections dans les SOURCES, puis les quatre
builds. Index, niveau 3 et niveau 4 (page-pont) inchangés, octet pour octet. Source revérifiée sur Sefaria le 24 décembre (`scratchpad/dl426c5/`) : Eliya
Rabba 426, segment 16 « ובסדר היום וכנסת הגדולה מתירין בכל מוצאי תעניות … יקדשו בליל תענית (מגן אברהם) » ; Magen Avraham 426 ס״ק ו « ובכ"ה כ' שנוהגין
במקומו לקדש בליל תענית … יקדשו בליל התענית ».
- G1, G2 (N2 HE, section 4, MA ס״ק ו, « בליל תענית » / « בליל התענית ») — FAITE, HE (FR et EN portaient déjà le crochet depuis c3). Après le crochet sur
  כ״ה, ajout de « [״בליל תענית״, וכן ״בליל התענית״ שלהלן: במוצאי התענית; האליה רבה, ס״ק ט״ז, כותב ״מוצאי תעניות״] » (s426n2/n2-426-he.body.html).
  1 énoncé HE. Sans balise QW ni adresse résolue par la porte (comme en FR et EN). Mesure : « ליל תענית / ליל התענית » n'existe que dans le N2 (1 page par
  langue) ; dans les trois langues, toutes les occurrences restantes sans précision sont les deux citations verbatim du MA, chacune suivie du crochet
  dans le même paragraphe. Le récapitulatif de section (« וציבור המתענין אם יראו שיעבור הזמן (ס״ק ו) ») ne nomme pas la nuit, pas plus que le FR et l'EN :
  laissé.
- M1, M3 (N1 FR, encadré du séif ב, MB ס״ק י « יש לו להמתין ») — FAITE, FR. « il convient d'attendre jusqu'à la sortie du Chabbat » → « il doit attendre
  jusqu'à la sortie du Chabbat », comme le N2 FR. 1 énoncé FR ; EN (« should wait », N1 et N2) et HE (texte de la MB) inchangés. Les autres « il convient
  d'attendre » du N2 FR rendent la MB ס״ק כ (le trois du mois en semaine), hors de l'objection : laissés.
- M2 (N2 EN, Ba'h, « the fifteenth of Sukkos ») — FAITE, EN. « the night that begins the fifteenth of Sukkos » → « the night that begins the fifteenth,
  on Sukkos » (traduction du Ba'h et récapitulatif de section). 2 énoncés EN ; FR déjà « la nuit qui ouvre le quinze, à Souccot » ; HE « בליל ט״ו דסוכות »
  (texte). Mesure « fifteenth of Sukkos » sur les 15 pages : 2 → 0.
- M4 (meta description du N2, « debout … (avis divergents) ») — FAITE, trois langues (build426n2.py, FR_D, HE_D, EN_D). FR « debout, et, sur le regard porté
  vers la lune, les avis divergent » ; HE « מעומד, ובהסתכלות בלבנה הדעות חלוקות » ; EN « standing, and, on looking at the moon, views differ ». 1 énoncé par
  langue. og:description : ne nomme que le regard (« le regard porté vers la lune (avis divergents) » / « ההסתכלות בלבנה (דעות חלוקות) » / « looking at the
  moon (differing views) ») — pas d'ambiguïté, laissé ; twitter:description : ne mentionne ni la station debout ni le regard, laissé. Index et N3 : la
  station debout et la dispute sur le regard y sont déjà séparées (« debout, en petits caractères sans הגה (sur le fait de regarder la lune …) »).
- M6 (N1 HE, section 3, tiret suivi de la parenthèse d'adresse) — FAITE, HE. « </span> — (… » → « </span> (… » dans les 9 entrées où le tiret précédait
  directement l'adresse (n1-426-he.body.html) ; l'entrée « יש ללבוש בגדים נאים — כשמקדשים אותה בחול (…) », qui porte une glose après le tiret, est laissée.
  9 énoncés HE ; FR et EN non concernés (glose après le tiret).
- M5 (titres hébreux « | דעת ») — NON APPLIQUÉE, sur consigne : gabarit commun, déjà publié aux simanim 424 et 425 ; à traiter dans le gabarit, hors du lot.
- Mesure finale (pages construites, mesure-e16.py 426) : « ליל ה?תענית » sans « במוצאי התענית / le soir qui termine / evening that ends » : 5, toutes des
  citations verbatim du MA suivies du crochet dans le même paragraphe (2 FR, 2 EN, 1 HE ; la première citation HE est suivie du crochet, dans l'unité
  suivante) ; « convient d'attendre jusqu » : 0 ; « fifteenth of Sukkos » : 0 ; « (avis divergents) / (differing views) / (דעות חלוקות) » après « debout /
  standing / מעומד » : 0 ; « </span> — ( » dans niveau-1-base-he.html : 0. Diff pages avant/après : 5 pages (N1 FR et HE, N2 ×3), seuls les passages
  ci-dessus ; index*, niveau-3*, niveau-4-daat-harav* et niveau-1-base-en identiques ; </html> en fin de fichier.
- Portes, avant → après (sorties identiques, ligne à ligne, code 0) : verifier-citations fr,he,en 412 examinées, 379 confrontées, 379 conformes, 0 variante /
  réf. fausse / introuvable / non résolue, 33 sans réf. (« MB 426 ס״ק 40 » = faux positif préexistant ; CSV `s426-chk/citations-426-{avant,apres}-c5.csv`,
  identiques) ; troncatures, encadrés, alignement, langues, balises, classes, liens-langue, dénombrements, verify-chabbat-source 426 : identiques.

## Corrections du coordinateur après la confirmation c5 (24 décembre 2026)
Copie des pages avant correction : `oh366/memoire-e16/s426-avant-c6/` ; copie des sources : `oh366/memoire-e16/s426-src-avant-c6/` (rebuild préalable des
quatre builds : pages identiques à la copie, octet pour octet). Script d'édition : `scratchpad/coord426c6/edits426c6.py` (remplacements exacts ou motifs
à compte vérifié, arrêt et rien d'écrit si un compte diffère) ; mesures : `coord426c6/mesure-formeE.py`, `coord426c6/residus.py` (sorties
`mesure-{avant,apres}.txt`, `residus-apres.txt`). Corrections dans les SOURCES (n1/n2/n3-426-*.body.html, meta426n1.json, build426n2.py, build426n3.py,
build426idx.py), puis les quatre builds. Niveau 4 (page-pont) inchangé, octet pour octet. Sources revérifiées sur Sefaria le 24 décembre
(`scratchpad/dl426c6/`) : MB 426 ס״ק י״א « כגון אם לא קידש בחודש טבת עד התענית … ומ״מ אם אירע זה בחודש אדר שלא קידשו עד תענית אסתר כתב הט״ז דיש לקדש
אחר התענית כיון שהשעה עוברת. והנה כ״ז לדעת רמ״א … » ; Taz 426, segment 2 « או שאר תענית. נראה דאם לא קדשו עד תענית אסתר יש לברך אז ולא משגיחים בתענית
כיון שהשעה עוברת » ; Taz segment 3 (ס״ק ג) « ולא ימתין עד אחר ז׳ לברך בחול » ; MA ס״ק ו « ואפי׳ ציבור המתענין אם יראו שיעבור הזמן יקדשו בליל התענית ».
- G1 — FAITE, trois langues, à parité. Forme E fixe : FR « (pour un autre jeûne, si le temps va passer — ainsi au jeûne d'Esther —, la Michna Beroura
  rapporte que le Taz la fait sanctifier après le jeûne, ס״ק י״א) » ; HE « (ובשאר תענית, אם השעה עוברת — כגון בתענית אסתר —, המשנה ברורה מביאה בשם הט״ז
  שמקדשין אחר התענית, ס״ק י״א) » ; EN « (for another fast, if the time would pass — as on the Fast of Esther —, the Mishnah Berurah reports that the Taz has
  it sanctified after the fast, ס״ק י״א) ». Posée (1) accolée à chaque énoncé explicite de la règle (« non à la sortie de Tisha beAv ou d'un autre jeûne »,
  « selon le Rama, non » de l'arbre Q3), avant la ponctuation qui suit ; (2) fondue en tête de la parenthèse existante de chaque résumé « les jours que
  le Rama écarte / où l'on ne sanctifie pas (à la sortie du Chabbat quand Yom Tov…, ס״ק י״ב) », et de la parenthèse « sur chacun de ces jours (…) » du
  twitter:description du N2 ; jamais deux parenthèses accolées. Par page et par langue (FR = HE = EN) : index 5 (héros, description, og, twitter,
  JSON-LD, tous tirés de *_REGLE) ; N1 11 (corps 9 : 5 règles explicites — « Sujet », tableau de la section 4 (séif ב), section 6 « La position du Rama »,
  cas pratique de la section 7, section 8 « Les jours écartés » — et 4 résumés des jours — section 2 « Ce siman traite », « La question fondamentale »,
  « Le cœur du siman », « Pour les cas pratiques précis » ; entêtes 2 : description, twitter) ; N2 6 (corps 3 : chapeau des sujets, résumé du séif ב (« Le texte du Choulhan Aroukh »), récapitulatif
  de la section 8 ; entêtes 3 : description, og, twitter) ; N3 12 (corps 9 : axiome (section 1), schéma du séif ב (section 3), arbre Q3, piège 5, cas pratique,
  commandement « Les jours que nomme le Rama », tableau final « Cas où les avis divergent », 2 résumés des jours — lettre א de la
  mnémonique et « Règle d'or » du tableau final ; entêtes 3 : description,
  og, twitter). Total 34 formes E par langue. Écarts de forme déclarés : au résumé du séif du N2 (FR, EN), où les ajouts de la page sont entre
  crochets, la forme E est entre crochets (le HE de ce résumé met ses ajouts entre parenthèses : parenthèses) ; au piège 5 du N3 HE, qui ne porte la
  règle qu'en citation suivie de son adresse, la forme E est fondue dans la parenthèse d'adresse « (רמ״א או״ח תכ״ו:ב; ובשאר תענית … ס״ק י״א) » (la
  porte de citations la résout toujours : conformes inchangés). « Cas où les avis divergent » (N3) n'énonce pas la règle, mais portait la réserve
  ס״ק י״ב : forme E posée là aussi, pour la parité des deux réserves. Concept du N3 « אבל לא במוצאי תשעה באב או שאר תענית » : le passage du ס״ק י״א
  n'est plus sauté — après « (ס״ק י) », l'exemple de Tevet (même rédaction que l'encadré du séif ב au N1) puis la citation verbatim
  {{Q:MB:426:11:ומ״מ אם אירע זה בחודש אדר|כיון שהשעה עוברת}} et sa traduction (FR « toutefois, si cela arrive au mois d'Adar, qu'on ne l'a pas sanctifiée
  jusqu'au jeûne d'Esther, le Taz écrit qu'il y a lieu de la sanctifier après le jeûne, puisque le temps passe » ; EN « nevertheless, if this happens
  in the month of Adar, that one has not sanctified [the moon] until the Fast of Esther, the Taz writes that one should sanctify it after the fast,
  since the time is passing » ; HE : citation seule, comme le reste de la ligne) ; pas de forme E de plus dans ce concept (1 passage par langue).
  Non touchés, à dessein : le texte du séif et ses traductions (N1 section 3, « (ד״ע) ») ; l'encadré du séif ב au N1 et la section 4 du N2, qui portent
  déjà le Taz ; les mentions de la règle dans les listes de points discutés (« sur la sortie de Tisha beAv ou d'un autre jeûne, les commentateurs
  divergent ») ; la branche Yom Tov de l'arbre (Q4) et les énoncés propres au Chabbat-Yom Tov.
- M2 — FAITE : N2 HE, récapitulatif de la section 7, « אין ממתינים עד אחר שבעה ימים לברך בחול » (1) ; N2 FR, traduction du Taz « et l'on n'attendra pas
  jusqu'après sept [jours] pour bénir en semaine » (1) et récapitulatif « on n'attend pas jusqu'après sept [jours] pour bénir en semaine » (1). EN
  inchangé (« until after seven [days] », déjà juste).
- M1 — NON APPLIQUÉE, sur consigne : le Biour Halakha serait une source de plus dans le crochet du MA ס״ק ו ; rien n'est faux.
- Mesure finale (pages construites, `coord426c6/mesure-formeE.py`) : formes E par page, avant → après, FR = HE = EN : index 0 → 5, N1 0 → 11, N2 0 → 6,
  N3 0 → 12. `coord426c6/residus.py` (énoncé de la règle ou résumé des jours sans « Esther / אסתר » dans les 450 caractères qui suivent) : 144 → 36 ; les
  36 restants, tous lus : texte hébreu du séif (5 pages × 1), traductions du séif (N1 FR, HE, EN), encadré du séif ב au N1 (où le Taz vient plus loin),
  section 4 du N2, partie « sur chacun des jours … les commentateurs divergent » du récapitulatif N2, branche Yom Tov de l'arbre, en-tête du piège 5 (la
  forme E y suit, au-delà de 450 caractères), et des faux positifs du motif (« לפי הרמ״א, לא תחת הגג », « שבעת הימים ש… »). `mesure-e16.py 426` « attend
  pas après sept|attendra pas après sept|ממתינים אחר שבעה » : 0. Diff pages avant/après : 12 pages (index ×3, N1 ×3, N2 ×3, N3 ×3), seuls les ajouts
  ci-dessus et « après » → « jusqu'après » (N2 FR, 2) ; niveau-4-daat-harav* identiques ; JSON-LD valide sur les 15 pages, canonical == og:url, </html>
  en fin de fichier, aucun guillemet ASCII dans un mot hébreu.
- Portes, avant → après (code 0 partout) : verifier-citations fr,he,en 412 → 415 examinées, 379 → 382 confrontées, 379 → 382 conformes (les 3 nouvelles
  citations du concept), 0 variante / réf. fausse / introuvable / non résolue, 33 → 33 sans réf. (« MB 426 ס״ק 40 », faux positif préexistant ; CSV
  `s426-chk/citations-426-{avant,apres}-c6.csv`, en-tête seul) ; troncatures : 505 → 508 citations extraites, 416 → 419 confrontées, 0 trou, 0 coupure ;
  encadrés, alignement, langues, balises, classes, liens-langue, dénombrements, verify-chabbat-source 426 : sorties identiques, ligne à ligne.
- Doutes : (1) les listes de points discutés (« sur la sortie de Tisha beAv ou d'un autre jeûne, les commentateurs divergent ») ne disent pas que, si le
  temps va passer, le Rama (selon le Taz) et les A'haronim s'accordent ; pour le Chabbat-Yom Tov, ces listes portent « quand on pourrait encore la
  sanctifier ensuite » : la même précision pour les jeûnes n'a pas été posée (hors de la consigne) ; (2) le Magen Avraham ס״ק ו (communauté qui jeûne,
  si le temps va passer) n'est pas nommé dans la forme E, qui ne rapporte que la MB au nom du Taz, comme la consigne.

## Correction du coordinateur avant la confirmation c6 (24 décembre 2026)
Copie des pages avant correction : `oh366/memoire-e16/s426-avant-c7/` ; copie des sources : `oh366/memoire-e16/s426-src-avant-c7/` (rebuild préalable des
quatre builds : pages identiques à la copie, octet pour octet). Scripts : `scratchpad/coord426c7/edits426c7.py` (motif à compte vérifié par fichier, rien
d'écrit si un compte diffère), `coord426c7/edits426c7b.py` (remplacements exacts à compte vérifié) ; deux remplacements exacts à compte vérifié (1) dans
n3-426-*.body.html et dans build426n3.py. Mesures : `coord426c7/pagectx.py`, `coord426c7/inverse.py`, `mesure-e16.py` (sorties `coord426c7/mesure-{avant,apres}.txt`).
Source revérifiée sur Sefaria le 24 décembre (`scratchpad/dl426c7/mb11.json`, Mishnah Berurah 426:11) : « ומ״מ אם אירע זה בחודש אדר שלא קידשו עד תענית
אסתר כתב הט״ז דיש לקדש אחר התענית כיון שהשעה עוברת. והנה כ״ז לדעת רמ״א אבל דעת האחרונים בכל זה דמקדשין אפילו במוצאי ט״ב וכ״ש בשאר תענית ».
- Doute (1) de c6 — FAIT, trois langues, à parité. Quand le temps va passer, il n'y a pas de divergence pour un autre jeûne (le Taz, dans le cadre du Rama, et
  les A'haronim s'accordent) : la borne est accolée aux jeûnes dans chaque liste de points disputés qui les nomme, comme celle de Yom Tov. FR « la sortie de
  Tisha beAv ou d'un autre jeûne, quand on pourrait encore la sanctifier ensuite » ; HE « במוצאי תשעה באב או שאר תענית כשאפשר עוד לקדש אחר כך » (sans
  virgule, comme la borne de Yom Tov ; là où la liste écrivait « … שאר תענית המפרשים חלוקים », la borne prend la virgule : « … אחר כך, המפרשים חלוקים ») ;
  EN « the night after Tishah B'Av or another fast, when one could still sanctify it later » (« b'Av » au N2, graphie de la page).
  Trois formes de liste : (a) « sur … jeûne, [suite de la liste] …, les commentateurs divergent » — borne accolée après « jeûne » ; (b) au N2 (description, og,
  twitter, récapitulatif de la section 8) et au twitter du N3, listes « sur chacun (des jours que le Rama écarte) / sur ces jours (…), les commentateurs
  divergent », dont la parenthèse ne bornait que Yom Tov : borne des jeûnes posée en tête de CETTE parenthèse (« pour la sortie de Tisha beAv ou d'un autre
  jeûne, quand on pourrait encore la sanctifier ensuite ; pour la sortie du Chabbat … » ; HE « במוצאי תשעה באב או שאר תענית כשאפשר עוד לקדש אחר כך; … » ; EN
  « for the night after Tishah b'Av or another fast, when one could still sanctify it later; for … ») — dans le twitter du N2 et du N3, avant la forme E, texte
  de la forme E inchangé, une seule parenthèse ; (c) N3, paragraphe d'ouverture de « Cas où les avis divergent », où la forme E suit déjà les jeûnes : borne
  posée avant elle (« … d'un autre jeûne, quand on pourrait encore la sanctifier ensuite (pour un autre jeûne, si le temps va passer … ס״ק י״א) ») — les deux
  restent, elles ne disent pas la même chose (la borne : où porte la divergence ; la forme E : ce que fait le Taz), une seule parenthèse.
  Par page et par langue (FR = HE = EN), avant → après : index 0 → 5 (héros 1 ; entêtes 4 : description, og, twitter, JSON-LD — un énoncé de *_REGLE dans
  build426idx.py) ; N1 0 → 12 (corps 10 ; entêtes 2 : description, twitter, meta426n1.json) ; N2 0 → 5 (corps 2 : résumé du séif ב « Le texte du Choulhan
  Aroukh », récapitulatif de la section 8 ; entêtes 3 : description, og, twitter) ; N3 0 → 12 (corps 9 : les 8 listes de forme (a) et le paragraphe (c) ;
  entêtes 3 : description, og, twitter). Total 34 par langue. Niveau 4 (page-pont) et docstrings des builds (non rendues) inchangés.
  Non touchés, à dessein : textes du séif et traductions ; énoncés de la règle (« non à la sortie de Tisha beAv ou d'un autre jeûne (forme E) ») ; forme E ;
  bornes et réserves de Yom Tov ; titres de section du N2 (« 4. Avant Tisha beAv et Yom Kippour, l'endeuillé ; à la sortie de Tisha beAv ou d'un autre
  jeûne, et à la sortie du Chabbat … ») et l'exposé des positions de la section 4 (« À la sortie de Tisha beAv ou d'un autre jeûne : selon la Michna Beroura,
  l'avis des A'haronim … ») — ni l'un ni l'autre n'est une liste de points disputés ; la phrase hébraïque isolée du N1 sur le seul Chabbat-Yom Tov.
- Lourdeur déclarée : à l'index et au N3 (FR, EN), où la borne de Yom Tov précède son cas, la phrase porte maintenant deux bornes de suite : « à la sortie de
  Tisha beAv ou d'un autre jeûne, quand on pourrait encore la sanctifier ensuite, et, quand on pourrait encore la sanctifier ensuite, à la sortie du Chabbat
  quand Yom Tov tombe ce soir-là » (EN « …another fast, when one could still sanctify it later, and, when one could still sanctify it later, on Motzaei
  Shabbos… »). Chaque borne est collée à son cas ; les fondre aurait touché la réserve de Yom Tov (hors consigne). HE et N1/N2 non concernés (borne de Yom Tov
  postposée).
- Mesure finale (pages construites) : `mesure-e16.py 426` « (jeûne|another fast|שאר תענית)…(diverg|differ|חלוקים) ou (diverg…)…(chacun|each|בכל אחד|ces
  jours|those days|באותם ימים) » sans la borne : 84 → 0 unités ; `pagectx.py` : listes nommant les jeûnes sans borne 28 → 0 par langue (+ les 6 formes (b)/(c)
  trouvées par `inverse.py`, qui cherche chaque borne de Yom Tov sans borne des jeûnes à proximité : restent 2 par langue, l'exposé de la section 4 du N2
  et, en HE seulement, la phrase isolée du N1 sur le Chabbat-Yom Tov, lues, hors liste). Diff mot à mot des pages avant/après : 12 pages (index ×3, N1 ×3, N2
  ×3, N3 ×3), uniquement l'insertion de la borne (34 par langue) ; niveau-4-daat-harav* identiques ; JSON-LD valide sur les 15 pages, canonical == og:url,
  </html> en fin de fichier, aucun guillemet ASCII dans un mot hébreu ; rebuild des quatre builds = pages après, octet pour octet.
- Portes, avant → après (sorties identiques ligne à ligne, code 0 partout ; état avant = sorties « après » de c6, identiques) : verifier-citations fr,he,en 415
  examinées, 382 confrontées, 382 conformes, 0 variante / réf. fausse / introuvable / non résolue, 33 sans réf. (« MB 426 ס״ק 40 », faux positif préexistant ;
  CSV `s426-chk/citations-426-{avant,apres}-c7.csv`, en-tête seul, identiques) ; troncatures, encadrés, alignement, langues, balises, classes, liens-langue,
  dénombrements, verify-chabbat-source 426 : identiques.

## Corrections du coordinateur après la confirmation c6 (24 décembre 2026)
Copie des pages avant correction : `oh366/memoire-e16/s426-avant-c8/` ; copie des sources : `oh366/memoire-e16/s426-src-avant-c8/` (rebuild préalable des
quatre builds : les 15 pages identiques à la copie, octet pour octet). Script d'édition : `scratchpad/coord426c8/edits426c8.py` (six remplacements exacts,
un par fichier, chacun présent exactement une fois, rien d'écrit si un compte diffère). Corrections dans les SOURCES seules (n2-426-{fr,he,en}.body.html,
n3-426-{fr,he,en}.body.html ; build426n2.py et build426n3.py ne portent pas ces passages), puis les quatre builds. Mesure : `coord426c8/mesure-c8.py`
(sorties `coord426c8/mesure-{avant,apres}.txt`). Sources revérifiées sur Sefaria le 24 décembre (`scratchpad/dl426c8/`) : MB 426 ס״ק י״א « כגון אם לא קידש
בחודש טבת עד התענית … ומ״מ אם אירע זה בחודש אדר שלא קידשו עד תענית אסתר כתב הט״ז דיש לקדש אחר התענית כיון שהשעה עוברת. והנה כ״ז לדעת רמ״א אבל דעת
האחרונים בכל זה דמקדשין אפילו במוצאי ט״ב וכ״ש בשאר תענית אלא דכתבו דצריך לטעום קודם … ומיהו במוצאי ט״ב צריך ליזהר שלא לקדש בלי מנעלים » ; MA 426
ס״ק ו « ובכ״ה כ׳ שנוהגין במקומו לקדש בליל תענית ולכן נ״ל דיחיד המתענ׳ יקדש עם הצבור משום ברוב עם הדרת מלך … ואפי׳ ציבור המתענין אם יראו שיעבור הזמן
יקדשו בליל התענית » ; Taz 426, segment 2 « או שאר תענית. נראה דאם לא קדשו עד תענית אסתר יש לברך אז ולא משגיחים בתענית כיון שהשעה עוברת ».
Lecture du MA ס״ק ו : le particulier qui jeûne est rattaché à l'usage du Knesset haGuedola (sanctifier la nuit du jeûne), sans condition de temps — il
relève donc du cas où l'on pourrait encore sanctifier ensuite ; seule la communauté qui jeûne est conditionnée par « אם יראו שיעבור הזמן ».
- G1 (et M4, M5, même point) — FAITE, trois langues, N3, arbre Q3, branche des jeûnes, sur le modèle de Q4 : FR « … ne pas la sanctifier sans chaussures
  (ס״ק י״א) ; quand on pourrait encore la sanctifier ensuite, les commentateurs divergent : niveau 2, section 4. » ; HE « … שלא לקדש בלי מנעלים (ס״ק י״א);
  כשאפשר עוד לקדש אחר כך, המפרשים חלוקים: רמה 2, פרק 4. » ; EN « … must not sanctify it without shoes (ס״ק י״א); when one could still sanctify it later,
  the commentators differ: Level 2, section 4. » (1 par langue).
- G2 — FAITE, trois langues, N2, section 4, encadré « Sur quoi portent les divergences de cette section », phrase des jeûnes seule (Avant Yom Kippour,
  l'endeuillé et Yom Tov inchangés), sur le modèle de la phrase de Yom Tov qui suit. FR « À la sortie de Tisha beAv ou d'un autre jeûne, quand on pourrait
  encore la sanctifier ensuite : selon le Rama, on ne la sanctifie pas ; selon la Michna Beroura, l'avis des A'haronim est qu'on sanctifie, après avoir
  goûté, et, à la sortie de Tisha beAv, pas sans chaussures (ס״ק י״א) ; le Magen Avraham fait sanctifier avec la communauté le particulier qui jeûne
  (ס״ק ו). Quand le temps passerait : le Taz écrit que, si l'on n'a pas sanctifié jusqu'au jeûne d'Esther, il faut la sanctifier après le jeûne, puisque
  le temps passe — la Michna Beroura le rapporte, et écrit que tout cela est selon l'avis du Rama (ס״ק י״א) ; le Magen Avraham : la communauté qui jeûne,
  si elle voit que le temps passera, sanctifie le soir qui termine le jeûne (ס״ק ו). » ; HE « במוצאי תשעה באב או שאר תענית, כשאפשר עוד לקדש אחר כך: לפי
  הרמ״א, אין מקדשין; לפי המשנה ברורה, דעת האחרונים שמקדשין, אחר שטועמים, ובמוצאי תשעה באב לא בלי מנעלים (ס״ק י״א); המגן אברהם: יחיד המתענה יקדש עם
  הציבור (ס״ק ו). כשהזמן עובר: הט״ז כותב שאם לא קידשו עד תענית אסתר מקדשין אחר התענית, כיון שהשעה עוברת — המשנה ברורה מביאה זאת, וכותבת שכל זה לדעת
  הרמ״א (ס״ק י״א); המגן אברהם: ציבור המתענין, אם יראו שיעבור הזמן, יקדשו בליל התענית (ס״ק ו). » ; EN « On the night after Tishah b'Av or another fast,
  when one could still sanctify it later: according to the Rema, one does not sanctify it; according to the Mishnah Berurah, the view of the Acharonim is
  that one sanctifies, after tasting, and, on the night after Tishah b'Av, not without shoes (ס״ק י״א); the Magen Avraham has the fasting individual
  sanctify with the community (ס״ק ו). When the time would pass: the Taz writes that, if one has not sanctified until the Fast of Esther, one should
  sanctify it after the fast, since the time is passing — the Mishnah Berurah cites this, and writes that all this is according to the view of the Rema
  (ס״ק י״א); the Magen Avraham: the fasting community, if it sees that the time will pass, sanctifies on the evening that ends the fast (ס״ק ו). »
  Aucune citation nouvelle entre guillemets (aucune voix ni halakha nouvelle : Rama, MB, MA, Taz, tous déjà cités dans la section). Écart déclaré : FR « fait
  sanctifier avec la communauté le particulier qui jeûne » (au lieu de « fait sanctifier le particulier qui jeûne avec la communauté », qui pouvait se lire
  « qui jeûne avec la communauté ») — ordre de la traduction du MA donnée plus haut dans la section ; HE et EN déjà sans ambiguïté.
- M1, M2, M3 de c6 — NON APPLIQUÉES, sur consigne.
- Mesure (`mesure-c8.py`, pages construites, 12 pages hors niveau 4, unités = attributs content=, description JSON-LD, blocs du corps) : énoncés de la
  divergence précédés d'un jeûne, avant → après — index 5 bornés / 0 sans, par langue, inchangé ; N1 12 / 0, inchangé ; N2 FR et EN 7 / 1, HE 7 / 0, inchangé
  (l'unique « sans » est le chapeau des sujets du corps du N2 « La page nomme, sur ces points, des avis qui divergent ; elle ne relève ni toutes les sources…
  » / « On these points the page names views that differ… » — lu : énoncé général sur la liste des sujets, qui porte d'ailleurs la forme E juste avant ; non
  touché, hors consigne ; HE « דעות חלוקות » de même) ; N3 12 bornés / 1 sans (+ renvoi) → 13 / 0 par langue (G1). Seconde liste (mot de divergence SUIVI
  d'un jeûne, titres et exposés) : l'encadré de la section 4 du N2, 2 unités par langue sans borne → 0 (G2) ; restent, lus, les « sur cette attente, les
  commentateurs divergent : niveau 2, sections 3 et 7) » suivis de l'énoncé de la règle des jours — divergence sur l'attente de la sortie du Chabbat, pas sur
  les jeûnes (faux positifs du motif).
- Diff des pages avant/après : 6 pages (N2 ×3, N3 ×3), uniquement les deux remplacements ci-dessus par langue ; index, N1 et niveau-4-daat-harav* identiques
  octet pour octet ; JSON-LD valide sur les 15 pages, canonical == og:url, </html> en fin de fichier, aucun guillemet ASCII entre deux lettres hébraïques ;
  rebuild des quatre builds = pages après, octet pour octet.
- Portes, avant → après (état avant rejoué sur la copie s426-avant-c8, sorties identiques ligne à ligne, code 0 partout) : verifier-citations fr,he,en 415
  examinées, 382 confrontées, 382 conformes, 0 variante / réf. fausse / introuvable / non résolue, 33 sans réf. (CSV `s426-chk/citations-426-{avant,apres}-c8.csv`,
  en-tête seul, identiques ; un CSV résiduel trouvé dans wt-e16/audit avant le travail est rangé en `s426-chk/citations-426-residu-avant-c8.csv`) ;
  troncatures 508 extraites, 419 confrontées, 0 trou ; encadrés, alignement, langues, balises, classes, liens-langue, dénombrements, verify-chabbat-source 426 :
  identiques. Sorties : `coord426c8/{avant,apres}/`.
- Doutes : (1) le chapeau des sujets du N2 (FR/EN/HE) dit en général que la page nomme des avis divergents « sur ces points », dont les jours écartés par le
  Rama, sans borne pour les jeûnes : jugé non-énoncé de la divergence des jeûnes, non touché ; (2) le MA ס״ק ו fonde la règle du particulier sur l'usage
  du Knesset haGuedola ; la phrase de l'encadré ne le redit pas (il est cité et traduit dans le paragraphe qui précède).
