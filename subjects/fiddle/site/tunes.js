// Warm-ups and old public-domain tunes in simple first-position versions.
(function(root){
'use strict';
var NAMES=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
var LETTER={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function midi(n){var m=/^([A-G])(s?)(\d)$/.exec(n);if(!m)throw new Error('bad note '+n);return LETTER[m[1]]+(m[2]?1:0)+12*(+m[3]+1)}
function name(m){return NAMES[m%12]}
// Semitones above the open string -> finger. Low and high second finger are both finger 2.
var FINGER={0:[0,'open'],2:[1,''],3:[2,'low'],4:[2,'high'],5:[3,''],7:[4,'']};
var OPEN=[55,62,69,76];
// Uses the open string, not the fourth finger, which is how beginners start.
function where(m){
 for(var s=3;s>=0;s--)if(m>=OPEN[s]&&FINGER[m-OPEN[s]])return {string:s,finger:FINGER[m-OPEN[s]][0],kind:FINGER[m-OPEN[s]][1],up:m-OPEN[s]};
 throw new Error('not in first position: '+m);
}
// "Note/beats", "Note+Note" for two strings together, r = rest. One chunk per bar.
// Chords: one per bar, or two split at the middle. `key` picks the open string that drones along.
var tunes=[
 {id:'open-walk',warm:true,key:'D',title:'Open string walk',about:'Four slow bows on each string.',bpm:60,meter:4,chords:'D D A A A A G D',
  melody:'D4 D4 D4 D4 | D4/4 | A4 A4 A4 A4 | A4/4 | E5 E5 E5 E5 | E5/2 A4/2 | G3 G3 G3 G3 | D4/4'},
 {id:'shuffle-open',warm:true,key:'D',title:'Shuffle on open strings',about:'Long, short-short. The heartbeat of fiddling.',bpm:66,meter:4,chords:'D D A A A D G D',
  melody:'D4 D4/.5 D4/.5 D4 D4/.5 D4/.5 | D4 D4/.5 D4/.5 D4 D4/.5 D4/.5 | A4 A4/.5 A4/.5 A4 A4/.5 A4/.5 | A4 A4/.5 A4/.5 A4 A4/.5 A4/.5 | E5 E5/.5 E5/.5 A4 A4/.5 A4/.5 | D4 D4/.5 D4/.5 D4 D4/.5 D4/.5 | G3 G3/.5 G3/.5 G3 G3/.5 G3/.5 | D4 D4/.5 D4/.5 D4/2'},
 {id:'open-jam',warm:true,key:'D',title:'Open string jam',about:'No fingers needed. Four “potatoes” to start, then off you go.',bpm:80,meter:4,chords:'D D D A G D A D',
  melody:'D4 D4/.5 D4/.5 D4 D4/.5 D4/.5 | D4 D4/.5 D4/.5 D4 D4/.5 D4/.5 | D4 D4 A4/2 | A4 A4 E5/2 | G3 G3 G3/2 | D4 D4/.5 D4/.5 A4/2 | E5 E5 A4 A4 | D4 D4/.5 D4/.5 D4/2'},
 {id:'one-finger',warm:true,key:'D',title:'First finger walk',about:'Open, one, open, one.',bpm:60,meter:4,chords:'D D D D A A A D',
  melody:'D4 D4 E4 E4 | D4/4 | D4 E4 D4 E4 | D4/4 | A4 A4 B4 B4 | A4/4 | A4 B4 A4 B4 | A4/4'},
 {id:'ring-test',warm:true,key:'G',title:'Ring test',about:'Third finger against the open string below it.',bpm:60,meter:4,chords:'G G G G D D D D',
  melody:'G3/2 G4/2 | G3/2 G4/2 | D4 E4 G4/2 | G4/4 | D4/2 D5/2 | D4/2 D5/2 | A4 B4 D5/2 | D5/4'},
 {id:'two-three',warm:true,key:'D',title:'Two and three, side by side',about:'The close pair.',bpm:60,meter:4,chords:'D D D D A A D A',
  melody:'D4 E4 Fs4/2 | Fs4 G4 Fs4/2 | G4 Fs4 E4 D4 | D4/4 | A4 B4 Cs5/2 | Cs5 D5 Cs5/2 | D5 Cs5 B4 A4 | A4/4'},
 {id:'d-scale',warm:true,key:'D',title:'D major scale',about:'Eight notes up, eight notes down. Most D tunes are made of these.',bpm:60,meter:4,chords:'D D D D D D A D',
  melody:'D4 E4 Fs4 G4 | A4 B4 Cs5 D5 | D5/4 | D5 Cs5 B4 A4 | G4 Fs4 E4 D4 | D4/4 | A4 E4 A4 E4 | D4/4'},
 {id:'two-strings',warm:true,key:'D',title:'Two strings at once',about:'Pairs of open strings, ringing together.',bpm:60,meter:4,chords:'D D A A G G D D',
  melody:'D4+A4/2 D4+A4/2 | D4+A4/4 | A4+E5/2 A4+E5/2 | A4+E5/4 | G3+D4/2 G3+D4/2 | G3+D4/4 | D4+A4 D4+A4/.5 D4+A4/.5 D4+A4 D4+A4/.5 D4+A4/.5 | D4+A4/4'},
 {id:'low-two',warm:true,key:'G',title:'Low two, high two',about:'The same finger in two places.',bpm:56,meter:4,chords:'G G G D G G C G',
  melody:'A4 B4 C5/2 | C5 B4 A4/2 | G4 A4 B4 C5 | D5/4 | D5 C5 B4 A4 | B4/2 G4/2 | C5 C5 B4 A4 | G4/4'},

 {id:'cabbage',key:'D',title:"Boil ’Em Cabbage Down",about:'Four notes, all on one string. The first tune most fiddlers learn.',who:'Traditional American',bpm:76,meter:4,chords:'D G D A D G D/A D',
  melody:'Fs4 Fs4 Fs4 Fs4 | G4 G4 G4 G4 | Fs4 Fs4 Fs4 Fs4 | E4 E4 E4/2 | Fs4 Fs4 Fs4 Fs4 | G4 G4 G4 G4 | Fs4 Fs4 E4 E4 | D4/4'},
 {id:'liza',key:'D',title:"Li’l Liza Jane",about:'Cheerful, with long notes you can really bow.',who:'Traditional American, in print by 1916',bpm:80,meter:4,chords:'D D D A D D D/A D D G/D D A D G/D D/A D',
  melody:'Fs4 Fs4/.5 Fs4/.5 E4 D4 | Fs4 A4 A4/2 | B4 A4/2 Fs4 | A4/4 | Fs4 Fs4 E4/.5 E4/.5 D4 | Fs4 A4 A4/2 | Fs4 Fs4/2 E4 | D4/4 | D5/3 A4 | B4/2 A4/2 | B4 A4/2 Fs4 | A4/4 | D5/3 A4 | B4/2 A4/2 | Fs4 Fs4/2 E4 | D4/4'},
 {id:'buffalo',key:'D',title:'Buffalo Gals',about:'Two short parts. The second one starts high.',who:'Traditional American, in print by 1844',bpm:80,meter:4,chords:'D D A D D D A D D D A D D D A D',
  melody:'D4 D4 Fs4 A4/.5 A4/.5 | B4 A4/.5 A4/.5 Fs4/2 | A4 G4/.5 G4/.5 E4 A4 | B4 A4/.5 A4/.5 Fs4/2 | D4 D4 Fs4 A4/.5 A4/.5 | B4 A4/.5 A4/.5 Fs4/2 | A4 A4/.5 A4/.5 G4/.5 Fs4/.5 E4 | D4/4 | D5 Cs5 B4 A4 | B4 A4/.5 A4/.5 Fs4/2 | A4 G4/.5 G4/.5 E4 A4 | B4 A4/.5 A4/.5 Fs4/2 | D5 Cs5 B4 A4 | B4 A4/.5 A4/.5 Fs4/2 | A4 A4/.5 A4/.5 G4/.5 Fs4/.5 E4 | D4/4'},
 {id:'saints',key:'D',title:'When the Saints Go Marching In',about:'Long notes give you time to find the next one.',who:'Traditional American spiritual',bpm:92,meter:4,chords:'D D D D D D D A A D D G D D D/A D',
  melody:'r D4 Fs4 G4 | A4/4 | r D4 Fs4 G4 | A4/4 | r D4 Fs4 G4 | A4/2 Fs4/2 | D4/2 Fs4/2 | E4/4 | r Fs4 Fs4 E4 | D4/3 D4 | Fs4/2 A4 A4 | G4/4 | r/2 Fs4 G4 | A4/2 Fs4/2 | D4/2 E4/2 | D4/4'},
 {id:'angeline',key:'D',title:'Angeline the Baker',about:'Only five different notes, so it is hard to sound wrong. A jam session favorite.',who:'From a Stephen Foster song, 1850',bpm:80,meter:4,pickup:true,chords:'D D D D G D D G A D D D G D D D/G A',
  melody:'r/3 D5/.5 B4/.5 | A4 B4 D5/1.5 A4/.5 | B4 D5/2 D5/.5 B4/.5 | A4 B4 D5/.5 B4/.5 A4 | B4/3 D5/.5 B4/.5 | A4 B4 D5/1.5 E5/.5 | Fs5 E5 D5/1.5 E5/.5 | Fs5 E5 D5 B4 | A4/1.5 B4/.5 A4 Fs5 | A5 Fs5 E5 D5/.5 E5/.5 | Fs5 E5 D5 Fs5 | A5 Fs5 E5 D5 | B4/1.5 B4/.5 B4 Fs5 | A5 Fs5 E5 D5/.5 E5/.5 | Fs5 E5 D5 D5/.5 E5/.5 | Fs5 E5 D5 B4 | A4/1.5 B4/.5 A4/2'},
 {id:'grace',key:'G',title:'Amazing Grace',about:'Slow and singing, in groups of three. No second finger at all.',who:'Tune: New Britain, early 1800s',bpm:66,meter:3,pickup:true,chords:'G G G C G G G D D G G C G G D G',
  melody:'r/2 D4 | G4/2 B4/.5 G4/.5 | B4/2 A4 | G4/2 E4 | D4/2 D4 | G4/2 B4/.5 G4/.5 | B4/2 A4 | D5/3 | r/2 B4 | D5/1.5 B4/.5 D5/.5 B4/.5 | G4/2 D4 | E4/1.5 G4/.5 G4/.5 E4/.5 | D4/2 D4 | G4/2 B4/.5 G4/.5 | B4/2 A4 | G4/3'},
 {id:'susanna',key:'G',banjo:true,title:'Oh! Susanna',about:'No second finger. In the key your banjo plays it in.',who:'Stephen Foster, 1848',bpm:80,meter:4,pickup:true,chords:'G G G G D G G G/D G',
  melody:'r/3 G4/.5 A4/.5 | B4 D5 D5/1.5 E5/.5 | D5 B4 G4/1.5 A4/.5 | B4 B4 A4 G4 | A4/3 G4/.5 A4/.5 | B4 D5 D5/1.5 E5/.5 | D5 B4 G4/1.5 A4/.5 | B4 B4 A4 A4 | G4/4'},
 {id:'cripple',key:'G',banjo:true,title:'Cripple Creek',about:'The banjo course version, so the two fit together. Fiddlers often play it in A.',who:'Traditional American',bpm:76,meter:4,chords:'G C/G G D/G G C/G G D/G',
  melody:'B4 D5 D5 D5 | E5 E5 D5/2 | B4 D5 B4 G4 | A4 B4/.5 A4/.5 G4/2 | G4 B4/.5 B4/.5 B4 B4 | B4/.5 A4/.5 G4/.5 A4/.5 B4/2 | G4 B4/.5 B4/.5 B4 B4 | A4/.5 B4/.5 A4/.5 G4/.5 G4/2'},
 {id:'skip',key:'G',banjo:true,title:'Skip to My Lou',about:'Low two on one string, high two on the other.',who:'Traditional American',bpm:76,meter:4,chords:'G D G D/G',
  melody:'B4 G4 B4/.5 B4/.5 D5 | A4 Fs4 A4/.5 A4/.5 C5 | B4 G4 B4/.5 B4/.5 D5 | A4/.5 B4/.5 C5/.5 A4/.5 G4 G4'},
 {id:'cabbage-g',key:'G',banjo:true,title:"Boil ’Em Cabbage Down, in G",about:'The tune you know, in the banjo course key.',who:'Traditional American',bpm:80,meter:4,chords:'G C G D G C G/D G',
  melody:'B4 B4 B4 B4 | C5 C5 C5 C5 | B4 B4 B4 B4 | A4 A4 A4/2 | B4 B4 B4 B4 | C5 C5 C5 C5 | B4 B4 A4 A4 | G4/4'},
 {id:'shady',key:'A',sig:1,title:'Shady Grove',about:'Dark and lonesome. Lovely slow, exciting fast.',who:'Traditional Appalachian',bpm:80,meter:4,chords:'Am G G Am C G G Am',
  melody:'A4/1.5 A4/.5 A4/2 | B4 A4 G4/2 | G4/1.5 G4/.5 B4 D5 | E5/4 | G5 G5 G5 E5 | D5 B4 G4/2 | G4/1.5 G4/.5 B4 G4 | A4/4'},
 {id:'joe',key:'A',sig:2,title:'Old Joe Clark',about:'In A, the home key of old-time fiddling. Every jam knows it.',who:'Traditional Appalachian',bpm:80,meter:4,chords:'A A A E A A A/E A A A A G A A A/E A',
  melody:'E5/2 E5/1.5 Fs5/.5 | G5 Fs5 E5/1.5 D5/.5 | E5 Fs5 G5 Fs5 | E5/4 | E5/2 E5/1.5 Fs5/.5 | G5 Fs5 E5/1.5 Cs5/.5 | A4 Cs5 B4 E4 | A4/4 | A4 A4 Cs5 D5 | E5 D5 Cs5/2 | A4 B4 Cs5 A4 | G4/4 | A4 A4 Cs5 D5 | E5 D5 Cs5/2 | A4 Cs5 B4 E4 | A4/4'},
 {id:'soldier',key:'D',title:'Soldier’s Joy',about:'The goal tune. Quick notes and string changes. Months of fun.',who:'Traditional Scottish and American, 1700s',bpm:52,meter:4,pickup:true,chords:'D D D D A D D A D D A D A D A A D',
  melody:'r/3 Fs4/.5 G4/.5 | A4/.5 Fs4/.5 D4/.5 Fs4/.5 A4/.5 Fs4/.5 D4/.5 Fs4/.5 | A4 D5 D5 Cs5/.5 B4/.5 | A4/.5 Fs4/.5 D4/.5 Fs4/.5 A4/.5 Fs4/.5 D4/.5 Fs4/.5 | G4 E4 E4 Fs4/.5 G4/.5 | A4/.5 Fs4/.5 D4/.5 Fs4/.5 A4/.5 Fs4/.5 D4/.5 Fs4/.5 | A4 D5 D5 E5 | Fs5/.5 A5/.5 Fs5/.5 D5/.5 E5/.5 G5/.5 E5/.5 Cs5/.5 | D5 D5 D5 D5/.5 E5/.5 | Fs5 Fs5/.5 D5/.5 Fs5/.5 A5/.5 G5/.5 Fs5/.5 | E5 E5/.5 Cs5/.5 E5/.5 G5/.5 Fs5/.5 E5/.5 | Fs5 Fs5/.5 D5/.5 Fs5/.5 A5/.5 G5/.5 Fs5/.5 | E5/.5 D5/.5 Cs5/.5 B4/.5 A4 D5/.5 E5/.5 | Fs5/.5 D5/.5 Fs5/.5 D5/.5 Fs5/.5 A5/.5 G5/.5 Fs5/.5 | E5/.5 Cs5/.5 E5/.5 Cs5/.5 E5/.5 G5/.5 Fs5/.5 E5/.5 | Fs5/.5 A5/.5 Fs5/.5 D5/.5 E5/.5 G5/.5 E5/.5 Cs5/.5 | D5 D5 D5/2'}
];
// Backing chords, kept low so they sit under the violin.
var CHORDS={D:['D3','Fs3','A3'],A:['A2','Cs4','E3'],G:['G2','B3','D3'],C:['C3','E3','G3'],E:['E3','Gs3','B3'],Am:['A2','C4','E3']};
// The open string that hums along in the drone version: by key, then by the string the tune is on.
var DRONE={D:[62,69,62,69],G:[62,55,62,null],A:[null,69,76,69]};

function parse(t,style){
 var bars=t.melody.split('|').map(function(b){
  return b.trim().split(/\s+/).map(function(x){var p=x.split('/'),q=p[0].split('+');return {note:q[0]==='r'?null:q[0],also:q[1]?midi(q[1]):null,beats:p[1]?+p[1]:1}});
 });
 var chords=t.chords.split(' ').map(function(c){var p=c.split('/');return [p[0],p[1]||p[0]]});
 var notes=[],up=!!t.pickup;
 function add(b,at,beats,n,repeat){
  var m=midi(n.note),w=where(m),d=n.also;
  if(style==='drone'&&!d){d=DRONE[t.key][w.string];if(d===m)d=null}
  notes.push({bar:b,at:at,beats:beats,midi:m,also:d,name:name(m),letter:n.note[0],octave:+n.note.slice(-1),string:w.string,finger:w.finger,kind:w.kind,up:up,repeat:!!repeat});up=!up;
 }
 bars.forEach(function(bar,b){
  var at=0;
  bar.forEach(function(n){
   if(n.note){
    // Shuffle: on beats 2 and 4, a note that fills the beat becomes two quick ones. Long notes get the same treatment.
    if(style==='shuffle'&&t.meter===4&&n.beats>=1&&n.beats===Math.floor(n.beats)&&at===Math.floor(at)){
     for(var k=0;k<n.beats;k++){
      if((at+k)%2===1){add(b,b*4+at+k,.5,n,k>0);add(b,b*4+at+k+.5,.5,n,true)}
      else add(b,b*4+at+k,1,n,k>0);
     }
    }else add(b,b*t.meter+at,n.beats,n);
   }
   at+=n.beats;
  });
 });
 return {bars:bars,chords:chords,notes:notes,beats:bars.length*t.meter,doubles:notes.some(function(n){return n.also})};
}
var api={tunes:tunes,parse:parse,midi:midi,name:name,where:where,CHORDS:CHORDS,DRONE:DRONE,OPEN:OPEN};
if(typeof module!=='undefined')module.exports=api;else root.Tunes=api;
})(this);
