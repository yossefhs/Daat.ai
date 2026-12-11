import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {pageArchive,pageEtude,valideEditions} from '../../scripts/generate-daat-yomi-partage.mjs';
import middleware from '../../middleware.js';
import plan from '../../data/limoud-plan.json' with {type:'json'};
import editions from '../../limoud/editions/editions.json' with {type:'json'};

const affiche = 'https://daattorah.com/limoud/editions/og-134-abc.jpg';
const e = editions.find(x=>x.day===134);
const archive = await readFile(new URL('../../limoud/editions/index.html',import.meta.url),'utf8');
const page = await readFile(new URL('../../limoud/jour-134.html',import.meta.url),'utf8');

test('chaque édition correspond au calendrier initial, sans doublons et avec le lien d’étude', () => {
  assert.doesNotThrow(()=>valideEditions(editions,plan.entries));
  for (const patch of [{day:135},{date:'2026-12-09'},{siman:311},{seifim:'6–10'},{text:'sans lien'}]) {
    assert.throws(()=>valideEditions([{...e,...patch}],plan.entries),/non concordante/);
  }
  assert.throws(()=>valideEditions([e,e],plan.entries),/non concordante/);
});

test('archive datée : un seul aperçu serveur, canonique, texte échappé, page utilisable', () => {
  const html = pageArchive(archive,{...e,title:'Précision & "étude" <exemple>'},affiche);
  assert.match(html,/<title>Daat Yomi · Jour 134 : Précision &amp; &quot;étude&quot; &lt;exemple&gt;<\/title>/);
  assert.match(html,/<meta property="og:url" content="https:\/\/daattorah\.com\/limoud\/editions\/2026-12-10\.html">/);
  assert.equal((html.match(/property="og:image"/g)||[]).length,1);
  assert.ok(html.split('</head>')[0].includes(affiche));
  assert.match(html,/<body data-edition-date="2026-12-10">/);
  assert.ok(html.includes('id="edition-link"'));
});

test('lien d’étude : image datée idempotente, URL canonique inchangée', () => {
  const html = pageEtude(page,affiche);
  assert.equal(pageEtude(html,affiche),html);
  assert.equal((html.match(/property="og:image"/g)||[]).length,1);
  assert.equal((html.match(/name="twitter:image"/g)||[]).length,1);
  assert.ok(html.includes('href="https://daattorah.com/limoud/jour-134.html"'));
  assert.ok(html.split('</head>')[0].includes(affiche));
  assert.equal(html.split('</head>')[1],page.split('</head>')[1]);
  const sansEdition = pageEtude(html,undefined);
  assert.equal(pageEtude(sansEdition,undefined),sansEdition);
  assert.ok(sansEdition.includes('content="https://daattorah.com/assets/img/og/og-default.png"'));
  assert.ok(!sansEdition.includes(affiche));
});

test('ancien lien daté : redirection locale seulement pour une édition publiée', async () => {
  const req = path => new Request('https://daattorah.com'+path);
  for (const path of ['/limoud/editions','/limoud/editions/','/limoud/editions/index.html']) {
    const res = await middleware(req(path+'?date=2026-12-10'));
    assert.equal(res.status,302);
    assert.equal(res.headers.get('location'),'https://daattorah.com/limoud/editions/2026-12-10.html');
  }
  for (const query of ['', '?date=2026-12-09','?date=%2F%2Fexample.org']) {
    assert.equal(await middleware(req('/limoud/editions/'+query)),undefined);
  }
});
