/* ===================================================================
   DAAT — Les maîtres : liens biographiques automatiques
   -------------------------------------------------------------------
   Quand une page nomme un posek, un Richon ou un commentateur (Roch,
   Tour, Beit Yossef, Maguen Avraham, משנה ברורה…), son nom devient un
   lien : un clic ouvre une courte notice (dates, lieu, œuvres, place
   dans la chaîne de la halakha) et mène à la page /maitres.

   · Les données viennent de /assets/data/maitres-<langue>.json, produit
     par scripts/gen-maitres.py à partir de data/maitres.json.
   · Chargé par assets/js/daat-copy.js : aucune page n'a à être modifiée.
   · Le TEXTE SOURCE n'est jamais touché : ni les blocs de citation
     (.sa-he, .he-q, .text-source, blockquote…), ni un texte vocalisé,
     ni les titres, ni les liens existants. Seule la prose d'étude l'est.
   · Un maître n'est lié qu'à sa première mention dans chaque section.
   =================================================================== */
(function () {
  'use strict';
  if (window.__daatMaitres) return;
  window.__daatMaitres = true;

  var lang = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2).toLowerCase();
  if (lang !== 'he' && lang !== 'en') lang = 'fr';
  var chemin = location.pathname;
  if (/^\/(maitres|admin|connexion-admin|api)\b/.test(chemin)) return;

  // Zones jamais modifiées : texte source, navigation, titres, formulaires, widget de chat.
  var EXCLUS = [
    'a', 'button', 'script', 'style', 'textarea', 'select', 'input', 'label', 'code', 'pre', 'svg',
    'h1', 'h2', 'h3', 'h4', 'summary', 'nav', 'header', 'footer', 'blockquote', '[contenteditable]', '[data-no-maitres]',
    '.by-block-label', '.by-step-label', '.by-step-title', '.by-tag', '.by-chain-name', '.by-card', '.by-cta', '.mt-toc',
    '.sa-he', '.he-q', '.he', '.sacred-text', '.text-source', '.seif-preview', '.comment-source',
    '.by-source', '.by-extrait', '.by-hb', '.by-hero', '.by-crumb', '.breadcrumb', '.toc', '.toc-item',
    '.lang-switcher', '.lang-switcher-float', '.nav-niveaux', '.cover', '.page-hero', '.hero',
    '.daat-maitre-pop', '[class*="chat"]', '[id*="chat"]', '[class*="dedicace"]'
  ].join(',');
  var PORTEES = 'section, article, details, table, .by-passage';
  var NIKOUD = /[ְ-ׇּׁׂ]/;

  function echapper(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function motifLatin(m) {
    return echapper(m).replace(/['’ʼ]/g, "['’ʼ]").replace(/[  ]+/g, '[ \\u00A0]+');
  }
  function motifHebreu(m) {
    return echapper(m).replace(/[״"]/g, '[״"”]').replace(/[׳']/g, "[׳'’]").replace(/ +/g, '[ \\u00A0]+');
  }
  function cleLatine(s) { return s.replace(/[’ʼ]/g, "'").replace(/[\s ]+/g, ' '); }
  function cleHebraique(s) {
    return s.replace(/["”]/g, '״').replace(/['’]/g, '׳').replace(/[\s ]+/g, ' ');
  }

  function construire(donnees) {
    var parId = {}, latin = {}, hebreu = {}, lat = [], heb = [];
    donnees.maitres.forEach(function (m) {
      parId[m.id] = m;
      (m.lat || []).forEach(function (p) {
        if (p.length < 3) return;
        if (lang === 'en' && p === 'Tour') return;          // « Tour » : nom commun en anglais
        latin[cleLatine(p)] = m.id; lat.push(p);
      });
      (m.he || []).forEach(function (p) { hebreu[cleHebraique(p)] = m.id; heb.push(p); });
    });
    var parLongueur = function (a, b) { return b.length - a.length; };
    lat.sort(parLongueur); heb.sort(parLongueur);
    var source = [];
    if (lat.length) source.push("(?<![\\p{L}\\p{N}'\\u2019-])(" + lat.map(motifLatin).join('|') + ")(?![\\p{L}\\p{N}]|['\\u2019](?!s(?!\\p{L}))\\p{L})");   // « Rashi's » reste lié
    if (heb.length) source.push('(?<![\\u05D0-\\u05EA\\u05F3\\u05F4"\'])([\\u05D5\\u05E9\\u05DB\\u05DC\\u05D1\\u05D3\\u05DE\\u05D4]{0,3})(' +
      heb.map(motifHebreu).join('|') + ')(?![\\u05D0-\\u05EA\\u05F3\\u05F4"\'])');
    if (!source.length) return null;
    var re;
    try { re = new RegExp(source.join('|'), 'gu'); } catch (e) { return null; }   // navigateur sans lookbehind
    return { re: re, parId: parId, latin: latin, hebreu: hebreu, groupesLatins: lat.length ? 1 : 0 };
  }

  function style() {
    var s = document.createElement('style');
    s.textContent =
      'a.daat-maitre{color:inherit;text-decoration:underline;text-decoration-style:dotted;text-decoration-color:#C5A55A;' +
      'text-decoration-thickness:2px;text-underline-offset:3px;cursor:pointer}' +
      'a.daat-maitre:hover,a.daat-maitre:focus-visible{text-decoration-style:solid}' +
      '.daat-maitre-pop{position:absolute;z-index:2147483000;width:340px;max-width:calc(100vw - 24px);background:#fff;color:#1A1F3A;' +
      'border:1px solid #E4DDD0;border-top:3px solid #C5A55A;border-radius:3px;box-shadow:0 10px 32px rgba(26,31,58,.25);' +
      'padding:14px 16px 12px;font-family:"Cormorant Garamond",Georgia,serif;font-size:17px;line-height:1.5;text-align:start;' +
      'font-style:normal;font-weight:400;letter-spacing:0;text-transform:none}' +
      '.daat-maitre-pop[dir=rtl]{font-family:"Frank Ruhl Libre",serif}' +
      '.daat-maitre-pop strong{display:block;font-size:19px;font-weight:700;line-height:1.3;padding-inline-end:26px}' +
      '.daat-maitre-pop .dm-meta{display:block;font-family:Inter,Arial,sans-serif;font-size:12px;color:#6B7090;margin-top:3px}' +
      '.daat-maitre-pop[dir=rtl] .dm-meta{font-family:inherit;font-size:14px}' +
      '.daat-maitre-pop p{margin:8px 0 0;color:#3D4266}' +
      '.daat-maitre-pop a.dm-lire{display:inline-block;margin-top:10px;font-family:Inter,Arial,sans-serif;font-size:13px;font-weight:600;' +
      'color:#7A2E3A;text-decoration:none}' +
      '.daat-maitre-pop[dir=rtl] a.dm-lire{font-family:inherit;font-size:15px}' +
      '.daat-maitre-pop a.dm-lire:hover{text-decoration:underline}' +
      '.daat-maitre-pop button.dm-fermer{position:absolute;top:6px;inset-inline-end:8px;border:0;background:none;font-size:22px;' +
      'line-height:1;color:#6B7090;cursor:pointer;padding:4px 6px}' +
      '@media print{a.daat-maitre{text-decoration:none}.daat-maitre-pop{display:none}}';
    document.head.appendChild(s);
  }

  function lier(donnees, idx) {
    var racine = document.querySelector('main') || document.body;
    var vus = new Map();
    var marcheur = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || n.nodeValue.length < 3 || !/\S/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || p.closest(EXCLUS)) return NodeFilter.FILTER_REJECT;
        if (NIKOUD.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;       // texte vocalisé = texte source
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var noeuds = [], n;
    while ((n = marcheur.nextNode())) noeuds.push(n);
    var total = 0;
    noeuds.forEach(function (noeud) {
      var texte = noeud.nodeValue, m, morceaux = null, dernier = 0;
      var portee = noeud.parentElement.closest(PORTEES) || racine;
      var deja = vus.get(portee);
      if (!deja) { deja = {}; vus.set(portee, deja); }
      idx.re.lastIndex = 0;
      while ((m = idx.re.exec(texte))) {
        var id, debut, nom;
        if (idx.groupesLatins && m[1] !== undefined) {
          nom = m[1]; debut = m.index; id = idx.latin[cleLatine(nom)];
          if (nom === 'Tour' && /^ à tour/i.test(texte.slice(debut + 4))) continue;     // « tour à tour »
          var sauf = id && idx.parId[id].x;                                             // « Rosh Hachana » n'est pas le Roch
          if (sauf && sauf.length) {
            var suite = texte.slice(debut + nom.length).replace(/^[\s\u00A0-]+/, '').toLowerCase(), k, refuse = false;
            for (k = 0; k < sauf.length; k++) if (suite.indexOf(sauf[k].toLowerCase()) === 0) { refuse = true; break; }
            if (refuse) continue;
          }
        } else {
          var g = idx.groupesLatins ? 2 : 1;
          nom = m[g + 1]; debut = m.index + (m[g] || '').length; id = idx.hebreu[cleHebraique(nom)];
          // Un sigle est aussi un NOMBRE : « סימן מ״ב » est le siman 42, « (מנחות מ״ב.) » un daf — pas la Michna Beroura.
          if (/(?:סימן|סי[׳']|דף|פרק|פ[׳']|סעיף|ס״ק|אות|כלל|שנת|עמוד|או״ח|יו״ד|חו״מ|אה״ע|אורח חיים|יורה דעה|שוע״ר|שו״ע|ערוך|הרב)\s+[ושכלבדמה]{0,3}$/.test(texte.slice(0, debut))) continue;
          if (nom === 'מ״ב' && !/^\s+(?:ס״ק|סק|[א-ת]{1,3}״[א-ת]|[א-ת]׳)/.test(texte.slice(debut + nom.length))) continue;
          if (/^[״"]?[.:]/.test(texte.slice(debut + nom.length)) && /^[א-ת]״[א-ת]$/.test(nom)) continue;
        }
        if (!id || deja[id]) continue;
        deja[id] = true;
        if (!morceaux) morceaux = document.createDocumentFragment();
        if (debut > dernier) morceaux.appendChild(document.createTextNode(texte.slice(dernier, debut)));
        var a = document.createElement('a');
        a.className = 'daat-maitre';
        a.href = donnees.base + '#' + id;
        a.setAttribute('data-maitre', id);
        a.title = idx.parId[id].n + ' (' + idx.parId[id].d + ')';
        a.textContent = nom;
        morceaux.appendChild(a);
        dernier = debut + nom.length;
        total++;
      }
      if (morceaux) {
        if (dernier < texte.length) morceaux.appendChild(document.createTextNode(texte.slice(dernier)));
        noeud.parentNode.replaceChild(morceaux, noeud);
      }
    });
    return total;
  }

  var ouverte = null;
  function fermer() {
    if (!ouverte) return;
    ouverte.pop.remove();
    ouverte.lien.removeAttribute('aria-expanded');
    ouverte = null;
  }
  function ouvrir(lien, donnees, idx) {
    var m = idx.parId[lien.getAttribute('data-maitre')];
    if (!m) return false;
    fermer();
    var pop = document.createElement('div');
    pop.className = 'daat-maitre-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', m.n);
    pop.setAttribute('dir', lang === 'he' ? 'rtl' : 'ltr');
    pop.setAttribute('lang', lang);
    var x = document.createElement('button');
    x.className = 'dm-fermer'; x.type = 'button'; x.setAttribute('aria-label', donnees.fermer); x.textContent = '×';
    x.addEventListener('click', function () { fermer(); lien.focus(); });
    var t = document.createElement('strong'); t.textContent = m.n;
    var meta = document.createElement('span'); meta.className = 'dm-meta'; meta.textContent = m.d + (m.l ? ' · ' + m.l : '');
    var p = document.createElement('p'); p.textContent = m.b;
    var lire = document.createElement('a'); lire.className = 'dm-lire'; lire.href = lien.href; lire.textContent = donnees.lire;
    pop.appendChild(x); pop.appendChild(t); pop.appendChild(meta); pop.appendChild(p); pop.appendChild(lire);
    document.body.appendChild(pop);
    var r = lien.getBoundingClientRect(), largeur = pop.offsetWidth, hauteur = pop.offsetHeight;
    var gauche = Math.max(12, Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - largeur - 12));
    var haut = r.bottom + window.scrollY + 8;
    if (r.bottom + hauteur + 16 > window.innerHeight && r.top - hauteur - 8 > 0) haut = r.top + window.scrollY - hauteur - 8;
    pop.style.left = gauche + 'px';
    pop.style.top = haut + 'px';
    lien.setAttribute('aria-expanded', 'true');
    ouverte = { pop: pop, lien: lien };
    return true;
  }

  function demarrer(donnees) {
    var idx = construire(donnees);
    if (!idx) return;
    style();
    if (!lier(donnees, idx)) return;
    document.addEventListener('click', function (e) {
      var lien = e.target.closest && e.target.closest('a.daat-maitre');
      if (lien) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;     // nouvel onglet : lien normal
        if (ouverte && ouverte.lien === lien) { e.preventDefault(); fermer(); return; }
        if (ouvrir(lien, donnees, idx)) e.preventDefault();
        return;
      }
      if (ouverte && !ouverte.pop.contains(e.target)) fermer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ouverte) { var l = ouverte.lien; fermer(); l.focus(); }
    });
    window.addEventListener('resize', fermer);
  }

  function charger() {
    if (!window.fetch || !document.createTreeWalker) return;
    fetch('/assets/data/maitres-' + lang + '.json', { credentials: 'omit' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.maitres) demarrer(d); })
      .catch(function () { /* sans les données, la page reste telle quelle */ });
  }
  function plusTard() { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(charger); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', plusTard);
  else plusTard();
})();
