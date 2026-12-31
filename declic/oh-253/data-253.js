/**
 * DAAT V5 — Corpus vérifié & Architecture bilingue/trilingue (FR / EN / HE)
 * Sujet : Hilkhot Chabbat — Choulhan Aroukh, Ora'h Haïm, Siman 253, Séif 1 (או״ח רנ״ג, א׳ · שהייה)
 *
 * RÈGLES DE RIGUEUR ÉPISTÉMOLOGIQUE ET DE LICENCE :
 * 1. Texte source du Choulhan Aroukh : Sefaria API v3, édition « Maginei Eretz: Shulchan Aruch Orach Chaim,
 *    Lemberg, 1893 » — licence « Public Domain » (domaine public). Aucune recopie de « Torat Emet 363 »
 *    ni du « Choulhan Aroukh HaRav » (tous deux sous CC-BY-NC sur Sefaria).
 * 2. Texte source de la Michna Beroura : Sefaria API v3, édition « On Your Way » — licence « Public Domain »
 *    (ס״ק ז׳, ס״ק ל״ז [numéroté לז dans l'édition], ס״ק ל״ח [numéroté לח]).
 * 3. Guillemets / blocs sources = verbatim consonantique de l'édition Lemberg 1893 (apostrophes droites normalisées
 *    en geresh ׳ / gershayim ״). Toute coupe est signalée par « … ».
 * 4. Les gloses imprimées en petits caractères dans le séif « (פי׳ …) » et les gloses du Rema « הגה … » sont
 *    distinguées typographiquement du corps du Mehaber.
 * 5. Le nikoud des trois segments d'ouverture et des indices est ajouté pour l'étude (absent de l'édition Lemberg 1893 ;
 *    les abréviations מבע״י, א״כ et la glose (פי׳ …) restent sans nikoud, et « לִיתֵּן » conserve la graphie pleine).
 * 6. Traductions, décodages d'abréviations, schémas et synthèses sont des BROUILLONS PÉDAGOGIQUES
 *    EN ATTENTE DE RELECTURE RABBINIQUE. Aucune IA ni aucun écran de ce pilote ne tranche la halakha pratique.
 */

