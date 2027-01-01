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

// Steadies the tuner: drops the dying tail of a pluck, where the pitch gets muddy, and shows the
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

// What to tell someone tuning one string. The danger on a violin is tightening too far, so a string
// is never guessed: you say which one you are on, and big differences ask you to check first.
function tuneAdvice(c){
 var a=Math.abs(c);
 if(a<=5)return {state:'good',say:'In tune',help:'Leave it there and go to the next string.'};
 if(a<=10)return {state:'good',say:'Close enough',help:'Good enough to play. A hair more on the fine tuner if you like.'};
 if(c>250)return {state:'stop',say:'Stop. Much too high',help:'Check that you plucked the right string. If you did, loosen it with the peg before you do anything else.'};
 if(c>100)return {state:'stop',say:'Too high. Loosen it',help:'Turn the top of the peg toward the body of the violin, a little at a time. Never tighten from here.'};
 if(c>0)return {state:'high',say:'A bit high',help:'Turn the fine tuner to the left (lefty loosey).'};
 if(c<-250)return {state:'check',say:'Very low, or a different string',help:'Look at which string you plucked. If it is the right one, use the peg in tiny turns and pluck after each one.'};
 if(c<-100)return {state:'low',say:'Low. Use the peg',help:'Push the peg in and turn its top toward the scroll, about the width of a pencil line. Pluck again.'};
 return {state:'low',say:'A bit low',help:'Turn the fine tuner to the right (righty tighty).'};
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

var api={STRINGS:STRINGS,STRING_MM:STRING_MM,steady:steady,judge:judge,waver:waver,midiHz:midiHz,cents:cents,pitch:pitch,look:look,tuneAdvice:tuneAdvice,fingerMm:fingerMm,follower:follower,patience:patience,nextDifferent:nextDifferent,place:place};
if(typeof module!=='undefined')module.exports=api;else root.Hear=api;
})(this);
