/* Rendering: studio lighting, metal finishes computed in the shader, and the "camera" (occlusion, lens blur, bloom, film curve). */
import * as T from 'three';

/* ---------- studio: sheets of lit cloth over white paper, seen from the subject, as an HDR panorama ----------
   sheets: {p:[x,y,z] from the subject, sx, sy, e: brightness at the centre, f: how much it falls off}; floor: how far below the subject the paper lies */
const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
/* how much light the paper gathers from the sheets, at a few distances from the subject */
export function gather(sheets,floor,amb){
  const L=sheets.filter(s=>s.e>0).map(s=>{const n=nrm(s.p.map(x=>-x));let y=[0,0,1];y=nrm(y.map((v,i)=>v-n[i]*dot(y,n)));return{...s,n,x:cross(y,n),y}});
  const see=(D,O)=>{for(const s of L){const k=dot(D,s.n);if(Math.abs(k)<1e-4)continue;const P=s.p.map((v,i)=>v-O[i]),t=dot(P,s.n)/k;if(t<=0)continue;const h=D.map((v,i)=>v*t-P[i]),u=dot(h,s.x)/s.sx,v=dot(h,s.y)/s.sy;if(Math.abs(u)>.5||Math.abs(v)>.5)continue;let q=Math.min(1,Math.hypot(u,v)/.72);q=q*q*q*(q*(6*q-15)+10);return s.e*(1-s.f*q)}return amb};
  return[0,40,90,170,320].map(R=>{let s=0,n=0;for(let a=0;a<8;a++){const O=[R*Math.cos(a*.785),R*Math.sin(a*.785),-floor];for(let i=0;i<120;i++){const z=Math.sqrt((i+.5)/120),r=Math.sqrt(1-z*z),t=i*2.39996;s+=see([r*Math.cos(t),r*Math.sin(t),z],O);n++}}return .92*s/n})}
