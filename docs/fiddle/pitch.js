// Hearing a violin. Everything here works on plain arrays, so the tests can run it without a browser.
(function(root){
'use strict';
var STRINGS=[
 {id:'G',note:'G3',midi:55,hz:195.998,place:'thickest, lowest'},
 {id:'D',note:'D4',midi:62,hz:293.665,place:'second lowest'},
 {id:'A',note:'A4',midi:69,hz:440,place:'second highest'},
 {id:'E',note:'E5',midi:76,hz:659.255,place:'thinnest, highest'}
];
var STRING_MM=328; // playing length of a full-size violin string, nut to bridge

function midiHz(m){return 440*Math.pow(2,(m-69)/12)}
function cents(hz,target){return 1200*Math.log2(hz/target)}

// The pitch of a short slice of sound, using the YIN method: slide the wave along itself and
// find the shift where it lines up. Returns {hz, clear, level}; hz is 0 when there is no steady note.
function pitch(x,rate){
 var n=x.length,mean=0,i,t,power=0;
 for(i=0;i<n;i++)mean+=x[i];
 mean/=n;
 for(i=0;i<n;i++)power+=(x[i]-mean)*(x[i]-mean);
 var level=Math.sqrt(power/n),none={hz:0,clear:0,level:level};
 if(level<.0015)return none;
 var longest=Math.min(Math.floor(rate/90),n>>1),shortest=Math.max(2,Math.floor(rate/1500)),w=n-longest-1;
 var d=new Float64Array(longest+2),sum=0,best=1,v,diff;
 d[0]=1;
 for(t=1;t<=longest+1;t++){
  v=0;
  for(i=0;i<w;i++){diff=x[i]-x[i+t];v+=diff*diff}
  sum+=v;d[t]=sum?v*t/sum:1;
  if(t>=shortest&&t<=longest&&d[t]<best)best=d[t];
 }
 if(best>.3)return none;
 // The first dip nearly as deep as the deepest one. A low G often has a weak bottom note, so a
 // shallow dip at half the period must not win.
 var limit=best+.07,tau=0;
 for(t=shortest+1;t<=longest;t++)if(d[t]<=limit&&d[t]<=d[t-1]&&d[t]<d[t+1]){tau=t;break}
 if(!tau)return none;
 function bottom(k){var a=d[k-1],b=d[k],c=d[k+1],q=a+c-2*b;return q>0?k+.5*(a-c)/q:k}
 var period=bottom(tau);
 // Measure over several periods: the same timing error, shared out, gives a finer answer.
 for(var m=2;m*period<longest-1;m++){
  var near=Math.round(m*period),low=near;
  for(t=near-2;t<=near+2;t++)if(t>1&&t<=longest&&d[t]<d[low])low=t;
  if(d[low]>limit+.05||low===near-2||low===near+2||low>=longest)break;
  period=bottom(low)/m;
 }
 return {hz:rate/period,clear:1-best,level:level};
}

// One look for the listening modes: the pitch of the whole slice, how loud its newest part is, and the
// quietest moment in that part, so a quick bow change still shows.
function look(x,rate){
 var r=pitch(x,rate);
 // A fast, wide vibrato smears over the whole slice. Its newest half still shows a clear note.
 if(!r.hz&&r.level>=.0015)r=pitch(x.subarray(x.length>>1),rate);
 var n=Math.round(rate*.045),w=Math.round(rate*.0125),start=x.length-n,i,sum=0,all=0,low=Infinity;
 for(i=start-w;i<x.length;i++){
  sum+=x[i]*x[i];
  if(i>=start)all+=x[i]*x[i];
  if(i>=start){sum-=x[i-w]*x[i-w];if(sum<low)low=sum}
 }
 r.level=Math.sqrt(all/n);r.dip=Math.sqrt(Math.max(0,low)/w);
 return r;
}

// Steadies the finger finder: drops the dying tail of a pluck, where the pitch gets muddy, and shows the
// middle of the last few looks instead of every wobble.
function steady(){
 var recent=[],peak=0;
 return {
  reset:function(){recent=[];peak=0},
  frame:function(r){
   peak=Math.max(peak*.985,r.level);
   if(!r.hz||r.clear<.85||r.level<peak*.1)return 0;
   if(recent.length&&Math.abs(cents(r.hz,recent[recent.length-1]))>80)recent=[];
   recent.push(r.hz);if(recent.length>5)recent.shift();
   if(recent.length<3)return 0;
   return recent.slice().sort(function(a,b){return a-b})[recent.length>>1];
  }
 };
}

// What to tell someone tuning one string. A string snaps when it is tightened too far, so "tighten" is only
// ever said for a clean, single string that is a little low. `v` is the verdict from tuner() below.
function tuneAdvice(v,id){
 if(typeof v==='number')v={kind:'note',cents:v};
 id=id||'your';var c=v.cents,a=Math.abs(c),name=id==='your'?'your string':'your '+id+' string',hear='Press Hear this note and compare. ';
 if(v.kind==='mixed')return {state:'check',say:'More than one string is ringing',help:'Don’t turn anything yet. Rest a finger lightly across the other strings to quiet them, then pluck '+name+' again.'};
 if(v.kind==='other')return {state:'check',say:'That sounds like the '+v.other+' string',help:'Don’t turn anything yet. Follow '+name+' up to its peg, rest a finger on the other strings, and pluck again.'};
 if(v.kind==='stuck')return {state:'stop',say:'Stop. The note isn’t going up',help:'If you have been tightening, this is the wrong peg or the wrong string, or the peg is slipping. Follow '+name+' up to its peg before you turn anything else.'};
 if(v.kind==='unsure'||c<-500)return {state:'check',say:'I can’t tell. Don’t tighten',help:hear+'If '+name+' is already as high, stop. If it is higher, loosen it. If it is lower, quiet the other strings with a finger and pluck again.'};
 if(a<=5)return {state:'good',say:'In tune',help:'Leave it there and go to the next string.'};
 if(a<=10)return {state:'good',say:'Close enough',help:'Good enough to play. Leave it there and go to the next string.'};
 if(c>250)return {state:'stop',say:'Stop. Much too high',help:'Check that you plucked the right string. If you did, loosen it with the peg before you do anything else.'};
 if(c>100)return {state:'stop',say:'Too high. Loosen it',help:'Turn the top of the peg toward the body of the violin, a little at a time. Never tighten from here.'};
 if(c>0)return {state:'high',say:'A bit high',help:'Turn the fine tuner to the left (lefty loosey). If this string has no fine tuner, turn the top of its peg a hair toward the body.'};
 if(c<-100)return {state:'low',say:'Sounds low. Check by ear first',help:hear+'If '+name+' is already as high, stop. Only if it is clearly lower, push the peg in and turn its top toward the scroll by the width of a pencil line. Then pluck again.'};
 return {state:'low',say:'A bit low',help:'Turn the fine tuner to the right (righty tighty), then pluck again. If this string has no fine tuner, turn the top of its peg only a hair toward the scroll.'};
}

// The strengths of every frequency in a slice, by the fast Fourier transform. Slice length must be a power of two.
function spectrum(x){
 var n=x.length,re=new Float64Array(n),im=new Float64Array(n),i,j,k,len,bit;
 for(i=0,j=0;i<n;i++){re[j]=x[i]*(.5-.5*Math.cos(6.28318530718*i/n));bit=n>>1;while(j&bit){j^=bit;bit>>=1}j|=bit}
 for(len=2;len<=n;len<<=1){
  var w=-6.28318530718/len,half=len>>1;
  for(k=0;k<half;k++){
   var c=Math.cos(w*k),s=Math.sin(w*k);
   for(i=k;i<n;i+=len){var q=i+half,a=re[q]*c-im[q]*s,b=re[q]*s+im[q]*c;re[q]=re[i]-a;im[q]=im[i]-b;re[i]+=a;im[i]+=b}
  }
 }
 var m=new Float64Array(n>>1);for(i=0;i<m.length;i++)m[i]=Math.hypot(re[i],im[i]);
 return m;
}
// The separate tones in a slice: [{hz, size}], leaving out anything lost in the noise.
function tones(x,rate){
 var m=spectrum(x),step=rate/x.length,top=Math.min(m.length-2,Math.floor(5000/step)),from=Math.max(2,Math.floor(80/step)),i,max=0,out=[];
 for(i=from;i<=top;i++)if(m[i]>max)max=m[i];
 var floor=Array.from(m.subarray(from,top)).sort(function(a,b){return a-b})[(top-from)>>1]*5;
 for(i=from;i<=top;i++)if(m[i]>m[i-1]&&m[i]>=m[i+1]&&m[i]>floor&&m[i]>max*.003){
  var a=Math.log(m[i-1]+1e-12),b=Math.log(m[i]),c=Math.log(m[i+1]+1e-12),d=a+c-2*b;
  out.push({hz:(i+(d<0?.5*(a-c)/d:0))*step,size:m[i]/max});
 }
 return out;
}

// One look at a string being tuned. Two strings ringing at once repeat together at a much lower rate than
// either one, so the plain pitch of a perfect or even a too-high string can come out "very low". This checks
// the tones themselves. Returns {kind, cents}: 'note' for a clean single string, 'own' when the chosen
// string's note stands out of a mixed sound, 'other', 'mixed', 'unsure', or 'none' for no note at all.
function tuneLook(x,rate,i){
 var target=STRINGS[i].hz,r=pitch(x.subarray(x.length>>1),rate),out={kind:'none',cents:0,level:r.level,clear:r.clear};
 if(r.level<.0015)return out;
 var list=tones(x,rate);
 function near(hz,tol){return list.reduce(function(a,t){return Math.abs(cents(t.hz,hz))<=(tol||35)?Math.max(a,t.size):a},0)}
 // A real low note has its own 1st, 5th, 7th or 11th overtone. A blend of two higher notes has none of them.
 // The bottom one alone isn't proof when it is faint.
 var upper=r.hz?[5,7,11].filter(function(k){return near(k*r.hz)>.012}).length:0,first=r.hz?near(r.hz,25):0;
 var real=r.hz&&r.clear>=.85&&(first>.1||upper>=2||(first>.02&&upper>=1));
 // Tones where this string could be, from well below its note to as high as it can go, that no lower tone explains.
 var own=list.filter(function(t){
  var c=cents(t.hz,target);
  if(c<-500||c>720||t.size<.04)return false;
  if(real&&Math.abs(cents(t.hz,r.hz))<40)return false;
  for(var k=2;k<=4;k++)if(near(t.hz/k,30)>t.size*.08)return false;
  if(real)for(k=2;k<=8;k++)if(Math.abs(cents(t.hz,k*r.hz))<30)return false;
  return true;
 });
 if(real){
  var c=cents(r.hz,target);
  if(c>=-500&&c<=720){
   // Low, but something at or above the note is ringing too: it could be this string. Never say low.
   if(c<-5&&own.some(function(t){return cents(t.hz,target)>=-15})){out.kind='mixed';return out}
   // A loud neighbor can drag the pitch by a few cents. The string's own overtones have to agree.
   if(c<=150){
    var seen=[1,2,3].map(function(k){
     var t=list.filter(function(t){return t.size>.03&&Math.abs(cents(t.hz,k*r.hz))<45}).sort(function(a,b){return b.size-a.size})[0];
     return t?cents(t.hz/k,target):null;
    }).filter(function(q){return q!==null});
    if(seen.some(function(q){return Math.abs(q-c)>(c<-60?18:12)})||(c<-5&&(!seen.length||seen.some(function(q){return q>-4})))){out.kind='mixed';return out}
    if(c<-5)c=Math.max.apply(null,seen.concat(c));
   }
   out.kind='note';out.cents=c;return out;
  }
  var which=STRINGS.findIndex(function(s,k){return k!==i&&Math.abs(cents(r.hz,s.hz))<150});
  if(own.length)out.kind='mixed';
  else if(which>=0){out.kind='other';out.other=STRINGS[which].id}
  else out.kind='unsure';
  return out;
 }
 // Mixed sound. Trust it only to say "in tune" or "too high", never "low".
 if(own.length===1&&cents(own[0].hz,target)>=-5){out.kind='own';out.cents=cents(own[0].hz,target);return out}
 if(r.hz||own.length)out.kind='mixed';
 return out;
}

// Steadies the looks into one verdict to show, or null for nothing new. Drops the dying tail of a pluck,
// waits until several looks agree, and watches whether the note really rises while someone is tightening.
function tuner(){
 var recent=[],peak=0,quiet=0,plucks=[],now=null,i=-1;
 function clear(){recent=[];peak=0;quiet=0}
 function endPluck(){if(now!==null)plucks.push(now);now=null;if(plucks.length>6)plucks.shift()}
 return {
  reset:function(){clear();plucks=[];now=null},
  frame:function(x,rate,string){
   if(string!==i){i=string;clear();plucks=[];now=null}
   var v=tuneLook(x,rate,string),rise=v.level>peak*1.6&&recent.length;
   peak=Math.max(peak*.985,v.level);
   if(v.kind==='none'||v.level<peak*.1){if(++quiet>=4){recent=[];endPluck()}return null}
   if(rise||quiet>=3){recent=[];endPluck()}
   quiet=0;recent.push(v);if(recent.length>6)recent.shift();
   if(recent.length<4)return null;
   var notes=recent.filter(function(q){return q.kind==='note'||q.kind==='own'}),last=recent.slice(-4);
   if(notes.length>=4){
    var s=notes.map(function(q){return q.cents}).sort(function(a,b){return a-b}),c=(s[(s.length-1)>>1]+s[s.length>>1])/2;
    if(s[s.length-1]-s[0]>60)return null; // still moving
    if(c<-5){
     // Low needs every look to agree, and no doubt in any of them.
     if(notes.length<recent.length||notes.some(function(q){return q.kind==='own'}))return {kind:'mixed'};
     now=c;
     if(c<-10&&plucks.length>=3&&plucks.slice(-3).every(function(p){return p<-10})&&c-plucks[plucks.length-3]<4)return {kind:'stuck',cents:c};
    }else{plucks=[];now=null}
    return {kind:'note',cents:c};
   }
   for(var k=0;k<3;k++){var kind=['other','unsure','mixed'][k];if(last.every(function(q){return q.kind===kind})){endPluck();return last[3]}}
   return last.every(function(q){return q.kind!=='note'})?{kind:'mixed'}:null;
  }
 };
}

// Where a pitch sits on a string, in millimetres from the nut (the ridge by the pegs).
function fingerMm(hz,openHz){return STRING_MM*(1-openHz/hz)}

// How close a whole note was, from all the looks at it. Vibrato rolls from the note down and back, so
// a note that wavers counts as in tune when its middle or its top is. A flat note stays flat.
function judge(v){
 var w=waver(v,2);if(w!==null)return w;
 var s=v.slice().sort(function(a,b){return a-b}),n=s.length;
 return (s[(n-1)>>1]+s[n>>1])/2;
}
// The verdict on a wavering note, or null when it isn't wavering (fewer than `least` turns back).
function waver(v,least){
 var s=v.slice().sort(function(a,b){return a-b}),n=s.length;
 if(n<10)return null;
 var low=s[Math.floor(n*.1)],high=s[Math.floor(n*.9)],wide=high-low;
 if(wide<12)return null;
 var mean=(low+high)/2,side=0,turns=0;
 v.forEach(function(c){var k=c>mean+wide*.2?1:c<mean-wide*.2?-1:0;if(k&&k!==side){if(side)turns++;side=k}});
 if(turns<least)return null; // it only slid, which is not vibrato
 return Math.max(Math.min(mean,high),Math.min(high,0));
}

// Follows someone playing a tune note by note. A note counts once the right pitch has held for a few
// looks in a row. The same note twice needs a gap or a bow change in between. A very smooth bow change
// can't be heard, so after `patience` looks on one pitch the next one counts anyway, and if you have
// already moved on to the next different pitch (`later`), it jumps there with you instead of sticking.
// A hit is judged from the first moment of a note. While the note goes on, `more` is the verdict so far.
function follower(){
 var held=[],levels=[],last=null,fresh=true,wait=0,stuck=0,gap=0,ahead=[],note=[],lost=0,sure=0,miss=0;
 function clear(){note=[];lost=0;ahead=[];held=[];levels=[];last=null;fresh=true;wait=0;stuck=0;gap=0}
 return {
  reset:clear,
  frame:function(r,midi,patience,later){
   var c=r.hz?cents(r.hz,midiHz(midi)):null,right=c!==null&&Math.abs(c)<=65,out={hit:false,cents:c};
   var from=r.hz&&last!==null?cents(r.hz,midiHz(last)):null;
   if(note.length){
    if(from!==null&&Math.abs(from)<=80){lost=0;note.push(from);out.more=judge(note)}
    else if(++lost>=3)note=[];
   }
   var usual=levels.length?levels.slice().sort(function(a,b){return a-b})[levels.length>>1]:0;
   var floor=levels.length?Math.min.apply(null,levels):0,dip=r.dip===undefined?r.level:r.dip;
   levels.push(r.level);if(levels.length>7)levels.shift();
   if(wait>0)wait--;
   if(last===midi&&later!==undefined&&later!==midi){
    var l=r.hz?cents(r.hz,midiHz(later)):null;
    if(l!==null&&Math.abs(l)<=65)ahead.push(l);else ahead=[];
    if(ahead.length>=5){out.hit=out.jump=true;out.cents=ahead[2];note=ahead;lost=0;delete out.more;last=later;fresh=false;held=[];ahead=[];wait=6;stuck=0;gap=0;return out}
   }
   if(last===midi&&!fresh){
    gap=right?0:gap+1;stuck++;
    if(!wait&&(gap>=2||dip<usual*.5||r.level>floor*1.9+.002||stuck>(patience||45))){fresh=true;held=[]}
    else return out;
   }
   // A wide vibrato can dip out of range for an instant. That is not a new start.
   if(!right){if(c===null||Math.abs(c)>120||++miss>2)held=[];return out}
   if(!held.length)sure=0;
   miss=0;held.push(c);
   // Nearer to the last note than to this one: probably the last one wavering, so ask for longer proof.
   if(from===null||last===midi||Math.abs(from)>=Math.abs(c))sure++;
   if(sure<4&&held.length<14)return out;
   out.hit=true;out.cents=judge(held);note=held;lost=0;delete out.more;
   last=midi;fresh=false;held=[];wait=6;stuck=0;gap=0;
   return out;
  }
 };
}
// Looks to wait on one pitch before a repeated note counts anyway: a little over the note's own length.
function patience(beats,bpm){return Math.round(beats*60/bpm*1.15/.04)}
// The next note in the tune that has a different pitch, or -1.
function nextDifferent(notes,i){for(var j=i+1;j<notes.length;j++)if(notes[j].midi!==notes[i].midi)return j;return -1}
function place(c){return c===null?'':Math.abs(c)<=18?'good':c<0?'low':'high'}

var api={STRINGS:STRINGS,STRING_MM:STRING_MM,steady:steady,judge:judge,waver:waver,midiHz:midiHz,cents:cents,pitch:pitch,look:look,tones:tones,tuneLook:tuneLook,tuner:tuner,tuneAdvice:tuneAdvice,fingerMm:fingerMm,follower:follower,patience:patience,nextDifferent:nextDifferent,place:place};
if(typeof module!=='undefined')module.exports=api;else root.Hear=api;
})(this);
