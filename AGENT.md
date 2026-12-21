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

Seulement du **technique**, jamais du contenu :
- redirections / réécritures dans `vercel.json` (liens cassés, URL qui ont bougé) ;
- un lien interne qui pointe vers une page qui existe sous une autre adresse ;
- balises techniques : `og:image`, `og:title`, `canonical`, `lang`, `dir="rtl"`, `alt` ;
- sitemap, robots.txt ;
- une erreur de build ou d'exécution visible dans les logs Vercel, si la cause est
  évidente et la correction tient en quelques lignes.

## Ce que l'agent ne touche JAMAIS (il signale, Yossef ou le Rav décident)

- **Tout contenu halakhique** : texte source, traduction, explication, synthèse,
  citation, psak, niveaux 1 à 4, pages `/questions/`, blog. Même une « faute de frappe »
  dans une citation hébraïque : c'est une question de source, pas de typographie.
- Le plan du Daat Yomi (`generate-limoud-plan.cjs` et ses sorties), les fichiers générés
  (`PROGRESS.md`, `data/simanim-disponibles*.json`, `data/corpus-shabbat.json`,
  `sitemap.xml` de daattorah, `chat-widget.min.js`).
- Les titles et meta descriptions jugés « trop longs » : c'est du rédactionnel, à proposer.
- Les paiements (HelloAsso, Stripe), l'authentification, l'admin, les variables d'environnement.
- Les branches des autres sessions (`claude/*`, brouillons). Ne jamais les fusionner.

## Limites dures par passage

- Au plus **une correction par site et par jour** (un commit, éventuellement plusieurs fichiers).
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
• SSL : expire dans N jours (alerte si < 14)
```
Puis enregistrer l'historique : commit de `reports/` sur la branche `audit-en-ligne`
(garder les 14 derniers JSON, supprimer les plus vieux).
