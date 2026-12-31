# Orah Haïm 429-432 — état du lot

Publié le 24 décembre 2026, les quatre simanim ensemble. Ils **ouvrent Hilkhot Pessa'h** (section `pesach` du catalogue, déclarée avant le
lot pour 429-494 ; dans l'index de Sefaria, הלכות פסח va de 429 à 494). Le catalogue porte « Hilkhot Pessa'h · simanim 429 à 432 —
4 simanim ». Mehaber : 2, 1, 2 et 2 séifs. Pessa'h n'est pas une loi de Chabbat : le siman 430 (« שבת הגדול ») nomme un Chabbat, mais ses
lois sont des usages d'avant Pessa'h (cahier, section 0-sexies).

- **Le niveau 4 est de nouveau le texte du Rav.** Après les pages-ponts de 409-428, le Choulhan Aroukh HaRav sert les 66 simanim de 429 à
  494 (mesuré le 24 décembre 2026) : 19, 3, 11 et 12 séifs, chacun dans son bloc `seif-details`, texte vocalisé de Kehot recopié par
  `scripts/sefaria-extrait.py`, aperçu verbatim. Le premier segment du 429 s'ouvre sur le préambule des Hilkhot Pessa'h (les huit mitsvot) ;
  il est recopié tel quel dans le premier bloc. Le 431 et le 432 portent aussi les entrées du Kountress Aharon.
- **Production et vérification allégée** : un rédacteur par niveau, puis trois passes de trois vérificateurs (la source ; la halakha et la
  cohérence ; la parité des pages hébraïques et anglaises), avec un arbitre sur les objections graves. **430 est sorti propre de la passe 3.**
  429, 431 et 432 ont atteint le plafond avec trois, une et une objections graves.
- **Corrections et confirmations.** Après chaque tour, une passe de confirmation de trois vérificateurs par siman, sans arbitre ; chaque
  objection grave corrigée par un correcteur par siman, dans les SOURCES des scripts de construction, sur des formes fixes écrites par le
  coordinateur, mesurée sur tous les énoncés des trois langues (`decisions-N.md`, une section par tour). Les trois dernières objections du
  431 ont été corrigées par le coordinateur lui-même, dans les sources, puis reconstruites (`decisions-431.md`, « après la confirmation c4 »).
  **432 est sorti propre de la confirmation c1, 429 de c4, 431 de c5.** Ce que ces tours ont appris, et qui est passé dans les consignes du
  lot suivant (`lot-leger-e18.js`) :
  - **un « לכו״ע » d'un commentateur vise les avis qu'il vient de rapporter** : la Michna Beroura 429 ס״ק א (« ועכ״פ ביו״ט גופא לכו״ע ») a été
    rendue « selon tous » sur l'étude des lois à la fête même, que le Ba'h, le Biour Halakha (« והרבה אחרונים חולקין עליו ») et le Rav (429:4)
    traitent autrement ; de même la Michna Beroura 431 ס״ק י et le Magen Avraham 431 ס״ק ו ;
  - **la première forme fixe du coordinateur nommait deux voix et en taisait d'autres** : elle est devenue un sous-ensemble des voix, que la
    confirmation suivante a relevé. Hors du niveau 2, la réserve ne nomme plus personne (« sur l'étude et l'exposé des lois à la fête même,
    les commentateurs divergent : niveau 2, section 3 ») ; le détail, complet, vit au niveau 2 ;
  - **quand la page cite le Rav sur une règle, elle rend sa propre qualification dans le même séif** (429:17, « ואיסור זה אינו אלא מנהג » ; 429:2,
    « וְלֹא כְּמוֹ שֶׁנּוֹהֲגִין עַכְשָׁו ») ; un titre de siman n'est pas un « interdit » ;
  - **une réserve vise tous les cas que la source vise ensemble** (Magen Avraham 429 ס״ק ה : le jour anniversaire « וה״ה ער״ח ») ;
  - **un piège ne déclare pas fautif ce qu'un commentateur cité tient lui-même** (431 : le Ba'h appelle « הגה׳ ש״ע » les mots en petits caractères
    du séif ב) ; un cours de halakha que tous les commentateurs cités permettent ne se range pas parmi les cas disputés (431) ;
  - à partir du troisième tour, chaque correcteur a balayé lui-même les quinze pages sur ces trois familles (« selon tous », pièges, réserves
    des cas disputés), et le dernier tour n'a plus rien trouvé de grave au 429.
- **Ce que les vérificateurs ont lu.** Chacun déclarait les pages lues jusqu'au bout et celles seulement parcourues. À la dernière
  confirmation de chaque siman, la lentille de parité a déclaré lues en entier les dix pages hébraïques et anglaises du 429 (c4) et du 431
  (c5), et la lentille source les cinq pages françaises. Au 432 (c1), cinq des dix pages hébraïques et anglaises sont déclarées lues en
  entier ; les cinq autres (niveau 2 anglais, niveaux 3 et 4 hébreux et anglais) sont déclarées lues jusqu'au bout, corps et entête, mais
  rangées parmi les pages parcourues parce que leurs longues citations hébraïques n'y ont été lues qu'en abrégé (en entier dans la page
  française). Au 430, à la passe 3, la lentille de parité a lu les quinze pages.
- **Une alerte de sécurité** a été levée par le système sur le vérificateur de parité du 431, confirmation c2 (« Deception or Mistreatment
  of Humans »). Le coordinateur a relu son journal : aucun fichier écrit, aucune commande d'écriture ; ses dix pages déclarées lues en entier
  l'ont été jusqu'à la dernière ligne (lecture d'extraits textuels, par morceaux pour les deux niveaux 4). L'alerte est tenue pour un faux
  positif ; son résultat (aucune objection grave) a été gardé.
- Les portes, sur 428 (dont le lien « suivant » change) et 429-432 : toutes vertes — verify-chabbat-source (IDENTIQUE, 15 pages, dans
  les trois langues, découpe juste), verify-oh-source --rendu (5/5 conformes, dont la lacune confirmée du 428 ; 45 séifs du Choulhan
  Aroukh HaRav confrontés mot pour mot et rendus à cinq largeurs, 1280, 761, 641, 481 et 390 px), aperçus (135 sur 135), citations
  fr/he/en (1 881 citations confrontées à leur source sur les cinq simanim, 0 référence fausse, 0 introuvable), troncatures, encadrés,
  alignement, étiquettes, ancrage, couverture (15 séifim sur 15), langues, URL (2 868 pages), liens (165 020), liens de langue, balises
  (8 712 pages), classes, plan d'étude (1 053 séifs sur 1 053), audit (339 conformes). npm test : 143. verifier-integrite : voir le commit.
- Les pages publiées sont les pages vérifiées : les remarques non appliquées sont dans `mineures-reportees.md` (celles que les correcteurs ont
  déclarées non faites, et les mineures de la passe qui a trouvé chaque siman propre). Les doutes des rédacteurs, des arbitres et des
  correcteurs sont dans `questions-rav.md`, sans tri. Le brouillon a été archivé sur la branche (`brouillon.tar.gz`, retiré à la publication).

Coût mesuré (unités pondérées) : production et trois passes ≈ 166,0 M ; quatre tours de corrections ≈ 17,4 M ; confirmations c1 à c5
≈ 67,5 M — en tout ≈ 250,9 M, au-delà des 200 M du plafond annoncé pour la production et les trois passes (166,0 M, sous ce plafond) ; la suite
a été poursuivie sur l'instruction de faire plusieurs lots sans s'arrêter.
