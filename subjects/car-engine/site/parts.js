/* The engine, part by part. One unit is one centimetre; x runs along the crankshaft (front is -), y across it (intake side is +), z is up.
   The solid shapes were modelled ahead of time and sit packed in model.js; anything that bends or repeats (chain, belt, springs, gas) is made here. */
import * as T from 'three';
import {mat,quiet} from './engine.js';
import {META,DATA} from './model.js';
const PI=Math.PI,TAU=PI*2,D2R=PI/180,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

/* ---------- the numbers that make it an engine ---------- */
export const CX=[-14.4,-4.8,4.8,14.4],THROW=4.3,ROD=14.5,TILT=18*D2R,VX=2.05,OFF=[0,540,180,360];           // firing order 1-3-4-2
export const SEAT=[2,22.9],CAM=[SEAT[0]+12.8*Math.sin(TILT),SEAT[1]+12.8*Math.cos(TILT)],PINA=[0,PI,PI,0],PX=CX[0]-VX;
const LIFT=.9,WL=70*D2R,lift=t=>Math.abs(t)<WL?LIFT*(1-(t/WL)**2)**2:0;
/* how far a valve is open when its cylinder is p degrees into the cycle (0 is the start of the power stroke) */
export const valveLift=(p,peak)=>lift(((((p-peak)/2+180)%360+360)%360-180)*D2R);
export const pinZ=a=>THROW*Math.cos(a)+Math.sqrt(ROD*ROD-(THROW*Math.sin(a))**2);

/* ---------- materials ---------- */
const MATS={cast:{c:[.70,.71,.73],r:.44,fin:'sand',fs:7,fa:.05},castd:{c:[.36,.37,.39],r:.46,fin:'sand',fs:7,fa:.05},deck:{c:[.78,.78,.79],r:.25,an:.6,fin:'linear',fd:[1,0,0],fs:26,fa:.07},deck2:{c:[.5,.5,.5],r:.3},bore:{c:[.7,.7,.71],r:.3},
 iron:{c:[.30,.30,.31],r:.5,fin:'sand',fs:6,fa:.05},hone:{c:[.55,.55,.56],r:.28,an:.6,fin:'circ',fs:16,fa:.10},zinc:{c:[.72,.71,.66],r:.3},steel:{c:[.62,.62,.64],r:.26},polish:{c:[.78,.78,.79],r:.13},forged:{c:[.38,.375,.37],r:.40,fin:'sand',fs:7,fa:.022},
 machined:{c:[.72,.72,.73],r:.24,an:.7,fin:'circ',fs:22,fa:.09},brushed:{c:[.82,.82,.83],r:.28,an:.6,fin:'linear',fd:[0,1,0],fs:24,fa:.08},dark:{c:[.10,.10,.11],r:.38,fin:'sand',fs:6,fa:.02},black:{c:[.022,.022,.025],metal:0,r:.42,fin:'sand',fs:9,fa:.05,env:1.1},rubber:{c:[.02,.02,.021],metal:0,r:.6,fin:'sand',fs:9,fa:.03},
 enamel:{c:[.018,.055,.26],metal:0,r:.42,cc:.9,ccr:.10,fin:'sand',fs:5,fa:.03},bronze:{c:[.72,.47,.20],r:.3},bronzem:{c:[.78,.55,.26],r:.26,an:.6,fin:'circ',fs:22,fa:.08},ceramic:{c:[.82,.81,.78],metal:0,r:.2,cc:.6},gasket:{c:[.10,.10,.10],metal:.3,r:.5,fin:'sand',fs:9,fa:.02},
 heat:{c:[.52,.40,.28],r:.3},piston:{c:[.72,.72,.73],r:.3,an:.5,fin:'circ',fs:18,fa:.07},crown:{c:[.66,.66,.67],r:.3,an:.5,fin:'circ',fs:14,fa:.06},skirt:{c:[.07,.07,.075],metal:.2,r:.48},filter:{c:[.72,.72,.70],metal:0,r:.3,cc:.8},
 section:{c:[.46,.045,.035],metal:0,r:.55},section2:{c:[.30,.02,.015],metal:0,r:.55},nylon:{c:[.50,.30,.09],metal:0,r:.4}};
