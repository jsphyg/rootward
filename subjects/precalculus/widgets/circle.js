// The unit circle. mode: angle | point | arc | signs | ref | slope | turn | pyth. start: first angle in degrees. Used on: pre-angle, pre-radian, pre-position, pre-unit, pre-signs, pre-reference, pre-exact, pre-pythid, pre-tan.
LW.widget("circle", function(el, lw, args){
  const o = {}; args.lines.forEach(s => { const i = s.indexOf(":"); o[s.slice(0,i).trim()] = s.slice(i+1).trim(); });
  const M = o.mode, id = "ci" + Math.random().toString(36).slice(2,8), wide = M === "turn", lo = wide ? -540 : 0, hi = wide ? 810 : 360, st = +(o.step || 15);
  const f = (v,d=3) => { const r = +v.toFixed(d); return String(Object.is(r,-0) ? 0 : r).replace("-", "−"); };
  const head = {angle:"Turn the arm",point:"Walk around the unit circle",arc:"Wrap the radius around the edge",signs:"Which signs in which quarter?",ref:"The angle back to the x-axis",slope:"Tangent is the slope of the radius",turn:"Keep turning",pyth:"Across squared plus up squared"}[M];
  el.innerHTML = `<div class="wcard"><h3>${head}</h3><svg viewBox="0 0 400 300" role="img"></svg><label for="${id}">Angle: <b><output></output></b></label><input id="${id}" type="range" min="${lo}" max="${hi}" step="${st}" value="${o.start || 30}"><p class="read" aria-live="polite"></p><p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = el.querySelector("input"), out = el.querySelector("output"), read = el.querySelector(".read"), cx = 200, cy = 150, R = 108, X = x => cx+x*R, Y = y => cy-y*R;
  const gcd = (a,b) => b ? gcd(b,a%b) : a;
  const rad = d => { if (!d) return "0"; const s = d < 0 ? "−" : "", n = Math.abs(d), g = gcd(n,180), p = n/g, q = 180/g; return s+(p === 1 ? "" : p)+"π"+(q === 1 ? "" : "/"+q); };
  const arc = (a,r0,grow) => { let d = ""; const n = Math.max(2,Math.ceil(Math.abs(a)/4)); for (let i=0;i<=n;i++) { const t = a*i/n*Math.PI/180, r = r0+grow*Math.abs(a*i/n)/360; d += (i ? "L" : "M")+X(r*Math.cos(t)).toFixed(1)+" "+Y(r*Math.sin(t)).toFixed(1); } return d; };
  function draw(){
    const d = +sl.value, t = d*Math.PI/180, c = Math.cos(t), s = Math.sin(t), m = ((d%360)+360)%360, ax = d%90 === 0, q = ax ? 0 : Math.floor(m/90)+1, ref = m <= 90 ? m : m <= 180 ? 180-m : m <= 270 ? m-180 : 360-m;
    let h = "", r = "";
    if (M === "signs") [[1,1,"+","+"],[-1,1,"−","+"],[-1,-1,"−","−"],[1,-1,"+","−"]].forEach(([a,b,p,w],i) => { h += `<rect x="${a > 0 ? cx : cx-R}" y="${b > 0 ? cy-R : cy}" width="${R}" height="${R}" style="fill:var(--accent);fill-opacity:${q === i+1 ? .16 : .03}"/><text x="${cx+a*165}" y="${cy-b*92}" text-anchor="middle">cos ${p}</text><text x="${cx+a*165}" y="${cy-b*92+16}" text-anchor="middle">sin ${w}</text>`; });
    h += `<path class="ax" fill="none" d="M${cx-R-28} ${cy}H${cx+R+28}M${cx} ${cy-R-24}V${cy+R+24}"/><circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:var(--accent);stroke-width:2;opacity:.75"/>`;
    if (M !== "signs" && M !== "angle") h += `<text class="mt" x="${X(1)+4}" y="${cy+15}">1</text><text class="mt" x="${X(-1)-18}" y="${cy+15}">−1</text><text class="mt" x="${cx+5}" y="${Y(1)-5}">1</text><text class="mt" x="${cx+5}" y="${Y(-1)+15}">−1</text>`;
    if (M === "arc") { h += `<path d="${arc(d,1,0)}" style="fill:none;stroke:var(--warn);stroke-width:5"/>`; for (let k=1;k<=6;k++) h += `<circle cx="${X(Math.cos(k))}" cy="${Y(Math.sin(k))}" r="3" style="fill:var(--ink)"/><text x="${X(1.13*Math.cos(k))}" y="${Y(1.13*Math.sin(k))+4}" text-anchor="middle">${k}</text>`; }
    else h += `<path d="${arc(d,.22,wide ? .12 : 0)}" style="fill:none;stroke:${wide ? "var(--warn)" : "var(--muted)"};stroke-width:${wide ? 2.4 : 1.5}"/>`;
    if (M === "slope" && Math.abs(c) > .01) { const T = s/c, y = Math.max(-1.32,Math.min(1.32,T)); h += `<path class="ax" fill="none" d="M${X(1)} ${Y(1.35)}V${Y(-1.35)}"/><path style="fill:none;stroke:var(--muted);stroke-dasharray:4 4" d="M${X(-y/T||-1.3)} ${Y(T ? -y : 0)}L${X(y/T||1.3)} ${Y(T ? y : 0)}"/>${Math.abs(T) <= 1.32 ? `<path class="sec" d="M${X(1)} ${cy}V${Y(T)}" style="stroke-width:4"/>` : ""}`; }
    if (M === "ref" && !ax) { const a0 = (m < 180 && m > 90) || (m > 180 && m < 270) ? 180 : m > 270 ? 360 : 0, a = Math.min(a0,m), b = Math.max(a0,m); let p = `M${cx} ${cy}`; for (let i=0;i<=24;i++) { const u = (a+(b-a)*i/24)*Math.PI/180; p += `L${X(.42*Math.cos(u)).toFixed(1)} ${Y(.42*Math.sin(u)).toFixed(1)}`; } h += `<path d="${p}z" style="fill:var(--warn);fill-opacity:.4"/>`; }
    h += `<path class="ln" d="M${cx} ${cy}L${X(c)} ${Y(s)}"/>`;
    if (["point","signs","ref","pyth"].includes(M)) h += `<path class="sec" d="M${cx} ${cy}H${X(c)}" style="stroke-width:3.5"/><path d="M${X(c)} ${cy}V${Y(s)}" style="fill:none;stroke:var(--good);stroke-width:3.5"/>`;
    h += `<circle class="ptw" cx="${X(c)}" cy="${Y(s)}" r="5.5"/>`;
    if (M === "point" || M === "ref") h += `<text x="${X(c)+(c >= -.01 ? 9 : -9)}" y="${Y(s)+(s >= 0 ? -9 : 19)}" text-anchor="${c >= -.01 ? "start" : "end"}">(${f(c,2)}, ${f(s,2)})</text>`;
    svg.innerHTML = h; out.textContent = d === 0 ? "0°" : M === "angle" ? d+"°" : `${f(d)}° = ${rad(d)}`;
    if (M === "point") r = `cos = <b>${f(c)}</b> (across, orange). sin = <b>${f(s)}</b> (up, green).`;
    if (M === "angle") r = `<b>${f(d/360,2)}</b> of a full turn. ${d === 0 ? "No turn yet." : d < 90 ? "Acute: a sharp corner." : d === 90 ? "A right angle." : d < 180 ? "Obtuse: a wide corner." : d === 180 ? "A straight line." : d < 360 ? "More than half a turn." : "Back where it began."}`;
    if (M === "arc") r = `The orange arc is <b>${f(t,2)}</b> radius lengths long, so the angle is <b>${f(t,2)}</b> radians.`;
    if (M === "signs") r = ax ? "On an axis, one of the two is 0." : `Quarter ${q}. cos = <b>${f(c)}</b>, sin = <b>${f(s)}</b>.`;
    if (M === "ref") r = `Reference angle: <b>${f(ref)}°</b>. cos = ${f(c)}, sin = ${f(s)}.`;
    if (M === "slope") r = Math.abs(c) < .01 ? "The radius points straight up or down. A vertical line has no slope, so tan has <b>no value</b>." : `slope = up ÷ across = ${f(s)} ÷ ${c < 0 ? "("+f(c)+")" : f(c)} = <b>${f(s/c)}</b>`;
    if (M === "turn") r = `Same finishing direction as <b>${f(m)}°</b>.${m === d ? "" : ` ${f(d)}° ${d < 0 ? "+" : "−"} ${Math.abs((d-m)/360)} × 360° = ${f(m)}°.`}`;
    if (M === "pyth") r = `cos² = ${f(c*c)} and sin² = ${f(s*s)}. Together: <b>${f(c*c+s*s)}</b>.`;
    read.innerHTML = r; svg.setAttribute("aria-label", `Circle of radius 1 with an angle of ${d} degrees. ` + read.textContent);
  }
  sl.addEventListener("input", draw); draw();
});
