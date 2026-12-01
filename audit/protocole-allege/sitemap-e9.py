#!/usr/bin/env python3
"""Sitemap : 15 URL par siman pour 398-401, sur le modèle du bloc du 397, insérées après lui ; lastmod du jour (argument)."""
import re, sys
DATE = sys.argv[1]
p = '/home/user/Daat.ai/sitemap.xml'; s = open(p).read()
assert '/oh/398/' not in s
urls = re.findall(r'  <url>\n.*?</url>\n', s, re.S)
b = [u for u in urls if re.search(r'<loc>https://daattorah.com/oh/397/', u)]
assert len(b) == 15, len(b)
fin = s.index(b[-1]) + len(b[-1])
neuf = ''.join(re.sub(r'<lastmod>.*?</lastmod>', f'<lastmod>{DATE}</lastmod>', u.replace('/oh/397/', f'/oh/{n}/')) for n in (398, 399, 400, 401) for u in b)
open(p, 'w').write(s[:fin] + neuf + s[fin:])
print(neuf.count('<url>'), 'URL ajoutées')
