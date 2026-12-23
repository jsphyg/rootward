# Builds the Macbeth pages: joins the notes (a1.txt to a5.txt) to the untouched play text (source.json).
# Stops if any line is skipped, repeated or changed, if a noted phrase isn't in the text, or if a speech has no speaker.
# Run from this folder:  python3 build.py ../dist
import json,re,html,sys,os,shutil
from collections import Counter
HERE=os.path.dirname(os.path.abspath(__file__));OUT=sys.argv[1] if len(sys.argv)>1 else os.path.join(HERE,'..','dist')
rd=lambda f:open(os.path.join(HERE,f),encoding='utf-8').read()
S=json.loads(rd('source.json'));E=lambda t:html.escape(t,False)
def sm(t):
    t=re.sub(r"(^|[\s(\[])\"",r"\1“",t).replace('"','”').replace("'","’");return t
# speeches that the source prints without a name, because the same person goes on after a stage direction
SP={('1.4',5):'Duncan',('1.5',3):'Lady Macbeth',('1.5',9):'Lady Macbeth',('1.7',3):'Macbeth',('2.1',7):'Banquo',('2.2',5):'Lady Macbeth',('2.3',11):'Macduff',('2.3',37):'Macduff',('2.4',8):'Ross',
('3.1',19):'Macbeth',('3.2',7):'Lady Macbeth',('4.1',37):'Macbeth',('4.2',38):'Lady Macduff',('5.1',8):'Gentlewoman',('5.3',3):'Macbeth',('5.5',5):'Macbeth',('5.5',9):'Macbeth'}
SHOW={'Macbeth Lennox':'Macbeth and Lennox'}
NAMES='Lady Macbeth|Lady Macduff|Young Siward|Old Man|First Murderer|Second Murderer|Third Murderer|First Witch|Macbeth and Lennox|Messenger|First|Second|Third|All three|All|Duncan|Malcolm|Donalbain|Lennox|Ross|Sergeant|Macbeth|Banquo|Fleance|Angus|Macduff|Porter|Servant|Everyone|Both|Lords|Lord|Hecate|Witches|Spirit|Son|Murderer|Doctor|Gentlewoman|Menteith|Caithness|Seyton|Siward|Soldiers'
TITLE={'1.1':'Three witches make a plan','1.2':'News from the battle','1.3':'The promise on the heath','1.4':'The king says thank you','1.5':'Lady Macbeth reads a letter','1.6':'The guest arrives','1.7':'Macbeth has second thoughts',
'2.1':'Late at night in the castle','2.2':'Two people whispering','2.3':'The porter at the gate','2.4':'A strange kind of day',
'3.1':'An invitation to supper','3.2':'A husband and wife talk','3.3':'On the road after dark','3.4':'The dinner party','3.5':'The boss of the witches','3.6':'Two lords choose their words',
'4.1':'Back to the witches','4.2':'A mother and her son','4.3':'Two men in England',
'5.1':'The doctor stays up late','5.2':'Soldiers on the move','5.3':'The king in his castle','5.4':'At the edge of the wood','5.5':'Waiting behind the walls','5.6':'Outside the castle','5.7':'On the battlefield','5.8':'The last fight'}
WORD={1:'One',2:'Two',3:'Three',4:'Four',5:'Five'}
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
            u=f[2].startswith('unsure ');g['ask'].append((sm(f[1]),sm(f[2][7:] if u else f[2])))
        else:
            assert f[0] in 'otjpbw' and len(f) in(3,4),ln
            body=f[2].strip();uns=False
            if len(f)==4 and f[3].strip(): body+=' '+f[3].strip()
            if 'unsure ' in body: uns=True;body=body.replace('unsure ','',1)
            g['notes'].append((f[0],f[1].replace("'","’"),sm(body),uns))
    return out
