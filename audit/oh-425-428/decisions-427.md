# Siman 427 — décisions de fond (une ligne chacune, avec sa source)

**Niveau 1 construit par script** : `oh366/memoire-e16/s427/build427n1.py` (charpente de
`sources/shabbat/siman-424/niveau-1-base*.html`, dernier publié : tête jusqu'à `<main>`, queue depuis `yh-watermark`,
nav-spacer gardé, « précédent » → /oh/426/base) + corps `s427/n1-corps-{fr,he,en}.html` + entête `s427/n1-meta.json`,
GÉNÉRÉ par `s427/gen-n1-meta.py` (SOURCE de l'entête). Toute correction du niveau 1 se fait DANS CES SOURCES, puis
`python3 oh366/memoire-e16/s427/gen-n1-meta.py && python3 oh366/memoire-e16/s427/build427n1.py` — jamais dans la page seule.
Les citations hébraïques du corps sont des marqueurs [[…]] résolus par `scripts/sefaria-extrait.py` (rien de retapé).
Aides : `s427/test-marq.py` (résout des marqueurs lus sur stdin), `s427/suite.py FICHIER` (texte avant/après chaque extrait),
`s427/sansref.py`. Sources téléchargées : `s427/src/`. CSV des portes : `s427/chk/`.

**Niveau 3 et index construits par script** (agent niveau 3 + index, 23 décembre 2026) — charpente : `sources/shabbat/siman-424/niveau-3-synthese*.html` et `sources/shabbat/siman-424/index*.html` (publiés).
N3 : corps `s427/n3-corps-{fr,he,en}.html` + entête `s427/n3-meta.json` ÉCRIT par `s427/gen427n3meta.py` (SOURCE de l'entête) ; assemblage `s427/build427n3.py`. Relancer : `python3 oh366/memoire-e16/s427/gen427n3meta.py && python3 oh366/memoire-e16/s427/build427n3.py`.
Index : SOURCE DE VÉRITÉ `s427/gen427idx.py` (écrit `s427/idx-corps-{fr,he,en}.html` et `s427/idx-meta.json`) ; assemblage `s427/build427idx.py`. Relancer : `python3 oh366/memoire-e16/s427/gen427idx.py && python3 oh366/memoire-e16/s427/build427idx.py`.
Toute correction du N3 ou de l'index va DANS CES SOURCES, jamais dans la page seule. Marqueurs [[…]] résolus par build427n1.py.

## Niveau 1 (agent niveau 1, 23 décembre 2026)
- Comptes mesurés (sefaria-extrait, 23 déc. 2026) : Mehaber 1 séif (Maginei Eretz, chapeau « כשראש חדש ב' ימים היאך כותבין בשטרו'. ובו סעיף אחד: ») ; Torat Emet 363 : 1 segment, vocalisé, sans chapeau, parenthèse et glose en <small> ; MB 3 ס״ק (premier « (א) ») ; Biour Halakha 1 (sur « כשראש חודש וכו׳ » : le calendrier des keviot du Tour) ; Magen Avraham 1 ; Taz 1 ; Tour 1 segment ; Beit Yossef 1 segment ; Ba'h (Bach,_Orach_Chaim.427) 1 ; Be'er HaGolah 1 ; Ba'er Hetev 1 ; Eliya Rabba 1 segment (contient [א] et [ב]). SA HaRav : page-pont (cahier 0-quinquies), non re-mesuré.
- Le séif : formule du premier jour d'un Roch 'Hodech de deux jours (« ביום ראש חדש שהוא יום שלשים לחדש שעבר ») ; puis, en petits caractères dans les DEUX éditions, une parenthèse SANS הגה « (ומונין לחדש מיום השני וכותבין בו בא' לחדש) (טור) », puis la glose « הגה כשמעברין השנה… (טור) ». La parenthèse n'est attribuée à personne (leçon 417-424), décrite « imprimée en petits caractères, sans הגה » partout.
- « (טור) » : la page ne dit nulle part quel passage du Tour vise l'une ou l'autre référence. Le Tour OC 427 est cité pour lui-même (raison des deux jours : « ויום ל׳ עושין… והשני ב׳ ימים » ; formules du premier jour : « וכותבין ביום הראשון… לחדש שעבר », avec « ויש מדקדקין » = formule du séif) et en parallèle (« וממנו יהיה המנין והוא יום הקביעה »), jamais comme la cible de la référence. Mesure : Tour OC 427 (Sefaria) ne parle pas d'Adar ; Tour EH 126 écrit « וביום שני של ראש חדש יכתוב באחד לירח פלוני כי חשבונו מיום השני » et, pour le premier jour, « ביום ל׳ לחדש ניסן שהוא ר״ח אייר » (ordre du Ba'h !), et en année embolismique « באדר הראשון לירח אדר הראשון » ; Tour HM 43 : « דסתם אדר הוא הראשון דלשני קורין לו אדר שני ». Non mis au niveau 1 (voir doutes ; au niveau 2).
- Formule du premier jour : MB ס״ק א (« ר״ל שכך כותבין ודעת הב״ח שכותבין להיפך … וכן משמע מפמ״ג ») → partout « sur l'ordre de la formule, les commentateurs divergent » + renvoi (section 3 ; niveau 2), entêtes compris ; quand le Ba'h est nommé, le Pri Megadim l'est aussi (comme la MB). Vérifié sur Bach,_Orach_Chaim.427 : « אבל בכותב ביום ראשון דר״ח יכתוב ביום ל׳ לחדש ניסן שהוא ר״ח אייר … ולא בלשון שכתב רבינו » (même cas : premier jour). Le N1 ne cite pas le Ba'h directement.
- Parenthèse : MB ס״ק ב (« ר״ל שממנו מתחילין… כי הוא עיקר הקביעות והיום שלשים הוא רק השלמה לחודש שעבר ») toujours attribuée à la MB (« selon la Michna Beroura… car… ») ; la condition « Roch 'Hodech de deux jours » accompagne la règle du second jour dans chaque résumé.
- Glose du Rama (Adar) : condition « quand on intercale l'année » partout ; MB ס״ק ג (« וה״ה כשמברכין… ומסקנת האחרונים דהנכון לפרש בשניהם… ») rendue « selon la Michna Beroura, la conclusion des A'haronim est qu'il est JUSTE de préciser dans les deux » partout où la règle est énoncée (entêtes, sujet, encadré, sections 2-4, 6-8). Degré : « הנכון » = « il est juste », jamais « on doit ».
- Taz ס״ק א cité EN ENTIER (« דהכי ס״ל… יאמר שני ») : une première version le coupait sur « …אדר שני » avant « וכ׳ מו״ח ז״ל אבל… » (clause qui retourne) — fusionnée. Ce qui suit « וכ׳ מו״ח ז״ל » est rendu comme parole du Ba'h rapportée par le Taz (le Ba'er Hetev l'attribue de même : « וכ״כ הט״ז בשם הב״ח דנכון לפרש בשניהם ») ; partout où le Taz est cité (« le Rama suit R. Yehouda »), la page ajoute qu'il rapporte le Ba'h (« il est juste de préciser dans les deux »).
- Baraïta : Nedarim 63a seg. 8 (question « לימא מתניתין רבי יהודה היא » + baraïta R. Méïr / R. Yehouda) citée avec la réponse d'Abbayé (seg. 9, en entier) ; « la guemara l'appuie ensuite d'une autre baraïta (63b) » (63b : « והתניא… שמע מינה הא דפשיטא ליה… »). Crochets [la baraïta] / [la Michna] : lecture simple de la sougya (le Chakh YD 220 ס״ק יז : dans les actes, les témoins savent que l'année est embolismique).
- Magen Avraham ס״ק א cité jusqu'à « גבי גט » (suit « ע״ש ») ; « (מ״צ) » laissé tel quel, non développé ; « וכ״כ בא״ע גבי גט » rendu impersonnellement (« c'est ce qui est écrit dans Even HaEzer, à propos du guet ») — vérifié : SA EH 126:7 (« באדר ראשון לירח אדר ראשון… »). Vérifié : Chakh YD 220 ס״ק יז cite bien le Maharil (« כשמברכים אלו שני חדשים בב״ה קורין לראשון אדר א׳ ולשני אדר ב׳ וכן כותבין בגטין וכתובות ושטרות »).
- Biour Halakha : une phrase, citée sur ses premiers mots (« ועיין סדר הקביעות בטור ») ; dit seulement qu'il traite de ce calendrier et non de l'écriture des actes. Eliya Rabba non cité (un seul segment pour [א] et [ב] : « ס״ק ב » se résoudrait mal). Be'er HaGolah, Ba'er Hetev non cités.
- Cas pratiques : cinq lignes, une par cas (premier jour ; second jour ; premier Adar ; second Adar ; bénédiction du mois à la synagogue), chacune avec sa condition et la réserve du cas. Le cas de la bénédiction du mois rend la MB littéralement (« il écrira ») sans dire si la conclusion des A'haronim vise aussi l'annonce (doute au Rav).
- « les deux avis » (À VÉRIFIER de verifier-denombrements) remplacé par « les avis de Rabbi Yehouda et de Rabbi Méïr » dans les trois langues.
- Pages hébraïques : « סימן תכ״ו · 426 », « סימן תכ״ח · 428 », « מסימן תי״ז · 417 עד סימן תכ״ח · 428 » ; aucune formule hébraïque retapée entre « » (dans la prose HE, la formule est écrite sans guillemets, comme au 424).
- Roch 'Hodech jamais présenté comme loi de Chabbat ; aucune position prêtée au Choulhan Aroukh HaRav (seul renvoi : niveau 4, page-passerelle). Le Rav n'est cité nulle part (aucun passage ailleurs n'a été vérifié sur ce sujet).
- Dates JSON-LD : 2026-12-23 (celles du modèle 424 ; à ajuster par le coordinateur). « précédent » → /oh/426/base ; « suivant » en nav-spacer.
- Portes du niveau 1 (23 déc. 2026, état final) : verify-chabbat-source 427 IDENTIQUE ×3, découpe et parité ✅ ; verifier-alignement 3 fichiers, 3 blocs, 0 anomalie ; verifier-citations (fr,he,en) 51 examinées, 51 confrontées, 51 conformes, 0 sans réf./non résolue/variante/réf. fausse/introuvable (MB : 3 adresses justes) ; verifier-troncatures 68 extraites, 57 jugeables, 48 confrontées, 9 non confrontables (Nedarim 63a ×6, titre du 428 ×3 — relues : citées en entier), 0 trou, 0 coupure ; verifier-encadres 9 citations, 0 hors séif ; couverture 1/1 ; étiquettes 0 ; ancrage 1 conforme (MB), 0 écart ; dénombrements 0 FAUX, 0 DÉSACCORD, 0 À VÉRIFIER ; langues, url-langue, balises, classes, liens-langue, résidus : 0 ; canonical = og:url ×3, JSON-LD parse ×3, </html> ×3. verifier-liens non lancé (N2-N4 de 427 et 426 pas encore écrits).
- À l'agent du niveau 2 / au coordinateur : le N1 renvoie au « niveau 2 » pour (1) l'ordre de la formule du premier jour (séif vs Ba'h et Pri Megadim, MB ס״ק א ; les deux formules du Tour OC 427 ; Tour EH 126 qui écrit l'ordre du Ba'h pour le guet) et (2) le nom du premier Adar (Rama = R. Yehouda selon le Taz ; Ba'h via le Taz ; Magen Avraham / Chakh / Maharil ; « מסקנת האחרונים », MB ס״ק ג). Le N2 doit porter ces deux points.

## Niveau 2 (agent niveau 2, 23 décembre 2026)
**Construit par script** : `oh366/memoire-e16/s427/build427n2.py` (charpente de `sources/shabbat/siman-424/niveau-2-lamdan*.html`,
nav-spacer gardé, « précédent » → /oh/426/lamdan ; entête dans le dict META du script) + corps `s427/n2-corps-{fr,he,en}.html`
(marqueurs [[…]] résolus par le résolveur de build427n1.py). Toute correction du niveau 2 se fait DANS CES SOURCES, puis
`python3 oh366/memoire-e16/s427/build427n2.py`. Sources téléchargées : cache de scripts/sefaria-extrait.py.
- Plan (8 sections + texte, ordre du séif) : 1 raison des deux jours (Tour : mois de jours entiers, « ויום ל׳ עושין… והשני ב׳ ימים » ; BY, Ba'h seg. 1, BH une phrase) ; 2 formule du premier jour ; 3 parenthèse (second jour) ; 4 glose du Rama + Nedarim 63a-b ; 5 Rambam / Taz / Ba'h ; 6 guet, actes, bénédiction du mois ; 7 conclusion des A'haronim ; 8 récapitulatif.
- Mesures (Sefaria, 23 déc.) : Ba'h `Bach,_Orach_Chaim.427` 2 segments (le 2 porte tout le commentaire) ; Eliya Rabba 427 2 segments ([ב] = seg. 2, sur le Levouch « אדר סתם ») ; Pri Megadim : `…Mishbezot_Zahav.427` et `…Eshel_Avraham.427`, 1 segment chacun ; Ba'er Hetev 427, 1 segment ; Nedarim 63a seg. 6 (Michna) à 9 (Abbayé), 63b seg. 1-2 ; Tossafot Nedarim 63a seg. 8 ; Ran Nedarim 63b seg. 4 ; Rambam Nedarim 10:6 ; Chakh YD 220 ס״ק יז ; SA EH 126:6-7 ; SA HM 43:28 ; Tour EH 126 (1 segment) ; Tour HM 43 seg. 20. SA OC 428:1 ne parle pas d'Adar (vérifié) ; Tour OC 427 ne parle pas d'Adar (vérifié).
- Ordre de la formule du premier jour : machloket-box de la section 2 avec TOUTES les voix citées (Tour : « ביום ר״ח » puis « יש מדקדקין » = séif ; MB ס״ק א ; Ba'h « ביום ל׳ לחדש ניסן שהוא ר״ח אייר … ולא בלשון שכתב רבינו » ; PM Michbetsot Zahav « וכותבין בשטרות ג״כ … עב״ח » ; pour le guet, Tour EH 126 et Mehaber EH 126:6 écrivent l'ordre du Ba'h) ; « sur l'ordre de la formule dans les actes, les commentateurs divergent ; la page ne tranche pas ». Le Ba'h est cité en entier, en trois morceaux contigus ; son « ודוקא » est présenté avec ce qu'il restreint (« ביום אחד »).
- Le Mehaber EH 126:6 est cité avec la glose du Rama qui suit (« וי״א שאין ליתן גט בשום ר״ח … אם לא במקום שיש חשש לעיגון »), pour ne pas s'arrêter avant elle.
- Parenthèse : non attribuée ; « (טור) » : la page cite Tour OC 427 (« וממנו יהיה המנין ») ET Tour EH 126 (« וביום שני של ראש חדש יכתוב באחד לירח פלוני כי חשבונו מיום השני ») et ne tranche pas lequel la référence vise. Glose du Rama, « (טור) » : Tour OC 427 ne parle pas d'Adar ; la page cite Tour HM 43 (« דסתם אדר הוא הראשון ») ET Tour EH 126 (« לירח אדר הראשון … לירח אדר השני ») et ne tranche pas.
- Nedarim : Michna, « אלמא… ראשון הוא », question + baraïta, réponse d'Abbayé, Tossafot 63a (explication d'Abbayé), appui de 63b (« והתניא » = בניחותא selon les Tossafot 63b → traduit « et il est enseigné de même »), puis le Ran pour la halakha (« ולענין הלכה … בין בגיטין בין בשטרות »).
- Taz cité en entier ; « וכ׳ מו״ח ז״ל » → parole du Ba'h, que le Taz rapporte (dit dans les trois langues). Rambam Nedarim 10:6 en deux citations (vœu « עד ראש אדר » sans savoir ; puis « ואם ידע… עד ראש אדר שני ») ; le passage intermédiaire est nommé (« après le vœu jusqu'à la fin d'Adar »), non rendu. La correspondance avec la distinction d'Abbayé est dite comme une comparaison des deux textes.
- Chakh YD 220 ס״ק יז : deux citations — la difficulté (« וצ״ע דבח״מ … עדים ידעי שהשנה מעוברת ») et la conclusion (« מיהו ודאי לכתחלה … והכי נהוג »), avec « והכי נהוג » rendu partout où le Chakh est résumé. « הרב » → [le Rama] (usage du Chakh ; confirmé par EH 126:7, qu'il attribue au « Rav »). « ר״ס תכ״ח » : signalé comme l'adresse du Chakh, la page ne tranche pas quel passage il vise (dans Sefaria, la glose est à la fin du 427 ; 428:1 ne parle pas d'Adar).
- SA EH 126:7 : la glose en petits caractères qui suit le Mehaber n'a pas « הגה » dans Sefaria → « une glose que le Chakh attribue au Rav [le Rama] », jamais « le Rama » seul (leçon : parenthèse sans הגה).
- Premier Adar : machloket-box de la section 7 avec toutes les voix citées (Rama/Taz, Tour HM 43 et Mehaber HM 43:28, Ran, Ba'h via le Taz, Chakh avec l'Ateret Zahav, EH 126:7 et sa glose, Magen Avraham avec « (מ״צ) », Chakh « והכי נהוג », Eliya Rabba, MB ס״ק ג) ; « pour le premier Adar, les commentateurs divergent ; la page ne tranche pas ». Le Ba'er Hetev est cité pour son attribution (« וכ״כ הט״ז בשם הב״ח ») seulement, pas pour ses renvois (« סימן ר״ח », « קכ״ז ס״ד », qui diffèrent du MA) — non cités, non commentés.
- Aucun hébreu retapé : chaque fragment hébreu de la prose FR/EN (et les formules entre « » de la prose HE) passe par un marqueur. Pages HE : aucun numéro de siman en chiffres seuls.
- Le Rav n'est cité nulle part ; renvoi final au niveau 4 = page-passerelle.
- Portes du niveau 2 (23 déc. 2026, état final, sur les 6 pages existantes du siman) : verifier-citations (fr,he,en) 182 examinées, 148 confrontées, 148 conformes, 0 variante / réf. fausse / introuvable / non résolue (34 sans référence : Ba'h, PM, Chakh, Ba'er Hetev, Tour EH/HM — ouvrages hors de la table de la porte ; tous extraits par marqueur) ; verifier-troncatures 0 trou, 0 coupure (97 confrontées) ; verifier-denombrements 0/0/0 ; langues, url-langue, balises, classes, liens-langue, résidus : 0 ; alignement 0 ; encadrés 0 hors séif ; étiquettes 0 ; ancrage 1 conforme ; audit-simanim : N2 sans erreur (N3/N4 absents, attendu) ; canonical = og:url ×3, JSON-LD parse ×3, </html> ×3. verifier-liens non lancé (N3, N4, index du 427 pas encore écrits).

## Niveau 3 et index (agent niveau 3 + index, 23 décembre 2026)
- Sujet (title de l'index, lu par gen-pont-oh.py ; h1 ; N3) = celui du N2 : FR « Dater les actes quand Roch 'Hodech dure deux jours, et le nom des deux Adar » · HE « היאך כותבין בשטרות כשראש חודש שני ימים, ושם שני האדרים » · EN « Dating documents when Rosh Chodesh is two days, and the names of the two Adars ». daat-hero-title-he / alternativeHeadline = le chapeau extrait « כשראש חדש ב׳ ימים היאך כותבין בשטרו׳ » (sans « ובו סעיף אחד »).
- Deux cas disputés (N2, sections 2 et 7), forme courte PARTOUT (axiome, concepts, arbre, mnémonique, pièges, cas pratiques, tableau final, commandements, entêtes des 6 pages) : « sur l'ordre de la formule dans les actes, les commentateurs divergent : la MB rapporte que le Ba'h écrit à l'inverse, et que c'est ce qu'implique le Pri Megadim » ; « selon la MB, la conclusion des A'haronim est qu'il est juste de préciser dans les deux ; pour le premier Adar, les commentateurs divergent ». « dans les actes » gardé : pour le guet, le Tour (EH 126) et le Mehaber (EH 126:6) écrivent l'ordre du Ba'h (N2 section 2).
- Exposé détaillé à UN endroit du N3 : section 3 « Le déroulement — du séif aux commentateurs » (forme du 421), qui reprend TOUTES les voix des sections 1 à 7 du N2 (formule : Tour, MB ס״ק א, Ba'h, PM Michbetsot Zahav, Tour EH 126, Mehaber EH 126:6, Ba'h et PM sur Roch 'Hodech du second Adar ; premier Adar : Rama/Taz, Tour HM 43, Nedarim 63a-b, Ran, Ba'h via le Taz, Rambam Nedarim 10:6, Chakh + Ateret Zahav, Ba'er Hetev, EH 126:7 et sa glose, HM 43:28, MA, Chakh « והכי נהוג » contre le Rav et le Levouch, MB ס״ק ג, ER, PM). Texte relu contre la version ACTUELLE du N2 (le dump n2fr.txt est antérieur : EH 126:7 n'y était pas encore « glose que le Chakh attribue au Rav »).
- Degrés : « הנכון » = « il est juste » ; Chakh « יש לכתוב » = « il faut écrire » (comme N2) ; Ran « צריך » ; PM « ויראה … דיעבד בגט אין לחוש » rendu « il semble que … après coup, dans un guet, il n'y a aucune crainte » ; PM « ואפשר אין קפידא » = « peut-être » ; ER « הסכימו ».
- Conditions : « quand Roch 'Hodech dure deux jours » accompagne la règle du second jour (concepts, mnémonique, commandement, cas, arbre) ; « quand on intercale l'année » accompagne la glose et la bénédiction du mois (arbre, commandement). Raison du second jour toujours « selon la Michna Beroura » (ס״ק ב). « Le Tour, dans ce siman, ne parle pas d'Adar » porte « (dans le texte que sert Sefaria) », comme le N2.
- Parenthèse : jamais attribuée (piège 3) ; « (טור) » : la page ne tranche pas, ni pour la parenthèse ni pour la glose (piège 4) ; adresse du Chakh « ריש סימן תכ״ח » : la page ne tranche pas (tableau final). Taz : ce qui suit « וכ׳ מו״ח ז״ל » est du Ba'h (piège 6 ; HE : le fragment est un marqueur TAZ).
- Arbre : Q1 (Roch 'Hodech de deux jours ? « Non » → le séif n'en parle pas ; renvoi au Ba'h sur la forme, N2 section 3), Q2 (premier/second jour), Q3 (année intercalée, Adar premier ou second ? « Non » → la glose ne parle que de l'année intercalée) ; le croisement « premier jour de Roch 'Hodech du second Adar » renvoie au Ba'h et au PM (N2 section 2) sans trancher ; cas pratique 1 le signale aussi.
- Cas pratiques = les 5 du N1 ; bénédiction du mois : MB rendue littéralement (« il écrira »), plus « le MA et le Chakh en traitent aussi » (N2 sections 6 et 7), sans dire si la conclusion des A'haronim vise l'annonce (doute du N1, toujours ouvert).
- Pas de « hidoush », pas de Rav : section 5 = une ligne vers la page-passerelle ; aucune position prêtée au Choulhan Aroukh HaRav ; carte N4 de l'index = « page-passerelle » / « דף מעבר » / « bridge page » (gabarit 424, inchangé).
- HE : « Nedarim 63a » retiré du rang des concepts dans les trois langues (dans la page HE, « בנדרים ס״ג ע״א » placé 200 caractères avant la citation de la MB ס״ק ג lui était attribué comme référence → VARIANTE fictive) ; « l'un des deux Adar » (À VÉRIFIER de verifier-denombrements) remplacé par « en Adar, le premier ou le second » dans les trois langues ; aucun numéro de siman en chiffres seuls (« סימן תכ״ו · 426 », « סימן תכ״ח · 428 », « מסימן תי״ז · 417 »).
- Voisin : « précédent » → /oh/426/ avec le titre du N1 de 426 (l'index de 426 n'existe pas encore) ; pas de « suivant » (nav-spacer au N3). Dates JSON-LD : 2026-12-23 (modèle ; à ajuster par le coordinateur).
- Portes (23 déc. 2026, état final, 12 pages du siman : N1-N3 + index) : verifier-citations (fr,he,en) 206 examinées, 172 confrontées, 172 conformes, 0 variante / réf. fausse / introuvable / non résolue (34 sans réf. : toutes au N2, aucune au N3 — sansref.py) ; verifier-troncatures 0 trou, 0 coupure ; verifier-alignement 12 fichiers, 0 écart ; verifier-denombrements 0 FAUX, 0 DÉSACCORD, 1 À VÉRIFIER (« The four levels of study », gabarit de l'index, vrai) ; langues, balises, classes, url-langue, liens-langue, résidus : 0 ; encadrés 0 hors séif ; étiquettes 0 ; ancrage 0 écart ; couverture 1/1 ; canonical = og:url ×6, JSON-LD parse ×6, </html> ×6. verifier-liens --path : 18 liens morts, tous attendus (N4 page-pont pas encore générée ; index et N3 du 426 pas encore écrits). audit-simanim : seule erreur du 427 = N4 absent (attendu).
- Au coordinateur : l'entête du N1 et du N2 dit « selon la MB, la conclusion des A'haronim est qu'il est juste de préciser dans les deux » sans « pour le premier Adar, les commentateurs divergent », que le corps du N2 écrit (sections 7 et 8) — le N3 et l'index portent les deux ; l'og:description du N1 est le texte générique du gabarit 424.

## Vérification allégée, passe 1 (arbitre, 23 décembre 2026)
Corrections faites DANS LES SOURCES (n1-corps-*, gen-n1-meta.py, n2-corps-*, build427n2.py META, n3-corps-*), puis
`gen-n1-meta.py && build427n1.py`, `build427n2.py`, `gen427n3meta.py && build427n3.py` ; diff avant/après : seules ces corrections changent (index et N4 intacts). Scripts d'édition : scratchpad/arb427/edit_n1.py, edit_n23.py, edit2.py.
- Obj. 1, 3, 6 (Chakh YD 220 ס״ק יז, conclusions omises ; « מיהו » mal situé) — FONDÉES. Preuve : entre « …עדים ידעי שהשנה מעוברת » et « מיהו ודאי לכתחלה », le Chakh écrit « ולענין דינא … יש להחמיר באיסורא דאורייתא כסברת הרמב״ם » et « והלכך בשני שטרות … נראה להלכה דאין נותנין למי שכתוב אדר סתם אלא יחלוקו וכדין שני שטרות שזמנם ביום אחד … ח״מ סימן ק״ד סעיף י׳ » (contre HM 43:28). Le Ba'h EH 126 (seg. 5, vérifié) : « ואם לא כתב אדר הראשון אלא אדר סתם או באדר השני כתב אדר סתם הגט פסול ודלא כהגה״ת ש״ע … גם בראשון אם כתב אדר סתם פסול ». Correction : N2 §5, renvoi « ce que le Chakh conclut pour la loi : section 6 » ; N2 §6, rishon-card : « après avoir discuté des deux avis » remplacé par les deux citations (marqueurs `ולענין דינא|כסברת הרמב״ם`, `והלכך בשני שטרות|סעיף י'`) + traduction (« il semble », degré du « נראה »), crochet sur le guet du Ba'h (premier et second Adar, contre la glose d'EH 126:7), l'Or Zaroua via le Maharam Mintz, puis « Puis : מיהו … והכי נהוג » ; N2 §7 machloket-box : HM 43:28 « (pour les deux actes de ce séif, le Chakh conclut autrement : ci-dessous) », glose d'EH 126:7 « — le Ba'h, que rapporte le Chakh, tient ce guet pour invalide par doute », Chakh « pour la loi : vœux comme le Rambam ; deux actes : partage ; a priori… » ; N3 §3 (étape « Le guet, les actes… ») : même ajout sur HM 43:28, et « le Chakh conclut qu'a priori… » remplacé par les trois conclusions. Trois langues. Mesure : toutes les occurrences de Chakh/Shach/ש״ך des 15 fichiers relues ; N1 (une, traduction du MA) et index (aucune) sans changement.
- Obj. 2, 4, 8 (N1 : glose du Rama + conclusion des A'haronim sans « pour le premier Adar, les commentateurs divergent ») — FONDÉES (leçon 421-424 ; N2 §7-8 laisse le point ouvert). Correction : réserve courte + renvoi « niveau 2, section 7 » à chaque énoncé, trois langues : meta description et twitter:description (gen-n1-meta.py), Sujet, encadré « Ce que dit ce séif », §2, concept §3 (באדר ראשון אדר סתם), §4 (tableau et « Le cœur du siman »), §6 (paragraphe « diffèrent donc » → « Pour le premier Adar, les commentateurs divergent ; la page ne tranche pas »), « Ce siman et le Rama », cas pratiques premier Adar (« C'est le cas que le niveau 2 dit discuté ») et bénédiction du mois, §8. og:description du N1 : texte générique du gabarit 424 (publié tel quel au 424), n'énonce aucune règle → non changé (mineur).
- Obj. 5, 9 (entête et chapeau du N2 sans la réserve sur le premier Adar) — FONDÉES. Correction : « ; pour le premier Adar, les commentateurs divergent » à la fin de description, og:description, twitter:description (META de build427n2.py), au chapeau du héros et au résumé du texte du séif, trois langues.
- Obj. 7 (N3 : commandement 4 et dernière branche de l'arbre réduisent la MB ס״ק ג à son « וה״ה ») — FONDÉE (MB : « וה״ה … ומסקנת האחרונים דהנכון לפרש בשניהם » ; Chakh : « כשמברכין החדש אדר הראשון יש לומר בפירוש אדר ראשון »). Correction : « et la conclusion des A'haronim est qu'il est juste de préciser dans les deux ; pour le premier Adar, les commentateurs divergent » aux deux endroits ; même réserve ajoutée au cas pratique « bénédiction du mois » du N3 (trouvé à la mesure). Trois langues.
- Portes après correction : verifier-citations (fr,he,en) 212 examinées, 172 confrontées, 172 conformes, 0 variante / réf. fausse / introuvable / non résolue (40 sans réf. : +6 = les deux nouvelles citations du Chakh ×3, ouvrage hors table, extraites par marqueur) ; « MB ס״ק 17 » candidat faible de guématrie (« ס״ק 17 » du Chakh dans la traduction du MA, préexistant) ; verifier-troncatures 0 trou, 0 coupure ; balises 0 ; dénombrements 0 FAUX, 0 DÉSACCORD.
- Doute (au Rav) : le Chakh tient, pour deux actes, qu'on partage (contre HM 43:28) ; la page l'expose sans trancher entre lui et le Mehaber — confirmer que cette présentation (voix rapportées, « la page ne tranche pas ») convient.

## Vérification allégée, passe 2 (arbitre, 23 décembre 2026)
Corrections faites DANS LES SOURCES (`s427/n2-corps-{fr,en,he}.html`, `s427/n3-corps-{fr,en,he}.html`), script d'édition
`scratchpad/arb427p2/edit.py` (sauvegardes : `scratchpad/arb427p2/bak/`), puis `build427n2.py`, `gen427n3meta.py && build427n3.py` ;
diff avant/après sur les 15 pages : seuls N2 et N3 changent, et seulement aux passages corrigés (N1, index, N4 identiques).
- Obj. 1 (Pri Megadim, guet « le premier du mois » à Roch 'Hodech d'Adar second) — FONDÉE (bloquant). Preuve : Michbetsot Zahav 427
  (seg. unique) « ויראה כשכותב באדר שני בא׳ לחדש אע״ג דלכתחלה יש לפרש ביום שלשים לחדש אדר הראשון … מ״מ דיעבד בגט אין לחוש כלל דהא
  ליכא למיטעי כה״ג » : « כשכותב … בא׳ לחדש » nomme le JOUR où l'on écrit ; ce qu'on « précise » a priori est « הראשון ». L'auteur décrit
  lui-même ce passage, Eshel Avraham 427 (seg. unique) : « ובט״ז כאן כתבנו מזה דבר״ח אדר הב׳ אם כתב בשלשים לאדר (סתם) שהוא יום ר״ח אדר הב׳
  ליכא למיחש דיעבד כלל ». Le cas sans crainte est « le trentième d'Adar » sans « premier », non une date « le premier du mois ».
  Correction : N2 §2, traduction FR/EN redressée (« quand il écrit en Adar second, le premier du mois [le premier jour de Roch 'Hodech
  d'Adar second] … après coup, dans un guet, il n'y a aucune crainte ») + nouveau paragraphe citant l'Eshel Avraham (marqueur
  `[[qd:REF@Peri_Megadim_on_Orach_Chayim,_Eshel_Avraham.427:1:ובט״ז כאן כתבנו|ליכא למיחש דיעבד כלל]]`, segment cité jusqu'à sa fin)
  avec sa traduction, trois langues (HE : crochet complété « ״כשכותב באדר שני בא׳ לחדש״ », paragraphe de l'Eshel Avraham et crochet
  « ״בט״ז כאן״ — במשבצות זהב על הט״ז ») ; N3 §3 (étape « La formule du premier jour ») : « s'il a écrit [le premier jour] « le premier du
  mois » » retiré, remplacé par la description de l'Eshel Avraham ; N3 piège 2 : « pour un guet où, à Roch 'Hodech du second Adar, on a
  écrit « le trentième d'Adar » sans précision ». Trois langues. Mesure : grep « aucune crainte / no concern / אין לחוש / après coup /
  after the fact / בדיעבד / premier du mois / first of the month / באחד לחודש / Pri Megadim » sur toutes les sources (N1, N2, N3,
  gen-n1-meta.py, build427n2.py META, gen427n3meta.py, gen427idx.py, idx-corps) : seules ces trois occurrences × trois langues portaient la
  lecture ; arbre (N3 l. 102) et cas pratique (N3 l. 156) ne l'énoncent pas — inchangés.
  « שהוא יום ר״ח אדר הב׳ » de l'Eshel Avraham est rendu littéralement (« qui est le jour de Roch 'Hodech d'Adar second »), sans dire si
  ces mots font partie de la formule écrite ou décrivent le jour (voir doute).
- Portes après correction : verifier-citations (fr,he,en) 215 examinées, 172 confrontées, 172 conformes, 0 variante / réf. fausse /
  introuvable / non résolue (43 sans réf. : +3 = l'Eshel Avraham ×3, ouvrage hors table, extrait par marqueur) ; « MB ס״ק 17 » candidat
  faible préexistant ; verifier-troncatures 0 trou, 0 coupure ; balises 0 ; langues 0.
- Doute (au Rav) : dans l'Eshel Avraham 427, « אם כתב בשלשים לאדר (סתם) שהוא יום ר״ח אדר הב׳ » — « שהוא יום ר״ח אדר הב׳ » fait-il partie de
  ce qui a été écrit dans le guet (ce qui expliquerait « ליכא למיטעי »), ou décrit-il seulement le jour ? La page traduit littéralement et
  ne tranche pas.

## Corrections du coordinateur après les trois passes (24 décembre 2026)
Sauvegarde des 15 pages : `oh366/memoire-e16/s427-avant-coord/` ; des sources de build : `oh366/memoire-e16/s427-src-avant-coord/`.
Reproductibilité vérifiée d'abord : gen-n1-meta, build427n1, build427n2, gen427n3meta, build427n3, gen427idx, build427idx relancés
sur les sources inchangées → 15 pages identiques à l'octet, sources générées (json, idx-corps) identiques. Corrections faites dans
`s427/n1-corps-*`, `n2-corps-*`, `n3-corps-*` seulement (scripts `scratchpad/coord427/fix1..4.py`, chaque remplacement vérifié
unique), puis reconstruction complète. Niveau 4 (page-pont) non touché, identique.
- Obj. grave (halakha) — Pri Megadim, conclusion après l'Eshel Avraham (N2 §2) — FAITE. Vérifié sur Sefaria (api/texts) :
  Mishbezot Zahav 427 « … מ״מ דיעבד בגט אין לחוש כלל דהא ליכא למיטעי כה״ג » ; Eshel Avraham 427 « דבר״ח אדר הב׳ אם כתב בשלשים לאדר
  (סתם) שהוא יום ר״ח אדר הב׳ ליכא למיחש דיעבד כלל ». Nouvelle phrase : FR « Le cas jugé sans crainte est donc celui où, à Roch 'Hodech
  d'Adar second, on a écrit « le trentième d'Adar » sans « premier », cas où l'on ne peut pas se tromper ; ce n'est pas une date « le
  premier du mois ». » ; EN « …the one where, on Rosh Chodesh of the second Adar, one wrote “on the thirtieth of Adar” without “first”,
  a case in which one cannot be mistaken; it is not a date “on the first of the month”. » ; HE « נמצא שמה שאין לחוש בו הוא כשבראש חודש
  אדר השני כתב ״בשלשים לאדר״ בלא ״הראשון״, שבכגון זה אין לטעות; ואין זה תאריך ״באחד לחודש״. » 1 énoncé corrigé par langue. Mesure
  (mesure-e16.py, mots « crainte|no concern|אין לחוש|ליכא למיחש|après coup|after the fact|דיעבד|קפידא » sans « trentième|thirtieth|
  שלשים|למיטעי|se tromper|mistaken|לטעות », 15 pages, entêtes compris) : avant 13, après 10 — les 10 restants ne sont pas la position
  levée du Pri Megadim : sa citation « ואפשר אין קפידא אם כותבין אדר ראשון או בה״א הראשון » (autre propos, ×4 : N2 ×3, N3-he ×1), la glose
  d'EH 126:7 attribuée au Rav (×5, N2 ×3, N3 fr/en), « crainte d'aguna » (Rama EH 126:6). Les autres énoncés de sa position (N3 §3,
  piège 2) portaient déjà la condition ; mots « Pri Megadim/פרי מגדים/פמ״ג/Eshel/Michbetsot » mesurés aussi : les autres occurrences
  portent sur l'ordre de la formule (MB ס״ק א), non sur le cas sans crainte.
- Obj. N2 « parenthèse » attribuée aux deux éditions — FAITE. Vérifié (api/v3, version=hebrew|all, OC 427) : Maginei Eretz
  « <small>(ומונין לחדש … בא' לחדש) (טור): הגה … </small> » ; Torat Emet 363 « <small> וּמוֹנִין לַחֹדֶשׁ … בְּא' לַחֹדֶשׁ </small>
  <small><small>(טוּר)</small>. </small> », sans parenthèses. Corrigé partout où la page nomme les deux éditions : N1 §1 (« un passage
  sans « הגה » (entre parenthèses dans l'édition Maginei Eretz) »), N1 §6 (« Le passage qui la précède … (entre parenthèses dans
  l'édition Maginei Eretz) »), N2 §3 (« un passage, entre parenthèses dans l'édition Maginei Eretz : « (ומונין…) » », accord « Il est
  suivi »), N3 tableau « Parenthèse et glose du Rama » (« un passage imprimé en petits caractères, sans הגה (entre parenthèses dans
  l'édition Maginei Eretz ; …) », « l'un et l'autre »). 4 énoncés par langue (HE : « קטע … (בסוגריים במהדורת מגיני ארץ) »). Laissés :
  les emplois de « parenthèse / parenthesis / מוסגר » qui ne parlent pas des éditions (index, titre de N2 §3, en-tête de la ligne du
  tableau N3, « le séif et sa parenthèse » N1 §7) — ils recopient l'édition par défaut ; « l'un et l'autre se terminent par (טור) »
  reste attribué aux deux éditions, ce qui est exact (Torat Emet : « (טוּר) »). Mesure : phrases nommant Torat Emet et contenant
  « parenth|מוסגר » : 0.
- Obj. N1 HE « עוסקים » (N1 §7, « Pour les cas pratiques précis ») — FAITE. FR « sur l'ordre de la formule du premier jour et sur le nom
  du premier Adar, les commentateurs divergent » ; EN « …the commentators differ » ; HE « … המפרשים חלוקים ». 1 énoncé par langue. Mesure
  « discutés|are discussed|עוסקים המפרשים » : 0 (les « C'est le cas que le niveau 2 dit discuté : … les commentateurs divergent » de N1/N3
  portent la formule courte et ne sont pas touchés).
- Obj. N2 degré du Ba'h « יש לכתוב » — FAITE. FR §2 « on doit écrire » → « il y a lieu d'écrire » ; FR §3 « a priori on écrit » → « a
  priori il y a lieu d'écrire » ; EN §3 « a priori one writes » → « a priori one should write » (EN §2 avait déjà « one should write ») ;
  HE §3, paraphrase hors guillemets, « שלכתחלה כותבין » → « שלכתחלה יש לכתוב » pour la parité (la citation du §2 reste). FR 2, EN 1, HE 1.
  Mesure « même dans les guittin|even in gittin|אף בגיטין » sans « il y a lieu|should write|יש לכתוב » : 1, hors sujet (« et de même dans
  les guittin, dans Even HaEzer 126 », traduction du Pri Megadim).
- NON FAITES (mineures facultatives, renvoyées aux remarques reportées) : Chakh qui s'appuie sur le Roch (Nedarim 63a) et les Tossafot ;
  suite du séif HM 43:28 (« כל זמן הכתוב בשטר … דנים אותו כמו בנדרים », deux objections) ; Eshel Avraham sur la bénédiction du mois ;
  motif « באיסורא דאורייתא » du Chakh dans le récapitulatif. Raison : chacune ajoute une source de plus sans que rien de la page ne
  devienne faux, et chaque ajout est un risque de défaut nouveau.
- Diff pages avant/après : N1 ×3 (3 lignes chacune), N2 fr (4 lignes), N2 he/en (3 lignes), N3 ×3 (1 ligne) ; index et N4 identiques.
- Portes après correction : verifier-citations (fr,he,en) 215 examinées, 172 confrontées, 172 conformes, 0 variante / réf. fausse /
  introuvable / non résolue, 43 sans réf. (inchangé), « MB ס״ק 17 » candidat faible préexistant (CSV : s427-chk/citations-coord.csv) ;
  troncatures 0 trou, 0 coupure ; encadrés 0 ; alignement 0 ; langues 0 ; balises 0 ; classes 0 ; liens-langue 0 ; dénombrements 0
  FAUX, 0 DÉSACCORD, 1 À VÉRIFIER (index-en « The four levels », fichier non modifié) ; verify-chabbat-source 427 IDENTIQUE 3.

## Corrections du coordinateur après la confirmation c1 (24 décembre 2026)
Sauvegarde des 15 pages : `oh366/memoire-e16/s427-avant-c2/` ; des sources : `oh366/memoire-e16/s427-src-avant-c2/`. Reproductibilité
vérifiée d'abord (gen-n1-meta, build427n1, build427n2, gen427n3meta, build427n3, gen427idx, build427idx sur sources inchangées → 15 pages
identiques à l'octet, json et idx-corps identiques). Corrections dans `s427/n1-corps-*`, `n2-corps-*`, `n3-corps-*` seulement (script
`scratchpad/coord427c2/fix.py`, chaque remplacement vérifié unique), puis reconstruction complète. Entêtes, index, N4 : non touchés (aucun
énoncé des cas visés n'y figure — mesuré). Sources revérifiées sur Sefaria : Eshel Avraham 427, Mishbezot Zahav 427, Bach OC 427, BH 427:1,
Chakh YD 220 ס״ק יז.
- G1 (conclusion du N2 §2 ; piège 2 du N3) — FAITE. N2 §2 : « Le cas jugé sans crainte, après coup, dans un guet, est donc celui où … sans
  « premier », « qui est le jour de Roch 'Hodech d'Adar second » (la page ne tranche pas si ces derniers mots font partie de ce qui a été
  écrit), cas où l'on ne peut pas se tromper ; … » ; EN idem ; HE « …בדיעבד, בגט, … בלא ״הראשון״, שהוא יום ראש חודש אדר השני (הדף אינו מכריע
  אם מילים אחרונות אלו הן חלק ממה שנכתב)… » (sans ״…״ autour de la reprise : elle développe ר״ח/הב׳). N3 : la phrase sur le Pri Megadim,
  déplacée au piège 1 (M4), rend « qui est le jour de Roch 'Hodech d'Adar second » / « which is the day… » / « שהוא יום ראש חודש אדר השני ».
  2 énoncés par langue. Mesure (« trentième d'Adar|thirtieth of Adar|בשלשים לאדר » sans « jour de Roch 'Hodech d'Adar second|… ») : 6 → 0.
  Même mots sans « après coup|after the fact|דיעבד » : 3 restants = N3 §3, unité qui suit, dans la même phrase, « après coup, dans un guet ».
- G2 (Biour Halakha 427:1) — FAITE. Ajout, condensation sans guillemets : « il/elle note ensuite, d'après le Levouch, le Yessod Olam et le
  Pri 'Hadach, que le calendrier du Tour n'est pas exact pour toutes les années, et que, pour son propos, cela ne change rien » (EN « following
  the Levush, the Yesod Olam and the Pri Chadash … for its purpose, this makes no difference » ; HE « על פי הלבוש, היסוד עולם והפרי חדש,
  שסדר הקביעות שבטור אינו מדויק בכל השנים, וכותב שלעניננו אין בזה נפקא מינה »). N1 §5, N2 §1 ; N3 §2 (tableau des concepts), §3 et tableau
  final (« une entrée, sur le calendrier du Tour, dont il signale les inexactitudes, en notant que… ») : « renvoie à l'ordre des fixations »
  → « traite du calendrier du Tour, dont il signale les inexactitudes ». 5 énoncés par langue. Mesure « ordre des fixations|order of the
  fixings|מפנה לסדר הקביעות » : 4 restants = la traduction de la citation « ועיין סדר הקביעות בטור » (N1, N2 FR/EN), suivie de l'ajout.
  Aucun calcul de calendrier.
- M1 (Ateret Zahav = Levouch sur Yoré Dé'a) — FAITE. Attesté par le Chakh (« וכ״כ בעט״ז ») ; Sefaria ne sert pas le Levouch Ateret Zahav
  (api/v2/index : « No book named »), l'identification est celle du nom de l'ouvrage (Levouch Malkhout, partie Yoré Dé'a — topic
  mordechai-jaffe). « [le Levouch, sur Yoré Dé'a] » / « [the Levush on Yoreh De'ah] » / « [הלבוש ביורה דעה] » : N2 §5, N2 §7, N3 §3, 3 par
  langue (HE §5 : la citation porte « עט״ז » ; crochet « [״הרב״ — הרמ״א; העטרת זהב — הלבוש ביורה דעה] ». Une première forme « עט״ז — … » dans
  le crochet faisait lire « ט״ז » au résolveur de verifier-citations : NON_RESOLU « Turei_Zahav…220.17 » — remplacée, porte revenue à 0).
- M3 (« יש ל… ») — FAITE. FR « il y a lieu de », EN « should », « assurément / certainly » gardés pour « ודאי » : N2 §2 PM « il faille préciser »
  → « il y ait lieu de préciser » (FR ; EN avait « should ») ; N2 §6 Chakh « יש להחמיר », « יש לכתוב », « יש לומר » (FR 3, EN 3) ; N2 §7 (FR 2,
  EN 2) ; N3 §3 PM (FR 1, EN 1 = M5) et Chakh (FR 2, EN 2). FR 8, EN 7, HE 0 (le HE écrivait déjà « יש ל… »). Laissés, à bon droit : « il faut
  qu'il écrive » / « he must write » = Ran « צריך » (N2 §4, N3 §3).
- M4 — FAITE : phrase du Pri Megadim retirée du piège 2, placée à la fin du piège 1, trois langues.
- M5 — FAITE : N3 EN « one must specify so » → « one should specify so ».
- M2 (titres hébreux « | דעת ») — NON APPLIQUÉE, sur instruction : gabarit commun (et le N4 est la page-pont générée).
- Diff pages avant/après : N1 ×3 (1 ligne), N2 fr 7, en 6, he 4 lignes, N3 fr 8, en 8, he 6 lignes ; index ×3 et N4 ×3 identiques.
- Portes après correction : verifier-citations (fr,he,en) 215 examinées, 172 confrontées, 172 conformes, 43 sans réf., 0 non résolue /
  variante / réf. fausse / introuvable (identique à l'état d'avant ; « MB ס״ק 17 » candidat faible préexistant ; CSV
  `s427-chk/citations-c2.csv`) ; troncatures 0 trou, 0 coupure ; encadrés 9 citations, 0 hors séif ; alignement 0 ; langues 0 ; balises 0 ;
  classes 0 ; liens-langue 0 ; dénombrements 0 FAUX, 0 DÉSACCORD, 1 À VÉRIFIER (index-en « The four levels », inchangé) ;
  verify-chabbat-source 427 IDENTIQUE ×3, découpe ✅.
- Doute (au Rav), inchangé : « שהוא יום ר״ח אדר הב׳ » de l'Eshel Avraham fait-il partie de ce qui a été écrit ? La page le dit ouvert à
  chaque énoncé du N2 ; le N3 le rend littéralement.

## Corrections du coordinateur après la confirmation c2 (24 décembre 2026)
Sauvegarde des 15 pages : `oh366/memoire-e16/s427-avant-c3/` ; des sources : `oh366/memoire-e16/s427-src-avant-c3/`. Reproductibilité
vérifiée d'abord (gen-n1-meta, build427n1, build427n2, gen427n3meta, build427n3, gen427idx, build427idx sur sources inchangées → 15 pages
identiques à l'octet ; n1-meta.json, n3-meta.json, idx-meta.json, idx-corps-* identiques). Corrections dans `s427/n1-corps-*`, `n2-corps-*`,
`n3-corps-*` seulement (script `scratchpad/coord427c3/fix.py`, 54 remplacements, chacun vérifié au nombre d'occurrences attendu), puis
reconstruction complète. Entêtes (json, META), index, N4 (page-pont) : non touchés, identiques. Sources revérifiées sur Sefaria
(sefaria-extrait) : Biour Halakha 427:1, Shulchan_Arukh,_Even_HaEzer.126:6 et 126:7.
- G1 (N3, tableau final, « Cas où les avis divergent, question laissée ouverte ») — FAITE. Liste mise en forme ouverte (« il laisse notamment
  ouvertes ces questions : … » / « it leaves open, among others, these questions: … » / « היא משאירה פתוחות, בין השאר, שאלות אלו: … ») et
  question de l'Eshel Avraham ajoutée : « et si, dans le guet que le Pri Megadim juge sans crainte après coup — à Roch 'Hodech d'Adar second,
  « le trentième d'Adar » écrit sans « premier » —, les mots « qui est le jour de Roch 'Hodech d'Adar second » font partie de ce qui a été écrit
  (section 2) » (EN à parité ; HE sans guillemets autour de l'hébreu : « …כשכתב בשלשים לאדר סתם בלא הראשון —, המילים שהוא יום ראש חודש אדר
  השני הן חלק ממה שנכתב (פרק 2) »). 1 énoncé par langue. « Décision pratique » relue : reste vraie (avec M3, la page ne tranche plus ce point
  par la ponctuation). Mesure « laisse ouvert|leaves open|left open|משאירה » sans « notamment|among others|בין השאר » : 4 restants, tous
  des renvois généraux (« les points disputés ou laissés ouverts : niveau 2 », « Décision pratique »), aucune liste.
- M1 (sources du Biour Halakha) — FAITE. « notamment d'après le Levouch, le Yessod Olam et le Pri 'Hadach » / « following, among others, … »
  / « בין השאר על פי הלבוש, היסוד עולם והפרי חדש » : N1 §5, N2 §1, N3 concepts et §3 — 4 énoncés par langue (le tableau final « Michna
  Beroura » ne nomme pas les sources ; la consigne disait « cinq endroits », il n'y en a que quatre qui listent). Mesure « Yessod Olam|Yesod
  Olam|יסוד עולם » sans « notamment|among others|בין השאר » : 0.
- M2 (« לעניננו ») — FAITE en FR et EN, partiellement. « pour son propos, cela ne change rien » → « pour nous, cela ne change rien en
  pratique » ; « for its purpose, this makes no difference » → « for us, this makes no practical difference » : N1 §5, N2 §1, N3 concepts,
  §3 et tableau final — 5 énoncés FR, 5 EN ; HE inchangé (« שלעניננו אין בזה נפקא מינה », déjà fidèle). La RAISON du Biour Halakha n'a PAS
  été rendue : vérifiée sur Sefaria, elle tient en plusieurs propositions (les années passées sont passées ; le tableau du Tour a déjà été
  corrigé par endroits selon le Pri 'Hadach ; il écrit plus loin la fixation réelle de תרס״ב, תרס״ג, תש״ז et תש״ח ; les autres années,
  presque jusqu'à תתמ״ז, sont justes, sauf faute d'impression ; et il conclut qu'il n'y a pas à s'en inquiéter davantage) — consigne : ne la
  rendre que si elle tient en une proposition. Mesure « son propos|its purpose » : 0 ; « calendrier du Tour|calendar of the Tur|הקביעות
  שבטור|inexactitudes|inaccuracies|אינו מדויק » sans « pour nous|for us|לעניננו » : 0.
- M3 (N3 FR/EN, guillemets) — FAITE, trois langues. §3 étape « La formule du premier jour » et piège 1 : « « le trentième d'Adar » (sans
  précision), « qui est le jour de Roch 'Hodech d'Adar second » (la page ne tranche pas si ces derniers mots font partie de ce qui a été
  écrit…) » ; EN « …“which is the day of Rosh Chodesh of the second Adar” (the page does not decide whether these last words are part of what
  was written…) » ; HE, sans guillemets comme avant, même parenthèse que le N2 : « (הדף אינו מכריע אם מילים אחרונות אלו הן חלק ממה שנכתב) »
  pour la parité de contenu. 2 énoncés par langue. Mesure « trentième d.Adar|thirtieth of Adar|בשלשים לאדר » sans « ne tranche pas si|does
  not decide whether|אינו מכריע אם » : 8 restants = la citation de l'Eshel Avraham au N2 (×3) et sa traduction FR/EN (suivies, dans le même
  paragraphe, de « la page ne tranche pas si… »), et la question elle-même au tableau final du N3 (×3, coupée par l'outil au tiret).
- M4 (guet) — FAITE après vérification. Sefaria, SA EH 126:6 : « אם יכתוב גט ביום ראשון של חדש אייר יכתוב ביום שלשים לחדש ניסן שהוא ר״ח
  אייר … » (l'ordre du Ba'h) ; 126:7 : « אם השנה מעוברת יכתוב באדר ראשון לירח אדר ראשון ובשני יכתוב לירח אדר השני » + glose en petits
  caractères (« ואם כתב באדר הראשון אדר סתם כשר … »). La source porte donc la réserve. Forme retenue, adresse exacte par branche : premier
  jour → « pour un guet, voir Even HaEzer 126:6 (niveau 2, section 2) » ; premier Adar → « pour un guet, voir Even HaEzer 126:7 (niveau 2,
  section 6) » (EN « for a get, see … (Level 2, section …) » ; HE « לגט, עיין אבן העזר קכ״ו:ו (רמה 2, פרק 2) » / « …קכ״ו:ז (רמה 2, פרק 6) »).
  Placée : N3 arbre Q2 « Le premier jour » et Q3 « Oui, dans le premier Adar » ; N3 §8 cas 1 et 3 ; N3 §10 commandements 1 et 3 ; N1 §7 cas
  1 et 3 ; et, mesuré, N1 §8 enseignements 1 et 3 (même nature que les commandements du N3). 10 énoncés par langue. Aucune règle énoncée
  (renvoi seul), donc pas de réserve à porter. NON touchés, mesurés (« on écrit dans les actes|on y écrit|one writes in documents|כותבין
  בשטרות|Adar sans précision|אדר סתם » sans « guet|get|גט|Even HaEzer|אבן העזר ») : les entêtes (description, og, twitter, JSON-LD des N1,
  N2, N3, index), l'axiome, la mnémonique, le tableau des concepts, les traductions du séif, la « Règle d'or » du tableau final, l'index —
  ils décrivent ce que dit le séif (« בשטרות »), non une conduite par cas ; l'étape « La formule du premier jour » du N3 §3 nomme déjà, dans la
  même étape, le Tour et le Mehaber en Even HaEzer 126:6 pour le guet. À arbitrer si l'on veut la réserve aussi là (doute ci-dessous).
- M5 (style EN) — NON APPLIQUÉE, sur instruction.
- Diff pages avant/après (s427-avant-c3) : N1 ×3 (5 lignes chacune), N2 ×3 (1 ligne), N3 fr 12, en 12, he 11 lignes ; index ×3 et N4 ×3
  identiques.
- Portes après correction : verifier-citations (fr,he,en) 215 examinées, 172 confrontées, 172 conformes, 43 sans réf., 0 non résolue /
  variante / réf. fausse / introuvable (identique ; « MB ס״ק 17 » candidat faible préexistant ; CSV `s427-chk/citations-c3.csv`) ; troncatures
  0 trou, 0 coupure ; encadrés 9 citations, 0 hors séif ; alignement 0 ; langues 0 ; balises 0 ; classes 0 ; liens-langue 0 ; dénombrements
  0 FAUX, 0 DÉSACCORD, 1 À VÉRIFIER (index-en « The four levels », inchangé) ; verify-chabbat-source 427 IDENTIQUE ×3, découpe et parité ✅.
- Doute (au coordinateur) : la réserve du guet (M4) n'est pas posée dans les entêtes, l'axiome, la mnémonique et la « Règle d'or », qui
  décrivent le séif ; si un vérificateur les lit comme prescriptifs, elle y manque.
- Doute (au Rav), inchangé : « שהוא יום ר״ח אדר הב׳ » de l'Eshel Avraham fait-il partie de ce qui a été écrit ? La page le dit ouvert au N2
  et désormais au N3 (§3, piège 1, tableau final).
