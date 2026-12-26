#!/usr/bin/env python3
"""Generates every HTML page, the sitemap and the manifest. Edit tools/text.py, then run: python3 tools/build.py"""
import datetime, glob, hashlib, html, json, os, subprocess, sys
sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, 'tools'))
import text as X

SITE = 'https://vending-machine.sectools.tw'
LANGS = [('zh-Hant-TW', '', '中文', 'zh_TW', 'og.jpg'), ('ja', '/ja', '日本語', 'ja_JP', 'og-ja.jpg'), ('en', '/en', 'EN', 'en_US', 'og-en.jpg')]
DAY = datetime.date.today().isoformat(); K = ['zh', 'ja', 'en']; e = html.escape
at = lambda *p: os.path.join(ROOT, *p)
SRC = sorted(glob.glob(at('js/*.js')) + glob.glob(at('css/*.css')) + [at('vendor/three.js')])
V = hashlib.sha256(b''.join(open(f, 'rb').read() for f in SRC)).hexdigest()[:8]  # changes with the code, so caches never mix versions
MODS = ['/js/' + os.path.basename(f) for f in SRC if '/js/' in f]
IMPORTMAP = '<script type="importmap">' + json.dumps({'imports': {m: f'{m}?v={V}' for m in MODS}}, separators=(',', ':')) + '</script>\n'
G = 'https://fonts.googleapis.com/css2?family='
FONTS = [G + 'Noto+Sans+TC:wght@500;700;900&amp;family=Anton&amp;family=LXGW+WenKai+TC:wght@700&amp;display=swap', G + 'Zen+Kaku+Gothic+New:wght@500;700;900&amp;family=Anton&amp;family=Klee+One:wght@600&amp;display=swap', G + 'Zen+Kaku+Gothic+New:wght@500;700;900&amp;family=Anton&amp;family=Klee+One:wght@600&amp;display=swap']

def drinks():
    """Names and prices come straight from the game, so the page and the machine always agree."""
    cache, jsc = at('tools/drinks.json'), '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
    if os.path.exists(jsc):
        tmp = at('tools/.dump.js'); open(tmp, 'w', encoding='utf8').write("import('%s/js/drinks.js').then((m)=>print(JSON.stringify(m.DRINKS.map(({id,price,hot,secret,special,site,zh,ja,en})=>({id,price,hot:!!hot,secret:!!secret,special:!!special,site,zh,ja,en})))))" % ROOT)
        try:
            r = subprocess.run([jsc, tmp], capture_output=True, text=True, timeout=30); d = json.loads(r.stdout); open(cache, 'w', encoding='utf8').write(json.dumps(d, ensure_ascii=False, indent=0) + '\n')
        finally: os.remove(tmp)
    return json.load(open(cache, encoding='utf8'))
D = drinks()
FARM = {d['id'] for d in [d for d in D if not d['secret'] and not d['special']][23:]}  # the second shelf: only these link to their site
ld = lambda o: f'<script type="application/ld+json">{json.dumps(o, ensure_ascii=False)}</script>\n'
SUPPORT = '<div class="st-support"><a class="st-coffee" href="https://sectools.tw/support" target="_blank" rel="noopener noreferrer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 10h2a3 3 0 0 1 0 6h-2M6 5V3m4 2V2m4 3V3"/></svg><span>%s</span></a></div>'

def head(i, title, desc, extra='', index=True):
    lang, base, _, loc, og = LANGS[i]; url = f'{SITE}{base}/'
    alt = ''.join(f'<link rel="alternate" hreflang="{l[0]}" href="{SITE}{l[1]}/">' for l in LANGS) + f'<link rel="alternate" hreflang="x-default" href="{SITE}/">'
    meta = f'<link rel="canonical" href="{url}">{alt}' if index else '<meta name="robots" content="noindex">'
    return f'''<!doctype html>
<html lang="{lang}" data-mode="hero">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{meta}
<meta name="theme-color" content="#101318">
<meta property="og:type" content="website"><meta property="og:site_name" content="{e(X.NAME[i])}"><meta property="og:title" content="{e(X.NAME[i])}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/{og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="{loc}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="{FONTS[i]}">
<link rel="stylesheet" href="/css/site.css?v={V}">
{extra}</head>
<body>
'''

