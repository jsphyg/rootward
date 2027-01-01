/* Models every engine part as a solid, then writes site/model.js. 1 unit = 1 cm. x runs along the crank (front -), y across (intake +), z up. */
import Module from 'manifold-3d';import fs from 'fs';
const W=await Module();W.setup();const {Manifold:M,CrossSection:C}=W;M.setCircularSegments?.(64);W.setCircularSegments?.(64);
const PI=Math.PI,D=PI/180,cyc=[0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1],cyc2=[0,0,1,0, 1,0,0,0, 0,1,0,0, 0,0,0,1];
const X=m=>m.transform(cyc),Y=m=>m.transform(cyc2);               // local z -> x ; local z -> y
const U=a=>M.union(a.flat(9)),S=(a,...b)=>M.difference([a,...b.flat(9)]),hull=a=>M.hull(a.flat(9));
const cz=(r,z0,z1,x=0,y=0,n=64,r2=r)=>M.cylinder(z1-z0,r,r2,n).translate([x,y,z0]);
const cx=(r,x0,x1,y=0,z=0,n=64,r2=r)=>X(M.cylinder(x1-x0,r,r2,n)).translate([x0,y,z]);
const cy=(r,y0,y1,x=0,z=0,n=64,r2=r)=>Y(M.cylinder(y1-y0,r,r2,n)).translate([x,y0,z]);
const bx=(p,q)=>{const a=p.map((v,i)=>Math.min(v,q[i])),b=p.map((v,i)=>Math.max(v,q[i]));return M.cube([b[0]-a[0],b[1]-a[1],b[2]-a[2]]).translate(a)};
const ar2=p=>{let a=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1]}return a};const mkC=a=>new C(a.map(p=>ar2(p)<0?p.slice().reverse():p));
const sph=(r,p,n=24)=>M.sphere(r,n).translate(p);
const rb=(a,b,r,n=20)=>hull([0,1,2,3,4,5,6,7].map(i=>sph(r,[i&1?b[0]-r:a[0]+r,i&2?b[1]-r:a[1]+r,i&4?b[2]-r:a[2]+r],n)));
const plan=(x,y,r,z0,z1)=>C.square([2*(x-r),2*(y-r)],true).offset(r,'Round',2,32).extrude(z1-z0).translate([0,0,z0]);
const exX=(poly,x0,x1)=>X((poly.extrude?poly:mkC([poly])).extrude(x1-x0)).translate([x0,0,0]);
const soft=(poly,r)=>mkC([poly]).offset(-r,'Round',2,32).offset(2*r,'Round',2,32).offset(-r,'Round',2,32);
const lathe=(p,n=64)=>mkC([p]).revolve(n);                             // p: [r,z] outline, about z
const sweep=(pts,r,n=20)=>U(pts.slice(1).map((p,i)=>hull([sph(typeof r==='function'?r(i/(pts.length-1)):r,pts[i],n),sph(typeof r==='function'?r((i+1)/(pts.length-1)):r,p,n)])));
const bez=(p,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return p.length===3?[0,1,2].map(k=>u*u*p[0][k]+2*u*t*p[1][k]+t*t*p[2][k]):[0,1,2].map(k=>u*u*u*p[0][k]+3*u*u*t*p[1][k]+3*u*t*t*p[2][k]+t*t*t*p[3][k])});
const hex=(r,z0,z1,x=0,y=0)=>M.cylinder(z1-z0,r,r,6).translate([x,y,z0]);
const bolt=(x,y,z,r=.75,h=.7)=>U([cz(r*1.25,z,z+.16,x,y,28),S(hex(r,z+.16,z+h,x,y),[]).intersect(M.sphere(r*1.55,32).translate([x,y,z+h-r*1.25]))]);
const boltX=(x,y,z,r=.7,s=-1)=>{const b=bolt(0,0,0,r,.6);return(s<0?b.rotate([0,-90,0]):b.rotate([0,90,0])).translate([x,y,z])};
const boltY=(x,y,z,r=.7,s=-1)=>{const b=bolt(0,0,0,r,.6);return b.rotate([s<0?90:-90,0,0]).translate([x,y,z])};

/* shared dimensions */
const CX=[-14.4,-4.8,4.8,14.4],MX=[-19.2,-9.6,0,9.6,19.2],BORE=4.3,R=4.3,L=14.5,DECK=22,T=18*D,sT=Math.sin(T),cT=Math.cos(T),VS=[2,22.9],CAM=[VS[0]+12.8*sT,VS[1]+12.8*cT],VX=2.05;
const AX=(g,s)=>[g*(VS[0]+s*sT),VS[1]+s*cT];
const out=[];
/* turn a solid into an indexed mesh with soft normals, split by material */
function emit(layer,node,part,mk,man,o={}){const g=man.getMesh(),P=g.vertProperties,np=g.numProp,I=g.triVerts,cr=Math.cos((o.crease??32)*D),nt=I.length/3,fn=[],ar=[];const key=new Map(),vid=[];
  for(let i=0;i<P.length/np;i++){const k=[0,1,2].map(j=>Math.round(P[i*np+j]*2000)).join();if(!key.has(k))key.set(k,key.size);vid.push(key.get(k))}
  const inc=Array.from({length:key.size},()=>[]);
  for(let t=0;t<nt;t++){const a=[0,1,2].map(j=>[0,1,2].map(k=>P[I[t*3+j]*np+k])),u=a[1].map((v,k)=>v-a[0][k]),w=a[2].map((v,k)=>v-a[0][k]);const n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1e-9;ar.push(l);fn.push(n.map(v=>v/l));for(let j=0;j<3;j++)inc[vid[I[t*3+j]]].push(t)}
  const B={};
  for(let t=0;t<nt;t++){if(ar[t]<1e-7)continue;const v=[0,1,2].map(j=>[0,1,2].map(k=>P[I[t*3+j]*np+k])),c=[0,1,2].map(k=>(v[0][k]+v[1][k]+v[2][k])/3),n=fn[t];let m=mk;if(o.split){m=o.split(n,c,v)||mk}
    const b=B[m]??={p:[],n:[],i:[],h:new Map()};
    for(let j=0;j<3;j++){const s=[0,0,0];for(const q of inc[vid[I[t*3+j]]]){const f=fn[q];if(f[0]*n[0]+f[1]*n[1]+f[2]*n[2]>cr){const w=Math.min(ar[q],4);s[0]+=f[0]*w;s[1]+=f[1]*w;s[2]+=f[2]*w}}const l=Math.hypot(...s)||1,N=s.map(x=>Math.round(x/l*127)),p=v[j],k=p.map(x=>Math.round(x*2000)).join()+'|'+N.join();let id=b.h.get(k);if(id==null){id=b.h.size;b.h.set(k,id);b.p.push(...p);b.n.push(...N)}b.i.push(id)}}
  for(const m in B){const b=B[m];out.push({layer,node,part:o.parts?.[m]||part,mat:m.split('!')[0],p:b.p,n:b.n,i:b.i})}
  return man}
