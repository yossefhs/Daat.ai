# Orah Haïm 408-411 — état du lot

Publié le 6 décembre 2026, les quatre simanim ensemble. Ils ouvrent Hilkhot Érouvei Te'houmin (section `eruvei-techumin` du catalogue,
que le site réserve à 408-416 ; dans l'index de Sefaria, הלכות עירובי תחומין va de 408 à 416). Le catalogue passe à
« Hilkhot Érouvei Te'houmin · simanim 408 à 411 », et Hilkhot Te'houmin (396-407) y est close.

- **Le niveau 4.** Le Choulhan Aroukh HaRav n'a qu'un séif au siman 408 (son chapeau le dit : « וּבוֹ סְעִיף אֶחָד ») ; le niveau 4 du 408
  est construit sur ce séif. Aux simanim 409-416, Sefaria ne sert aucun séif : leur niveau 4 est une page-pont générée par
  `scripts/gen-pont-oh.py`, sobre par décision de l'utilisateur (renvoi aux niveaux 1-3 seuls, ni Siddour, ni texte reconstruit, ni
  position prêtée au Rav ; cahier `docs/brief-orah-haim-366.md`, section 0-quater). La première version du générateur écrivait
  « Mehaber et Rama » : les simanim 410 et 411 n'ont aucune glose du Rama (objection de l'arbitre du 411) ; la formule est devenue
  « Choulhan Aroukh, Orah Haïm N » et les trois pages-pont ont été régénérées.
- **Production et vérification allégée** (3 décembre) : un rédacteur par niveau, puis jusqu'à trois passes de deux vérificateurs, avec un
  arbitre sur les objections graves. Le 409 est sorti propre à la passe 3. Les 408, 410 et 411 ont atteint le plafond avec une objection
  grave chacun, corrigée par le coordinateur dans les SOURCES des scripts de construction, après une reconstruction à blanc identique à
  l'octet (`fix-e12-coord.py`).
- **Confirmations**, deux vérificateurs, sans arbitre :
  - **c1** (408, 410, 411) : cinq objections graves, dont deux nées de ma correction du 408, que j'avais arrêtée aux niveaux 1 à 3 en
    laissant le niveau 4 comme « citation verbatim ».
  - **c2** (408, 410, 411) : le 411 est propre. Six objections graves au 408 et au 410, dont trois encore dues à mes exclusions ; trois
    preuves nouvelles au 408 (le Biour Halakha au siman 411 sur le séif ד, les coins du nord et du sud, le titre d'un piège).
  - **c3** (408, 410) : cinq objections graves, toutes sur des énoncés que mes corrections n'avaient pas mesurés, et une restriction que
    j'avais moi-même ajoutée en c1 (« quand il n'a pas de maison là-bas ») qui ne retenait qu'une voix. À partir de là, la mesure est faite
    par un CONTRÔLE (`controle-e12.py`) qui lit les 15 pages construites, entêtes compris, et liste chaque énoncé d'une règle sans sa
    réserve ; éprouvé sur l'état d'avant chaque correction, il sort à 0 après.
  - **c4** (408, 410) : trois objections graves, plus petites (une cellule hébraïque sans la réserve, le renvoi de l'envoyé dans les
    entêtes, la portée de « pauvre ou loin » au cas 3) ; le contrôle a été élargi à la parité des réserves entre les trois langues.
  - **c5** (408, 410) : propres.
- La leçon du lot, pour les suivants : **une correction ne s'arrête pas à ce que l'objection nomme**. Une réserve sur une prémisse va à
  chaque énoncé de chaque règle qui repose sur elle, dans tous les niveaux, entêtes, tableaux, citations laissées seules et trois langues
  compris ; une précision ajoutée à une divergence n'en retient pas une seule voix. Quatre des cinq confirmations ont trouvé d'abord ce
  que mes propres corrections avaient laissé.
- Les pages publiées sont les pages vérifiées : les remarques mineures non appliquées sont dans `mineures-reportees.md`. Les doutes des
  rédacteurs et des arbitres sont dans `questions-rav.md`, sans tri.
- Le brouillon a été archivé sur la branche à chaque étape (`brouillon.tar.gz`, retiré à la publication).

Coût mesuré (unités pondérées) : production et trois passes ≈ 90,0 M ; confirmations c1 ≈ 6,0 M, c2 ≈ 6,9 M, c3 ≈ 5,5 M, c4 ≈ 5,7 M,
c5 ≈ 5,4 M — en tout ≈ 119,5 M, au-delà des 100 M annoncés.
