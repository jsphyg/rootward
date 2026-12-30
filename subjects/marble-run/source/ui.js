(()=>{'use strict';
const $=id=>document.getElementById(id);
const cv=$('board'),ctx=cv.getContext('2d');
const BASE='marblerun-v1';let KEY=BASE,rec=null;
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const COLS=['#e5484d','#2f7de1','#2fa66a','#f5a524','#8e5bd9','#ee6fb0','#17a2b8','#f26b2a'];
let sim,sel=null,drag=null,undo=[],sound=true,mode='follow',pan=null,paused=false,pace=2;
// how fast time runs for the marbles; the camera follows at their pace
const PACES=[['Slowest',.18],['Slower',.3],['Calm',.45],['Quicker',.7],['Fast',1]];
// cam.y is the world height at the middle of the screen; view.vh is how much of the tower fits
let cam={x:W/2,y:300,z:1},view={w:0,h:0,k:1,dpr:1,vh:700};
const hot=window.claude&&window.claude.hot;

/* sound */
let ac=null,last={},voices=0;
function tone(f,dur,vol,type){if(!sound||!ac||voices>10)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(ac.destination);voices++;o.onended=()=>voices--;o.start(t);o.stop(t+dur)}
function playEvents(){const now=performance.now();for(const e of sim.events){const key=e.k+(e.f||''),gap=e.k==='click'?70:e.k==='tick'?60:90;if(now-(last[key]||0)<gap)continue;last[key]=now;
 if(e.k==='note')tone(e.f,.5,.09,'triangle');else if(e.k==='tick')tone(e.f,.12,.035);else if(e.k==='click')tone(1900+Math.random()*500,.035,Math.min(.03,e.v/15000));else if(e.k==='boing')tone(220,.22,.07,'triangle');else if(e.k==='tip'){tone(392,.3,.07,'triangle');tone(523,.45,.05,'triangle')}}
 sim.events.length=0}
function unlock(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}}if(ac.state==='suspended')ac.resume().catch(()=>{})}

