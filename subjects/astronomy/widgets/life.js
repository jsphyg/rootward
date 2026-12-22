// Pick a mass and follow the star from birth to death across the H-R diagram. Used on: stellar-evolution.
LW.widget("life", function(el, lw, args){
  const C = AstroSim.C;
  // Each stage: [name, log T, log L] at its start. Rounded, schematic values.
  const STARS = {
    "0.5": {life:"57 billion years", gyr:57, note:"The universe is too young for any to have died: this ending is predicted.", stages:[
      ["Main sequence",3.57,-1.4],["Main sequence, slowly brightening",3.59,-1.15],["Red giant (predicted)",3.52,2.3],["Shedding outer layers",4.6,1.5],["White dwarf, mostly helium",4.35,-1.8],["Cooling white dwarf",3.85,-3.8]]},
    "1": {life:"10 billion years", gyr:10, stages:[
      ["Main sequence",3.75,-.15],["Main sequence, slowly brightening",3.76,.3],["Red giant: hydrogen burns in a shell",3.68,.6],["Red giant, near its largest",3.49,3.4],["Helium fusing into carbon",3.68,1.7],["Second giant stage",3.5,3.6],["Planetary nebula: layers drift away",5.05,3.4],["White dwarf",4.4,-1.5],["Cooling white dwarf",3.85,-3.8]]},
    "2": {life:"1.8 billion years", gyr:1.8, stages:[
      ["Main sequence",3.95,1.2],["Main sequence, slowly brightening",3.9,1.45],["Red giant",3.66,2],["Red giant, near its largest",3.52,3.3],["Helium fusing into carbon",3.68,1.8],["Second giant stage",3.5,3.8],["Planetary nebula",5.1,3.6],["White dwarf",4.45,-1.3],["Cooling white dwarf",3.9,-3.5]]},
    "10": {life:"30 million years", gyr:.03, sn:"neutron star", stages:[
      ["Main sequence",4.4,3.75],["Main sequence",4.36,4],["Red supergiant",3.57,4.5],["Heavier elements fusing in layers",3.55,4.75],["Supernova!",3.9,9],["Neutron star: too small to plot",5.8,-1]]},
    "25": {life:"3 million years", gyr:.003, sn:"black hole", stages:[
      ["Main sequence",4.58,4.9],["Main sequence",4.5,5.2],["Red supergiant",3.57,5.4],["Iron core builds up",3.56,5.55],["Supernova (some may collapse quietly)",3.9,9.2],["Black hole (likely)",3.4,-9]]}
  };
  const col = lt => { const T = Math.pow(10,lt); return T > 10000 ? "#a9c6ff" : T > 7500 ? "#dce6ff" : T > 6000 ? "#fff7e0" : T > 5200 ? "#ffe69a" : T > 3700 ? "#ffbd6f" : "#ff8f5e"; };
  AstroSim(el, args, {
    title: "Live a star's life",
    animate: true,
    height: w => w*1.02,
    controls: [
      {id:"m", type:"choice", label:"Mass (Suns)", options:[["0.5","0.5"],["1","1"],["2","2"],["10","10"],["25","25"]], value:"1", change:(S, api) => { api.set("p", 0); S.real = 0; api.play(); }},
      {id:"p", type:"range", label:"Life story (not to time scale)", min:0, max:100, step:.5, value:0, fmt:v => Math.round(v) + "%", change:(S, api) => api.pause()}
    ],
    goals: [
      {text:"Follow a star until it is a white dwarf", test:S => +S.m <= 2 && S.p >= 93},
      {text:"Set off a supernova", test:S => +S.m >= 10 && S.p >= 80},
      {text:"Compare: which mass spends the shortest time shining?", test:S => S.m === "25"}
    ],
    init: (S, api) => { S.real = 0; api.pause(); },
    onPlay: S => { if(S.p >= 100) S.p = 0; S.real = S.p; },
    draw(d, S, dt, api){
      const {w,h} = d, star = STARS[S.m], n = star.stages.length;
      if(dt && api && api.playing()){ S.real = (S.real === undefined ? S.p : S.real) + dt*6; if(S.real >= 100){ S.real = 100; api.pause(); } api.set("p", Math.round(S.real*2)/2); }
      // Position in the story: stage i plus a fraction toward the next.
      const q = S.p/100*(n-1), i = Math.min(n-2, Math.floor(q)), f = q - i, a = star.stages[i], b = star.stages[i+1];
      const shown = star.stages[Math.min(n-1, Math.round(q))];
      const jump = Math.abs(b[2]) > 7 || Math.abs(a[2]) > 7;            // supernova and collapse are sudden
      const lt = jump ? shown[1] : a[1] + (b[1]-a[1])*f, ll = jump ? shown[2] : a[2] + (b[2]-a[2])*f;
      const x0 = 30, x1 = w-8, y0 = 10, y1 = h*.56, X = v => x0 + (x1-x0)*(5.2-v)/(5.2-3.4), Y = v => y0 + (y1-y0)*(6.2-v)/(6.2+4.2);
      d.line(x0,y0,x0,y1,C.muted,1); d.line(x0,y1,x1,y1,C.muted,1);
      d.text("hotter ←  surface temperature", x0+4, y1+15, C.muted, "left", 11);
      d.text("power ↑", x0+4, y0+10, C.muted, "left", 11);
      d.path([[4.58,5.3],[4.4,4],[3.98,1.4],[3.76,0],[3.58,-1.4],[3.48,-2.6]].map(p => [X(p[0]), Y(p[1])]), "#f4e7b826", 9);
      d.text("main sequence", X(3.98)-6, Y(.6), C.muted, "right", 10);
      const vis = s => Math.abs(s[2]) < 7;
      d.path(star.stages.filter(vis).map(s => [X(s[1]), Y(s[2])]), "#86c9bd77", 1.4, [4,4]);
      const onChart = Math.abs(ll) < 7, dead = shown[2] < -7 || (shown[1] > 5.5);
      if(onChart && !dead) d.disc(X(lt), Y(ll), 6, col(lt));
      // The star itself, sized by the cube root of its true radius so everything fits.
      const top = y1 + 24, cy = (top + h)/2, cx = w*.5, name = shown[0];
      d.rect(0, top, w, 1, C.line);
      const R = Math.sqrt(Math.pow(10, ll))*Math.pow(5800/Math.pow(10, lt), 2), max = (h-top)/2 - 8;
      d.stars(30, 2, 0, top, w, h-top);
      if(name.startsWith("Supernova")){ d.glow(cx,cy,max*2.4,"#fff3c0cc"); d.disc(cx,cy,max*.35,"#fff"); }
      else if(name.startsWith("Neutron")){ d.glow(cx,cy,30,"#9cc4ffaa"); d.disc(cx,cy,3,"#fff"); d.line(cx-60,cy+22,cx+60,cy-22,"#9cc4ff66",2); }
      else if(name.startsWith("Black")){ d.ring(cx,cy,14,C.warn,3); d.disc(cx,cy,11,"#000"); }
      else { const r = Math.min(max, Math.max(2.5, 11*Math.cbrt(R)));
        if(name.startsWith("Planetary") || name.startsWith("Shedding")){ d.ring(cx,cy,max*(.45+.5*f),"#86c9bd66",10); d.disc(cx,cy,4,"#cfe0ff"); }
        else { d.glow(cx,cy,r*1.8,"#ffd9a066"); d.disc(cx,cy,r,col(lt)); } }
      const radius = R > 2 ? AstroSim.fmt(R) + " × the Sun" : R > .05 ? AstroSim.sig(R) + " × the Sun" : "about the size of a planet";
      return `<b>${name}</b>${onChart && !dead && !name.startsWith("Planetary") && !name.startsWith("Shedding") ? `. Radius: ${radius}.` : "."}<br>Main sequence lasts <b>${star.life}</b>, about 90% of its life.${star.note ? " " + star.note : ""}`;
    }
  });
});
