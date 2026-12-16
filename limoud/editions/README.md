# Éditions illustrées Daat Yomi

Une édition publiée ajoute une entrée à `editions.json` (`day`, `date`, `title`,
`siman`, `seifim`, `text`) et les deux fichiers `<jour>.png` et `<jour>.webp`.
Le texte WhatsApp garde le lien d’étude canonique `/limoud/jour-<jour>.html`.

Au build, `npm run limoud:partage` confronte chaque entrée au calendrier initial
de 272 jours, génère une vignette JPEG carrée légère à partir du PNG, et écrit
`/limoud/editions/<date>.html` ainsi que les balises d’aperçu des trois pages
d’étude. Ne pas versionner les fichiers générés. Le lien daté ne change pas
d’affiche quand une nouvelle édition est publiée. Sur Vercel, un ancien lien
`?date=…` mène à la même édition si elle a été publiée. Sans affiche publiée,
le calendrier et l’archive se comportent comme auparavant.


## Lecture interactive à partir du jour 138

Conserver l'entrée vérifiée dans editions.json et les deux affiches historiques.
Ajouter un fichier N-lecture.json (voir 138-lecture.json), N-cover.webp et
N-cas-S.webp pour chaque sé'if S de la plage. Les cases sont numérotées selon
le Choul'han Aroukh, dans l'ordre. Le thème peut être olive, bleu, argile,
prune ou sable. Chaque cas contient number, title, summary, detail et alt,
et facultativement source (lien relatif de niveau vérifié). Le champ source
commun est obligatoire : vérifier le vrai lien et l'ancre, ne jamais en inventer.
rubric, hebrewDate, lead, coverAlt et note sont également obligatoires.
La date, le chapitre et la plage sont dérivés de l'entrée canonique.

Le build refuse une présentation manquante pour une nouvelle édition, un cas
incomplet ou une illustration illisible. Le HTML daté contient directement les
cartes, sans requête JavaScript, avec des détails natifs et liens vers Daat
Torah. Les images de couverture et de chaque cas sont spécifiques au jour.
L'URL datée seule est à transmettre au relais de diffusion (pas de texte
WhatsApp supplémentaire) ; elle conserve son aperçu JPEG dédié.