/* drawing */
function line(c,x1,y1,x2,y2,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function beam(c,s,col,w){line(c,s.x1+1,s.y1+4,s.x2+1,s.y2+4,w,'rgba(70,40,10,.22)');line(c,s.x1,s.y1,s.x2,s.y2,w,col);line(c,s.x1,s.y1-w*.22,s.x2,s.y2-w*.22,w*.22,'rgba(255,255,255,.4)')}
const PAINT={ramp:'#c8793a',curve:'#2f9e8f',spin:'#d9485f',saw:'#6b7fd7',cup:'#e9962c',funnel:'#8a68c9'};
const BARS=['#e5484d','#f5a524','#e8c31c','#2fa66a','#2f7de1'];
function drawPiece(c,p,time){
 const g=geom(p),st=p._,glow=i=>{const t=st.glow[i];return t===undefined?0:Math.max(0,1-(time-t)/.45)};
 switch(p.type){
  case'ramp':case'curve':case'funnel':for(const s of g.S)beam(c,s,PAINT[p.type],7);break;
  case'pegs':for(const q of g.C){const a=glow(q.i);if(a)dot(c,q.x,q.y,q.r+6*a,'rgba(255,196,0,'+a*.5+')');dot(c,q.x+1,q.y+3,q.r+1,'rgba(70,40,10,.22)');dot(c,q.x,q.y,q.r+1,a>.3?'#ffcf33':themeAt(q.y)===4?'#ffe9a8':'#7a5230')}break;
  case'bumper':{const q=g.C[0],a=glow(0);dot(c,q.x+1,q.y+4,q.r,'rgba(70,40,10,.22)');if(a)dot(c,q.x,q.y,q.r+9*a,'rgba(255,200,40,'+a*.55+')');dot(c,q.x,q.y,q.r+a*2,'#e5484d');dot(c,q.x,q.y,q.r*.66,'#fff6e8');dot(c,q.x,q.y,q.r*.36,a>.2?'#ffcf33':'#2f7de1');break}
  case'spinner':for(const s of g.S)beam(c,s,PAINT.spin,6);dot(c,p.x,p.y,5,'#fff6e8');dot(c,p.x,p.y,2,'#553');break;
  case'seesaw':c.fillStyle='#8d6a45';c.beginPath();c.moveTo(p.x,p.y+3);c.lineTo(p.x-9,p.y+19);c.lineTo(p.x+9,p.y+19);c.fill();beam(c,g.S[0],PAINT.saw,7);dot(c,p.x,p.y,3,'#fff');break;
  case'bucket':for(const s of g.S)beam(c,s,PAINT.cup,6);dot(c,p.x,p.y,3.5,'#8d5a18');break;
  case'tramp':{const s=g.S[0],a=glow(0),mx=(s.x1+s.x2)/2,my=(s.y1+s.y2)/2,r=p.a*Math.PI/180,nx=-Math.sin(r),ny=Math.cos(r);
   line(c,s.x1,s.y1,s.x1+nx*14,s.y1+ny*14,4,'#667');line(c,s.x2,s.y2,s.x2+nx*14,s.y2+ny*14,4,'#667');
   c.strokeStyle='#e8478b';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(s.x1,s.y1);c.quadraticCurveTo(mx+nx*14*a,my+ny*14*a,s.x2,s.y2);c.stroke();break}
  case'xylo':for(const s of g.S){const a=glow(s.i);if(a)line(c,s.x1,s.y1,s.x2,s.y2,7+9*a,'rgba(255,205,40,'+a*.6+')');beam(c,s,BARS[s.i],7)}break;
  case'belt':{const s=g.S[0];beam(c,s,'#454b57',11);dot(c,s.x1,s.y1,6,'#2c313b');dot(c,s.x2,s.y2,6,'#2c313b');
   const L=Math.hypot(s.x2-s.x1,s.y2-s.y1),ux=(s.x2-s.x1)/L,uy=(s.y2-s.y1)/L;
   for(let i=0;i<6;i++){let d=((i*L/6+time*60*p.f)%L+L)%L;const x=s.x1+ux*d,y=s.y1+uy*d;line(c,x-ux*3*p.f-uy*3,y-uy*3*p.f+ux*3,x+ux*2*p.f,y+uy*2*p.f,1.6,'#ffd45c');line(c,x-ux*3*p.f+uy*3,y-uy*3*p.f-ux*3,x+ux*2*p.f,y+uy*2*p.f,1.6,'#ffd45c')}break}
 }}
function marble(c,m){
 const x=m.x,y=m.y,gold=m.n===0,col=gold?'#f2b705':COLS[(m.n-1)%COLS.length];
 dot(c,x+1.5,y+3.5,R,'rgba(60,30,10,.25)');dot(c,x,y,R,col);
 c.save();c.translate(x,y);c.rotate(m.ang);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();c.arc(-R*.5,0,R*.8,-.8,.8);c.stroke();c.restore();
 dot(c,x-R*.34,y-R*.38,R*.26,'rgba(255,255,255,.95)')}
/* the changing background */
const themeAt=y=>Math.max(0,Math.floor(y/LH))%THEMES.length;
let decos=[],decoFor=0;
function makeDecos(){decoFor=sim.levels+':'+sim.W;decos=[];for(let l=0;l<sim.levels;l++){let a=1234+l*77;const r=()=>(a=(a*16807)%2147483647)/2147483647;
 for(let i=0;i<26*sim.lanes;i++)decos.push({l,t:l%THEMES.length,x:r()*sim.FIELD,y:l*LH+r()*LH,s:.5+r(),p:r()*6.3,far:.2+r()*.3})}}
function deco(c,d,y,time){const {x,s,p}=d;
 switch(d.t){
  case 0:{c.save();c.translate(x,y);c.rotate(p+time*.12*(s>1?1:-1));c.fillStyle='rgba(160,110,50,.11)';const R2=22*s;c.beginPath();for(let i=0;i<20;i++){const r=i%2?R2:R2*1.25,a=i/20*6.283;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill();dot(c,0,0,R2*.4,'#f4dfb8');c.restore();break}
  case 1:{if(d.p<1.4){const fx=((x+time*14*s)%(sim.W+80))-40,fy=y+Math.sin(time+p)*8;c.fillStyle='rgba(255,140,80,.55)';c.beginPath();c.ellipse(fx,fy,15*s,8*s,0,0,7);c.fill();c.beginPath();c.moveTo(fx-12*s,fy);c.lineTo(fx-25*s,fy-9*s);c.lineTo(fx-25*s,fy+9*s);c.fill();dot(c,fx+7*s,fy-2*s,1.8,'#123')}
   else{const by=y-((time*18*s)%90),bx=x+Math.sin(time*1.4+p)*5;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.6;c.beginPath();c.arc(bx,by,6*s,0,7);c.stroke()}break}
  case 2:{c.save();c.translate(x,y);c.rotate(p+Math.sin(time*.8+p)*.15);c.fillStyle=s>1?'rgba(46,125,60,.28)':'rgba(70,150,40,.22)';c.beginPath();c.moveTo(-34*s,0);c.quadraticCurveTo(0,-22*s,34*s,0);c.quadraticCurveTo(0,22*s,-34*s,0);c.fill();line(c,-34*s,0,28*s,0,1.5,'rgba(30,90,40,.3)');c.restore();break}
  case 3:{const col=['rgba(232,71,139,.3)','rgba(255,255,255,.55)','rgba(90,190,200,.35)','rgba(245,165,36,.35)'][Math.floor(p)%4];
   if(s>1.1){line(c,x,y,x,y+34*s,4,'rgba(255,255,255,.7)');dot(c,x,y,16*s,col);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;c.beginPath();for(let a=0;a<12;a+=.4){const r=a*1.2*s;c.lineTo(x+Math.cos(a+time*.5)*r,y+Math.sin(a+time*.5)*r)}c.stroke()}
   else{c.save();c.translate(x,y);c.rotate(p+time*.3);c.fillStyle=col;c.fillRect(-9*s,-3*s,18*s,6*s);c.restore()}break}
  case 4:{if(d.p<.7){dot(c,x,y,20*s,'rgba(150,120,230,.55)');c.strokeStyle='rgba(255,220,150,.55)';c.lineWidth=3;c.beginPath();c.ellipse(x,y,32*s,8*s,-.35,0,7);c.stroke()}
   else dot(c,x,y,1+s*1.4,'rgba(255,248,210,'+(.45+.45*Math.sin(time*2+p))+')');break}
 }}
function drawBoard(c,top,bottom){
 if(decoFor!==sim.levels+':'+sim.W)makeDecos();
 const g=c.createLinearGradient(0,0,0,sim.H);
 for(let l=0;l<sim.levels;l++){const col=THEMES[l%THEMES.length].bg;g.addColorStop((l*LH+110)/sim.H,col);g.addColorStop((l*LH+LH-110)/sim.H,col)}
 c.fillStyle=g;c.fillRect(0,top,sim.W,bottom-top);
 // far things drift more slowly than the run, so the background keeps moving
 const mid=(top+bottom)/2;
 for(const d of decos){const y=d.y+(mid-d.y)*d.far;if(y>top-80&&y<bottom+80)deco(c,d,y,sim.time)}
 for(let y=Math.floor(top/28)*28+20;y<bottom;y+=28)for(let x=18;x<sim.FIELD;x+=28)dot(c,x,y,2,themeAt(y)===4?'rgba(255,255,255,.13)':'rgba(90,60,30,.13)');
 // the lift
 const E=sim.FIELD+2,X=sim.liftX,R2=sim.W-2,end=sim.wide?sim.hole(0):sim.spout.x;
 c.fillStyle='rgba(255,255,255,.3)';c.fillRect(E,top,26,bottom-top);line(c,E,28,E,sim.H,3,'#b98d55');line(c,R2,4,R2,sim.H,3,'#b98d55');line(c,R2,4,end,4,3,'#b98d55');line(c,E,28,end+14,28,3,'#b98d55');
 c.fillStyle='rgba(120,80,30,.4)';const o=(sim.time*60)%40;for(let y=Math.ceil(bottom/40)*40-o;y>Math.max(40,top);y-=40){c.beginPath();c.moveTo(X-6,y+6);c.lineTo(X,y);c.lineTo(X+6,y+6);c.lineTo(X,y+3);c.fill()}
 // signs
 c.textAlign='center';c.textBaseline='middle';c.font='700 13px system-ui,sans-serif';
 for(let l=0;l<sim.levels;l++){const y=l*LH+22;if(y<top-30||y>bottom+30)continue;const t=(l+1)+' · '+THEMES[l%THEMES.length].name,w=c.measureText(t).width+22,x=l?62+w/2:14+w/2;
  c.fillStyle='rgba(255,243,220,.92)';c.beginPath();c.roundRect?c.roundRect(x-w/2,y-12,w,24,12):c.rect(x-w/2,y-12,w,24);c.fill();c.fillStyle='#3a2a1c';c.fillText(t,x,y)}
 // trapdoors
 for(let i=0;i<sim.gates.length;i++){const o2=i*LH,d=sim.gates[i].door;if(o2+HOLD.y1<top-100||o2+HOLD.y0>bottom+40)continue;
  for(const q of gateSegs(o2,true,sim.lanes))beam(c,q,'#b8763a',9);
  const half=(HOLD.x1-HOLD.x0)/2,a=d*1.45;
  for(let n=0;n<sim.lanes;n++)for(const [hx,dir] of [[n*FIELD+HOLD.x0,1],[n*FIELD+HOLD.x1,-1]]){line(c,hx,o2+HOLD.y1,hx+dir*half*Math.cos(a),o2+HOLD.y1+half*Math.sin(a),7,'#e5484d');dot(c,hx,o2+HOLD.y1,4,'#fff6e8')}}
 // floor
 const F=sim.floor;if(bottom>F.y1-10){c.fillStyle='#c99a62';c.beginPath();c.moveTo(0,F.y1);c.lineTo(F.x2,F.y2);c.lineTo(F.x2,sim.H);c.lineTo(0,sim.H);c.fill();line(c,0,F.y1,F.x2,F.y2,6,'#a87440');
  // on the wide run the floor is one long moving belt
  if(F.k==='run'){const L=F.x2-F.x1,n=Math.floor(L/44);for(let i=0;i<n;i++){const t=((i*44+sim.time*120)%L)/L,x=F.x1+L*t,y=F.y1+(F.y2-F.y1)*t;line(c,x-5,y-3,x,y,2,'#ffe3a1')}}}
 // spout
 if(sim.wide){for(let i=0;i<3;i++){const x=sim.hole(i);line(c,x,10,x,32,20,'#2f7de1');dot(c,x,34,6,'#17365f')}return}
 const s=sim.spout;line(c,s.x,4,s.x,s.y-6,22,'#b98d55');line(c,s.x,s.y-10,s.x+s.f*12,s.y+4,20,'#2f7de1');dot(c,s.x+s.f*12,s.y+4,6,'#17365f')}
function render(){
 const {k,dpr}=view;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
 const z=k*cam.z*dpr;ctx.setTransform(z,0,0,z,cv.width/2-cam.x*z,cv.height/2-cam.y*z);
 const half=cv.height/2/z,top=Math.max(0,cam.y-half),bottom=Math.min(sim.H,cam.y+half);
 ctx.save();ctx.beginPath();ctx.rect(0,top,sim.W,bottom-top);ctx.clip();
 drawBoard(ctx,top,bottom);
 for(const p of sim.pieces)if(p.y>top-90&&p.y<bottom+90)drawPiece(ctx,p,sim.time);
 for(const m of sim.marbles)if((!m.lift||m.u>=0)&&m.y>top-20&&m.y<bottom+20)marble(ctx,m);
 if(sel){ctx.setLineDash([6,6]);ctx.strokeStyle=themeAt(sel.y)===4?'#fff':'#17365f';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sel.x,sel.y,sel===sim.spout?24:sel.type==='bumper'?24*sel.s:62*sel.s,0,7);ctx.stroke();ctx.setLineDash([])}
 ctx.restore()}
function resize(){const b=$('stage').getBoundingClientRect(),dpr=Math.min(2.5,window.devicePixelRatio||1);let k,w,h,d=dpr;
 if(sim.wide){k=Math.max(.05,Math.min(b.width/sim.W,b.height/(sim.W*9/16)));w=sim.W*k;h=w*9/16;if(rec)d=1920/w}
 else{k=Math.max(.1,Math.min(b.width/sim.W,b.height/560));w=sim.W*k;h=b.height}
 view={k,dpr:d,w,h,vh:h/k};cv.style.width=w+'px';cv.style.height=h+'px';
 const pw=rec?1920:Math.round(w*d),ph=rec?1080:Math.round(h*d);if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}}

