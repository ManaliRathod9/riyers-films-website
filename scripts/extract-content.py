from pathlib import Path
from bs4 import BeautifulSoup
import json,re
R=Path(__file__).resolve().parents[1]
def soup(n): return BeautifulSoup((R/'docs/source'/f'{n}.html').read_text(),'html.parser')
def txt(e): return e.get_text(' ',strip=True) if e else ''
films=[]
for card in soup('films').select('article.film'):
 slug=card.a['href'].replace('.html',''); detail=soup(slug).select_one('.detail'); img=card.img; year=re.search(r'20\d\d',txt(card.small)); ep=re.search(r'Part (\d+)',txt(card.small))
 films.append(dict(slug=slug,title=txt(card.h3),metadata=txt(card.small),detailMetadata=txt(detail.select_one('.eyebrow')),category=card['data-category'],year=year[0] if year else None,episode=int(ep[1]) if ep else None,poster='/'+img['src'],width=int(img['width']),height=int(img['height']),art='/'+detail.img['src'],description=txt(card.select_one('.film-synopsis')),synopsis=[txt(p) for p in detail.find_all('p')],videos=[dict(label=txt(a).replace(' ↗',''),url=a['href']) for a in detail.select('.actions a')]))
(R/'data/films.json').write_text(json.dumps(films,ensure_ascii=False,indent=2))
about=soup('about'); home=soup('index'); awards=soup('awards')
site=dict(about=[txt(p) for p in about.select('.about-intro p')],services=[txt(li) for li in about.select('.services li')],team=[dict(name=txt(a.h3),role=txt(a.select_one('.role')),bio=txt(a.p),image='/'+a.img['src']) for a in about.select('.team-grid article')],vision=[dict(label=txt(d.select_one('.eyebrow')),title=txt(d.h2),paragraphs=[txt(p) for p in d.find_all('p')]) for d in about.select('.vision > div')],story=txt(home.select_one('.stories-copy p')),spotlight=[txt(p) for p in home.select('.sunset-copy > p')],awards=[txt(p) for p in awards.select('.recognition > div:first-child > p')],socials=[dict(label=a.get('aria-label',txt(a)),url=a['href']) for a in home.select('footer .socials a')])
(R/'data/site.json').write_text(json.dumps(site,ensure_ascii=False,indent=2))
