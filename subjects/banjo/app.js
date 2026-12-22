(function(){
'use strict';
var tuneNotes={
  G3:{name:'G',string:3,fret:0,finger:'T'},
  A3:{name:'A',string:3,fret:2,finger:'T'},
  B3:{name:'B',string:2,fret:0,finger:'I'},
  C4:{name:'C',string:2,fret:1,finger:'I'},
  D4:{name:'D',string:1,fret:0,finger:'M'},
  E4:{name:'E',string:1,fret:2,finger:'M'}
};
var twinklePhrases=[
  {title:'Opening line', words:'Twinkle, twinkle, little star', notes:['G3','G3','D4','D4','E4','E4','D4']},
  {title:'Answer line', words:'How I wonder what you are', notes:['C4','C4','B3','B3','A3','A3','G3']},
  {title:'Middle line', words:'Up above the world so high', notes:['D4','D4','C4','C4','B3','B3','A3']}
];
var lessons=[
 {id:'pinch',title:'The first pinch',kind:'Pinching',time:'5 min',intro:'Make one clear, gentle sound with your thumb and middle finger.',diagram:'picking',pattern:['T','M'],strings:[3,1],caption:'T = thumb on string 3. M = middle finger on string 1. Pluck together.',steps:[['Get comfortable','Rest the banjo on your lap. Let your picking hand relax over the strings.'],['Find two strings','Place your thumb on string 3 and middle finger on string 1. Let both fingers touch lightly.'],['Play one pinch','Pluck both strings at the same time. Let the sound ring; there is no need to hurry.'],['Try four more','Play four slow pinches. Pause between each one and notice the sound.']]},
 {id:'alternating',title:'Thumb, index, middle',kind:'Rolls',time:'7 min',intro:'Meet the three picking fingers in a slow, friendly pattern.',diagram:'picking',pattern:['T','I','M'],strings:[3,2,1],caption:'Pick string 3 with thumb, 2 with index, then 1 with middle.',steps:[['Set your fingers','Rest thumb near string 3, index near string 2, and middle near string 1.'],['Play one round','Pick thumb, then index, then middle. Say the finger names quietly if it helps.'],['Let it breathe','Repeat slowly with a little space after each round.'],['Play for one minute','Stay at a pace where you can hear each note clearly.']]},
 {id:'open-g',title:'Your open G sound',kind:'Chords',time:'5 min',intro:'Hear the banjo ring without fretting any strings.',diagram:'chord',frets:[0,0,0,0,0],chord:'G',caption:'Open G: leave all five strings open. The short fifth string starts at the fifth fret.',steps:[['Check the tuning','This path uses standard five-string banjo tuning: g–D–G–B–D. Tune if needed.'],['Relax your fretting hand','Let your left hand rest without pressing a string.'],['Brush gently','Brush the long strings with your thumb, or pick them one by one.'],['Listen','Let the chord ring out. Notice which strings sound brightest.']]},
 {id:'forward-roll',title:'The forward roll',kind:'Rolls',time:'7 min',intro:'A flowing three-finger move that gives the banjo its familiar motion.',diagram:'picking',pattern:['T','I','M','T','I','M'],strings:[3,2,1,3,2,1],caption:'Follow T–I–M twice. Start slowly; smooth is enough.',steps:[['Find the strings','Thumb on 3, index on 2, middle on 1.'],['Pick three notes','Play T–I–M with a pause after middle.'],['Connect two rounds','Try T–I–M, T–I–M without speeding up.'],['Keep a gentle pulse','Play for one minute at a comfortable pace. Restart whenever you need.']]},
 {id:'c-chord',title:'A simple C chord',kind:'Chords',time:'7 min',intro:'Add your first fretted shape, one finger at a time.',diagram:'chord',frets:[0,2,0,1,2],chord:'C',caption:'C chord, strings 5 to 1: open, fret 2, open, fret 1, fret 2.',steps:[['Start with one finger','Put your index finger on string 2 at fret 1, close behind the fret wire.'],['Add the next note','Put your middle finger on string 4 at fret 2.'],['Complete the shape','Put your ring finger on string 1 at fret 2. String 3 stays open.'],['Pick slowly','Pick each string once. Adjust only the notes that buzz.']]},
 {id:'slide',title:'A gentle slide',kind:'Slides',time:'6 min',intro:'Carry a note from one fret to another without lifting your finger.',diagram:'fretmove',move:[2,4],caption:'On string 3, pick at fret 2 and slide to fret 4 while keeping light pressure.',steps:[['Place a finger','Press string 3 just behind fret 2.'],['Pick once','Pick string 3 with your thumb.'],['Move while it rings','Slide that finger to fret 4. Keep contact with the string.'],['Repeat slowly','Try three gentle slides, pausing after each one.']]},
 {id:'hammer',title:'First hammer-on',kind:'Hammer-ons',time:'6 min',intro:'Make a second note with your fretting hand.',diagram:'fretmove',move:[2,3],caption:'Pick string 2 at fret 2, then tap down at fret 3 without picking again.',steps:[['Hold the first note','Place a finger on string 2 at fret 2.'],['Pick it','Pick string 2 once and let it ring.'],['Tap the next fret','Bring another finger down firmly at fret 3 without a second pick.'],['Listen for two notes','Try three times. A quiet second note still counts.']]},
 {id:'pull',title:'First pull-off',kind:'Pull-offs',time:'6 min',intro:'Let your fretting hand create the next note as a finger comes away.',diagram:'fretmove',move:[3,2],caption:'Hold string 2 at frets 2 and 3. Pick once, then gently pull the fret-3 finger away.',steps:[['Place two fingers','Hold string 2 at frets 2 and 3 with separate fingers.'],['Pick the higher note','Pick string 2 once while both fingers are down.'],['Pull away gently','Lift the finger at fret 3 with a tiny sideways motion. Keep fret 2 held.'],['Repeat without rushing','Listen for two notes from one pick. Try three times.']]},
 {id:'backward-roll',title:'The backward roll',kind:'Rolls',time:'7 min',intro:'Turn the three-finger pattern around.',diagram:'picking',pattern:['M','I','T','M','I','T'],strings:[1,2,3,1,2,3],caption:'Follow M–I–T twice, from the high string back to the low one.',steps:[['Set your fingers','Middle on 1, index on 2, thumb on 3.'],['Play three notes','Pick M–I–T, then pause.'],['Repeat the shape','Play M–I–T twice without speeding up.'],['Listen for even notes','Keep it slow enough for each string to sound clear.']]},
 {id:'d7-chord',title:'A friendly D7 chord',kind:'Chords',time:'7 min',intro:'A two-finger chord that leads naturally back to G.',diagram:'chord',frets:[0,0,2,1,0],chord:'D7',caption:'D7: string 3 fret 2, string 2 fret 1; the others ring open.',steps:[['First finger','Press string 2 at fret 1 with your index finger.'],['Second finger','Press string 3 at fret 2 with your middle finger.'],['Check the strings','Pick strings 4, 3, 2, and 1 one at a time.'],['Move home','Play D7, then release your fingers for open G.']]},
 {id:'mixed-roll',title:'A mixed roll',kind:'Rolls',time:'8 min',intro:'A small variation that builds comfort with changing strings.',diagram:'picking',pattern:['T','I','M','T','M','I'],strings:[3,2,1,4,1,2],caption:'T–I–M–T–M–I. The second thumb note moves to string 4.',steps:[['Begin with familiar notes','Play thumb on 3, index on 2, middle on 1.'],['Move the thumb','Next, play thumb on string 4.'],['Finish the pattern','Play middle on 1 and index on 2.'],['Join the halves','Try the full pattern twice at an easy pace.']]},
 {id:'mini-phrase',title:'A tiny banjo phrase',kind:'Putting it together',time:'8 min',intro:'Use a roll, a slide, and an open chord in one little musical idea.',diagram:'picking',pattern:['T','I','M','T','I','M'],strings:[3,2,1,3,2,1],caption:'Start with a forward roll. Add a gentle 2-to-4 slide on string 3 when ready.',steps:[['Start with a roll','Play one slow forward roll: T–I–M twice.'],['Add a slide','On the first thumb note, try sliding string 3 from fret 2 to fret 4.'],['Let G ring','Release your fretting hand and brush the open strings.'],['Make it yours','Repeat the little phrase. Leave out the slide if it feels better today.']]},
 {
  id:'d7-to-g', title:'Keep the roll going from D7 to G', kind:'Putting it together', time:'7 min',
  intro:'Keep the same picking pattern while your fretting hand lets go of D7 and lands on open G.',
  diagram:'picking', pattern:['T','I','M','T','I','M'], strings:[3,2,1,3,2,1],
  caption:'Pick 3–2–1 over D7 on notes 1–3, then pick 3–2–1 with all strings open on notes 4–6. T = thumb, I = index, M = middle.',
  steps:[
   ['Pick three notes on D7','Put your index finger on string 2 at fret 1 and your middle finger on string 3 at fret 2. Pick strings 3, 2, and 1 with thumb, index, and middle. String 1 stays open.'],
   ['Land on one open G note','Play those three notes on D7, then lift both fretting fingers and pick open string 3 with your thumb. Take a pause if you need one. One clear open G note is a good stopping point for today.'],
   ['Add the last two notes','After your thumb lands on open string 3, pick open string 2 with index and open string 1 with middle. Let the last note ring.'],
   ['Try one change with an even count','Listen to the slower example. Count “1, 2, 3, 4, 5, 6” with one pick per count. Release the D7 shape between counts 3 and 4. A single clean pass at a comfortable speed is enough.']
  ]
 } ,
 {
  id:'twinkle-opening', title:'Play the opening line', kind:'Twinkle, Twinkle, Little Star', time:'7 min',
  intro:'Use your three picking fingers to play the first recognizable line of the tune.',
  phrases:[0],
  steps:[
   ['Find the first four notes','Play open string 3 twice with your thumb. Then play open string 1 twice with your middle finger. Hum “Twinkle, twinkle” as you pick. Those four notes are your first win.'],
   ['Add “little star”','Fret string 1 at fret 2 for two notes. Release it, pick the open string, and let it ring for two counts. Use your picking-hand middle finger throughout.'],
   ['Play the whole opening line','Start with the slower example. Play the seven notes in order, holding the last one for two counts. Mark this milestone when you can play the line at your own pace.']
  ]
 },
 {
  id:'twinkle-answer', title:'Answer the opening line', kind:'Twinkle, Twinkle, Little Star', time:'7 min',
  intro:'Practice releasing a fretted note, then join the answer to the opening line. The example plays both lines.',
  phrases:[0,1],
  steps:[
   ['Start on string 2','Use your picking-hand index finger for the first four notes. Play fret 1 twice, then lift your fretting finger and play the same string open twice.'],
   ['Let the line come home','Switch to string 3 and pick with your thumb. Play fret 2 twice, then release and play the open string. Let that last note ring for two counts.'],
   ['Play the first section','Play the opening line once, pause if you need to, then play this answer line. You can now play the whole “Twinkle, twinkle / How I wonder” section.']
  ]
 },
 {
  id:'twinkle-middle', title:'Play the middle section', kind:'Twinkle, Twinkle, Little Star', time:'7 min',
  intro:'Move from string 1 to strings 2 and 3, then repeat the same line.',
  phrases:[2,2],
  steps:[
   ['Walk down the strings','Pick open string 1 twice with your middle finger. Then pick string 2 at fret 1 twice with index.'],
   ['Finish the middle line','Release string 2 and play it open twice. Then play string 3 at fret 2 with your thumb and hold for two counts.'],
   ['Play that line twice','Hum “Up above the world so high,” then “Like a diamond in the sky.” Both lines use the same notes. Play them at a speed that lets you find each string comfortably.']
  ]
 },
 {
  id:'twinkle-full', title:'Play the whole tune', kind:'Twinkle, Twinkle, Little Star', time:'7 min',
  intro:'Hear the full one-note-at-a-time arrangement, then put the sections together when you’re ready.',
  phrases:[0,1,2,2,0,1],
  steps:[
   ['Hear where you’re headed','Listen to the complete tune. If you’re here for a first look, try any four notes you recognize. It’s fine if none feel familiar yet. You can start with the opening line whenever you’re ready.'],
   ['Join the first section to the middle','Play the opening and answer lines. Then go straight into the middle line twice. If a transition trips you up, practice the last note of one line and the first note of the next.'],
   ['Finish with what you already know','Repeat the opening and answer lines to finish. Play through once at a comfortable speed to earn the final milestone. When that feels easy, try the faster example.']
  ]
 }
];
var key='banjo-practice-path-v1';
var state;
try{state=JSON.parse(localStorage.getItem(key))||{}}catch(e){state={}}
state.completed=Array.isArray(state.completed)?state.completed:[];
state.sessions=Array.isArray(state.sessions)?state.sessions:[];
state.notes=Array.isArray(state.notes)?state.notes:[];
state.current=state.current||lessons[0].id;
state.step=Number.isInteger(state.step)?state.step:0;
state.activeSession=state.activeSession||null;
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}}
function el(id){return document.getElementById(id)}
function lesson(){return lessons.find(function(x){return x.id===state.current})||lessons[0]}
function nextLesson(){return lessons.find(function(x){return !state.completed.includes(x.id)})||lessons[lessons.length-1]}
function showView(view){if(view!=='guided')stopAudio(true);document.querySelectorAll('.view').forEach(function(n){n.classList.toggle('active',n.id==='view-'+view)});document.querySelectorAll('[data-view]').forEach(function(n){n.classList.toggle('active',n.dataset.view===view)});window.scrollTo(0,0)}
function start(id,countSession){stopAudio(true);state.current=id;state.step=0;if(countSession){var session={date:new Date().toISOString(),lesson:id,minutes:0};state.sessions.push(session);state.activeSession=state.sessions.length-1}save();render();showView('guided')}
function resume(){render();showView('guided')}
function markComplete(){var id=lesson().id;if(!state.completed.includes(id))state.completed.push(id);if(state.activeSession!==null&&state.sessions[state.activeSession]){state.activeSession=null}save();render();showView('progress');el('easyNote').focus()}
function nav(){document.querySelectorAll('[data-view]').forEach(function(n){n.addEventListener('click',function(){showView(n.dataset.view)})});document.querySelectorAll('[data-goto]').forEach(function(n){n.addEventListener('click',function(){showView(n.dataset.goto)})})}
function renderToday(){var l=nextLesson();el('todayLessonTitle').textContent=l.title;el('todayLessonDesc').textContent=l.intro;var i=lessons.indexOf(l),n=lessons[i+1];el('nextUp').textContent=n?n.title+' — '+n.intro:'You have explored the whole path. Revisit a favorite move.';el('todayPlan').innerHTML='<div class="plan-card"><span class="plan-number">1</span><h3>Settle in · 1 min</h3><p>Hold the banjo, relax your shoulders, and pick a few open strings.</p></div><div class="plan-card"><span class="plan-number">2</span><h3>'+escapeHtml(l.title)+' · 5 min</h3><p>Follow the small steps. Repeat one step if it needs more time.</p></div><div class="plan-card"><span class="plan-number">3</span><h3>Notice · 1 min</h3><p>Write down one easy thing and one thing to try again.</p></div>';el('resumeBtn').style.display=(state.step>0||state.current!==lessons[0].id)?'inline-block':'none'}
function renderTechniques(){el('techniqueList').innerHTML=lessons.map(function(l){return '<button class="tech-btn '+(lesson().id===l.id?'active':'')+'" data-tech="'+escapeHtml(l.id)+'"><span>'+escapeHtml(l.title)+'</span><small>'+escapeHtml(l.kind)+'</small></button>'}).join('');document.querySelectorAll('[data-tech]').forEach(function(n){n.addEventListener('click',function(){stopAudio(true);state.current=n.dataset.tech;state.step=0;save();render()})})}
function renderGuided(){var l=lesson();renderTechniques();el('lessonCategory').textContent=l.kind;el('lessonTitle').textContent=l.title;el('lessonIntro').textContent=l.intro;el('stepCount').textContent='Step '+(Math.min(state.step+1,l.steps.length))+' of '+l.steps.length;el('diagram').innerHTML=diagram(l);el('diagramCaption').textContent=l.phrases
  ? 'Each box shows the string and fret. Fret 0 means open. T = thumb, I = index, M = middle. Hold the last note of each line for two counts.'
  : l.caption;el('playExample').textContent=l.phrases?'Play at 72 BPM':'▶ Play example';el('playSlow').textContent=l.phrases?'Play at 46 BPM':'▶ Play slower';var step=l.steps[Math.min(state.step,l.steps.length-1)];el('stepLabel').textContent='STEP '+(Math.min(state.step+1,l.steps.length))+' / '+l.steps.length;el('stepTitle').textContent=step[0];el('stepBody').textContent=step[1];el('prevStep').disabled=state.step===0;el('nextStep').textContent=state.step===l.steps.length-1?'Finish steps':'Next step';el('lessonComplete').hidden=state.step<l.steps.length;el('nextStep').style.display=state.step>=l.steps.length?'none':'inline-block'}
