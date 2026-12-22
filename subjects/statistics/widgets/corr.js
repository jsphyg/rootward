// A cloud of 60 points whose correlation the reader sets exactly. Used on: stat-corr.
LW.widget("corr", function(el, lw, args){
  const id = "cr" + Math.random().toString(36).slice(2,8), n = 60; let seed = 11;
  const rnd = () => (seed = (seed*16807)%2147483647)/2147483647, g = () => Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd());
  const std = a => { const m = a.reduce((p,c) => p+c)/n, b = a.map(v => v-m), s = Math.sqrt(b.reduce((p,c) => p+c*c, 0)/n); return b.map(v => v/s); };
  const x = std(Array.from({length:n}, g)); let e = std(Array.from({length:n}, g)); const k = x.reduce((s,v,i) => s+v*e[i], 0)/n; e = std(e.map((v,i) => v-k*x[i]));
  el.innerHTML = `<div class="wcard"><h3>Set the correlation</h3><svg viewBox="0 0 400 260" role="img"></svg><label for="${id}">r = <b><output></output></b></label><input id="${id}" type="range" min="-1" max="1" step="0.05" value="0.8"><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input");
  function draw(){
    const r = +(+sl.value).toFixed(2), a = Math.abs(r);
    svg.innerHTML = x.map((v,i) => `<circle cx="${(200+v*62).toFixed(1)}" cy="${Math.max(6, Math.min(244, 130-(r*v+Math.sqrt(1-r*r)*e[i])*42)).toFixed(1)}" r="4" style="fill:var(--accent);fill-opacity:.8"/>`).join("") + '<path class="ax" fill="none" d="M14 8V250H390"/>';
    el.querySelector("output").textContent = String(r).replace("-", "−"); svg.setAttribute("aria-label", `Scatterplot of 60 points with correlation ${r}.`);
    el.querySelector(".read").textContent = a < .1 ? "No straight-line pattern." : `${a === 1 ? "A perfect line" : a > .75 ? "A strong pattern" : a > .4 ? "A medium pattern, with plenty of scatter" : "A weak pattern, easy to miss"}, going ${r > 0 ? "up" : "down"} to the right.`;
  }
  sl.addEventListener("input", draw); draw();
});
