#!/usr/bin/env python3
"""Écrit audit/oh-402-405/ : decisions-N.md (copies), questions-rav.md (doutes des rédacteurs et des arbitres, non triés),
mineures-reportees.md (remarques mineures de la passe 3 et des confirmations). LISEZMOI.md s'écrit à part."""
import json, pathlib, shutil
M = pathlib.Path('/tmp/claude-0/-home-user-Daat-ai/7d493fdf-7647-52e4-bf6b-12b6742d003b/scratchpad/oh366/memoire-e10')
D = pathlib.Path('/home/user/Daat.ai/audit/oh-402-405'); D.mkdir(exist_ok=True)
SIM = (402, 403, 404, 405)
for n in SIM: shutil.copy(M / f'decisions-{n}.md', D / f'decisions-{n}.md')
dm = json.load(open(M / 'doutes-et-mineures.json'))
ROLE = {'N1': 'rédacteur N1', 'N2': 'rédacteur N2', 'N3-index': 'rédacteur N3 et index', 'N4': 'rédacteur N4'}
q = ['# Orah Haïm 402-405 — doutes laissés au Rav', '',
     "Établi le 1er décembre 2026. Les doutes ci-dessous sont donnés **tels que les ont notés** les rédacteurs (à l'écriture) et les",
     "arbitres (passes 1 et 2), avec leur origine, **sans tri**. Plusieurs ont été clos ensuite par une correction — voir `decisions-N.md` ;",
     "sur chacun, la page **ne tranche pas**.", '']
for n in SIM:
    red = [(lab.split(':')[2], d) for lab, d in dm['doutes_redacteurs'] if lab.split(':')[1] == str(n)]
    arb = [(t, d) for nn, t, d in dm['doutes'] if nn == n]
    q += [f'## Siman {n} — {len(red) + len(arb)} doute(s)', '']
    k = 0
    for niv, d in red:
        k += 1; q.append(f"{k}. **{d['ou']}** ({ROLE.get(niv, niv)}) — {d['question']}")
    for t, d in arb:
        k += 1; q.append(f"{k}. **{d['ou']}** (arbitre, passe {t}) — {d['question']}")
    q.append('')
(D / 'questions-rav.md').write_text('\n'.join(q))
m = ['# Orah Haïm 402-405 — remarques mineures reportées', '',
     "Relevées par la dernière passe de la vérification allégée (passe 2 pour 402 et 403, passe 3 pour 404 et 405) et par les confirmations. Par règle de",
     "ces passes, elles n'ont PAS été appliquées avant publication : la page publiée est exactement celle qui a été vérifiée. Elles",
     "forment un lot de correction ultérieur, à vérifier à part. Une même remarque peut revenir d'une passe à l'autre.", '']
src = [('dernière passe', [(n, g) for n, g in dm['mineures']])]
for c in ('c1', 'c2', 'c3'):
    p = M / f'confirmation-{c}.json'
    if p.exists():
        r = json.load(open(p)); src.append((c, [(x['n'], g) for x in r['res'] for g in x['mineures']]))
for n in SIM:
    items = [(c, g) for c, L in src for nn, g in L if nn == n]
    m += [f'## Siman {n} — {len(items)} remarque(s)', '']
    for i, (c, g) in enumerate(items, 1):
        m.append(f"{i}. **{g['fichier']}** ({c}, {g.get('lentille', '?')}) — {g['quoi']}")
        if g.get('correction'): m.append(f"   - Correction proposée : {g['correction']}")
    m.append('')
(D / 'mineures-reportees.md').write_text('\n'.join(m))
print('dossier écrit :', sorted(x.name for x in D.iterdir()))
