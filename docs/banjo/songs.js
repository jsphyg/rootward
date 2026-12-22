// Songs: traditional public-domain tunes in this app's own simple arrangements,
// with play-along and a note-by-note listening mode. Open G tuning.
(function(){
'use strict';
var pitch={D3:50,E3:52,Fs3:54,G3:55,A3:57,B3:59,C4:60,D4:62,E4:64,Fs4:66,G4:67};
var place={D3:[4,0],E3:[4,2],Fs3:[4,4],G3:[3,0],A3:[3,2],B3:[2,0],C4:[2,1],D4:[1,0],E4:[1,2],Fs4:[1,4],G4:[1,5]};
var finger={1:'M',2:'I',3:'T',4:'T',5:'T'};
// One string per bar. "Note/beats", r = rest. A bar is 4 beats; "|" separates bars.
var tunes=[
 {id:'cabbage',title:"Boil 'Em Cabbage Down",about:'Three notes do most of the work. Start here.',bpm:80,
  chords:'G C G D7 G C G/D7 G',
  melody:'B3 B3 B3 B3 | C4 C4 C4 C4 | B3 B3 B3 B3 | A3 A3 A3/2 | B3 B3 B3 B3 | C4 C4 C4 C4 | B3 B3 A3 A3 | G3/4'},
 {id:'cripple',title:'Cripple Creek',about:'The classic first banjo jam tune.',bpm:80,
  chords:'G C/G G D7/G G C/G G D7/G',
  melody:'B3 D4 D4 D4 | E4 E4 D4/2 | B3 D4 B3 G3 | A3 B3/.5 A3/.5 G3/2 | G3 B3/.5 B3/.5 B3 B3 | B3/.5 A3/.5 G3/.5 A3/.5 B3/2 | G3 B3/.5 B3/.5 B3 B3 | A3/.5 B3/.5 A3/.5 G3/.5 G3/2'},
 {id:'skip',title:'Skip to My Lou',about:'Bouncy, with a few quick pairs.',bpm:84,
  chords:'G D7 G D7/G',
  melody:'B3 G3 B3/.5 B3/.5 D4 | A3 Fs3 A3/.5 A3/.5 C4 | B3 G3 B3/.5 B3/.5 D4 | A3/.5 B3/.5 C4/.5 A3/.5 G3 G3'},
 {id:'susanna',title:'Oh! Susanna',about:'Stephen Foster, 1848. A banjo on your knee.',bpm:84,
  chords:'G G G G D7 G G D7 G',
  melody:'r/3 G3/.5 A3/.5 | B3 D4 D4/1.5 E4/.5 | D4 B3 G3/1.5 A3/.5 | B3 B3 A3 G3 | A3/3 G3/.5 A3/.5 | B3 D4 D4/1.5 E4/.5 | D4 B3 G3/1.5 A3/.5 | B3 B3 A3 A3 | G3/4'},
 {id:'saints',title:'When the Saints Go Marching In',about:'Long notes leave time to find the next one.',bpm:96,
  chords:'G G G G G G G D7 D7 G G C G G G/D7 G',
  melody:'r G3 B3 C4 | D4/4 | r G3 B3 C4 | D4/4 | r G3 B3 C4 | D4/2 B3/2 | G3/2 B3/2 | A3/4 | r B3 B3 A3 | G3/3 G3 | B3/2 D4 D4 | C4/4 | r/2 B3 C4 | D4/2 B3/2 | G3/2 A3/2 | G3/4'},
 {id:'twinkle',title:'Twinkle, Twinkle, Little Star',about:'The tune from the lesson path.',bpm:72,
  chords:'G C/G C/G D7/G G/C G/D7 G/C G/D7 G C/G C/G D7/G',
  melody:'G3 G3 D4 D4 | E4 E4 D4/2 | C4 C4 B3 B3 | A3 A3 G3/2 | D4 D4 C4 C4 | B3 B3 A3/2 | D4 D4 C4 C4 | B3 B3 A3/2 | G3 G3 D4 D4 | E4 E4 D4/2 | C4 C4 B3 B3 | A3 A3 G3/2'}
];
var backing={G:['G3','B3','D4'],C:['E3','G3','C4'],D7:['D3','A3','C4']};
// Notes the full version adds between melody notes: a chord note on string 2 or 3.
var fill={G:['B3','G3'],C:['C4','G3'],D7:['C4','A3']};

function parse(tune){
 var chords=tune.chords.split(' ').map(function(c){var p=c.split('/');return [p[0],p[1]||p[0]]});
 var bars=tune.melody.split('|').map(function(bar){
  return bar.trim().split(/\s+/).map(function(t){var p=t.split('/');return {note:p[0]==='r'?null:p[0],beats:p[1]?+p[1]:1}});
 });
 return {bars:bars,chords:chords};
}
// Easy: the melody only. Full: long notes are filled with the 5th string and a chord note.
function arrange(tune,full){
 var song=parse(tune),events=[];
 song.bars.forEach(function(bar,b){
  var at=0;
  bar.forEach(function(n){
   var chord=song.chords[b][at<2?0:1];
   if(n.note){
    var s=place[n.note][0];
    if(!full)events.push({bar:b,at:b*4+at,beats:n.beats,note:n.note,string:s,fret:place[n.note][1],finger:finger[s],melody:true});
    else{
     var halves=Math.round(n.beats*2);
     for(var i=0;i<halves;i++){
      var when=b*4+at+i/2,e;
      if(i===0)e={note:n.note,string:s,fret:place[n.note][1],finger:finger[s],melody:true};
      else if(i%2)e={note:'G4',string:5,fret:0,finger:'T',melody:false};
      else{var half=song.chords[b][(at+i/2)<2?0:1],f=fill[half][(i/2)%2?0:1];e={note:f,string:place[f][0],fret:place[f][1],finger:place[f][0]===2?'I':'T',melody:false}}
      e.bar=b;e.at=when;e.beats=.5;events.push(e);
     }
    }
   }
   at+=n.beats;
  });
 });
 return {events:events,chords:song.chords,bars:song.bars.length,beats:song.bars.length*4};
}

// Listening. A note counts when a fresh pluck (a jump in loudness) is followed by
// the right pitch twice in a row, so a string still ringing doesn't count again.
function listener(){
 var levels=[],armed=0,run=0,rest=0;
 return {
  reset:function(){armed=0;run=0},
  frame:function(level,hz,target){
   var floor=levels.length?Math.min.apply(null,levels):0;
   // rest: ignore the tail of the pluck just accepted.
    if(rest>0)rest--;else if(level>.004&&level>floor*1.35+.001)armed=14;
   levels.push(level);if(levels.length>4)levels.shift();
   if(!armed)return {hit:false,cents:null};
   armed--;
   if(!hz){run=0;return {hit:false,cents:null}}
   var cents=1200*Math.log2(hz/(440*Math.pow(2,(pitch[target]-69)/12)));
   run=Math.abs(cents)<=60?run+1:0;
   if(run<2)return {hit:false,cents:cents};
   armed=0;run=0;rest=6;return {hit:true,cents:cents};
  }
 };
}
if(typeof module!=='undefined')module.exports={tunes:tunes,parse:parse,arrange:arrange,listener:listener,pitch:pitch,place:place,backing:backing};
if(typeof document==='undefined')return;

var app=window.banjoApp,state=app.state;
var root=document.getElementById('view-songs');
var saved=state.songs&&typeof state.songs==='object'?state.songs:{};
var tune=tunes.find(function(t){return t.id===saved.tune})||tunes[0];
var full=!!saved.full,bpm=saved.bpm||tune.bpm,data;
root.innerHTML='<div class="eyebrow">OPEN G</div><h1>Play <em>songs.</em></h1>'+
 '<div class="song-list" role="group" aria-label="Choose a song">'+tunes.map(function(t){return '<button type="button" data-tune="'+t.id+'"><strong>'+t.title+'</strong><small>'+t.about+'</small></button>'}).join('')+'</div>'+
 '<div class="player"><h2 id="songName"></h2>'+
 '<div class="levels" role="group" aria-label="Version"><button type="button" id="easyBtn">Easy</button><button type="button" id="fullBtn">Full</button></div>'+
 '<p id="levelHelp"></p>'+
 '<div class="controls"><button type="button" class="primary-btn" id="songPlay">▶ Play along</button><button type="button" class="secondary-btn" id="songListen">🎤 Listen to me</button></div>'+
 '<div class="controls"><button type="button" class="secondary-btn" id="slower" aria-label="Slower">−</button><b id="songBpm"></b><button type="button" class="secondary-btn" id="faster" aria-label="Faster">+</button>'+
 '<label><input type="checkbox" id="hearNotes" checked> Hear the notes</label><label><input type="checkbox" id="hearChords" checked> Chords</label><label><input type="checkbox" id="loopSong"> Repeat</label></div>'+
 '<div class="listen-box" id="listenBox" hidden><p id="listenNow" role="status"></p><p id="listenHeard"></p><div class="controls"><button type="button" class="secondary-btn" id="hearOne">Hear this note</button><button type="button" class="secondary-btn" id="skipOne">Skip note</button></div>'+
 '<small>Tune first, play one string at a time in a quiet room. It can miss a note or accept the wrong one while other strings ring. Audio stays on this device.</small></div>'+
 '<p id="songStatus" role="status"></p><p class="tab-key">Each box is a fret number on its string (1 is the bottom string on your banjo, shown here on top). T thumb, I index, M middle.</p>'+
 '<div id="tab"></div></div>';
function $(id){return document.getElementById(id)}
function keep(){state.songs={tune:tune.id,full:full,bpm:bpm};app.save()}

function draw(){
 data=arrange(tune,full);
 $('songName').textContent=tune.title;
 root.querySelectorAll('[data-tune]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.tune===tune.id)});
 $('easyBtn').setAttribute('aria-pressed',!full);$('fullBtn').setAttribute('aria-pressed',full);
 $('levelHelp').textContent=full?'The same tune with the 5th string and chord notes in between, so it rolls like a banjo.':'Just the melody, one note at a time.';
 $('songBpm').textContent=bpm+' BPM';
 var html='';
 for(var b=0;b<data.bars;b++){
  var c=data.chords[b];
  html+='<div class="bar"><div class="bar-chord"><span>'+c[0]+'</span><span>'+(c[1]!==c[0]?c[1]:'')+'</span></div><div class="staff">';
  data.events.forEach(function(e,i){
   if(e.bar!==b)return;
   html+='<span class="n'+(e.melody?'':' fill')+'" data-i="'+i+'" style="left:'+((e.at-b*4)/4*100)+'%;top:'+((e.string-1)*20)+'px">'+e.fret+'<i>'+e.finger+'</i></span>';
  });
  html+='</div></div>';
 }
 $('tab').innerHTML=html;
}
function light(i,scroll){
 root.querySelectorAll('.n.now').forEach(function(n){n.classList.remove('now')});
 var n=root.querySelector('.n[data-i="'+i+'"]');
 if(!n)return;
 n.classList.add('now');
 if(scroll){var r=n.getBoundingClientRect();if(r.top<90||r.bottom>window.innerHeight-110)n.closest('.bar').scrollIntoView({block:'center',behavior:'smooth'})}
}

var run=0,timer=null,frames=[],voices=new Set(),playing=false;
function voice(ctx,note,at,length,volume){
 var best=null;
 Object.keys(app.sampleMap).forEach(function(k){
  var d=pitch[note]-pitch[k.replace('s2','')];
  if(!isNaN(d)&&(!best||Math.abs(d)<Math.abs(best.d)))best={d:d,k:k};
 });
 var map=app.sampleMap[best.k],source=ctx.createBufferSource(),gain=ctx.createGain();
 source.buffer=app.buffer(map[0]);
 source.playbackRate.value=map[1]*Math.pow(2,best.d/12);
 gain.gain.setValueAtTime(volume,at);gain.gain.exponentialRampToValueAtTime(.0001,at+length);
 source.connect(gain).connect(ctx.destination);
 voices.add(source);source.onended=function(){voices.delete(source)};
 source.start(at);source.stop(at+length);
}
function click(ctx,at){
 var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=880;
 g.gain.setValueAtTime(.15,at);g.gain.exponentialRampToValueAtTime(.0001,at+.09);
 o.connect(g).connect(ctx.destination);voices.add(o);o.onended=function(){voices.delete(o)};o.start(at);o.stop(at+.1);
}
function stopPlay(){
 run++;playing=false;clearInterval(timer);frames.forEach(clearTimeout);frames=[];
 voices.forEach(function(v){try{v.stop()}catch(e){}});voices.clear();
 $('songPlay').textContent='▶ Play along';$('songStatus').textContent='';
}
async function play(){
 stopListen();app.stopAudio(true);stopPlay();
 var token=run;playing=true;$('songPlay').textContent='Loading…';
 try{
  var ctx=await app.audio();
  if(token!==run)return;
  $('songPlay').textContent='■ Stop';
  var beat=60/bpm,start=ctx.currentTime+.15+4*beat,i=0,half=0,count=0,song=data;
  function later(at,fn){frames.push(setTimeout(function(){if(token===run)fn()},Math.max(0,(at-ctx.currentTime)*1000)))}
  for(var k=0;k<4;k++){(function(k){var at=start-(4-k)*beat;click(ctx,at);later(at,function(){$('songStatus').textContent='Count in · '+(k+1)})})(k)}
  timer=setInterval(function(){
   var horizon=ctx.currentTime+.25;
   while(i<song.events.length&&start+song.events[i].at*beat<horizon){
    (function(i){
     var e=song.events[i],at=start+e.at*beat;
     if($('hearNotes').checked)voice(ctx,e.note,at,Math.max(.5,e.beats*beat*1.4),e.melody?.7:.28);
     later(at,function(){$('songStatus').textContent='';light(i,true)});
    })(i);i++;
   }
   // Soft chord strums on beats 1 and 3.
   while(half<song.bars*2&&start+half*2*beat<horizon){
    if($('hearChords').checked)backing[song.chords[Math.floor(half/2)][half%2]].forEach(function(note,n){voice(ctx,note,start+half*2*beat+n*.02,beat*1.8,.11)});
    half++;
   }
   if(ctx.currentTime>start+song.beats*beat){
    if($('loopSong').checked){start+=song.beats*beat;i=0;half=0;count++}
    else if(ctx.currentTime>start+song.beats*beat+.6){stopPlay();light(-1);$('songStatus').textContent='That was the whole tune. Play it again or try it with Listen to me.'}
   }
  },40);
 }catch(e){if(token===run){stopPlay();$('songStatus').textContent='Could not load the sound. Check your connection and try again.'}}
}

var mic=null,at=0,matched=0,skipped=0,listenRun=0;
function showTarget(){
 var e=data.events[at];
 $('listenNow').textContent='Play string '+e.string+', '+(e.fret?'fret '+e.fret:'open')+' ('+e.finger+') · note '+(at+1)+' of '+data.events.length;
 light(at,true);
}
function advance(wasHeard){
 wasHeard?matched++:skipped++;at++;
 if(at>=data.events.length){
  var total=data.events.length;stopListen();
  $('songStatus').textContent='Finished. It heard '+matched+' of '+total+' notes'+(skipped?' and you skipped '+skipped:'')+'.';
  return;
 }
 showTarget();
}
function stopListen(){
 listenRun++;
 if(mic){clearInterval(mic.timer);if(mic.stream)mic.stream.getTracks().forEach(function(t){t.stop()});if(mic.ctx)mic.ctx.close();mic=null}
 $('listenBox').hidden=true;$('songListen').textContent='🎤 Listen to me';light(-1);
}
async function listen(){
 if(mic){stopListen();return}
 stopPlay();app.stopAudio(true);
 var token=++listenRun;
 at=0;matched=0;skipped=0;
 mic={};
 $('listenBox').hidden=false;$('songListen').textContent='■ Stop listening';$('listenHeard').textContent='';$('songStatus').textContent='';
 $('listenNow').textContent='Allow the microphone…';
 try{
  var ctx=mic.ctx=new (window.AudioContext||window.webkitAudioContext)();
  var resume=ctx.resume();
  var stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
  if(token!==listenRun){stream.getTracks().forEach(function(t){t.stop()});return}
  mic.stream=stream;await resume;if(token!==listenRun)return;
  var analyser=ctx.createAnalyser();analyser.fftSize=4096;
  ctx.createMediaStreamSource(stream).connect(analyser);
  var buffer=new Float32Array(4096),ear=listener(),quiet=0;
  showTarget();
  mic.timer=setInterval(function(){
   // Don't listen to the app's own example note.
   if(performance.now()<quiet){ear.reset();return}
   analyser.getFloatTimeDomainData(buffer);
   var sum=0;for(var i=3072;i<4096;i++)sum+=buffer[i]*buffer[i];
   var r=ear.frame(Math.sqrt(sum/1024),window.banjoPitch(buffer,ctx.sampleRate),data.events[at].note);
   if(r.hit){app.active();$('listenHeard').textContent='✓ Got it';advance(true)}
   else if(r.cents!==null)$('listenHeard').textContent=Math.abs(r.cents)>60?'Heard a different note':'Listening…';
  },40);
  mic.mute=function(){quiet=performance.now()+1600};
 }catch(e){
  if(token!==listenRun)return;
  stopListen();$('songStatus').textContent='The microphone is unavailable. Allow it for this site in your browser settings and try again. Play along still works.';
 }
}
function stopAll(){stopPlay();stopListen()}
function choose(){stopAll();draw();keep()}
root.addEventListener('click',function(event){
 var b=event.target.closest('[data-tune]');
 if(b){tune=tunes.find(function(t){return t.id===b.dataset.tune});bpm=tune.bpm;choose();root.querySelector('.player').scrollIntoView({block:'start'})}
});
$('easyBtn').onclick=function(){full=false;choose()};
$('fullBtn').onclick=function(){full=true;choose()};
$('songPlay').onclick=function(){if(playing){stopPlay();light(-1)}else play()};
$('songListen').onclick=listen;
function tempo(step){bpm=Math.max(40,Math.min(160,bpm+step));$('songBpm').textContent=bpm+' BPM';keep();if(playing)play()}
$('slower').onclick=function(){tempo(-6)};$('faster').onclick=function(){tempo(6)};
$('skipOne').onclick=function(){if(mic&&mic.timer)advance(false)};
$('hearOne').onclick=async function(){
 if(!mic||!mic.mute)return;
 mic.mute();var ctx=await app.audio();if(mic)voice(ctx,data.events[at].note,ctx.currentTime+.02,1.2,.7);
};
document.addEventListener('click',function(e){if(e.target.closest('[data-view],[data-goto],[data-song],.tuneOpen,.brand'))stopAll()},true);
document.addEventListener('visibilitychange',function(){if(document.hidden)stopAll()});
app.busy(function(){return playing||!!(mic&&mic.timer)});
draw();
})();
