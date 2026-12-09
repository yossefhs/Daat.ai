# Siman 410 — décisions de fond (une ligne chacune, avec sa source)

**Niveau 1 construit par script** : `oh366/memoire-e12/s410/build410n1.py` (charpente de
`sources/shabbat/siman-407/niveau-1-base*.html`, publié) + corps `s410/n1-corps-{fr,he,en}.html`
+ entête `s410/n1-meta.json`, GÉNÉRÉ par `s410/gen-n1-meta.py` (corriger l'entête dans ce script, puis le relancer).
Toute correction du niveau 1 se fait DANS CES SOURCES, puis `python3 oh366/memoire-e12/s410/build410n1.py`
— jamais dans la page seule. Les citations hébraïques du corps sont des marqueurs [[…]] résolus par
`scripts/sefaria-extrait.py` (rien de retapé).

**Niveau 2 construit par script** : `oh366/memoire-e12/s410/build410n2.py` (charpente de
`sources/shabbat/siman-407/niveau-2-lamdan*.html`, publié) + corps `s410/n2-corps-{fr,he,en}.html` + entête
`s410/n2-meta.json`, GÉNÉRÉ par `s410/gen-n2-meta.py`. Toute correction du niveau 2 se fait DANS CES SOURCES, puis
`python3 oh366/memoire-e12/s410/gen-n2-meta.py && python3 oh366/memoire-e12/s410/build410n2.py` (mêmes marqueurs [[…]]).

## Niveau 1 (agent niveau 1, 3 décembre 2026)
- Comptes mesurés (sefaria-extrait, 3 déc. 2026) : Mehaber 3 séifim (« ובו ג סעיפים », Maginei Eretz ; Torat Emet 363 : 3 segments alignés, même texte, aucune glose) ; SA HaRav 410 : 0 segment (api/texts : ref juste, he vide ; v3 : 404) → niveau 4 = page-pont ; Kountress Aharon 0 ; Magen Avraham 0 ; Taz 0 ; MB 9 ס״ק (segment 1 = « (א) », pas de פתיחה) ; Biour Halakha 5 segments (le cahier 0-quater disait 2 : re-mesuré 5) ; Be'er HaGolah 5 ; Tour 1 ; Beit Yossef 1.
- Ancres de Sefaria (texte du Mehaber) : MB א-ו au séif א (ה sur « והחזיק בדרך נעשה כמי שעמד שם », ו sur « בד״א בעני ») ; ז-ח au séif ב (ח sur « כיון שגמר בלבו והחזיק בדרך כל שהוא ») ; ט au séif ג (« והוא קנה שם עירוב »).
- Aucune glose du Rama (ni הגה ni petits caractères) dans Maginei Eretz ni Torat Emet 363.
- Titre du siman (chapeau Maginei Eretz) : « דין המחזיק בדרך כדי לקנות שביתה ».
- Sources : le Mehaber suit le Rambam, hilkhot Erouvin 7 — séif א ≈ 7:2-3 (MB ס״ק ב « המחבר סתם כדעת הרמב״ם » ; Be'er HaGolah 2 « רמב״ם פ״ז מהל״ע ») ; séif ב = 7:9 et séif ג = 7:8, cités par le Beit Yossef. La page le dit par ces deux témoins, sans comparer elle-même les textes.
- Guemara citée (Érouvin 52a, William Davidson) : michna (Rabbi Yehouda) ; Rav Houna (question ET réponse, « מאי שנא … עשירי נינהו ») ; baraïta (R. Yehouda, R. Yossé b. R. Yehouda) ; Rabba ET Rav Yossef (les deux voix). Rabbi Méir signalé sans contenu. L'épisode de Rav Natan bar Ochaya (52a-b) n'est pas cité : la leçon de Sefaria (« לא, כרבה ») diffère de celle du Rif que rapporte le Beit Yossef → seulement nommé, d'après le Be'er HaGolah (« כפי גירסת הרי״ף »).
- Be'er HaGolah 1 « משנה עירובין כב » : folio douteux (la michna est en 52a ; le Beit Yossef écrit « עירובין דף נב ») → la page ne donne pas ce folio ; Be'er HaGolah 5 « הרמב״ם בפ״ג » (le texte est en 7:8) → la page écrit « le Rambam » sans chapitre.
- Condition de la MB ס״ק ג (« והוא שהיה באפשר להגיע כבסימן הקודם ») attachée, « selon la Michna Beroura », partout où la page dit « même s'il n'est pas arrivé » : entête, sujet, encadré, concepts, tableau, cas, synthèse.
- Cas disputés, forme courte « les commentateurs / les avis divergent : niveau 2 », sans donner une voix :
  (D1) séif א, qui acquiert la chevita en se mettant en route — sorti pour acquérir la chevita, ou pour aller ailleurs (MB ס״ק ב ; BH ד״ה ויקנה בו שביתה) ; vaut aussi pour l'envoyé du séif ג (MB ס״ק ט renvoie au ס״ק ב) ;
  (D2) séif א, « בד״א בעני … או ברחוק » : ce que vise la restriction, portée de « pauvre » (MB ס״ק ו ; BH ד״ה במה דברים אמורים) ;
  (D3) séif א, « או שחזר מעצמו » : le BH (ד״ה החזירו חבירו) rapporte le Ritva (seulement « החזירו חבירו ») → « les avis divergent » ;
  (D4) séif ב, descendu de l'étage : le séif ne nomme que « החזירו חבירו » ; le BH laisse en suspens celui qui revient de lui-même (« וצ״ע לדינא ») ;
  (D5) séif ב, « א״צ לומר שביתתי במקום פלוני » : MB ס״ק ז « ויש חולקין » [ב״ח ובית מאיר] (et le Tour rapporte Rachi : « צריך שיאמר ») → forme courte.
- MB citées en paraphrase dans les encadrés (verifier-encadres ne lit que le séif) : א (endroit défini, arbre ou clôture), ג (condition), ד (revenu de lui-même : explication + « נמלך לגמרי »), ה (compté comme « בא בדרך »), ו (définition du pauvre seulement, sans la suite disputée, présentée comme telle), ח (« לשם שביתה »), ט (renvoi au ס״ק ב). Section 5 : les 9 ס״ק en entier.
- Traduction : « החזיק בדרך » « s'est mis en route [litt. : a saisi la route] » ; « ללון אצלו » « pour dormir chez lui » (pronom ambigu gardé ambigu) ; « שאין מטריחין אותו » « à qui l'on n'impose pas la peine » ; « בא בדרך » « en chemin » ; « במדינתם » « dans leur ville » ; « והחזירוהו חבירו » (verbe au pluriel, nom au singulier dans Maginei Eretz ; Torat Emet « וְהֶחֱזִירוֹ חֲבֵרוֹ ») traduit « son compagnon l'a fait revenir », non signalé dans la page.
- Niveau 4 = page-pont : les pages ne prêtent aucune position au Choul'han Aroukh HaRav sur ce siman ; « tel qu'il nous est parvenu, ne porte pas ce siman : niveau 4, page-passerelle » (cover, section 1, section 6, « Pour aller plus loin »).
- Renvois au niveau 2 écrits SANS numéro de section (le niveau 2 est écrit par un autre agent) : à aligner par le coordinateur ; D1-D5 doivent y être exposés.
- Titre de page arrêté : FR « Celui qui se met en route pour acquérir la chevita » · HE « דין המחזיק בדרך כדי לקנות שביתה » (chapeau) · EN « One who sets out on the road to acquire shevisah » — à reprendre à l'identique dans l'index et les niveaux 2-3.
- HE, entête du corps (נושא) : « «שביתתי במקום פלוני» » retiré des guillemets — verifier-citations lisait « רמה 2 » voisin comme MB ס״ק רמ״ה (NON_RESOLU) ; écrit « אינו צריך לומר היכן שביתתו ».
- HE, encadré séif ב : « «כיון שגמר בלבו» » (et non « «גמר בלבו» », que verifier-encadres ne retrouve pas dans le séif, où le mot est « שגמר »).
- Beit Yossef et Rambam : « en des termes proches de ceux de ces séifim » (le BY cite 7:9 jusqu'à « קנה שם שביתה » seulement ; « dans les termes mêmes » était trop fort).
- Portes du niveau 1 (3 déc. 2026, état final) : verify-chabbat-source 410 IDENTIQUE ×3, découpe et parité ✅ ; verifier-alignement 0 écart (9 blocs, 9 étiquettes) ; verifier-encadres 29 citations, 0 hors séif ; couverture 3/3 ; verifier-citations (fr,he,en) 22 examinées, 21 confrontées, 21 conformes, 1 sans réf., 0 variante/réf. fausse/introuvable/non résolue ; verifier-troncatures 61 extraites, 30 confrontées, 0 trou, 0 coupure ; résidus, balises, classes, langues, liens-langue, url-langue : 0 ; dénombrements 0 FAUX, 5 À VÉRIFIER (« 3 séifim », mesuré) ; étiquettes 0 ; ancrage 0 rattachement confronté (aucune forme « séif N · ס״ק » lisible) ; JSON-LD parse ×3, canonical = og:url ×3, </html> ×3, « précédent » → /oh/409/base, « suivant » en nav-spacer. CSV dans s410/chk/, rien dans audit/.

## Niveau 2 (agent niveau 2, 3 décembre 2026)
- Plan (8 sections + texte, ordre des séifim) : 1 sougya Érouvin 52a-b (séifim א-ג) · 2 D1 qui acquiert (א) · 3 D3 revenu de lui-même (א) · 4 D2 « pauvre ou loin » (א) · 5 D4 descendu de l'étage, revenu de lui-même (ב) · 6 D5 « il n'a pas besoin de dire » + « גמר בלבו » (ב) · 7 l'envoyé (ג) · 8 récapitulatif. Renvois des niveaux 1 et 3 : D1 → section 2, D3 → 3, D2 → 4, D4 → 5, D5 → 6, séif ג → 7.
- Chaque cas disputé exposé UNE fois, par les textes entiers (aucune phrase qui rassemble des voix) ; récapitulatif en forme courte « les commentateurs divergent : section N ».
- Guemara (William Davidson) : michna 52a:6, Rav Houna 52a:8-9, baraïta 52a:10-11, Rabba/Rav Yossef 52a:12-13, épisode de Rav Natan bar Ochaya 52a:17 + 52b:1-2 (question ET réponse « לא, כרבה, ואליבא דרבי יהודה »). Ulla (52a:14-16) non cité.
- Leçon du Rif (« כמאן כרב יוסף ואליבא דר' יוסי בר' יהודא ») citée d'après le Beit Yossef, et le Roch (dans le BY) : difficulté + « ורש״י גריס הב״ע דאמר שביתתי במקום פלוני ואליבא דר' יהודה ». La page ne dit pas que le texte de Sefaria « est » la leçon de Rachi (les deux ne sont pas identiques).
- BY 410 sert « שדה קנין ומחצה » ; Rachi Érouvin 52b « שדה ענין ומחצה » (cité) : signalé entre crochets, trois langues, non corrigé.
- Rachi cité directement (Rashi_on_Eruvin.52a, segments aplatis 10, 12, 18-20 ; 52b:1) ; sa première explication de Rabba/Rav Yossef (« לומר » = l'ami dit « לין פה ») en section 3, AVEC « כך שמעתי והרבה גמגומין יש » ; la parenthèse sur Rabbi Yossé sautée par « … » (déclarée) ; le « ל״א ולא שמעתיו » en section 6.
- Rachi « ופי' רש״י לעיל … כמאן דאמר דמי » cité via le Beit Yossef (Rachi « לעיל », hors de 52a) ; Maggid Michné + Rachba cités ensemble via le BY (la phrase du MM est suivie de « אבל הרשב״א » : jamais l'une sans l'autre).
- Tour cité en entier (une phrase) en section 2 ; « וחזר בו » traduit « s'est ravisé », sans en tirer de position sur D3.
- Biour Halakha 2 (ד״ה בד״א בעני) cité EN ENTIER en sept extraits consécutifs (aucun « … ») : position du 'Hayé Adam, kashya, teruts, kashya sur le riche, teruts (« ונכון הוא »), crochet du Gaon Yaakov, conclusion (« בסוף סימן ת״ט »).
- Biour Halakha 3 (ד״ה החזירו חבירו) : la phrase du Ritva seule en section 3 (avec renvoi « le BH poursuit : section 5 ») ; le commentaire entier, jusqu'à « וצ״ע לדינא », en section 5.
- Biour Halakha 4 (comparaison avec la fin du siman 409) NON cité (long, non tranché, hors des cas disputés) ; BH 5 cité jusqu'à « ע״ש », la suite (siman 400, celui qui dort) paraphrasée sans guillemets.
- MB ס״ק ט : la page dit seulement qu'elle renvoie au ס״ק ב, sans en tirer la conséquence pour l'envoyé → doute posé au Rav.
- BH 2 « ונכון הוא » traduit littéralement (« Et c'est juste »), sans dire ce qu'il approuve au juste → doute posé au Rav.
- Be'er HaGolah paraphrasé (séif ב : l'épisode « כפי גירסת הרי״ף » et la baraïta ; séif ג : la michna, R. Yehouda, et le Rambam), sans folio ni chapitre.
- Page hébraïque : la phrase sur « סימן ת׳ · 400 » mise sur sa propre ligne — collée à « (ביאור הלכה ת״י) », elle faisait lire Biur_Halacha.400 (NON_RESOLU). Même retour à la ligne en FR et EN.
- Portes du niveau 2 (3 déc. 2026, état final, siman entier N1+N2) : verifier-citations (fr,he,en) 159 examinées, 151 confrontées, 151 conformes, 8 sans réf., 0 variante/réf. fausse/introuvable/non résolue ; verifier-troncatures 220 extraites, 132 confrontées, 0 trou, 0 coupure ; balises, classes, langues, url-langue, liens-langue, résidus : 0 ; dénombrements 0 FAUX (5 À VÉRIFIER, tous au N1) ; alignement 0 écart ; étiquettes 0 ; ancrage 0 rattachement ; TOC = h2 ×3 ; JSON-LD parse ×3 ; canonical = og:url ×3 ; « précédent » → /oh/409/lamdan, « suivant » en nav-spacer. CSV dans s410/chk/, rien dans audit/.

## Niveau 3 et index (agent niveau 3 + index, 3 décembre 2026)
**Niveau 3 construit par script** : `oh366/memoire-e12/s410/build410n3.py` (charpente de `sources/shabbat/siman-407/niveau-3-synthese*.html`, publié ; libellé de section remplacé dans l'entête ; marqueurs [[…]] résolus par build410n2.py) + corps `s410/n3-corps-{fr,he,en}.html` + entête `s410/gen410n3meta.py` (SOURCE, écrit `n3-meta.json`). **Index** : `s410/gen410idx.py` (SOURCE : héros, cartes, voisin, entêtes ; écrit `idx-corps-*.html` et `idx-meta.json`) → `s410/build410idx.py` (charpente de `siman-407/index*.html`). Toute correction va DANS CES SOURCES, puis `python3 oh366/memoire-e12/s410/gen410n3meta.py && python3 oh366/memoire-e12/s410/build410n3.py` / `python3 oh366/memoire-e12/s410/gen410idx.py && python3 oh366/memoire-e12/s410/build410idx.py` — jamais dans la page seule.
- Page-pont : section 5 du N3 = « Le Choulhan Aroukh HaRav — page-passerelle » (HE « שולחן ערוך הרב — דף מעבר », EN « The Shulchan Aruch HaRav — bridge page »), une ligne ; aucun tableau Mehaber / SA HaRav ; aucune position prêtée au Rav ; piège 6 = ne pas lui prêter de position sur ce siman. Couverture : « 3 séifim dans le Choulhan Aroukh ; le Choulhan Aroukh HaRav, tel qu'il nous est parvenu, ne porte pas ce siman » (formule du N1).
- Pas de tableau détaillé des divergences au N3 (production allégée) : partout la forme courte + renvoi exact au N2 — D1 « sur qui acquiert ainsi la chevita » → section 2 ; D3 « celui qui est revenu de lui-même » → section 3 ; D2 « ce que vise cette restriction, et la portée de « pauvre » » → section 4 ; D4 « descendu de l'étage et revenu de lui-même : le Biour Halakha laisse la question à l'étude » → section 5 ; D5 « le fait de dire » → section 6 ; séif ג « pour lui, la Michna Beroura renvoie à son ס״ק ב » → section 7. Renvois relus contre les h2 du N2 (FR, HE « פרק N », EN) ; décompte identique dans les trois langues (sections 2-7 : 8/9/9/13/11/9).
- Condition du séif ב ajoutée PARTOUT où « descendre de l'étage » est dit (axiome, Q2-Q3 de l'arbre, règle d'or, commandement 3, entête N3, héros et entête de l'index) : « quand son compagnon l'a fait revenir avant qu'il ne sorte de l'entrée de la cour » (שו״ע ת״י:ב), avec la réserve du BH (D4) là où « revenu de lui-même » voisine.
- Condition de la MB ס״ק ג (« à condition qu'il lui ait été possible d'y arriver ») et restriction « pauvre ou loin » (séif א) jointes à chaque énoncé de la règle du séif א (axiome, concepts, déroulement, arbre, mnémonique ה, piège 1, cas 1-2, règle d'or, commandement 1 → « point suivant », entêtes N3 et index).
- Arbre de décision : pas de branche « non » sur la mise en route (MB ס״ק ו permet au pauvre de dire dans sa maison, et le BH discute) ; « ni pauvre ni loin → le séif écrit : « non » » avec la réserve D2 dans la question même.
- Mnémonique מ-ה-נ-ב-י-כ-א : מי שנתכוין… / החזירו חבירו ללון / נעשה כמי שעמד שם / בעני / ירד מן העליה / כל שהוא / אנשי העיר (mots entiers du séif, dans l'ordre).
- « Les trois cas que le séif nomme » réécrit « Les cas que le séif nomme » (À VÉRIFIER de verifier-denombrements ; compte exact mais énumération fermée inutile).
- Index : h1 FR « Celui qui se met en route pour acquérir la chevita », HE « המחזיק בדרך כדי לקנות שביתה », EN « One who sets out on the road to acquire shevisah » ; titre hébreu du héros = chapeau (extrait) ; <title> FR/EN au sujet arrêté, HE au chapeau (lu par gen-pont-oh.py : vérifié, les trois se lisent). Carte N4 : h3 « Daat HaRav — page-passerelle » / « דעת הרב — דף מעבר » / « Daat HaRav — bridge page », texte « le Choulhan Aroukh de l'Admour HaZaken, tel qu'il nous est parvenu, ne porte pas ce siman ; cette page ne reconstruit aucun texte du Rav : elle renvoie aux niveaux 1 à 3 », bouton « 🌉 Page-passerelle ». Carte N1 sans « gloses du Rama ». Voisin : « ← Siman 409 — Les lois du lieu où l'on dépose l'érouv » (titre du N1 de 409 ; l'index de 409 n'existe pas encore) ; pas de « suivant ». N3 : précédent → /oh/409/synthese, suivant en nav-spacer.
- Portes (3 déc. 2026, siman entier, 12 fichiers) : alignement 9 blocs, 0 ; citations fr,he,en 204 examinées, 196 confrontées, 196 conformes, 0 variante/réf. fausse/introuvable/non résolue, 8 sans réf. (celles du N2) ; troncatures 0 trou, 0 coupure ; dénombrements 0 FAUX, 0 DÉSACCORD (À VÉRIFIER N3/index : « The four levels » gabarit, « les cas » réécrit) ; langues, balises, classes, url-langue, liens-langue, résidus : 0 ; étiquettes 0 ; ancrage 0 rattachement ; liens morts du 410 : seulement /oh/410/daat-harav* (page-pont à générer) et /oh/409/, /oh/409/synthese* (pas encore écrits) ; audit-simanim : 410 « N4 : fichier absent » seulement ; canonical = og:url ×12, JSON-LD parse ×12, </html> ×12. CSV des citations déplacé dans s410/chk/cit410-n3idx.csv, rien dans audit/.
- À signaler au coordinateur : l'entête du N1 (description fr/he/en) et l'encadré « Le cœur du siman » du N1 (fr/he/en) écrivent « se mettre en route, c'est même descendre de l'étage » SANS la condition du séif ב (ramené par son compagnon avant de sortir de l'entrée de la cour), à côté de la liste du séif א qui compte « il est revenu de lui-même » : lu ensemble, cela couvre le cas que le BH laisse à l'étude (N2, section 5).
- N4 = page-pont générée par scripts/gen-pont-oh.py --date 2026-12-03 410 (lacune SAH 410, Sefaria vide) ; non retouchée à la main.

## Vérification allégée, passe 1 (arbitre, 3 décembre 2026)
Sources reconstruites avant correction : gen-n1-meta + build410n1 et gen410n3meta + build410n3 reproduisaient À L'OCTET les six pages publiées (aucune correction faite hors source). Corrections faites DANS les sources (gen-n1-meta.py, n1-corps-{fr,he,en}.html, n3-corps-{fr,he,en}.html), puis reconstruction ; index, N2 et page-pont non touchés.
- O1 + O4 (même défaut : la condition du séif ב est perdue dans l'entête du N1 et dans l'encadré « Le cœur du siman ») — FONDÉE. Preuve : שו״ע ת״י:ב « אפילו ירד מן העליה … קודם שיצא מפתח החצר החזירו חבירו ה״ז החזיק » ; BH ד״ה החזירו חבירו « … וצ״ע לדינא ». Correction, trois langues : meta description (gen-n1-meta.py) et encadré → « quand son compagnon l'a fait revenir avant qu'il ne sorte de l'entrée de la cour (s'il revenait de lui-même, le Biour Halakha laisse la question à l'étude[ : niveau 2]) ». Occurrences mesurées : le sujet du N1, les concepts, le tableau, le N3 et l'index portaient déjà la condition ; og:description du N1 est générique (rien à faire).
- O2 (cas 3 « il descendait de l'étage pour aller fixer sa chevita » sans la réserve D1 ; au N1, sans « pauvre ou loin ») — FONDÉE. Preuve : MB ת״י ס״ק ב « אבל ביצא כדי לערב לא חשיב כבא בדרך » ; שו״ע ת״י:א « אבל אם לא היה עני ולא רחוק לא ». Correction : cas 3 du N1 et du N3 → « sur qui acquiert ainsi la chevita, celui qui est sorti pour l'acquérir ou celui qui est sorti pour aller ailleurs, les commentateurs divergent (MB ס״ק ב[ ; N3 : niveau 2, section 2]) » ; N1 : ajout « (que ce séif dit d'un pauvre, ou de celui qui est loin) » (forme du N3). Même réserve courte ajoutée au point 3 de la synthèse du N1 (avec la réserve D4) et au commandement 3 du N3 (« niveau 2, section 2 »). Laissés tels quels : les énoncés du séif ב qui le citent ou le paraphrasent (concepts, schéma, mnémonique, piège 3), voisins d'un énoncé du séif א qui porte D1.
- O3 (« tous les gens de la ville l'ont interdit », michna, N1 FR) — FONDÉE (contresens). Preuve : עירובין נ״ב ע״א « הוּא מוּתָּר לֵילֵךְ, וְכׇל בְּנֵי הָעִיר אֲסוּרִין ». Correction : « et il est interdit à tous les gens de la ville [d'y aller] ». EN (« are forbidden ») juste ; HE sans traduction ; N2 FR « ne l'ont pas » (lui a le droit… eux ne l'ont pas) est juste, non modifié.
- O5 (page-pont : « niveaux 1 à 3 (Mehaber et Rama) » quand le siman 410 n'a aucune glose du Rama) — FONDÉE, mais défaut du GÉNÉRATEUR scripts/gen-pont-oh.py (l. 61, 71, 80 et leurs équivalents HE/EN) : page-pont non retouchée → « doutes » pour le coordinateur.
- Portes après correction : verifier-citations (fr,he,en) 196 conformes, 0 variante / réf. fausse / introuvable / non résolue, 8 sans réf. ; verifier-troncatures 0 trou, 0 coupure. CSV déplacé dans s410/chk/cit410-arb1.csv, rien dans audit/.

## Coordinateur — page-pont (3 décembre 2026, pendant la passe 2)
- Le générateur `scripts/gen-pont-oh.py` écrivait en dur « Mehaber et Rama » (HE « המחבר והרמ״א », EN « Mechaber and Rema ») ; objection fondée de l'arbitre du 411 (passe 1) : 410 et 411 n'ont aucune glose du Rama. Corrigé dans le générateur : formule neutre « Choulhan Aroukh, Orah Haïm N » / « שולחן ערוך אורח חיים סימן N » / « Shulchan Aruch, Orach Chayim N », et « le texte du Choulhan Aroukh ». Pages-pont 409-411 régénérées (5 lignes par page, rien d'autre) ; portes de la page-pont vertes.

## Vérification allégée, passe 2 (arbitre, 3 décembre 2026)
- O1 (page-pont : « niveaux 1 à 3 (Mehaber et Rama) », « le texte du Mehaber et du Rama » quand le siman 410 n'a aucune glose du Rama) — FONDÉE. Preuve : שו״ע או״ח ת״י, séifim א-ג (Maginei Eretz, « ובו ג סעיפים ») : aucun « הגה » ; N1 section 6 le dit. Correction : DÉJÀ FAITE par le coordinateur dans le générateur scripts/gen-pont-oh.py (formule « Choulhan Aroukh, Orah Haïm 410 » / « שולחן ערוך אורח חיים סימן ת״י » / « Shulchan Aruch, Orach Chayim 410 », « le texte du Choulhan Aroukh »), page-pont régénérée. Mesuré dans les trois fichiers niveau-4-daat-harav* : 0 occurrence de Rama / Rema / רמ״א / Mehaber / Mechaber / המחבר. Page-pont non retouchée à la main ; aucune autre correction.
- Portes : verifier-citations (fr,he,en) 196 conformes, 0 variante / réf. fausse / introuvable / non résolue, 8 sans réf. ; verifier-troncatures : aucune citation ne saute un passage. CSV déplacé dans s410/chk/cit410-arb2.csv, rien dans audit/.

## Coordinateur — après la passe 3 (3 décembre 2026)
Reconstruction à blanc identique à l'octet d'abord, puis table `oh366/fix-e12-coord.py`, puis reconstruction.
- FONDÉE (passe 3, halakha) : le N1 disait, pour l'envoyé du séif ג, « sur ce point, les commentateurs divergent » ; la MB ס״ק ט ne fait que
  renvoyer au ס״ק ב, et le N2 (section 7) refuse d'en tirer la conséquence. Deux occurrences par langue (« Ce que dit ce séif », concept
  עירובם) : désormais « (ס״ק ט) : niveau 2, section 7 ». La forme du tableau et du cas 4 (« renvoie à la divergence de son ס״ק ב ») est gardée.

## Coordinateur — après la confirmation c1 (6 décembre 2026)
Reconstruction à blanc identique à l'octet d'abord, puis table `oh366/fix-e12-c1.py`, puis reconstruction.
- FONDÉE (c1, halakha) : le commandement 3 du N3, le point 3 de la synthèse du N1 et le récapitulatif du N2 donnaient « il a acquis la
  chevita » (séif ב) sans la restriction du séif א qu'il précise (pauvre ou loin ; pour le riche, le Biour Halakha rapporte le 'Hayé Adam
  et conclut « ונכון הוא »). Désormais, avec la forme du cas 3 : « séif ב, qui précise la règle du séif א, que ce séif dit d'un pauvre, ou de
  celui qui est loin ; sur ce que vise cette restriction (…) et sur qui acquiert ainsi la chevita (…), les commentateurs divergent ».
- FONDÉE (c1, halakha) : l'entête de l'index (description, og, twitter, JSON-LD) et le héros, et les entêtes des N1 à N3, nommaient deux
  divergences sans le cas qu'elles touchent. Désormais : « sur celui qui est sorti pour acquérir la chevita, et non pour aller ailleurs »
  (MB ס״ק ב) ; « sur le fait de dire quand il n'a pas de maison là-bas » (MB ס״ק ז, « ויש חולקין דדוקא במי שיש לו שני בתים »). Au N2 (liste
  des points disputés) : « qui acquiert ainsi la chevita (celui qui sort pour l'acquérir, ou celui qui sort pour aller ailleurs) ». Dans le
  corps, la formule « sur qui acquiert ainsi la chevita » est gardée : le cas y est nommé (N1 cas 3 et tableau, N2 section 2, N3 cas 3).

## Coordinateur — après la confirmation c2 (6 décembre 2026)
Reconstruction à blanc identique à l'octet d'abord, puis table `oh366/fix-e12-c2.py`, puis reconstruction. Ma correction de c1 s'était
arrêtée à l'entête.
- FONDÉE (c2) : les cas 1 et 2 (N1, N3) posent exactement la situation disputée (sorti pour y fixer sa chevita) sans le dire. La formule
  anonyme « sur qui acquiert ainsi la chevita » est remplacée PARTOUT dans le corps (15 occurrences par langue, N1 à N3) par le cas nommé :
  « sur celui qui est sorti pour acquérir la chevita, et non pour aller ailleurs » (MB ס״ק ב) ; gardées : les formules qui nomment déjà les
  deux cas, et la liste de thèmes du N3 (« le niveau 2 expose notamment… »). Cas 1 : « comme ici » ; cas 2 : la même réserve ajoutée à côté
  de celle du retour de lui-même.

## Coordinateur — après la confirmation c3 (6 décembre 2026)
Mesure par `oh366/controle-e12.py` (0 après correction ; 33 énoncés relevés sur l'état d'avant). Correction : `oh366/fix-e12-c3.py`.
- FONDÉE (c3, deux fois) : ma correction de c1 restreignait la divergence sur le fait de dire à « quand il n'a pas de maison là-bas » : c'est
  la voix du Ba'h et du Beit Méir (MB ס״ק ז), alors que le Tour rapporte que selon Rachi il faut dire même avec une maison là-bas (N2,
  sections 2 et 6). Retour à la forme ouverte dans tous les entêtes et le héros : « sur le fait de dire « ma chevita est à tel endroit » ».
- FONDÉE (c3) : le récapitulatif du N2 ne portait pas la divergence D1 (le mémo de c1 disait le contraire) ; désormais comme au N1 et au N3.
  Même réserve ajoutée au mnémonique « ירד מן העליה » du N3.
- FONDÉE (c3) : le cas 3 (N1, N3), dont la situation est le cas disputé, dit désormais « comme ici », comme les cas 1 et 2.

## Coordinateur — après la confirmation c4 (6 décembre 2026)
Correction : `oh366/fix-e12-c4.py` ; mesure : `controle-e12.py`, élargi à deux règles (36 énoncés relevés avant, 0 après).
- FONDÉE (c4) : la règle de l'envoyé (séif ג) était donnée sans le renvoi de la MB (ס״ק ט) à son ס״ק ב dans l'entête et le héros de l'index,
  l'entête des N1 et N3, le contexte et « Le cœur du siman » du N1, la règle d'or du N3. Ajouté à chacun : « pour lui, la Michna Beroura
  renvoie à son ס״ק ב : niveau 2, section 7 » (HE avec un point-virgule : « שלה: רמה » se lisait par guématrie « MB 335:245 »).
- FONDÉE (c4) : le cas 3 (N1, N3) donnait la restriction « pauvre ou loin » sans dire que sa portée est disputée (MB ס״ק ו ; le BH rapporte
  le 'Hayé Adam) ; désormais « sur ce que vise cette restriction, les commentateurs divergent ».
