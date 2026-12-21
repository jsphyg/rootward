// YIN cumulative normalized difference, with fractional period refinement.
function banjoPitch(x,rate){
 const end=Math.ceil(rate/98), n=x.length-end-1,d=new Float64Array(end+1)
 let power=0,sum=0
 for(let i=0;i<n;i++)power+=x[i]*x[i]
 if(power/n<.000004)return 0
 for(let t=1;t<=end;t++){
   let v=0
   for(let i=0;i<n;i++)v+=(x[i]-x[i+t])**2
   sum+=v;d[t]=v*t/(sum||1)
   let k=t-1
   if(k>rate/500 && d[k]<.19 && d[k]<d[t] && d[k]<=d[k-1])
     return rate/(k+.5*(d[k-1]-d[t])/(d[k-1]+d[t]-2*d[k]))
 }
 return 0
}
if(typeof document!=='undefined')(()=>{
const notes=['G4','D3','G3','B3','D4'],hz=[392,146.832,195.998,246.942,293.665]
const dlg=document.createElement('dialog')
dlg.id='tune';dlg.setAttribute('aria-label','Banjo tuner')
dlg.innerHTML=`
<header>Banjo tuner<button aria-label="Close tuner">×</button></header>
<section>
<small id="target"></small><strong role="status"></strong><small id="reading"></small>
<div id="scale"><i hidden></i></div><footer><small>Flat</small><small>0</small><small>Sharp</small></footer>
</section>
<svg viewBox="0 0 380 138" role="img" aria-label="Five-string banjo, short fifth string at top">
<circle cx="76" cy="69" r="65" fill="#a8703e" stroke="#15352f" stroke-width="3"/>
<circle cx="76" cy="69" r="58" fill="#fff8de" stroke="#c4c9bc" stroke-width="5"/>
<path fill="#523622" d="M130 39H245L255 50H310L330 35L374 44V104L330 112L310 98H130Z"/>
${Array.from({length:15},(_,i)=>`<path stroke="#bc9c78" d="M${135+i*8+i*i*.3} ${i>10?50:40}V98"/>`).join('')}
<path stroke="#bb854a" stroke-width="7" d="M55 35V103M308 49V99"/>
<path stroke="#987047" stroke-width="8" d="M239 45V24M334 51V26M359 61V26M359 84V121M334 96V121"/>
${[239,334,359,359,334].map((x,i)=>`<rect x="${x-9}" y="${i<3?17:116}" width="18" height="11" rx="5" fill="#15352f"/>`).join('')}
<rect x="16" y="40" width="21" height="58" rx="5" fill="#54412f"/>
${notes.map((_,i)=>`<path class="wire" d="M26 ${47+i*11}H${[239,334,359,359,334][i]}"/>`).join('')}
</svg>
<footer><button id="autoMode">Auto</button><small id="count"></small></footer>
<article>${notes.map((v,i)=>`<button><small>String ${5-i}</small>${v}</button>`).join('')}</article>
<p>Pluck one open string and mute the others. Tap a string to lock it if Auto guesses wrong.</p>
<button id="mic">Start listening</button><small>Open G · Audio stays on this device</small>`
document.body.append(dlg)
const q=s=>dlg.querySelector(s),keys=[...dlg.querySelectorAll('article button')],mic=q('#mic'),needle=q('i')
let lock=-1,ctx,stream,timer,history=[],passed=new Set(),last=0,stable=0,previous=-1
function show(i,msg,detail='',c=null){
 q('#target').textContent=i<0?'OPEN G · AUTO':`${lock<0?'Detected':'Locked'} · String ${5-i} · ${notes[i]} · ${hz[i].toFixed(1)} Hz`
 q('strong').textContent=msg;q('strong').style.color=c!==null&&Math.abs(c)<=10?'#a4efb7':''
 q('#reading').textContent=detail||'In tune ±5 cents · Close enough ±10'
 needle.hidden=c===null;needle.style.left=Math.max(0,Math.min(100,50+c))+'%'
 q('#autoMode').setAttribute('aria-pressed',lock<0)
 q('#count').textContent=passed.size===5?'✓ All five ready':passed.size+' of 5 ready'
 dlg.querySelectorAll('.wire').forEach((w,j)=>{
 w.setAttribute('stroke',i===j?'#f58719':'#909c97');w.setAttribute('stroke-width',i===j?5:1.7)
 keys[j].classList.toggle('heard',i===j);keys[j].setAttribute('aria-pressed',lock===j)
 keys[j].lastChild.textContent=notes[j]+(passed.has(j)?' ✓':'')
 })
}
function reset(i){lock=i;history=[];stable=0;last=0;show(i,stream?'Pluck a string':'Ready to tune')}
keys.forEach((b,i)=>b.onclick=()=>reset(i));q('#autoMode').onclick=()=>reset(-1)
function sample(f){
 if(!f){history=[];stable=0;if(last&&performance.now()-last>1600)reset(lock);return}
 history.push(f);if(history.length<3)return
 if(history.length>3)history.shift()
 f=[...history].sort((a,b)=>a-b)[1]
 const cents=hz.map(h=>1200*Math.log2(f/h)),abs=cents.map(Math.abs)
 const i=lock<0?abs.indexOf(Math.min(...abs)):lock,c=cents[i],a=abs[i]
 last=performance.now()
 if(i!==previous)stable=0
 previous=i
 stable=a<=10?Math.max(0,stable)+1:Math.min(0,stable)-1
 if(stable>=4)passed.add(i)
 if(stable<=-4&&a<300)passed.delete(i)
 if(a>300)return show(i,'Check the string',f.toFixed(1)+' Hz · Select the string and pluck again')
 show(i,a<=5?'✓ In tune':a<=10?'✓ Close enough':c<0?'↑ Tune up':'↓ Tune down',f.toFixed(1)+' Hz · '+(c>0?'+':'')+c.toFixed(1)+' cents',c)
}
function stop(){
 clearInterval(timer);stream?.getTracks().forEach(t=>t.stop());stream=null
 ctx?.close();ctx=null;mic.textContent='Start listening';reset(lock)
}
mic.onclick=async()=>{
 if(ctx)return stop()
 try{
 const audio=ctx=new (window.AudioContext||window.webkitAudioContext)()
 mic.textContent='Stop listening';show(lock,'Allow microphone')
 const resume=audio.resume()
 const input=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})
 if(ctx!==audio)return input.getTracks().forEach(t=>t.stop())
 stream=input;await resume;if(ctx!==audio)return
 input.getAudioTracks()[0].onended=()=>{if(stream===input)stop()}
 const analyser=audio.createAnalyser();analyser.fftSize=4096
 audio.createMediaStreamSource(input).connect(analyser)
 const data=new Float32Array(4096);reset(lock)
 timer=setInterval(()=>{analyser.getFloatTimeDomainData(data);sample(banjoPitch(data,audio.sampleRate))},55)
 }catch(e){stop();show(lock,'Mic unavailable','Open the site in Chrome or Safari, allow microphone access in site settings and try again.')}
}
document.querySelectorAll('.tuneOpen').forEach(b=>b.onclick=()=>{
 document.querySelector('#stopExample').click();passed.clear();reset(-1);dlg.showModal()
})
q('header button').onclick=()=>dlg.close()
dlg.onclose=stop;window.addEventListener('pagehide',stop)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ctx)stop()})
})()
