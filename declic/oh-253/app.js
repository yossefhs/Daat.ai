import { SIMAN_253, UI } from './data.js?v=5';

const LANGS = ['fr', 'en', 'he'];
const urlLang = new URLSearchParams(window.location.search).get('lang');

const state = {
  lang: LANGS.includes(urlLang) ? urlLang : 'fr', // fr | en | he
  level: 'base', // base | contraste
  step: 1, // 1..4
  intuition: null,
  faded: new Set(),
  nuMode: false,
  glossaryOpen: true, // ouvert par défaut en Base, fermé en Contraste (contrôlable)
  keyMode: false,
  keyFound: false,
  keyWrongIdx: null,
  contrastIdx: 0,
  contrastDraft: '',
  contrastRelanceShown: false,
  unseenAttempt: '',
  unseenHint: false,
  unseenRevealed: false,
  unseenEval: null,
};

const root = document.getElementById('root');
const shell = document.getElementById('app-shell');
const live = document.getElementById('live');

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Texte d'interface FR/EN contenant de l'hébreu : chaque passage hébreu est isolé dans
 * <bdi lang="he" dir="rtl">, pour que la ponctuation voisine ne soit pas déplacée par le bidi
 * et que les lecteurs d'écran changent de langue. La ponctuation n'est gardée DANS le passage
 * que si de l'hébreu la suit (« A… B » reste un seul passage, lu de droite à gauche).
 */
const HE_RUN = /[֐-׿](?:[֐-׿\s…(),.:;–—-]*[֐-׿])?/g;

function rich(text) {
  let str = String(text ?? '');
  if (state.lang === 'he') return esc(str);
  // Typographie française : espace insécable après « et avant » : ; ? ! (jamais de signe seul en début de ligne)
  if (state.lang === 'fr') str = str.replace(/« /g, '«\u00A0').replace(/ ([»:;?!])/g, '\u00A0$1');
  let out = '';
  let last = 0;
  for (const m of str.matchAll(HE_RUN)) {
    out += `${esc(str.slice(last, m.index))}<bdi lang="he" dir="rtl">${esc(m[0])}</bdi>`;
    last = m.index + m[0].length;
  }
  return out + esc(str.slice(last));
}

/**
 * Texte source hébreu : les gloses « (פי׳ …) », imprimées en petits caractères dans le séif,
 * sont rendues en petit pour ne pas être confondues avec le texte principal.
 */
function heSource(text, ui) {
  return esc(text).replace(/\(פי׳[^)]*\)/g, (m) => `<small class="glose" title="${esc(ui.glossTitle)}">${m}</small>`);
}

// Note : chaque <textarea> est suivi d'un saut de ligne dans le gabarit. Le parseur HTML ignore le premier
// saut de ligne après la balise ; sans lui, un brouillon qui commence par une ligne vide la perdrait au rerendu.
function resetState() {
  state.step = 1;
  state.intuition = null;
  state.faded = new Set();
  state.nuMode = false;
  state.keyMode = false;
  state.keyFound = false;
  state.keyWrongIdx = null;
  state.contrastIdx = 0;
  state.contrastDraft = '';
  state.contrastRelanceShown = false;
  state.unseenAttempt = '';
  state.unseenHint = false;
  state.unseenRevealed = false;
  state.unseenEval = null;
}

/* ---------- Schéma 3 : la kira en coupe, deux marmites, braises ---------- */

const COALS = [
  { cx: 62, cy: 124, rx: 12, ry: 7.5, fill: '#c93b1f' },
  { cx: 82, cy: 126, rx: 13, ry: 6.5, fill: '#ef6f2e' },
  { cx: 102, cy: 123, rx: 13, ry: 8.5, fill: '#d94e28' },
  { cx: 122, cy: 126, rx: 12, ry: 6.5, fill: '#f08a2e' },
  { cx: 140, cy: 124, rx: 11, ry: 7.5, fill: '#c93b1f' },
];

function coalShapes(list) {
  return list
    .map(
      (c) =>
        `<ellipse cx="${c.cx}" cy="${c.cy}" rx="${c.rx}" ry="${c.ry}" fill="${c.fill}" stroke="#7a1f0e" stroke-width="1"/>` +
        `<ellipse cx="${c.cx - 2}" cy="${c.cy - 1.5}" rx="${(c.rx * 0.42).toFixed(1)}" ry="${(c.ry * 0.3).toFixed(1)}" fill="#ffd27a" opacity="0.85"/>`
    )
    .join('');
}

