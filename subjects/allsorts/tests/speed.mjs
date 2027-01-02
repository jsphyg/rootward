// How hard the sound code works here, in the same engine (V8) that Chrome uses. 100% = one processor core fully busy.
import fs from 'fs'; const P=new Function(fs.readFileSync(new URL('../web/params.js',import.meta.url))+';return {L:LAYER_PARAMS,G:GLOBAL_PARAMS,ENGINES}')();
const mod=new WebAssembly.Module(fs.readFileSync(new URL('../web/synth.wasm',import.meta.url))); console.log('imports',JSON.stringify(WebAssembly.Module.imports(mod)));
const X=new WebAssembly.Instance(mod,{wasi_snapshot_preview1:new Proxy({},{get:()=>()=>0})}).exports; X._initialize?.(); let t=performance.now(); X.s_init(48000); console.log('start-up ms',(performance.now()-t).toFixed(0),'memory MB',(X.memory.buffer.byteLength/1e6).toFixed(0));
const nm=(p,v)=>{if(typeof v==='string')v=p.opts.indexOf(v);if(p.kind==='exp')return Math.log(v/p.lo)/Math.log(p.hi/p.lo);const x=(v-p.lo)/(p.hi-p.lo);return p.kind==='sq'?x**.5:p.kind==='cu'?Math.cbrt(x):x};
const set=(l,id,v)=>{const a=l<0?P.G:P.L,i=a.findIndex(p=>p.id===id);X.s_set(l<0?i:P.G.length+l*P.L.length+i,nm(a[i],v))};
const reset=()=>{P.G.forEach((p,i)=>X.s_set(i,nm(p,p.d)));for(let l=0;l<4;l++)P.L.forEach(p=>set(l,p.id,p.d))};
const run=(name,layers,notes)=>{reset();layers.forEach((o,l)=>{set(l,'on',1);for(const k in o)set(l,k,o[k])});X.s_jump();for(let i=0;i<notes;i++)X.s_on(36+i*3,.8);for(let i=0;i<100;i++)X.s_process(128);const v=X.s_voices(),ts=[];for(let i=0;i<1500;i++){const a=performance.now();X.s_process(128);ts.push(performance.now()-a)}ts.sort((a,b)=>a-b);const q=128/48;console.log(name.padEnd(34),v,'notes ',(ts.reduce((a,b)=>a+b)/ts.length/q*100).toFixed(1).padStart(5)+'% average ',(ts[1485]/q*100).toFixed(1).padStart(5)+'% worst 1 in 100');X.s_quiet();for(let i=0;i<60;i++)X.s_process(128)};
const hold={s:1,ftype:'Warm low'};
for(const e of P.ENGINES)run(e+' x1 layer',[{eng:e,...hold}],16);
run('Classic 7 copies x1',[{eng:'Classic',c_uni:7,...hold}],16); run('Plucked string',[{eng:'Physical',...hold}],16); run('Bell',[{eng:'Physical',p_mod:'Bell',...hold}],16);
run('4 layers mixed',[{eng:'Classic',c_uni:5,...hold},{eng:'FM',...hold},{eng:'Wavetable',w_uni:5,...hold},{eng:'Harmonics',...hold}],16);
run('4 layers, heaviest',[{eng:'Classic',c_uni:7,c_w1:'Square',c_w2:'Square',...hold},{eng:'Wavetable',w_uni:7,...hold},{eng:'Grains',g_den:12,...hold},{eng:'Harmonics',...hold}],16);
run('silence',[{}],0);
