#!/usr/bin/env python3
"""Generates every HTML page, the sitemap and the manifest. Edit tools/text.py, then run: python3 tools/build.py"""
import re, datetime, glob, hashlib, html, importlib, json, os, subprocess, sys
sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, 'tools'))
import text as X, text_museum as Z, text_guide as B
from text_places import CITIES as FIRST_CITIES
from text_lakes import CITIES as SPRING_AUTUMN
CITIES = {**FIRST_CITIES, **SPRING_AUTUMN}

class Words:
    """One machine's words. Anything it does not say itself, the drink machine says for it."""
    def __init__(s, kind): s.kind = kind; s.own = X if kind == 'drink' else importlib.import_module('text_' + kind)
    def __getattr__(s, n): return getattr(s.own, n) if hasattr(s.own, n) else getattr(X, n)
KINDS = ['drink'] + [k for k in ['ice', 'udon', 'gacha', 'omikuji', 'tea', 'pudding', 'flowers'] if os.path.exists(os.path.join(ROOT, 'tools', f'text_{k}.py'))]
T = {k: Words(k) for k in KINDS}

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

def goods():
    """Names and prices come straight from the game, so the page and the machine always agree."""
    cache, jsc = at('tools/goods.json'), '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
    if os.path.exists(jsc):
        mods = {'drink': ('drinks', 'DRINKS'), **{k: ('d-' + k, 'ITEMS') for k in KINDS[1:]}, 'gacha_sets': ('d-gacha', 'SERIES'), 'omikuji_sets': ('d-omikuji', 'TOPICS')}; tmp = at('tools/.dump.js')
        open(tmp, 'w', encoding='utf8').write('Promise.all([' + ','.join(f"import('{ROOT}/js/{f}.js').then((m)=>['{k}',m.{n}.map(({{id,price,hot,secret,special,site,set,place,zh,ja,en}})=>({{id,price,hot:!!hot,secret:!!secret,special:!!special,site,set,place,zh,ja,en}}))])" for k, (f, n) in mods.items()) + ']).then((a)=>print(JSON.stringify(Object.fromEntries(a))),(e)=>print("!"+e+e.stack))')
        try:
            r = subprocess.run([jsc, tmp], capture_output=True, text=True, timeout=30)
            if not r.stdout.startswith('{'): sys.exit('goods: ' + r.stdout + r.stderr)
            open(cache, 'w', encoding='utf8').write(json.dumps(json.loads(r.stdout), ensure_ascii=False, indent=0) + '\n')
        finally: os.remove(tmp)
    return json.load(open(cache, encoding='utf8'))
GOODS = goods(); D = GOODS['drink']
FARM = {d['id'] for d in [d for d in D if not d['secret'] and not d['special']][23:]}  # the second shelf: only these link to their site
ld = lambda o: f'<script type="application/ld+json">{json.dumps(o, ensure_ascii=False)}</script>\n'
SUPPORT = '<div class="st-support"><a class="st-coffee" href="https://sectools.tw/support" target="_blank" rel="noopener noreferrer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 10h2a3 3 0 0 1 0 6h-2M6 5V3m4 2V2m4 3V3"/></svg><span>%s</span></a><a class="st-coffee" href="https://github.com/stwater20/vending-machine" target="_blank" rel="noopener noreferrer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/></svg><span>%s</span></a></div>'
# Ten machines for the 2014 peak, two of them gone: 1.95 million is about a fifth fewer.
TEN_AT = X.FACTS[0][4]
TEN = '<svg class="ten" viewBox="0 0 296 48" aria-hidden="true">' + ''.join(f'<g transform="translate({j * 30} 0)"' + (' class="gone"' if j > 7 else '') + '><path class="b" d="M2 1h22a1 1 0 0 1 1 1v43H1V2a1 1 0 0 1 1-1Z"/><path class="w" d="M4 5h18v20H4Z"/><path class="g" d="M4 14.500h18M4 24h18"/><path class="h" d="M4 34h12v5H4Z"/></g>' for j in range(10)) + '</svg>'