/* camera: follow the gold marble, look closely at it, show the whole tower, or stay where it was put */
const clampY=(y,z)=>{const half=view.vh/2/z;return half*2>=sim.H?sim.H/2:Math.max(half,Math.min(sim.H-half,y))};
function moveCam(gap){
 let tx=sim.W/2,ty=cam.y,tz=1,rate=3;const m=sim.marbles[0];
 if(mode==='follow'){ty=clampY(m.y+view.vh*.08,1)}
 else if(mode==='close'){tz=2;tx=Math.max(sim.W/2/tz,Math.min(sim.W-sim.W/2/tz,m.x));ty=clampY(m.y,tz)}
 else if(mode==='tower'){tz=Math.min(1,view.vh/sim.H);ty=sim.H/2}
 else{ty=clampY(pan===null?cam.y:pan,1);rate=14}
 if(m.lift&&m.u<0&&(mode==='follow'||mode==='close')){ty=cam.y;tx=cam.x}
 const a=1-Math.exp(-gap*rate);cam.x+=(tx-cam.x)*a;cam.y+=(ty-cam.y)*a;cam.z+=(tz-cam.z)*a;
 const lv=Math.max(0,Math.min(sim.levels-1,Math.floor(cam.y/LH)));const t=(lv+1)+'/'+sim.levels;if($('lv').textContent!==t)$('lv').textContent=t;
 $('follow').hidden=mode==='follow'}
