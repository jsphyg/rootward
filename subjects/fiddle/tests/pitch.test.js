'use strict';
// How close the tuner gets, on sounds whose pitch is known exactly. Run: node subjects/fiddle/tests/pitch.test.js
const assert=require('assert'),H=require('../site/pitch.js'),{bowed,plucked}=require('./sound.js');
const rate=48000,N=4096;
// Exactly what the tuner does with a sound: a look every 50 ms, then the steadied reading.
function errs(x,hz){const g=H.steady(),out=[];for(let s=0;s+N<x.length-rate*.06;s+=2400){const f=g.frame(H.pitch(x.subarray(s,s+N),rate));if(f)out.push(H.cents(f,hz))}return out}
const kinds={
 'bowed':hz=>bowed(hz,1.2,rate,{noise:.004}),
 'bowed, weak bottom note':hz=>bowed(hz,1.2,rate,{bottom:.05,noise:.004}),
 'bowed, no bottom note':hz=>bowed(hz,1.2,rate,{bottom:0,noise:.004}),
 'bowed, noisy room':hz=>bowed(hz,1.2,rate,{bottom:.2,noise:.05}),
 'plucked':hz=>plucked(hz,1.2,rate,{noise:.002}),
 'plucked, weak bottom note':hz=>plucked(hz,1.2,rate,{bottom:.08,noise:.002})
};
let all=0;
for(const [k,make] of Object.entries(kinds)){
 const line=[];
 for(const s of H.STRINGS){
  let worst=0,n=0,silent=0;
  for(const off of [-180,-37,-8,0,6,23,90]){const hz=s.hz*Math.pow(2,off/1200);const es=errs(make(hz),hz);if(es.length<4)silent++;for(const e of es){n++;all++;worst=Math.max(worst,Math.abs(e))}}
  line.push(`${s.note} ${worst.toFixed(1)}c`);
  assert(!silent,`${k} ${s.note}: too few readings`);assert(worst<4,`${k} ${s.note}: ${worst}`);
 }
 console.log(k.padEnd(28),'worst error:',line.join('  '));
}
// Silence and noise must not read as a note.
const r=require('./sound.js').rng(5);let ghosts=0;
for(let i=0;i<200;i++){const x=new Float32Array(N);for(let j=0;j<N;j++)x[j]=.05*(r()-.5);if(H.pitch(x,rate).hz)ghosts++}
assert.strictEqual(ghosts,0);assert.strictEqual(H.pitch(new Float32Array(N),rate).hz,0);
// Advice never says to tighten a string that is already too high.
for(let c=6;c<1500;c+=7)assert(!/scroll|to the right/.test(H.tuneAdvice(c>10?c:11).help),c);
for(let c=-11;c>-1500;c-=7)assert(!/Loosen|to the left|toward the body/.test(H.tuneAdvice(c).help));
// Finger places on a full-size violin.
const mm=n=>Math.round(H.fingerMm(440*Math.pow(2,n/12),440));
assert.deepStrictEqual([2,3,4,5,7].map(mm),[36,52,68,82,109]);
const t=Date.now();for(let i=0;i<50;i++)H.pitch(bowed(196,.1,rate).subarray(0,N),rate);console.log('about',((Date.now()-t)/50).toFixed(1),'ms a look (sound making included)');
console.log('ok,',all,'readings');
