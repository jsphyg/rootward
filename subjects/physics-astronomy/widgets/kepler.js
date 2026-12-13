LW.widget("kepler", function(el, lw, args) {
  const mode = args.lines[0], race = mode === "race", area = mode === "area";
  const title = race ? "03 / ORBIT RACE" : area ? "02 / EQUAL TIME" : "01 / STRETCH AN ORBIT";
  const label = race ? "Outer radius" : "Stretch (eccentricity)";
  el.innerHTML = `<figure class="fig kepler">
    <div class="sky"><header><span>${title}</span><button type="button">PAUSE</button></header>
    <canvas role="img" aria-label="${race ? 'Earth and an outer planet orbit the Sun from the same starting line.' : area ? 'Equal-area sectors at the closest and farthest points of an orbit.' : 'One focus holds the Sun. The other is marked with a cross.'}"></canvas>
    <div class="stats"><span></span><span></span></div></div>
    <div class="deck"><label>${label}<output></output>
    <input type="range" aria-label="${label}" min="${race ? 1.25 : 0}" max="${race ? 5 : .85}" step=".01" value="${race ? 1.52 : area ? .62 : .45}"></label>
    <button type="button">${race ? 'RESTART' : 'RESET'}</button></div>
    <figcaption>${args.caption}</figcaption></figure>`;
  const canvas = el.querySelector("canvas"), c = canvas.getContext("2d");
  const [play, reset] = el.querySelectorAll("button");
  const [left,right] = el.querySelectorAll(".stats span");
  const slider = el.querySelector("input"), out = el.querySelector("output");
  const tau = Math.PI*2, cyan = "#86e4db", gold = "#ffcb78";
  let t = 0, last = 0, paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, a, value, period, fans;
  // Time in years. Solve Kepler's equation for eccentric anomaly.
  function position(year, e, radius) {
    const m = tau*(year%1);
    let E = m;
    for(let i=0;i<8;i++) E -= (E-e*Math.sin(E)-m)/(1-e*Math.cos(E));
    return [radius*Math.cos(E), -radius*Math.sqrt(1-e*e)*Math.sin(E)];
  }
  function disk(x,y,r,color) {
    c.fillStyle=color; c.beginPath(); c.arc(x,y,r,0,tau); c.fill();
  }
  function orb([x,y],r,color) {
    const glow=c.createRadialGradient(x,y,0,x,y,4*r);
    glow.addColorStop(0,color+"99"); glow.addColorStop(1,color+"00");
    disk(x,y,4*r,glow);
    const ball=c.createRadialGradient(x-r*.4,y-r*.4,0,x,y,1.2*r);
    ball.addColorStop(0,"#fffbe7"); ball.addColorStop(.5,color); ball.addColorStop(1,color===gold?"#c45d26":"#246670");
    disk(x,y,r,ball);
  }
  function setup() {
    value=+slider.value; period=race ? value**1.5 : 1;
    out.textContent=value.toFixed(2)+(race?" AU":"");
    w=canvas.clientWidth; h=Math.min(390,w*.85);
    const scale=devicePixelRatio||1;
    canvas.width=w*scale; canvas.height=h*scale;
    canvas.style.height=h+"px";
    c.setTransform(scale,0,0,scale,w/2,h/2);
    a=h*.415;
    if(area) fans=[0,.5].map(center=>{
      const path=new Path2D();
      path.moveTo(a*value,0);
      for(let i=-50;i<=50;i++) path.lineTo(...position(center+i/1000,value,a));
      path.closePath(); return path;
    });
    draw();
  }
  function track(radius,e,color) {
    c.strokeStyle=color; c.beginPath();
    c.ellipse(0,0,radius,radius*Math.sqrt(1-e*e),0,0,tau); c.stroke();
  }
  function planet(year,e,radius,color) {
    for(let i=30;i>0;i--){
      c.globalAlpha=(1-i/31)*.8;
      disk(...position(year-i*.0015,e,radius),2,color);
    }
    c.globalAlpha=1; orb(position(year,e,radius),5,color);
  }
  function draw() {
    if(!a) return;
    c.clearRect(-w/2,-h/2,w,h);
    for(let i=1;i<115;i++) disk(w*((i*.618034)%1-.5),h*((i*i*.41421)%1-.5),i%4?.6:1,"#b6d8ec66");
    c.font="12px monospace"; c.textAlign="center";
    const e=race?0:value, sun=a*e;
    track(a,e,cyan);
    if(race){
      track(a/value,0,"#90baff");
      c.fillStyle="#90baff"; c.fillText("Earth",a/value+24,22);
      c.fillStyle=cyan; c.fillText("Outer planet",0,a+17);
      planet(t,0,a/value,"#90baff");
      left.textContent="Earth laps "+t.toFixed(2);
      right.textContent="Outer year "+period.toFixed(2)+" yr";
    } else {
      if(area){
        fans.forEach((path,i)=>{
          const color=i?cyan:gold;
          c.fillStyle=color+"40"; c.strokeStyle=color; c.fill(path); c.stroke(path);
        });
        c.fillStyle=cyan; c.fillText("Far", -a+24,-a*.91);
        c.fillStyle=gold; c.fillText("Near",a-24,-a*.91);
        const [x,y]=position(t,e,a);
        const r=Math.hypot(x-sun,y)/a;
        left.textContent="Distance "+r.toFixed(2)+" AU";
        right.textContent="Speed "+(29.785*Math.sqrt(2/r-1)).toFixed(1)+" km/s";
      } else {
        c.strokeStyle="#a9c4c2"; c.setLineDash([4,5]); c.beginPath();
        c.moveTo(-a,0); c.lineTo(a,0); c.stroke(); c.setLineDash([]);
        c.fillStyle=cyan; c.fillText("✕",-sun,4);
        if(e>0) c.fillText("Empty focus",Math.min(-39,-sun),24);
        c.fillStyle=gold; c.fillText(e===0?"Both foci":"Sun",sun,-17);
        left.textContent="Closest "+(1-e).toFixed(2)+" AU";
        right.textContent="Farthest "+(1+e).toFixed(2)+" AU";
      }
      c.strokeStyle="#fff6cf99"; c.beginPath(); c.moveTo(sun,0);
      c.lineTo(...position(t,e,a)); c.stroke();
    }
    orb([sun,0],8,gold);
    planet(t/period,e,a,cyan);
  }
  function update(){play.textContent=paused?"PLAY":"PAUSE"; last=0; draw()}
  reset.onclick=()=>{t=0; if(race && play.textContent==="REPLAY")paused=false; if(!race) slider.value=slider.defaultValue; setup(); update()};
  slider.oninput=()=>{if(race){t=0; update()} setup()};
  function frame(now){
    if(!el.isConnected) return;
    const rect=canvas.getBoundingClientRect();
    if(canvas.clientWidth!==w) setup();
    if(!paused && rect.bottom>0 && rect.top<innerHeight){
      if(last) t+=Math.min(now-last,80)/(race?2500:9000);
      if(race && t>=period){t=period; paused=true; update(); play.textContent="REPLAY"}
      draw();
    }
    last=now; requestAnimationFrame(frame);
  }
  play.onclick=()=>{if(race && t>=period)t=0; paused=!paused; update()};
  setup(); update(); requestAnimationFrame(frame);
});
