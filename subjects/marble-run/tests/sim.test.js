const E=require('../source/engine.js');
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function go(run,n,sec,seed){const s=new E.Sim(run,n,rng(seed||7));let bad=0;for(let i=0;i<sec*4;i++){s.advance(.25);s.events.length=0;for(const m of s.marbles)if(!isFinite(m.x+m.y))bad++}return {laps:s.laps,drops:s.drops,rescues:s.rescues,bad}}
for(const n of [1,14,60])console.log('tower',n,JSON.stringify(go(E.STARTER,n,120)));
let tot={laps:0,rescues:0,bad:0,zero:0};for(let i=1;i<=25;i++){const r=go(E.surprise(rng(i*991),5),14,90,i);tot.laps+=r.laps;tot.rescues+=r.rescues;tot.bad+=r.bad;if(!r.laps)tot.zero++}
console.log('surprise x25',tot);
const t=Date.now();go(E.STARTER,60,20);console.log('60 marbles, 20s sim took ms',Date.now()-t);
for(const n of [1,42,90]){const t0=Date.now();console.log('wide',n,JSON.stringify(go(E.WIDE,n,120)),E.WIDE.pieces.length,'pieces',Date.now()-t0,'ms')}
let w={laps:0,rescues:0,bad:0,zero:0};for(let i=1;i<=10;i++){const r=go(E.surprise(rng(i*577),5,true),42,90,i);w.laps+=r.laps;w.rescues+=r.rescues;w.bad+=r.bad;if(!r.laps)w.zero++}
console.log('wide surprise x10',w);
// every run must keep flowing: marbles finish laps and nothing breaks
for(const run of [E.STARTER,E.WIDE]){const r=go(run,14,60);if(r.bad||!r.laps){console.error('FAIL',r);process.exit(1)}}
console.log('ok');
