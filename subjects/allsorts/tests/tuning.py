import sys; from host import *; from multiprocessing import Pool
DRY=dict(rv_mix=0); FL=dict(ftype=0,s=1,a=.002)
T={'classic saw':dict(eng='Classic',c_mix=0),'classic square':dict(eng='Classic',c_mix=0,c_w1='Square'),'tri':dict(eng='Classic',c_mix=0,c_w1='Triangle'),'fm':dict(eng='FM',f_alg=0,f_l2=.3),'wave':dict(eng='Wavetable'),'wave vowel':dict(eng='Wavetable',w_tab='Vowels'),'grain choir':dict(eng='Grains',g_scat=0,g_scan=.3),'grain strings':dict(eng='Grains',g_src='Strings',g_scat=0),'grain babble':dict(eng='Grains',g_src='Babble',g_scat=0),
'harm':dict(eng='Harmonics',h_dec=0),'pluck':dict(eng='Physical',p_mod=0,p_stf=0),'pluck stiff':dict(eng='Physical',p_mod=0,p_stf=.3),'bow':dict(eng='Physical',p_mod=1),'bow hard':dict(eng='Physical',p_mod=1,p_prs=.9),'reed':dict(eng='Physical',p_mod=2,p_air=.02),'flute':dict(eng='Physical',p_mod=3,p_air=.02),'bell':dict(eng='Physical',p_mod=4),'bar':dict(eng='Physical',p_mod=5),'drum':dict(eng='Physical',p_mod=6),'voice':dict(eng='Voice')}
def job(k):
    s=Synth(); out=[]
    for n in (33,45,57,69,81,93):
        s.patch([{**FL,**T[k]}],DRY); s.on(n); x=s.run(1.2); s.off(n); S.s_quiet(); s.run(.1); y=x[14400:48000,0]; hz=440*2**((n-69)/12); pk=abs(x).max(); r=(y**2).mean()**.5
        out.append('%+5.1f(%.2f/%.3f)'%(pitch(y,48000,hz),pk,r)+('!' if not np.isfinite(x).all() else ''))
    return k.ljust(15)+' '.join(out)
if __name__=='__main__':
    print('cents off (loudest / average) at notes 33 45 57 69 81 93')
    with Pool(4) as p: print('\n'.join(p.map(job,list(T),chunksize=1)))
