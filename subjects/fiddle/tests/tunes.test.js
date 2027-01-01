'use strict';
// Every bar adds up, every note is playable in first position, and the tunes that share a key with the
// banjo course really are the same notes, an octave up. Run: node subjects/fiddle/tests/tunes.test.js
const assert=require('assert'),T=require('../site/tunes.js'),C=require('../site/lessons.js'),A=require('../site/art.js'),banjo=require('../../banjo/songs.js');
for(const t of T.tunes)for(const style of ['plain','shuffle','drone']){
 const p=T.parse(t,style);
 p.bars.forEach((b,i)=>assert.strictEqual(b.reduce((a,n)=>a+n.beats,0),t.meter,`${t.id} bar ${i+1}`));
 assert.strictEqual(p.chords.length,p.bars.length,t.id+' chords');
 p.chords.flat().forEach(c=>assert(T.CHORDS[c],t.id+' '+c));
 p.notes.forEach((n,i)=>{assert([0,1,2,3].includes(n.finger));if(i)assert(Math.abs(p.notes[i-1].at+p.notes[i-1].beats-n.at)<1e-9||n.at>p.notes[i-1].at,t.id);if(n.also){const s=T.OPEN.indexOf(n.also);assert(s>=0&&Math.abs(s-n.string)===1,`${t.id}: drone must be the next string`)}});
}
for(const [fiddle,theirs] of [['susanna','susanna'],['cripple','cripple'],['skip','skip'],['cabbage-g','cabbage']]){
 const a=T.parse(T.tunes.find(t=>t.id===fiddle)).notes,b=banjo.arrange(banjo.tunes.find(t=>t.id===theirs),false).events;
 assert.deepStrictEqual(a.map(n=>[n.at,n.beats,n.midi-12]),b.map(e=>[e.at,e.beats,banjo.pitch[e.note]]),fiddle);
}
for(const l of C.lessons){assert(C.stages.some(s=>s.id===l.stage));if(l.play)assert(T.tunes.some(t=>t.id===l.play),l.id);assert(/^<svg/.test(A.pic(l.pic).svg),l.pic)}
console.log('ok,',T.tunes.length,'tunes,',C.lessons.length,'lessons');
