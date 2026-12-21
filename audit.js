#!/usr/bin/env node
// Audit technique quotidien — 0 token IA.
// Vérifie les sites listés dans config.json, compare avec la veille,
// écrit reports/AAAA-MM-JJ.json + reports/latest.md (court, pour Claude).
// Aucune dépendance : Node 18+ uniquement.

const fs = require('fs');
const path = require('path');
const tls = require('tls');

const DIR = __dirname;
const cfg = JSON.parse(fs.readFileSync(path.join(DIR, 'config.json'), 'utf8'));
const REPORTS = path.join(DIR, 'reports');
fs.mkdirSync(REPORTS, { recursive: true });

const UA = 'Mozilla/5.0 (site-audit Yossef; +daily)';
const TIMEOUT = 15000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function pool(items, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) { const k = i++; await fn(items[k], k); }
  }));
}
const dayIndex = Math.floor(Date.now() / 86400000);

async function get(url, method = 'GET') {
  const t0 = Date.now();
  try {
    const res = await fetch(url, {
      method, redirect: 'follow', headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(TIMEOUT),
    });
    const body = method === 'GET' && /html|xml|json|text/.test(res.headers.get('content-type') || '')
      ? await res.text() : '';
    return { status: res.status, ms: Date.now() - t0, finalUrl: res.url, body, headers: res.headers };
  } catch (e) {
    return { status: 0, ms: Date.now() - t0, error: String(e.cause?.code || e.name || e.message), body: '' };
  }
}

function sslDaysLeft(host) {
  return new Promise((resolve) => {
    const s = tls.connect(443, host, { servername: host, timeout: 10000 }, () => {
      const c = s.getPeerCertificate();
      s.end();
      resolve(c?.valid_to ? Math.floor((new Date(c.valid_to) - Date.now()) / 86400000) : null);
    });
    s.on('error', () => resolve(null));
    s.on('timeout', () => { s.destroy(); resolve(null); });
  });
}

