// Repeats a chance event and draws the running share. Lines: p: chance | name: what counts as a success | mode: share | gap (gap also shows the count ahead or behind). Used on: stat-chance, stat-lln, stat-fallacy.
LW.widget("flips", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const p = +o.p; let hits = 0, t = 0, path = [];
  el.innerHTML = `<div class="wcard"><h3>Repeat it and watch</h3><svg viewBox="0 0 400 220" role="img"></svg><p><button class="lnk" data-n="1">1 more</button> &nbsp; <button class="lnk" data-n="10">10 more</button> &nbsp; <button class="lnk" data-n="100">100 more</button> &nbsp; <button class="lnk" data-n="1000">1,000 more</button> &nbsp; <button class="lnk" data-n="0">Start over</button></p><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), read = el.querySelector(".read"), Y = v => 190-v*170;
  function draw(){
    const X = i => 40+i/Math.max(t,10)*345, k = Math.max(1, Math.floor(path.length/400)); let d = "";
    path.forEach((v,i) => { if (i%k === 0 || i === path.length-1) d += (d?"L":"M")+X(i+1).toFixed(1)+" "+Y(v).toFixed(1); });
    svg.innerHTML = [0,.5,1].map(v => `<text class="mt" x="33" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join("") + `<path class="tan" d="M40 ${Y(p)}H385"/><path class="cv" d="${d}"/><path class="ax" fill="none" d="M40 16V190H385"/><text class="mt" x="385" y="208" text-anchor="end">${t.toLocaleString("en-US")} tries</text>`;
    svg.setAttribute("aria-label", `Running share of ${o.name} after ${t} tries, with a dashed line at ${p}.`);
    const gap = hits-p*t;
    read.innerHTML = t ? `${o.name}: <b>${hits.toLocaleString("en-US")}</b> of ${t.toLocaleString("en-US")}. Share: <b>${(hits/t).toFixed(3)}</b>.` + (o.mode === "gap" ? ` That is ${Math.abs(gap).toFixed(1).replace(/\.0$/,"")} ${gap >= 0 ? "more" : "fewer"} than the expected ${(p*t).toLocaleString("en-US")}.` : "") : "Press a button to start.";
  }
  el.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { const n = +b.dataset.n; if (!n) { hits = t = 0; path = []; } for (let i=0;i<n && t<200000;i++) { t++; if (Math.random() < p) hits++; path.push(hits/t); } draw(); })); draw();
});
