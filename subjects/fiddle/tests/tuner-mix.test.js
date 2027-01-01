'use strict';
// Random, messier strings: uneven overtones, a phone mic's weak bass, echo, late-ringing neighbours, room noise, real
// recorded plucks. Counts how often a string at or above its note is told to tighten. It must be never.
// Run: node subjects/fiddle/tests/tuner-mix.test.js [seed] [how many sounds]
const H=require('../site/pitch.js'),{wav,rng}=require('./sound.js');
const S=H.STRINGS,seed=+process.argv[2]||1,LIMIT=+process.argv[3]||500,r=rng(seed*7919),TIGHT=/toward the scroll|to the right|righty/;
for(let i=0;i<50;i++)r();
const rec={};for(const [i,f,m] of [[0,'G3',55],[1,'E4',64],[2,'A4',69],[3,'E5',76]])rec[i]={...wav(require('path').join(__dirname,'recorded',f.toLowerCase()+'.wav')),m};
// measure the recordings' true pitch
for(const i in rec){const q=rec[i],a=[];for(let s=2000;s<16000;s+=1500){const p=H.pitch(q.x.subarray(s,s+4096),q.rate);if(p.hz&&p.clear>.9)a.push(p.hz)}a.sort((x,y)=>x-y);q.hz=a[a.length>>1]}
function synth(hz,n,rate){const x=new Float32Array(n),pos=.05+r()*.35,B=r()*1e-4,tilt=.6+r()*1.2,cut=r()*350,dec=1+r()*4;
 for(let k=1;k<=16&&k*hz<rate*.45;k++){const f=k*hz*Math.sqrt(1+B*k*k),a=Math.abs(Math.sin(Math.PI*k*pos))*Math.pow(k,-tilt)*(.4+1.2*r())/(1+Math.pow(cut/f,4)),p=r()*6.28,d=dec+k*(.3+r());for(let i=0;i<n;i++)x[i]+=a*Math.exp(-i/rate*d)*Math.sin(6.28318530718*f*i/rate+p)}return x}
function real(i,hz,n,rate){const q=rec[i],st=hz/q.hz*q.rate/rate,x=new Float32Array(n);for(let k=0;k<n;k++){const p=k*st,j=p|0;if(j+1<q.x.length)x[k]=q.x[j]+(q.x[j+1]-q.x[j])*(p-j)}return x}
function norm(x){let m=0;for(const v of x)m=Math.max(m,Math.abs(v));const g=1/(m||1);return x.map(v=>v*g)}
let n=0,bad=0,use=0,high=0,lowN=0,lowUse=0,clean=0,cleanOk=0;const ex=[];
while(n<LIMIT){
 const rate=r()<.5?48000:44100,N=8192,len=rate*.8|0,i=r()*4|0,c=r()<.65?(-4+r()*(r()<.5?60:700)):-(6+r()*480),hz=S[i].hz*2**(c/1200);
 const mk=(j,h)=>norm(r()<.5?real(j,h,len,rate):synth(h,len,rate));
 const x=mk(i,hz).map(v=>v*.3);let others=0;const desc=[];
 for(let j=0;j<4;j++)if(j!==i&&r()<.6){const l=Math.pow(10,-1.6+r()*1.8),d=(r()-.5)*(r()<.7?60:400),y=mk(j,S[j].hz*2**(d/1200)),late=r()<.4?(r()*.3*rate|0):0;others++;desc.push(S[j].id+d.toFixed(0)+'@'+l.toFixed(2)+(late?'late':''));for(let k=late;k<len;k++)x[k]+=.3*l*y[k-late]}
 const nz=Math.pow(10,-3.5+r()*2);for(let k=0;k<len;k++)x[k]+=nz*(r()-.5);
 if(r()<.3){const d=rate*(.01+r()*.04)|0,g=.3*r();for(let k=d;k<len;k++)x[k]+=g*x[k-d]}
 const g=.05+r()*1.5;for(let k=0;k<len;k++)x[k]=Math.max(-1,Math.min(1,x[k]*g));
 const t=H.tuner();let got=false,wrong=null,off=0;
 for(let s=0;s+N<=len;s+=rate*.04|0){const v=t.frame(x.subarray(s,s+N),rate,i);if(!v)continue;const a=H.tuneAdvice(v,S[i].id);if(v.kind==='note'){got=true;off=Math.max(off,Math.abs(v.cents-c))}if(c>=-4&&TIGHT.test(a.help))wrong=[v,a.say]}
 n++;if(c>=-4){high++;if(got)use++}else{lowN++;if(got)lowUse++}if(!others){clean++;if(got&&off<15)cleanOk++}
 if(wrong){bad++;if(ex.length<6)ex.push(`${S[i].id} ${c.toFixed(0)} + ${desc.join(' ')} -> ${JSON.stringify(wrong)}`)}
}
console.log(`seed ${seed}: ${n} sounds, TIGHTEN WHEN NOT LOW: ${bad} of ${high}; answered: high ${use}/${high}, low ${lowUse}/${lowN}; alone right ${cleanOk}/${clean}`);ex.forEach(e=>console.log('   ',e));
require('assert').strictEqual(bad,0);
require('assert')(cleanOk>=clean*.95&&use>=high*.6,'still has to be useful');