const seg=n=>n;

/* ================= block ================= */
const prof=soft([[-10.2,-5.5],[10.2,-5.5],[10.2,-4.2],[9.5,-3.6],[9.3,3.2],[7.0,7.6],[6.3,8.6],[6.3,20],[7.6,20.6],[7.6,24],[-7.6,24],[-7.6,20.6],[-6.3,20],[-6.3,8.6],[-7.0,7.6],[-9.3,3.2],[-9.5,-3.6],[-10.2,-4.2]],.35);
let blk=exX(prof,-20.3,20.3);
blk=U([blk,CX.map(x=>cz(6.9,8,21,x,0,96).intersect(bx([x-4.8,-9,8],[x+4.8,9,21]))),
 MX.map(x=>[hull([bx([x-.35,-9.9,-4.5],[x+.35,9.9,-4.4]),bx([x-.35,-7.3,19.6],[x+.35,7.3,19.7]),bx([x-.35,-9.9,2.6],[x+.35,9.9,2.7])])]),
 [-1,1].map(s=>[hull([bx([-20.3,s*9.2-.35,4.0],[20.3,s*9.2+.35,4.4]),bx([-20.3,s*6-.3,3.6],[20.3,s*6+.3,4.8])])]),
 [-1,1].map(s=>[[8,1],[15.5,1],[8,6.2],[15.5,6.2]].map(([x,z])=>s>0?cy(1.05,7,10.4,x,z,32):cy(1.05,-10.4,-7,x,z,32))),
 cy(2.9,-10.6,-7,-12,.2,48)]);
blk=blk.intersect(plan(20.3,12,1.0,-5.5,22));
const jackO=U(CX.map(x=>cz(6.0,9.5,23,x,0,96))),sleeve=U(CX.map(x=>cz(4.95,5,23,x,0,96))),jack=S(jackO.intersect(bx([-19.7,-9,0],[19.7,9,30])),sleeve);
const crankcase=CX.map(x=>X(soft([[-8.3,-7],[8.3,-7],[8.3,2.4],[5.6,6.6],[-5.6,6.6],[-8.3,2.4]],.6).extrude(7.1)).translate([x-3.55,0,0]));
const corePlugs=[[-9.6],[0],[9.6]].map(([x])=>x);
const hb=MX.flatMap(x=>[-6.45,6.45].map(y=>[x*.993,y]));
blk=S(blk,CX.map(x=>cz(4.6,5,23,x,0,96)),crankcase,jack,cx(3.0,-21,21,0,0,64),MX.map(x=>bx([x-1.6,-4.9,-6],[x+1.6,4.9,0])),hb.map(([x,y])=>cz(.55,11,23,x,y,24)),
 CX.map(x=>[cy(1.75,-8,-6.35,x,14,48)]),[[8,1],[15.5,1],[8,6.2],[15.5,6.2]].flatMap(([x,z])=>[cy(.45,-11,-8,x,z,20),cy(.45,8,11,x,z,20)]),
 cy(1.1,-11,-7,-12,.2,32));
const faceTag=n=>(n[2]>.995?1:0);
const blkSplit=(n,c)=>(n[2]>.99&&c[2]>21.95)||(Math.abs(n[0])>.99&&Math.abs(c[0])>20.2)||(n[2]<-.99&&c[2]<-5.4)?'deck':Math.hypot(c[1],c[2])<3.02&&Math.abs(n[0])<.3?'bore':null;
emit('block','block','block','cast',blk,{split:blkSplit});
const liners=U(CX.map(x=>S(cz(4.6,6.3,22.02,x,0,96),cz(4.3,6,23,x,0,96))));
emit('block','block','bores','iron',liners,{split:(n,c)=>n[2]>.9?'deck2':'hone'});
const plugsS=U(CX.map(x=>S(cy(1.78,-6.95,-6.3,x,14,48),cy(1.45,-7.1,-6.55,x,14,48))));emit('block','block','block','zinc',plugsS);
/* main caps */
emit('crank','caps','caps','iron',U(MX.map(x=>S(U([hull([bx([x-1.2,-4.8,-.02],[x+1.2,4.8,-.9]).translate([0,0,0]),cx(3.9,x-1.2,x+1.2,0,-1,48).intersect(bx([x-2,-5,-9],[x+2,5,0]))])]),cx(2.72,x-2,x+2)).intersect(bx([x-2,-6,-9],[x+2,6,0])))));
emit('crank','caps','caps','steel',U(MX.flatMap(x=>[-3.9,3.9].map(y=>bolt(0,0,0,.62,.7).rotate([180,0,0]).translate([x,y,-2.4])))));

/* ================= head ================= */
const HP=soft([[-7.7,20],[7.7,20],[7.7,25],[8.0,29.6],[9.75,31.6],[9.75,37],[-9.75,37],[-9.75,31.6],[-8.0,29.6],[-7.7,25]],.5);
let hd=exX(HP,-20.3,20.3).intersect(plan(20.3,12,1.0,22,34.6));
const pts=(g,r)=>{const a=AX(g,-.4),b=AX(g,2.4);return bez([[0,...a],[0,...b],[0,g*5.4,26.9],[0,g*9.6,25.6]],12)};
const port=(x,g,r)=>U([-VX,VX].map(d=>{const p=pts(g,r).map((q,i,A)=>[x+d*(1-.42*(i/(A.length-1))**2),q[1],q[2]]);return sweep(p,r,20)}).concat([cy(r,g>0?8:-10.5,g>0?10.5:-8,x,25.75,32)]));
const chamber=CX.map(x=>cz(4.3,21,26,x,0,96).intersect(exX([[-6,20],[6,20],[6,VS[1]-(6-2)*Math.tan(T)],[0,VS[1]+2*Math.tan(T)],[-6,VS[1]-4*Math.tan(T)]],x-5,x+5)));
const tilt=(m,g,x)=>m.rotate([-g*18,0,0]).translate([x,g*VS[0],VS[1]]);
const wells=CX.flatMap(x=>[-VX,VX].flatMap(d=>[1,-1].map(g=>tilt(cz(1.62,6.0,16,0,0,40),g,x+d))));
const guidesH=CX.flatMap(x=>[-VX,VX].flatMap(d=>[1,-1].map(g=>tilt(cz(.42,-1,8,0,0,20),g,x+d))));
hd=U([hd,[1,-1].map(g=>CX.map(x=>hull([-1.9,1.9].map(d=>g>0?cy(2.15,7,8.9,x+d,25.9,32):cy(2.15,-8.9,-7,x+d,25.9,32)))))]);
const inner=exX(soft([[-8.9,31.3],[8.9,31.3],[8.9,38],[-8.9,38]],.3),-19.4,19.4);
const ped=U([1,-1].flatMap(g=>[-18.6,-9.6,0,9.6,18.6].map(x=>bx([x-.85,g*CAM[0]-2.35,30],[x+.85,g*CAM[0]+2.35,34.6]))));
const pb=CX.map(x=>cz(2.0,26,34.6,x,0,48));
hd=U([S(hd,inner),ped,pb]);
hd=S(hd,chamber,CX.flatMap(x=>[port(x,1,1.38),port(x,-1,1.18)]),wells,CX.map(x=>[cz(1.45,26.6,40,x,0,40),cz(.72,20,28,x,0,28)]),[1,-1].map(g=>cx(1.25,-25,25,g*CAM[0],CAM[1],40)),
 [1,-1].flatMap(g=>CX.flatMap(x=>[-3.1,3.1].map(d=>g>0?cy(.4,8,10,x+d,28.6,16):cy(.4,-10,-8,x+d,28.6,16)))),hb.map(([x,y])=>cz(.6,21,23.5,x,y,20)));
