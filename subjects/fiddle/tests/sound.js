// Made-up and recorded violin sounds for the tests.
'use strict';
const fs=require('fs');
function rng(seed){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
// A bowed-string-like tone: a sawtooth's overtones, shaped. `bottom` scales the lowest partial,
// which a violin body and a phone microphone both weaken on the low G string.
function bowed(hz,secs,rate,o={}){
 const n=Math.round(secs*rate),x=new Float32Array(n),top=Math.min(24,Math.floor(rate*.45/hz)),r=rng(o.seed||7);
 const body=f=>1/(1+(f/3200)**2)*(1+1.2*Math.exp(-(((f-480)/130)**2))+1.5*Math.exp(-(((f-2400)/700)**2)));
 const ph=Array.from({length:top+1},()=>r()*6.283);let phase=0;
 for(let i=0;i<n;i++){
  const t=i/rate,v=o.vibrato?Math.pow(2,o.vibrato*Math.sin(6.283*5.5*t)/1200):1;
  phase+=6.28318530718*hz*v/rate;
  let s=0;for(let k=1;k<=top;k++)s+=Math.sin(k*phase+ph[k])/k*body(k*hz)*(k===1?(o.bottom??1):1);
  const env=Math.min(1,t/.06)*Math.min(1,(secs-t)/.05);
  x[i]=.25*env*s+(o.noise||0)*(r()-.5)*2;
 }
 return x;
}
function plucked(hz,secs,rate,o={}){
 const n=Math.round(secs*rate),x=new Float32Array(n),r=rng(o.seed||3);
 for(let k=1;k<=12&&k*hz<rate*.45;k++){const p=r()*6.283,f=k*hz*Math.sqrt(1+3e-5*k*k);for(let i=0;i<n;i++)x[i]+=.3/k*(k===1?(o.bottom??1):1)*Math.exp(-i/rate*(2.5+k*1.2))*Math.sin(6.28318530718*f*i/rate+p)}
 if(o.noise)for(let i=0;i<n;i++)x[i]+=o.noise*(r()-.5)*2;
 return x;
}
function wav(file){
 const b=fs.readFileSync(file);let p=12,rate=44100;
 while(p<b.length){const id=b.toString('latin1',p,p+4),len=b.readUInt32LE(p+4);if(id==='fmt ')rate=b.readUInt32LE(p+12);if(id==='data'){const m=Math.min(len,b.length-p-8)>>1,x=new Float32Array(m);for(let i=0;i<m;i++)x[i]=b.readInt16LE(p+8+i*2)/32768;return {x,rate}}p+=8+len+(len&1)}
}
module.exports={bowed,plucked,wav,rng};
