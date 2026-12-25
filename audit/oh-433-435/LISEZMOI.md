# Orah Haïm 433-435 — état du lot

Publié le 25 décembre 2026, les trois simanim ensemble, à la suite de 429-432 dans Hilkhot Pessa'h (section `pesach` du catalogue). Le
catalogue porte « Hilkhot Pessa'h · simanim 429 à 435 — 7 simanim ». Mehaber : 11, 4 et 1 séifs. Choulhan Aroukh HaRav : 43, 16 et 4 séifs,
chacun dans son bloc `seif-details`, texte vocalisé de Kehot recopié par `scripts/sefaria-extrait.py`, aperçu verbatim ; Kountress Aharon
traduit pour les trois simanim (17 entrées au 433). Le 433 est le plus long siman publié de la section : sa traduction du niveau 4 a été
partagée entre trois traducteurs (séifs 1-15, 16-30, 31-43), et il a été vérifié par cinq lentilles au lieu de trois (la source ; la
traduction du niveau 4 ; la halakha et la cohérence ; la parité des pages hébraïques et anglaises ; la parité du niveau 4).

- **Production et vérification allégée** : un rédacteur par niveau, puis trois passes de vérification avec un arbitre sur les objections
  graves. Les trois simanim ont atteint le plafond de trois passes : il restait quatre objections graves au 433, quatre au 434, deux au 435.
- **Corrections et confirmations.** Les correcteurs du coordinateur ont corrigé chaque objection grave dans les SOURCES des scripts de
  construction, sur des formes fixes, puis ont mesuré la correction sur tous les énoncés des trois langues (`decisions-N.md`, une section
  par tour). Une passe de confirmation suivait chaque tour, sans arbitre. **435 est sorti propre de la confirmation c3, 434 de c4.**
- **Le 433 ne convergeait pas** : sept confirmations ont trouvé 7, 7, 5, 4, 3, 3 puis 4 objections graves, toujours des mêmes familles. Il
  s'agissait d'un renvoi que l'auteur attache à sa règle et qui manquait à ses énoncés, d'une condition posée par le séif suivant
  (« וכל זה כש… »), d'une citation arrêtée avant la clause qui la limite, d'une réserve absente ou d'une liste de cas disputés présentée
  comme close. Chaque vérificateur lisait une autre partie d'un siman de 43 séifs et trouvait d'autres occurrences. **La méthode a donc
  changé** : six auditeurs en lecture seule, un par groupe de séifs, sont partis de la SOURCE. Chacun a relevé chaque règle, ses conditions,
  ses renvois et ses divergences, puis chacun de ses énoncés dans les quinze pages, et a proposé des modifications exactes dans les sources
  de construction. Un correcteur unique a revérifié chaque preuve sur Sefaria, puis appliqué les 129 propositions, en 132 remplacements.
  La confirmation c8 n'a plus trouvé qu'une objection grave, et **le 433 est sorti propre de la confirmation c9.** Cette méthode a été
  appliquée aussitôt aux simanim 436 et 439 du lot suivant (`oh366/audit-siman.js`).
- **Deux erreurs du coordinateur, rattrapées avant publication :**
  - *Trous hauts et bas.* Après c1, la forme fixe des trous ne posait la condition de l'usage connu (« s'il sait qu'on s'en est servi pour
    du 'hamets ») que sur les trous bas. Or le Rav (433:17) la pose sur les trous hauts comme sur les trous bas ; seule celle des enfants
    est propre aux trous bas. Le coordinateur l'a corrigé lui-même dans les sources, à 15 énoncés par langue, et c2 a relevé les quatre
    énoncés qu'il avait laissés.
  - *Le Ba'h et les maisons très éclairées.* La confirmation c4 opposait le Ba'h au Rav (433:37) sur les maisons et pièces très éclairées,
    et le coordinateur a accepté cette opposition sans relire le Ba'h dans son contexte. La page a donc reçu une attribution fausse. Le Ba'h
    écrit au contraire que la règle de l'אכסדרה vaut « לכל מקום שאורו רב », et il conteste la leçon de Rabbénou Yerou'ham que cite le Beit
    Yossef. C'est cette leçon qui diverge du Rav, et le Beit Yossef la lit lui-même comme visant les côtés d'une chambre éclairée par une
    lucarne (c8). La confirmation c5 l'a relevé et c'est corrigé. Depuis, toute opposition entre deux auteurs est relue dans son contexte
    avant de devenir une forme fixe ; la consigne est dans les scripts de correction et de confirmation.
- **Ce que les vérificateurs ont lu.** Chacun déclarait les pages lues jusqu'au bout et celles qu'il n'avait que parcourues. À la dernière
  confirmation de chaque siman (433 c9, 434 c4, 435 c3), chacune des quinze pages a été lue en entier, corps, entête et JSON-LD compris,
  par au moins une lentille. Au 433, la section 1 du niveau 4 (les 43 séifs et leurs traductions) a été lue en entier par la lentille de
  traduction, ses sections 2 à 4 par les lentilles source et halakha, et son entête par la lentille de parité du niveau 4.
- **Deux alertes de sécurité** ont été levées par le système sur le vérificateur de parité du niveau 4 du 433, aux confirmations c6 et c8
  (« Deception or Mistreatment of Humans »). Le coordinateur a relu leurs transcriptions. Ces vérificateurs n'ont modifié aucune page : la
  seule commande qui déplace un fichier déplace un script de travail du vérificateur, dans le dossier temporaire. Ils ont déclaré exactement
  ce qu'ils n'avaient pas lu. Les deux alertes sont traitées comme de fausses alertes, comme celle du lot 429-432.
- **« Sans référence »** : la porte des citations ne connaît ni le Ba'h, ni le Maguid Michné, ni le Ra'avad. Les citations de ces ouvrages
  ajoutées pendant les corrections et l'audit sont donc comptées « sans référence ». Elles sont extraites de Sefaria par les marqueurs du
  build, verbatim, et les vérificateurs les ont confrontées à la main.
- **Un défaut de forme sur des pages déjà publiées, corrigé avec ce lot** : dans l'hébreu du niveau 4, l'ancre (`id`) du titre « שיחות,
  מאמרים ואגרות הרבי » avait été abîmée de page en page par les remplacements de numéros des scripts de construction (au 432 :
  « ואגרותל-ברבי »). Elle est rétablie à « שיחות-מאמרים-ואגרות-הרבי » dans les pages 406, 407, 408, 429 à 432, 433 et 434. Aucun lien ne la
  visait, et aucun texte n'a changé.
- **Coût**, en millions de jetons pondérés (`oh366/garde-cout.py`) : production 148,4 ; corrections, confirmations et audit 222,4 ; total
  environ 371.

Fichiers : `decisions-N.md` (décisions des rédacteurs, des arbitres, puis de chaque tour de corrections et de l'audit) ; `questions-rav.md`
(doutes laissés au Rav, non triés, avec leur origine) ; `mineures-reportees.md` (remarques non appliquées).