SQUARE = {'udon', 'gacha', 'omikuji', 'pudding'}
INK = ''.join(sorted({c for k in KINDS for t, _, _ in T[k].HOW for c in t}))  # glyphs of the display font used in the page's own labels
path = lambda i, k='drink': f'{LANGS[i][1]}/' + ('' if k == 'drink' else k + '/')
ogimg = lambda i, k='drink': LANGS[i][4] if k == 'drink' else f'og/{k}-{K[i]}.jpg'
def head(i, title, desc, extra='', index=True, kind='drink'):
    lang, base, _, loc, _ = LANGS[i]; url = SITE + path(i, kind); og = ogimg(i, kind)
    image_alt = CITY_ALT[kind][i] if kind in CITIES else (Z if kind == 'museum' else B if kind == 'guide' else T[kind]).CANVAS[i]
    locales = ''.join(f'<meta property="og:locale:alternate" content="{m[3]}">' for m in LANGS if m[3] != loc)
    alt = ''.join(f'<link rel="alternate" hreflang="{l[0]}" href="{SITE}{path(j, kind)}">' for j, l in enumerate(LANGS)) + f'<link rel="alternate" hreflang="x-default" href="{SITE}{path(0, kind)}">'
    meta = f'<meta name="robots" content="max-image-preview:large"><link rel="canonical" href="{url}">{alt}' if index else '<meta name="robots" content="noindex">'
    return f'''<!doctype html>
<html lang="{lang}" data-mode="hero">
{HUSH}<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{meta}
<meta name="theme-color" content="#101318">
<meta property="og:type" content="{'article' if kind in CITIES else 'website'}"><meta property="og:site_name" content="{e(X.NAME[i])}"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/{og}"><meta property="og:image:alt" content="{e(image_alt)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="{loc}">
{locales}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{e(title)}"><meta name="twitter:description" content="{e(desc)}"><meta name="twitter:image" content="{SITE}/{og}"><meta name="twitter:image:alt" content="{e(image_alt)}">
<link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="{FONTS[i]}">
<link rel="stylesheet" href="/css/site.css?v={V}">
{extra}</head>
<body>
'''

# Chooses a town before anything heavy loads, so there is something to look at from the first moment.
# A gift's names and message sit in the address. Cloudflare puts analytics first thing in <head>, and those read the address, so this runs
# before <head> and moves the gift into the history entry, where a reload still finds it.
HUSH = '<script>/^#g=/.test(location.hash)&&history.replaceState({g:location.hash},"",location.pathname+location.search)</script>\n'
PLACE = '<script>!function(){var p=' + json.dumps([town for town, _, _ in X.TOWNS]) + ',d=new Date,h=d.getHours(),m=d.getMonth(),i=-1;try{i=JSON.parse(localStorage.getItem("corner-vending-1")).place}catch(e){}var q=p.indexOf(new URLSearchParams(location.search).get("place"));if(q>=0)i=q;if(!(i>=0&&i<p.length))i=h>=6&&h<16?2:h>=16&&h<19?3:m>9||m<3?0:1;document.getElementById("stage").dataset.place=p[i];document.getElementById("poster").style.backgroundImage="url(/img/"+p[i]+".webp)"}()</script>'

CITY_ALT = {
    'fuji': ['遊戲中的河口湖，紅葉下的販賣機背後有天鵝船與雪頂富士山', 'ゲームの河口湖。紅葉の下の自販機、スワンボートと雪化粧の富士山', 'A maple tree, a red machine and a swan boat against Mount Fuji in the 3D game'],
    'nara': ['遊戲中的奈良，斑點小鹿站在櫻花樹下，旁邊是深褐色販賣機和石燈籠', 'ゲームの奈良。桜の下に子鹿、濃茶色の自販機、石灯籠', 'A fawn, a brown vending machine and stone lanterns under cherry trees in the 3D Nara scene'],
    'sapporo': ['札幌雪夜的 3D 場景，雪白的小鳥坐在電視塔旁的長椅上', '雪の札幌を描いた3Dゲーム。ベンチのシマエナガと時計の光るテレビ塔', 'A snowy vending machine, a long-tailed tit and the glowing TV Tower in the 3D Sapporo scene'],
    'kyoto': ['京都東山的 3D 茶屋街角，金魚風鈴、紙傘與遠方的五重塔', '3Dゲームの東山。茶屋の金魚の風鈴と和傘、遠くに五重塔', 'A goldfish wind chime, a paper parasol and a distant pagoda in the 3D Kyoto scene'],
    'okinawa': ['沖繩海岸的 3D 販賣機，朱槿、紅瓦和看海的風獅爺', '3Dゲームの沖縄。赤瓦とハイビスカス、海を眺めるシーサー', 'A seaside vending machine, hibiscus flowers, red tiles and a shisa in the 3D Okinawa scene'],
}
PHOTO_LABEL = ['日本街角實拍', '日本の街角写真', 'Street photos of Japan']

def city_links(i, current=None):
    links = ''.join(f'<a href="{path(i, town)}">{e(data["h1"][i])} →</a>' for town, data in CITIES.items() if town != current)
    return f'<nav class="city-links"><strong>{PHOTO_LABEL[i]}</strong>{links}</nav>'

