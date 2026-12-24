import fs from 'fs';import {D,NEAR} from './review-data.mjs';
const O=JSON.parse(fs.readFileSync('order.json'));
const title=id=>fs.readFileSync(`../site/${id}.html`,'utf8').match(/<title>(.*?) · Vocabulary Myths/)[1];
const ST=O.map(id=>[title(id),id+'.html']);const rows=D.map(r=>[r[0],O.indexOf(r[1]),...r.slice(2)]);
const J=(x)=>JSON.stringify(x).replace(/</g,'\\u003c');
const html=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Word review · Vocabulary Myths · Atlas</title>
<meta name="description" content="A quiz that mixes all 524 words from the 103 Vocabulary Myths and brings back the ones you miss.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap">
<style>
/* Same colours and font as the stories and the live Atlas engine */
:root{color-scheme:dark;--bg:#241811;--raise:#2f2117;--hover:#3b2a1d;--ink:#f4e7b8;--muted:#c4b48c;--accent:#86c9bd;--good:#b7d98c;--good-soft:rgba(183,217,140,.12);--warn:#eda25e;--warn-soft:rgba(237,162,94,.12)}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;overflow-x:clip}
button,input{font:inherit;color:inherit}button{cursor:pointer}
[hidden]{display:none!important}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
main{max-width:680px;margin:0 auto;padding:0 20px 88px}
#sky{display:block;width:100%;max-width:760px;margin:0 auto;aspect-ratio:1000/470;background:#1b110c}
@media(min-width:760px){#sky{border-radius:18px 18px 0 0}}
h1{font-size:clamp(34px,8vw,48px);line-height:1.06;letter-spacing:-.025em;margin:26px 0 10px}
h2{font-size:23px;line-height:1.25;letter-spacing:-.01em;margin:0 0 12px}
p{margin:0 0 1em}
.muted{color:var(--muted)}.small{font-size:15px}
.nums{display:flex;flex-wrap:wrap;gap:6px 26px;margin:0 0 24px;padding:0;list-style:none}
.nums b{font-size:26px;letter-spacing:-.02em;margin-right:7px}
.go{border:0;border-radius:10px;background:var(--accent);color:#16231f;font-weight:600;min-height:54px;padding:12px 26px;width:100%}
.go:hover{background:#9bd8cd}
.link{border:0;background:none;color:var(--accent);min-height:44px;padding:0;text-decoration:underline;text-underline-offset:4px;text-align:left}
a{color:var(--accent);text-underline-offset:4px}
.row{display:flex;flex-wrap:wrap;gap:2px 26px}
details{margin-top:22px}
summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:600;list-style-position:inside}
summary::before{content:"+";color:var(--accent);width:1.2em}details[open]>summary::before{content:"\\2212"}summary::-webkit-details-marker{display:none}
label{display:flex;gap:14px;align-items:center;min-height:44px}
input[type=checkbox]{appearance:none;flex:none;width:24px;height:24px;border-radius:7px;background:var(--hover);margin:0;display:grid;place-items:center;cursor:pointer}
input:checked{background:var(--accent)}input:checked::after{content:"";width:6px;height:12px;border:solid #16231f;border-width:0 3px 3px 0;transform:translateY(-2px) rotate(45deg)}
h3{font-size:16px;margin:16px 0 2px;color:var(--muted);font-weight:600}
.bar{display:flex;align-items:center;gap:16px;margin:26px 0 22px}
.bar div{flex:1;height:6px;border-radius:3px;background:var(--hover);overflow:hidden}.bar i{display:block;height:100%;background:var(--accent);border-radius:3px}
.tag{color:var(--muted);font-size:15px;margin:0 0 8px}
.text{font-size:20px;line-height:1.6;margin:0 0 14px}
u{text-decoration-color:var(--accent);text-decoration-thickness:2px;text-underline-offset:4px}
.stem{font-weight:600;margin:0 0 12px}
.opts{display:grid;gap:8px}
.opt{border:0;background:var(--raise);border-radius:10px;padding:12px 14px;min-height:50px;text-align:left;display:flex;gap:12px;line-height:1.45}
.opt i{font-style:normal;color:var(--muted)}
.opt:not([disabled]):hover{background:var(--hover)}
.opt[disabled]{cursor:default;color:var(--muted)}
.opt.ok{background:var(--good-soft);color:var(--good);font-weight:600}.opt.no{background:var(--warn-soft);color:var(--warn)}.opt.ok i,.opt.no i{color:inherit}
.fb{margin:18px 0}.fb p{margin:0 0 6px}
dl{margin:0 0 20px}dt{font-weight:600;margin-top:16px}dt small{font-weight:400;color:var(--muted);font-size:14px;margin-left:8px}dd{margin:0;font-size:17px}dd.muted{font-size:15px}
.s0{color:var(--muted)}.s1{color:var(--warn)}.s2{color:var(--accent)}.s3{color:var(--good)}
.star{transition:r .5s,fill .5s}
@media(prefers-reduced-motion:reduce){.star{transition:none}}
</style>
<style>.crumbs{max-width:680px;margin:0 auto;padding:12px 20px;font-size:15px;color:var(--muted)}.crumbs a{color:var(--accent);text-underline-offset:4px;display:inline-block;padding:6px 0}</style>
</head>
<body>
<nav class="crumbs" aria-label="Where you are"><a href="../">Atlas</a> / <a href="./">Vocabulary Myths</a></nav>
<svg id="sky" viewBox="0 0 1000 470" role="img" aria-label="A night sky with one star for each word"></svg>
<main>
<section id="home">
<h1>Word review</h1>
<p class="muted">524 words from the 103 stories, ten at a time. Each word is a star, and it gets brighter as you learn it.</p>
<ul class="nums" id="nums"></ul>
<button class="go" id="start"></button>
<div class="row"><button class="link" id="missed"></button></div>
<p class="muted small" id="next" style="margin-top:14px"></p>
<details id="pickbox"><summary><span id="picksum"></span></summary>
<p class="muted small">Tick only the stories you’ve read, and the quiz stays inside them.</p>
<div class="row"><button class="link" data-all="0,103">All 103</button><button class="link" data-all="0,11">Set 1 only</button><button class="link" data-all="11,21">Set 2 only</button><button class="link" data-all="21,34">Set 3 only</button><button class="link" data-all="34,41">Set 4 only</button><button class="link" data-all="41,51">Set 5 only</button><button class="link" data-all="51,60">Set 6 only</button><button class="link" data-all="60,68">Set 7 only</button><button class="link" data-all="68,78">Set 8 only</button><button class="link" data-all="78,87">Set 9 only</button><button class="link" data-all="87,93">Set 10 only</button><button class="link" data-all="93,103">Set 11 only</button><button class="link" data-all="0,0">None</button></div>
<div id="picks"></div></details>
<details><summary>How it works</summary>
<p>New words come in a sentence that isn’t from the stories, with one word missing. That is how the SAT asks.</p>
<p>If you miss a word, you see it again a few questions later, in the line where you first met it. Then it comes back tomorrow.</p>
<p>If you get a word right, it stays away longer each time: 3 days, then a week, then three weeks, then two months. A word counts as known once you still get it right after at least three days away.</p>
<p class="muted small">The SAT has no official word list, so these words were picked by hand.</p></details>
<details><summary>All the words</summary><dl id="all"></dl></details>
<p class="muted small" id="where" style="margin-top:28px"></p>
<div id="resetbox"><button class="link small" id="reset">Start over from zero</button></div>
</section>
<section id="quiz" hidden aria-live="polite"></section>
<section id="end" hidden></section>
</main>
<script>
{
/* word, story number, how to say it, kind, meaning, origin, line from the story, new sentence, wrong choices, why, right choice */
const D=${J(rows).replace(/\],\[/g,'],\n[')};
const ST=${J(ST)};
/* words too close in meaning to be offered against each other */
const NEAR=${J(NEAR)};
const $=s=>document.querySelector(s), W=Object.fromEntries(D.map(r=>[r[0],r])), GAP=[1,1,3,7,21,60], KEY='vocab-review-v1';
const today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* s.w[word] = {b: step 0 to 5, d: day it is due, t: when last answered, n: times asked, m: times missed}; s.p = stories picked; s.k = how many stories there were then */
const blank=()=>({w:{},p:ST.map((_,i)=>i),pt:0,r:0,k:ST.length});
let s=blank(), R=null;
const okState=x=>{const o=blank();if(!x||typeof x!=='object')return o;for(const[k,v]of Object.entries(x.w||{}))if(W[k]&&v&&Number.isFinite(v.b)&&Number.isFinite(v.d))o.w[k]={b:Math.max(0,Math.min(5,v.b)),d:v.d,t:+v.t||0,n:+v.n||0,m:+v.m||0};
  if(Array.isArray(x.p))o.p=x.p.filter(i=>Number.isInteger(i)&&i>=0&&i<ST.length);o.pt=+x.pt||0;
  /* when new stories come out, somebody who had every story picked gets the new ones too */
  {const k=+x.k||41;if(!o.pt||k<ST.length&&o.p.length===k)o.p=blank().p}o.r=+x.r||0;return o};
try{s=okState(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch(e){return false}},save=local;
const drawWhere=()=>{$('#where').textContent=local()?'Your progress is saved in this browser, on this device.':'This browser isn’t saving your progress, so it will be gone when you close the page.'};
const state=w=>{const x=s.w[w];return!x?0:x.b<=1?1:x.b<3?2:3}, NAME=['Not tried yet','Still learning','Getting there','Known'];
const pool=()=>D.filter(r=>s.p.includes(r[1])).map(r=>r[0]);
const due=()=>pool().filter(w=>s.w[w]&&s.w[w].d<=today()).sort((a,b)=>s.w[a].d-s.w[b].d||s.w[a].b-s.w[b].b);
const fresh=()=>pool().filter(w=>!s.w[w]);
const missed=()=>pool().filter(w=>s.w[w]&&s.w[w].m&&s.w[w].b<=1);

/* the sky: stars keep the same places every time */
const POS=(()=>{let x=7;const r=()=>(x=(x*48271)%2147483647)/2147483647,p=[];while(p.length<D.length){let b=null,bd=-1;for(let k=0;k<14;k++){const c=[34+r()*932,34+r()*350],d=Math.min(1e9,...p.map(q=>(q[0]-c[0])**2+(q[1]-c[1])**2));if(d>bd){bd=d;b=c}}p.push(b)}return p})();
function sky(){const C=['#6b5640','#eda25e','#86c9bd','#fff1b8'],Z=[4.5,7,8.5,9.5];
  $('#sky').innerHTML='<path d="M0 470V424Q120 384 240 414T470 408T700 418T1000 390V470Z" fill="#3a2014"/><path d="M0 470V448Q200 420 380 442T760 438T1000 430V470Z" fill="#241811"/>'+D.map((r,i)=>{const k=state(r[0]),[x,y]=POS[i];return(k===3?'<circle cx="'+x+'" cy="'+y+'" r="21" fill="#fff1b8" opacity=".14"/>':'')+'<circle class="star" cx="'+x+'" cy="'+y+'" r="'+Z[k]+'" fill="'+C[k]+'"/>'}).join('');
  const n=D.filter(r=>state(r[0])===3).length;$('#sky').setAttribute('aria-label','A night sky with one star for each word. '+n+' of '+D.length+' are fully lit.')}
const day=n=>n===1?'tomorrow':'in '+n+' days';
function show(id){for(const k of['home','quiz','end'])$('#'+k).hidden=k!==id;$('#sky').style.display=id==='quiz'?'none':''}
function home(){R=null;show('home');sky();const P=pool(),c=[0,1,2,3].map(k=>P.filter(w=>state(w)===k).length),d=due().length,f=fresh().length,m=missed().length;
  $('#nums').innerHTML=[['s3',c[3],'known'],['s2',c[2],'getting there'],['s1',c[1],'still learning'],['s0',c[0],'not tried yet']].map(([k,n,t])=>'<li><b class="'+k+'">'+n+'</b><span class="muted">'+t+'</span></li>').join('');
  const n=Math.min(10,d+f||P.length);$('#start').hidden=!P.length;$('#start').textContent=d+f?(Object.keys(s.w).length?(d?'Review '+n+(n===1?' word':' words'):'Learn '+n+' new'+(n===1?' word':' words')):'Start with '+n+' words'):'Practice '+n+' anyway';
  $('#missed').hidden=!m;$('#missed').textContent=m===1?'Only the word I missed':'Only the words I missed ('+m+')';
  const soon=P.filter(w=>s.w[w]&&s.w[w].d>today()).map(w=>s.w[w].d-today()).sort((a,b)=>a-b)[0];
  $('#next').textContent=!P.length?'Tick at least one story below to begin.':d?d+(d===1?' word is':' words are')+' due today.'+(f?' New words fill the rest of the round.':''):!f&&soon?'Nothing is due today. The next words come back '+day(soon)+'.':'';
  $('#picksum').textContent=s.p.length===ST.length?'Stories: all 103':'Stories: '+s.p.length+' of 103';
  $('#picks').innerHTML=ST.map((x,i)=>(i===0?'<h3>Set 1: wishes, boasts and bad bets</h3>':i===11?'<h3>Set 2: Thor and Loki get into trouble</h3>':i===21?'<h3>Set 3: how the Greek gods took over</h3>':i===34?'<h3>Set 4: how the world and people began</h3>':i===41?'<h3>Set 5: what Odin pays for wisdom</h3>':i===51?'<h3>Set 6: monster hunters</h3>':i===60?'<h3>Set 7: Theseus, Jason and Medea</h3>':i===68?'<h3>Set 8: cursed families, cursed gold</h3>':i===78?'<h3>Set 9: Troy</h3>':i===87?'<h3>Set 10: Odysseus goes home</h3>':i===93?'<h3>Set 11: the end of the Norse gods</h3>':'')+'<label for="p'+i+'"><input type="checkbox" id="p'+i+'" data-p="'+i+'"'+(s.p.includes(i)?' checked':'')+'>'+x[0]+'</label>').join('');
  $('#all').innerHTML=[...D].sort((a,b)=>a[0]<b[0]?-1:1).map(r=>entry(r)).join('');$('#resetbox').hidden=!Object.keys(s.w).length;$('#resetbox').innerHTML='<button class="link small" id="reset">Start over from zero</button>';drawWhere()}
const entry=r=>'<dt>'+r[0]+'<small class="s'+state(r[0])+'">'+NAME[state(r[0])]+'</small></dt><dd>'+r[4]+'</dd><dd class="muted">'+r[2]+', '+r[3]+'. From <a href="'+ST[r[1]][1]+'">'+ST[r[1]][0]+'</a>.</dd>';

/* a round: words due first, then new ones. A missed word returns three questions later, asked the other way */
function begin(list){let q=list;if(!q){const d=due(),f=mix(fresh()),k=f.length?Math.min(d.length,Math.max(7,10-f.length)):10;q=[...d.slice(0,k)];q=[...q,...f.slice(0,10-q.length)];if(!q.length)q=pool().filter(w=>s.w[w]).sort((a,b)=>s.w[a].b-s.w[b].b||s.w[a].d-s.w[b].d).slice(0,10)}
  q=mix(q.slice(0,10));if(!q.length)return;R={q:q.map(w=>({w,form:s.w[w]&&s.w[w].n%2?'line':'gap',back:false})),i:0,total:q.length,done:0,miss:[],cur:null};ask()}
const near=(a,b)=>NEAR.some(g=>g.includes(a)&&g.includes(b));
function make(it){const r=W[it.w];if(it.form==='gap'){const o=mix([r[10],...r[8]]);return{o,a:o.indexOf(r[10])}}
  const k=r[3].split(' or ')[0],c=[];for(const x of mix(D)){if(c.length===3)break;if(x[0]!==r[0]&&x[3].split(' or ')[0]===k&&!near(x[0],r[0])&&!c.some(y=>near(x[0],y[0])))c.push(x)}
  const o=mix([r,...c]).map(x=>x[4]);return{o,a:o.indexOf(r[4])}}
function ask(){if(R.i>=R.q.length)return finish();const it=R.q[R.i];R.cur=make(it);R.cur.c=null;draw();show('quiz');scrollTo(0,0);$('#qtext').focus({preventScroll:true})}
function draw(){const it=R.q[R.i],r=W[it.w],c=R.cur,done=c.c!=null,right=c.c===c.a;
  $('#quiz').innerHTML='<div class="bar"><div role="progressbar" aria-label="Words finished" aria-valuemin="0" aria-valuemax="'+R.total+'" aria-valuenow="'+R.done+'"><i style="width:'+100*R.done/R.total+'%"></i></div><span class="muted small">'+R.done+' of '+R.total+'</span><button class="link small" id="stop">Stop</button></div>'
  +'<p class="tag">'+(it.back?'You missed this one a moment ago. ':'')+(it.form==='gap'?'A new sentence':'From “'+ST[r[1]][0]+'”')+'</p>'
  +'<p class="text" id="qtext" tabindex="-1" style="outline:0">'+(it.form==='gap'?r[7].replace('___',done?'<u>'+r[10]+'</u>':'<span aria-label="blank">______</span>'):r[6])+'</p>'
  +'<p class="stem">'+(it.form==='gap'?'Which word fits best?':'What does “'+r[0]+'” mean?')+'</p>'
  +'<div class="opts">'+c.o.map((o,j)=>'<button class="opt'+(done&&j===c.a?' ok':done&&j===c.c?' no':'')+'" data-o="'+j+'"'+(done?' disabled':'')+'><i>'+'ABCD'[j]+'</i><span>'+o+'</span></button>').join('')+'</div>'
  +(done?'<div class="fb"><p><b class="'+(right?'s3':'s1')+'">'+(right?'Right.':'Not quite. It’s '+'ABCD'[c.a]+'.')+'</b> '+(it.form==='gap'?r[9]:'')+'</p>'+(it.form==='gap'?'<p><b>'+r[0]+'</b> <span class="muted small">'+r[2]+', '+r[3]+'</span><br>'+r[4]+'</p>':'')+(right?'':'<p class="muted small">'+r[5]+' You met it in <a href="'+ST[r[1]][1]+'">'+ST[r[1]][0]+'</a>.</p>')+'</div><button class="go" id="on">'+(R.i+1<R.q.length?'Next':'See how you did')+'</button>':'')}
function answer(j){const it=R.q[R.i],c=R.cur;if(c.c!=null)return;c.c=j;const T=today(),x={...(s.w[it.w]||{b:-1,d:T,n:0,m:0})},right=j===c.a,early=x.b>=0&&x.d>T;
  x.n++;x.t=Date.now();
  if(right){if(it.back){x.b=1;x.d=T+1}else if(x.b<0){x.b=2;x.d=T+GAP[2]}else if(!early){x.b=Math.min(5,x.b+1);x.d=T+GAP[x.b]}R.done++}
  else{x.b=0;x.d=T;x.m++;if(!R.miss.includes(it.w))R.miss.push(it.w);R.q.splice(Math.min(R.q.length,R.i+4),0,{w:it.w,form:it.form==='gap'?'line':'gap',back:true})}
  s.w[it.w]=x;save();draw();sky();$('#on').focus({preventScroll:true});const b=$('#on').getBoundingClientRect();if(b.bottom>innerHeight)$('#on').scrollIntoView({block:'end'})}
function finish(){const n=R.total-R.miss.length,m=R.miss,t=R.total;R=null;show('end');sky();const left=due().length+fresh().length;
  $('#end').innerHTML='<h1>'+n+' of '+t+' right the first time</h1>'+(m.length?'<p class="muted">You got the '+(m.length===1?'other one':'rest')+' on a later try. '+(m.length===1?'It comes':'They come')+' back tomorrow.</p><dl>'+m.map(w=>entry(W[w])).join('')+'</dl>':'<p class="muted">No misses. These words come back in a few days, to see if they stuck.</p>')+(left?'<button class="go" id="more">'+Math.min(10,left)+' more</button>':'')+'<div class="row"><button class="link" id="back">Back to the sky</button></div>';scrollTo(0,0)}
document.addEventListener('click',e=>{const t=e.target,o=t.closest('.opt'),al=t.closest('[data-all]');
  if(o&&!o.disabled)answer(+o.dataset.o);
  else if(t.id==='start'||t.id==='more')begin();
  else if(t.id==='missed')begin(mix(missed()));
  else if(t.id==='on'){R.i++;ask()}
  else if(t.id==='stop'||t.id==='back'){home();scrollTo(0,0)}
  else if(al){const[a,b]=al.dataset.all.split(',').map(Number);s.p=ST.map((_,i)=>i).filter(i=>i>=a&&i<b);s.pt=Date.now();save();home()}
  else if(t.id==='reset')$('#resetbox').innerHTML='<p class="small" style="margin:0">This clears every star. There’s no undo.</p><div class="row"><button class="link small" id="yes">Clear them all</button><button class="link small" id="no">Keep them</button></div>';
  else if(t.id==='yes'){const p=s.p,pt=s.pt;s=blank();s.p=p;s.pt=pt;s.r=Date.now();save();home();scrollTo(0,0)}
  else if(t.id==='no')home()});
document.addEventListener('change',e=>{const i=e.target.dataset.p;if(i==null)return;const n=+i;s.p=e.target.checked?[...new Set([...s.p,n])].sort((a,b)=>a-b):s.p.filter(x=>x!==n);s.pt=Date.now();save();home();$('#p'+i).focus()});
document.addEventListener('keydown',e=>{if(!R||e.ctrlKey||e.metaKey||e.altKey)return;const j='1234'.indexOf(e.key),k='abcd'.indexOf(e.key.toLowerCase());const n=j>=0?j:k;if(e.key.length===1&&n>=0&&R.cur&&R.cur.c==null){e.preventDefault();answer(n)}});
home();
}
</script>
</body>
</html>
`;
fs.writeFileSync('../site/review.html',html);console.log('quiz',D.length,'words')
