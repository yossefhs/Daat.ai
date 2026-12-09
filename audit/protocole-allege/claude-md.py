#!/usr/bin/env python3
"""CLAUDE.md : 549 → 553 simanim ; Te'houmin 396-405 ; dossier audit/oh-402-405 ; ligne du compte sur disque."""
import sys, pathlib
p = pathlib.Path('/home/user/Daat.ai/CLAUDE.md'); s = p.read_text(); J = sys.argv[1]  # ex. « 1 December 2026 »
R = [("holds **549 simanim**", "holds **553 simanim**"),
     ("(`siman-396/` … `siman-401/`, 396-397 with that lot, 398-401 on 28 November 2026, catalogue section `techumin`, which the site keeps for 396-407)",
      f"(`siman-396/` … `siman-405/`, 396-397 with that lot, 398-401 on 28 November 2026, 402-405 on {J}, catalogue section `techumin`, which the site keeps for 396-407)"),
     ("was undone by a later rebuild (400)), and **Yoreh De'ah**",
      "was undone by a later rebuild (400) — and `audit/oh-402-405/`, where two simanim reached the three-pass cap and the coordinator's corrections, made in the build sources and rebuilt, were cleared by confirmation passes on those two alone — 404 at the first, 405 at the second, after its level 4 had translated the Rav's « לאותו ישראל שהחזירם לצרכו » in a way his own next clause contradicts), and **Yoreh De'ah**"),
     ("counted on disk on 28 November 2026; this line said 424 and 59 for weeks, then 513, 517, 521, 525, 529, 533, 534, 536, 537, 541, then 545.",
      f"counted on disk on {J}; this line said 424 and 59 for weeks, then 513, 517, 521, 525, 529, 533, 534, 536, 537, 541, 545, then 549.")]
for a, b in R:
    assert s.count(a) == 1, a[:60]; s = s.replace(a, b)
p.write_text(s); print('CLAUDE.md mis à jour')