def city(i, town):
    """Static, readable with scripts off. Photography and game artwork have separate credits."""
    data = CITIES[town]
    lang = LANGS[i][0]
    url = SITE + path(i, town)
    q = lambda words: e(words[i])
    heading = q(data['h1'])
    langs = ''.join(f'<a href="{path(j, town)}" lang="{l[0]}" hreflang="{l[0]}"' + (' aria-current="true"' if j == i else '') + f'>{l[2]}</a>' for j, l in enumerate(LANGS))
    photo_note = ['取自 Wikimedia Commons，沿用原縮圖', 'Wikimedia Commons の縮小画像をそのまま掲載', 'Unmodified thumbnail from Wikimedia Commons'][i]
    jump = ['走進 3D 街景', '3D の街を歩く', 'Take a 3D walk'][i]
    buy = ['到這裡買飲料', 'この町で飲みものを買う', 'Buy a drink in the game'][i]
    game_label = ['遊戲場景', 'ゲームの風景', 'In the game'][i]
    info_url, info = data['info']
    tab = ['販賣機實拍', '自販機の写真', 'The machine'][i]
    area = ['當地風景', '街の風景', 'The setting'][i]
    number = list(CITIES).index(town) + 1
    play_url = f'{path(i)}?place={town}'
    walk = f'<a class="stroll" href="{play_url}#walk">{jump} <b>→</b></a>'
    shot = f'/img/places/{town}-wide.webp'
    images, photos, chapters = [], [], []
    for j, (filename, w, h, title, author, source, name, license_url, alt, subhead, paragraph) in enumerate(data['photos']):
        src = '/img/places/' + filename
        images.append({'@type': 'ImageObject', 'name': title, 'caption': alt[i], 'creator': {'@type':'Person', 'name':author},
                       'creditText': f'{author} / Wikimedia Commons', 'contentUrl': SITE + src, 'url': source, 'license': license_url,
                       'acquireLicensePage': source, 'width': w, 'height': h})
        load = 'loading="lazy"' if j else 'fetchpriority="high"'
        photos.append(f"""<figure><img src="{src}" width="{w}" height="{h}" alt="{q(alt)}" {load}>
<figcaption>{e(author)} · <a href="{e(source)}">{e(title)}</a> · <a rel="license" href="{e(license_url)}">{e(name)}</a><br>{photo_note}</figcaption></figure>""")
        chapters.append(f'<div class="observation"><p class="tag">{j+1:02}　{(tab, area)[j]}</p><h2>{q(subhead)}</h2><p>{q(paragraph)}</p></div>')
    bottle = next((d for d in GOODS['drink'] if d.get('place') == town), None)
    reward = ''
    if bottle:
        product_name = e(bottle[K[i]][0])
        prompt = q(B.STAMP_DRINK)
        reward = f"""<a class="local-bottle" href="{play_url}"><img src="/img/d/{bottle['id']}.webp" width="448" height="640" alt="{product_name}" loading="lazy">
<div><strong>{product_name} →</strong><p>{prompt}</p></div></a>"""
    article = ld({'@context':'https://schema.org','@type':'Article','headline':data['h1'][i], 'description':data['desc'][i],
                  'url':url,'inLanguage':lang,'mainEntityOfPage':url,'image':images + [{'@type':'ImageObject','contentUrl':SITE + shot,'caption':CITY_ALT[town][i]}],
                  'author':{'@type':'Organization','name':'SecTools.tw','url':'https://sectools.tw/'},
                  'citation': [info_url] + [img['url'] for img in images], 'isPartOf':{'@id':SITE+'/#site'}})
    crumbs = ld({'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[
        {'@type':'ListItem','position':j,'name':label,'item': SITE + path(i, target)}
        for j,(label,target) in enumerate([(X.NAME[i],'drink'),(B.NAME[i],'guide'),(data['h1'][i],town)],1)]})
    extra = f'<link rel="stylesheet" href="/css/places.css?v={V}">\n{article}{crumbs}'
    return head(i, data['title'][i], data['desc'][i], extra, kind=town) + f"""<main class="journal {town}">
<article>
<header><div class="mast"><a class="brand" href="{path(i)}"><img src="/icon.svg" width="26" height="26" alt="">{q(X.NAME)}</a><nav class="lang">{langs}</nav></div>
<div class="opening"><div class="headline"><a class="volume" href="{path(i,'guide')}#{town}">{PHOTO_LABEL[i]}　/　{number:02}</a>
<h1>{heading}</h1><p>{q(data['lead'])}</p>{walk}</div>{photos[0]}</div></header>
<div class="notebook">
{chapters[0]}
<section class="setting">{photos[1]}<div>{chapters[1]}<a class="more-info" href="{e(info_url)}">{q(info)} ↗</a></div></section>
<section class="game-scene"><img src="{shot}" width="1440" height="810" alt="{q(CITY_ALT[town])}" loading="lazy">
<div><p class="tag">03　{game_label}</p><h2>{jump}</h2><p>{q(data['play'])}</p>
<div class="paths">{walk}<a href="{play_url}">{buy} →</a></div></div></section>{reward}
</div></article>
<div class="onward">{city_links(i,town)}<a class="guide-link" href="{path(i,'guide')}#{town}">{q(B.PROMO)} →</a></div>
</main><footer class="foot"><nav>{''.join(f'<a href="{path(i, k)}">{q(T[k].SHORT)}</a>' for k in KINDS)}</nav><p>{X.BY[i]}</p></footer></body></html>
"""

