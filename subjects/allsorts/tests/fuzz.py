"""Random settings, random notes: nothing may blow up, go silent forever, or get stuck on."""
from host import *; from multiprocessing import Pool; import random
KEEP=[]
def S_get(i): return 0
def job(seed):
    r=random.Random(seed); s=Synth(r.choice([44100,48000,96000])); bad=[]
    for t in range(25):
        s.patch(); 
        for i in range(NG+4*NL):
            p=(P.G+P.L*4)[i]
            if p['id'] in('ar_on','ar_hold','lo','hi'): continue
            S.s_set(i,r.random())
        for i in range(NG): 
            if P.G[i]['id']=='vol': S.s_set(i,.87)
        for i in range(12): S.s_cable(i,r.randrange(20),r.choice([0,1,2,3,4,5]),r.randrange(NL),r.uniform(-1,1))
        setp('on',1,0); S.s_jump(); ks=[r.randrange(20,110) for _ in range(5)]; mic=np.random.randn(s.sr)*.2
        for k in ks: s.on(k,r.random())
        S.s_wheel(r.random()); S.s_bend(r.uniform(-1,1)); S.s_pedal(r.randrange(2)); x=s.run(.25,mic)
        for i in range(8): S.s_set(r.randrange(NG+4*NL),r.random())
        for i in range(NG):
            if P.G[i]['id']in('vol',): S.s_set(i,.87)
            if P.G[i]['id']in('ar_on',): S.s_set(i,0)
        y=s.run(.2,mic); S.s_quiet(); z=s.run(.05); S.s_hush(); z=s.run(.3); zz=s.run(4)
        a=np.concatenate([x,y,z]); pk=abs(a).max(); end=abs(z[-2000:]).max()
        if not np.isfinite(a).all() or pk>.99 or end>.05 or abs(zz[-2000:]).max()>max(1e-3,.8*abs(zz[:20000]).max()) or S.s_voices(): (bad.append((seed,t,float(pk),float(end),S.s_voices())),KEEP.append((zz,[S_get(i) for i in range(NG)])))
    return bad
if __name__=='__main__':
    with Pool(4) as p: b=sum(p.map(job,range(40),chunksize=1),[])
    print('random sounds tried: 1000, trouble:',len(b),b[:8])
