#!/usr/bin/env python3
"""Couverture réelle d'un vérificateur : part du texte visible de chaque page qui figure dans ce que l'agent a REÇU (résultats d'outils).
Usage : couverture-reelle.py DOSSIER_PAGES label=agent.jsonl [...]   — segments de 30 caractères pris tous les 150 caractères du texte."""
import json, sys, re, html, pathlib
D = pathlib.Path(sys.argv[1])
FILES = [f'{b}{l}.html' for b in ['index', 'niveau-1-base', 'niveau-2-lamdan', 'niveau-3-synthese', 'niveau-4-daat-harav'] for l in ['', '-he', '-en']]
def norm(t):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t))
    t = re.sub(r'[\u0591-\u05C7]', '', t)          # nikoud et teamim
    return re.sub(r'\s+', ' ', t)
def visible(p):
    s = p.read_text()
    s = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', s, flags=re.S)
    return norm(s)
def recu(path):
    out = []
    for l in open(path):
        d = json.loads(l); m = d.get('message', {})
        if not isinstance(m, dict) or not isinstance(m.get('content'), list): continue
        for c in m['content']:
            if c.get('type') == 'tool_result':
                x = c.get('content')
                if isinstance(x, list): x = ' '.join(y.get('text', '') for y in x if isinstance(y, dict))
                out.append(str(x))
    return norm('\n'.join(out))
for a in sys.argv[2:]:
    lab, p = a.split('=', 1)
    R = recu(p)
    cells = []
    for f in FILES:
        t = visible(D / f)
        segs = [t[i:i + 30] for i in range(0, max(len(t) - 30, 1), 150) if len(t[i:i + 30].strip()) > 20]
        k = sum(1 for s in segs if s in R)
        cells.append(f'{f.replace("niveau-","n").replace("-base","").replace("-lamdan","").replace("-synthese","").replace("-daat-harav","").replace(".html","")}:{100*k//max(len(segs),1)}')
    print(f'{lab:22}', ' '.join(cells))
