// Two bars and a slider that moves where the axis starts. The readout compares how the bars look with the real ratio. Used on: stat-bar.
LW.widget("axis-start", function(el, lw, args){
  const rows = []; let unit = "";
  args.lines.forEach(s => { const i = s.indexOf(":"), k = s.slice(0,i).trim(), v = s.slice(i+1).trim(); if (k === "unit") unit = v; else rows.push([k, parseFloat(v)]); });
  const [a, b] = rows, lo = Math.min(a[1], b[1]), top = Math.max(a[1], b[1]), id = "ax" + Math.random().toString(36).slice(2,8);
  el.innerHTML = `<div class="wcard"><h3>Move the start of the axis</h3><svg viewBox="0 0 400 250" role="img"></svg>
    <label for="${id}">The axis starts at <b><output></output></b></label><input id="${id}" type="range" min="0" max="${lo-1}" step="1" value="0">
    <p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input"), out = el.querySelector("output"), read = el.querySelector(".read");
  const B=212, T=26, LX=56;
  function draw(){
    const s = +sl.value, Y = v => B - (v-s)/(top-s)*(B-T);
    const bar = (r, x) => `<rect x="${x}" y="${Y(r[1]).toFixed(1)}" width="90" height="${(B-Y(r[1])).toFixed(1)}" style="fill:var(--accent);fill-opacity:.75"/><text x="${x+45}" y="${(Y(r[1])-7).toFixed(1)}" text-anchor="middle">${r[1]}</text><text x="${x+45}" y="${B+20}" text-anchor="middle">${r[0]}</text>`;
    svg.innerHTML = `<path class="ax" fill="none" d="M${LX} ${T-8}V${B}H380"/><text class="mt" x="${LX-8}" y="${B+4}" text-anchor="end">${s}</text>${bar(a, 100)}${bar(b, 240)}`;
    const looks = (b[1]-s)/(a[1]-s), real = b[1]/a[1], f = v => String(+v.toFixed(2));
    svg.setAttribute("aria-label", `Two bars on an axis that starts at ${s}. ${a[0]} is ${a[1]} ${unit} and ${b[0]} is ${b[1]} ${unit}.`);
    out.textContent = s;
    read.innerHTML = `${b[0]} <b>looks ${f(looks)} times</b> as tall. The real ratio is ${b[1]} ÷ ${a[1]} = <b>${f(real)}</b>.`;
  }
  sl.addEventListener("input", draw); draw();
});
