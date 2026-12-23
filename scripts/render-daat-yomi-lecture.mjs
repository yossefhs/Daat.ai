// Public mobile-first reading view. All data is validated and emitted as escaped HTML
// at build time so the study remains usable without scripts or a manifest fetch.
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dates = new Intl.DateTimeFormat('fr-FR',{dateStyle:'full',timeZone:'UTC'});
const themes = new Set(['olive','bleu','argile','prune','sable']);
const isText = v => typeof v==='string' && v.trim().length>0;
const sourcePath = v => isText(v) && /^\/(?:oh|oh-quotidien|yd)\/[1-9]\d*\/(?:base|lamdan|synthese|daat-harav|halakha)(?:#[\w-]+)?$/.test(v);
export function valideLecture(e,p) {
  const fail = reason => {throw new Error('Lecture interactive Jour '+e.day+' : '+reason)};
  if (!p || !themes.has(p.theme) || !['rubric','hebrewDate','lead','coverAlt','note'].every(k=>isText(p[k])) || !sourcePath(p.source)) fail('métadonnées ou source invalides');
  const [from,to=from] = String(e.seifim).split(/\s*[-–—]\s*/).map(Number);
  if (!Array.isArray(p.cases) || p.cases.length!==to-from+1) fail('nombre de cas différent de la plage');
  p.cases.forEach((c,i)=>{
    if (!c || c.number!==from+i || !['title','summary','detail','alt'].every(k=>isText(c[k])) || (c.source!==undefined && !sourcePath(c.source))) fail('cas incomplet ou hors plage : '+(from+i));
  });
}
export function lectureAssets(e,p) {
  valideLecture(e,p);
  return [e.day+'-cover.webp',...p.cases.map(c=>e.day+'-cas-'+c.number+'.webp')];
}
const meta = (key,value,type='property')=>'<meta '+type+'="'+key+'" content="'+esc(value)+'">';
export function pageLecture(e,p,image) {
  valideLecture(e,p);
  const n=e.day, day=String(n).padStart(3,'0'), url='https://daattorah.com/limoud/editions/'+e.date+'.html';
  const study='/limoud/jour-'+day+'.html';
  const title='Daat Yomi · Jour '+n+' : '+e.title;
  const topic=e.title.replace(/^Siman\s+\d+\s*[-–—:]\s*/i,'');
  const date=dates.format(new Date(e.date+'T12:00:00Z'));
  const description=date+' · Siman '+e.siman+' · Sé’ifim '+e.seifim+' · Étude illustrée et explications.';
  const cards=p.cases.map(c=>`<article class="case" id="cas-${c.number}">
<img width="336" height="336" loading="lazy" src="./${n}-cas-${c.number}.webp" alt="${esc(c.alt)}">
<div class="case-copy"><p class="kicker">PARAGRAPHE ${c.number}</p><h3>${esc(c.title)}</h3><p class="essential">${esc(c.summary)}</p>
<details><summary><span>Lire l’explication</span></summary><div class="detail">${c.detail.split(/\n\s*\n/).map(x=>'<p>'+esc(x)+'</p>').join('')}<a href="${esc(c.source||p.source)}">Lire le Choul’han Aroukh sur Daat Torah</a></div></details></div></article>`).join('\n');
  return `<!doctype html>
<html lang="fr" data-theme="${esc(p.theme)}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>${meta('description',description,'name')}
<link rel="canonical" href="${url}">${meta('og:type','article')}${meta('og:site_name','Daat Torah')}${meta('og:locale','fr_FR')}${meta('og:title',title)}${meta('og:description',description)}${meta('og:url',url)}${meta('og:image',image)}${meta('og:image:secure_url',image)}${meta('og:image:type','image/jpeg')}${meta('og:image:width','800')}${meta('og:image:height','800')}${meta('og:image:alt','Affiche du Daat Yomi · Jour '+n)}${meta('twitter:card','summary_large_image','name')}${meta('twitter:image',image,'name')}
<link rel="stylesheet" href="./lecture.css">
</head><body data-edition-date="${esc(e.date)}">
<header class="masthead"><div class="frame"><a class="wordmark" href="/limoud/">DAAT YOMI <small>· Daat Torah</small></a><nav aria-label="Navigation"><a href="/limoud/editions/#archives">Archives</a><span class="issue">Jour ${n}/272</span></nav></div></header>
<main class="frame">
<section class="hero"><div class="hero-copy"><p class="tag">${esc(p.rubric)}</p><h1><span class="siman">Siman ${e.siman}</span> ${esc(topic)}</h1><div class="date"><time datetime="${esc(e.date)}">${esc(date)}</time><span aria-hidden="true">·</span><span lang="he" dir="rtl">${esc(p.hebrewDate)}</span></div><p class="reference">Choul’han Aroukh · Sé’ifim ${esc(e.seifim)}</p><p class="lead">${esc(p.lead)}</p></div><img width="1536" height="1024" src="./${n}-cover.webp" alt="${esc(p.coverAlt)}"></section>
<section aria-labelledby="cas"><div class="overview"><div><h2 id="cas">${p.cases.length===1?'Le cas, en clair':p.cases.length+' cas, en clair'}</h2><p>Les points clés sont visibles. Ouvrez un cas pour comprendre pourquoi.</p></div><a class="source-link" href="${esc(p.source)}">Le texte du Choul’han Aroukh</a></div>
<div class="cases">${cards}</div></section>
<section class="end" aria-label="Pour approfondir"><p>${esc(p.note)}</p><a href="${study}">Étude complète sur Daat Torah</a></section>
<section class="dedication" aria-labelledby="dedication-title"><p class="dedication-kicker">DONNER UN SENS À SON ÉTUDE</p><h2 id="dedication-title">Dédier une étude</h2><p>Un nom, une intention, du temps consacré à la Torah. Dédie une étude pour la guérison d’un proche (<em>refoua chelema</em>), à sa mémoire (<em>leïlouï nichmat</em>), ou pour une réussite qui te tient à cœur.</p><p>Choisis une page, un siman entier ou un mois d’étude et prépare le nom en hébreu ainsi que ton intention.</p><a class="dedication-link" href="/soutenir.html#participer">Choisir une dédicace</a></section>
<div class="page-actions"><a id="edition-link" href="${url}">Lien du jour</a><button id="copy-link" type="button" hidden>Copier le lien</button><a href="./${n}.png" download>Télécharger l’affiche</a><a href="/limoud/editions/#archives">Éditions précédentes</a><span class="share-status" id="share-status" role="status"></span></div>
<footer class="page-footer">Daat Torah · Étude et compréhension · YH Tous droits réservés</footer>
</main>
<script>if(navigator.clipboard){const button=document.getElementById('copy-link');button.hidden=false;button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.getElementById('edition-link').href);document.getElementById('share-status').textContent='Lien copié.'}catch{document.getElementById('share-status').textContent='Copiez l’adresse de cette page.'}})}</script>
</body></html>`;
}
