#!/usr/bin/env python3
"""Sitemap : 15 URL par siman pour 402-405, sur le modèle du bloc du 401, insérées après lui ; lastmod du jour (argument)."""
import re, sys
DATE = sys.argv[1]
p = '/home/user/Daat.ai/sitemap.xml'; s = open(p).read()
assert '/oh/402/' not in s
urls = re.findall(r'  <url>\n.*?</url>\n', s, re.S)
b = [u for u in urls if re.search(r'<loc>https://daattorah.com/oh/401/', u)]
assert len(b) == 15, len(b)
fin = s.index(b[-1]) + len(b[-1])
neuf = ''.join(re.sub(r'<lastmod>.*?</lastmod>', f'<lastmod>{DATE}</lastmod>', u.replace('/oh/401/', f'/oh/{n}/')) for n in (402, 403, 404, 405) for u in b)
open(p, 'w').write(s[:fin] + neuf + s[fin:])
print(neuf.count('<url>'), 'URL ajoutées')
