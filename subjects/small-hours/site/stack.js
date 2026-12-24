// Stone stack. Lift a stone, carry it slowly, let it down. It settles by itself; if it can't stay, it slides back into the water.
Places.stack = (() => {
  const NS = 8, NR = 6;
  const frag = `
uniform vec4 Sa[${NS}];uniform vec4 Sb[${NS}];uniform vec4 Rp[${NR}];uniform vec4 Bs;
const float H=.40;
float ridge(float x,float s,float o){float a=0.;for(float k=-1.;k<2.;k++){float id=floor(x*s+o)+k,h=h2(vec2(id,s+o));float u=(x*s+o-id-.5-(h-.5)*.6)/(.44+.24*h2(vec2(id,s+4.)));float dm=(.35+.65*h)*pw(1.-u*u*.92,.75);a+=pw(dm,5.);}return pw(a,.2)+.05*ns(vec2(x*s*9.,o))+.025*ns(vec2(x*s*25.,o));}
vec3 sky(vec2 p){float y=clamp((p.y-H)/(1.-H),0.,1.);vec3 c=mix(mix(vec3(.74,.79,.77),vec3(.985,.865,.745),K),mix(vec3(.52,.62,.64),vec3(.56,.72,.725),K),pw(y,.75));
 vec2 M=vec2(min(.085,R.x/R.y*.2),mix(.52,.755,ss(.05,.95,K)));float d=length(p-M);c+=mix(vec3(.10),vec3(.28,.17,.07),K)*exp(-d*4.5);c=mix(c,mix(vec3(.90,.90,.86),vec3(1.,.965,.88),K),ss(.0365,.0345,d)*mix(.45,.96,K));
 float cl=fb(vec2(p.x*1.6+T*.004,p.y*7.));c=mix(c,vec3(.93,.92,.89),ss(.48,.78,cl)*.45*(1.-.4*K));return c;}
vec3 back(vec2 p){float px=1.5/R.y;vec3 c=sky(p);vec3 mi=mix(vec3(.80,.835,.82),vec3(.965,.885,.80),K);
 for(int i=0;i<3;i++){float f=float(i);float r=H+(.30-.085*f)*ridge(p.x+f*.7,3.1+f*1.6,f*3.7+1.)*(i==0?1.:.92)+.004;vec3 m=mix(mi,mix(vec3(.30,.43,.45),vec3(.235,.415,.425),K),.32+.22*f);float dp=clamp((p.y-H)/(.05+.18*(1.-f*.25)),0.,1.);m=mix(mi,m,mix(.35+.12*f,1.,dp));c=mix(c,m,ss(px,-px,p.y-r));}
 float fo=exp(-abs(p.y-H-.01)*26.)*(.4+.6*fb(vec2(p.x*3.-T*.012,p.y*16.)));c=mix(c,mi*1.03,fo*mix(.9,.62,K));return c;}
vec4 stone(vec2 q,vec4 b,float px){ // q from the middle; b half width, half height, turn, seed
 float cs=cos(b.z),sn=sin(b.z);q=vec2(q.x*cs+q.y*sn,-q.x*sn+q.y*cs);vec2 u=q/b.xy;if(abs(u.x)>1.15||abs(u.y)>1.25)return vec4(0.);
 float sd=b.w;float an=atan(u.y,u.x);float r=pw(pw(abs(u.x),2.35)+pw(abs(u.y),2.15),.44)*(1.+.028*sin(an*2.+sd*3.)+.020*sin(an*3.+sd*7.));float a=ss(1.+px/b.y*1.1,1.-px/b.y*1.1,r);if(a<=0.)return vec4(0.);
 float z=sqrt(max(0.,1.-r*r*.97));vec3 N=normalize(vec3(u*vec2(.75,1.)*(.55+.45*r),z*.95+.12));vec2 g=q/b.x;N.xy+=(vec2(ns(g*9.+sd*9.),ns(g*9.+sd*9.+40.))-.5)*.20;N=normalize(N);
 float hu=fract(sd*.37);vec3 c=hu<.25?vec3(.47,.485,.50):hu<.5?vec3(.60,.565,.52):hu<.75?vec3(.385,.420,.435):vec3(.68,.655,.62);c*=.84+.30*fb(g*5.+sd*11.);c*=.94+.12*ns(g*60.);float vn=abs(q.y/b.y*.7+.35*sin(g.x*2.4+sd*5.)+(ns(g*4.+sd)-.5)*.5-.12);c=mix(c,vec3(.86,.845,.81),ss(.075,.02,vn)*step(.5,fract(sd*1.7))*.62);
 float df=max(0.,dot(N,normalize(vec3(.30,.78,.55))));vec3 am=mix(vec3(.50,.555,.57),vec3(.545,.525,.52),K);c*=am*(.72+.25*N.y)+mix(vec3(.62,.64,.62),vec3(.92,.77,.60),K)*df*.86;return vec4(c,a);}
vec3 scene(vec2 f){
 vec2 p=vec2((f.x-.5*R.x+.013)/R.y,f.y/R.y);float px=1./R.y;vec3 c;
 if(p.y>H)c=back(p);
 else{float t=H-p.y,v=log(t+.012),sx=3.6/(t+.06);float n=(ns(vec2(p.x*sx,v*15.+T*.20))-.5)+.5*(ns(vec2(p.x*sx*2.4+T*.05,v*33.+T*.33))-.5);
  for(int i=0;i<${NR};i++){vec4 r=Rp[i];if(r.w<.003)continue;vec2 d=(p-r.xy)*vec2(1.,3.1);float l=length(d),e=l-r.z*.085,w=.010+.007*r.z;n+=r.w*exp(-e*e/(w*w))*cos(e*230.)*2.3;}
  vec2 m=vec2(p.x+n*.030*(.3+t),H+t*.98+n*.075*(t+.10));c=back(m)*mix(vec3(.96),mix(vec3(.60,.72,.74),vec3(.66,.72,.70),K),ss(.0,.40,t));c+=n*mix(.05,.10,K)*vec3(1.,.95,.86);
  // the stack upside down in the water
  float wl=Bs.y;if(p.y<wl){for(int i=0;i<${NS};i++){vec4 a=Sa[i],b=Sb[i];if(a.z<.01||a.w<.5)continue;vec2 q=vec2(p.x+n*.020-a.x,(2.*wl-p.y)*1.+n*.018-a.y);vec4 s=stone(q,vec4(b.xy,b.z,b.w),px*3.);c=mix(c,s.rgb*vec3(.60,.70,.72),s.a*.60*a.z*ss(.42,.0,wl-p.y));}
   vec2 q=vec2(p.x+n*.02-Bs.x,(2.*wl-p.y)+n*.018-Bs.y);float a=ss(1.04,.94,length(q/vec2(Bs.z,.034)));c=mix(c,vec3(.21,.27,.28),a*.55*step(p.y,wl));}
  c=mix(c,mix(vec3(.36,.47,.49),vec3(.40,.47,.46),K),ss(.20,.44,t)*.38);
  // the river bed near the shore
  float sh=ss(.17,.02,p.y+(ns(vec2(p.x*6.,2.))-.5)*.05);vec2 bq=vec2(p.x+n*.008,p.y*1.9)*34.;vec2 id=floor(bq);float md=9.,mh=0.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=id+vec2(i,j);vec2 o=g+vec2(h2(g),h2(g+7.));float d=length(bq-o)/(.55+.35*h2(g+3.));if(d<md){md=d;mh=h2(g+15.);}}
  vec3 pb=mix(mix(vec3(.33,.37,.36),vec3(.56,.52,.45),mh),vec3(.44,.49,.48),.25)*(1.08-.45*md*md);c=mix(c,pb*mix(vec3(.80,.90,.90),vec3(1.,.94,.84),K),sh*.80);c+=sh*pw(1.-abs(n)*2.4,5.)*.05;}
 // the flat rock that carries them
 {vec2 q=p-vec2(Bs.x,Bs.y-.006);float w=Bs.z;float tp=.006+.004*ns(vec2(p.x*20.,3.));float u=q.x/w;float up=tp*.4+.0355*pw(1.-u*u,.36);float a=ss(px,-px,abs(u)-1.+.02*ns(vec2(q.y*90.,1.)))*ss(px,-px,q.y-up)*ss(-.018-px,-.018+px*2.,q.y+.004*sin(u*7.));vec3 k=mix(vec3(.25,.29,.30),vec3(.50,.51,.49),ss(-.014,.036,q.y))*(.80+.36*fb(p*vec2(30.,60.)));k*=mix(vec3(.95,1.,1.02),vec3(1.12,1.,.88),K);c=mix(c,k,a);c+=ss(.004,.0,abs(q.y+.018+.003*sin(p.x*60.+T*.7)))*step(abs(u),1.04)*.13;}
 for(int i=0;i<${NS};i++){vec4 a=Sa[i],b=Sb[i];if(a.z<.01)continue;vec2 q=p-a.xy;
  vec2 cq=vec2(q.x/(b.x*.82),(q.y+b.y*.98)/(b.y*.42));c*=1.-.42*a.z*exp(-dot(cq,cq)*1.6)*(a.w>.5?1.:.55); // where it touches what's under it
  vec4 s=stone(q,b,px);vec3 k=s.rgb;if(a.w<.5)k=mix(k*vec3(.70,.80,.82),c,.12+.30*ss(.0,-.9,q.y/b.y));c=mix(c,k,s.a*a.z);
  if(a.w<.5){float e=abs(length(q/vec2(b.x*1.03,b.y*.55)+vec2(0.,.42))-1.);c+=.10*ss(.06,.0,e)*step(q.y,b.y*.2)*a.z;}}
 float mi=exp(-abs(p.y-H+.015)*19.)*fb(vec2(p.x*2.6+T*.016,p.y*12.+T*.01));c=mix(c,mix(vec3(.84,.865,.85),vec3(.985,.91,.83),K),mi*mix(.62,.34,K));
 vec2 v=f/R-.5;c*=1.-.20*dot(v,v);return c;}`;
  const Sa = new Float32Array(NS * 4), Sb = new Float32Array(NS * 4), Rp = new Float32Array(NR * 4);
  let K = .12, now = 0, held = null, hx = 0, hy = 0, asp = .48, base = { x: 0, y: .315, w: .15 }, pile = [], rn = 0, met = false;
  const wh = [.112, .098, .086, .076, .066, .056, .047], hh = [.034, .032, .030, .027, .025, .022, .020];
  const stones = wh.map((w, i) => ({ i, w, h: hh[i], x: 0, y: 0, vx: 0, vy: 0, a: 0, ta: 0, seed: [.31, 1.62, .83, 2.27, 3.05, .52, 1.17][i], st: 'shore', t: 0, bob: i * 1.3, sx: 0, sy: 0, alpha: 1 }));
  const spots = () => { const e = asp * .5; const P = [[-.52, .118], [.50, .128], [-.02, .098], [-.74, .055], [.66, .056], [.24, .040], [-.30, .036]]; stones.forEach((s, i) => { s.sx = clamp(P[i][0] * Math.min(e, .36), -e + s.w * .8, e - s.w * .8); s.sy = P[i][1]; }); base.w = Math.min(.155, e * .74); };
  const ring = (x, y, a) => { Rp.set([x, y, 0, a], rn * 4); rn = (rn + 1) % NR; };
  const topOf = () => pile.length ? pile[pile.length - 1] : null, topY = () => { const t = topOf(); return t ? t.y + t.h : base.y + .008; }, topX = () => { const t = topOf(); return t ? t.x : base.x; };
  const slide = s => { s.st = 'slide'; s.t = 0; s.fx = s.x; s.fy = s.y; s.dir = s.x + (s.tx - s.x) >= topX() ? 1 : -1; s.splash = false; };
  // would what lies above still be held by each stone? If not, the top ones go, one at a time
  const lean = () => { for (let i = 0; i < pile.length; i++) { let m = 0, c = 0; for (let j = i + 1; j < pile.length; j++) { const q = pile[j].w * pile[j].h; m += q; c += q * pile[j].x; } const w = pile[i].w; if (m && Math.abs(c / m - pile[i].x) > w * .74) return i + 1; if (i === 0 && Math.abs((c + pile[0].x * w * pile[0].h) / (m + w * pile[0].h) - base.x) > base.w * .80) return 0; } return -1; };
  const me = {
    title: 'Stone stack', focus: .455, poster: .85, color: '#8fa9a6', light: true, frag,
    how: 'Lift a stone and carry it slowly to the flat rock. Let go and it settles. If one slides back into the water, that’s fine too.',
    get K() { return K; }, set K(v) { K = v; }, get high() { return pile.length; }, get stones() { return stones; }, get base() { return base; }, get top() { return { x: topX(), y: topY() }; },
    enter() { if (held) me.up(); if (!met) { met = true; let d = -1.2; while (pile.length) { const s = pile.pop(); s.st = 'home'; s.t = d; s.fx = s.x; s.fy = s.y; s.splash = false; d -= .45; } } }, leave() { if (held) me.up(); },
    down(px, py) {
      const [w, h] = App.size, x = (px - w / 2) / h, y = py / h, css = App.dpr / h; let best = null, bd = 1e9;
      for (const s of stones) { if (s.st === 'slide' || s.st === 'home') continue; if (s.st === 'pile' && s !== topOf()) continue; const d = Math.hypot((x - s.x) / (s.w + 18 * css), (y - s.y) / (s.h + 20 * css)); if (d < 1 && d < bd) { bd = d; best = s; } }
      if (!best) { if (y < .40) ring(x, y, .30); return; }
      if (best.st === 'pile') pile.pop(); else { ring(best.x, best.y - best.h * .4, .45); Sound.drop(.10, best.x * 2); } held = best; best.st = 'held'; hx = x; hy = y; best.gx = best.x - x; best.gy = best.y - y; best.ta = 0;
    },
    move(px, py) { const [w, h] = App.size; hx = (px - w / 2) / h; hy = py / h; },
    up() { const s = held; if (!s) return; held = null; const tx = topX(), dx = s.x - tx, reach = (topOf() ? topOf().w : base.w) + s.w * .25; if (Math.abs(dx) < reach && s.y > topY() - .035) { s.st = 'sink'; const grip = (topOf() ? Math.min(topOf().w, s.w) : base.w * .7); s.ok = Math.abs(dx) < grip * (topOf() ? .72 : 1); s.tx = s.ok ? tx + dx * (topOf() ? .42 : .8) : s.x; s.t = 0; } else { s.st = 'home'; s.t = 0; s.fx = s.x; s.fy = s.y; s.splash = false; } },
    key() { if (held || stones.some(s => s.st === 'sink' || s.st === 'slide')) return; const n = stones.find(s => s.st === 'shore'); if (!n) { while (pile.length) { const s = pile.pop(); s.tx = s.x; slide(s); s.t = -pile.length * .5; } return; } n.x = topX() + (Math.random() - .5) * .03; n.y = topY() + n.h + .07; held = n; me.up(); },
    step(dt, active) {
      asp = App.size[0] / App.size[1]; spots(); now += dt; if (active) { K = Math.min(1, K + dt / 260); }
      for (let i = 0; i < NR; i++) if (Rp[i * 4 + 3] > 0) { Rp[i * 4 + 2] += dt; Rp[i * 4 + 3] *= Math.exp(-dt * .75); if (Rp[i * 4 + 3] < .004) Rp[i * 4 + 3] = 0; }
      for (const s of stones) {
        const wob = Math.sin(now * .5 + s.bob);
        if (s.st === 'shore') { s.x = ease(s.x, s.sx + wob * .0012, dt, .8); s.y = ease(s.y, s.sy + wob * .0010, dt, .8); s.a = ease(s.a, (s.i % 2 ? .10 : -.08), dt, 1); s.alpha = ease(s.alpha, 1, dt, 1.2); }
        else if (s.st === 'held') { // heavy: it follows the hand from behind, and near the pile it leans towards the middle
          const tx = topX(), ty = topY() + s.h + .010, gx = hx + s.gx * .6, gy = hy + Math.max(s.gy, .012) + .030; const c = Math.exp(-Math.pow((gx - tx) / .075, 2)) * (gy < ty + .11 ? 1 : 0); const X = mix(gx, tx + (gx - tx) * .62, c), Y = Math.abs(gx - tx) < (topOf() ? topOf().w : base.w) + s.w * .6 && gy > topY() - .05 ? Math.max(gy, ty) : gy; const ox = s.x; s.x = ease(s.x, X, dt, .30); s.y = ease(s.y, clamp(Y, .03, .93), dt, .30); s.a = ease(s.a, clamp((s.x - ox) / Math.max(dt, .004) * -.35, -.22, .22), dt, .4); }
        else if (s.st === 'sink') { s.t += dt; const ty = topY() + s.h * .985; s.x = ease(s.x, s.tx, dt, .45); s.vy = Math.max(-.16, (s.vy || 0) - dt * .22); s.y = Math.max(ty, s.y + s.vy * dt - dt * .02); s.a = ease(s.a, 0, dt, .35); if (s.y <= ty + .0006 && s.t > .15) { s.y = ty; s.vy = 0; if (s.ok) { s.x = mix(s.x, s.tx, .5); s.st = 'pile'; s.ta = clamp((s.x - topX()) * -1.1, -.06, .06); pile.push(s); if (active) { Sound.knock(s.i, s.x * 2); K = Math.min(1, K + .085); } ring(base.x, base.y - .022, .22); const k = lean(); if (k >= 0) { let d = .5; while (pile.length > k) { const q = pile.pop(); q.tx = q.x; slide(q); q.t = -d; d += .55; } } } else { if (active) Sound.knock(s.i, s.x * 2, .45); slide(s); } } }
        else if (s.st === 'pile') { s.a = ease(s.a, s.ta, dt, .5); }
        else if (s.st === 'slide') { s.t += dt; if (s.t > 0) { const u = clamp(s.t / 2.1), e = u * u * (3 - 2 * u), wy = base.y - .035; s.x = s.fx + s.dir * (Math.pow(u, .8) * .115 + .02 * u); s.y = mix(s.fy, wy, u * u * (.4 + .6 * u)); s.a = s.dir * -.55 * e; if (u >= .90 && !s.splash) { s.splash = true; ring(s.x, wy, .85); if (active) Sound.drop(.5, s.x * 2); } if (u >= .9) s.alpha = ease(s.alpha, 0, dt, .25); if (s.t > 3.4) { s.st = 'shore'; s.x = s.sx; s.y = s.sy; s.alpha = 0; s.a = 0; } } }
        else if (s.st === 'home') { s.t += dt; const u = clamp(s.t / 1.7), e = u * u * (3 - 2 * u); s.x = mix(s.fx, s.sx, e); s.y = mix(s.fy, s.sy, e); s.a = ease(s.a, 0, dt, .5); if (u > .82 && !s.splash) { s.splash = true; ring(s.sx, s.sy, .5); if (active) Sound.drop(.22, s.x * 2); } if (u >= 1) s.st = 'shore'; }
      }
      // paint the shore first, then the pile from the bottom, then whatever is in the hand
      const seq = [...stones.filter(s => s.st === 'shore').sort((a, b) => b.y - a.y), ...pile, ...stones.filter(s => !['shore', 'pile'].includes(s.st))]; Sa.fill(0); seq.slice(0, NS).forEach((s, i) => { const wet = s.st === 'shore' || s.st === 'slide' && s.splash; Sa.set([s.x, s.y, s.alpha, wet ? 0 : 1], i * 4); Sb.set([s.w, s.h, s.a, s.seed], i * 4); });
      Sound.stack(K);
    },
    draw(p) { p.arr('Sa', '4', Sa); p.arr('Sb', '4', Sb); p.arr('Rp', '4', Rp); p.set('Bs', base.x, base.y - .024, base.w, 0); },
    reset() { pile.length = 0; stones.forEach(s => { s.st = 'shore'; s.x = s.sx; s.y = s.sy; s.alpha = 1; s.a = 0; }); held = null; },
    settle() { asp = App.size[0] / App.size[1]; spots(); me.reset(); [0, 1, 3, 4].forEach((i, n) => { const s = stones[i]; s.x = [.0, .010, -.006, .006][n]; s.y = topY() + s.h * .985; s.st = 'pile'; s.a = s.ta = [.0, -.02, .03, -.02][n]; pile.push(s); }); }
  };
  return me;
})();
