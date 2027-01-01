const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(t,c,p)=>{const e=document.createElement(t);if(c)e.className=c;if(p)p.append(e);return e};

/* ---------- appendix ---------- */
const table=(id,h,rows)=>{$(id).innerHTML=`<thead><tr>${h.map(x=>`<th class="mono" scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><th class="hn" scope="row">${r[0]}</th><td class="mono fd">${r[1]}</td><td class="kn">${r[2]}</td><td class="sig">${r[3]}</td></tr>`).join('')}</tbody>`};
table('#tH',['Layout','First seen','Why people build it','Where you meet it'],[
 ['Inline four','1890s','Short, simple and cheap: one head, one exhaust, one row of cylinders. Above about two liters it starts to buzz, so many have spinning balance shafts to cancel the shake.','Most compact and midsize cars'],
 ['Inline six','1900s','Every shake is cancelled by another one, so it is naturally smooth. The price is length, which makes it hard to fit sideways in a front-wheel-drive car.','BMW, Mercedes-Benz, big trucks'],
 ['V6','1950','Two rows of three. Nearly as short as a four, with the power of a six. First built in volume by Lancia for the Aurelia.','SUVs, pickups, minivans'],
 ['V8','1900s','Two rows of four sharing one crankshaft. Lots of power in a compact box, and the uneven firing in each bank gives the American V8 its burble.','Pickups, muscle cars'],
 ['Flat (boxer)','1897','Pistons punch outward in pairs like a boxer’s gloves, so they cancel each other’s shake and the weight sits low. Karl Benz designed the first.','Subaru, Porsche 911'],
 ['Rotary','1957','No pistons at all. A three-sided rotor spins inside an oval-shaped housing. Small, light and smooth, but thirsty, and it burns some oil by design.','Mazda RX-7 and RX-8'],
 ['Diesel','1897','No spark plugs. Air is squeezed until it is hot enough to light the fuel by itself. The high squeeze makes it more efficient than gasoline, and heavier.','Trucks, trains, ships']]);
table('#tM',['Engine','Built','What it changed','Seen in'],[
 ['Ford Model T four','1908–1927','Cast the whole cylinder block as one piece with a removable head, which made an engine cheap to build and easy to fix. About 20 horsepower from 2.9 liters.','Ford Model T'],
 ['Ford flathead V8','1932–1953','The first V8 priced for ordinary buyers, and the start of hot-rodding.','Ford Model 18'],
 ['Chevrolet small-block V8','1955 on','Light, compact and cheap to make. GM built its 100 millionth in November 2011.','Bel Air, Corvette, Camaro'],
 ['Volkswagen flat four','1938–2005','Cooled by air, so there was no radiator to leak, freeze or boil.','Beetle, Microbus'],
 ['Honda CVCC','1975','The first engine to meet the U.S. Clean Air Act limits without a catalytic converter. It lit a small rich pocket of fuel, which then lit a thin mixture in the cylinder.','Honda Civic'],
 ['Mazda R26B','1991','A four-rotor rotary that won the 24 Hours of Le Mans outright, the first win there for a Japanese maker.','Mazda 787B'],
 ['Toyota Prius hybrid','1997','Holds the intake valves open longer to waste less heat (the Atkinson cycle) and lets an electric motor fill in the missing pull.','Toyota Prius'],
 ['Mercedes-AMG F1 V6','2017','Passed 50% efficiency on a test bench: more than half the fuel’s energy became useful work. The older V8 race engines managed about 29%.','Formula 1']]);

/* ---------- footnotes ---------- */
const place=fn=>{const p=fn.querySelector('.fn-pop'),s=fn.querySelector('sup').getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight,x=cl(s.left+s.width/2-w/2,12,innerWidth-w-12);let y=s.bottom+8;if(y+h>innerHeight-12&&s.top-8-h>12)y=s.top-8-h;p.style.left=x+'px';p.style.top=y+'px'};
$$('.fn').forEach(f=>{f.addEventListener('pointerenter',()=>place(f));f.addEventListener('focus',()=>place(f))});
addEventListener('scroll',()=>$$('.fn:hover,.fn:focus').forEach(place),{passive:true});

