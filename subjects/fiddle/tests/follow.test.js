'use strict';
// Plays each tune with a made-up violin and checks that Listen to me follows it to the last note.
// Run: node subjects/fiddle/tests/follow.test.js
const assert=require('assert'),fs=require('fs'),H=require('../site/pitch.js'),T=require('../site/tunes.js'),{bowed,plucked,wav,rng}=require('./sound.js');
const rate=24000,N=2048,hop=960; // half the real rate and window: same timing, quicker to test
const cache={};
function tone(make,m,secs){const k=make.name+m+'/'+secs;return cache[k]||(cache[k]=make(m,secs))}
function bow(m,secs){return bowed(H.midiHz(m),secs,rate,{noise:.004,seed:m})}
function wobble(m,secs){return bowed(H.midiHz(m),secs,rate,{noise:.01,vibrato:14,bottom:.3,seed:m+1})}
function pluck(m,secs){return plucked(H.midiHz(m),secs,rate,{noise:.001,seed:m})}
// Joins notes the way a beginner does: each bow change dips the sound for a moment.
function perform(notes,bpm,make,off){
 const parts=notes.map((n,i)=>tone(make,n.midi+(off?off(i,n):0),+(n.beats*60/bpm).toFixed(3)));
 const x=new Float32Array(parts.reduce((a,p)=>a+p.length,0)+rate/2);let p=rate>>2;const r=rng(9);
 for(let i=0;i<x.length;i++)x[i]=.002*(r()-.5);
 for(const q of parts){for(let i=0;i<q.length&&p+i<x.length;i++)x[p+i]+=q[i];p+=q.length}
 return x;
}
// A smoother player: the sound never stops, it only dips to 60% for an instant at each bow change.
function smooth(notes,bpm){
 const x=new Float32Array((notes.reduce((a,n)=>a+n.beats,0)*60/bpm+.5)*rate|0);let p=rate>>2;
 for(const n of notes){const L=n.beats*60/bpm*rate|0,y=tone(bow,n.midi,+(L/rate+.3).toFixed(3));for(let i=0;i<L&&p+i<x.length;i++)x[p+i]=y[i+2400]*(.6+.4*Math.min(1,Math.min(i,L-i)/rate/.03));p+=L}
 return x;
}
function follow(x,notes,bpm){
 const f=H.follower();let i=0,jumps=0;const places=[];
 for(let s=0;s+N<x.length&&i<notes.length;s+=hop){
  const j=H.nextDifferent(notes,i),q=f.frame(H.look(x.subarray(s,s+N),rate),notes[i].midi,H.patience(notes[i].beats,bpm||60),j<0?undefined:notes[j].midi);
  if(q.hit){places.push(q.cents);if(q.jump){jumps+=j-i;i=j}i++}
 }
 return {got:i,jumps,places};
}
const only=process.argv[2],list=T.tunes.filter(t=>!only||t.id===only);
let bad=0;
for(const t of list){
 const notes=T.parse(t).notes,line=[];
 for(const [name,make,bpm] of [['bowed',bow,t.bpm],['fast',bow,t.bpm*1.3],['vibrato',wobble,t.bpm],['plucked',pluck,t.bpm]]){
  const r=follow(perform(notes,bpm,make),notes,bpm);line.push(`${name} ${r.got}/${notes.length}`);
  if(r.got!==notes.length||r.jumps)bad++;
 }
 if(!t.warm&&t.meter===4){const sh=T.parse(t,'shuffle').notes,r=follow(perform(sh,t.bpm,bow),sh,t.bpm);line.push(`shuffle ${r.got}/${sh.length}`);if(r.got!==sh.length||r.jumps)bad++}
 // Bow changes too smooth to hear: repeats can run together, but it must still reach the end.
 const r=follow(smooth(notes,t.bpm),notes,t.bpm);line.push(`very smooth ${r.got}/${notes.length} (${r.jumps} run together)`);if(r.got<notes.length-3)bad++;
 console.log(t.id.padEnd(12),line.join('  '));
}
assert.strictEqual(bad,0);
// Wrong notes must not count: everything a tone sharp, and a tune played as one endless first note.
const liza=T.parse(T.tunes.find(t=>t.id==='liza')).notes,cab=T.parse(T.tunes.find(t=>t.id==='cabbage')).notes;
assert.strictEqual(follow(perform(cab.slice(0,12),80,bow,()=>1),cab).got,0);
const one=bow(cab[0].midi,6);assert(follow(one,cab,80).got<=8,'one long bow never runs ahead of the beat');
// A note played 30 cents flat is heard, and reported as low.
const flat=follow(perform(liza,66,bow,()=>-.3),liza);
assert.strictEqual(flat.got,liza.length);assert(flat.places.every(c=>H.place(c)==='low'&&Math.abs(c+30)<6));
console.log('ok');
