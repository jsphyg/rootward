(function(){
'use strict';
var H=window.Hear,T=window.Tunes,C=window.Course,A=window.Art,S=window.Sound;
var $=function(id){return document.getElementById(id)},main=$('main'),KEY='fiddle-path-v1';
var inClaude=!/github\.io$|^localhost$|^127\./.test(location.hostname);
if(/github\.io$/.test(location.hostname))$('atlas').hidden=false;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function plural(n,w){return n+' '+w+(n===1?'':'s')}
function today(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}

// ---- what is remembered, on this device only
var st;
try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){st={}}
if(typeof st!=='object'||Array.isArray(st))st={};
['days','bpm','played'].forEach(function(k){if(!st[k]||typeof st[k]!=='object')st[k]={}});
if(!Array.isArray(st.done))st.done=[];
st.opts=Object.assign({tune:true,band:true,repeat:false,numbers:true},st.opts);
st.ear=Object.assign({gap:50,right:0,of:0},st.ear);
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function lessonOf(id){return C.lessons.find(function(l){return l.id===id})}
function tuneOf(id){return T.tunes.find(function(t){return t.id===id})}
function nextLesson(){return C.lessons.find(function(l){return st.done.indexOf(l.id)<0})}

// ---- microphone: one listener at a time, looked at 25 times a second, never recorded
var mic=null,micRun=0;
function micOff(){micRun++;var m=mic;mic=null;if(!m)return;clearInterval(m.timer);if(m.stream)m.stream.getTracks().forEach(function(t){t.stop()});if(m.ctx)m.ctx.close();if(m.off)m.off()}
function micOn(look,off,say,raw){
 micOff();S.stop();
 var run=++micRun,m=mic={off:off,quiet:0};
 say('Allow the microphone when your browser asks.');
 return new Promise(function(ok){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('none');
  m.ctx=new (window.AudioContext||window.webkitAudioContext)();
  var wake=m.ctx.resume();
  ok(navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}).then(function(s){return wake.then(function(){return s})}));
 }).then(function(stream){
  if(run!==micRun){stream.getTracks().forEach(function(t){t.stop()});return false}
  m.stream=stream;
  stream.getAudioTracks()[0].onended=function(){if(mic===m)micOff()};
  var size=raw?8192:4096,an=m.ctx.createAnalyser();an.fftSize=size;m.ctx.createMediaStreamSource(stream).connect(an);
  var buf=new Float32Array(size);
  m.timer=setInterval(function(){
   if(performance.now()<m.quiet)return look(null); // the page is making its own sound
   an.getFloatTimeDomainData(buf);if(raw)look(buf,m.ctx.sampleRate);else look(H.look(buf,m.ctx.sampleRate));
  },40);
  return true;
 }).catch(function(e){
  if(run!==micRun)return false;
  mic=m;micOff();
  say(e&&e.name==='NotFoundError'?'No microphone was found on this device.':
   inClaude?'The microphone is off here. If the page just reloaded, press the button again. Inside the Claude app it is always blocked, so open this page in Chrome instead.':
   'The microphone is off. Tap the icon beside the web address, allow the microphone for this site, and try again.');
  return false;
 });
}
function hush(ms){if(mic)mic.quiet=performance.now()+ms}
function hear(hz,secs){hush(secs*1000+250);S.start().then(function(){S.stop();S.tone(hz,S.now()+.03,secs,.32)}).catch(function(){})}

// ---- practice time: counts while you play or listen, and for two minutes after your last tap
var lastTap=Date.now(),busy=false,view='';
['pointerdown','keydown'].forEach(function(e){document.addEventListener(e,function(){lastTap=Date.now()},true)});
setInterval(function(){
 if(document.hidden||(view!=='lesson'&&view!=='tune'&&view!=='tuner'&&view!=='practice'))return;
 if(!busy&&!mic&&Date.now()-lastTap>120000)return;
 var d=today();st.days[d]=(st.days[d]||0)+1;if(st.days[d]%10===0)save();
},1000);
function minutes(days){var t=0,d=new Date();for(var i=0;i<days;i++){t+=st.days[today(d)]||0;d.setDate(d.getDate()-1)}return Math.floor(t/60)}