/* ---------- plates ---------- */
const chs=$$('.ch'),box=$('#plates'),frame=$('.frame'),ov=$('#ov'),RUNS=new Set(['piston','crank','valves','timing','strokes','oil','cool','front']),R=[1000,1096];
const LABELS=Object.fromEntries(Object.entries(CALL).map(([n,a])=>[n,a.map((c,i)=>[c[0],c[1],...((window.XY||{})[n]?.[i]||[.5,.5]),c[4],c[5]])]));
const P={};
chs.forEach((c,i)=>{const n=c.dataset.plate,d=el('div','pl',box);P[n]={n,d,i,loaded:false,veils:{},f:0}});
function load(p){if(p.loaded)return;p.loaded=true;const m=el('img','',p.d);m.alt='';m.src=`img/${p.n}.webp`}

/* ---------- callouts ---------- */
const NS='http://www.w3.org/2000/svg',CO={};
for(const n in LABELS){const g=el('div','',ov),svg=document.createElementNS(NS,'svg');g.append(svg);CO[n]={g,it:LABELS[n].map(([key,t,x,y,tx,ty],i)=>{const G=document.createElementNS(NS,'g'),l=document.createElementNS(NS,'line'),c=document.createElementNS(NS,'circle');c.setAttribute('r',3);G.append(l,c);svg.append(G);const s=el('span','mono',g);s.textContent=t;G.style.opacity=s.style.opacity=0;return{i,key,x,y,tx:tx/100,ty:ty/100,G,l,c,s}})}}
function lay(){const W=frame.clientWidth,H=frame.clientHeight,k=L3?H/(L3.view(W/H)*R[1]):Math.max(W/R[0],H/R[1]),ox=(W-R[0]*k)/2,oy=(H-R[1]*k)/2,X=x=>ox+x*R[0]*k,Y=y=>oy+y*R[1]*k;
  for(const n in CO)for(const o of CO[n].it){const x=X(o.x),y=Y(o.y),w=o.s.offsetWidth,h=o.s.offsetHeight,a=cl(X(o.tx),w/2+8,W-w/2-8),b=cl(Y(o.ty),h/2+8,H-h/2-(RUNS.has(n)?64:8));o.off=x<6||x>W-6||y<6||y>H-6;
    o.home={a,b,x,y,w,h};aim(o,a,b,x,y,w,h)}
  show();if(live)ride()}
function aim(o,a,b,x,y,w,h){o.s.style.transform=`translate(${a-w/2}px,${b-h/2}px)`;
    /* the line leaves from the edge of the word nearest the part */
    const dx=x-a,dy=y-b,q=Math.min(1,Math.min((w/2+2)/Math.max(1e-3,Math.abs(dx)),(h/2+2)/Math.max(1e-3,Math.abs(dy))));
    o.l.setAttribute('x1',a+dx*q);o.l.setAttribute('y1',b+dy*q);o.l.setAttribute('x2',x);o.l.setAttribute('y2',y);o.c.setAttribute('cx',x);o.c.setAttribute('cy',y)}

/* ---------- which chapter, which part ---------- */
let noLive=false,cur=-1,hot=null,cool=0,L3=null,live=false,ex=0;
/* a hovered part lights its own label */
const lit=(o,k)=>!k||o.key===k;
/* labels ride on the live model as it turns; past a certain angle the part may be hidden, so they step aside */
function ride(){const i=Math.round(L3.M.sp),n=chs[i].dataset.plate,W=frame.clientWidth,H=frame.clientHeight,z=L3.st;for(const k in CO)if(k!==n)CO[k].g.style.opacity=0;const c=CO[n];if(!c||i!==cur)return;
  const a=Math.abs(Math.atan2(Math.sin(z.yaw),Math.cos(z.yaw))),near=cl(1-Math.abs(L3.M.sp-i)*9),keep=n==='layers'?cl((L3.M.ex-.86)/.12):cl(1.6-a*1.5-Math.abs(z.pit)*1.2)*cl(2.2-z.zoom*.6);const op=cl((near*keep-.35)/.4);c.g.style.opacity=op;if(!op)return;
  for(const o of c.it){const p=L3.at(n,o.i);if(!p)continue;const x=p[0]*W,y=p[1]*H,k=o.home;if(CALL[n][o.i][2][0]==='@'){aim(o,k.a,k.b,x,y,k.w,k.h);continue}const b=cl(k.b+y-k.y,k.h/2+8,H-k.h/2-8);aim(o,cl(k.a+x-k.x,k.w/2+8,W-k.w/2-(b>H-210?60:8)),b,x,y,k.w,k.h)}}
