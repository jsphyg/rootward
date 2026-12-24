// Sand garden. The sand is a grid of heights; the rake presses grooves into it and the light does the rest.
Places.sand = (() => {
  const NS = 4, NPET = 9, RAKE = 60, TEETH = 5;
  const frag = `
uniform sampler2D Sa;uniform vec4 Sz;uniform vec4 St[${NS}];uniform vec4 Pe[${NPET}];uniform vec4 Wv;
float ht(vec2 u){return texture(Sa,u).r;}
float stone(vec2 c,vec4 s,float i,out vec2 l){l=c-s.xy;float a=i*1.9+.4;l=mat2(cos(a),-sin(a),sin(a),cos(a))*l;float an=atan(l.y/s.w,l.x/s.z);float r=length(l/s.zw);return r/(1.+.045*sin(an*2.+i*3.)+.03*sin(an*3.+i));}
vec3 scene(vec2 f){
 vec2 c=vec2(f.x,R.y-f.y)/D;vec2 u=c/Sz.xy,e=1./Sz.zw;
 float h=ht(u);vec2 g=vec2(ht(u+vec2(e.x,0.))-ht(u-vec2(e.x,0.)),ht(u+vec2(0.,e.y))-ht(u-vec2(0.,e.y)))*.5*(Sz.z/Sz.x);
 vec2 L=normalize(vec2(-.80,-.60));
 float gn=h2(floor(f*.72)),g2=ns(c*.9),bg=fb(c*.006+2.);
 vec3 sun=mix(vec3(.80,.77,.84),vec3(1.05,.83,.66),K),amb=mix(vec3(.44,.42,.50),vec3(.42,.33,.44),K);
 float sl=dot(g,L);float lit=clamp(.62+sl*mix(4.6,6.8,K),0.,1.45);
 float sh=1.;for(int i=0;i<${NS};i++){vec4 s=St[i];if(s.z<1.)continue;vec2 l;float len=mix(.55,1.05,K);float mn=9.;for(int k=0;k<5;k++){float kk=float(k)/4.;mn=min(mn,stone(c+L*s.w*len*kk*1.15,s,float(i),l)+kk*.10);}sh*=mix(.34,1.,ss(.86,1.14,mn));}
 // leaf shadows moving a little, once the light has warmed
 vec2 lc=mat2(.82,.57,-.57,.82)*c+vec2(sin(T*.23)*7.+sin(T*.41)*3.,cos(T*.19)*5.);float lf=fb(lc*vec2(.013,.026)+3.);float br=ss(.44,.60,lf)*ss(.40,.62,ns(c*.0052+vec2(5.3,1.7)));sh*=1.-.40*br*ss(.25,.9,K);
 vec3 base=mix(vec3(.86,.83,.81),vec3(1.0,.90,.80),K)*(.93+.10*bg);
 vec3 col=base*(amb+sun*lit*.60*sh);col*=.955+.075*gn+.05*(g2-.5);col*=1.+clamp(h,-1.,1.)*.045;
 col+=step(.992,h2(floor(f*.8)+7.))*.10*K*sh*lit;
 // water
 float wy=(R.y-f.y)/D;float fr=Wv.x+sin(c.x*.017+Wv.w)*13.+sin(c.x*.041+Wv.w*2.)*5.+(ns(vec2(c.x*.05,Wv.w))-.5)*16.;float dw=wy-fr; // positive = covered
 float wetl=Wv.y+sin(c.x*.017+Wv.w)*13.+sin(c.x*.041+Wv.w*2.)*5.;float wet=ss(-6.,10.,wy-wetl)*Wv.z;
 col=mix(col,col*vec3(.60,.60,.66)+vec3(.05,.045,.06)*(1.+lf),wet*.85);
 for(int i=0;i<${NS};i++){vec4 s=St[i];if(s.z<1.)continue;vec2 l;float r=stone(c,s,float(i),l);float ao=ss(1.32,.98,r);col*=1.-.30*ao;
  float a=ss(1.+1.2/s.w,1.-1.2/s.w,r);if(a>0.){float z=sqrt(max(0.,1.-r*r*.96));vec2 nn=(c-s.xy)/s.zw;vec3 N=normalize(vec3(nn*.95,z*.9));
   float tx=fb(c*.10+float(i)*8.),t2=ns(c*.55);N.xy+=(vec2(ns(c*.16+1.),ns(c*.16+40.))-.5)*.38;float df=max(0.,dot(normalize(N),normalize(vec3(L,.72))));
   vec3 sc=mix(vec3(.27,.27,.31),vec3(.40,.38,.40),tx)*(.86+.2*t2);float mo=ss(.56,.70,fb(c*.055+float(i)*3.+20.))*ss(.25,.85,r);sc=mix(sc,vec3(.25,.31,.19),mo*.75);
   vec3 k=sc*(amb*.95+sun*df*1.12);k+=sun*pw(df,14.)*.07;k*=mix(1.,.72,Wv.z*ss(-6.,10.,wy-wetl));col=mix(col,k,a);}}
 if(dw>-3.){float dp=ss(0.,150.,dw);vec2 cw=c+vec2(ns(c*.02+T*.1),ns(c*.02+9.-T*.1))*26.;float ca=1.-abs(ns(cw*vec2(.030,.044)+vec2(T*.12,Wv.w))-.5)*3.2;ca=pw(ca,3.)*ns(c*.011+4.);
  vec3 wa=mix(col*vec3(.70,.88,.90),mix(vec3(.30,.47,.52),vec3(.42,.50,.53),K),.30+.42*dp)+ca*.10*sun;
  float la=fb(mat2(.8,.6,-.6,.8)*cw*.085+vec2(0.,T*.18))*1.12;la=1.-abs(la-.52)*3.4;float fo=ss(5.,1.,dw)+ss(60.,0.,dw)*ss(.25,.95,la+.45*ss(26.,0.,dw))*.85+ss(.62,1.,la)*ss(230.,30.,dw)*.34;
  wa=mix(wa,vec3(.96,.93,.92)*mix(.93,1.,K),min(fo,1.)*.82);col=mix(col,wa,ss(-1.5,1.5,dw));}
 for(int i=0;i<${NPET};i++){vec4 q=Pe[i];if(q.w<-.5)continue;for(int k=0;k<2;k++){vec2 d=c-q.xy+(k==0?L*(2.+q.w*52.):vec2(0.));float a=q.z,fl=.45+.40*abs(sin(a*1.7+q.w*7.));d=mat2(cos(a),-sin(a),sin(a),cos(a))*d;
   float no=ss(.0,2.4,length(d-vec2(8.6,0.)));float m=length(d/vec2(7.6,7.*fl*(1.-.28*d.x/8.)))-1.;float s=k==0?.10+q.w*.4:.09;float a2=ss(s,-s,m)*(k==0?1.:no);if(k==0)col*=1.-.32*a2*(1.-.6*q.w);else col=mix(col,mix(vec3(.96,.70,.72),vec3(1.,.90,.88),ss(-7.,6.,d.x))*(.72+.30*K),a2*.97);}}
 vec2 v=f/R-.5;col*=1.-.22*dot(v,v);return col;}`;
  let gl, tex, F, fw = 0, fh = 0, cw = 0, chh = 0, sc = 1, dirty = null, K = .15, now = 0, down = false, lx = 0, ly = 0, ang = null, speed = 0, rings = [], stones = [], petals = [], wave = null, marks = 0, sx = 0, sy = 0, moved = 0, t0 = 0, wet = 0, wetY = 1e4, front = 1e4, seed = 1, acc = 0;
  const St = new Float32Array(NS * 4), Pe = new Float32Array(NPET * 4);
  const mark = (x0, y0, x1, y1) => { x0 = clamp(x0 | 0, 0, fw); y0 = clamp(y0 | 0, 0, fh); x1 = clamp(Math.ceil(x1), 0, fw); y1 = clamp(Math.ceil(y1), 0, fh); dirty = dirty ? [Math.min(dirty[0], x0), Math.min(dirty[1], y0), Math.max(dirty[2], x1), Math.max(dirty[3], y1)] : [x0, y0, x1, y1]; };
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // same outline as in the picture, so grooves stop at the stone
  const rOf = (s, i, x, y) => { const a = i * 1.9 + .4, dx = x - s.x, dy = y - s.y, l = Math.cos(a) * dx + Math.sin(a) * dy, m = -Math.sin(a) * dx + Math.cos(a) * dy; const X = l / s.rx, Y = m / s.ry, an = Math.atan2(Y, X); return Math.hypot(X, Y) / (1 + .045 * Math.sin(an * 2 + i * 3) + .03 * Math.sin(an * 3 + i)); };
  const inStone = (x, y) => { for (let i = 0; i < stones.length; i++) { const s = stones[i], m = Math.max(s.rx, s.ry) * 1.1; if (Math.abs(x - s.x) < m && Math.abs(y - s.y) < m && rOf(s, i, x, y) < 1.02) return true; } return false; };
  const prof = u => { const v = (u / RAKE + .5) * TEETH; return -Math.cos((v - Math.floor(v) - .5) * 6.2832) * -1 * .5 - .08; }; // low in the middle of each tooth's groove
  const put = (ix, iy, h, m) => { if (ix < 0 || iy < 0 || ix >= fw || iy >= fh) return; const k = iy * fw + ix; F[k] += (h - F[k]) * m; };
  const texture = () => {
    gl = GLH.gl; if (tex) gl.deleteTexture(tex); tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R16F, fw, fh);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    mark(0, 0, fw, fh);
  };
  const make = () => {
    const [W, H] = App.css; const H2 = Math.max(H, Math.min(1400, window.screen ? screen.height : 0)); if (F && W === cw && H2 <= chh) return; const old = F && W === cw ? [F, fw, fh] : null;
    cw = W; chh = H2; sc = Math.min(1.5, 1500 / Math.max(W, H2)); fw = Math.round(W * sc); fh = Math.round(H2 * sc); F = new Float32Array(fw * fh); if (old) F.set(old[0].subarray(0, Math.min(F.length, old[0].length)));
    texture();
    const u = Math.min(W, H * .62); stones = [[.70, .30, .150, .115], [.255, .60, .105, .125], [.41, .665, .055, .045], [.84, .385, .045, .038]].map(([x, y, a, b]) => ({ x: x * W, y: y * H, rx: a * u, ry: b * u })); if (W > H) stones = [[.68, .40, .150, .115], [.27, .62, .105, .125], [.27 + .155 * u / W, .70, .055, .045], [.68 + .2 * u / W, .52, .045, .038]].map(([x, y, a, b]) => ({ x: x * W, y: y * H, rx: a * u, ry: b * u }));
    if (!old) { first(); } mark(0, 0, fw, fh);
  };
  // the garden as you find it: long quiet lines, with rings round the stones
  const first = () => { const P = RAKE / TEETH; for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) { const X = x / sc, Y = y / sc + Math.sin(X / cw * 5 + 1) * 16; F[y * fw + x] = .20 * Math.cos(Y / P * 6.2832); } stones.forEach((s, i) => { if (i < 2) ring({ i, r: 0 }, 1); }); marks = 0; };
  const ringMax = i => i < 2 ? RAKE * .95 : RAKE * .38;
  const ring = (g, all) => { // a ring of grooves opening outwards from a stone
    const s = stones[g.i], to = all ? ringMax(g.i) : Math.min(ringMax(g.i), g.to), P = RAKE / TEETH, b = Math.min(s.rx, s.ry), R = Math.max(s.rx, s.ry) * (1 + to / b) * 1.09 + 4;
    const x0 = Math.floor((s.x - R) * sc), x1 = Math.ceil((s.x + R) * sc), y0 = Math.floor((s.y - R) * sc), y1 = Math.ceil((s.y + R) * sc);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = (rOf(s, g.i, x / sc, y / sc) - 1) * b; if (d < 0 || d < g.r - 1.5 || d > to) continue; if (inStone(x / sc, y / sc)) continue; const soft = clamp((ringMax(g.i) - d) / 6); put(x, y, .44 * Math.cos(d / P * 6.2832 + 3.1416), (all ? 1 : .5) * soft); } mark(x0, y0, x1 + 1, y1 + 1); g.r = to;
  };
  const stroke = (x, y) => {
    let dx = x - lx, dy = y - ly; const L = Math.hypot(dx, dy); if (L < .35) return; const to = Math.atan2(dy, dx); if (ang === null) ang = to;
    const n = Math.ceil(L * sc * 1.15), W = RAKE / 2, deep = clamp(1.12 - speed / 1500, .30, 1), begun = clamp((moved - 4) / 22, .06, 1), rough = clamp((speed - 700) / 1500, 0, .5);
    for (let k = 1; k <= n; k++) {
      let d = Math.atan2(Math.sin(to - ang), Math.cos(to - ang)); if (Math.abs(d) > 1.75) { ang += Math.PI; d = Math.atan2(Math.sin(to - ang), Math.cos(to - ang)); } ang += clamp(d * .10, -.035, .035) / sc;
      const cx = lx + dx * k / n, cy = ly + dy * k / n, ca = Math.cos(ang), sa = Math.sin(ang);
      for (let u = -W; u <= W; u += .5 / sc) for (let v = -.9; v <= .9; v += .6) {
        const ix = Math.round((cx - sa * u + ca * v) * sc), iy = Math.round((cy + ca * u + sa * v) * sc); const X = ix / sc, Y = iy / sc; if (inStone(X, Y)) continue;
        const uu = clamp(-(X - cx) * sa + (Y - cy) * ca, -W, W), ed = clamp((W - Math.abs(uu)) / 5); put(ix, iy, (prof(uu) * -1 * deep + (rough ? (Math.random() - .5) * rough : 0)) * (.35 + .65 * ed) + .10 * (1 - ed), .8 * begun);
      }
    }
    mark((Math.min(x, lx) - W - 3) * sc, (Math.min(y, ly) - W - 3) * sc, (Math.max(x, lx) + W + 3) * sc, (Math.max(y, ly) + W + 3) * sc); marks += L; lx = x; ly = y;
  };
  const me = {
    title: 'Sand garden', focus: .60, poster: .9, color: '#c9b6ab', light: true, frag,
    how: 'Draw your finger slowly through the sand. Touch a stone and rings open around it. The slower you go, the warmer the light.',
    get K() { return K; }, set K(v) { K = v; },
    get marks() { return marks; }, get waving() { return !!wave; },
    enter() { marks = 0; down = false; },
    leave() { down = false; },
    down(px, py) { if (wave && wave.p < 2) return; make(); const x = px / App.dpr, y = App.css[1] - py / App.dpr; down = true; lx = sx = x; ly = sy = y; ang = null; speed = 0; moved = 0; t0 = now; acc = 0; },
    move(px, py) { if (!down) return; const x = px / App.dpr, y = App.css[1] - py / App.dpr; const d = Math.hypot(x - lx, y - ly); acc += d; moved += d; if (moved < 5) return; stroke(x, y); },
    up() {
      if (!down) return; down = false;
      if (moved < 6 && now - t0 < 1.2) stones.forEach((s, i) => { if (rOf(s, i, sx, sy) < 1.25 && !rings.some(r => r.i === i)) { rings.push({ i, r: 0, to: 0 }); marks += 60; } });
    },
    key(k) { const [W, H] = App.css; if (k === ' ') { const i = (me.kr = ((me.kr ?? -1) + 1) % 4); if (!rings.some(r => r.i === i)) rings.push({ i, r: 0, to: 0 }); marks += 60; return; } const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k]; if (!d) return; if (!me.kx) { me.kx = W / 2; me.ky = H * .45; } lx = me.kx; ly = me.ky; if (me.ka === undefined) ang = null; speed = 120; moved = 99; me.kx = clamp(me.kx + d[0] * 9, 0, W); me.ky = clamp(me.ky + d[1] * 9, 0, H); stroke(me.kx, me.ky); me.ka = 1; acc += 9; },
    wave() { if (!wave) { wave = { t: 0, p: 0, from: App.css[1] + 40 }; down = false; Sound.washSand(); } },
    step(dt, active) {
      make(); now += dt; const [W, H] = App.css; speed = ease(speed, acc / Math.max(dt, .004), dt, .14); acc = 0;
      if (active && down && speed > 12) { if (speed < 420) K = Math.min(1, K + dt * .034); else if (speed > 950) K = Math.max(.05, K - dt * .07); }
      if (active) K = Math.min(1, K + dt * .0015);
      for (const r of rings) { r.to = (r.to || 0) + dt * 17; ring(r); if (r.r >= ringMax(r.i)) r.done = true; } rings = rings.filter(r => !r.done);
      Sound.sand(active ? (down ? speed : 0) + (rings.length ? 95 : 0) : 0, K);
      if (wave) {
        wave.t += dt; const T1 = 7.5, T2 = 1.4, T3 = 8.5, top = -70; const old = front; wave.w = (wave.w || 0) + dt * .08;
        if (wave.t < T1) { const u = wave.t / T1, e = u * u * (3 - 2 * u); front = mix(H + 40, top, mix(u, e, .75)); wetY = Math.min(wetY, front); wet = 1; }
        else { wave.p = 1; const y0 = clamp((front | 0) - 40, 0, fh); if (wave.t < T1 + T2) front = top; else { const u = clamp((wave.t - T1 - T2) / T3); const e = u * u * (3 - 2 * u); front = mix(top, H + 60, e); if (u >= .92) wave.p = 2; if (u >= 1) { wave = null; front = 1e4; marks = 0; } } }
        if (wave && wave.p === 0) { const a = clamp(Math.floor((front + 26) * sc), 0, fh), b = clamp(Math.ceil((old > 9e3 ? H : old + 130) * sc), 0, fh); const f = Math.exp(-dt * 7); for (let i = a * fw; i < b * fw; i++) F[i] *= f; mark(0, a, fw, b); for (const p of petals) if (p.z <= 0 && p.y > front + 20) p.wash = true; }
        else if (wave && wave.p === 1 && !wave.clean) { wave.clean = true; for (let i = 0; i < F.length; i++) F[i] = 0; rings = []; mark(0, 0, fw, fh); }
      } else { wet = Math.max(0, wet - dt / 14); if (!wet) wetY = 1e4; }
      // petals come once the light is warm
      if (!App.still && petals.length < NPET && K > .45 && Math.random() < dt * .10) petals.push({ x: W * (.1 + .9 * Math.random()), y: -20 + H * .7 * Math.random(), z: 1, a: Math.random() * 6, v: Math.random() * .4 + .8, age: 0 });
      for (const p of petals) { p.age += dt; if (p.z > 0) { p.z = Math.max(0, p.z - dt / 9 * p.v); p.x -= dt * 9 * p.z * (1 + Math.sin(now * .9 + p.a)); p.y += dt * 13 * (.4 + p.z); p.a += dt * .35 * p.z; } if (p.wash) { p.y += dt * 26; p.x += Math.sin(now + p.a) * dt * 6; p.a += dt * .2; p.g = (p.g || 0) + dt / 6; } }
      petals = petals.filter(p => !(p.g > 1) && p.age < 240); Pe.fill(-1); petals.forEach((p, i) => Pe.set([p.x, p.y, p.a, p.g ? -.0 : p.z], i * 4)); petals.forEach((p, i) => { if (p.g > .9) Pe[i * 4 + 3] = -1; });
      St.fill(0); stones.forEach((s, i) => St.set([s.x, s.y, s.rx, s.ry], i * 4));
    },
    draw(p) {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
      if (dirty) { const [a, b, c, d] = dirty; if (c > a && d > b) { gl.pixelStorei(gl.UNPACK_ROW_LENGTH, fw); gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, a); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, b); gl.texSubImage2D(gl.TEXTURE_2D, 0, a, b, c - a, d - b, gl.RED, gl.FLOAT, F); gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0); gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0); } dirty = null; }
      p.int('Sa', 0); p.set('Sz', cw, chh, fw, fh); p.arr('St', '4', St); p.arr('Pe', '4', Pe); p.set('Wv', front, wetY, wet, wave ? wave.w : 0);
    },
    settle() { make(); petals = [[.12, .56], [.83, .62], [.55, .52]].map(([x, y], i) => ({ x: x * cw, y: y * App.css[1], z: 0, a: i * 2.1, v: 1, age: 0 })); },
    lost() { tex = null; if (F) texture(); }, // the drawing itself lives in F, so it survives
    rough() { let s = 0; for (let i = 0; i < F.length; i += 7) s += Math.abs(F[i]); return s / F.length * 7; }, get stones() { return stones; }, get front() { return front; }
  };
  return me;
})();
