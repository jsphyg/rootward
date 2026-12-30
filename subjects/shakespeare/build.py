# Builds one Shakespeare play for Atlas: joins the notes (a1.txt to a5.txt) to the play text (source.json).
# Stops if any line is skipped, repeated or changed, if a noted phrase isn't in the text, or if a speech has no speaker.
#   python3 build.py <play folder> <output folder> [-v]
import json,re,html,sys,os
from collections import Counter
HERE=os.path.dirname(os.path.abspath(__file__));PLAY=sys.argv[1];OUT=sys.argv[2]
rd=lambda f:open(os.path.join(PLAY,f),encoding='utf-8').read()
C=json.loads(rd('play.json'));S=json.loads(rd('source.json'));E=lambda t:html.escape(t,False)
def sm(t):
    t=re.sub(r"(^|[\s(\[])\"",r"\1“",t).replace('"','”');t=re.sub(r"(^|[\s(“])'((?!(?:tis|twas|twere|twill|em|gainst)\b)[^'|]{1,80}[!?.,\w])'(?=[\s.,;”)!?]|$)",r"\1‘\2’",t,flags=re.I).replace("'","’");return t
tpl=lambda f:open(os.path.join(HERE,f),encoding='utf-8').read()
def recap(a):   # recap.txt: "# 1" starts an act, "1.1|text" a scene, "> text" a closing paragraph; "# 6" is the whole play
    out=''
    if PART and not os.path.exists(os.path.join(PLAY,'recap.txt')): return out
    for part in rd('recap.txt').split('# ')[1:]:
        L=[x for x in part.strip().split('\n') if x.strip()];n=int(L[0])
        if not(n==a or(a==5 and n==6)): continue
        li=[x.split('|',1) for x in L[1:] if x[0]!='>'];ps=[x[1:].strip() for x in L[1:] if x[0]=='>']
        if n<6: assert [x[0] for x in li]==[k for k in S if k[0]==str(n)],('recap scenes',n)
        out+=f'<section class="recap"><h2>{"The whole play" if n==6 else f"Act {n}"} in one minute</h2><ol>'+''.join(f'<li><b>{lab(x) if n<6 else x}</b> {E(sm(y))}</li>' for x,y in li)+'</ol>'+''.join(f'<p>{E(sm(x))}</p>' for x in ps)+'</section>'
    assert out or PART,('no recap',a);return out
SP={(a,int(b)):v for a,b,v in C.get('sp',[])}   # speeches that the source prints without a name
PART=[int(x) for x in sys.argv[sys.argv.index('-a')+1].split(',')] if '-a' in sys.argv else None   # -a 1,2 checks only those acts
SHOW=C.get('show',{});TITLE=C['titles'];WORD={1:'One',2:'Two',3:'Three',4:'Four',5:'Five'}
NAMES='|'.join(re.escape(x) for x in sorted({r['who'] for s in S.values() for r in s['rows'] if r['who']}|set(SHOW.values())|set(C.get('names',[]))|set('First Second Third Fourth Both All Everyone Servant Messenger'.split()),key=lambda x:-len(x)))
lab=lambda i:{'P':'Prologue','E':'Epilogue','I':'Induction','I1':'Induction 1','I2':'Induction 2'}.get(i[2:],i)
full=lambda i:{'P':f'Act {i[0]}, Prologue' if i!='1.P' else 'Prologue','E':'Epilogue','I':'Induction','I1':'Induction, Scene 1','I2':'Induction, Scene 2'}.get(i[2:],f'Act {i[0]}, Scene {i[2:]}')
def parse(txt):
    out=[];cur=g=None
    for ln in txt.split('\n'):
        if not ln.strip(): continue
        if ln.startswith('== '): cur={'id':ln[3:],'groups':[],'meta':{}};out.append(cur);continue
        if ln.startswith('@ '): g={'spec':ln[2:],'plain':[],'notes':[],'ask':[]};cur['groups'].append(g);continue
        if ln.startswith('> '): g['plain'].append(ln[2:]);continue
        f=ln.split('|')
        if f[0] in('WHO','WANT','BEFORE','EXPLAIN'): assert len(f)==2,ln;cur['meta'][f[0]]=sm(f[1])
        elif f[0]=='WHERE': cur['meta']['WHERE']={'text':f[2].replace("'",'’'),'n':f[3:]}
        elif f[0]=='?':
            g['ask'].append((sm(f[1]),sm(f[2].replace('unsure ',''))))
        else:
            assert f[0] in 'otjpbw' and len(f) in(3,4),ln
            body=f[2].strip();uns=False
            if len(f)==4 and f[3].strip(): body+=' '+f[3].strip()
            if 'unsure ' in body: uns=True;body=body.replace('unsure ','',1)
            g['notes'].append((f[0],f[1].replace("'","’"),sm(body),uns))
    return out
