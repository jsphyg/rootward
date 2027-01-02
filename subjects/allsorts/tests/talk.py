"""Does the robot voice follow what goes into the microphone? A made-up voice moves through mouth shapes with a gap of silence."""
from host import *; from scipy.signal import iirpeak,lfilter
sr=48000; t=np.arange(sr*3)/sr; saw=2*((t*120)%1)-1; v=np.zeros_like(t); segs=[(700,1100),(290,2200),(400,800),(0,0),(700,1100),(340,640)]
for i,(a,b) in enumerate(segs):
    k=slice(i*sr//2,(i+1)*sr//2)
    for q in (a,b):
        if q: B,A=iirpeak(q,6,fs=sr); v[k]+=lfilter(B,A,saw[k])*.3
def bands(x): 
    X=abs(np.fft.rfft(x*np.hanning(len(x))))**2; f=np.fft.rfftfreq(len(x),1/sr); return np.log(np.array([X[(f>=a)&(f<a*2**.5)].mean() for a in 200*2**(np.arange(9)*.5)])+1e-9)
def go(m):
    s=Synth(); s.patch([dict(eng='Voice',v_src='Microphone',s=1,ftype=0,v_air=.05)],dict(rv_mix=0)); [s.on(n) for n in (48,55,60,64)]; return s.run(3,m.astype(np.float32))[:,0]
y=go(v); flat=bands(go(np.random.randn(len(t))*.05)[24000:120000])
B=[bands(y[i*sr//2+6000:(i+1)*sr//2-2000])-flat for i in range(6)]; A=[bands(v[i*sr//2+6000:(i+1)*sr//2-2000]) for i in range(6)]
for i,g in enumerate(segs):
    rms=(y[i*sr//2+6000:(i+1)*sr//2-2000]**2).mean()**.5
    print(g,'loudness %.3f'%rms, '' if not g[0] else 'best matches mouth shape %s'%(segs[max((j for j in range(6) if j!=3),key=lambda j:np.corrcoef(B[i],A[j])[0,1])],), '' if not g[0] else 'agreement %.2f'%np.corrcoef(B[i],A[i])[0,1])
