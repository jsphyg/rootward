// Marble physics. Runs in the browser and in node (for tests).
const W=400,LH=700,MAXLV=8,FIELD=372,R=7.5,G=800,DT=1/480;
const TYPES={
 ramp:{name:'Ramp',a:14},curve:{name:'Curve',a:0},pegs:{name:'Pegs',a:0},bumper:{name:'Bumper',a:0},
 spinner:{name:'Spinner',a:0},seesaw:{name:'Seesaw',a:0},bucket:{name:'Tip cup',a:0},funnel:{name:'Funnel',a:0},
 tramp:{name:'Bouncer',a:0},xylo:{name:'Chimes',a:0},belt:{name:'Belt',a:0}
};
const NOTES=[523,587,659,784,880,1047,1175,1319];
function newPiece(type,x,y,o){return Object.assign({type,x,y,a:TYPES[type]?TYPES[type].a:0,s:1,f:1},o||{})}
function rt(p){ // runtime state, never saved
 if(!p._)Object.defineProperty(p,'_',{value:{phi:0.3*p.f,w:0,th:0,dth:0,mode:0,t:0,held:0,wait:0,spin:0,glow:{}},writable:true});
 return p._}
function rot(p,x,y){const c=Math.cos(p.a*Math.PI/180),s=Math.sin(p.a*Math.PI/180);return [p.x+x*c-y*s,p.y+x*s+y*c]}
// geometry: segments {x1,y1,x2,y2,e,k,i} and circles {x,y,r,e,k,i}
function geom(p){
 const S=[],C=[],s=p.s,f=p.f,st=rt(p);
 const seg=(x1,y1,x2,y2,e,k,i)=>{const A=rot(p,x1,y1),B=rot(p,x2,y2);S.push({x1:A[0],y1:A[1],x2:B[0],y2:B[1],e:e,k:k||'wood',i:i||0})};
 const cir=(x,y,r,e,k,i)=>{const A=rot(p,x,y);C.push({x:A[0],y:A[1],r,e,k,i:i||0})};
 switch(p.type){
  case'ramp':{const L=60*s;seg(-L*f,-0,L*f,0,.3);break}
  case'curve':{const rr=55*s,n=9;let q=null;for(let i=0;i<=n;i++){const t=i/n*Math.PI/2;const v=[f*(rr*Math.cos(t)-rr*.6),rr*Math.sin(t)-rr*.6];if(q)seg(q[0],q[1],v[0],v[1],.2);q=v}break}
  case'pegs':{const d=27*s;let i=0;for(let r=0;r<3;r++){const n=r%2?2:3;for(let c=0;c<n;c++)cir((c-(n-1)/2)*d,(r-1)*d*.85,4,.55,'peg',i++)}break}
  case'bumper':cir(0,0,15*s,.8,'bumper');break;
  case'spinner':{const L=31*s;for(let i=0;i<2;i++){const t=st.spin+i*Math.PI/2,c=Math.cos(t)*L,d=Math.sin(t)*L;seg(-c,-d,c,d,.35,'spin',i)}break}
  case'seesaw':{const L=55*s,c=Math.cos(st.phi)*L,d=Math.sin(st.phi)*L;seg(-c,-d,c,d,.15,'saw');break}
  case'bucket':{const w=30*s,h=34*s,c=Math.cos(st.th),d=Math.sin(st.th);
   const t=(x,y)=>[x*c-y*d,x*d+y*c];const pts=[t(-w,-h*.55),t(-w*.6,h*.45),t(w*.6,h*.45),t(w,-h*.55)];
   for(let i=0;i<3;i++)seg(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],.15,'cup',i);break}
  case'funnel':{const w=58*s,g=12,h=36*s;seg(-w,-h/2,-g,h/2,.25);seg(w,-h/2,g,h/2,.25);break}
  case'tramp':{const L=32*s;seg(-L,0,L,0,.9,'tramp');break}
  case'xylo':{for(let i=0;i<5;i++){const x=f*(i-2)*23*s,y=(i-2)*13*s;seg(x-f*9*s,y-2.5*s,x+f*9*s,y+2.5*s,.55,'xylo',i)}break}
  case'belt':{const L=55*s;seg(-L,0,L,0,.1,'belt');break}
 }
 return {S,C}}