MISS=[];DROP=[];ALL=[];stats={};nask=0
def act(a):
    global nask
    NOTES=[];H='';scenes=parse(rd(f'a{a}.txt'))
    assert [s['id'] for s in scenes]==[k for k in S if k[0]==str(a)],'scenes missing'
    def seg(text,notes,sid,used):
        marks=[]
        for idx,(k,ph,b,u) in enumerate(notes):
            if idx in used: continue
            m=re.search(r'(?<![\w])'+(f'[{ph[0].upper()}{ph[0].lower()}]'+re.escape(ph[1:]) if ph[0].isalpha() else re.escape(ph))+r'(?![\w])',text)
            if m: marks.append((m.start(),m.end(),idx))
        marks.sort()
        for x,y in zip(marks,marks[1:]):
            if x[1]>y[0]: sys.exit(('OVERLAP',sid,text,notes[x[2]][1],notes[y[2]][1])) if '-x' not in sys.argv else DROP.append((sid,notes[x[2]][1],notes[y[2]][1]))
        marks=[m for i,m in enumerate(marks) if not any(m[0]<n[1] for n in marks[:i])]
        out='';pos=0
        for x,y,idx in marks:
            used.add(idx);k,ph,bd,u=notes[idx];NOTES.append({'k':k,'p':text[x:y],'b':bd,'u':u});ALL.append((sid,k,ph,bd,u))
            out+=E(text[pos:x])+f'<span class="n k-{k}" role="button" tabindex="0" data-n="{len(NOTES)-1}">{E(text[x:y])}</span>';pos=y
        return (out+E(text[pos:])).replace('[','<i class="sd">').replace(']','</i>')
    for sc in scenes:
        sid=sc['id'];rows=S[sid]['rows'];m=sc['meta'];n0=len(NOTES)
        w=m['WHERE'];assert w['text']==S[sid]['place'],(w,S[sid]['place'])
        H+=f'<section class="scene" id="scene-{sid[2:]}"><header><p class="no">{full(sid)}</p><h2>{E(sm(TITLE[sid]))}</h2><p class="place">'+(seg(w['text'],[(w['n'][0],w['n'][1],sm(w['n'][2]),False)],sid,set()) if w['n'] else E(w['text']))+'</p></header>'
        H+=f'<dl class="lead"><div><dt>Who’s here</dt><dd>{E(m["WHO"])}</dd></div><div><dt>What they want</dt><dd>{E(m["WANT"])}</dd></div><div><dt>What just happened</dt><dd>{E(m["BEFORE"])}</dd></div></dl>'
        seq=[];gs=sc['groups']
        for gi,g in enumerate(gs):
            sp=g['spec']
            if '~' in sp:
                r,st=sp.split('~',1);r=int(r);t=rows[r]['lines'][0];x=t.index(st.replace("'","’"));y=len(t)
                nx=gs[gi+1]['spec'] if gi+1<len(gs) else ''
                if '~' in nx and int(nx.split('~')[0])==r: y=t.index(nx.split('~',1)[1].replace("'","’"),x+1)
                parts=[(r,0,t[x:y])]
            else:
                mm=re.fullmatch(r'(\d+)(?::(\d+))?(?:-(\d+)(?::(\d+|\*))?)?',sp);p,b,c,d=[None if x is None else 999 if x=='*' else int(x) for x in mm.groups()]
                if b is not None and c is not None and d is None: rng=[(p,i) for i in range(b,c+1)]
                elif b is not None and c is None: rng=[(p,b)]
                else:
                    last=c if c is not None else p
                    rng=[(r,i) for r in range(p,last+1) for i in range(len(rows[r]['lines'])) if not(d is not None and r==last and i>d) and not(b is not None and r==p and i<b)]
                assert all(r<len(rows) and i<len(rows[r]['lines']) for r,i in rng),('no such line',sid,sp)
                parts=[(r,i,rows[r]['lines'][i]) for r,i in rng]
            seq+=parts;used=set();pr=None;P=''
            for r,i,t in parts:
                who=SP.get((sid,r),rows[r]['who']);who=SHOW.get(who,who)
                assert who or t.startswith('['),('no speaker',sid,r,t)
                if r!=pr:
                    if pr is not None: P+='</div>'
                    P+='<div class="sp">';cont=(i>0 or ('~' in sp and gi and gs[gi-1]['spec'].split('~')[0]==sp.split('~')[0]))
                    if who: P+=f'<b class="who">{E(who)}{" <span>(still speaking)</span>" if cont or (sid,r) in SP else ""}</b>'
                    pr=r
                P+=f'<span class="l">{seg(t.strip(),g["notes"],sid,used)}</span>'
            P+='</div>'
            miss=[g['notes'][i][1] for i in range(len(g['notes'])) if i not in used]
            if miss: MISS.append((sid,sp,miss))
            assert g['plain'],('no plain version',sid,sp)
            one=len(set(SP.get((sid,r),rows[r]['who']) for r,_,_ in parts)-{''})<2;pl=''
            for x in g['plain']:
                mm=re.match(r'^((?:'+NAMES+r'): )(.*)$',x)
                pl+='<p>'+(('' if one else f'<b>{mm[1].strip()}</b> ')+E(sm(mm[2])) if mm else E(sm(x)))+'</p>'
            ask=''.join(f'<details class="ask"><summary>{E(q)}</summary><p>{E(z)}</p></details>' for q,z in g['ask']);nask+=len(g['ask'])
            H+=f'\n<div class="beat"><div class="play">{P}</div><div class="side"><button class="peek" aria-expanded="false">Plain words</button><div class="plain">{pl}</div>{ask}</div></div>'
        want=[(r,i,l) for r,row in enumerate(rows) for i,l in enumerate(row['lines'])];got={}
        for r,i,t in seq: got.setdefault((r,i),[]).append(t)
        assert list(got)==[(r,i) for r,i,_ in want],('order/coverage',sid,[x for x in [(r,i) for r,i,_ in want] if x not in got][:3])
        for r,i,l in want: assert ''.join(got[(r,i)])==l,(sid,r,i)
        assert len(seq)==len(want)+sum(len(v)-1 for v in got.values())
        words=sum(len(re.sub(r'\[[^\]]*\]','',l).split()) for _,_,l in want);stats[sid]=(words,len(NOTES)-n0,round(100*(len(NOTES)-n0)/max(words,1),1))
        H+=f'<div class="explain"><h3>How you could explain it to someone</h3><p>{E(m["EXPLAIN"])}</p></div></section>\n'
    ids=[s['id'] for s in scenes]
    nav='<a href="./">Acts</a>'+''.join(f'<a href="#scene-{i[2:]}" aria-label="{full(i)}">{lab(i)}</a>' for i in ids)
    nx=f'<a class="go" href="act-{a+1}.html">Go on to Act {a+1}</a>' if a<5 else ''
    T=tpl('act.html')
    for k,v in {'ACT':str(a),'TITLE':C['title'],'SLUG':C['slug'],'WORD':WORD[a],'NAV':nav,'SCENES':H,'RECAP':recap(a),'NEXT':nx+'<a class="go alt" href="./">All five acts</a>','NOTES':json.dumps(NOTES,ensure_ascii=False).replace('</','<\\/')}.items(): T=T.replace('{{'+k+'}}',v)
    assert '{{' not in T
    return T
