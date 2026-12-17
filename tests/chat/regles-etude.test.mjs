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

test('la cartographie 313 suit le Mé’haber et distingue attache et verrou qui perce le sol', () => {
  const root = new URL('../../', import.meta.url);
  const labels = {
    fr: [/roseau/, /perce le sol/, /occasionnel/, /une seule planche/, /deux pivots/, /Lit et coupe/, /Poutre rompue/, /Pied de banc/, /bois à du bois/, /Paille dans une cour/],
    en: [/reed latch/, /piercing the ground/, /occasional/, /Single-board/, /two pivots/, /Sectional bed and cup/, /Broken beam/, /Dislodged bench leg/, /wood to wood/, /Straw in a rain-damaged courtyard/],
    he: [/קנה ונגר/, /נוקב בקרקע/, /תדיר/, /מלוח אחד/, /שני צירים/, /מיטה וכוס/, /קורה שנשברה/, /רגל ספסל/, /עץ בעץ/, /תבן בחצר/],
  };
  const synthChecks = {
    fr: [/sé’if 1.*sé’if 2.*perce la terre/, /ne touchant pas le sol/],
    en: [/se’if 1.*se’if 2.*pierces the ground/, /not touching ground/],
    he: [/סעיף א.*נוקב בקרקע.*סעיף ב/, /לא נוגע בקרקע/],
  };
  const read = (level, lang) => readFileSync(new URL(
    `sources/shabbat/siman-313/${level}${lang === 'fr' ? '' : '-'+lang}.html`, root
  ), 'utf8');
  for (const [lang, checks] of Object.entries(labels)) {
    const base = read('niveau-1-base', lang);
    const map = base.split(`<!-- daat-regle:cartographie-313-${lang} -->`)[1]?.split('<!-- /daat-regle -->')[0];
    assert.ok(map, lang);
    const rows = [...map.matchAll(/<tr data-seif="(\d+)">([^\n]+)<\/tr>/g)];
    assert.deepEqual(rows.map(r => Number(r[1])), [1,2,3,4,5,6,7,8,9,10], lang);
    for (const [i, term] of checks.entries()) assert.match(rows[i][2], term, `${lang} §${i+1}`);
    assert.doesNotMatch(rows[9][2], /niveler|leveling|חורש/i);
    const synth = read('niveau-3-synthese', lang);
    const slot = synth.split(`<!-- daat-regle:nager-313-${lang} -->`)[1]?.split('<!-- /daat-regle -->')[0];
    assert.ok(slot, lang);
    assert.match(slot, synthChecks[lang][0]);
    assert.doesNotMatch(synth, synthChecks[lang][1]);
  }
});

test('la cartographie 314 attribue les douze cas à leurs sé’ifim', () => {
  const root = new URL('../../', import.meta.url);
  const cases = {
    fr: [/recollée/, /lie/, /ancien trou/, /Bonde coincée/, /myrte/, /Sommet/, /coffres/, /dattes et de figues/, /rôti sur la broche/, /fixées au sol/, /trou d’un tonneau/, /bois fixé ou détaché/],
    en: [/Pitch-repaired/, /lees/, /old hole/, /Stuck barrel tap/, /myrtle/, /stopper/, /chest closures/, /dates and dried figs/, /food to a spit/, /attached to the ground/, /hole of a barrel/, /attached or detached wood/],
    he: [/שדובקה בזפת/, /השמרים/, /נקב ישן/, /ברז שאי אפשר/, /עלה הדס/, /המגופה/, /פותחות קשיחות/, /תמרים וגרוגרות/, /השפוד/, /חותמות שבקרקע/, /סתימת נקב/, /מחובר או תלוש/],
  };
  const phrases = {
    fr: [/quarante séa/, /interdit de l’agrandir/, /déjà coupé/, /rupture des serrures de coffres/, /boîtes cerclées/],
    en: [/forty se’ah/, /may not be widened/, /ample cut myrtle/, /breaking chest locks/, /Banded boxes/],
    he: [/ארבעים סאה/, /אסור להרחיב/, /הרבה הדסים קטומים/, /שבירת פותחות של תיבות/, /חישוקי קופסאות ריבה/],
  };
  for (const [lang, labels] of Object.entries(cases)) {
    const suffix = lang === 'fr' ? '' : '-'+lang;
    const read = level => readFileSync(new URL(`sources/shabbat/siman-314/${level}${suffix}.html`,root),'utf8');
    const html = read('niveau-1-base');
    const map = html.split(`<!-- daat-regle:cartographie-314-${lang} -->`)[1]?.split('<!-- /daat-regle -->')[0];
    assert.ok(map, lang);
    const rows = [...map.matchAll(/<tr data-seif="(\d+)">([^\n]+)<\/tr>/g)];
    assert.deepEqual(rows.map(r=>Number(r[1])), Array.from({length:12},(_,i)=>i+1),lang);
    for (const [i,re] of labels.entries()) assert.match(rows[i][2],re,`${lang} §${i+1}`);
    const [size, widen, myrtle, lock, old] = phrases[lang];
    const seif1 = html.split('class="text-source"')[1].split('</div>')[0];
    const seif5 = html.split('class="text-source"')[5].split('</ul>')[0];
    assert.match(seif1,size); assert.match(seif1,widen); assert.match(seif5,myrtle);
    const sourceNote = html.split(`<!-- daat-regle:serrures-314-${lang} -->`)[1]?.split('<!-- /daat-regle -->')[0];
    assert.ok(sourceNote); assert.match(sourceNote,lock);
    assert.doesNotMatch(html,old);
    const synth = read('niveau-3-synthese');
    assert.equal(synth.split(`<!-- daat-regle:emballage-314-${lang} -->`).length-1,2);
    const tree = synth.split(`<!-- daat-audit:arbre-jarre-314-${lang} -->`)[1]?.split('<!-- /daat-audit -->')[0];
    assert.ok(tree, lang);
    const branches = [...tree.matchAll(/<li class="schema-step" data-jar-check="([^"]+)">([^\n]+)<\/li>/g)];
    assert.deepEqual(branches.map(x=>x[1]), ['intact','capacity','opening','repaired'], lang);
    const branchChecks = {
      fr: [/intacte.+interdit.+petit ustensile/, /40 séa.+ohel/, /ouverture bien formée/, /recollée à la poix.+sans viser/],
      en: [/intact barrel.+forbids.+small utensil/, /40 se’ah.+ohel/, /well-formed opening/, /repaired with pitch.+without aiming/],
      he: [/חבית שלמה.+אוסר.+כלי קטן/, /ארבעים סאה.+כאוהל/, /פתח נאה/, /דובקו בזפת.+בלי להתכוון/],
    };
    branchChecks[lang].forEach((expected,i)=>assert.match(branches[i][2], expected, `${lang} ${branches[i][1]}`));
  }
});
