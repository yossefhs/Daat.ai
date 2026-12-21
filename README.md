# Audit en ligne quotidien — daattorah.com · ravabichid.org

Branche outil, jamais fusionnée dans `main`, jamais déployée (`vercel.json` : `deploymentEnabled: false`).

- `audit.js` — vérifie les deux sites en ligne, 0 token IA. `node audit.js` (Node 18+, aucune dépendance).
- `config.json` — sites, limites, points de santé des backends.
- `AGENT.md` — la consigne de l'agent quotidien : ce qu'il corrige seul, ce qu'il ne touche jamais, comment il publie.
- `reports/` — un JSON par jour (14 gardés) + `latest.md`, le résumé que lit l'agent.
