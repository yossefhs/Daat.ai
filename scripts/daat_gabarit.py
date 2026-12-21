"""daat_gabarit.py — charpente commune des pages générées de /beit-yossef et /maitres.

Module importé par scripts/gen-beit-yossef.py et scripts/gen-maitres.py. Il ne fait qu'habiller : l'entête
(SEO, hreflang, JSON-LD), le bandeau, le fil d'Ariane et le pied de page, dans les trois langues du site.
Le CONTENU vient des fichiers de data/ ; l'hébreu SOURCE vient de Sefaria (scripts/sefaria-extrait.py).
"""
import html
import json

SITE = 'https://daattorah.com'
LANGUES = ('fr', 'he', 'en')
SUFFIXE = {'fr': '', 'he': '-he', 'en': '-en'}
URL_LANG = {'fr': '', 'he': '/he', 'en': '/en'}
ACCUEIL = {'fr': '/index.html', 'he': '/index-he.html', 'en': '/index-en.html'}   # convention du site
ACCUEIL_CANON = {'fr': '/', 'he': '/he', 'en': '/en'}
LOCALE = {'fr': 'fr_FR', 'he': 'he_IL', 'en': 'en_US'}
INLANG = {'fr': 'fr-FR', 'he': 'he-IL', 'en': 'en-US'}

T = {
    'skip': {'fr': 'Aller au contenu principal', 'he': 'דלג לתוכן הראשי', 'en': 'Skip to main content'},
    'accueil': {'fr': 'Accueil', 'he': 'דף הבית', 'en': 'Home'},
    'shabbat': {'fr': 'Hilkhot Chabbat', 'he': 'הלכות שבת', 'en': 'Hilkhot Shabbat'},
    'by': {'fr': 'Beit Yossef', 'he': 'בית יוסף', 'en': 'Beit Yosef'},
    'maitres': {'fr': 'Les maîtres', 'he': 'חכמי ההלכה', 'en': 'The masters'},
    'chat': {'fr': '💬 IA Daat', 'he': '💬 דעת AI', 'en': '💬 Daat AI'},
    'pied': {
        'fr': 'DAAT דעת — © 5787 / 2026 · <a href="/index.html">Retour à l\'accueil</a> · Initié par le Rav Yossef Haim Samama',
        'he': 'DAAT דעת — © ה׳תשפ״ז / 2026 · <a href="/index-he.html">חזרה לדף הבית</a> · ביוזמת הרב יוסף חיים סממה',
        'en': 'DAAT דעת — © 5787 / 2026 · <a href="/index-en.html">Back to home</a> · Initiated by Rav Yossef Haim Samama',
    },
}

POLICES = ('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400'
           '&family=Frank+Ruhl+Libre:wght@300;400;500;700;900&family=Inter:wght@300;400;500;600&display=swap')


def e(s):
    """Échappe pour un attribut ou un nœud de texte."""
    return html.escape(s, quote=True)


def sans_balises(s):
    import re
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s)).strip()


def page(lang, chemin, titre, description, fil, corps, type_ld='Article', chemin_oh='/oh/'):
    """Rend le document complet.

    chemin : URL publique SANS langue (« /beit-yossef/242 ») ; fil : [(libellé, url ou None)] après l'accueil.
    """
    url = SITE + chemin + URL_LANG[lang]
    alt = ''.join('  <link rel="alternate" hreflang="%s" href="%s">\n' % (l, SITE + chemin + URL_LANG[l]) for l in LANGUES)
    alt += '  <link rel="alternate" hreflang="x-default" href="%s">\n' % (SITE + chemin)
    desc = sans_balises(description)
    crumbs = [{'@type': 'ListItem', 'position': 1, 'name': T['accueil'][lang], 'item': SITE + ACCUEIL_CANON[lang]}]
    for i, (lib, u) in enumerate(fil, start=2):
        crumbs.append({'@type': 'ListItem', 'position': i, 'name': lib, 'item': SITE + (u or chemin + URL_LANG[lang])})
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': [type_ld, 'LearningResource'], '@id': url + '#article', 'headline': titre, 'description': desc,
         'url': url, 'image': SITE + '/assets/img/og/og-default.png', 'inLanguage': INLANG[lang],
         'isAccessibleForFree': True, 'author': {'@id': SITE + '/#rav-samama'},
         'publisher': {'@id': SITE + '/#organization'}},
        {'@type': 'BreadcrumbList', 'itemListElement': crumbs}]}
    fil_html = '<a href="%s">%s</a>' % (ACCUEIL[lang], T['accueil'][lang])
    for lib, u in fil:
        fil_html += '<span class="sep">›</span>'
        fil_html += ('<a href="%s">%s</a>' % (u, e(lib))) if u else '<span class="current">%s</span>' % e(lib)
    langs = ''.join('<a href="%s"%s hreflang="%s" aria-label="%s">%s</a>' % (
        chemin + URL_LANG[l], ' class="active"' if l == lang else '', l,
        {'fr': 'Français', 'he': 'עברית', 'en': 'English'}[l], l.upper()) for l in LANGUES)
    d = 'rtl' if lang == 'he' else 'ltr'
    return f'''<!DOCTYPE html>
<html lang="{lang}" dir="{d}">
<head>
<meta charset="UTF-8">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{e(titre)} | DAAT</title>
<meta name="description" content="{e(desc)}">
<meta name="author" content="Rav Yossef Haim Samama">
<link rel="canonical" href="{url}">
{alt}<meta property="og:type" content="article">
<meta property="og:site_name" content="Daat Torah">
<meta property="og:title" content="{e(titre)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/img/og/og-default.png">
<meta property="og:locale" content="{LOCALE[lang]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(titre)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="{SITE}/assets/img/og/og-default.png">
<script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False, indent=2)}
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{POLICES}">
<link rel="stylesheet" href="/assets/css/beit-yossef.css">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#1A1F3A">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script src="/assets/js/pwa.js" defer></script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<a href="#main" class="skip-link">{T['skip'][lang]}</a>
<header class="by-header">
  <a href="{ACCUEIL[lang]}" class="by-logo"><span class="by-logo-he">דעת</span><span class="by-logo-en">Daat Torah</span></a>
  <nav class="by-nav">
    <a href="{ACCUEIL[lang]}">{T['accueil'][lang]}</a>
    <a href="{chemin_oh.rstrip('/') + URL_LANG[lang] if lang != 'fr' else chemin_oh}">{T['shabbat'][lang]}</a>
    <a href="/beit-yossef{URL_LANG[lang]}">{T['by'][lang]}</a>
    <a href="/maitres{URL_LANG[lang]}">{T['maitres'][lang]}</a>
    <span class="by-langs">{langs}</span>
  </nav>
</header>
<div class="by-crumb"><div class="by-crumb-inner">{fil_html}</div></div>
{corps}
<footer class="by-footer"><p>{T['pied'][lang]}</p></footer>
<script src="/assets/js/daat-copy.js" defer></script>
</body>
</html>
'''