# Chooses a town before anything heavy loads, so there is something to look at from the first moment.
PLACE = '<script>!function(){var p=["snow","rain","rice","sea"],d=new Date,h=d.getHours(),m=d.getMonth(),i=-1;try{i=JSON.parse(localStorage.getItem("corner-vending-1")).place}catch(e){}var q=p.indexOf(new URLSearchParams(location.search).get("place"));if(q>=0)i=q;if(!(i>=0&&i<4))i=h>=6&&h<16?2:h>=16&&h<19?3:m>9||m<3?0:1;document.getElementById("stage").dataset.place=p[i];document.getElementById("poster").style.backgroundImage="url(/img/"+p[i]+".webp)"}()</script>'

def page(i):
    lang, base, _, _, og = LANGS[i]; k = K[i]; q = lambda p: X.FACTS and p[i]
    langs = ''.join(f'<a href="{l[1]}/" lang="{l[0]}" hreflang="{l[0]}"' + (' aria-current="true"' if j == i else '') + f'>{l[2]}</a>' for j, l in enumerate(LANGS))
    how = ''.join(f'<li data-t="{t}"><b>{q(h)}</b><p>{q(p)}</p></li>' for t, h, p in X.HOW); tips = ''.join(f'<p>{q(t)}</p>' for t in X.TIPS)
    def item(d):
        n, ty, _ = d[k]; site = f'<a href="https://{d["site"]}.sectools.tw/">{d["site"]}<wbr>.sectools.tw</a>' if d.get('site') and d['id'] in FARM else ''
        return f'<li{" class=h" if d["hot"] else ""}><img src="/img/d/{d["id"]}.webp" width="132" height="240" alt="{e(n)}" loading="lazy" decoding="async"><span class="pr">¥{d["price"]}</span><b>{e(n)}</b><p>{e(ty)}</p>{site}</li>'
    house = [d for d in D if not d['secret'] and not d['special']][:23]; sites = [d for d in D if not d['secret'] and not d['special']][23:]
    towns = ''.join(f'<li><button type="button" data-town="{j}"><img src="/img/{t}.webp" width="720" height="960" alt="{e(q(n))}" loading="lazy" decoding="async"><span><b>{q(n)}</b><small>{q(p)}</small></span></button></li>' for j, (t, n, p) in enumerate(X.TOWNS))
    facts = ''.join(f'<div><dt><span class="big">{q(b)}</span>{q(t)}</dt><dd>{q(p)}<span class="cite">{X.SRC[i]}<a href="{u}" rel="noopener">{s}</a></span></dd></div>' for b, t, p, s, u in X.FACTS)
    faq = ''.join(f'<details><summary>{q(a)}</summary><p>{q(b)}</p></details>' for a, b in X.FAQ)
    data = ld({'@context': 'https://schema.org', '@type': 'VideoGame', 'name': X.NAME[i], 'description': X.DESC[i], 'url': f'{SITE}{base}/', 'image': f'{SITE}/{og}', 'inLanguage': lang, 'gamePlatform': 'Web browser', 'applicationCategory': 'Game', 'operatingSystem': 'Any', 'genre': 'Simulation', 'playMode': 'SinglePlayer', 'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'TWD'}, 'author': {'@type': 'Organization', 'name': 'SecTools.tw', 'url': 'https://sectools.tw'}})
    data += ld({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q(a), 'acceptedAnswer': {'@type': 'Answer', 'text': q(b)}} for a, b in X.FAQ]})
    extra = f'<link rel="preload" as="script" href="/vendor/three.js?v={V}">\n{IMPORTMAP}<link rel="modulepreload" href="/js/main.js?v={V}">\n{data}'
    return head(i, X.TITLE[i], X.DESC[i], extra) + f'''<main>
<section id="stage" data-mode="hero"><div id="poster"></div>{PLACE}<canvas id="cv" role="img" aria-label="{e(X.CANVAS[i])}"></canvas><div id="flash"></div>
<div id="bar"><a class="brand" href="{base}/"><img src="/icon.svg" width="26" height="26" alt=""><span>{X.NAME[i]}</span></a><nav class="lang">{langs}</nav></div>
<div id="hero"><p class="kick">{X.KICK[i]}</p><h1>{X.H1[i]}</h1><p class="lead">{X.LEAD[i]}</p><div class="go"><button id="start" type="button"><i aria-hidden="true">100</i><span>{X.START[i]}</span><em>{X.WAIT[i]}</em></button><a class="more" href="#how">{X.MORE[i]}</a></div><noscript><p class="lead">{X.NOJS[i]}</p></noscript></div></section>
<section class="how" id="how"><h2>{X.HOW_H[i]}</h2><ol>{how}</ol><div class="tips">{tips}</div></section>
<section class="towns" id="towns"><h2>{X.TOWN_H[i]}</h2><p class="lead">{X.TOWN_P[i]}</p><ul>{towns}</ul></section>
<section class="menu" id="menu"><h2>{X.MENU_H[i]}</h2><p class="lead">{X.MENU_P[i]}</p><h3>{q(X.SHELF_A[0])}</h3><p>{q(X.SHELF_A[1])}</p><ul class="shelf">{''.join(map(item, house))}<li class="q"><img src="/img/d/nazo.webp" width="132" height="240" alt="{e([d for d in D if d['special']][0][k][0])}" loading="lazy" decoding="async"><span class="pr">¥100</span><b>{e([d for d in D if d['special']][0][k][0])}</b><p>{e([d for d in D if d['special']][0][k][1])}</p></li></ul>
<h3>{q(X.SHELF_B[0])}</h3><p>{q(X.SHELF_B[1])}</p><ul class="shelf">{''.join(map(item, sites))}</ul></section>
<section class="facts" id="facts"><h2>{X.FACT_H[i]}</h2><dl>{facts}</dl></section>
<section class="faq" id="faq"><h2>{X.FAQ_H[i]}</h2><div>{faq}</div></section>
<section class="thanks" id="thanks"><h2>{X.THANKS_H[i]}</h2><p class="lead">{X.THANKS_P[i]}</p>{SUPPORT % X.SUPPORT[i]}</section>
</main>
<footer class="foot"><nav><a href="https://sectools.tw/tools/">{X.MORESITES[i]}</a><a href="https://github.com/stwater20/vending-machine" rel="noopener">{X.SRCCODE[i]}</a></nav><p>{X.BY[i]}</p></footer>
<script src="/vendor/three.js?v={V}" defer></script>
<script type="module" src="/js/main.js?v={V}"></script>
</body>
</html>
'''

