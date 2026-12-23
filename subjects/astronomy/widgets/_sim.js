// Shared shell for the Astronomy simulations: canvas, controls, readout and "Try this" goals.
// Use: AstroSim(el, args, {title, height(w), controls, goals, animate, init(S), draw(d, S, dt) -> readout, tap(x, y, S, w, h, api, isNewTouch)})
const AstroSim = (function(){
  const C = {ink:"#f4e7b8", muted:"#bfae86", accent:"#86c9bd", good:"#b7d98c", warn:"#eda25e", bad:"#e8826f", sky:"#1a110c", line:"#4a3626", sun:"#ffd36b", blue:"#9cc4ff"};
  const TAU = Math.PI*2;
  const fmt = (v, n) => Number(v).toLocaleString("en-US", {maximumFractionDigits: n === undefined ? 0 : n}).replace("-", "−");
  const sig = (v, n) => Number(v).toLocaleString("en-US", {maximumSignificantDigits: n || 2}).replace("-", "−");
  // A repeatable random number source, so every visit draws the same sky.
  function rand(seed){ let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function pen(ctx){
    const d = {ctx, w:0, h:0};
    d.disc = (x,y,r,color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x,y,Math.max(0,r),0,TAU); ctx.fill(); };
    d.ring = (x,y,r,color,width,dash) => { ctx.strokeStyle = color; ctx.lineWidth = width||1; ctx.setLineDash(dash||[]); ctx.beginPath(); ctx.arc(x,y,Math.max(0,r),0,TAU); ctx.stroke(); ctx.setLineDash([]); };
    d.path = (pts,color,width,dash) => { ctx.strokeStyle = color; ctx.lineWidth = width||1; ctx.setLineDash(dash||[]); ctx.beginPath(); pts.forEach((p,i) => i ? ctx.lineTo(p[0],p[1]) : ctx.moveTo(p[0],p[1])); ctx.stroke(); ctx.setLineDash([]); };
    d.line = (x1,y1,x2,y2,color,width,dash) => d.path([[x1,y1],[x2,y2]],color,width,dash);
    d.fill = (pts,color) => { ctx.fillStyle = color; ctx.beginPath(); pts.forEach((p,i) => i ? ctx.lineTo(p[0],p[1]) : ctx.moveTo(p[0],p[1])); ctx.closePath(); ctx.fill(); };
    d.rect = (x,y,w,h,color) => { ctx.fillStyle = color; ctx.fillRect(x,y,w,h); };
    d.text = (str,x,y,color,align,size,weight) => { ctx.fillStyle = color||C.muted; ctx.textAlign = align||"left"; ctx.font = `${weight||400} ${size||12}px Inter, system-ui, sans-serif`; ctx.fillText(str,x,y); };
    d.glow = (x,y,r,color) => { const g = ctx.createRadialGradient(x,y,0,x,y,Math.max(1,r)); g.addColorStop(0,color); g.addColorStop(1,color.slice(0,7)+"00"); d.disc(x,y,r,g); };
    d.arrow = (x1,y1,x2,y2,color,width) => { const a = Math.atan2(y2-y1,x2-x1), s = 6; d.line(x1,y1,x2,y2,color,width); d.fill([[x2,y2],[x2-s*Math.cos(a-.45),y2-s*Math.sin(a-.45)],[x2-s*Math.cos(a+.45),y2-s*Math.sin(a+.45)]],color); };
    d.stars = (n,seed,x,y,w,h) => { const r = rand(seed); for(let i=0;i<n;i++){ const px = x+r()*w, py = y+r()*h; d.disc(px,py,r()<.15?1.2:.7,"#f4e7b866"); } };
    return d;
  }

  function make(el, args, cfg){
    const uid = "s" + Math.random().toString(36).slice(2,8), esc = t => String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
    el.innerHTML = `<figure class="fig sim">
      <div class="sim-head"><strong>${esc(cfg.title)}</strong>${cfg.animate ? `<button type="button" class="sim-btn sim-play"></button>` : ""}</div>
      <canvas role="img" aria-label="${esc(cfg.title)} simulation"></canvas>
      <p class="sim-read"${cfg.animate ? "" : ' aria-live="polite"'}></p>
      <div class="sim-controls"></div>
      ${cfg.goals ? `<div class="sim-goals"><span>Try this</span><ul>${cfg.goals.map(g => `<li><i aria-hidden="true">○</i> ${esc(g.text)}</li>`).join("")}</ul></div>` : ""}
      <figcaption>${args.caption || ""}</figcaption></figure>`;
    const canvas = el.querySelector("canvas"), ctx = canvas.getContext("2d"), read = el.querySelector(".sim-read"),
          box = el.querySelector(".sim-controls"), items = [...el.querySelectorAll(".sim-goals li")], play = el.querySelector(".sim-play");
    const S = {t:0, touched:false}, d = pen(ctx), ui = {}, armed = [];
    let playing = !!cfg.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches, visible = true, raf = 0, last = 0, shown = "";

    (cfg.controls || []).forEach(c => {
      if(c.type === "button"){
        const b = document.createElement("button"); b.type = "button"; b.className = "sim-btn"; b.textContent = c.label;
        b.onclick = () => { S.touched = true; c.click(S, api); render(0); }; box.appendChild(b); return;
      }
      if(c.type === "choice"){
        const g = document.createElement("div"); g.className = "sim-choice"; g.setAttribute("role","group"); g.setAttribute("aria-label", c.label);
        g.innerHTML = `<span>${esc(c.label)}</span>`;
        const buttons = c.options.map(([v, label]) => {
          const b = document.createElement("button"); b.type = "button"; b.className = "sim-btn"; b.textContent = label;
          b.onclick = () => { S.touched = true; api.set(c.id, v); if(c.change) c.change(S, api); render(0); };
          g.appendChild(b); return [v, b];
        });
        ui[c.id] = v => buttons.forEach(([bv, b]) => { b.classList.toggle("on", bv === v); b.setAttribute("aria-pressed", bv === v); });
        box.appendChild(g); api_set(c.id, c.value); return;
      }
      const lab = document.createElement("label"); lab.className = "sim-range";
      lab.innerHTML = `<span>${esc(c.label)}</span><output></output><input id="${uid}${c.id}" type="range">`;
      const input = lab.querySelector("input"), out = lab.querySelector("output");
      const L = c.log, to = v => L ? Math.log(v) : v, from = p => L ? Math.exp(p) : p;
      input.min = to(c.min); input.max = to(c.max); input.step = L ? (Math.log(c.max) - Math.log(c.min))/1000 : (c.step || 1);
      ui[c.id] = v => { input.value = to(v); out.textContent = c.fmt ? c.fmt(v) : fmt(v, 2); };
      input.oninput = () => { let v = from(+input.value); if(c.round) v = c.round(v); S.touched = true; S[c.id] = v; out.textContent = c.fmt ? c.fmt(v) : fmt(v, 2); if(c.change) c.change(S, api); render(0); };
      box.appendChild(lab); api_set(c.id, c.value);
    });
    function api_set(id, v){ S[id] = v; if(ui[id]) ui[id](v); }
    var api = undefined;
    api = {set: api_set, redraw: () => render(0), pause: () => setPlaying(false), play: () => setPlaying(true), playing: () => playing};

    function size(){
      const w = canvas.clientWidth || 340, h = Math.round(cfg.height ? cfg.height(w) : w*.75), k = Math.min(window.devicePixelRatio || 1, 2);
      if(canvas.width !== Math.round(w*k) || canvas.height !== Math.round(h*k)){ canvas.width = Math.round(w*k); canvas.height = Math.round(h*k); canvas.style.height = h+"px"; }
      ctx.setTransform(k,0,0,k,0,0); d.w = w; d.h = h;
    }
    function render(dt){
      size(); d.rect(0,0,d.w,d.h,C.sky);
      const text = cfg.draw(d, S, dt, api) || "";
      if(text !== shown){ read.innerHTML = text; shown = text; }
      // A goal ticks only when the reader brings it about: it must have been untrue at least once first.
      (cfg.goals || []).forEach((g,i) => { if(items[i].classList.contains("done")) return; const ok = g.test(S);
        if(!ok) armed[i] = true; else if(armed[i] && S.touched){ items[i].classList.add("done"); items[i].querySelector("i").textContent = "✓"; } });
    }
    function frame(now){
      raf = 0;
      if(!el.isConnected) return;
      const dt = last ? Math.min(now - last, 60)/1000 : 0; last = now;
      S.t += dt; render(dt); loop();
    }
    function loop(){ if(playing && visible && !raf) raf = requestAnimationFrame(frame); }
    function setPlaying(p){ playing = p; last = 0; if(play) play.textContent = p ? "Pause" : "Play"; if(p) loop(); }
    if(play) play.onclick = () => { S.touched = true; setPlaying(!playing); if(cfg.onPlay) cfg.onPlay(S, api, playing); };
    if(cfg.tap){
      let down = false;
      const at = e => { const r = canvas.getBoundingClientRect(); S.touched = true; cfg.tap(e.clientX - r.left, e.clientY - r.top, S, d.w, d.h, api, e.type === "pointerdown"); render(0); };
      canvas.classList.add("sim-tap");
      canvas.addEventListener("pointerdown", e => { down = true; at(e); });
      canvas.addEventListener("pointermove", e => { if(down) at(e); });
      ["pointerup","pointercancel","pointerleave"].forEach(n => canvas.addEventListener(n, () => { down = false; }));
    }
    if(window.IntersectionObserver) new IntersectionObserver(es => { visible = es[es.length-1].isIntersecting; last = 0; if(visible) loop(); }).observe(canvas);
    if(window.ResizeObserver) new ResizeObserver(() => { if(el.isConnected && canvas.clientWidth) render(0); }).observe(canvas);
    if(cfg.init) cfg.init(S, api);
    if(play) play.textContent = playing ? "Pause" : "Play";
    render(0); loop();
    return api;
  }
  make.C = C; make.TAU = TAU; make.fmt = fmt; make.sig = sig; make.rand = rand;
  return make;
})();