export class Studio{
  constructor(R){this.R=R;this.pm=new T.PMREMGenerator(R);this.pano=new T.WebGLRenderTarget(1024,512,{type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false});this.pano.texture.mapping=T.EquirectangularReflectionMapping;this.pano.texture.wrapS=T.RepeatWrapping;
    const v3=n=>({value:Array.from({length:n},()=>new T.Vector3())}),v4=n=>({value:Array.from({length:n},()=>new T.Vector4())});
    this.u={sr:{value:6},P:v3(4),B:v4(4),pool:{value:[1,1,1,1,1]},floor:{value:8},amb:{value:new T.Vector3(.186,.192,.201)}};
    this.m=new T.ShaderMaterial({uniforms:this.u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform vec3 P[4];uniform vec4 B[4];uniform float pool[5];uniform float floor_,sr;uniform vec3 amb;
float at(float R){return R<40.?mix(pool[0],pool[1],R/40.):R<90.?mix(pool[1],pool[2],(R-40.)/50.):R<170.?mix(pool[2],pool[3],(R-90.)/80.):mix(pool[3],pool[4],min(1.,(R-170.)/150.));}
void main(){float a=(v.x-.5)*6.2831853,y=(v.y-.5)*3.1415927,c=cos(y);vec3 D=vec3(c*cos(a),-c*sin(a),sin(y));vec3 col=amb;
 if(D.z<0.){float R=floor_*c/max(-D.z,1e-4);float g=clamp((R-sr)/(sr*4.+46.),0.,1.);g=mix(.30,.16,step(10.,sr))+mix(.70,.84,step(10.,sr))*g*g*(3.-2.*g);col=mix(amb,at(R)*g*vec3(1.,.995,.985),smoothstep(0.,.02,-D.z));}
 for(int i=0;i<4;i++){if(B[i].z<=0.)continue;vec3 n=normalize(-P[i]),Y=normalize(vec3(0,0,1)-n*n.z),X=cross(Y,n);float k=dot(D,n);if(k>-1e-3)continue;float t=dot(P[i],n)/k;vec3 h=D*t-P[i];float s=dot(h,X)/B[i].x,w=dot(h,Y)/B[i].y;float q=smoothstep(0.,1.,min(1.,length(vec2(s,w))/.72));vec2 ed=(1.-smoothstep(vec2(.42),vec2(.5),abs(vec2(s,w))));float m=ed.x*ed.y;float zf=h.z+P[i].z+floor_;if(zf<0.&&D.z<0.)m=0.;col=mix(col,vec3(B[i].z*(1.-B[i].w*q)),m);}
 gl_FragColor=vec4(col,1.);}`.replace(/floor_/g,'flr')});this.u.flr=this.u.floor;delete this.u.floor;
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));this.sc=new T.Scene();const q=new T.Mesh(g,this.m);q.frustumCulled=false;this.sc.add(q);this.cam=new T.Camera();this.rt=null}
  /* sheets: four of {p,sx,sy,e,f} in the camera's frame */
  light(sheets,pool,floor,sr){this.u.sr.value=sr;sheets.forEach((s,i)=>{this.u.P.value[i].set(...s.p);this.u.B.value[i].set(s.sx,s.sy,s.e,s.f)});this.u.pool.value=pool;this.u.flr.value=floor;const R=this.R;R.setRenderTarget(this.pano);R.render(this.sc,this.cam);this.rt=this.pm.fromEquirectangular(this.pano.texture,this.rt);R.setRenderTarget(null);return this.rt.texture}
}

/* ---------- shared uniforms ---------- */
export const U={uRes:{value:new T.Vector2(1,1)},uBgA:{value:new T.Color()},uBgB:{value:new T.Color()},uBgC:{value:new T.Vector2(.5,.5)},uWind:{value:.5},uTh:{value:0},uRoom:{value:new T.Vector2(150,8)},uOc:{value:new T.Vector4(0,0,-1.75,0)}};
const BG=`uniform vec2 uRes,uBgC;uniform vec3 uBgA,uBgB;
vec3 backdrop(vec2 f){vec2 u=f/uRes;vec2 d=(u-uBgC)*vec2(min(uRes.x/uRes.y,1.6),1.);float r=length(d);return mix(uBgA,uBgB,smoothstep(.0,.95,r))*(1.02-.075*u.x+.05*u.y);}`;

/* ---------- finishes ----------
   Every finish is worked out from the part's own coordinates, so it stays sharp at any distance. Each one sets the direction across the tool marks
   (highlights stretch that way) and nudges the surface normal. */
export const FIN={none:0,circ:1,stripe:2,perlage:3,linear:4,snail:5,guilloche:6,azure:7,leather:8,sand:9};
const FRAG=`
layout(location=1) out highp vec4 gM;uniform vec3 uRing;uniform vec2 uRc;
uniform float uDim;uniform vec3 uFc,uFd;uniform float uFs,uFa;
varying vec3 vFp;varying vec3 vFx,vFy,vFz;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float grain(float c,float a,float fr){float w=fwidth(c*fr);float s=(vn(vec2(c*fr,a))-.5)*(1.-smoothstep(.35,1.1,w));float w2=w*.31;s+=(vn(vec2(c*fr*.31+7.,a*.7))-.5)*(1.-smoothstep(.35,1.1,w2));return s;}
float barley(vec2 p){float r=length(p),a=atan(p.y,p.x),P=.30;float k0=floor(r/P+.5),m=9.;for(int i=-2;i<=2;i++){float k=k0+float(i);float rk=k*P+.115*sin(56.*a+3.14159*k);m=min(m,abs(r-rk));}return smoothstep(0.,.12,m);}
vec2 vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h2(i+g),h2(i+g+31.7));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
float hide(vec2 p){vec2 v=vor(p);float c=smoothstep(.0,.28,v.y-v.x);return c*.8+.2*vn(p*5.);}
`;
const BODY=`
#if defined(COIL)||defined(HAIR)
if(dot(normal,vViewPosition)<0.)normal=-normal;
#endif
vec3 finT=vec3(0.);float finA=0.;
#if FIN==0
roughnessFactor*=.95+.22*smoothstep(.35,.8,vn(vFp.xy*1.7+vFp.z)*.6+vn(vFp.xy*5.3+3.)*.4);
#endif
#if FIN>0
{
#ifdef AXX
 vec3 fP=vFp.yzx,fX=vFy,fY=vFz,fZ=vFx;
#else
 vec3 fP=vFp,fX=vFx,fY=vFy,fZ=vFz;
#endif
 vec2 q=fP.xy-uFc.xy;float r=length(q);vec2 R=r>1e-4?q/r:vec2(1,0);vec3 g=vec3(0.);float amp=uFa;
#if FIN==1
 float fk=step(.5,abs(dot(normal,fZ)));finT=mix(fZ,fX*R.x+fY*R.y,fk);float s=grain(mix(fP.z,r,fk),atan(q.y,q.x)*3.,uFs);normal+=finT*s*amp;roughnessFactor+=s*.10;finA=1.;
#elif FIN==2
 vec2 e=uFd.xy;float u=dot(fP.xy,e)/uFs,f=fract(u),v=f*2.-1.,al=dot(fP.xy,vec2(-e.y,e.x));
 float an=v*1.05;vec2 c=vec2(e.x*cos(an)-e.y*sin(an),e.x*sin(an)+e.y*cos(an));finT=fX*c.x+fY*c.y;
 float bow=al+uFs*.42*sqrt(max(0.,1.-v*v));float s=grain(bow+v*.3,floor(u)*9.+v*2.,26.);
 vec3 E=fX*e.x+fY*e.y;normal+=E*(v*.026-sign(v)*smoothstep(.95,1.,abs(v))*.045*(1.-smoothstep(.02,.25,fwidth(u))))+finT*s*amp;roughnessFactor+=s*.08;finA=1.;
#elif FIN==3
 vec2 p=fP.xy/uFs;float best=-1e9;vec2 bc=vec2(0.);vec2 b0=floor(p);
 for(int j=-1;j<=2;j++)for(int i=-1;i<=2;i++){vec2 ce=b0+vec2(i,j);vec2 cc=ce+vec2(mod(ce.y,2.)*.5,0.)+.06*(vec2(h2(ce),h2(ce+9.))-.5);if(length(p-cc)<.80){float k=ce.y*512.+ce.x;if(k>best){best=k;bc=cc;}}}
 vec2 pd=p-bc;float pr=length(pd);vec2 c=pr>1e-3?pd/pr:vec2(1,0);finT=fX*c.x+fY*c.y;float s=grain(pr*uFs,best,30.);
 normal+=finT*(s*amp+pr*.016+smoothstep(.70,.80,pr)*.016*(1.-smoothstep(.05,.4,fwidth(p.x))));roughnessFactor+=s*.08;finA=1.;
#elif FIN==4
 vec3 D=uFd;finT=fX*D.x+fY*D.y+fZ*D.z;finT-=normal*dot(finT,normal);float gl=length(finT);finT=gl>.05?finT/gl:vec3(0.);float c=dot(fP,D);float al=dot(fP,cross(D,vec3(.37,.61,.7)));float s=grain(c,al*.35,uFs);normal+=finT*s*amp;roughnessFactor+=s*.12;finA=1.;
#elif FIN==5
 float a=.62;vec2 c=vec2(R.x*cos(a)-R.y*sin(a),R.x*sin(a)+R.y*cos(a));finT=fX*c.x+fY*c.y;float sp=atan(q.y,q.x)*5.5-log(max(r,.05))*7.6;float s=grain(sp,r*.6,3.2)+.6*grain(sp,r*.6,9.);normal+=finT*s*amp;finA=1.;
#elif FIN==6
 if(r<9.25){float w=fwidth(fP.x)+fwidth(fP.y);float fd=1.-smoothstep(.12,.62,w);float ep=max(.012,w*.35);float h0=barley(q);float hx=barley(q+vec2(ep,0.))-h0,hy=barley(q+vec2(0.,ep))-h0;vec2 G=vec2(hx,hy)/ep*.015*fd*smoothstep(.3,2.2,r);normal-=fX*G.x+fY*G.y;roughnessFactor=mix(roughnessFactor+.12,roughnessFactor-.04,fd);diffuseColor.rgb*=mix(.93,mix(.70,1.,h0),fd);finT=fX*R.x+fY*R.y;finA=.25;}
 else{finT=fX*R.x+fY*R.y;float e=smoothstep(.13,.0,abs(r-9.34));normal+=finT*(e*sign(r-9.34)*.8);float s=grain(r,atan(q.y,q.x)*2.,22.);normal+=finT*s*amp;finA=1.;}
#elif FIN==7
 finT=fX*R.x+fY*R.y;float w=fwidth(r/uFs);float f=fract(r/uFs)*2.-1.;normal+=finT*f*amp*(1.-smoothstep(.45,1.2,w));finA=1.;
#elif FIN==8
 vec2 p=(fP.xy+fP.z*vec2(.73,.61))*uFs;float w=fwidth(p.x)+fwidth(p.y);float fd=1.-smoothstep(.25,1.1,w);float ep=.05;float h0=hide(p);vec2 G=vec2(hide(p+vec2(ep,0.))-h0,hide(p+vec2(0.,ep))-h0)/ep*amp*fd;normal-=fX*G.x+fY*G.y;diffuseColor.rgb*=mix(.8,mix(.45,1.05,h0),fd);roughnessFactor+=(1.-h0)*.25*fd+.45*(1.-fd);diffuseColor.rgb*=mix(.7,1.,fd);
#elif FIN==9
 vec2 p=(fP.xy+fP.z*vec2(.73,.61))*uFs;float w=fwidth(p.x)+fwidth(p.y);float fd=1.-smoothstep(.3,1.3,w);float ep=.12;float h0=vn(p)+.5*vn(p*2.3+5.);vec2 G=vec2(vn(p+vec2(ep,0.))+.5*vn((p+vec2(ep,0.))*2.3+5.)-h0,vn(p+vec2(0.,ep))+.5*vn((p+vec2(0.,ep))*2.3+5.)-h0)/ep*amp*fd;normal-=fX*G.x+fY*G.y+fZ*(G.x*.5-G.y*.5);roughnessFactor+=(h0-.75)*.12*fd;diffuseColor.rgb*=.94+.08*vn(fP.xy*.5+fP.z*.37);
#endif
 normal=normalize(normal);roughnessFactor=clamp(roughnessFactor,.05,1.);}
#endif
`;
const VERT=`varying vec3 vFp;varying vec3 vFx,vFy,vFz;
#ifdef COIL
attribute float aS;uniform float uWind;
vec3 coilP(float s,vec3 o,out vec3 n,vec3 nn){float t=.15,A0=1.82,A1=13.69,b=11.8;float a=mix(A1,A0,uWind);float r=sqrt(a+b*s),R1=sqrt(a+b);float th=-6.28318*(R1-r)/t;float k=smoothstep(0.,.05,s);r=mix(1.3,r,k);vec2 d=vec2(cos(th),sin(th));n=vec3(d*nn.x,nn.z);return vec3(d*(r+o.x),o.z);}
#endif
#ifdef HAIR
attribute float aS;uniform float uTh;
vec3 hairP(float s,vec3 o,out vec3 n,vec3 nn){float k=smoothstep(.90,.965,s);float r=.62+2.75*min(s,.93)/.93;r=mix(r,2.35,k);float th=s*13.*6.28318+uTh*(1.-s);vec2 d=vec2(cos(th),sin(th));n=vec3(d*nn.x,nn.z);return vec3(d*(r+o.x),o.z-.5*k);}
#endif
`;
const hook=function(sh){Object.assign(sh.uniforms,this.userData.u);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+VERT)
    .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
#ifdef COIL
vec3 cn;vec3 cp=coilP(aS,position,cn,normal);objectNormal=cn;
#endif
#ifdef HAIR
vec3 cn;vec3 cp=hairP(aS,position,cn,normal);objectNormal=cn;
#endif`)
    .replace('#include <begin_vertex>',`#include <begin_vertex>
#if defined(COIL)||defined(HAIR)
transformed=cp;
#endif
vFp=transformed;vFx=normalize(normalMatrix*vec3(1,0,0));vFy=normalize(normalMatrix*vec3(0,1,0));vFz=normalize(normalMatrix*vec3(0,0,1));`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+BG+FRAG)
    .replace('#include <envmap_physical_pars_fragment>','uniform vec2 uRoom;uniform vec4 uOc;\n'+T.ShaderChunk.envmap_physical_pars_fragment.replace('vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );',`
      /* the lights stand a hand's breadth away and the mat lies just underneath, so follow the ray to where it really lands */
      vec3 wp=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;float hit=max(20.,uRoom.x-dot(wp,reflectVec));if(reflectVec.z<-.01)hit=min(hit,max(.3,wp.z+uRoom.y)/-reflectVec.z);reflectVec=normalize(wp+reflectVec*hit);
      vec4 envMapColor=textureCubeUV(envMap,envMapRotation*reflectVec,roughness);`)
    /* brushed metal smears what it reflects across the scratches: five looks along that line, spaced so each stands for a fifth of the facets */
    .replace(/vec3 bentNormal = cross[\s\S]*?return getIBLRadiance\( viewDir, bentNormal, roughness \);/,`
      float aT=mix(pow2(roughness),1.,pow2(anisotropy));vec3 tn=normalize(cross(bitangent,normal)),sum=vec3(0.);float ws=0.,rr=sqrt(mix(pow2(roughness),aT,.09));
      for(int i=0;i<5;i++){float x=float(i)-2.;x=sign(x)*(abs(x)>1.5?1.33:abs(x)>.5?.436:0.)*aT;vec3 nn=normalize(normal+tn*x);float w=max(dot(reflect(-viewDir,nn),normal),0.)+.02;sum+=getIBLRadiance(viewDir,nn,rr)*w;ws+=w;}
      return sum/ws;`))
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
{/* a part in the way of the big light takes some of its reflection with it, softly */
 DirectionalLightShadow ds=directionalLightShadows[0];float lit=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,vDirectionalShadowCoord[0]):1.;
 reflectedLight.indirectSpecular*=mix(.52,1.,lit);reflectedLight.directSpecular*=1.-metalnessFactor;}
#endif
#if FIN==3
/* the barrel hangs just over the plate: where the polished plate would mirror its shaded underside, work that out directly */
if(uOc.w>0.){vec3 rv=reflect(-normalize(vViewPosition),normal);vec3 lr=vec3(dot(rv,vFx),dot(rv,vFy),dot(rv,vFz));float gap=uOc.z-vFp.z;if(lr.z*gap>0.){float t=gap/lr.z;float d=length(vFp.xy+lr.xy*t-uOc.xy),so=.12+abs(t)*.16;float oc=(1.-smoothstep(uOc.w-so,uOc.w+so,d))*clamp(1.4-so,0.,1.);
 float u=length(vFp.xy-uOc.xy)/uOc.w;reflectedLight.indirectSpecular*=mix(vec3(1.),vec3(.24,.165,.075)*mix(.35,1.,smoothstep(.75,1.15,u)),oc);}}
#endif`)
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+BODY)
    .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