const AXX=new Set(['crank','crank2','camI','camE','camI2','camE2','caps','camcaps']);
const pool=new Map();
function M(kind,part,o={}){const k=[kind,part,o.axx?1:0,o.mv?1:0].join('|');if(pool.has(k))return pool.get(k);const m=mat({...MATS[kind],axx:o.axx});m.name=part;m.defines.OPAQUE='';if(o.mv)m.defines.MOVES='';pool.set(k,m);return m}
/* see-through liquids and gas: laid over the picture without disturbing its reflections */
function clear(c,op,part){const m=new T.MeshBasicMaterial({color:new T.Color().setRGB(...c),transparent:true,opacity:op});m.onBeforeCompile=sh=>{sh.fragmentShader='layout(location=1) out highp vec4 gM;\n'+sh.fragmentShader.replace(/}\s*$/,'gM=vec4(0.,0.,0.,gl_FragColor.a);}')};
  Object.assign(m,{blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});m.name=part;m.userData.op=op;return m}

/* ---------- unpacking ---------- */
const buf=(()=>{const s=atob(DATA),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer})();
function unpack(m){const[, , , ,nv,ni,w,op,on,oi,x,y,z,sc]=m,q=new Uint16Array(buf,op,nv*3),P=new Float32Array(nv*3),o=[x,y,z];for(let i=0;i<P.length;i++)P[i]=q[i]*sc+o[i%3];
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(buf,on,nv*3),3,true));g.setIndex(new T.BufferAttribute(w===4?new Uint32Array(buf,oi,ni):new Uint16Array(buf,oi,ni),1));return g}

/* ---------- a belt or chain run round a set of wheels. s:1 wraps the wheel anticlockwise, -1 the back of the belt rolls on it ---------- */
export function loop(W){const n=W.length,T_=W.map((A,i)=>{const B=W[(i+1)%n],dx=B.y-A.y,dz=B.z-A.z,k=B.s*B.r-A.s*A.r,d=Math.hypot(dx,dz),l=Math.sqrt(d*d-k*k),a=Math.atan2(dz,dx)-Math.atan2(k,l),u=[Math.cos(a),Math.sin(a)],nn=[-u[1],u[0]];return{p:[A.y-nn[0]*A.s*A.r,A.z-nn[1]*A.s*A.r],u,l}});
  const S=[];let t=0;for(let i=0;i<n;i++){const A=W[i],E=T_[(i+n-1)%n],e=[E.p[0]+E.u[0]*E.l,E.p[1]+E.u[1]*E.l],a0=Math.atan2(e[1]-A.z,e[0]-A.y),a1=Math.atan2(T_[i].p[1]-A.z,T_[i].p[0]-A.y);let d=(a1-a0)*A.s;d=((d%TAU)+TAU)%TAU;S.push({arc:A,a0,d,t,l:d*A.r});t+=d*A.r;S.push({p:T_[i].p,u:T_[i].u,t,l:T_[i].l});t+=T_[i].l}
  const at=s=>{s=((s%t)+t)%t;let q=S[S.length-1];for(const x of S)if(s<x.t+x.l){q=x;break}const k=s-q.t;if(q.arc){const a=q.a0+q.arc.s*k/q.arc.r;return[q.arc.y+q.arc.r*Math.cos(a),q.arc.z+q.arc.r*Math.sin(a),a+q.arc.s*PI/2]}return[q.p[0]+q.u[0]*k,q.p[1]+q.u[1]*k,Math.atan2(q.u[1],q.u[0])]};
  return{L:t,at,S}}
