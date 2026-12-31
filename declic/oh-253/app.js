/**
 * DAAT : le déclic — application unifiée (débutants et avancés · FR / EN / HE)
 * Ora'h Haïm, Siman 253, Séif 1 (או״ח רנ״ג, א׳ · Chéhiya)
 * Servie par daattorah.com à /declic/oh-253/ (pilote hors index, relecture rabbinique en attente).
 * Origine : « DAAT V5 » (Antigravity, 31 décembre 2026), issue des V3 et V4 (Codex) et du pilote
 * de ce dépôt (commit 724d8d040), versée ici pour que toutes les IA travaillent sur une seule base.
 * Sauvegarde locale : daat.declic.253.1 (ce navigateur seulement).
 */
(function initDaatDeclic() {
  const STORAGE_KEY = "daat.declic.253.1";
  const BASE = "/declic/oh-253/";
  /* Outil d'éditeur (essai de voix) : hors de la vue élève, ouvert seulement par ?studio dans l'adresse */
  const STUDIO = new URLSearchParams(location.search).has("studio");
  const D = window.DAAT_253;
  const S = window.DAAT_SCHEMAS;

  const PATHS = [
    ["cas", "eclaire", "lab", "defi", "bilan"],
    ["cas", "m0", "m1", "m2", "lab", "defi", "dire", "bilan"],
    ["cas", "m0", "m1", "m2", "lab", "feu", "avis", "defi", "dire", "bilan"],
    ["cas", "m0", "m1", "m2", "lab", "feu", "avis", "contraste", "sefer", "defi", "reconstruire", "dire", "bilan"]
  ];
  const TIMES = [3, 7, 15, 30];

  /* Nom du pilote, titre d'onglet, retour vers la page du siman et pied de page (trois langues) */
  const SITE = {
    fr: {
      prefix: "DAAT : ", brand: "le déclic",
      docTitle: "DAAT : le déclic — Siman 253 (רנ״ג · Chéhiya) | daattorah.com",
      back: "← Siman 253 (רנ״ג) : les 4 niveaux", url: "/oh/253/",
      foot: "DAAT : le déclic · Ora’h Haïm, siman 253 (רנ״ג), séif 1 · Sefaria, domaine public (Lemberg 1893 ; Michna Beroura)",
      noPsak: "Aucun avis halakhique pratique", min: "min", progress: "Progression",
      close: "Fermer", langGroup: "Langue", modeGroup: "Mode d’étude", bigger: "Agrandir l’hébreu",
      storage: "Stockage local indisponible : la progression reste active dans cet onglet."
    },
    en: {
      prefix: "DAAT: ", brand: "The Click",
      docTitle: "DAAT: The Click — Siman 253 (רנ״ג · Shehiyah) | daattorah.com",
      back: "← Siman 253 (רנ״ג): the 4 levels", url: "/oh/253/en",
      foot: "DAAT: The Click · Orach Chayim, Siman 253 (רנ״ג), Seif 1 · Sefaria, Public Domain (Lemberg 1893; Mishnah Berurah)",
      noPsak: "No practical halakhic ruling", min: "min", progress: "Progress",
      close: "Close", langGroup: "Language", modeGroup: "Study mode", bigger: "Enlarge the Hebrew",
      storage: "Local storage unavailable: your progress stays active in this tab only."
    },
    he: {
      prefix: "דעת: ", brand: "הקליק",
      docTitle: "דעת: הקליק — סימן רנ״ג (שהייה) | daattorah.com",
      back: "→ סימן רנ״ג: ארבע רמות הלימוד", url: "/oh/253/he",
      foot: "דעת: הקליק · אורח חיים, סימן רנ״ג, סעיף א׳ · ספריא, נחלת הכלל (למברג 1893; משנה ברורה)",
      noPsak: "אין כאן פסק הלכה למעשה", min: "דק׳", progress: "התקדמות",
      close: "סגירה", langGroup: "שפה", modeGroup: "מצב לימוד", bigger: "הגדלת העברית",
      storage: "האחסון המקומי אינו זמין: ההתקדמות נשמרת בלשונית זו בלבד."
    }
  };

  const I18N = {
    fr: {
      dir: "ltr",
      subBrand: "Hilkhot Chabbat · Ora’h Haïm 253:1 (רנ״ג)",
      pending: "Pilote · Relecture rabbinique en attente",
      navSefer: "Séfer & Schémas",
      navPlata: "Plata & Rav",
      navPassport: "Passeport",
      heroKicker: "Hilkhot Chabbat · Siman 253 (רנ״ג) · Séif 1",
      heroTitle: "Deux marmites.<br><em>Un mot change tout.</em>",
      heroLead: "Vendredi avant Chabbat. Sur la kira (כירה), deux plats sont pourtant déjà entièrement cuits. Pourquoi le Choulhan Aroukh les distingue-t-il — et comment arriver à le lire toi-même dans le texte ?",
      introListen: "Écouter l’introduction (21 s)",
      introVoiceNote: "Narration d’étude · non décisionnelle",
      heroCaption: "La kira (כירה) : foyer à deux emplacements au-dessus des braises",
      resumeTitle: "Séance en cours",
      resumeBtn: "Reprendre exactement ici →",
      profileHeading: "1. Choisis ton point de départ (modifiable à tout moment)",
      profiles: {
        debutant: {
          title: "Débuter pas à pas",
          desc: "Voyelles (nikoud) affichées sur les mots, abréviations décodées au toucher, indices gradués sans blocage."
        },
        avance: {
          title: "Avancer dans le texte",
          desc: "Texte nu de l’édition Lemberg 1893, gloses (פי׳) et Rema (הגה) typographiées, Svara de la Michna Beroura, séfer complet continu."
        }
      },
      timeHeading: "2. Combien de temps as-tu aujourd’hui ?",
      lengths: [
        ["L’essentiel éclair", "La phrase entière en 1 écran, le laboratoire des 2 marmites et 1 phrase inédite."],
        ["Lecture guidée", "Les 3 mouvements de la phrase, le laboratoire, le défi inédit et ta transmission."],
        ["Deux opinions & Courants", "Ajoute גרופה וקטומה, le débat סתם / וי״א (Ben Drousaï), le Rema et la Michna Beroura."],
        ["Séfer complet & Havrouta", "Ajoute la Havrouta de contraste, les 7 mouvements intégraux de OH 253:1 (רנ״ג) et ta démonstration."]
      ],
      startBtn: "Commencer la séance →",
      adaptBtn: "Continuer avec ce format →",
      restartZero: "Recommencer à zéro",
      backHome: "← Accueil",
      backStep: "← Étape précédente",
      nextStep: "Continuer →",
      continueReview: "Continuer (marquer à revoir) →",
      finishBtn: "Voir mon bilan →",
      stepNames: {
        cas: "Le cas",
        eclaire: "La ligne clé",
        m0: "1. Le geste",
        m1: "2. La condition",
        m2: "3. La raison",
        lab: "Laboratoire",
        feu: "Les braises",
        avis: "Deux opinions & Rema",
        contraste: "Havrouta de contraste",
        sefer: "Séfer complet",
        defi: "Phrase inédite",
        reconstruire: "Démonstration",
        dire: "Transmettre",
        bilan: "Bilan & Table de Chabbat"
      },
      sourceBadge: "Texte source · Sefaria, OH 253:1 (רנ״ג) · Lemberg 1893, domaine public",
      pedagogyBadge: "Brouillon pédagogique · Relecture Rav en attente",
      aiGuard: "Règle d’or DAAT : l’IA et ce pilote n’énoncent jamais de psak (décision halakhique pratique). Ils éclairent la structure des sources et préparent ta question à un Rav."
    },
    en: {
      dir: "ltr",
      subBrand: "Hilkhot Shabbat · Orach Chayim 253:1 (רנ״ג)",
      pending: "Pilot · Rabbinic review pending",
      navSefer: "Sefer & Diagrams",
      navPlata: "Plata & Rabbi",
      navPassport: "Passport",
      heroKicker: "Hilkhot Shabbat · Siman 253 (רנ״ג) · Seif 1",
      heroTitle: "Two pots.<br><em>One phrase changes everything.</em>",
      heroLead: "Friday before Shabbat. On the kirah (כירה), both dishes are already 100% cooked. Why does the Shulchan Aruch separate them — and how can you read it directly inside the Hebrew source?",
      introListen: "Listen to the French intro (21 s)",
      introVoiceNote: "Study narration · non-decisional",
      heroCaption: "The kirah (כירה): a two-pot stove over coals",
      resumeTitle: "Session in progress",
      resumeBtn: "Resume right here →",
      profileHeading: "1. Choose your starting mode (switchable anytime)",
      profiles: {
        debutant: {
          title: "Step-by-step Beginner",
          desc: "Inline vowels (nikud), tap-to-expand abbreviations (ראשי תיבות), graduated hints with zero dead-end locks."
        },
        avance: {
          title: "Advancing in the Sefer",
          desc: "Unvocalized Lemberg 1893 edition text, distinct (פי׳) & Rema (הגה) glosses, Mishnah Berurah Svara, continuous full-seif reader."
        }
      },
      timeHeading: "2. How much time do you have today?",
      lengths: [
        ["Quick Click", "The complete core sentence on 1 screen, the 2-pot lab, and 1 unseen transfer phrase."],
        ["Guided Reading", "3 sentence movements, interactive lab, unseen phrase challenge, and teaching synthesis."],
        ["Two Opinions & Traditions", "Adds גרופה וקטומה, סתם vs וי״א (Ben Drusai), Rema’s gloss, and Mishnah Berurah."],
        ["Full Sefer & Chavruta", "Adds Contrast Chavruta, all 7 movements of OH 253:1 (רנ״ג) verbatim, and full reconstruction."]
      ],
      startBtn: "Start session →",
      adaptBtn: "Continue with this setup →",
      restartZero: "Reset session",
      backHome: "← Home",
      backStep: "← Previous",
      nextStep: "Continue →",
      continueReview: "Continue (mark for review) →",
      finishBtn: "View my summary →",
      stepNames: {
        cas: "The Case",
        eclaire: "Core Line",
        m0: "1. The Action",
        m1: "2. The Condition",
        m2: "3. The Reason",
        lab: "Stove Lab",
        feu: "The Coals",
        avis: "Two Views & Rema",
        contraste: "Contrast Chavruta",
        sefer: "Full Sefer",
        defi: "Unseen Phrase",
        reconstruire: "Reconstruction",
        dire: "Teach It",
        bilan: "Summary & Shabbat Card"
      },
      sourceBadge: "Primary source · Sefaria, OH 253:1 (רנ״ג) · Lemberg 1893, Public Domain",
      pedagogyBadge: "Pedagogical draft · Rabbinic review pending",
      aiGuard: "DAAT Golden Rule: AI and this pilot never issue practical halachic rulings (psak). They clarify source structure and help prepare your question for a Rabbi."
    },
    he: {
      dir: "rtl",
      subBrand: "הלכות שבת · אורח חיים רנ״ג, א׳",
      pending: "פיילוט · ממתין להגהה רבנית",
      navSefer: "הסעיף ותרשימים",
      navPlata: "פלטה ושאלת רב",
      navPassport: "דרכון לימוד",
      heroKicker: "הלכות שבת · סימן רנ״ג · סעיף א׳",
      heroTitle: "שתי קדירות.<br><em>ביטוי אחד משנה הכול.</em>",
      heroLead: "ערב שבת. על הכירה עומדות שתי קדירות שמבושלות כל צורכן. מדוע השולחן ערוך מבחין ביניהן — ואיך קוראים ומבינים את מהלך הסעיף מתוך הלשון עצמה?",
      introListen: "האזנה לפתיח (בצרפתית, 21 ש׳)",
      introVoiceNote: "קריינות לימודית · אינה פסק הלכה",
      heroCaption: "הכירה: מקום שפיתת שתי קדירות מעל הגחלים",
      resumeTitle: "לימוד פעיל שמור",
      resumeBtn: "המשך בדיוק מכאן ←",
      profileHeading: "1. בחר מסלול לימוד (ניתן להחלפה בכל רגע)",
      profiles: {
        debutant: {
          title: "צעד אחר צעד (מתחילים)",
          desc: "ניקוד גלוי על המילים, פתיחת ראשי תיבות בלחיצה ורמזים מדורגים ללא נעילה."
        },
        avance: {
          title: "מתקדמים בלשון הספר",
          desc: "לשון מהדורת למברג 1893 ללא ניקוד, הבחנה בין (פי׳) להגהת הרמ״א, סברת המשנה ברורה וקריאה רציפה של כל הסעיף."
        }
      },
      timeHeading: "2. כמה זמן עומד לרשותך היום?",
      lengths: [
        ["העיקר בקצרה", "המשפט השלם במסך אחד, מעבדת הכירה ומשפט חדש לבדיקה עצמית."],
        ["קריאה מודרכת", "שלושת חלקי המשפט, מעבדה, משפט חדש וסיכום במילים שלך."],
        ["שתי הדעות והרמ״א", "כולל גרופה וקטומה, מחלוקת סתם ויש אומרים (בן דרוסאי), הרמ״א והמשנה ברורה."],
        ["הסעיף המלא וחברותא", "כולל חברותא של ניגוד, שבעת חלקי הסעיף המלא ושחזור המהלך."]
      ],
      startBtn: "התחל לימוד ←",
      adaptBtn: "המשך במתכונת זו ←",
      restartZero: "התחל מחדש",
      backHome: "→ דף הבית",
      backStep: "→ הקודם",
      nextStep: "המשך ←",
      continueReview: "המשך (סמן לחזרה) ←",
      finishBtn: "לסיכום הלימוד ←",
      stepNames: {
        cas: "המקרה",
        eclaire: "משפט המפתח",
        m0: "1. הפעולה",
        m1: "2. התנאי",
        m2: "3. הטעם",
        lab: "מעבדת הכירה",
        feu: "מצבי הגחלים",
        avis: "שתי הדעות והרמ״א",
        contraste: "חברותא של ניגוד",
        sefer: "הסעיף המלא",
        defi: "משפט חדש",
        reconstruire: "שחזור המהלך",
        dire: "להסביר לאחרים",
        bilan: "סיכום וכרטיס לשולחן שבת"
      },
      sourceBadge: "טקסט מקור · ספריא או״ח רנ״ג א׳ (למברג 1893, נחלת הכלל)",
      pedagogyBadge: "טיוטה פדגוגית · ממתין להגהה רבנית",
      aiGuard: "כלל יסוד ב-DAAT: הבינה המלאכותית והפיילוט אינם פוסקים הלכה למעשה. הם מבארים את מבנה המקורות ומסייעים להכין שאלה מסודרת לרב."
    }
  };

  /* État persistant */
  const urlLang = new URLSearchParams(location.search).get("lang");
  const defaultSession = () => ({
    pos: 0,
    initial: null,
    selectedWord: 0,
    decodedAbbr: null,
    fire: 0,
    dish: 0,
    eclaireFound: false,
    eclairePick: null,
    answers: {},
    firstTry: {},
    miss: {},
    bypassed: {},
    hintLevel: 0,
    reveal: false,
    attempt: "",
    rating: null,
    contrastIdx: 0,
    contrastDraftA: "",
    contrastDraftB: "",
    relanceA: false,
    relanceB: false,
    svaraOpen: false,
    proof: "",
    teach: "",
    selfEval: null,
    havroutaMode: 0,
    thoughts: {},
    done: false
  });

  let st = {
    lang: ["fr", "en", "he"].includes(urlLang) ? urlLang : "fr",
    large: false,
    home: true,
    active: false,
    profile: "debutant", // debutant | avance
    nikud: true,
    phonetic: true,
    nuMode: false,
    length: 1, // 0=3m, 1=7m, 2=15m, 3=30m
    known: [],
    records: [],
    cards: {},
    weekDue: null,
    weekOpen: false,
    weekWrite: "",
    weekAnswer: null,
    weekNote: "",
    personalNote: "",
    ravVars: { moment: 0, appliance: 0, food: 0, tradition: 0 },
    ravDraft: "",
    ...defaultSession()
  };

  let storageWarn = false;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    Object.assign(st, saved);
    if (urlLang && ["fr", "en", "he"].includes(urlLang)) st.lang = urlLang;
  } catch {
    storageWarn = true;
  }

  let rec = null, voiceBlobUrl = "";
  const studioTakes = [null, null];
  let studioMic = null;

  const $ = (q, root = document) => root.querySelector(q);
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch {
      storageWarn = true;
    }
  }

  function announce(msg) {
    const live = $("#live-region");
    if (!live || !msg) return;
    live.textContent = "";
    setTimeout(() => { live.textContent = msg; }, 60);
  }

  /* Texte selon la langue de la page (français, anglais, hébreu) */
  const T = (fr, en, he) => (st.lang === "he" ? he : st.lang === "en" ? en : fr);

  /* Translittérations et rôles : data-253.js les donne à la française ; forme anglaise pour la page anglaise.
     En hébreu, ni l'une ni l'autre ne s'affiche. */
  const PRON_EN = {
    "assour": "asur", "liten": "liten", "aléha": "aleha", "tavchil": "tavshil", "mibéod yom": "mibe’od yom",
    "lehachhoto": "lehashhoto", "éla": "ela", "im ken": "im ken", "nitbachel": "nitbashel", "kol tsorko": "kol tzorko",
    "véhou": "vehu", "mitstamek": "mitztamek", "pérouch : holekh vé’hasser": "perush: holekh ve-chaser", "véra lo": "vera lo",
    "déléka": "deleka", "lemé’hach": "lemechash", "chéma": "shema", "yé’haté": "yechateh", "éla im ken": "ela im ken",
    "pérouch": "perush", "véyech omrim": "veyesh omrim", "chéhaya": "shehayah", "moutar": "mutar", "afilou": "afilu",
    "al yédé": "al yedei", "hagaha (Rema)": "hagahah (Rema)", "séïf katan": "se’if katan",
    "sevira léh / lehou": "sevira leh / lehu", "maakhal Ben Drousaï": "ma’achal Ben Drusai"
  };
  const ROLE_EN = {
    "statut": "status", "geste": "act", "lieu": "place", "objet": "object", "moment": "time", "intention": "purpose",
    "pivot": "pivot", "cuisson": "cooking", "liaison": "link", "effet": "effect", "note du livre": "printed note",
    "clé": "key", "raison": "reason", "crainte": "concern", "geste redouté": "feared act"
  };
  const pronOf = (p) => (st.lang === "en" ? PRON_EN[p] || p : p);
  const roleOf = (r) => (st.lang === "en" ? ROLE_EN[r] || r : r);
  const srcLabel = (s) => String(s ?? "").replace(/Michna Beroura/g, T("Michna Beroura", "Mishnah Berurah", "משנה ברורה"));

  /* Les quatre variables de la question au Rav (trois langues) : l'état garde l'indice, pas le texte */
  const RAV_OPTS = {
    moment: [
      { fr: "Chéhiya : posé avant Chabbat (siman 253 (רנ״ג), séif 1)", en: "Shehiyah: placed before Shabbat (Siman 253 (רנ״ג), Seif 1)", he: "שהייה: הונח לפני שבת (סימן רנ״ג, סעיף א׳)" },
      { fr: "Hazara : remis pendant Chabbat (siman 253 (רנ״ג), séif 2)", en: "Chazara: returned on Shabbat (Siman 253 (רנ״ג), Seif 2)", he: "חזרה: הוחזר בשבת (סימן רנ״ג, סעיף ב׳)" },
      { fr: "Placement initial pendant Chabbat (cf. siman 253 (רנ״ג), séif 5)", en: "Initial placement on Shabbat (cf. Siman 253 (רנ״ג), Seif 5)", he: "הנחה לכתחילה בשבת (השווה סימן רנ״ג, סעיף ה׳)" },
      { fr: "Hatmana : envelopper ou isoler la marmite (siman 257 (רנ״ז))", en: "Hatmanah: wrapping or insulating the pot (Siman 257 (רנ״ז))", he: "הטמנה: עטיפת הקדירה (סימן רנ״ז)" }
    ],
    appliance: [
      { fr: "Plata électrique dédiée sans thermostat", en: "Dedicated electric hot plate (plata) with no thermostat", he: "פלטה חשמלית ייעודית ללא תרמוסטט" },
      { fr: "Plaque électrique / induction avec niveaux de chauffe", en: "Electric / induction hob with heat settings", he: "כיריים חשמליות / אינדוקציה עם דרגות חום" },
      { fr: "Feu gaz recouvert d’un blech métallique", en: "Gas flame covered with a metal blech", he: "להבת גז מכוסה בטס מתכת (בלעך)" },
      { fr: "Mijoteuse électrique / Crock-Pot ou four", en: "Electric slow cooker / Crock-Pot or oven", he: "סיר לבישול איטי או תנור" }
    ],
    food: [
      { fr: "Entièrement cuit · liquide / en sauce", en: "Fully cooked · liquid / in sauce", he: "מבושל לגמרי · נוזלי / ברוטב" },
      { fr: "Entièrement cuit · sec", en: "Fully cooked · dry", he: "מבושל לגמרי · יבש" },
      { fr: "Partiellement cuit (environ moitié / tiers)", en: "Partially cooked (about half / a third)", he: "מבושל חלקית (כחצי / כשליש)" },
      { fr: "Totalement cru (posé pour le lendemain)", en: "Completely raw (placed for the next day)", he: "חי לגמרי (הונח לצורך מחר)" }
    ],
    tradition: [
      { fr: "Séfarade", en: "Sephardic", he: "ספרדי" },
      { fr: "Ashkénaze", en: "Ashkenazi", he: "אשכנזי" },
      { fr: "Habad", en: "Chabad", he: "חב״ד" },
      { fr: "Autre / je ne sais pas encore", en: "Other / I don’t know yet", he: "אחר / עדיין איני יודע" }
    ]
  };

  /* Isolation BiDi propre + typographie française */
  const HE_RUN = /[֐-׿](?:[֐-׿\s…(),.:;–—׳״-]*[֐-׿׳״])?/g;
  function rich(text) {
    let str = String(text ?? "");
    if (st.lang === "he") return esc(str);
    if (st.lang === "fr") {
      str = str.replace(/« /g, "«\u00A0").replace(/ ([»:;?!])/g, "\u00A0$1");
    }
    let out = "", last = 0;
    for (const m of str.matchAll(HE_RUN)) {
      out += `${esc(str.slice(last, m.index))}<bdi lang="he" dir="rtl">${esc(m[0])}</bdi>`;
      last = m.index + m[0].length;
    }
    return out + esc(str.slice(last));
  }

  /* Filet de sécurité : tout hébreu rendu hors d'un élément lang="he" (titres, étiquettes, boutons passés
     par esc() et non par rich()) reçoit lang="he" dir="rtl", pour les lecteurs d'écran et le sens d'affichage.
     Les attributs (placeholder, title) et le contenu des <textarea>/<option> ne peuvent pas être balisés. */
  function markHebrew(root) {
    if (!root || st.lang === "he") return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const todo = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!/[\u05d0-\u05ea]/.test(n.nodeValue)) continue;
      const p = n.parentElement;
      if (!p || p.closest("textarea, option, script, style")) continue;
      if (p.closest("[lang]")?.getAttribute("lang") === "he") continue;
      todo.push(n);
    }
    for (const n of todo) {
      const p = n.parentElement;
      const svg = p.namespaceURI === "http://www.w3.org/2000/svg";
      /* <title> et <desc> d'un schéma n'admettent que du texte : rien à baliser */
      if (p.namespaceURI !== "http://www.w3.org/1999/xhtml" && !(svg && /^(text|tspan|textPath)$/.test(p.localName))) continue;
      const text = n.nodeValue;
      if (svg && !/[A-Za-zÀ-ÿ]/.test(text) && p.childNodes.length === 1) {
        p.setAttribute("lang", "he");
        continue;
      }
      const frag = document.createDocumentFragment();
      let last = 0;
      for (const m of text.matchAll(HE_RUN)) {
        if (m.index > last) frag.append(text.slice(last, m.index));
        const b = svg ? document.createElementNS("http://www.w3.org/2000/svg", "tspan") : document.createElement("bdi");
        b.setAttribute("lang", "he");
        if (!svg) b.dir = "rtl";
        b.textContent = m[0];
        frag.append(b);
        last = m.index + m[0].length;
      }
      if (last < text.length) frag.append(text.slice(last));
      /* Dans un conteneur flex ou grille (les boutons), garder le texte en un seul bloc */
      if (!svg && /flex|grid/.test(getComputedStyle(p).display)) {
        const one = document.createElement("span");
        one.append(frag);
        n.replaceWith(one);
      } else {
        n.replaceWith(frag);
      }
    }
  }

  /* Rendu d'un extrait hébreu avec distinction (פי׳ …), הגה … et boutons d'abréviations cliquables */
  const ABBR_KEYS = Object.keys(D.abbrevs).sort((a, b) => b.length - a.length);
  function decorateAbbrevs(escapedChunk) {
    let res = escapedChunk;
    for (const k of ABBR_KEYS) {
      const ek = esc(k);
      res = res.replace(
        new RegExp(`(^|[\\s(«—-])(${ek.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?=$|[\\s).,;:»—-])`, "g"),
        `$1<button type="button" class="abbr-btn" data-act="abbr:${ek}" title="${T("Décoder l’abréviation", "Decode the abbreviation", "פענוח ראשי התיבות")} ${ek}">${ek}</button>`
      );
    }
    return res;
  }

  function heBlock(rawHtmlOrText) {
    /* On autorise uniquement <small>...</small> et <mark>...</mark> provenant de notre corpus vérifié */
    let safe = esc(rawHtmlOrText)
      .replace(/&lt;small&gt;\(פי׳([^&]*?)\)&lt;\/small&gt;/g, (_, inner) => `<small class="he-glose">(פי׳${inner})</small>`)
      .replace(/\(פי׳([^)]*)\)/g, (_, inner) => `<small class="he-glose">(פי׳${inner})</small>`)
      .replace(/&lt;small&gt;הגה([\s\S]*?)&lt;\/small&gt;/g, (_, inner) => `<small class="he-rema">הגה${inner}</small>`)
      .replace(/&lt;small&gt;([\s\S]*?)&lt;\/small&gt;/g, (_, inner) => `<small class="he-glose">${inner}</small>`)
      .replace(/&lt;mark&gt;([\s\S]*?)&lt;\/mark&gt;/g, (_, inner) => `<mark>${inner}</mark>`);
    /* Décorer les abréviations hors balises HTML */
    safe = safe
      .split(/(<[^>]+>)/g)
      .map((part) => (part.startsWith("<") ? part : decorateAbbrevs(part)))
      .join("");
    return `<div class="he-block" lang="he" dir="rtl">${safe}</div>`;
  }

  function renderAbbrBanner() {
    if (!st.decodedAbbr || !D.abbrevs[st.decodedAbbr]) return "";
    const a = D.abbrevs[st.decodedAbbr];
    const L = st.lang;
    return `
      <div class="inspector-box" role="status">
        <div class="row-wrap" style="justify-content:space-between">
          <div>
            <span class="layer-tag tag-pedagogy">${T("ראשי תיבות · Abréviation décodée", "ראשי תיבות · Abbreviation decoded", "פענוח ראשי תיבות")}</span>
            <div><strong lang="he" dir="rtl" style="font-family:var(--hebrew);font-size:20px">${esc(st.decodedAbbr)} = ${esc(a.full)}</strong>${L !== "he" ? ` <small>(${esc(pronOf(a.pron))})</small>` : ""}</div>
            <div>${rich(a[L] || a.fr)}</div>
          </div>
          <button type="button" class="btn btn-sm btn-ghost" data-act="closeAbbr" aria-label="${esc(SITE[L].close)}">✕</button>
        </div>
      </div>`;
  }

  function path() {
    return PATHS[st.length] || PATHS[1];
  }
  function currentStep() {
    const p = path();
    if (st.pos >= p.length) st.pos = p.length - 1;
    if (st.pos < 0) st.pos = 0;
    return p[st.pos];
  }

  /* Questions de vérification adaptées au profil (jamais punitives : déblocage doux après essai) */
  function getQuizzes() {
    const L = st.lang;
    const isAdv = st.profile === "avance";
    return {
      lab: {
        q: {
          fr: "Dans la 1re opinion (sur braises découvertes), quelle expression fait réapparaître la crainte d’attiser sur un plat pourtant déjà cuit ?",
          en: "In the 1st opinion (over exposed coals), which phrase revives the stoking concern even for a fully cooked dish?",
          he: "לדעה הראשונה (על גחלים גלויות), איזה ביטוי מחזיר את החשש שמא יחתה גם בתבשיל שמבושל כל צרכו?"
        }[L],
        opts: ["נתבשל כל צרכו", "מצטמק ורע לו", "מצטמק ויפה לו"],
        right: 2,
        fb: [
          {
            fr: "« נתבשל כל צרכו » est commun aux deux marmites ! Regarde ce que la réduction produit ensuite.",
            en: "“נתבשל כל צרכו” applies to both pots! Look at what reduction does next.",
            he: "«נתבשל כל צרכו» משותף לשתי הקדירות! בדוק מה עושה המשך הצמצום."
          }[L],
          {
            fr: "« ורע לו » signifie que réduire lui nuit : là, on n’a aucune envie d’attiser. Cherche l’effet inverse.",
            en: "“ורע לו” means reduction harms it: nobody wants to stoke there. Pick the opposite effect.",
            he: "«ורע לו» פירושו שהצמצום מזיק לו — שם אין חשש שיחתה. חפש את המקרה ההפוך."
          }[L],
          {
            fr: "Exact : « מצטמק ויפה לו » (réduire le bonifie). Comme plus de chaleur améliore encore le plat, la 1re opinion craint le réflexe d’attiser.",
            en: "Exact: “מצטמק ויפה לו” (reduction improves it). Because extra heat still benefits the dish, the 1st opinion fears stoking.",
            he: "מדויק: «מצטמק ויפה לו» — כיוון שהחום הנוסף משביח את התבשיל, הדעה הראשונה חוששת שמא יחתה."
          }[L]
        ]
      },
      feu: {
        q: {
          fr: "Quelle expression du séif désigne des braises restées dans le foyer mais recouvertes de cendre pour diminuer leur chaleur ?",
          en: "Which term in the seif describes coals left inside the stove but covered with ash to lower their heat?",
          he: "איזו לשון בסעיף מתארת גחלים שנשארו בכירה אך כוסו באפר למעט חומן?"
        }[L],
        opts: ["גרף (שהוציא ממנה כל הגחלים)", "קטם (שכסה הגחלים באפר)", "הוסקה בגפת או בעצים"],
        right: 1,
        fb: [
          { fr: "« גרף » signifie retirer toutes les braises hors du foyer.", en: "“גרף” means removing all coals from the stove.", he: "«גרף» פירושו שהוציא ממנה את כל הגחלים." }[L],
          { fr: "Exact : « קטם » = recouvrir les braises de cendre pour diminuer leur chaleur (« או » : l’un OU l’autre suffit dans le séif).", en: "Exact: “קטם” = covering the coals with ash to reduce their heat (“או”: either one suffices in the seif).", he: "נכון מאוד: «קטם» — שכיסה את הגחלים באפר למעט חומם." }[L],
          { fr: "Cela décrit le combustible initial (marc d’olives ou bois), avant toute action sur les braises.", en: "That describes the initial fuel (olive pomace or wood), before acting on the coals.", he: "זהו תיאור חומר ההסקה ההתחלתי (גפת או עצים)." }[L]
        ]
      },
      avis: isAdv
        ? {
            q: {
              fr: "Selon la Michna Beroura (ס״ק ל״ז), pourquoi la 2e opinion (וי״א) ne craint-elle plus שמא יחתה dès le stade de מאכל בן דרוסאי, même sur braises découvertes ?",
              en: "According to the Mishnah Berurah (ס״ק ל״ז), why does the 2nd opinion (וי״א) no longer fear שמא יחתה once a dish reaches מאכל בן דרוסאי, even over exposed coals?",
              he: "לפי המשנה ברורה (ס״ק ל״ז), מדוע לדעה השנייה (וי״א) שוב אין חוששים שמא יחתה משהגיע למאכל בן דרוסאי?"
            }[L],
            opts: {
              fr: [
                "Parce que le foyer s’éteint toujours tout seul avant la nuit.",
                "Parce que le plat est déjà consommable en cas de besoin pressant (ע״י הדחק) : « pourquoi attiserait-il pour rien (למה יחתה בחנם) ? »",
                "Parce que Ben Drousaï signifie que le plat est totalement cru."
              ],
              en: [
                "Because the stove always goes out on its own before nightfall.",
                "Because the dish is already edible in a pinch (ע״י הדחק): “why would he stoke for nothing (למה יחתה בחנם)?”",
                "Because Ben Drusai means the dish is completely raw."
              ],
              he: [
                "משום שהאש בכירה כבה מאליה לפני הלילה.",
                "משום שכבר ראוי לאכילה על ידי הדחק — «דכיון שראוי לאכילה למה יחתה בחנם».",
                "משום שמאכל בן דרוסאי הוא תבשיל חי לגמרי."
              ]
            }[L],
            right: 1,
            fb: [
              { fr: "Au contraire, la kira chauffée au bois ou au marc garde des braises vives.", en: "On the contrary, a wood/pomace kirah keeps live coals.", he: "להפך, כירה שהוסקה בגפת או בעצים משאירה גחלים לוחשות." }[L],
              { fr: "Exactement ! C’est la svara clé de ס״ק ל״ז : dès que le plat est mangeable ע״י הדחק, l’urgence psychologique qui pousserait à attiser tombe.", en: "Exactly! That is the key svara of ס״ק ל״ז: once edible in a pinch, the urge to stoke drops away.", he: "מדויק! זו סברת המשנה ברורה בס״ק ל״ז: משהגיע למאכל בן דרוסאי שוב אין בהילות לחתות." }[L],
              { fr: "Non : Ben Drousaï désigne la moitié ou le tiers de la cuisson — OH 254:2 (רנ״ד) ; MB ס״ק ל״ח.", en: "No: Ben Drusai is half or one-third cooked — OH 254:2 (רנ״ד); MB ס״ק ל״ח.", he: "לא — מאכל בן דרוסאי הוא חצי או שליש בישול." }[L]
            ]
          }
        : {
            q: {
              fr: "Comment s’articulent ici la 2e opinion du Choulhan Aroukh (« וי״א ») et la glose du Rema (« הגה ») ?",
              en: "How do the Shulchan Aruch’s 2nd opinion (“וי״א”) and the Rema’s gloss (“הגה”) connect here?",
              he: "כיצד מתקשרת הדעה השנייה בשולחן ערוך («וי״א») להגהת הרמ״א («הגה»)?"
            }[L],
            opts: {
              fr: [
                "« וי״א » permet dès Ben Drousaï (même sans retirer/couvrir les braises), et le Rema note l’usage de suivre cette 2e opinion.",
                "« וי״א » interdit tout plat cuit, et le Rema interdit aussi.",
                "« וי״א » ne parle que du four éteint."
              ],
              en: [
                "“וי״א” permits from Ben Drusai on (even over exposed coals), and the Rema notes the custom to follow this 2nd opinion.",
                "“וי״א” forbids every cooked dish, and the Rema agrees.",
                "“וי״א” only speaks about a cold stove."
              ],
              he: [
                "«וי״א» מתיר ממאכל בן דרוסאי ואילך (אף באינה גרופה וקטומה), והרמ״א מציין שנהגו להקל כסברא אחרונה זו.",
                "«וי״א» אוסר כל תבשיל מבושל.",
                "«וי״א» עוסק רק בכירה כבויה."
              ]
            }[L],
            right: 0,
            fb: [
              { fr: "Exact : וי״א = « Et certains disent… », et le Rema ajoute « ונהגו להקל כסברא האחרונה » (tout en laissant l’application aux appareils modernes à l’appréciation d’un Rav).", en: "Exact: וי״א introduces the 2nd opinion, and the Rema adds “ונהגו להקל כסברא האחרונה” (while modern appliances still require a Rabbi).", he: "מדויק: «וי״א» מציג את הסברא השנייה, והרמ״א מוסיף «ונהגו להקל כסברא האחרונה»." }[L],
              { fr: "Regarde le mot « מות׳ » (= מותר, permis) dans la phrase de וי״א.", en: "Look at “מות׳” (= מותר, permitted) inside the וי״א clause.", he: "שים לב למילה «מות׳» (מותר) בדברי ה«וי״א»." }[L],
              { fr: "Le texte précise explicitement : « אפי׳ הוסק בגפת ועצים ואפי׳ אינה גרופה וקטומה ».", en: "The text explicitly specifies: “אפי׳ הוסק בגפת ועצים ואפי׳ אינה גרופה וקטומה”.", he: "הכתוב מפרש: «אפי׳ הוסק בגפת ועצים ואפי׳ אינה גרופה וקטומה»." }[L]
            ]
          },
      defi: {
        q: {
          fr: "Pourquoi ce plat totalement cru (« חי שלא נתבשל כלל ») échappe-t-il à la crainte d’attiser selon la suite immédiate du séif ?",
          en: "Why is this completely raw dish (“חי שלא נתבשל כלל”) free of the stoking concern according to the very next words of the seif?",
          he: "מדוע תבשיל שהוא «חי שלא נתבשל כלל» אינו בכלל החשש שמא יחתה לפי המשך הסעיף?"
        }[L],
        opts: {
          fr: [
            "Parce qu’on ne compte pas le manger le soir : on en détourne son esprit jusqu’au lendemain (« מסיח דעתו ממנו עד למחר ») et il a toute la nuit pour cuire.",
            "Parce qu’un plat cru ne cuira jamais sur des braises.",
            "Parce que les braises ont déjà été retirées."
          ],
          en: [
            "Because one is not waiting to eat it tonight: he puts it out of mind until tomorrow (“מסיח דעתו ממנו עד למחר”) and it can cook all night.",
            "Because raw food can never cook on coals.",
            "Because the coals were already removed."
          ],
          he: [
            "משום שמסיח דעתו ממנו עד למחר, ובכל הלילה יכול להתבשל בלא חיתוי.",
            "משום שתבשיל חי אינו מתבשל לעולם על גחלים.",
            "משום שהכירה כבר גרופה."
          ]
        }[L],
        right: 0,
        fb: [
          { fr: "Exact ! C’est l’autre exception psychologique : pas d’impatience pour le repas du vendredi soir, donc pas de réflexe d’attiser.", en: "Exact! No impatience for Friday night dinner, so no temptation to stoke.", he: "בדיוק! כיוון שאינו עומד לסעודת הלילה אלא למחר, מסיח דעתו ממנו." }[L],
          { fr: "Au contraire, le séif dit : « ובכל הלילה יכול להתבשל בלא חיתוי » (il peut cuire toute la nuit sans qu’on attise).", en: "On the contrary, the seif says it can cook through the night without stoking.", he: "אדרבה, הסעיף אומר: «ובכל הלילה יכול להתבשל בלא חיתוי»." }[L],
          { fr: "Non, cette exception vaut même sur braises découvertes, comme le premier cas « מצטמק ורע לו ».", en: "No, this exception applies even over exposed coals, just like “מצטמק ורע לו”.", he: "לא — היתר זה נאמר אף בכירה שאינה גרופה וקטומה." }[L]
        ]
      },
      reconstruire: {
        q: {
          fr: "Quel verbe hébreu exprime exactement le geste redouté d’attiser les braises ?",
          en: "Which Hebrew verb specifically denotes the feared action of stoking the coals?",
          he: "איזו מילה בלשון הסעיף מבטאת את עצם פעולת החיתוי בגחלים?"
        }[L],
        opts: ["למיחש", "להשהותו", "יחתה"],
        right: 2,
        fb: [
          { fr: "« למיחש » signifie « craindre ». Quel est le geste qu’on craint ?", en: "“למיחש” means “to fear / be concerned”. What is the feared act?", he: "«למיחש» פירושו לחשוש. מהי הפעולה שממנה חוששים?" }[L],
          { fr: "« להשהותו » signifie « le laisser sur place » (chéhiya).", en: "“להשהותו” means “to leave it staying there” (shehiyah).", he: "«להשהותו» פירושו להשאירו על הכירה." }[L],
          { fr: "Bravo : « יחתה » (qu’il n’attise les braises).", en: "Well spotted: “יחתה” (that he might stoke the coals).", he: "יפה מאוד: «יחתה»." }[L]
        ]
      }
    };
  }

  function renderQuizBox(id) {
    const qz = getQuizzes()[id];
    if (!qz) return "";
    const ans = st.answers[id];
    const isRight = ans === qz.right;
    const L = st.lang;
    return `
      <div class="${ans == null ? "info-box" : isRight ? "ok-box" : "warn-box"}">
        <strong>${rich(qz.q)}</strong>
        <div class="choice-list" role="group">
          ${qz.opts
            .map(
              (o, i) => `
              <button type="button" class="choice-opt" data-act="quiz:${id}:${i}" aria-pressed="${ans === i}">
                <i>${"ABC"[i]}</i><span>${rich(o)}</span>
              </button>`
            )
            .join("")}
        </div>
        ${
          ans != null
            ? `<div role="status"><strong>${isRight ? "✓ " : "💡 "}</strong>${rich(qz.fb[ans])}</div>`
            : `<p class="note-sm">${L === "he" ? "בחר תשובה כדי לבדוק את עצמך (גם אם תהסס, לא תינעל)." : L === "en" ? "Pick an answer to check yourself (even if unsure, you won’t be locked in)." : "Choisis une réponse pour vérifier ta compréhension (même si tu hésites, tu ne seras jamais bloqué)."}</p>`
        }
      </div>`;
  }

  function stepFooter(quizId = null, isLastBeforeSummary = false) {
    const ui = I18N[st.lang];
    const ans = quizId ? st.answers[quizId] : true;
    const qz = quizId ? getQuizzes()[quizId] : null;
    const solved = !quizId || ans === qz.right || st.bypassed[quizId];
    const triedWrong = quizId && ans != null && ans !== qz.right && !st.bypassed[quizId];
    const nextAction = isLastBeforeSummary ? "finish" : "next";
    const nextLabel = isLastBeforeSummary ? ui.finishBtn : ui.nextStep;

    return `
      <div class="step-actions">
        <button type="button" class="btn btn-ghost" data-act="${st.pos === 0 ? "home" : "back"}">
          ${st.pos === 0 ? esc(ui.backHome) : esc(ui.backStep)}
        </button>
        <div class="row-wrap">
          ${
            triedWrong
              ? `<button type="button" class="btn btn-amber" data-act="bypass:${quizId}">${esc(ui.continueReview)}</button>`
              : `<button type="button" class="btn btn-primary" data-act="${nextAction}" ${!solved ? "disabled" : ""}>${esc(nextLabel)}</button>`
          }
        </div>
      </div>`;
  }

  /* ---------- ÉCRANS ---------- */

  function renderHome() {
    const ui = I18N[st.lang];
    const L = st.lang;
    const dueCards = Object.keys(st.cards).filter((k) => st.cards[k].due <= Date.now());
    const weekReady = st.weekDue && st.weekDue <= Date.now();

    return `
      <section class="hero">
        <div>
          <span class="hero-kicker">${rich(ui.heroKicker)}</span>
          <h1>${ui.heroTitle}</h1>
          <p>${rich(ui.heroLead)}</p>
          <div class="intro-audio">
            <div class="intro-audio-head">
              <strong>🔊 ${esc(ui.introListen)}</strong>
              <span>${esc(ui.introVoiceNote)}</span>
            </div>
            <audio controls preload="metadata" src="${BASE}audio/DAAT-253-Tristan-1.mp3" aria-label="${esc(ui.introListen)}"></audio>
          </div>
        </div>
        <figure class="hero-figure">
          ${S.renderHeroKiraScene(0, false, L, "hero")}
          <figcaption>${rich(ui.heroCaption)}</figcaption>
        </figure>
      </section>

      ${
        st.active
          ? `<div class="resume-banner">
              <div>
                <strong>📖 ${esc(ui.resumeTitle)} · ${TIMES[st.length]} ${SITE[L].min} · ${esc(ui.stepNames[currentStep()])}</strong><br>
                <small>${esc(ui.profiles[st.profile].title)} · ${st.pos + 1} / ${path().length}</small>
              </div>
              <div class="row-wrap">
                <button type="button" class="btn btn-primary" data-act="resume">${esc(ui.resumeBtn)}</button>
                <button type="button" class="btn btn-sm btn-ghost" data-act="restartZero">${esc(ui.restartZero)}</button>
              </div>
            </div>`
          : ""
      }

      ${
        weekReady
          ? `<div class="resume-banner" style="background:#eef8f3;border-color:#96ceb3">
              <div>
                <strong>🎯 ${L === "he" ? "אתגר יום 7 מוכן!" : L === "en" ? "Day-7 Transfer Challenge Ready!" : "Défi J+7 prêt : une nouvelle phrase du séif t’attend !"}</strong><br>
                <small>${L === "he" ? "בדוק מה נשאר לך בזיכרון שבוע אחרי הלימוד." : L === "en" ? "Test independent reading one week later." : "Vérifie ta lecture autonome une semaine après ta séance."}</small>
              </div>
              <button type="button" class="btn btn-primary" data-act="openWeek">${L === "he" ? "לפתוח אתגר יום 7" : L === "en" ? "Open Day-7 Challenge" : "Ouvrir le défi J+7 →"}</button>
            </div>`
          : ""
      }

      ${
        dueCards.length
          ? `<div class="resume-banner">
              <div><strong>🔁 ${L === "he" ? `חזרה מהירה: ${dueCards.length} כרטיסים` : L === "en" ? `Quick Review: ${dueCards.length} due` : `Révision express : ${dueCards.length} repère(s) à revoir`}</strong></div>
              <button type="button" class="btn btn-amber" data-act="openReview">${L === "he" ? "לתרגל עכשיו" : L === "en" ? "Review now" : "Réviser maintenant →"}</button>
            </div>`
          : ""
      }

      <section class="paper-card">
        <h2>${esc(ui.profileHeading)}</h2>
        <div class="profile-grid" role="group" aria-label="${esc(ui.profileHeading)}">
          ${["debutant", "avance"]
            .map(
              (p) => `
              <button type="button" class="profile-card" data-act="profile:${p}" aria-pressed="${st.profile === p}">
                <strong><span>${esc(ui.profiles[p].title)}</span><span>${st.profile === p ? "✓" : ""}</span></strong>
                <span>${esc(ui.profiles[p].desc)}</span>
              </button>`
            )
            .join("")}
        </div>

        <h2>${esc(ui.timeHeading)}</h2>
        <div class="lengths-grid" role="group" aria-label="${esc(ui.timeHeading)}">
          ${TIMES.map(
            (m, i) => `
            <button type="button" class="len-card" data-act="length:${i}" aria-pressed="${st.length === i}">
              <b>${m} ${SITE[L].min} ${st.length === i ? "✓" : ""}</b>
              <strong>${esc(ui.lengths[i][0])}</strong>
              <small>${esc(ui.lengths[i][1])}</small>
            </button>`
          ).join("")}
        </div>

        <div class="row-wrap" style="justify-content:space-between;margin-top:14px">
          <small class="note-sm">${rich(ui.aiGuard)}</small>
          <button type="button" class="btn btn-primary" data-act="startSession">
            ${esc(st.active ? ui.adaptBtn : ui.startBtn)}
          </button>
        </div>
      </section>`;
  }

  function renderCas() {
    const L = st.lang;
    const ui = I18N[L];
    const opts = {
      fr: [
        "Oui : dès que les deux plats sont cuits à 100 %, la 1re opinion les autorise tous les deux.",
        "Pas forcément : il faut aussi regarder si continuer à chauffer améliore ou abîme chaque plat.",
        "Je ne sais pas encore — allons voir les mots du texte."
      ],
      en: [
        "Yes: once both pots are 100% cooked, the 1st opinion permits both equally.",
        "Not necessarily: we also have to see whether extra heat improves or harms each dish.",
        "I don’t know yet — let’s check the words of the text."
      ],
      he: [
        "כן: ברגע ששני התבשילים מבושלים לגמרי, הדעה הראשונה מתירה את שניהם.",
        "לא בהכרח: צריך לבדוק גם אם המשך החום משביח את התבשיל או מזיק לו.",
        "עדיין אינני יודע/ת — בואו נקרא בלשון הסעיף."
      ]
    }[L];

    return `
      <div class="kicker">${rich(ui.heroKicker)}</div>
      <h1>${L === "he" ? "אותה אש לשתי הקדירות?" : L === "en" ? "The same fire for both pots?" : "Le même feu pour les deux marmites ?"}</h1>
      <p>${
        L === "he"
          ? "<b>שהייה</b> היא השארת תבשיל שהונח מערב שבת על מקור החום כדי שיישאר עליו בשבת. לפני שנקרא את השורה הראשונה, מקם את השהייה על ציר הזמן:"
          : L === "en"
          ? "<b>Shehiyah</b> means leaving a pot placed before Shabbat on a heat source so it stays warm into Shabbat. Before opening the text, place Shehiyah on the Shabbat timeline:"
          : "La <b>chéhiya</b>, c’est laisser un plat posé avant Chabbat sur une source de chaleur pour qu’il y reste pendant Chabbat. Avant d’ouvrir le séif, situe-la en un coup d’œil :"
      }</p>

      ${S.renderSchema1(L, rich)}

      <h3>${
        L === "he"
          ? "שתי הקדירות שעל הכירה כבר מבושלות כל צורכן. האם עובדה זו לבדה מספיקה לדעה הראשונה בשולחן ערוך?"
          : L === "en"
          ? "Both pots on the kirah are already 100% cooked. Is that single fact enough for the 1st opinion in the Shulchan Aruch?"
          : "Les deux marmites posées sur la kira sont déjà entièrement cuites. Cette seule information suffit-elle dans la 1re opinion du Choulhan Aroukh ?"
      }</h3>
      <div class="choice-list" role="group">
        ${opts
          .map(
            (o, i) => `
            <button type="button" class="choice-opt" data-act="initial:${i}" aria-pressed="${st.initial === i}">
              <i>${"ABC"[i]}</i><span>${rich(o)}</span>
            </button>`
          )
          .join("")}
      </div>
      <div class="step-actions">
        <button type="button" class="btn btn-ghost" data-act="home">${esc(ui.backHome)}</button>
        <button type="button" class="btn btn-primary" data-act="next" ${st.initial == null ? "disabled" : ""}>${esc(ui.nextStep)}</button>
      </div>`;
  }

  /* Parcours 3 min RÉPARÉ : la phrase entière (m0 + m1 + m2) d'un seul tenant cohérent + défi mot-clé */
  function renderEclaire() {
    const L = st.lang;
    const ui = I18N[L];
    return `
      <div class="layer-badges">
        <span class="layer-tag tag-source">${esc(ui.sourceBadge)}</span>
        <span class="layer-tag tag-pedagogy">${esc(ui.pedagogyBadge)}</span>
      </div>
      <h1>${
        L === "he"
          ? "המשפט השלם במבט אחד: מצא את הטעם"
          : L === "en"
          ? "The complete sentence in one view: tap the reason"
          : "La phrase complète d’un seul tenant : repère le moteur de la règle"
      }</h1>
      <p>${
        L === "he"
          ? "קרא את שלושת חלקי המשפט ברצף (ללא קטיעה באמצע), ואז לחץ על החלק שמסביר מדוע מותר להשהות תבשיל שמצטמק ורע לו:"
          : L === "en"
          ? "Read all three clauses of the sentence together (no mid-sentence cut!), then tap the clause that states WHY a dish harmed by reduction may stay on the stove:"
          : "Voici les trois maillons complets de la phrase (geste → exception → raison). Touche d’abord une abréviation si besoin, puis clique sur le maillon qui donne la RAISON de la permission :"
      }</p>

      <div class="he-toolbar">
        <div class="row-wrap">
          <button type="button" class="btn btn-sm" data-act="toggleNikud" aria-pressed="${st.nikud}">${L === "he" ? "ניקוד" : L === "en" ? "Vowels (Nikud)" : "Voyelles (nikoud)"} ${st.nikud ? "✓" : ""}</button>
          <button type="button" class="btn btn-sm" data-act="toggleNu" aria-pressed="${st.nuMode}">${L === "he" ? "טקסט נקי" : L === "en" ? "Plain Sefer Text" : "Texte nu (sans traduction)"} ${st.nuMode ? "✓" : ""}</button>
        </div>
      </div>

      ${renderAbbrBanner()}

      <div class="choice-list" role="group">
        ${D.segments
          .map((seg, idx) => {
            const picked = st.eclairePick === idx;
            const heTxt = st.nikud && !st.nuMode ? seg.he : seg.hePlain;
            return `
              <div class="info-box" style="border-color:${picked ? (idx === 2 ? "var(--emerald)" : "var(--amber)") : "var(--line)"}">
                ${heBlock("… " + heTxt + " …")}
                ${!st.nuMode ? `<p style="margin:6px 0">${rich(seg.gloss[L])}</p>` : ""}
                <div class="row-wrap" style="justify-content:flex-end">
                  <button type="button" class="btn btn-sm ${picked && idx === 2 ? "btn-primary" : ""}" data-act="eclairePick:${idx}">
                    ${picked && idx === 2 ? "✓ " : ""}${L === "he" ? "זהו הטעם של הדין" : L === "en" ? "This clause gives the reason" : "C’est le maillon qui donne la raison"}
                  </button>
                </div>
              </div>`;
          })
          .join("")}
      </div>

      ${
        st.eclairePick != null
          ? `<div class="${st.eclairePick === 2 ? "ok-box" : "warn-box"}" role="status">
              ${
                st.eclairePick === 2
                  ? rich(
                      L === "he"
                        ? "✓ מדויק! «דליכא למיחש שמא יחתה» — כיוון שהמשך החום מזיק לתבשיל («ורע לו»), אין חשש שהאדם יחתה בגחלים בשבת."
                        : L === "en"
                        ? "✓ Spot on! “דליכא למיחש שמא יחתה” — because extra heat harms the dish (“ורע לו”), there is no concern one will stoke the coals on Shabbat."
                        : "✓ Exactement ! « דליכא למיחש שמא יחתה » — puisque chauffer davantage abîme le plat (« ורע לו »), personne ne sera tenté d’attiser les braises pendant Chabbat."
                    )
                  : rich(
                      L === "he"
                        ? "חלק זה מתאר את האיסור או את התנאי. חפש את המילים שמתחילות ב-«דְּלֵיכָּא» (משום שאין לחשוש…)."
                        : L === "en"
                        ? "That clause states the prohibition or the condition. Look for the clause starting with “דליכא” (“for there is no concern…”)."
                        : "Ce maillon énonce l’interdit ou la condition. Cherche le 3e maillon, qui commence par « דליכא » (« car il n’y a pas à craindre… »)."
                    )
              }
            </div>`
          : ""
      }
      ${stepFooter()}`;
  }

  /* Lecture guidée OU avancée d'un segment m0 / m1 / m2 */
  function renderReadSegment(stepKey) {
    const idx = Number(stepKey[1]);
    const seg = D.segments[idx];
    const L = st.lang;
    const ui = I18N[L];
    const tokIdx = Math.min(st.selectedWord, seg.tokens.length - 1);
    const tok = seg.tokens[tokIdx];

    return `
      <div class="layer-badges">
        <span class="layer-tag tag-source">${esc(ui.sourceBadge)}</span>
        <span class="layer-tag tag-pedagogy">${esc(ui.pedagogyBadge)}</span>
      </div>
      <h1>${rich(seg.prompt[L])}</h1>

      <div class="he-toolbar">
        <div class="row-wrap">
          <button type="button" class="btn btn-sm" data-act="toggleNikud" aria-pressed="${st.nikud}">
            ${L === "he" ? "ניקוד" : L === "en" ? "Vowels" : "Voyelles (nikoud)"} ${st.nikud ? "✓" : ""}
          </button>
          ${
            L !== "he"
              ? `<button type="button" class="btn btn-sm" data-act="togglePhonetic" aria-pressed="${st.phonetic}">
                  ${L === "en" ? "Pronunciation" : "Prononciation"} ${st.phonetic ? "✓" : ""}
                </button>`
              : ""
          }
          <button type="button" class="btn btn-sm" data-act="toggleNu" aria-pressed="${st.nuMode}">
            ${L === "he" ? "טקסט נקי (כמו בספר)" : L === "en" ? "Plain Sefer Text" : "Texte nu (comme dans le séfer)"} ${st.nuMode ? "✓" : ""}
          </button>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn btn-sm btn-ghost" data-act="openHavrouta:${idx}">
            💬 ${L === "he" ? "חברותא (6 מצבים)" : L === "en" ? "Chavruta (6 modes)" : "Ma Havrouta (6 modes)"}
          </button>
        </div>
      </div>

      ${renderAbbrBanner()}

      <div class="verse-stage ${st.nuMode ? "nu-stage" : ""}" lang="he" dir="rtl" role="group">
        <span style="align-self:center;font-family:var(--hebrew);font-size:24px;color:var(--muted)">…</span>
        ${seg.tokens
          .map((t, i) => {
            const isKnown = st.known.includes(t.plain);
            const showHe = st.nikud && !st.nuMode ? t.voc : t.plain;
            return `
              <button type="button"
                class="word-chip ${tokIdx === i ? "selected" : ""} ${isKnown ? "known" : ""} ${t.isGloss ? "is-gloss" : ""}"
                data-act="word:${i}"
                aria-pressed="${tokIdx === i}">
                <span class="word-he">${esc(showHe)}</span>
                ${!st.nuMode && !isKnown && st.phonetic && L !== "he" ? `<span class="word-pron">${esc(pronOf(t.pron))}</span>` : ""}
                ${!st.nuMode && !isKnown ? `<span class="word-gl" lang="${L}">${esc(t[L])}</span>` : ""}
                ${t.abbr ? `<span class="word-abbr-dot">ראשי תיבות</span>` : ""}
              </button>`;
          })
          .join("")}
        <span style="align-self:center;font-family:var(--hebrew);font-size:24px;color:var(--muted)">…</span>
      </div>

      ${
        tok
          ? `<div class="inspector-box">
              <div class="row-wrap" style="justify-content:space-between">
                <div>
                  <strong lang="he" dir="rtl" style="font-family:var(--hebrew);font-size:24px">${esc(st.nikud ? tok.voc : tok.plain)}</strong>
                  ${L !== "he" ? `<small style="margin-inline-start:8px;color:var(--muted)">(${esc(pronOf(tok.pron))} · ${esc(roleOf(tok.role))})</small>` : ""}
                  <div style="margin-top:3px;font-weight:700">${rich(tok[L])}</div>
                  ${
                    tok.abbr && D.abbrevs[tok.abbr]
                      ? `<div class="note-sm">🔎 <strong>ראשי תיבות :</strong> <bdi lang="he" dir="rtl">${esc(tok.abbr)} = ${esc(D.abbrevs[tok.abbr].full)}</bdi> — ${rich(D.abbrevs[tok.abbr][L])}</div>`
                      : ""
                  }
                </div>
                <div class="row-wrap">
                  <button type="button" class="btn btn-sm" data-act="know:${esc(tok.plain)}">
                    ${st.known.includes(tok.plain)
                      ? (L === "he" ? "הצג עזרה שוב" : L === "en" ? "Show aid again" : "Réafficher l’aide")
                      : (L === "he" ? "✓ אני כבר מכיר/ה" : L === "en" ? "✓ I know this word" : "✓ Je connais ce mot")}
                  </button>
                </div>
              </div>
            </div>`
          : ""
      }

      ${!st.nuMode ? `<div class="info-box"><strong>${L === "he" ? "משמעות השורה:" : L === "en" ? "Clause meaning:" : "Sens de ce maillon :"}</strong> ${rich(seg.gloss[L])}</div>` : ""}
      <p class="note-sm">${rich(seg.context[L])}</p>
      ${
        st.thoughts[idx]
          ? `<div class="info-box"><small><strong>📝 ${L === "he" ? "הערת החברותא שלי:" : L === "en" ? "My Chavruta note:" : "Ma note de Havrouta :"}</strong> ${esc(st.thoughts[idx])}</small></div>`
          : ""
      }
      ${stepFooter()}`;
  }

  /* Laboratoire interactif + coupe Kira + pont direct Plata */
  function renderLab() {
    const L = st.lang;
    const fireNames = {
      fr: ["1. Braises découvertes", "2. Géroufa (braises retirées)", "3. Kétouma (braises sous cendre)"],
      en: ["1. Exposed coals", "2. Gerufah (coals removed)", "3. Ketumah (coals under ash)"],
      he: ["1. גחלים גלויות", "2. גרופה (הגחלים הוצאו)", "3. קטומה (גחלים תחת אפר)"]
    }[L];

    const dishTabs = {
      fr: ["Réduire lui nuit (ורע לו)", "Réduire le bonifie (ויפה לו)"],
      en: ["Reduction harms it (ורע לו)", "Reduction improves it (ויפה לו)"],
      he: ["מצטמק ורע לו", "מצטמק ויפה לו"]
    }[L];

    return `
      <div class="kicker">${L === "he" ? "מעבדה אינטראקטיבית · דעה ראשונה" : L === "en" ? "Interactive Lab · 1st Opinion" : "Laboratoire interactif · 1re opinion"}</div>
      <h1>${L === "he" ? "מה משנה המשך החום — ומה משנות הגחלים?" : L === "en" ? "What changes with extra heat — and with the coals?" : "Que change l’effet de la chaleur — et l’état des braises ?"}</h1>

      ${renderAbbrBanner()}

      <div class="lab-grid">
        <div class="scene-card">
          ${S.renderHeroKiraScene(st.fire, true, L, "lab")}
          <span class="scene-badge">${esc(fireNames[st.fire])}</span>
        </div>
        <div>
          <strong>${L === "he" ? "א. שני התבשילים מבושלים כל צורכם. שנה את השפעת הצמצום:" : L === "en" ? "A. Both dishes are fully cooked. Toggle what reduction does:" : "A. Les deux plats sont déjà cuits à 100 %. Bascule l’effet de la réduction :"}</strong>
          <div class="row-wrap" style="margin:8px 0">
            ${dishTabs.map((t, i) => `<button type="button" class="btn btn-sm" data-act="dish:${i}" aria-pressed="${st.dish === i}">${rich(t)}</button>`).join("")}
          </div>
          ${heBlock(
            st.dish === 0
              ? "… נתבשל כל צרכו והוא מצטמק <small>(פי׳ הולך וחסר)</small> <mark>ורע לו</mark> דליכא למיחש שמא יחתה …"
              : "… ואפי׳ נתבשל כל צרכו והוא מצטמק <mark>ויפה לו</mark> חיישינן שמא יחתה ואסור להשהותו עליה אא״כ גרף… או קטם…"
          )}
          <p>${rich(
            st.fire === 0
              ? st.dish === 0
                ? (L === "he" ? "על גחלים גלויות: כיוון שהחום הנוסף מזיק לתבשיל, אין חשש שיחתה בגחלים." : L === "en" ? "Over exposed coals: since extra heat harms the dish, there is no concern one will stoke." : "Sur braises découvertes : comme plus de chaleur abîme le plat, la 1re opinion écarte la crainte d’attiser.")
                : (L === "he" ? "על גחלים גלויות: אף שהתבשיל מבושל לגמרי, כיוון שהצמצום משביח אותו — הדעה הראשונה חוששת שמא יחתה!" : L === "en" ? "Over exposed coals: even though fully cooked, because reduction improves it, the 1st opinion fears stoking!" : "Sur braises découvertes : bien que le plat soit déjà cuit, comme mijoter le bonifie, la 1re opinion craint qu’on attise !")
              : (L === "he" ? "כשהכירה גרופה או קטומה: הגחלים הוצאו או כוסו באפר למעט חומן — גם הדעה הראשונה מתירה." : L === "en" ? "Once the stove is gerufah or ketumah: coals were removed or covered with ash — even the 1st opinion permits." : "Foyer vidé (גרופה) ou braises sous cendre (קטומה) : l’action sur le foyer écarte l’interdit même dans la 1re opinion.")
          )}</p>

          <strong>${L === "he" ? "ב. בדוק את שלושת מצבי הגחלים בכירה:" : L === "en" ? "B. Test the 3 coal states inside the kirah:" : "B. Observe maintenant les 3 états des braises :"}</strong>
          <div class="row-wrap" style="margin-top:8px">
            ${fireNames.map((f, i) => `<button type="button" class="btn btn-sm" data-act="fire:${i}" aria-pressed="${st.fire === i}">${esc(f)}</button>`).join("")}
          </div>
        </div>
      </div>

      <details class="fold">
        <summary>${L === "he" ? "לראות את החתך המדויק של הכירה (גחלים תחת האפר)" : L === "en" ? "View schematic cross-section of the 3 coal states (coals visible under ash)" : "Voir le schéma en coupe des 3 foyers (avec les braises visibles sous la cendre)"}</summary>
        ${S.renderSchema3(L, rich, "_lab")}
      </details>

      <div class="info-box">
        <div class="row-wrap" style="justify-content:space-between">
          <div>
            <strong>⚡ ${L === "he" ? "ומה עם הפלטה החשמלית שלי?" : L === "en" ? "What about my electric Shabbat plata or blech?" : "Et concrètement pour ma plata électrique ou mon blech ?"}</strong>
            <div class="note-sm">${L === "he" ? "השו״ע עוסק בכירה של גחלים. המעבר לפלטה תלוי ב-4 משתנים ובמנהג שלך — בדוק אותם במדריך המובנה." : L === "en" ? "The seif discusses a coal stove. Mapping to modern appliances depends on 4 variables and your custom." : "Le séif parle d’un foyer à braises. Pour ta cuisine, 4 variables changent la question à poser au Rav."}</div>
          </div>
          <button type="button" class="btn btn-sm" data-act="openPlata">${L === "he" ? "4 המשתנים ושאלה לרב" : L === "en" ? "4 Variables & Ask a Rabbi" : "Voir les 4 variables & Rav →"}</button>
        </div>
      </div>

      ${renderQuizBox("lab")}
      ${stepFooter("lab")}`;
  }

  /* Étape Braises (15 / 30 min) */
  function renderFeu() {
    const L = st.lang;
    const ui = I18N[L];
    return `
      <div class="layer-badges">
        <span class="layer-tag tag-source">${esc(ui.sourceBadge)}</span>
        <span class="layer-tag tag-pedagogy">${esc(ui.pedagogyBadge)}</span>
      </div>
      <h1>${L === "he" ? "גרופה או קטומה: שתי דרכים למעט את החשש" : L === "en" ? "Gerufah OR Ketumah: two ways to neutralize the coal concern" : "Retirer les braises (גרף) OU les couvrir de cendre (קטם)"}</h1>
      <p>${
        L === "he"
          ? "קרא את לשון הסעיף עצמו (לחץ על ראשי התיבות «אא״כ» לפתיחה): שים לב למילה «או» — אין צורך בשתיהן יחד."
          : L === "en"
          ? "Read the seif’s exact definition (tap “אא״כ” to decode): notice the word “או” (OR) — either action suffices."
          : "Lis la définition que donne le séif lui-même (touche « אא״כ » pour déplier l’abréviation). Remarque bien le mot « או » (OU) : ce sont deux solutions distinctes."
      }</p>
      ${renderAbbrBanner()}
      ${heBlock(D.contrasts[1].aHe)}
      ${S.renderSchema3(L, rich, "_feu")}
      ${renderQuizBox("feu")}
      ${stepFooter("feu")}`;
  }

  /* Étape Deux opinions, Rema au 1er plan & Svara Michna Beroura (15 / 30 min) */
  function renderAvis() {
    const L = st.lang;
    const ui = I18N[L];
    const svara = D.contrasts[1].svara;
    return `
      <div class="layer-badges">
        <span class="layer-tag tag-source">${esc(ui.sourceBadge)}</span>
        <span class="layer-tag tag-rema">${T("Rema · הגה", "Rema · הגה", "רמ״א · הגה")}</span>
        <span class="layer-tag tag-mb">${srcLabel("Michna Beroura · ס״ק ל״ז–ל״ח")}</span>
      </div>
      <h1>${
        L === "he"
          ? "שתי הדעות בסעיף (סתם ויש אומרים), הגהת הרמ״א וסברת המשנה ברורה"
          : L === "en"
          ? "Two Opinions in the Seif (Stam & Yesh Omrim), Rema’s Gloss & Mishnah Berurah’s Svara"
          : "Deux opinions dans le séif (סתם et וי״א), la glose du Rema et la Svara"
      }</h1>
      <p>${
        L === "he"
          ? "בהמשך אותו סעיף מביא המחבר דעה שנייה («וי״א»), ומיד לאחריה מופיעה הגהת הרמ״א בגוף הספר (לחץ על כל קיצור מודגש לפתיחה):"
          : L === "en"
          ? "Later in the very same seif, Rabbi Yosef Karo cites a second opinion (“וי״א”), and Rabbi Moshe Isserles (Rema) adds his Ashkenazi gloss inline (tap any dotted abbreviation to decode):"
          : "Plus bas dans le même séif, Rabbi Yossef Karo introduit une seconde opinion (« וי״א »), suivie au premier plan par la glose du Rema (« הגה »). Touche n’importe quelle abréviation soulignée pour la déplier :"
      }</p>

      ${renderAbbrBanner()}

      <div class="two-col">
        <div class="info-box">
          <span class="layer-tag tag-source">${L === "he" ? "דברי המחבר · דעה שנייה (וי״א)" : L === "en" ? "Mechaber · 2nd Opinion (וי״א)" : "Texte du Mehaber · 2e opinion (וי״א)"}</span>
          ${heBlock("… וי״א שכל שנתבשל כמאכל בן דרוסאי <small>(פי׳ שם אדם שהי׳ אוכל מאכלו שלא נתבשל כל צרכו)</small> או שנתבשל כל צרכו ומצטמק ויפה לו מות׳ להשהותו על גבי כירה… אפי׳ הוסק בגפת ועצים ואפי׳ אינה גרופה וקטומה …")}
          <p class="note-sm">${rich(D.glossary[2][L])}</p>
        </div>

        <div class="info-box" style="background:var(--indigo-soft);border-color:#cbc5f0">
          <span class="layer-tag tag-rema">${L === "he" ? "הגהת הרמ״א (מנהג אשכנז)" : L === "en" ? "Rema’s Gloss (Ashkenazi custom)" : "Glose du Rema (usage ashkénaze)"}</span>
          ${heBlock("<small>הגה ונהגו להקל כסברא האחרונה.</small>")}
          <p class="note-sm">${rich(D.traditions[1].note[L])}</p>
          <hr style="border:none;border-top:1px solid #d5d0f2;margin:10px 0">
          <p class="note-sm"><strong>${L === "he" ? "ומבנה המחבר (מסורת ספרד):" : L === "en" ? "And the Mechaber’s structure (Sephardic custom):" : "Et du côté du Mehaber (tradition séfarade) :"}</strong> ${rich(D.traditions[0].note[L])}</p>
        </div>
      </div>

      <div class="inspector-box">
        <span class="layer-tag tag-mb">${esc(srcLabel(svara.src))}</span>
        <strong> ${L === "he" ? "הסברא: מדוע לדעת ה«וי״א» אין חוששים שמא יחתה ממאכל בן דרוסאי?" : L === "en" ? "The Svara: why doesn’t the וי״א view fear stoking once food reaches Ben Drusai?" : "La Svara : pourquoi la 2e opinion (וי״א) ne craint-elle plus qu’on attise dès Ben Drousaï ?"}</strong>
        ${heBlock(svara.quoteHe)}
        <p style="margin:6px 0 0">${rich(svara[L])}</p>
      </div>

      ${S.renderSchema2(L, rich)}
      ${renderQuizBox("avis")}
      ${stepFooter("avis")}`;
  }

  /* Havrouta de contraste (30 min ou accessible aux avancés) */
  function renderContraste() {
    const L = st.lang;
    const c = D.contrasts[st.contrastIdx] || D.contrasts[0];
    const draftKey = st.contrastIdx === 0 ? "contrastDraftA" : "contrastDraftB";
    const relKey = st.contrastIdx === 0 ? "relanceA" : "relanceB";

    return `
      <div class="kicker">${L === "he" ? "חברותא של ניגוד · לימוד מתוך השוואה" : L === "en" ? "Contrast Chavruta · Learning by Comparison" : "Havrouta de contraste · Formuler soi-même la frontière"}</div>
      <h1>${L === "he" ? "השווה בין שני המקורות ונסח את החילוק" : L === "en" ? "Compare both passages and state the exact dividing line" : "Compare les deux extraits et formule ce qui fait basculer la règle"}</h1>

      <div class="row-wrap" style="margin-bottom:12px">
        ${D.contrasts
          .map(
            (item, i) => `
            <button type="button" class="btn btn-sm" data-act="cidx:${i}" aria-pressed="${st.contrastIdx === i}">
              ${rich(item.label[L])}
            </button>`
          )
          .join("")}
      </div>

      ${renderAbbrBanner()}

      <div class="two-col">
        <div class="info-box">
          <strong>${rich(c.aTitle[L])}</strong>
          ${heBlock(c.aHe)}
        </div>
        <div class="info-box">
          <strong>${rich(c.bTitle[L])}</strong>
          ${heBlock(c.bHe)}
        </div>
      </div>

      <label class="field">
        ${L === "he" ? "נסח במילים שלך: איזו מילה או סברא משנה את הדין בין שני הקטעים? (ללא ציון אוטומטי)" : L === "en" ? "In your own words: which exact word or svara shifts the rule between these two passages?" : "Formule avec tes mots : quel mot précis ou quelle svara fait basculer la règle entre ces deux passages ?"}
        <textarea rows="3" data-field="${draftKey}" placeholder="${L === "he" ? "במקרה הראשון…, ואילו בשני…" : L === "en" ? "In the first passage…, whereas in the second…" : "Dans le 1er passage…, alors que dans le 2nd…"}">${esc(st[draftKey])}</textarea>
      </label>

      <div class="row-wrap">
        <button type="button" class="btn btn-sm btn-amber" data-act="toggleRelance">${L === "he" ? "הצג קושיא / שאלת המשך מבוססת מקור" : L === "en" ? "Show sourced Chavruta challenge" : "Afficher la relance sourcée de Havrouta"}</button>
        <button type="button" class="btn btn-sm" data-act="toggleSvara">${L === "he" ? "פתח את ביאור המשנה ברורה" : L === "en" ? "Show Mishnah Berurah’s explanation" : "Voir la Svara dans la Michna Beroura"}</button>
      </div>

      ${st[relKey] ? `<div class="warn-box" role="status">${rich(c.relance[L])}</div>` : ""}
      ${
        st.svaraOpen
          ? `<div class="ok-box">
              <span class="layer-tag tag-mb">${esc(srcLabel(c.svara.src))}</span>
              ${heBlock(c.svara.quoteHe)}
              <p>${rich(c.svara[L])}</p>
            </div>`
          : ""
      }
      ${stepFooter()}`;
  }

  /* Lecteur continu du Séfer complet OH 253:1 (רנ״ג) (7 mouvements intégraux + Michna Beroura) */
  function renderFullSeferBody() {
    const L = st.lang;
    return `
      <div class="layer-badges">
        <span class="layer-tag tag-source">${esc(D.meta.edition)}</span>
        <span class="layer-tag tag-mb">${esc(D.meta.mbEdition)}</span>
      </div>
      <p class="note-sm">${
        L === "he"
          ? "לשון הסעיף המלאה ברצף אחד (7 חלקים לוגיים). הסוגריים הקטנים (פי׳ …) והגהות הרמ״א (הגה …) מובחנים חזותית כמו בדפוס. לחץ על כל ראשי תיבות לפתיחה."
          : L === "en"
          ? "Complete continuous text of Orach Chayim 253:1 (רנ״ג) in 7 logical movements. Small printed glosses (פי׳ …) and Rema glosses (הגה …) are visually distinguished. Tap any dotted abbreviation to decode."
          : "Texte intégral continu d’Ora’h Haïm 253:1 (רנ״ג) découpé en ses 7 mouvements logiques. Les notes imprimées (פי׳ …) et les gloses du Rema (הגה …) sont distinguées visuellement. Touche toute abréviation soulignée pour la décoder."
      }</p>

      ${renderAbbrBanner()}

      <div class="info-box">
        <div class="kicker">${rich(D.fullSeif.rubric[L])}</div>
        ${heBlock(D.fullSeif.rubricHe)}
      </div>

      ${D.fullSeif.movements
        .map(
          (m) => `
          <div class="info-box">
            <div class="row-wrap" style="justify-content:space-between">
              <span class="layer-tag tag-source">§ ${esc(m.num)} · ${esc(m.tag[L])}</span>
              ${m.mbRef ? `<span class="layer-tag tag-mb">${esc(srcLabel(m.mbRef))}</span>` : ""}
            </div>
            ${heBlock(m.he)}
            <p style="margin:6px 0"><strong>${L === "he" ? "סיכום המהלך (טיוטה):" : L === "en" ? "Structural summary (draft):" : "Repère de lecture (brouillon) :"}</strong> ${rich(m.summary[L])}</p>
            ${
              m.mbHe
                ? `<details class="fold">
                    <summary>📖 ${esc(srcLabel(m.mbRef))} (${L === "he" ? "לשון המשנה ברורה" : L === "en" ? "Read Mishnah Berurah verbatim" : "Lire la Michna Beroura dans le texte"})</summary>
                    ${heBlock(m.mbHe)}
                  </details>`
                : ""
            }
          </div>`
        )
        .join("")}`;
  }

  function renderSeferStep() {
    const L = st.lang;
    return `
      <h1>${L === "he" ? "קריאה רציפה בספר: אורח חיים רנ״ג, סעיף א׳ בשלמותו" : L === "en" ? `Continuous Sefer Reading: Full Orach Chayim 253:1 (<bdi lang="he" dir="rtl">רנ״ג</bdi>)` : `Lecture continue dans le Séfer : Ora’h Haïm 253:1 (<bdi lang="he" dir="rtl">רנ״ג</bdi>) en entier`}</h1>
      ${renderFullSeferBody()}
      ${stepFooter()}`;
  }

  /* Défi de transfert sur phrase inédite avec 2 paliers d'indices gradués avant le sens complet */
  function renderDefi() {
    const L = st.lang;
    const u = D.unseen;
    const ratings = {
      fr: ["Compris seul", "Compris grâce aux indices", "À revoir"],
      en: ["Understood alone", "Understood with hints", "Needs review"],
      he: ["הבנתי לבד", "הבנתי בעזרת רמז", "לסמן לחזרה"]
    }[L];

    return `
      <div class="kicker">${L === "he" ? "בדיקת עצמאות · המשך מיידי של הסעיף" : L === "en" ? "Transfer Challenge · Very Next Words of the Seif" : "Défi d’autonomie · Les mots qui suivent immédiatement dans le séif"}</div>
      <h1>${L === "he" ? "קרא משפט חדש לבד לפני פתיחת הפירוש" : L === "en" ? "Read an unseen phrase on your own before revealing" : "Déchiffre toi-même cette phrase nouvelle avant de voir la traduction"}</h1>
      <p>${
        L === "he"
          ? "זהו המקרה השני שמתיר השולחן ערוך מיד אחרי «מצטמק ורע לו». מהו מצב התבשיל כאן? היעזר ברמזים המדורגים רק אם תרצה:"
          : L === "en"
          ? "This is the second exception stated right after “מצטמק ורע לו”. What is the state of the food here? Use the graduated hints one step at a time only if needed:"
          : "Voici la deuxième exception placée juste après « מצטמק ורע לו ». Quel est l’état du plat ici ? Si tu hésites, ouvre d’abord l’Indice 1 (voyelles seules) sans te divulgâcher la traduction !"
      }</p>

      ${heBlock("… " + (st.hintLevel >= 1 ? u.heVocalized : u.hePlain) + " …")}

      <label class="field">
        ${L === "he" ? "הניסיון שלי (במילים שלי — לא נבדק אוטומטית על ידי AI):" : L === "en" ? "My explanation attempt (in my own words — no automated AI grading):" : "Mon essai d’explication (avec mes mots — aucune notation IA automatique) :"}
        <textarea rows="2" data-field="attempt" placeholder="${L === "he" ? "כתוב מה הבנת מן המילים…" : L === "en" ? "Write what you can read from these 5 words…" : "Écris ce que tu reconnais dans ces 5 mots…"}">${esc(st.attempt)}</textarea>
      </label>

      <div class="row-wrap" style="margin:10px 0">
        <button type="button" class="btn btn-sm" data-act="hint:1" ${st.hintLevel >= 1 ? "aria-pressed=\"true\"" : ""}>
          ${esc(u.hints[0].label[L])}
        </button>
        <button type="button" class="btn btn-sm" data-act="hint:2" ${st.hintLevel >= 2 ? "aria-pressed=\"true\"" : ""}>
          ${esc(u.hints[1].label[L])}
        </button>
        <button type="button" class="btn btn-sm btn-primary" data-act="revealDefi">
          ${L === "he" ? "השווה לפירוש המוצע" : L === "en" ? "Compare with proposed meaning" : "Comparer au sens proposé"}
        </button>
      </div>

      ${st.hintLevel >= 1 ? `<div class="info-box">${rich(u.hints[0].body[L])}</div>` : ""}
      ${st.hintLevel >= 2 ? `<div class="info-box">${rich(u.hints[1].body[L])}</div>` : ""}

      ${
        st.reveal
          ? `<div class="ok-box">
              <span class="layer-tag tag-pedagogy">${esc(I18N[L].pedagogyBadge)}</span>
              <p style="font-size:17px;font-weight:700;margin:6px 0">${rich(u.meaning[L])}</p>
              ${heBlock("… " + u.reasonHe + " …")}
              <p>${rich(u.reason[L])}</p>
              <div style="margin-top:10px">
                <strong>${L === "he" ? "הערכה עצמית כנה:" : L === "en" ? "Honest self-check:" : "Auto-évaluation honnête :"}</strong>
                <div class="row-wrap" style="margin-top:6px">
                  ${ratings.map((r, i) => `<button type="button" class="btn btn-sm" data-act="rate:${i}" aria-pressed="${st.rating === i}">${esc(r)}</button>`).join("")}
                </div>
              </div>
            </div>
            ${renderQuizBox("defi")}`
          : ""
      }

      ${stepFooter(st.reveal ? "defi" : null, st.length === 0)}`;
  }

  function renderReconstruire() {
    const L = st.lang;
    return `
      <div class="kicker">${L === "he" ? "שחזור המהלך ללא תרגום" : L === "en" ? "Reconstruct the Chain Without Glosses" : "Reconstruire l’architecture sans aide"}</div>
      <h1>${L === "he" ? "חבר את שלושת החוליות של הסעיף" : L === "en" ? "Link the three steps of the seif’s reasoning" : "Relie toi-même les maillons du raisonnement"}</h1>
      <label class="field">
        ${L === "he" ? "מצב הבישול ← השפעת הצמצום ← החשש ההלכתי (והפתרון בגחלים או בדעת ה«וי״א»):" : L === "en" ? "Cooking state → Effect of reduction → Underlying concern (and coal remedy / 2nd opinion):" : "État de cuisson → Effet de la réduction → Crainte (שמא יחתה) → Différence entre 1re et 2e opinion :"}
        <textarea rows="3" data-field="proof" placeholder="${L === "he" ? "כתוב בקצרה את המהלך…" : L === "en" ? "Summarize the chain…" : "Résume l’enchaînement avec les termes hébreux que tu as retenus…"}">${esc(st.proof)}</textarea>
      </label>
      ${renderQuizBox("reconstruire")}
      ${stepFooter("reconstruire")}`;
  }

  function renderDire() {
    const L = st.lang;
    const initLabels = {
      fr: [
        "Tout était permis dès que c’est cuit",
        "Il fallait regarder l’effet de la chaleur",
        "Je ne savais pas encore"
      ],
      en: [
        "Full cooking alone permitted both",
        "We also need to check what extra heat does",
        "I didn’t know yet"
      ],
      he: [
        "בישול גמור לבדו מתיר הכול",
        "צריך לבדוק את השפעת המשך החום",
        "עדיין לא ידעתי"
      ]
    }[L];
    const evals = {
      fr: ["Oui, clairement avec les mots-sources", "En partie", "À reprendre"],
      en: ["Yes, clearly with source terms", "Partly", "To revisit"],
      he: ["כן, בבירור עם מונחי המקור", "חלקית", "לחיזוק נוסף"]
    }[L];

    return `
      <div class="kicker">${L === "he" ? "לימוד שמוביל להוראה" : L === "en" ? "Learn in Order to Teach" : "Comprendre, c’est pouvoir le transmettre"}</div>
      <h1>${L === "he" ? "איך תסביר זאת בשולחן שבת ב-60 שניות?" : L === "en" ? "How would you explain this at your Shabbat table in 60 seconds?" : "Comment l’expliquerais-tu en 60 secondes à ta table de Chabbat ?"}</h1>

      <div class="info-box">
        <strong>${L === "he" ? "נקודת הפתיחה שלך:" : L === "en" ? "Where you started:" : "Ton intuition de départ :"}</strong>
        ${T("« ", "“", "«")}${esc(initLabels[st.initial ?? 2])}${T(" »", "”", "»")}
      </div>

      <p>${
        st.length >= 2
          ? (L === "he"
              ? "הסבר לחבר או לבני הבית: 1) מדוע שני תבשילים מבושלים נבדלים בדעה הראשונה («ורע לו» מול «ויפה לו» וחשש «שמא יחתה»); 2) מה מוסיפה הדעה השנייה («וי״א» · מאכל בן דרוסאי) והגהת הרמ״א — בלי לפסוק הלכה למעשה לפלטה."
              : L === "en"
              ? "Explain to a friend or family member: (1) why two cooked pots differ in the 1st opinion (“ורע לו” vs “ויפה לו” and “שמא יחתה”); (2) what the 2nd opinion (“וי״א” · Ben Drusai) and Rema add — without issuing a ruling for modern appliances."
              : "Explique à un proche : 1) pourquoi deux plats cuits se distinguent dans la 1re opinion (« ורע לו » vs « ויפה לו » à cause de « שמא יחתה ») ; 2) ce que changent la 2e opinion (« וי״א » · Ben Drousaï) et la glose du Rema — sans trancher pour une plata moderne.")
          : (L === "he"
              ? "הסבר במילים שלך מדוע בישול מלא אינו מספיק לדעה הראשונה על גחלים גלויות, וציין את הביטוי העברי שלמדת."
              : L === "en"
              ? "Explain in your own words why full cooking alone isn’t enough in the 1st opinion over exposed coals, citing the Hebrew phrase you learned."
              : "Explique avec tes mots pourquoi « déjà cuit » ne suffit pas dans la 1re opinion sur braises découvertes, en citant au moins une expression hébraïque lue aujourd’hui.")
      }</p>

      <label class="field">
        ${L === "he" ? "ההסבר שלי (בכתב או בהקלטה קולית מקומית):" : L === "en" ? "My explanation (written or local 60s voice memo):" : "Mon explication (écrite ou mémo vocal local de 60 s) :"}
        <textarea rows="3" data-field="teach" placeholder="${L === "he" ? "בשולחן ערוך סימן רנ״ג…" : L === "en" ? "In Shulchan Aruch, Siman 253 (רנ״ג)…" : "Dans le Siman 253 (רנ״ג), deux marmites sont pourtant déjà cuites, mais…"}">${esc(st.teach)}</textarea>
      </label>

      <div class="row-wrap" style="margin:8px 0">
        <button type="button" class="btn btn-sm" data-act="recordVoice">${rec?.state === "recording" ? "■ Stop" : (L === "he" ? "● הקלט את עצמך (עד 60 ש׳)" : L === "en" ? "● Record yourself (60s local)" : "● M’enregistrer à l’oral (60 s local)")}</button>
        ${voiceBlobUrl ? `<audio controls src="${voiceBlobUrl}" style="height:36px"></audio><button type="button" class="btn btn-sm btn-ghost" data-act="discardVoice">✕</button>` : ""}
      </div>
      <p id="mic-status" class="note-sm" role="status">${L === "he" ? "ההקלטה נשארת במכשיר זה בלבד ואינה נשלחת לשום שרת." : L === "en" ? "Audio stays strictly in this browser tab; never uploaded." : "Le son reste uniquement dans cet onglet pour t’écouter ; rien n’est envoyé."}</p>

      <div class="info-box">
        <strong>${L === "he" ? "בדוק את עצמך: האם קישרת בין השפעת הצמצום לחשש «שמא יחתה»?" : L === "en" ? "Self-check: did you connect the effect of reduction to “שמא יחתה”?" : "Auto-bilan : as-tu bien relié l’effet de la réduction à la crainte « שמא יחתה » ?"}</strong>
        <div class="row-wrap" style="margin-top:8px">
          ${evals.map((e, i) => `<button type="button" class="btn btn-sm" data-act="selfEval:${i}" aria-pressed="${st.selfEval === i}">${esc(e)}</button>`).join("")}
        </div>
      </div>

      ${stepFooter(null, true)}`;
  }

  function shabbatTableText() {
    const L = st.lang;
    if (L === "en") {
      return [
        "SHABBAT TABLE 3-POINT TAKEAWAY — Orach Chayim, Siman 253 (רנ״ג), Seif 1 (Shehiyah · Study notes, non-decisional)",
        "1. The Question: Two pots are placed BEFORE Shabbat (מבעוד יום) on a coal kirah stove. Both are 100% cooked (נתבשל כל צרכו). Why distinguish them?",
        "2. The Engine (שמא יחתה): If extra reduction harms the dish (מצטמק ורע לו) — or if it is completely raw for tomorrow morning (חי) — nobody is tempted to stoke the coals. If reduction improves it (מצטמק ויפה לו), the 1st opinion requires coals removed (גרופה) OR covered in ash (קטומה).",
        "3. The Debate & Custom: A 2nd opinion (וי״א) permits from Ben Drusai (half/third cooked) even over exposed coals (Mishnah Berurah ס״ק ל״ז: once edible in a pinch, why stoke for nothing?). The Rema records the Ashkenazi custom to follow this 2nd view. Modern electric platas/blechs depend on 4 variables — ask a Rabbi!",
        "Table question: Why is a totally raw pot less tempting to stoke on Friday night than a half-cooked stew?"
      ].join("\n");
    }
    if (L === "he") {
      return [
        "3 נקודות לשולחן שבת — אורח חיים רנ״ג, א׳ (שהייה · סיכום לימודי, אינו פסק הלכה)",
        "1. השאלה: שתי קדירות הונחו מבעוד יום על כירה של גחלים ושתיהן מבושלות כל צורכן — מדוע להבחין ביניהן?",
        "2. הציר (שמא יחתה): כשאין רווח מהמשך החום (מצטמק ורע לו) או כשהתבשיל חי לגמרי למחר — אין חשש שיחתה. כשמצטמק ויפה לו, לדעה הראשונה צריך גרופה או קטומה.",
        "3. המחלוקת והמנהג: הדעה השנייה (וי״א) מתירה ממאכל בן דרוסאי ואילך אף באינה גרופה וקטומה (מ״ב ס״ק ל״ז: כיון שראוי ע״י הדחק למה יחתה בחנם), והרמ״א מציין שנהגו להקל כמותה. לפלטה מודרנית יש לשאול רב.",
        "שאלה לשולחן שבת: מדוע קדירה חיה לגמרי פחות מפתה לחתות בגחלים בליל שבת מתבשיל שמבושל למחצה?"
      ].join("\n");
    }
    return [
      "FICHE 3 REPÈRES POUR LA TABLE DE CHABBAT — Ora’h Haïm, siman 253 (רנ״ג), séif 1 (Chéhiya · Étude, non décisionnel)",
      "1. Le paradoxe des deux marmites : posées AVANT Chabbat (מבעוד יום) sur une kira à braises, toutes deux sont cuites à 100 % (נתבשל כל צרכו). Pourquoi le texte les distingue-t-il ?",
      "2. Le ressort psychologique (שמא יחתה) : si mijoter dégrade le plat (מצטמק ורע לו) — ou s’il est totalement cru pour le lendemain (חי) — personne n’est tenté d’attiser les braises. Si réduire le bonifie (מצטמק ויפה לו), la 1re opinion demande un foyer vidé (גרופה) OU des braises sous cendre (קטומה).",
      "3. Les deux opinions & les courants : une 2e opinion (וי״א) permet dès le stade de Ben Drousaï (moitié/tiers cuit) même sur braises découvertes (Michna Beroura ס״ק ל״ז : déjà mangeable en cas de besoin, pourquoi attiser pour rien ?). Le Rema note l’usage ashkénaze de suivre cette 2e opinion. Pour une plata ou un blech moderne, tout dépend de l’appareil et de sa coutume : question pour le Rav !",
      "Question à poser à table : pourquoi une marmite 100 % crue donne-t-elle moins envie de toucher au feu le vendredi soir qu’un plat cuit au quart ?"
    ].join("\n");
  }

  function renderBilan() {
    const L = st.lang;
    const ui = I18N[L];
    const lastRec = st.records.at(-1) || { right: 0, total: 0 };
    const sheetLines = shabbatTableText().split("\n");
    const thoughtEntries = Object.entries(st.thoughts).filter(([, v]) => v && v.trim());

    return `
      <div class="layer-badges">
        <span class="layer-tag tag-source">${esc(ui.sourceBadge)}</span>
        <span class="layer-tag tag-pedagogy">${esc(ui.pedagogyBadge)}</span>
      </div>
      <h1>${L === "he" ? "סיכום הלימוד שלך בסימן רנ״ג, א׳" : L === "en" ? `Your Study Summary — Siman 253 (<bdi lang="he" dir="rtl">רנ״ג</bdi>), Seif 1` : `Ce que tu as construit aujourd’hui dans le Siman 253 (<bdi lang="he" dir="rtl">רנ״ג</bdi>), séif 1`}</h1>

      <div class="two-col">
        <div class="ok-box">
          <strong style="font-size:24px;display:block">${lastRec.right} / ${lastRec.total}</strong>
          <span>${L === "he" ? "בדיקות שנפתרו בניסיון ראשון" : L === "en" ? "Checks solved on 1st try" : "Repères résolus dès le 1er essai"}</span>
        </div>
        <div class="info-box">
          <strong style="font-size:24px;display:block">${st.known.length}</strong>
          <span>${L === "he" ? "מילים וביטויים שסימנת כידועים" : L === "en" ? "Hebrew expressions marked known" : "Expressions hébraïques marquées connues"}</span>
          ${st.known.length ? `<div class="he-mini" lang="he" dir="rtl">${esc(st.known.join(" · "))}</div>` : ""}
        </div>
      </div>

      ${
        st.teach
          ? `<div class="info-box"><strong>🗣️ ${L === "he" ? "ההסבר שניסחת:" : L === "en" ? "Your own synthesis:" : "Ta formulation personnelle :"}</strong><p style="margin:6px 0 0">${esc(st.teach)}</p></div>`
          : ""
      }
      ${
        thoughtEntries.length
          ? `<div class="info-box"><strong>📝 ${L === "he" ? "הערות החברותא שלך:" : L === "en" ? "Your Chavruta notes:" : "Tes notes de Havrouta conservées :"}</strong>${thoughtEntries.map(([k, v]) => `<p class="note-sm">• Ligne ${Number(k) + 1} : ${esc(v)}</p>`).join("")}</div>`
          : ""
      }

      <section class="shabbat-sheet">
        <div class="row-wrap" style="justify-content:space-between">
          <strong>🕯️ ${esc(sheetLines[0])}</strong>
          <button type="button" class="btn btn-sm btn-primary" data-act="copySheet">${L === "he" ? "העתק לשולחן שבת" : L === "en" ? "Copy Shabbat Card" : "Copier ma fiche Chabbat"}</button>
        </div>
        <ol>
          <li>${rich(sheetLines[1].replace(/^1\.\s*/, ""))}</li>
          <li>${rich(sheetLines[2].replace(/^2\.\s*/, ""))}</li>
          <li>${rich(sheetLines[3].replace(/^3\.\s*/, ""))}</li>
        </ol>
        <p style="margin:0;font-weight:700">💬 ${rich(sheetLines[4])}</p>
        <span id="sheet-copied" class="note-sm" role="status"></span>
      </section>

      <div class="two-col">
        <div class="info-box">
          <strong>📚 ${L === "he" ? "המשך לימוד באתר daattorah.com" : L === "en" ? "Continue on daattorah.com" : "Continuer l’étude sur daattorah.com"}</strong>
          <p class="note-sm">${rich(D.traditions[2].note[L])}</p>
          <a class="btn btn-sm" href="${esc(D.meta.daatUrl[L])}" target="_blank" rel="noopener noreferrer">${T("daattorah.com · Siman 253 (רנ״ג) : les 4 niveaux ↗", "daattorah.com · Siman 253 (רנ״ג): the 4 levels ↗", "daattorah.com · סימן רנ״ג: ארבע רמות הלימוד ↗")}</a>
          <a class="btn btn-sm btn-ghost" href="${esc(D.meta.sefariaUrl)}" target="_blank" rel="noopener noreferrer">${T("Sefaria · Ora’h Haïm 253:1 (רנ״ג) ↗", "Sefaria · Orach Chayim 253:1 (רנ״ג) ↗", "ספריא · אורח חיים רנ״ג, א׳ ↗")}</a>
        </div>

        <div class="info-box">
          <strong>🧑‍⚖️ ${L === "he" ? "מהטקסט אל המטבח שלך (שאלת רב)" : L === "en" ? "From Text to Your Kitchen (Ask a Rabbi)" : "Du texte à ta cuisine : interroger un Rav"}</strong>
          <p class="note-sm">${L === "he" ? "הכן שאלה מובנית לפי 4 המשתנים (מכשיר, מצב התבשיל, זמן ומנהג) או עיין בתשובות מעשיות:" : L === "en" ? "Prepare a structured question with the 4 variables or consult contextualized practical Q&As:" : "Prépare ta question structurée avec les 4 variables, ou consulte des réponses pratiques contextualisées :"}</p>
          <div class="row-wrap">
            <button type="button" class="btn btn-sm btn-amber" data-act="openPlata">${L === "he" ? "הכן שאלה לרב" : L === "en" ? "Prepare Question for Rabbi" : "Préparer ma question au Rav"}</button>
            <button type="button" class="btn btn-sm" data-act="openPassport">${esc(ui.navPassport)}</button>
          </div>
        </div>
      </div>

      <div class="step-actions">
        <button type="button" class="btn btn-ghost" data-act="back">${esc(ui.backStep)}</button>
        <div class="row-wrap">
          <button type="button" class="btn" data-act="openSeferModal">${esc(ui.navSefer)}</button>
          <button type="button" class="btn btn-primary" data-act="home">${esc(ui.backHome)}</button>
        </div>
      </div>`;
  }

  /* ---------- MODALES (Séfer & Schémas / Plata & Rav / Havrouta 6 modes / Passeport & SRS / Studio Voix) ---------- */

  /* redraw : fonction qui retrace la fenêtre ouverte (après le décodage d'une abréviation, par exemple) */
  let modalRedraw = null;
  function openDialog(title, bodyHtml, redraw = null) {
    $(".intro-audio audio")?.pause();
    const dlg = $("#app-dialog");
    const box = $("#dlg-content");
    const titleEl = $("#dlg-title");
    const wasOpen = dlg.open;
    /* Même fenêtre retracée : on garde le défilement et l'élément qui avait le focus */
    const same = wasOpen && titleEl.textContent === title;
    const active = document.activeElement;
    const savedSel = wasOpen && active && box.contains(active) ? focusSelector(active) : null;
    const scroll = same ? [dlg.scrollTop, box.scrollTop] : [0, 0];
    modalRedraw = redraw;
    titleEl.textContent = title;
    box.innerHTML = bodyHtml;
    markHebrew(dlg);
    if (!wasOpen) dlg.showModal();
    dlg.scrollTop = scroll[0];
    box.scrollTop = scroll[1];
    if (wasOpen) {
      /* innerHTML vient de détruire l'élément actif : sans cela le focus retombe sur <body> */
      const target = savedSel ? $(savedSel, box) : null;
      (target || dlg).focus({ preventScroll: true });
    }
  }

  function showSeferModal(tab = "sefer") {
    const L = st.lang;
    const tabs = [
      ["sefer", L === "he" ? "הסעיף המלא + מ״ב" : L === "en" ? "Full Seif + MB" : "Séfer complet + Michna Beroura"],
      ["schemas", L === "he" ? "3 התרשימים" : L === "en" ? "3 Visual Diagrams" : "Les 3 Schémas visuels"],
      ["glossaire", L === "he" ? "מונחים וראשי תיבות" : L === "en" ? "Glossary & Abbreviations" : "Glossaire & Abréviations (ראשי תיבות)"]
    ];
    let inner = "";
    if (tab === "sefer") {
      inner = renderFullSeferBody();
    } else if (tab === "schemas") {
      inner = S.renderSchema1(L, rich) + S.renderSchema2(L, rich) + S.renderSchema3(L, rich, "_mod");
    } else {
      inner = `
        <h3>${L === "he" ? "5 מונחי יסוד בסעיף" : L === "en" ? "5 Core Source Terms" : "5 termes-sources conservés"}</h3>
        ${D.glossary
          .map(
            (g) => `
            <div class="info-box">
              <strong lang="he" dir="rtl" style="font-family:var(--hebrew);font-size:21px">${esc(g.term)}</strong>
              <small style="color:var(--muted)"> [${rich(g.src[L])}]</small>
              <div>${rich(g[L])}</div>
            </div>`
          )
          .join("")}
        <h3>${L === "he" ? "מילון ראשי תיבות בסעיף ובמשנה ברורה" : L === "en" ? "Abbreviation Decoder (ראשי תיבות)" : "Décodeur des abréviations (ראשי תיבות) du séif"}</h3>
        <div class="two-col">
          ${Object.entries(D.abbrevs)
            .map(
              ([k, a]) => `
              <div class="info-box">
                <strong lang="he" dir="rtl" style="font-family:var(--hebrew);font-size:20px">${esc(k)} → ${esc(a.full)}</strong>
                ${L !== "he" ? `<small> (${esc(pronOf(a.pron))})</small>` : ""}
                <div class="note-sm">${rich(a[L] || a.fr)}</div>
              </div>`
            )
            .join("")}
        </div>`;
    }

    openDialog(
      I18N[L].navSefer,
      `<div class="row-wrap" style="margin-bottom:14px">
        ${tabs.map(([id, lbl]) => `<button type="button" class="btn btn-sm" data-act="seferTab:${id}" aria-pressed="${tab === id}">${esc(lbl)}</button>`).join("")}
      </div>${inner}`,
      () => showSeferModal(tab)
    );
  }

  function buildRavDraftText() {
    const v = Object.fromEntries(
      Object.keys(RAV_OPTS).map((k) => [k, (RAV_OPTS[k][Number(st.ravVars[k])] || RAV_OPTS[k][0])[st.lang]])
    );
    if (st.lang === "en") {
      return `Hello Rabbi,\nWhile studying Shulchan Aruch, Orach Chayim, Siman 253 (רנ״ג), Seif 1 (Shehiyah), I would like to ask a practical question for my kitchen:\n- Timing & action: ${v.moment}\n- Appliance & controls: ${v.appliance}\n- State of the dish: ${v.food}\n- Family custom / tradition: ${v.tradition}\n\nMy specific question: `;
    }
    if (st.lang === "he") {
      return `שלום כבוד הרב,\nבעקבות לימוד שולחן ערוך אורח חיים סימן רנ״ג סעיף א׳ (דיני שהייה), אשמח לשאול למעשה:\n- זמן ופעולה: ${v.moment}\n- סוג המכשיר והווסת: ${v.appliance}\n- מצב התבשיל: ${v.food}\n- מנהג המשפחה: ${v.tradition}\n\nהשאלה שלי: `;
    }
    return `Bonjour Rav,\nEn étudiant le Choulhan Aroukh, Ora’h Haïm, siman 253 (רנ״ג), séif 1 (Chéhiya), je souhaite vérifier l’application pratique pour mon cas :\n- Moment & geste : ${v.moment}\n- Appareil & réglage : ${v.appliance}\n- État du plat : ${v.food}\n- Coutume / tradition familiale : ${v.tradition}\n\nMa question précise : `;
  }

  function showPlataModal() {
    const L = st.lang;
    if (!st.ravDraft) st.ravDraft = buildRavDraftText();
    openDialog(
      I18N[L].navPlata,
      `<div class="warn-box">
        <strong>${L === "he" ? "גבול מפורש בין לימוד המקור להלכה למעשה" : L === "en" ? "Explicit Boundary Between Source Study & Practical Halacha" : "Limite explicite : du foyer à braises (כירה) aux appareils modernes"}</strong>
        <p class="note-sm" style="margin:5px 0 0">${
          L === "he"
            ? "השולחן ערוך דן בכירה של גחלים. פלטה חשמלית, בלעך, כיריים עם כפתורים או סיר בישול איטי נידונים בפוסקי זמננו (ספרדים, אשכנזים וחב״ד) לפי 4 משתנים. הפיילוט אינו פוסק — הכן כאן את שאלתך לרב."
            : L === "en"
            ? "The Shulchan Aruch speaks of a coal stove. Electric platas, blechs, gas knobs, and slow cookers are debated by contemporary Sephardic, Ashkenazi, and Chabad decisors across 4 variables. Never generalize — use this checklist to ask a Rabbi."
            : "Le Choulhan Aroukh parle d’un foyer à braises (כירה). Savoir comment une plata électrique, un blech, une plaque à thermostat ou une mijoteuse s’y articulent dépend des décisionnaires contemporains et de ta tradition familiale. Ne généralise jamais une réponse : coche tes 4 variables pour préparer ta question."
        }</p>
      </div>

      <h3>1. ${L === "he" ? "בחר את 4 המשתנים של המקרה שלך" : L === "en" ? "Select the 4 variables of your case" : "Précise les 4 variables de ton cas"}</h3>
      <div class="two-col">
        ${[
          ["moment", T("Moment & geste", "Timing & act", "זמן ופעולה")],
          ["appliance", T("Appareil & commande", "Appliance & controls", "מכשיר ופקדים")],
          ["food", T("État du plat", "State of food", "מצב התבשיל")],
          ["tradition", T("Tradition / coutume familiale", "Tradition / Custom", "מסורת / מנהג")]
        ].map(([k, label], n) => `
        <label class="field">${n + 1}. ${esc(label)}
          <select class="select-input" data-ravvar="${k}">
            ${RAV_OPTS[k].map((o, i) => `<option value="${i}" ${Number(st.ravVars[k]) === i ? "selected" : ""}>${esc(o[L])}</option>`).join("")}
          </select>
        </label>`).join("")}
      </div>

      <label class="field">
        2. ${L === "he" ? "טיוטה אישית לשליחה לרב שלך (שום דבר לא נשלח אוטומטית)" : L === "en" ? "Private draft for your Rabbi (nothing is sent automatically)" : "Brouillon privé pour ton Rav (rien n’est envoyé automatiquement)"}
        <textarea id="rav-draft-area" rows="6" data-field="ravDraft">${esc(st.ravDraft)}</textarea>
      </label>
      <div class="row-wrap">
        <button type="button" class="btn btn-sm" data-act="refreshRavDraft">${L === "he" ? "עדכן טיוטה מהמשתנים" : L === "en" ? "Update draft from variables" : "Mettre à jour avec les 4 variables"}</button>
        <button type="button" class="btn btn-sm btn-primary" data-act="copyRavDraft">${L === "he" ? "העתק טיוטה" : L === "en" ? "Copy draft" : "Copier ma question"}</button>
        <a class="btn btn-sm btn-ghost" href="${esc(D.meta.ravAskUrl)}" target="_blank" rel="noopener noreferrer">ravabichid.org/halakha ↗</a>
        <span id="rav-copied" class="note-sm" role="status"></span>
      </div>

      <h3 style="margin-top:18px">3. ${L === "he" ? "תשובות מעשיות לעיון (בהקשרן הפרטי)" : L === "en" ? "Contextualized Practical Q&As (read in their specific tradition)" : "Réponses rabbiniques existantes à lire dans leur contexte précis"}</h3>
      ${D.meta.ravLinks
        .map(
          (r) => `
          <div class="info-box">
            <span class="layer-tag tag-pedagogy">${esc(r.tradition[L])}</span>
            <div style="margin-top:4px"><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(r.title[L])} ↗</strong></a></div>
            <div class="note-sm">${esc(r.note[L])}</div>
          </div>`
        )
        .join("")}
      <p class="note-sm">${
        L === "he"
          ? "הערת שקיפות: הקישורים למעלה הם מאתר הרב מיכאל אבישיד (מסורת ספרדית). ללומדים בני מסורת אשכנז או חב״ד מומלץ להפנות את הטיוטה לרב הפוסק לפי מנהגם."
          : L === "en"
          ? "Transparency note: the Q&As linked above are by Rav Michaël Abichid (Sephardic tradition). Ashkenazi and Chabad learners should send their copied draft to a Rabbi of their own tradition."
          : "Note d’honnêteté : les réponses liées ci-dessus émanent du Rav Michaël Abichid (tradition séfarade). Pour un usage ashkénaze ou Habad, copie ton brouillon ci-dessus pour l’adresser au Rav de ta communauté."
      }</p>`
    );
  }

  function showHavroutaModal(lineIdx = 0) {
    const L = st.lang;
    const modes = {
      fr: ["1. Explique-moi", "2. Fais-moi réfléchir", "3. Lis avec moi", "4. Contredis-moi", "5. Interroge-moi", "6. Je t’enseigne"],
      en: ["1. Explain", "2. Make me think", "3. Read together", "4. Challenge me", "5. Quiz me", "6. Let me teach"],
      he: ["1. הסבר לי", "2. גרום לי לחשוב", "3. קרא איתי", "4. הקשה עליי", "5. בחן אותי", "6. אני מלמד"]
    }[L];

    /* prompts[posture][maillon]. Les versions anglaise et hébraïque traduisent le français :
       ajoutées le 31 décembre 2026, non relues (relecture rabbinique en attente). */
    const prompts = {
      fr: [
        [
          "On parle ici de déposer un plat avant Chabbat (מבע״י) dans le but de le maintenir sur la kira. Ne t’arrête pas au mot אסור : la suite immédiate ouvre l’exception.",
          "Les deux marmites ont déjà fini de cuire (נתבשל כל צרכו). Toute la différence se joue sur les deux derniers mots : ורע לו.",
          "Voici la clé psychologique : דליכא למיחש שמא יחתה — l’interdit de Chéhiya protège contre le réflexe d’attiser les braises."
        ],
        [
          "Quelle différence fais-tu entre poser un plat vendredi après-midi pour le réchauffer avant Chabbat et le poser להשהותו עליה ?",
          "Si continuer à chauffer abîme ton plat, quel geste sur les braises n’auras-tu jamais envie de faire pendant Chabbat ?",
          "Pourquoi le Choulhan Aroukh prend-il la peine d’écrire la raison (דליכא למיחש…) au lieu de donner seulement la règle ?"
        ],
        [
          "Coupe en 2 : [אסור ליתן עליה תבשיל] puis [מבע״י להשהותו עליה]. Repère la répétition de עליה.",
          "Marque une pause après נתבשל כל צרכו. Lis ensuite והוא מצטמק, mets la petite note (פי׳ הולך וחסר) entre parenthèses vocales, et conclus sur ורע לו.",
          "Détache l’araméen דְּלֵיכָּא לְמֵיחַשׁ (« car il n’y a pas à craindre ») de l’hébreu שֶׁמָּא יְחַתֶּה (« qu’il n’attise »)."
        ],
        [
          "Objection : « Puisque le geste est fait vendredi avant la nuit (מבע״י), il n’y a aucune action pendant Chabbat ! » — Comment le maillon 3 va-t-il répondre ?",
          "Objection : « Dès qu’un plat est cuit à 100 %, il n’y a plus de cuisson possible, donc tout devrait être permis ! » — Quel mot du texte réfute cette idée dans la 1re opinion ?",
          "Objection : « Et si le plat est seulement à moitié cuit ? » — Prépare-toi : c’est exactement le débat entre la 1re opinion et וי״א (Ben Drousaï) !"
        ],
        [
          "Sans regarder la glose, quelle abréviation de cette ligne signifie « tant qu’il fait encore jour » ?",
          "Quels sont les deux mots hébreux qui traduisent « entièrement (tout son besoin) » ?",
          "Quel est le verbe exact qui signifie « il attisera [les braises] » ?"
        ],
        [
          "Explique en une phrase à un débutant ce que veut dire « Chéhiya » d’après les 7 mots de cette ligne.",
          "Donne un exemple concret de plat de cuisine qui « s’abîme en réduisant » et un plat qui « se bonifie en mijotant ».",
          "Résume le lien entre « ורע לו » et « שמא יחתה » comme si tu le racontais à table."
        ]
      ],
      en: [
        [
          "This is about placing a dish before Shabbat (מבע״י) in order to keep it on the kirah. Do not stop at the word אסור: the very next words open the exception.",
          "Both pots have already finished cooking (נתבשל כל צרכו). The whole difference turns on the last two words: ורע לו.",
          "Here is the psychological key: דליכא למיחש שמא יחתה — the restriction on Shehiyah guards against the reflex of stoking the coals."
        ],
        [
          "What difference do you see between placing a dish on Friday afternoon to warm it before Shabbat and placing it להשהותו עליה?",
          "If further heating spoils your dish, which act on the coals will you never feel like doing on Shabbat?",
          "Why does the Shulchan Aruch take the trouble to write the reason (דליכא למיחש…) instead of giving only the rule?"
        ],
        [
          "Split it in two: [אסור ליתן עליה תבשיל] then [מבע״י להשהותו עליה]. Notice that עליה is repeated.",
          "Pause after נתבשל כל צרכו. Then read והוא מצטמק, voice the small note (פי׳ הולך וחסר) as an aside, and close on ורע לו.",
          "Separate the Aramaic דְּלֵיכָּא לְמֵיחַשׁ (“for there is no need to fear”) from the Hebrew שֶׁמָּא יְחַתֶּה (“lest he stoke”)."
        ],
        [
          "Objection: “Since the act is done on Friday before nightfall (מבע״י), nothing is done on Shabbat itself!” — How will clause 3 (the reason) answer?",
          "Objection: “Once a dish is 100% cooked, no further cooking is possible, so everything should be permitted!” — Which word of the text refutes this idea in the 1st opinion?",
          "Objection: “And what if the dish is only half cooked?” — Get ready: this is exactly the debate between the 1st opinion and וי״א (Ben Drusai)!"
        ],
        [
          "Without looking at the gloss, which abbreviation in this line means “while it is still day”?",
          "Which two Hebrew words mean “fully (all it needs)”?",
          "Which exact verb means “he will stoke [the coals]”?"
        ],
        [
          "Explain in one sentence to a beginner what “Shehiyah” means, based on the 7 words of this line.",
          "Give a concrete example of a dish that “is spoiled by reducing” and of one that “improves as it simmers”.",
          "Sum up the link between “ורע לו” and “שמא יחתה” as if you were telling it at the table."
        ]
      ],
      he: [
        [
          "מדובר כאן בהנחת תבשיל לפני שבת (מבע״י) כדי להשהותו על הכירה. אל תעצור במילה אסור: ההמשך המיידי פותח את היוצא מן הכלל.",
          "שתי הקדירות כבר התבשלו לגמרי (נתבשל כל צרכו). כל ההבדל תלוי בשתי המילים האחרונות: ורע לו.",
          "זה המפתח להבנה: דליכא למיחש שמא יחתה — איסור השהייה בא למנוע את הדחף לחתות בגחלים."
        ],
        [
          "מה ההבדל, לדעתך, בין הנחת תבשיל ביום שישי אחר הצהריים כדי לחממו לפני שבת לבין הנחתו להשהותו עליה?",
          "אם המשך החימום מקלקל את התבשיל שלך, איזו פעולה בגחלים לא תרצה לעשות בשבת?",
          "מדוע השולחן ערוך טורח לכתוב את הטעם (דליכא למיחש…) ואינו מסתפק בדין לבדו?"
        ],
        [
          "חלק לשניים: [אסור ליתן עליה תבשיל] ואחר כך [מבע״י להשהותו עליה]. שים לב לחזרה על המילה עליה.",
          "עצור אחרי נתבשל כל צרכו. קרא אחר כך והוא מצטמק, אמור את ההערה הקטנה (פי׳ הולך וחסר) כמאמר מוסגר, וסיים במילים ורע לו.",
          "הפרד בין הלשון הארמית דְּלֵיכָּא לְמֵיחַשׁ (כלומר: אין לחשוש) לבין הלשון העברית שֶׁמָּא יְחַתֶּה."
        ],
        [
          "קושיה: הרי המעשה נעשה ביום שישי לפני החשכה (מבע״י), ואין שום פעולה בשבת עצמה! — כיצד תענה על כך החוליה השלישית (הטעם)?",
          "קושיה: משעה שהתבשיל מבושל לגמרי אין בו עוד בישול, ואם כן הכול צריך להיות מותר! — איזו מילה בלשון הסעיף סותרת זאת לפי הדעה הראשונה?",
          "קושיה: ומה אם התבשיל מבושל רק למחצה? — התכונן: זו בדיוק המחלוקת בין הדעה הראשונה לבין וי״א (מאכל בן דרוסאי)!"
        ],
        [
          "בלי להציץ בפירוש: אילו ראשי תיבות בשורה זו מציינים את הזמן שלפני כניסת השבת?",
          "אילו שתי מילים בשורה פירושן שהתבשיל מבושל לגמרי?",
          "מהו הפועל שבו מתואר החשש, שהאדם יעשה מעשה בגחלים?"
        ],
        [
          "הסבר למתחיל במשפט אחד מהי שהייה, על פי שבע המילים שבשורה זו.",
          "תן דוגמה מוחשית לתבשיל שהצמצום מקלקל אותו, ולתבשיל שהצמצום משביח אותו.",
          "סכם את הקשר בין «ורע לו» לבין «שמא יחתה» כאילו אתה מספר זאת ליד השולחן."
        ]
      ]
    }[L];

    const seg = D.segments[lineIdx] || D.segments[0];
    openDialog(
      L === "he" ? "חברותא מודרכת (6 מצבים)" : L === "en" ? "Guided Chavruta (6 Modes)" : "Ma Havrouta guidée (6 postures d’étude)",
      `<p class="note-sm">${L === "he" ? "אימון מובנה על השורה הנוכחית (הערותיך נשמרות אוטומטית בסיכום ובדרכון):" : L === "en" ? "Structured practice on this clause (your notes are saved to your Summary & Passport):" : "Entraînement borné aux sources sur ce maillon (tes notes sont conservées dans ton Bilan et ton Passeport) :"}</p>
      <div class="row-wrap" style="margin-bottom:10px">
        ${modes.map((m, i) => `<button type="button" class="btn btn-sm" data-act="havMode:${lineIdx}:${i}" aria-pressed="${st.havroutaMode === i}">${esc(m)}</button>`).join("")}
      </div>
      ${heBlock(st.nikud ? seg.he : seg.hePlain)}
      ${renderAbbrBanner()}
      <div class="inspector-box">${rich(prompts[st.havroutaMode][lineIdx])}</div>
      ${
        st.havroutaMode === 4
          ? `<details class="fold"><summary>${L === "he" ? "הצג תשובה" : L === "en" ? "Show answer" : "Voir le mot attendu"}</summary>${heBlock(["מבע״י (מבעוד יום)", "כל צרכו", "יחתה"][lineIdx])}</details>`
          : ""
      }
      <label class="field">
        ${L === "he" ? "הערת החברותא שלי על שורה זו:" : L === "en" ? "My Chavruta note on this line:" : "Ma note personnelle sur ce maillon :"}
        <textarea rows="3" data-thought="${lineIdx}" placeholder="${L === "he" ? "כתוב כאן…" : L === "en" ? "Write your reflection…" : "Note ton idée, ta question ou ton exemple…"}">${esc(st.thoughts[lineIdx] || "")}</textarea>
      </label>`,
      () => showHavroutaModal(lineIdx)
    );
  }

  /* Passeport, Révision espacée J+1/3/7/21 & Défi J+7 */
  /* Chaque carte : [question, options, indice de la bonne réponse]. Une option en hébreu vaut pour les
     trois langues. Versions anglaise et hébraïque ajoutées le 31 décembre 2026, non relues. */
  const REVIEW_DECK = {
    lab: [
      { fr: "« Réduire lui nuit » en hébreu :", en: "“Reducing harms it” in Hebrew:", he: "איזה ביטוי בסעיף פירושו שהצמצום מזיק לתבשיל?" },
      ["ויפה לו", "ורע לו", "כל צרכו"], 1
    ],
    feu: [
      { fr: "Que signifie « קטם » dans Ora’h Haïm 253:1 (רנ״ג) ?", en: "What does “קטם” mean in Orach Chayim 253:1 (רנ״ג)?", he: "מה פירוש «קטם» באורח חיים רנ״ג, א׳?" },
      [
        { fr: "Retirer toutes les braises", en: "Remove all the coals", he: "להוציא את כל הגחלים" },
        { fr: "Recouvrir les braises de cendre", en: "Cover the coals with ash", he: "לכסות את הגחלים באפר" },
        { fr: "Allumer le four", en: "Light the oven", he: "להדליק את התנור" }
      ], 1
    ],
    avis: [
      { fr: "Que signifie l’abréviation « וי״א » ?", en: "What does the abbreviation “וי״א” stand for?", he: "מה פירוש ראשי התיבות «וי״א»?" },
      [
        { fr: "ויש אומרים (Et certains disent)", en: "ויש אומרים (And some say)", he: "ויש אומרים" },
        { fr: "אם כן (Si c’est ainsi)", en: "אם כן (If so)", he: "אם כן" },
        { fr: "פירוש (Explication)", en: "פירוש (Explanation)", he: "פירוש" }
      ], 0
    ],
    defi: [
      { fr: "Que signifie « חי שלא נתבשל כלל » ?", en: "What does “חי שלא נתבשל כלל” mean?", he: "מה פירוש «חי שלא נתבשל כלל»?" },
      [
        { fr: "Cru, qui n’a pas cuit du tout", en: "Raw, not cooked at all", he: "תבשיל חי, שלא התחיל להתבשל" },
        { fr: "Entièrement cuit", en: "Fully cooked", he: "מבושל לגמרי" },
        { fr: "Cuit à moitié", en: "Half cooked", he: "מבושל למחצה" }
      ], 0
    ],
    reconstruire: [
      { fr: "Quelle expression exprime la crainte d’attiser ?", en: "Which expression states the concern of stoking?", he: "איזה ביטוי מבטא את החשש מחיתוי בגחלים?" },
      ["מבעוד יום", "שמא יחתה", "מאכל בן דרוסאי"], 1
    ]
  };
  const tl = (x) => (typeof x === "string" ? x : x[st.lang] || x.fr);
  let revQueue = [], revCurrent = null, revRetry = false;

  function dueTimestamp(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    d.setHours(0, 0, 0, 0);
    return +d;
  }

  function fmtDate(ts) {
    return new Date(ts).toLocaleDateString(st.lang === "he" ? "he-IL" : st.lang === "en" ? "en-US" : "fr-FR", {
      day: "numeric",
      month: "short"
    });
  }

  function recordCompletion() {
    if (!st.weekDue) st.weekDue = dueTimestamp(7);
    if (!st.done) {
      st.done = true;
      const answeredKeys = Object.keys(st.answers);
      const rightCount = answeredKeys.filter((k) => st.firstTry[k]).length;
      st.records.push({
        when: Date.now(),
        len: TIMES[st.length],
        profile: st.profile,
        right: rightCount,
        total: answeredKeys.length,
        teach: st.teach || "",
        attempt: st.attempt || ""
      });
      for (const k of Object.keys(REVIEW_DECK)) {
        if (answeredKeys.includes(k) || st.bypassed[k]) {
          if (!st.cards[k] || !st.firstTry[k]) {
            st.cards[k] = { due: dueTimestamp(1), level: 0 };
          }
        }
      }
      if (! Object.keys(st.cards).length) {
        st.cards.lab = { due: dueTimestamp(1), level: 0 };
        st.cards.defi = { due: dueTimestamp(1), level: 0 };
      }
    }
    st.active = false;
    save();
  }

  function showPassportModal() {
    const L = st.lang;
    const cards = Object.entries(st.cards);
    const thoughts = Object.entries(st.thoughts).filter(([, v]) => v && v.trim());

    openDialog(
      I18N[L].navPassport,
      `<div class="two-col">
        <div class="ok-box"><strong style="font-size:24px;display:block">${st.records.length}</strong>${L === "he" ? "מפגשי לימוד שהושלמו" : L === "en" ? "Completed study sessions" : "Séances terminées"}</div>
        <div class="info-box"><strong style="font-size:24px;display:block">${st.known.length}</strong>${L === "he" ? "ביטויים מוכרים" : L === "en" ? "Recognized Hebrew expressions" : "Expressions reconnues"}</div>
      </div>

      ${
        st.weekDue
          ? `<div class="inspector-box">
              <div class="row-wrap" style="justify-content:space-between">
                <div>
                  <strong>🎯 ${L === "he" ? "אתגר העברה ליום 7" : L === "en" ? "Day-7 Transfer Challenge" : "Défi de lecture à J+7"}</strong>
                  <div class="note-sm">${st.weekDue <= Date.now() ? (L === "he" ? "מוכן לבדיקה!" : L === "en" ? "Ready now!" : "Disponible dès maintenant !") : `${L === "he" ? "מתוכנן ל-" : L === "en" ? "Scheduled for " : "Prévu le "}${fmtDate(st.weekDue)}`}</div>
                </div>
                <button type="button" class="btn btn-sm btn-primary" data-act="openWeek">${L === "he" ? "פתח אתגר יום 7" : L === "en" ? "Open Day-7 phrase" : "Tester la phrase J+7"}</button>
              </div>
            </div>`
          : ""
      }

      <h3>🔁 ${L === "he" ? "חזרה מרווחת (1, 3, 7, 21 ימים · ללא ענישה בשבת)" : L === "en" ? "Spaced Review (1, 3, 7, 21 days · Shabbat-friendly)" : "Révision espacée (1, 3, 7 et 21 jours · sans pénalité Chabbat)"}</h3>
      ${
        cards.length
          ? `<ul>${cards.map(([k, c]) => `<li><strong>${esc(I18N[L].stepNames[k] || k)}</strong> · ${fmtDate(c.due)} ${c.last ? `(${esc(c.last === "retry" ? T("avec 2e essai", "on 2nd try", "בניסיון שני") : T("du 1er coup", "first try", "בניסיון ראשון"))})` : ""}</li>`).join("")}</ul>
             <button type="button" class="btn btn-sm btn-amber" data-act="openReview">${L === "he" ? "התחל חזרה מהירה" : L === "en" ? "Start quick review" : "Lancer une révision express"}</button>`
          : `<p class="note-sm">${L === "he" ? "סיים מפגש לימוד כדי ליצור כרטיסי חזרה." : L === "en" ? "Finish a session to generate review cards." : "Termine une séance pour créer tes cartes de révision."}</p>`
      }

      ${
        thoughts.length
          ? `<h3 style="margin-top:16px">📝 ${L === "he" ? "מחברת החברותא שלי" : L === "en" ? "My Chavruta Notebook" : "Mes notes de Havrouta"}</h3>
             ${thoughts.map(([k, v]) => `<div class="info-box"><small><strong>${T("Maillon", "Clause", "חוליה")} ${Number(k) + 1} :</strong> ${esc(v)}</small></div>`).join("")}`
          : ""
      }

      <label class="field">
        ${L === "he" ? "הערות אישיות ושאלות להמשך:" : L === "en" ? "Personal study journal:" : "Mon carnet personnel :"}
        <textarea rows="2" data-field="personalNote">${esc(st.personalNote)}</textarea>
      </label>

      ${
        st.records.length
          ? `<details class="fold"><summary>${L === "he" ? "היסטוריית מפגשים" : L === "en" ? "Session history" : "Historique de mes séances"}</summary>
              ${st.records.slice().reverse().map((r) => `<p class="note-sm">• ${fmtDate(r.when)} · ${r.len} ${SITE[L].min} (${esc(I18N[L].profiles[r.profile]?.title || r.profile)}) · ${r.right}/${r.total} — ${esc(r.teach || r.attempt || "")}</p>`).join("")}
            </details>`
          : ""
      }

      <div class="row-wrap" style="justify-content:space-between;margin-top:14px">
        <small class="note-sm">${L === "he" ? "נשמר מקומית בדפדפן זה בלבד." : L === "en" ? "Stored locally in this browser only." : "Sauvegardé localement dans ce navigateur uniquement."}</small>
        <button type="button" class="btn btn-sm btn-ghost" data-act="wipeV5">${L === "he" ? "מחיקת נתוני הפיילוט" : L === "en" ? "Clear this pilot’s data" : "Effacer mes données de ce pilote"}</button>
      </div>`
    );
  }

  function startReviewModal(fresh = true) {
    if (fresh) {
      revQueue = Object.keys(st.cards).filter((k) => REVIEW_DECK[k] && st.cards[k].due <= Date.now());
      if (!revQueue.length) revQueue = Object.keys(st.cards).filter((k) => REVIEW_DECK[k]);
    }
    if (!revQueue.length) {
      return openDialog(T("Révision express", "Quick review", "חזרה מהירה"), `<p>${T("Toutes tes cartes sont à jour !", "All your cards are up to date!", "כל הכרטיסים שלך מעודכנים!")}</p><button type="button" class="btn btn-primary" data-act="openPassport">${T("Retour au passeport", "Back to passport", "חזרה לדרכון")}</button>`);
    }
    revCurrent = revQueue.shift();
    revRetry = false;
    const [q, opts] = REVIEW_DECK[revCurrent];
    openDialog(
      T("Révision express", "Quick review", "חזרה מהירה"),
      `<p><strong>${rich(tl(q))}</strong></p>
       <div class="choice-list">
         ${opts.map((o, i) => `<button type="button" class="choice-opt" data-act="revPick:${i}"><i>${"ABC"[i]}</i><span>${rich(tl(o))}</span></button>`).join("")}
       </div>
       <p id="rev-fb" class="note-sm" role="status"></p>`
    );
  }

  function handleReviewPick(idx) {
    const [, opts, right] = REVIEW_DECK[revCurrent];
    if (idx !== right) {
      revRetry = true;
      const fb = $("#rev-fb");
      if (fb) fb.textContent = T("Pas tout à fait — essaie une autre option.", "Not quite — try another option.", "לא בדיוק — נסה אפשרות אחרת.");
      return;
    }
    const card = st.cards[revCurrent];
    if (card) {
      card.level = revRetry ? 0 : Math.min((card.level || 0) + 1, 3);
      card.due = dueTimestamp([1, 3, 7, 21][card.level]);
      card.last = revRetry ? "retry" : "first";
      save();
    }
    openDialog(
      revRetry ? T("Retrouvé !", "Got it!", "מצאת!") : T("Bravo, du 1er coup !", "Well done, first try!", "כל הכבוד, בניסיון ראשון!"),
      `<div class="ok-box">${rich(tl(opts[idx]))}</div>
       <p class="note-sm">${T("Prochaine révision programmée le", "Next review scheduled for", "החזרה הבאה נקבעה לתאריך")} ${fmtDate(card.due)}.</p>
       <button type="button" class="btn btn-primary" data-act="${revQueue.length ? "nextReview" : "openPassport"}">${revQueue.length ? T("Carte suivante →", "Next card →", "לכרטיס הבא ←") : T("Terminer →", "Finish →", "סיום ←")}</button>`
    );
  }

  function showWeekChallengeModal() {
    const phrase = "אבל אם נתבשל קצת ולא נתבשל כל צרכו";
    /* Versions anglaise et hébraïque ajoutées le 31 décembre 2026, non relues */
    const opts = [
      T("Il est entièrement cuit.", "It is fully cooked.", "הוא מבושל לגמרי."),
      T("Il n’a pas cuit du tout.", "It has not cooked at all.", "הוא לא התבשל כלל."),
      T("Il a commencé à cuire un peu, sans être entièrement cuit.", "It has begun to cook a little, without being fully cooked.", "הוא התחיל להתבשל מעט, אך לא התבשל לגמרי.")
    ];
    openDialog(
      T("Défi J+7 · Lecture autonome d’une autre ligne du séif", "Day-7 Challenge · Reading another line of the seif on your own", "אתגר יום 7 · קריאה עצמאית של שורה נוספת בסעיף"),
      `${heBlock("… " + phrase + " …")}
       <p>${T("Sans aide, quel est l’état de ce plat dans la suite du séif ? Écris d’abord ton essai avant de débloquer les choix :", "Without help, what is the state of this dish in the continuation of the seif? Write your own attempt first, before unlocking the choices:", "בלי עזרה: מה מצב התבשיל בהמשך הסעיף? כתוב תחילה את הניסיון שלך, ורק אחר כך פתח את האפשרויות:")}</p>
       <label class="field">${T("Mon essai de traduction", "My attempt at a translation", "ניסיון התרגום שלי")}
         <textarea rows="2" data-field="weekWrite" placeholder="${T("Avec tes mots…", "In your own words…", "במילים שלך…")}">${esc(st.weekWrite)}</textarea>
       </label>
       ${
         !st.weekOpen
           ? `<button type="button" class="btn btn-primary" data-act="unlockWeek">${T("Comparer mon interprétation →", "Compare my reading →", "השוואת ההבנה שלי ←")}</button><p id="week-msg" class="note-sm" role="status"></p>`
           : `<div class="choice-list">
                ${opts.map((o, i) => `<button type="button" class="choice-opt" data-act="weekPick:${i}" aria-pressed="${st.weekAnswer === i}"><i>${"ABC"[i]}</i><span>${esc(o)}</span></button>`).join("")}
              </div>
              ${
                st.weekAnswer != null
                  ? `<div class="${st.weekAnswer === 2 ? "ok-box" : "warn-box"}" role="status">
                      <strong>${st.weekAnswer === 2 ? T("✓ Exact !", "✓ Correct!", "✓ נכון!") : T("À comparer :", "Compare:", "להשוואה:")}</strong> ${rich(T(
                        "« נתבשל קצת » = il a cuit un peu ; « ולא נתבשל כל צרכו » = et n’a pas cuit entièrement. C’est le cas où la 1re opinion craint particulièrement qu’on attise les braises.",
                        "“נתבשל קצת” = it has cooked a little; “ולא נתבשל כל צרכו” = and has not fully cooked. This is the case where the 1st opinion is particularly concerned that one may stoke the coals.",
                        "«נתבשל קצת» — התבשל מעט; «ולא נתבשל כל צרכו» — ולא התבשל לגמרי. זהו המקרה שבו הדעה הראשונה חוששת במיוחד שמא יחתה בגחלים."
                      ))}
                    </div>`
                  : ""
              }`
       }`,
      () => showWeekChallengeModal()
    );
  }

  function showStudioModal() {
    openDialog(
      "Studio voix (outil éditeur · Prise A / B)",
      `<p class="note-sm">Outil réservé aux essais de narration d’introduction (déplacé hors de l’en-tête élève pour ne pas interrompre l’étude).</p>
       <div class="two-col">
         ${[0, 1]
           .map(
             (i) => `
             <div class="info-box">
               <strong>Prise ${i ? "B" : "A"}</strong>
               <div id="studio-slot-${i}" style="margin:8px 0">${studioTakes[i] ? `<audio controls src="${studioTakes[i].src}" style="width:100%"></audio>` : "<small>Aucune prise</small>"}</div>
               <button type="button" class="btn btn-sm" data-act="studioMic:${i}">${studioMic ? "■ Arrêter" : "● Enregistrer"}</button>
             </div>`
           )
           .join("")}
       </div>
       <p id="studio-status" class="note-sm" role="status"></p>`
    );
  }

  /* ---------- RENDU GLOBAL & PRÉSERVATION DU FOCUS ---------- */

  function focusSelector(el) {
    if (!el || el === document.body) return null;
    if (el.id) return `#${CSS.escape(el.id)}`;
    if (el.dataset?.act) return `[data-act="${CSS.escape(el.dataset.act)}"]`;
    if (el.dataset?.field) return `[data-field="${CSS.escape(el.dataset.field)}"]`;
    return null;
  }

  function render(opts = {}) {
    save();
    const L = st.lang;
    const ui = I18N[L];
    const app = $("#app");

    const activeEl = document.activeElement;
    const hadFocus = activeEl && app.contains(activeEl);
    const savedSel = opts.focus || (hadFocus ? focusSelector(activeEl) : null);
    const caret = hadFocus && activeEl.tagName === "TEXTAREA" ? [activeEl.selectionStart, activeEl.selectionEnd] : null;

    document.documentElement.lang = L;
    document.documentElement.dir = ui.dir;
    document.title = SITE[L].docTitle;
    const dlgClose = $("#dlg-close");
    if (dlgClose) dlgClose.setAttribute("aria-label", SITE[L].close);
    document.body.classList.toggle("large-he", !!st.large);

    const stepKey = currentStep();
    const p = path();

    const stepViews = {
      cas: renderCas,
      eclaire: renderEclaire,
      m0: () => renderReadSegment("m0"),
      m1: () => renderReadSegment("m1"),
      m2: () => renderReadSegment("m2"),
      lab: renderLab,
      feu: renderFeu,
      avis: renderAvis,
      contraste: renderContraste,
      sefer: renderSeferStep,
      defi: renderDefi,
      reconstruire: renderReconstruire,
      dire: renderDire,
      bilan: renderBilan
    };

    app.innerHTML = `
      <header class="site-header">
        <button type="button" class="brand-btn" data-act="home" aria-label="DAAT · ${esc(ui.backHome)}">
          <span class="brand-seal" lang="he">דעת</span>
          <span class="brand-title">
            <strong>${esc(SITE[L].prefix)}<span style="color:var(--amber);font-weight:700">${esc(SITE[L].brand)}</span></strong>
            <small>${esc(ui.subBrand)}</small>
          </span>
        </button>

        <div class="top-tools">
          <span class="pending-pill">${esc(ui.pending)}</span>
          <div class="seg-bar" role="group" aria-label="${esc(SITE[L].langGroup)}">
            ${[
              ["fr", "FR"],
              ["en", "EN"],
              ["he", "עברית"]
            ]
              .map(([id, lbl]) => `<button type="button" data-act="lang:${id}" aria-pressed="${L === id}">${lbl}</button>`)
              .join("")}
          </div>
          <button type="button" class="btn btn-sm" data-act="toggleSize" aria-pressed="${st.large}" title="${esc(SITE[L].bigger)}" aria-label="${esc(SITE[L].bigger)}">A⁺</button>
          <button type="button" class="btn btn-sm" data-act="openSeferModal">${esc(ui.navSefer)}</button>
          <button type="button" class="btn btn-sm" data-act="openPlata">${esc(ui.navPlata)}</button>
          <button type="button" class="btn btn-sm" data-act="openPassport">${esc(ui.navPassport)}</button>
        </div>
      </header>

      ${storageWarn ? `<div class="warn-box" role="status">${esc(SITE[L].storage)}</div>` : ""}

      ${
        !st.home
          ? `<nav class="session-nav" aria-label="${esc(SITE[L].progress)}">
              <button type="button" class="btn btn-sm btn-ghost" data-act="home">${esc(ui.backHome)}</button>
              <strong>${TIMES[st.length]} ${SITE[L].min} · ${esc(ui.stepNames[stepKey])} (${st.pos + 1}/${p.length})</strong>
              <progress max="${p.length}" value="${st.pos + 1}"></progress>
              <div class="seg-bar" role="group" aria-label="${esc(SITE[L].modeGroup)}">
                <button type="button" data-act="profile:debutant" aria-pressed="${st.profile === "debutant"}">${L === "he" ? "מתחילים" : L === "en" ? "Beginner" : "Pas à pas"}</button>
                <button type="button" data-act="profile:avance" aria-pressed="${st.profile === "avance"}">${L === "he" ? "מתקדמים" : L === "en" ? "Advancing" : "Avancé"}</button>
              </div>
            </nav>`
          : ""
      }

      <main id="main-content">
        ${st.home ? renderHome() : `<article class="paper-card"><div id="step-anchor" tabindex="-1"></div>${stepViews[stepKey]()}</article>`}
      </main>

      <footer class="site-footer">
        <a class="btn btn-sm btn-ghost" href="${SITE[L].url}">${esc(SITE[L].back)}</a>
        <span>${esc(SITE[L].foot)}</span>
        <span>${esc(ui.pending)} · ${esc(SITE[L].noPsak)}</span>
        ${STUDIO ? `<button type="button" class="btn btn-sm btn-ghost" data-act="openStudio">🎙️ Studio voix (test)</button>` : ""}
      </footer>`;

    markHebrew(app);

    if (opts.stepChanged) {
      const h = $("#main-content h1");
      if (h) {
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      announce(`${ui.stepNames[stepKey]} — ${st.pos + 1} / ${p.length}`);
    } else if (savedSel) {
      const target = $(savedSel, app);
      if (target) {
        target.focus({ preventScroll: true });
        if (caret && target.tagName === "TEXTAREA") target.setSelectionRange(caret[0], caret[1]);
      }
    }
  }

  /* ---------- ÉVÉNEMENTS ---------- */

  document.addEventListener("input", (e) => {
    const f = e.target.dataset?.field;
    if (f) {
      st[f] = e.target.value;
      save();
      return;
    }
    const th = e.target.dataset?.thought;
    if (th != null) {
      st.thoughts[th] = e.target.value;
      save();
    }
  });

  document.addEventListener("change", (e) => {
    const rv = e.target.dataset?.ravvar;
    if (rv) {
      st.ravVars[rv] = Number(e.target.value);
      st.ravDraft = buildRavDraftText();
      const area = $("#rav-draft-area");
      if (area) area.value = st.ravDraft;
      save();
    }
  });

  async function toggleLearnerVoiceMemo() {
    if (rec?.state === "recording") {
      rec.stop();
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      rec = new MediaRecorder(stream);
      rec.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (voiceBlobUrl) URL.revokeObjectURL(voiceBlobUrl);
        voiceBlobUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" }));
        rec = null;
        render();
      };
      rec.start();
      setTimeout(() => { if (rec?.state === "recording") rec.stop(); }, 60000);
      render();
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      const ms = $("#mic-status");
      if (ms) ms.textContent = "Microphone indisponible : utilise la zone écrite juste au-dessus.";
    }
  }

  async function toggleStudioTake(slot) {
    if (studioMic?.state === "recording") {
      studioMic.stop();
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      studioMic = new MediaRecorder(stream);
      studioMic.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
      studioMic.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (studioTakes[slot]) URL.revokeObjectURL(studioTakes[slot].src);
        studioTakes[slot] = { src: URL.createObjectURL(new Blob(chunks, { type: studioMic.mimeType || "audio/webm" })) };
        studioMic = null;
        showStudioModal();
      };
      studioMic.start();
      const s = $("#studio-status");
      if (s) s.textContent = "Enregistrement en cours…";
      $(`[data-act="studioMic:${slot}"]`).textContent = "■ Arrêter";
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      const s = $("#studio-status");
      if (s) s.textContent = "Micro non disponible.";
    }
  }

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const raw = btn.dataset.act;
    const parts = raw.split(":");
    const act = parts[0];
    const arg1 = parts[1];
    const arg2 = parts[2];

    if (act === "lang") {
      st.lang = arg1;
      if (location.protocol !== "file:") {
        const u = new URL(location.href);
        if (st.lang === "fr") u.searchParams.delete("lang");
        else u.searchParams.set("lang", st.lang);
        history.replaceState(null, "", u);
      }
      render();
      return;
    }
    if (act === "toggleSize") {
      st.large = !st.large;
      render();
      return;
    }
    if (act === "profile") {
      st.profile = arg1;
      if (arg1 === "debutant") {
        st.nikud = true;
        st.phonetic = true;
        st.nuMode = false;
      } else {
        st.nikud = false;
        st.phonetic = false;
        st.nuMode = true;
      }
      render();
      return;
    }
    if (act === "length") {
      const oldStep = currentStep();
      st.length = Number(arg1);
      if (st.active) {
        const np = path();
        const idx = np.indexOf(oldStep);
        st.pos = idx >= 0 ? idx : Math.min(st.pos, np.length - 1);
      }
      render();
      return;
    }
    if (act === "startSession") {
      if (!st.active) {
        Object.assign(st, defaultSession(), { active: true, home: false });
      } else {
        st.home = false;
      }
      render({ stepChanged: true });
      return;
    }
    if (act === "resume") {
      st.home = false;
      render({ stepChanged: true });
      return;
    }
    if (act === "restartZero") {
      if (voiceBlobUrl) URL.revokeObjectURL(voiceBlobUrl);
      voiceBlobUrl = "";
      Object.assign(st, defaultSession(), { active: false, home: true });
      render();
      return;
    }
    if (act === "home") {
      st.home = true;
      render({ stepChanged: true });
      return;
    }
    if (act === "next") {
      st.pos = Math.min(st.pos + 1, path().length - 1);
      st.selectedWord = 0;
      st.decodedAbbr = null;
      render({ stepChanged: true });
      return;
    }
    if (act === "back") {
      st.pos = Math.max(st.pos - 1, 0);
      st.selectedWord = 0;
      st.decodedAbbr = null;
      render({ stepChanged: true });
      return;
    }
    if (act === "finish") {
      recordCompletion();
      st.pos = path().length - 1;
      render({ stepChanged: true });
      return;
    }
    if (act === "initial") {
      st.initial = Number(arg1);
      render();
      return;
    }
    if (act === "eclairePick") {
      st.eclairePick = Number(arg1);
      if (st.eclairePick === 2) st.eclaireFound = true;
      render();
      return;
    }
    if (act === "toggleNikud") {
      st.nikud = !st.nikud;
      render();
      return;
    }
    if (act === "togglePhonetic") {
      st.phonetic = !st.phonetic;
      render();
      return;
    }
    if (act === "toggleNu") {
      st.nuMode = !st.nuMode;
      render();
      return;
    }
    if (act === "word") {
      /* IMPORTANT : toucher un mot ouvre sa fiche en marge SANS jamais quitter le mode Texte nu ! */
      st.selectedWord = Number(arg1);
      render();
      return;
    }
    if (act === "know") {
      const w = raw.slice(5);
      if (st.known.includes(w)) st.known = st.known.filter((x) => x !== w);
      else st.known.push(w);
      render();
      return;
    }
    if (act === "abbr") {
      const abbrKey = raw.slice(5);
      st.decodedAbbr = st.decodedAbbr === abbrKey ? null : abbrKey;
      const dlg = $("#app-dialog");
      /* Dans une fenêtre : retracer CETTE fenêtre (la havrouta ne doit pas devenir le séfer) */
      if (dlg?.open) (modalRedraw || (() => showSeferModal("sefer")))();
      else render();
      return;
    }
    if (act === "closeAbbr") {
      const closed = st.decodedAbbr;
      st.decodedAbbr = null;
      const dlg = $("#app-dialog");
      const inDialog = !!dlg?.open;
      if (inDialog && modalRedraw) modalRedraw();
      else render();
      /* Le bouton ✕ a disparu : rendre le focus à l'abréviation qui avait ouvert le décodeur */
      const root = inDialog ? dlg : $("#app");
      const back = closed ? [...root.querySelectorAll("[data-act]")].find((b) => b.dataset.act === `abbr:${closed}`) : null;
      const fallback = inDialog ? dlg : $("#main-content h1");
      if (!back && fallback) fallback.tabIndex = -1;
      (back || fallback)?.focus({ preventScroll: true });
      return;
    }
    if (act === "dish") {
      st.dish = Number(arg1);
      render();
      return;
    }
    if (act === "fire") {
      st.fire = Number(arg1);
      render();
      return;
    }
    if (act === "quiz") {
      const qid = arg1;
      const pick = Number(arg2);
      const qz = getQuizzes()[qid];
      if (st.answers[qid] == null) {
        if (pick === qz.right) st.firstTry[qid] = true;
        else st.miss[qid] = true;
      }
      st.answers[qid] = pick;
      render();
      return;
    }
    if (act === "bypass") {
      st.bypassed[arg1] = true;
      st.miss[arg1] = true;
      if (currentStep() === "defi" && st.length === 0) {
        recordCompletion();
        st.pos = path().length - 1;
      } else {
        st.pos = Math.min(st.pos + 1, path().length - 1);
      }
      render({ stepChanged: true });
      return;
    }
    if (act === "hint") {
      st.hintLevel = Math.max(st.hintLevel, Number(arg1));
      render();
      return;
    }
    if (act === "revealDefi") {
      st.reveal = true;
      render();
      return;
    }
    if (act === "rate") {
      st.rating = Number(arg1);
      render();
      return;
    }
    if (act === "cidx") {
      st.contrastIdx = Number(arg1);
      render();
      return;
    }
    if (act === "toggleRelance") {
      const rk = st.contrastIdx === 0 ? "relanceA" : "relanceB";
      st[rk] = !st[rk];
      render();
      return;
    }
    if (act === "toggleSvara") {
      st.svaraOpen = !st.svaraOpen;
      render();
      return;
    }
    if (act === "recordVoice") {
      await toggleLearnerVoiceMemo();
      return;
    }
    if (act === "discardVoice") {
      if (voiceBlobUrl) URL.revokeObjectURL(voiceBlobUrl);
      voiceBlobUrl = "";
      render();
      return;
    }
    if (act === "selfEval") {
      st.selfEval = Number(arg1);
      render();
      return;
    }
    if (act === "copySheet") {
      const txt = shabbatTableText();
      try {
        await navigator.clipboard.writeText(txt);
        $("#sheet-copied").textContent = T(" ✓ Fiche copiée dans le presse-papiers !", " ✓ Card copied to the clipboard!", " ✓ הכרטיס הועתק ללוח!");
      } catch {
        $("#sheet-copied").textContent = T(" Presse-papiers indisponible dans ce contexte.", " Clipboard unavailable in this context.", " הלוח אינו זמין בהקשר זה.");
      }
      return;
    }
    if (act === "openSeferModal") {
      showSeferModal("sefer");
      return;
    }
    if (act === "seferTab") {
      showSeferModal(arg1);
      return;
    }
    if (act === "openPlata") {
      showPlataModal();
      return;
    }
    if (act === "refreshRavDraft") {
      st.ravDraft = buildRavDraftText();
      const area = $("#rav-draft-area");
      if (area) area.value = st.ravDraft;
      save();
      return;
    }
    if (act === "copyRavDraft") {
      try {
        await navigator.clipboard.writeText(st.ravDraft);
        $("#rav-copied").textContent = T("✓ Brouillon copié.", "✓ Draft copied.", "✓ הטיוטה הועתקה.");
      } catch {
        $("#rav-draft-area")?.select();
        $("#rav-copied").textContent = T("Sélectionné : copie avec Cmd+C ou Ctrl+C.", "Selected: copy with Cmd+C or Ctrl+C.", "הטקסט סומן: העתק בעזרת Cmd+C או Ctrl+C.");
      }
      return;
    }
    if (act === "openHavrouta") {
      showHavroutaModal(Number(arg1 || 0));
      return;
    }
    if (act === "havMode") {
      st.havroutaMode = Number(arg2);
      save();
      showHavroutaModal(Number(arg1));
      return;
    }
    if (act === "openPassport") {
      showPassportModal();
      return;
    }
    if (act === "openReview") {
      startReviewModal(true);
      return;
    }
    if (act === "nextReview") {
      startReviewModal(false);
      return;
    }
    if (act === "revPick") {
      handleReviewPick(Number(arg1));
      return;
    }
    if (act === "openWeek") {
      showWeekChallengeModal();
      return;
    }
    if (act === "unlockWeek") {
      if (!st.weekWrite?.trim()) {
        const m = $("#week-msg");
        if (m) m.textContent = T("Écris d’abord quelques mots, même si tu hésites.", "Write a few words first, even if you are unsure.", "כתוב קודם כמה מילים, גם אם אינך בטוח.");
        return;
      }
      st.weekOpen = true;
      save();
      showWeekChallengeModal();
      return;
    }
    if (act === "weekPick") {
      st.weekAnswer = Number(arg1);
      save();
      showWeekChallengeModal();
      return;
    }
    if (act === "wipeV5") {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
      return;
    }
    if (act === "openStudio") {
      showStudioModal();
      return;
    }
    if (act === "studioMic") {
      await toggleStudioTake(Number(arg1));
    }
  });

  $("#app-dialog")?.addEventListener("close", () => {
    modalRedraw = null;
    if (studioMic?.state === "recording") studioMic.stop();
  });

  render();
})();
