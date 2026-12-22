// A geometry figure drawn from data lines, with optional sliders. One file serves every page.
//   title: heading          view: xmin xmax ymin ymax   (same scale both ways; y points up)
//   s: a | Label | min | max | step | start | unit      (sliders, named by the first field)
//   let: h = expression           pt: A = x, y ; where      (where: n s e w ne nw se sw, or - for no dot or name)
//   seg: A B ; class       ray: A B ; class     line: A B ; class      (classes: ln, cv, sec, tan, dim)
//   poly: A B C D ; fill          circle: O r ; class       arc: O r from to ; class      (degrees, counterclockwise)
//   ngon: O r n ; lines         (regular n-sided shape, lines = fold lines)
//   sector: O r from to           ang: A V B ; text         right: A V B        tick: A B n        arrow: A B n
//   text: x, y ; words with {expression:decimals}           read: words with {expression:decimals}
// Expressions use slider and let names, pi, + - * / ^, sin cos tan (degrees), asin acos atan (degrees), sqrt abs min max,
// Ax Ay (coordinates of point A), dist(A,B), angle(A,V,B). They are parsed here, never run as code. Put spaces around *.
LW.widget("geo", function(el, lw, args){
  const un = s => s.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/−/g,"-"), id = "geo" + Math.random().toString(36).slice(2,8);
  const o = {}, items = [], sliders = []; let title = "", view = "0 10 0 7", read = "";
  args.lines.forEach(l => { const i = l.indexOf(":"), k = l.slice(0,i).trim(), v = un(l.slice(i+1).trim());
    if (k === "title") title = v; else if (k === "view") view = v; else if (k === "read") read = v; else if (k === "s") sliders.push(v.split("|").map(q => q.trim())); else items.push([k,v]); });
  const D = Math.PI/180, pts = {}, vars = {};
  const F = {sin:x=>Math.sin(x*D), cos:x=>Math.cos(x*D), tan:x=>Math.tan(x*D), asin:x=>Math.asin(x)/D, acos:x=>Math.acos(x)/D, atan:x=>Math.atan(x)/D, sqrt:Math.sqrt, abs:Math.abs, min:Math.min, max:Math.max};
  const angle = (A,V,B) => { const a = Math.atan2(A[1]-V[1],A[0]-V[0]), b = Math.atan2(B[1]-V[1],B[0]-V[0]); let d = Math.abs(a-b)/D; return d > 180 ? 360-d : d; };
  function ev(src){
    const t = src.match(/\d+\.?\d*|\.\d+|[A-Za-z][A-Za-z0-9]*|[-+*\/^(),]/g) || []; let i = 0;
    const sum = () => { let a = prod(); while (t[i] === "+" || t[i] === "-") { const op = t[i++], r = prod(); a = op === "+" ? a+r : a-r; } return a; };
    const prod = () => { let a = neg(); while (t[i] === "*" || t[i] === "/") { const op = t[i++], r = neg(); a = op === "*" ? a*r : a/r; } return a; };
    const neg = () => { if (t[i] === "-") { i++; return -neg(); } return pow(); };
    const pow = () => { const b = atom(); if (t[i] === "^") { i++; return Math.pow(b, neg()); } return b; };
    const name = () => { const k = t[i++]; if (t[i] === ",") i++; return pts[k]; };
    const atom = () => { const k = t[i++];
      if (k === "(") { const r = sum(); i++; return r; }
      if (k === "dist") { i++; const A = name(), B = name(); i++; return Math.hypot(A[0]-B[0], A[1]-B[1]); }
      if (k === "angle") { i++; const A = name(), V = name(), B = name(); i++; return angle(A,V,B); }
      if (F[k]) { i++; const a = [sum()]; while (t[i] === ",") { i++; a.push(sum()); } i++; return F[k](...a); }
      if (k === "pi") return Math.PI;
      if (k in vars) return vars[k];
      if (/^[A-Z]\d?[xy]$/.test(k) && pts[k.slice(0,-1)]) return pts[k.slice(0,-1)][k.endsWith("x") ? 0 : 1];
      return +k; };
    return sum();
  }
  const f = (v,d=1) => { const r = +v.toFixed(d); return isFinite(r) ? String(Object.is(r,-0) ? 0 : r).replace("-", "−") : "no value"; };
  const fill = s => s.replace(/\{([^}]*)\}/g, (m,p) => { const [e,d] = p.split(":"); return f(ev(e), d === undefined ? 1 : +d); });
  const [x0,x1,y0,y1] = view.split(/\s+/).map(Number), W = 400, k = W/(x1-x0), H = Math.round((y1-y0)*k), X = x => (x-x0)*k, Y = y => H-(y-y0)*k, P = n => [X(pts[n][0]), Y(pts[n][1])];
  el.innerHTML = `<div class="wcard"><h3>${title}</h3><svg viewBox="0 0 ${W} ${H}" role="img"></svg>${sliders.map((s,i) => `<label for="${id}${i}">${s[1]}: <b><output></output></b></label><input id="${id}${i}" type="range" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${s[5]}">`).join("")}${read ? '<p class="read" aria-live="polite"></p>' : ""}<p class="cap">${args.caption}</p></div>`;
  const svg = el.querySelector("svg"), sl = [...el.querySelectorAll("input")], outs = el.querySelectorAll("output"), rd = el.querySelector(".read");
  const style = c => c === "dim" ? 'style="fill:none;stroke:var(--muted);stroke-width:1.4;stroke-dasharray:4 5;opacity:.8"' : `class="${c || "ln"}" fill="none"`;
  const two = s => { const i = s.indexOf(";"); return i < 0 ? [s.trim(), ""] : [s.slice(0,i).trim(), s.slice(i+1).trim()]; };
  const arcPath = (cx,cy,r,a,b) => { let d = ""; const n = Math.max(2, Math.ceil(Math.abs(b-a)/3)); for (let i=0;i<=n;i++) { const t = (a+(b-a)*i/n)*D; d += (i ? "L" : "M") + (cx+r*Math.cos(t)).toFixed(1) + " " + (cy-r*Math.sin(t)).toFixed(1); } return d; };
  const off = {n:[0,-9,"middle"],s:[0,18,"middle"],e:[9,4,"start"],w:[-9,4,"end"],ne:[7,-7,"start"],nw:[-7,-7,"end"],se:[7,15,"start"],sw:[-7,15,"end"]};
  function draw(){
    Object.keys(pts).forEach(n => delete pts[n]);
    sl.forEach((s,i) => { vars[sliders[i][0]] = +s.value; outs[i].textContent = f(+s.value,2) + (sliders[i][6] || ""); });
    let h = "", top = "";
    items.forEach(([key,v]) => {
      const [a,c] = two(v), w = a.split(/\s+/);
      if (key === "let") { const i = a.indexOf("="); vars[a.slice(0,i).trim()] = ev(a.slice(i+1)); }
      else if (key === "pt") { const i = a.indexOf("="), n = a.slice(0,i).trim(), rest = a.slice(i+1); let depth = 0, cut = -1; [...rest].forEach((ch,j) => { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && !depth && cut < 0) cut = j; });
        pts[n] = [ev(rest.slice(0,cut)), ev(rest.slice(cut+1))];
        if (c !== "-") { const [dx,dy,an] = off[c || "ne"], [px,py] = P(n); top += `<circle class="pt" cx="${px}" cy="${py}" r="3.5"/><text x="${px+dx}" y="${py+dy}" text-anchor="${an}">${n}</text>`; } }
      else if (key === "seg" || key === "ray" || key === "line") { let [px,py] = P(w[0]), [qx,qy] = P(w[1]); const L = Math.hypot(qx-px,qy-py) || 1, ux = (qx-px)/L, uy = (qy-py)/L;
        if (key !== "seg") { qx += ux*800; qy += uy*800; } if (key === "line") { px -= ux*800; py -= uy*800; }
        h += `<path ${style(c)} d="M${px.toFixed(1)} ${py.toFixed(1)}L${qx.toFixed(1)} ${qy.toFixed(1)}"/>`; }
      else if (key === "poly") h += `<path d="M${w.map(n => P(n).map(q => q.toFixed(1)).join(" ")).join("L")}z" style="fill:var(${c === "warm" ? "--warn" : "--accent"});fill-opacity:.18;stroke:none"/>`;
      else if (key === "circle") { const [px,py] = P(w[0]); h += `<circle ${style(c || "cv")} cx="${px}" cy="${py}" r="${Math.max(0, ev(w.slice(1).join(""))*k)}"/>`; }
      else if (key === "ngon") { const C = pts[w[0]], r = ev(w[1]), n = Math.round(ev(w.slice(2).join(""))); let d = "", spokes = "";
        for (let i=0;i<n;i++) { const t = (90+360*i/n)*D; d += (i ? "L" : "M") + X(C[0]+r*Math.cos(t)).toFixed(1) + " " + Y(C[1]+r*Math.sin(t)).toFixed(1); spokes += `M${X(C[0]+r*Math.cos(t))} ${Y(C[1]+r*Math.sin(t))}L${X(C[0]-r*Math.cos(t))} ${Y(C[1]-r*Math.sin(t))}`; }
        h += `<path d="${d}z" style="fill:var(--accent);fill-opacity:.18;stroke:var(--accent);stroke-width:2.2"/>`; if (c === "lines") h += `<path d="${spokes}" style="fill:none;stroke:var(--warn);stroke-width:1.2;stroke-dasharray:5 5"/>`; }
      else if (key === "arc" || key === "sector") { const [px,py] = P(w[0]), r = ev(w[1])*k, p = arcPath(px,py,r,ev(w[2]),ev(w[3]));
        h += key === "arc" ? `<path ${style(c || "sec")} d="${p}"/>` : `<path d="M${px} ${py}L${p.slice(1)}z" style="fill:var(--warn);fill-opacity:.25;stroke:var(--warn);stroke-width:1.5"/>`; }
      else if (key === "ang") { const [ax,ay] = P(w[0]), [vx,vy] = P(w[1]), [bx,by] = P(w[2]); let s = Math.atan2(vy-ay, ax-vx)/D, e = Math.atan2(vy-by, bx-vx)/D, d = ((e-s)%360+360)%360; if (d > 180) { s = e; d = 360-d; }
        const r = d < 35 ? 34 : 22, m = (s+d/2)*D, lab = fill(c); h += `<path class="sec" fill="none" d="${arcPath(vx,vy,r,s,s+d)}"/>`; if (lab) top += `<text x="${vx+(r+15)*Math.cos(m)}" y="${vy-(r+15)*Math.sin(m)+4}" text-anchor="middle">${lab}</text>`; }
      else if (key === "right") { const [ax,ay] = P(w[0]), [vx,vy] = P(w[1]), [bx,by] = P(w[2]), u = Math.hypot(ax-vx,ay-vy)||1, q = Math.hypot(bx-vx,by-vy)||1, a1 = [(ax-vx)/u*12,(ay-vy)/u*12], b1 = [(bx-vx)/q*12,(by-vy)/q*12];
        h += `<path class="ax" fill="none" d="M${vx+a1[0]} ${vy+a1[1]}l${b1[0]} ${b1[1]}l${-a1[0]} ${-a1[1]}"/>`; }
      else if (key === "tick" || key === "arrow") { const [px,py] = P(w[0]), [qx,qy] = P(w[1]), L = Math.hypot(qx-px,qy-py)||1, ux = (qx-px)/L, uy = (qy-py)/L, n = +w[2] || 1;
        for (let i=0;i<n;i++) { const s = (i-(n-1)/2)*7, mx = (px+qx)/2+ux*s, my = (py+qy)/2+uy*s; h += key === "tick" ? `<path class="ln" d="M${mx-uy*6} ${my+ux*6}L${mx+uy*6} ${my-ux*6}"/>` : `<path class="ln" fill="none" d="M${mx-ux*6-uy*5} ${my-uy*6+ux*5}L${mx} ${my}L${mx-ux*6+uy*5} ${my-uy*6-ux*5}"/>`; } }
      else if (key === "text") { const i = a.indexOf(","); top += `<text x="${X(ev(a.slice(0,i)))}" y="${Y(ev(a.slice(i+1)))+4}" text-anchor="middle">${fill(c)}</text>`; }
    });
    svg.innerHTML = h + top; if (rd) rd.innerHTML = fill(read).replace(/&lt;(\/?b)&gt;/g,"<$1>"); svg.setAttribute("aria-label", title + ". " + (rd ? rd.textContent : args.caption || ""));
  }
  sl.forEach(s => s.addEventListener("input", draw)); draw();
});
