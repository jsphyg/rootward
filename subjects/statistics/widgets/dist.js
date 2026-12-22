// Bars for a counting distribution. Lines: kind: binomial | poisson | geometric | custom | start: first settings | values and chances (custom). Used on: stat-rv, stat-binomial, stat-geometric, stat-poisson.
LW.widget("dist", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const K = o.kind, st = (o.start || "").split(",").map(Number), id = "ds" + Math.random().toString(36).slice(2,8);
  const S = {binomial:[["Number of tries n",1,40,1,st[0]],["Chance of success p",.05,.95,.05,st[1]]], poisson:[["Average number λ",.5,15,.5,st[0]]], geometric:[["Chance of success p",.05,.9,.05,st[0]]], custom:[]}[K];
  el.innerHTML = `<div class="wcard"><h3>${{binomial:"Number of successes",poisson:"Number of events",geometric:"Try of the first success",custom:o.name}[K]}</h3><svg viewBox="0 0 400 220" role="img"></svg>${S.map((s,i) => `<label for="${id}${i}">${s[0]} = <b><output></output></b></label><input id="${id}${i}" type="range" min="${s[1]}" max="${s[2]}" step="${s[3]}" value="${s[4]}">`).join("")}<p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelectorAll("input"), outs = el.querySelectorAll("output"), read = el.querySelector(".read"), f = v => String(+v.toFixed(2));
  function draw(){
    const v = [...sl].map((s,i) => (outs[i].textContent = s.value, +s.value)); let xs = [], ps = [], m, sd;
    if (K === "binomial") { const [n,p] = v; let q = (1-p)**n; for (let k=0;k<=n;k++) { xs.push(k); ps.push(q); q *= (n-k)/(k+1)*p/(1-p); } m = n*p; sd = Math.sqrt(n*p*(1-p)); }
    if (K === "poisson") { const l = v[0]; let q = Math.exp(-l); for (let k=0;k<=Math.ceil(l+4*Math.sqrt(l)+2);k++) { xs.push(k); ps.push(q); q *= l/(k+1); } m = l; sd = Math.sqrt(l); }
    if (K === "geometric") { const p = v[0]; for (let k=1;k<=Math.min(40, Math.ceil(4/p));k++) { xs.push(k); ps.push((1-p)**(k-1)*p); } m = 1/p; }
    if (K === "custom") { xs = o.values.split(",").map(Number); ps = o.chances.split(",").map(Number); m = xs.reduce((s,x,i) => s+x*ps[i], 0); }
    const hi = Math.max(...ps), w = 370/xs.length, every = Math.ceil(xs.length/12);
    svg.innerHTML = ps.map((p,i) => `<rect x="${(16+i*w+w*.1).toFixed(1)}" y="${(190-p/hi*160).toFixed(1)}" width="${(w*.8).toFixed(1)}" height="${(p/hi*160).toFixed(1)}" style="fill:var(--accent);fill-opacity:.75"/>${i%every ? "" : `<text class="mt" x="${16+i*w+w/2}" y="206" text-anchor="middle">${xs[i]}</text>`}${xs.length < 9 ? `<text x="${16+i*w+w/2}" y="${184-p/hi*160}" text-anchor="middle">${+p.toFixed(3)}</text>` : ""}`).join("") + `<path class="ax" fill="none" d="M14 190H388"/>`;
    const k = ps.indexOf(hi); svg.setAttribute("aria-label", `Bars for the values ${xs[0]} to ${xs[xs.length-1]}. The tallest is at ${xs[k]}.`);
    read.innerHTML = K === "custom" ? `The chances add to ${+ps.reduce((a,b) => a+b).toFixed(6)}.` : `Mean: <b>${f(m)}</b>.${sd === undefined ? "" : ` Standard deviation: <b>${f(sd)}</b>.`} Most likely value: ${xs[k]}, with chance ${hi.toFixed(3)}.`;
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
