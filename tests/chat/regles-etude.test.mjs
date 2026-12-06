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
