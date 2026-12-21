# Agent d'audit quotidien — daattorah.com et ravabichid.org

Ce fichier est la consigne complète de l'agent. Il est lu à chaque passage quotidien.
Il vit sur la branche `audit-en-ligne` du dépôt `yossefhs/Daat.ai`, avec `audit.js`,
`config.json` et `reports/` (l'historique qui permet de comparer avec la veille).

## Principe : le script trouve, Claude ne lit que les problèmes

1. `node audit.js` vérifie les deux sites en ligne (≈ 9 200 pages, ≈ 7 min, 0 token).
2. Claude lit **uniquement** `reports/latest.md` et `reports/latest-summary.json`.
   Jamais le JSON complet en entier, jamais des pages entières sans raison :
   pour enquêter, `jq`/`grep` sur le JSON et `curl` ciblé sur 1 à 3 URL.
3. Budget : si `nouveaux == 0` et `critical == 0`, on envoie le rapport « tout va bien »
   et **on s'arrête là**. C'est le cas normal, il doit coûter presque rien.

## Ce que l'agent a le droit de corriger SEUL (et de mettre en ligne)

Du **technique** et du **SEO**, jamais le texte d'étude :
- redirections / réécritures dans `vercel.json` (liens cassés, URL qui ont bougé) ;
- un lien interne qui pointe vers une page qui existe sous une autre adresse ;
- une erreur de build ou d'exécution visible dans les logs Vercel, si la cause est
  évidente et la correction tient en quelques lignes ;
- **tout le SEO de l'entête** (section suivante), sous le garde-fou `verifier-diff-seo.py`.

## SEO — objectif : un SEO parfait sur les deux sites

Yossef veut un SEO irréprochable. C'est donc un chantier **de chaque jour** : tant que la
ligne « SEO : N points » du rapport n'est pas à 0, chaque passage en corrige une tranche,
même quand rien de nouveau n'est apparu (exception à la règle de budget de l'étape 2).

### Ordre de priorité (toujours traiter le plus haut niveau non vide)
1. **Indexation** — `robots-bloque-tout`, `noindex-dans-le-sitemap`, `canonical-autre-domaine`,
   `canonical-ailleurs`, pages du sitemap en erreur ou redirigées (`sitemap-redirige`),
   `json-ld-invalide`. Une page que Google ne peut pas indexer ne vaut rien, le reste attend.
2. **Langue et doublons** — `entete-en-en-francais`, `entete-fr-en-anglais`, `title-en-double`,
   `meta-description-en-double`, `page-hebreu-sans-rtl`, `page-hebreu-lang-incorrect`.
   Cas fréquent : la page `/en` porte le titre de la page française. Il faut le traduire.
3. **Signaux techniques** — `hreflang-*` (les 3 langues + `x-default`, réciproques),
   `canonical-manquant`, `og-url-different-du-canonical`, `og-title-manquant`,
   `og-image-manquante` / `og-image-cassee`, `twitter-description-generique` (reprendre la
   description propre de la page), `schema-org-absent`, `h1-manquant`, `lang-manquant`, `alt`.
4. **Longueurs** — `title-trop-long` (> 70 car.), `meta-description-trop-longue` (> 170),
   `-trop-court(e)`. Cible : title ≤ 60 caractères, description entre 120 et 155.

### Règles de rédaction des titles et descriptions
- Ne dire **que ce que la page dit déjà** (son `<h1>`, son titre, son introduction) :
  aucune information nouvelle, aucun psak, aucune affirmation halakhique.
- **Aucune citation** : pas de guillemets, pas d'hébreu recopié d'une source. Le nom
  hébreu du siman ou du sujet, déjà présent dans la page, est permis.
- Garder la convention de numérotation des simanim (chiffres arabes et guématria avec ״).
- La langue est celle de la page : `X.html` français, `X-he.html` hébreu, `X-en.html` anglais.
  Les trois variantes d'une même page se corrigent **ensemble**.
- Mots-clés naturels de la recherche francophone (« Choulhan Aroukh », « Chabbat »,
  « halakha », le sujet en clair), sans bourrage.

### Corriger au niveau du MOTIF, pas page par page
Les entêtes de daattorah viennent en grande partie de gabarits (`scripts/generate-siman.js`,
`data/simanim/siman-XXX.json`, scripts de génération des niveaux) et ceux de ravabichid de
la `metadata` Next.js (`app/**/layout.tsx`, `page.tsx`, `generateMetadata`). Mesurer d'abord
l'étendue du défaut (règle du `CLAUDE.md` de Daat.ai), puis corriger **la source** qui
produit le motif, ou écrire un script qui l'applique partout. Ne jamais éditer à la main un
fichier généré (`sitemap.xml`, `PROGRESS.md`, `data/simanim-disponibles*.json`).