#ifdef USE_ANISOTROPY
{vec3 ft=finT-normal*dot(finT,normal);float fl=length(ft);if(!(fl>1e-3)){ft=cross(normal,abs(normal.x)<.8?vec3(1,0,0):vec3(0,1,0));fl=length(ft);finA=0.;}{material.anisotropyT=ft/fl;material.anisotropyB=cross(normal,material.anisotropyT);material.anisotropy*=finA;material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));}}
#endif`)
    .replace('#include <opaque_fragment>','#include <opaque_fragment>\n/* how far this part has receded is written beside its colour; the fade itself is done on the finished picture, so shadows, holes and print go with it */{float rr=length(vFp.xy-uRc),bm=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));gM=vec4(max(1.-uDim,uRing.z*max(1.-smoothstep(uRing.x-.04,uRing.x+.04,rr),smoothstep(uRing.y-.04,uRing.y+.04,rr))),0.,(bm-diffuseColor.b)/max(bm,1e-3),gl_FragColor.a);\n#ifdef MOVES\ngM.a=0.;\n#endif\n}\n#ifdef OPAQUE\ngl_FragColor.a=metalnessFactor*(1.-smoothstep(.12,.55,roughnessFactor))*smoothstep(.1,.4,max(diffuseColor.r,diffuseColor.b));\n#endif')};
