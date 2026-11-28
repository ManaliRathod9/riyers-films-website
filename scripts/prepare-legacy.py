from bs4 import BeautifulSoup
from pathlib import Path
import json,re,html
R=Path(__file__).resolve().parents[1]; s=BeautifulSoup((R/'docs/source/legacy-home.html').read_text(),'html.parser'); assets=json.loads((R/'docs/asset-manifest.json').read_text())
assets=[a for a in assets if '&quot;' not in a['url'] and ' ' not in a['url'] and a['url'].split('?')[0].lower().endswith(('.jpg','.jpeg','.webp','.png','.mp4'))]
(R/'docs/asset-manifest.json').write_text(json.dumps(assets,indent=2))
texts=[]
for e in s.select('h1,h2,h3,h4,p'):
 t=e.get_text(' ',strip=True)
 if t and t not in texts:texts.append(t)
links=[]
for a in s.select('a[href]'):
 item={'label':a.get_text(' ',strip=True) or a.get('aria-label') or a['href'],'url':a['href']}
 if item not in links:links.append(item)
images=[]
for a in assets:
 if '/legacy/' in a['local'] and a['status']=='200' and not any(i['name']==Path(a['local']).name[9:] for i in images): images.append({'src':'/'+a['local'].replace('public/',''),'name':Path(a['local']).name[9:],'url':a['url']})
(R/'data/legacy.json').write_text(json.dumps({'paragraphs':texts,'links':links,'images':images},ensure_ascii=False,indent=2))

(R/"data/media-index.json").write_text(json.dumps([{"url":a["url"],"src":"/"+a["local"].removeprefix("public/"),"name":Path(a["local"]).name} for a in assets if a["status"]=="200"],indent=2))