function diagram(l){if(l.phrases)return tuneDiagram(l.phrases);if(l.diagram==='chord')return chordDiagram(l);if(l.diagram==='fretmove')return fretDiagram(l);return pickingDiagram(l)}
function tuneDiagram(phrases){
  return phrases.map(function(index,line){
    var phrase=twinklePhrases[index];
    var words=index===2&&phrases[line-1]===2?'Like a diamond in the sky':phrase.words;
    return '<div class="tune-line"><h3>'+words+'</h3><ol>'+phrase.notes.map(function(pitch,n){
      var note=tuneNotes[pitch];
      return '<li><strong>'+note.name+' · '+note.finger+'</strong><span>String '+note.string+'</span><span>Fret '+note.fret+(n===6?' · hold':'')+'</span></li>';
    }).join('')+'</ol></div>';
  }).join('');
}
function renderSongPath(){
  var stages=lessons.filter(function(l){return l.phrases});
  var count=stages.filter(function(l){return state.completed.includes(l.id)}).length;
  var next=stages.find(function(l){return !state.completed.includes(l.id)})||stages[stages.length-1];
  el('songTodayStatus').textContent=count+' of '+stages.length+' song milestones complete';
  el('songPathStatus').textContent=el('songTodayStatus').textContent;
  el('songTodayNext').textContent=count===stages.length?'Revisit the full tune':next.title;
  el('songTodayNext').dataset.song=next.id;
  el('songMilestones').innerHTML=stages.map(function(l){
    var done=state.completed.includes(l.id);
    return '<li><button type="button" class="secondary-btn" data-song="'+l.id+'">'+l.title+'</button><span>'+(done?'Complete':'To practice')+'</span></li>';
  }).join('');
}
function pickingDiagram(l){var labels=['5th','4th','3rd','2nd','1st'];var lines=labels.map(function(x,i){var y=35+i*28;return '<line x1="36" y1="'+y+'" x2="450" y2="'+y+'" stroke="#b9cdb9" stroke-width="2"/><text x="9" y="'+(y+5)+'" fill="#69816c" font-size="13">'+x+'</text>'}).join('');var spots=l.pattern.map(function(x,i){var cx=85+i*(330/(l.pattern.length-1||1)),cy=35+(5-l.strings[i])*28;return '<circle cx="'+cx+'" cy="'+cy+'" r="16" fill="#427856"/><text x="'+cx+'" y="'+(cy+5)+'" fill="white" text-anchor="middle" font-size="14" font-weight="700">'+x+'</text><text x="'+cx+'" y="181" fill="#67826d" text-anchor="middle" font-size="13">'+(i+1)+'</text>'}).join('');return '<svg viewBox="0 0 480 195" role="img" aria-label="Picking pattern on five strings"><text x="36" y="16" fill="#3f674d" font-size="13" font-weight="700">PICK IN THIS ORDER</text>'+lines+spots+'</svg>'}
function chordDiagram(l){var xs=[95,155,215,275,335], frets=[0,1,2,3,4];var strings=xs.map(function(x,i){return '<line x1="'+x+'" y1="45" x2="'+x+'" y2="198" stroke="#728c74" stroke-width="2"/><text x="'+x+'" y="225" text-anchor="middle" fill="#5c765f" font-size="13">'+(5-i)+'</text>'}).join('');var bars=frets.map(function(f,i){var y=45+i*38;return '<line x1="95" y1="'+y+'" x2="335" y2="'+y+'" stroke="#8ea98e" stroke-width="'+(i===0?5:2)+'"/>'}).join('');var dots=l.frets.map(function(f,i){var x=xs[i];return f===0?'<circle cx="'+x+'" cy="24" r="9" fill="none" stroke="#427856" stroke-width="2"/>':'<circle cx="'+x+'" cy="'+(45+(f-.5)*38)+'" r="13" fill="#427856"/><text x="'+x+'" y="'+(50+(f-.5)*38)+'" text-anchor="middle" fill="white" font-size="13">'+f+'</text>'}).join('');return '<svg viewBox="0 0 440 240" role="img" aria-label="'+escapeHtml(l.chord)+' chord diagram, strings five through one"><text x="22" y="125" fill="#3f674d" font-size="42" font-family="Georgia">'+escapeHtml(l.chord)+'</text>'+strings+bars+dots+'</svg>'}
function fretDiagram(l){var x1=165+(l.move[0]-1)*65,x2=165+(l.move[1]-1)*65;return '<svg viewBox="0 0 480 180" role="img" aria-label="Fretting move from fret '+l.move[0]+' to fret '+l.move[1]+'"><text x="20" y="42" fill="#607d65" font-size="14">String '+(l.kind==='Slides'?3:2)+'</text><line x1="92" y1="87" x2="449" y2="87" stroke="#7e9b80" stroke-width="3"/>'+[1,2,3,4].map(function(f){var x=165+(f-1)*65;return '<line x1="'+x+'" y1="58" x2="'+x+'" y2="119" stroke="#a4b8a4" stroke-width="3"/><text x="'+(x-32)+'" y="145" fill="#728874" font-size="13">'+f+'</text>'}).join('')+'<circle cx="'+(x1-30)+'" cy="87" r="17" fill="#427856"/><circle cx="'+(x2-30)+'" cy="87" r="17" fill="#d69c59"/><path d="M '+(x1-4)+' 85 L '+(x2-60)+' 85" stroke="#466f51" stroke-width="3" marker-end="url(#arrow)"/><defs><marker id="arrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="#466f51"/></marker></defs></svg>'}
function renderPath(){el('pathDone').textContent=state.completed.length;el('pathTotal').textContent=lessons.length;el('lessonPath').innerHTML=lessons.map(function(l,i){var done=state.completed.includes(l.id);return '<button class="path-item '+(done?'done':'')+'" data-lesson="'+l.id+'"><span class="path-index">'+(done?'✓':i+1)+'</span><span class="path-main"><strong>'+escapeHtml(l.title)+'</strong><small>'+escapeHtml(l.kind)+' · '+l.time+' · '+escapeHtml(l.intro)+'</small></span><span class="path-status">'+(done?'Completed':'Practice')+'</span></button>'}).join('');document.querySelectorAll('[data-lesson]').forEach(function(n){n.addEventListener('click',function(){start(n.dataset.lesson,false)})})}
function sessionSeconds(s){return typeof s.seconds==='number'?s.seconds:(s.minutes||0)*60}
function renderProgress(){el('sessionCount').textContent=state.sessions.length;el('minuteCount').textContent=Math.floor(state.sessions.reduce(function(n,s){return n+sessionSeconds(s)},0)/60);el('completedCount').textContent=state.completed.length;el('notesList').innerHTML=state.notes.length?state.notes.slice().reverse().slice(0,8).map(function(n){return '<div class="note-entry"><time>'+escapeHtml(new Date(n.date).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}))+'</time>'+(n.easy?'<p><strong>Easy:</strong> '+escapeHtml(n.easy)+'</p>':'')+(n.confusing?'<p><strong>Confusing:</strong> '+escapeHtml(n.confusing)+'</p>':'')+(n.repeat?'<p><strong>Repeat:</strong> '+escapeHtml(n.repeat)+'</p>':'')+'</div>'}).join(''):'<p class="empty-notes">Your notes will show up here after a practice session.</p>'}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