const pick = (re, html) => (html.match(re) || [])[1]?.trim() || '';
const meta = (html, attr, name) => {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const a = tag.match(new RegExp(`\\b${attr}\\s*=\\s*(["'])(.*?)\\1`, 'i'));
    if (!a || a[2].toLowerCase() !== name.toLowerCase()) continue;
    const c = tag.match(/\bcontent\s*=\s*(["'])([\s\S]*?)\1/i);
    return c ? c[2].trim() : '';
  }
  return '';
};

function checkPage(url, html) {
  const issues = [];
  const add = (sev, code, detail) => issues.push({ sev, code, url, detail });
  const title = pick(/<title[^>]*>([\s\S]*?)<\/title>/i, html);
  const desc = meta(html, 'name', 'description');
  if (!title) add('moyen', 'title-manquant');
  else if (title.length > 70) add('faible', 'title-trop-long', `${title.length} car.`);
  if (!desc) add('moyen', 'meta-description-manquante');
  else if (desc.length > 170) add('faible', 'meta-description-trop-longue', `${desc.length} car.`);
  if (!meta(html, 'property', 'og:title')) add('faible', 'og-title-manquant');
  if (!meta(html, 'property', 'og:image')) add('faible', 'og-image-manquante');
  if (!/<link[^>]+rel=["']canonical["']/i.test(html)) add('faible', 'canonical-manquant');
  if (!/<html[^>]+lang=/i.test(html)) add('faible', 'lang-manquant');
  const h1 = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1 === 0) add('faible', 'h1-manquant');
  if (h1 > 1) add('faible', 'plusieurs-h1', `${h1} h1`);
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, '');
  if (text.includes('\uFFFD')) add('eleve', 'caracteres-casses', 'caractère � présent (encodage)');
  if (/>\s*(undefined|NaN|null)\s*<|\[object Object\]|\$\{[a-zA-Z_.]+\}/.test(text))
    add('eleve', 'texte-technique-visible', 'undefined / NaN / [object Object] affiché');
  const isHe = /\/he(\/|$)|-he\.html$/.test(url) || /<html[^>]+lang=["']he/i.test(html);
  if (isHe && !/dir=["']rtl["']/i.test(html)) add('moyen', 'page-hebreu-sans-rtl', 'page en hébreu sans dir="rtl"');
  if (isHe && !/<html[^>]+lang=["']he/i.test(html)) add('faible', 'page-hebreu-lang-incorrect', 'lang ≠ he');
  const noAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/gi) || []).length;
  if (noAlt) add('faible', 'images-sans-alt', `${noAlt} image(s)`);
  if (/(src|href)=["']http:\/\//i.test(html.replace(/<a[^>]*>/gi, '')))
    add('moyen', 'contenu-mixte', 'ressource chargée en http://');
  if (/<script[^>]*>\s*\{\s*"@context"/i.test(html) === false && /application\/ld\+json/i.test(html) === false)
    add('faible', 'schema-org-absent');
  return issues;
}


// ───────────── SEO : extraction par page, puis contrôles à l'échelle du site ─────────────
const FR_WORDS = /\b(les|des|du|une|est|dans|pour|avec|sur|niveau|talmudiques|étude|selon)\b/gi;
const EN_WORDS = /\b(the|and|of|with|level|study|according|in-depth|which|from)\b/gi;
function langOfUrl(u) { return /\/he(\/|$)|-he\.html$/.test(u) ? 'he' : /\/en(\/|$)|-en\.html$/.test(u) ? 'en' : 'fr'; }
function extractMeta(url, finalUrl, html, headers) {
  const head = (html.match(/<head[\s\S]*?<\/head>/i) || [html.slice(0, 20000)])[0];
  const hreflang = {};
  for (const m of head.matchAll(/<link[^>]+rel=["']alternate["'][^>]*>/gi)) {
    const hl = pick(/hreflang=["']([^"']+)["']/i, m[0]); const href = pick(/href=["']([^"']+)["']/i, m[0]);
    if (hl && href) hreflang[hl.toLowerCase()] = href;
  }
  const robots = (meta(head, 'name', 'robots') + ' ' + (headers?.get?.('x-robots-tag') || '')).toLowerCase();
  let jsonldOk = true, jsonldCount = 0;
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    jsonldCount++; try { JSON.parse(m[1]); } catch { jsonldOk = false; }
  }
  return {
    url, finalUrl, lang: langOfUrl(url),
    title: pick(/<title[^>]*>([\s\S]*?)<\/title>/i, head).replace(/\s+/g, ' '),
    desc: meta(head, 'name', 'description'),
    canonical: pick(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i, head) ||
               pick(/<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i, head),
    ogUrl: meta(head, 'property', 'og:url'), ogImage: meta(head, 'property', 'og:image'),
    twDesc: meta(head, 'name', 'twitter:description'), ogDesc: meta(head, 'property', 'og:description'),
    hreflang, noindex: /noindex/.test(robots), jsonldOk, jsonldCount,
  };
}
function seoSite(metas, sitemapSet, host, add) {
  const norm = (u) => { try { const x = new URL(u); return (x.origin + x.pathname).replace(/\/$/, ''); } catch { return u; } };
  const byUrl = new Map(metas.map((m) => [norm(m.finalUrl || m.url), m]));
  const dup = (field, code, min) => {
    const g = new Map();
    for (const m of metas) if (m[field]) (g.get(m[field]) || g.set(m[field], []).get(m[field])).push(m.url);
    for (const [v, urls] of g) if (urls.length >= min)
      add(code === 'twitter-description-generique' ? 'moyen' : 'moyen', code, urls[0], `${urls.length} pages identiques : « ${v.slice(0, 70)} »`);
  };
  for (const m of metas) {
    const self = norm(m.finalUrl || m.url);
    if (!m.canonical) continue;
    const can = norm(new URL(m.canonical, m.url).href);
    if (new URL(can).host !== host) add('eleve', 'canonical-autre-domaine', m.url, m.canonical);
    else if (can !== self && !m.noindex) add('moyen', 'canonical-ailleurs', m.url, `→ ${m.canonical}`);
    if (m.ogUrl && norm(m.ogUrl) !== can) add('faible', 'og-url-different-du-canonical', m.url, m.ogUrl);
    if (m.noindex && sitemapSet.has(m.url)) add('eleve', 'noindex-dans-le-sitemap', m.url, 'page exclue de Google mais listée dans le sitemap');
    if (!m.jsonldOk) add('eleve', 'json-ld-invalide', m.url, 'JSON-LD illisible par Google');
    // hreflang : présent, complet, réciproque
    const hl = m.hreflang, keys = Object.keys(hl);
    if (keys.length) {
      if (!hl['x-default']) add('faible', 'hreflang-sans-x-default', m.url);
      const me = hl[m.lang];
      if (!me || norm(me) !== self) add('moyen', 'hreflang-sans-autoreference', m.url, `hreflang ${m.lang} → ${me || 'absent'}`);
      for (const [l, href] of Object.entries(hl)) {
        if (l === 'x-default' || l === m.lang) continue;
        const t = byUrl.get(norm(href));
        if (!t) continue; // page cible non auditée (hors sitemap) : la vérif. de liens s'en charge
        const back = t.hreflang[m.lang];
        if (!back || norm(back) !== self) add('moyen', 'hreflang-non-reciproque', m.url, `${l} → ${href} ne renvoie pas vers cette page`);
      }
    }
    // langue de l'entête (lu par Google et les aperçus de partage)
    const headTxt = `${m.title} ${m.desc}`;
    const fr = (headTxt.match(FR_WORDS) || []).length, en = (headTxt.match(EN_WORDS) || []).length;
    if (m.lang === 'en' && fr >= 3 && fr > en) add('moyen', 'entete-en-en-francais', m.url, `title/description : ${fr} mots français`);
    if (m.lang === 'fr' && en >= 3 && en > fr) add('moyen', 'entete-fr-en-anglais', m.url, `title/description : ${en} mots anglais`);
    if (m.title && m.title.length < 15) add('moyen', 'title-trop-court', m.url, `${m.title.length} car.`);
    if (m.desc && m.desc.length < 50) add('moyen', 'meta-description-trop-courte', m.url, `${m.desc.length} car.`);
  }
  dup('title', 'title-en-double', 2);
  dup('desc', 'meta-description-en-double', 2);
  dup('twDesc', 'twitter-description-generique', 5);
}

function extractLinks(html, base) {
  const out = new Set();
  const clean = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const b = pick(/<base[^>]+href=["']([^"']+)["']/i, clean);
  if (b) { try { base = new URL(b, base).href; } catch {} }
  for (const m of clean.matchAll(/<a[^>]+href=["']([^"'#]+)["']/gi)) {
    const h = m[1].trim();
    if (h.includes('${')) continue;
    if (/^(mailto:|tel:|javascript:|whatsapp:|sms:)/i.test(h)) continue;
    try { out.add(new URL(h, base).href.split('#')[0]); } catch {}
  }
  return [...out];
}

async function auditSite(site) {
  const issues = [];
  const add = (sev, code, url, detail) => issues.push({ sev, code, url, detail });
  const host = new URL(site.url).host;
  const stats = { pages: 0, avgMs: 0, slowest: null };

  const days = await sslDaysLeft(host);
  if (days === null) add('critique', 'ssl-illisible', site.url);
  else if (days < 14) add('critique', 'ssl-expire-bientot', site.url, `${days} jours`);

  const home = await get(site.url);
  if (home.status !== 200) add('critique', 'accueil-en-panne', site.url, `HTTP ${home.status} ${home.error || ''}`);

  const robots = await get(new URL('/robots.txt', site.url).href);
  if (robots.status !== 200) add('faible', 'robots-txt-absent', robots.finalUrl || site.url);
  else if (/Disallow:\s*\/\s*$/m.test(robots.body)) add('critique', 'robots-bloque-tout', site.url, 'Disallow: / (site invisible sur Google)');

  // Pages : sitemap d'abord, sinon liens de l'accueil
  let pages = [];
  const sm = await get(site.sitemap || new URL('/sitemap.xml', site.url).href);
  if (sm.status === 200) pages = [...sm.body.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  else add('moyen', 'sitemap-absent', site.url);
  if (!pages.length) pages = [site.url, ...extractLinks(home.body, site.url).filter((u) => new URL(u).host === host)];
  pages = [...new Set(pages)].slice(0, cfg.maxPagesPerSite || 300);

  const metas = [];
  const allLinks = new Map(); // lien -> page où il apparaît
  let totalMs = 0;
  await pool(pages, cfg.concurrency || 8, async (p) => {
    const r = await get(p);
    stats.pages++; totalMs += r.ms;
    if (!stats.slowest || r.ms > stats.slowest.ms) stats.slowest = { url: p, ms: r.ms };
    if (r.status !== 200) { add(r.status >= 500 || r.status === 0 ? 'critique' : 'eleve', 'page-en-erreur', p, `HTTP ${r.status} ${r.error || ''}`); return; }
    if (r.ms > (cfg.slowMs || 3000)) add('moyen', 'page-lente', p, `${r.ms} ms`);
    if (new URL(r.finalUrl).href !== new URL(p).href) add('faible', 'sitemap-redirige', p, `→ ${r.finalUrl}`);
    issues.push(...checkPage(p, r.body));
    metas.push(extractMeta(p, r.finalUrl, r.body, r.headers));
    for (const l of extractLinks(r.body, p)) if (!allLinks.has(l)) allLinks.set(l, p);
    await sleep(cfg.delayMs ?? 50);
  });
  stats.avgMs = stats.pages ? Math.round(totalMs / stats.pages) : 0;
  seoSite(metas, new Set(pages), host, add);
  // og:image : chaque image unique doit répondre (échantillon de 40 par jour, en rotation)
  const imgs = [...new Set(metas.map((m) => m.ogImage).filter(Boolean))].sort();
  const iStart = imgs.length ? (dayIndex * 40) % imgs.length : 0;
  await pool(imgs.slice(iStart, iStart + 40), 6, async (im) => {
    const r = await get(im, 'HEAD');
    if (r.status !== 200) add('moyen', 'og-image-cassee', metas.find((m) => m.ogImage === im)?.url, `${im} → HTTP ${r.status}`);
  });
  // Vitesse réelle (Google PageSpeed) : 2 pages par jour, si une clé est fournie
  if (cfg.pagespeedKey) for (const u of [site.url, pages[(dayIndex * 7) % pages.length]]) {
    const r = await get(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(u)}&strategy=mobile&category=performance&category=seo&key=${cfg.pagespeedKey}`);
    try {
      const j = JSON.parse(r.body); const c = j.lighthouseResult.categories;
      const perf = Math.round(c.performance.score * 100), seo = Math.round(c.seo.score * 100);
      (stats.pagespeed ||= []).push({ url: u, perf, seo });
      if (perf < 80) add('moyen', 'vitesse-mobile-faible', u, `score ${perf}/100`);
      if (seo < 95) add('moyen', 'score-seo-lighthouse', u, `score ${seo}/100`);
    } catch {}
  }

  // Liens cassés : internes tous les jours, externes par rotation (une tranche par jour)
  const seen = new Set(pages);
  const rest = [...allLinks.keys()].filter((l) => !seen.has(l)).sort();
  const internalL = rest.filter((l) => new URL(l).host === host);
  const externalL = rest.filter((l) => new URL(l).host !== host);
  const per = cfg.externalLinksPerDay || 300;
  const start = externalL.length ? (dayIndex * per) % externalL.length : 0;
  const extSlice = externalL.slice(start, start + per);
  const perI = cfg.internalLinksPerDay || 3000;
  const iS = internalL.length > perI ? (dayIndex * perI) % internalL.length : 0;
  const intSlice = internalL.length > perI ? [...internalL, ...internalL].slice(iS, iS + perI) : internalL;
  stats.links = { internes: internalL.length, internesTestesAujourdhui: intSlice.length, externes: externalL.length, externesTestesAujourdhui: extSlice.length };
  await pool([...intSlice, ...extSlice], cfg.concurrency || 8, async (l) => {
    let r = await get(l, 'HEAD');
    if (r.status === 405 || r.status === 403 || r.status === 0) r = await get(l);
    const internal = new URL(l).host === host;
    if (r.status === 404 || r.status === 410 || r.status >= 500 || (r.status === 0 && internal))
      add(internal ? 'eleve' : 'moyen', internal ? 'lien-interne-casse' : 'lien-externe-casse', allLinks.get(l), `${l} → HTTP ${r.status} ${r.error || ''}`);
    await sleep(cfg.delayMs ?? 50);
  });

  // Backends / API
  for (const ep of site.endpoints || []) {
    const r = await get(ep.url, ep.method || 'GET');
    const ok = (ep.expect || [200]).includes(r.status);
    if (!ok) add('critique', 'backend-en-panne', ep.url, `${ep.name}: HTTP ${r.status} ${r.error || ''}`);
    else if (r.ms > 5000) add('moyen', 'backend-lent', ep.url, `${ep.name}: ${r.ms} ms`);
  }

  return { site: site.name, url: site.url, sslDays: days, stats, issues };
}

const SEO_CODES = new Set(['title-manquant','title-trop-long','title-trop-court','title-en-double','meta-description-manquante','meta-description-trop-longue','meta-description-trop-courte','meta-description-en-double','og-title-manquant','og-image-manquante','og-image-cassee','og-url-different-du-canonical','twitter-description-generique','canonical-manquant','canonical-ailleurs','canonical-autre-domaine','hreflang-sans-x-default','hreflang-sans-autoreference','hreflang-non-reciproque','entete-en-en-francais','entete-fr-en-anglais','noindex-dans-le-sitemap','json-ld-invalide','schema-org-absent','robots-bloque-tout','robots-txt-absent','sitemap-absent','sitemap-redirige','h1-manquant','plusieurs-h1','lang-manquant','page-hebreu-sans-rtl','page-hebreu-lang-incorrect','images-sans-alt','vitesse-mobile-faible','score-seo-lighthouse']);
const key = (i) => `${i.code}|${i.url}|${i.detail || ''}`;
const ORDER = { critique: 0, eleve: 1, moyen: 2, faible: 3 };

(async () => {
  const today = new Date().toISOString().slice(0, 10);
  const prevFile = fs.readdirSync(REPORTS).filter((f) => /^\d{4}-\d\d-\d\d\.json$/.test(f) && !f.startsWith(today)).sort().pop();
  const prev = prevFile ? JSON.parse(fs.readFileSync(path.join(REPORTS, prevFile), 'utf8')) : null;

  const results = [];
  for (const s of cfg.sites) results.push(await auditSite(s));
  fs.writeFileSync(path.join(REPORTS, `${today}.json`), JSON.stringify({ date: today, results }));

  // Rapport court : nouveautés + persistants groupés par code
  let md = `# Audit ${today}\n`;
  let critical = 0, nouveaux = 0;
  for (const r of results) {
    const prevKeys = new Set((prev?.results.find((x) => x.site === r.site)?.issues || []).map(key));
    const fixedCount = prev ? [...prevKeys].filter((k) => !r.issues.some((i) => key(i) === k)).length : 0;
    const fresh = r.issues.filter((i) => !prevKeys.has(key(i))).sort((a, b) => ORDER[a.sev] - ORDER[b.sev]);
    critical += r.issues.filter((i) => i.sev === 'critique').length;
    nouveaux += fresh.length;
    md += `\n## ${r.site} — ${r.stats.pages} pages, ${r.stats.avgMs} ms moy., SSL ${r.sslDays ?? '?'} j\n`;
    md += `Problèmes : ${r.issues.length} (nouveaux : ${fresh.length}, résolus depuis hier : ${fixedCount})\n`;
    const seoNow = r.issues.filter((i) => SEO_CODES.has(i.code));
    const seoPrev = (prev?.results.find((x) => x.site === r.site)?.issues || []).filter((i) => SEO_CODES.has(i.code));
    const bySev = (l) => ['critique','eleve','moyen','faible'].map((s) => l.filter((i) => i.sev === s).length).join(' / ');
    md += `SEO : ${seoNow.length} points (critique/élevé/moyen/faible : ${bySev(seoNow)})${prev ? ` — hier ${seoPrev.length}` : ''}\n`;
    if (r.stats.pagespeed) md += `PageSpeed mobile : ${r.stats.pagespeed.map((p) => `${p.url} perf ${p.perf} · seo ${p.seo}`).join(' ; ')}\n`;
    if (fresh.length) {
      md += `\n### Nouveaux\n`;
      for (const i of fresh.slice(0, 40)) md += `- [${i.sev}] ${i.code} — ${i.url}${i.detail ? ' — ' + i.detail : ''}\n`;
      if (fresh.length > 40) md += `- … et ${fresh.length - 40} autres (voir JSON)\n`;
    }
    const groups = {};
    for (const i of r.issues) (groups[`${i.sev}|${i.code}`] ||= []).push(i.url);
    md += `\n### Tous les problèmes (groupés)\n`;
    for (const [g, urls] of Object.entries(groups).sort((a, b) => ORDER[a[0].split('|')[0]] - ORDER[b[0].split('|')[0]])) {
      const [sev, code] = g.split('|');
      md += `- [${sev}] ${code} ×${urls.length} — ex. ${[...new Set(urls)].slice(0, 3).join(', ')}\n`;
    }
  }
  fs.writeFileSync(path.join(REPORTS, 'latest.md'), md);
  const summary = { date: today, critical, nouveaux, total: results.reduce((n, r) => n + r.issues.length, 0) };
  fs.writeFileSync(path.join(REPORTS, 'latest-summary.json'), JSON.stringify(summary));
  console.log(JSON.stringify(summary));
})();