const hdSplit=(n,c)=>{if(n[2]<-.99&&c[2]<22.05)return'deck';if(n[2]>.99&&c[2]>34.5)return'deck';if(Math.abs(n[1])>.99&&Math.abs(c[1])>8.8&&c[2]<29)return'deck';if(Math.abs(n[0])>.99&&Math.abs(c[0])>20.2)return'deck';if(c[2]<23.7&&c[2]>22.01&&CX.some(x=>Math.hypot(c[0]-x,c[1])<4.36))return'chamber!';const inP=CX.some(x=>Math.abs(c[0]-x)<4)&&c[2]<29&&Math.abs(c[1])>1.2&&Math.abs(c[1])<8.8&&c[2]>22.9;return null};
emit('head','head','head','cast',hd,{split:hdSplit,parts:{'chamber!':'chamber'}});
const seats=U(CX.flatMap(x=>[-VX,VX].flatMap(d=>[1,-1].map(g=>tilt(S(cz(g>0?1.66:1.44,-.02,.5,0,0,40),cz(g>0?1.36:1.14,-1,1,0,0,40)),g,x+d)))));emit('head','head','head','bronze',seats);
const guides=U(CX.flatMap(x=>[-VX,VX].flatMap(d=>[1,-1].map(g=>tilt(S(cz(.55,3.6,7.2,0,0,24),cz(.3,3,8,0,0,20)),g,x+d)))));emit('head','head','head','bronze',guides);

/* gasket */
let gk=plan(20.3,7.6,1,21.96,22.1);gk=S(gk,CX.map(x=>cz(4.5,21,23,x,0,96)),hb.map(([x,y])=>cz(.65,21,23,x,y,20)),CX.flatMap(x=>Array.from({length:6},(_,i)=>{const a=(i+.5)*60*D;return cz(.45,21,23,x+5.6*Math.cos(a)*(Math.abs(Math.cos(a))>.9?.86:1),5.6*Math.sin(a),16)})));
emit('gasket','gasket','gasket','gasket',gk);emit('gasket','gasket','gasket','steel',U(CX.map(x=>S(cz(4.75,21.9,22.16,x,0,96),cz(4.35,21,23,x,0,96)))));

/* ================= cam cover ================= */
const coverOuter=(o,z0)=>U([1,-1].map(g=>hull([-1,1].flatMap(s=>[sph(4.0-o,[s*(20.3-4.0),g*CAM[0]*.99,CAM[1]+.3],40),cz(4.0-o,z0,z0+.5,s*(20.3-4.0),g*(9.75-4.0),40)]))).concat([hull([bx([-20+o,-6,z0],[20-o,6,z0+1]),bx([-19.2+o,-3.4,z0],[19.2-o,3.4,37.2-o])])]));
let cov=U([coverOuter(0,34.6).trimByPlane([0,0,1],34.6),plan(20.3,9.75,1.0,34.6,35.5),CX.map(x=>cz(1.95,34.6,37.5,x,0,48)),[1,-1].flatMap(g=>[-17,-9.6,0,9.6,17].map(x=>cz(.95,34.6,36,x,g*9.9,28)))]);
const ribs=U([1,-1].flatMap(g=>[-1.2,0,1.2].map(d=>rb([-13.5,g*CAM[0]+d-.2,38],[g<0?3:13.5,g*CAM[0]+d+.2,39.75-Math.abs(d)*.12],.19,12))));
cov=S(cov,U([coverOuter(.45,34)]).trimByPlane([0,0,1],34).trimByPlane([0,0,-1],-60),CX.map(x=>cz(1.5,30,40,x,0,40)));
cov=U([cov,S(CX.map(x=>cz(1.95,34.6,37.5,x,0,48))[0],cz(1.5,30,40,CX[0],0,40)),CX.slice(1).map(x=>S(cz(1.95,34.6,37.5,x,0,48),cz(1.5,30,40,x,0,40)))]);
emit('cover','cover','cover','enamel',U([cov,ribs,rb([4.1,-CAM[0]-1.5,37.5],[15.6,-CAM[0]+1.5,39.55],.3)]),{split:(n,c)=>c[2]>39.6&&n[2]>.8&&(c[0]<3.9||c[1]>0)&&Math.abs(Math.abs(c[1])-CAM[0])<1.6&&c[0]<13.6?'brushed':n[2]<-.99&&c[2]<34.7?'deck':null});
const txt=JSON.parse(fs.readFileSync('text.json'));const tx=new C(txt.map(p=>p.slice().reverse()));const bb=tx.bounds();
emit('cover','cover','cover','brushed',tx.scale([.66,.66]).extrude(.28).translate([4.9,-CAM[0]-.72,39.5]));
emit('cover','cover','cover','steel',U([1,-1].flatMap(g=>[-17,-9.6,0,9.6,17].map(x=>bolt(x,g*9.95,36,.52,.6)))));
emit('cover','cover','cap','black',U([cz(2.0,38.6,40.4,16.2,CAM[0]*.9,48),Array.from({length:16},(_,i)=>cz(.22,38.9,40.3,16.2+2.02*Math.cos(i*PI/8),CAM[0]*.9+2.02*Math.sin(i*PI/8),12)),rb([14.6,CAM[0]*.9-.35,40],[17.8,CAM[0]*.9+.35,41.1],.3)]));