function ribbon(L,x0,x1,th,n=420){const p=[],nn=[],ix=[];for(let i=0;i<=n;i++){const[y,z,a]=L.at(i/n*L.L*.999999),N=[-Math.sin(a),Math.cos(a)];for(const[x,o,nx,no]of[[x0,-th,0,-1],[x1,-th,0,-1],[x1,-th,1,0],[x1,th,1,0],[x1,th,0,1],[x0,th,0,1],[x0,th,-1,0],[x0,-th,-1,0]]){p.push(x,y+N[0]*o,z+N[1]*o);nn.push(nx,N[0]*no,N[1]*no)}}
  for(let i=0;i<n;i++)for(let k=0;k<8;k+=2){const a=i*8+k,b=a+1,c=a+8,d=a+9;ix.push(a,b,c,b,d,c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setIndex(ix);return g}

export const LAYERS=['spark','cover','cams','valves','fuel','intake','head','gasket','piston','wpump','front','tcover','timing','exhaust','filter','fly','block','crank','sump','oil','cool','cut','gas'];
export const ALT=[15.4,8.6],WP=[-4.2,15.5],IDL=[11.6,-1.6];
export function build(){const root=new T.Group(),LY={},N={};LAYERS.forEach(k=>{LY[k]=new T.Group();root.add(LY[k])});
  const MV=new Set(['crank','crank2','camI','camE','camI2','camE2','piston','rod','vI','vE','bk','rt','fly','spk','spc','damper','altp','idler','wpp','wpi','gin','gout']);
  const lib={};for(const m of META){const[layer,node,part,kind]=m,g=unpack(m);const mt=kind==='amber'?clear([.62,.30,.03],.62,part):kind==='amber2'?clear([.85,.40,.02],.9,part):kind==='water'?clear([.03,.25,.72],.5,part):M(kind,part,{axx:AXX.has(node)||part==='pin',mv:MV.has(node)});(lib[node]??={layer,ms:[]}).ms.push([g,mt])}
  const make=(k,p)=>{const g=new T.Group();for(const[a,b]of lib[k].ms){const o=new T.Mesh(a,b);o.castShadow=!b.transparent;o.receiveShadow=!b.transparent;g.add(o)}(p||LY[lib[k].layer]).add(g);return g};
  /* parts that stay where they are */
  for(const k of['caps','block','head','gasket','cover','camcaps','tcover','tarm','sump','sumpcut','oilpool','ghouse','pick','lines','intake','throttle','exhaust','cutb','cuth','cutc','cuts','cutg','cool','water'])make(k);
  N.crank=make('crank');N.crank2=make('crank2');for(const k of['camI','camE','camI2','camE2']){const g=N[k]=make(k);g.position.set(0,k[3]==='I'?CAM[0]:-CAM[0],CAM[1])}
  N.pist=CX.map(x=>{const g=make('piston');g.position.x=x;return g});N.rod=CX.map(x=>{const g=make('rod');g.position.x=x;return g});
  /* parts turning about the long axis, drawn about their own z */
  const spin=(k,x,y,z,p)=>{const h=new T.Group();h.position.set(x,y,z);h.rotation.y=PI/2;(p||LY[lib[k].layer]).add(h);const g=make(k,h);return g};
  N.fly=spin('fly',21.7,0,0);N.spk=spin('spk',-21.8,0,0);N.spI=spin('spc',-21.8,CAM[0],CAM[1]);N.spE=spin('spc',-21.8,-CAM[0],CAM[1]);N.damper=spin('damper',-25.9,0,0);spin('alt',-23.9,...ALT);N.altp=spin('altp',-25.9,...ALT);N.idler=spin('idler',-25.9,...IDL);
  N.wpp=spin('wpp',-25.9,...WP);spin('wpb',-24.0,...WP);N.wpi=spin('wpi',-24.0,...WP);N.gin=spin('gin',-21.95,0,0);N.gout=spin('gout',-21.95,.36,0);
  {const g=make('filter');g.rotation.x=PI/2;g.position.set(-12,-12,.2)}
  {const g=make('plate');g.rotation.y=0;g.rotation.x=0;g.position.set(-22.6,19.3,33.2);g.rotation.z=.9;N.plate=g}
  CX.forEach(x=>{make('coil').position.x=x;make('plug').position.x=x});
  make('rail').position.set(0,13.2,31.2);CX.forEach(x=>{const g=make('inj');const a=[x,8.9,25.9],b=[x,13.2,31.0];g.position.set(x,9.6,26.7);g.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(0,b[1]-a[1],b[2]-a[2]).normalize());g.scale.setScalar(.9)});

  /* valves: each slides in its own tilted frame; the spring is squeezed between the head and the top of the stem */
  class Helix extends T.Curve{getPoint(t,o=new T.Vector3()){const n=5.6,e=t<.1?t*.45:t>.9?1-(1-t)*.45:.045+(t-.1)/.8*.91,a=t*n*TAU;return o.set(.98*Math.cos(a),.98*Math.sin(a),.16+e*3.0)}}
  const hel=new T.TubeGeometry(new Helix(),150,.17,7),spM=M('steel','springs',{mv:1});N.val=[];
  CX.forEach((x,c)=>{for(const d of[-VX,VX])for(const g of[1,-1]){const f=new T.Group();f.position.set(x+d,g*SEAT[0],SEAT[1]);f.rotation.x=-g*TILT;LY.valves.add(f);const m=new T.Group();f.add(m);make(g>0?'vI':'vE',m);make('bk',m);make('rt',m);const s=new T.Mesh(hel,spM);s.castShadow=s.receiveShadow=true;s.position.z=6.15;f.add(s);N.val.push({m,s,c,pk:g>0?470:250})}});

  /* timing chain: pitch worked out so a whole number of links fits, then the sprockets are turned to mesh with it */
  {let p=.8,L,n;const W=q=>[{y:0,z:0,r:21*q/TAU,s:1},{y:CAM[0],z:CAM[1],r:42*q/TAU,s:1},{y:-CAM[0],z:CAM[1],r:42*q/TAU,s:1}];n=2*Math.round(loop(W(p)).L/p/2);for(let i=0;i<60;i++)p+=(loop(W(p)).L/n-p)*.5;L=loop(W(p));
    const ph=(i)=>{const S=L.S[i*2],k=Math.ceil((S.t+S.l*.5)/p)*p-S.t;return S.a0+k/S.arc.r+PI/2};N.ch={L,p,n,r:21*p/TAU,ph:[ph(0),ph(1),ph(2)]};
    const sm=M('steel','chain',{mv:1}),dm=M('dark','chain',{mv:1}),ro=new T.CylinderGeometry(.24,.24,.62,12);ro.rotateZ(PI/2);
    const sh=new T.Shape(),h=p/2;sh.absarc(-h,0,.34,PI*.28,PI*1.72);sh.quadraticCurveTo(0,-.15,h-.1,-.3);sh.absarc(h,0,.34,-PI*.72,PI*.72);sh.quadraticCurveTo(0,.15,-h+.1,.3);
    const pl=(a)=>{const g=new T.ExtrudeGeometry(sh,{depth:.09,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:10,steps:1});/* local x along the run, local y outward, depth across */const m=new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0));g.translate(0,0,-.045);g.applyMatrix4(m);const q=g.clone().translate(a,0,0),w=g.clone().translate(-a,0,0);return mergeTwo(q,w)};
    const inst=(g,m,c)=>{const o=new T.InstancedMesh(g,m,c);o.frustumCulled=false;o.castShadow=o.receiveShadow=true;LY.timing.add(o);return o};N.ch.ro=inst(ro,sm,n);N.ch.a=inst(pl(.27),sm,n/2);N.ch.b=inst(pl(.39),dm,n/2);
    /* guide rails either side of the long runs */
    for(const[i,bow]of[[0,.35],[2,.1]]){const S=L.S[i*2+1],u=S.u,nn=[u[1],-u[0]],a=.1,b=.9,s=new T.Shape(),P=(t,o)=>{const k=a+(b-a)*t,q=o+bow*-.0+ (1-4*(t-.5)**2)*-.0;return[S.p[0]+u[0]*S.l*k+nn[0]*q,S.p[1]+u[1]*S.l*k+nn[1]*q]};const M0=24;for(let j=0;j<=M0;j++){const q=P(j/M0,.33+.35*(2*j/M0-1)**8);j?s.lineTo(...q):s.moveTo(...q)}for(let j=M0;j>=0;j--)s.lineTo(...P(j/M0,.72+.3*(2*j/M0-1)**8+(i?0:.35*(1-(2*j/M0-1)**2))));
      const g=new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:false});g.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));g.translate(-22.25,0,0);const o=new T.Mesh(g,M('nylon','guides'));o.castShadow=o.receiveShadow=true;LY.timing.add(o)}}

  /* accessory belt */
  {const L=loop([{y:0,z:0,r:6.55,s:1},{y:IDL[0],z:IDL[1],r:2.6,s:-1},{y:ALT[0],z:ALT[1],r:2.5,s:1},{y:WP[0],z:WP[1],r:4.4,s:1}]);const o=new T.Mesh(ribbon(L,-26.95,-24.85,.14),M('rubber','belt'));o.material.side=T.DoubleSide;o.castShadow=o.receiveShadow=true;LY.front.add(o)}

  /* what is inside cylinder one: a flat slice of gas on the cut face, and specks of mixture that ride with it */
  {const g=new T.BufferGeometry(),n=21;g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*6),3));const ix=[];for(let i=0;i<n-1;i++){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}g.setIndex(ix);const m=clear([.2,.45,.9],.5,'gas');m.side=T.DoubleSide;m.depthWrite=false;const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=3;LY.gas.add(o);
   const b=clear([.1,.3,.8],.95,'gas'),k=new T.InstancedMesh(new T.SphereGeometry(.17,10,8),b,110);k.frustumCulled=false;k.renderOrder=4;LY.gas.add(k);
   const f=new T.Mesh(new T.SphereGeometry(.5,20,14),clear([6,5,2.6],.95,'gas'));f.position.set(PX-.1,0,22.95);f.renderOrder=5;LY.gas.add(f);
   const rnd=i=>{const s=Math.sin(i*91.17+3.1)*43758.55;return s-Math.floor(s)};N.gas={o,k,f,n,bits:Array.from({length:110},(_,i)=>({u:rnd(i)*2-1,v:rnd(i+400),e:rnd(i+800),w:rnd(i+1200)}))}}
  return{root,LY,N}}
