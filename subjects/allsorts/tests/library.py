"""Checks every ready-made sound: does it speak, is it in tune, does it clip, hang or click, how hard does it work, and is it a near copy of another?
python3 tests/library.py            all of them        python3 tests/library.py --near    also lists the closest pairs"""
import sys,json,time; from host import *; from multiprocessing import Pool
T=open(HERE+'/../web/presets.js').read().split('const PRESETS=',1)[1].rstrip().rstrip(';'); PS=json.loads(T); SR=48000
def unpic(l): return {k:(np.array([int(c,16)/15 for c in v],np.float32).reshape(32,64) if k=='pic' else v) for k,v in l.items()}
CH={}
def chords():
    sys.argv=sys.argv[:1]; import presets as Q; return {p['n']:p['chord'] for p in Q.P}
# sounds with no note of their own, or meant to be off: not checked for tuning
FREE=('Strange','Sound effects','Bells and drums/Drums','Bells and drums/Drum kits'); OK_OFF={'Wobble growl','Chainsaw bass','Super saw','Chopped pad','Beehive choir','Swarm of violins','Giant gong','Sheet metal','Detuned zither','Metal plate stab','Festival lead','Turning lighthouse','Orchestra hit', # wide, wobbling or metallic on purpose
  'Ring of wasps','Notes that disagree','Broken siren','Robot argument','Shaken harder','Plain noise','Yes no maybe','Parrot','Chattering machine','Slow speech','Chipmunk news','Broken music box','Noise channel','Jump and run'}
def mel(x):
    n=2048; h=[]; w=np.hanning(n); f=np.fft.rfftfreq(n,1/SR); e=np.geomspace(60,16000,41)
    for a in np.r_[np.geomspace(1,61,14)-1,80,100,125,148]*480:
        a=int(a); s=abs(np.fft.rfft(x[a:a+n]*w))**2; h.append([s[(f>=e[i])&(f<e[i+1])].sum() if ((f>=e[i])&(f<e[i+1])).any() else s[np.searchsorted(f,e[i])] for i in range(40)])
    return np.array(h)