/* ================= camshafts: lobes worked out so a flat bucket follows them exactly ================= */
const Lm=.9,wl=70*D,RB=1.8,lift=t=>Math.abs(t)<wl?Lm*(1-(t/wl)**2)**2:0,dl=t=>Math.abs(t)<wl?-4*Lm*t/(wl*wl)*(1-(t/wl)**2):0;
const lobe=d0=>mkC([Array.from({length:144},(_,i)=>{const th=i/144*2*PI-PI,h=RB+lift(th),q=dl(th),d=d0+th;return[-h*Math.sin(d)-q*Math.cos(d),h*Math.cos(d)-q*Math.sin(d)]})]);
const OFF=[0,180,540,360];/* cylinder phase: firing 1-3-4-2 means 3 fires at 180, 4 at 360, 2 at 540 */
const off=[0,540,180,360];
for(const g of[1,-1]){const pk=g>0?470:250,df=PI-g*T;const mk=x0=>{const a=[cx(1.05,Math.max(-23,x0),20,0,0,40)];CX.forEach((x,c)=>{const dd=df-((off[c]+pk)/2)*D;for(const d of[-VX,VX])a.push(exX(lobe(dd),x+d-.62,x+d+.62))});for(const x of[-18.6,-9.6,0,9.6,18.6])if(x>x0)a.push(cx(1.24,x-.95,x+.95,0,0,48),cx(1.5,x-1.15,x-.9,0,0,40),cx(1.5,x+.9,x+1.15,0,0,40));return U(a)};
  const sp=(n,c)=>Math.abs(n[0])<.3&&Math.hypot(c[1],c[2])>1.1?'polish':null;
  const nm=g>0?'camI':'camE';emit('cams',nm,nm,'forged',mk(-99),{split:sp,crease:25});emit('cut',nm+'2',nm,'forged',mk(-17.15).trimByPlane([1,0,0],-17.15),{split:sp,crease:25})}
emit('cams','camcaps','camcaps','cast',U([1,-1].flatMap(g=>[-18.6,-9.6,0,9.6,18.6].map(x=>S(hull([bx([x-.8,g*CAM[0]-2.3,34.62],[x+.8,g*CAM[0]+2.3,35.2]),cx(1.9,x-.8,x+.8,g*CAM[0],CAM[1],40).intersect(bx([x-1,-20,34.62],[x+1,20,40]))]),cx(1.25,x-2,x+2,g*CAM[0],CAM[1],40))))));
emit('cams','camcaps','camcaps','steel',U([1,-1].flatMap(g=>[-18.6,-9.6,0,9.6,18.6].flatMap(x=>[-1.85,1.85].map(d=>bolt(x,g*CAM[0]+d,35.9,.38,.45))))));

/* ================= valves (one of each; origin on the seat, z up the stem) ================= */
const valve=r=>lathe([[0,-.32],[r-.06,-.32],[r,-.22],[r,-.06],[r-.16,.12],[r*.62,.42],[.52,.95],[.3,1.9],[.27,2.4],[.27,10.0],[.18,10.15],[0,10.15]],40);
emit('valves','vI','valI','steel',valve(1.55),{crease:40});emit('valves','vE','valE','heat',valve(1.33),{crease:40});
emit('valves','bk','buckets','polish',S(lathe([[0,11],[1.35,11],[1.45,10.9],[1.45,9.2],[0,9.2]],40),cz(1.25,9,10.5,0,0,40)),{crease:30});
emit('valves','rt','springs','steel',lathe([[.3,9.5],[1.2,9.5],[1.2,9.85],[.75,9.95],[.55,10.1],[.3,10.1]],32));

/* ================= piston (origin on the pin) and rod (origin on the big end) ================= */
let pist=lathe([[0,-2.7],[4.2,-2.7],[4.24,-1],[4.24,.75],[4.0,.75],[4.0,1.0],[4.22,1.0],[4.22,1.45],[4.0,1.45],[4.0,1.62],[4.2,1.62],[4.2,2.05],[4.0,2.05],[4.0,2.22],[4.18,2.22],[4.18,2.98],[4.1,3.06],[0,3.06]],96);
pist=S(pist,hull([cz(3.55,-3,.9,0,0,64),cz(3.0,-3,1.8,0,0,64)]),[-1,1].map(s=>bx([s>0?2.75:-6,-6,-4],[s>0?6:-2.75,6,.55])),cz(2.2,2.86,4,0,0,64));
pist=U([pist,[-1,1].map(s=>hull([cx(1.75,s>0?1.3:-2.75,s>0?2.75:-1.3,0,0,40),bx([s>0?1.3:-2.75,-1.7,1],[s>0?2.75:-1.3,1.7,2])]))]);
pist=S(pist,cx(1.1,-6,6,0,0,40),[-VX,VX].flatMap(d=>[1,-1].map(g=>cz(g>0?1.5:1.3,0,1,0,0,40).rotate([-g*9,0,0]).translate([d*.9,g*1.95,2.78]))));
emit('piston','piston','piston','piston',pist,{split:(n,c)=>{const r=Math.hypot(c[0],c[1]);return r>4.1&&c[2]<.5&&Math.abs(c[0])<2.6&&n[2]<.5?'skirt':c[2]>2.6&&n[2]>.5?'crown':null}});
emit('piston','piston','rings','dark',U([[.77,.98],[1.47,1.6],[2.07,2.2]].map(([a,b])=>S(cz(4.29,a,b,0,0,96),cz(3.9,a-1,b+1,0,0,64)))));
emit('piston','piston','pin','polish',S(cx(1.09,-2.7,2.7,0,0,40),cx(.6,-4,4,0,0,32)));
let rod=U([cx(3.35,-1.08,1.08,0,0,64),cx(1.7,-1.08,1.08,0,L,48),hull([bx([-.72,-1.75,2.6],[.72,1.75,2.7]),bx([-.72,-1.15,13.2],[.72,1.15,13.3])]),[-1,1].map(s=>rb([-1.0,s*3.15-.85,-1.7],[1.0,s*3.15+.85,1.9],.25))]);
rod=S(rod,cx(2.5,-3,3,0,0,64),cx(1.1,-3,3,0,L,40),[-1,1].map(s=>hull([[0,-1.02,4.1],[0,1.02,4.1],[0,-.6,12.1],[0,.6,12.1]].map(p=>cx(.28,s>0?.32:-2,s>0?2:-.32,p[1],p[2],16)))),bx([-2,2.3,-.03],[2,6,.03]),bx([-2,-6,-.03],[2,-2.3,.03]));
emit('piston','rod','rod','forged',rod,{split:(n,c)=>Math.abs(n[0])>.98&&Math.abs(c[0])>1.05?'machined':null});
emit('piston','rod','rod','steel',U([-1,1].map(s=>bolt(0,0,0,.55,.7).rotate([180,0,0]).translate([0,s*3.15,-1.65]))));
emit('piston','rod','bearings','bronze',S(cx(2.5,-1.1,1.1,0,0,64),cx(2.41,-3,3,0,0,64)));
emit('piston','rod','bearings','bronze',S(cx(1.1,-1.0,1.0,0,L,40),cx(1.09-.02,-3,3,0,L,40)));