// a wide (TV) run is three of the tall playfields side by side, sharing one lift
const lanesOf=wide=>wide?3:1;
// geometry is only rebuilt for pieces that move
const MOVES={spinner:1,seesaw:1,bucket:1};
function cached(p){const key=p.x+','+p.y+','+p.a+','+p.s+','+p.f;const st=rt(p);if(MOVES[p.type])return geom(p);if(st.key!==key){st.key=key;st.g=geom(p)}return st.g}
// the bottom of every level but the last: a funnel with a trapdoor that lets the marbles go together
const HOLD={y0:585,y1:668,x0:150,x1:222};
function gateSegs(o,open,lanes){const S=[];for(let i=0;i<(lanes||1);i++){const x=i*FIELD;
  S.push({x1:x+(i?0:-4),y1:o+HOLD.y0,x2:x+HOLD.x0,y2:o+HOLD.y1,e:.15,k:'wood'},{x1:x+FIELD+(i===(lanes||1)-1?4:0),y1:o+HOLD.y0,x2:x+HOLD.x1,y2:o+HOLD.y1,e:.15,k:'wood'});
  if(!open)S.push({x1:x+HOLD.x0,y1:o+HOLD.y1,x2:x+HOLD.x1,y2:o+HOLD.y1,e:.1,k:'wood'})}return S}