def row(i, kind):
    featured = ['drink','pudding','flowers']
    order = featured + [k for k in KINDS if k not in featured]
    return ''.join(f'<a href="{path(i, k)}" data-k="{k}"{" aria-current=true" if k == kind else ""}><img src="/img/m-{k}.webp" width="180" height="300" alt=""><span>{T[k].SHORT[i]}</span></a>' for k in order)

def page(i, kind):
    X = T[kind]; lang, base, _, _, _ = LANGS[i]; k = K[i]; q = lambda p: p[i]; url = SITE + path(i, kind)
    langs = ''.join(f'<a href="{path(j, kind)}" lang="{l[0]}" hreflang="{l[0]}"' + (' aria-current="true"' if j == i else '') + f'>{l[2]}</a>' for j, l in enumerate(LANGS))
    pic = lambda n, w, h, alt='': f'<img src="/img/how/{kind}-{n}{"-" + k if os.path.exists(at(f"img/how/{kind}-{n}-{k}.webp")) else ""}.webp" width="{w}" height="{h}" alt="{e(alt)}" loading="lazy" decoding="async">'  # a photo with words in it has one file per language
    how = ''.join(f'<li data-t="{t}">{pic(j, 640, 800, f"{X.SHORT[i]}｜{q(h)}" if i < 2 else f"{X.SHORT[i]}: {q(h)}")}<b>{q(h)}</b><p>{q(p)}</p></li>' for j, (t, h, p) in enumerate(X.HOW, 1)); tips = ''.join(f'<li>{pic(f"t{j}", 480, 480)}<p>{q(t)}</p></li>' for j, t in enumerate(X.TIPS, 1))
    def item(d):
        n, ty = d[k][:2]; site = f'<a href="https://{d["site"]}.sectools.tw/">{d["site"]}<wbr>.sectools.tw</a>' if d.get('site') and d['id'] in FARM else ''; c = 'q' if d['special'] else 'h' if d['hot'] else ''
        return f'<li{" class=" + c if c else ""}><img src="/img/d/{d["id"]}.webp" width="{160 if kind in SQUARE else 132}" height="{160 if kind in SQUARE else 240}" alt="{e(n)}" loading="lazy" decoding="async"><span class="pr">¥{d["price"]}</span><b>{e(n)}</b>{f'<p>{e(ty)}</p>' if kind != 'gacha' else ''}{site}</li>'
    shelves = ''.join(f'<h3>{q(h)}</h3><p>{q(p)}</p><ul class="shelf k-{kind}">{"".join(map(item, l))}</ul>' for h, p, l in X.SHELVES(GOODS[kind]))
    towns = ''.join(f'<li><button type="button" data-town="{j}"><img src="/img/{t}.webp" width="720" height="960" alt="{e(q(n))}" loading="lazy" decoding="async"><span><b>{q(n)}</b><small>{q(p)}</small></span></button></li>' for j, (t, n, p) in enumerate(X.TOWNS))
    big = lambda b: f'<span class="big">{b}</span>' if '⇄' not in b else '<span class="big two">' + '<i>⇄</i>'.join(f'<span>{h.strip()}</span>' for h in b.split('⇄')) + '</span>'
    facts = ''.join(f'<div><dt>{big(q(b))}<span class="t">{q(t)}</span></dt><dd>{TEN if u == TEN_AT else ""}{q(p)}{f'<span class="cite">{X.SRC[i]}<a href="{u}" rel="noopener">{s}</a></span>' if u else ''}</dd></div>' for b, t, p, s, u in X.FACTS)
    faq = ''.join(f'<details><summary>{q(a)}</summary><p>{q(b)}</p></details>' for a, b in X.FAQ)
    others = ''.join(f'<li><a href="{path(i, o)}" data-k="{o}"><img src="/img/m-{o}.webp" width="180" height="300" alt="{e(T[o].NAME[i])}" loading="lazy" decoding="async"><b>{T[o].SHORT[i]}</b><p>{T[o].BLURB[i]}</p></a></li>' for o in KINDS if o != kind) + f'<li><a href="{path(i, "museum")}"><img src="/img/m-museum.webp" width="180" height="300" alt="{e(Z.NAME[i])}" loading="lazy" decoding="async"><b>{Z.SHORT[i]}</b><p>{Z.BLURB[i]}</p></a></li>'
    more = f'<section class="others" id="others"><h2>{X.OTHERS_H[i]}</h2><p class="lead">{X.OTHERS_P[i]}</p><ul>{others}</ul></section>\n' if others else ''
    game = {'@context': 'https://schema.org', '@type': 'VideoGame', 'name': X.NAME[i], 'description': X.DESC[i], 'url': url, 'image': f'{SITE}/{ogimg(i, kind)}', 'inLanguage': lang, 'gamePlatform': 'Web browser', 'applicationCategory': 'GameApplication', 'operatingSystem': 'Any', 'genre': 'Simulation', 'playMode': 'SinglePlayer', 'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'TWD'}, 'author': {'@type': 'Organization', 'name': 'SecTools.tw', 'url': 'https://sectools.tw'}}
    game['isPartOf'] = {'@id': SITE + '/#site'}
    game['screenshot'] = [SITE + '/img/how/' + kind + '-' + str(j) + (f'-{k}' if os.path.exists(at(f'img/how/{kind}-{j}-{k}.webp')) else '') + '.webp' for j in range(1, len(X.HOW)+1)]
    data = ld(game) + ld({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q(a), 'acceptedAnswer': {'@type': 'Answer', 'text': q(b)}} for a, b in X.FAQ]})
    if kind == 'drink' and i == 0:
        data += ld({'@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#site', 'name': X.NAME[0], 'alternateName': X.NAME[1:], 'url': SITE + '/', 'inLanguage': [m[0] for m in LANGS]})
    if kind != 'drink': data += ld({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': T['drink'].NAME[i], 'item': SITE + path(i)}, {'@type': 'ListItem', 'position': 2, 'name': X.NAME[i], 'item': url}]})
    extra = f'<link rel="preload" as="script" href="/vendor/three.js?v={V}">\n{IMPORTMAP}<link rel="modulepreload" href="/js/main.js?v={V}"><link rel="modulepreload" href="/js/m-{kind}.js?v={V}">\n{data}'
    return head(i, X.TITLE[i], X.DESC[i], extra, kind=kind) + f'''<main>
<section id="stage" data-mode="hero" data-kind="{kind}" data-ink="{INK}"><div id="poster"></div>{PLACE}<canvas id="cv" role="img" aria-label="{e(X.CANVAS[i])}"></canvas><div id="flash"></div>
<div id="bar"><a class="brand" href="{base}/"><img src="/icon.svg" width="26" height="26" alt=""><span>{T['drink'].NAME[i]}</span></a><nav class="lang">{langs}</nav></div>
<div id="hero"><p class="kick">{X.KICK[i]}</p><h1>{X.H1[i]}</h1><p class="lead">{X.LEAD[i]}</p><div class="go"><button id="start" type="button"><i aria-hidden="true">100</i><span>{X.START[i]}</span><em>{X.WAIT[i]}</em></button><a class="more" href="#how">{X.MORE[i]}</a></div><noscript><p class="lead">{X.NOJS[i]}</p></noscript></div>
<nav id="row" aria-label="{X.OTHERS_H[i]}">{row(i, kind)}</nav></section>
<section class="how" id="how"><h2>{X.HOW_H[i]}</h2><ol>{how}</ol><h3>{X.TIPS_H[i]}</h3><ul class="tips">{tips}</ul></section>
{more}<section class="menu" id="menu"><h2>{X.MENU_H[i]}</h2><p class="lead">{X.MENU_P[i]}</p>{shelves}</section>
<section class="towns" id="towns"><h2>{X.TOWN_H[i]}</h2><p class="lead">{X.TOWN_P[i]}</p><ul>{towns}</ul>{city_links(i)}<a class="guide-link" href="{path(i, 'guide')}">{B.PROMO[i]} →</a></section>
<section class="facts" id="facts" data-body="{kind}"><h2>{X.FACT_H[i]}</h2><dl>{facts}</dl></section>
<section class="faq" id="faq"><h2>{X.FAQ_H[i]}</h2><div>{faq}</div></section>
<section class="thanks" id="thanks"><h2>{X.THANKS_H[i]}</h2><p class="lead">{X.THANKS_P[i]}</p>{SUPPORT % (X.SUPPORT[i], X.STAR[i])}</section>
</main>
<footer class="foot"><nav>{''.join(f'<a href="{path(i, o)}">{T[o].SHORT[i]}</a>' for o in KINDS)}<a href="{path(i, 'museum')}">{Z.SHORT[i]}</a><a href="{path(i, 'guide')}">{B.NAME[i]}</a></nav><nav><a href="https://sectools.tw/tools/">{X.MORESITES[i]}</a><a href="https://github.com/stwater20/vending-machine" rel="noopener">{X.SRCCODE[i]}</a></nav><p>{X.BY[i]}</p></footer>
<script src="/vendor/three.js?v={V}" defer></script>
<script type="module" src="/js/main.js?v={V}"></script>
</body>
</html>
'''

def museum(i):
    """The museum: a hall to walk through, and the same notes as plain text below it."""
    lang, base, _, _, _ = LANGS[i]; k = K[i]; q = lambda p: p if isinstance(p, str) else p[i]; url = SITE + path(i, 'museum')
    langs = ''.join(f'<a href="{path(j, 'museum')}" lang="{l[0]}" hreflang="{l[0]}"' + (' aria-current="true"' if j == i else '') + f'>{l[2]}</a>' for j, l in enumerate(LANGS))
    ex = ''.join(f'<li data-ex="{d}" data-big="{big}"><img src="/img/museum/{d}.webp" width="480" height="600" alt="{e(q(n))}" loading="lazy" decoding="async"><div><p class="when"><span class="yr">{q(y)}</span><span class="pl">{q(w)}</span></p><h3>{q(n)}</h3><p>{q(t)}</p><span class="cite">{T["drink"].SRC[i]}<a href="{u}" rel="noopener">{q(s)}</a></span><button type="button" class="see">{Z.SEE[i]}</button><span hidden class="do">{q(b)}</span><span hidden class="after">{q(a)}</span></div></li>' for d, big, y, w, n, t, b, a, s, u in Z.EX)
    cans = ','.join(d['id'] for d in [d for d in D if not d['secret'] and not d['special']][:24]); ar = lambda d: f'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{d}"/></svg>'
    shops = ''.join(f'<li><a href="{path(i, o)}" data-k="{o}"><img src="/img/m-{o}.webp" width="180" height="300" alt="{e(T[o].NAME[i])}" loading="lazy" decoding="async"><b>{T[o].SHORT[i]}</b><p>{T[o].BLURB[i]}</p></a></li>' for o in KINDS)
    data = ld({'@context': 'https://schema.org', '@type': 'WebPage', 'name': Z.NAME[i], 'description': Z.DESC[i], 'url': url, 'inLanguage': lang, 'image': f'{SITE}/{ogimg(i, "museum")}', 'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': j, 'name': f'{q(x[4])} ({q(x[2])})'} for j, x in enumerate(Z.EX, 1)]}}) + ld({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': T['drink'].NAME[i], 'item': SITE + path(i)}, {'@type': 'ListItem', 'position': 2, 'name': Z.NAME[i], 'item': url}]})
    extra = f'<link rel="preload" as="script" href="/vendor/three.js?v={V}">\n{IMPORTMAP}<link rel="modulepreload" href="/js/museum.js?v={V}">\n{data}'
    return head(i, Z.TITLE[i], Z.DESC[i], extra, kind='museum') + f'''<main>
<section id="stage" class="hall" data-mode="hero" data-home="{base}/" data-cans="{cans}" data-done="{e(Z.DONE[i])}"><div id="poster" style="background-image:url(/img/museum.webp)"></div><canvas id="cv" role="img" aria-label="{e(Z.CANVAS[i])}"></canvas>
<div id="bar"><a class="brand" href="{base}/"><img src="/icon.svg" width="26" height="26" alt=""><span>{T['drink'].NAME[i]}</span></a><nav class="lang">{langs}</nav><button type="button" class="chip snd" aria-label="{Z.SOUND[i]}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z"/><path class="w" d="M16.5 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/><path class="x" d="m17 9.500 5 5m0-5-5 5"/></svg></button></div>
<div id="hero"><p class="kick">{Z.KICK[i]}</p><h1>{Z.H1[i]}</h1><p class="lead">{Z.LEAD[i]}</p><div class="go"><button id="start" type="button"><i aria-hidden="true">0</i><span>{Z.START[i]}</span><em>{Z.WAIT[i]}</em></button><a class="more" href="#list">{Z.MORE[i]}</a></div><noscript><p class="lead">{Z.NOJS[i]}</p></noscript></div>
<div class="mz" role="group" aria-label="{Z.NAME[i]}"><div class="card"><p class="when"><span class="mz-y"></span><span class="mz-w"></span></p><h2 class="mz-h"></h2><p class="mz-p"></p><p class="mz-r" aria-live="polite"></p><button type="button" class="btn main mz-act"><span></span></button><p class="mz-hint">{Z.HINT[i]}</p></div><div class="mz-nav"><button type="button" class="mz-prev" aria-label="{Z.PREV[i]}">{ar("m15 5-7 7 7 7")}</button><div class="mz-dots"></div><span class="mz-n"></span><button type="button" class="mz-next" aria-label="{Z.NEXT[i]}">{ar("m9 5 7 7-7 7")}</button></div></div><div class="toast" role="status"></div></section>
<section class="list" id="list"><h2>{Z.LIST_H[i]}</h2><p class="lead">{Z.LIST_P[i]}</p><ol id="exhibits">{ex}</ol></section>
<section class="others" id="others"><h2>{Z.HOME_H[i]}</h2><p class="lead">{Z.HOME_P[i]}</p><ul>{shops}</ul></section>
<section class="thanks" id="thanks"><h2>{T['drink'].THANKS_H[i]}</h2><p class="lead">{T['drink'].THANKS_P[i]}</p>{SUPPORT % (T['drink'].SUPPORT[i], T['drink'].STAR[i])}</section>
</main>
<footer class="foot"><nav>{''.join(f'<a href="{path(i, o)}">{T[o].SHORT[i]}</a>' for o in KINDS)}<a href="{path(i, 'museum')}">{Z.SHORT[i]}</a><a href="{path(i, 'guide')}">{B.NAME[i]}</a></nav><nav><a href="https://sectools.tw/tools/">{T['drink'].MORESITES[i]}</a><a href="https://github.com/stwater20/vending-machine" rel="noopener">{T['drink'].SRCCODE[i]}</a></nav><p>{T['drink'].BY[i]}</p></footer>
<script src="/vendor/three.js?v={V}" defer></script>
<script type="module" src="/js/museum.js?v={V}"></script>
</body>
</html>
'''

def guide(i):
    """Render all routes and clues in HTML. JavaScript adds the player's own stamps."""
    lang = LANGS[i][0]
    kind = 'guide'
    q = lambda words: words[i]
    url = SITE + path(i, kind)
    langs = ''.join(f'<a href="{path(j, kind)}" lang="{l[0]}" hreflang="{l[0]}"' + (' aria-current="true"' if j == i else '') + f'>{l[2]}</a>' for j, l in enumerate(LANGS))
    stock = [(k, d) for k in KINDS for d in GOODS[k] if d.get('place')]
    routes = {k: next((d[K[i]][0] for d in GOODS[k] if d['special']), q(B.RACK)) for k in KINDS}
    cards = []
    for index, (town, name, _) in enumerate(X.TOWNS, 1):
        finds = []
        for k, item in stock:
            if item['place'] != town: continue
            href = f'{path(i, k)}?place={town}'
            product = e(item[K[i]][0])
            finds.append(f'<li><a href="{href}"><img src="/img/d/{item["id"]}.webp" width="88" height="110" alt="{product}" loading="lazy"><b>{product}</b><small>{q(T[k].SHORT)} · {e(routes[k])}</small></a></li>')
        extra_tip = f'<p>{q(B.STAMP_DRINK)}</p>' if any(d.get('place') == town for d in GOODS['drink']) else ''
        spoilers = f'<details><summary>{q(B.SHOW)} ({len(finds)})</summary><p>{q(B.CHANCE)}</p>{extra_tip}<ul>{"".join(finds)}</ul></details>' if finds else ''
        story = f'<a class="story" href="{path(i, town)}">{e(q(CITIES[town]["h1"]))} →</a>' if town in CITIES else ''
        cards.append(f"""<article class="stop" id="{town}">
<img class="street-photo" src="/img/{town}.webp" alt="{e(q(name))}" width="720" height="960" loading="lazy">
<div class="route"><div class="mark"></div><span class="number">{index:02}</span>
<h2>{q(name)}</h2><p>{q(B.CLUES[town])}</p><p class="found"></p>
<a class="visit" href="{path(i)}?place={town}#walk">{q(B.WALK)} →</a>{story}</div>{spoilers}</article>""")
    sources = []
    for title, author, license_name, license_url in B.SOURCES:
        ref = 'https://commons.wikimedia.org/wiki/File:' + title.replace(' ', '_')
        license_link = f'<a href="{license_url}">{license_name}</a>' if license_url else license_name
        sources.append(f'<li><a href="{ref}">{title}</a> · {author} · {license_link}</li>')
    data = ld({'@context': 'https://schema.org', '@type': 'WebPage', 'name': q(B.TITLE), 'description': q(B.DESC), 'url': url, 'inLanguage': lang,
               'image': SITE + '/img/parking-wide.webp', 'isPartOf': {'@id': SITE + '/#site'},
               'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': j, 'name': q(n), 'url': url + '#' + town} for j, (town, n, _) in enumerate(X.TOWNS, 1)]}})
    extra = f'<link rel="stylesheet" href="/css/guide.css?v={V}">\n{IMPORTMAP}{data}'
    return head(i, q(B.TITLE), q(B.DESC), extra, kind=kind) + f"""<main class="passport">
<header><div class="cover"><a class="brand" href="{path(i)}"><img src="/icon.svg" width="26" height="26" alt="">{q(X.NAME)}</a><nav class="lang">{langs}</nav></div>
<div class="intro"><div><h1>{q(B.NAME)}</h1><p>{q(B.INTRO)}</p><small>{q(B.LOCAL)}</small>
<output id="progress" data-complete="{q(B.COMPLETE)}"></output></div><img src="/img/parking-wide.webp" width="1440" height="810" alt="{e(q(B.CANVAS))}"></div></header>
<div class="stops">{''.join(cards)}</div>
<aside><div class="souvenirs"><a href="/og/poster-{K[i]}.jpg" download><img src="/og/poster-{K[i]}.jpg" width="1440" height="1800" loading="lazy" alt="{q(B.POSTER)}"></a>
<div><h2>{q(B.SHOPS)}</h2><p>{q(B.SHOP_P)}</p>
<nav><a class="visit" href="{path(i,'pudding')}">{q(T['pudding'].SHORT)} →</a>
<a class="visit" href="{path(i,'flowers')}">{q(T['flowers'].SHORT)} →</a></nav>
<a class="download" href="/og/poster-{K[i]}.jpg" download>{q(B.POSTER)} ↓</a></div></div>
<h2>{q(B.TROUBLE)}</h2><p>{q(B.RETURN)}</p>
<details><summary>{q(B.CREDIT)}</summary><p>{q(B.NOTE)}</p><ul>{''.join(sources)}</ul></details></aside></main>
<footer class="foot"><nav>{''.join(f'<a href="{path(i, o)}">{q(T[o].SHORT)}</a>' for o in KINDS)}<a href="{path(i, 'museum')}">{q(Z.SHORT)}</a></nav><p>{q(X.BY)}</p></footer>
<script type="module" src="/js/guide.js?v={V}"></script></body></html>
"""