/* ================= crankshaft (origin on its axis, pins 1 and 4 up) ================= */
const pinA=[0,180,180,0];
const webP=(s)=>{const a=[];const main=mkC([Array.from({length:48},(_,i)=>[3.5*Math.cos(i*7.5*D),3.5*Math.sin(i*7.5*D)])]),pin=mkC([Array.from({length:48},(_,i)=>[3.05*Math.cos(i*7.5*D),4.3+3.05*Math.sin(i*7.5*D)])]);const cw=mkC([Array.from({length:120},(_,i)=>[7.0*Math.cos(i*3*D),7.0*Math.sin(i*3*D)])]).intersect(mkC([[[-7.5,-1.6],[-7.5,-8],[7.5,-8],[7.5,-1.6],[3,1.5],[-3,1.5]]]));return C.union([C.hull([main,pin]),cw.offset(-.4,'Round',2,32).offset(.4,'Round',2,32)])};
const webs=(cut)=>CX.flatMap((x,c)=>[-1,1].map(s=>{const x0=s<0?x-3.5:x+1.35;if(cut&&c===0&&s<0)return null;const w=exX(webP(),x0,x0+2.15);return pinA[c]?w.rotate([180,0,0]):w})).filter(Boolean);
const crank=(cut)=>{const a=[...webs(cut)];MX.forEach((x,i)=>{if(!(cut&&!i))a.push(cx(2.7,x-1.35,x+1.35,0,0,64))});CX.forEach((x,c)=>a.push(cx(2.4,x-1.4,x+1.4,0,pinA[c]?-R:R,64)));if(!cut)a.push(cx(1.9,-27.2,-20,0,0,48),cx(2.3,-20.9,-20,0,0,48));a.push(cx(3.6,20,21.6,0,0,64));
  let m=U(a);const oil=[];CX.forEach((x,c)=>{const z=pinA[c]?-R:R;oil.push(cz(.22,z>0?z:z-3,z>0?z+3:z,x,0,12))});MX.forEach(x=>oil.push(cz(.22,0,4,x,0,12)));return S(m,oil)};
const ckS=(n,c)=>{if(Math.abs(n[0])<.3){const r=Math.hypot(c[1],c[2]);if(r<2.72||Math.abs(Math.hypot(c[1],Math.abs(c[2])-R)-2.4)<.03)return'polish';if(r>6.9)return'machined'}return c[0]>21.5&&n[0]>.9?'machined':null};
emit('crank','crank','crank','forged',crank(false),{split:ckS,crease:25});emit('cut','crank2','crank','forged',crank(true),{split:ckS,crease:25});
/* flywheel, local z = along the crank */
let fw=lathe([[0,0],[13.0,0],[13.0,1.0],[12.9,1.1],[12.9,2.0],[12.6,2.1],[8.0,2.1],[7.8,1.5],[4.6,1.5],[4.4,1.9],[0,1.9]],128);
fw=S(fw,Array.from({length:6},(_,i)=>cz(.95,-1,3,6.2*Math.cos(i*PI/3),6.2*Math.sin(i*PI/3),32)),cz(1.4,1,3,0,0,40),Array.from({length:8},(_,i)=>cz(.3,1,3,10.3*0+12.0*Math.cos(i*PI/4),12.0*Math.sin(i*PI/4),16)));
emit('fly','fly','fly','iron',fw,{split:(n,c)=>n[2]>.99&&c[2]>2.05?'machined':n[2]>.99?'deck':null});
const NT=110,tooth=[];for(let i=0;i<NT;i++){const a=i/NT*2*PI,w=2*PI/NT;for(const[r,k]of[[13.25,0],[13.25,.28],[13.8,.4],[13.8,.68],[13.25,.8]])tooth.push([r*Math.cos(a+k*w),r*Math.sin(a+k*w)])}
emit('fly','fly','ring','steel',S(mkC([tooth]).extrude(1.0),cz(12.98,-1,2,0,0,128)));
emit('fly','fly','fly','dark',U(Array.from({length:8},(_,i)=>bolt(2.9*Math.cos(i*PI/4),2.9*Math.sin(i*PI/4),1.9,.5,.55))));

/* ================= timing drive, plane x=-21.8 ================= */
const PIT=.8,sprk=(n,hub,win)=>{const rp=n*PIT/(2*PI),p=[];for(let i=0;i<n;i++){const a=i/n*2*PI,w=2*PI/n;/* gap centred on a=0 */for(let k=0;k<=6;k++){const t=PI-(k-3)/3*1.15;const cxp=rp+.27*Math.cos(t),cyp=.27*Math.sin(t);const an=Math.atan2(cyp,cxp),r=Math.hypot(cxp,cyp);p.push([r*Math.cos(a+an),r*Math.sin(a+an),a+an])}p.push([(rp+.24)*Math.cos(a+w*.42),(rp+.24)*Math.sin(a+w*.42)],[(rp+.24)*Math.cos(a+w*.58),(rp+.24)*Math.sin(a+w*.58)])}
  /* order around each gap */
  const q=[];for(let i=0;i<n;i++){const s=p.slice(i*9,i*9+9),g=s.slice(0,7).sort((a,b)=>a[2]-b[2]).map(v=>[v[0],v[1]]);q.push(...g,s[7].slice(0,2),s[8].slice(0,2))}
  let m=mkC([q]).extrude(.42).translate([0,0,-.21]);if(win)m=S(m,Array.from({length:5},(_,i)=>cz(1.05,-1,1,3.05*Math.cos(i*PI*.4),3.05*Math.sin(i*PI*.4),32)));return U([m,cz(hub,-.55,.55,0,0,40)])};
emit('timing','spk','sprockets','steel',sprk(21,2.15,false),{split:(n)=>Math.abs(n[2])>.99?'machined':null});
emit('timing','spc','sprockets','steel',sprk(42,1.7,true),{split:(n)=>Math.abs(n[2])>.99?'machined':null});
emit('timing','spc','sprockets','dark',bolt(0,0,.55,.85,.8).rotate([180,0,0]));
/* ================= front cover ================= */
const hullT=(o)=>C.hull([[CAM[0],CAM[1],5.55],[-CAM[0],CAM[1],5.55],[0,0,3.6]].map(([y,z,r])=>mkC([Array.from({length:72},(_,i)=>[y+(r+o)*Math.cos(i*5*D),z+(r+o)*Math.sin(i*5*D)])])));
const tcO=C.union([hullT(1.35),soft([[-10.2,-5.5],[10.2,-5.5],[10.2,-3],[7.6,8],[7.6,20],[-7.6,20],[-7.6,8],[-10.2,-3]],.8)]).offset(1,'Round',2,32).offset(-1,'Round',2,32);
const tcI=tcO.offset(-.75,'Round',2,32);
let tc=U([exX(tcO,-20.9,-20.3),exX(tcO.offset(-.3,'Round',2,32),-23.6,-20.5),exX(tcO.offset(-.7,'Round',2,32),-24.0,-23.4)]);
tc=S(tc,exX(tcI,-23.5,-20));const rimP=tcO.offset(.15,'Round',2,32).toPolygons()[0];
let per=[];{const q=rimP,l=[];let t=0;for(let i=0;i<q.length;i++){const n=q[(i+1)%q.length];l.push(t);t+=Math.hypot(n[0]-q[i][0],n[1]-q[i][1])}for(let k=0;k<16;k++){const s=(k+.5)/16*t;let i=q.length-1;while(l[i]>s)i--;const n=q[(i+1)%q.length],d=Math.hypot(n[0]-q[i][0],n[1]-q[i][1]),u=(s-l[i])/d;per.push([q[i][0]+(n[0]-q[i][0])*u,q[i][1]+(n[1]-q[i][1])*u])}}
tc=U([tc,per.map(([y,z])=>cx(.95,-21.5,-20.3,y,z,28)),[0,1,2,3,4].map(i=>hull([cx(.28,-24.3,-23.5,-4.4+i*2.2,24-Math.abs(i-2)*.8,12),cx(.28,-24.3,-23.5,-3+i*1.5,7,12)])),cx(3.5,-24.5,-23.3,0,0,56),cx(3.0,-24.3,-23.3,-4.2,15.5,48)]);tc=tc.intersect(bx([-25,-14,-5.5],[-20.3,14,50]));
tc=S(tc,cx(2.55,-26,-20,0,0,56));emit('tcover','tcover','tcover','cast',tc);emit('tcover','tcover','tcover','steel',U(per.map(([y,z])=>boltX(-21.5,y,z,.5))));emit('tcover','tcover','seal','rubber',S(cx(2.56,-24.6,-23.6,0,0,56),cx(1.95,-26,-20,0,0,48)));

