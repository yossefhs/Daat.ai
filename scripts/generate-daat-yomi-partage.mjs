// Génère les aperçus au build à partir du calendrier et de l'archive existants.
// Les robots de partage doivent trouver les balises dans le HTML initial.
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { pageLecture, lectureAssets } from './render-daat-yomi-lecture.mjs';

const site = 'https://daattorah.com';
const archivePath = '/limoud/editions/';
const size = 800;
const fallback = site + '/assets/img/og/og-default.png';
const escape = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const meta = (key, value, type = 'property') => '<meta ' + type + '="' + key + '" content="' + escape(String(value)) + '">';
const dateFormat = new Intl.DateTimeFormat('fr-FR', {dateStyle:'full', timeZone:'UTC'});
const start = '<!-- daat-yomi:image -->';
const stop = '<!-- /daat-yomi:image -->';
const imageBlock = /<!-- daat-yomi:image -->[\s\S]*?<!-- \/daat-yomi:image -->/g;

export function valideEditions(editions, plan) {
  if (plan.length !== 272 || !Array.isArray(editions)) throw new Error('Archive ou calendrier Daat Yomi invalide');
  const dates = new Set(), jours = new Set();
  for (const e of editions) {
    const j = plan.find(j => j.dayNumber === e.day);
    const plage = String(e.seifim || '').split(/\s*[-–—]\s*/).map(Number);
    if (plage.length === 1) plage.push(plage[0]);
    const attendu = j?.seifRange?.length === 1 ? [j.seifRange[0], j.seifRange[0]] : j?.seifRange;
    if (!j || !/^\d{4}-\d{2}-\d{2}$/.test(e.date) || e.date !== j.date || e.siman !== j.siman.num ||
        plage.length !== 2 || plage.some((n,i) => n !== attendu?.[i]) || dates.has(e.date) || jours.has(e.day) ||
        !e.title?.trim() || !e.text?.includes(site+'/limoud/jour-'+String(e.day).padStart(3,'0')+'.html')) {
      throw new Error('Archive non concordante avec le calendrier pour le jour '+e.day);
    }
    dates.add(e.date); jours.add(e.day);
  }
}

const imageTags = image => [
  meta('og:image',image), meta('og:image:secure_url',image), meta('og:image:type','image/jpeg'),
  meta('og:image:width',size), meta('og:image:height',size), meta('twitter:image',image,'name'),
].join('\n');

export function pageEtude(html, image) {
  // Idempotence : ne crée pas de deuxième og:image ou twitter:image.
  const og = /<meta property="og:image" content="[^"]*">/;
  const tw = /^[ \t]*<meta name="twitter:image" content="[^"]*">\n?/m;
  if (html.includes(start)) return html.replace(imageBlock, () => image ? start+'\n'+imageTags(image)+'\n'+stop : meta('og:image',fallback)+'\n'+meta('twitter:image',fallback,'name'));
  if (!image) return html;
  if (!og.test(html) || !tw.test(html)) throw new Error('Balises image existantes introuvables dans la page Daat Yomi');
  return html.replace(tw,'').replace(og, () => start+'\n'+imageTags(image)+'\n'+stop);
}

export function pageArchive(modele,e,image) {
  const title = 'Daat Yomi · Jour '+e.day+' : '+e.title;
  const desc = dateFormat.format(new Date(e.date+'T12:00:00Z'))+' · Siman '+e.siman+', sé’ifim '+e.seifim+' · Affiche et étude.';
  const url = site + archivePath + e.date + '.html';
  const tags = [
    '<link rel="canonical" href="'+url+'">', meta('og:type','article'), meta('og:site_name','Daat Torah'),
    meta('og:locale','fr_FR'), meta('og:title',title), meta('og:description',desc), meta('og:url',url),
    imageTags(image), meta('og:image:alt','Affiche du Daat Yomi · Jour '+e.day), meta('twitter:card','summary_large_image','name'),
  ].join('\n');
  return modele.replace(/<title>[^<]*<\/title>/, () => '<title>'+escape(title)+'</title>')
    .replace(/<meta name="description" content="[^"]*">/, () => meta('description',desc,'name')+'\n'+tags)
    .replace('<body>', '<body data-edition-date="'+e.date+'">');
}

export async function generePartage(root) {
  const dir = join(root,'limoud','editions');
  const fromJson = async path => JSON.parse(await readFile(path,'utf8'));
  const editions = await fromJson(join(dir,'editions.json'));
  const {entries} = await fromJson(join(root,'data','limoud-plan.json'));
  const modele = await readFile(join(dir,'index.html'),'utf8');
  valideEditions(editions, entries);

  for (const e of editions) {
    const poster = await readFile(join(dir,e.day+'.png'));
    const preview = await readFile(join(dir,e.day+'.webp')); // Le visiteur doit aussi voir son aperçu dans l’archive.
    const genereJpeg = async source => {
      const pipeline = sharp(source).resize(size,size,{fit:'contain',background:'#142135'}).flatten({background:'#142135'});
      let image;
      for (const quality of [82,72,62]) {
        image = await pipeline.clone().jpeg({quality,mozjpeg:true}).toBuffer();
        if (image.length <= 250_000) break;
      }
      return image;
    };
    let image;
    try {
      image = await genereJpeg(poster);
    } catch (error) {
      // Le PNG publié reste l’original de l’édition. Si libspng ne peut pas le
      // décoder, la miniature WebP fidèle permet encore de générer le JPEG OG.
      console.warn('PNG illisible par Sharp pour le jour '+e.day+' ; repli sur le WebP : '+error.message);
      image = await genereJpeg(preview);
    }
    if (image.length > 250_000) throw new Error('Vignette de partage trop lourde pour le jour '+e.day);
    const hash = createHash('sha256').update(image).digest('hex').slice(0,12);
    const nom = 'og-'+e.day+'-'+hash+'.jpg';
    await writeFile(join(dir,nom),image);
    const url = site + archivePath + nom;
    // New editions use a dedicated static reading view. Older editions retain their archive layout.
    let lecture;
    try { lecture = await fromJson(join(dir,e.day+'-lecture.json')); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (e.day >= 138 && !lecture) throw new Error('Lecture interactive manquante pour le jour '+e.day);
    if (lecture) {
      for (const file of lectureAssets(e,lecture)) {
        const data = await readFile(join(dir,file));
        await sharp(data).raw().toBuffer(); // verify actual image decode before publication
      }
      await writeFile(join(dir,e.date+'.html'),pageLecture(e,lecture,url));
    } else {
      await writeFile(join(dir,e.date+'.html'),pageArchive(modele,e,url));
    }
    for (const suffix of ['','-en','-he']) {
      const chemin = join(root,'limoud','jour-'+String(e.day).padStart(3,'0')+suffix+'.html');
      await writeFile(chemin,pageEtude(await readFile(chemin,'utf8'),url));
    }
  }
  return editions.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const n = await generePartage(fileURLToPath(new URL('../',import.meta.url)));
  console.log(n+' édition(s) Daat Yomi : aperçus de partage générés.');
}