# A cache key alone does not change what the page says.
prior, updated = {}, {}
if os.path.exists(at('sitemap.xml')):
    import xml.etree.ElementTree as ET
    for node in ET.parse(at('sitemap.xml')).getroot():
        prior[node.findtext('{*}loc')] = node.findtext('{*}lastmod')
def content(s): return re.sub(r'\?v=[0-9a-f]{8}', '', s)
def write(p, s):
    if p.endswith('index.html'):
        url = SITE + '/' + p[:-len('index.html')]
        same = os.path.isfile(at(p)) and content(open(at(p), encoding='utf8').read()) == content(s)
        updated[url] = (prior.get(url) if same else None) or DAY
    os.makedirs(os.path.dirname(at(p)), exist_ok=True); open(at(p), 'w', encoding='utf8').write(s)
for i in range(3):
    for kind in KINDS: write((path(i, kind) + 'index.html').lstrip('/'), page(i, kind))
for i in range(3):
    write((path(i, 'museum') + 'index.html').lstrip('/'), museum(i))
    write((path(i, 'guide') + 'index.html').lstrip('/'), guide(i))
    for town in CITIES: write((path(i, town) + 'index.html').lstrip('/'), city(i, town))
write('404.html', head(0, X.N404[0][0], X.N404[1][0], index=False) + '<main class="page404"><h1>' + X.N404[0][0] + '</h1><p>' + X.N404[1][0] + '</p><p>' + '　'.join(f'<a href="{l[1]}/" lang="{l[0]}">{X.N404[2][i]}</a>' for i, l in enumerate(LANGS)) + '</p></main>\n</body>\n</html>\n')
def entry(i, k):
    page_path = path(i, k)
    url = SITE + page_path
    body = open(at(page_path.lstrip('/') + 'index.html'), encoding='utf8').read()
    pics = ['/' + ogimg(i, k)] + re.findall(r'<img src="(/img/(?:how/|museum/|d/|places/|parking-wide)[^"]+)"', body)
    if k == 'guide': pics.append('/og/poster-' + K[i] + '.jpg')
    alts = ''.join(f'<xhtml:link rel="alternate" hreflang="{m[0]}" href="{SITE}{path(j, k)}"/>' for j, m in enumerate(LANGS))
    alts += f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE}{path(0, k)}"/>'
    images = ''.join(f'<image:image><image:loc>{SITE}{e(pic)}</image:loc></image:image>' for pic in dict.fromkeys(pics))
    return f'<url><loc>{url}</loc><lastmod>{updated[url]}</lastmod>{alts}{images}</url>\n'
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + ''.join(entry(i, k) for k in KINDS + ['museum', 'guide', *CITIES] for i in range(3)) + '</urlset>\n')
write('robots.txt', f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
write('manifest.webmanifest', json.dumps({'name': X.NAME[0], 'short_name': '販賣機', 'start_url': '/', 'display': 'standalone', 'background_color': '#101318', 'theme_color': '#101318', 'icons': [{'src': '/icon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': '/icon-512.png', 'sizes': '512x512', 'type': 'image/png'}, {'src': '/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}]}, ensure_ascii=False, indent=1) + '\n')
write('CNAME', 'vending-machine.sectools.tw\n'); write('.nojekyll', '')
print('built', V, {k: len(v) for k, v in GOODS.items()})