/* ================= front end: damper, alternator, belt is drawn in the page ================= */
const vee=(r,w,n)=>{const p=[[0,-w/2],[r,-w/2]];const k=(w-.3)/n;for(let i=0;i<n;i++){const a=-w/2+.15+i*k;p.push([r,a],[r-.28,a+k*.5])}p.push([r,w/2-.15],[r,w/2],[0,w/2]);return p};
const pull=(r,w,n,rim,hub)=>U([S(lathe(vee(r,w,n),96),cz(rim,-w,-.2,0,0,64),cz(rim,.2,w,0,0,64)),cz(hub,-w/2,w/2,0,0,40)]);
emit('front','damper','damper','dark',S(U([pull(6.6,2.4,6,5.5,2.6)]),Array.from({length:3},(_,i)=>cz(1.1,-3,3,4.05*Math.cos(i*2*PI/3),4.05*Math.sin(i*2*PI/3),32)),cz(1.9,0,3,0,0,40)),{split:(n,c)=>Math.hypot(c[0],c[1])>6.5?'machined':null});
emit('front','damper','damper','rubber',S(cz(5.9,-1.25,1.25,0,0,64),cz(5.5,-2,2,0,0,64)));emit('front','damper','damper','steel',bolt(0,0,-.2,1.3,1.1).rotate([180,0,0]).translate([0,0,-.2]));
const ALT=[14.4,8.5];let alt=U([lathe([[0,0],[4.6,0],[5.2,.5],[5.4,1.2],[5.4,8.6],[5.0,9.6],[3.6,10.2],[0,10.2]],72)]);
alt=S(alt,Array.from({length:20},(_,i)=>{const a=i*18*D;return[bx([3.4,-.28,-1],[4.9,.28,1.6]).rotate([0,0,i*18]),bx([5.0,-.3,1.5],[6,.3,3.2]).rotate([0,0,i*18]),bx([5.0,-.3,6.6],[6,.3,8.3]).rotate([0,0,i*18])]}),cz(2.9,-.5,.35,0,0,48));
emit('front','alt','alternator','cast',alt);emit('front','alt','alternator','iron',S(cz(5.5,3.6,6.2,0,0,72),cz(4,3,7,0,0,48)));emit('front','alt','alternator','cast',U([-1,1].map(s=>S(hull([cy(1,s>0?4:-6.6,s>0?6.6:-4,0,0,24).rotate([0,0,0]).translate([0,0,2.2]),cz(1.15,.4,4,0,s*6.3,32)]),cz(.55,-1,6,0,s*6.3,24)))));
emit('front','altp','alternator','steel',U([pull(2.5,2.4,6,1.9,1.1),cz(1.0,1,3,0,0,24)]),{split:(n,c)=>Math.hypot(c[0],c[1])>2.4?'machined':null});
emit('front','idler','tensioner','black',S(U([lathe([[0,-1.1],[2.45,-1.1],[2.45,1.1],[0,1.1]],56)]),cz(2.0,-2,-.5,0,0,48)));emit('front','idler','tensioner','steel',bolt(0,0,.5,.8,.7).rotate([180,0,0]));
emit('front','tarm','tensioner','cast',U([hull([cx(1.3,-24.4,-23.6,9.6,4.6,32),cx(1.9,-24.4,-23.4,11.6,-1.6,40)]),cx(2.2,-24.6,-21.5,11.6,-1.6,48)]));
/* water pump */
const WP=[-4.2,15.5];emit('wpump','wpp','wpump','steel',S(pull(4.4,2.4,6,3.9,1.5),Array.from({length:4},(_,i)=>cz(.75,-3,3,2.6*Math.cos(i*PI/2),2.6*Math.sin(i*PI/2),28))),{split:(n,c)=>Math.hypot(c[0],c[1])>4.3?'machined':null});
emit('wpump','wpb','wpump','cast',U([cz(1.5,-2.0,0,0,0,40),lathe([[0,0],[2.2,0],[4.1,1.0],[4.4,1.4],[4.4,2.2],[0,2.2]],64)]));
emit('wpump','wpi','impeller','bronze',U([cz(3.4,2.3,2.6,0,0,56),cz(.9,2.3,4.3,0,0,32),Array.from({length:7},(_,i)=>U(Array.from({length:8},(_,k)=>{const r0=.7+k*.34,r1=r0+.34,a0=i*2*PI/7+k*.13,a1=a0+.13;return hull([cz(.14,2.5,4.2,r0*Math.cos(a0),r0*Math.sin(a0),10),cz(.14,2.5,4.2,r1*Math.cos(a1),r1*Math.sin(a1),10)])})))]));