function hold_(){ if(mode!=='free'){mode='free';pan=cam.y} }
function goLevel(d){hold_();const lv=Math.max(0,Math.min(sim.levels-1,Math.floor(cam.y/LH)+d));pan=clampY(lv*LH+view.vh/2,1)}

/* loop */
let prev=0,acc=0;
function loop(t){requestAnimationFrame(loop);const real=prev?(t-prev)/1000:0,gap=Math.min(.05,real);prev=t;
 if(!paused&&!document.hidden){acc+=gap*PACES[pace][1];while(acc>=DT){sim.step(DT);acc-=DT}}
 playEvents();moveCam(gap);render();if(rec&&!document.hidden)tick(Math.min(1,real))}

/* editing */
function snapshot(){undo.push(JSON.stringify(sim.dump()));if(undo.length>40)undo.shift();$('undo').disabled=false}
function save(){store.set(KEY,{run:sim.dump(),n:sim.marbles.length,sound,pace})}
function select(p){sel=p;const on=!!p;$('tools').hidden=!on;$('tray').hidden=on;if(on){const sp=p===sim.spout;for(const id of['turnl','turnr','small','big','copy','del'])$(id).hidden=sp;$('selname').textContent=sp?'Start':TYPES[p.type].name}}
function changed(){save()}
function pos(e){const b=cv.getBoundingClientRect(),z=view.k*cam.z;return {x:cam.x+(e.clientX-b.left-b.width/2)/z,y:cam.y+(e.clientY-b.top-b.height/2)/z}}
function segDist(q,s){const dx=s.x2-s.x1,dy=s.y2-s.y1;let t=((q.x-s.x1)*dx+(q.y-s.y1)*dy)/(dx*dx+dy*dy);t=Math.max(0,Math.min(1,t));return Math.hypot(q.x-s.x1-dx*t,q.y-s.y1-dy*t)}
function pick(q){if(!sim.wide&&Math.hypot(q.x-sim.spout.x,q.y-sim.spout.y)<24)return sim.spout;let best=null,bd=22;
 for(let i=sim.pieces.length-1;i>=0;i--){const p=sim.pieces[i],g=geom(p);let d=Math.hypot(q.x-p.x,q.y-p.y);for(const s of g.S)d=Math.min(d,segDist(q,s));for(const c of g.C)d=Math.min(d,Math.hypot(q.x-c.x,q.y-c.y)-c.r);if(d<bd){bd=d;best=p}}return best}
