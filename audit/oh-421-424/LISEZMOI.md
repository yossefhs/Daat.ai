# Orah Haïm 421-424 — état du lot

Publié le 23 décembre 2026, les quatre simanim ensemble, à la suite de 417-420 dans **Hilkhot Roch 'Hodech** (section `rosh-chodesh`
du catalogue, déclarée pour 417-428 ; dans l'index de Sefaria, הלכות ראש חודש va de 417 à 428). Le catalogue porte
« Hilkhot Roch 'Hodech · simanim 417 à 424 ». Mehaber : 1, 7, 4 et 1 séifs ; gloses du Rama introduites par הגה aux séifim א, ב et ד
du 422 et à la fin de l'unique séif du 424, aucune au 421 ni au 423.

- **Le niveau 4.** Comme pour 417-420, Sefaria ne sert aucun séif du Choulhan Aroukh HaRav de 417 à 428 (`LACUNES_MESUREES`) : le
  niveau 4 des quatre simanim est la page-pont générée par `scripts/gen-pont-oh.py --section rosh-chodesh`. Le Rav n'est cité que là où
  il traite du même sujet ailleurs, avec son adresse (siman 48 pour le 421, siman 188 pour le 424), jamais comme s'il avait écrit ces
  simanim.
- **Production et vérification allégée** : un rédacteur par niveau, puis trois passes de deux vérificateurs, avec un arbitre sur les
  objections graves. Le **422** et le **424** n'avaient plus d'objection grave à la passe 3. Le **421** et le **423** ont atteint le
  plafond avec une objection grave chacun :
  - au **421**, le niveau 3 opposait « les membres » (michna, Chekalim 8:8) et « les graisses » (baraïta, Souka 54b) comme une
    divergence que la page ne concilie pas, alors que Rachi, sur la baraïta même, écrit « ה״ה לכל אבריו דכל אברי עולה קרי חלבי » : seul
    l'endroit diffère, et c'est ce que la page dit maintenant ;
  - au **423**, le niveau 2 citait le Ramban contre l'ordre des Gueonim (séif ב) sans sa propre conclusion, « אלא שאין ליגע במה שהונהג
    על פי הגאונים », que le Biour Halakha reprend « למעשה ».
  Elles ont été corrigées avec toutes les remarques mineures de la passe 3, par un correcteur par siman, dans les SOURCES des scripts de
  construction, chaque correction mesurée sur tous les énoncés des trois langues (`decisions-421.md` et `decisions-423.md`, sections
  « Corrections du coordinateur après les trois passes »).
- **Confirmation c1**, sur les QUATRE simanim, trois vérificateurs par siman (la source ; la halakha et la cohérence ; la parité des
  pages hébraïques et anglaises, lues en entier contre le français et la source), sans arbitre : les quatre sont propres. Le 422 et le
  424 y ont été remis, inchangés depuis la passe 3, parce que les vérificateurs de cette passe n'avaient lu qu'en partie les pages
  hébraïques et anglaises — l'un d'eux avait écrit avoir lu « les 15 fichiers » en entier, ce que ses commandes ne montraient pas. La
  confirmation demandait à chaque vérificateur de déclarer les pages lues jusqu'au bout et celles seulement parcourues ; la part du
  texte de chaque page effectivement reçue par chacun a été mesurée après coup (`couverture-reelle.py`, dans ce dossier) :
  pour chaque page, l'un au moins des trois en a reçu de 71 à 100 % (le plus bas : les niveaux 3 et 4 hébreux du 423), la mesure
  restant imparfaite (balises, tableaux, nikoud).
- **Les leçons du lot**, reprises dans les consignes du lot suivant :
  - le verbe qui rend la position d'un commentateur la rend exactement — le Beit Yossef **rejette** la réponse du Tour à l'objection du
    Manhig, il ne la « discute » pas (421) ; la lecture de Rav Safra, qui défend un avis que la guemara réfute ensuite, ne se donne pas
    comme le sens de la sougya (421) ; ce qu'un commentateur glose comme équivalent ne se présente pas comme une divergence (421) ;
  - une réserve qu'un commentateur rattache à un cas (Michna Beroura ס״ק כה : l'attente « מחמת אונס ») ne s'étend pas à toute la règle ;
    une divergence se rattache au cas sur lequel elle porte (les têtes de chapitres, et non Roch 'Hodech où tous s'accordent) ; les deux
    avis du Mehaber au séif 422:2 divergent sur la communauté, non sur le particulier (422) ;
  - la conclusion propre d'un auteur cité est rendue là où il est cité, récapitulatifs compris (423 : le Ba'h, « אין כאן קושיא כלל » ;
    le Ramban) ; un cas pratique qui couvre aussi un cas que la source règle autrement le distingue (423 : celui qui a déjà commencé
    Moussaf en portant ses tefillin, Michna Beroura 25 ס״ק סא) ; une règle d'un autre jour citée en contraste porte sa restriction (424 :
    Yom Tov, Michna Beroura 188 ס״ק כו) ;
  - **un compte-rendu de vérification dit ce qui a été lu** : un verdict « propre » ne vaut que pour les pages lues.
- Les portes : toutes vertes — verify-chabbat-source (IDENTIQUE dans les trois langues, découpe juste), verify-oh-source --rendu
  (5/5 conformes, dont 5 lacunes confirmées du Choulhan Aroukh HaRav, cinq largeurs), citations fr/he/en (0 référence fausse, 0
  introuvable), troncatures, encadrés, alignement, étiquettes, ancrage, couverture (15 séifim sur 15), langues, URL, liens, liens de
  langue, balises, classes, plan d'étude (1 053 séifs sur 1 053), audit (331 conformes). `verifier-apercus.py` sort en 3 (aucun aperçu :
  pages-ponts) ; `verifier-citations.py` range en candidats faibles « MB 421 ס״ק 2 » et « ס״ק 3 », faux positifs de guématrie. npm test :
  143. verifier-integrite : 0.
- Les pages publiées sont les pages vérifiées : les remarques mineures non appliquées sont dans `mineures-reportees.md` (celles de la
  passe 3 du 422 et du 424, et toutes celles de la confirmation c1). Les doutes des rédacteurs, des arbitres et du correcteur sont dans
  `questions-rav.md`, sans tri.
- Le brouillon a été archivé sur la branche (`brouillon.tar.gz`, retiré à la publication).

Coût mesuré (unités pondérées) : production et trois passes ≈ 93,8 M ; corrections du coordinateur ≈ 2,6 M ; confirmation c1 (douze
vérificateurs) ≈ 19,7 M — en tout ≈ 116,1 M, sous les 150 M du plafond annoncé pour le lot.
