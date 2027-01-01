'use strict';
// Plays Amazing Grace with vibrato on the long notes (rolling from the note down and back) and checks that
// Listen to me still follows it, calls in-tune notes in tune, and still catches flat ones.
// Run: node subjects/fiddle/tests/vibrato.test.js
const assert=require('assert'),H=require('../site/pitch.js'),T=require('../site/tunes.js'),{rng}=require('./sound.js');
const rate=24000,N=2048,hop=960,bpm=60,notes=T.parse(T.tunes.find(t=>t.id==='grace')).notes;
function play(wide,rolls,phase,off){
 const x=new Float32Array((notes.reduce((a,n)=>a+n.beats,0)*60/bpm+.6)*rate|0),r=rng(5);let p=rate>>2,ph=0;
 for(const n of notes){
  const L=n.beats*60/bpm*rate|0,hz=H.midiHz(n.midi+off/100),on=n.finger&&n.beats>=1;
  for(let i=0;i<L;i++){
   const t=i/rate,c=on?-wide/2*Math.min(1,t/.05)*(1-Math.cos(6.28318530718*(rolls*t+phase))):0;
   ph+=6.28318530718*hz*Math.pow(2,c/1200)/rate;let s=0;for(let k=1;k<=9;k++)s+=Math.sin(k*ph)/k;
   x[p+i]=.12*s*(.15+.85*Math.min(1,t/.03,(L-i)/rate/.03))+.002*(r()-.5);
  }
  p+=L;
 }
 return x;
}
function listen(x){
 const f=H.follower(),got=[];let i=0;
 for(let s=0;s+N<x.length;s+=hop){
  const k=H.look(x.subarray(s,s+N),rate);
  if(i>=notes.length){const z=f.frame(k,0);if(z.more===undefined)break;got[i-1]=z.more;continue}
  const j=H.nextDifferent(notes,i),q=f.frame(k,notes[i].midi,H.patience(notes[i].beats,bpm),j<0?undefined:notes[j].midi);
  if(q.more!==undefined&&i)got[i-1]=q.more;
  if(q.hit){assert(!q.jump,'no notes skipped');got.push(q.cents);i++}
 }
 return got.map(H.place);
}
let n=0;
for(const wide of [25,40,60])for(const rolls of [1,2,3,4.5,6])for(const phase of [0,.25,.5,.75]){
 const good=listen(play(wide,rolls,phase,0)),name=`${wide} cents, ${rolls} a second, phase ${phase}`;
 assert.strictEqual(good.length,notes.length,name);
 const ok=good.filter(p=>p==='good').length;n++;
 assert(ok>=notes.length-(rolls===1?3:1),`${name}: ${ok} of ${notes.length}`);
}
for(const [wide,rolls] of [[25,5],[40,5],[40,2]]){
 const flat=listen(play(wide,rolls,0,-35));
 assert.strictEqual(flat.length,notes.length);assert(flat.every(p=>p==='low'),'a flat note with vibrato is still flat');
}
// A finger that lands low and slides up once is not vibrato.
assert.strictEqual(H.waver(Array.from({length:20},(_,i)=>Math.min(0,-40+i*4)),2),null);
console.log('ok,',n,'kinds of vibrato');
