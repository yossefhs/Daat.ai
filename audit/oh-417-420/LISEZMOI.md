# Orah Haïm 417-420 — état du lot

Publié le 23 décembre 2026, les quatre simanim ensemble. Ils ouvrent **Hilkhot Roch 'Hodech** (section `rosh-chodesh` du
catalogue, déclarée pour 417-428 ; dans l'index de Sefaria, הלכות ראש חודש va de 417 à 428). Le catalogue porte
« Hilkhot Roch 'Hodech · simanim 417 à 420 » ; la suite paraît dans l'ordre du Mehaber. Roch 'Hodech n'est pas une loi de Chabbat : le
site le range à part, et le chat le traite comme un domaine propre (cahier `docs/brief-orah-haim-366.md`, section 0-quinquies).

- **Le niveau 4.** De 417 à 428, Sefaria ne sert aucun séif du Choulhan Aroukh HaRav (mesuré le 10 décembre 2026 aux deux API) : ces
  douze simanim sont inscrits à `LACUNES_MESUREES`, et le niveau 4 des quatre simanim du lot est une page-pont générée par
  `scripts/gen-pont-oh.py --section rosh-chodesh`, sobre par décision de l'utilisateur (renvoi aux niveaux 1-3 seuls).
- **Production et vérification allégée** : un rédacteur par niveau, puis jusqu'à trois passes de deux vérificateurs, avec un arbitre
  sur les objections graves. Le **419** est sorti propre à la passe 2, le **418** à la passe 3. Le **417** et le **420** ont atteint
  le plafond avec une objection grave chacun : au 417, la restriction du Magen Avraham (« ודוקא שהתנו בפי׳ ») donnée au niveau 1 sans
  la lecture du Biour Halakha ; au 420, la règle du Kol Bo réduite à « la nuit » quand elle vise l'enterrement de nuit (« שאם קוברין
  מת בלילה »). Elles ont été corrigées avec les remarques mineures de la dernière passe, par un correcteur par siman, dans les SOURCES
  des scripts de construction, chaque correction mesurée sur tous les énoncés des trois langues (`decisions-N.md`, sections
  « Corrections du coordinateur »).
- **Confirmations**, deux vérificateurs, sans arbitre :
  - **c1** (417, 420) : 417 propre. Au 420, deux graves : l'exception du talmid 'hakham (Michna Beroura ס״ק א, renvoi à Yoré Déa
    401:5), que la première correction avait rendue plus visible, était donnée sans la réserve sur sa prémisse — si ce statut existe
    de nos jours, les commentateurs divergent (Magen Avraham et Michna Beroura 547, Kaf Ha'Hayim 420 ס״ק א, Eliya Rabba 420 ס״ק ב) ;
    et, dans les entêtes de partage des niveaux 2 et 3, la phrase du Kol Bo avait reçu sa condition mais perdu son prédicat.
  - **c2** (420) : deux graves, sur ce que la correction c1 avait ajouté — un énoncé de la réserve oublié au niveau 1, section 5 ; et le
    récapitulatif de la derasha pour le sage, au niveau 2, qui ne nommait que l'Eliya Rabba et le Magen Avraham, sans la Michna Beroura.
  - **c3** (420) : propre.
- La leçon du lot, pour les suivants : **une condition de la source ne se raccourcit pas en un mot de temps** (« la nuit » pour
  l'enterrement de nuit) ; **une extension par « וה״ה » porte la condition du lemme** (la veille de Yom Tov, après la mi-journée) ;
  **une correction qui rend une exception plus visible doit porter aussi la réserve sur sa prémisse**. Les deux confirmations
  rouges ont trouvé d'abord ce que les corrections avaient laissé ou créé.
- Les portes : toutes vertes. Deux sorties à lire : `verifier-alignement.py --siman 419` sort en 3 (« rien n'a été confronté ») parce
  que l'unique séif du 419 (« מצוה להרבות בסעודת ר״ח ») a quatre mots, sous le seuil de six mots témoins de cette porte ; la porte de
  source (`verify-chabbat-source.py`) le confronte mot pour mot, IDENTIQUE dans les trois langues. Et `verifier-citations.py` range en
  « candidat faible » une adresse « MB 419 ס״ק 100 » lue dans la copie verbatim de la Michna Beroura (« בסוף סימן קפ״ח במ״ב »).
- Défaut de porte relevé en chemin, non corrigé ici : `gem()` de `verifier-citations.py` ne lit pas un numéral hébreu de quatre lettres
  (« תקמ״ז » rend None) ; une adresse en lettres vers un siman ≥ 500 n'est pas résolue. Les adresses du siman 547 sont donc écrites en
  chiffres (« או״ח 547 »), la forme du siman 418. Aucune page du dépôt n'en souffre aujourd'hui.
- Les pages publiées sont les pages vérifiées : les remarques mineures non appliquées sont dans `mineures-reportees.md`. Les doutes
  des rédacteurs et des arbitres sont dans `questions-rav.md`, sans tri.
- Le brouillon a été archivé sur la branche (`brouillon.tar.gz`, retiré à la publication).

Coût mesuré (unités pondérées) : production et trois passes ≈ 81,7 M ; corrections du coordinateur ≈ 3,3 M, puis ≈ 2,8 M après c1 ;
confirmations c1 ≈ 5,0 M, c2 ≈ 2,2 M, c3 ≈ 1,8 M — en tout ≈ 96,8 M, sous les 110 M annoncés pour le lot.