// ---- pages
var leave=null;
function go(h){if(location.hash==='#'+h)route();else location.hash=h}
function route(){
 if(leave){leave();leave=null}
 micOff();S.stop();busy=false;
 var h=location.hash.slice(1)||'today',m=/^(lesson|tune)-(.+)$/.exec(h);
 view=m?m[1]:h;
 if(m&&m[1]==='lesson'&&lessonOf(m[2]))lessonPage(lessonOf(m[2]));
 else if(m&&m[1]==='tune'&&tuneOf(m[2]))tunePage(tuneOf(m[2]));
 else if(pages[h])pages[h]();
 else{view='today';pages.today()}
 var tab={lesson:'lessons',tune:'tunes'}[view]||view;
 document.querySelectorAll('#nav a').forEach(function(a){if(a.dataset.v===tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 st.at={h:h,t:Date.now()};save();window.scrollTo(0,0);
}
function pic(name){var p=A.pic(name);return '<figure class="pic">'+p.svg+'<figcaption>'+p.cap+'</figcaption></figure>'}

var pages={
today:function(){
 var l=nextLesson(),n=st.done.length,mins=minutes(7),warm=null,song=null;
 C.lessons.forEach(function(x){if(st.done.indexOf(x.id)>=0&&x.play){var t=tuneOf(x.play);if(t.warm)warm=t;else song=t}});
 var tunesKnown=n>1;
 var plan=[];
 if(tunesKnown)plan.push(['Tune up','2 min','tuner','All four strings, every time.']);
 if(warm)plan.push(['Warm up: '+warm.title,'3 min','tune-'+warm.id,warm.about]);
 if(l)plan.push([(n?'New: ':'Start: ')+l.title,l.mins+' min','lesson-'+l.id,l.task]);
 if(song)plan.push(['For fun: '+song.title,'3 min','tune-'+song.id,'Play it all the way through, mistakes and all.']);
 main.innerHTML='<section class="hero"><div class="wrap"><div class="hero-words"><p class="kick">'+(l?(n?'Lesson '+(C.lessons.indexOf(l)+1)+' of '+C.lessons.length:'Start here'):'All '+C.lessons.length+' lessons done')+'</p><h1>'+esc(l?l.title:'Play what you love')+'</h1><p>'+esc(l?l.idea:'Pick any tune, add the shuffle or the drones, and keep going.')+'</p><a class="btn big" href="#'+(l?'lesson-'+l.id:'tunes')+'">'+(l?(n?'Start this lesson':'Start lesson one'):'Choose a tune')+'</a></div>'+A.hero()+'</div></section>'+
 '<div class="wrap"><section><h2>'+(n?'Today’s practice':'Your first practice')+'</h2><p class="sub">'+(n?'Ten or fifteen minutes is plenty. Do them in order, and stop while it is still fun.':'Have your fiddle case beside you. One lesson a day is a good pace, and repeating one is never wasted.')+'</p><ol class="plan">'+plan.map(function(p){return '<li><a href="#'+p[2]+'"><b>'+esc(p[0])+'</b><span>'+p[1]+'</span><small>'+esc(p[3])+'</small></a></li>'}).join('')+'</ol></section>'+
 '<section class="stats"><div><b>'+n+'</b>of '+C.lessons.length+' lessons done</div><div><b>'+mins+'</b>'+(mins===1?'minute':'minutes')+' practiced in the last 7 days</div><div><b>'+Object.keys(st.played).filter(function(k){var t=tuneOf(k);return t&&!t.warm}).length+'</b>tunes played to the end</div></section>'+
 '<section><h2>Note to yourself</h2><label for="note" class="sub">What should you remember next time? It stays on this device.</label><textarea id="note" rows="3" maxlength="2000" placeholder="Third finger on A was low. Relax the thumb."></textarea></section>'+
 '<section><h2>How this course goes</h2><div class="road">'+C.stages.map(function(s){var ls=C.lessons.filter(function(x){return x.stage===s.id}),d=ls.filter(function(x){return st.done.indexOf(x.id)>=0}).length;return '<a href="#lessons"><b>'+s.name+'</b><small>'+s.note+'</small><i style="--p:'+(d/ls.length*100)+'%"></i><span>'+d+' of '+ls.length+'</span></a>'}).join('')+'</div></section></div>';
 $('note').value=st.note||'';$('note').oninput=function(){st.note=this.value;save()};
},
lessons:function(){
 var i=0,nx=nextLesson();
 main.innerHTML='<div class="wrap"><h1>Lessons</h1><p class="sub">Go in order the first time. Come back to any of them whenever something feels off.</p>'+C.stages.map(function(s){
  return '<section class="stage"><h2>'+s.name+'</h2><p class="sub">'+s.note+'</p><ol>'+C.lessons.filter(function(l){return l.stage===s.id}).map(function(l){i++;var d=st.done.indexOf(l.id)>=0;return '<li><a href="#lesson-'+l.id+'" class="'+(d?'done':l===nx?'next':'')+'"><i>'+(d?'✓':i)+'</i><b>'+esc(l.title)+'</b><span>'+(l===nx?'Next · ':'')+l.mins+' min</span></a></li>'}).join('')+'</ol></section>';
 }).join('')+'<p class="sub">This course can’t see you play. If anything hurts, or you feel stuck for a week, one lesson with a teacher will save you months.</p></div>';
},
tunes:function(){
 function list(warm){return '<ul class="tunes">'+T.tunes.filter(function(t){return !!t.warm===warm}).map(function(t){var c=st.played[t.id]||0;return '<li><a href="#tune-'+t.id+'"><b>'+esc(t.title)+'</b><small>'+esc(t.about)+'</small><span>Key of '+(t.chords.indexOf('Am')>=0?'A, minor sound':t.key)+(t.banjo?' · fits your banjo':'')+(c?' · played '+plural(c,'time'):'')+'</span></a></li>'}).join('')+'</ul>'}
 main.innerHTML='<div class="wrap"><h1>Tunes</h1><p class="sub">Old folk tunes, easiest first, in simple versions. Each one has a plain melody, a shuffle version and a version with drones. The band is a guitar.</p><section>'+list(false)+'</section><section><h2>Warm-ups</h2>'+list(true)+'</section><p class="sub">“Fits your banjo” means it is in the same key and shape as on the <a href="https://jsphyg.github.io/rootward/banjo/">banjo course</a>, so two people can play together.</p></div>';
},
tuner:tunerPage,practice:practicePage};

function lessonPage(l){
 var i=C.lessons.indexOf(l),t=l.play&&tuneOf(l.play),n=C.lessons[i+1],done=st.done.indexOf(l.id)>=0;
 main.innerHTML='<article class="wrap lesson"><p class="crumb"><a href="#lessons">Lessons</a> · '+(i+1)+' of '+C.lessons.length+'</p><h1>'+esc(l.title)+'</h1><p class="lead">'+esc(l.idea)+'</p>'+(l.hear?'<section class="hear"><h2>Hear it first</h2><p id="hSay" role="status">The same note each time: F♯, finger 2 on D.</p><div class="row">'+HEAR.map(function(h,i){return '<button class="btn alt" data-h="'+i+'">'+h[0]+'</button>'}).join('')+'</div></section>':'')+'<div class="two"><div>'+pic(l.pic)+(l.pic==='parts'?'<p id="partSay" class="say" role="status">Tap a name on the picture.</p>':'')+'</div><ol class="steps">'+l.steps.map(function(s){return '<li><b>'+esc(s[0])+'</b><p>'+esc(s[1])+'</p></li>'}).join('')+'</ol></div>'+
 '<section class="do"><h2>Now practice</h2><p>'+esc(l.task)+'</p><div class="row">'+(l.go?'<a class="btn" href="#'+(l.go[0]==='tuner'?'tuner':'practice')+'" id="goTool">'+l.go[1]+'</a>':'')+(t?'<a class="btn'+(l.go?' alt':'')+'" href="#tune-'+t.id+'" id="goTune">Play '+esc(t.title)+'</a>':'')+'</div></section>'+
 '<section><h2>If it goes wrong</h2><dl class="fix">'+l.mistakes.map(function(m){return '<div><dt>'+esc(m[0])+'</dt><dd>'+esc(m[1])+'</dd></div>'}).join('')+'</dl></section>'+
 '<section class="ready"><h2>Move on when</h2><p>'+esc(l.ready)+'</p><div class="row"><button class="btn" id="done">'+(done?'Done. Go to the next lesson':'I can do this')+'</button>'+(done?'<button class="btn alt" id="undo">Mark as not done</button>':'')+'</div>'+(n?'<p class="sub">Next: '+esc(n.title)+'</p>':'')+'</section></article>';
 if($('goTool'))$('goTool').onclick=function(){if(l.go[0]!=='tuner'){st.tool=l.go[0];if(l.find)st.find=l.find;save()}};
 if($('goTune'))$('goTune').onclick=function(){st.style=l.style||'plain';save()};
 main.querySelectorAll('[data-h]').forEach(function(b){b.onclick=function(){
  var h=HEAR[+b.dataset.h],here=$('hSay'),f=S.start();$('hSay').textContent=h[1];
  (h[2]?f:f.then(S.loadTunes)).then(function(){if($('hSay')!==here)return;S.stop();var t=S.now()+.05;if(h[2])S.rolled(H.midiHz(66),t,h[2],.3,h[3],h[4],h[5]);else S.bowed(66,t,4,.8)}).catch(function(){if($('hSay')===here)here.textContent='That sound didn’t load. Check your connection and try again.'});
 }});
 $('done').onclick=function(){if(st.done.indexOf(l.id)<0)st.done.push(l.id);save();go(n?'lesson-'+n.id:'today')};
 if($('undo'))$('undo').onclick=function(){st.done=st.done.filter(function(x){return x!==l.id});save();route()};
 main.querySelectorAll('.part').forEach(function(g){
  function tell(){var p=A.PARTS[g.dataset.part];$('partSay').innerHTML='<b>'+p[0]+'.</b> '+p[1];main.querySelectorAll('.part').forEach(function(x){x.classList.toggle('on',x===g)})}
  g.addEventListener('click',tell);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tell()}});
 });
}

