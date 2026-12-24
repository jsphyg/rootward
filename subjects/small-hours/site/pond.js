// Night pond. Each touch makes a ripple and a note. Slow touches bring fish and fireflies; quick ones send them off for a while.
Places.pond = (() => {
  const NR = 12, NF = 6, NP = 7, NL = 14;
  const frag = `
uniform vec4 Rp[${NR}];uniform vec4 Fi[${NF}];uniform vec4 Fc[${NF}];uniform vec4 Pa[${NP}];uniform vec4 Pb[${NP}];uniform vec3 Fl[${NL}];uniform vec3 Z;
vec3 koi(vec2 q,float k,out float a){ // q along the fish, head at +x, length 1
 a=0.;float x=q.x;if(x<-.64||x>.60||abs(q.y)>.42)return vec3(0);
 float w=x>-.34?.125*pw(max(0.,1.-pw(abs((x-.12)/.47),2.3)),.62):0.;w=max(w,.032*ss(.10,-.1,x)*step(-.40,x));
 float b=ss(.014,-.014,abs(q.y)-w);
 float tx=clamp((-.33-x)/.28,0.,1.),tail=tx>0.?ss(.02,-.02,abs(abs(q.y)-.075*tx)-.062*tx)*(1.-.35*tx):0.;
 vec2 fp=vec2(x-.16,abs(q.y)-.10);fp=mat2(.72,-.69,.69,.72)*fp;float fin=ss(1.1,.75,length(fp*vec2(9.,17.)+vec2(.55,-.1)));
 a=max(b,max(tail*.62,fin*.5));float pt=ns(vec2(x*4.6+k*17.,q.y*7.+k*5.));
 vec3 wh=vec3(.93,.90,.84),co=k<.34?vec3(.93,.36,.16):k<.67?vec3(.92,.66,.28):vec3(.86,.22,.17);
 vec3 c=mix(wh,co,ss(.43,.53,pt+(k<.67&&k>.34?.3:0.)));c*=.68+.32*sqrt(max(0.,1.-sq(q.y/(w+.001))))*b+.2*(1.-b);
 float ey=length(vec2(x-.41,abs(q.y)-.048));c*=1.-.8*ss(.016,.008,ey);return c;}
vec3 scene(vec2 f){
 float S=min(R.x,R.y*.62);vec2 p=f/S,dim=R/S;
 vec2 G=vec2(0);float hh=0.;
 for(int i=0;i<${NR};i++){vec4 r=Rp[i];if(r.w<=.002)continue;vec2 d=p-r.xy;float l=length(d)+1e-4,e=l-r.z*.17,w=.030+.016*r.z;if(abs(e)>w*2.6)continue;
  float en=exp(-e*e/(w*w)),k=74.;float a=r.w*en/(1.+l*1.5);G+=d/l*a*(-sin(e*k)*1.-cos(e*k)*e/(w*w)*2./k);hh+=a*cos(e*k);}
 vec2 am=vec2(ns(p*7.+T*.13)-ns(p*7.+vec2(.6,0.)+T*.13),ns(p*7.+vec2(4.,T*.11))-ns(p*7.+vec2(4.,.6+T*.11)))*.10;
 vec2 g=G+am;vec2 q=p+g*.028;
 // the bottom of the pond and what swims there
 float mud=fb(q*3.2);vec3 c=mix(vec3(.012,.050,.052),vec3(.030,.115,.100),mud*(.6+.5*K));
 float ca=1.-abs(ns(q*6.5+T*.09)-ns(q*6.5+9.-T*.07))*2.6;c+=pw(ca,3.)*vec3(.018,.060,.050)*(.25+.75*K)*ns(q*2.3+3.)*1.4;
 for(int i=0;i<${NF};i++){vec4 a=Fi[i],b=Fc[i];if(b.x<.01)continue;vec2 d=(q-a.xy)/b.y;if(dot(d,d)>.55)continue;
  float cs=cos(a.z),sn=sin(a.z);vec2 l=vec2(d.x*cs+d.y*sn,-d.x*sn+d.y*cs);vec2 sh=l+vec2(.05,.09);
  float am2=.055*ss(.35,-.6,l.x)+.006;l.y+=sin(l.x*5.2+a.w)*am2;l.y-=b.w*l.x*l.x*.5;float al;vec3 k=koi(l,b.z,al);
  sh.y+=sin(sh.x*5.2+a.w)*am2;c*=1.-.45*b.x*exp(-sq(sh.y*8.)-sq(sh.x*2.6));
  c=mix(c,k*(.62+.32*K)*vec3(.80,.95,.92),al*b.x*.92);}
 c*=.92;
 // sky in the surface
 vec2 mpos=vec2(dim.x*.62,dim.y*.62);vec2 m=p+g*.42-mpos;float md=length(m);
 vec3 rf=vec3(.035,.075,.105)*(.7+.5*ss(1.6,0.,md));rf+=vec3(.75,.86,.80)*(.16*exp(-md*4.6)+.10*exp(-md*12.));
 float mr=ss(.064,.050,md);rf+=vec3(.90,.92,.80)*mr*(.56+.30*ss(.35,.75,fb(m*30.+3.)));
 rf+=(stars(p+g*.25,11.,.22+.3*K,.0034)+stars(p+g*.25+5.,24.,.10+.25*K,.0022)*.7)*vec3(.8,.92,1.)*.75;
 c+=rf;
 float li=dot(g,normalize(vec2(.55,.83)));c+=max(li,0.)*vec3(.42,.60,.56)*.62;c-=max(-li,0.)*c*.75;
 // leaves and flowers
 for(int i=0;i<${NP};i++){vec4 a=Pa[i],b=Pb[i];vec2 d=(p-a.xy)/a.z;float l=length(d);
  float shd=length(d+vec2(.10,.14));c*=1.-.55*ss(1.12,.86,shd);if(l>1.45)continue;
  float an=atan(d.y,d.x),da=abs(mod(an-a.w+3.14159,6.28318)-3.14159);float ed=1.+.022*sin(an*7.+a.w*9.)+.012*sin(an*13.);
  float aa=2.2/(a.z*S);float cut=ss(.0,aa*3.,da-(.17*ss(.0,.5,l)+.02))+ss(.09,.0,l);float in1=ss(ed+aa,ed-aa,l)*min(cut,1.);
  if(in1>0.){float ve=pw(abs(cos(an*6.5+a.w)),26.)*ss(.05,.3,l)*(1.-l*.6);
   vec3 k=mix(vec3(.055,.205,.120),vec3(.10,.30,.165),l*.7+.35*ns(d*3.+a.w*4.))*(.75+.5*K);k+=ve*vec3(.05,.10,.06);
   k+=ss(.86,1.,l)*vec3(.10,.16,.11)*(.5+.5*dot(d,vec2(.55,.83)));k*=.80+.25*dot(d,vec2(.55,.83))+b.w*1.2;c=mix(c,k,in1);}
  if(b.x>.5){vec2 fd=d-vec2(cos(a.w+3.14),sin(a.w+3.14))*.26;float fl=length(fd)/.62,fa=atan(fd.y,fd.x);
   if(fl<1.5){c*=1.-.35*ss(1.05,.3,length(fd+vec2(.07,.10))/.62)*in1;
    for(int j=0;j<3;j++){float jf=float(j),op=mix(.20,1.,ss(0.,1.,b.y*1.25-jf*.12)),rr=(1.-jf*.25)*mix(.42,1.,op);
     float s2=fa+jf*.41,ph=mod(s2,.7854)-.3927;float wd=.40*mix(.55,1.,op),pr=fl/rr;float sp=abs(ph)/wd;
     float shape=pr+pw(sp,2.1)*.62;float pe=ss(1.+aa*3.,1.-aa*3.,shape);
     vec3 pc=mix(vec3(.99,.93,.90),vec3(.93,.52,.62),ss(.25,1.05,pr)*(1.-jf*.18));pc*=.60+.18*jf+.22*ss(1.,.2,sp)+.14*K;pc*=1.-.22*ss(.55,1.,sp)*ss(.2,.6,pr);c=mix(c,pc,pe);}
    float ce=ss(.20,.14,fl)*ss(.3,.8,b.y);c=mix(c,vec3(.97,.80,.36)*(.8+.3*ns(fd*50.)),ce);}}
 }
 for(int i=0;i<${NL};i++){vec3 a=Fl[i];if(a.z<.004)continue;vec2 d=p-a.xy;float l2=dot(d,d);if(l2>.09)continue;
  c+=a.z*(vec3(.95,.98,.45)*exp(-l2*26000.)*1.1+vec3(.62,.85,.25)*(.38*exp(-l2*2600.)+.085*exp(-l2*150.)*ss(.09,.03,l2)));}
 vec2 v=f/R-.5;c*=1.-.62*dot(v,v)*1.5;
 return c;}`;
  const rp = new Float32Array(NR * 4), fi = new Float32Array(NF * 4), fc = new Float32Array(NF * 4), pa = new Float32Array(NP * 4), pb = new Float32Array(NP * 4), fl = new Float32Array(NL * 3);
  let W = 1, H = 2, now = 0, K = .1, last = -99, flee = 0, ax = .5, ay = 1, next = 0, touched = false, echoes = [], S = 1;
  const pads = [[.17, .17, .145, 1.2, 1], [.88, .10, .105, 4, 0], [.93, .44, .125, 2.6, 1], [.05, .57, .10, .3, 0], [.80, .83, .15, 5.2, 1], [.20, .90, .115, .9, 0], [.40, .07, .075, 2.1, 0]].map(([x, y, r, a, f], i) => ({ x, y, r, a, f, bob: 0, i }));
  const fish = [...Array(NF)].map((_, i) => ({ x: i % 2 ? -.3 : 1.3, y: .4 + i * .25, h: i % 2 ? 0 : Math.PI, ph: i * 2, v: .04, a: 0, len: [.30, .25, .33, .22, .28, .24][i], k: [.1, .5, .8, .2, .9, .6][i], turn: 0 }));
  const flies = [...Array(NL)].map((_, i) => ({ s: i * 7.31, a: 0 }));
  const SC = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.26, 739.99, 880, 987.77]; // D E F# A B: any of these sound well together
  const layout = () => { const R = App.size; S = Math.min(R[0], R[1] * .62); const w = R[0] / S, h = R[1] / S; if (Math.abs(w - W) + Math.abs(h - H) > .01) { W = w; H = h; } };
  const drop = (x, y, s) => { rp.set([x, y, 0, s], next * 4); next = (next + 1) % NR; };
  const me = {
    title: 'Night pond', focus: .67, poster: .85, color: '#06191a', frag,
    how: 'Touch the water and wait for the ripple to go. Quick touches send the fish away for a while. Slow ones bring them back.',
    get K() { return K; }, set K(v) { K = v; },
    enter() { touched = false; last = -99; flee = 0; },
    down(px, py) {
      layout(); const x = px / S, y = py / S, gap = now - last; last = now; touched = true;
      const quick = gap < .9; if (quick) { K = Math.max(.02, K - .09); flee = Math.min(1, flee + .4); } else { K = Math.min(1, K + .065 * sstep(.9, 3.5, gap)); ax = x; ay = y; }
      const amp = quick ? .55 : 1; drop(x, y, amp);
      const n = clamp(Math.floor(clamp(y / H * .8 + x / W * .2) * SC.length), 0, SC.length - 1); Sound.note(SC[n], quick ? .35 : .8, (x / W - .5) * 1.1);
      // when the ripple reaches a leaf, the leaf answers very quietly
      for (const p of pads) { const d = Math.hypot(p.x * W - x, p.y * H - y); if (d > p.r && d < 1.0) echoes.push({ at: now + (d - p.r * .5) / .17, p, v: amp * .20 * (1 - d / 1.1) }); }
      if (echoes.length > 24) echoes.splice(0, echoes.length - 24);
    },
    move() { }, up() { },
    step(dt, active) {
      layout(); now += dt; if (active && touched) K = Math.min(1, K + dt * .006); flee = Math.max(0, flee - dt / 5);
      for (let i = 0; i < NR; i++) if (rp[i * 4 + 3] > 0) { rp[i * 4 + 2] += dt; rp[i * 4 + 3] *= Math.exp(-dt * .52); if (rp[i * 4 + 3] < .004) rp[i * 4 + 3] = 0; }
      for (const e of echoes) if (!e.done && e.at <= now) { e.done = true; e.p.bob = 1; if (active) Sound.note(SC[(e.p.i * 3 + 2) % SC.length] / (e.p.i % 2 ? 1 : 2), e.v, (e.p.x - .5) * 1.2); }
      echoes = echoes.filter(e => !e.done);
      fish.forEach((f, i) => {
        const here = K > .10 + i * .135 && flee < .5; f.a = ease(f.a, here ? 1 : 0, dt, here ? 3.5 : 1.8);
        let tx, ty; if (here) { const an = now * .10 * (i % 2 ? 1 : -1) + i * 1.7, r = .20 + .07 * (i % 3); tx = clamp(mix(ax, W / 2, .35) + Math.cos(an) * r * 1.2, .12, W - .12); ty = clamp(mix(ay, H * .5, .25) + Math.sin(an) * r * 1.7, .15, H - .15); } else { tx = f.x < W / 2 ? -.5 : W + .5; ty = f.y; }
        const want = Math.atan2(ty - f.y, tx - f.x); let da = Math.atan2(Math.sin(want - f.h), Math.cos(want - f.h)) + Math.sin(now * .31 + i * 2.1) * .35;
        f.turn = ease(f.turn, clamp(da, -1, 1) * .55, dt, .9); f.h += f.turn * dt;
        f.v = ease(f.v, here ? .040 + .016 * Math.sin(now * .23 + i) : .11, dt, 1.2); f.x += Math.cos(f.h) * f.v * dt; f.y += Math.sin(f.h) * f.v * dt; f.ph += dt * (1.1 + f.v * 34);
        fi.set([f.x, f.y, f.h, f.ph], i * 4); fc.set([f.a, f.len, f.k, clamp(f.turn * 1.3, -.7, .7)], i * 4);
      });
      pads.forEach((p, i) => { p.bob = Math.max(0, p.bob - dt * .55); const b = Math.sin(p.bob * 9) * p.bob * .05; pa.set([p.x * W + Math.sin(now * .17 + i * 2) * .006, p.y * H + Math.cos(now * .13 + i) * .006 + b * .1, p.r, p.a + Math.sin(now * .08 + i) * .05], i * 4); pb.set([p.f, sstep(.12, .85, K - i * .03), 0, b], i * 4); });
      flies.forEach((f, i) => { const on = K > .14 + i * .055 ? 1 - flee * .9 : 0; f.a = ease(f.a, on, dt, 2.5); const t = now * .11 + f.s, pul = .5 + .5 * Math.sin(now * (.75 + .3 * Math.sin(f.s)) + f.s * 3); fl.set([W * (.5 + .47 * Math.sin(t * .9 + f.s) * Math.cos(t * .37)), H * (.5 + .46 * Math.sin(t * .53 + f.s * 2.1)), f.a * (.12 + .88 * pul * pul)], i * 3); });
      Sound.pond(K);
    },
    draw(p) { p.arr('Rp', '4', rp); p.arr('Fi', '4', fi); p.arr('Fc', '4', fc); p.arr('Pa', '4', pa); p.arr('Pb', '4', pb); p.arr('Fl', '3', fl); },
    settle() { layout(); fish.forEach((f, i) => { f.a = i < 5 ? 1 : 0; f.x = W * (.3 + .13 * i); f.y = H * (.60 + .05 * (i % 3)); f.h = i * 1.3; }); ax = W * .5; ay = H * .66; flies.forEach(f => f.a = 1); drop(W * .33, H * .66, .8); },
    get fish() { return fish.filter(f => f.a > .5).length; }, get flee() { return flee; }
  };
  return me;
})();
