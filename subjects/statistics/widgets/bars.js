// Plain bar chart from "Label: number" lines, plus "unit:" for the axis. Bars start at zero. Used on: stat-bar.
LW.widget("bars", function(el, lw, args){
  const rows = [], opt = {};
  args.lines.forEach(s => { const i = s.indexOf(":"), k = s.slice(0,i).trim(), v = s.slice(i+1).trim(); if (k === "unit") opt.unit = v; else rows.push([k, parseFloat(v)]); });
  const W=400, R=34, L=64, max = Math.max(...rows.map(r => r[1])), H = rows.length*R + 8;
  const X = v => v/max*(W-L-44);
  el.innerHTML = `<figure class="fig"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart. ${rows.map(r => r[0]+": "+r[1]+" "+(opt.unit||"")).join(". ")}.">${
    rows.map((r,i) => `<text x="${L-8}" y="${i*R+24}" text-anchor="end">${r[0]}</text><rect x="${L}" y="${i*R+8}" width="${X(r[1]).toFixed(1)}" height="${R-12}" style="fill:var(--accent);fill-opacity:.75"/><text x="${(L+X(r[1])+7).toFixed(1)}" y="${i*R+24}">${r[1]}</text>`).join("")
    }<path class="ax" fill="none" d="M${L} 2V${H-2}"/></svg><figcaption>${args.caption}</figcaption></figure>`;
});
