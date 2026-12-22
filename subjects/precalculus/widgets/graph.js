// A graph with optional sliders. Everything is set by data lines, so one file serves many pages:
//   title: heading        x: -6.3 6.3      y: -2 2      pi: yes (x ticks in multiples of π)
//   s: a | Label | min | max | step | start | unit      (up to three sliders, named a, b, c)
//   fn: 2 * sin(x) ; cv      (classes: cv teal, sec orange, tan green dashed, dim grey)
//   seg: x1, y1, x2, y2 ; sec      dot: x, y ; label      hole: x, y      vline: x      area: from, to, expression
//   read: text with {expression} or {expression:decimals}
// Expressions use x, the slider names, pi, e, + - * / ^ and sin cos tan asin acos atan sqrt abs exp ln int. They are parsed here, never run as code.
// Put spaces around * so Markdown leaves it alone.
LW.widget("graph", function(el, lw, args){
  const un = s => s.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/−/g,"-"), id = "gr" + Math.random().toString(36).slice(2,8);
  const o = {fn:[],s:[],seg:[],dot:[],hole:[],vline:[],area:[]}; args.lines.forEach(l => { const i = l.indexOf(":"), k = l.slice(0,i).trim(), v = l.slice(i+1).trim(); Array.isArray(o[k]) ? o[k].push(v) : o[k] = v; });
  const F = {sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,sqrt:Math.sqrt,abs:Math.abs,exp:Math.exp,ln:Math.log,int:Math.floor};
  function parse(src){
    const t = un(src).match(/\d+\.?\d*|\.\d+|[a-z]+|[-+*\/^()]/g) || []; let i = 0;
    const sum = () => { let a = prod(); while (t[i] === "+" || t[i] === "-") { const op = t[i++], l = a, r = prod(); a = op === "+" ? v => l(v)+r(v) : v => l(v)-r(v); } return a; };
    const prod = () => { let a = neg(); while (t[i] === "*" || t[i] === "/") { const op = t[i++], l = a, r = neg(); a = op === "*" ? v => l(v)*r(v) : v => l(v)/r(v); } return a; };
    const neg = () => { if (t[i] === "-") { i++; const r = neg(); return v => -r(v); } return pow(); };
    const pow = () => { const b = atom(); if (t[i] === "^") { i++; const p = neg(); return v => Math.pow(b(v), p(v)); } return b; };
    const atom = () => { const k = t[i++]; if (k === "(") { const r = sum(); i++; return r; } if (F[k]) { i++; const r = sum(); i++; return v => F[k](r(v)); } if (k === "pi") return () => Math.PI; if (k === "e") return () => Math.E; if (/^[a-z]/.test(k)) return v => v[k]; return () => +k; };
    return sum();
  }
  const cut = s => { const i = s.lastIndexOf(";"); return i < 0 ? [s,""] : [s.slice(0,i).trim(), s.slice(i+1).trim()]; }, list = s => s.split(",").map(parse);
  const f = (v,d=2) => { const r = +v.toFixed(d); return isFinite(r) ? String(Object.is(r,-0) ? 0 : r).replace("-", "−") : "no value"; };
  const [x0,x1] = o.x.split(/\s+/).map(s => parse(s)({})), [y0,y1] = o.y.split(/\s+/).map(s => parse(s)({})), W = 400, H = +(o.h || 240), L = x0 >= 0 ? 36 : 24, X = v => L+(v-x0)/(x1-x0)*(W-L-14), Y = v => H-14-(v-y0)/(y1-y0)*(H-26);
  const fns = o.fn.map(s => { const [e,c] = cut(s); return [parse(e), c || "cv"]; }), segs = o.seg.map(s => { const [e,c] = cut(s); return [list(e), c || "sec"]; }), dots = o.dot.map(s => { const [e,c] = cut(s); return [list(e), c]; }), holes = o.hole.map(list), vl = o.vline.map(parse), ar = o.area.map(list);
  const S = o.s.map(s => s.split("|").map(q => q.trim())), names = ["a","b","c"];
  const read = o.read ? o.read.replace(/&lt;(\/?b)&gt;/g,"<$1>").split(/(\{[^}]*\})/).map(p => { if (p[0] !== "{") return () => p; const [e,d] = p.slice(1,-1).split(":"), g = parse(e); return v => f(g(v), d === undefined ? 2 : +d); }) : null;
  el.innerHTML = `<div class="wcard"><h3>${o.title}</h3><svg viewBox="0 0 ${W} ${H}" role="img"></svg>${S.map((s,i) => `<label for="${id}${i}">${s[1]}: <b><output></output></b></label><input id="${id}${i}" type="range" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${s[5]}">`).join("")}${read ? '<p class="read" aria-live="polite"></p>' : ""}<p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = [...el.querySelectorAll("input")], outs = el.querySelectorAll("output"), rd = el.querySelector(".read");
  const step = r => { const p = 10**Math.floor(Math.log10(r)); return [.5,1,2.5,5,10].map(k => k*p/5).find(k => r/k <= 8) || p*2; };
  const piName = k => { const n = Math.round(k*2); if (!n) return "0"; const s = n < 0 ? "−" : "", m = Math.abs(n); return s + (m % 2 ? (m === 1 ? "" : m) + "π/2" : (m === 2 ? "" : m/2) + "π"); };
  let axes = ""; const ay = Math.min(Math.max(0,y0),y1), ax = Math.min(Math.max(0,x0),x1);
  axes += `<path class="ax" fill="none" d="M${X(x0)} ${Y(ay)}H${X(x1)}M${X(ax)} ${Y(y0)}V${Y(y1)}"/>`;
  const sx = o.pi ? Math.PI*((x1-x0)/Math.PI > 5 ? 1 : .5) : +(o.xstep || step(x1-x0)), sy = +(o.ystep || step(y1-y0));
  for (let k = Math.ceil(x0/sx-1e-9); k*sx <= x1+1e-9; k++) if (k || ax !== 0) axes += `<path class="ax" d="M${X(k*sx)} ${Y(ay)-3}v6"/><text class="mt" x="${X(k*sx)}" y="${Math.min(Y(ay)+17,H-2)}" text-anchor="middle">${o.pi ? piName(k*sx/Math.PI) : f(k*sx)}</text>`;
  for (let k = Math.ceil(y0/sy-1e-9); k*sy <= y1+1e-9; k++) if (k) axes += `<path class="ax" d="M${X(ax)-3} ${Y(k*sy)}h6"/><text class="mt" x="${X(ax)-6}" y="${Y(k*sy)+4}" text-anchor="end">${f(k*sy)}</text>`;
  const st = {dim:'style="fill:none;stroke:var(--muted);stroke-width:1.6;opacity:.75"'};
  const cls = c => c === "dim" ? st.dim : `class="${c}"${c === "sec" || c === "tan" ? ' fill="none"' : ""}`;
  function draw(){
    const v = {}; sl.forEach((s,i) => { v[S[i][0]] = +s.value; outs[i].textContent = f(+s.value,3) + (S[i][6] || ""); });
    let h = axes; const pad = (y1-y0)*.04, at = (g,x) => g({...v,x});
    ar.forEach(([p,q,g]) => { const a = p(v), b = q(v); let d = `M${X(a)} ${Y(0)}`; for (let i=0;i<=100;i++) { const x = a+(b-a)*i/100; d += `L${X(x).toFixed(1)} ${Y(at(g,x)).toFixed(1)}`; } h += `<path d="${d}L${X(b)} ${Y(0)}z" style="fill:var(--accent);fill-opacity:.25"/>`; });
    vl.forEach(g => { const x = g(v); if (x > x0 && x < x1) h += `<path d="M${X(x)} ${Y(y0)}V${Y(y1)}" style="fill:none;stroke:var(--warn);stroke-width:1.3;stroke-dasharray:3 5;opacity:.8"/>`; });
    fns.forEach(([g,c]) => { let d = "", pen = false, last = 0; for (let i=0;i<=600;i++) { const x = x0+(x1-x0)*i/600, y = at(g,x); if (!isFinite(y) || y < y0-pad || y > y1+pad || (pen && Math.abs(y-last) > (y1-y0)*.6)) { pen = false; last = y; continue; } d += (pen ? "L" : "M")+X(x).toFixed(1)+" "+Y(y).toFixed(1); pen = true; last = y; } h += `<path ${cls(c)} d="${d}"/>`; });
    segs.forEach(([p,c]) => { const q = p.map(g => g(v)); if (q.every(isFinite)) h += `<path ${cls(c)} d="M${X(q[0])} ${Y(q[1])}L${X(q[2])} ${Y(q[3])}"/>`; });
    holes.forEach(p => h += `<circle cx="${X(p[0](v))}" cy="${Y(p[1](v))}" r="5" style="fill:var(--bg);stroke:var(--warn);stroke-width:2.2"/>`);
    dots.forEach(([p,l]) => { const x = p[0](v), y = p[1](v); if (!isFinite(x) || !isFinite(y) || y > y1+pad || y < y0-pad || x < x0-1e-9 || x > x1+1e-9) return; const left = X(x) > W*.72; h += `<circle class="ptw" cx="${X(x)}" cy="${Y(y)}" r="5"/>${l ? `<text x="${X(x)+(left ? -9 : 9)}" y="${Y(y) < 24 ? Y(y)+18 : Y(y)-8}" text-anchor="${left ? "end" : "start"}">${l}</text>` : ""}`; });
    svg.innerHTML = h; if (rd) rd.innerHTML = read.map(g => g(v)).join(""); svg.setAttribute("aria-label", o.title + ". " + (rd ? rd.textContent : ""));
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