function show(){const n=chs[cur]&&chs[cur].dataset.plate;const own=hot&&CO[n]&&CO[n].it.some(o=>o.key===hot);for(const q in CO)for(const o of CO[q].it){const v=q!==n||o.off?0:(own?o.key===hot:lit(o,hot))?1:0;o.G.style.opacity=o.s.style.opacity=v}
  if(live)L3.light(hot);
  $$('.part.on').forEach(e=>e.classList.remove('on'));if(hot)chs[cur].querySelectorAll(`[data-part="${hot}"]`).forEach(e=>e.classList.add('on'))}
/* a part is pointed at when the pointer moves onto its name. Names sliding under a still pointer while the page scrolls don't count */
let rolling=0,mx=-1,my=-1;const point=e=>{clearTimeout(cool);const k=e&&e.closest('.ch')===chs[cur]?e.dataset.part:null;if(k!==hot){hot=k;show()}},leave=()=>{clearTimeout(cool);cool=setTimeout(()=>point(null),130)};
$$('[data-part]').forEach(e=>{e.addEventListener('pointerenter',v=>{if(v.pointerType==='touch')return;clearTimeout(cool);if(performance.now()-rolling>140)cool=setTimeout(()=>point(e),hot?40:70)});e.addEventListener('pointermove',()=>{if(hot!==e.dataset.part&&performance.now()-rolling>140){clearTimeout(cool);point(e)}});e.addEventListener('pointerleave',v=>{if(v.pointerType!=='touch')leave()});e.addEventListener('focus',()=>{if(e.matches(':focus-visible'))point(e)});e.addEventListener('blur',leave);e.addEventListener('click',()=>point(matchMedia('(hover:none)').matches&&hot===e.dataset.part?null:e))});
addEventListener('scroll',()=>{rolling=performance.now();if(hot&&!document.activeElement?.matches?.('[data-part]:focus-visible')){clearTimeout(cool);cool=setTimeout(()=>point(null),60)}},{passive:true});
const small=()=>innerWidth<900;
function track(){const m=small()?innerHeight*.72:innerHeight*.5;let b=0;chs.forEach((c,i)=>{if(c.getBoundingClientRect().top<=m)b=i});
  if(b!==cur){cur=b;hot=null;if(!L3)(noLive?[b,b+1,b-1]:[b]).forEach(i=>chs[i]&&load(P[chs[i].dataset.plate]));const n=chs[b].dataset.plate;for(const k in P)P[k].d.classList.toggle('on',k===n);
    if(b)$('#tip').classList.remove('on');$('#fig').textContent=`FIG_${String(b+1).padStart(3,'0')} · ${chs[b].dataset.n}`;$('#run').classList.toggle('on',RUNS.has(n)&&(live||!noLive));$('#cyc').classList.toggle('on',n==='strokes'&&live);for(const k in CO)CO[k].g.style.opacity=live?0:'';show();play()}if(L3)L3.to(where())}
/* where the reader is, as a place along the tour: it holds while a section is being read and moves on between them */
function where(){const H=innerHeight,sm=small(),m=sm?H*.76:H/2,r=chs.map(c=>c.getBoundingClientRect());for(let i=0;i<r.length-1;i++){const half=Math.min(H,r[i].height)/2,b=sm?r[i+1].top-H*.34:r[i].bottom-half,a=sm?r[i+1].top:r[i+1].top+Math.min(H,r[i+1].height)/2;if(m<b)return i;if(m<a)return i+ez((m-b)/(a-b))}return r.length-1}
const ez=t=>{t=cl((t-.18)/.64);return t*t*(3-2*t)};
addEventListener('scroll',track,{passive:true});addEventListener('resize',()=>{track();lay()});new ResizeObserver(lay).observe(frame);

