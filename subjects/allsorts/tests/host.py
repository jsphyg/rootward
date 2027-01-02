"""Runs the sound code directly on this computer and hands back the sound as numbers."""
import ctypes as C, numpy as np, json, os, re, sys
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE+'/../engine'); import params as P
S=C.CDLL(HERE+'/../build/libsynth.so'); f=C.c_float
for n,a in dict(s_init=[f],s_set=[C.c_int,f],s_cable=[C.c_int]*4+[f],s_on=[C.c_int,f],s_bend=[f],s_wheel=[f],s_press=[f],s_recset=[C.c_int,f,f]).items(): getattr(S,n).argtypes=a
for n in 's_mic s_outL s_outR s_pic s_rec s_scope s_src s_path s_wob'.split(): getattr(S,n).restype=C.POINTER(f)
LI={p['id']:i for i,p in enumerate(P.L)}; GI={p['id']:i for i,p in enumerate(P.G)}; NG=len(P.G); NL=len(P.L)
SRC=dict(w1=1,w2=2,w3=3,fenv=4,aenv=5,vel=6,wheel=7,press=8,key=9,rand=10,l1=11,l2=12,l3=13,vib=14,w4=15,k1=16,k2=17,k3=18,k4=19)
def setp(name,v,layer=None):
    p=P.L[LI[name]] if layer is not None else P.G[GI[name]]
    if isinstance(v,str): v=p['opts'].index(v)
    S.s_set(GI[name] if layer is None else NG+layer*NL+LI[name], P.norm(p,v))
class Synth:
    def __init__(s,sr=48000): s.sr=sr; S.s_init(sr)
    def patch(s,layers=(),g={},cables=()):
        for i,p in enumerate(P.G): S.s_set(i,P.norm(p,p['d']))
        for l in range(4):
            for p in P.L: setp(p['id'],p['d'],l)
            if l<len(layers):
                setp('on',1,l)
                for k,v in layers[l].items():
                    if k!='pic': setp(k,v,l)
                if 'pic' in layers[l]: np.ctypeslib.as_array(S.s_pic(l),(32,64))[:]=layers[l]['pic']
        for k,v in g.items():
            if k=='names': continue
            if k.endswith('_pts'): np.ctypeslib.as_array(S.s_path(int(k[1])-1),(1025,))[:]=P.path(v)
            else: setp(k,v)
        for i in range(16): S.s_cable(i,0,0,0,0)
        for i,(a,l,d,amt) in enumerate(cables): S.s_cable(i,SRC[a],{'fx':4,'all':5}.get(l,l),GI[d] if l=='fx' else LI[d],amt)
        S.s_jump()
    def run(s,sec,mic=None):
        n=int(sec*s.sr/1024)*1024; o=np.zeros((n,2),np.float32); L=np.ctypeslib.as_array(S.s_outL(),(1024,));R=np.ctypeslib.as_array(S.s_outR(),(1024,)); m=np.ctypeslib.as_array(S.s_mic(),(1024,))
        for i in range(0,n,1024):
            if mic is not None: m[:]=mic[i:i+1024]
            S.s_process(1024); o[i:i+1024,0]=L;o[i:i+1024,1]=R
        return o
    def on(s,n,v=.8): S.s_on(n,v)
    def off(s,n): S.s_off(n)
def pitch(x,sr,hz):
    """Cents away from hz, from the strongest agreement of the first few harmonics."""
    n=len(x); w=np.hanning(n); X=np.abs(np.fft.rfft(x*w,n*4)); df=sr/(n*4); best=[]
    cs=np.arange(-90,90.1,.5); sc=np.zeros(len(cs))
    for h in range(1,7):
        if hz*h>sr*.4: break
        fr=hz*h*2**(cs/1200)/df; i=fr.astype(int); v=X[i]+(X[i+1]-X[i])*(fr-i); sc+=v
    return cs[np.argmax(sc)]
def wav(path,x,sr=48000):
    import wave; w=wave.open(path,'wb'); w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr); w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes()); w.close()
