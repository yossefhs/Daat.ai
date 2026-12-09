#!/bin/bash
# Préparation de la publication de 402-405 dans le dépôt principal (après une confirmation propre). Arrêt à la première erreur.
set -e
SP=/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad
DATE=${1:?date AAAA-MM-JJ}
cd /home/user/Daat.ai
git fetch -q origin main && git merge -q --no-edit origin/main
for n in 402 403 404 405; do test ! -e sources/shabbat/siman-$n; cp -r $SP/wt-e10/sources/shabbat/siman-$n sources/shabbat/; done
# dates : pages du lot au jour de la publication ; 401 modifié (lien suivant)
sed -i "s/\"datePublished\": \"2026-12-01\"/\"datePublished\": \"$DATE\"/; s/\"dateModified\": \"2026-12-01\"/\"dateModified\": \"$DATE\"/" sources/shabbat/siman-{402,403,404,405}/*.html
grep -L "\"dateModified\": \"2026-11-28\"" sources/shabbat/siman-401/niveau-*.html | grep . && { echo "401 : dateModified inattendue"; exit 1; } || true
sed -i "s/\"dateModified\": \"2026-11-28\"/\"dateModified\": \"$DATE\"/" sources/shabbat/siman-401/niveau-*.html
python3 $SP/oh366/liens-suivant.py . 401 402 403 404
python3 $SP/oh366/integrer-e10.py
python3 scripts/generer-seifim-count.py --sections shabbat orah-haim --write
node scripts/generate-simanim-index.js
python3 scripts/generate-siman-markdown.py --siman 402 && python3 scripts/generate-siman-markdown.py --siman 403 && python3 scripts/generate-siman-markdown.py --siman 404 && python3 scripts/generate-siman-markdown.py --siman 405
for n in 402 403 404 405; do node scripts/generate-og-image.js --siman $n; done
node scripts/convert-og-png.js > /dev/null
git status --short assets/img/og | grep -v "siman-40[2-5]" | awk '{print $2}' | xargs -r git checkout --
python3 $SP/oh366/publi10/sitemap-e10.py $DATE
python3 scripts/generate-sitemap-llm.py
python3 scripts/audit-simanim.py --write-progress > /dev/null
git checkout -- audit/.veilleur-cache.json 2>/dev/null || true
git status --short | wc -l