os.makedirs(OUT,exist_ok=True)
for a in PART or range(1,6):
    T=act(a);open(os.path.join(OUT,f'act-{a}.html'),'w',encoding='utf-8').write(T)
if DROP: print('DROP',DROP);sys.exit(1)
for x in MISS: print('MISS',*x)
if MISS: sys.exit('phrases not found')
if DROP: print('DROP',DROP);sys.exit(1)
if PART: print(stats);print('notes',len(ALL));sys.exit()
ACTS=''.join(f'<h2><a href="act-{a}.html">Act {a}</a></h2><ol>'+''.join(f'<li><a href="act-{a}.html#scene-{i[2:]}"><span>{ {"P":"Pro.","E":"Epi.","I1":"Ind. 1","I2":"Ind. 2"}.get(i[2:],i)}</span><b>{E(sm(TITLE[i]))}</b></a></li>' for i in S if i[0]==str(a))+'</ol>' for a in range(1,6))
fx=C.get('fixes',[]);N1=['No','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve']
FX='' if not fx else f'<li>{"These small slips" if len(fx)>1 else "This small slip"} in that file {"were" if len(fx)>1 else "was"} corrected from the {C.get("fixfrom","first complete printing of 1623")}: '+(', '.join(fx[:-1])+' and '+fx[-1] if len(fx)>1 else fx[0])+'. Nothing else in the play was changed.</li>'
I=tpl('index.html')
for k,v in {'HERO':rd('hero.html'),'ACTS':ACTS,'NN':f'{len(ALL):,}','NQ':str(nask),'TITLE':C['title'],'SLUG':C['slug'],'PITCH':f'<p class="pitch">{E(sm(C["pitch"]))}</p>','ASK':E(sm(C['ask'])),'BASE':E(sm(C['base'])),'CHECKED':E(sm(C.get('checked','Doubtful meanings were checked against published notes on the play. Where editors disagree, the note says so.'))),'FIXES':FX.replace("'","’"),
 'WORDS':''.join(f'<dt>{E(sm(a))}</dt><dd>{E(sm(b))}</dd>' for a,b in C['words']),
 'WHO':''.join(f'<dt>{E(sm(a))}'+(f' <small>{E(sm(s))}</small>' if s else '')+f'</dt><dd>{E(sm(d))}</dd>\n' for a,s,d in C['who'])}.items(): I=I.replace('{{'+k+'}}',v)
assert '{{' not in I,re.findall(r'{{\w+}}',I)
open(os.path.join(OUT,'index.html'),'w',encoding='utf-8').write(I)
key=lambda p:re.sub(r'[^a-z ]','',p.lower())
dup=[p for p,c in Counter(key(n[2]) for n in ALL).items() if c>1]
if '-v' in sys.argv:
    for d in dup: print('noted twice:',d,[(n[0],n[3][:60]) for n in ALL if key(n[2])==d])
print('scene: words, notes, notes per 100 words',stats);print('notes',len(ALL),'questions',nask,'unsure',sum(n[4] for n in ALL),{f:os.path.getsize(os.path.join(OUT,f)) for f in sorted(os.listdir(OUT))})
