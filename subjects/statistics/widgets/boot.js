// Bootstrap: resample a small data set and stack up the averages. Lines: data: numbers | unit. Used on: stat-bootstrap.
LW.widget("boot", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const d = o.data.split(",").map(Number), n = d.length; let m = [], last = [];
  el.innerHTML = `<div class="wcard"><h3>Resample your own data</h3><svg viewBox="0 0 400 190" role="img"></svg><p><button class="lnk" data-n="1">1 resample</button> &nbsp; <button class="lnk" data-n="100">100 more</button> &nbsp; <button class="lnk" data-n="2000">2,000 more</button> &nbsp; <button class="lnk" data-n="0">Start over</button></p><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), avg = d.reduce((a,b) => a+b)/n, s = Math.sqrt(d.reduce((a,b) => a+(b-avg)**2, 0)/n/n), lo = avg-4*s, w = s/5, X = v => 12+(v-lo)/(8*s)*376;
  function draw(){
    const c = Array(40).fill(0); m.forEach(v => { const i = Math.floor((v-lo)/w); if (i >= 0 && i < 40) c[i]++; }); const top = Math.max(1,...c), q = m.slice().sort((a,b) => a-b), a = q[Math.floor(.025*q.length)], b = q[Math.ceil(.975*q.length)-1];
    svg.innerHTML = c.map((k,i) => `<rect x="${X(lo+i*w).toFixed(1)}" y="${160-k/top*140}" width="8.4" height="${k/top*140}" style="fill:var(${m.length > 99 && (lo+(i+1)*w < a || lo+i*w > b) ? "--warn" : "--accent"});fill-opacity:.7"/>`).join("") + '<path class="ax" fill="none" d="M8 160H392"/>' + [-3,-2,-1,0,1,2,3].map(k => `<text class="mt" x="${X(avg+k*s)}" y="177" text-anchor="middle">${(avg+k*s).toFixed(1)}</text>`).join("");
    svg.setAttribute("aria-label", `Histogram of ${m.length} resampled averages.`);
    el.querySelector(".read").innerHTML = !m.length ? `Your data: ${d.join(", ")}. Average: ${avg.toFixed(1)}.` : m.length < 100 ? `Last resample: ${last.join(", ")}. Average: <b>${m[m.length-1].toFixed(1)}</b>.` : `${m.length.toLocaleString("en-US")} averages. The middle 95% run from <b>${a.toFixed(1)}</b> to <b>${b.toFixed(1)}</b> ${o.unit||""}.`;
  }
  el.querySelectorAll("button").forEach(k => k.addEventListener("click", () => { const r = +k.dataset.n; if (!r) m = []; for (let i=0;i<r && m.length<50000;i++) { last = d.map(() => d[Math.floor(Math.random()*n)]); m.push(last.reduce((a,b) => a+b)/n); } draw(); })); draw();
});