function watching(){return document.body.classList.contains('watch')}
const VIEWS={follow:['close','Close up'],close:['tower','The whole tower'],tower:['follow','Following the gold marble'],free:['follow','Following the gold marble']};
cv.addEventListener('pointerdown',e=>{unlock();if(drag)return;
 if(watching()){peek();return}
 const q=pos(e),p=pick(q);select(p);
 // hold the view still while a finger is down, so nothing slides away from it
 const was=mode;hold_();
 drag=p?{p,dx:p.x-q.x,dy:p.y-q.y,before:JSON.stringify(sim.dump()),was}:{p:null,was,cy:e.clientY,from:cam.y};
 Object.assign(drag,{id:e.pointerId,moved:false,sx:e.clientX,sy:e.clientY});try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<6)return;drag.moved=true;
 const p=drag.p;if(!p){pan=clampY(drag.from-(e.clientY-drag.cy)/(view.k*cam.z),1);return}
 const q=pos(e),sp=p===sim.spout;p.x=Math.max(sp?24:8,Math.min(sp?350:sim.FIELD-8,q.x+drag.dx));p.y=Math.max(30,Math.min(sp?140:sim.H-54,q.y+drag.dy));
 const half=view.vh/2;if(!sp&&q.y>cam.y+half-50)pan=clampY(cam.y+24,1);if(!sp&&q.y<cam.y-half+50)pan=clampY(cam.y-24,1)});
function drop(e){if(!drag||e.pointerId!==drag.id)return;if(drag.p&&drag.moved){undo.push(drag.before);$('undo').disabled=false;changed()}
 // a tap on nothing changes nothing
 if(!drag.p&&!drag.moved)mode=drag.was;drag=null}
cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);
cv.addEventListener('wheel',e=>{e.preventDefault();if(watching())return;hold_();pan=clampY((pan===null?cam.y:pan)+e.deltaY/(view.k),1)},{passive:false});
$('up').onclick=()=>goLevel(-1);$('down').onclick=()=>goLevel(1);
$('follow').onclick=()=>{select(null);mode='follow'};
function edit(fn){if(!sel)return;snapshot();fn(sel);changed()}
$('turnl').onclick=()=>edit(p=>{p.a=((p.a-(p.type==='curve'?45:8))%360+360)%360;if(p.a>180)p.a-=360});
$('turnr').onclick=()=>edit(p=>{p.a=((p.a+(p.type==='curve'?45:8))%360+360)%360;if(p.a>180)p.a-=360});
$('flip').onclick=()=>edit(p=>{p.f=-p.f;if(p!==sim.spout){if(p.type==='ramp'||p.type==='tramp')p.a=-p.a;if(p._)p._.phi=.3*p.f}});
$('small').onclick=()=>edit(p=>p.s=Math.max(.65,p.s-.15));
$('big').onclick=()=>edit(p=>p.s=Math.min(1.6,p.s+.15));
$('copy').onclick=()=>{if(!sel||sim.pieces.length>=100*sim.lanes)return say('The tower is full.');snapshot();const p=newPiece(sel.type,Math.max(20,Math.min(sim.FIELD-22,sel.x+(sel.x<sim.FIELD/2?40:-40))),Math.min(sim.H-60,sel.y+50),{a:sel.a,s:sel.s,f:sel.f});sim.pieces.push(p);select(p);changed()};
$('del').onclick=()=>{if(!sel)return;snapshot();sim.pieces.splice(sim.pieces.indexOf(sel),1);select(null);changed()};
$('done').onclick=()=>select(null);
function freeSpot(){let best=null,bd=-1;const o=Math.max(0,Math.min(sim.levels-1,Math.floor(cam.y/LH)))*LH,mid=Math.max(150,Math.min(480,cam.y-o));for(let y=o+110;y<=o+530;y+=42)for(let x=70;x<=sim.FIELD-70;x+=46){let d=1e9;for(const p of sim.pieces)d=Math.min(d,Math.hypot(p.x-x,p.y-y));d=Math.min(d,90)-Math.abs(y-o-mid)*.12-Math.abs(x-sim.FIELD/2)*.04;if(d>bd){bd=d;best={x,y}}}return best}
function add(type){unlock();if(sim.pieces.length>=100*sim.lanes)return say('The tower is full. Delete a piece first.');hold_();snapshot();const q=freeSpot(),p=newPiece(type,q.x,q.y);const mid=sim.FIELD/2;if(type==='ramp'&&q.x>mid)p.a=-14;if(type!=='ramp'&&q.x>mid&&type!=='curve')p.f=-1;if(type==='curve'&&q.x<mid)p.f=-1;sim.pieces.push(p);select(p);changed()}
for(const type in TYPES){const b=document.createElement('button');b.className='part';b.id='add-'+type;const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');
 const p=newPiece(type,0,0,{s:type==='pegs'||type==='spinner'?1.2:type==='bumper'?1.5:type==='ramp'?.6:type==='curve'?.9:type==='xylo'?.55:type==='belt'||type==='seesaw'?.65:type==='funnel'?.65:type==='tramp'?1:1});geom(p);x.translate(48,48);x.scale(1.15,1.15);drawPiece(x,p,0);
 const t=document.createElement('span');t.textContent=TYPES[type].name;b.append(c,t);b.onclick=()=>add(type);$('tray').append(b)}