function mergeTwo(a,b){a=a.index?a.toNonIndexed():a;b=b.index?b.toNonIndexed():b;const g=new T.BufferGeometry();for(const k of['position','normal']){const x=a.attributes[k].array,y=b.attributes[k].array,z=new Float32Array(x.length+y.length);z.set(x);z.set(y,x.length);g.setAttribute(k,new T.BufferAttribute(z,3))}return g}

/* ---------- everything that moves follows from one number: how far the crankshaft has turned ---------- */
const bz=(p,t)=>{const u=1-t;return[0,1].map(k=>u*u*u*p[0][k]+3*u*u*t*p[1][k]+3*u*t*t*p[2][k]+t*t*t*p[3][k])};
const AXp=(g,s)=>[g*(SEAT[0]+s*Math.sin(TILT)),SEAT[1]+s*Math.cos(TILT)],PORT=g=>[AXp(g,-.4),AXp(g,2.4),[g*5.4,26.9],[g*9.6,25.6]],PI_=PORT(1),PE=PORT(-1);
const m4=new T.Matrix4(),qt=new T.Quaternion(),v3=new T.Vector3(),s3=new T.Vector3(1,1,1),ex=new T.Vector3(1,0,0);
export function pose(N,a){/* a: crank angle in radians */
  const deg=a/D2R;N.crank.rotation.x=N.crank2.rotation.x=a;N.fly.rotation.z=a;N.camI.rotation.x=N.camE.rotation.x=N.camI2.rotation.x=N.camE2.rotation.x=a/2;
  CX.forEach((x,c)=>{const q=a+PINA[c],s=Math.sin(q);N.pist[c].position.z=pinZ(q);N.rod[c].position.set(x,-THROW*s,THROW*Math.cos(q));N.rod[c].rotation.x=Math.asin(-THROW*s/ROD)});
  for(const v of N.val){const l=valveLift(deg-OFF[v.c],v.pk);v.m.position.z=-l;v.s.scale.z=(3.2-l)/3.2}
  const C=N.ch,s0=a*C.r;N.spk.rotation.z=C.ph[0]+a;N.spI.rotation.z=C.ph[1]+a/2;N.spE.rotation.z=C.ph[2]+a/2;
  for(let i=0;i<C.n;i++){const s=i*C.p+s0,p=C.L.at(s);m4.compose(v3.set(-21.8,p[0],p[1]),qt.setFromAxisAngle(ex,p[2]),s3);C.ro.setMatrixAt(i,m4);const q=C.L.at(s+C.p),t=Math.atan2(q[1]-p[1],q[0]-p[0]);m4.compose(v3.set(-21.8,(p[0]+q[0])/2,(p[1]+q[1])/2),qt.setFromAxisAngle(ex,t),s3);(i&1?C.b:C.a).setMatrixAt(i>>1,m4)}
  C.ro.instanceMatrix.needsUpdate=C.a.instanceMatrix.needsUpdate=C.b.instanceMatrix.needsUpdate=true;
  N.damper.rotation.z=a;N.altp.rotation.z=a*6.55/2.5;N.idler.rotation.z=-a*6.55/2.6;N.wpp.rotation.z=N.wpi.rotation.z=a*6.55/4.4;N.gin.rotation.z=a;N.gout.rotation.z=a*6/7;
  gas(N,((deg%720)+720)%720)}
const mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),sm=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
const COL={in:[.10,.34,.85],comp:[.20,.10,.62],fire:[2.4,.75,.06],hot:[.85,.22,.03],out:[.17,.15,.14]};
function gas(N,p){const G=N.gas,crown=pinZ(p*D2R)+3.06,hw=3.75,roof=y=>23.5-Math.abs(y)*Math.tan(TILT)*.98;
  const P=G.o.geometry.attributes.position;for(let i=0;i<G.n;i++){const y=-hw+2*hw*i/(G.n-1);P.setXYZ(i*2,PX+.03,y,crown-.1);P.setXYZ(i*2+1,PX+.03,y,Math.max(crown,roof(y)))}P.needsUpdate=true;
  let c,o;if(p<180){c=mixc(mixc(COL.comp,COL.fire,sm(0,14,p)),COL.hot,sm(40,170,p));o=.86-.28*sm(20,180,p)}else if(p<360){c=mixc(COL.hot,COL.out,sm(180,240,p));o=.58-.1*sm(180,360,p)}else if(p<540){c=mixc(COL.out,COL.in,sm(360,392,p));o=.34}else{c=mixc(COL.in,COL.comp,sm(560,715,p));o=.34+.44*sm(560,720,p)}
  G.o.material.color.setRGB(...c);G.o.material.opacity=o;G.k.material.color.setRGB(...c.map(v=>v*.62));
  G.bits.forEach((b,i)=>{const y=b.u*3.45,rz=Math.max(crown+.12,roof(y)-.25),home=[y,crown+.15+(rz-crown-.15)*b.v];let q=home,s=1;
    if(p>=330&&p<600){/* drawn in through the open inlet valve, one after another */const t=(p-335-b.e*165)/70;if(t<0)q=null;else if(t<1){if(t<.55){const r=bz(PI_,1-t/.55);q=[r[0]+(b.w-.5)*.9,r[1]+(b.u)*.5]}else{const k=(t-.55)/.45,e=k*k*(3-2*k);q=[PI_[0][0]*(1-e)+home[0]*e+(1-e)*(b.w-.5)*2.4,Math.max(crown+.15,(SEAT[1]-.9)*(1-e)+home[1]*e)]}}}
    else if(p>=170&&p<400){const t=(p-175-b.e*88)/66;if(t>=1)q=null;else if(t>0){if(t>.45){const r=bz(PE,(t-.45)/.55);q=[r[0]+(b.w-.5)*.8,r[1]+b.u*.45]}else{const e=(t/.45)**2;q=[home[0]*(1-e)+PE[0][0]*e+e*(b.w-.5)*2,Math.max(crown+.15,home[1]*(1-e)+(SEAT[1]-.7)*e)]}}}
    if(p>=330&&p<400&&q===home)q=null;s=q?1:0;q=q||home;m4.makeScale(s,s,s);m4.setPosition(PX-.12-b.w*.15,q[0],q[1]);G.k.setMatrixAt(i,m4)});G.k.instanceMatrix.needsUpdate=true;
  const f=(p>708?sm(708,718,p):p<26?1-sm(8,26,p):0);G.f.visible=f>.01;G.f.scale.setScalar(.35+f*.75);G.f.material.opacity=f}
