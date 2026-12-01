#!/usr/bin/env python3
"""CLAUDE.md : 545 → 549 simanim ; Te'houmin 396-401 ; dossier audit/oh-398-401 ; ligne du compte sur disque."""
import sys, pathlib
p = pathlib.Path('/home/user/Daat.ai/CLAUDE.md'); s = p.read_text(); J = sys.argv[1]  # ex. « 28 November 2026 »
R = [("holds **545 simanim**", "holds **549 simanim**"),
     ("**Hilkhot Te'houmin** (`siman-396/`, `siman-397/`, catalogue section `techumin`, which the site keeps for 396-407)",
      f"**Hilkhot Te'houmin** (`siman-396/` … `siman-401/`, 396-397 with that lot, 398-401 on {J}, catalogue section `techumin`, which the site keeps for 396-407)"),
     ("the draft survived only because it had been committed to the branch as an archive), and **Yoreh De'ah**",
      "the draft survived only because it had been committed to the branch as an archive — and `audit/oh-398-401/`, the first lot wholly in Te'houmin, which needed three confirmation passes after the three passes, because two of the coordinator's own corrections each created the next objection, and where a correction made on a page but not in its build source was undone by a later rebuild (400)), and **Yoreh De'ah**"),
     ("counted on disk on 26 November 2026; this line said 424 and 59 for weeks, then 513, 517, 521, 525, 529, 533, 534, 536, 537, then 541.",
      f"counted on disk on {J}; this line said 424 and 59 for weeks, then 513, 517, 521, 525, 529, 533, 534, 536, 537, 541, then 545.")]
for a, b in R:
    assert s.count(a) == 1, a[:60]; s = s.replace(a, b)
p.write_text(s); print('CLAUDE.md mis à jour')
