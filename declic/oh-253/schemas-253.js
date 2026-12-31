/**
 * DAAT V5 — Schémas pédagogiques vérifiés (FR / EN / HE)
 * 1. Repère chronologique (Chéhiya 253:1 / Hazara 253:2 / Placement initial 253:5 / Hatmana 257)
 * 2. Arbre logique complet de OH 253:1 (רנ״ג) (cuisson, braises, שמא יחתה, 1re opinion, 2e opinion וי״א, Rema)
 * 3. Coupe schématique de la Kira (כירה) en 3 états : braises découvertes, גרופה (vidée), קטומה (braises visibles sous cendre)
 * + Scène illustrée chaleureuse des deux marmites pour l'accueil et le laboratoire.
 *
 * Tous les schémas portent la mention explicite : « Schéma pédagogique · Non décisionnel · Relecture rabbinique en attente ».
 */

(function initSchemas() {
  const COALS = [
    { cx: 62, cy: 124, rx: 12, ry: 7.5, fill: "#c93b1f" },
    { cx: 82, cy: 126, rx: 13, ry: 6.5, fill: "#ef6f2e" },
    { cx: 102, cy: 123, rx: 13, ry: 8.5, fill: "#d94e28" },
    { cx: 122, cy: 126, rx: 12, ry: 6.5, fill: "#f08a2e" },
    { cx: 140, cy: 124, rx: 11, ry: 7.5, fill: "#c93b1f" }
  ];

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function coalShapes(list) {
    return list
      .map(
        (c) =>
          `<ellipse cx="${c.cx}" cy="${c.cy}" rx="${c.rx}" ry="${c.ry}" fill="${c.fill}" stroke="#7a1f0e" stroke-width="1"/>` +
          `<ellipse cx="${c.cx - 2}" cy="${c.cy - 1.5}" rx="${(c.rx * 0.42).toFixed(1)}" ry="${(c.ry * 0.3).toFixed(1)}" fill="#ffd27a" opacity="0.85"/>`
      )
      .join("");
  }

  function potCross(x, tint) {
    return `
      <rect x="${x - 4.5}" y="33" width="6" height="7" rx="2" fill="#2f3d37"/>
      <rect x="${x + 50.5}" y="33" width="6" height="7" rx="2" fill="#2f3d37"/>
      <rect x="${x}" y="26" width="52" height="36" rx="8" fill="${tint}" stroke="#1d231f" stroke-width="1.5"/>
      <rect x="${x + 6}" y="31" width="5" height="24" rx="2.5" fill="#ffffff" opacity="0.24"/>
      <rect x="${x - 2.5}" y="20" width="57" height="7" rx="3.5" fill="#2f3d37" stroke="#1d231f" stroke-width="1"/>
      <rect x="${x + 21}" y="14.5" width="10" height="6.5" rx="3" fill="#2f3d37" stroke="#1d231f" stroke-width="1"/>`;
  }

  function renderKiraCrossSvg(k, uid = "") {
    let inside = "";
    if (k.id === "bare") {
      inside = `
        ${coalShapes(COALS)}
        <path d="M70 115 c-5 -9 3 -13 2 -21 c6 6 10 12 5 21 z" fill="#f7b733" stroke="#c9641a" stroke-width="0.8"/>
        <path d="M100 112 c-6 -11 4 -16 3 -26 c8 8 12 15 6 26 z" fill="#f59a23" stroke="#c9641a" stroke-width="0.8"/>
        <path d="M130 115 c-5 -9 3 -13 2 -21 c6 6 10 12 5 21 z" fill="#f7b733" stroke="#c9641a" stroke-width="0.8"/>
        <path d="M56 100 q-4 -6 0 -12 q4 -6 0 -12 M86 96 q-4 -6 0 -12 q4 -6 0 -10 M116 96 q-4 -6 0 -12 q4 -6 0 -10 M146 100 q-4 -6 0 -12 q4 -6 0 -12" fill="none" stroke="#f08a2e" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`;
    } else if (k.id === "geroufa") {
      inside = `
        <path d="M54 129.5 H150" stroke="#6a5a4c" stroke-width="1.5" stroke-dasharray="3 6" stroke-linecap="round"/>
        <circle cx="70" cy="126" r="1.2" fill="#8d8f8a"/><circle cx="98" cy="127.5" r="1.2" fill="#8d8f8a"/><circle cx="131" cy="126" r="1.2" fill="#8d8f8a"/>
        ${coalShapes([
          { cx: 198, cy: 131, rx: 10, ry: 6, fill: "#c93b1f" },
          { cx: 216, cy: 132, rx: 10, ry: 5.5, fill: "#ef6f2e" },
          { cx: 207, cy: 123, rx: 9, ry: 5.5, fill: "#d94e28" }
        ])}
        <path d="M96 118 H181" stroke="#1d231f" stroke-width="6" stroke-linecap="round"/>
        <path d="M174 110 L184 118 L174 126" fill="none" stroke="#1d231f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M96 118 H181" stroke="#f3d796" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M174 110 L184 118 L174 126" fill="none" stroke="#f3d796" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else {
      /* Kétouma : braises restées dans le foyer, discernables SOUS la couche de cendre */
      inside = `
        ${coalShapes(COALS)}
        <path d="M45 123 C47 111 58 105 70 108 C80 101 92 102 101 106 C111 100 124 102 132 108 C144 105 153 111 155 123 C149 120 145 124 139 121 C132 125 127 119 121 122 C113 126 109 119 102 121 C95 125 89 120 82 122 C74 126 69 119 62 121 C56 124 51 120 45 123 Z" fill="#c9cdc8" fill-opacity="0.78" stroke="#6c7570" stroke-width="1.3" stroke-linejoin="round"/>
        <g fill="#f08a2e" opacity="0.52">
          <ellipse cx="62" cy="117" rx="8" ry="3.4"/><ellipse cx="82" cy="116" rx="9" ry="3.4"/><ellipse cx="102" cy="114" rx="9" ry="3.8"/><ellipse cx="122" cy="116" rx="8" ry="3.4"/><ellipse cx="140" cy="117" rx="7" ry="3.2"/>
        </g>
        <g fill="none" stroke="#a8321a" stroke-width="1.3" stroke-dasharray="2.5 2.5">
          ${COALS.map((c) => `<path d="M${c.cx - c.rx} ${c.cy} A${c.rx} ${c.ry} 0 0 1 ${c.cx + c.rx} ${c.cy}"/>`).join("")}
        </g>
        <g fill="#737b75">
          <circle cx="57" cy="111" r="1.3"/><circle cx="75" cy="108.5" r="1.3"/><circle cx="92" cy="106" r="1.3"/><circle cx="111" cy="105.5" r="1.3"/><circle cx="128" cy="108" r="1.3"/><circle cx="146" cy="111.5" r="1.3"/>
        </g>`;
    }
    const idT = `kira-${k.id}${uid}-t`;
    const idD = `kira-${k.id}${uid}-d`;
    return `
      <svg class="kira-svg" viewBox="0 0 240 156" role="img" aria-labelledby="${idT} ${idD}" focusable="false">
        <title id="${idT}">${esc(k.title)}</title>
        <desc id="${idD}">${esc(k.alt)}</desc>
        <rect x="0" y="138" width="240" height="18" fill="#eadfca"/>
        <path d="M0 138 H240" stroke="#b9a988" stroke-width="1.5"/>
        <path d="M22 56 H178 L170 138 H30 Z" fill="#d8c7a3" stroke="#7d6d52" stroke-width="2" stroke-linejoin="round"/>
        <path d="M38 68 H162 L157 132 H43 Z" fill="#2a231f"/>
        <path d="M157.5 104 H174.3 L171.6 132 H157 Z" fill="#2a231f"/>
        ${inside}
        ${potCross(41, "#b85c37")}
        ${potCross(107, "#2f6a60")}
      </svg>`;
  }

  /* Scène illustrée d'ouverture / laboratoire avec identifiants SVG uniques pour éviter toute collision */
  function renderHeroKiraScene(fire = 0, mini = false, lang = "fr", uid = "0") {
    const labels = {
      fr: [
        "Kira à deux marmites : braises vives découvertes",
        "Kira géroufa : toutes les braises ont été retirées du foyer",
        "Kira kétouma : braises restées au foyer, recouvertes d’une couche de cendre (visibles en coupe)"
      ],
      en: [
        "Two-pot kirah stove: exposed live coals",
        "Kirah gerufah: all coals have been removed from the stove",
        "Kirah ketumah: coals remain inside under a layer of ash (visible in cross-section)"
      ],
      he: [
        "כירה ובה שתי קדירות: גחלים גלויות",
        "כירה גרופה: כל הגחלים הוצאו ממנה",
        "כירה קטומה: הגחלים מכוסות בשכבת אפר ונראות בחתך מתחתיה"
      ]
    };
    const skyId = `sky_${uid}`, shineId = `shine_${uid}`, tileId = `tile_${uid}`;
    function pot(x, color, accent) {
      return `<g transform="translate(${x} 0)">
        <path d="M-73 188q-45-6-22 26l24 10m144-36q45-6 22 26l-24 10" stroke="${accent}" stroke-width="11" fill="none"/>
        <path d="M-76 177Q-91 243-54 262Q-12 279 54 262Q91 243 76 177Z" fill="${color}"/>
        <path d="M-76 177Q-91 243-54 262Q-12 279 54 262Q91 243 76 177Z" fill="url(#${shineId})"/>
        <path d="M-79 197Q0 216 79 197M-79 202Q0 221 79 202" stroke="#ffda95" opacity=".6" stroke-width="2" fill="none"/>
        <ellipse rx="83" ry="16" cy="177" fill="${accent}"/>
        <path d="M-81 174Q0 198 81 174Q72 151 0 144Q-72 151-81 174" fill="${color}"/>
        <path d="M-81 174Q0 198 81 174Q72 151 0 144Q-72 151-81 174" fill="url(#${shineId})"/>
        <ellipse cy="146" rx="18" ry="8" fill="${accent}"/>
        <rect x="-10" y="135" width="20" height="12" rx="4" fill="${accent}"/>
        <path d="M-24 132q-24-15 0-38t0-35M9 124q-24-15 0-38t0-35M36 129q-16-14-2-28t0-19" fill="none" stroke="#fffcde" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      </g>`;
    }
    return `<svg role="img" aria-label="${esc((labels[lang] || labels.fr)[fire])}" class="scene ${mini ? "mini" : ""}" viewBox="0 0 540 440" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${skyId}" x2="0" y2="1"><stop stop-color="#ecad70"/><stop offset=".55" stop-color="#ffeac0"/></linearGradient>
        <linearGradient id="${shineId}"><stop stop-color="#2a1320" stop-opacity=".32"/><stop offset=".26" stop-color="#fff4be" stop-opacity=".22"/><stop offset=".53" stop-color="#ffe4b8" stop-opacity="0"/><stop offset="1" stop-color="#240f12" stop-opacity=".55"/></linearGradient>
        <pattern id="${tileId}" width="62" height="37" patternUnits="userSpaceOnUse"><path d="M0 0H62V37" fill="none" stroke="#fddaa0" opacity=".33" stroke-width="3"/></pattern>
      </defs>
      <rect width="540" height="440" fill="url(#${skyId})"/><circle cx="375" cy="82" r="49" fill="#fff2c1"/>
      <path d="M0 112Q114 43 270 137T540 94V326H0" fill="#dba770"/>
      <path d="M0 169Q127 83 256 150T540 91V315H0" fill="#9e9e70"/>
      ${Array.from({ length: 13 }, (_, i) => `<g transform="translate(${i * 45} ${138 + 27 * Math.cos(i)})"><rect width="48" height="78" fill="${["#ebc48e", "#ffe1ab", "#d39661"][i % 3]}"/><path d="M4 0a18 18 0 0 1 36 0" fill="#ba7b50"/><path d="M11 25v-7a4 4 0 0 1 8 0v7m10 0v-7a4 4 0 0 1 8 0v7" fill="#805937"/></g>`).join("")}
      <path d="M0 158Q211 239 540 166V297H0" fill="#536e55"/>
      ${[19, 56, 462, 497, 527].map((x, i) => `<path d="M${x} 267q-33-88 0-${154 + 38 * (i % 2)}q33 104 0 ${154 + 38 * (i % 2)}" fill="#294f42"/>`).join("")}
      <path d="M0 235H540V440H0" fill="#d69c68"/><path d="M0 252L540 258M0 408L540 396M0 433L540 418" stroke="#a25e3c" stroke-width="3" opacity=".5"/>
      <ellipse cx="259" cy="389" rx="236" ry="23" fill="#663b2b" opacity=".43"/>
      <path d="M51 261L79 230H461L489 261V390H51Z" fill="#a55135"/><rect x="51" y="260" width="438" height="130" fill="url(#${tileId})"/><path d="M45 262H495L466 229H74Z" fill="#e9ae72"/><path d="M44 264H496" stroke="#703c2b" stroke-width="9"/>
      ${[166, 374].map((x) => `<ellipse cx="${x}" cy="251" rx="92" ry="16" fill="#4c2e28"/>`).join("")}
      ${pot(166, "#c56638", "#723622")}${pot(374, "#357068", "#173d38")}
      <path d="M103 383V330Q103 293 150 293H390Q437 293 437 330V383Z" fill="#38221e" stroke="#ebae74" stroke-width="8"/>
      ${fire === 1 ? "" : Array.from({ length: 12 }, (_, i) => `<ellipse cx="${132 + i * 25}" cy="${363 - (i % 3) * 6}" rx="16" ry="10" fill="${i % 2 ? "#c64428" : "#723528"}" stroke="#ffa03c" stroke-width="3"/>`).join("")}
      ${fire === 2 ? `<path d="M109 344Q177 314 242 326T348 326T430 339V354Q300 360 109 352Z" fill="#c6b8a8" fill-opacity="0.86" stroke="#7b756d" stroke-width="2"/>` : ""}
      <path d="M0 0H540V440H0Z" fill="url(#${shineId})" opacity=".09"/>
    </svg>`;
  }

  const SCHEMA_COPY = {
    fr: {
      disclaimer: "Schéma pédagogique · Non décisionnel · Relecture rabbinique en attente",
      s1Title: "Schéma 1 · Repère chronologique : où se situe la Chéhiya ?",
      before: "Avant Chabbat (מבעוד יום)",
      shabbat: "Entrée de Chabbat",
      during: "Pendant Chabbat (בשבת)",
      shehiya: "Chéhiya · OH 253:1 (רנ״ג) · notre sujet",
      shehiyaSub: "Poser avant Chabbat pour laisser sur la chaleur",
      hazara: "Hazara · OH 253:2 (רנ״ג)",
      hazaraSub: "Remettre pendant Chabbat un plat retiré",
      netinah: "Placement initial · cf. OH 253:5 (רנ״ג)",
      netinahSub: "Poser pour la 1re fois pendant Chabbat",
      hatmana: "Hatmana · OH 257 (רנ״ז) — autre axe : envelopper / enfouir la marmite",
      s2Title: "Schéma 2 · Carte complète de OH 253:1 (רנ״ג) : cuisson, braises et שמא יחתה",
      root: "Laisser un plat sur la כירה avant Chabbat (chauffée au marc d’olives ou au bois)",
      rootHe: "כירה… אם הוסקה בגפת… או בעצים",
      pivot: "Pivot du séif : y a-t-il lieu de craindre שמא יחתה (qu’on n’attise les braises) ?",
      bAHead: "Sans crainte — permis dès la 1re opinion",
      bA1: "Entièrement cuit (כל צרכו) et réduire lui nuit (מצטמק ורע לו) → דליכא למיחש שמא יחתה",
      bA2: "Totalement cru (חי שלא נתבשל כלל) → on en détourne son esprit jusqu’au lendemain matin",
      bBHead: "Crainte présente dans la 1re opinion (חיישינן שמא יחתה)",
      bB1: "Partiellement cuit (נתבשל קצת ולא נתבשל כל צרכו)",
      bB2: "Même entièrement cuit, si réduire le bonifie (מצטמק ויפה לו)",
      opsHead: "Comment les deux opinions du séif répondent quand la crainte se pose :",
      op1Head: "1re opinion (סתם, sans nom)",
      op1He: "ואסור להשהותו עליה אא״כ גרף… או קטם…",
      op1Tr: "Interdit sauf si l’on a retiré toutes les braises (גרף) OU recouvert les braises de cendre (קטם).",
      op2Head: "2e opinion (« וי״א » dans le Mehaber)",
      op2He: "וי״א שכל שנתבשל כמאכל בן דרוסאי… או שנתבשל כל צרכו ומצטמק ויפה לו מות׳… ואפי׳ אינה גרופה וקטומה",
      op2Tr: "Permis dès le stade de Ben Drousaï (ou cuit à qui réduire profite), même sans retirer ni couvrir les braises.",
      remaHead: "Glose du Rema (הגה)",
      remaHe: "הגה ונהגו להקל כסברא האחרונה.",
      remaTr: "« Et l’usage est d’être indulgent comme la dernière opinion. »",
      also: "Autres cas du même séif (visibles dans l’onglet « Séfer complet ») : חתיכה חיה (morceau cru), chauffe à la paille (קש או גבבא), poser à côté (לסמוך), תנור et כופח, oubli/transgression (בדיעבד) et הטמנה על גבי גחלים.",
      s3Title: "Schéma 3 · La kira (כירה) en coupe : deux marmites et trois états des braises",
      s3Lead: "« כירה שהיא עשויה כקדירה ושופתין על פיה קדירה למעלה ויש בה מקום שפיתת שתי קדירות » — faite comme une marmite, avec la place de deux marmites en haut.",
      kiras: [
        {
          id: "bare",
          title: "1. Braises découvertes (גחלים)",
          he: "הוסקה בגפת שהיא פסולת של זתים או בעצים",
          desc: "Braises vives à découvert sous les deux marmites : là où se pose la crainte שמא יחתה.",
          alt: "Coupe d’une kira avec deux marmites en haut et des braises rouges à découvert avec flammes dans le foyer."
        },
        {
          id: "geroufa",
          title: "2. Géroufa (גרופה) — braises retirées",
          he: "גרף דהיינו שהוציא ממנה כל הגחלים",
          desc: "Le foyer a été vidé : toutes les braises ont été tirées dehors.",
          alt: "Coupe d’une kira géroufa : le foyer est vide et les braises ont été tirées à l’extérieur."
        },
        {
          id: "ketouma",
          title: "3. Kétouma (קטומה) — braises sous cendre",
          he: "קטם דהיינו שכסה הגחלים באפר למעט חומם",
          desc: "Les braises restent dans le foyer, discernables sous une couche de cendre qui diminue leur chaleur.",
          alt: "Coupe d’une kira kétouma : les braises rouges restent dans le foyer, visibles en pointillés sous la couche de cendre grise."
        }
      ]
    },
    en: {
      disclaimer: "Pedagogical diagram · Non-decisional · Pending rabbinic review",
      s1Title: "Diagram 1 · Timeline map: where does Shehiyah sit?",
      before: "Before Shabbat (מבעוד יום)",
      shabbat: "Shabbat begins",
      during: "During Shabbat (בשבת)",
      shehiya: "Shehiyah · OH 253:1 (רנ״ג) · our topic",
      shehiyaSub: "Placing before Shabbat to stay on the heat",
      hazara: "Chazara · OH 253:2 (רנ״ג)",
      hazaraSub: "Returning a removed pot during Shabbat",
      netinah: "Initial placement · cf. OH 253:5 (רנ״ג)",
      netinahSub: "Placing for the 1st time on Shabbat",
      hatmana: "Hatmanah · OH 257 (רנ״ז) — separate axis: wrapping / insulating the pot",
      s2Title: "Diagram 2 · Full Logic Map of OH 253:1 (רנ״ג): cooking, coals and שמא יחתה",
      root: "Leaving a dish on a כירה before Shabbat (fired with olive pomace or wood)",
      rootHe: "כירה… אם הוסקה בגפת… או בעצים",
      pivot: "Pivot of the seif: is there a concern of שמא יחתה (stoking the coals)?",
      bAHead: "No concern — permitted even under the 1st opinion",
      bA1: "Fully cooked (כל צרכו) and harmed by reduction (מצטמק ורע לו) → דליכא למיחש שמא יחתה",
      bA2: "Completely raw (חי שלא נתבשל כלל) → put out of mind until next morning",
      bBHead: "Concern applies under the 1st opinion (חיישינן שמא יחתה)",
      bB1: "Partly cooked (נתבשל קצת ולא נתבשל כל צרכו)",
      bB2: "Even fully cooked, if reduction improves it (מצטמק ויפה לו)",
      opsHead: "How the two opinions in the seif rule when the concern applies:",
      op1Head: "1st opinion (סתם, unattributed)",
      op1He: "ואסור להשהותו עליה אא״כ גרף… או קטם…",
      op1Tr: "Forbidden unless one cleared all the coals (גרף) OR covered the coals with ash (קטם).",
      op2Head: "2nd opinion (“וי״א” in Mechaber)",
      op2He: "וי״א שכל שנתבשל כמאכל בן דרוסאי… או שנתבשל כל צרכו ומצטמק ויפה לו מות׳… ואפי׳ אינה גרופה וקטומה",
      op2Tr: "Permitted once cooked to Ben Drusai (or fully cooked and improved by reduction), even over exposed coals.",
      remaHead: "Rema’s gloss (הגה)",
      remaHe: "הגה ונהגו להקל כסברא האחרונה.",
      remaTr: "“And the custom is to be lenient like the latter opinion.”",
      also: "Other cases in the same seif (readable in the “Full Sefer” view): חתיכה חיה (raw piece), straw fuel (קש או גבבא), placing alongside (לסמוך), תנור and כופח, after-the-fact (בדיעבד), and הטמנה על גבי גחלים.",
      s3Title: "Diagram 3 · Cross-section of the kirah (כירה): two pots & three coal states",
      s3Lead: "“כירה שהיא עשויה כקדירה ושופתין על פיה קדירה למעלה ויש בה מקום שפיתת שתי קדירות” — pot-shaped stove holding two pots on top.",
      kiras: [
        {
          id: "bare",
          title: "1. Exposed coals (גחלים)",
          he: "הוסקה בגפת שהיא פסולת של זתים או בעצים",
          desc: "Live coals exposed beneath both pots: where the concern of שמא יחתה arises.",
          alt: "Cross-section of a kirah with two pots on top and exposed red coals with flames inside."
        },
        {
          id: "geroufa",
          title: "2. Gerufah (גרופה) — coals removed",
          he: "גרף דהיינו שהוציא ממנה כל הגחלים",
          desc: "The stove has been emptied: all coals were raked outside.",
          alt: "Cross-section of a kirah gerufah: empty firebox with coals raked outside."
        },
        {
          id: "ketouma",
          title: "3. Ketumah (קטומה) — coals under ash",
          he: "קטם דהיינו שכסה הגחלים באפר למעט חומם",
          desc: "The coals remain inside, visible beneath a layer of ash that lowers their heat.",
          alt: "Cross-section of a kirah ketumah: glowing coals remain inside, visible beneath a grey layer of ash."
        }
      ]
    },
    he: {
      disclaimer: "תרשים פדגוגי · אינו פסק הלכה · ממתין להגהה רבנית",
      s1Title: "תרשים 1 · ציר הזמן: היכן עומדת השהייה?",
      before: "מבעוד יום (לפני שבת)",
      shabbat: "כניסת שבת",
      during: "בשבת עצמה",
      shehiya: "שהייה · או״ח רנ״ג א׳ (הנושא שלנו)",
      shehiyaSub: "נתינה מבעוד יום כדי להשהות על החום",
      hazara: "חזרה · או״ח רנ״ג ב׳",
      hazaraSub: "החזרת קדירה שהוסרה בשבת",
      netinah: "נתינה לכתחילה · עיין רנ״ג ה׳",
      netinahSub: "הנחה ראשונה בשבת",
      hatmana: "הטמנה · או״ח רנ״ז — ציר נפרד: עטיפת הקדירה או הטמנתה",
      s2Title: "תרשים 2 · מפת הסעיף המלאה (בישול, גחלים ושמא יחתה)",
      root: "השהיית תבשיל על כירה מבעוד יום (כשהוסקה בגפת או בעצים)",
      rootHe: "כירה… אם הוסקה בגפת… או בעצים",
      pivot: "ציר הסעיף: האם יש לחשוש שמא יחתה בגחלים?",
      bAHead: "אין חשש — מותר אף לדעה הראשונה",
      bA1: "נתבשל כל צרכו והוא מצטמק ורע לו ← דליכא למיחש שמא יחתה",
      bA2: "חי שלא נתבשל כלל ← מסיח דעתו ממנו עד למחר",
      bBHead: "יש חשש לדעה הראשונה (חיישינן שמא יחתה)",
      bB1: "נתבשל קצת ולא נתבשל כל צרכו",
      bB2: "אפילו נתבשל כל צרכו, אם מצטמק ויפה לו",
      opsHead: "כיצד נחלקו שתי הדעות בסעיף כשיש חשש:",
      op1Head: "דעה ראשונה (בסתם)",
      op1He: "ואסור להשהותו עליה אא״כ גרף… או קטם…",
      op1Tr: "אסור אלא אם כן הוציא את כל הגחלים (גרף) או כיסה את הגחלים באפר (קטם).",
      op2Head: "דעה שנייה («וי״א» בלשון המחבר)",
      op2He: "וי״א שכל שנתבשל כמאכל בן דרוסאי… או שנתבשל כל צרכו ומצטמק ויפה לו מות׳… ואפי׳ אינה גרופה וקטומה",
      op2Tr: "מותר משנתבשל כמאכל בן דרוסאי (או כל צרכו ומצטמק ויפה לו) אפילו באינה גרופה וקטומה.",
      remaHead: "הגהת הרמ״א",
      remaHe: "הגה ונהגו להקל כסברא האחרונה.",
      remaTr: "המנהג להקל כדעה השנייה.",
      also: "עוד בסעיף (מופיע בשלמותו בלשונית הסעיף המלא): חתיכה חיה, קש וגבבא, סמיכה, תנור וכופח, דין בדיעבד והטמנה על גבי גחלים.",
      s3Title: "תרשים 3 · חתך הכירה: שתי קדירות ושלושה מצבי גחלים",
      s3Lead: "«כירה שהיא עשויה כקדירה ושופתין על פיה קדירה למעלה ויש בה מקום שפיתת שתי קדירות».",
      kiras: [
        {
          id: "bare",
          title: "1. גחלים גלויות",
          he: "הוסקה בגפת שהיא פסולת של זתים או בעצים",
          desc: "גחלים בוערות תחת שתי הקדירות — כאן מתעורר החשש שמא יחתה.",
          alt: "חתך של כירה עם שתי קדירות למעלה וגחלים אדומות גלויות בתוכה."
        },
        {
          id: "geroufa",
          title: "2. גרופה — הגחלים הוצאו",
          he: "גרף דהיינו שהוציא ממנה כל הגחלים",
          desc: "הכירה ריקה: כל הגחלים נגרפו החוצה.",
          alt: "חתך של כירה גרופה: הכירה ריקה והגחלים בחוץ."
        },
        {
          id: "ketouma",
          title: "3. קטומה — גחלים תחת אפר",
          he: "קטם דהיינו שכסה הגחלים באפר למעט חומם",
          desc: "הגחלים נשארו בכירה ונראות מתחת לשכבת האפר הממעטת את חומן.",
          alt: "חתך של כירה קטומה: הגחלים נראות מתחת לשכבת האפר האפורה."
        }
      ]
    }
  };

  function renderSchema1(lang, richFn) {
    const c = SCHEMA_COPY[lang] || SCHEMA_COPY.fr;
    return `
      <figure class="schema-box">
        <h3 class="schema-title">${richFn(c.s1Title)}</h3>
        <div class="timeline-grid">
          <div class="tl-col">
            <div class="tl-col-head">${richFn(c.before)}</div>
            <div class="tl-node tl-node-green">
              <strong>${richFn(c.shehiya)}</strong>
              <span>${richFn(c.shehiyaSub)}</span>
            </div>
          </div>
          <div class="tl-divider">
            <span class="tl-line" aria-hidden="true"></span>
            <span class="tl-badge">🕯️ ${esc(c.shabbat)}</span>
            <span class="tl-line" aria-hidden="true"></span>
          </div>
          <div class="tl-col">
            <div class="tl-col-head">${richFn(c.during)}</div>
            <div class="tl-node tl-node-gold">
              <strong>${richFn(c.hazara)}</strong>
              <span>${richFn(c.hazaraSub)}</span>
            </div>
            <div class="tl-node tl-node-slate">
              <strong>${richFn(c.netinah)}</strong>
              <span>${richFn(c.netinahSub)}</span>
            </div>
          </div>
        </div>
        <div class="tl-hatmana">${richFn(c.hatmana)}</div>
        <figcaption class="schema-foot">${esc(c.disclaimer)}</figcaption>
      </figure>`;
  }

  function renderSchema2(lang, richFn) {
    const c = SCHEMA_COPY[lang] || SCHEMA_COPY.fr;
    return `
      <figure class="schema-box">
        <h3 class="schema-title">${richFn(c.s2Title)}</h3>
        <div class="tree-root">
          <span>${richFn(c.root)}</span>
          <span class="tree-root-he" lang="he" dir="rtl">${esc(c.rootHe)}</span>
        </div>
        <div class="tree-arrow" aria-hidden="true">↓</div>
        <div class="tree-pivot">${richFn(c.pivot)}</div>
        <div class="tree-branches">
          <div class="tree-branch branch-ok">
            <div class="branch-head">${richFn(c.bAHead)}</div>
            <ul>
              <li>${richFn(c.bA1)}</li>
              <li>${richFn(c.bA2)}</li>
            </ul>
          </div>
          <div class="tree-branch branch-warn">
            <div class="branch-head">${richFn(c.bBHead)}</div>
            <ul>
              <li>${richFn(c.bB1)}</li>
              <li>${richFn(c.bB2)}</li>
            </ul>
          </div>
        </div>
        <div class="tree-arrow" aria-hidden="true">↓</div>
        <div class="ops-wrap">
          <div class="branch-head">${richFn(c.opsHead)}</div>
          <div class="ops-grid">
            <div class="op-card">
              <strong>${richFn(c.op1Head)}</strong>
              <div class="he-mini" lang="he" dir="rtl">${esc(c.op1He)}</div>
              <p>${richFn(c.op1Tr)}</p>
            </div>
            <div class="op-card">
              <strong>${richFn(c.op2Head)}</strong>
              <div class="he-mini" lang="he" dir="rtl">${esc(c.op2He)}</div>
              <p>${richFn(c.op2Tr)}</p>
            </div>
          </div>
          <div class="op-card op-rema">
            <strong>${richFn(c.remaHead)}</strong>
            <div class="he-mini" lang="he" dir="rtl">${esc(c.remaHe)}</div>
            <p>${richFn(c.remaTr)}</p>
          </div>
        </div>
        <p class="note-sm">${richFn(c.also)}</p>
        <figcaption class="schema-foot">${esc(c.disclaimer)}</figcaption>
      </figure>`;
  }

  function renderSchema3(lang, richFn, uid = "") {
    const c = SCHEMA_COPY[lang] || SCHEMA_COPY.fr;
    return `
      <figure class="schema-box">
        <h3 class="schema-title">${richFn(c.s3Title)}</h3>
        <p class="note-sm">${richFn(c.s3Lead)}</p>
        <div class="kira-grid">
          ${c.kiras
            .map(
              (k) => `
              <div class="kira-card">
                ${renderKiraCrossSvg(k, uid)}
                <div class="kira-body">
                  <strong>${richFn(k.title)}</strong>
                  <div class="he-mini" lang="he" dir="rtl">${esc(k.he)}</div>
                  <p>${richFn(k.desc)}</p>
                </div>
              </div>`
            )
            .join("")}
        </div>
        <figcaption class="schema-foot">${esc(c.disclaimer)}</figcaption>
      </figure>`;
  }

  window.DAAT_SCHEMAS = {
    renderHeroKiraScene,
    renderKiraCrossSvg,
    renderSchema1,
    renderSchema2,
    renderSchema3,
    SCHEMA_COPY
  };
})();
