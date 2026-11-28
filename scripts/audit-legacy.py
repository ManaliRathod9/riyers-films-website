from bs4 import BeautifulSoup
from pathlib import Path
import json, subprocess, hashlib, re, html
root=Path(__file__).resolve().parents[1]; s=BeautifulSoup((root/'docs/source/legacy-home.html').read_text(),'html.parser'); assets=json.loads((root/'docs/asset-manifest.json').read_text()); urls=set()
for e in s.find_all(['img','source','iframe']):
 if e.get('src'): urls.add(e['src'])
 for item in e.get('srcset','').split(', '):
  if item.startswith('https:'): urls.add(item.rsplit(' ',1)[0])
urls.update(re.findall(r'https://(?:assets\.zyrosite\.com|i\.ytimg\.com)/[^\s"<>\\]+',html.unescape(str(s))))
known={a['url'] for a in assets}
for url in sorted(urls-known):
 if not url.startswith('http') or not url.split('?')[0].lower().endswith(('.jpg','.jpeg','.png','.webp','.mp4')): continue
 name=url.split('/')[-1].split('?')[0]; local='public/assets/legacy/'+hashlib.sha256(url.encode()).hexdigest()[:8]+'-'+name; p=root/local;p.parent.mkdir(parents=True,exist_ok=True)
 r=subprocess.run(['curl','-L','-sS','--max-time','30','-w','%{http_code}','-o',str(p),url],capture_output=True,text=True)
 assets.append({'url':url,'local':local,'status':r.stdout,'error':r.stderr,'sha256':hashlib.sha256(p.read_bytes()).hexdigest() if r.stdout=='200' else None}); print(r.stdout,name,flush=True)
(root/'docs/asset-manifest.json').write_text(json.dumps(assets,indent=2))
