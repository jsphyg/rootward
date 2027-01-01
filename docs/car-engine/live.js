/* The live engine: one model from the first section to the last. Scrolling carries the camera, the lights and every layer from one arrangement to the next. */
import * as T from 'three';
import {Studio,gather,backdropMesh,quiet,Lens,U} from './engine.js';
import {build,pose,LAYERS} from './parts.js';
const TAU=Math.PI*2,D2R=Math.PI/180,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,t)=>a+(b-a)*t,l3=(a,b,t)=>a.map((v,i)=>lp(v,b[i],t)),ss=t=>t*t*(3-2*t);
/* the shots: what is on the bench (L), what the camera looks at (at), from where (az round, el up), how much fits in the picture (H, in cm) */
const ALL=['spark','cover','cams','valves','fuel','intake','head','gasket','piston','wpump','front','tcover','timing','exhaust','filter','fly','block','crank','sump'];
const S={
 whole:{L:ALL,at:[-2.5,1,12],az:-36,el:24,H:80,lens:110,rad:1.4,focus:[-14,-8,16],hero:1},
 layers:{L:ALL,at:[0,0,28],az:-36,el:14,H:164,lens:150,rad:.7,focus:[0,0,20],k:3,ke:22,ka:20,key:2.2,sd:2},
 block:{lit:1,L:['block'],at:[0,0,9.5],az:-32,el:38,H:50,rad:1.1,focus:[0,-4,20]},
 piston:{L:['piston'],at:[-7,0,8.5],az:-50,el:22,H:39,rad:1.1,focus:[-12,-2,12]},
 crank:{L:['crank','fly'],at:[3,0,0],az:-38,el:26,H:50,rad:1.1,focus:[-4,-4,0]},
 head:{f:1,L:['head','valves'],at:[-5,0,25],az:-28,el:52,H:30,rad:1.1,focus:[-8,2,22]},
 valves:{L:['cams','valves'],at:[-11,0,31],az:-52,el:20,H:25,rad:1.1,focus:[-15,-3,32]},
 timing:{L:['timing','cams','crank','valves'],at:[-21,0,18],az:-66,el:12,H:56,rad:1.1,focus:[-21.5,0,20]},
 strokes:{L:['cut','piston','valves','gas'],at:[-14,-1,16],az:-80,el:7,H:65,rad:.7,focus:[-16,0,18]},
 spark:{L:['spark','fuel','valves','piston'],at:[-8,3,28],az:-58,el:20,H:33,rad:1.0,focus:[-12,3,29]},
 intake:{lit:1,L:['intake','fuel','head','valves','cams','gasket','block'],at:[-3,14,27],az:-150,el:26,H:52,rad:1.1,focus:[-6,20,28]},
 exhaust:{lit:1,L:['exhaust','head','valves','cams','gasket','block'],at:[0,-9,16],az:-26,el:20,H:50,rad:1.1,focus:[0,-14,18]},
 oil:{L:['oil','crank','filter','cams'],at:[-1,-1,11],az:-46,el:14,H:60,rad:1.0,focus:[-12,-4,4]},
 cool:{lit:1,L:['cool','wpump','piston','crank'],at:[-3,0,9],az:-34,el:24,H:53,rad:1.0,focus:[-8,0,14]},
 front:{lit:1,L:['front','wpump','tcover','block','head','cover','gasket','sump'],at:[-15,1,13],az:-60,el:14,H:62,rad:1.1,focus:[-25,2,8]},
 end:{L:ALL,at:[0,0,12.5],az:-148,el:26,H:76,lens:110,rad:1.4,focus:[0,14,20],hero:1}};