/* ================= sump and oil system ================= */
const sumpO=(o)=>U([hull([plan(20.3-o,9.6-o,1.6,-7,-5.5+(o?1:0)),plan(19.2-o,8.4-o,1.8,-9.4+o,-9.3+o)]),hull([plan(19.2-o,8.4-o,1.8,-9.3+o,-9.2+o).intersect(bx([-3,-20,-20],[30,20,0])),bx([0+o,-6.6+o,-16.2+o],[17.5-o,6.6-o,-16.0+o]),rb([-1+o,-7.4+o,-16.4+o],[18.3-o,7.4-o,-12],1.2)])]);
const sump=S(U([sumpO(0),plan(20.3,10.2,1,-6.1,-5.5),[-15,-10,-5,0,5,10,15].map(x=>[-1,1].map(s=>hull([bx([x-.15,s>0?6:-9.3,-6.2],[x+.15,s>0?9.3:-6,-6.1]),bx([x-.15,s>0?5:-7.6,-9.2],[x+.15,s>0?7.6:-5,-9.1])])))]),sumpO(.45));
emit('sump','sump','sump','castd',sump);emit('sump','sump','sump','steel',U([...[-16,-8,0,8,16].flatMap(x=>[-1,1].map(s=>bolt(0,0,0,.42,.45).rotate([180,0,0]).translate([x,s*9.75,-6.1]))),boltY(9,-7.35,-14.2,.95)]));
const sc=sump.trimByPlane([0,1,0],-1.2);emit('oil','sumpcut','sump','castd',sc,{split:(n,c)=>n[1]<-.99&&c[1]<-1.19?'section':null});
emit('oil','oilpool','oilpool','amber',sumpO(.47).trimByPlane([0,0,-1],11.2).trimByPlane([0,1,0],-1.1));
/* gerotor pump around the crank nose */
const GZ=[6,7],Rg=3.55,rr=.78,ec=.36;const inn=Array.from({length:240},(_,i)=>{const t=i/240*2*PI,N=7,psi=Math.atan2(Math.sin((1-N)*t),Rg/(ec*N)-Math.cos((1-N)*t));return[Rg*Math.cos(t)-rr*Math.cos(t+psi)-ec*Math.cos(N*t),-Rg*Math.sin(t)+rr*Math.sin(t+psi)+ec*Math.sin(N*t)]});
emit('oil','gin','pump','steel',S(mkC([inn]).extrude(1.1),cz(1.95,-1,2,0,0,48)),{split:n=>Math.abs(n[2])>.99?'machined':null});
const disc=(r,n=96)=>mkC([Array.from({length:n},(_,i)=>[r*Math.cos(i/n*2*PI),r*Math.sin(i/n*2*PI)])]);
const gouter=C.difference(disc(4.55),C.difference(disc(3.45),C.union(Array.from({length:7},(_,i)=>disc(rr,40).translate([Rg*Math.cos(i/7*2*PI),Rg*Math.sin(i/7*2*PI)])))).offset(-.12,'Round',2,32).offset(.12,'Round',2,32));
emit('oil','gout','pump','bronze',gouter.extrude(1.1),{split:n=>Math.abs(n[2])>.99?'bronzem':null});
emit('oil','ghouse','pump','cast',S(U([cx(5.6,-22.1,-20.4,ec,0,72),hull([cx(1.6,-22.1,-20.4,4,-4,32),cx(1.5,-22.1,-20.4,3.5,-7.4,32)]),hull([cx(1.4,-22.1,-20.4,-4,-2.6,32),cx(1.4,-22.1,-20.4,-7,-1,32)])]),cx(4.58,-23,-20.8,ec,0,72),cx(2.4,-25,-19,0,0,48)),{split:(n)=>n[0]<-.99?'machined':null});
emit('oil','pick','pickup','steel',U([sweep(bez([[-21.2,3.5,-7.6],[-20.8,3.4,-9.6],[-14,3,-8.4],[-4,2.6,-8.6]],14).concat(bez([[-4,2.6,-8.6],[4,2.4,-9],[7.5,2,-9.5],[8,2,-13.6]],12)),.62,16),hull([cz(.7,-13.4,-13,8,2,32),cz(2.6,-14.6,-14.4,8,2,48)]),cz(2.6,-15,-14.4,8,2,48)]));
emit('filter','filter','filter','filter',lathe([[0,0],[3.4,0],[3.6,.25],[3.6,6.6],[3.3,7.3],[2.6,7.6],[0,7.6]],72));emit('filter','filter','filter','dark',U(Array.from({length:12},(_,i)=>rb([3.0,-.22,5.8],[3.72,.22,7.3],.15,10).rotate([0,0,i*30]))));
emit('filter','filter','filter','cast',S(cz(3.0,-1.4,0,0,0,48),cz(1.0,-2,1,0,0,32)));
/* oil passages */
const gal=[-20.4,-7.6,3.2];const path=[[[-21.4,-7,-1],[-19,-8.6,-.6],[-12,-9.2,.2]],[[-12,-9.2,.2],[-12,-7.6,3.2]],[[-19.2,-7.6,3.2],[19.2,-7.6,3.2]],...MX.map(x=>[[x,-7.6,3.2],[x,-2.9,.6]]),[[19.2,-7.6,3.2],[19.2,-7.4,30],[19.2,-CAM[0],34]],[[19.2,-7.4,31],[19.2,CAM[0],34]],...[1,-1].map(g=>[[19.2,g*CAM[0],34],[-19.2,g*CAM[0],34]])];
emit('oil','lines','gallery','amber2',U(path.map((p,i)=>sweep(p,i>2&&i<8?.3:.42,14))));

/* ================= spark and fuel ================= */
emit('spark','coil','coils','black',U([rb([-2.1,-1.5,38.0],[2.1,1.5,39.7],.35),rb([1.6,-.9,38.2],[3.5,.9,39.5],.25),cz(1.35,32.5,38.2,0,0,40),cz(1.05,29.6,33,0,0,36),cz(1.62,37.4,38.0,0,0,40),hull([cz(.9,38,38.7,-2.6,0,28),bx([-2,-.8,38],[-1.4,.8,38.7])])]));emit('spark','coil','coils','steel',bolt(-2.75,0,38.7,.42,.45));
emit('spark','plug','plugs','ceramic',lathe([[0,27.5],[.62,27.5],[.62,28.6],[.5,28.7],[.5,30.6],[0,30.6]],32));
emit('spark','plug','plugs','zinc',U([hex(1.0,26.6,27.5),cz(.3,30.5,31.2,0,0,20),lathe([[0,23.6],[.62,23.6]].concat(Array.from({length:22},(_,i)=>[i%2?.70:.60,23.65+i*.125]),[[.62,26.4],[.95,26.45],[.95,26.6],[0,26.6]]),40)]));
emit('spark','plug','plugs','ceramic',cz(.28,23.3,23.7,0,0,20,.34));emit('spark','plug','electrode','bronze',cz(.11,23.0,23.6,0,0,14));
emit('spark','plug','electrode','zinc',U([bx([.42,-.13,22.75],[.6,.13,23.65]),bx([-.14,-.13,22.72],[.6,.13,22.88])]));
const inj=lathe([[0,0],[.22,0],[.22,.9],[.42,1.0],[.42,2.2],[.7,2.4],[.7,4.6],[.5,4.8],[.5,6.0],[0,6.0]],32);
emit('fuel','inj','injectors','black',S(inj,cz(.5,-1,2.3,0,0,8).trimByPlane([0,0,1],5)),{split:(n,c)=>c[2]<2.3||c[2]>4.8?'steel':null});emit('fuel','inj','injectors','black',rb([-.4,.4,3.0],[.4,2.0,4.0],.15));
emit('fuel','rail','rail','brushed',U([cx(.85,-18,18,0,0,40),[-1,1].map(s=>cx(.95,s>0?17.6:-18.5,s>0?18.5:-17.6,0,0,32)),CX.map(x=>cz(.75,-1.5,0,x,0,28)),[-9.6,9.6].map(x=>S(hull([cz(.7,-.3,.3,x,1.6,24),bx([x-.6,0,-.3],[x+.6,.5,.3])]),cz(.3,-1,1,x,1.6,16)))]));

