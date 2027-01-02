"""A picture of every ready-made sound: time left to right, pitch low to high."""
from host import *; import presets as PR; from multiprocessing import Pool; from PIL import Image,ImageDraw
J=json.loads(open(HERE+'/../web/presets.js').read().split('PRESETS=',1)[1].rstrip().rstrip(';').replace(',\n]','\n]'))
def one(i):
    p=PR.P[i]; s=Synth(); s.patch(p['l'],{**p['g'],'trim':J[i]['g']['trim']},p['k']); ch=(p['chord'] or [60])[:1]; [s.on(n,.8) for n in ch]; x=s.run(2); [s.off(n) for n in ch]; x=np.r_[x,s.run(1)][:,0]
    n=2048; F=np.array([abs(np.fft.rfft(x[j:j+n]*np.hanning(n))) for j in range(0,len(x)-n,1024)]); f=np.geomspace(40,16000,90); k=np.clip((f*n/48000).astype(int),0,n//2); a=np.clip((20*np.log10(F[:,k]+1e-4)+30)/75,0,1); im=(a.T[::-1]*255).astype(np.uint8); return p['n'],im,float(pitch(x[12000:60000],48000,440*2**((ch[0]-69)/12)))
if __name__=='__main__':
    with Pool(4) as p: R=p.map(one,range(len(PR.P)))
    W=150; o=Image.new('L',(W*10,120*6),0); d=ImageDraw.Draw(o)
    for i,(n,im,c) in enumerate(R): x,y=i%10*W,i//10*120; o.paste(Image.fromarray(im).resize((W-4,100)),(x,y+14)); d.text((x+2,y+1),n[:24],fill=255)
    o.save('/tmp/sheet.png')