/* where each layer stands when the engine is pulled apart */
const X={spark:[0,0,62],cover:[0,0,47],cams:[0,0,41],valves:[0,0,36],fuel:[0,26,26],intake:[0,34,18],head:[0,0,24],gasket:[0,0,20],piston:[0,0,16],wpump:[-29,0,3],front:[-38,0,0],tcover:[-24,0,0],timing:[-15,0,0],exhaust:[0,-24,-4],filter:[0,-11,0],fly:[30,0,-2],block:[0,0,0],crank:[0,0,-15],sump:[0,0,-28]};
/* which way a layer leaves when the next picture has no use for it */
const GO={fuel:[0,1,0],intake:[0,1,0],wpump:[-1,0,0],front:[-1,0,0],tcover:[-1,0,0],timing:[-1,0,0],exhaust:[0,-1,0],filter:[0,-1,0],fly:[1,0,0],crank:[0,0,-1],sump:[0,0,-1],oil:[0,0,-1],cool:[0,0,-1],cut:[0,0,-1],block:[0,0,-1]};
const ORD={spark:0,cover:.05,front:.05,wpump:.1,cams:.14,tcover:.16,intake:.1,fuel:.14,exhaust:.1,filter:.12,valves:.2,timing:.24,sump:.16,head:.27,fly:.2,gasket:.31,piston:.34,crank:.3,block:0};
/* words in the text, and the parts they light up */
const KEY={valves:'valI valE',cams:'camI camE',fly:'fly ring',timing:'chain sprockets guides',plugs:'plugs electrode',wpump:'wpump impeller',bottom:'crank caps rod rods bearings',ignition:'coils plugs electrode',fuel:'rail injectors',accessories:'belt alternator damper tensioner wpump impeller',rods:'rods bearings',moving:'piston rings pin rods crank'};
const IMG=1000/1096,LL=LAYERS;

export async function create(cv,names){
const R=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:/shot/.test(location.search),alpha:false,stencil:false});
R.toneMapping=T.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.VSMShadowMap;R.autoClear=false;R.setPixelRatio(1);
/* nearest first, so hidden metal is never shaded; and shadows are only redrawn when something has moved enough to change them */
R.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||a.z-b.z||a.id-b.id);R.shadowMap.autoUpdate=false;
const scene=new T.Scene(),lens=new Lens(R),room=new Studio(R),cam=new T.PerspectiveCamera(10,1,1,2000);cam.up.set(0,0,1);
scene.add(backdropMesh());const {root,LY,N}=build();
const turn=new T.Group();turn.add(root);scene.add(turn);
const key=new T.DirectionalLight('#ffffff',1);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0012;key.shadow.normalBias=.6;key.shadow.radius=9;key.shadow.blurSamples=25;scene.add(key,key.target);
const table=new T.Mesh(new T.PlaneGeometry(900,900),new T.ShadowMaterial({opacity:.3,color:'#1a1a1c'}));table.receiveShadow=true;quiet(table.material);Object.assign(table.material,{blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});scene.add(table);
lens.pF.uniforms.look.value.set(1.2,0,1.1);
const mats=new Set();root.traverse(o=>{if(o.isMesh&&o.material.userData.u)mats.add(o.material)});const dim=new Map([...mats].map(q=>[q,{v:1,to:1,s:0}])),hov={v:0,to:0,s:0};
let hot=null;function light(k){if(k===hot)return;hot=k;const want=k&&new Set((KEY[k]||k).split(' '));for(const q of mats)dim.get(q).to=!want||want.has(q.name)?1:0;hov.to=want?1:0;wake()}
/* everything fades on one critically damped spring: it eases in, keeps its momentum if you change your mind, and all parts arrive together */
const spring=(d,dt)=>{if(d.v===d.to&&!d.s)return false;const w=13,n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;for(let i=0;i<n;i++){d.s+=(w*w*(d.to-d.v)-2*w*d.s)*h;d.v+=d.s*h}if(Math.abs(d.v-d.to)<.002&&Math.abs(d.s)<.02){d.v=d.to;d.s=0}return true};