/* top bar */
let sayT;function say(s){$('say').textContent=s;$('say').hidden=false;clearTimeout(sayT);sayT=setTimeout(()=>$('say').hidden=true,2600)}
const most=()=>sim.wide?90:60;
function count(n){sim.setCount(Math.max(1,Math.min(most(),n)));$('count').textContent=sim.marbles.length;save()}
let hold;function holdable(id,d){const b=$(id);let t,rep=false;b.addEventListener('pointerdown',()=>{rep=false;clearInterval(t);clearTimeout(hold);hold=setTimeout(()=>{rep=true;t=setInterval(()=>count(sim.marbles.length+d),90)},450)});for(const ev of['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>{clearTimeout(hold);clearInterval(t)});b.onclick=()=>{unlock();if(!rep)count(sim.marbles.length+(Math.abs(sim.marbles.length+d*5)<=most()&&sim.marbles.length>=10?d*5:d))}}
holdable('less',-1);holdable('more',1);
function replace(run){snapshot();sim.load(run);sim.restart();select(null);changed()}
$('surprise').onclick=()=>{unlock();replace(surprise(undefined,sim.levels,sim.wide));mode='follow';say('A new tower! Undo brings back the last one.')};
$('menu').onclick=()=>{$('sheet').hidden=!$('sheet').hidden;slots()};
$('close').onclick=()=>$('sheet').hidden=true;
$('undo').onclick=()=>{const s=undo.pop();if(!s)return;sim.load(JSON.parse(s));select(null);$('undo').disabled=!undo.length;changed()};
$('clear').onclick=()=>{replace({levels:sim.levels,wide:sim.wide,spout:sim.spout,pieces:[]});$('sheet').hidden=true;say('Empty tower. Tap a piece below to add it.')};
$('starter').onclick=()=>{replace(sim.wide?WIDE:STARTER);mode='follow';$('sheet').hidden=true};
$('again').onclick=()=>{sim.restart();mode='follow';$('sheet').hidden=true};
function setSound(v){sound=v;$('snd').textContent='Sound: '+(v?'on':'off');save()}
$('snd').onclick=()=>{unlock();setSound(!sound)};
function setPace(v){pace=Math.max(0,Math.min(PACES.length-1,v));$('pace').textContent=PACES[pace][0];$('slower').disabled=!pace;$('faster').disabled=pace===PACES.length-1;save()}
$('slower').onclick=()=>{unlock();setPace(pace-1)};$('faster').onclick=()=>{unlock();setPace(pace+1)};
let peekT,full=false,lastMouse='';
function peek(){document.body.classList.add('peek');clearTimeout(peekT);peekT=setTimeout(()=>document.body.classList.remove('peek'),3000)}
window.addEventListener('pointermove',e=>{const at=e.screenX+','+e.screenY;if(watching()&&at!==lastMouse)peek();lastMouse=at});
for(const id of['speed','view','build'])$(id).addEventListener('pointerdown',()=>{if(watching())peek()});
function setWatch(on){const b=document.body.classList;b.toggle('watch',on);b.remove('peek');mode='follow';select(null);$('sheet').hidden=true;requestAnimationFrame(resize);
 if(on){say('Move the mouse or tap for the controls.');const el=document.documentElement;if(el.requestFullscreen)el.requestFullscreen().then(()=>{full=true}).catch(()=>{})}
 else{$('say').hidden=true;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});full=false}}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&full&&watching())setWatch(false);requestAnimationFrame(resize)});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&watching()){if(rec)stopRec();else setWatch(false)}});
$('watch').onclick=()=>{unlock();setWatch(true)};$('build').onclick=()=>{if(rec)stopRec();setWatch(false)};
$('view').onclick=()=>{const [m,t]=VIEWS[mode];mode=m;say(t)};

/* the two shapes: tall for a phone, wide (16:9) for a TV */
function setShape(wide,quiet){
 if(sim)save();KEY=BASE+(wide?'-wide':'');store.set(BASE+'-shape',wide?'wide':'tall');
 const saved=store.get(KEY);let next;
 try{next=new Sim(saved&&saved.run||(wide?WIDE:STARTER),saved&&saved.n||(wide?42:14))}catch(e){next=new Sim(wide?WIDE:STARTER,wide?42:14)}
 sim=next;window.__sim=sim;undo=[];$('undo').disabled=true;select(null);$('count').textContent=sim.marbles.length;
 cam={x:sim.W/2,y:300,z:1};mode='follow';$('shape').textContent=sim.wide?'Switch to tall (phone)':'Switch to wide (TV)';resize();save();
 if(!quiet)say(sim.wide?'Wide screen for TV. Your tall run is kept.':'Tall screen for a phone. Your wide run is kept.')}
$('shape').onclick=()=>{$('sheet').hidden=true;setShape(!sim.wide)};

/* recording: the board itself, at 1920 x 1080, with no buttons or cursor in it */
const MIMES=['video/mp4;codecs=avc1.640028','video/mp4;codecs=avc1.42E028','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'];
const canRec=!!(window.MediaRecorder&&cv.captureStream);
let video=null,downloads=null;
if(window.claude&&window.claude.use)window.claude.use('downloads').then(d=>downloads=d).catch(()=>{});
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function startRec(mins){
 $('out').hidden=true;$('sheet').hidden=true;if(!sim.wide)setShape(true,true);video=null;
 const type=MIMES.find(t=>MediaRecorder.isTypeSupported(t));
 rec={left:mins*60,done:0,chunks:[],type:type||''};document.body.classList.add('rec','watch');document.body.classList.remove('peek');mode='follow';select(null);
 sim.restart();cam={x:sim.W/2,y:300,z:1};resize();render();
 try{const stream=cv.captureStream(60);rec.mr=new MediaRecorder(stream,Object.assign({videoBitsPerSecond:12e6},type?{mimeType:type}:{}));
  const r=rec;r.mr.ondataavailable=e=>{if(e.data.size)r.chunks.push(e.data)};
  r.mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());const mime=r.mr.mimeType||r.type||'video/webm';video={blob:new Blob(r.chunks,{type:mime}),ext:/mp4/.test(mime)?'mp4':'webm',secs:r.done};showOut()};
  r.mr.start(1000)}catch(e){endRec();say("This browser couldn't start recording. Record the screen instead.")}
 $('recbar').hidden=!rec;tick(0)}