function pot(x) {
  return `
      <rect x="${x - 4.5}" y="33" width="6" height="7" rx="2" fill="#2f3d37"/>
      <rect x="${x + 50.5}" y="33" width="6" height="7" rx="2" fill="#2f3d37"/>
      <rect x="${x}" y="26" width="52" height="36" rx="8" fill="#4a5d55" stroke="#1d231f" stroke-width="1.5"/>
      <rect x="${x + 6}" y="31" width="5" height="24" rx="2.5" fill="#6f857b" opacity="0.7"/>
      <rect x="${x - 2.5}" y="20" width="57" height="7" rx="3.5" fill="#2f3d37" stroke="#1d231f" stroke-width="1"/>
      <rect x="${x + 21}" y="14.5" width="10" height="6.5" rx="3" fill="#2f3d37" stroke="#1d231f" stroke-width="1"/>`;
}

function renderKiraSvg(k) {
  let inside = '';
  if (k.id === 'bare') {
    inside = `
      <!-- Braises à découvert, flammes, chaleur qui monte vers les deux marmites -->
      ${coalShapes(COALS)}
      <path d="M70 115 c-5 -9 3 -13 2 -21 c6 6 10 12 5 21 z" fill="#f7b733" stroke="#c9641a" stroke-width="0.8"/>
      <path d="M100 112 c-6 -11 4 -16 3 -26 c8 8 12 15 6 26 z" fill="#f59a23" stroke="#c9641a" stroke-width="0.8"/>
      <path d="M130 115 c-5 -9 3 -13 2 -21 c6 6 10 12 5 21 z" fill="#f7b733" stroke="#c9641a" stroke-width="0.8"/>
      <path d="M56 100 q-4 -6 0 -12 q4 -6 0 -12 M86 96 q-4 -6 0 -12 q4 -6 0 -10 M116 96 q-4 -6 0 -12 q4 -6 0 -10 M146 100 q-4 -6 0 -12 q4 -6 0 -12" fill="none" stroke="#f08a2e" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`;
  } else if (k.id === 'geroufa') {
    inside = `
      <!-- Foyer vide : traces sur le sol du foyer, braises tirées dehors par la bouche -->
      <path d="M54 129.5 H150" stroke="#6a5a4c" stroke-width="1.5" stroke-dasharray="3 6" stroke-linecap="round"/>
      <circle cx="70" cy="126" r="1.2" fill="#8d8f8a"/><circle cx="98" cy="127.5" r="1.2" fill="#8d8f8a"/><circle cx="131" cy="126" r="1.2" fill="#8d8f8a"/>
      ${coalShapes([
        { cx: 198, cy: 131, rx: 10, ry: 6, fill: '#c93b1f' },
        { cx: 216, cy: 132, rx: 10, ry: 5.5, fill: '#ef6f2e' },
        { cx: 207, cy: 123, rx: 9, ry: 5.5, fill: '#d94e28' },
      ])}
      <path d="M96 118 H181" stroke="#1d231f" stroke-width="6" stroke-linecap="round"/>
      <path d="M174 110 L184 118 L174 126" fill="none" stroke="#1d231f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M96 118 H181" stroke="#f3d796" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M174 110 L184 118 L174 126" fill="none" stroke="#f3d796" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else {
    inside = `
      <!-- Braises restées en place, recouvertes d'une couche de cendre : elles rougeoient encore dessous -->
      ${coalShapes(COALS)}
      <path d="M45 123 C47 111 58 105 70 108 C80 101 92 102 101 106 C111 100 124 102 132 108 C144 105 153 111 155 123 C149 120 145 124 139 121 C132 125 127 119 121 122 C113 126 109 119 102 121 C95 125 89 120 82 122 C74 126 69 119 62 121 C56 124 51 120 45 123 Z" fill="#c9cdc8" stroke="#6c7570" stroke-width="1.3" stroke-linejoin="round"/>
      <g fill="#f08a2e" opacity="0.42">
        <ellipse cx="62" cy="116" rx="8" ry="3.4"/><ellipse cx="82" cy="115" rx="9" ry="3.4"/><ellipse cx="102" cy="113" rx="9" ry="3.8"/><ellipse cx="122" cy="115" rx="8" ry="3.4"/><ellipse cx="140" cy="116" rx="7" ry="3.2"/>
      </g>
      <g fill="none" stroke="#a8321a" stroke-width="1.2" stroke-dasharray="2.5 2.5">
        ${COALS.map((c) => `<path d="M${c.cx - c.rx} ${c.cy} A${c.rx} ${c.ry} 0 0 1 ${c.cx + c.rx} ${c.cy}"/>`).join('')}
      </g>
      <g fill="#838b85">
        <circle cx="57" cy="111" r="1.3"/><circle cx="75" cy="108.5" r="1.3"/><circle cx="92" cy="106" r="1.3"/><circle cx="111" cy="105.5" r="1.3"/><circle cx="128" cy="108" r="1.3"/><circle cx="146" cy="111.5" r="1.3"/>
      </g>`;
  }

  return `
    <svg class="kira-svg" viewBox="0 0 240 156" role="img" aria-labelledby="kira-${k.id}-t kira-${k.id}-d" focusable="false">
      <title id="kira-${k.id}-t">${esc(k.title)}</title>
      <desc id="kira-${k.id}-d">${esc(k.alt)}</desc>
      <rect x="0" y="138" width="240" height="18" fill="#eadfca"/>
      <path d="M0 138 H240" stroke="#b9a988" stroke-width="1.5"/>
      <!-- Corps de la kira, en coupe (עשויה כקדירה) -->
      <path d="M22 56 H178 L170 138 H30 Z" fill="#d8c7a3" stroke="#7d6d52" stroke-width="2" stroke-linejoin="round"/>
      <!-- Foyer, et sa bouche sur le côté -->
      <path d="M38 68 H162 L157 132 H43 Z" fill="#2a231f"/>
      <path d="M157.5 104 H174.3 L171.6 132 H157 Z" fill="#2a231f"/>
      ${inside}
      <!-- Deux marmites posées sur l'ouverture, en haut (מקום שפיתת שתי קדירות) -->
      ${pot(41)}
      ${pot(107)}
    </svg>
  `;
}

/* ---------- Petits morceaux réutilisés ---------- */

function sefariaLink(ui, s, cls = '') {
  return `<a href="${esc(s.sefariaUrl)}" target="_blank" rel="noopener noreferrer"${cls ? ` class="${cls}"` : ''}>Sefaria ↗<span class="sr-only"> ${esc(ui.newTab)}</span></a>`;
}

function eyebrow(ui, s, withLink = true) {
  return `<p class="eyebrow"><span>${esc(ui.stepWord)} ${state.step} ${esc(ui.stepOf)} 4</span> · ${rich(ui.refLabel)}${withLink ? ` · ${sefariaLink(ui, s)}` : ''}</p>`;
}

function sourceCase(ui, c) {
  return `
    <li class="branch-pill">
      <span class="pill-label">${esc(ui.schema2.quoteLabel)}</span>
      <span class="pill-he" lang="he" dir="rtl">${heSource(c.he, ui)}</span>
      ${c.tr ? `<span class="pill-tr">${rich(c.tr)}</span>` : ''}
      ${
        c.whyHe
          ? `<span class="pill-why">
              <span class="pill-label">${esc(ui.schema2.whyLabel)}</span>
              <span class="pill-he pill-he-sm" lang="he" dir="rtl">${heSource(c.whyHe, ui)}</span>
              ${c.why ? `<span class="pill-tr">${rich(c.why)}</span>` : ''}
            </span>`
          : ''
      }
    </li>`;
}

function opinionCard(ui, head, he, tr, cls = '') {
  return `
    <div class="opinion ${cls}">
      <div class="opinion-head">${rich(head)}</div>
      <div class="pill-he" lang="he" dir="rtl">${heSource(he, ui)}</div>
      ${tr ? `<div class="pill-tr">${rich(tr)}</div>` : ''}
    </div>`;
}

/* ---------- Étapes ---------- */

function renderStep(ui, s) {
  const L = state.lang;

  if (state.step === 1) {
    const s1 = ui.schema1;
    return `
      <section class="card" aria-labelledby="step-title">
        ${eyebrow(ui, s, false)}
        <h2 id="step-title" tabindex="-1">${rich(ui.stepTitles[1])}</h2>

        <figure class="schema-box" aria-labelledby="schema1-title">
          <h3 class="schema-title" id="schema1-title">${rich(ui.trioTitle)}</h3>
          <div class="timeline-grid">
            <div class="tl-col">
              <div class="tl-col-head">${rich(s1.before)}</div>
              <div class="tl-node tl-node-green">
                <strong>${rich(s1.shehiya)}</strong>
                <span>${rich(s1.shehiyaSub)}</span>
              </div>
            </div>
            <div class="tl-divider">
              <span class="tl-line" aria-hidden="true"></span>
              <span class="tl-shabbat-badge"><span aria-hidden="true">🕯️ </span>${rich(s1.shabbatLine)}</span>
              <span class="tl-line" aria-hidden="true"></span>
            </div>
            <div class="tl-col">
              <div class="tl-col-head">${rich(s1.during)}</div>
              <div class="tl-node tl-node-gold">
                <strong>${rich(s1.hazara)}</strong>
                <span>${rich(s1.hazaraSub)}</span>
              </div>
              <div class="tl-node tl-node-slate">
                <strong>${rich(s1.netinah)}</strong>
                <span>${rich(s1.netinahSub)}</span>
              </div>
            </div>
          </div>
          <div class="tl-hatmana">${rich(s1.hatmana)}</div>
          <figcaption class="schema-foot">${esc(ui.schemaDisclaimer)}</figcaption>
        </figure>

        <h3 class="question" id="question-title">${rich(s.question[L])}</h3>
        <div role="group" aria-labelledby="question-title">
          ${s.intuitions[L]
            .map(
              (opt, idx) =>
                `<button type="button" class="choice-btn ${state.intuition === idx ? 'selected' : ''}" data-int="${idx}" aria-pressed="${state.intuition === idx}">${rich(opt)}</button>`
            )
            .join('')}
        </div>
        <div class="actions">
          ${sefariaLink(ui, s, 'link-quiet')}
          <button type="button" id="go-2" class="btn btn-primary">${esc(ui.openText)}</button>
        </div>
      </section>
    `;
  }

  if (state.step === 2) {
    const activeContrast = s.contrasts[state.contrastIdx] || s.contrasts[0];
    const sc = ui.schema2;
    const contrastBlock =
      state.level === 'contraste'
        ? `
          <div class="contrast-block">
            <span class="layer-tag tag-contrast">${rich(ui.contrastTag)}</span>
            <div class="chip-row" role="group" aria-label="${esc(ui.contrastSwitchLabel)}">
              ${s.contrasts
                .map(
                  (c, idx) =>
                    `<button type="button" class="chip ${idx === state.contrastIdx ? 'active' : ''}" data-cidx="${idx}" aria-pressed="${idx === state.contrastIdx}">${rich(c.label[L])}</button>`
                )
                .join('')}
            </div>
            <div class="contrast-grid">
              <div class="contrast-card">
                <div class="contrast-ref">${rich(ui[activeContrast.aKind])} · ${rich(ui.refLabel)}</div>
                <div class="hebrew-quote hebrew-quote-sm" lang="he" dir="rtl">${heSource(activeContrast.aHe, ui)}</div>
              </div>
              <div class="contrast-card">
                <div class="contrast-ref">${rich(ui[activeContrast.bKind])} · ${rich(ui.refLabel)}</div>
                <div class="hebrew-quote hebrew-quote-sm" lang="he" dir="rtl">${heSource(activeContrast.bHe, ui)}</div>
              </div>
            </div>
            <label class="field-label" for="contrast-draft">${esc(ui.contrastPromptLabel)}</label>
            <textarea id="contrast-draft" rows="2" placeholder="${esc(ui.contrastPlaceholder)}">
${esc(state.contrastDraft)}</textarea>
            <div class="row-gap">
              <button type="button" id="btn-relance" class="btn btn-dark btn-sm" aria-expanded="${state.contrastRelanceShown}" aria-controls="relance-panel">${esc(ui.contrastRelanceBtn)}</button>
            </div>
            <div id="relance-panel">${state.contrastRelanceShown ? `<div class="box-info">${rich(activeContrast.relance[L])}</div>` : ''}</div>
          </div>`
        : '';

    return `
      <section class="card" aria-labelledby="step-title">
        ${eyebrow(ui, s)}
        <h2 id="step-title" tabindex="-1">${rich(ui.stepTitles[2])}</h2>
        ${contrastBlock}

        <div class="source-head">
          <span class="layer-tag tag-source">${rich(ui.sourceTag)}</span>
          ${!state.keyMode ? `<button type="button" id="toggle-nu" class="btn btn-ghost btn-sm" aria-pressed="${state.nuMode}">${esc(ui.toggleNu)}${state.nuMode ? ' ✓' : ''}</button>` : ''}
        </div>
        <p class="note">${rich(ui.sourceNote)}</p>

        <p class="note note-strong" id="stage-hint">${state.keyMode ? rich(ui.keyInstruction) : rich(ui.fadeHint)}</p>

        <div class="hebrew-stage ${state.nuMode || state.keyMode ? 'nu' : ''}" lang="he" dir="rtl" role="group" aria-describedby="stage-hint">
          <span class="seg-ellipsis" aria-hidden="true">…</span>
          ${s.segments
            .map((seg, i) => {
              let cls = 'seg';
              const faded = !state.keyMode && state.faded.has(i);
              if (faded) cls += ' faded';
              const ok = state.keyMode && state.keyFound && i === s.keyIndex;
              const bad = state.keyMode && !state.keyFound && state.keyWrongIdx === i;
              if (ok) cls += ' key-ok';
              if (bad) cls += ' key-bad';
              const srState = state.keyMode || state.nuMode ? '' : `<span class="sr-only" lang="${L}"> — ${esc(faded ? ui.glossHidden : ui.glossShown)}</span>`;
              return `
                <button type="button" class="${cls}" data-seg="${i}">
                  <span class="seg-he">${heSource(state.nuMode ? seg.hePlain : seg.he, ui)}</span>
                  <span class="seg-gl" lang="${L}" dir="${ui.dir}">${rich(seg.gloss[L])}</span>
                  ${srState}
                  ${ok ? `<span class="seg-mark" aria-hidden="true">✓</span>` : ''}${bad ? `<span class="seg-mark" aria-hidden="true">✗</span>` : ''}
                </button>`;
            })
            .join('')}
          <span class="seg-ellipsis" aria-hidden="true">…</span>
        </div>
        <p class="note">${rich(ui.extractNote)}</p>

        ${
          state.keyMode && state.keyFound
            ? `<div class="box-ok"><span class="layer-tag tag-pedagogy">${esc(ui.pedagogyTag)}</span><div>${rich(s.keyExplain[L])}</div></div>`
            : state.keyMode && state.keyWrongIdx !== null
            ? `<div class="box-info">${esc(ui.wrongPick)}</div>`
            : ''
        }

        ${
          !state.keyMode
            ? `<div class="row-gap">
                <button type="button" id="toggle-glossary" class="btn btn-ghost btn-sm" aria-expanded="${state.glossaryOpen}" aria-controls="glossary-panel">${esc(ui.glossaryBtn)} <span aria-hidden="true">${state.glossaryOpen ? '▾' : '▸'}</span></button>
                <div id="glossary-panel">
                ${
                  state.glossaryOpen
                    ? `<div class="box-info">
                        <p class="glossary-note">${esc(ui.glossaryNote)}</p>
                        <dl class="glossary">
                        ${s.glossary
                          .map(
                            (g) =>
                              `<div class="glossary-row"><dt><strong class="glossary-term" lang="he" dir="rtl">${esc(g.term)}</strong> <span class="glossary-src">[${rich(g.src[L])}]</span></dt><dd>${rich(g[L])}</dd></div>`
                          )
                          .join('')}
                        </dl>
                      </div>`
                    : ''
                }
                </div>
              </div>`
            : ''
        }

        <div class="actions">
          <button type="button" id="back-1" class="btn btn-ghost btn-sm">${esc(ui.back)}</button>
          ${
            !state.keyMode
              ? `<button type="button" id="start-key" class="btn btn-dark">${esc(ui.startKey)}</button>`
              : `<button type="button" id="go-3" class="btn btn-primary">${esc(ui.goUnseen)}</button>`
          }
        </div>
      </section>

      ${
        !state.keyMode
          ? `<figure class="schema-box" aria-labelledby="schema2-title">
              <h3 class="schema-title" id="schema2-title">${rich(ui.schema2Title)}</h3>
              <div class="tree-root">
                <span>${rich(sc.root)}</span>
                <span class="tree-root-he" lang="he" dir="rtl">${esc(sc.rootHe)}</span>
              </div>
              <div class="tree-arrow" aria-hidden="true">↓</div>
              <div class="tree-pivot">${rich(sc.pivot)}</div>
              <div class="tree-branches">
                <div class="tree-branch branch-ok">
                  <h4 class="branch-head">${rich(sc.branchAHead)}</h4>
                  <ul class="branch-list">${sc.branchA.map((c) => sourceCase(ui, c)).join('')}</ul>
                </div>
                <div class="tree-branch branch-warn">
                  <h4 class="branch-head">${rich(sc.branchBHead)}</h4>
                  <ul class="branch-list">${sc.branchB.map((c) => sourceCase(ui, c)).join('')}</ul>
                </div>
              </div>
              <div class="tree-arrow tree-arrow-end" aria-hidden="true">↓</div>
              <div class="opinions">
                <h4 class="branch-head">${rich(sc.opinionsHead)}</h4>
                <div class="opinions-grid">
                  ${opinionCard(ui, sc.op1Head, sc.op1He, sc.op1)}
                  ${opinionCard(ui, sc.op2Head, sc.op2He, sc.op2)}
                </div>
                ${opinionCard(ui, sc.remaHead, sc.remaHe, sc.rema, 'opinion-rema')}
              </div>
              <p class="schema-also">${rich(sc.alsoNote)}</p>
              <figcaption class="schema-foot">${esc(ui.schemaDisclaimer)}</figcaption>
            </figure>

            <figure class="schema-box" aria-labelledby="schema3-title">
              <h3 class="schema-title" id="schema3-title">${rich(ui.schema3Title)}</h3>
              <p class="note">${rich(ui.schema3Lead)}</p>
              <div class="kira-grid">
                ${ui.schema3
                  .map(
                    (k) => `
                    <div class="kira-card">
                      ${renderKiraSvg(k)}
                      <div class="kira-text">
                        <h4 class="kira-title">${rich(k.title)}</h4>
                        <div class="kira-he" lang="he" dir="rtl">${esc(k.he)}</div>
                        ${k.tr ? `<div class="kira-tr">${rich(k.tr)}</div>` : ''}
                        <div class="kira-desc">${rich(k.desc)}</div>
                      </div>
                    </div>`
                  )
                  .join('')}
              </div>
              <ul class="legend" aria-label="${esc(ui.legendTitle)}">
                <li><span class="swatch swatch-pot" aria-hidden="true"></span><span>${rich(ui.legend.pots)}</span></li>
                <li><span class="swatch swatch-coal" aria-hidden="true"></span><span>${rich(ui.legend.coals)}</span></li>
                <li><span class="swatch swatch-ash" aria-hidden="true"></span><span>${rich(ui.legend.ash)}</span></li>
                <li><span class="swatch swatch-hidden" aria-hidden="true"></span><span>${rich(ui.legend.hidden)}</span></li>
              </ul>
              <p class="note">${esc(ui.schema3Note)}</p>
              <figcaption class="schema-foot">${esc(ui.schemaDisclaimer)}</figcaption>
            </figure>`
          : ''
      }
    `;
  }

  if (state.step === 3) {
    return `
      <section class="card" aria-labelledby="step-title">
        ${eyebrow(ui, s)}
        <h2 id="step-title" tabindex="-1">${esc(ui.unseenTitle)}</h2>
        <span class="layer-tag tag-source">${rich(ui.sourceTag)}</span>
        <p class="note">${esc(ui.unseenRefNote)}</p>
        <div class="hebrew-quote hebrew-quote-lg" lang="he" dir="rtl">… ${esc(s.unseen.hebrew)} …</div>

        <label class="field-label" for="unseen-text">${esc(ui.unseenLabel)}</label>
        <textarea id="unseen-text" rows="2" placeholder="${esc(ui.unseenPlaceholder)}">
${esc(state.unseenAttempt)}</textarea>

        <div class="btn-row">
          <button type="button" id="btn-hint" class="btn btn-ghost btn-sm" aria-expanded="${state.unseenHint}" aria-controls="hint-panel">${esc(ui.showHint)}</button>
          <button type="button" id="btn-reveal" class="btn btn-dark btn-sm" aria-expanded="${state.unseenRevealed}" aria-controls="reveal-panel">${esc(ui.revealBtn)}</button>
        </div>

        <div id="hint-panel">${state.unseenHint ? `<div class="box-info">${rich(s.unseen.hint[L])}</div>` : ''}</div>

        <div id="reveal-panel">
        ${
          state.unseenRevealed
            ? `
            <div class="box-ok">
              <span class="layer-tag tag-pedagogy">${esc(ui.pedagogyTag)}</span>
              <div class="meaning">${rich(s.unseen.meaning[L])}</div>
              <div class="reason">
                <div class="pill-label">${esc(ui.reasonLabel)}</div>
                <div class="pill-he" lang="he" dir="rtl">… ${esc(s.unseen.reasonHe)} …</div>
                ${s.unseen.reason[L] ? `<div class="pill-tr">${rich(s.unseen.reason[L])}</div>` : ''}
              </div>
              <div class="note">${esc(ui.honestNote)}</div>
            </div>
            <div class="eval-row" role="group" aria-label="${esc(ui.evalLabel)}">
              ${ui.evals
                .map((ev) => `<button type="button" class="eval-btn ${state.unseenEval === ev.id ? 'selected' : ''}" data-eval="${ev.id}" aria-pressed="${state.unseenEval === ev.id}">${esc(ev.label)}</button>`)
                .join('')}
            </div>`
            : ''
        }
        </div>

        <div class="actions">
          <button type="button" id="back-2" class="btn btn-ghost btn-sm">${esc(ui.back)}</button>
          <button type="button" id="go-4" class="btn btn-primary">${esc(ui.goSources)}</button>
        </div>
      </section>
    `;
  }

  return `
    <section class="card" aria-labelledby="step-title">
      ${eyebrow(ui, s)}
      <h2 id="step-title" tabindex="-1">${rich(ui.stepTitles[4])}</h2>

      ${s.traditions
        .map(
          (t) => `
          <div class="trad-card">
            <h3 class="trad-name">${rich(t.name[L])}</h3>
            <div class="hebrew-quote hebrew-quote-sm" lang="he" dir="rtl">${heSource(t.quote, ui)}</div>
            <div class="trad-note">${rich(t.note[L])}</div>
          </div>`
        )
        .join('')}

      <div class="trad-card trad-modern">
        <h3 class="trad-name trad-name-gold">${esc(ui.modernTitle)}</h3>
        <div class="modern-body">${rich(ui.modernBody)}</div>
        <h4 class="axes-title">${esc(ui.axesTitle)}</h4>
        <ul class="axes">
          ${ui.axes.map((a) => `<li><strong>${esc(a.k)}${L === 'fr' ? ' :' : ':'}</strong> ${rich(a.v)}</li>`).join('')}
        </ul>
      </div>

      <div class="box-info box-guard">
        <strong>${esc(ui.aiGuard)}</strong><br />
        ${rich(ui.nextNote)}
      </div>

      <nav class="bridges" aria-label="${esc(ui.ravTag)}">
        <a href="${esc(s.daatUrl[L])}">${rich(ui.daatFullSiman)}</a>
        <a href="${esc(s.ravLink.url)}" target="_blank" rel="noopener noreferrer" hreflang="fr">${rich(s.ravLink.label[L])}${esc(ui.inFrench)}<span class="sr-only"> ${esc(ui.newTab)}</span></a>
        <a href="${esc(s.ravAskUrl)}" target="_blank" rel="noopener noreferrer" hreflang="fr">${esc(ui.ravQuestionLink)}${esc(ui.inFrench)}<span class="sr-only"> ${esc(ui.newTab)}</span></a>
        <p class="note">${esc(ui.linksChecked)}</p>
      </nav>

      <div class="actions">
        <button type="button" id="back-3" class="btn btn-ghost btn-sm">${esc(ui.back)}</button>
        <button type="button" id="restart-btn" class="btn btn-primary btn-sm">${esc(ui.restart)}</button>
      </div>
    </section>
  `;
}

/* ---------- Rendu, focus clavier, annonces ---------- */

const FOCUS_ATTRS = ['data-lang', 'data-level', 'data-int', 'data-cidx', 'data-seg', 'data-eval'];

/** Sélecteur stable de l'élément qui a le focus, pour le retrouver après le rerendu. */
function focusKey(el) {
  if (!el || !root.contains(el)) return null;
  if (el.id) return `#${el.id}`;
  for (const attr of FOCUS_ATTRS) {
    if (el.hasAttribute(attr)) return `[${attr}="${el.getAttribute(attr)}"]`;
  }
  return null;
}

function announce(msg) {
  if (!live) return;
  live.textContent = '';
  window.setTimeout(() => {
    live.textContent = msg;
  }, 80);
}

function syncUrl() {
  const u = new URL(window.location.href);
  if (state.lang === 'fr') u.searchParams.delete('lang');
  else u.searchParams.set('lang', state.lang);
  window.history.replaceState(null, '', u);
}

/**
 * Chaque rendu recrée tout le DOM de #root. Sans précaution, le focus retombe sur <body> et le Tab
 * suivant repart du logo. On mémorise donc l'élément qui avait le focus (et le curseur d'un champ),
 * on le retrouve après le rendu, et s'il a disparu on pose le focus sur le titre de l'étape.
 * opts.focus : sélecteur à viser (changement d'étape, contrôle qui disparaît) ;
 * opts.top : ramener le haut de l'étape à l'écran ; opts.say : message pour les lecteurs d'écran.
 */
function render(opts = {}) {
  const ui = UI[state.lang];
  const s = SIMAN_253;
  const L = state.lang;

  const active = document.activeElement;
  const hadFocus = !!active && root.contains(active);
  const key = opts.focus || focusKey(active);
  const caret = hadFocus && active.tagName === 'TEXTAREA' ? [active.selectionStart, active.selectionEnd] : null;

  document.documentElement.lang = L;
  document.documentElement.dir = ui.dir;
  document.title = ui.docTitle;
  shell.setAttribute('dir', ui.dir);

  root.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <a href="${esc(s.homeUrl[L])}" class="seal" aria-label="דעת — ${esc(ui.homeLabel)}"><span lang="he" aria-hidden="true">דעת</span></a>
        <div>
          <h1 class="brand-name">${rich(ui.title)}</h1>
          <p class="brand-sub">${rich(ui.subtitle)}</p>
        </div>
      </div>
      <span class="pill-warn">${esc(ui.pendingBadge)}</span>
    </header>

    <p class="crumb"><a href="${esc(s.daatUrl[L])}">${rich(ui.backToSiman)}</a></p>

    <div class="controls">
      <div class="ctrl-row" role="group" aria-labelledby="lbl-lang">
        <span class="ctrl-label" id="lbl-lang">${esc(ui.langLabel)}</span>
        <div class="seg-group">
          ${[
            { id: 'fr', label: 'FR', name: 'Français' },
            { id: 'en', label: 'EN', name: 'English' },
            { id: 'he', label: 'עברית', name: 'עברית' },
          ]
            .map(
              (l) =>
                `<button type="button" class="chip ${L === l.id ? 'active' : ''}" data-lang="${l.id}" lang="${l.id}" aria-label="${esc(l.name)}" aria-pressed="${L === l.id}">${esc(l.label)}</button>`
            )
            .join('')}
        </div>
      </div>
      <div class="ctrl-row" role="group" aria-labelledby="lbl-level">
        <span class="ctrl-label" id="lbl-level">${esc(ui.levelLabel)}</span>
        <div class="seg-group">
          ${['base', 'contraste']
            .map(
              (lv) =>
                `<button type="button" class="chip ${state.level === lv ? 'active' : ''}" data-level="${lv}" aria-pressed="${state.level === lv}">${esc(ui.levels[lv])}</button>`
            )
            .join('')}
        </div>
      </div>
    </div>

    <main id="main">
      ${renderStep(ui, s)}
    </main>
  `;

  bindEvents(s);

  if (hadFocus || opts.focus) {
    const target = (key && root.querySelector(key)) || root.querySelector('#step-title');
    if (target) {
      target.focus({ preventScroll: !opts.top });
      if (caret && target.tagName === 'TEXTAREA') target.setSelectionRange(caret[0], caret[1]);
    }
  }
  if (opts.top) {
    const top = root.querySelector('#main');
    if (top) top.scrollIntoView({ block: 'start' });
  }
  if (opts.say) announce(opts.say);
}

function goStep(n) {
  state.step = n;
  render({ focus: '#step-title', top: true });
}

function bindEvents(s) {
  const ui = UI[state.lang];
  const L = state.lang;

  root.querySelectorAll('[data-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      state.lang = b.dataset.lang;
      syncUrl();
      render();
    });
  });
  root.querySelectorAll('[data-level]').forEach((b) => {
    b.addEventListener('click', () => {
      state.level = b.dataset.level;
      state.glossaryOpen = state.level === 'base';
      render();
    });
  });

  root.querySelectorAll('[data-int]').forEach((b) => {
    b.addEventListener('click', () => {
      state.intuition = Number(b.dataset.int);
      goStep(2);
    });
  });
  document.getElementById('go-2')?.addEventListener('click', () => goStep(2));

  root.querySelectorAll('[data-cidx]').forEach((b) => {
    b.addEventListener('click', () => {
      state.contrastIdx = Number(b.dataset.cidx);
      state.contrastDraft = '';
      state.contrastRelanceShown = false;
      render();
    });
  });
  document.getElementById('contrast-draft')?.addEventListener('input', (e) => {
    state.contrastDraft = e.target.value;
  });
  document.getElementById('btn-relance')?.addEventListener('click', () => {
    state.contrastRelanceShown = true;
    const c = s.contrasts[state.contrastIdx] || s.contrasts[0];
    render({ say: c.relance[L] });
  });
  document.getElementById('toggle-nu')?.addEventListener('click', () => {
    state.nuMode = !state.nuMode;
    render();
  });
  document.getElementById('toggle-glossary')?.addEventListener('click', () => {
    state.glossaryOpen = !state.glossaryOpen;
    render();
  });
  root.querySelectorAll('[data-seg]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.seg);
      if (state.keyMode) {
        if (idx === s.keyIndex) {
          state.keyFound = true;
          state.keyWrongIdx = null;
          render({ say: `${ui.rightPick} ${s.keyExplain[L]}` });
        } else {
          state.keyWrongIdx = idx;
          render({ say: ui.wrongPick });
        }
        return;
      }
      if (state.faded.has(idx)) state.faded.delete(idx);
      else state.faded.add(idx);
      render();
    });
  });
  document.getElementById('start-key')?.addEventListener('click', () => {
    state.keyMode = true;
    state.keyFound = false;
    state.keyWrongIdx = null;
    // Le bouton disparaît : le focus va sur la première expression à choisir.
    render({ focus: '[data-seg="0"]', say: ui.keyInstruction });
  });
  document.getElementById('back-1')?.addEventListener('click', () => goStep(1));
  document.getElementById('go-3')?.addEventListener('click', () => goStep(3));

  document.getElementById('unseen-text')?.addEventListener('input', (e) => {
    state.unseenAttempt = e.target.value;
  });
  document.getElementById('btn-hint')?.addEventListener('click', () => {
    state.unseenHint = true;
    render({ say: s.unseen.hint[L] });
  });
  document.getElementById('btn-reveal')?.addEventListener('click', () => {
    state.unseenRevealed = true;
    render({ say: s.unseen.meaning[L] });
  });
  root.querySelectorAll('[data-eval]').forEach((b) => {
    b.addEventListener('click', () => {
      state.unseenEval = b.dataset.eval;
      render();
    });
  });
  document.getElementById('back-2')?.addEventListener('click', () => goStep(2));
  document.getElementById('go-4')?.addEventListener('click', () => goStep(4));

  document.getElementById('back-3')?.addEventListener('click', () => goStep(3));
  document.getElementById('restart-btn')?.addEventListener('click', () => {
    resetState();
    goStep(1);
  });
}

render();
