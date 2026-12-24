# Orah Haïm 425-428 — état du lot

Publié le 24 décembre 2026, les quatre simanim ensemble. Ils **achèvent Hilkhot Roch 'Hodech** (section `rosh-chodesh` du catalogue,
417-428 ; dans l'index de Sefaria, הלכות ראש חודש va de 417 à 428). Le catalogue porte « Hilkhot Roch 'Hodech · simanim 417 à 428 —
12 simanim ». Mehaber : 3, 4, 1 et 8 séifs. Le 425 est « Roch 'Hodech qui tombe un Chabbat » : ce n'est pas une loi de Chabbat. Les
mnémoniques du 428 sont recopiés tels qu'imprimés, sans compte, date ni calcul de calendrier ajoutés.

- **Le niveau 4.** Comme pour 417-424, Sefaria ne sert aucun séif du Choulhan Aroukh HaRav de 417 à 428 (`LACUNES_MESUREES`) : le
  niveau 4 des quatre simanim est la page-pont générée par `scripts/gen-pont-oh.py --section rosh-chodesh`.
- **Production et vérification allégée** : un rédacteur par niveau, puis trois passes de trois vérificateurs (la source ; la halakha et
  la cohérence ; la parité des pages hébraïques et anglaises), avec un arbitre sur les objections graves. Les QUATRE simanim ont atteint
  le plafond de trois passes avec une ou deux objections graves (le renvoi du Magen Avraham ס״ק ד au siman 674 traduit sans dire que c'est
  une coquille, 425 ; une réserve de la Michna Beroura ס״ק י״ב absente du twitter:description de deux niveaux, 426 ; la condition sous
  laquelle le Peri Megadim lève la crainte, perdue dans une phrase de conclusion, 427 ; une liste de ס״ק présentée comme complète, 428).
- **Sept tours de correction et de confirmation.** Après chaque tour, une passe de confirmation de trois vérificateurs par siman, sans
  arbitre ; chaque objection grave corrigée par un correcteur par siman, dans les SOURCES des scripts de construction, mesurée sur tous les
  énoncés des trois langues (`decisions-N.md`, une section par tour). **425 et 427 sont sortis propres de la confirmation c3, 428 de c6,
  426 de c7.** Ce qu'il a fallu tant de tours pour atteindre, et c'est la leçon du lot :
  - **une réserve posée morceau par morceau en appelle une autre** : au 425, l'arbre du niveau 3 prescrivait « HaChamayim kis'i » à tout
    Chabbat Roch 'Hodech, alors qu'à Roch 'Hodech Tevet ('Hanouka) le Mehaber écrit « ומפטיר רני ושמחי » (684:3), et qu'à Roch 'Hodech Adar
    et Nissan (Chekalim, Ha'hodech) on sort trois Sifrei Torah (685:1, Michna Beroura 685 ס״ק יג) ; une réserve « 'Hanouka » posée sur la
    seule haftara a fait relever la lecture, puis les quatre parachiot. Il a fallu **deux formes fixes, écrites par le coordinateur** sur les
    mots mêmes du Rama (« ואם אירע ראש חדש בד׳ פרשיות … ועיין לקמן סי׳ תרפ״ה »), posées une fois par énoncé prescriptif et retirées là où
    le chemin les exclut ;
  - **une forme fixe posée mécaniquement est fausse là où son cas ne peut pas venir** : au 428, la réserve des simanim 684 et 685 a été
    collée à A'harei Mot et Kedochim lues ensemble, et derrière « elle écarte les autres » dans la phrase du mariage, où le Rama donne
    lui-même ce que Sos assis n'écarte pas (« ולא של ד׳ פרשיות ולא של ר״ח או מחר חדש או חנוכה או שירה ») ; puis, en la retirant, on a
    perdu son renvoi au siman 425, où la Michna Beroura (ס״ק יב-יג) fait lire une partie de Sos assis après une haftara du même prophète.
    Les règles ont été données **cas par cas** ;
  - **en français et en anglais, « la nuit du dix » se lit le soir qui suit le dix** (426) : la règle du Rama (« קודם י׳ בחדש ») glissait
    d'un jour ; la page écrit partout « la nuit qui ouvre… », et le correcteur a relu les 233 nuits datées de la page ;
  - **une borne posée sur une divergence se mesure aussi dans les arbres et dans l'exposé auquel tout renvoie** (426 : sur la sortie d'un
    jeûne, quand le temps va passer, le Taz, dans le cadre du Rama selon la Michna Beroura ס״ק י״א, et le Magen Avraham s'accordent).
- **Ce que les vérificateurs ont lu.** Chacun déclarait les pages lues jusqu'au bout et celles seulement parcourues ; la part du texte
  reçue a été mesurée (`couverture-reelle.py`) : à la troisième passe, une seule page déclarée lue en entier mesurait moins de 60 % (la
  page-pont hébraïque du 428) ; à la dernière confirmation de chaque siman (c3 pour 425 et 427, c6 pour 428, c7 pour 426, mesurée sur
  les pages publiées, inchangées depuis), chaque page a été reçue à 75 % au moins par l'un des trois (le plus bas : la page-pont
  hébraïque du 427), la mesure restant imparfaite (balises, tableaux, nikoud).
- Les portes, sur 424 (dont le lien « suivant » change) et 425-428 : toutes vertes — verify-chabbat-source (IDENTIQUE, 15 pages, dans
  les trois langues, découpe juste), verify-oh-source --rendu (5/5 conformes, dont 5 lacunes confirmées du Choulhan Aroukh HaRav, cinq
  largeurs), citations fr/he/en (1 413 citations confrontées à leur source sur les cinq simanim, 0 référence fausse, 0 introuvable),
  troncatures, encadrés, alignement, étiquettes, ancrage, couverture (17 séifim sur 17), langues, URL (2 808 pages), liens (163 790),
  liens de langue, balises (8 652 pages), classes, plan d'étude (1 053 séifs sur 1 053), audit (335 conformes). `verifier-apercus.py`
  sort en 3 (aucun aperçu : pages-ponts) ; `verifier-citations.py` range en candidats faibles « MB 426 ס״ק 40 » et « MB 427 ס״ק 17 »,
  faux positifs de guématrie. npm test : 143. verifier-integrite : 0.
- Les pages publiées sont les pages vérifiées : les remarques non appliquées sont dans `mineures-reportees.md` — celles que les correcteurs
  ont déclarées non faites (surtout des remarques facultatives, une source de plus sans que rien ne devienne faux) et les mineures de la
  dernière confirmation de chaque siman. Deux relèvent du **gabarit commun**, hors du lot : les titres hébreux en « | דעת » des niveaux 1,
  3 et 4, et le twitter:description des pages-ponts, qui perd « tel qu'il nous est parvenu » (généré par `scripts/gen-pont-oh.py` pour
  toutes les pages-ponts, 409-428). Les doutes des rédacteurs, des arbitres et des correcteurs sont dans `questions-rav.md`, sans tri.
- Le brouillon a été archivé sur la branche (`brouillon.tar.gz`, retiré à la publication).

Coût mesuré (unités pondérées) : production et trois passes ≈ 135,4 M ; les six premiers tours de corrections ≈ 31,8 M ; confirmations
c1 à c5 ≈ 81,1 M ; tours c6 et c7, correction et confirmation ensemble ≈ 18,8 M — en tout ≈ 267,1 M, au-delà des 180 M du plafond annoncé
pour le lot (production et trois passes : 135,4 M, sous ce plafond) ; la suite a été poursuivie sur l'instruction de continuer sans
s'arrêter.
