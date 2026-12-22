// Dots on a number line with the mean, the median or the standard deviation marked. The last value can be moved.
// Lines: data: numbers | show: mean, median, sd (any) | move: low, high (optional slider for the last value) | unit. Used on: stat-mean, stat-median, stat-center, stat-sd.
LW.widget("dots", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const nums = s => s.split(",").map(Number), data = nums(o.data), show = o.show, mv = o.move ? nums(o.move) : null, id = "dt" + Math.random().toString(36).slice(2,8), u = o.unit || "", n = data.length;
  el.innerHTML = `<div class="wcard"><h3>${mv ? "Move one value" : "The values on a line"}</h3><svg viewBox="0 0 400 170" role="img"></svg>
    ${mv ? `<label for="${id}">The last value is <b><output></output></b> ${u}</label><input id="${id}" type="range" min="${mv[0]}" max="${mv[1]}" step="1" value="${data[n-1]}">` : ""}
    <p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input"), out = el.querySelector("output"), read = el.querySelector(".read");
  const all = data.concat(mv || []), lo = Math.min(...all), hi = Math.max(...all), pad = (hi-lo)*.06 || 1, X = v => 20 + (v-lo+pad)/(hi-lo+2*pad)*360, f = v => String(+v.toFixed(2));
  function draw(){
    const d = data.slice(); if (sl) { d[n-1] = +sl.value; out.textContent = sl.value; }
    const m = d.reduce((a,b) => a+b)/n, s = d.slice().sort((a,b) => a-b), md = n%2 ? s[(n-1)/2] : (s[n/2-1]+s[n/2])/2, sd = Math.sqrt(d.reduce((a,b) => a+(b-m)*(b-m), 0)/(n-1)), seen = {};
    let h = "", r = [];
    if (show.includes("sd")) { const a = Math.max(14, X(m-sd)), b = Math.min(386, X(m+sd)); h += `<rect x="${a}" y="30" width="${b-a}" height="80" style="fill:var(--good);fill-opacity:.16"/>`; }
    d.forEach((v,i) => { const k = seen[v] = (seen[v]||0)+1; h += `<circle cx="${X(v).toFixed(1)}" cy="${103-(k-1)*15}" r="6.5" style="fill:${sl && i===n-1 ? "var(--warn)" : "var(--accent)"}"/>`; });
    const step = [1,2,5,10,20,50,100,200].find(t => (hi-lo)/t <= 8) || 500;
    for (let v = Math.ceil(lo/step)*step; v <= hi; v += step) h += `<text class="mt" x="${X(v).toFixed(1)}" y="128" text-anchor="middle">${v}</text>`;
    if (show.includes("mean")) { h += `<path d="M${X(m)} 112l-8 -0 8 -0z M${X(m)} 134l-8 14h16z" style="fill:var(--ink)"/><text x="${X(m)}" y="163" text-anchor="middle">mean</text>`; r.push(`Mean: <b>${f(m)}</b>`); }
    if (show.includes("median")) { h += `<path d="M${X(md)} 24V112" style="stroke:var(--warn);stroke-width:2;stroke-dasharray:4 4"/><text x="${X(md)}" y="18" text-anchor="middle">median</text>`; r.push(`Median: <b>${f(md)}</b>`); }
    if (show.includes("sd")) r.push(`Standard deviation: <b>${f(sd)}</b>. The shaded band is one standard deviation each side of the mean`);
    svg.innerHTML = h + '<path class="ax" fill="none" d="M14 112H386"/>';
    svg.setAttribute("aria-label", `Dots at ${s.join(", ")}. ${r.join(". ").replace(/<\/?b>/g,"")}.`);
    read.innerHTML = r.join(". ") + ".";
  }
  if (sl) sl.addEventListener("input", draw); draw();
});
