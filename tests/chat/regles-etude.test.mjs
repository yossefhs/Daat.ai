import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { execute, synchroniser } from '../../scripts/synchroniser-regles-etude.mjs';

const file = 'sources/shabbat/siman-310/niveau-1-base.html';
const slot = body => '<!-- daat-regle:temporaire-fr -->' + body + '<!-- /daat-regle -->';
const fragments = {'temporaire-fr':'Règle à jour'};
const expected = {'temporaire-fr':1};

test('le contrôle repère une copie périmée, puis la synchronisation est idempotente', () => {
  const root = mkdtempSync(join(tmpdir(), 'daat-regles-'));
  try {
    const page = join(root, file);
    mkdirSync(dirname(page), {recursive:true});
    mkdirSync(join(root, 'data'));
    writeFileSync(join(root,'data/etude-regles-partagees.json'), JSON.stringify({fragments,pages:{[file]:expected}}));
    writeFileSync(page, '<p>' + slot('Version périmée') + '</p>');
    assert.throws(() => execute(root,'--check'), /désynchronisées/);
    assert.deepEqual(execute(root,'--write'), {pages:1,changed:1});
    assert.deepEqual(execute(root,'--check'), {pages:1,changed:0});
    assert.deepEqual(execute(root,'--write'), {pages:1,changed:0});
    assert.equal(readFileSync(page,'utf8'), '<p>' + slot('Règle à jour') + '</p>');
  } finally { rmSync(root, {recursive:true,force:true}); }
});

test('un bloc retiré, dupliqué ou mal fermé ne passe pas le contrôle', () => {
  assert.throws(() => synchroniser('',expected,fragments,file), /nombre incorrect/);
  assert.throws(() => synchroniser(slot('a')+slot('b'),expected,fragments,file), /nombre incorrect/);
  assert.throws(() => synchroniser('<!-- daat-regle:temporaire-fr -->',expected,fragments,file), /non appariés/);
});

test('une ancienne formulation recopiée hors des blocs est rejetée', () => {
  const old = '<p>Une fois quelque chose est mouktsé à <em>une</em> portion du Shabbat</p>';
  assert.throws(() => synchroniser(slot('a')+old,expected,fragments,file), /réintroduite/);
});

test('la cartographie 312 affiche les dix séifim en ordre dans les trois langues', () => {
  const root = new URL('../../', import.meta.url);
  const labels = {
    fr: ['Trace encore visible', 'Caillou', 'Motte', 'tesson lisse', 'humides encore attachées', 'Soin', 'bouchon', 'Champ labouré', 'Siège temporaire'],
    en: ['trace remains visible', 'Pebble', 'clod', 'smooth shard', 'still attached', 'Treatment', 'plug', 'Plowed field', 'Temporary seat'],
    he: ['רישומן ניכר', 'צרור שעלו', 'רגב אדמה', 'חרס חלק', 'המחוברים', 'משמוש בצרור', 'ברזא', 'שדה ניר', 'צידוד אבנים'],
  };
  for (const [lang, checks] of Object.entries(labels)) {
    const page = `sources/shabbat/siman-312/niveau-1-base${lang==='fr'?'':'-'+lang}.html`;
    const html = readFileSync(new URL(page,root), 'utf8');
    const marker = `<!-- daat-regle:cartographie-312-${lang} -->`;
    const [, rest] = html.split(marker);
    assert.ok(rest, lang);
    const map = rest.split('<!-- /daat-regle -->')[0];
    const rows = [...map.matchAll(/<tr data-seif="(\d+)">([^\n]+)<\/tr>/g)];
    assert.deepEqual(rows.map(r=>Number(r[1])), [1,2,3,4,5,6,7,8,9,10], lang);
    for (const [i, term] of checks.entries()) assert.ok(rows[i+1][2].includes(term), `${lang} §${i+2}`);
    assert.doesNotMatch(map, /yom kipp(?:ur|our)|יום כיפור/i);
  }
});
