// Sound out: real violin notes for the tunes, a steady plain tone for tuning, a made-up guitar for the band.
(function(root){
'use strict';
var ctx=null,out=null,buffers={},loading={},live=[],guitars={},wave=null;
// Each recording: its note, and how far off pitch it measured, in cents.
var ARCO=[[55,'arco-g3',-1],[57,'arco-a3',0],[60,'arco-c4',1],[64,'arco-e4',1],[67,'arco-g4',3],[69,'arco-a4',11],[72,'arco-c5',4],[76,'arco-e5',14]];
var PIZZ=[[55,'pizz-g3',-12],[60,'pizz-c4',-16],[69,'pizz-a4',-3],[76,'pizz-e5',5]];
function start(){
 if(!ctx){
  ctx=new (root.AudioContext||root.webkitAudioContext)();
  out=ctx.createDynamicsCompressor();out.threshold.value=-10;out.ratio.value=4;out.connect(ctx.destination);
  var n=14,re=new Float32Array(n),im=new Float32Array(n);
  for(var k=1;k<n;k++)im[k]=1/k/(1+Math.pow(k/6,2));
  wave=ctx.createPeriodicWave(re,im);
 }
 return ctx.resume().then(function(){return ctx});
}
function load(list){
 return Promise.all(list.map(function(q){
  var id=q[1];
  return loading[id]||(loading[id]=fetch('audio/'+id+'.mp3').then(function(r){if(!r.ok)throw new Error(id);return r.arrayBuffer()}).then(function(b){return ctx.decodeAudioData(b)}).then(function(b){
   // MP3 adds a little silence in front. Find where the note really starts.
   var d=b.getChannelData(0),i=0;while(i<d.length&&Math.abs(d[i])<.012)i++;
   buffers[id]={buffer:b,from:Math.max(0,i/b.sampleRate-.008)};
  }).catch(function(e){delete loading[id];throw e}));
 }));
}
function keep(node){live.push(node);node.onended=function(){var i=live.indexOf(node);if(i>=0)live.splice(i,1)}}
function sample(set,midi,at,length,vol){
 var best=set.reduce(function(a,b){return Math.abs(b[0]-midi)<Math.abs(a[0]-midi)?b:a}),b=buffers[best[1]];
 if(!b)return tone(440*Math.pow(2,(midi-69)/12),at,length,vol*.5);
 var s=ctx.createBufferSource(),g=ctx.createGain(),off=Math.min(.06,length*.2);
 s.buffer=b.buffer;s.playbackRate.value=Math.pow(2,(midi-best[0]-best[2]/100)/12);
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.02);g.gain.setValueAtTime(vol,Math.max(at+.02,at+length-off));g.gain.linearRampToValueAtTime(0,at+length+.03);
 s.connect(g).connect(out);keep(s);s.start(at,b.from);s.stop(at+length+.05);
}
function bowed(midi,at,length,vol){sample(ARCO,midi,at,length,vol)}
function plucked(midi,at,vol){sample(PIZZ,midi,at,1.3,vol)}
// A plain, perfectly steady tone. Better than a recording when the exact pitch is the point.
function tone(hz,at,length,vol){
 var o=ctx.createOscillator(),g=ctx.createGain();
 o.setPeriodicWave(wave);o.frequency.value=hz;
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.05);g.gain.setValueAtTime(vol,at+Math.max(.06,length-.12));g.gain.linearRampToValueAtTime(0,at+length);
 o.connect(g).connect(out);keep(o);o.start(at);o.stop(at+length+.02);
}
// The same plain tone, rolling from the note down by `wide` cents and back, `rate` times a second, after `wait` seconds.
function rolled(hz,at,length,vol,rate,wide,wait){
 tone(hz,at,length,vol);
 var o=live[live.length-1],n=Math.ceil(length*100),c=new Float32Array(n);
 for(var i=0;i<n;i++){var t=i/100-wait;c[i]=t<=0?0:-wide/2*Math.min(1,t/.25)*(1-Math.cos(6.28318530718*rate*t))}
 o.detune.setValueCurveAtTime(c,at,length);
}
// A plucked string, worked out sample by sample (the Karplus-Strong method).
function guitar(midi,at,vol,short){
 var b=guitars[midi];
 if(!b){
  var rate=ctx.sampleRate,n=Math.round(rate*1.6),p=Math.round(rate/(440*Math.pow(2,(midi-69)/12))-.5),ring=new Float32Array(p),last=0;
  b=guitars[midi]=ctx.createBuffer(1,n,rate);var d=b.getChannelData(0);
  for(var i=0;i<p;i++){last=last*.55+(Math.random()*2-1)*.45;ring[i]=last}
  for(i=0;i<n;i++){var j=i%p,v=ring[j];d[i]=v;ring[j]=.4975*(v+ring[(j+1)%p])}
 }
 var s=ctx.createBufferSource(),g=ctx.createGain(),len=short?.16:.9;
 s.buffer=b;g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.001,at+len);
 s.connect(g).connect(out);keep(s);s.start(at);s.stop(at+len+.02);
}
function click(at,strong){
 var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=strong?1320:880;
 g.gain.setValueAtTime(.18,at);g.gain.exponentialRampToValueAtTime(.0001,at+.07);o.connect(g).connect(out);keep(o);o.start(at);o.stop(at+.09);
}
function stop(){live.slice().forEach(function(n){try{n.stop()}catch(e){}});live=[]}
root.Sound={start:start,loadTunes:function(){return load(ARCO)},loadPizz:function(){return load(PIZZ)},bowed:bowed,plucked:plucked,tone:tone,rolled:rolled,guitar:guitar,click:click,stop:stop,now:function(){return ctx?ctx.currentTime:0}};
})(this);