ALL=[];stats={};nask=0
def act(a):
    global nask
    NOTES=[];H='';scenes=parse(rd(f'a{a}.txt'))
    assert [s['id'] for s in scenes]==[k for k in S if k[0]==str(a)],'scenes missing'
    def seg(text,notes,sid,used):
        marks=[]
        for idx,(k,ph,b,u) in enumerate(notes):
            if idx in used: continue
            m=re.search(r'(?<![\w])'+re.escape(ph)+r'(?![\w])',text)
            if m: marks.append((m.start(),m.end(),idx))
        marks.sort()
        for x,y in zip(marks,marks[1:]): assert x[1]<=y[0],('overlap',text,notes[x[2]][1],notes[y[2]][1])
        out='';pos=0
        for x,y,idx in marks:
            used.add(idx);k,ph,bd,u=notes[idx];NOTES.append({'k':k,'p':ph,'b':bd,'u':u});ALL.append((sid,k,ph,bd,u))
            out+=E(text[pos:x])+f'<span class="n k-{k}" role="button" tabindex="0" data-n="{len(NOTES)-1}">{E(text[x:y])}</span>';pos=y
        return (out+E(text[pos:])).replace('[','<i class="sd">').replace(']','</i>')
    for sc in scenes:
        sid=sc['id'];rows=S[sid]['rows'];m=sc['meta'];n0=len(NOTES)
        w=m['WHERE'];assert w['text']==S[sid]['place'],(w,S[sid]['place'])
        H+=f'<section class="scene" id="scene-{sid[2]}"><header><p class="no">Act {a}, Scene {sid[2]}</p><h2>{E(sm(TITLE[sid]))}</h2><p class="place">'+(seg(w['text'],[(w['n'][0],w['n'][1],sm(w['n'][2]),False)],sid,set()) if w['n'] else E(w['text']))+'</p></header>'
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
                mm=re.fullmatch(r'(\d+)(?::(\d+))?(?:-(\d+)(?::(\d+))?)?',sp);p,b,c,d=[None if x is None else int(x) for x in mm.groups()]
                if b is not None and c is not None and d is None: rng=[(p,i) for i in range(b,c+1)]
                elif b is not None and c is None: rng=[(p,b)]
                else:
                    last=c if c is not None else p
                    rng=[(r,i) for r in range(p,last+1) for i in range(len(rows[r]['lines'])) if not(d is not None and r==last and i>d)]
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
            miss=[g['notes'][i][1] for i in range(len(g['notes'])) if i not in used];assert not miss,(sid,sp,miss)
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
    nav='<a href="./">Acts</a>'+''.join(f'<a href="#scene-{i[2]}" aria-label="Act {a}, Scene {i[2]}">{i}</a>' for i in ids)
    nx=f'<a class="go" href="act-{a+1}.html">Go on to Act {a+1}</a>' if a<5 else ''
    T=rd('act.html')
    for k,v in {'ACT':str(a),'WORD':WORD[a],'NAV':nav,'SCENES':H,'RECAP':rd(f'recap{a}.html'),'NEXT':nx+'<a class="go alt" href="./">All five acts</a>','NOTES':json.dumps(NOTES,ensure_ascii=False).replace('</','<\\/')}.items(): T=T.replace('{{'+k+'}}',v)
    assert '{{' not in T
    return T
os.makedirs(OUT,exist_ok=True)
for a in range(1,6):
    T=act(a);open(os.path.join(OUT,f'act-{a}.html'),'w',encoding='utf-8').write(T)
C=''.join(f'<h2><a href="act-{a}.html">Act {a}</a></h2><ol>'+''.join(f'<li><a href="act-{a}.html#scene-{i[2]}"><span>{i}</span><b>{E(sm(TITLE[i]))}</b></a></li>' for i in S if i[0]==str(a))+'</ol>' for a in range(1,6))
I=rd('index.html').replace('{{HERO}}',rd('hero.html')).replace('{{ACTS}}',C).replace('{{NN}}',f'{len(ALL):,}').replace('{{NQ}}',str(nask))
assert '{{' not in I
open(os.path.join(OUT,'index.html'),'w',encoding='utf-8').write(I)
for f in('macbeth.css','macbeth.js'): shutil.copy(os.path.join(HERE,f),OUT)
key=lambda p:re.sub(r'[^a-z ]','',p.lower())
dup=[p for p,c in Counter(key(n[2]) for n in ALL).items() if c>1]
if '-v' in sys.argv:
    for d in dup: print('noted twice:',d,[(n[0],n[3][:60]) for n in ALL if key(n[2])==d])
print('scene: words, notes, notes per 100 words',stats);print('notes',len(ALL),'questions',nask,'unsure',sum(n[4] for n in ALL),{f:os.path.getsize(os.path.join(OUT,f)) for f in sorted(os.listdir(OUT))})
