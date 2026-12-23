import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {pageLecture,valideLecture,lectureAssets} from '../../scripts/render-daat-yomi-lecture.mjs';
const dir=new URL('../../limoud/editions/',import.meta.url);
const e=JSON.parse(await readFile(new URL('editions.json',dir),'utf8')).find(x=>x.day===138);
const p=JSON.parse(await readFile(new URL('138-lecture.json',dir),'utf8'));
const image='https://daattorah.com/limoud/editions/og-138-example.jpg';
test('statique : titres, cinq explications natives et lien daté avec aperçu', async()=>{
  const html=pageLecture(e,p,image);
  assert.match(html,/<span class="siman">Siman 314<\/span> Construire et démolir à Chabbat/);
  assert.equal((html.match(/<details>/g)||[]).length,5);
  assert.equal((html.match(/Lire l’explication/g)||[]).length,5);
  assert.equal((html.match(/Lire le Choul’han Aroukh sur Daat Torah/g)||[]).length,5);
  assert.equal((html.match(/property="og:image"/g)||[]).length,1);
  assert.ok(html.includes(p.cases[0].detail));
  assert.ok(html.includes('/limoud/jour-138.html'));
  assert.ok(html.includes('/soutenir.html#participer'));
  for (const name of lectureAssets(e,p)) {
    assert.ok(html.includes(name));
    const bytes=await readFile(new URL(name,dir));
    assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  }
});
test('refuse une carte manquante, une source externe ou une numérotation invalide',()=>{
  for(const change of [{cases:p.cases.slice(1)},{source:'https://example.com'},{cases:[{...p.cases[0],number:2},...p.cases.slice(1)]}])
    assert.throws(()=>valideLecture(e,{...p,...change}),/Lecture interactive/);
  assert.throws(()=>valideLecture(e,{...p,cases:[{...p.cases[0],detail:''},...p.cases.slice(1)]}),/Lecture interactive/);
});
test('échappe tout contenu textuel pour empêcher du HTML non voulu',()=>{
  assert.match(pageLecture(e,{...p,lead:'<script>bad</script>'},image),/&lt;script&gt;bad&lt;\/script&gt;/);
});
