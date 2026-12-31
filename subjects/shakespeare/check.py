# Independent check: the words and speakers in the finished pages against the Standard Ebooks source files.
#   python3 check.py <source text folder> <play folder> <built folder>
import re,json,sys,os
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
R,PLAY,OUT=sys.argv[1:4];X='{http://www.w3.org/1999/xhtml}';T='{http://www.idpf.org/2007/ops}type'
C=json.load(open(os.path.join(PLAY,'play.json')));nz=lambda t:re.sub(r'[\s\u2060\[\]]+','',t)
class P(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=True);s.st=[];s.sc=None;s.t={};s.w={}
    def handle_starttag(s,t,a):
        a=dict(a)
        if t in('meta','link','br','path','input'): return
        s.st.append((t,a.get('class') or ''))
        if a.get('class')=='scene': s.sc=a['id'][6:];s.t[s.sc]='';s.w[s.sc]=[]
        if a.get('class')=='who': s.w[s.sc].append('')
    def handle_endtag(s,t):
        while s.st and s.st.pop()[0]!=t: pass
    def handle_data(s,d):
        c=[x[1] for x in s.st]
        if 'l' in c: s.t[s.sc]+=d
        if 'who' in c and s.st[-1][0]=='b': s.w[s.sc][-1]+=d
def words(sec):
    for e in list(sec.iter()):
        for ch in list(e):
            if ch.tag==X+'a' and 'noteref' in (ch.get(T) or ''):   # editor's footnote marks aren't part of the play
                i=list(e).index(ch);tail=ch.tail or ''
                if i: e[i-1].tail=(e[i-1].tail or '')+tail
                else: e.text=(e.text or '')+tail
                e.remove(ch)
    rows=[];nested={id(x) for td in sec.iter(X+'td') for x in td.iter(X+'tr')}
    for tr in sec.iter(X+'tr'):
        if id(tr) in nested: continue
        td=tr.findall(X+'td')
        if len(td)==1: rows.append(('',''.join(td[0].itertext())))
        elif td: rows.append((re.sub(r'\s+',' ',''.join(td[0].itertext())).strip(),''.join(td[1].itertext())))
    return rows
RENUM=C.get('renum',{});SRC={}
def add(f,act):
    p=os.path.join(R,f)
    if not os.path.exists(p): return
    for sec in ET.parse(p).getroot().iter(X+'section'):
        ty=(sec.get(T) or '')
        if not re.search('scene|prologue|epilogue|chorus',ty): continue
        i=sec.get('id') or '';m=re.search(r'scene-\d+-(\d+)$',i);k=f'{act}.'+(m[1] if m else 'E' if 'epilogue' in ty+i else 'P');SRC[RENUM.get(k,k)]=words(sec)
add('prologue.xhtml',1)
if os.path.exists(os.path.join(R,'induction.xhtml')):
    for sec in ET.parse(os.path.join(R,'induction.xhtml')).getroot().iter(X+'section'):
        m=re.search(r'induction-scene-(\d+)$',sec.get('id') or '')
        if m: SRC['1.I'+m[1]]=words(sec)
        elif sec.get('id')=='induction' and 'scene' in (sec.get(T) or ''): SRC['1.I']=words(sec)
for a in range(1,6): add(f'act-{a}.xhtml',a)
add('epilogue.xhtml',5)
FIX={}
for k,r,i,x,y in C.get('fix',[]): FIX.setdefault(k,[]).append((nz(x),nz(y)))
tot=ok=nf=0;seen=[]
for a in range(1,6):
    p=P();p.feed(open(os.path.join(OUT,f'act-{a}.html'),encoding='utf-8').read())
    for k in p.t:
        sid=f'{a}.{k}';seen.append(sid);src=nz(''.join(b for _,b in SRC[sid]));got=nz(p.t[k]);tot+=1
        if src!=got:   # allow only the listed corrections
            for x,y in FIX.get(sid,[]): assert x in src,(sid,x);nf+=1
            import difflib
            for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,src,got,autojunk=False).get_opcodes():
                if op!='equal' and not any(x[:len(x)] and (src[max(0,i1-len(x)):i2+len(x)].find(x)>=0) and (got[max(0,j1-len(y)):j2+len(y)].find(y)>=0) for x,y in FIX.get(sid,[])): print('DIFF',sid,src[i1-20:i2+20],'|',got[j1-20:j2+20]);break
            else: src=got
        WF={r:w for k2,r,w in C.get('who_fix',[]) if k2==sid};ws=[C.get('show',{}).get(w,w) for w in (WF.get(i,w) for i,(w,_) in enumerate(SRC[sid])) if w];it=iter(w.strip() for w in p.w[k]);sub=all(any(nz(w)==nz(g) for g in it) for w in ws)
        same=src==got;ok+=same and sub
        if not(same and sub): print(sid,'text',same,'speakers',sub)
assert sorted(seen)==sorted(SRC),set(SRC)^set(seen)
print(C['title'],ok,'of',tot,'scenes match the source;',nf,'listed corrections')
raise SystemExit(0 if ok==tot else 1)