// Vibrato to listen to: label, what to listen for, seconds, rolls a second, how far down in cents, plain start.
var HEAR=[['Plain','Straight as a ruler. Nothing moves.',3,0,0,0],['Slow rolls','This is how you practice. Down and back, once a second, then listen for how even it is.',5,1,45,1],['Vibrato','The same roll, smaller and about five times a second. It starts plain, then wavers.',4,5,35,.8],['A real fiddle','A recorded violin with a light vibrato. It is gentler than you might expect.']];

// ---- tuner
function tunerPage(){
 var pick=2,ok=[0,0,0,0],gate=H.tuner(),good=0,last=0;
 main.innerHTML='<div class="wrap tuner"><h1>Tuner</h1><p class="sub">Pick the string you are plucking. Start with A, then D, G and E. Rest a finger lightly across the other strings so only one rings.</p><div class="strings" role="group" aria-label="String">'+H.STRINGS.map(function(s,i){return '<button data-s="'+i+'" style="--c:var(--s'+i+')"><b>'+s.id+'</b><small>'+s.place+'</small><i></i></button>'}).join('')+'</div>'+
 '<div class="dial" id="dial"><p id="tSay" role="status">Press Listen, then pluck the string.</p><div class="scale" aria-hidden="true"><span>too low</span><em></em><span>too high</span><i id="needle" hidden></i></div><p id="tNum"></p><p id="tHelp"></p></div>'+
 '<div class="row"><button class="btn big" id="tMic">Listen</button><button class="btn alt" id="tHear">Hear this note</button></div>'+
 '<section class="care"><h2>So you don’t snap a string</h2><ul><li><b>Trust your ear over this tuner.</b> Press Hear this note. If your string is already as high, stop tightening, whatever the screen says.</li><li>Come up to the note from below, in tiny turns, and pluck after each one.</li><li>If the sound isn’t rising, stop. You may be turning the wrong peg.</li><li>Old strings can snap even when you do it right. If one looks worn or kinked, replace it first.</li><li>If you go past the note, loosen. Never keep tightening.</li><li>Putting on a new string? It starts floppy and the tuner can’t follow it yet. Bring it up by ear toward Hear this note, one small turn and one pluck at a time. The tuner joins in once you are close.</li><li>Keep your face back from the strings, above all with the E.</li><li>Look at the bridge now and then. It should stand straight up.</li></ul>'+pic('pegs')+'</section></div>';
 function show(){main.querySelectorAll('.strings button').forEach(function(b,i){b.setAttribute('aria-pressed',i===pick);b.classList.toggle('ok',!!ok[i]);b.querySelector('i').textContent=ok[i]?'✓ in tune':''})}
 function idle(t){$('needle').hidden=true;$('tSay').textContent=t;$('tNum').textContent='';$('tHelp').textContent='';$('dial').className='dial'}
 function choose(i){pick=i;gate.reset();good=0;show();idle(mic?'Pluck the '+H.STRINGS[i].id+' string.':'Press Listen, then pluck the '+H.STRINGS[i].id+' string.')}
 main.querySelectorAll('.strings button').forEach(function(b,i){b.onclick=function(){choose(i)}});
 function look(x,rate){
  if(!x){gate.reset();return}
  var v=gate.frame(x,rate,pick),now=performance.now();
  if(!v){if(last&&now-last>2600){last=0;good=0;idle(ok[pick]?H.STRINGS[pick].id+' is in tune. Pick the next string.':'Pluck the '+H.STRINGS[pick].id+' string again.')}return}
  last=now;
  var c=v.cents,a=H.tuneAdvice(v,H.STRINGS[pick].id),sure=v.kind==='note'&&c>=-500;
  $('dial').className='dial '+a.state;$('tSay').textContent=a.say;
  $('needle').hidden=!sure;if(sure)$('needle').style.left=(50+Math.max(-48,Math.min(48,Math.abs(c)<=50?c*.8:(c>0?40:-40)+(c-(c>0?50:-50))*.04)))+'%';
  $('tNum').textContent=!sure?'':Math.round(c)===0?'Right on the note':Math.abs(c)>=100?'About '+plural(Math.round(Math.abs(c)/100),'piano key')+' too '+(c<0?'low':'high')+'.':Math.abs(Math.round(c))+' cents too '+(c<0?'low':'high')+'. 100 cents is one piano key.';
  $('tHelp').textContent=a.help;
  if(a.state==='good'){if(++good>=6&&!ok[pick]){ok[pick]=1;show();if(ok.every(Boolean))$('tHelp').textContent='All four are in tune. Check them once more, then go and play.';st.tuned=today();save()}}
  else{good=0;if(sure&&ok[pick]&&Math.abs(c)>14&&Math.abs(c)<250){ok[pick]=0;show()}}
 }
 $('tMic').onclick=function(){
  if(mic){micOff();return}
  var b=this;
  micOn(look,function(){if($('tMic')===b){b.textContent='Listen';b.classList.remove('live')}},idle,true).then(function(y){if(y){b.textContent='Stop listening';b.classList.add('live');idle('Pluck the '+H.STRINGS[pick].id+' string.')}});
 };
 $('tHear').onclick=function(){gate.reset();hear(H.STRINGS[pick].hz,2.5)};
 show();
}