def write(p, s):
    os.makedirs(os.path.dirname(at(p)), exist_ok=True); open(at(p), 'w', encoding='utf8').write(s)
for i, l in enumerate(LANGS): write(f'{l[1].strip("/")}/index.html'.lstrip('/'), page(i))
write('404.html', head(0, X.N404[0][0], X.N404[1][0], index=False) + '<main class="page404"><h1>' + X.N404[0][0] + '</h1><p>' + X.N404[1][0] + '</p><p>' + '　'.join(f'<a href="{l[1]}/" lang="{l[0]}">{X.N404[2][i]}</a>' for i, l in enumerate(LANGS)) + '</p></main>\n</body>\n</html>\n')
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + ''.join(f'<url><loc>{SITE}{l[1]}/</loc><lastmod>{DAY}</lastmod>' + ''.join(f'<xhtml:link rel="alternate" hreflang="{m[0]}" href="{SITE}{m[1]}/"/>' for m in LANGS) + '</url>\n' for l in LANGS) + '</urlset>\n')
write('robots.txt', f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
write('manifest.webmanifest', json.dumps({'name': X.NAME[0], 'short_name': '販賣機', 'start_url': '/', 'display': 'standalone', 'background_color': '#101318', 'theme_color': '#101318', 'icons': [{'src': '/icon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': '/icon-512.png', 'sizes': '512x512', 'type': 'image/png'}, {'src': '/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}]}, ensure_ascii=False, indent=1) + '\n')
write('CNAME', 'vending-machine.sectools.tw\n'); write('.nojekyll', '')
print('built', V, len(D), 'drinks')