function tick(gap){if(!rec)return;rec.done+=gap;$('rectime').textContent='● '+clock(rec.done)+' of '+clock(rec.left);if(rec.done>=rec.left)stopRec()}
function endRec(){rec=null;document.body.classList.remove('rec','watch','peek');$('recbar').hidden=true;requestAnimationFrame(resize)}
function stopRec(){if(!rec)return;const mr=rec.mr;endRec();if(mr&&mr.state!=='inactive')mr.stop()}
function showOut(){$('outtext').textContent='Your video is ready: '+clock(video.secs)+', '+Math.max(1,Math.round(video.blob.size/1e6))+' MB, no sound.';$('outsave').disabled=false;$('out').hidden=false}
$('stoprec').onclick=stopRec;
$('outclose').onclick=()=>{$('out').hidden=true;video=null};
$('outsave').onclick=async()=>{if(!video)return;const name='marble-run.'+video.ext;
 if(downloads){try{await downloads.save({filename:name,data:video.blob});$('outtext').textContent='Saved as '+name+'.'}catch(e){$('outtext').textContent=e&&e.code==='declined'?'Not saved. Press Save video to try again.':"This view couldn't save it ("+(e&&e.code||'error')+'). Try opening the page in Chrome, or record the screen instead.'}}
 else if(!window.claude){const a=document.createElement('a');a.href=URL.createObjectURL(video.blob);a.download=name;a.click()}
 else $('outtext').textContent="This view can't save files. Open the page in Chrome on your PC, or record the screen instead."};
document.addEventListener('visibilitychange',()=>{if(!rec||!rec.mr)return;try{if(document.hidden)rec.mr.pause();else rec.mr.resume()}catch(e){}});
if(!canRec)$('recrow').hidden=true;
for(const m of[1,3,5])$('rec'+m).onclick=()=>{unlock();startRec(m)};

function levels(d){const n=sim.levels+d;if(n<1||n>MAXLV)return say(d>0?'Eight levels is the most.':'One level is the least.');const run=sim.dump();
 if(d>0){let a=Date.now()%100000+1;run.pieces.push(...makeLevel(sim.levels,seeded(a),sim.wide))}else run.pieces=run.pieces.filter(p=>p.y<n*LH);
 run.levels=n;replace(run);hold_();pan=clampY((d>0?n-1:n)*LH,1);say(n+(n>1?' levels':' level'))}
$('addlv').onclick=()=>levels(1);$('remlv').onclick=()=>levels(-1);
function slots(){for(let i=1;i<=3;i++){const has=store.get(KEY+'-slot'+i);$('load'+i).disabled=!has;$('name'+i).textContent='Run '+i+(has?' ('+(has.levels||5)+' levels)':' (empty)')}}
for(let i=1;i<=3;i++){$('save'+i).onclick=()=>{if(store.set(KEY+'-slot'+i,sim.dump()))say('Saved as Run '+i+'.');else say("This browser couldn't save it.");slots()};
 $('load'+i).onclick=()=>{const r=store.get(KEY+'-slot'+i);if(r){replace(r);$('sheet').hidden=true}}}

function start(data){
 const hotted=data&&data.run?data:null;
 // a TV or computer screen starts wide, a phone starts tall, and the last choice is remembered
 const pref=store.get(BASE+'-shape'),wide=hotted?!!hotted.run.wide:pref?pref==='wide':window.innerWidth>window.innerHeight*1.15;
 KEY=BASE+(wide?'-wide':'');const saved=hotted||store.get(KEY),first=store.get(BASE),prefs=saved||first;
 try{sim=new Sim(saved&&saved.run||(wide?WIDE:STARTER),saved&&saved.n||(wide?42:14))}catch(e){sim=new Sim(wide?WIDE:STARTER,wide?42:14)}
 cam.x=sim.W/2;$('count').textContent=sim.marbles.length;$('shape').textContent=sim.wide?'Switch to tall (phone)':'Switch to wide (TV)';
 if(prefs&&Number.isInteger(prefs.pace))pace=prefs.pace;const snd=prefs?prefs.sound!==false:true;sound=snd;setPace(pace);setSound(snd);
 resize();new ResizeObserver(resize).observe($('stage'));requestAnimationFrame(loop);
 window.__sim=sim;window.__cam=()=>({mode,y:cam.y,z:cam.z,vh:view.vh});window.__video=()=>video}
if(hot&&hot.snapshot)hot.snapshot(()=>({run:sim.dump(),n:sim.marbles.length,sound,pace}));
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data||{});
})();
