from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote,urljoin
from collections import Counter
import sys
class Parser(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True);self.links=[];self.ids=set();self.noindex=False;self.imgs=[]
 def handle_starttag(self,t,a):
  a=dict(a)
  if 'id' in a:self.ids.add(a['id'])
  if t=='meta' and a.get('name','').lower()=='robots' and 'noindex' in a.get('content','').lower():self.noindex=True
  if t in ['a','link','script','img','iframe','source']:
   for k in ['href','src']:
    if a.get(k):self.links.append((t,a[k]))
  if t=='img':self.imgs.append(a)
if __name__=='__main__':
 root=Path(sys.argv[1]);prefix=sys.argv[2];pages={};missing=[];external=Counter();noindex=[];nimg=0;bad=0;broken_frag=[]
 for file in root.rglob('*.html'):
  p=Parser();p.feed(file.read_text());pages[file.resolve()]=p
  if not p.noindex:noindex.append(str(file))
  nimg+=len(p.imgs);bad+=sum(not('width'in i and 'height'in i) for i in p.imgs)
 for file,p in pages.items():
  pageurl=prefix+file.relative_to(root.resolve()).as_posix().removesuffix('index.html')
  for tag,link in p.links:
   u=urlsplit(urljoin('https://preview.invalid'+pageurl,link))
   if u.scheme!='https' or u.netloc!='preview.invalid':external[(tag,u.netloc or u.scheme)]+=1;continue
   if not u.path.startswith(prefix):continue # other website outside scope
   rel=unquote(u.path[len(prefix):]);dest=(root/rel).resolve()
   if dest.is_dir():dest=dest/'index.html'
   if not dest.exists():missing.append((str(file.relative_to(root.resolve())),link));continue
   if tag=='a' and u.fragment and dest in pages and unquote(u.fragment) not in pages[dest].ids:broken_frag.append((str(file.relative_to(root.resolve())),link))
 print('Pages:',len(pages),'images:',nimg,'missing dimensions:',bad,'noindex missing:',noindex,'missing URL:',len(missing),'missing fragment:',len(broken_frag))
 print('missing',missing[:50]);print('broken fragments',broken_frag[:20]);print('external',external.most_common(15))
 sys.exit(bool(noindex or missing or broken_frag))