var audioContext=null, audioBuffers={}, activeNodes=[], audioTimer=null, playToken=0;
function cents(n){return Math.pow(2,n/1200)}
var sampleMap={D3:['s4-d3',cents(-24)],E3:['s4-e3',cents(-24)],G3:['s3-g3',cents(-35)],A3:['s3-a3',cents(-35)],B3:['s2-b3',cents(-30)],C4:['s2-c4',cents(-30)],Cs4:['s2-cs4',cents(-30)],D4s2:['s2-d4',cents(-30)],D4:['s1-d4',cents(-10)],E4:['s1-e4',cents(-10)],G4:['s5-g4',cents(-10)]};
function soundEvents(l){
  if(l.phrases){
    var beat=60/72;
    return l.phrases.flatMap(function(index,line){
      return twinklePhrases[index].notes.map(function(note,position){
        return {notes:[note],at:(line*8+position)*beat,duration:(position===6?2:1)*beat};
      });
    });
  }
  function roll(notes){return notes.concat(notes).map(function(n,i){return {notes:[n],at:i*.36,duration:1.1}})}
  switch(l.id){
    case 'pinch': return [0,.8,1.6,2.4].map(function(t){return {notes:['G3','D4'],at:t,duration:1.6}});
    case 'alternating': case 'forward-roll': return roll(['G3','B3','D4']);
    case 'open-g': return chordEvents(['G4','D3','G3','B3','D4']);
    case 'c-chord': return chordEvents(['G4','E3','G3','C4','E4']);
    case 'slide': return [{notes:['A3'],at:0,duration:1.5,bend:2},{notes:['A3'],at:1.7,duration:1.5,bend:2}];
    case 'hammer': return [{notes:['Cs4'],at:0,duration:1.4,bend:1},{notes:['Cs4'],at:1.7,duration:1.4,bend:1}];
    case 'pull': return [{notes:['D4s2'],at:0,duration:1.4,bend:-1},{notes:['D4s2'],at:1.7,duration:1.4,bend:-1}];
    case 'backward-roll': return roll(['D4','B3','G3']);
    case 'd7-chord': return chordEvents(['G4','D3','A3','C4','D4']);
    case 'mixed-roll': return ['G3','B3','D4','D3','D4','B3'].map(function(n,i){return {notes:[n],at:i*.36,duration:1.1}});
    case 'mini-phrase': return [{notes:['A3'],at:0,duration:1.4,bend:2},{notes:['B3'],at:.48,duration:1.1},{notes:['D4'],at:.96,duration:1.1},{notes:['G3'],at:1.44,duration:1.1},{notes:['B3'],at:1.92,duration:1.1},{notes:['D4'],at:2.4,duration:1.1}].concat(chordEvents(['G4','D3','G3','B3','D4'],3.2));
    case 'd7-to-g':
      return ['A3','C4','D4','G3','B3','D4'].map(function(note,index){
        return {notes:[note],at:index*.5,duration:index<2?(3-index)*.5:1.1};
      });
    default:return [];
  }
}
function chordEvents(notes,offset){return notes.map(function(n,i){return {notes:[n],at:(offset||0)+i*.085,duration:2.2}})}
function stopAudio(clearStatus){playToken++;if(audioTimer){clearTimeout(audioTimer);audioTimer=null}activeNodes.forEach(function(n){try{n.stop()}catch(e){}});activeNodes=[];el('stopExample').hidden=true;if(clearStatus)el('audioStatus').textContent=''}
async function loadSound(short){if(audioBuffers[short])return audioBuffers[short];var response=await fetch('audio/'+short+'.mp3');if(!response.ok)throw new Error('Sound unavailable');var bytes=await response.arrayBuffer();audioBuffers[short]=await audioContext.decodeAudioData(bytes);return audioBuffers[short]}
async function playSound(slow){stopAudio(false);var token=playToken;var l=lesson(),events=soundEvents(l);el('audioStatus').textContent='Getting the sound ready…';try{if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)();await audioContext.resume();var names=[];events.forEach(function(e){e.notes.forEach(function(n){var short=sampleMap[n][0];if(!names.includes(short))names.push(short)})});await Promise.all(names.map(loadSound));if(token!==playToken)return;var speed=slow?(l.phrases?72/46:1.55):1,start=audioContext.currentTime+.07,end=0;events.forEach(function(e){var at=e.at*speed,duration=e.duration*speed;end=Math.max(end,at+duration);e.notes.forEach(function(note){var mapped=sampleMap[note],source=audioContext.createBufferSource(),gain=audioContext.createGain(),when=start+at;source.buffer=audioBuffers[mapped[0]];source.playbackRate.setValueAtTime(mapped[1],when);if(e.bend){source.playbackRate.setValueAtTime(mapped[1],when+.25*speed);source.playbackRate.linearRampToValueAtTime(mapped[1]*Math.pow(2,e.bend/12),when+.52*speed)}gain.gain.setValueAtTime(0,when);gain.gain.linearRampToValueAtTime(.6,when+.016);gain.gain.setValueAtTime(.6,when+Math.max(.05,duration-.28));gain.gain.linearRampToValueAtTime(0,when+duration);source.connect(gain).connect(audioContext.destination);source.start(when);source.stop(when+duration+.04);activeNodes.push(source)})});el('audioStatus').textContent=slow?'Playing the slower example':'Playing the example';el('stopExample').hidden=false;audioTimer=setTimeout(function(){if(token===playToken){activeNodes=[];el('stopExample').hidden=true;el('audioStatus').textContent='Listen again, or try it yourself.'}},(end+.2)*1000)}catch(err){if(token===playToken){el('audioStatus').textContent='Could not play this sound. Please try again.';el('stopExample').hidden=true}}}

