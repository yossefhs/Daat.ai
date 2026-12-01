#!/bin/bash
# Préparation de la publication de 398-401 dans le dépôt principal (après une confirmation propre). Arrêt à la première erreur.
set -e
SP=/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad
DATE=${1:?date AAAA-MM-JJ}
cd /home/user/Daat.ai
git fetch -q origin main && git merge -q --no-edit origin/main
for n in 398 399 400 401; do test ! -e sources/shabbat/siman-$n; cp -r $SP/wt-e9/sources/shabbat/siman-$n sources/shabbat/; done
# dates : pages du lot au jour de la publication ; 397 modifié (lien suivant)
sed -i "s/\"datePublished\": \"2026-11-26\"/\"datePublished\": \"$DATE\"/; s/\"dateModified\": \"2026-11-26\"/\"dateModified\": \"$DATE\"/" sources/shabbat/siman-{398,399,400,401}/*.html
grep -L "\"dateModified\": \"2026-11-26\"" sources/shabbat/siman-397/niveau-*.html | grep . && { echo "397 : dateModified inattendue"; exit 1; } || true
sed -i "s/\"dateModified\": \"2026-11-26\"/\"dateModified\": \"$DATE\"/" sources/shabbat/siman-397/niveau-*.html
python3 $SP/oh366/liens-suivant.py . 397 398 399 400
python3 $SP/oh366/integrer-e9.py
python3 scripts/generer-seifim-count.py --sections shabbat orah-haim --write
node scripts/generate-simanim-index.js
python3 scripts/generate-siman-markdown.py --siman 398 && python3 scripts/generate-siman-markdown.py --siman 399 && python3 scripts/generate-siman-markdown.py --siman 400 && python3 scripts/generate-siman-markdown.py --siman 401
for n in 398 399 400 401; do node scripts/generate-og-image.js --siman $n; done
node scripts/convert-og-png.js > /dev/null
git status --short assets/img/og | grep -v "siman-39[89]\|siman-40[01]" | awk '{print $2}' | xargs -r git checkout --
python3 $SP/oh366/publi9/sitemap-e9.py $DATE
python3 scripts/generate-sitemap-llm.py
python3 scripts/audit-simanim.py --write-progress > /dev/null
git checkout -- audit/.veilleur-cache.json 2>/dev/null || true
git status --short | wc -l