/* ---------- the arrangements ---------- */
const st={yaw:0,pit:0,zoom:1,tyaw:0,tpit:0,tzoom:1,vy:0,px:0,py:0,tpx:0,tpy:0};
const M={sim:.06,run:true,rate:1,goal:null,ex:0,sp:0};
const gone=(k,u)=>{const x=cl((u-(ORD[k]||0))/.62);return x*x*x*(x*(6*x-15)+10)};
const rv=(x,y,z,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),z];
/* every shot in one common form: the camera sits still in its own frame and the watch turns to face it, so the lights come along */
let prev=null;const SH=names.map(n=>{const c=S[n],f=c.f?1:0,el=c.el*D2R;let bs;
  if(c.hero||c.lit){const r=15.6*D2R;bs=[{p:rv(-85,80,130,r),sx:190,sy:130,e:7.5,f:.72},{p:rv(-110,20,45,r),sx:40,sy:120,e:0,f:.8},{p:rv(150,30,70,r),sx:60,sy:170,e:3.4,f:.7},{p:rv(-10,-170,90,r),sx:190,sy:50,e:1.5,f:.6}]}
  else{const r=19.5*D2R,k=c.k||Math.max(1,c.H/24),ke=(c.ke??c.el-9)*D2R,ka=(c.ka??30)*D2R,sd=c.sd||1,p=(a,b,d)=>rv(a,b,d,r).map(v=>v*k);bs=[{p:p(141*Math.sin(ka)*Math.cos(ke),141*Math.cos(ka)*Math.cos(ke),141*Math.sin(ke)),sx:110*k,sy:80*k,e:c.key??2.6,f:.94},{p:p(-110,20,45),sx:40*k,sy:120*k,e:3.2*sd,f:.8},{p:p(150,30,70),sx:60*k,sy:170*k,e:0,f:.7},{p:p(20,-120,40),sx:150*k,sy:30*k,e:1.4*sd,f:.7}]}
  /* the paper lies just under the lowest point of what rests on it */
  let fl=77;if(n!=='layers'){for(const k in LY){LY[k].visible=c.L.includes(k);LY[k].position.set(0,0,0)}root.rotation.set(f*Math.PI,0,0);root.position.set(0,0,0);root.updateMatrixWorld(true);const bx=new T.Box3();root.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent)bx.expandByObject(o)});fl=-(bx.min.z-(f?-c.at[2]:c.at[2]))+.02}
  /* turn the short way round from the shot before */
  let az=c.az*D2R;if(prev!=null)az-=Math.round((az-prev)/TAU)*TAU;prev=az;
  return{n,f,az,el,H:c.H,L:c.lens||165,rad:c.rad,at:c.at,focus:c.focus,set:new Set(c.L),bs,fl,pool:gather(bs,fl,.192),bg:c.hero?1.02:.86,room:141*(c.hero?1.15:c.k||Math.max(1,c.H/24)),mir:/whole|end|layers/.test(n)?0:1,sh:Math.max(9,c.H*(n==='layers'?.62:.75)),sr:n==='layers'?6:16}});
root.rotation.set(0,0,0);

const clock=()=>pose(N,M.sim*TAU);
/* a layer that isn't in the next arrangement slides out of the picture, the outermost first; one that is needed comes in from where it left */
function travel(A,B,k,H){for(let i=0;i<LL.length;i++){const n=LL[i],g=LY[n],a=A.set.has(n),b=B.set.has(n);g.visible=a||b;if(!g.visible)continue;const d=GO[n]||[0,0,1],x=X[n]||[0,0,0];
  const ea=A.n==='layers'?gone(n,M.ex):0,eb=B.n==='layers'?gone(n,M.ex):0;let e=lp(ea,eb,ss(k)),s=0;
  if(a!==b){const u=a?k:1-k,t=cl(u*1.45-(i/LL.length)*.45);s=t*t*(1.6-.6*t)*(H*1.2+24);e=a?ea:eb;if(t>=.999)g.visible=false}
  g.position.set(x[0]*e+d[0]*s,x[1]*e+d[1]*s,x[2]*e+d[2]*s)}}

