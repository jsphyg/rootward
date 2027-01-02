from host import *
def f0(x,sr,hz):
    x=x-x.mean(); n=len(x); F=np.fft.rfft(x,2*n); a=np.fft.irfft(abs(F)**2); lo,hi=int(sr/hz/4),int(sr/hz*4)+2; d=a[lo:hi]; 
    th=.9*d.max(); i=lo+np.argmax((d>th)&(np.r_[False,(d[1:-1]>=d[:-2])&(d[1:-1]>=d[2:]),False])); y=a[i-1:i+2]; return sr/(i+.5*(y[0]-y[2])/(y[0]-2*y[1]+y[2]))
if __name__=='__main__':
    s=Synth()
    for pr in (.2,.5,.9):
      for mat in (.3,.8):
        o=[]
        for n in (48,60,72,84):
            s.patch([dict(ftype=0,s=1,eng='Physical',p_mod=3,p_air=.02,p_prs=pr,p_mat=mat)],dict(rv_mix=0)); s.on(n); x=s.run(1); S.s_quiet(); s.run(.1); hz=440*2**((n-69)/12); g=f0(x[24000:,0],48000,hz); o.append('%.3f (%+.1f smp) %.2f'%(g/hz,48000/g-48000/hz,abs(x[24000:]).max()))
        print(pr,mat,o)
