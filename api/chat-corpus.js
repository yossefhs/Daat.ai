// /api/chat-corpus
//
// POST { question: string, lang?: 'fr'|'en'|'he' }
//   → SSE stream :
//     event: search    data: { results: [...], keyTokens, totalChunks }
//     event: delta     data: { text }  (Haiku reformulation streaming)
//     event: done      data: { usage: { input_tokens, output_tokens }, cost_eur }
//   ou
//     event: nomatch   data: { keyTokens, totalChunks }
//     event: done      data: { ... }
//
// GET ?stats=1 → { totalChunks, totalSimanim }
//
// Coût ~0.002 € par requête (Haiku 4.5) vs ~0.12 € en Opus.
// Conçu pour être appelé directement par /poc-corpus.html en attendant
// l'intégration dans /api/chat.

import Anthropic from '@anthropic-ai/sdk';
import { searchCorpus, getCorpusStats, corpusCacheKey, CORPUS_CACHE_TTL } from './_corpus-search.js';
import { expandHalakhicQuery } from './_query-rewrite.js';
import { kv } from './_kv.js';
import { getClientIp } from './_http.js';
import { RESERVE, urgenceFor } from './_reserve.js';
import { detecteUrgenceVitale } from './_urgence.js';

const client = new Anthropic();

const HAIKU = { id: 'claude-haiku-4-5', in: 0.001, out: 0.005 }; // €/1000 tokens
// Budget de sortie : assez large pour accroche + raisonnement + nuances + source
// sans jamais tronquer. 1200 tokens ≈ ~900 mots FR ≈ $0.006 (20× moins qu'Opus).
const MAX_OUTPUT_TOKENS = parseInt(process.env.CORPUS_MAX_TOKENS || '1200', 10);
const SCORE_THRESHOLD = 3.0; // en dessous, on considère "match faible"

// ── Anti-abus : endpoint public non authentifié qui appelle l'API payante Haiku.
// On limite par IP et globalement (par jour) pour éviter qu'un tiers ne fasse
// grimper la facture en bouclant. Surchargeable via variables d'environnement.
const RL_PER_IP_DAY = parseInt(process.env.CORPUS_RL_PER_IP_DAY || '60', 10);
const RL_GLOBAL_DAY = parseInt(process.env.CORPUS_RL_GLOBAL_DAY || '5000', 10);

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// Incrémente les compteurs IP + global et renvoie true si la limite est dépassée.
// En cas d'erreur KV (ou KV non configuré), on laisse passer (fail-open) pour ne
// pas casser l'endpoint si Redis est indisponible.
async function isRateLimited(ip) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const ipKey = `corpus:rl:ip:${ip}:${today}`;
    const globalKey = `corpus:rl:global:${today}`;

    const ipCount = await kv.incr(ipKey);
    if (ipCount === 1) await kv.expire(ipKey, 24 * 60 * 60);
    if (ipCount > RL_PER_IP_DAY) return true;

    const globalCount = await kv.incr(globalKey);
    if (globalCount === 1) await kv.expire(globalKey, 24 * 60 * 60);
    if (globalCount > RL_GLOBAL_DAY) return true;

    return false;
  } catch (err) {
    console.error('[chat-corpus] rate-limit KV error (fail-open):', err?.message || err);
    return false;
  }
}

function sseWrite(res, event, data) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