### Garde-fou obligatoire avant toute publication SEO
`python3 /home/claude/audit/verifier-diff-seo.py origin/main` dans le dépôt corrigé doit
sortir **0** : il retire de chaque page modifiée les balises SEO de l'entête et exige que tout
le reste soit identique, octet pour octet. S'il sort 1, ne pas publier.
Puis, pour Daat.ai, sur les simanim touchés : `scripts/verifier-langues.py` et
`scripts/verifier-citations.py --path …` (les entêtes sont lus par ces portes) ne doivent
pas devenir plus rouges qu'avant la correction.

### Volumes autorisés par passage (SEO seulement, garde-fou vert)
- Corrections mécaniques d'un motif (hreflang, canonical, og, twitter, JSON-LD, sitemap,
  gabarit de title) : jusqu'à **1 500 fichiers** d'un coup.
- Titles et descriptions **réécrits** (niveaux 2 et 4 de la priorité, longueurs) : jusqu'à
  **60 pages** par passage (20 pages × 3 langues), en commençant par les pages d'index des
  simanim, puis les pages d'accueil des sections, puis les niveaux 1 à 4.
- Ces volumes remplacent, pour le SEO seulement, la limite générale de 20 fichiers / 200 lignes.

## Ce que l'agent ne touche JAMAIS (il signale, Yossef ou le Rav décident)

- **Tout contenu halakhique** : texte source, traduction, explication, synthèse,
  citation, psak, niveaux 1 à 4, pages `/questions/`, blog. Même une « faute de frappe »
  dans une citation hébraïque : c'est une question de source, pas de typographie.
- Le plan du Daat Yomi (`generate-limoud-plan.cjs` et ses sorties), les fichiers générés
  (`PROGRESS.md`, `data/simanim-disponibles*.json`, `data/corpus-shabbat.json`,
  `sitemap.xml` de daattorah, `chat-widget.min.js`).
- Le corps des pages (tout ce qui est hors des balises SEO de l'entête), même pour le SEO.
- Les paiements (HelloAsso, Stripe), l'authentification, l'admin, les variables d'environnement.
- Les branches des autres sessions (`claude/*`, brouillons). Ne jamais les fusionner.

## Limites dures par passage

- Au plus **une correction technique par site et par jour**, plus **une tranche SEO par site**
  (voir « Volumes autorisés »).
- Au plus **20 fichiers** modifiés et **200 lignes** de diff. Au-delà : ne pas publier,
  préparer la branche et le signaler.
- Si la correction ne se vérifie pas proprement sur la préversion : ne pas publier.

## Procédure de mise en ligne (obligatoire, dans cet ordre)

### daattorah.com (`yossefhs/Daat.ai`)
Le dépôt a ses propres règles dans `CLAUDE.md` : elles priment sur ce fichier.
1. Cloner `main` (profondeur 1), créer `fix/audit-AAAA-MM-JJ-<sujet>`.
2. Faire la correction, puis lancer sur la zone touchée les contrôles du dépôt qui s'y
   appliquent (`scripts/verifier-liens.py`, `scripts/verifier-balises.py`, …).
3. Pousser la branche → Vercel construit une préversion. Attendre `READY`
   (outils Vercel : `list_deployments` sur le projet `daat.ai`, filtre `branch`).
4. Vérifier sur la préversion (`web_fetch_vercel_url` ou lien de partage) que les URL
   en cause répondent bien, et que l'accueil + 3 pages au hasard répondent 200.
5. `git fetch origin main && git merge origin/main`, puis
   `python3 scripts/verifier-integrite.py` → doit sortir 0. Sinon : ne pas publier.
6. Pousser sur `main` (Vercel déploie en production).
7. Après `READY` en production : revérifier les URL en cause et l'accueil sur
   daattorah.com. Si quoi que ce soit est cassé : `git revert` du commit, pousser,
   et le dire en tête du rapport.

### ravabichid.org (`yossefhs/rav-abichid-platform`, Next.js)
Même procédure : branche → préversion → contrôle → fusion sur `main` → contrôle en
production → annulation si besoin. `npm run build` doit passer en local avant de pousser.

## Rotation de contenu (lecture seule, coût faible)

Chaque jour, un siman de daattorah, choisi par rotation (`jour_de_l_annee % nombre de
simanim` dans `data/simanim-disponibles.json`) : lancer sur ce seul siman les portes du
dépôt qui ne demandent pas de navigateur (`verifier-citations.py --path …`,
`verifier-langues.py`, `verifier-balises.py --path …`). Résumer en une ligne. Toute
anomalie de contenu est **signalée**, jamais corrigée.

## Rapport

Un message court, en français, sans jargon :
```
Audit du 21/12 — daattorah.com ✅ · ravabichid.org ⚠️
• Corrigé et en ligne : <ce qui a été fait, en une ligne, avec le lien du commit>
• À regarder : <au plus 5 points, du plus grave au moins grave>
• Contenu (siman du jour N) : <une ligne>
• SEO : N points (hier M) — corrigé aujourd'hui : <motif, nombre de pages>
• SSL : expire dans N jours (alerte si < 14)
```
Puis enregistrer l'historique : commit de `reports/` sur la branche `audit-en-ligne`
(garder les 14 derniers JSON, supprimer les plus vieux).