const col=c=>Array.isArray(c)?new T.Color().setRGB(...c):new T.Color(c);
export function mat(o){const m=new T.MeshPhysicalMaterial({color:col(o.c??'#fff'),metalness:o.metal??1,roughness:o.r??.3,anisotropy:o.an??0,clearcoat:o.cc??0,clearcoatRoughness:o.ccr??.05,envMapIntensity:o.env??1,sheen:o.sheen??0,emissive:col(o.em??'#000'),side:o.side??T.FrontSide});
  if(o.fin==='leather')m.specularIntensity=.6;
  m.defines={...m.defines,FIN:FIN[o.fin||'none']};if(o.def)m.defines[o.def]='';if(o.axx)m.defines.AXX='';
  m.userData.u={...U,uDim:{value:1},uRing:{value:new T.Vector3(0,99,0)},uRc:{value:new T.Vector2()},uFc:{value:new T.Vector3(...(o.fc||[0,0,0]))},uFd:{value:new T.Vector3(...(o.fd||[1,0,0])).normalize()},uFs:{value:o.fs??30},uFa:{value:o.fa??.12}};
  m.onBeforeCompile=hook;return m}
/* sapphire: only what the glass reflects is added over what is behind it, with a thin anti-reflective blue */
export function glass(){const m=mat({c:'#000',metal:0,r:.03,env:1.0});m.specularIntensity=.32;m.specularColor=new T.Color('#c8d0f2');m.transparent=true;m.blending=T.AdditiveBlending;m.depthWrite=false;m.userData.glass=true;
  m.onBeforeCompile=function(sh){hook.call(this,sh);sh.fragmentShader=sh.fragmentShader.replace('gM=vec4(max(1.-uDim','gl_FragColor.rgb*=uDim;gM=vec4(0.*max(1.-uDim')};return m}
