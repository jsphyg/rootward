LW.widget("spring", (el,lw,args)=>{
  const mode=args.lines[0], race=mode==="race", step=mode==="step";
  const title=race?"01 / TEN-BOB RACE":step?"02 / SLOW MOTION":"03 / SPRING CLOCK";
  const control=(name,min,max,value,inc)=>`<label>${name}<output></output><input aria-label="${name}" type="range" min="${min}" max="${max}" value="${value}" step="${inc}"></label>`;
  const xs=race?[60,180,300]:[78];
  el.innerHTML=`<figure class="fig spring"><div class="lab">
    <div class="bar">${title}<button type="button"></button></div>
    <svg viewBox="0 0 360 236" role="img" aria-label="${race?'Three equal masses oscillate together with different amplitudes.':step?'Velocity and net force arrows beside an oscillating mass.':'The curve traces the position of the mass over the last two seconds.'}">
      <path d="M15 115H345" stroke="#91b9ba" stroke-dasharray="3 5"/>
      ${xs.map((x,i)=>`<g transform="translate(${x} 0)">
        <path d="M-26 9H26" stroke="#79999f" stroke-width="5"/>
        <path class="coil" fill="none" stroke="#94c7ca" stroke-width="2"/>
        <g class="weight"><rect x="-18" y="-12" width="36" height="24" fill="${['#88e2da','#ffca73','#b8adff'][i]}"/>
        <path d="M-16 -9H16" stroke="#fff" opacity=".6"/></g>
        <text y="221">${race?(i+1)*2+' cm':''}</text></g>`).join('')}
      ${race?'':step?`<path fill="#89e6dc"/><path fill="#ffca73"/>
        <text x="189" y="27" fill="#89e6dc">Velocity</text><text x="293" y="27" fill="#ffca73">Net force</text>
        <text x="189" y="212"></text><text x="293" y="212"></text>`:
        `<text x="225" y="25">Position over time</text>
        <path d="M120 40V190M225 40V190M330 40V190" stroke="#39535f"/>
        <path class="trace" stroke="#ffca73" stroke-width="2" fill="none"/>
        <text x="120" y="212">Now</text><text x="225" y="212">1 s ago</text><text x="330" y="212">2 s ago</text>`}
    </svg>
    <div class="bar"><span></span><button type="button">${step?'¼ SWING':'RESET'}</button></div>
    ${race||step?'':`<div class="bar controls">${control('Mass',.25,2,.5,.25)}${control('Stiffness',10,100,50,1)}</div>`}
    </div><figcaption>${args.caption}</figcaption></figure>`;
  const [play,action]=el.querySelectorAll('button'), inputs=el.querySelectorAll('input');
  const outputs=el.querySelectorAll('output'), stats=el.querySelector('.bar span');
  const coils=el.querySelectorAll('.coil'), weights=el.querySelectorAll('.weight');
  const trace=el.querySelector('.trace'), arrows=el.querySelectorAll('svg>path');
  const labels=el.querySelectorAll('svg>text');
  const tau=2*Math.PI;
  let cycles=0, last=0, period=tau/10, paused=race||matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(){
    const angle=tau*cycles, x=Math.cos(angle), v=-Math.sin(angle);
    xs.forEach((_,i)=>{
      const y=115+x*(race?20*(i+1):56);
      let d='M0 9V16';
      for(let j=0;j<20;j++) d+='L'+(j%2?11:-11)+' '+(16+(y-32)*(j+.5)/20);
      coils[i].setAttribute('d',d+'L0 '+(y-12));
      weights[i].setAttribute('transform','translate(0 '+y+')');
    });
    if(race){
      stats.textContent=(cycles===10?'Tie! ':Math.floor(cycles)+'/10 bobs · ')+(cycles*period).toFixed(2)+' s';
    } else if(step){
      // Arrows use separate scales. Positive means down.
      [v,-x].forEach((n,i)=>{
        const X=189+104*i, length=65*Math.abs(n);
        arrows[i+1].setAttribute('transform',`translate(${X} 115) scale(1 ${Math.sign(n)})`);
        arrows[i+1].setAttribute('d',length<1?'':`M-3 0H3V${length*.76}H9L0 ${length}L-9 ${length*.76}H-3Z`);
        labels[i+2].textContent=Math.abs(n)<.001?'Zero':n>0?'Down':'Up';
      });
      stats.textContent='Swing '+Math.floor((cycles%1)*100)+'%';
    } else {
      let d='M96 '+(115+56*x);
      for(let j=0;j<=210;j++) d+='L'+(120+j)+' '+(115+56*Math.cos(angle-tau*j/(105*period)));
      trace.setAttribute('d',d);
    }
  }
  function sync(){
    play.textContent=!paused?'PAUSE':race&&cycles===10?'REPLAY':race&&!cycles?'START':'PLAY';
    if(trace){
      const m=+inputs[0].value,k=+inputs[1].value;
      period=tau*Math.sqrt(m/k);
      outputs[0].textContent=m+' kg'; outputs[1].textContent=k+' N/m';
      stats.textContent='Period '+period.toFixed(2)+' s'+(period.toFixed(2)==='1.00'?' ✓':'');
    }
    last=0; draw();
  }
  inputs.forEach(input=>input.oninput=()=>{cycles=0;sync()});
  play.onclick=()=>{if(race&&cycles===10) cycles=0; paused=!paused; sync()};
  action.onclick=()=>{
    paused=race||step||paused;
    cycles=step?(Math.floor(cycles*4)+1)/4:0;
    inputs.forEach(input=>input.value=input.defaultValue); sync();
  };
  function frame(now){
    if(!el.isConnected)return;
    const r=el.getBoundingClientRect();
    if(!paused&&last&&r.bottom>0&&r.top<innerHeight){
      cycles+=Math.min(100,now-last)/1000/(step?5:period);
      if(race&&cycles>=10){cycles=10; paused=true; sync()}
      else draw();
    }
    last=now; requestAnimationFrame(frame);
  }
  sync(); requestAnimationFrame(frame);
});