class Sim{
 constructor(run,n,rnd){this.rnd=rnd||Math.random;this.time=0;this.marbles=[];this.events=[];this.lastOut=-1;this.rescues=0;this.laps=0;this.drops=0;this.load(run);this.setCount(n||12);this.lineUp()}
 // start at the top, queued behind the spout, so the show begins at once
 lineUp(){const len=this.wide?this.H-32+this.liftX-this.FIELD/6:this.liftLen();this.marbles.forEach((m,i)=>{m.u=Math.max(-1,len-i*19);if(m.u>=0){const q=this.liftPos(m.u);m.x=q[0];m.y=q[1]}})}
 load(run){run=upgrade(run);this.levels=Math.max(1,Math.min(MAXLV,run.levels|0));this.H=this.levels*LH;this.wide=!!run.wide;this.lanes=lanesOf(this.wide);this.FIELD=FIELD*this.lanes;this.W=this.FIELD+28;this.liftX=this.FIELD+14;
  this.floor=this.wide?{x1:-4,y1:this.H-62,x2:this.FIELD-36,y2:this.H-10,e:.2,k:'run'}:{x1:-4,y1:this.H-44,x2:336,y2:this.H-10,e:.2,k:'wood'};this.gates=[];for(let i=0;i<this.levels-1;i++)this.gates.push({open:false,t:0,first:0,door:0});this.spout=Object.assign({x:330,y:45,f:-1},run.spout);this.pieces=run.pieces.filter(p=>TYPES[p.type]).map(p=>newPiece(p.type,p.x,p.y,{a:p.a,s:p.s,f:p.f}))}
 dump(){return {levels:this.levels,wide:this.wide,spout:Object.assign({},this.spout),pieces:this.pieces.map(p=>({type:p.type,x:Math.round(p.x),y:Math.round(p.y),a:p.a,s:+p.s.toFixed(2),f:p.f}))}}
 setCount(n){const M=this.marbles;while(M.length<n){const k=M.length;M.push({x:this.liftX,y:this.H+20,vx:0,vy:0,lift:true,u:-1,n:k,ang:0,sx:0,sy:0,still:0,strikes:0,cup:false})}M.length=n}
 restart(){const n=this.marbles.length;this.marbles=[];for(const g of this.gates)Object.assign(g,{open:false,first:0,t:0,door:0});this.setCount(n);this.lineUp();this.lastOut=-1;for(const p of this.pieces){Object.assign(rt(p),{phi:.3*p.f,w:0,th:0,dth:0,mode:0,held:0,wait:0})}}
 // lift: up the right-hand tube, along the top, out of the spout
 // where a wide run's marbles drop off the top rail
 hole(n){return (n%3+.5)*FIELD}
 liftPos(u){const up=this.H-16,top=16,X=this.liftX;const L1=up-top,end=this.wide?this.hole(0):this.spout.x,L2=X-end,L3=this.wide?0:Math.max(0,this.spout.y-top);
  if(u<L1)return [X,up-u];if(u<L1+L2)return [X-(u-L1),top];return [end,top+Math.min(L3,u-L1-L2)]}
 liftLen(n){if(this.wide)return this.H-32+this.liftX-this.hole(n||0);return this.H-32+this.liftX-this.spout.x+Math.max(0,this.spout.y-16)}
 toLift(m){m.lift=true;m.u=-1;m.vx=m.vy=0;m.x=this.liftX;m.y=this.H+20;m.cup=false}
 step(dt){ // one fixed step
  const M=this.marbles;this.time+=dt;
  const gs=[];
  for(const p of this.pieces){const st=rt(p);
   if(p.type==='spinner')st.spin+=2.1*p.f*dt;
   if(p.type==='seesaw'){st.w+=((st.phi>0?1:-1)*2.2-st.w*1.6)*dt;st.phi+=st.w*dt;if(st.phi>.36){st.phi=.36;st.w=Math.min(0,-st.w*.2)}if(st.phi<-.36){st.phi=-.36;st.w=Math.max(0,-st.w*.2)}}
   if(p.type==='bucket')this.bucket(p,st,dt);
   const g=cached(p);gs.push({p,st,S:g.S,C:g.C,r:(p.type==='xylo'?75:70)*p.s})}
  const floors=[];for(let i=0;i<this.gates.length;i++){this.gate(i,dt);floors.push(gateSegs(i*LH,this.gates[i].open,this.lanes))}
  // pieces filed by height, so a marble only looks at its neighbours
  const bins=[];for(const g of gs)for(let b=Math.floor((g.p.y-g.r-R)/200);b<=Math.floor((g.p.y+g.r+R)/200);b++)(bins[b]||(bins[b]=[])).push(g);
  // the lift
  let lead=null;const len=this.liftLen(2)>0&&this.wide?this.liftLen(0):this.liftLen();
  const waiting=M.filter(m=>m.lift).sort((a,b)=>b.u-a.u);
  for(const m of waiting){
   if(m.u<0){if(lead===null||lead>24){m.u=0}else continue}
   let nu=m.u+Math.max(420,len/3)*dt;if(lead!==null)nu=Math.min(nu,lead-19);m.u=Math.max(m.u,nu);
   const mine=this.wide?this.liftLen(m.n):len;
   const q=this.liftPos(Math.min(m.u,mine));m.x=q[0];m.y=q[1];
   if(m.u>=mine&&this.time-this.lastOut>(this.wide?.16:.28)&&!M.some(o=>!o.lift&&Math.hypot(o.x-m.x,o.y-m.y)<R*2.2)){
    m.lift=false;m.out=this.time;m.y=this.wide?45:m.y;m.vx=this.wide?(this.rnd()-.5)*120:this.spout.f*(50+this.rnd()*50);m.vy=20;m.still=0;m.strikes=0;m.sx=m.x;m.sy=m.y;this.lastOut=this.time;continue}
   lead=m.u}
  for(const m of M){if(m.lift)continue;
   m.vy+=G*dt;const sp=Math.hypot(m.vx,m.vy);if(sp>650){m.vx*=650/sp;m.vy*=650/sp}
   m.x+=m.vx*dt;m.y+=m.vy*dt;m.ang+=m.vx*dt/R}
  // marble on marble
  for(let i=0;i<M.length;i++){const a=M[i];if(a.lift)continue;for(let j=i+1;j<M.length;j++){const b=M[j];if(b.lift)continue;
    const dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;if(d2>=4*R*R||d2===0)continue;
    const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,o=(2*R-d)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;
    const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vn<0){const J=-vn*(vn<-40?.94:.5);a.vx-=J*nx;a.vy-=J*ny;b.vx+=J*nx;b.vy+=J*ny;if(vn<-170)this.events.push({k:'click',v:-vn})}}}
  for(const m of M){if(m.lift)continue;
   for(const g of bins[Math.floor(m.y/200)]||[]){const p=g.p;if(Math.abs(m.x-p.x)>g.r+R||Math.abs(m.y-p.y)>g.r+R)continue;
    for(const s of g.S)this.hitSeg(m,s,p,g.st);
    for(const c of g.C)this.hitCircle(m,c,p,g.st)}
   // floor that leads to the lift
   const lv=Math.floor(m.y/LH);if(lv>=0&&lv<floors.length&&m.y>lv*LH+HOLD.y0-R-4)for(const s of floors[lv])this.hitSeg(m,s,null,null);
   this.hitSeg(m,this.floor,null,null);
   if(m.x<R){m.x=R;if(m.vx<0)m.vx*=-.5}
   if(m.x>this.FIELD-R){m.x=this.FIELD-R;if(m.vx>0)m.vx*=-.5}
   if(m.y<R){m.y=R;if(m.vy<0)m.vy*=-.3}
   if(m.y>this.H+R){this.laps++;this.toLift(m);continue}
   // nothing may sit for ever
   const held=this.isHeld(m);if(held){m.still=0;m.sx=m.x;m.sy=m.y;m.out=this.time;continue}
   if(!m.cup&&this.time-m.out>25+12*this.levels){this.rescues++;this.toLift(m);continue}
   if(m.cup){m.still=0;m.sx=m.x;m.sy=m.y}
   else if(Math.hypot(m.x-m.sx,m.y-m.sy)>22){m.still=0;m.strikes=0;m.sx=m.x;m.sy=m.y}
   else if((m.still+=dt)>2.5){m.still=0;if(++m.strikes>2){this.rescues++;this.toLift(m)}else{m.vy-=230;m.vx+=(this.rnd()-.5)*260;for(const p of this.pieces)if(p.type==='seesaw'&&Math.hypot(p.x-m.x,p.y-m.y)<80)p._.phi=-p._.phi*.9}}}
 }
 isHeld(m){const i=Math.floor(m.y/LH),g=this.gates[i];return !!g&&!g.open&&m.y>i*LH+HOLD.y0-90}
 gate(i,dt){const g=this.gates[i],o=i*LH;let held=0,gold=false,goldAbove=false,under=0;
  for(const m of this.marbles){if(m.lift)continue;const y=m.y-o;if(y>HOLD.y0-70&&y<LH){held++;if(m.n===0)gold=true;if(y>HOLD.y1-70)under++}else if(m.n===0&&y>=0&&y<=HOLD.y0-70)goldAbove=true}
  if(!g.open){if(held){if(!g.first)g.first=this.time;const need=Math.max(1,Math.ceil(this.marbles.length*.6));
     if((held>=need&&!goldAbove&&this.time-g.first>.8)||(gold&&this.time-g.first>4)||this.time-g.first>8){g.open=true;g.t=this.time;this.drops++;this.events.push({k:'tip'})}}else g.first=0}
  else if((this.time-g.t>1&&!under)||this.time-g.t>4){g.open=false;g.first=0;
     // never trap a marble inside the doors as they shut
     for(const m of this.marbles){const x=m.x%FIELD;if(!m.lift&&Math.abs(m.y-o-HOLD.y1)<R+3&&x>HOLD.x0-R&&x<HOLD.x1+R)m.y=o+HOLD.y1+R+4}}
  g.door+=((g.open?1:0)-g.door)*Math.min(1,dt*9)}
 bucket(p,st,dt){
  let inside=0;const w=30*p.s,h=34*p.s;
  for(const m of this.marbles){if(m.lift)continue;const inIt=Math.abs(m.x-p.x)<w&&m.y>p.y-h*.8&&m.y<p.y+h*.5;if(inIt&&st.mode===0){inside++;m.cup=p}else if(m.cup===p)m.cup=false}
  const need=Math.min(Math.max(2,Math.round(5*p.s*p.s)),this.marbles.length);
  let target=st.th;
  if(st.mode===0){st.wait=inside?st.wait+dt:0;if(inside>=need||st.wait>6){st.held+=dt;if(st.held>.5){st.mode=1;st.t=0;this.events.push({k:'tip'})}}else st.held=0}
  if(st.mode===1){target=Math.min(2.35,Math.abs(st.th)+3.2*dt)*p.f;if((st.t+=dt)>1.8)st.mode=2}
  if(st.mode===2){target=Math.max(0,Math.abs(st.th)-2.5*dt)*p.f;if(target===0){st.mode=0;st.held=0;st.wait=0}}
  st.dth=(target-st.th)/dt;st.th=target}
 hitSeg(m,s,p,st){
  const dx=s.x2-s.x1,dy=s.y2-s.y1,L=dx*dx+dy*dy;let t=((m.x-s.x1)*dx+(m.y-s.y1)*dy)/L;t=t<0?0:t>1?1:t;
  const cx=s.x1+dx*t,cy=s.y1+dy*t;let nx=m.x-cx,ny=m.y-cy;const d2=nx*nx+ny*ny,min=R+3;if(d2>=min*min||d2===0)return;
  const d=Math.sqrt(d2);nx/=d;ny/=d;m.x=cx+nx*min;m.y=cy+ny*min;
  let sx=0,sy=0,arm=0,I=0;
  if(s.k==='spin'){const w=2.1*p.f;sx=-w*(cy-p.y);sy=w*(cx-p.x)}
  if(s.k==='cup'){sx=-st.dth*(cy-p.y);sy=st.dth*(cx-p.x)}
  if(s.k==='saw'){sx=-st.w*(cy-p.y);sy=st.w*(cx-p.x);const L2=55*p.s;I=5*L2*L2/12;arm=(cx-p.x)*ny-(cy-p.y)*nx}
  const rvx=m.vx-sx,rvy=m.vy-sy,vn=rvx*nx+rvy*ny;if(vn>=0)return;
  let tx=-ny,ty=nx,vt=rvx*tx+rvy*ty;
  let out=-vn>45?-s.e*vn:0;
  if(s.k==='tramp'){out=Math.min(470,Math.max(300,-vn*.95));vt+=(this.rnd()-.5)*90;st.glow[0]=this.time;this.events.push({k:'boing'})}
  if(s.k==='xylo'&&-vn>60){st.glow[s.i]=this.time;this.events.push({k:'note',f:NOTES[s.i]})}
  if(s.k==='belt'||s.k==='run'){const want=s.k==='run'?260:150*p.f,have=vt*tx; // tangent speed along +x
   const ux=dx/Math.sqrt(L),uy=dy/Math.sqrt(L);let va=rvx*ux+rvy*uy;va+=(want-va)*Math.min(1,14*DT);tx=ux;ty=uy;vt=va}
  if(s.k==='saw'){const J=(out-vn)/(1+arm*arm/I);st.w-=J*arm/I;out=vn+J}
  m.vx=sx+out*nx+vt*tx;m.vy=sy+out*ny+vt*ty}
 hitCircle(m,c,p,st){
  let nx=m.x-c.x,ny=m.y-c.y;const d2=nx*nx+ny*ny,min=R+c.r;if(d2>=min*min)return;
  const d=Math.sqrt(d2)||1;nx/=d;ny/=d;if(d2===0)ny=-1;m.x=c.x+nx*min;m.y=c.y+ny*min;
  const vn=m.vx*nx+m.vy*ny;if(vn>=0)return;let out=-c.e*vn;
  if(c.k==='bumper'){out=Math.max(270,out);st.glow[0]=this.time;this.events.push({k:'note',f:NOTES[Math.round(p.x/55)%8]/2})}
  else if(-vn>70){st.glow[c.i]=this.time;this.events.push({k:'tick',f:NOTES[c.i%8]*2})}
  m.vx+=(out-vn)*nx;m.vy+=(out-vn)*ny;
  if(Math.abs(nx)<.04)m.vx+=(this.rnd()-.5)*40}
 advance(sec){let n=Math.round(sec/DT);while(n-->0)this.step(DT)}
}
const THEMES=[
 {name:'Toy workshop',bg:'#f4dfb8',bag:['ramp','pegs','spinner','ramp','seesaw','bumper']},
 {name:'Under the sea',bg:'#9edbe3',bag:['curve','bucket','seesaw','funnel','ramp','pegs']},
 {name:'Jungle',bg:'#b9dc8f',bag:['belt','spinner','ramp','xylo','funnel','seesaw']},
 {name:'Candy land',bg:'#ffc7da',bag:['bumper','tramp','pegs','curve','bucket','bumper']},
 {name:'Night sky',bg:'#2c2b63',bag:['xylo','bumper','spinner','tramp','ramp','pegs']}];