export function backdropMesh(){const m=new T.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,vertexShader:'void main(){gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:'layout(location=1) out highp vec4 gM;\n'+BG+'void main(){gl_FragColor=vec4(backdrop(gl_FragCoord.xy),0.);gM=vec4(0.,1.,0.,1.);}'});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));const q=new T.Mesh(g,m);q.frustumCulled=false;q.renderOrder=-100;return q}
/* the paper's own shadow material has to write that second picture too */
export const quiet=m=>{m.onBeforeCompile=sh=>{sh.fragmentShader='layout(location=1) out highp vec4 gM;\n'+sh.fragmentShader.replace(/}\s*$/,'gM=vec4(0.);}')};return m};

/* ---------- the camera ---------- */
export class Lens{
  constructor(R){this.R=R;const hf={type:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:false};
    this.main=new T.WebGLRenderTarget(2,2,{type:T.HalfFloatType,samples:4,count:2,depthTexture:new T.DepthTexture(2,2,T.UnsignedIntType)});
    this.main.textures[1].type=T.UnsignedByteType;
    this.ao=new T.WebGLRenderTarget(2,2,hf);this.ao2=new T.WebGLRenderTarget(2,2,hf);this.dof=new T.WebGLRenderTarget(2,2,hf);this.r1=new T.WebGLRenderTarget(2,2,hf);this.r2=new T.WebGLRenderTarget(2,2,hf);this.mix=new T.WebGLRenderTarget(2,2,hf);
    this.hist=[0,1].map(()=>new T.WebGLRenderTarget(2,2,hf));this.n=0;this.fr=0;const near={...hf,minFilter:T.NearestFilter,magFilter:T.NearestFilter};this.k1=new T.WebGLRenderTarget(2,2,near);this.k2=new T.WebGLRenderTarget(2,2,near);this.b1=new T.WebGLRenderTarget(2,2,hf);this.b2=new T.WebGLRenderTarget(2,2,hf);this.b3=new T.WebGLRenderTarget(2,2,hf);
    this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));this.q=new T.Mesh(g);this.q.frustumCulled=false;this.sc=new T.Scene();this.sc.add(this.q);
    const vs='varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';const P=(u,fs)=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'varying vec2 v;\n'+fs,depthTest:false,depthWrite:false});
    const Z='uniform sampler2D tD;uniform float zn,zf;float lz(vec2 u){float d=texture2D(tD,u).x;return zn*zf/(zf-d*(zf-zn));}\n';
    const c={fr:{value:0},tD:{value:this.main.depthTexture},zn:{value:1},zf:{value:100}};this.c=c;
    this.pAO=P({...c,ip:{value:new T.Vector4()},px:{value:new T.Vector2()},rad:{value:1.8}},Z+`uniform vec4 ip;uniform vec2 px;uniform float rad,fr;
vec3 vp(vec2 u){vec2 ts=vec2(textureSize(tD,0));u=(floor(u*ts+.01)+.5)/ts;float z=lz(u);return vec3((u*2.-1.)*ip.xy*z+ip.zw*z,-z);}
void main(){vec3 p=vp(v);if(-p.z>zf*.97){gl_FragColor=vec4(1.,-p.z,0.,1.);return;}
 vec3 r=vp(v+vec2(px.x,0.))-p,l=p-vp(v-vec2(px.x,0.)),t=vp(v+vec2(0.,px.y))-p,b=p-vp(v-vec2(0.,px.y));vec3 dx=(v.x+px.x<1.&&abs(r.z)<abs(l.z))||v.x<px.x?r:l,dy=(v.y+px.y<1.&&abs(t.z)<abs(b.z))||v.y<px.y?t:b;vec3 n=normalize(cross(dx,dy));
 float ro=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+fr*.618034)*6.28318;float o=0.;float sr=rad/(-p.z)/(2.*ip.y);
 for(int i=0;i<22;i++){float f=(float(i)+.5)/22.;f*=sqrt(f);float a=ro+float(i)*2.39996;vec2 d=vec2(cos(a),sin(a))*f*sr*vec2(px.x/px.y,1.);vec2 uu=v+d;if(uu.x<0.||uu.x>1.||uu.y<0.||uu.y>1.)continue;vec3 s=vp(uu)-p;float q=dot(s,s);o+=max(0.,dot(s,n)-.012*rad)/(q+.03*rad)*smoothstep(rad*rad*1.6,0.,q);}
 gl_FragColor=vec4(pow(clamp(1.-o*.125*rad,0.,1.),1.5),-p.z,0.,1.);}`);
    /* parts mirrored in one another: follow the reflected ray through the picture and see what it meets. Rougher metal and longer rays blur more */
    this.pR=P({...c,t:{value:this.main.texture},ip:this.pAO.uniforms.ip,px:this.pAO.uniforms.px,mxd:{value:9}},Z+`uniform sampler2D t;uniform vec4 ip;uniform vec2 px;uniform float mxd,fr;
vec3 vp(vec2 u){vec2 ts=vec2(textureSize(tD,0));u=(floor(u*ts+.01)+.5)/ts;float z=lz(u);return vec3((u*2.-1.)*ip.xy*z+ip.zw*z,-z);}
vec2 pj(vec3 p){return ((p.xy/-p.z-ip.zw)/ip.xy)*.5+.5;}
void main(){float w=texture2D(t,v).a;gl_FragColor=vec4(0.);if(w<.03)return;vec3 p=vp(v);
 vec3 r=vp(v+vec2(px.x,0.))-p,l=p-vp(v-vec2(px.x,0.)),q=vp(v+vec2(0.,px.y))-p,b=p-vp(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(q.z)<abs(b.z)?q:b));
 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+fr*.618034),j2=fract(j*7.31+.37);
 vec3 h=normalize(n+(1.-w)*.16*vec3(cos(j2*6.283),sin(j2*6.283),0.)*j);vec3 d=reflect(normalize(p),h);if(dot(d,n)<.02)return;
 float s0=.10;for(int i=0;i<26;i++){float f=(float(i)+j)/26.;float s=s0+mxd*f*f;vec3 x=p+n*.04+d*s;vec2 u=pj(x);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return;float z=lz(u),dz=-x.z-z;float th=.18+s*.16+mxd*f*.10;
  if(dz>0.02&&dz<th){vec3 col=min(texture2D(t,u).rgb,vec3(4.));vec2 e=smoothstep(vec2(0.),vec2(.06),min(u,1.-u));gl_FragColor=vec4(col,1.)*w*(1.-f*f*.75)*e.x*e.y;return;}}}`);
    this.pRb=P({t:{value:null},d:{value:new T.Vector2()},...{tD:c.tD,zn:c.zn,zf:c.zf}},Z+`uniform sampler2D t;uniform vec2 d;void main(){float zc=lz(v);vec4 s=vec4(0.);float w=0.;for(int i=-4;i<=4;i++){vec2 u=v+d*float(i);float k=exp(-float(i*i)/9.)*exp(-abs(lz(u)-zc)*7.);s+=texture2D(t,u)*k;w+=k;}gl_FragColor=s/max(w,1e-4);}`);
    /* put it together: colour, contact shadow, reflections; then whatever isn't being pointed at sinks back into the paper */
    this.pMx=P({...U,t:{value:this.main.texture},g:{value:this.main.textures[1]},o:{value:this.ao.texture},s:{value:this.r1.texture},amt:{value:1},hov:{value:0}},BG+`uniform float amt,hov;uniform sampler2D t,s,o,g;void main(){vec4 c=texture2D(t,v),q=texture2D(s,v)*amt,m=texture2D(g,v);float ao=texture2D(o,v).x;
 vec3 x=c.rgb*(1.-clamp(q.a,0.,1.)*.92)+q.rgb*mix(vec3(1.),vec3(1.,.61,0.),m.b)*.72*step(.03,c.a);vec3 cc=x/max(max(x.r,max(x.g,x.b)),1e-3);x*=mix(pow(vec3(ao),mix(vec3(1.25),vec3(.8),cc)),vec3(1.),.05);
 gl_FragColor=vec4(mix(x,backdrop(gl_FragCoord.xy),clamp(m.r+m.g*hov,0.,1.)*.80),m.g);}`);
    this.pBl=P({t:{value:null},px:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,v);float s=0.,w=0.;for(int y=-2;y<=1;y++)for(int x=-2;x<=1;x++){vec4 q=texture2D(t,v+(vec2(x,y)+.5)*px);float k=exp(-abs(q.y-c.y)*6./(1.+c.y*.02));s+=q.x*k;w+=k;}gl_FragColor=vec4(s/max(w,1e-4),c.y,0.,1.);}`);
    /* the widest blur within reach of each 8-pixel tile, so the lens only works where something is out of focus. Bare paper has nothing to blur */
    const CoC='float coc(float z){return clamp(abs(z-foc)/z*ap-.35,0.,mx);}\n';
    this.pK=P({...c,t:{value:this.mix.texture},px:{value:new T.Vector2()},foc:{value:50},ap:{value:20},mx:{value:14}},Z+'uniform sampler2D t;uniform vec2 px;uniform float foc,ap,mx;\n'+CoC+`void main(){vec2 o=floor(gl_FragCoord.xy)*8.;float m=0.;for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec2 u=min((o+vec2(x,y)*2.+1.)*px,1.-px*.5);if(texture2D(t,u).a<.99)m=max(m,coc(lz(u)));}gl_FragColor=vec4(m);}`);
    this.pK2=P({t:{value:this.k1.texture}},`uniform sampler2D t;void main(){ivec2 p=ivec2(gl_FragCoord.xy),s=textureSize(t,0)-1;float m=0.;for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++)m=max(m,texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),s),0).r);gl_FragColor=vec4(m);}`);
    /* while the view holds still, each frame is taken a fraction of a pixel to one side and averaged with those before it: many samples a pixel for the price of one.
       What came before is held within the range of what is there now, so moving wheels leave no trail */
    this.pT=P({t:{value:this.dof.texture},p:{value:null},g:{value:this.main.textures[1]},px:{value:new T.Vector2()},a:{value:1},run:{value:1}},`uniform sampler2D t,p,g;uniform vec2 px;uniform float a,run;