window.DAAT_253 = {
  meta: {
    siman: 253,
    seif: 1,
    ref: "Orach Chayim 253:1 (רנ״ג)",
    heRef: "או״ח רנ״ג, א׳",
    edition: "Maginei Eretz: Shulchan Aruch Orach Chaim, Lemberg, 1893 (Public Domain)",
    mbEdition: "Mishnah Berurah — On Your Way (Public Domain, via Sefaria)",
    sefariaUrl: "https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.253.1",
    mbSefariaUrl: "https://www.sefaria.org/Mishnah_Berurah.253.38",
    daatUrl: {
      fr: "/oh/253/",
      en: "/oh/253/en",
      he: "/oh/253/he"
    },
    ravLinks: [
      {
        id: "70276",
        tradition: {
          fr: "Tradition séfarade · Rav Michaël Abichid",
          en: "Sephardic tradition · Rav Michaël Abichid",
          he: "מסורת ספרדית · הרב מיכאל אבישיד"
        },
        url: "https://www.ravabichid.org/halakha/70276-peut-on-mettre-des-aliments-sur-une-plata-avant-chabbat",
        title: {
          fr: "ravabichid.org #70276 — Peut-on mettre des aliments sur une plata avant Chabbat ?",
          en: "ravabichid.org #70276 — May one place food on a plata before Shabbat? (FR)",
          he: "ravabichid.org #70276 — הנחת מאכלים על פלטה לפני שבת (בצרפתית)"
        },
        note: {
          fr: "Réponse pratique à une question précise (appareil moderne), distincte de la lecture du séif de base.",
          en: "Practical answer to a specific modern-appliance question, distinct from studying the base seif.",
          he: "תשובה מעשית לשאלה פרטית על פלטה בת-זמננו — נפרדת מלימוד לשון הסעיף."
        }
      },
      {
        id: "85611",
        tradition: {
          fr: "Tradition séfarade · Rav Michaël Abichid",
          en: "Sephardic tradition · Rav Michaël Abichid",
          he: "מסורת ספרדית · הרב מיכאל אבישיד"
        },
        url: "https://www.ravabichid.org/halakha/85611-peut-on-laisser-un-plat-cuit-a-moitie-sur-le-feu-pendant-chabbat",
        title: {
          fr: "ravabichid.org #85611 — Peut-on laisser un plat cuit à moitié sur le feu pendant Chabbat ?",
          en: "ravabichid.org #85611 — May one leave a half-cooked dish on the fire for Shabbat? (FR)",
          he: "ravabichid.org #85611 — השארת תבשיל מבושל למחצה על האש לשבת (בצרפתית)"
        },
        note: {
          fr: "Cas pratique lié au degré de cuisson partielle ; ne pas généraliser sans vérifier votre appareil et votre coutume.",
          en: "Practical case on partial cooking; do not generalize without checking your appliance and custom.",
          he: "מקרה מעשי הנוגע לבישול חלקי; אין להכליל ללא בירור המכשיר והמנהג."
        }
      }
    ],
    ravAskUrl: "https://www.ravabichid.org/halakha"
  },

  /* Décodeur universel des ראשי תיבות (abréviations) rencontrées dans le séif et la Michna Beroura */
  abbrevs: {
    "מבע״י": {
      full: "מִבְּעוֹד יוֹם",
      pron: "mibéod yom",
      fr: "tant qu’il fait encore jour (vendredi, avant l’entrée de Chabbat)",
      en: "while it is still day (Friday, before Shabbat begins)",
      he: "מבעוד יום — בעוד היום גדול, לפני כניסת השבת"
    },
    "א״כ": {
      full: "אִם כֵּן",
      pron: "im ken",
      fr: "si c’est le cas (précédé de אלא : « sauf si »)",
      en: "if so (preceded by אלא: “unless”)",
      he: "אם כן (וביחד עם «אלא»: אלא אם כן)"
    },
    "אא״כ": {
      full: "אֶלָּא אִם כֵּן",
      pron: "éla im ken",
      fr: "sauf si / à moins que",
      en: "unless / except if",
      he: "אלא אם כן"
    },
    "פי׳": {
      full: "פֵּירוּשׁ",
      pron: "pérouch",
      fr: "explication (introduit une courte note imprimée en petits caractères dans le Choulhan Aroukh)",
      en: "meaning / explanation (introduces a brief note printed in small type inside the Shulchan Aruch)",
      he: "פירוש — ביאור קצר הנדפס באותיות קטנות בגוף הסעיף"
    },
    "וי״א": {
      full: "וְיֵשׁ אוֹמְרִים",
      pron: "véyech omrim",
      fr: "« Et certains disent… » — formule par laquelle le Choulhan Aroukh introduit une seconde opinion",
      en: "“And some say…” — formula used by the Shulchan Aruch to introduce a second opinion",
      he: "ויש אומרים — לשון המחבר להבאת דעה שנייה"
    },
    "שהי׳": {
      full: "שֶׁהָיָה",
      pron: "chéhaya",
      fr: "qui avait l’habitude de / qui était (graphie abrégée imprimée dans la note sur Ben Drousaï)",
      en: "who used to / who was (abbreviated printing inside the note on Ben Drusai)",
      he: "שהיה (כתיב מקוצר בביאור על בן דרוסאי)"
    },
    "מות׳": {
      full: "מוּתָּר",
      pron: "moutar",
      fr: "il est permis (graphie abrégée de מותר dans l’édition Lemberg 1893)",
      en: "it is permitted (abbreviated printing of מותר in the Lemberg 1893 edition)",
      he: "מותר (קיצור דפוס במהדורת למברג 1893)"
    },
    "אפי׳": {
      full: "אֲפִילּוּ",
      pron: "afilou",
      fr: "même / même si",
      en: "even / even if",
      he: "אפילו"
    },
    "ע״י": {
      full: "עַל יְדֵי",
      pron: "al yédé",
      fr: "par le moyen de / grâce à (ou ע״י הדחק : en cas de besoin pressant)",
      en: "by means of / through (or ע״י הדחק: in a pressing situation)",
      he: "על ידי"
    },
    "הגה": {
      full: "הַגָּהָה (הָרַמָ״א)",
      pron: "hagaha (Rema)",
      fr: "Glose du Rema (Rabbi Moché Isserles, Cracovie, XVIe s.), qui précise l’usage ashkénaze directement dans le texte",
      en: "Gloss of the Rema (Rabbi Moshe Isserles, Krakow, 16th c.), noting Ashkenazi custom inline",
      he: "הגהת הרמ״א (רבי משה איסרליש), המציינת את ההכרעה והמנהג האשכנזי בגוף הספר"
    },
    "ס״ק": {
      full: "סְעִיף קָטָן",
      pron: "séïf katan",
      fr: "sous-paragraphe d’un commentateur (ici la Michna Beroura autour du Choulhan Aroukh)",
      en: "sub-paragraph of a commentary (here the Mishnah Berurah around the Shulchan Aruch)",
      he: "סעיף קטן — אות הביאור של המשנה ברורה על הסעיף"
    },
    "ס״ל": {
      full: "סְבִירָא לֵיהּ / לְהוּ",
      pron: "sevira léh / lehou",
      fr: "il estime / ils estiment (litt. « il leur semble logique que… », introduit la svara d’un avis)",
      en: "they hold / reason that (introduces the underlying logic, svara, of an opinion)",
      he: "סבירא להו — הם סוברים (מציג את סברת הדעה)"
    },
    "מאב״ד": {
      full: "מַאֲכַל בֶּן דְּרוֹסַאי",
      pron: "maakhal Ben Drousaï",
      fr: "le degré de cuisson partielle appelé « mets de Ben Drousaï » (moitié ou tiers de la cuisson selon les avis)",
      en: "the partial-cooking threshold called “food of Ben Drusai” (half or one-third cooked, depending on views)",
      he: "מאכל בן דרוסאי — שיעור בישול חלקי (חצי או שליש בישול)"
    }
  },

  /* Les 3 segments contigus d'ouverture : mot à mot vocalisé + texte nu */
  segments: [
    {
      id: "m0",
      he: "אָסוּר לִיתֵּן עָלֶיהָ תַּבְשִׁיל מבע״י לְהַשְׁהוֹתוֹ עָלֶיהָ",
      hePlain: "אסור ליתן עליה תבשיל מבע״י להשהותו עליה",
      prompt: {
        fr: "1. Le geste : que décrit le début de la phrase avant Chabbat ?",
        en: "1. The action: what does the opening clause describe before Shabbat?",
        he: "1. הפעולה: מה מתאר פתיח המשפט לפני כניסת השבת?"
      },
      gloss: {
        fr: "Il est interdit d’y poser un plat tant qu’il fait encore jour (מבע״י = מבעוד יום, avant Chabbat) pour l’y laisser",
        en: "It is forbidden to place a dish on it while it is still day (מבע״י = מבעוד יום, before Shabbat) in order to leave it there",
        he: "אסור להניח על הכירה תבשיל מבעוד יום (לפני שבת) כדי להשהותו עליה בשבת"
      },
      context: {
        fr: "« עליה » (dessus) renvoie aux mots qui précèdent dans le séif : une kira (כירה, foyer à deux marmites) chauffée au marc d’olives ou au bois. Ne conclus pas trop vite : la phrase suivante pose immédiatement l’exception.",
        en: "“עליה” (upon it) refers back to the stove introduced just above: a kirah (כירה, two-pot stove) fired with olive pomace or wood. Read on before concluding: the next clause states the exception.",
        he: "«עליה» חוזר לכירה שהוסקה בגפת או בעצים שהוזכרה בתחילת הסעיף. המשפט הבא מציג מיד את היוצא מן הכלל."
      },
      tokens: [
        { voc: "אָסוּר", plain: "אסור", pron: "assour", role: "statut", fr: "Il est interdit", en: "It is forbidden", he: "אסור" },
        { voc: "לִיתֵּן", plain: "ליתן", pron: "liten", role: "geste", fr: "de poser / placer", en: "to place / set", he: "להניח" },
        { voc: "עָלֶיהָ", plain: "עליה", pron: "aléha", role: "lieu", fr: "dessus (sur la kira)", en: "on it (the kirah)", he: "על הכירה" },
        { voc: "תַּבְשִׁיל", plain: "תבשיל", pron: "tavchil", role: "objet", fr: "un plat cuisiné", en: "a cooked dish", he: "מאכל מבושל" },
        { voc: "מבע״י", plain: "מבע״י", pron: "mibéod yom", abbr: "מבע״י", role: "moment", fr: "tant qu’il fait encore jour (avant Chabbat)", en: "while still day (before Shabbat)", he: "מבעוד יום (לפני שבת)" },
        { voc: "לְהַשְׁהוֹתוֹ", plain: "להשהותו", pron: "lehachhoto", role: "intention", fr: "pour l’y laisser (chéhiya)", en: "to leave it staying there (shehiyah)", he: "כדי להשאיר אותו שם (שהייה)" },
        { voc: "עָלֶיהָ", plain: "עליה", pron: "aléha", role: "lieu", fr: "dessus (pendant Chabbat)", en: "on it (into Shabbat)", he: "עליה" }
      ]
    },
    {
      id: "m1",
      he: "אֶלָּא א״כ נִתְבַּשֵּׁל כָּל צָרְכּוֹ וְהוּא מִצְטַמֵּק (פי׳ הולך וחסר) וְרַע לוֹ",
      hePlain: "אלא א״כ נתבשל כל צרכו והוא מצטמק (פי׳ הולך וחסר) ורע לו",
      prompt: {
        fr: "2. La condition : quelles sont les deux caractéristiques de ce premier plat ?",
        en: "2. The condition: what two traits describe this first dish?",
        he: "2. התנאי: מהם שני המאפיינים של התבשיל הראשון?"
      },
      gloss: {
        fr: "sauf si (אלא א״כ = אלא אם כן) il est entièrement cuit et que réduire — note du livre : « il va en diminuant » — lui nuit",
        en: "unless (אלא א״כ = אלא אם כן) it is fully cooked and reducing — book note: “it keeps diminishing” — harms it",
        he: "אלא אם כן התבשל כל צורכו, והצמצום על האש (הולך וחסר) מזיק לו"
      },
      context: {
        fr: "Remarque les deux conditions réunies : 1) le plat est déjà entièrement cuit (« נתבשל כל צרכו ») ; 2) continuer à réduire lui fait perdre en qualité (« ורע לו »). La parenthèse « (פי׳ הולך וחסר) » est une courte explication imprimée en petits caractères dans le livre.",
        en: "Notice both conditions together: (1) the dish is already fully cooked (“נתבשל כל צרכו”); (2) further reduction harms its quality (“ורע לו”). The parenthesis “(פי׳ הולך וחסר)” is a brief note printed in small type inside the seif.",
        he: "שים לב לשני התנאים יחד: א) התבשיל כבר «נתבשל כל צרכו»; ב) המשך הצמצום «ורע לו». הסוגריים «(פי׳ הולך וחסר)» נדפסו באותיות קטנות בגוף הסעיף."
      },
      tokens: [
        { voc: "אֶלָּא", plain: "אלא", pron: "éla", role: "pivot", fr: "sauf", en: "except / unless", he: "חוץ מן המקרה" },
        { voc: "א״כ", plain: "א״כ", pron: "im ken", abbr: "א״כ", role: "pivot", fr: "si (אלא א״כ = sauf si)", en: "if so (אלא א״כ = unless)", he: "אם כן (אלא אם כן)" },
        { voc: "נִתְבַּשֵּׁל", plain: "נתבשל", pron: "nitbachel", role: "cuisson", fr: "il a cuit", en: "it has cooked", he: "התבשל" },
        { voc: "כָּל צָרְכּוֹ", plain: "כל צרכו", pron: "kol tsorko", role: "cuisson", fr: "entièrement (tout son besoin)", en: "completely (all its need)", he: "לגמרי, כל צורכו" },
        { voc: "וְהוּא", plain: "והוא", pron: "véhou", role: "liaison", fr: "et qu’il", en: "and it", he: "והוא" },
        { voc: "מִצְטַמֵּק", plain: "מצטמק", pron: "mitstamek", role: "effet", fr: "réduit / se concentre", en: "reduces / shrinks", he: "מתכווץ ומצטמצם" },
        { voc: "(פי׳ הולך וחסר)", plain: "(פי׳ הולך וחסר)", pron: "pérouch : holekh vé’hasser", abbr: "פי׳", isGloss: true, role: "note du livre", fr: "note imprimée dans le séif : « il va en diminuant »", en: "small printed note in the seif: “it keeps diminishing”", he: "ביאור הנדפס באותיות קטנות בסעיף: הולך ופוחת" },
        { voc: "וְרַע לוֹ", plain: "ורע לו", pron: "véra lo", role: "clé", fr: "et cela lui nuit (il s’abîme ou sèche)", en: "and it harms it (loses quality)", he: "והדבר רע לו (מזיק לאיכותו)" }
      ]
    },
    {
      id: "m2",
      he: "דְּלֵיכָּא לְמֵיחַשׁ שֶׁמָּא יְחַתֶּה",
      hePlain: "דליכא למיחש שמא יחתה",
      prompt: {
        fr: "3. La raison (Svara) : pourquoi le texte écarte-t-il l’interdit dans ce cas ?",
        en: "3. The reason (Svara): why does the text set aside the prohibition here?",
        he: "3. הטעם (הסברא): מדוע המקור מתיר במקרה זה?"
      },
      gloss: {
        fr: "car il n’y a pas à craindre qu’il n’attise [les braises]",
        en: "for there is no concern that he might stoke [the coals]",
        he: "מפני שאין לחשוש שמא יחתה [בגחלים]"
      },
      context: {
        fr: "Voici le moteur de tout le séif (issu du Talmud, Chabbat 18b) : « שמא יחתה », la crainte qu’en voyant son plat sur le feu pendant Chabbat, on ne remue les braises par réflexe pour accélérer ou améliorer la cuisson. Si plus de chaleur abîme le plat (« ורע לו »), personne n’a intérêt à attiser !",
        en: "Here is the engine of the entire seif (from Talmud, Shabbat 18b): “שמא יחתה”, the concern that seeing one’s pot on the fire on Shabbat might tempt a person to stoke the coals. If extra heat ruins the dish (“ורע לו”), nobody wants to stoke!",
        he: "זהו ציר הסעיף כולו (מגמרא שבת יח ע״ב): החשש «שמא יחתה בגחלים». כשהחום הנוסף רק מזיק לתבשיל («ורע לו»), אין לאדם שום אינטרס לחתות בגחלים."
      },
      tokens: [
        { voc: "דְּלֵיכָּא", plain: "דליכא", pron: "déléka", role: "raison", fr: "car il n’y a pas (araméen : דְּ + לֵיכָּא)", en: "for there is not (Aramaic: דְּ + לֵיכָּא)", he: "משום שאין (בארמית: דְּ + לֵיכָּא)" },
        { voc: "לְמֵיחַשׁ", plain: "למיחש", pron: "lemé’hach", role: "raison", fr: "à craindre", en: "to be concerned / to fear", he: "לחשוש" },
        { voc: "שֶׁמָּא", plain: "שמא", pron: "chéma", role: "crainte", fr: "que peut-être", en: "lest / that perhaps", he: "פן, שמא" },
        { voc: "יְחַתֶּה", plain: "יחתה", pron: "yé’haté", role: "geste redouté", fr: "il n’attise [les braises]", en: "he might stoke [the coals]", he: "יחתה בגחלים" }
      ]
    }
  ],

  /* Phrase inédite de transfert (suite immédiate du séif) avec 3 paliers d'indices gradués */
  unseen: {
    hePlain: "או שהוא חי שלא נתבשל כלל",
    heVocalized: "אוֹ שֶׁהוּא חַי שֶׁלֹּא נִתְבַּשֵּׁל כְּלָל",
    hints: [
      {
        level: 1,
        label: { fr: "Indice 1 · Voyelles & découpage", en: "Hint 1 · Vowels & phrasing", he: "רמז 1 · ניקוד וחלוקה" },
        body: {
          fr: "Lis en deux groupes : « אוֹ שֶׁהוּא חַי » · « שֶׁלֹּא נִתְבַּשֵּׁל כְּלָל ». Tu connais déjà le verbe נִתְבַּשֵּׁל (il a cuit) : regarde la négation שֶׁלֹּא juste devant.",
          en: "Read in two groups: “אוֹ שֶׁהוּא חַי” · “שֶׁלֹּא נִתְבַּשֵּׁל כְּלָל”. You already know נִתְבַּשֵּׁל (cooked): notice the negation שֶׁלֹּא right before it.",
          he: "קרא בשתי יחידות: «אוֹ שֶׁהוּא חַי» · «שֶׁלֹּא נִתְבַּשֵּׁל כְּלָל». שים לב לשלילה «שֶׁלֹּא» לפני «נִתְבַּשֵּׁל»."
        }
      },
      {
        level: 2,
        label: { fr: "Indice 2 · Le mot-clé", en: "Hint 2 · Key word", he: "רמז 2 · מילת המפתח" },
        body: {
          fr: "« חַי » signifie ici « cru » (littéralement : vivant/brut), et « כְּלָל » signifie « du tout ».",
          en: "“חַי” here means “raw”, and “כְּלָל” means “at all”.",
          he: "«חַי» פירושו כאן בלתי מבושל, ו«כְּלָל» פירושו אפילו במקצת."
        }
      }
    ],
    meaning: {
      fr: "« Ou bien il est cru : il n’a pas cuit du tout. »",
      en: "“Or it is raw: it has not cooked at all.”",
      he: "או שהתבשיל חי לגמרי — לא התחיל להתבשל כלל."
    },
    reasonHe: "דכיון שהוא חי מסיח דעתו ממנו עד למחר ובכל הלילה יכול להתבשל בלא חיתוי",
    reason: {
      fr: "La suite immédiate donne la raison : « puisqu’il est cru, il en détourne son esprit jusqu’au lendemain [matin], et pendant toute la nuit il peut cuire sans qu’on attise ».",
      en: "The very next words give the reason: “since it is raw, he puts it out of mind until tomorrow [morning], and through the whole night it can cook without stoking.”",
      he: "הסעיף מנמק מיד: כיוון שהוא חי לגמרי, האדם מסיח דעתו ממנו מסעודת הלילה עד למחר, ובמשך כל הלילה הוא יכול להתבשל מאליו בלי חיתוי."
    }
  },

  /* Havrouta de contraste : 2 contrastes sourcés + Svara de la Michna Beroura (ס״ק ל״ז) */
  contrasts: [
    {
      id: "metsatmek",
      label: {
        fr: "Contraste A · Deux plats cuits : ורע לו vs ויפה לו",
        en: "Contrast A · Two fully cooked pots: ורע לו vs ויפה לו",
        he: "השוואה א׳ · שני תבשילים מבושלים: ורע לו מול ויפה לו"
      },
      aTitle: { fr: "Cas A · Réduire lui nuit", en: "Case A · Reduction harms it", he: "מקרה א׳ · מצטמק ורע לו" },
      aHe: "… נתבשל כל צרכו והוא מצטמק (פי׳ הולך וחסר) ורע לו דליכא למיחש שמא יחתה …",
      bTitle: { fr: "Cas B · Réduire lui profite (1re opinion)", en: "Case B · Reduction improves it (1st view)", he: "מקרה ב׳ · מצטמק ויפה לו (דעה ראשונה)" },
      bHe: "… ואפי׳ נתבשל כל צרכו והוא מצטמק ויפה לו חיישינן שמא יחתה ואסור להשהותו עליה אא״כ גרף… או קטם…",
      relance: {
        fr: "Relance de Havrouta : dans les deux cas, le texte écrit « נתבשל כל צרכו » (entièrement cuit). Si un ami te dit « Dès que c’est cuit à 100 %, il n’y a plus aucun problème dans la 1re opinion », quel mot précis du Cas B le contredit et pourquoi ?",
        en: "Chavruta follow-up: in both cases the text says “נתבשל כל צרכו” (fully cooked). If a friend tells you “Once food is 100% cooked, the 1st opinion never worries,” which exact phrase in Case B contradicts them, and why?",
        he: "שאלת חברותא: בשני המקרים כתוב «נתבשל כל צרכו». אם חבר יאמר «ברגע שהתבשיל מבושל לגמרי אין שום חשש לדעה הראשונה» — אלו מילים במקרה ב׳ סותרות אותו, ומדוע?"
      },
      svara: {
        src: "Michna Beroura 253 (רנ״ג), ס״ק ז׳ (On Your Way, Public Domain)",
        quoteHe: "(ז) אא״כ נתבשל וכו׳ - היינו דכיון שכבר נתבשלה לגמרי עד שאם תתבשל יותר תצטמק לרעה לא חיישינן לחיתוי ומותר ליתנה אז לכתחלה:",
        fr: "Michna Beroura (ס״ק ז׳) : l’absence de crainte (« לא חיישינן לחיתוי ») tient au fait qu’une cuisson supplémentaire dégraderait le plat (« תצטמק לרעה »). À l’inverse, quand la réduction bonifie encore le plat (« ויפה לו »), la 1re opinion craint encore le geste d’attiser sur braises vives.",
        en: "Mishnah Berurah (ס״ק ז׳): the absence of concern (“לא חיישינן לחיתוי”) rests on the fact that further cooking would worsen the dish (“תצטמק לרעה”). Conversely, when reduction keeps improving it (“ויפה לו”), the 1st opinion still fears stoking over live coals.",
        he: "משנה ברורה (ס״ק ז׳): הטעם שאין חוששים לחיתוי הוא שבישול נוסף רק יזיק לתבשיל («תצטמק לרעה»); מה שאין כן כשמצטמק ויפה לו על גחלים גלויות לדעה הראשונה."
      }
    },
    {
      id: "opinions",
      label: {
        fr: "Contraste B · 1re opinion (סתם) vs 2e opinion (וי״א) & Rema",
        en: "Contrast B · 1st opinion (סתם) vs 2nd opinion (וי״א) & Rema",
        he: "השוואה ב׳ · דעה ראשונה (סתם) מול דעה שנייה (וי״א) והרמ״א"
      },
      aTitle: { fr: "1re opinion (סתם) · Agir sur les braises", en: "1st opinion (סתם) · Act on the coals", he: "דעה ראשונה (בסתם) · גריפה או קטימה" },
      aHe: "… ואסור להשהותו עליה אא״כ גרף דהיינו שהוציא ממנה כל הגחלים או קטם דהיינו שכסה הגחלים באפר למעט חומם …",
      bTitle: { fr: "2e opinion (וי״א) + Glose du Rema (הגה)", en: "2nd opinion (וי״א) + Rema’s gloss (הגה)", he: "דעה שנייה (וי״א) + הגהת הרמ״א" },
      bHe: "… וי״א שכל שנתבשל כמאכל בן דרוסאי (פי׳ שם אדם שהי׳ אוכל מאכלו שלא נתבשל כל צרכו) או שנתבשל כל צרכו ומצטמק ויפה לו מות׳ להשהותו על גבי כירה… אפי׳ הוסק בגפת ועצים ואפי׳ אינה גרופה וקטומה … הגה ונהגו להקל כסברא האחרונה.",
      relance: {
        fr: "Relance de Havrouta (la grande kouchia) : dans la 2e opinion (« וי״א »), le plat n’est cuit qu’au stade de Ben Drousaï (moitié ou tiers de cuisson) et les braises sont pourtant découvertes (« ואפי׳ אינה גרופה וקטומה ») ! Pourquoi ne craint-on pas qu’on attise les braises pour finir la cuisson ?",
        en: "Chavruta follow-up (the classic kushya): in the 2nd opinion (“וי״א”), the dish is only cooked to Ben Drusai’s stage (half or a third cooked) over exposed coals (“ואפי׳ אינה גרופה וקטומה”)! Why isn’t this opinion afraid you will stoke the coals to finish cooking it?",
        he: "קושיא לחברותא: לדעה השנייה («וי״א»), התבשיל התבשל רק כמאכל בן דרוסאי (חצי או שליש בישול) והכירה אינה גרופה וקטומה! מדוע אין חוששים שמא יחתה בגחלים כדי להשלים את בישולו?"
      },
      svara: {
        src: "Michna Beroura 253 (רנ״ג), ס״ק ל״ז & ל״ח (On Your Way, Public Domain)",
        quoteHe: "(לז) וי״א שכל וכו׳ - ס״ל דכיון שנתבשל שראוי לאכול ע״י הדחק תו ליכא למיחש שמא יחתה דכיון שראוי לאכילה למה יחתה בחנם ולכך שרי אפילו באינה גרופה וקטומה ואין צריך לזה אלא כשעדיין לא הגיע למאב״ד או כשבא להחזירה בשבת דמחזי כמבשל אם אינה גרופה:",
        fr: "La Svara expliquée par la Michna Beroura (ס״ק ל״ז) : « puisqu’il a cuit au point d’être consommable en cas de besoin pressant (ע״י הדחק), il n’y a plus à craindre qu’il n’attise : puisqu’il est déjà consommable, pourquoi attiserait-il pour rien (למה יחתה בחנם) ? » Elle ajoute que « גרופה וקטומה » reste nécessaire dans cet avis si le plat n’a pas encore atteint Ben Drousaï, ou pour le remettre pendant Chabbat (חזרה, à cause de מחזי כמבשל). (Rappel : le passage à la pratique séfarade/ashkénaze sur nos appareils modernes relève d’un Rav.)",
        en: "The Svara explained by the Mishnah Berurah (ס״ק ל״ז): “since it has cooked enough to be edible in a pinch (ע״י הדחק), there is no longer a concern of stoking: since it is already edible, why would he stoke for nothing (למה יחתה בחנם)?” It adds that clearing/covering coals is still required under this view if the dish has not yet reached Ben Drusai, or when returning it on Shabbat (Chazara, due to מחזי כמבשל). (Practical modern rulings require a Rabbi.)",
        he: "סברת הדעה השנייה במשנה ברורה (ס״ק ל״ז): כיוון שכבר התבשל עד שראוי לאכילה על ידי הדחק, שוב אין חוששים שמא יחתה — «דכיון שראוי לאכילה למה יחתה בחנם». וגרופה וקטומה נצרכת לדעה זו רק כשטרם הגיע למאכל בן דרוסאי, או בחזרה בשבת — «דמחזי כמבשל»."
      }
    }
  ],

  /* Séfer complet OH 253:1 (רנ״ג) : texte intégral Maginei Eretz (Lemberg, 1893) découpé en 7 mouvements structurés */
  fullSeif: {
    rubricHe: "דיני כירה ותנור ליתן עליה קדירה בערב שבת. ובו ה סעיפים:",
    rubric: {
      fr: "Lois de la kira et du four (tanour) pour y poser une marmite la veille de Chabbat. Contient 5 séifim :",
      en: "Laws of a kirah and an oven (tanur) regarding placing a pot on it on Shabbat eve. Contains 5 seifim:",
      he: "כותרת הסימן בשולחן ערוך (ה׳ סעיפים):"
    },
    movements: [
      {
        num: "1",
        tag: { fr: "Mehaber · Le foyer", en: "Mechaber · The stove", he: "דברי המחבר · הכירה וההיסק" },
        he: "כירה שהיא עשויה כקדירה ושופתין על פיה קדירה למעלה ויש בה מקום שפיתת שתי קדירות אם הוסקה בגפת שהיא פסולת של זתים או בעצים",
        summary: {
          fr: "Définition de la kira (foyer en forme de marmite accueillant deux marmites sur son ouverture supérieure) lorsqu’elle est chauffée au marc d’olives (גפת) ou au bois (עצים), combustibles qui laissent des braises durables.",
          en: "Definition of the kirah (a pot-shaped stove holding two pots on its upper rim) when fired with olive pomace (גפת) or wood (עצים), fuels that leave lasting coals.",
          he: "הגדרת הכירה (מקום שפיתת שתי קדירות) כשהוסקה בגפת או בעצים — חומרי בערה המשאירים גחלים."
        }
      },
      {
        num: "2",
        tag: { fr: "Mehaber · 1re opinion (exceptions)", en: "Mechaber · 1st view (exceptions)", he: "דעה ראשונה (בסתם) · היוצאים מן האיסור" },
        he: "אסור ליתן עליה תבשיל מבע״י להשהותו עליה אלא א״כ נתבשל כל צרכו והוא מצטמק <small>(פי׳ הולך וחסר)</small> ורע לו דליכא למיחש שמא יחתה או שהוא חי שלא נתבשל כלל דכיון שהוא חי מסיח דעתו ממנו עד למחר ובכל הלילה יכול להתבשל בלא חיתוי",
        mbRef: "Michna Beroura ס״ק ז׳",
        mbHe: "(ז) אא״כ נתבשל וכו׳ - היינו דכיון שכבר נתבשלה לגמרי עד שאם תתבשל יותר תצטמק לרעה לא חיישינן לחיתוי ומותר ליתנה אז לכתחלה:",
        summary: {
          fr: "Interdit de base de Chéhiya, suivi des deux exceptions où l’on ne craint pas שמא יחתה : 1) plat entièrement cuit à qui la réduction nuit ; 2) plat totalement cru (חי), dont on détourne son esprit jusqu’au lendemain matin.",
          en: "Baseline prohibition of Shehiyah, followed by the two exceptions free of שמא יחתה: (1) fully cooked dish harmed by reduction; (2) completely raw dish (חי), put out of mind until the next morning.",
          he: "איסור השהייה הבסיסי ושני היוצאים מן הכלל שבהם אין חשש שמא יחתה: א) מבושל כל צרכו ומצטמק ורע לו; ב) חי לגמרי שמסיח דעתו ממנו עד למחר."
        }
      },
      {
        num: "3",
        tag: { fr: "Mehaber · 1re opinion (braises)", en: "Mechaber · 1st view (coals)", he: "דעה ראשונה · מתי צריך גרופה או קטומה" },
        he: "אבל אם נתבשל קצת ולא נתבשל כל צרכו ואפי׳ נתבשל כל צרכו והוא מצטמק ויפה לו חיישינן שמא יחתה ואסור להשהותו עליה אא״כ גרף דהיינו שהוציא ממנה כל הגחלים או קטם דהיינו שכסה הגחלים באפר למעט חומם",
        summary: {
          fr: "Cas où la crainte d’attiser s’applique dans la 1re opinion (plat partiellement cuit, ou même entièrement cuit si réduire le bonifie) : interdit sauf si l’on a vidé toutes les braises (גרף) OU recouvert les braises de cendre (קטם).",
          en: "Cases where the 1st opinion fears stoking (partly cooked, or even fully cooked if improved by reduction): forbidden unless all coals were removed (גרף) OR covered with ash (קטם).",
          he: "המקרים שבהם חיישינן שמא יחתה לדעה הראשונה (מבושל במקצת, או מבושל כל צרכו ומצטמק ויפה לו): אסור אלא אם כן גרף או קטם."
        }
      },
      {
        num: "4",
        tag: { fr: "Mehaber & Rema · Autres foyers", en: "Mechaber & Rema · Other stoves", he: "חתיכה חיה, קש וגבבא, תנור וכופח" },
        he: "ואם נתן בה חתיכה חיה מותר כאלו היתה כולה חיה דע״י כך מסיח דעתו ממנה ואפי׳ אינה גרופ׳ <small>(פי׳ שמשך הגחלים מהתנור)</small> וקטומה <small>(פי׳ שכסה הגחלים באפר)</small> מותר לסמוך לה קדירה בסמוך חוצה לה ואם הוסקה בקש או בגבבא מותר לשהות עליה אפי׳ אינה לא גרופה ולא קטומה: <small>הגה שני כירות המתאימות זו אצל זו ודופן של חרס ביניהם האחת גרופה וקטומה והשני׳ אינה גרופה וקטומה מותר לשהות על הגרופה וקטומ׳ אע״פ שמוסיף הבל משאינה גרופה וקטומה (גמ׳ פ׳ כירה)</small> ותנור אפי׳ אם הוסק בקש או גבבא אסור אפילו לסמוך לו אפילו אם גרוף וקטום: <small>הגה כ״ז שהיד סולדת בו [הגהות מרדכי]</small> וכ״ש שאסו׳ לשהות בתוכו או על גבו וכופח שהו׳ מקו׳ שפיתת קדיר׳ אחת אם הוסק בקש או גבבא דינו ככירה בגפת או בעצים דינו כתנור <small>[והתנורים שלנו דינם ככירה] [ר״ן ר״פ כירה וכל בו וכן משמע מפירש״י]</small>",
        summary: {
          fr: "Morceau cru ajouté au plat (חתיכה חיה), poser à côté à l’extérieur (לסמוך), chauffe à la paille ou au chaume (קש או גבבא), différence avec le four ancien très ardent (תנור) et le foyer à une marmite (כופח) — avec la remarque que « nos fours ont le statut d’une kira ».",
          en: "Adding a raw piece (חתיכה חיה), placing outside alongside (לסמוך), firing with straw/stubble (קש או גבבא), contrast with the hotter ancient tanur and single-pot kupach — plus the gloss that “our ovens have the status of a kirah.”",
          he: "דין חתיכה חיה, סמיכה חוצה לה, היסק בקש וגבבא, וחומרת תנור וכופח (עם ההערה שהתנורים שלנו דינם ככירה)."
        }
      },
      {
        num: "5",
        tag: { fr: "Mehaber & Rema · A posteriori (בדיעבד)", en: "Mechaber & Rema · After the fact", he: "בדיעבד · שכח ושהה / עבר ושיהה" },
        he: "ואם שכח ושהה אם הוא תבשיל שבשל כל צרכו מותר אפי׳ הוא מצטמק ויפה לו ואם הוא תבשיל שהתחיל להתבשל ולא בישל כל צרכו אסור עד מוצאי שבת ואם עבר ושיהה אסור בשניהם: <small>הגה עד בכדי שיעשו (הגהות אשירי ורמב״ם פ״ג) ואם החזירם עכו״ם בשבת דינו כשכח ושיהה [הגהות אשירי] ואם החזירם ישראל דינו כעבר ושיהה [הגהות מרדכי] ואם מצטמק ורע לו מותר שהרי לא נהנה מן האיסור [ב״י וע״ל ריש סי׳ רכ״ז]</small>",
        summary: {
          fr: "Conséquence si le plat a quand même été laissé sur le feu (בדיעבד) dans la 1re opinion : distinction entre l’oubli (שכח ושהה) et la transgression volontaire (עבר ושיהה), complétée par la glose du Rema.",
          en: "After-the-fact consequences (בדיעבד) under the 1st opinion if a pot was left on the fire: distinction between forgetting (שכח ושהה) and deliberate placement (עבר ושיהה), with the Rema’s gloss.",
          he: "דין בדיעבד לדעה הראשונה אם שכח ושהה או עבר ושיהה, והגהת הרמ״א."
        }
      },
      {
        num: "6",
        tag: { fr: "2e opinion (וי״א) & Glose du Rema", en: "2nd view (וי״א) & Rema’s gloss", he: "דעה שנייה (וי״א · בן דרוסאי) והגהת הרמ״א" },
        he: "וי״א שכל שנתבשל כמאכל בן דרוסאי <small>(פי׳ שם אדם שהי׳ אוכל מאכלו שלא נתבשל כל צרכו)</small> או שנתבשל כל צרכו ומצטמק ויפה לו מות׳ להשהותו על גבי כירה: <small>הגה או אפי׳ על גבי תנור (המגיד פ״ג והגהות מרדכי ומיי׳ פ״ג וריש פ׳ כירה ב״י)</small> אפי׳ הוסק בגפת ועצים ואפי׳ אינה גרופה וקטומה ולא הוזכרה גרופה וקטומה והיסק בקש ובגבבא אלא כשהתחיל להתבשל ולא הגיע למאכל בן דרוסאי וכן לענין אם נטל הקדירה מעליה ובא להחזירה עליה בשבת ואם שכח ושיהה תבשיל שהתחיל להתבשל ולא הגיע למאכל בן דרוסאי אסור ואין צריך לומר אם עבר ושיהה: <small>הגה ונהגו להקל כסברא האחרונה.</small>",
        mbRef: "Michna Beroura ס״ק ל״ז & ל״ח",
        mbHe: "(לז) וי״א שכל וכו׳ - ס״ל דכיון שנתבשל שראוי לאכול ע״י הדחק תו ליכא למיחש שמא יחתה דכיון שראוי לאכילה למה יחתה בחנם ולכך שרי אפילו באינה גרופה וקטומה ואין צריך לזה אלא כשעדיין לא הגיע למאב״ד או כשבא להחזירה בשבת דמחזי כמבשל אם אינה גרופה:\n(לח) כמאכל בן דרוסאי - י״א חצי בישול וי״א שליש בישול והשו״ע לקמן בסימן רנ״ד ס״ב סתם חצי בישול ובמקום הדחק אפשר דיש להקל:",
        summary: {
          fr: "La 2e opinion (« וי״א ») permet la Chéhiya dès le stade de Ben Drousaï (ou plat cuit à qui réduire profite), même sur braises non retirées ni couvertes ; גרופה וקטומה ne s’impose alors qu’en dessous de Ben Drousaï ou pour la Hazara (retour pendant Chabbat). Le Rema conclut : « Et l’usage est d’être indulgent comme la dernière opinion ».",
          en: "The 2nd opinion (“וי״א”) permits Shehiyah once cooked to Ben Drusai (or fully cooked and improved by reduction), even over exposed coals; clearing/covering coals is only needed below Ben Drusai or for Chazara on Shabbat. The Rema concludes: “And the custom is to be lenient like the latter opinion.”",
          he: "הדעה השנייה («וי״א») מתירה שהייה משהגיע למאכל בן דרוסאי (או מבושל כל צרכו ומצטמק ויפה לו) אפילו באינה גרופה וקטומה; והרמ״א חותם: «ונהגו להקל כסברא האחרונה»."
        }
      },
      {
        num: "7",
        tag: { fr: "Fin du séif · Chéhiya vs Hatmana", en: "End of seif · Shehiyah vs Hatmanah", he: "סיום הסעיף · שהייה מול הטמנה על גבי גחלים" },
        he: "וכל זה בענין שהיה שהקדירה יושבת על כסא של ברזל או על גבי אבנים ואינה נוגעת בגחלים אבל הטמנה על גבי גחלים לדברי הכל אסור: <small>הגה וי״א דאפילו אם הקדירה עומדת על גבי האש ממש כל זמן שהיא מגולה למעלה לא מקרי הטמנה ושרי וכן המנהג רק שנזהרים לנתקו קצת קודם השבת מן האש כדי שיוכל ישראל להסירו משם ואם לא נתקו מן האש ומצאו על גבי האש בשבת יש להסירו משם ע״י עכו״ם ואם ליכא עכו״ם מותר לישראל להסירו משם ויזהר שיקחהו משם בנחת ולא ינענע הגחלים ואז אף אם ינענען קצת דבר שאין מתכוין שרי. (מרדכי ריש פרק כירה והגהות מיי׳ פרק ז׳):</small>",
        summary: {
          fr: "Frontière finale entre Chéhiya (la marmite repose sur un support ou découverte par le haut selon la glose du Rema) et Hatmana sur les braises (enfouir/envelopper sur les braises, interdit selon tous) — sujet approfondi au Siman 257 (רנ״ז).",
          en: "Closing boundary between Shehiyah (pot resting on a stand, or uncovered on top per the Rema’s gloss) and Hatmanah on coals (enveloping/burying on coals, forbidden according to all) — developed in Siman 257 (רנ״ז).",
          he: "גבול הסעיף בין שהייה (על כסא של ברזל או מגולה למעלה בהגהת הרמ״א) לבין הטמנה על גבי גחלים שאסורה לדברי הכל (ויתבאר בסימן רנ״ז)."
        }
      }
    ]
  },

  /* Glossaire des 5 termes-sources conservés */
  glossary: [
    {
      term: "שֶׁמָּא יְחַתֶּה",
      src: { fr: "OH 253:1 (רנ״ג) ; Chabbat 18b", en: "OH 253:1 (רנ״ג); Shabbat 18b", he: "או״ח רנ״ג, א׳; שבת יח ע״ב" },
      fr: "Crainte qu’il n’attise [les braises] — Talmud, Chabbat 18b : « גזירה שמא יחתה בגחלים »",
      en: "Concern that he might stoke [the coals] — Talmud, Shabbat 18b: “גזירה שמא יחתה בגחלים”",
      he: "חשש שמא יחתה בגחלים — שבת יח ע״ב: «גזירה שמא יחתה בגחלים»"
    },
    {
      term: "גְּרוּפָה וּקְטוּמָה",
      src: { fr: "OH 253:1 (רנ״ג)", en: "OH 253:1 (רנ״ג)", he: "או״ח רנ״ג, א׳" },
      fr: "Foyer vidé de toutes ses braises (גרף), OU dont les braises sont recouvertes de cendre pour diminuer leur chaleur (קטם) — le séif dit « או » : l’un ou l’autre",
      en: "A stove cleared of all its coals (גרף), OR whose coals are covered with ash to reduce their heat (קטם) — the seif says “או”: either one",
      he: "כירה שהוציא ממנה את כל הגחלים (גרף), או שכיסה את הגחלים באפר למעט חומם (קטם) — «או» בלשון הסעיף"
    },
    {
      term: "מַאֲכַל בֶּן דְּרוֹסַאי",
      src: { fr: "OH 253:1 (רנ״ג) ; OH 254:2 (רנ״ד) ; Michna Beroura 253 (רנ״ג), ס״ק ל״ח", en: "OH 253:1 (רנ״ג); OH 254:2 (רנ״ד); Mishnah Berurah 253 (רנ״ג), ס״ק ל״ח", he: "או״ח רנ״ג, א׳; רנ״ד, ב׳; משנה ברורה רנ״ג ס״ק ל״ח" },
      fr: "Note du séif : « שם אדם שהי׳ אוכל מאכלו שלא נתבשל כל צרכו » (nom d’un homme qui mangeait son plat avant cuisson complète). Mesure en OH 254:2 (רנ״ד) : « שהוא חצי בישולו » (la moitié) ; la Michna Beroura (ס״ק ל״ח) rapporte : « י״א חצי בישול וי״א שליש בישול… » (moitié ou tiers)",
      en: "Note in the seif: “שם אדם שהי׳ אוכל מאכלו שלא נתבשל כל צרכו” (a man who ate his food not fully cooked). Measure in OH 254:2 (רנ״ד): “שהוא חצי בישולו” (half); Mishnah Berurah (ס״ק ל״ח) cites two views: “י״א חצי בישול וי״א שליש בישול…” (half or a third)",
      he: "ביאור בסעיף: «שם אדם שהי׳ אוכל מאכלו שלא נתבשל כל צרכו». השיעור ברנ״ד ב׳: «שהוא חצי בישולו», ובמשנה ברורה ס״ק ל״ח: «י״א חצי בישול וי״א שליש בישול…»"
    },
    {
      term: "קְדֵרָה חַיְּיתָא",
      src: { fr: "Talmud, Chabbat 18b (cf. OH 253:1 (רנ״ג) : חי שלא נתבשל כלל)", en: "Talmud, Shabbat 18b (cf. OH 253:1 (רנ״ג): חי שלא נתבשל כלל)", he: "שבת יח ע״ב (השווה רנ״ג, א׳: חי שלא נתבשל כלל)" },
      fr: "Marmite de mets totalement cru (qui n’a pas commencé à cuire avant Chabbat)",
      en: "Pot of completely raw food (that has not begun cooking before Shabbat)",
      he: "קדרה של תבשיל חי לגמרי שטרם התחיל להתבשל"
    },
    {
      term: "מֵחֲזֵי כִּמְבַשֵּׁל",
      src: { fr: "Michna Beroura 253 (רנ״ג), ס״ק ל״ז (à propos de la Hazara) — terme absent du texte du Choulhan Aroukh", en: "Mishnah Berurah 253 (רנ״ג), ס״ק ל״ז (on Chazara) — term absent from the Shulchan Aruch’s own text", he: "משנה ברורה רנ״ג ס״ק ל״ז (בדין חזרה) — מונח שאינו בלשון השולחן ערוך" },
      fr: "Apparence de cuisiner pendant Chabbat — « כשבא להחזירה בשבת דמחזי כמבשל » (explique pourquoi remettre un plat pendant Chabbat a ses propres conditions au séif 2)",
      en: "Appearing to cook on Shabbat — “כשבא להחזירה בשבת דמחזי כמבשל” (explains why returning a pot on Shabbat has distinct rules in Seif 2)",
      he: "נראה כמבשל בשבת — «כשבא להחזירה בשבת דמחזי כמבשל» (מבאר מדוע לחזרה בשבת בסעיף ב׳ יש תנאים משלה)"
    }
  ],

  /* Courants & Architecture halakhique (présentation honnête sans trancher à la place du Rav) */
  traditions: [
    {
      id: "mehaber",
      badge: { fr: "Texte de base · Mehaber", en: "Base text · Mechaber", he: "גוף השו״ע · המחבר" },
      name: {
        fr: "Choulhan Aroukh (Rabbi Yossef Karo) · OH 253:1 (רנ״ג)",
        en: "Shulchan Aruch (Rabbi Yosef Karo) · OH 253:1 (רנ״ג)",
        he: "שולחן ערוך (רבי יוסף קארו) · או״ח רנ״ג, א׳"
      },
      quote: "אסור ליתן עליה תבשיל מבע״י… אלא א״כ נתבשל כל צרכו והוא מצטמק (פי׳ הולך וחסר) ורע לו… וי״א שכל שנתבשל כמאכל בן דרוסאי… מות׳ להשהותו…",
      note: {
        fr: "Structure dite סתם ויש אומרים : Rabbi Yossef Karo énonce d’abord une 1re opinion sans nom (סתם), puis une 2e opinion introduite par « וי״א ». Comment les décisionnaires séfarades articulent cette règle générale avec l’usage et les appareils électriques modernes (plata) doit être vérifié auprès d’un Rav (relecture rabbinique séfarade en attente).",
        en: "The Stam ve-Yesh Omrim (סתם ויש אומרים) structure: Rabbi Yosef Karo first states an unattributed opinion (סתם), then a second introduced by “וי״א”. How Sephardic decisors apply this structure to custom and modern electric platas must be checked with a Rabbi (Sephardic rabbinic review pending).",
        he: "מבנה סתם ויש אומרים: המחבר מביא תחילה דעה ראשונה בסתם ואחריה דעה שנייה בלשון «וי״א». יישום הכללים הללו למעשה ולפלטה חשמלית טעון בירור אצל רב פוסק (ממתין להגהה רבנית ספרדית)."
      }
    },
    {
      id: "rema",
      badge: { fr: "Usage ashkénaze · Rema", en: "Ashkenazi custom · Rema", he: "מנהג אשכנז · הרמ״א" },
      name: {
        fr: "Glose du Rema (Rabbi Moché Isserles) · OH 253:1 (רנ״ג)",
        en: "Rema’s Gloss (Rabbi Moshe Isserles) · OH 253:1 (רנ״ג)",
        he: "הגהת הרמ״א (רבי משה איסרליש) · או״ח רנ״ג, א׳"
      },
      quote: "הגה ונהגו להקל כסברא האחרונה.",
      note: {
        fr: "Le Rema indique explicitement l’usage ashkénaze de s’appuyer sur la seconde opinion (« וי״א »). Attention toutefois : les décisionnaires ashkénazes discutent en détail du blech, des boutons de gaz et des plaques modernes — consulter un Rav de tradition ashkénaze (relecture rabbinique ashkénaze en attente).",
        en: "The Rema explicitly records the Ashkenazi custom to rely on the latter opinion (“וי״א”). However, Ashkenazi authorities discuss blechs, knobs, and modern appliances in detail — consult an Ashkenazi Rabbi (Ashkenazi rabbinic review pending).",
        he: "הרמ״א מציין במפורש את המנהג להקל כסברא האחרונה («וי״א»). עם זאת, פרטי היישום בבלעך ובמכשירים בני-זמננו נידונים בפוסקי אשכנז — יש לשאול רב (ממתין להגהה רבנית אשכנזית)."
      }
    },
    {
      id: "chabad_note",
      badge: { fr: "Lien DaatTorah · Niveau 4", en: "DaatTorah link · Level 4", he: "קישור DaatTorah · רמה 4" },
      name: {
        fr: "Repère sur daattorah.com, siman 253 (רנ״ג) · Choulhan Aroukh HaRav",
        en: "Note on daattorah.com, Siman 253 (רנ״ג) · Shulchan Aruch HaRav",
        he: "הערה על daattorah.com, סימן רנ״ג · שולחן ערוך הרב"
      },
      quote: "",
      note: {
        fr: "La page complète du Siman 253 (רנ״ג) sur daattorah.com présente 4 niveaux d’étude, dont la perspective de l’Admour HaZaken (Choulhan Aroukh HaRav, tradition Habad), distincte du texte de base Sefaria étudié ici (aucun extrait CC-BY-NC n’est recopié dans ce pilote).",
        en: "The full Siman 253 (רנ״ג) page on daattorah.com offers 4 study levels, including the perspective of the Alter Rebbe (Shulchan Aruch HaRav, Chabad tradition), distinct from the base Sefaria text studied here (no CC-BY-NC text is copied into this pilot).",
        he: "דף סימן רנ״ג המלא באתר daattorah.com כולל 4 רמות לימוד ומתייחס גם לשיטת אדמו״ר הזקן (שולחן ערוך הרב), הנפרדת מלשון השו״ע הבסיסית הנלמדת כאן."
      }
    }
  ]
};