// ---- practice room
var TOOLS={finder:['Finger finder','Shows where your finger really landed.'],steady:['Steady bow','Long, even bows.'],ear:['Ear game','Train your ear. No fiddle needed.']};
function practicePage(){
 var tool=TOOLS[st.tool]?st.tool:'finder';
 main.innerHTML='<div class="wrap"><h1>Practice room</h1><div class="seg" role="group" aria-label="Choose a tool">'+Object.keys(TOOLS).map(function(k){return '<button data-t="'+k+'" aria-pressed="'+(k===tool)+'">'+TOOLS[k][0]+'</button>'}).join('')+'</div><div id="tool"></div></div>';
 main.querySelectorAll('.seg button').forEach(function(b){b.onclick=function(){st.tool=b.dataset.t;save();micOff();S.stop();practicePage()}});
 ({finder:finder,steady:steady,ear:ear})[tool]($('tool'));
}
function micButton(b,idleText,look,say,ready){
 b.onclick=function(){
  if(mic){micOff();return}
  micOn(look,function(){b.textContent=idleText;b.classList.remove('live')},say).then(function(y){if(y){b.textContent='Stop listening';b.classList.add('live');ready()}});
 };
}
var FINGERS=[[2,'1','1'],[3,'2','Low 2'],[4,'2','High 2'],[5,'3','3']];
function finder(box){
 var f=Array.isArray(st.find)&&H.STRINGS[st.find[0]]&&FINGERS.some(function(x){return x[0]===st.find[1]})?st.find:[1,2],gate,hit=0,run=0,away=true,seen=0,past=[];
 function note(){return T.OPEN[f[0]]+f[1]}
 box.innerHTML='<div class="pickers"><div class="seg" role="group" aria-label="String"><span>String</span>'+H.STRINGS.map(function(s,i){return '<button data-s="'+i+'">'+s.id+'</button>'}).join('')+'</div><div class="seg" role="group" aria-label="Finger"><span>Finger</span>'+FINGERS.map(function(x){return '<button data-f="'+x[0]+'">'+x[2]+'</button>'}).join('')+'</div></div><div class="two find"><div class="dial" id="fDial"><p id="fSay" role="status"></p><p id="fHelp"></p><p class="dots" id="fHits"></p><div class="row"><button class="btn big" id="fMic">Listen</button><button class="btn alt" id="fHear">Hear the note</button></div></div><div id="fBoard" class="pic"></div></div><p class="sub">Tune first, then play the note with your bow. The ring on the picture shows where your finger landed. Distances are for a full-size violin.</p>';
 function rest(t){$('fSay').textContent=t;$('fHelp').textContent='';$('fDial').className='dial';var h=$('heard');if(h)h.innerHTML=''}
 function hits(){$('fHits').innerHTML='In the green: '+[0,1,2,3,4].map(function(i){return '<i class="'+(i<hit?'on':'')+'"></i>'}).join('')+(hit>=5?' Five. Take a break or try another finger.':'')}
 function draw(){
  gate=H.steady();run=0;away=true;past=[];
  box.querySelectorAll('[data-s]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.s===f[0])});
  box.querySelectorAll('[data-f]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.f===f[1])});
  var lab=FINGERS.find(function(x){return x[0]===f[1]})[1];
  $('fBoard').innerHTML=A.board([[f[0],f[1],lab]],{heard:true,label:'Where finger '+lab+' goes on the '+H.STRINGS[f[0]].id+' string'});
  hits();rest((mic?'Play ':'Press Listen, then play ')+T.name(note())+' on the '+H.STRINGS[f[0]].id+' string.');
 }
 box.querySelectorAll('[data-s],[data-f]').forEach(function(b){b.onclick=function(){if(b.dataset.s)f=[+b.dataset.s,f[1]];else f=[f[0],+b.dataset.f];st.find=f;save();hit=0;draw()}});
 function look(r){
  if(!r){gate.reset();return}
  var hz=gate.frame(r);
  if(!hz){if(++seen>6)away=true;run=0;past=[];return}
  seen=0;
  var open=H.STRINGS[f[0]].hz,want=H.midiHz(note()),c=H.cents(hz,want),mm,w;
  // With vibrato, show where the whole note sits instead of chasing every roll.
  past.push(c);if(past.length>30)past.shift();
  w=Math.abs(c)<100?H.waver(past,3):null;if(w!==null){c=w;hz=want*Math.pow(2,c/1200)}
  mm=H.fingerMm(hz,open);
  var off=mm-H.fingerMm(want,open),h=$('heard');
  if(Math.abs(c)>350||mm<-3){$('fDial').className='dial';$('fSay').textContent=Math.abs(H.cents(hz,open))<45?'That is the open string':'That sounds like a different note';$('fHelp').textContent='Aim for '+T.name(note())+' on the '+H.STRINGS[f[0]].id+' string.';h.innerHTML='';return}
  var x=150+(f[0]-1.5)*(38+mm/328*26),y=34+Math.min(118,mm)*1.55,good=Math.abs(c)<=18;
  h.innerHTML='<circle cx="'+x+'" cy="'+y+'" r="17" fill="none" stroke="'+(good?'#54d68c':'#ffd166')+'" stroke-width="5"/>';
  $('fDial').className='dial '+(good?'good':c<0?'low':'high');
  var d=Math.max(1,Math.round(Math.abs(off)));
  $('fSay').textContent=good?'Right there':c<0?'Too low':'Too high';
  $('fHelp').textContent=good?'Listen to that. Remember how it sounds and feels.':'Roll your fingertip about '+d+' mm toward the '+(c<0?'bridge.':'scroll.');
  run=good?run+1:0;
  if(run>=8&&away){hit=Math.min(5,hit+1);away=false;hits()}
 }
 micButton($('fMic'),'Listen',look,rest,function(){gate.reset();rest('Play '+T.name(note())+' on the '+H.STRINGS[f[0]].id+' string.')});
 $('fHear').onclick=function(){gate.reset();hear(H.midiHz(note()),2.2)};
 draw();
}
function steady(box){
 var bars=[],cur=null,silent=0,best=st.steady||0;
 box.innerHTML='<p class="sub">Play one long bow on an open string. Keep the blue shape as flat as you can, all the way to the end. It can hear how even you are, but it can’t see whether the bow is straight.</p><canvas id="sView" width="1200" height="320" role="img" aria-label="Loudness of your bow over time"></canvas><div class="dial" id="sDial"><p id="sSay" role="status">Press Listen, then play one long bow.</p><p id="sHelp">'+(best?'Your longest even bow so far: '+best.toFixed(1)+' seconds.':'Aim for 4 seconds to begin with.')+'</p></div><div class="row"><button class="btn big" id="sMic">Listen</button></div>';
 var cv=$('sView'),g=cv.getContext('2d'),css=getComputedStyle(document.documentElement);
 function paint(){
  g.clearRect(0,0,1200,320);g.fillStyle=css.getPropertyValue('--line');g.fillRect(0,160,1200,2);
  g.fillStyle=css.getPropertyValue('--blue');var top=Math.max.apply(null,bars.slice(-200).concat(.02));
  bars.slice(-200).forEach(function(v,i){var h=Math.max(2,v/top*290);g.fillRect(i*6,160-h/2,4.5,h)});
 }
 function end(){
  var v=cur;cur=null;if(!v||v.length<20)return;
  var secs=v.length*.04,mid=v.slice(6,-5),s=mid.map(function(_,i){return mid.slice(Math.max(0,i-2),i+3).reduce(function(a,b){return a+b})/mid.slice(Math.max(0,i-2),i+3).length});
  var mean=s.reduce(function(a,b){return a+b},0)/s.length,dev=Math.sqrt(s.reduce(function(a,b){return a+(b-mean)*(b-mean)},0)/s.length)/mean;
  var third=Math.floor(s.length/3),sum=function(a){return a.reduce(function(x,y){return x+y},0)/a.length},first=sum(s.slice(0,third)),lastT=sum(s.slice(-third));
  var even=dev<.2;
  $('sDial').className='dial '+(even?'good':'low');
  $('sSay').textContent=secs.toFixed(1)+' seconds, '+(dev<.12?'very even':even?'nice and even':dev<.35?'a bit wobbly':'up and down');
  $('sHelp').textContent=even?(secs<4?'Lovely. Now make it last longer: same sound, slower bow.':secs<8?'That is a good long bow. Try for '+(Math.floor(secs)+2)+' seconds.':'Most adults would be proud of that one.'):lastT<first*.7?'It faded at the end. Lean your first finger in a little as you near the tip.':lastT>first*1.4?'It grew at the end. Start with a little more weight.':'Same weight, same speed. Try a slightly shorter bow first.';
  if(even&&secs>best){best=secs;st.steady=Math.round(secs*10)/10;save()}
 }
 function look(r){
  if(!r)return;
  var on=r.hz&&r.clear>.75&&r.level>.006;
  bars.push(on||cur?r.level:0);if(bars.length>400)bars=bars.slice(-200);
  if(on){silent=0;if(!cur)cur=[];cur.push(r.level)}
  else if(cur&&++silent>=4)end();
  paint();
 }
 micButton($('sMic'),'Listen',look,function(t){$('sSay').textContent=t},function(){$('sSay').textContent='Play one long bow.';bars=[];cur=null});
 paint();
}
function ear(box){
 var notes=[62,64,66,67,69,71],want,off,answered=true,asked=false;
 box.innerHTML='<p class="sub">You hear the right note, then the same note played by someone who may have missed. Was it too low, spot on, or too high? The misses get smaller as you get better.</p><div class="dial" id="eDial"><p id="eSay" role="status">Press Play to hear the first pair.</p><p id="eHelp"></p></div><div class="row"><button class="btn big" id="ePlay">Play</button></div><div class="row three" id="eAns"><button class="btn alt" data-a="-1" disabled>Too low</button><button class="btn alt" data-a="0" disabled>Spot on</button><button class="btn alt" data-a="1" disabled>Too high</button></div>';
 function level(){$('eHelp').textContent='Misses are now '+Math.round(st.ear.gap)+' cents, about '+Math.max(1,Math.round((328-36)*(1-Math.pow(2,-st.ear.gap/1200))))+' mm of finger. '+(st.ear.of?'So far: '+st.ear.right+' right out of '+st.ear.of+'.':'')}
 function play(){
  if(answered){want=notes[Math.floor(Math.random()*notes.length)];off=[-1,0,1][Math.floor(Math.random()*3)];answered=false}
  asked=true;S.start().then(function(){S.stop();var t=S.now()+.05,hz=H.midiHz(want);S.tone(hz,t,1.1,.3);S.tone(hz*Math.pow(2,off*st.ear.gap/1200),t+1.35,1.1,.3)});
  $('eSay').textContent='First the right note, then the try.';$('eDial').className='dial';$('ePlay').textContent='Play again';
  box.querySelectorAll('[data-a]').forEach(function(b){b.disabled=false});
 }
 $('ePlay').onclick=play;
 box.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){
  if(answered)return;answered=true;
  var yes=+b.dataset.a===off,was=off<0?'too low':off>0?'too high':'spot on';
  st.ear.of++;if(yes)st.ear.right++;st.ear.gap=Math.max(6,Math.min(80,st.ear.gap*(yes?.9:1.2)));save();
  $('eDial').className='dial '+(yes?'good':'high');$('eSay').textContent=yes?'Yes, it was '+was+'.':'It was '+was+'.';level();$('ePlay').textContent='Next pair';
  box.querySelectorAll('[data-a]').forEach(function(x){x.disabled=true});
 }});
 level();
}

