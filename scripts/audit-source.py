#!/usr/bin/env python3
"""Reproducible read-only public-site crawl. Requires curl and beautifulsoup4.
Run from any directory; writes source snapshots and manifests in this project.
No external HTML destinations are crawled; only referenced media/styles/scripts.
"""
from pathlib import Path
from bs4 import BeautifulSoup
import hashlib, html, json, re, subprocess, urllib.parse as U
ROOT=Path(__file__).resolve().parents[1]
BASE='https://riyersfilms.com/'
queue=[(BASE+'index.html','page'),(BASE,'page'),(BASE+'robots.txt','document'),(BASE+'sitemap.xml','document')]
seen=set(); assets=[]; pages=[]; links=[]
def enqueue(url,kind):
 p=U.urlsplit(url)
 if p.scheme not in ('http','https'): return
 url=U.urlunsplit((p.scheme,p.netloc,p.path,p.query,''))
 if url not in seen and not any(q[0]==url for q in queue): queue.append((url,kind))
while queue:
 url,kind=queue.pop(0)
 if url in seen: continue
 seen.add(url); parsed=U.urlsplit(url); same=parsed.netloc=='riyersfilms.com'
 rawpath=parsed.path.lstrip('/')
 path=Path(rawpath or 'legacy-home.html')
 if '..' in path.parts: continue
 doc=kind in ('page','document','style','script') or path.suffix in ('.html','.css','.js','.xml','.txt')
 if same: dest=ROOT/('docs/source' if doc else 'public')/path
 else: dest=ROOT/('docs/source/external' if doc else 'public/assets/legacy')/(hashlib.sha256(url.encode()).hexdigest()[:8]+'-'+path.name)
 dest.parent.mkdir(parents=True,exist_ok=True)
 result=subprocess.run(['curl','-L','-sS','--max-time','90','--retry','1','-w','%{http_code}','-o',str(dest),url],capture_output=True,text=True)
 ok=result.returncode==0 and result.stdout=='200'
 row={'url':url,'local':str(dest.relative_to(ROOT)),'status':result.stdout,'error':result.stderr.strip(),'sha256':hashlib.sha256(dest.read_bytes()).hexdigest() if ok else None}
 (pages if doc else assets).append(row)
 print(result.stdout,url,flush=True)
 if not ok or not doc: continue
 raw=dest.read_text(errors='replace'); soup=BeautifulSoup(raw,'html.parser'); refs=[]
 row['forms']=[dict(f.attrs) for f in soup.find_all('form')]
 for e in soup.find_all(True):
  for attr in ('href','src','poster','action','data-src'):
   if e.get(attr): refs.append((e.name,attr,e[attr]))
  if e.get('srcset'):
   for item in re.split(r',\s+(?=https?://|/|assets/)',e['srcset']):
    value=re.sub(r'\s+\d+(?:w|x)$','',item.strip())
    if value: refs.append((e.name,'srcset',value))
  if e.name=='meta' and e.get('property')=='og:image': refs.append(('img','content',e.get('content','')))
 refs.extend(('sitemap','loc',v) for v in re.findall(r'<loc>(.*?)</loc>',raw))
 refs.extend(('css','url',v) for v in re.findall(r'url\([\"\']?([^\)\"\']+)',raw))
 decoded=html.unescape(raw)
 refs.extend(('embedded','url',v) for v in re.findall(r'https://(?:assets\.zyrosite\.com|i\.ytimg\.com)/[^\s"<>\\]+',decoded) if v.split('?')[0].lower().endswith(('.jpg','.jpeg','.png','.webp','.mp4')))
 refs.extend(('script','url',v) for v in re.findall(r'[\"\']((?:assets/|videos/)[^\"\'\s<>]+)[\"\']',decoded))
 for tag,attr,original in refs:
  resolved=U.urljoin(url,original); p=U.urlsplit(resolved)
  links.append({'source':url,'tag':tag,'attribute':attr,'original':original,'resolved':resolved})
  ext=Path(p.path).suffix.lower()
  if p.netloc=='riyersfilms.com':
   enqueue(resolved,'page' if ext in ('','.html') else 'style' if ext=='.css' else 'script' if ext=='.js' else 'asset')
  elif tag in ('img','source','video','css','embedded'):
   enqueue(resolved,'asset')
  elif tag=='link' and ext=='.css': enqueue(resolved,'style')
 for name,data in [('asset',assets),('page',pages),('link',links)]:
  (ROOT/f'docs/{name}-manifest.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
for name,data in [('asset',assets),('page',pages),('link',links)]:
 (ROOT/f'docs/{name}-manifest.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
