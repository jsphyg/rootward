"""False tones: play one high steady note and add up everything that is not a multiple of it."""
from host import *
from tuning import T
def al(x,hz,sr=48000):
    x=x[24000:24000+65536,0]; w=np.blackman(len(x)); X=abs(np.fft.rfft(x*w))**2; f=np.fft.rfftfreq(len(x),1/sr); h=np.round(f/hz); m=(abs(f-h*hz)<6)&(h>0); return 10*np.log10(X[~m&(f>40)].sum()/X.sum())
if __name__=='__main__':
    s=Synth(); print('false tones compared with the real sound, in decibels (lower is better)')
    for k,p in {**{k:T[k] for k in('classic saw','classic square','fm','wave','wave vowel','harm')},'fm bright':dict(eng='FM',f_alg=0,f_l2=.7,f_l3=.5,f_r2=3,f_d2=12),'wave sync':dict(eng='Wavetable',w_tab='Sync sweep',w_pos=.8),'wave lean':dict(eng='Wavetable',w_warp=.7),'wave folded':dict(eng='Wavetable',w_tab='Folded',w_pos=.9),'saw + ladder growl':dict(eng='Classic',c_mix=0,ftype='Warm low',res=.5,fdrv=.6)}.items():
        o=[]
        for n in (48,72,96):
            s.patch([{**dict(ftype=0,s=1),**p}],dict(rv_mix=0)); s.on(n); o.append('%.0f'%al(s.run(2),440*2**((n-69)/12))); S.s_quiet(); s.run(.1)
        print(k.ljust(20),o)