vec4 sq(vec4 c){return vec4(c.rgb/(1.+max(c.r,max(c.g,c.b))),c.a);}vec4 un(vec4 c){return vec4(c.rgb/max(1.-max(c.r,max(c.g,c.b)),1e-3),c.a);}
void main(){vec4 c=sq(texture2D(t,v)),lo=c,hi=c;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec4 q=sq(texture2D(t,v+vec2(x,y)*px));lo=min(lo,q);hi=max(hi,q);}
 vec4 h=sq(texture2D(p,v)),k=clamp(h,lo-.004,hi+.004);float off=length(h.rgb-k.rgb),mv=1.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++)mv=min(mv,texture2D(g,v+vec2(x,y)*2.*px).a);gl_FragColor=un(mix(k,c,max(a,max(.8*run*smoothstep(.02,.3,1.-mv),.5*smoothstep(.04,.22,off)))));}`);
    this.pD=P({...c,tk:{value:this.k2.texture},t:{value:this.mix.texture},px:{value:new T.Vector2()},foc:{value:50},ap:{value:20},mx:{value:14}},Z+`uniform sampler2D t,tk;uniform vec2 px;uniform float foc,ap,mx;
float coc(float z){return clamp(abs(z-foc)/z*ap-.35,0.,mx);}
void main(){vec4 col=min(texture2D(t,v),vec4(12.));float K=texelFetch(tk,ivec2(gl_FragCoord.xy)/8,0).r;if(K<.3){gl_FragColor=col;return;}K=min(mx,col.a>.99?K+.6:K*2.+.6);float zc=lz(v),cc=coc(zc);float tot=1.,r=1.;float rs=mx*mx/150.;float a=0.;
 for(int i=0;i<76;i++){if(r>K)break;a+=2.39996323;vec2 u=v+vec2(cos(a),sin(a))*px*r;float z=lz(u);float c=coc(z);if(z>zc)c=min(c,cc*2.);float m=smoothstep(r-.6,r+.6,c);col+=mix(col/tot,min(texture2D(t,u),vec4(12.)),m);tot+=1.;r+=rs/r;}
 gl_FragColor=col/tot;}`);
    this.pB=P({t:{value:null},d:{value:new T.Vector2()},th:{value:0}},`uniform sampler2D t;uniform vec2 d;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-7;i<=7;i++){float k=exp(-float(i*i)/22.);vec3 c=min(texture2D(t,v+d*float(i)).rgb,vec3(8.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.4,l);}s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`);
    this.pF=P({...U,t:{value:this.dof.texture},a:{value:this.ao.texture},b:{value:this.b1.texture},ex:{value:1},tm:{value:0},side:{value:new T.Vector4(0,0,0,0)},light:{value:0},look:{value:new T.Vector3(1,0,1)},ivp:{value:new T.Matrix4()},mat_:{value:new T.Vector4(-8,1,0,1)},slide:{value:new T.Vector2()}},BG+`uniform sampler2D t,a,b;uniform float ex,tm,light;uniform vec3 look;uniform mat4 ivp;uniform vec4 mat_;uniform vec2 slide;
/* the bench mat: a fine grid of dots lying on the table under the watch. The spacing steps with the zoom so it always reads as a fine grid */
float dots(vec2 p,float s){vec2 w=max(fwidth(p),vec2(1e-5));vec2 q=(fract(p/s+.5)-.5)*s;float rad=s*.088;vec2 g=q/rad;float l=length(g);float aa=max(length(w)/rad*.62,.05);float cover=min(1.,rad*rad*3.1/(w.x*w.y+1e-9));return (1.-smoothstep(1.-aa*.5,1.+aa,l))*min(1.,cover+.25)*(1.-smoothstep(.22,.6,max(w.x,w.y)/s));}
float grid(vec2 u){vec4 a=ivp*vec4(u*2.-1.,-1.,1.),b=ivp*vec4(u*2.-1.,1.,1.);a/=a.w;b/=b.w;vec3 d=b.xyz-a.xyz;if(d.z>-1e-4)return 0.;vec2 p=(a.xyz+d*((mat_.x-a.z)/d.z)).xy+slide;return max(dots(p,mat_.y),dots(p,mat_.y*.5)*mat_.z)*mat_.w;}uniform vec4 side;
vec3 film(vec3 c){const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956),B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187),I=mat3(.856627153,.137318973,.111898213,.095121241,.761241991,.076799419,.048251606,.101439036,.811302368),O=mat3(1.127100582,-.141329763,-.141329763,-.110606643,1.157823702,-.110606643,-.016493939,-.016493939,1.251936407);
 c=I*(A*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);
 c=clamp((c-.5)*look.x+.5+look.y,0.,1.);
 vec3 a=c*c,b=a*a;c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232;
 float l=dot(c,vec3(.2126,.7152,.0722));c=l+(c-l)*look.z;c=O*c;c=pow(max(c,vec3(0.)),vec3(2.2));return clamp(B*c,0.,1.);}