function render(){renderSongPath();renderToday();renderGuided();renderPath();renderProgress()}
document.addEventListener('click',function(event){
  var button=event.target.closest('button[data-song]');
  if(button)start(button.dataset.song,true);
});
el('playExample').addEventListener('click',function(){playSound(false)});el('playSlow').addEventListener('click',function(){playSound(true)});el('stopExample').addEventListener('click',function(){stopAudio(true)});nav();el('todayDate').textContent=new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});el('startToday').addEventListener('click',function(){start(nextLesson().id,true)});el('resumeBtn').addEventListener('click',resume);el('prevStep').addEventListener('click',function(){state.step=Math.max(0,state.step-1);save();renderGuided()});el('nextStep').addEventListener('click',function(){state.step=Math.min(lesson().steps.length,state.step+1);save();renderGuided()});el('markComplete').addEventListener('click',markComplete);el('repeatLesson').addEventListener('click',function(){state.step=0;save();renderGuided()});el('saveNotes').addEventListener('click',function(){var note={date:new Date().toISOString(),easy:el('easyNote').value.trim(),confusing:el('confusingNote').value.trim(),repeat:el('repeatNote').value.trim()};if(!note.easy&&!note.confusing&&!note.repeat){el('saveMessage').textContent='Write a little something first.';return}state.notes.push(note);save();['easyNote','confusingNote','repeatNote'].forEach(function(id){el(id).value=''});el('saveMessage').textContent='Saved on this device.';renderProgress()});render();

