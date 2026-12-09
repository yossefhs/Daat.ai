import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const SLOT = /<!-- daat-regle:([a-z0-9-]+) -->([\s\S]*?)<!-- \/daat-regle -->/g;
const MARKER = /<!--\s*\/?daat-regle\b/g;

// Ces formulations ont déjà contredit les sources. Ne pas élargir la règle
// aux citations, ni au cas distinct du bassis pendant bein hachmachot.
const FORMULATIONS_RETIREES = [
  /Une fois quelque chose est mouktsé à <em>une<\/em> portion du Shabbat/i,
  /Once something is muktzeh for <em>one<\/em> portion of Shabbat/i,
  /משהוקצה לחלק מהשבת, מוקצה לכל המשך/,
  /(?:Cendres du feu allumé avant Shabbat|Ashes from fire lit before Shabbat|אפר מאש שהודלקה לפני שבת)<\/strong><\/td><td>(?:Nolad|נולד)/i,
];

export function synchroniser(html, expected, fragments, file) {
  const seen = new Map();
  let n = 0;
  const result = html.replace(SLOT, (whole, id) => {
    if (!Object.hasOwn(expected, id) || !Object.hasOwn(fragments, id)) {
      throw new Error(file + ' : fragment inattendu « ' + id + ' »');
    }
    const body = fragments[id];
    if (typeof body !== 'string' || !body.trim() || /<!--/.test(body)) {
      throw new Error(file + ' : contenu invalide pour « ' + id + ' »');
    }
    n++;
    seen.set(id, (seen.get(id) || 0) + 1);
    return '<!-- daat-regle:' + id + ' -->' + body + '<!-- /daat-regle -->';
  });
  if ([...html.matchAll(MARKER)].length !== n * 2) {
    throw new Error(file + ' : marqueurs non appariés ou imbriqués');
  }
  for (const [id, expectedCount] of Object.entries(expected)) {
    if (!Number.isInteger(expectedCount) || expectedCount < 1 || (seen.get(id) || 0) !== expectedCount) {
      throw new Error(file + ' : nombre incorrect de « ' + id + ' » (attendu ' + expectedCount + ')');
    }
  }
  if (file.includes('/siman-310/') && FORMULATIONS_RETIREES.some(r => r.test(result))) {
    throw new Error(file + ' : une formulation corrigée a été réintroduite');
  }
  return result;
}

export function execute(root, mode) {
  if (!['--check','--write'].includes(mode)) throw new Error('Utiliser --check ou --write');
  const catalog = JSON.parse(readFileSync(resolve(root, 'data/etude-regles-partagees.json'), 'utf8'));
  const files = Object.entries(catalog.pages);
  if (!files.length) throw new Error('Aucune page protégée');
  const changes = [];
  for (const [file, expected] of files) {
    if (!/^sources\/shabbat\/siman-\d+\/niveau-[1-3]-[a-z-]+\.html$/.test(file)) {
      throw new Error('Page non autorisée dans le catalogue : ' + file);
    }
    const path = resolve(root, file);
    const html = readFileSync(path, 'utf8');
    const result = synchroniser(html, expected, catalog.fragments, file);
    if (html !== result) changes.push({path, file, result});
  }
  if (mode === '--check' && changes.length) {
    throw new Error('Pages désynchronisées : ' + changes.map(x => x.file).join(', ') + '. Lancer npm run regles:sync.');
  }
  if (mode === '--write') for (const x of changes) writeFileSync(x.path, x.result, 'utf8');
  return {pages: files.length, changed: changes.length};
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const {pages, changed} = execute(ROOT, process.argv[2]);
    console.log('Règles partagées : ' + pages + ' pages vérifiées, ' + changed + ' mise(s) à jour.');
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
