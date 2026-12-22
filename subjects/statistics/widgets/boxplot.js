// Box plot from data, with the five numbers labeled and outliers beyond 1.5 box lengths drawn as dots. Quartiles are the medians of the lower and upper halves.
// Lines: one "Name: numbers" line per box, plus unit:. Used on: stat-box.
LW.widget("boxplot", function(el, lw, args){
  const rows = []; let unit = "";
  args.lines.forEach(s => { const i = s.indexOf(":"), k = s.slice(0,i).trim(), v = s.slice(i+1).trim(); if (k === "unit") unit = v; else rows.push([k, v.split(",").map(Number).sort((a,b) => a-b)]); });
  const med = a => a.length%2 ? a[(a.length-1)/2] : (a[a.length/2-1]+a[a.length/2])/2, all = rows.flatMap(r => r[1]), lo = Math.min(...all), hi = Math.max(...all), X = v => 24 + (v-lo)/(hi-lo)*352, R = 92, H = rows.length*R + 34;
  let h = "", say = [];
  rows.forEach(([k,d],i) => {
    const n = d.length, q1 = med(d.slice(0, Math.floor(n/2))), q2 = med(d), q3 = med(d.slice(Math.ceil(n/2))), w = 1.5*(q3-q1), inn = d.filter(v => v >= q1-w && v <= q3+w), a = inn[0], b = inn[inn.length-1], y = i*R + 50;
    h += `<text class="mt" x="24" y="${y-34}">${k}</text><path class="ln" d="M${X(a)} ${y}H${X(q1)}M${X(q3)} ${y}H${X(b)}M${X(a)} ${y-8}v16M${X(b)} ${y-8}v16"/><rect x="${X(q1)}" y="${y-17}" width="${X(q3)-X(q1)}" height="34" style="fill:var(--accent);fill-opacity:.35;stroke:var(--accent);stroke-width:1.6"/><path d="M${X(q2)} ${y-17}v34" style="stroke:var(--ink);stroke-width:3"/>`;
    [a,q1,q2,q3,b].forEach((v,j,t) => { h += `<text x="${X(v)}" y="${j%2 ? y-22 : y+33}" text-anchor="middle">${v}</text>`; });
    d.filter(v => v < q1-w || v > q3+w).forEach(v => { h += `<circle cx="${X(v)}" cy="${y}" r="4.5" style="fill:var(--warn)"/><text x="${X(v)}" y="${y+33}" text-anchor="middle">${v}</text>`; });
    say.push(`${k}: from ${a} to ${b}, box from ${q1} to ${q3}, median ${q2}`);
  });
  el.innerHTML = `<figure class="fig"><svg viewBox="0 0 400 ${H}" role="img" aria-label="Box plot. ${say.join(". ")}.">${h}<text class="mt" x="200" y="${H-6}" text-anchor="middle">${unit}</text></svg><figcaption>${args.caption}</figcaption></figure>`;
});
