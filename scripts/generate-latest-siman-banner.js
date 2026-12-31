#!/usr/bin/env node
/**
 * DAAT — Générateur de bandeau "Nouveau siman" pour l'accueil
 *
 * Injecte un bandeau vers le dernier siman publié dans /oh/ (Hilkhot Shabbat / Érouvin / Te'houmin)
 * dans les fichiers index.html, index-he.html, index-en.html à la racine.
 *
 * Le bandeau est placé juste avant <div class="masekhtot-grid">.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'simanim-disponibles.json'), 'utf8'));

// Sections Orah Haïm (242-494)
const OH_SECTIONS = ['shabbat', 'eruvin', 'techumin', 'eruvei-techumin', 'rosh-chodesh', 'pesach'];

// Trouver le dernier siman publié
const latestSiman = DATA.simanim
  .filter(s => OH_SECTIONS.includes(s.section))
  .sort((a, b) => b.num - a.num)[0];

if (!latestSiman) {
  console.error('Aucun siman trouvé dans les sections OH');
  process.exit(1);
}

console.log(`Dernier siman : ${latestSiman.num} — ${latestSiman.title}`);
console.log(`Section : ${latestSiman.section}`);

// Noms de section pour l'affichage (vérifiés sur les pages /oh/N/ en production)
const SECTION_NAMES = {
  'shabbat': { fr: 'Hilkhot Shabbat', he: 'הלכות שבת', en: 'Hilchos Shabbat' },
  'eruvin': { fr: 'Hilkhot Érouvin', he: 'הלכות עירובין', en: 'Hilchos Eruvin' },
  'techumin': { fr: 'Hilkhot Techoumin', he: 'הלכות תחומין', en: 'Hilchos Techumin' },
  'eruvei-techumin': { fr: 'Hilkhot Érouvei Te\'houmin', he: 'הלכות עירובי תחומין', en: 'Hilchos Eruvei Techumin' },
  'rosh-chodesh': { fr: 'Hilkhot Roch \'Hodech', he: 'הלכות ראש חודש', en: 'Hilchos Rosh Chodesh' },
  'pesach': { fr: 'Hilkhot Pessa\'h', he: 'הלכות פסח', en: 'Hilchos Pesach' }
};

function generateBanner(lang) {
  const isHebrew = lang === 'he';
  const isEnglish = lang === 'en';
  
  const newLabel = isHebrew ? 'חדש' : isEnglish ? 'New' : 'Nouveau';
  const simanLabel = isHebrew ? 'סימן' : 'Siman';
  const seeLabel = isHebrew ? 'ראה סימן ←' : isEnglish ? 'see siman →' : 'voir le siman →';
  
  // Badge : chiffres arabes en FR/EN, lettres hébraïques en HE
  const simanNum = isHebrew ? latestSiman.numHe : latestSiman.num;
  
  const title = isHebrew ? latestSiman.titleHe : isEnglish ? latestSiman.titleEn : latestSiman.title;
  const sectionName = SECTION_NAMES[latestSiman.section]?.[lang] || SECTION_NAMES[latestSiman.section]?.fr;
  
  const href = isHebrew ? `/oh/${latestSiman.num}/he` : isEnglish ? `/oh/${latestSiman.num}/en` : `/oh/${latestSiman.num}/`;
  const dirAttr = isHebrew ? ' dir="rtl"' : '';
  
  return `      <a href="${href}" style="display:block;text-decoration:none;margin:0 0 28px;padding:16px 20px;border:1px solid #C5A55A;border-radius:4px;background:#FAF6EE;color:inherit;"${dirAttr}>
        <div style="font-family:'Inter',sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C5A55A;margin-bottom:6px;">${newLabel} · ${simanLabel} ${simanNum}</div>
        <div style="font-family:'Cormorant Garamond',serif;font-size:22px;color:#1A1F3A;margin:0 0 4px;">${escapeHtml(title)}</div>
        <div style="font-size:13px;color:var(--text-muted);">${sectionName} · ${seeLabel}</div>
      </a>`;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceBanner(html, banner) {
  // Chercher le pattern : un <a href="/oh/NNN/..."> qui précède <div class="masekhtot-grid">
  // et le remplacer, ou l'insérer s'il n'existe pas
  
  const gridPattern = /(\s*)<div class="masekhtot-grid">/;
  const existingBannerPattern = /\s*<a href="\/oh\/\d+\/[^"]*"[^>]*>[\s\S]*?<\/a>\s*(?=<div class="masekhtot-grid">)/;
  
  if (existingBannerPattern.test(html)) {
    // Remplacer le bandeau existant
    return html.replace(existingBannerPattern, '\n\n' + banner + '\n\n      ');
  } else {
    // Insérer avant masekhtot-grid
    return html.replace(gridPattern, '\n\n' + banner + '\n\n      $1<div class="masekhtot-grid">');
  }
}

// Traiter les 3 fichiers
const files = [
  { path: 'index.html', lang: 'fr' },
  { path: 'index-he.html', lang: 'he' },
  { path: 'index-en.html', lang: 'en' }
];

let filesChanged = 0;

for (const { path: filePath, lang } of files) {
  const fullPath = path.join(ROOT, filePath);
  
  if (!fs.existsSync(fullPath)) {
    console.warn(`⚠️  Fichier non trouvé : ${filePath}`);
    continue;
  }
  
  let html = fs.readFileSync(fullPath, 'utf8');
  const banner = generateBanner(lang);
  const newHtml = replaceBanner(html, banner);
  
  if (newHtml !== html) {
    fs.writeFileSync(fullPath, newHtml, 'utf8');
    console.log(`✅ ${filePath} mis à jour`);
    filesChanged++;
  } else {
    console.log(`⏭️  ${filePath} inchangé`);
  }
}

console.log(`\n${filesChanged} fichier(s) modifié(s)`);