const HALF={ramp:66,curve:36,pegs:32,bumper:18,spinner:32,seesaw:58,bucket:34,funnel:60,tramp:34,xylo:60,belt:56};
// points along a piece, used to leave room for a marble between neighbours
function outline(p){const q={type:p.type,x:p.x,y:p.y,a:p.a,s:p.s,f:p.f},pts=[];
 if(p.type==='spinner'){for(let i=0;i<16;i++)pts.push([p.x+31*p.s*Math.cos(i/16*7),p.y+31*p.s*Math.sin(i/16*7)]);pts.push([p.x,p.y]);return pts}
 const g=geom(q);for(const c of g.C)pts.push([c.x,c.y]);for(const e of g.S)for(let i=0;i<=8;i++)pts.push([e.x1+(e.x2-e.x1)*i/8,e.y1+(e.y2-e.y1)*i/8]);return pts}
const clear=(a,b)=>a.every(u=>b.every(v=>Math.hypot(u[0]-v[0],u[1]-v[1])>27));
function makeLevel(level,rnd,wide){
 if(wide){const all=[];for(let i=0;i<3;i++)all.push(...makeLevel(level,rnd).map(p=>(p.x+=i*FIELD,p)));return all}
 const pick=()=>{if(!deck.length)deck=bag.slice().sort(()=>rnd()-.5);return deck.pop()},between=(a,b)=>a+rnd()*(b-a);
 const bag=THEMES[level%THEMES.length].bag;let deck=[],cups=0;const out=[],placed=[];
 for(let row=0;row<5;row++){const y=level*LH+(level?100:125)+row*92;
  // the first row under a trapdoor sits in the middle, where the marbles fall
  const lanes=level&&row===0?[[150,222]]:row%2?[[55,150],[225,318]]:[[65,165],[240,325]];
  for(const lane of lanes){for(let tries=0;tries<12;tries++){let t=pick();if(level&&row===0)t=['pegs','spinner','bumper','seesaw'][Math.floor(rnd()*4)];if(t==='bucket'&&cups>0)t='ramp';
   const half=HALF[t],x=Math.max(half+20,Math.min(FIELD-half-20,between(lane[0],lane[1]))),f=rnd()<.5?-1:1,s=between(.85,1.1);let a=0;
   if(t==='ramp')a=Math.round((x<186?1:-1)*between(10,24));
   if(t==='tramp')a=Math.round((x<186?1:-1)*between(8,18));
   if(t==='belt')a=Math.round((x<186?1:-1)*between(3,9));
   const p={type:t,x:Math.round(x),y:Math.round(y+between(-12,12)),a,s:+s.toFixed(2),f};
   if(t==='ramp')p.f=1;
   if(t==='belt'||t==='xylo'||t==='bucket')p.f=x<186?1:-1;
   if(t==='curve')p.f=x<186?-1:1;
   const o=outline(p);if(o.some(q=>q[0]<22||q[0]>FIELD-22)&&tries<11)continue;
   if(!placed.every(b=>clear(o,b)))continue;
   if(t==='bucket')cups++;placed.push(o);out.push(p);break}}}
 return out}
