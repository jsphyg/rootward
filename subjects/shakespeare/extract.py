# Turns a Standard Ebooks play into a plain list of speeches. Changes no words apart from the corrections in the play's play.json.
#   python3 -I extract.py <folder with act-1.xhtml ...> <play folder>
import re,json,sys,os
import xml.etree.ElementTree as ET
X='{http://www.w3.org/1999/xhtml}';T='{http://www.idpf.org/2007/ops}type'
R,PLAY=sys.argv[1],sys.argv[2]
def flat(el):
    if 'noteref' in (el.get(T) or ''): return ''
    out='' if el.tag==X+'br' else (el.text or '')
    if el.tag==X+'br': out='\n'
    for c in el:
        t=flat(c)
        if 'stage-direction' in (c.get(T) or ''): t='['+t.strip('\n')+']'
        out+=t+(c.tail or '')
    return out
cl=lambda s:re.sub(r'\s+',' ',s.replace('\u2060','')).strip()
def scene(sec):
    out=[]
    nested={id(x) for td in sec.iter(X+'td') for x in td.iter(X+'tr')}   # a bill or list inside a speech
    for tr in sec.iter(X+'tr'):
        if id(tr) in nested: continue
        a,b=tr.findall(X+'td');sp=[]
        blocks=list(b.iter(X+'p')) or [b]
        if b.find('.//'+X+'table') is not None:
            out.append({'who':cl(flat(a)),'lines':[cl('['+cl(flat(x)).strip('[]')+']') for x in b.findall(X+'p')]+[cl(' '.join(flat(y) for y in x)) for x in b.iter(X+'tr')]});continue
        for q in blocks:
            inl=lambda s:re.search('salutation|valediction|signature',s.get(T) or '')   # "Dear so-and-so" inside a prose letter isn't a verse line
            ls=[s for s in q if s.tag==X+'span' and not inl(s)]
            whole=cl(flat(q))
            if ls and re.sub(r'\s','',''.join(cl(flat(s)) for s in ls))==re.sub(r'\s','',whole): sp+=[cl(flat(s)) for s in ls]
            elif ls:   # verse lines with a direction or a few words outside the line spans
                cur=(q.text or '')
                for s in q:
                    t=flat(s);t='['+t+']' if 'stage-direction' in (s.get(T) or '') else t
                    if s in ls:
                        if cl(cur): sp.append(cl(cur))
                        cur='';sp.append(cl(t))
                    else: cur+=t
                    cur+=(s.tail or '')
                if cl(cur): sp.append(cl(cur))
            elif whole: sp.append(whole)
        nz=lambda t:re.sub(r'\s+','',t)
        assert nz(''.join(sp))==nz(cl(flat(b))),('text lost',sp[:3],cl(flat(b))[:200])
        if sp: out.append({'who':cl(flat(a)).replace(' ]',']'),'lines':sp})
    pl=[p for p in sec.findall(X+'p')]
    return {'place':cl(flat(pl[0])) if pl else '','rows':out}
S={}
cfg=json.load(open(os.path.join(PLAY,'play.json'))) if os.path.exists(os.path.join(PLAY,'play.json')) else {}
def add(f,act):
    root=ET.parse(os.path.join(R,f)).getroot();n=0
    for sec in root.iter(X+'section'):
        ty=sec.get(T) or ''
        if 'scene' in ty or 'prologue' in ty or 'epilogue' in ty or 'chorus' in ty:
            i=sec.get('id') or '';m=re.search(r'scene-\d+-(\d+)$',i)
            k=f'{act}.{m[1]}' if m else f'{act}.'+('E' if 'epilogue' in ty+i else 'P')
            k=cfg.get('renum',{}).get(k,k)   # a scene whose id in the source doesn't match its own heading
            assert k not in S,k
            S[k]=scene(sec)
if os.path.exists(os.path.join(R,'prologue.xhtml')): add('prologue.xhtml',1)
if os.path.exists(os.path.join(R,'induction.xhtml')):
    for sec in ET.parse(os.path.join(R,'induction.xhtml')).getroot().iter(X+'section'):
        m=re.search(r'induction-scene-(\d+)$',sec.get('id') or '')
        if m: S['1.I'+m[1]]=scene(sec)
        elif sec.get('id')=='induction' and 'scene' in (sec.get(T) or ''): S['1.I']=scene(sec)
for a in range(1,6): add(f'act-{a}.xhtml',a)
if os.path.exists(os.path.join(R,'epilogue.xhtml')): add('epilogue.xhtml',5)
for k,r,w in cfg.get('who_fix',[]): S[k]['rows'][r]['who']=w   # a speech that the source gives to the wrong person, or to nobody
for k,r,i,j in cfg.get('merge',[]):   # a letter's signature that came out as several lines
    L=S[k]['rows'][r]['lines'];L[i:j+1]=[re.sub(r' ([!?.,;])(?=[\s”\[]|$)',r'\1',re.sub('^“ ','“',' '.join(L[i:j+1])))]
for k,r,i,a,b in cfg.get('fix',[]):
    L=S[k]['rows'][r]['lines'];assert L[i].count(a)==1,(k,r,i,L[i]);L[i]=L[i].replace(a,b)
    if '\n' in L[i]: L[i:i+1]=L[i].split('\n')   # a line that the source left out
os.makedirs(PLAY,exist_ok=True)
json.dump(S,open(os.path.join(PLAY,'source.json'),'w'),ensure_ascii=False,indent=0)
import collections
print(PLAY,{k:sum(len(re.sub(r'\[[^\]]*\]','',l).split()) for r in s['rows'] for l in r['lines']) for k,s in S.items()})
print([(k,i,r['lines'][0][:30]) for k,s in S.items() for i,r in enumerate(s['rows']) if not r['who'] and not r['lines'][0].startswith('[')])
print(sorted({r['who'] for s in S.values() for r in s['rows']}))
