LW.widget("wave-lab", (el,lw,args)=>{
  const mode=args.lines[0], pond=mode==="pond", tune=mode==="tune";
  const title=pond?"01 / RIPPLE POND":tune?"03 / TUNE THE WAVE":"02 / FOLLOW A DOT";
  const action=pond?"DROP A STONE":tune?"RESET":"SLOW MOTION";
  el.innerHTML=`<figure class="fig wave-lab"><div class="tank">
    <div class="row">${title}<button type="button"></button></div>
    <canvas role="img" aria-label="${pond?'A duck bobs as expanding rings cross the pond.':tune?'Crests move right at four metres per second.':'The upper dot moves vertically and the lower dot horizontally. Both patterns travel right.'}"></canvas>
    <footer class="row">${pond?'Oblique view · simplified':tune?
    '<label>Frequency <output></output><input type="range" aria-label="Frequency in hertz" min="0.5" max="3" step="0.25" value="1"></label>':
    '<span>Wave travels →</span>'}<button type="button">${action}</button></footer>
    </div><figcaption>${args.caption}</figcaption></figure>`;
  const canvas=el.querySelector("canvas"), c=canvas.getContext("2d");
  const [play,act]=el.querySelectorAll("button"), slider=el.querySelector("input");
  const tau=2*Math.PI, aqua="#87e3da", gold="#ffcb68";
  let paused=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let phase=pond ? 1.8 : 0, frequency=1, slow=false, last=0, w,h;
  function dot(x,y,r,color){
    c.fillStyle=color; c.beginPath(); c.arc(x,y,r,0,tau); c.fill();
  }
  function line(x,y,X,Y,color){
    c.strokeStyle=color; c.beginPath(); c.moveTo(x,y); c.lineTo(X,Y); c.stroke();
  }
  function pondView(){
    const x=.19*w, duck=.69*w, radius=phase*w/5;
    const water=c.createLinearGradient(0,0,0,h);
    water.addColorStop(0,"#132a35"); water.addColorStop(1,"#225966");
    c.fillStyle=water; c.fillRect(0,0,w,h);
    for(let i=0;i<50;i++){
      const X=w*(i*.618%1),Y=h*(i*i*.133%1);
      line(X,Y,X+11,Y,"#9adad82b");
    }
    for(let i=0;i<4;i++){
      const r=radius-i*w*.058;
      if(r<=0) continue;
      c.beginPath(); c.ellipse(x,110,r,r*.27,0,0,tau);
      c.strokeStyle="rgba(145,239,233,"+(.94-r/w)*Math.min(1,5-phase)+")"; c.lineWidth=2; c.stroke();
    }
    const d=(radius-(duck-x))/(w*.058);
    const bob=d>0&&d<4?12*Math.sin(tau*d)*Math.sin(Math.PI*d/4):0;
    for(let i=0;i<7;i++){
      const X=w-15-i*5,Y=65+i*11%42;
      line(X,124,X-6,Y,"#87b78a"); line(X-6,Y,X-8,Y-12,"#efac64");
    }
    c.save(); c.translate(duck,105+bob);
    c.fillStyle=gold; c.beginPath(); c.ellipse(0,-4,27,15,0,0,tau); c.fill();
    c.fillStyle="#ff8b49"; c.fillRect(-38,-22,16,6);
    dot(-17,-21,14,gold); dot(-21,-24,2.6,"#15252c");
    c.fillStyle="#ef9d3d"; c.beginPath(); c.ellipse(6,-6,13,7,-.25,0,tau); c.fill();
    line(-29,10,28,10,aqua); c.restore();
    if(phase<.55) for(let i=-3;i<=3;i++)
      dot(x+i*phase*17,110-(65-i*i*4)*Math.sin(phase/.55*Math.PI),2,aqua);
  }
  function draw(){
    c.clearRect(0,0,w,h); c.lineWidth=1;
    c.font="13px monospace"; c.fillStyle=aqua;
    if(pond){pondView(); return}
    if(!tune){
      for(let row=0;row<2;row++){
        const y=78+row*120;
        c.fillStyle=aqua; c.fillText(row?"Longitudinal":"Transverse",12,y-52);
        line(0,y,w,y,"#43636b");
        line(w/2,y-38,w/2,y+38,"#43636b");
        for(let i=-32;i<=32;i++){
          const x=w/2+i*w/56, s=Math.sin(tau*(i/24-phase));
          const X=row?x+w*.047*s:x, Y=row?y:y-31*s;
          if(row) for(const j of [-2,-1,1,2]) dot(X,Y+j*10,1.9,"#68abaa");
          if(i) dot(X,Y,2.3,aqua);
        }
        const s=Math.sin(-tau*phase);
        dot(w/2+(row?w*.047*s:0),row?y:y-31*s,5,gold);
      }
      return;
    }
    // A 12 m window in a nondispersive medium. The speed is 4 m/s.
    const unit=(w-32)/12, lambda=4/frequency;
    for(let i=0;i<=12;i++){
      const x=16+i*unit;
      line(x,51,x,172,"#294049");
      if(i%2===0){c.fillStyle="#aec6c9"; c.fillText(i,x-5,191)}
    }
    line(16,110,w-16,110,"#557178");
    c.beginPath();
    for(let x=0;x<=w-32;x++) c.lineTo(16+x,110-43*Math.cos(tau*(x/unit/lambda-phase)));
    c.lineWidth=2.5; c.strokeStyle=aqua; c.stroke();
    const start=16+unit*(6-lambda/2),end=start+unit*lambda;
    line(start,39,end,39,gold);
    for(const x of [start,end]) line(x,34,x,44,gold);
    c.textAlign="center"; c.fillStyle=gold;
    c.fillText("Wavelength "+Number(lambda.toFixed(2))+" m",w/2,23);
    c.fillStyle=aqua; c.fillText("Distance (m)    •    Speed 4 m/s",w/2,219);
    c.textAlign="left";
  }
  function sync(){
    play.textContent=paused?"PLAY":"PAUSE";
    if(tune){
      frequency=+slider.value;
      el.querySelector("output").textContent=frequency+" Hz";
    }
    if(w) draw();
  }
  play.onclick=()=>{paused=!paused; sync()};
  if(slider) slider.oninput=sync;
  act.onclick=()=>{
    if(pond){phase=0; paused=false}
    else if(tune){slider.value=1; phase=0}
    else {slow=!slow; act.textContent=slow?"NORMAL SPEED":action}
    sync();
  };
  function frame(now){
    if(!el.isConnected)return;
    const rect=canvas.getBoundingClientRect();
    const dt=last?Math.min(80,now-last)/1000:0; last=now;
    if(w!==rect.width){
      w=rect.width; h=pond?216:245;
      canvas.width=w*devicePixelRatio; canvas.height=h*devicePixelRatio;
      canvas.style.height=h+"px"; c.scale(devicePixelRatio,devicePixelRatio); draw();
    }
    if(!paused && rect.bottom>0 && rect.top<innerHeight){
      phase+=dt*(pond?1:tune?frequency:slow ? .15 : .6);
      phase%=pond?5:1;
      draw();
    }
    requestAnimationFrame(frame);
  }
  sync(); requestAnimationFrame(frame);
});