def one(i):
    p=PS[i]; s=Synth(); ly=[unpic(l) for l in p['l']]; out=dict(n=p['n'],c=p['c'],bad=[]); rec='Yours' in str(p['l']) or 'Your recording' in str(p['l']); mic='Microphone' in str(p['l']); S.s_recset(0,48000,261.6)
    if rec: t=np.arange(96000)/SR; np.ctypeslib.as_array(S.s_rec(),(96000,))[:]=sum(np.sin(2*np.pi*261.63*k*t)/k for k in range(1,12))*.2*(1+.5*np.sin(5*t)); S.s_recset(96000,48000,261.63)
    nz=(lambda n:np.random.RandomState(3).randn(n)*.1) if mic else (lambda n:None); g=dict(p['g']); put=lambda **k:s.patch(ly,{**g,**k},p['k']); slow=max([l.get('a',0) for l in ly]+[l.get('fa',0) for l in ly])
    ch=CH.get(p['n']) or [60,64,67]; low=p['c'].startswith('Bass') or ch[0]<50; r60=lambda sec:s.run(sec,nz(int(sec*SR)))
    # as loud as it gets: four keys, hit hard
    put(); [s.on(k,1) for k in (ch+[ch[-1]+5,ch[0]+12])[:max(4,len(ch))]]; t0=time.perf_counter(); x=r60(2); out['cpu']=(time.perf_counter()-t0)/2*100; pk=abs(x).max(); out['pk']=float(pk)
    if not np.isfinite(x).all(): out['bad'].append('broken numbers')
    if pk>.985: out['bad'].append('clips %.2f'%pk)
    for v in range(128): s.off(v)
    setp('ar_hold',0); S.s_quiet() if g.get('ar_on')=='On' else None; rel=max(l.get('r',.25) for l in ly); z=r60(rel*2.2+2.5); 
    if S.s_voices(): out['bad'].append('note hangs')
    if g.get('dl_fb',.4)<.7 and g.get('rv_size',.5)<.85 and abs(z[-4800:]).max()>.02: out['bad'].append('never goes quiet')
    S.s_quiet(); S.s_hush()
    # quiet and alone, across the keyboard, for silence and tuning
    lv=[];cents=[]
    for k in ((36,48,60) if low else (48,60,72)):
        put(rv_mix=0,dl_mix=0,ch_amt=0,ph_amt=0); s.on(k,.7); y=r60(max(1.2,slow+.6)); lv.append(float(np.sqrt((y**2).mean(1)).reshape(-1,1024).mean(1).max()) if 0 else float(np.sqrt(np.convolve((y**2).mean(1),np.ones(4800)/4800,'valid').max()))); S.s_quiet(); s.run(.05); S.s_hush()
        m=y.mean(1); e=np.convolve(m**2,np.ones(2400)/2400,'same'); a=int(np.argmax(e)); a=min(max(a,2400),len(m)-16384); seg=m[a:a+16384]; hz=440*2**((k-69)/12)
        o=[l.get('oct',0)*12+l.get('semi',0) for l in ly if l.get('level',.7)>.01]; 
        best=min(((abs(pitch(seg,SR,hz*2**(t/12))),pitch(seg,SR,hz*2**(t/12))) for t in {o[0]}))[1]; cents.append(float(best))
    out['lv']=lv; out['cents']=cents
    split=any('lo' in l or 'hi' in l for l in ly)
    if not split and min(lv)<.004: out['bad'].append('nearly silent '+' '.join('%.4f'%v for v in lv))
    shaky=any(a in('w1','w2','w3','rand') and d in('semi','oct','fine') and abs(m)>.12 for a,l,d,m in p['k'] if a!='rand') or any(a in('rand','fenv','aenv') and d in('semi','oct','fine') for a,l,d,m in p['k'])
    if not any(p['c'].startswith(f) for f in FREE) and p['n'] not in OK_OFF and not split and not shaky and not g.get('ar_on')=='On' and np.median(np.abs(cents))>14: out['bad'].append('out of tune '+' '.join('%.0f'%c for c in cents))
    # a fingerprint for finding near copies: how its tones look and move over two notes, plus how it is played
    f=[]
    for k in ((36,52) if low else (60,72)):
        put(); s.on(k,.75); y=r60(1.65); S.s_quiet(); s.run(.05); S.s_hush(); m=mel(y.mean(1)) ; f.append(10*np.log10(m/m.max()+1e-5)); sd=y[:,0]-y[:,1]; out.setdefault('wid',[]).append(float((sd**2).sum()/((y**2).sum()+1e-9)))
    out['f']=np.array(f).ravel(); return out
def init(c): CH.update(c)
if __name__=='__main__':
    near='--near' in sys.argv; c=chords(); t=time.time()
    with Pool(4,init,(c,)) as P_: R=P_.map(one,range(len(PS)),chunksize=4)
    b=[r for r in R if r['bad']]; [print('%-28s %s'%(r['n'],'; '.join(r['bad']))) for r in b]; print(len(R),'sounds,',len(b),'with a problem, %.0f s'%(time.time()-t))
    F=np.array([r['f'] for r in R]); D=np.sqrt(((F[:,None]-F[None])**2).mean(2)) if len(F)<700 else None; np.fill_diagonal(D,99); k=D.argmin(1); d=D.min(1); q=np.argsort(d)
    print('closest pairs (dB apart):'); seen=set()
    for i in q:
        pr=frozenset((i,k[i]))
        if pr in seen: continue
        seen.add(pr)
        if len(seen)>(45 if near else 8): break
        print('  %4.1f  %-28s %-28s'%(d[i],R[i]['n'],R[k[i]]['n']))
    w=sorted(R,key=lambda r:-r['cpu'])[:6]; print('hardest on the processor:',', '.join('%s %.0f%%'%(r['n'],r['cpu']) for r in w))
