// Draws 1,000 samples and stacks up their averages. Lines: shape: flat | skew | coin | n: starting sample size | p (coin). Used on: stat-sampdist, stat-se, stat-clt, stat-propdist.
LW.widget("sampler", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const T = o.shape, p = +(o.p||.5), id = "sm" + Math.random().toString(36).slice(2,8), N = [1,2,5,10,25,50,100];
  const P = {flat:[() => 1+Math.floor(Math.random()*6), 3.5, 1.7078, 1, 6], skew:[() => -10*Math.log(1-Math.random()), 10, 10, 0, 40], coin:[() => Math.random() < p ? 1 : 0, p, Math.sqrt(p*(1-p)), 0, 1]}[T], pct = T === "coin", F = v => pct ? Math.round(100*v)+"%" : String(+v.toFixed(2));
  el.innerHTML = `<div class="wcard"><h3>1,000 samples, 1,000 ${pct ? "percentages" : "averages"}</h3><svg viewBox="0 0 400 200" role="img"></svg><label for="${id}">Size of each sample: <b><output></output></b></label><input id="${id}" type="range" min="0" max="${N.length-1}" step="1" value="${Math.max(0,N.indexOf(+o.n))}"><p><button class="lnk">Draw 1,000 new samples</button></p><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input");
  function draw(){
    const n = N[+sl.value], a = Array.from({length:1000}, () => { let s = 0; for (let i=0;i<n;i++) s += P[0](); return s/n; }), lo = P[3], hi = P[4], w = pct ? Math.max(1/n, .02) : T === "flat" ? Math.max(1/n, .1) : 1, B = Math.ceil((hi-lo)/w)+1, c = Array(B).fill(0);
    a.forEach(v => { const i = Math.floor((v-lo)/w+.5); if (i >= 0 && i < B) c[i]++; });
    const top = Math.max(...c), X = v => 20+(v-lo)/(hi-lo)*360, bw = w/(hi-lo)*360;
    svg.innerHTML = c.map((k,i) => k ? `<rect x="${(X(lo+i*w)-bw*.45).toFixed(1)}" y="${(168-k/top*150).toFixed(1)}" width="${Math.max(1,bw*.9).toFixed(1)}" height="${(k/top*150).toFixed(1)}" style="fill:var(--accent);fill-opacity:.7"/>` : "").join("") + `<path class="ax" fill="none" d="M8 168H392"/>` + [0,1,2,3,4,5].map(i => lo+(hi-lo)*i/5).map(v => `<text class="mt" x="${X(v)}" y="185" text-anchor="middle">${F(v)}</text>`).join("");
    const m = a.reduce((s,v) => s+v)/1000, sd = Math.sqrt(a.reduce((s,v) => s+(v-m)**2, 0)/999), G = v => pct ? (100*v).toFixed(1)+" points" : v.toFixed(2);
    el.querySelector("output").textContent = n; svg.setAttribute("aria-label", `Histogram of 1,000 sample ${pct ? "percentages" : "averages"} for samples of ${n}.`);
    el.querySelector(".read").innerHTML = `Center: <b>${pct ? (100*m).toFixed(1)+"%" : m.toFixed(2)}</b>. Spread of these results: <b>${G(sd)}</b>. The formula predicts ${G(P[2]/Math.sqrt(n))}.`;
  }
  sl.addEventListener("input", draw); el.querySelector("button").addEventListener("click", draw); draw();
});
