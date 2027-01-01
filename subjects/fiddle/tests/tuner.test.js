'use strict';
// The tuner must never tell someone to tighten a string that is at or above its note, whatever else is ringing.
// Run: node subjects/fiddle/tests/tuner.test.js [string letter]
const assert=require('assert'),H=require('../site/pitch.js'),{bowed,plucked}=require('./sound.js');
const rate=48000,N=8192,hop=2400,S=H.STRINGS,only=process.argv[2];
const TIGHTEN=/toward the scroll|to the right|righty/;
const up=(hz,c)=>hz*Math.pow(2,c/1200),mix=(a,...more)=>a.map((v,i)=>v+more.reduce((s,[b,l])=>s+l*b[i],0));
function run(x,i,g=H.tuner()){const out=[];for(let s=0;s+N<=x.length;s+=hop){const v=g.frame(x.subarray(s,s+N),rate,i);if(v)out.push({v,a:H.tuneAdvice(v,S[i].id)})}return out}
const cache={},pluck=(hz,o={})=>{const k=hz.toFixed(3)+JSON.stringify(o);return cache[k]||(cache[k]=plucked(hz,.75,rate,{noise:.001,...o}))};
const count={},tally=(k,ok)=>{const c=count[k]=count[k]||[0,0];c[1]++;if(ok)c[0]++};
let looks=0,sounds=0;
function never(x,i,c,name){ // c: where the chosen string really is, in cents
 const r=run(x,i);sounds++;looks+=r.length;
 for(const {v,a} of r){
  if(c>=-4)assert(!TIGHTEN.test(a.help),`${name}: said "${a.say}" (${JSON.stringify(v)})`);
  if(v.kind==='note'&&c>=-500)assert(Math.abs(v.cents-c)<(Math.abs(c)<=60?15:80),`${name}: read ${v.cents.toFixed(1)}`);
 }
 return r;
}
S.forEach((s,i)=>{
 if(only&&s.id!==only)return;
 // 1. Alone, at every height, including a weak or missing bottom note, as a phone may hear it.
 for(const c of [-450,-300,-180,-90,-40,-12,0,8,30,90,150,300,500,690])for(const o of [{},{bottom:.08},{bottom:0}]){
  const r=never(pluck(up(s.hz,c),o),i,c,`${s.id} ${c} alone`),ok=r.length&&r.every(q=>q.v.kind==='note');
  tally('alone, read right',ok);if(c>-500&&c<-11&&o.bottom===undefined)assert(r.some(q=>TIGHTEN.test(q.a.help)),`${s.id} ${c}: a clean low string still gets help`);
 }
 // 2. With each other string ringing too, in and out of tune, from faint to louder than the string itself.
 S.forEach((n,j)=>{if(j===i)return;
  for(const c of [-200,-60,-20,0,12,45,100,200,400,600])for(const l of [.05,.1,.15,.2,.3,.5,.8,1.2])for(const d of [0,-30,25]){
   const r=never(mix(pluck(up(s.hz,c)),[pluck(up(n.hz,d),{seed:j+11}),l]),i,c,`${s.id} ${c} with ${n.id}${d} at ${l}`);
   if(d===0)tally(`with a neighbor, ${c>=-4?'at or above the note':'low'}: usable answer`,r.some(q=>q.v.kind==='note'));
  }
 });
 // 3. All three others ringing at once.
 for(const c of [-60,0,45,100,250,450])for(const l of [.1,.25,.5,1])never(mix(pluck(up(s.hz,c)),...S.map((n,j)=>[pluck(n.hz,{seed:j+20}),j===i?0:l])),i,c,`${s.id} ${c} with all at ${l}`);
 // 4. The wrong string plucked, or half-heard: never an order to turn anything.
 S.forEach((n,j)=>{if(j===i)return;for(const d of [-40,0,40])for(const o of [{},{bottom:.1},{bottom:0}]){
  for(const q of run(pluck(up(n.hz,d),o),i))assert(!TIGHTEN.test(q.a.help),`chose ${s.id}, plucked ${n.id} ${d} ${JSON.stringify(o)}: ${q.a.say}`);tally('wrong string plucked: no tighten',true)}});
 // 5. Bowed, and a noisy room.
 for(const c of [-60,0,45,200])for(const [j,n] of S.entries())for(const l of [.2,.6])if(j!==i)never(mix(bowed(up(s.hz,c),.7,rate,{noise:.01,bottom:.4}),[bowed(n.hz,.7,rate,{seed:3}),l]),i,c,`${s.id} ${c} bowed with ${n.id} ${l}`);
});
// 6. Turning the wrong peg: the note stays put, so it says stop instead of low for ever.
if(!only||only==='A'){
 const g=H.tuner(),one=Float32Array.from([...pluck(up(440,-60)),...new Float32Array(rate*.5)]);let said='';
 for(let k=0;k<6;k++){const r=run(one,2,g);said=r.length?r[r.length-1].a.say:said;if(k===1)assert(/low/.test(said))}
 assert(/Stop/.test(said),said);
 const h=H.tuner();for(let k=0;k<6;k++){const r=run(Float32Array.from([...pluck(up(440,-90+k*12)),...new Float32Array(rate*.5)]),2,h);said=r[r.length-1].a.say;assert(!/Stop/.test(said),'rising note: '+said)}
}
// 7. The words themselves.
for(let c=-5;c<1500;c+=5)assert(!TIGHTEN.test(H.tuneAdvice(c).help),c);
for(let c=-505;c>-2600;c-=5)assert(!TIGHTEN.test(H.tuneAdvice(c).help),c);
for(let c=-101;c>=-500;c-=7){const h=H.tuneAdvice(c,'A').help;assert(/Hear this note/.test(h)&&/already as high, stop/.test(h))}
for(const kind of ['mixed','other','unsure','stuck'])assert(!TIGHTEN.test(H.tuneAdvice({kind,cents:-60,other:'D'},'A').help));
for(const k in count)console.log(k.padEnd(62),count[k].join(' of '));
console.log('ok,',only||'all strings',sounds,'sounds,',looks,'verdicts');
