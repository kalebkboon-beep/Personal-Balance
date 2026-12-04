import json, urllib.request, xml.etree.ElementTree as ET, hashlib, datetime, email.utils, re
from pathlib import Path
from urllib.parse import urlparse
ROOT=Path(__file__).resolve().parents[1]
def safe(url): return urlparse(url).scheme=='https' and bool(urlparse(url).hostname)
def date(s):
    try: return email.utils.parsedate_to_datetime(s).isoformat()
    except Exception:
        try: return datetime.datetime.fromisoformat(s.replace('Z','+00:00')).isoformat()
        except Exception: return ''
def parse(raw,src):
    if src.get('type')=='epmc':
        rows=[(r.get('title',''), 'https://europepmc.org/article/'+r['source']+'/'+r['id'],r.get('firstPublicationDate',''),r.get('journalTitle','Europe PMC')) for r in json.loads(raw)['resultList']['result'] if r.get('id') and r.get('source')]
    else:
        root=ET.fromstring(raw); rows=[]
        for n in root.findall('.//item')+root.findall('.//{http://www.w3.org/2005/Atom}entry'):
            def get(k): return n.findtext(k) or n.findtext('{http://www.w3.org/2005/Atom}'+k) or ''
            link=get('link'); a=n.find('{http://www.w3.org/2005/Atom}link')
            if not link and a is not None: link=a.get('href','')
            rows.append((get('title'),link,get('pubDate') or get('published') or get('updated'),get('source') or src['name']))
    return [dict(id=hashlib.sha256(link.encode()).hexdigest()[:20],title=title[:350],url=link,date=date(d),publisher=publisher[:150],source=src['id'],category=src['category']) for title,link,d,publisher in rows[:40] if title and safe(link)]
def main():
    old=json.loads((ROOT/'intelligence.json').read_text()); items=[]; status=[]
    for src in json.loads((ROOT/'sources.json').read_text()):
        try:
            if not safe(src['url']): raise ValueError('HTTPS vereist')
            with urllib.request.urlopen(urllib.request.Request(src['url'],headers={'User-Agent':'PersonalBalance/5.0 (public news reader)'}),timeout=20) as r: raw=r.read(2000001)
            if len(raw)>2000000: raise ValueError('Feed te groot')
            new=parse(raw,src); items.extend(new); status.append({'id':src['id'],'ok':True,'count':len(new)})
        except Exception as e:
            items.extend(x for x in old['items'] if x['source']==src['id']); status.append({'id':src['id'],'ok':False,'error':str(e)[:160]})
    unique={x['id']:x for x in items}; result={'updated':datetime.datetime.now(datetime.timezone.utc).isoformat(),'items':sorted(unique.values(),key=lambda x:x['date'],reverse=True),'status':status}
    (ROOT/'intelligence.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
if __name__=='__main__': main()