/* ---------- motion ---------- */
let run=!reduce;const rate=()=>Math.pow(4,(+$('#spd').value-50)/50)*(chs[cur]?.dataset.plate==='strokes'?.5:1);
const ic=()=>{$('#pz').innerHTML=run?'<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M2 1h3v10H2zM7 1h3v10H7z"/></svg>':'<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M2.5 1l8 5-8 5z"/></svg>';$('#pz').setAttribute('aria-label',run?'Pause':'Play')};
function play(){ic();if(L3){L3.M.run=run;if(run)L3.M.goal=null;L3.M.rate=rate();L3.wake()}}
$('#pz').addEventListener('click',()=>{run=!run;play()});$('#spd').addEventListener('input',play);
$$('[data-ctl]').forEach(e=>{const f=v=>()=>$('#run').classList.toggle('hl',v);['pointerenter','focus'].forEach(t=>e.addEventListener(t,f(true)));['pointerleave','blur'].forEach(t=>e.addEventListener(t,f(false)))});
/* the four strokes of cylinder one: the strip names the one under way, and pressing a name turns the crank on to it and stops there */
const STK=[['Intake',470,'The piston drops and pulls in air and fuel.'],['Compression',655,'Both valves shut. The piston rises and squeezes the mixture.'],['Power',50,'The spark lights it. The burning gas pushes the piston down.'],['Exhaust',275,'The piston rises and pushes the burnt gas out.']];
const sb=STK.map(([n,at],i)=>{const b=el('button','',$('#cyc div'));b.type='button';b.textContent=n;b.addEventListener('click',()=>{if(!L3)return;run=false;play();const p=((L3.M.sim*360)%720+720)%720;let d=((at-p)%720+720)%720;if(d<2)d=0;L3.M.goal=L3.M.sim+d/360;L3.wake()});return b});
let was=-1;function say(){const p=((L3.M.sim*360)%720+720)%720,i=p<180?2:p<360?3:p<540?0:1;if(i===was)return;was=i;sb.forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});$('#cyc p').textContent=STK[i][2]}
let lt=0;
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,Math.max(0,(now-lt)/1000));lt=now;const n=chs[cur].dataset.plate;
  if(n==='strokes'&&live)say();
  const L=P.layers;{const r=chs[L.i].getBoundingClientRect(),H=innerHeight,a=small()?cl((H*.80-r.top)/(H*.55)):cl((H*.5-r.top)/(H*.95));const k=reduce?1:1-Math.exp(-dt*9);ex+=(a-ex)*k;if(Math.abs(a-ex)<.0006)ex=a;if(live&&L3.M.ex!==ex){L3.M.ex=ex;L3.wake()}
    if(n==='layers'){const v=cl((ex-.86)/.12);CO.layers.g.style.opacity=v}}}

