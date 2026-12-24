// Lantern river. Watch the lantern; touch it only on noticing that the mind has wandered. It then rises and stays in the sky a while.
Places.river = (() => {
  const NW = 3, NA = 12;
  const frag = `
uniform vec4 La[${NW}];uniform vec4 Lb[${NW}];uniform vec4 Ar[${NA}];uniform vec4 Tp;
const float H=.50;
float cen(float t){float z=1./(t+.10);return .30*sin(z*.62+1.15)*(t+.045)/.32*.62;}
float hw(float t){return .012+.50*t+.35*t*t;}
float ridge(float x,float s){return fb(vec2(x*s,s*3.1))+.25*ns(vec2(x*s*6.,s));}
vec3 sky(vec2 p){float y=clamp((p.y-H)/(1.-H),0.,1.);
 vec3 a=mix(vec3(.60,.42,.46),vec3(.96,.55,.44),K),b=mix(vec3(.36,.29,.40),vec3(.46,.24,.43),K),d=mix(vec3(.20,.18,.29),vec3(.115,.085,.27),K);
 vec3 c=mix(a,b,ss(0.,.34,y));c=mix(c,d,ss(.22,.95,y));
 float cl=fb(vec2(p.x*2.2+T*.004,p.y*11.));c+=ss(.48,.8,cl)*vec3(.22,.10,.09)*(1.-y)*(.4+.8*K);return c;}
float tree(vec2 p,float x0,float s){ // a round-headed tree against the light
 vec2 q=(p-vec2(x0,H-.004))/s;float a=atan(q.y-.62,q.x);float r=length((q-vec2(0.,.62))*vec2(1.,.86));float e=.40+.07*ns(vec2(a*3.+x0*40.,s*90.))+.035*ns(vec2(a*11.,x0*9.));
 float cr=ss(e+.02,e-.02,r);float tr=ss(.035,.02,abs(q.x+.02*sin(q.y*6.)))*step(0.,q.y)*step(q.y,.6);return max(cr,tr);}
vec3 land(vec2 p,out float solid){ // everything standing on the horizon
 vec3 c=sky(p);solid=0.;vec3 hz=mix(vec3(.62,.45,.48),vec3(.90,.52,.45),K);
 float r1=H+.105*ridge(p.x+3.,3.2)+.015,r2=H+.075*ridge(p.x+9.,4.6)-.002,r3=H+.036*ridge(p.x+1.,8.);
 float e=1.2/R.y;c=mix(c,mix(hz,vec3(.42,.26,.42),.55),ss(e,-e,p.y-r1));c=mix(c,mix(hz,vec3(.27,.16,.33),.80),ss(e,-e,p.y-r2));
 float a3=ss(e,-e,p.y-r3);a3=max(a3,max(tree(p,-.165,.105),max(tree(p,-.235,.13),max(tree(p,.205,.12),max(tree(p,.135,.062),max(tree(p,-.40,.12),max(tree(p,.38,.14),tree(p,.52,.10))))))));
 c=mix(c,vec3(.135,.075,.20),a3);solid=a3;
 float mi=exp(-abs(p.y-H-.012)*30.)*(.35+.65*fb(vec2(p.x*4.-T*.012,p.y*18.)));c=mix(c,hz*1.02,mi*mix(.85,.38,K));return c;}
vec4 lantern(vec2 q){ // q: 1 unit = lantern height; returns colour and cover
 q.y-=.5;float r=.10;vec2 w=vec2(.30+.045*cos(q.y*2.6),.44);vec2 d=abs(q)-w+r;float s=length(max(d,0.))+min(max(d.x,d.y),0.)-r;float a=ss(.012,-.012,s);
 float g=exp(-dot(q-vec2(0.,-.12),q-vec2(0.,-.12))*5.);vec3 c=mix(vec3(.93,.34,.20),vec3(1.,.86,.54),g);
 c*=1.-.13*ss(.30,.5,abs(fract(q.y*6.+.02*sin(q.x*9.))-.5))*(1.-g*.6);c*=.80+.30*cos(q.x*3.4);
 float cap=ss(.012,-.012,max(abs(abs(q.y)-.425)-.028,abs(q.x)-.235));c=mix(c,vec3(.30,.10,.12),cap*.85);a=max(a,cap);return vec4(c,a);}
vec3 scene(vec2 f){
 vec2 p=vec2((f.x-.5*R.x+.013)/R.y,f.y/R.y);vec3 c;float so;float px=1./R.y;
 if(p.y>=H){c=land(p,so);c+=(stars(p,42.,.26*ss(.30,1.,K),1.15*D*px)+stars(p+2.,90.,.16*ss(.5,1.,K),.8*D*px)*.6)*vec3(1.,.93,.92)*ss(H+.12,H+.34,p.y)*(1.-so);
  vec2 mv=p-vec2(min(.13,R.x*px*.3),.885);float mo=ss(.0225,.0205,length(mv))*ss(.0185,.0205,length(mv-vec2(-.010,.006)));c+=ss(.2,.8,K)*(mo*vec3(1.,.92,.82)*.85+vec3(.5,.35,.4)*.10*exp(-length(mv)*22.));}
 else{float t=H-p.y,ce=cen(t),w=hw(t),sd=abs(p.x-ce)-w;float v=log(t+.010);
  float sx=3.4/(t+.05);float n=(ns(vec2(p.x*sx,v*16.+T*.22))-.5)+.55*(ns(vec2(p.x*sx*2.4+T*.06,v*34.+T*.36))-.5);
  for(int i=0;i<1;i++){vec2 d=(f-Tp.xy)/R.y;d.y*=1.+.16/(t+.05);float l=length(d),e=l-Tp.z*.055;n+=Tp.w*exp(-e*e*2600.)*cos(e*190.)*1.1;}
  float ed=(ns(vec2(p.x*30./(1.+t*4.),v*20.))-.5)*.05*(t+.03);
  float bank=ss(-.003-.004*t,.003+.004*t,sd+ed);
  vec2 m=vec2(p.x+n*.035*(.3+t),H+t*(.92+.2*t)+n*.085*(t+.10));float so2;c=land(m,so2)*mix(vec3(.88,.86,.92),vec3(.42,.42,.62),ss(.0,.48,t));
  c+=sq(max(n,0.))*vec3(.34,.20,.20)*(.2+t);
  for(int i=0;i<${NW};i++){vec4 a=La[i],b=Lb[i];if(b.x<.004)continue;float s=a.z;vec2 q=vec2(p.x-a.x+n*.16*s,a.y-p.y)/s;
   if(q.y>-.1&&q.y<2.6&&abs(q.x)<1.3){vec4 l=lantern(vec2(q.x+sin(q.y*9.-T*.8)*.02*q.y,q.y*.95));c=mix(c,l.rgb*.80,l.a*b.x*.55*ss(1.15,.1,q.y));}
   float gx=(p.x-a.x+n*.30*s)/(s*(.34+.24*max(q.y,0.))),gy=q.y;c+=vec3(1.,.50,.24)*b.x*b.y*.42*exp(-gx*gx)*exp(-max(gy,0.)*.62)*step(-.25,gy)*(.75+n*1.3);}
  for(int i=0;i<${NA};i++){vec4 a=Ar[i];if(a.w<.004)continue;float yy=2.*H-a.y+.0;float s=.008+a.z*.4;float gx=(p.x-a.x+n*.05*(.25+t))/s;c+=vec3(1.,.56,.30)*a.w*.24*exp(-gx*gx)*exp(-abs(p.y-yy)*9.)*(.7+n*1.3);}
  vec3 gr=mix(vec3(.17,.105,.20),vec3(.065,.035,.105),ss(.0,.22,t));float g1=ns(vec2(p.x*sx*9.,v*24.+ns(vec2(p.x*sx*3.,v*9.))*3.)),g2=ns(vec2(p.x*sx*1.1+4.,v*7.));gr*=.62+.42*g1+.55*g2;gr+=vec3(.14,.07,.10)*ss(.035+.10*t,0.,sd+ed)*(.35+.65*K)*ss(.35,.8,g1)*ss(.42,.12,t);
  for(int i=0;i<${NW};i++){vec4 a=La[i],b=Lb[i];vec2 d=(p-a.xy)/a.z;gr+=vec3(.50,.20,.09)*b.x*b.y*.35*exp(-dot(d,d)*.35);}
  c=mix(c,gr,bank);
  float mi=exp(-t*26.)*(.4+.6*fb(vec2(p.x*4.-T*.012,p.y*18.)));c=mix(c,mix(vec3(.62,.45,.48),vec3(.90,.52,.45),K),mi*mix(.80,.34,K));}
 // reeds close by
 for(int k=0;k<2;k++){float sg=k==0?-1.:1.,ew=.5*R.x*px;float bx=(p.x*sg-ew+.095);for(int j=0;j<9;j++){float fj=float(j),h=h2(vec2(fj,float(k)+2.));
   float x0=.012*fj+.010*h,ht=.10+.17*h*(.4+.6*ss(0.,.06,x0));float y=p.y/ht;if(y>1.06)continue;float bend=(.030*h+.008*sin(T*.5+fj*1.3+p.y*3.))*y*y*(h>.5?-1.:.6);
   float wd=.0026*(1.-y*y*.85)+.0004;float a=ss(wd+px,wd-px,abs(bx-x0-bend));if(h>.62)a=max(a,ss(.0052+px,.0052-px,length(vec2(bx-x0-bend,(p.y-ht*.93)*.20))-.0*h));c=mix(c,vec3(.055,.028,.095),a*step(p.y,ht*1.06));}}
 for(int i=0;i<${NW};i++){vec4 a=La[i],b=Lb[i];if(b.x<.004)continue;vec2 d=(p-a.xy);float rt=a.w;d=mat2(cos(rt),-sin(rt),sin(rt),cos(rt))*d;vec2 q=d/a.z;vec2 gc=q-vec2(0.,.45);float gd=dot(gc,gc);
  c+=vec3(1.,.50,.22)*b.x*b.y*(.34*exp(-gd*1.15)+.10*exp(-gd*.16));if(abs(q.x)<.6&&q.y>-.1&&q.y<1.1){vec4 l=lantern(q);c=mix(c,l.rgb*(.80+.38*b.y),l.a*b.x);}
  c+=b.z*vec3(1.,.80,.55)*exp(-sq((sqrt(gd)-.55-1.0*b.w)*3.4))*.35;}
 for(int i=0;i<${NA};i++){vec4 a=Ar[i];if(a.w<.004)continue;vec2 q=(p-a.xy)/a.z;vec2 gc=q-vec2(0.,.45);float gd=dot(gc,gc);c+=vec3(1.,.52,.26)*a.w*(.42*exp(-gd*1.5)+.13*exp(-gd*.12));if(abs(q.x)<.6&&q.y>-.1&&q.y<1.1){vec4 l=lantern(q);c=mix(c,l.rgb*1.1,l.a*min(1.,a.w*1.4));}}
 return c;}`;
  const H = .50, cen = t => .30 * Math.sin(1 / (t + .10) * .62 + 1.15) * (t + .045) / .32 * .62;
  const LIFE = 62; // seconds for one lantern to drift from the near water to the far bend
  let K = .1, now = 0, water = [], air = [], ripple = [0, 0, 0, 0], lastTouch = -9, aspect = .5, released = 0;
  const La = new Float32Array(NW * 4), Lb = new Float32Array(NW * 4), Ar = new Float32Array(NA * 4);
  const add = (s = -.03) => water.push({ s, off: (Math.random() - .5) * .5, ph: Math.random() * 6, a: 0, ring: 0, rt: 0 });
  const place = l => { const u = clamp(l.s + .03, 0, 1.03) / 1.03, t = .345 * Math.pow(1 - u, 1.75) + .011; const sc = (t + .012) * .43; const lim = aspect * .5 - sc * .42; l.t = t; l.sc = sc; l.x = clamp(cen(t) + l.off * (.03 + .30 * t) + Math.sin(now * .21 + l.ph) * .012 * (t + .1) * 3, -lim, lim); l.y = H - t + Math.sin(now * .6 + l.ph) * .010 * sc * 3; };
  const me = {
    title: 'Lantern river', focus: .545, poster: .85, color: '#2a1838', frag,
    how: 'Rest your eyes on the lantern. When you notice your mind has wandered, touch it. That’s all. Noticing is the whole game.',
    get K() { return K; }, set K(v) { K = v; },
    enter() { water = water.filter(l => l.s < .5).slice(0, 1); if (!water.length) add(.16); lastTouch = -9; },
    down(px, py) {
      const [w, h] = App.size, x = (px - w / 2) / h, y = py / h, css = 1 / (h / App.dpr); let hit = null, best = 1e9;
      for (const l of water) { if (l.a < .3) continue; const d = Math.hypot(l.x - x, l.y + l.sc * .45 - y), r = Math.max(46 * css, l.sc * .85); if (d < r && d < best) { best = d; hit = l; } }
      const gap = now - lastTouch; lastTouch = now;
      if (hit) {
        water.splice(water.indexOf(hit), 1); released++; const side = released % 2 ? 1 : -1;
        air.push({ x0: hit.x, y0: hit.y, s0: hit.sc, x1: side * (.04 + .16 * Math.random()) * Math.min(1, aspect * 2.1), y1: .67 + .20 * Math.random(), s1: .013 + .012 * Math.random(), u: 0, a: 1, ph: Math.random() * 6, age: 0 });
        while (air.length > NA) air.shift(); K = Math.min(1, K + .05); Sound.bowl(hit.x * 2); me.noticed = true; return true;
      }
      if (y < H) ripple = [px, py, 0, .9]; if (gap < 1.1) K = Math.max(.04, K - .04); return false;
    },
    move() { }, up() { },
    key() { const l = water.filter(l => l.a > .3)[0]; if (l) { const [w, h] = App.size; me.down(l.x * h + w / 2, (l.y + l.sc * .45) * h); } },
    step(dt, active) {
      now += dt; aspect = App.size[0] / App.size[1]; if (active) K = Math.min(1, K + dt / 170);
      ripple[2] += dt; ripple[3] *= Math.exp(-dt * 1.1); if (ripple[3] < .004) ripple[3] = 0;
      for (const l of water) { l.s += dt / LIFE * App.pace; l.a = ease(l.a, l.s > .97 ? 0 : 1, dt, l.s > .97 ? 1.2 : 2.2); place(l); l.rt = Math.sin(now * .5 + l.ph) * .045; }
      water = water.filter(l => l.s < 1.06); const newest = water[water.length - 1]; if ((!newest || newest.s > .80) && water.length < NW) add();
      for (const l of air) { l.age += dt; l.u = Math.min(1, l.u + dt / 17); if (l.age > 260 || air.length > NA - 1 && l === air[0]) l.a = Math.max(0, l.a - dt / 20); } air = air.filter(l => l.a > 0);
      La.fill(0); Lb.fill(0); Ar.fill(0);
      water.slice(0, NW).forEach((l, i) => { La.set([l.x, l.y, l.sc, l.rt], i * 4); Lb.set([l.a, .86 + .14 * Math.sin(now * .63 + l.ph), 0, 0], i * 4); });
      air.forEach((l, i) => { const e = l.u * l.u * (3 - 2 * l.u), up = 1 - Math.pow(1 - l.u, 1.7), x = mix(l.x0, l.x1, e) + Math.sin(now * .16 + l.ph) * .010 * e, y = mix(l.y0, l.y1, mix(e, up, .3)) + Math.sin(now * .11 + l.ph) * .006 * e, z = mix(l.s0, l.s1, Math.pow(e, .8)); Ar.set([x, y, z, l.a * mix(.9, .60 + .12 * Math.sin(now * .5 + l.ph), e)], i * 4); });
      Sound.river(K);
    },
    draw(p) { p.arr('La', '4', La); p.arr('Lb', '4', Lb); p.arr('Ar', '4', Ar); p.set('Tp', ...ripple); },
    settle() { aspect = App.size[0] / App.size[1]; water = []; add(.52); water[0].a = 1; water[0].off = 0; },
    get spot() { const l = water[0]; return l && { x: l.x, y: l.y + l.sc * .45, a: l.a, s: l.s }; }, get air() { return air.length; }
  };
  return me;
})();
