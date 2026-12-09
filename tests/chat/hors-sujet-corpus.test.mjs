import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { searchCorpus } from '../../api/_corpus-search.js';

const corpus = new URL('../../data/corpus-shabbat.json', import.meta.url);
test('le raccourci corpus-first ne sert pas de source pour les demandes généralistes identifiées', {skip: !existsSync(corpus)}, () => {
  for (const q of [
    'Quelle est la capitale de la France ?',
    'Donne-moi une recette de gâteau au chocolat',
    'Quel est le meilleur forfait téléphonique ?',
    'Une recette pour un gâteau au chocolat ?',
    'Compare ces forfaits mobiles',
    'What is the capital of France?',
    'Can you give me a recipe for a chocolate cake?',
    'Which phone plan is cheapest?',
  ]) {
    assert.deepEqual(searchCorpus(q,{strict:true,section:'orach-chaim',minScore:8,limit:3}).results, [], q);
  }
});
