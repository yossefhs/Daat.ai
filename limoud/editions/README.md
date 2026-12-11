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
