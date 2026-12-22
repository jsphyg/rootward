// A dead core collapses; its mass decides what is left, and a neutron star pulses. Used on: stellar-remnants.
LW.widget("collapse", function(el, lw, args){
  const C = AstroSim.C, TAU = AstroSim.TAU;
  const kind = m => m < 1.4 ? "wd" : m <= 3 ? "ns" : "bh";
  AstroSim(el, args, {
    title: "Crush a star's core",
    animate: true,
    height: w => w*.86,
    controls: [
      {id:"m", type:"range", label:"Mass of the dead core", min:.5, max:8, step:.1, value:1, fmt:v => v.toFixed(1) + " Suns", change:S => { S.go = null; }},
      {type:"button", label:"Let gravity win", click:(S, api) => { S.go = 0; api.play(); }}
    ],
    goals: [
      {text:"Leave a white dwarf", test:S => S.go > 2.2 && kind(S.m) === "wd"},
      {text:"Make a pulsar and catch its flashes", test:S => S.go > 3 && kind(S.m) === "ns"},
      {text:"Make a black hole", test:S => S.go > 2.2 && kind(S.m) === "bh"}
    ],
    init: (S, api) => { S.go = null; S.angle = 0; api.pause(); },
    draw(d, S, dt){
      const {w,h} = d, cx = w*.45, cy = h*.5, big = Math.min(w,h)*.34, k = kind(S.m);
      if(dt && S.go !== null) S.go += dt;
      const p = S.go === null ? 0 : Math.min(1, S.go/2), ease = p*p;
      const end = k === "wd" ? big*.45 : k === "ns" ? big*.1 : 0;
      const r = big + (end - big)*ease;
      d.stars(60, 41, 0, 0, w, h);
      if(k === "ns" && p >= 1){
        S.angle += dt*TAU*.5;                                  // slowed: real pulsars spin far faster
        // Two opposite beams sweep round a cone; one of them crosses you once each turn.
        const sweep = Math.cos(S.angle), len = w*.46, ox = cx + len*.94, oy = cy - len*.34;
        [1,-1].forEach(s => { const bx = cx + s*sweep*len*.94, by = cy - s*len*.34; d.fill([[cx,cy],[bx-11,by-8],[bx+11,by+8]], "#9cc4ff55"); });
        const lit = sweep > .93;
        d.disc(ox, oy, 7, lit ? "#fff" : "#33506b");
        if(lit) d.glow(ox, oy, 28, "#ffffffaa");
        d.text(lit ? "PULSE" : "you", ox, oy - 14, lit ? C.ink : C.muted, "center");
        d.disc(cx,cy,end,"#dce6ff");
      } else if(k === "bh" && p >= 1){ d.ring(cx,cy,big*.13,C.warn,2.5); d.disc(cx,cy,big*.11,"#000"); }
      else if(p >= 1){ d.glow(cx,cy,end*1.9,"#dce6ff77"); d.disc(cx,cy,end,"#eef2ff"); }
      else { d.glow(cx,cy,r*1.5,"#ff9a5c55"); d.disc(cx,cy,Math.max(3,r),"#d9713c"); }
      d.text("Not to scale", 10, 16, C.muted);
      if(S.go === null) return `A ${S.m.toFixed(1)}-Sun core with no fuel left. What will hold it up? Press the button.`;
      if(p < 1) return "Falling inward…";
      if(k === "wd") return "<b>White dwarf</b>, about the size of the Earth. Electrons refuse to be squeezed closer.";
      if(k === "ns") return "<b>Neutron star</b>, about 20 km across. It spins fast, like a skater pulling in their arms. Each sweep of the beam is a pulse (shown slowed).";
      return "<b>Black hole.</b> Nothing we know of can hold up this much mass.";
    }
  });
});