const seeded=n=>{let s=n%2147483646+1;return()=>(s=(s*16807)%2147483647)/2147483647};
const SEEDS=[11,22,33,44,55];
function tower(levels,wide){const pieces=[];for(let i=0;i<levels;i++)pieces.push(...makeLevel(i,seeded(SEEDS[i%5]*7919+i+(wide?503:0)),wide));return {levels,wide:!!wide,spout:{x:330,y:48,f:-1},pieces}}
const STARTER=tower(5),WIDE=tower(5,true);
// runs saved before there were levels keep their pieces on top, with four new levels below
function upgrade(run){if(run.levels)return run;const t=tower(5);
 if(!run.pieces.length||run.pieces.length===13&&run.pieces[0].type==='ramp'&&run.pieces[0].x===262)return t;
 return {levels:5,spout:run.spout,pieces:run.pieces.concat(t.pieces.filter(p=>p.y>=LH))}}
function surprise(rnd,levels,wide){rnd=rnd||Math.random;levels=levels||5;const pieces=[];for(let i=0;i<levels;i++)pieces.push(...makeLevel(i,rnd,wide));
 return {levels,wide:!!wide,spout:{x:Math.round(70+rnd()*260),y:46,f:rnd()<.5?-1:1},pieces}}
if(typeof module!=='undefined')module.exports={Sim,STARTER,WIDE,SEEDS,tower,surprise,newPiece,geom,TYPES,THEMES,DT,W,LH,FIELD,R};