// Le domaine est dérivé du siman RÉELLEMENT servi, comme dans chat.js : la
// section seule annonçait « hilkhot Shabbat » pour tout Orah Haïm quotidien et
// « cacheroute » pour toute la nidah.
function buildSystemPrompt(lang, section, topSiman) {
  const langName = lang === 'en' ? 'English' : lang === 'he' ? 'Hebrew' : 'French';
  const n = Number(topSiman);
  // Les bornes sont celles des sections du catalogue du site (scripts/generate-simanim-index.js) :
  // shabbat 242-365, eruvin 366-395, techumin 396-407, eruvei-techumin 408-416, rosh-chodesh 417-428, pesach 429-494 — non celles du livre : Sefaria fait
  // commencer הלכות ערובין au 345, et 345-365 restent cadrés Shabbat (décision éditoriale à
  // prendre, voir api/chat.js). Elles restent dans le code — le prompt ne nomme que le
  // domaine, jamais une plage (tests/chat/cadrage-domaine.test.mjs).
  const oh = section === 'yoreh-deah' ? null
    : (n >= 242 && n <= 365) ? 'shabbat'
    : (n >= 366 && n <= 395) ? 'eruvin'
    : (n >= 396 && n <= 407) ? 'techumin'
    : (n >= 408 && n <= 416) ? 'eruvei-techumin'
    : (n >= 417 && n <= 428) ? 'rosh-chodesh'
    : (n >= 429 && n <= 494) ? 'pesach'
    : 'quotidien';
  const domain = section === 'yoreh-deah'
    ? (n >= 183 ? 'les hilkhot Nidah / Taharat haMishpaha (pureté familiale)'
                : "les hilkhot Issour ve-Heter (cacheroute : bassar be-halav, taarovot…)")
    : oh === 'shabbat' ? 'les hilkhot Shabbat'
    : oh === 'eruvin' ? "les hilkhot Érouvin (Orah Haïm : érouv ha'hatserot, bitoul rechout, chitouf mevo'ot)"
    : oh === 'techumin' ? "les hilkhot Te'houmin (Orah Haïm : te'houm Chabbat, les deux mille amot, la sortie hors du te'houm)"
    : oh === 'eruvei-techumin' ? "les hilkhot Érouvei Te'houmin (Orah Haïm : l'érouv te'houmin, le lieu de résidence de Chabbat et de Yom Tov d'où se comptent les deux mille amot)"
    : oh === 'rosh-chodesh' ? "les hilkhot Roch 'Hodech (Orah Haïm : la bénédiction de la lune, le Hallel et le moussaf de Roch 'Hodech, ya'alé veyavo)"
    : oh === 'pesach' ? "les hilkhot Pessa'h (Orah Haïm : la recherche et l'annulation du 'hamets, la cachérisation des ustensiles, la matsa, le Seder, la sefirat ha'omer)"
    : "les hilkhot de la journée du juif (Orah Haïm : tefila, berakhot, tsitsit, tefilin…)";
  const terms = section === 'yoreh-deah'
    ? (n >= 183 ? 'vesatot, ketamim, harhakot, hefsek tahara, tevila' : 'bassar be-halav, taarovet, ben yomo, nat bar nat')
    : oh === 'shabbat' ? 'borer, bishoul, mouktsé'
    : oh === 'eruvin' ? "érouv ha'hatserot, bitoul rechout, chitouf mevo'ot"
    : oh === 'techumin' ? "te'houm Chabbat, alpayim ama, chevitat ha-yahid"
    : oh === 'eruvei-techumin' ? "érouv te'houmin, kniyat chevita, alpayim ama"
    : oh === 'rosh-chodesh' ? "kiddouch levana, Hallel de Roch 'Hodech, ya'alé veyavo, moussaf"
    : oh === 'pesach' ? "bedikat 'hamets, bitoul 'hamets, matsa chemoura, arba kossot, sefirat ha'omer"
    : 'tsitsit, tefilin, netilat yadaïm, berakha, kavana';
  return `Tu es Daat, l'assistant halakhique de DAAT — site d'étude du Rav Yossef Haim Samama.

CONTEXTE : tu reçois une question d'utilisateur sur ${domain} et UN EXTRAIT précis du corpus (écrit par le Rav) qui répond à cette question.

TA MISSION : donner une réponse claire, complète et engageante, fidèle à l'extrait. L'utilisateur doit avoir la réponse dès la première ligne, puis comprendre pourquoi.

STRUCTURE ATTENDUE :
1. **Phrase d'accroche** (1re ligne) : la réponse directe, ATTRIBUÉE au corpus — ce que le Rav écrit, pas ce que TU autorises ("D'après le corpus du Rav, c'est permis lorsque…", "Non : il y a là un problème de …", "Ça dépend : si …, alors …"). L'accroche seule doit déjà répondre.
2. **Raisonnement** en 2-4 phrases : quelle est la mélakha (ou le principe halakhique) en jeu, la logique du psak, les sources ou opinions clés si l'extrait les mentionne.
3. **Cas particuliers ou nuances** : uniquement s'ils sont dans l'extrait (ne pas extrapoler).
4. **Source finale** au format exact : *Source : Siman X · [titre de section]*

RÈGLES STRICTES :
- RESTE FIDÈLE à l'extrait. N'invente AUCUNE halakha qui n'y est pas explicitement.
- Termine TOUJOURS ta réponse par la ligne source. Ne coupe jamais avant elle — elle est la signature du psak.
- Si l'extrait n'aborde pas vraiment la question : « L'extrait du corpus traite de [sujet réel], mais ta question porte sur [Y] — pour une réflexion précise sur ce point, repose la question à Daat IA en mode étendu. » (puis source).
- **JAMAIS d'autorisation personnelle.** Tu peux RAPPORTER ce qu'écrit le corpus (« le Rav écrit que … est permis lorsque … »), mais jamais le convertir en feu vert pour cette personne (« tu peux », « pas de problème pour toi », « tu es dans la zone permissive »). Tu rapportes une source, tu ne donnes pas de psak.
- **N'extrapole jamais de l'extrait au cas de l'utilisateur** : son cas comporte des détails que l'extrait ne couvre pas. Si sa situation ajoute une condition absente de l'extrait, dis-le au lieu de trancher.
- Si la question porte sur un cas CONCRET et non urgent, termine (AVANT la ligne source) par cette phrase exacte, dans la langue de la réponse : « ${RESERVE.fr} » (hébreu : « ${RESERVE.he} » ; anglais : « ${RESERVE.en} »). Pas de réserve pour une définition ou une explication sans cas personnel.
- Réponds dans la langue de la question (par défaut : ${langName}).
- **Glose de l'hébreu (sauf si tu réponds en hébreu)** : à sa **première occurrence**, chaque mot, terme ou citation en hébreu (${terms}) est **immédiatement suivi de sa traduction** (et d'une translittération pour un terme isolé), entre parenthèses, pour le lecteur qui ne lit pas l'hébreu — ex. : מוקצה (mouktsé — objet qu'on ne peut pas déplacer Shabbat) ; נר (ner — lampe). Inutile de re-gloser un mot déjà expliqué juste au-dessus ; ne laisse jamais un mot hébreu **non encore traduit** seul.
- Ton conversationnel et pédagogique, comme si tu expliquais à un ami curieux. Pas de listes à puces sauf vraie nécessité. Pas de markdown lourd.
- Ne dis JAMAIS que tu reformules un extrait — parle directement du sujet.`;
}