/* ---------- drawing ---------- */
let awake=0;/* a tall narrow window steps back so the subject still fits across */
const view=a=>a>IMG?IMG/a:Math.max(1,IMG*.88/a);const wake=()=>{awake=performance.now()};
const v=new T.Vector3(),ax=new T.Vector3(1,0,0),E=new T.Euler(),B0=new T.Quaternion().setFromAxisAngle(ax,-Math.PI/2),Q=new T.Quaternion(),V4=new T.Vector4(0,0,0,0);
let W=1,H=1,q=1,cw=1,ch=1,lit=-1,stale=false,tick=0;const hal=(i,b)=>{let f=1,r=0;while(i){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
/* a new size wipes the canvas, so it waits until the moment there is a new picture to put in it */
function size(w,h){W=w;H=h;stale=true;wake()}
function fitCanvas(){stale=false;const w=W,h=H,px=Math.min(devicePixelRatio||1,2),k=Math.min(px,Math.sqrt(2.4e6*q/(w*h)));cw=Math.round(w*k);const a=Math.round(w*k),b=Math.round(h*k);if(a===cw&&b===ch)return;cw=a;ch=b;R.setSize(cw,ch,false);lens.size(cw,ch)}
function draw(dt,still=false){if(stale)fitCanvas();tick++;const n=SH.length-1,sp=cl(M.sp,0,n),i=Math.min(n-1,Math.floor(sp)),A=SH[i],B=SH[i+1],k=sp-i,e=ss(k);
  const Hh=Math.exp(lp(Math.log(A.H),Math.log(B.H),e))*(1+.22*Math.sin(Math.PI*k)),L=lp(A.L,B.L,e),D=Hh*L/36/st.zoom,el0=lp(A.el,B.el,e),el=cl(el0+st.pit,4*D2R,88*D2R),mid=Math.sin(Math.PI*k),at=l3(A.at,B.at,e);
  clock();travel(A,B,k,Hh);
  root.rotation.x=lp(A.f,B.f,e)*Math.PI;v.set(...at).applyEuler(root.rotation);root.position.copy(v).negate();turn.rotation.z=st.yaw-lp(A.az,B.az,e);turn.updateMatrixWorld(true);
  cam.position.set(0,-Math.cos(el)*D,Math.sin(el)*D);cam.lookAt(0,0,0);cam.near=Math.max(4,D-190);cam.far=D+340;cam.fov=2*Math.atan(18/L*view(W/H))/D2R;cam.aspect=W/H;cam.setViewOffset(W,H,st.px,st.py,W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  /* lights */
  const fl=lp(A.fl,B.fl,e)+mid*30,bs=A.bs.map((a,j)=>{const b=B.bs[j];return{p:l3(a.p,b.p,e),sx:lp(a.sx,b.sx,e),sy:lp(a.sy,b.sy,e),e:lp(a.e,b.e,e),f:lp(a.f,b.f,e)}});
  if(Math.abs(sp-lit)>1e-4&&(tick&1||M.sp===goal||Math.abs(sp-lit)>.05)){scene.environment=room.light(bs,l3(A.pool,B.pool,e),fl,lp(A.sr,B.sr,e));lit=sp}
  E.setFromQuaternion(Q.setFromAxisAngle(ax,el0-el).premultiply(B0));scene.environmentRotation.set(-E.x,-E.y,-E.z);
  v.set(...bs[0].p).normalize();if(v.z<.5)v.z=.5;key.position.copy(v.normalize()).multiplyScalar(200);const r=lp(A.sh,B.sh,e)*1.35,sc=key.shadow.camera;sc.left=sc.bottom=-r;sc.right=sc.top=r;sc.near=10;sc.far=420;sc.updateProjectionMatrix();key.intensity=.35;key.shadow.intensity=1-.9*cl(mid*2.2);
  const contact=cl(1-mid*2.4);table.position.z=-lp(A.fl,B.fl,k<.5?0:1);table.visible=contact>.01;table.material.opacity=.16*contact;
  const bg=lp(A.bg,B.bg,e);U.uBgA.value.setRGB(bg,bg*.997,bg*.98);U.uBgB.value.setRGB(bg*.97,bg*.97,bg*.955);U.uRoom.value.set(lp(A.room,B.room,e),fl);
  for(const[q,d]of dim)if(spring(d,dt))q.userData.u.uDim.value=cl(d.v);spring(hov,dt);
  v.set(...l3(A.focus,B.focus,e));root.localToWorld(v);const fz=Math.max(5,-v.applyMatrix4(cam.matrixWorldInverse).z),pxmm=ch/(2*Math.tan(cam.fov*D2R/2)),ap=lp(A.rad,B.rad,e)*pxmm/fz*Math.pow(st.zoom,.35)*(1-mid*.5);
  /* the mat under everything */
  {const F=lens.pF.uniforms,wpp=2*D*Math.tan(cam.fov*D2R/2)/H,lv=Math.log2(wpp*9.5),top=Math.ceil(lv);F.ivp.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);F.mat_.value.set(-lp(A.fl,B.fl,e),2**top,ss(cl(top-lv)),1-.55*cl(hov.v));const c=Math.cos(turn.rotation.z-st.yaw),s=Math.sin(turn.rotation.z-st.yaw),y=root.rotation.x>1.57?-at[1]:at[1];F.slide.value.set(at[0]*c-y*s,at[0]*s+y*c)}
  R.shadowMap.needsUpdate=!still||tick%3===0;
  if(still){const i=lens.n%16+1;cam.setViewOffset(W,H,st.px+(hal(i,2)-.5)*W/cw,st.py+(hal(i,3)-.5)*H/ch,W,H);cam.updateProjectionMatrix()}
  lens.render(scene,cam,{still,run:M.run,hov:cl(hov.v),mir:lp(A.mir,B.mir,e),rad:2.6*cl(Hh/22,1,2.4),foc:fz,ap:ap*1000/ch,ex:1.2,tm:0,light:1,side:V4});if(still){cam.setViewOffset(W,H,st.px,st.py,W,H);cam.updateProjectionMatrix()}}
let px=0,last=0,shown=0,raf=0,on=false,acc=0,cnt=0,cb=null,goal=0;
/* where the browser can time the graphics card, use the spare time for a sharper picture; otherwise only step down when frames run late */
const gl=R.getContext(),tq=gl.getExtension('EXT_disjoint_timer_query_webgl2');let tqs=null,gpu=[],hold=0;
function timed(f){if(!tq||tqs||hold-->0)return f();const Q=gl.createQuery();gl.beginQuery(tq.TIME_ELAPSED_EXT,Q);f();gl.endQuery(tq.TIME_ELAPSED_EXT);tqs=Q}
function poll(){if(!tqs)return;if(!gl.getQueryParameter(tqs,gl.QUERY_RESULT_AVAILABLE))return;const bad=gl.getParameter(tq.GPU_DISJOINT_EXT),ms=gl.getQueryParameter(tqs,gl.QUERY_RESULT)/1e6;gl.deleteQuery(tqs);tqs=null;hold=5;if(bad||!ms)return;gpu.push(ms);if(gpu.length<14)return;const m=gpu.sort((a,b)=>a-b)[9];gpu=[];if(m>10.5&&q>.28){q=Math.max(.28,q*Math.max(.6,8/m));size(W,H)}else if(m<4.6&&q<1.7&&st.held!==true&&M.sp===goal){q=Math.min(1.7,q*1.25);size(W,H)}}
function loop(t){if(!on){raf=0;return}raf=requestAnimationFrame(loop);const raw=Math.max(0,t-last),dt=Math.min(.05,raw/1000);last=t;
  /* the scroll position leads and the watch follows on a short lead; whatever turn you gave it unwinds as you travel on */
  const was=M.sp;M.sp+=(goal-M.sp)*(1-Math.exp(-dt*8));if(Math.abs(goal-M.sp)<.0003)M.sp=goal;const go=Math.abs(M.sp-was);if(go){const u=Math.exp(-go*5);st.tyaw=Math.round(st.tyaw/TAU)*TAU*(1-u)+st.tyaw*u;st.tpit*=u;st.tpx*=u;st.tpy*=u;st.tzoom=1+(st.tzoom-1)*u;if(go>.002)st.vy=0}
  const k=1-Math.exp(-dt*14);if(!st.held){st.tyaw+=st.vy*dt;st.vy*=Math.exp(-dt*3.2);if(Math.abs(st.vy)<.002)st.vy=0}
  let mv=go;for(const[a,b]of[['yaw','tyaw'],['pit','tpit'],['zoom','tzoom'],['px','tpx'],['py','tpy']]){const d=st[b]-st[a];mv+=Math.abs(d);st[a]+=d*k}
  if(M.goal!=null){const d=M.goal-M.sim;M.sim+=Math.min(d,Math.max(dt*.06,dt*Math.min(.62,d*3.2)));if(d<.0004){M.sim=M.goal;M.goal=null}mv+=1}else if(M.run)M.sim+=dt*.42*M.rate;
  let fade=hov.v!==hov.to||hov.s;if(!fade)for(const d of dim.values())if(d.v!==d.to||d.s){fade=true;break}
  if(!(M.run||mv>1e-4||fade||t-awake<400))return;const still=mv<1e-4&&!fade&&!st.held&&M.ex===px;px=M.ex;/* nothing but the engine turning is moving: 60 pictures a second are plenty, whatever the screen can do */if(still&&t-shown<12.5)return;shown=t;poll();timed(()=>draw(dt,still));cb&&cb();if(raw<200){acc+=raw;if(++cnt===40){const ms=acc/40;acc=cnt=0;if(ms>(tq?34:26)&&q>.28){q*=.75;size(W,H)}}}}
/* everything is made ready before the watch is shown: every shader is compiled in the background and every part sent to the graphics card, so scrolling never has to stop for one */
async function ready(){size(64,72);fitCanvas();const vis=[];root.traverse(o=>{vis.push([o,o.visible]);o.visible=true});const o0=SH[0];scene.environment=room.light(o0.bs,o0.pool,o0.fl,o0.sr);root.updateMatrixWorld(true);cam.updateMatrixWorld(true);
  R.setRenderTarget(lens.main);const jobs=[R.compileAsync(scene,cam)];
  for(const k in lens)if(lens[k]&&lens[k].isShaderMaterial){R.setRenderTarget(lens[k]===lens.pF?null:lens.mix);lens.q.material=lens[k];jobs.push(R.compileAsync(lens.sc,lens.cam))}
  R.setRenderTarget(null);await Promise.race([Promise.all(jobs),new Promise(r=>setTimeout(r,12000))]);
  R.shadowMap.needsUpdate=true;lens.render(scene,cam,{still:true,hov:0,mir:1,rad:2,foc:300,ap:1,ex:1,tm:0,light:1,side:V4});lens.n=0;for(const[o,v]of vis)o.visible=v;lit=-1}
cv.addEventListener('webglcontextrestored',()=>{lit=-1;wake()});
await ready();
return{N,LY,root,S,cam,room,R,scene,view,light,size,draw,st,M,lens,wake,SH,to(p,now){goal=p;if(now)M.sp=p;wake()},home(){st.tyaw=Math.round(st.yaw/TAU)*TAU;st.tpit=0;st.tzoom=1;st.vy=st.tpx=st.tpy=0;wake()},
  start(f){cb=f;on=true;if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}},stop(){on=false},
  at(n,i){const p=CALL[n][i];v.set(...p[3]);let g=p[2];if(g[0]==='@'){const[a,i]=g.slice(1).split('.');(i==null?N[a]:N[a][i].m||N[a][i]).localToWorld(v)}else{v.add(LY[g].position);root.localToWorld(v)}v.project(cam);return[(v.x+1)/2,(1-v.y)/2]}}}
