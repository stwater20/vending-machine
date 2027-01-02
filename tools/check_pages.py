"""Run after tools/build.py. No browser or server needed."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parents[1]
site = 'https://vending-machine.sectools.tw'
langs = {'zh-Hant-TW':'', 'en':'/en', 'ja':'/ja'}
towns = ('sapporo', 'kyoto', 'okinawa', 'fuji', 'nara')
pages = ['', 'ice/', 'udon/', 'gacha/', 'tea/', 'omikuji/', 'pudding/', 'flowers/', 'museum/', 'guide/']
pages += [town + '/' for town in towns]
expected = {site + path + '/' + page for path in langs.values() for page in pages}
urls = {u.findtext('{*}loc'): u for u in ET.parse(root/'sitemap.xml').getroot()}
assert set(urls) == expected, set(urls) ^ expected

def local(url):
    u = urlsplit(url)
    if u.netloc and u.netloc != urlsplit(site).netloc: return
    if not u.path: return
    path = root / u.path.lstrip('/')
    if u.path.endswith('/'): path = path / 'index.html'
    assert path.is_file(), str(path)

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.meta, self.alts, self.ld, self.ids = {}, {}, [], set()
        self.links, self.imgs, self.figures = set(), {}, {}
        self.articles = self.in_article = 0
        self.figure = None
        self.title = self.h1 = ''
        self.tag = None
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            assert a['id'] not in self.ids, a['id']
            self.ids.add(a['id'])
        if tag == 'html': self.lang = a['lang']
        if tag == 'article':
            self.articles += 1
            self.in_article += 1
        if tag == 'figure' and self.in_article:
            self.figure = {'src': set(), 'links': set(), 'caption': False}
        if tag == 'a' and 'href' in a:
            self.links.add(a['href'])
            if self.figure is not None: self.figure['links'].add(a['href'])
        if tag == 'img':
            self.imgs[a['src']] = a.get('alt', '').strip()
            if self.figure is not None: self.figure['src'].add(a['src'])
        if tag == 'figcaption' and self.figure is not None:
            self.figure['caption'] = True
        if tag == 'link':
            if a.get('rel') == 'canonical': self.url = a['href']
            if 'hreflang' in a: self.alts[a['hreflang']] = a['href']
        if tag == 'meta': self.meta[a.get('name') or a.get('property')] = a.get('content')
        if tag == 'script' and a.get('type') == 'application/ld+json': self.tag = 'ld'
        if tag in ('title', 'h1'):
            assert not getattr(self,tag), tag
            self.tag = tag
        for key in ['src','href']:
            if key in a: local(a[key])
    def handle_endtag(self,tag):
        if tag == 'article': self.in_article -= 1
        if tag == 'figure' and self.figure is not None:
            for src in self.figure['src']: self.figures[src] = self.figure
            self.figure = None
        if tag in ('script','title','h1'): self.tag = None
    def handle_data(self,s):
        if self.tag == 'ld': self.ld.append(json.loads(s))
        elif self.tag: setattr(self,self.tag,getattr(self,self.tag)+s)

titles, descriptions, images = set(),set(),set()
for page in pages:
    alternates = {l: site + part + '/' + page for l,part in langs.items()}
    alternates['x-default'] = alternates['zh-Hant-TW']
    for lang, prefix in langs.items():
        u = alternates[lang]
        p = Page((root/(prefix + '/' + page).lstrip('/')/'index.html').read_text())
        assert p.lang == lang and p.alts == alternates and p.url == u, u
        assert p.h1.strip() and p.title and p.title not in titles and p.ld, u
        titles.add(p.title)
        assert 'noindex' not in p.meta['robots']
        assert p.meta['og:url'] == u and p.meta['og:title'] == p.title == p.meta['twitter:title'], u
        assert p.meta['og:image'] == p.meta['twitter:image'], u
        desc = p.meta['description']
        assert desc and desc == p.meta['og:description'] == p.meta['twitter:description'] and desc not in descriptions, u
        descriptions.add(desc)
        assert p.ld[0]['url'] == u and p.ld[0]['inLanguage'] == lang, u
        town = page.rstrip('/')
        if town in towns:
            base = '/img/places/' + town
            assert p.articles and p.imgs.get(base + '-wide.webp'), u
            assert p.meta['og:type'] == 'article' and p.ld[0]['@type'] == 'Article', u
            assert p.ld[1]['@type'] == 'BreadcrumbList' and p.ld[1]['itemListElement'][-1]['item'] == u
            article_images = {im['contentUrl']: im for im in p.ld[0]['image']}
            assert f'{prefix}/?place={town}#walk' in p.links, u
            for role in ('machine', 'street'):
                src = f'{base}-{role}.jpg'
                assert p.imgs.get(src) and src in p.figures, (u, src)
                figure = p.figures[src]
                assert figure['caption'], (u, src)
                im = article_images[site + src]
                assert im['license'] in figure['links'] and im['url'] in figure['links']
                assert im['creator']['name'] and im['caption'] == p.imgs[src]
                assert any(h.startswith('https://commons.wikimedia.org/wiki/File:') for h in figure['links']), (u, src)
                assert any(urlsplit(h).hostname == 'creativecommons.org' for h in figure['links']), (u, src)
            assert p.figures[base+'-machine.jpg'] is not p.figures[base+'-street.jpg'], u
        for shot in p.ld[0].get('screenshot',[]): local(shot)
        assert {a.get('hreflang'): a.get('href') for a in urls[u].findall('{*}link')} == alternates, u
        pics = {x.findtext('{*}loc') for x in urls[u].findall('{*}image')}
        assert p.meta['og:image'] in pics, u
        if town in towns: assert set(article_images) <= pics, u
        if page not in ['museum/'] and town not in towns:
            assert all(prefix + '/' + city + '/' in p.links for city in towns), u
        images.update(pics)
for path in sorted(images): local(path)
print(f'OK: {len(titles)} pages, {len(images)} distinct sitemap images, local links, metadata, structured data and reciprocal languages.')