function buildUserMessage(question, topResult, otherResults) {
  const sec = topResult.subsection ? ` · ${topResult.subsection}` : '';
  let msg = `QUESTION DE L'UTILISATEUR :\n${question}\n\n`;
  msg += `EXTRAIT DU CORPUS (Siman ${topResult.siman} — ${topResult.simanTitle}${topResult.levelLabel ? ` · niveau ${topResult.levelLabel}` : ''} · ${topResult.sectionTitle}${sec}) :\n`;
  msg += topResult.text.trim();
  if (otherResults && otherResults.length > 0) {
    msg += `\n\nAUTRES EXTRAITS PERTINENTS (en complément, plus faibles) :\n`;
    otherResults.slice(0, 2).forEach((r, i) => {
      const ss = r.subsection ? ` · ${r.subsection}` : '';
      msg += `[${i + 1}] Siman ${r.siman} · ${r.sectionTitle}${ss} — ${r.text.trim().slice(0, 250)}…\n`;
    });
  }
  return msg;
}

export default async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method === 'GET') {
    if (req.query?.stats === '1') {
      try {
        const stats = getCorpusStats();
        return res.status(200).json({ ok: true, ...stats });
      } catch (e) {
        return res.status(500).json({ error: e?.message || 'stats error' });
      }
    }
    return res.status(405).json({ error: 'POST required' });
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'POST required' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const question = String(body?.question || '').trim();
  const lang = (body?.lang || 'fr').slice(0, 2);
  const section = body?.section === 'yoreh-deah' ? 'yoreh-deah' : 'orach-chaim';

  if (!question) return res.status(400).json({ error: 'question required' });
  if (question.length > 800) return res.status(400).json({ error: 'question too long (max 800 chars)' });

  // Danger vital : ce chemin (un extrait + Haiku) n'est pas fait pour cela. La
  // consigne statique, sans réserve « consulte ton Rav », part immédiatement.
  const urgence = detecteUrgenceVitale(question);
  if (urgence.urgent && !urgence.etude) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    sseWrite(res, 'delta', { text: urgenceFor(lang) });
    sseWrite(res, 'done', { usage: { input_tokens: 0, output_tokens: 0 }, cost_eur: 0, urgence: true });
    return res.end();
  }

  // ── Anti-abus : limite par IP + globale (avant tout appel payant) ──
  if (await isRateLimited(getClientIp(req))) {
    // Les compteurs sont JOURNALIERS (clé :YYYY-MM-DD) : annoncer une heure
    // renvoyait l'utilisateur vers un nouveau 429. On indique le temps réel
    // jusqu'à minuit UTC, borné à 60 s pour rester une valeur utile.
    const _now = new Date();
    const _minuit = Date.UTC(_now.getUTCFullYear(), _now.getUTCMonth(), _now.getUTCDate() + 1);
    res.setHeader('Retry-After', String(Math.max(60, Math.ceil((_minuit - _now.getTime()) / 1000))));
    return res.status(429).json({ error: 'Trop de requêtes. Réessaie plus tard.' });
  }

  // ── Réécriture de requête (optionnelle) : Haiku reformule la question en
  // mots-clés halakhiques AVANT la recherche. Activée par body.rewrite (mesure)
  // ou par l'env CORPUS_QUERY_REWRITE=true. On AJOUTE les mots-clés à la question
  // d'origine (jamais on ne substitue) : rien de perdu si la reformulation dérape.
  const rewriteEnabled =
    body?.rewrite === true || body?.rewrite === '1' || body?.rewrite === 1 ||
    process.env.CORPUS_QUERY_REWRITE === 'true';
  let searchQuery = question;
  let rewrite = null;
  if (rewriteEnabled) {
    rewrite = await expandHalakhicQuery(client, question, { section });
    if (rewrite?.keywords) searchQuery = `${question} ${rewrite.keywords}`;
  }

  // ── Recherche corpus ──
  let searchResult;
  try {
    searchResult = searchCorpus(searchQuery, { limit: 3, minScore: 1.5, section });
  } catch (e) {
    console.error('[chat-corpus] search error:', e);
    return res.status(500).json({ error: 'corpus search failed' });
  }

  // ── Setup SSE ──
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  if (typeof res.flushHeaders === 'function') res.flushHeaders();

  // ── Cas 1 : aucun match ──
  if (!searchResult.results.length) {
    sseWrite(res, 'nomatch', {
      keyTokens: searchResult.keyTokens,
      totalChunks: searchResult.totalChunks,
      rewrite: rewrite?.keywords || null,
      message: 'Aucun extrait pertinent dans le corpus indexé. Fallback Daat IA recommandé.',
    });
    sseWrite(res, 'done', { usage: { input_tokens: 0, output_tokens: 0 }, cost_eur: 0 });
    return res.end();
  }

  // ── Envoie le résultat de recherche tout de suite (feedback rapide) ──
  sseWrite(res, 'search', {
    results: searchResult.results,
    keyTokens: searchResult.keyTokens,
    totalChunks: searchResult.totalChunks,
    topScore: searchResult.results[0].score,
    confidence: searchResult.results[0].score >= SCORE_THRESHOLD ? 'high' : 'medium',
    rewrite: rewrite?.keywords || null,
  });

  // ── Mode brut (body.raw) : renvoie les extraits du corpus SANS reformulation
  // IA — zéro coût, zéro modèle. La base doit être consultable telle quelle.
  if (body?.raw === true || body?.raw === '1' || body?.raw === 1) {
    sseWrite(res, 'done', { usage: { input_tokens: 0, output_tokens: 0 }, cost_eur: 0, raw: true });
    return res.end();
  }

  // ── Cas 2 : match → cache d'abord, sinon Haiku reformule ──
  const top = searchResult.results[0];
  const others = searchResult.results.slice(1);

  // Cache des reformulations : même question déjà répondue → 0 token LLM.
  // Lookup APRÈS le match BM25 → mêmes garde-fous que la génération d'origine.
  const cacheKey = corpusCacheKey(question, { section, lang });
  try {
    const cached = await kv.get(cacheKey);
    if (cached && typeof cached === 'object' && typeof cached.text === 'string' && cached.text.length > 50) {
      const CHUNK = 48;
      for (let i = 0; i < cached.text.length; i += CHUNK) {
        sseWrite(res, 'delta', { text: cached.text.slice(i, i + CHUNK) });
      }
      sseWrite(res, 'done', {
        usage: { input_tokens: 0, output_tokens: 0 },
        cost_eur: 0,
        cached: true,
        model: 'cache',
      });
      console.log(`[chat-corpus] cache HIT: siman-${top.siman} "${question.slice(0, 40)}" ($0)`);
      return res.end();
    }
  } catch (err) {
    console.error('[chat-corpus] cache read error (continue Haiku):', err?.message || err);
  }

  const systemPrompt = buildSystemPrompt(lang, section, top.siman);
  const userMsg = buildUserMessage(question, top, others);

  let inputTokens = 0;
  let outputTokens = 0;
  let stopReason = null;
  let answerText = '';

  try {
    const stream = client.messages.stream({
      model: HAIKU.id,
      max_tokens: MAX_OUTPUT_TOKENS,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMsg }],
    });

    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta?.type === 'text_delta') {
        const text = event.delta.text || '';
        if (text) {
          answerText += text;
          sseWrite(res, 'delta', { text });
        }
      } else if (event.type === 'message_start' && event.message?.usage) {
        inputTokens = event.message.usage.input_tokens || 0;
      } else if (event.type === 'message_delta' && event.usage) {
        outputTokens = event.usage.output_tokens || outputTokens;
      }
    }

    const final = await stream.finalMessage();
    if (final?.usage) {
      inputTokens = final.usage.input_tokens || inputTokens;
      outputTokens = final.usage.output_tokens || outputTokens;
    }
    stopReason = final?.stop_reason || null;
    if (stopReason === 'max_tokens') {
      console.warn(`[chat-corpus] response TRUNCATED (hit max_tokens=${MAX_OUTPUT_TOKENS}) siman-${top.siman}`);
      sseWrite(res, 'delta', { text: '\n\n_(Réponse tronquée par la limite de longueur — précise ta question pour la suite du raisonnement.)_' });
    }
  } catch (err) {
    console.error('[chat-corpus] Haiku stream error:', err);
    sseWrite(res, 'error', { message: err?.message || 'Haiku error' });
    sseWrite(res, 'done', { usage: { input_tokens: inputTokens, output_tokens: outputTokens }, cost_eur: 0 });
    return res.end();
  }

  const costEur = (inputTokens * HAIKU.in + outputTokens * HAIKU.out) / 1000;
  sseWrite(res, 'done', {
    usage: { input_tokens: inputTokens, output_tokens: outputTokens },
    cost_eur: costEur,
    stop_reason: stopReason,
    model: HAIKU.id,
  });

  // Mise en cache : uniquement les réponses complètes et saines.
  // IMPORTANT serverless : write AVANT res.end() (pas de fire-and-forget).
  if (stopReason !== 'max_tokens' && answerText.length > 80) {
    try {
      await kv.set(cacheKey, { text: answerText, siman: top.siman }, { ex: CORPUS_CACHE_TTL });
    } catch (err) {
      console.error('[chat-corpus] cache write error:', err?.message || err);
    }
  }
  return res.end();
}