/* ---------- the live engine ---------- */
const cv=$('#gl'),tip=$('#tip');let used=false;
function fit(){L3.size(frame.clientWidth,frame.clientHeight)}
{const ps=new Map();let gap=0,mid=null;const S=()=>L3.st,first=()=>{used=true;tip.classList.remove('on')};
 const zoom=(k,x=0,y=0)=>{first();const s=S(),z=cl(s.tzoom*k,.6,6),f=z/s.tzoom;s.tzoom=z;if(z<=1)s.tpx=s.tpy=0;else{const m=frame.clientWidth*z*.5;s.tpx=cl((s.tpx+x)*f-x,-m,m);s.tpy=cl((s.tpy+y)*f-y,-m,m)}L3.wake()};
 const rel=e=>{const r=frame.getBoundingClientRect();return[e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]};
 /* never let the browser start its own drag of a picture or a text selection in place of a turn */
 frame.addEventListener('dragstart',e=>e.preventDefault()); frame.addEventListener('pointerdown',e=>{if(!L3||e.button||e.target.closest('button,input,label'))return;ps.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp});if(e.pointerType==='mouse'){try{frame.setPointerCapture(e.pointerId)}catch{}}if(live){S().held=true;S().vy=0}gap=0;frame.classList.add('held')});
 frame.addEventListener('pointermove',e=>{const p=ps.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;
  if(ps.size===1){first();const s=S(),k=.0075/Math.max(1,Math.sqrt(s.zoom));s.held=true;s.tyaw+=dx*k;s.tpit=cl(s.tpit+dy*k*.8,-1.1,1.1);const dt=Math.max(4,e.timeStamp-p.t)/1000;s.vy+=(dx*k/dt-s.vy)*.35;L3.wake()}
  p.x=e.clientX;p.y=e.clientY;p.t=e.timeStamp;
  if(ps.size===2){const[a,b]=[...ps.values()],g=Math.hypot(a.x-b.x,a.y-b.y),r=frame.getBoundingClientRect(),m=[(a.x+b.x)/2-r.left-r.width/2,(a.y+b.y)/2-r.top-r.height/2];if(gap){zoom(g/gap,...m);if(S().tzoom>1){S().tpx-=m[0]-mid[0];S().tpy-=m[1]-mid[1]}}gap=g;mid=m}});
 const end=e=>{const p=ps.get(e.pointerId);ps.delete(e.pointerId);gap=0;if(!ps.size){frame.classList.remove('held');if(L3){S().held=false;if(p&&e.timeStamp-p.t>70||reduce)S().vy=0;S().vy=cl(S().vy,-9,9)}}};['pointerup','pointercancel','lostpointercapture'].forEach(t=>frame.addEventListener(t,end));
 /* a trackpad pinch arrives as a wheel with ctrl held; a plain wheel still scrolls the page */
 frame.addEventListener('wheel',e=>{if(!L3||!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(Math.exp(-e.deltaY*.011),...rel(e))},{passive:false});
 frame.addEventListener('dblclick',e=>{if(L3&&!e.target.closest('button,input'))zoom(1.8,...rel(e))});
 $$('#zoom button').forEach(b=>b.addEventListener('click',()=>{const k=+b.dataset.z;if(k)zoom(k);else if(live)L3.home()}));
 frame.addEventListener('keydown',e=>{if(!L3||e.target!==frame)return;const a={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.14],ArrowDown:[0,.14]}[e.key];if(a){e.preventDefault();first();S().tyaw+=a[0];S().tpit=cl(S().tpit+a[1],-1.1,1.1);L3.wake()}else if(e.key==='+'||e.key==='=')zoom(1.3);else if(e.key==='-')zoom(.77);else if(e.key==='0'&&live)L3.home()})}
new ResizeObserver(()=>{if(live){fit();L3.draw(.016)}}).observe(frame);
/* the first photo stands in while the model loads; where 3D isn't available, photos carry the whole page */
async function bring(){try{const m=await import('./live.js');const l=await m.create(cv,chs.map(c=>c.dataset.plate));L3=l;live=true;l.M.ex=ex;l.to(where(),true);fit();lay();l.draw(.016);l.start(ride);frame.classList.add('live');$('#zoom').hidden=false;setTimeout(()=>{if(!used&&!cur)tip.classList.add('on')},900);for(const k in CO)CO[k].g.style.opacity=0;show();play()}catch(e){console.warn('Live view unavailable',e);L3=null;live=false;noLive=true;const c=cur;cur=-1;track()}}
/* let the page and its first picture appear, then start straight away */
{const word=tip.textContent;setTimeout(()=>{if(!live&&!noLive){tip.textContent='Loading';tip.classList.add('on')}},1500);requestAnimationFrame(()=>setTimeout(()=>bring().then(()=>{tip.classList.remove('on');tip.textContent=word}),0))}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();frame.classList.remove('live')});cv.addEventListener('webglcontextrestored',()=>{if(live)frame.classList.add('live')});