/* ================= intake ================= */
const run=x=>bez([[x,8.9,25.8],[x,14.5,23.8],[x*.97,19.5,22],[x*.95,21.5,27.5]],16);
let im=U([CX.map(x=>[sweep(run(x).concat([[x*.95,20.5,32]]),t=>1.75+.15*t,24),hull([-2.1,2.1].map(d=>cy(1.5,8.95,9.9,x+d,25.9,28)))]),hull([sph(4.1,[-15.5,19.3,33.2],40),sph(4.1,[15.5,19.3,33.2],40)]),hull([cx(3.9,-20.5,-20.2,19.3,33.2,48),sph(4.0,[-15.5,19.3,33.2],40)]),[-9.6,-3,3,9.6].map(x=>S(cx(4.45,x-.22,x+.22,19.3,33.2,56),[])),hull([bx([-18,8.95,27.3],[18,9.9,28.3]),bx([-18,8.95,27.2],[18,9.5,28.4])])]);
im=S(im,cx(3.0,-22,-16,19.3,33.2,48));emit('intake','intake','intake','black',im);
emit('intake','throttle','throttle','cast',S(U([cx(3.75,-24.8,-20.5,19.3,33.2,56),rb([-24.4,22,31],[-20.9,25,36.5],.4),[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>cx(.8,-21.4,-20.5,19.3+a*3.1,33.2+b*3.1,24))]),cx(3.0,-26,-20,19.3,33.2,56)));
emit('intake','plate','throttle','brushed',U([cx(2.95,-.09,.09,0,0,56),cy(.3,-3.4,3.4,0,0,20)]));
/* ================= exhaust ================= */
const er=[0,1,2,3].map(i=>{const x=CX[i],tx=5+(i-1.5)*.9*1.0,sgn=(i%2?1:-1);return bez([[x,-8.9,25.9],[x,-15.5,25.2],[x*.75+1,-16.8,20],[tx+(i<2?-1:1)*.9,-14.6+sgn*.95,11.5]],18).concat([[5+(i<2?-1:1)*.95,-14.6+sgn*.95,8.5]])});
let em=U([er.map(p=>sweep(p,1.42,22)),CX.map(x=>hull([[-2.6,0],[2.6,0]].map(([d,e])=>cy(1.75,-9.7,-8.9,x+d,25.9+e,32))))]);
emit('exhaust','exhaust','exhaust','heat',em,{split:(n,c)=>c[1]>-9.75?'steel':null});
emit('exhaust','exhaust','exhaust','heat',U([hull([cz(3.0,8.6,8.9,5,-14.6,56),cz(2.1,3.4,3.6,5,-14.6,48)]),cz(2.1,-1,3.6,5,-14.6,48),S(cz(3.2,-1.7,-.8,5,-14.6,48),cz(1.8,-3,0,5,-14.6,40))]));
emit('exhaust','exhaust','o2','zinc',U([cy(.9,-18,-16.2,5,2.2,24),cy(.6,-20.4,-18,5,2.2,24)]));emit('exhaust','exhaust','o2','black',cy(.35,-24,-20.4,5,2.2,16));
emit('exhaust','exhaust','exhaust','bronze',U(CX.flatMap(x=>[-3.15,3.15].map(d=>boltY(x+d,-9.7,25.9,.5)))));

/* ================= cutaway: everything in front of the first pair of valves removed ================= */
const PX=CX[0]-VX,cutX=(m)=>m.trimByPlane([1,0,0],PX),secX=(n,c)=>n[0]<-.99&&c[0]<PX+.01?'section':null;
const both=(f)=>(n,c,v)=>secX(n,c)||f(n,c,v);
emit('cut','cutb','block','cast',cutX(blk),{split:both(blkSplit)});emit('cut','cutb','bores','iron',cutX(liners),{split:both(()=>'hone')});
emit('cut','cuth','head','cast',cutX(hd),{split:both((n,c)=>hdSplit(n,c)==='chamber!'?null:hdSplit(n,c))});emit('cut','cuth','head','bronze',U([cutX(seats),cutX(guides)]));
emit('cut','cutc','cover','enamel',cutX(cov),{split:secX});emit('cut','cuts','sump','castd',cutX(sump),{split:secX});
emit('cut','cutg','gasket','dark',cutX(gk));
/* ================= cooling: the block opened along its length ================= */
const PY=0,secY=(n,c)=>n[1]<-.99&&Math.abs(c[1]-PY)<.01?'section':null;
const cl=blk.trimByPlane([0,1,0],PY);emit('cool','cool','block','cast',cl,{split:(n,c)=>secY(n,c)||blkSplit(n,c)});emit('cool','cool','bores','iron',liners.trimByPlane([0,1,0],PY),{split:(n,c)=>secY(n,c)?'section2':'hone'});
const hl=S(hd,[]).trimByPlane([0,1,0],PY);
const jw=S(U(CX.map(x=>cz(5.98,9.55,21.9,x,0,96))).intersect(bx([-19.68,-9,0],[19.68,9,30])),U(CX.map(x=>cz(4.97,5,23,x,0,96))));
emit('cool','water','water','water',U([jw,cx(1.3,-20.2,-18,-2.5,14,32)]).trimByPlane([0,-1,0],-.02*0).intersect(bx([-30,-30,0],[30,30,40])).add(M.union([jw.intersect(bx([-30,-30,0],[30,0.01,40]))])));

/* write: positions as 16-bit, normals as 8-bit, all in one string */
let bytes=[],meta=[],o=0,tris=0;const push=b=>{const pad=(4-b.length%4)%4;bytes.push(Buffer.from(b),Buffer.alloc(pad));const s=o;o+=b.length+pad;return s};
for(const m of out){if(!m.i.length)continue;const nv=m.p.length/3,mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(let i=0;i<m.p.length;i++){mn[i%3]=Math.min(mn[i%3],m.p[i]);mx[i%3]=Math.max(mx[i%3],m.p[i])}const sc=Math.max(...mx.map((v,i)=>v-mn[i]))/65535||1;
  const P=new Uint16Array(m.p.map((v,i)=>Math.round((v-mn[i%3])/sc))),N=new Int8Array(m.n),I=nv>65535?new Uint32Array(m.i):new Uint16Array(m.i);tris+=m.i.length/3;
  meta.push([m.layer,m.node,m.part,m.mat,nv,m.i.length,nv>65535?4:2,push(Buffer.from(P.buffer)),push(Buffer.from(N.buffer)),push(Buffer.from(I.buffer)),...mn.map(v=>+v.toFixed(5)),sc])}
const all=Buffer.concat(bytes);fs.writeFileSync('../site/model.js','/* Engine geometry, modelled as solids and packed: see parts.js for how it is unpacked */\nexport const META='+JSON.stringify(meta)+';\nexport const DATA="'+all.toString('base64')+'";\n');
console.log('meshes',meta.length,'tris',tris,'MB',(all.length/1e6).toFixed(2));const by={};for(const m of out)by[m.layer]=(by[m.layer]||0)+m.i.length/3;console.log(by);console.log('cam',CAM,'PX',PX);
