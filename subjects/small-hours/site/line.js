// One line. A small light waits on a winding path. Lead it slowly and a garden comes up behind it.
Places.line = (() => {
  const CELL = 5, KINDS = 12, MAX = 900;
  const frag = `
uniform sampler2D Pt;uniform vec4 Sz,Go,En;
vec3 scene(vec2 f){
 vec2 c=vec2(f.x,R.y-f.y)/D;vec2 t=texture(Pt,c/Sz.xy).rg;float d=t.r,a=t.g;
 vec2 w=c+vec2(ns(c*.03),ns(c*.03+9.))*26.;float g1=ns(w*.055),g2=ns(c*.24),g3=ns(vec2(c.x*.9,c.y*.23)),bg=fb(c*.0065+3.);
 vec3 lo=mix(vec3(.040,.085,.105),vec3(.090,.185,.145),K),hi=mix(vec3(.070,.135,.145),vec3(.175,.320,.205),K);
 vec3 col=mix(lo,hi,clamp(.15+.55*bg+.28*g1+.12*(g3-.5),0.,1.));col*=.88+.14*g2;
 // light from above, warmer as the garden comes up
 float sun=exp(-length((c-vec2(Sz.x*.5,Sz.y*.02))/vec2(Sz.x*.95,Sz.y*.62))*1.5);col+=mix(vec3(.05,.075,.10),vec3(.26,.20,.09),K)*sun;
 float lf=ss(.47,.62,fb(mat2(.82,.57,-.57,.82)*c*vec2(.010,.021)+vec2(sin(T*.2)*.10,cos(T*.17)*.08)));col*=1.-.20*lf*K;
 float wa0=ss(6.,-60.,a-Go.z)*exp(-d*d*.00042)*En.w;col+=wa0*mix(vec3(.02,.05,.03),vec3(.075,.115,.035),K)*(.55+.75*g1); // the ground wakes too
 // the path: pale fine gravel, brighter where the light has been
 float e=(ns(c*.13)-.5)*4.5,ph=ss(12.5,9.5,d+e);float walked=ss(4.,-14.,a-Go.z);vec3 gr=mix(vec3(.215,.265,.290),mix(vec3(.50,.50,.47),vec3(.80,.72,.56),K),walked*.80+.06);
 gr*=.80+.20*g2+.16*h2(floor(c*1.4));gr*=1.-.25*ss(3.,11.,d);float fade=En.w;col*=1.-.34*ss(20.,9.,d)*(1.-ph)*fade;col=mix(col,gr,ph*fade*.94);
 // the round pool where the path ends
 vec2 pe=c-En.xy;float pr=length(pe)+ (ns(c*.07)-.5)*5.;float po=ss(35.,33.,pr);float ri=sin(length(pe)*.42-T*1.1)*.5+.5;vec3 wa=mix(vec3(.060,.125,.165),vec3(.62,.62,.50),En.z*(.55+.45*exp(-dot(pe,pe)*.0016)))+ri*.035*(1.+2.*En.z);
 wa+=stars(c*.004,18.,.35,.0035)*vec3(.5,.6,.6)*(1.-En.z);col=mix(col,vec3(.30,.33,.33)*(.7+.5*g2),ss(43.,40.,pr)*fade*(1.-po));col=mix(col,wa,po*fade);col+=vec3(1.,.82,.50)*En.z*.30*exp(-pr*pr*.00042)*fade;
 // the little light
 vec2 b=c-Go.xy;float b2=dot(b,b);float pu=.90+.10*sin(T*1.1);col+=Go.w*pu*(vec3(1.,.78,.44)*(.62*exp(-b2*.0030)+.20*exp(-b2*.00042))+vec3(1.,.95,.80)*exp(-b2*.030)*.95);
 vec2 v=f/R-.5;col*=1.-.55*dot(v,v);return col;}`;
  let gl, tex, plants, K = .1, now = 0, cw = 0, ch = 0, path = [], len = 1, s = 0, seen = 0, down = false, fx = 0, fy = 0, slow = .6, vis = 1, done = 0, turn = 0, field, fw, fh, dirty = false, list = [], pool = 0, fold = 0, near = 0, note = 0, home = false;
  const inst = new Float32Array(MAX * 8); let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // ---- the plants, painted once: grass, fern, and ten flowers
  const sheet = () => {
    const S = 128, c = document.createElement('canvas'); c.width = S * KINDS; c.height = S; const x = c.getContext('2d'); x.lineCap = 'round';
    const stem = (cx, y0, x1, y1, bend, col, w = 2.6) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.moveTo(cx, y0); x.quadraticCurveTo(cx + bend, (y0 + y1) / 2, x1, y1); x.stroke(); };
    const leaf = (px, py, a, l, w, col) => { x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = col; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * .5, -w, l, 0); x.quadraticCurveTo(l * .5, w, 0, 0); x.fill(); x.restore(); };
    const petals = (px, py, n, r, w, c1, c2, sq = 1, a0 = 0) => { for (let i = 0; i < n; i++) { x.save(); x.translate(px, py); x.scale(1, sq); x.rotate(a0 + i / n * 6.2832); const g = x.createLinearGradient(0, 0, r, 0); g.addColorStop(0, c2); g.addColorStop(1, c1); x.fillStyle = g; x.beginPath(); x.ellipse(r * .56, 0, r * .46, w, 0, 0, 6.3); x.fill(); x.restore(); } };
    const dot = (px, py, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(px, py, r, 0, 6.3); x.fill(); };
    const G = ['#4d8a5a', '#6aa568', '#3c7350', '#86b877'];
    const draw = [
      m => { for (let i = 0; i < 9; i++) { const a = -1.57 + (i - 4) * .17, l = 60 + 34 * Math.sin(i * 2.3 + 1); x.strokeStyle = G[i % 4]; x.lineWidth = 3.2; x.beginPath(); x.moveTo(m + (i - 4) * 2, 127); x.quadraticCurveTo(m + (i - 4) * 5, 127 - l * .6, m + Math.cos(a) * l * 1.1, 127 + Math.sin(a) * l); x.stroke(); } },
      m => { for (const [b, h] of [[-26, 84], [4, 112], [30, 78]]) { stem(m, 127, m + b, 127 - h, b * .2, G[2], 2.4); for (let i = 1; i < 11; i++) { const t = i / 11, px = m + b * t * t * .85 + b * .15 * t, py = 127 - h * t, l = 17 * (1 - t) + 4; leaf(px, py, -.5 - b * .004, l, 3.4, G[i % 2]); leaf(px, py, Math.PI + .5 - b * .004, l, 3.4, G[(i + 1) % 2]); } } },
      m => { stem(m, 127, m + 3, 40, -9, G[0]); leaf(m - 2, 96, -2.5, 26, 6, G[1]); leaf(m, 84, -.6, 24, 6, G[0]); petals(m + 3, 38, 13, 27, 5, '#fffdf6', '#efe7d6', .82); dot(m + 3, 38, 8.5, '#f0bd4a'); dot(m + 1, 36, 4, '#ffdc80'); },
      m => { stem(m, 127, m - 4, 44, 12, G[2]); leaf(m + 2, 100, -.7, 24, 6, G[1]); petals(m - 4, 40, 5, 27, 14, '#f0705a', '#b53a3c', .80, .3); petals(m - 4, 38, 4, 18, 10, '#ff9477', '#c44a44', .8, .9); dot(m - 4, 39, 5, '#3a2436'); },
      m => { for (const [b, h] of [[-15, 86], [2, 106], [17, 80]]) { stem(m, 127, m + b, 127 - h, b * .3, G[0], 2.2); for (let i = 0; i < 9; i++) { const y = 127 - h + i * 5.2; dot(m + b * (1 - i * .035) - 3.4, y, 3.7, i % 2 ? '#8f7ed6' : '#a797e8'); dot(m + b * (1 - i * .035) + 3.4, y + 2, 3.7, i % 2 ? '#b9abf2' : '#7f6ec8'); } } },
      m => { stem(m, 127, m + 20, 44, -20, G[2]); leaf(m - 2, 104, -2.3, 34, 6, G[0]); for (let i = 0; i < 5; i++) { const t = i / 5, px = m + 20 - 2 + i * 1 - 26 * t * t, py = 44 + i * 10; x.fillStyle = i % 2 ? '#7fb0ee' : '#9cc4f6'; x.beginPath(); x.moveTo(px - 8, py + 14); x.quadraticCurveTo(px - 7, py, px, py); x.quadraticCurveTo(px + 7, py, px + 8, py + 14); x.quadraticCurveTo(px + 4, py + 10, px, py + 15); x.quadraticCurveTo(px - 4, py + 10, px - 8, py + 14); x.fill(); } },
      m => { stem(m, 127, m, 46, 6, G[0]); leaf(m, 100, -.8, 28, 7, G[1]); leaf(m, 92, -2.4, 26, 7, G[2]); petals(m, 42, 8, 26, 9, '#f7a8bb', '#e06a8c', .84); petals(m, 41, 6, 15, 6, '#ffd3da', '#f08aa4', .84, .4); dot(m, 41, 5, '#ffe6a6'); },
      m => { for (const [b, h] of [[-20, 66], [0, 88], [21, 70]]) { stem(m, 127, m + b, 127 - h, b * .2, G[1], 2); petals(m + b, 127 - h, 5, 12, 5.6, '#ffe58c', '#f3b93f', .84, b); dot(m + b, 127 - h, 3, '#c98426'); } },
      m => { for (const [b, h] of [[-24, 58], [-6, 78], [12, 64], [27, 50]]) { stem(m, 127, m + b, 127 - h, b * .3, G[2], 1.8); petals(m + b, 127 - h, 5, 10, 5, '#a8c8ff', '#6d93dd', .84, b); dot(m + b, 127 - h, 2.5, '#fff0b0'); } },
      m => { stem(m, 127, m, 50, 0, G[2]); leaf(m, 110, -1.1, 46, 9, G[0]); leaf(m, 112, -2.1, 44, 9, G[1]); x.fillStyle = '#e9849c'; x.beginPath(); x.moveTo(m, 56); x.bezierCurveTo(m - 25, 52, m - 17, 20, m - 11, 16); x.quadraticCurveTo(m - 6, 24, m, 13); x.quadraticCurveTo(m + 6, 24, m + 11, 16); x.bezierCurveTo(m + 17, 20, m + 25, 52, m, 56); x.fill(); x.fillStyle = '#f8b3bf'; x.beginPath(); x.moveTo(m, 55); x.bezierCurveTo(m - 13, 48, m - 7, 24, m, 13); x.bezierCurveTo(m + 7, 24, m + 13, 48, m, 55); x.fill(); },
      m => { for (const [b, h] of [[-18, 74], [4, 98], [22, 70]]) { stem(m, 127, m + b, 127 - h, b * .3, G[1], 1.8); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28, r = i % 2 ? 11 : 7; dot(m + b + Math.cos(a) * r, 127 - h + Math.sin(a) * r * .7, 2.7, i % 3 ? '#fffaf0' : '#e8efe0'); } dot(m + b, 127 - h, 4, '#f2f4e2'); } },
      m => { for (let i = 0; i < 7; i++) { const a = -1.57 + (i - 3) * .42, l = 38 + 8 * (i % 2); leaf(m, 124, a, l, 10, G[(i + 1) % 4]); } }
    ];
    draw.forEach((d, i) => { x.save(); x.beginPath(); x.rect(i * S + 1, 0, S - 2, S); x.clip(); d(i * S + S / 2); x.restore(); }); return c;
  };
  // ---- a new path each time
  const lay = () => {
    const [W, H] = App.css; cw = W; ch = H; const wide = W > H, rows = wide ? 4 : 6, m = wide ? W * .16 : 64, top = H * (wide ? .26 : .235), bot = H * (wide ? .86 : .885), gap = (bot - top) / (rows - 1), P = []; const flip = turn % 2 ? -1 : 1, p0 = rnd() * 6, amp = Math.min(13, gap * .13);
    for (let r = 0; r < rows; r++) { const dir = (r % 2 ? -1 : 1) * flip, y = bot - r * gap, a = m + gap * .42, b = W - m - gap * .42, x0 = dir > 0 ? a : b, x1 = dir > 0 ? b : a, last = r === rows - 1; const n = 26; for (let i = 0; i <= (last ? n * .5 : n); i++) { const t = i / n, xx = mix(x0, x1, t); P.push([xx, y + Math.sin(t * 6.28 + p0 + r * 1.3) * amp * Math.sin(t * 3.14)]); } if (!last) for (let i = 1; i < 14; i++) { const an = i / 14 * Math.PI; P.push([x1 + dir * Math.sin(an) * gap * .47, y - gap * .5 + Math.cos(an) * gap * .5]); } }
    path = []; let L = 0, prev = P[0]; for (const q of P) { L += Math.hypot(q[0] - prev[0], q[1] - prev[1]); path.push([q[0], q[1], L]); prev = q; } len = L;
    fw = Math.ceil(W / CELL); fh = Math.ceil(H / CELL); field = new Float32Array(fw * fh * 2);
    for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) { const x = (i + .5) * W / fw, y = (j + .5) * H / fh; let bd = 1e9, ba = 0; for (let k = 1; k < path.length; k++) { const a = path[k - 1], b = path[k]; const vx = b[0] - a[0], vy = b[1] - a[1], l2 = vx * vx + vy * vy || 1, t = clamp(((x - a[0]) * vx + (y - a[1]) * vy) / l2), dx = x - a[0] - vx * t, dy = y - a[1] - vy * t, d = dx * dx + dy * dy; if (d < bd) { bd = d; ba = mix(a[2], b[2], t); } } field[(j * fw + i) * 2] = Math.sqrt(bd); field[(j * fw + i) * 2 + 1] = ba; }
    dirty = true; list = []; const drift = rnd() * 9; for (let q = 14; q < len + 8 && list.length < MAX - 60; q += 4.3) { const [x, y, nx, ny] = at2(q), side = rnd() < .5 ? -1 : 1, off = 15 + Math.pow(rnd(), 1.3) * Math.min(34, gap * .36); const mood = Math.sin(q * .009 + drift) + Math.sin(q * .021 + drift * 2) * .6; const u = rnd(); let k = u < .36 ? 0 : u < .46 ? 1 : u < .54 ? 11 : 2 + ((Math.floor((mood + 1.7) * 2.2 + rnd() * 2.4) % 9) + 9) % 9; const tall = k < 1 ? .62 : k === 11 ? .5 : k === 1 ? .95 : .95; const px = x + nx * off * side, py = y + ny * off * side; if (Math.hypot(px - path[path.length - 1][0], py - path[path.length - 1][1]) < 46) continue; list.push({ x: px, y: py + 9, z: (39 + 25 * rnd()) * tall, r: (rnd() - .5) * .3, k, q: q + 12 + rnd() * 34, g: 0, w: rnd() * 6, l: .86 + .2 * rnd() }); }
    list.sort((a, b) => a.y - b.y);
  };
  const at2 = q => { q = clamp(q, 0, len); let lo = 0, hi = path.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; path[m][2] < q ? lo = m : hi = m; } const a = path[lo], b = path[hi], l = Math.max(1e-3, b[2] - a[2]), t = (q - a[2]) / l, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l; return [mix(a[0], b[0], t), mix(a[1], b[1], t), -dy, dx]; };
  const again = () => { turn++; s = 0; done = 0; pool = 0; near = 0; note = 0; lay(); };
  const me = {
    title: 'One line', focus: .52, poster: .9, color: '#10231f', frag,
    how: 'A small light waits at the start of the path. Lead it along with your finger, slowly. A garden comes up behind it.',
    get K() { return K; }, set K(v) { K = v; }, get along() { return s / len; }, get spot() { const p = at2(s); return { x: p[0], y: p[1] }; }, ahead: d => { const p = at2(s + d); return { x: p[0], y: p[1] }; }, get grown() { return list.filter(p => p.g > .5).length; }, get folding() { return fold > 0; },
    enter() { if (home) { home = false; again(); vis = 0; } down = false; }, leave() { down = false; },
    down(px, py) { down = true; fx = px / App.dpr; fy = App.css[1] - py / App.dpr; if (done > 5 && !fold) fold = .001; }, move(px, py) { fx = px / App.dpr; fy = App.css[1] - py / App.dpr; }, up() { down = false; },
    holdKey: 'ahead',
    step(dt, active) {
      if (cw !== App.css[0] || Math.abs(ch - App.css[1]) > 90) { lay(); s = Math.min(s, len); } now += dt;
      if (home) { s = len * .985; }
      // the light goes towards the finger, never faster than a slow walk, and simply waits when left alone
      let v = 0; if (active && !fold && s < len) { if (me.keyed) v = 62; else if (down) { let best = 1e9, bq = s; for (let q = s - 6; q <= s + 130; q += 6) { const p = at2(q), d = Math.hypot(p[0] - fx, p[1] - fy); if (d < best) { best = d; bq = q; } } if (best < 58) v = clamp((bq - s) * 1.6, 0, 88); } }
      near = ease(near, v, dt, .45); const s0 = s; s = Math.min(len, s + near * dt * App.pace); if (near > 6) K = Math.min(1, Math.max(K, K + (s - s0) / len * .92));
      if (active && s - note > 74) { note = s; const st = Math.floor(s / 74), up = [0, 2, 1, 3, 2, 4, 3, 5, 4, 3, 5, 6, 4, 2, 3, 1]; Sound.note([293.66, 329.63, 392, 440, 493.88, 587.33, 659.26][up[st % 16]], .34, Math.sin(st) * .5, 'line'); }
      if (s >= len) { if (!done && active) Sound.note(587.33, .5, 0, 'line'); done += dt; pool = ease(pool, 1, dt, 2.5); }
      if (fold) { fold += dt; vis = ease(vis, 0, dt, 1.4); pool = ease(pool, 0, dt, 1.5); if (fold > 5) { fold = 0; K = Math.max(.2, K * .55); again(); } } else vis = ease(vis, 1, dt, 1.8);
      for (const p of list) { const want = fold ? 0 : p.q < s ? 1 : 0; if (p.g !== want) { p.g = ease(p.g, want, dt, fold ? 1.2 : 1.7); if (Math.abs(p.g - want) < .004) p.g = want; } }
      Sound.line(K, near / 88);
    },
    draw(p, v) {
      if (dirty) { gl = GLH.gl; if (tex) gl.deleteTexture(tex); tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RG16F, fw, fh); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, fw, fh, gl.RG, gl.FLOAT, field); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); dirty = false; }
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); const b = at2(s), e = path[path.length - 1]; p.int('Pt', 0); p.set('Sz', cw, ch, 0, 0); p.set('Go', b[0], b[1], s, vis * (1 - pool * .6)); p.set('En', e[0], e[1], pool, vis);
    },
    over(v) { // the plants, back to front
      if (!plants) plants = GLH.sprites(sheet(), KINDS); let n = 0; const D = App.dpr, H = App.size[1]; for (const q of list) { if (q.g < .01) continue; inst.set([q.x * D, H - q.y * D, q.z * D, q.r, q.k, q.g, q.w, q.l], n++ * 8); if (n >= MAX) break; }
      plants(inst, n, { ...v, C: [mix(.62, 1.04, v.K), mix(.74, 1, v.K), mix(.92, .90, v.K)] });
    },
    settle() { lay(); home = true; s = len * .985; list.forEach(p => { p.g = p.q < s ? 1 : 0; }); }, lost() { tex = null; plants = null; dirty = true; }
  };
  return me;
})();