// ---- tunes
var STYLES={plain:['Plain','Just the melody, one bow for each note.'],shuffle:['Shuffle','Long, short-short. Same fingers, busier bow.'],drone:['Drones','The next string hums along. Bow two strings at once.']};
function tunePage(t){
 var style=STYLES[st.style]?st.style:'plain';
 if(t.warm)style='plain';else if(t.meter===3&&style==='shuffle')style='plain';
 var bpm=st.bpm[t.id]||t.bpm,song=T.parse(t,style),lines=[],from=0,to=song.bars.length,o=st.opts;
 // Lines of four bars. A tune that starts with a few early notes keeps them with its first line.
 for(var b=0;b<song.bars.length;){var e=Math.min(song.bars.length,b+4+(t.pickup&&b===0?1:0));if(song.bars.length-e<2)e=song.bars.length;lines.push([b,e]);b=e}
 main.innerHTML='<div class="wrap player"><p class="crumb"><a href="#tunes">Tunes</a>'+(t.warm?' · Warm-up':'')+'</p><h1>'+esc(t.title)+'</h1><p class="sub">'+esc(t.about)+(t.who?' '+esc(t.who)+'.':'')+(t.banjo?' <a href="https://jsphyg.github.io/rootward/banjo/">Banjo course</a>':'')+'</p>'+
 (t.warm?'':'<div class="seg" role="group" aria-label="Version">'+Object.keys(STYLES).filter(function(k){return !(k==='shuffle'&&t.meter===3)}).map(function(k){return '<button data-y="'+k+'" aria-pressed="'+(k===style)+'">'+STYLES[k][0]+'</button>'}).join('')+'</div><p class="sub tight">'+STYLES[style][1]+'</p>')+
 '<div class="deck"><div class="row"><button class="btn big" id="play">Play along</button><button class="btn big alt" id="listen"'+(song.doubles?' hidden':'')+'>Listen to me</button></div><p id="say" role="status"></p>'+
 '<div class="row wrapits"><span class="tempo"><button id="slow" aria-label="Slower">−</button><b id="bpm"></b><button id="fast" aria-label="Faster">+</button></span>'+(lines.length>1?'<label class="pick">Practice <select id="part"><option value="all">the whole tune</option>'+lines.map(function(_,i){return '<option value="'+i+'">line '+(i+1)+'</option>'}).join('')+'</select></label>':'')+'</div>'+
 '<div class="row checks">'+[['tune','Hear the fiddle'],['band','Hear the band'],['repeat','Repeat'],['numbers','Finger numbers']].map(function(x){return '<label><input type="checkbox" id="o-'+x[0]+'"'+(o[x[0]]?' checked':'')+'> '+x[1]+'</label>'}).join('')+'</div><div class="row" id="ears" hidden><button class="btn alt" id="one">Hear this note</button><button class="btn alt" id="skip">Skip it</button></div></div>'+
 '<p class="key"><span><i style="background:var(--s0)"></i>G string</span><span><i style="background:var(--s1)"></i>D</span><span><i style="background:var(--s2)"></i>A</span><span><i style="background:var(--s3)"></i>E</span><span>0 is the open string</span><span><svg viewBox="0 0 20 20">'+A.mark(10,11,0)+'</svg> down-bow</span><span><svg viewBox="0 0 20 20">'+A.mark(10,11,1)+'</svg> up-bow</span></p>'+
 '<div id="sheet" class="'+(o.numbers?'':'nonum')+'"></div><div id="result"></div></div><div id="float" hidden><span id="fsay" aria-hidden="true"></span><button class="btn" id="fstop">Stop</button></div>';
 $('sheet').innerHTML=sheet(song,lines,t.sig===undefined?{D:2,G:1,A:3}[t.key]:t.sig);
 var cells=main.querySelectorAll('.nt'),timer=null,shots=[],playing=false,run=0,idle=song.doubles&&!t.warm?'Listen to me is off for drones. It follows one note at a time.':'Play along has a count-in. Listen to me waits for each note.';
 function say(s){$('say').textContent=s||idle;$('fsay').textContent=s||'Follow the lit note'}
 function light(i){main.querySelectorAll('.nt.now').forEach(function(n){n.classList.remove('now')});if(i<0||!cells[i])return;cells[i].classList.add('now');var bar=cells[i].closest('.bar'),r=bar.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-90)bar.scrollIntoView({block:'center',behavior:'smooth'})}
 function tempo(){$('bpm').textContent=bpm+' beats a minute'}
 function stopPlay(){run++;playing=busy=false;clearInterval(timer);shots.forEach(clearTimeout);shots=[];S.stop();$('play').textContent='Play along';$('float').hidden=true}
 function play(){
  micOff();stopPlay();var me=run;playing=busy=true;$('play').textContent='Stop';$('float').hidden=false;say('Getting the sound ready.');clearMarks();
  S.start().then(function(){return S.loadTunes().catch(function(){say('The fiddle recordings didn’t load, so you’ll hear a plain tone.')})}).then(function(){
   if(me!==run)return;
   var beat=60/bpm,m=t.meter,list=song.notes.map(function(n,i){return [n,i]}).filter(function(x){return x[0].bar>=from&&x[0].bar<to}),base=from*m,total=(to-from)*m,t0=S.now()+.2+m*beat,i=0,q=0;
   function later(at,fn){shots.push(setTimeout(function(){if(me===run)fn()},Math.max(0,(at-S.now())*1000)))}
   for(var k=0;k<m;k++)(function(k){var at=t0-(m-k)*beat;S.click(at,k===0);later(at,function(){say('Count in: '+(k+1))})})(k);
   timer=setInterval(function(){
    var ahead=S.now()+.3;
    while(i<list.length&&t0+(list[i][0].at-base)*beat<ahead){(function(n,j){
     var at=t0+(n.at-base)*beat,len=n.beats*beat;
     if(o.tune){S.bowed(n.midi,at,Math.max(.12,len-.03),n.also?.55:.75);if(n.also)S.bowed(n.also,at,Math.max(.12,len-.03),.38)}
     later(at,function(){light(j);say('')});
    })(list[i][0],list[i][1]);i++}
    while(q<total&&t0+q*beat<ahead){
     if(o.band){var c=song.chords[from+Math.floor(q/m)],ch=T.CHORDS[q%m<m/2?c[0]:c[1]],at=t0+q*beat,strong=m===3?q%m===0:q%2===0;
      if(strong)S.guitar(T.midi(ch[0]),at,.5);else ch.forEach(function(x,k){S.guitar(T.midi(x)+(T.midi(x)<50?12:0),at+k*.008,.2,true)})}
     q++;
    }
    if(S.now()>t0+total*beat-(o.repeat?.25:-.4)){
     count();
     if(o.repeat){t0+=total*beat;i=0;q=0}
     else{stopPlay();light(-1);say(from===0&&to===song.bars.length?'That was the whole tune. Play it again, or try Listen to me.':'That was the line. Turn on Repeat to loop it.')}
    }
   },50);
  }).catch(function(){if(me===run){stopPlay();say('This browser couldn’t start the sound. Try again.')}});
 }
 function count(){if(from===0&&to===song.bars.length){st.played[t.id]=(st.played[t.id]||0)+1;save()}}
 function clearMarks(){cells.forEach(function(n,i){n.classList.remove('good','low','high','ran');n.querySelector('.nm').textContent=song.notes[i].name});$('result').innerHTML=''}

 // Listening: waits for each note, then marks how close it was.
 var list=[],at=0,got=[],ears=null,tail=0;
 function target(){var n=list[at][0];say('Play '+n.name+': '+(n.finger?(n.kind?n.kind+' ':'')+'finger '+n.finger:'open')+' on '+H.STRINGS[n.string].id+'. Note '+(at+1)+' of '+list.length+'.');light(list[at][1])}
 function finish(){
  var heard=got.filter(function(g){return g.c!==null}),low={},bad=0;
  heard.forEach(function(g){var p=H.place(g.c);if(p!=='good'){bad++;var k=g.n.midi;low[k]=low[k]||{n:g.n,low:0,high:0};low[k][p]++}});
  var worst=Object.keys(low).map(function(k){return low[k]}).filter(function(x){return x.n.finger}).sort(function(a,b){return Math.max(b.low,b.high)-Math.max(a.low,a.high)})[0],open=Object.keys(low).some(function(k){return !low[k].n.finger&&low[k].low+low[k].high>1});
  var out='<h2>How that went</h2><p><b>'+(heard.length-bad)+' of '+heard.length+'</b> '+(heard.length===1?'note was':'notes were')+' right in tune.'+(got.length>heard.length?' '+plural(got.length-heard.length,'note')+' skipped or run together.':'')+(bad?' ↓ means too low, ↑ too high.':'')+'</p>';
  if(open)out+='<p>An open string was off. Your fingers can’t fix that, so <a href="#tuner">tune up</a> first.</p>';
  else if(worst){var d=worst.low>=worst.high?'low':'high';out+='<p>Work on <b>'+worst.n.name+'</b>, finger '+worst.n.finger+' on '+H.STRINGS[worst.n.string].id+'. It was too '+d+' '+plural(worst[d],'time')+', so roll it a little toward the '+(d==='low'?'bridge':'scroll')+'. <a href="#practice" id="fixit">Find it in Finger finder</a></p>'}
  else if(heard.length)out+='<p>Nothing to fix. Try it a little faster.</p>';
  count();micOff();light(-1);say('You reached the end.');$('result').innerHTML=out;
  if($('fixit'))$('fixit').onclick=function(){st.tool='finder';st.find=[worst.n.string,worst.n.midi-T.OPEN[worst.n.string]];save()};
  $('result').scrollIntoView({block:'nearest',behavior:'smooth'});
 }
 function mark(k,c){got[k]={n:list[k][0],c:c};show(k)}
 function show(k){var n=list[k],c=got[k].c,p=c===null?'ran':H.place(c),w=cells[n[1]].querySelector('.nm');cells[n[1]].classList.remove('good','low','high','ran');cells[n[1]].classList.add(p);w.textContent=n[0].name+(p==='low'?' ↓':p==='high'?' ↑':'')}
 function look(r){
  if(!r){ears.reset();return}
  if(at>=list.length){ // the last note: hear it out before the verdict
   var z=ears.frame(r,0);if(z.more!==undefined){got[at-1].c=z.more;show(at-1)}
   if(z.more===undefined||--tail<=0)finish();
   return;
  }
  var notes=list.map(function(x){return x[0]}),j=H.nextDifferent(notes,at),q=ears.frame(r,notes[at].midi,H.patience(notes[at].beats,bpm),j<0?undefined:notes[j].midi);
  if(q.more!==undefined&&at&&got[at-1]&&got[at-1].c!==null){got[at-1].c=q.more;show(at-1)}
  if(!q.hit)return;
  if(q.jump){while(at<j)mark(at++,null)}
  mark(at,q.cents);at++;
  if(at>=list.length){tail=Math.min(50,H.patience(notes[at-1].beats,bpm));say('That was the last note.')}else target();
 }
 function listen(){
  if(mic){micOff();return}
  stopPlay();clearMarks();light(-1);
  list=song.notes.map(function(n,i){return [n,i]}).filter(function(x){return x[0].bar>=from&&x[0].bar<to});at=0;got=[];ears=H.follower();
  micOn(look,function(){if($('listen')){$('listen').textContent='Listen to me';$('listen').classList.remove('live');$('ears').hidden=true;$('float').hidden=true;light(-1)}},say).then(function(y){if(y){$('listen').textContent='Stop listening';$('listen').classList.add('live');$('ears').hidden=false;$('float').hidden=false;target()}});
 }
 $('play').onclick=function(){if(playing){stopPlay();light(-1);say('')}else play()};
 $('listen').onclick=listen;
 $('fstop').onclick=function(){if(playing)$('play').click();else{micOff();say('')}};
 $('one').onclick=function(){if(mic&&list[at]){ears.reset();hear(H.midiHz(list[at][0].midi),1.4)}};
 $('skip').onclick=function(){if(mic&&list[at]){mark(at++,null);ears.reset();if(at>=list.length)finish();else target()}};
 function step(d){bpm=Math.max(40,Math.min(152,bpm+d));st.bpm[t.id]=bpm;save();tempo();if(playing)play()}
 $('slow').onclick=function(){step(-4)};$('fast').onclick=function(){step(4)};
 if($('part'))$('part').onchange=function(){var v=this.value;micOff();stopPlay();light(-1);from=v==='all'?0:lines[+v][0];to=v==='all'?song.bars.length:lines[+v][1];main.querySelectorAll('.ln').forEach(function(l,i){l.classList.toggle('dim',v!=='all'&&i!==+v)});say('')};
 ['tune','band','repeat','numbers'].forEach(function(k){$('o-'+k).onchange=function(){o[k]=this.checked;save();if(k==='numbers')$('sheet').className=o.numbers?'':'nonum'}});
 main.querySelectorAll('[data-y]').forEach(function(b){b.onclick=function(){st.style=b.dataset.y;save();route()}});
 leave=function(){stopPlay()};
 tempo();say('');
}
// The written tune: bow sign, note on the staff, then a colored circle with the finger.
function sheet(song,lines,sig){
 var k=0;sig=sig||0;
 return lines.map(function(l,li){
  var h='<div class="ln">'+(lines.length>1?'<p class="lnum">Line '+(li+1)+'</p>':'')+'<div class="bars">';
  for(var b=l[0];b<l[1];b++){
   var ns=song.notes.filter(function(n){return n.bar===b}),x=8,body='';
   if(b===0){body+=A.clef(6,62)+A.sharps(36,62,sig);x=40+sig*9}
   if(!ns.length)x+=60;
   var first=ns[0]?ns[0].at-b*song.beats/song.bars.length:0;
   if(first>0){body+='<text x="'+(x+12)+'" y="88" class="t s" text-anchor="middle">rest</text>';x+=30}
   ns.forEach(function(n){
    var w=n.beats<1?31:n.beats<2?40:n.beats<4?54:78,cx=x+w/2,c='var(--s'+n.string+')',nm=n.letter+(n.name.length>1?'s':'')+n.octave;
    body+='<g class="nt" data-k="'+(k++)+'"><rect class="bg" x="'+x+'" y="20" width="'+w+'" height="'+(n.also?182:164)+'"/><g class="bow">'+A.mark(cx,34,n.up)+'</g>'+A.head(cx,62,nm,n.beats)+'<circle cx="'+cx+'" cy="150" r="13.5" fill="'+c+'"/><text class="t w num" x="'+cx+'" y="155.5" text-anchor="middle">'+n.finger+'</text><text class="t s nm" x="'+cx+'" y="179" text-anchor="middle">'+n.name+'</text>'+(n.also?'<text class="t s" x="'+cx+'" y="196" text-anchor="middle">+'+T.name(n.also)+'</text>':'')+'</g>';
    x+=w;
   });
   x+=8;
   var ch=song.chords[b],H2=song.doubles?206:190;
   body='<text x="8" y="14" class="t b">'+ch[0]+'</text>'+(ch[1]!==ch[0]?'<text x="'+x/2+'" y="14" class="t b">'+ch[1]+'</text>':'')+A.staffLines(0,62,x)+'<line x1="'+(x-.7)+'" y1="62" x2="'+(x-.7)+'" y2="102" stroke="currentColor" stroke-width="1.4"/>'+body;
   h+='<svg class="bar" viewBox="0 0 '+x+' '+H2+'" style="flex:'+x+' 1 '+x+'px;max-width:'+Math.round(x*1.35)+'px" role="img" aria-label="Bar '+(b+1)+': '+(ns.map(function(n){return n.name+(n.finger?' finger '+n.finger:' open')}).join(', ')||'rest')+'">'+body+'</svg>';
  }
  return h+'</div></div>';
 }).join('');
}

document.addEventListener('visibilitychange',function(){if(document.hidden){save();var p=$('play');if(busy&&p&&p.textContent==='Stop')p.click();micOff()}});
window.addEventListener('pagehide',function(){save();micOff()});
window.addEventListener('hashchange',route);
// Allowing the microphone on a private page reloads it. Come back to where you were.
if(!location.hash&&st.at&&st.at.h!=='today'&&Date.now()-st.at.t<180000)history.replaceState(null,'','#'+st.at.h);
route();
window.fiddleTest={sheet:sheet,state:st};
})();
