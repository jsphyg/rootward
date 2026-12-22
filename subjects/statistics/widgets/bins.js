// Histogram with a slider for the bin width. Lines: data: numbers, widths: choices, start: first width shown, unit. A bin includes its left edge. Used on: stat-histogram.
LW.widget("bins", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const nums = s => s.split(",").map(x => parseFloat(x)), data = nums(o.data), widths = nums(o.widths), id = "bn" + Math.random().toString(36).slice(2,8);
  el.innerHTML = `<div class="wcard"><h3>Change the width of the bins</h3><svg viewBox="0 0 400 250" role="img"></svg>
    <label for="${id}">Each bin is <b><output></output></b> ${o.unit} wide</label><input id="${id}" type="range" min="0" max="${widths.length-1}" step="1" value="${Math.max(0, widths.indexOf(parseFloat(o.start)))}">
    <p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input"), out = el.querySelector("output"), read = el.querySelector(".read");
  const L=34, R=390, T=16, B=206, end = 70;
  function draw(){
    const w = widths[+sl.value], n = Math.ceil(end/w), counts = Array(n).fill(0);
    data.forEach(v => counts[Math.floor(v/w)]++);
    const hi = Math.max(...counts), span = n*w, X = v => L + v/span*(R-L), Y = c => B - c/hi*(B-T), k = counts.indexOf(hi);
    const step = [1,2,5,10].find(s => hi/s <= 6) || 20, tick = w*Math.ceil(n/8);
    let h = "";
    for (let c=0; c<=hi; c+=step) h += `<text class="mt" x="${L-7}" y="${Y(c)+4}" text-anchor="end">${c}</text>`;
    for (let v=0; v<=span; v+=tick) h += `<text class="mt" x="${X(v).toFixed(1)}" y="${B+18}" text-anchor="middle">${v}</text>`;
    counts.forEach((c,i) => { if (c) h += `<rect x="${X(i*w).toFixed(1)}" y="${Y(c).toFixed(1)}" width="${(X(w)-X(0)).toFixed(1)}" height="${(B-Y(c)).toFixed(1)}" style="fill:var(--accent);fill-opacity:.6;stroke:var(--bg);stroke-width:1"/>`; });
    svg.innerHTML = `${h}<path class="ax" fill="none" d="M${L} ${B}H${R}"/><text class="mt" x="${(L+R)/2}" y="${B+38}" text-anchor="middle">${o.unit}</text>`;
    svg.setAttribute("aria-label", `Histogram of ${data.length} values with bins ${w} ${o.unit} wide. Counts from left to right: ${counts.join(", ")}.`);
    out.textContent = w;
    const ties = counts.filter(c => c === hi).length;
    read.innerHTML = ties > 1 ? `${n} bins. ${ties} of them tie for tallest, with <b>${hi}</b> each.` : `${n} bins. The tallest is ${k*w} to ${(k+1)*w} ${o.unit}, with <b>${hi}</b> of the ${data.length} values.`;
  }
  sl.addEventListener("input", draw); draw();
});