/* ---------- gutter ---------- */
{const toc=$('#toc'),slug=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const secs=[...chs,...$$('.band')].map(e=>({e,name:e.dataset.n}));secs.forEach(s=>{if(!s.e.id)s.e.id=slug(s.name);s.id=s.e.id});
 const go=(s,smooth)=>{const r=s.e.getBoundingClientRect(),tall=s.e.classList.contains('tall'),H=innerHeight;const y=scrollY+(small()?r.top-H*.58:!s.e.classList.contains('ch')?r.top-20:tall?r.top+H*.5:r.top+r.height/2-H/2);scrollTo({top:Math.max(0,y),behavior:smooth&&!reduce?'smooth':'auto'})};
 const lab=el('span','tlab'),rows=secs.map((s,i)=>{const li=el('li','',toc),a=el('a','',li);a.href='#'+s.id;a.setAttribute('aria-label',s.name);a.addEventListener('click',e=>{e.preventDefault();try{history.replaceState(null,'','#'+s.id)}catch{}go(s,true)});a.addEventListener('focus',()=>{if(!a.matches(':focus-visible'))return;set(i);lab.style.transform=`translate(32px,${a.offsetTop-6}px)`;toc.classList.add('hov')});a.addEventListener('blur',()=>{if(!inside)toc.classList.remove('hov')});return a});toc.append(lab);
 let on=-1,hi=-1,py=null,sy=null,ly=null,inside=false,raf=0,t0=0;const W=rows.map(()=>8),K=rows.map(()=>0);
 function set(i){hi=i;lab.innerHTML=`<b>${String(i+1).padStart(2,'0')}</b>`;lab.append(secs[i].name)}
 /* the swell chases the pointer with a very short time constant: it keeps up with fast sweeps but never jumps */
 function step(now){const dt=t0?Math.min(.05,(now-t0)/1000):.016;t0=now;const r0=rows[0].getBoundingClientRect(),h=r0.height,top=toc.getBoundingClientRect().top;if(inside&&py!=null)sy=sy==null?py:sy+(py-sy)*(1-Math.exp(-dt/.028));let mv=false,best=-1,bd=1e9;const f=1-Math.exp(-dt/(inside?.04:.11));
  rows.forEach((a,i)=>{let tw=i===on?18:8,tk=0;if(inside&&sy!=null){const d=(sy-(r0.top+h*(i+.5)))/h;tk=Math.exp(-d*d/4.5);tw+=tk*(i===on?8:18);if(Math.abs(d)<bd){bd=Math.abs(d);best=i}}W[i]+=(tw-W[i])*f;K[i]+=(tk-K[i])*f;if(Math.abs(tw-W[i])>.04||Math.abs(tk-K[i])>.002)mv=true;a.style.setProperty('--w',W[i].toFixed(2)+'px');a.style.setProperty('--k',K[i].toFixed(3))});
  if(inside&&best>=0){if(best!==hi)set(best);const ty=r0.top-top+h*(best+.5)-11;ly=ly==null?ty:ly+(ty-ly)*(1-Math.exp(-dt/.035));lab.style.transform=`translate(32px,${ly.toFixed(1)}px)`}
  if(mv||inside)raf=requestAnimationFrame(step);else{raf=0;t0=0;sy=ly=null;toc.classList.remove('live');rows.forEach(a=>{a.style.removeProperty('--w');a.style.removeProperty('--k')})}}
 toc.addEventListener('pointermove',e=>{py=e.clientY;if(!inside){inside=true;if(!raf)rows.forEach((a,i)=>{W[i]=i===on?18:8;K[i]=0})}toc.classList.add('live','hov');if(!raf){t0=0;raf=requestAnimationFrame(step)}});
 toc.addEventListener('pointerleave',()=>{inside=false;py=null;hi=-1;toc.classList.remove('hov');if(!raf){t0=0;raf=requestAnimationFrame(step)}});
 const mark=()=>{const m=innerHeight/2;let b=0;secs.forEach((s,i)=>{if(s.e.getBoundingClientRect().top<=m)b=i});if(b!==on){if(on>=0){rows[on].classList.remove('on');rows[on].removeAttribute('aria-current')}on=b;rows[b].classList.add('on');rows[b].setAttribute('aria-current','true')}};
 addEventListener('scroll',mark,{passive:true});mark();
 const at=()=>secs.find(x=>x.id===decodeURIComponent(location.hash.slice(1)));if(at()){if('scrollRestoration'in history)history.scrollRestoration='manual';const land=()=>{const s=at();if(s)go(s,false)};requestAnimationFrame(land);document.fonts&&document.fonts.ready.then(land)}
 addEventListener('hashchange',()=>{const s=at();if(s)go(s,true)})}
/* the long exploded-view chapter holds its words still while the engine comes apart */
{const t=$('.ch.tall'),d=el('div');d.append(...t.childNodes);t.append(d);const f=()=>{d.style.position=d.scrollHeight>innerHeight+4&&d.firstElementChild&&d.lastElementChild.getBoundingClientRect().bottom-d.firstElementChild.getBoundingClientRect().top>innerHeight-30?'static':''};addEventListener('resize',f);f();document.fonts&&document.fonts.ready.then(f)}
track();lay();document.fonts&&document.fonts.ready.then(lay);requestAnimationFrame(tick);