// Practice time: seconds on the Songs, Rolls or Skills screens with the page visible,
// while something is playing or listening, or within 5 minutes of the last tap.
var lastActive=Date.now(),lastCounted=0,tracked=null,pending=0,busyChecks=[]
function active(){lastActive=Date.now()}
;['pointerdown','keydown'].forEach(function(t){document.addEventListener(t,active,true)})
function practising(){return !document.hidden&&!document.querySelector('dialog[open]')&&!!document.querySelector('#view-songs.active,#view-rolls.active,#view-guided.active')}
setInterval(function(){
  if(!practising())return
  var now=Date.now(),busy=busyChecks.some(function(f){return f()})||!el('stopExample').hidden||el('rplay').textContent.indexOf('Stop')>-1
  if(busy&&now-lastActive<15*60000){}else if(now-lastActive>5*60000)return
  if(state.activeSession!==null&&state.sessions[state.activeSession])tracked=state.sessions[state.activeSession]
  else if(tracked&&now-lastCounted>15*60000)tracked=null
  lastCounted=now
  if(!tracked){
    if(++pending<20)return
    tracked={date:new Date(now).toISOString(),lesson:document.querySelector('.view.active').id.slice(5),minutes:0,seconds:pending-1}
    state.sessions.push(tracked);pending=0
  }
  tracked.seconds=sessionSeconds(tracked)+1;tracked.minutes=Math.floor(tracked.seconds/60)
  save();renderProgress()
},1000)
window.banjoApp={state:state,save:save,sampleMap:sampleMap,stopAudio:stopAudio,active:active,busy:function(f){busyChecks.push(f)},
  buffer:function(id){return audioBuffers[id]},
  audio:async function(){
    if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)()
    await audioContext.resume()
    await Promise.all([...new Set(Object.values(sampleMap).map(function(m){return m[0]}))].map(loadSound))
    return audioContext
  }}