void main(){vec4 cc=texture2D(t,v);vec3 c=cc.rgb;float gd=grid(v)*cc.a;c*=mix(vec3(1.),vec3(.56,.535,.48),gd);c+=texture2D(b,v).rgb*.012;
 float m=side.z>.5?smoothstep(side.x,side.y,1.-v.y):1.-smoothstep(side.x,side.y,v.x);c=mix(c,backdrop(gl_FragCoord.xy),m*side.w);
 vec2 q=v-.5;c=film(c*ex);c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));
 float g=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(c+g*.018,1.);}`)}
  size(w,h){this.w=w;this.h=h;this.main.setSize(w,h);const a=w>>1,b=h>>1;this.ao.setSize(a,b);this.ao2.setSize(a,b);this.r1.setSize(a,b);this.r2.setSize(a,b);this.mix.setSize(w,h);this.dof.setSize(w,h);this.hist.forEach(t=>t.setSize(w,h));this.n=0;this.k1.setSize(Math.ceil(w/8),Math.ceil(h/8));this.k2.setSize(Math.ceil(w/8),Math.ceil(h/8));const x=Math.max(2,w>>2),y=Math.max(2,h>>2);this.b1.setSize(x,y);this.b2.setSize(x,y);this.b3.setSize(x,y);U.uRes.value.set(w,h)}
  pass(m,to){this.q.material=m;this.R.setRenderTarget(to);this.R.render(this.sc,this.cam)}
  render(scene,cam,o){const R=this.R;this.n=o.still?this.n+1:0;this.c.fr.value=o.still?this.n%32:0;R.setRenderTarget(this.main);R.clear();R.render(scene,cam);
    this.c.zn.value=cam.near;this.c.zf.value=cam.far;const e=cam.projectionMatrixInverse.elements;
    const A=this.pAO.uniforms;A.ip.value.set(e[0],e[5],e[12],e[13]);A.px.value.set(2/this.w,2/this.h);A.rad.value=o.rad;this.pass(this.pAO,this.ao);
    const B=this.pBl.uniforms;B.px.value.set(2/this.w,2/this.h);B.t.value=this.ao.texture;this.pass(this.pBl,this.ao2);B.t.value=this.ao2.texture;this.pass(this.pBl,this.ao);
    this.pR.uniforms.mxd.value=o.rad*3.2;this.pass(this.pR,this.r1);const X=this.pRb.uniforms;for(let i=1;i<3;i++){X.t.value=this.r1.texture;X.d.value.set(2*i/this.w,0);this.pass(this.pRb,this.r2);X.t.value=this.r2.texture;X.d.value.set(0,2*i/this.h);this.pass(this.pRb,this.r1)}this.pMx.uniforms.amt.value=o.mir??1;this.pMx.uniforms.hov.value=o.hov||0;this.pass(this.pMx,this.mix);
    const D=this.pD.uniforms;D.px.value.set(1/this.w,1/this.h);D.foc.value=o.foc;D.ap.value=o.ap*this.h/1000;D.mx.value=Math.min(18,12*this.h/1000);const Kk=this.pK.uniforms;for(const k of['foc','ap','mx'])Kk[k].value=D[k].value;Kk.px.value.copy(D.px.value);this.pass(this.pK,this.k1);this.pass(this.pK2,this.k2);this.pass(this.pD,this.dof);
    let pic=this.dof.texture;if(o.still){const Y=this.pT.uniforms,[a,b]=this.hist;Y.px.value.copy(D.px.value);Y.p.value=a.texture;Y.run.value=o.run?1:0;Y.a.value=Math.max(1/this.n,.09);this.pass(this.pT,b);this.hist=[b,a];pic=b.texture}this.pF.uniforms.t.value=pic;
    const G=this.pB.uniforms;G.th.value=1.1;G.t.value=this.dof.texture;G.d.value.set(4/this.w,0);this.pass(this.pB,this.b2);G.th.value=0;G.t.value=this.b2.texture;G.d.value.set(0,4/this.h);this.pass(this.pB,this.b3);G.t.value=this.b3.texture;G.d.value.set(10/this.w,6/this.h);this.pass(this.pB,this.b1);
    const F=this.pF.uniforms;F.ex.value=o.ex;F.tm.value=o.tm%97;F.side.value.copy(o.side);F.light.value=o.light;this.pass(this.pF,null)}
}
