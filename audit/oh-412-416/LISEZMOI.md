# Orah Haïm 412-416 — état du lot

Publié le 23 décembre 2026, les cinq simanim ensemble. Ils complètent Hilkhot Érouvei Te'houmin (section `eruvei-techumin` du
catalogue, 408-416 ; dans l'index de Sefaria, הלכות עירובי תחומין va de 408 à 416). Le catalogue passe à
« Hilkhot Érouvei Te'houmin · simanim 408 à 416 », et la section est close.

- **Le niveau 4.** Aux simanim 409-416, Sefaria ne sert aucun séif du Choulhan Aroukh HaRav : le niveau 4 des cinq simanim est une
  page-pont générée par `scripts/gen-pont-oh.py`, sobre par décision de l'utilisateur (cahier `docs/brief-orah-haim-366.md`,
  section 0-quater). Le générateur s'arrêtait sur « nav-spacer absent du modèle » : depuis la publication de 408, la navigation du
  niveau 4 de 407, son modèle, porte un lien « suivant ». Ce lien y est rendu au nav-spacer (un seul remplacement, sinon arrêt) ;
  le lien « suivant » de la page générée reste posé à la publication par `liens-suivant.py`.
- **Production et vérification allégée** (10 décembre) : un rédacteur par niveau, puis jusqu'à trois passes de deux vérificateurs,
  avec un arbitre sur les objections graves. Le 412 est sorti propre à la passe 1. Les 413, 414, 415 et 416 ont atteint le plafond
  avec 1, 3, 4 et 1 objections graves, corrigées par le coordinateur dans les SOURCES des scripts de construction, mesurées dans les
  trois langues (`decisions-N.md`, sections « Corrections du coordinateur »).
- **Confirmations**, deux vérificateurs, sans arbitre :
  - **c1** (413-416) : huit objections graves, dont trois nées de mes corrections, incomplètes ou encore inexactes (la réserve du
    Biour Halakha absente du niveau 3 au 413 ; la suite du Taz 640 mal décrite au 414 ; la citation du Maggid Michné coupée en deux
    locuteurs au niveau 1 du 415).
  - **c2** (413-416) : 413 et 415 propres. Trois objections graves : entêtes du 414 sans les cas discutés, l'Eliya Rabba ס״ק ג mal
    résumé au niveau 3 du 414, et la réserve du Biour Halakha sur la diaspora accrochée par ma correction c1 à l'interdit général de
    préparer, au 416, quand elle ne porte que sur le pain nouveau après coup.
  - **c3** (414, 416) : cinq objections graves, plus fines (le Rachba cité par le Rav HaMaggid et non par le Beit Yossef ; l'Eliya
    Rabba ס״ק ד et la conclusion du Biour Halakha ד״ה אינו כלום non rendues ; la réserve sur Roch Hachana absente d'un entête ; la
    divergence « vers une autre direction » rattachée au seul érouv de pieds de la veille, quand la Michna Beroura ne distingue pas et
    que l'Eliya Rabba écrit la permission sur l'érouv d'aliment).
  - **c4** (414, 416) : cinq objections graves, toutes sur des énoncés que ma mesure c3 avait manqués parce qu'ils étaient formulés
    autrement (« avec du pain » au lieu d'« aliment » ; règle de la Michna Beroura reformulée) ; et l'âge que la Michna Beroura prête à
    l'Eliya Rabba, donné sans la gradation qu'il écrit lui-même.
  - **c5** (414, 416) : la gradation ajoutée en c4 perdait « כיון שאב בעיר » et sa restriction (« כשלא זכתה אם ») ; la divergence de
    Roch Hachana ne nommait dans les entêtes qu'un de ses deux cas.
  - **c6** (414, 416) : 416 propre. Au 414, une voix (l'Eliya Rabba ס״ק ג) manquait au niveau 1.
  - **c7** (414) : propre.
- La leçon du lot, pour les suivants : **une mesure se fait sur tous les mots qui désignent le cas**, pas sur une formule ; **la
  mesure propre d'un auteur se rend avec ses conditions et sa restriction**, et ne se remplace pas par le résumé qu'en fait un autre ;
  **une divergence nomme tous ses cas**, entêtes compris. Cinq des sept confirmations ont trouvé d'abord ce que mes propres
  corrections avaient laissé ou créé.
- Les pages publiées sont les pages vérifiées : les remarques mineures non appliquées sont dans `mineures-reportees.md`. Les doutes
  des rédacteurs et des arbitres sont dans `questions-rav.md`, sans tri.
- Le brouillon a été archivé sur la branche à chaque étape (`brouillon.tar.gz`, retiré à la publication).

Coût mesuré (unités pondérées) : production et trois passes ≈ 106,4 M ; confirmations c1 ≈ 9,7 M, c2 ≈ 9,6 M, c3 ≈ 5,1 M,
c4 ≈ 4,8 M, c5 ≈ 4,8 M, c6 ≈ 5,2 M, c7 ≈ 2,3 M — en tout ≈ 147,9 M, au-delà des 115 M annoncés pour le lot.