;(()=>{
const rolls=[
 ['Alternating thumb','32514251','TITMTITM','Let your thumb bounce between strings 3 and 4.'],
 ['Forward','32152151','TIMTIMTM','Feel two groups of three, then a thumb and middle pair.'],
 ['Backward','12512312','MITMITMI','Lead with your middle finger on the first string.'],
 ['Forward–reverse','32151231','TIMTMITM','Reverse direction after the fifth string.'],
 ['Mixed','32141251','TIMTMITM','Move your thumb to the fourth string halfway through.'],
 ['Foggy Mountain','21215215','IMTMTIMT','Use index and then thumb for the two visits to string 2.'],
 ['Middle leading','13251325','MTITMTIT','Start each half with your middle finger.'],
 ['Index leading','21521315','IMTIMTMT','Start on the second string. Keep the last thumb light.']
]
const songs=[
 ['Open G loop',['GG']],
 ['D7 to G drill',['DD','GG']],
 ['Boil Them Cabbage Down',['GG','CC','GG','DD','GG','CC','GD','GG']],
 ['Twinkle, Twinkle, Little Star',['GG','CG','CG','DG','GC','GD','GC','GD','GG','CG','CG','DG']]
]
const chords={G:['','D4','B3','G3','D3','G4'],C:['','E4','C4','G3','E3','G4'],D:['','D4','C4','A3','D3','G4']}
const shape={G:'All strings open',C:'2nd string fret 1 (index) · 4th fret 2 (middle) · 1st fret 2 (ring)',D:'2nd string fret 1 (index) · 3rd fret 2 (middle)'}
const name=c=>c==='D'?'D7':c
const root=el('view-rolls')
const opts=a=>a.map(([v],i)=>'<option value="'+i+'">'+v+'</option>').join('')
root.innerHTML=`<div class="eyebrow">RIGHT HAND · OPEN G</div><h1>Practice <em>rolls.</em></h1>
<div class="rpair"><label>1 · Choose a roll<select id="rpick">${opts(rolls)}</select></label><label>2 · Play it over<select id="rsong">${opts(songs)}</select></label></div>
<div class="rboard">
<header><b id="rchord"></b><small id="rnext"></small></header>
<p id="rshape"></p>
<div class="rsteps"></div>
<small>Count · String number · Picking finger<br>T thumb &nbsp; I index &nbsp; M middle</small>
<div class="rbar"><button id="rplay">▶ Play</button><button id="rminus" aria-label="Slower">−</button><b id="rbpm"></b><button id="rplus" aria-label="Faster">+</button></div>
<label><input type="checkbox" id="rguide" checked> Hear the roll</label>
<div id="rmap"></div><small id="rinfo"></small></div>
<p id="rhint"></p><div class="rbar"><button class="secondary-btn" id="rmark">Save clean tempo</button><small id="rbest"></small></div>
<details><summary>Song lessons</summary>
<p>1. Play four clean loops on G. Switch to D7 and back without pausing. Keep the same roll.</p>
<button class="secondary-btn" id="rdrill">Try D7 → G</button>
<p>2. Play alternating thumb on Boil Them Cabbage Down. In bar 7, change to D7 on beat 3. Then turn off the roll and play against the chords alone.</p>
<button class="secondary-btn" id="rcabbage">Play the changes</button>
<p>3. On Twinkle, play a forward roll for the opening, forward–reverse for the middle, then return to forward. On the final G, pinch strings 1 and 5 together and let them ring instead of playing the last four notes.</p>
<button class="secondary-btn" id="rcombo">Load mixed arrangement</button> <button class="inline-link" id="rpinch">Learn the pinch</button>
<p>These are backup patterns. The chord track leaves room for you to sing or hum the melody. Each block is one bar. Two chords in a block get two beats each.</p></details>`
const pick=el('rpick'),song=el('rsong'),play=el('rplay'),steps=root.querySelector('.rsteps'),map=el('rmap')
let bpm=55,bar=0,combo=false,run=0,timer,playing=false,voices=new Set(),frames=[]
const bars=()=>songs[song.value][1]
const key=()=> 'banjo.clean.'+(combo?'combo':pick.value)+'.'+song.value
const pattern=b=>rolls[combo&&b>=4&&b<8?3:+pick.value]
function draw(b,k){
 bar=b
 const line=bars(),pair=line[b],c=pair[k<4?0:1],next=k<4?pair[1]:line[(b+1)%line.length][0],r=pattern(b)
 el('rchord').textContent=name(c)+' · Bar '+(b+1)+'/'+line.length
 el('rnext').textContent='Next half · '+name(next)
 el('rshape').textContent=shape[c]
 steps.innerHTML=[...r[1]].map((s,j)=>'<div class="'+(k===j?'now':'')+'">'+(j%2?'&':1+j/2)+'<b>'+(combo&&b===11&&j>=4?(j===4?'1+5':'–'):s)+'</b><span>'+(combo&&b===11&&j>=4?(j===4?'M+T':'·'):r[2][j])+'</span></div>').join('')
 Array.from(map.children).forEach((v,j)=>v.classList.toggle('now',j===b))
 el('rhint').textContent=combo?'Mixed arrangement · '+(b===11?'Pinch on beat 3 and let it ring.':r[0]+' · '+r[3]):r[3]
}
function status(){
 el('rbpm').textContent=bpm+' BPM'
 const best=localStorage.getItem(key())
 el('rbest').textContent=best?'Best clean tempo · '+best+' BPM':'Save after four steady repeats.'
}
function refresh(){
 bar=0;stop();status()
 map.innerHTML=bars().length===1?'':bars().map((p,i)=>'<button>'+ (i+1)+' · '+name(p[0])+(p[1]===p[0]?'':' / '+name(p[1]))+'</button>').join('')
 el('rinfo').textContent=bars().length===1?'One bar repeats · Four clicks to start':'Tap a bar to start there · Chords repeat'
 draw(0,-1)
}
function stop(){
 run++;playing=false;clearInterval(timer);frames.forEach(clearTimeout);frames=[]
 voices.forEach(n=>{try{n.stop()}catch{}});voices.clear()
 play.textContent='▶ Play';draw(bar,-1)
}
function sound(note,at,len,volume){
 const a=audioContext,g=a.createGain(),n=note?a.createBufferSource():a.createOscillator()
 if(note){let [id,rate]=sampleMap[note];n.buffer=audioBuffers[id];n.playbackRate.value=rate}
 else n.frequency.value=880
 n.connect(g);g.connect(a.destination);g.gain.setValueAtTime(volume,at);g.gain.exponentialRampToValueAtTime(.0001,at+len)
 voices.add(n);n.onended=()=>voices.delete(n);n.start(at);n.stop(at+len)
}
async function begin(){
 stopAudio(true);const token=++run;playing=true;play.textContent='Loading…'
 try{
 if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)()
 await audioContext.resume()
 await Promise.all([...new Set(Object.values(chords).flat().filter(Boolean).map(n=>sampleMap[n][0]))].map(loadSound))
 if(token!==run)return
 let at=audioContext.currentTime+.08,pos=bar*8,count=4
 play.textContent='■ Stop'
 function tick(){
 const now=audioContext.currentTime
 if(at<now-.1)at=now+.05
 if(at>now+.12)return
 const step=30/bpm
 if(count){sound(null,at,.09,.18);el('rnext').textContent='Count in · '+count--;at+=2*step;return}
 const b=Math.floor(pos/8),k=pos%8,notes=chords[bars()[b][k<4?0:1]]
 if(k%4===0)for(let s=1;s<=4;s++)sound(notes[s],at+.009*(4-s),step*5,.15)
 if(el('rguide').checked){
 if(combo&&b===11&&k>=4){if(k===4)for(let s of [1,5])sound(notes[s],at,step*5,.54)}
 else sound(notes[pattern(b)[1][k]],at,step*3,.6)
 }
 const frame=setTimeout(()=>{frames=frames.filter(f=>f!==frame);if(token===run)draw(b,k)},Math.max(0,1000*(at-now)));frames.push(frame)
 pos=(pos+1)%(bars().length*8);at+=step
 }
 timer=setInterval(tick,22);tick()
 }catch(e){if(token===run){stop();el('rinfo').textContent='Audio could not load. Check your connection and tap Play again.'}}
}
play.onclick=()=>playing?stop():begin()
map.onclick=e=>{if(e.target.tagName==='BUTTON'){const resume=playing;stop();draw([...map.children].indexOf(e.target),-1);if(resume)begin()}}
pick.onchange=song.onchange=()=>{combo=false;refresh()}
el('rminus').onclick=()=>{bpm=Math.max(30,bpm-5);status()}
el('rplus').onclick=()=>{bpm=Math.min(160,bpm+5);status()}
el('rmark').onclick=()=>{localStorage.setItem(key(),Math.max(bpm,+localStorage.getItem(key())));status()}
el('rdrill').onclick=()=>{song.value=1;song.onchange();window.scrollTo(0,0)}
el('rcabbage').onclick=()=>{pick.value=0;song.value=2;song.onchange();window.scrollTo(0,0)}
el('rcombo').onclick=()=>{combo=true;pick.value=1;song.value=3;el('rguide').checked=true;refresh();window.scrollTo(0,0)}
el('rpinch').onclick=()=>{stop();start('pinch',true)}
document.addEventListener('click',e=>{if(playing&&e.target.closest('[data-view],[data-goto],.tuneOpen,.brand'))stop()},true)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
refresh()
})()

})();
