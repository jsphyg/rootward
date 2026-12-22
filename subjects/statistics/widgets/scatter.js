// Scatterplot. mode: plain | line (best line) | residuals (best line and misses) | fit (reader moves the line, squares shown) | curve (line or a quadratic).
// Lines: x: numbers | y: numbers | xname | yname | mode. Used on: stat-scatter, stat-fitline, stat-residual, stat-leastsq, stat-curves.
LW.widget("scatter", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const x = o.x.split(",").map(Number), y = o.y.split(",").map(Number), n = x.length, mode = o.mode || "plain", id = "sc" + Math.random().toString(36).slice(2,8), avg = a => a.reduce((p,c) => p+c)/a.length, f = v => String(+v.toFixed(2)).replace("-", "−");
  const mx = avg(x), my = avg(y), b1 = x.reduce((s,v,i) => s+(v-mx)*(y[i]-my), 0)/x.reduce((s,v) => s+(v-mx)*(v-mx), 0), b0 = my - b1*mx;
  const rx = Math.max(...x)-Math.min(...x), ry = Math.max(...y)-Math.min(...y), x0 = Math.min(...x)-rx*.12, x1 = Math.max(...x)+rx*.12, y0 = Math.min(...y)-ry*.18, y1 = Math.max(...y)+ry*.18;
  const X = v => 46+(v-x0)/(x1-x0)*342, Y = v => 208-(v-y0)/(y1-y0)*196, st = r => { const p = 10**Math.floor(Math.log10(r)); return [1,2,5,10].map(k => k*p/10).find(k => r/k <= 7) || p; };
  const fit = mode === "fit", curve = mode === "curve", up = b1*2.2, lowS = Math.min(0, up), hiS = Math.max(0, up);
  el.innerHTML = `<div class="wcard"><h3>${fit ? "Fit the line yourself" : curve ? "Line or curve?" : esc2(o.yname) + " against " + esc2(o.xname).toLowerCase()}</h3><svg viewBox="0 0 400 250" role="img"></svg>
    ${fit ? `<label for="${id}a">Slope: <b><output></output></b></label><input id="${id}a" type="range" min="${lowS}" max="${hiS}" step="${Math.abs(b1)/20}" value="${b1*.4}"><label for="${id}b">Height at the middle: <b><output></output></b></label><input id="${id}b" type="range" min="${my-ry/2}" max="${my+ry/2}" step="${ry/50}" value="${my+ry*.2}">` : ""}
    ${curve ? `<p><label style="margin-right:14px"><input type="radio" name="${id}" value="1" checked> straight line</label><label><input type="radio" name="${id}" value="2"> curve</label></p>` : ""}
    ${mode === "plain" ? "" : '<p class="read" aria-live="polite"></p>'}<p class="cap">${args.caption}</p></div>`;
  function esc2(s){ return lw.esc(s || ""); }
  const svg = el.querySelector("svg"), sl = el.querySelectorAll("input[type=range]"), outs = el.querySelectorAll("output"), read = el.querySelector(".read");
  function quad(){ // least-squares quadratic by normal equations, centred on mx
    const S = k => x.reduce((s,v) => s+(v-mx)**k, 0), T = k => x.reduce((s,v,i) => s+(v-mx)**k*y[i], 0), A = [[n,S(1),S(2),T(0)],[S(1),S(2),S(3),T(1)],[S(2),S(3),S(4),T(2)]];
    for (let i=0;i<3;i++) for (let j=0;j<3;j++) if (i!==j) { const k = A[j][i]/A[i][i]; for (let c=0;c<4;c++) A[j][c] -= k*A[i][c]; }
    const [a,b,c] = A.map((r,i) => r[3]/r[i]); return v => a+b*(v-mx)+c*(v-mx)**2;
  }
  function draw(){
    let g = v => b0+b1*v, h = "", name = "best line";
    if (fit) { const s = +sl[0].value, m = +sl[1].value; g = v => m+s*(v-mx); outs[0].textContent = f(s); outs[1].textContent = f(m); }
    if (curve && el.querySelector("input:checked").value === "2") { g = quad(); name = "curve"; }
    const sx = st(x1-x0), sy = st(y1-y0);
    for (let v=Math.ceil(x0/sx)*sx; v<=x1; v+=sx) h += `<text class="mt" x="${X(v)}" y="224" text-anchor="middle">${f(v)}</text>`;
    for (let v=Math.ceil(y0/sy)*sy; v<=y1; v+=sy) h += `<text class="mt" x="40" y="${Y(v)+4}" text-anchor="end">${f(v)}</text>`;
    const e = y.map((v,i) => v-g(x[i])), sse = e.reduce((s,v) => s+v*v, 0);
    if (fit) x.forEach((v,i) => { const a = Math.abs(Y(y[i])-Y(g(v))); h += `<rect x="${X(v)}" y="${Math.min(Y(y[i]),Y(g(v)))}" width="${a}" height="${a}" style="fill:var(--warn);fill-opacity:.18"/>`; });
    if (mode !== "plain") { let p = ""; for (let i=0;i<=40;i++) { const v = x0+(x1-x0)*i/40; p += (p?"L":"M")+X(v).toFixed(1)+" "+Y(g(v)).toFixed(1); } h += `<path class="cv" d="${p}"/>`; }
    if (mode === "residuals" || fit || curve) x.forEach((v,i) => { h += `<path d="M${X(v)} ${Y(y[i])}V${Y(g(v))}" style="stroke:var(--warn);stroke-width:2"/>`; });
    x.forEach((v,i) => { h += `<circle cx="${X(v)}" cy="${Y(y[i])}" r="5" style="fill:var(--ink)"/>`; });
    svg.innerHTML = `<g>${h}</g><path class="ax" fill="none" d="M46 8V208H390"/><text class="mt" x="218" y="243" text-anchor="middle">${esc2(o.xname)}</text><text class="mt" x="50" y="12">${esc2(o.yname)}</text>`;
    svg.setAttribute("aria-label", `Scatterplot of ${n} points: ${x.map((v,i) => `(${v}, ${y[i]})`).join(", ")}.`);
    if (!read) return;
    if (fit) { const best = y.reduce((s,v,i) => s+(v-b0-b1*x[i])**2, 0); read.innerHTML = `Total of the squares: <b>${f(sse)}</b>. The smallest possible is ${f(best)}.${sse < best*1.03+1e-9 ? " You found it, or very close." : ""}`; }
    else if (curve) read.innerHTML = `Total squared miss for the ${name}: <b>${f(sse)}</b>.`;
    else read.innerHTML = `Best line: y = <b>${f(b0)} ${b1<0?"−":"+"} ${f(Math.abs(b1))}x</b>.` + (mode === "residuals" ? ` Residuals from left to right: ${e.map(f).join(", ")}.` : "");
  }
  el.querySelectorAll("input").forEach(i => { i.addEventListener("input", draw); i.addEventListener("change", draw); }); draw();
});
