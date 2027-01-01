// The lessons, in order. One idea each: why it matters, a picture, a few steps, one thing to practice,
// the usual mistakes and how to tell you can move on.
(function(root){
'use strict';
var stages=[
 {id:'set',name:'Get set',note:'Nothing sounds good until these feel easy.'},
 {id:'open',name:'The bow',note:'The bow makes the sound and the groove, so it comes first.'},
 {id:'fingers',name:'Fingers, by ear',note:'No frets. Your ear decides where each finger goes.'},
 {id:'tunes',name:'Your first fiddle tunes',note:'Old folk tunes on two strings.'},
 {id:'style',name:'Sound like a fiddler',note:'The shuffle, drones, and a jam session favorite.'},
 {id:'more',name:'More keys, more tunes',note:'The tunes people play together, and how to join them.'}
];
var lessons=[
{id:'case',stage:'set',title:'Check your fiddle and case',mins:8,pic:'parts',
 idea:'Find out what you have and whether it is ready to play. A fiddle and a violin are the same instrument. What changes is the music you play on it.',
 steps:[
  ['Lay it on its back','Put the violin on a bed or in its open case, strings facing up. Tap a name on the picture, then find that part on yours.'],
  ['Look at the bridge','The bridge is the thin wooden piece that holds the strings up. Nothing but string pressure holds it there. It should stand straight up, with both feet flat on the wood. If it leans or has fallen, don’t tighten anything. Take it to a violin shop.'],
  ['Count strings and fine tuners','You need four strings. Fine tuners are the small screws on the tailpiece. Some violins have four, some only one on the thinnest string. Both are normal.'],
  ['Check the case','You need a bow and rosin. Rosin is the hard, sticky block you rub on the bow hair so it grips the string. A shoulder rest is a padded bar that clips to the back. It isn’t required, but it makes holding the violin much easier.'],
  ['Check the size','Hold the violin out to your left, as if to play. If your left hand can curl around the scroll with your elbow still bent, the size is fine. Nearly all adults use a full size, called 4/4. Look for a label inside, through the left f-hole.']
 ],
 task:'Point to the scroll, pegs, fingerboard, bridge, f-holes, tailpiece and chin rest on your own violin, and say each name out loud.',
 mistakes:[['Touching the bow hair','Skin oil stops it gripping. Hold the bow by the stick or the frog, the block at the bottom.'],['Leaving the violin near heat or in a car','Heat and dry air can open the seams and crack the wood.']],
 ready:'You can name the parts, and the bridge is standing straight.'},
{id:'tune',stage:'set',title:'Tune it without fear',mins:10,pic:'pegs',go:['tuner','Open the tuner'],
 idea:'The four strings are G, D, A and E, from thickest to thinnest. Each one is made higher by tightening it and lower by loosening it. Strings snap when they are made too high, so you creep up from below, trust your ear, and stop the moment you reach the note.',
 steps:[
  ['Know the two controls','Pegs, up by the scroll, make big changes. Fine tuners, down on the tailpiece, make tiny ones. If a string is only a little off, touch only the fine tuner.'],
  ['Start with A','Sit down with the violin upright on your lap, strings facing you. Open the tuner and choose A. Rest a finger lightly across the other strings so only the A rings, then pluck it with your thumb. Two strings ringing at once can confuse a tuner.'],
  ['Listen before you tighten','Press Hear this note, then pluck your string. If yours is already as high, or higher, don’t tighten, whatever the screen says. Your ear has the last word.'],
  ['If it is clearly lower, use the peg','Turn the peg a tiny bit: about the width of a pencil line. Pluck again after every turn, and check that the note went up. If it didn’t, stop. Turn its top edge toward the scroll to go higher, toward the body to go lower. Push the peg inward as you turn, like a cork, or it will slip back.'],
  ['If it is close, use the fine tuner','Turn it right to go higher, left to go lower. Some violins have one only on the E string. For the others, turn the peg just a hair.'],
  ['Then D, G and E','Do E last. It is the thinnest and the easiest to snap. Keep your face back from the strings while you tighten. Then go around all four once more, because changing one nudges the others.']
 ],
 task:'Tune all four strings with the tuner. Do this at the start of every practice.',
 mistakes:[['Tightening the wrong string','Look at which peg the string is wound on, and pluck after every small turn. If the sound isn’t rising, stop.'],['The string snaps anyway','Old strings can break even when you tune them carefully. Keep your face back, leave the other three on, because they hold the bridge up, and put on a new string made for your violin’s size. A new string starts floppy, so bring it up slowly by ear first. It will slip flat for a few days while it stretches, which is normal.'],['Loosening all four strings at once','The strings hold the bridge up. Work on one at a time.'],['A fine tuner screwed all the way in','Unscrew it most of the way, then bring the string back up with the peg.']],
 ready:'All four strings show green.'},
{id:'hold',stage:'set',title:'Hold the fiddle',mins:8,pic:'hold',
 idea:'The violin rests on your collarbone and is steadied by the weight of your head. Your left hand should be free to move, not busy holding it up.',
 steps:[
  ['Stand or sit tall','Feet apart, shoulders loose. If you sit, use the front half of a firm chair.'],
  ['Put it on your collarbone','Clip the shoulder rest on first, if you have one. Set the bottom edge of the violin on your left collarbone, pointing a little to your left.'],
  ['Lower your head','Turn your head slightly left and let the side of your jaw rest on the chin rest. Let your head be heavy. Don’t clamp down.'],
  ['Check the line','Your nose, the strings and the scroll should point roughly the same way. Keep the violin close to level with the floor. You will see old-time fiddlers hold it lower, on the chest. Learn this way first, because it frees your left hand.'],
  ['Let go for two seconds','Keep your right hand under the violin for safety. Take your left hand away for two seconds, then bring it back.']
 ],
 task:'Bring the violin up, breathe out, hold for 10 seconds, and put it down. Do that five times.',
 mistakes:[['Left shoulder creeping up to your ear','Put the violin down, drop both shoulders, and start again. If it keeps happening, the shoulder rest is probably too low.'],['Scroll drooping toward the floor','The bow will slide away from the bridge. Lift the scroll until the strings are nearly level.'],['Pain in the neck or jaw','Stop. A little strangeness is normal. Pain means something needs adjusting.']],
 ready:'You can hold it for 10 seconds with your shoulders down.'},
{id:'pluck',stage:'set',title:'Pluck the four strings',mins:6,pic:'board-open',play:'open-walk',
 idea:'Plucking lets you learn the strings before the bow gets involved. Players call it pizzicato.',
 steps:[
  ['Hold it like a guitar, or on your shoulder','Either is fine today.'],
  ['Plant your thumb','Rest your right thumb on the corner of the fingerboard. Pluck with the pad of your first finger, over the fingerboard, not near the bridge.'],
  ['Say the names','Pluck from thickest to thinnest and say G, D, A, E. Good Dogs Always Eat is a silly way to remember them.'],
  ['Play four of each','Pluck each string four times, slowly and evenly. Let each one ring.']
 ],
 task:'Press Play and pluck along with Open string walk, twice.',
 mistakes:[['A thin, clicky sound','Pluck with the soft pad, not the nail, and let the string ring.'],['Mixing up G and E','G is the thick one on your left when the violin is on your shoulder. E is the thin one on the right, closest to your bow hand.']],
 ready:'You can find any string without counting across.'},
{id:'bowhold',stage:'set',title:'Hold the bow, starting with a pencil',mins:8,pic:'bowhold',
 idea:'The bow hold is a soft, curved hand hanging on a stick. It is the hardest thing to fix later, so learn it on a pencil first, where nothing can go wrong.',
 steps:[
  ['Let your right hand hang','Shake it loose by your side. Lift it without changing its shape. That droopy curve is the hand you want.'],
  ['Thumb and middle finger','Bend your thumb. Touch the pencil with the corner of its tip, and lay your middle finger over the top so it sits across from the thumb.'],
  ['Add the rest','Lay your ring finger beside the middle one. Rest the side of your first finger on top. Put the tip of your little finger on top of the stick, curved like a small bridge.'],
  ['Now the real bow','Tighten the screw until a pencil just fits between the hair and the stick at the middle. Your thumb goes where the frog meets the stick. Your little finger sits on top, near the screw.'],
  ['Rosin the bow','Slide the hair slowly along the rosin, end to end, four or five times. New rosin is glassy, so you may need to rub it with fine sandpaper first. When you finish practice, loosen the screw and wipe the strings with a soft cloth.']
 ],
 task:'Make the hold on a pencil, tap each finger once, let go, and make it again. Ten times.',
 mistakes:[['A straight, locked thumb','Everything else goes stiff with it. Bend it outward a little.'],['A flat or flying little finger','It balances the bow’s weight. Keep it curved and on top.'],['Gripping','If your knuckles are pale, you are squeezing. Hold it like something you don’t want to wake up.']],
 ready:'You can make the hold in about three seconds without looking it up.'},
{id:'firstbow',stage:'open',title:'Your first bow strokes',mins:8,pic:'contact',play:'open-walk',
 idea:'A good sound comes from a bow that rests on the string and moves. You don’t press. The weight of your arm is enough.',
 steps:[
  ['Put the bow on the D string','Use the middle of the bow. Set it halfway between the bridge and the end of the fingerboard.'],
  ['Rest','Let your arm feel heavy for a second. The hair should settle into the string without moving.'],
  ['Open your elbow','Pull the bow to your right by opening your arm like a door. That is a down-bow. Its sign looks like a small table.'],
  ['Close your elbow','Push it back to your left. That is an up-bow. Its sign is a V.'],
  ['Stay small','Use only the middle third of the bow. Long bows come later.']
 ],
 task:'Ten slow strokes on D, then ten on A. Stop the bow between strokes and let your shoulder drop.',
 mistakes:[['Crunchy or scratchy','Too much weight, or too slow. Lighten your arm or move the bow faster.'],['Thin and whistly','Too little weight, or too fast. Let the arm rest more and slow down.'],['No sound, just a hiss','The bow probably needs more rosin.'],['Two strings at once','Your elbow is at the wrong height. That is a later lesson. For now, tilt until only one sounds.']],
 ready:'You get three clear, plain notes in a row. They don’t have to be pretty.'},
{id:'straight',stage:'open',title:'Keep the bow straight',mins:8,pic:'straight',go:['steady','Open Steady bow'],
 idea:'The bow should move side to side, in line with the bridge. When it swings at an angle it slides along the string, and the sound turns fuzzy.',
 steps:[
  ['Use a mirror','Stand so you can see the bow from the front, or film yourself with your phone. You can’t judge this from behind the violin.'],
  ['Watch the lane','The bow has a lane between the bridge and the fingerboard. Keep it in the middle of that lane.'],
  ['Reach forward at the end','On a long down-bow your hand has to move slightly away from you, or the bow curves behind your shoulder.'],
  ['Hold one note','Play one bow on D for four slow counts. Keep it the same loudness all the way.']
 ],
 task:'Open Steady bow and try for a 4-second note on D, then on A.',
 mistakes:[['The bow drifts over the fingerboard','Your scroll has probably dropped. Lift it.'],['The sound fades near the tip','The tip is light. Let your first finger lean in slightly as you get there.']],
 ready:'One even note for four seconds.'},
{id:'crossing',stage:'open',title:'Change strings with your elbow',mins:8,pic:'levels',play:'open-walk',
 idea:'Each string sits at its own angle on the curved bridge. Your whole arm moves to that angle before you play, and your wrist follows.',
 steps:[
  ['Find four levels','Without playing, rest the bow on G. Your elbow is highest. Move to D, then A, then E. Your elbow drops a little each time.'],
  ['Move first, then play','Stop the bow. Move your elbow to the new level. Then play.'],
  ['D and A','Play four bows on D, stop, drop your elbow, play four on A. Go back and forth.'],
  ['Then the outside strings','Add E, then G.']
 ],
 task:'Bow along with Open string walk. One string at a time, no scraping.',
 mistakes:[['Hitting the next string too','You moved too little or too late. Stop completely between strings until it feels dull.'],['Lifting your shoulder for G','Raise the elbow, not the shoulder.']],
 ready:'You can change from D to A without touching another string.'},
{id:'shuffle',stage:'open',title:'The shuffle',mins:8,pic:'shuffle',play:'shuffle-open',
 idea:'The shuffle is one long bow and two short ones, over and over. It is the rhythm people dance to, and it makes a plain tune sound like fiddling.',
 steps:[
  ['Say it first','Say “long, short-short, long, short-short” and tap your foot on each long.'],
  ['Clap it','The two shorts fit in the same time as one long.'],
  ['Bow it on open D','Down, up-down. Then up, down-up. The bow just keeps swapping direction, so don’t plan it.'],
  ['Different lengths','Use about a hand’s width of bow for the long and a couple of inches for each short. Stay in the middle of the bow.']
 ],
 task:'Shuffle on D for one minute, then on A for one minute. Then play along with Shuffle on open strings.',
 mistakes:[['All three come out the same length','Slow right down and exaggerate the long one.'],['The shorts are scratchy','Use less bow, not more weight.'],['Your wrist locks','Let your hand be loose, like shaking water off your fingers.']],
 ready:'You can keep it going while someone talks to you.'},
{id:'jam',stage:'open',title:'Play with a band, no fingers',mins:7,pic:'levels',play:'open-jam',
 idea:'Open strings already belong to several chords. With a band behind you, four plain notes sound like music.',
 steps:[
  ['Listen once','Press Play and just tap your foot.'],
  ['Hear the potatoes','The first two bars are a shuffle on one note. Fiddlers call it “four potatoes.” It tells everyone how fast the tune will go.'],
  ['Join with plucking','Get the order of strings right first.'],
  ['Then the bow','Short bows, middle of the bow. On long notes, move the bow more slowly so it lasts.'],
  ['Keep going','If you miss one, skip it and come in on the next. Staying with the beat matters more than any one note.']
 ],
 task:'Play Open string jam three times through without stopping.',
 mistakes:[['Running out of bow on long notes','Start nearer the frog and move more slowly.']],
 ready:'You reach the end with the band.'},
{id:'lefthand',stage:'fingers',title:'Shape your left hand',mins:7,pic:'lefthand',
 idea:'The neck sits lightly in your hand, with your fingers curved above the strings like a small roof. Nothing squeezes.',
 steps:[
  ['Bring your hand up','Touch the neck with the side of your first finger, near its base, and the side of your thumb.'],
  ['Leave a gap','You should see a small V of air between your thumb and the neck. The neck doesn’t sink into it.'],
  ['Keep your wrist straight','There is a straight line from your forearm to your hand. Don’t rest the neck on your palm.'],
  ['Curve and tap','Curl your fingers over the A string and tap each one lightly with its tip. Your nails need to be short.'],
  ['Elbow under','Let your left elbow hang under the middle of the violin, so your fingers come down from above.']
 ],
 task:'Tap fingers 1, 2, 3, 4 on the A string, then slide your whole hand up and down the neck to prove it isn’t gripping.',
 mistakes:[['Palm touching the neck','It feels safer, but your fingers can’t reach. Make space.'],['Thumb pressing hard','Tap your thumb on the neck. If you can’t, loosen it.'],['Flat fingers','They touch the next string and mute it. Stand them on their tips.']],
 ready:'Your hand can slide freely with the violin still up.'},
{id:'first',stage:'fingers',title:'First finger: E and B',mins:10,pic:'board-1',play:'one-finger',go:['finder','Open Finger finder'],find:[1,1],
 idea:'With no frets, a finger a few millimeters off sounds wrong. You find the place, listen, and nudge.',
 steps:[
  ['Measure once','On a full-size violin, the first finger lands about 36 mm, or 1⅜ inches, from the nut. The nut is the ridge by the pegs. A thin strip of tape there is a good helper. Check it with the tuner, because your violin may differ a little.'],
  ['Hear it first','Press Hear it in Finger finder. Hum the note. Your ear needs a target.'],
  ['Put the finger down','Use the tip, just firmly enough for a clear sound. On D this gives you E. On A it gives you B.'],
  ['Nudge, don’t jump','Too low? Roll the tip toward the bridge. Too high? Roll it toward the scroll. Millimeters, not inches.']
 ],
 task:'In Finger finder, get first finger on D into the green five times. Lift your finger between tries.',
 mistakes:[['Looking at the finger all the time','Peek, then listen. Your ear has the final word.'],['Pressing very hard','It hurts, slows you down and doesn’t sound better.']],
 ready:'You land near enough that only a small nudge is needed.'},
{id:'third',stage:'fingers',title:'Third finger, and the ring test',mins:10,pic:'board-3',play:'ring-test',go:['finder','Open Finger finder'],find:[1,5],
 idea:'Third finger on D is G, the same note as your open G string but higher. When it is exactly right, the open string rings along by itself. The violin tells you when you are in tune.',
 steps:[
  ['Put down 1, 2, 3 together','It is easier to place the third finger with the others helping. Third finger is about 82 mm, or 3¼ inches, from the nut.'],
  ['Play open G, then third finger on D','They should sound like the same note, one low and one high.'],
  ['Listen for the ring','Play the third finger, then lift the bow off. If the sound hangs in the air, you are right on it. If it stops dead, nudge and try again.'],
  ['Do it on A','Third finger on A is D, which rings with your open D string.']
 ],
 task:'Find the ring three times on D and three times on A.',
 mistakes:[['Third finger too low','It is the usual miss, because the hand closes up. Reach a little toward the bridge.'],['Finger touching the G string','That mutes the string that should ring. Stand the finger up.']],
 ready:'You have heard the ring at least once. You will know it.'},
{id:'second',stage:'fingers',title:'Second finger, snug to the third',mins:9,pic:'board-2',play:'two-three',go:['finder','Open Finger finder'],find:[1,4],
 idea:'Notes are not evenly spaced. In the pattern most beginners start with, fingers 2 and 3 touch, and there is a gap between 1 and 2.',
 steps:[
  ['Build it backward','Put your third finger down where it rings. Slide your second finger up until it touches the third.'],
  ['Lift the third','Now you have F♯ on D, or C♯ on A.'],
  ['See the shape','Say it: one, space, two-three. Open to 1 is a wide step. 1 to 2 is a wide step. 2 to 3 is a close step.'],
  ['Listen for bright','This note makes the music sound happy. If it sounds gloomy, it is too low.']
 ],
 task:'Play Two and three, side by side, slowly, then again with Listen to me.',
 mistakes:[['Second finger halfway between 1 and 3','It wants to sit there. Push it up against the third.']],
 ready:'Fingers 2 and 3 land touching without you thinking about it.'},
{id:'scale',stage:'fingers',title:'The D major scale',mins:9,pic:'board-d',play:'d-scale',
 idea:'A scale is a ladder of eight notes. Yours uses the same finger pattern twice: once on D, once on A. A lot of fiddle tunes are in D, and they climb up and down this ladder.',
 steps:[
  ['D string','Open, 1, 2, 3. That is D, E, F♯, G.'],
  ['A string','Open, 1, 2, 3. That is A, B, C♯, D.'],
  ['Going up, leave fingers down','Keep 1 down when you add 2, and 2 when you add 3. They hold the shape for you.'],
  ['Pluck it, then bow it','One bow for each note.']
 ],
 task:'Play the scale up and down with Play along, then once with Listen to me. Look at which notes came out low.',
 mistakes:[['Rushing','Slow enough that you can hear each note is fast enough.']],
 ready:'You can play it up and down without stopping.'},
{id:'cabbage',stage:'tunes',title:'Boil ’Em Cabbage Down',mins:9,pic:'board-d',play:'cabbage',
 idea:'Four notes, all on the D string. It is usually the first tune a fiddler learns, and the one they still play years later.',
 steps:[
  ['Put down 1 and 2','The tune starts on finger 2, snug against where 3 will go.'],
  ['Learn the order','2, 3, 2, 1. Then 2, 3, and the ending: 2, 1, open.'],
  ['Pluck it first','Get your fingers sure of themselves before the bow joins in.'],
  ['Then bow it','One bow for each note. Four in a row on each.']
 ],
 task:'Play it three times with the band. Then play it for someone. That counts as a concert.',
 mistakes:[['Stopping after a wrong note','Keep going. Fix it on the next time around.']],
 ready:'You can play it from start to finish without looking.'},
{id:'liza',stage:'tunes',title:'Li’l Liza Jane',mins:9,pic:'board-d',play:'liza',
 idea:'Your first tune that moves between two strings. It has two parts, called the A part and the B part. Nearly all fiddle tunes do.',
 steps:[
  ['The A part','It starts on finger 2 and climbs to the open A string.'],
  ['Find the jump','In the second bar you go from finger 2 on D to open A. Move your elbow during the note before.'],
  ['Practice just that spot','Two notes, back and forth, eight times. Then put it back in the tune.'],
  ['The B part','It starts high, on finger 3 on A, with a long note. Use a slow bow.']
 ],
 task:'Learn the A part today. In the song player, choose just those lines and repeat them. Add the B part tomorrow.',
 mistakes:[['A squawk at the string change','Your elbow moved late. Stop the bow, move, then play.']],
 ready:'You can play both parts in a row.'},
{id:'buffalo',stage:'tunes',title:'Buffalo Gals',mins:9,pic:'board-d',play:'buffalo',
 idea:'This one uses your whole hand on both strings, and has little pairs of quick notes built in.',
 steps:[
  ['Line one','Open D twice, 2, then open A.'],
  ['The quick pairs','They are the same as the two shorts in a shuffle. Same small bows.'],
  ['The B part walks down','3, 2, 1, open, all on the A string. You know that from the scale.'],
  ['Notice what repeats','The second half of each line is nearly the same. There is less to learn than it looks.']
 ],
 task:'Play one line at a time with Repeat on. Start with the line you like least.',
 mistakes:[['Always starting from the beginning','You end up with a great first line and a weak ending. Start from the B part sometimes.']],
 ready:'You can play it at a slow, steady speed.'},
{id:'saints',stage:'tunes',title:'When the Saints Go Marching In',mins:8,pic:'board-d',play:'saints',
 idea:'Everyone knows how this one goes, so your ear will tell you right away when a note is off. Use that.',
 steps:[
  ['It starts after the beat','Count “one,” then play open, 2, 3, open A.'],
  ['Long notes','Use the whole middle half of the bow, slowly.'],
  ['Play it from memory','Sing the line. Then find it on the fiddle without looking at the page. That is how most fiddlers learn tunes.']
 ],
 task:'Play it once with the notes, then once without.',
 mistakes:[['Coming in early','Wait for the rest. Nod your head on “one.”']],
 ready:'You can play the first two lines with your eyes off the screen.'},
{id:'shuffle-tune',stage:'style',title:'Put the shuffle in a tune',mins:9,pic:'shuffle',play:'cabbage',style:'shuffle',
 idea:'Take the tune you know best and bow it long, short-short. The fingers don’t change. Only the bow does.',
 steps:[
  ['Set the rhythm going','Shuffle on open D until it runs by itself.'],
  ['Drop your fingers in','Put finger 2 down without stopping the bow. Then 3. Then 2 again.'],
  ['Play the tune','In the song player, choose Shuffle. Each note now gets a long and two shorts.'],
  ['Then try another','Li’l Liza Jane works well too.']
 ],
 task:'Play Boil ’Em Cabbage Down with the shuffle at 66. Speed up by one tap each day.',
 mistakes:[['The bow copies your fingers and stumbles','Go back to the bow alone, then add one finger change at a time.']],
 ready:'The bow keeps going even when your fingers miss.'},
{id:'drones',stage:'style',title:'Two strings at once',mins:9,pic:'drone',play:'two-strings',
 idea:'A drone is an open string that rings along while you play the tune next to it. It is the big, old sound of fiddling, and it is easier than it looks.',
 steps:[
  ['Find the level in between','Put the bow on D. Lower your elbow slowly until A joins in. Stay there.'],
  ['Even weight','Both strings should be equally loud. A tiny tilt is all it takes to fix it.'],
  ['Add a finger','Hold the D and A level and put finger 1 on D. Curve it high, so it doesn’t touch the A string.'],
  ['Play the tune with a drone','Choose Drones in the song player. Play Boil ’Em Cabbage Down with the A string humming along.']
 ],
 task:'Ten long bows on D and A together. Then Boil ’Em Cabbage Down with drones.',
 mistakes:[['Pressing harder to get both','You don’t need more weight. You need the right angle.'],['One string cuts out when a finger goes down','That finger is leaning on the next string. Stand it up.']],
 ready:'Both strings ring for a whole bow.'},
{id:'angeline',stage:'style',title:'Angeline the Baker, and the E string',mins:10,pic:'board-angeline',play:'angeline',
 idea:'This is a jam session favorite. It uses only five different notes, and it takes you onto the E string.',
 steps:[
  ['New notes on E','First finger on E is F♯. Third finger on E is A, the same as your open A string but higher, so it rings.'],
  ['Keep your elbow low','E is the lowest level for your bow arm. Lighten up. It squeaks when you press.'],
  ['The A part','Mostly on the A string, with a little run up to E at the end.'],
  ['The B part','It starts high, third finger on E, and tumbles down.']
 ],
 task:'Play the B part on its own five times. Then both parts.',
 mistakes:[['The open E whistles','Usually the bow is too light or changing direction too fast. Move a little slower, with a little more arm weight. Everyone fights this one.']],
 ready:'You can play both parts, whistles and all.'},
{id:'grace',stage:'more',title:'The key of G: Amazing Grace and Oh! Susanna',mins:10,pic:'board-g',play:'grace',
 idea:'Both tunes are in G and skip the second finger completely. So do a lot of old folk songs.',
 steps:[
  ['Learn the notes you need','On D: open, 1, 3. On A: open, 1, 3.'],
  ['Count in threes','Amazing Grace goes one-two-three, one-two-three. It starts on three, with an up-bow.'],
  ['Let it breathe','Use long, slow bows, and leave a little space at the end of each line.'],
  ['Then Oh! Susanna','It is in the same key as your banjo course, so one person can play banjo while another plays fiddle. Cripple Creek works the same way.']
 ],
 task:'Play Amazing Grace slowly, twice. Record yourself on your phone and listen back once.',
 mistakes:[['Third finger landing low without the second to help','Check it against the open string. It should ring.']],
 ready:'You can play one of them from start to finish.'},
{id:'vibrato',stage:'more',title:'Vibrato: make a long note sing',mins:10,pic:'vibrato',play:'grace',hear:true,
 idea:'Vibrato is a small, even waver in a long note. Your fingertip stays on its spot and rolls: back toward the scroll, then up to the note again. Most folk fiddling uses little of it. It is for slow tunes and long notes, not fast ones.',
 steps:[
  ['Shake a jar, no fiddle','Put a little dry rice in a small closed jar. Rest your left elbow on a table and hold the jar in that hand. Rock your hand toward your shoulder and away, so it goes swish, swish, as evenly as a clock. Only your wrist and hand move.'],
  ['Polish the string, no bow','Hold the fiddle up. Rest finger 2 on the D string without pressing. Swing the same hand motion so the finger slides an inch or two along the string and back. Your thumb stays in one place and stays soft.'],
  ['Plant the tip and roll','Now press just enough to hold the note, so the tip stays put and the finger rolls instead of sliding. Leave a little air between the base of your first finger and the neck, or your hand can’t swing.'],
  ['Add one long bow','Play the note plain first, and check that it is in tune. Then roll once for each slow beat. When that is even, try two rolls a beat, then three, then four. Your bow stays as smooth as before.'],
  ['Try fingers 3 and 1','Those are the two you need for Amazing Grace. Finger 1 is usually the stiffest, so it can wait.']
 ],
 task:'Five minutes a day. Two minutes of silent rolling, two minutes on one long note, then Amazing Grace once. Roll only on the notes that last two beats or more.',
 mistakes:[['Nothing moves','You are squeezing. Drop your hand, shake it out, and start again with a lighter finger and thumb. If it hurts, stop for the day.'],['A fast, nervous shake','Go back to one roll a beat. Even comes first, and speed comes later.'],['It sounds like a siren','That is normal at first. Make the rolls smaller, and come back up to the same note every time.'],['The bow shakes too','Roll without the bow for a minute, then add the bow again.']],
 ready:'You can do four slow, even rolls in one bow. Real vibrato takes weeks or months, so don’t wait for it. Carry on with the next lesson and keep up the five minutes a day.'},
{id:'slur',stage:'more',title:'Two notes in one bow',mins:8,pic:'slur',play:'d-scale',
 idea:'Until now every note had its own bow. When one bow carries two notes, the sound joins up. This is called a slur, and it is what makes fast tunes flow.',
 steps:[
  ['Start on D','Pull one long, slow bow.'],
  ['Drop a finger halfway','Keep the bow moving and put finger 1 down. Your bow does nothing different.'],
  ['Go back up','On the up-bow, go from 1 to 2 the same way.'],
  ['Slur the scale','Two notes in each bow, up and down.']
 ],
 task:'Play the D major scale with two notes in each bow. Slow the song player down to 50.',
 mistakes:[['The bow hiccups when the finger lands','Your hands are copying each other. Practice the bow alone, then add the finger.'],['Running out of bow','Save it. Use half the bow for each note.']],
 ready:'You can’t hear a gap between the two notes.'},
{id:'lowtwo',stage:'more',title:'The low second finger',mins:9,pic:'board-low',play:'low-two',go:['finder','Open Finger finder'],find:[2,3],
 idea:'The second finger has two homes. High, it touches the third. Low, it touches the first. The low one gives you C on the A string and opens up a new set of tunes.',
 steps:[
  ['Put down finger 1 on A','That is B.'],
  ['Snuggle 2 against it','Now 1 and 2 touch. That is C, without the sharp.'],
  ['Compare','Play high 2, then low 2. Listen to the color change.'],
  ['Use it','Boil ’Em Cabbage Down in G is the tune you know, using low 2. Then try Skip to My Lou.']
 ],
 task:'Play Low two, high two, then the cabbage tune in G.',
 mistakes:[['The low 2 isn’t low enough','Fingers 1 and 2 should touch.']],
 ready:'You can choose high or low on purpose.'},
{id:'shady',stage:'more',title:'Shady Grove',mins:9,pic:'board-shady',play:'shady',
 idea:'Not every tune is cheerful. This one sits around A but leans on G, and that gives it the lonesome mountain sound.',
 steps:[
  ['Learn it slowly','It is short: two lines. Sing it before you play it.'],
  ['The one new note','Low second finger on E is G. It touches the first finger.'],
  ['Add drones','It is lovely with the open A or E string humming along.']
 ],
 task:'Play it slow and sad. Then fast and angry. Same notes.',
 mistakes:[['Making it sound happy','Check the G notes. If they creep up, the mood goes.']],
 ready:'It gives you a small shiver at least once.'},
{id:'joe',stage:'more',title:'Old Joe Clark',mins:10,pic:'board-joe',play:'joe',
 idea:'A is the home key of old-time fiddling, and this is the tune everyone knows in it. It mixes a high second finger on A with a low one on E.',
 steps:[
  ['The A part is on E','Open, 1, low 2, 1. Then down to the A string.'],
  ['The B part is on A','Open, high 2, 3, open E. Then back down.'],
  ['The surprise note','At the end of the third line there is a long G, third finger on D. It is meant to sound a little odd. That is the tune’s signature.'],
  ['Add the shuffle','Choose Shuffle when the plain version is comfortable.']
 ],
 task:'Say the finger numbers out loud as you pluck it. Then bow it.',
 mistakes:[['Second finger going to the same place on both strings','High on A, low on E. Look once, then trust your ear.']],
 ready:'You can play both parts twice through. That is how it goes at a jam: AABB.'},
{id:'read',stage:'more',title:'Read the notes you already play',mins:10,pic:'staff',play:'cabbage',
 idea:'You can play folk music for life without reading. But it is handy for learning a tune nobody around you knows, and you have been looking at it all along.',
 steps:[
  ['Five lines','Higher on the page means higher in sound. Each line and each space is the next letter.'],
  ['Find your open strings','D hangs just under the lines. A sits in the second space from the bottom. E sits in the top space. G is well below, on its own short lines.'],
  ['Filled or hollow','A filled note with a stem lasts one beat. A hollow one with a stem lasts two. A hollow one with no stem lasts four. A little flag makes it half a beat.'],
  ['The sharps at the start','Two sharps at the front mean every F and C is sharp, so use high second finger.'],
  ['Cover the numbers','In the song player, turn off Finger numbers and try Boil ’Em Cabbage Down.']
 ],
 task:'Play one tune with the numbers hidden.',
 mistakes:[['Writing letters over every note','You will read the letters and never the notes. Mark only the ones you miss.']],
 ready:'You can play one line from the notes alone.'},
{id:'together',stage:'more',title:'Play with other people',mins:8,pic:'jam',play:'angeline',style:'shuffle',
 idea:'Folk tunes are made for sharing. A jam session is simpler than it looks: one tune, around and around, until someone lifts a foot.',
 steps:[
  ['Know the shape','Most tunes go AABB: the first part twice, the second part twice. Then the whole thing again, many times.'],
  ['Start with potatoes','Four shuffles on the home note set the speed.'],
  ['Play what you can','If a tune is too fast, play only the first note of each bar, or drone on the open strings. That is a real part.'],
  ['Listen more than you play','If you can’t hear the person leading, you are too loud.'],
  ['Banjo and fiddle','Oh! Susanna, Cripple Creek, Skip to My Lou and Boil ’Em Cabbage Down in G all match your banjo course, note for note. Record yourself on one and play the other over it.']
 ],
 task:'Play one tune four times through without stopping, with the band. Aim to keep going, not to be perfect.',
 mistakes:[['Stopping to fix a mistake','Nobody else stopped. Jump back in on the next part.']],
 ready:'You can lose your place and find it again.'},
{id:'soldier',stage:'more',title:'The goal tune: Soldier’s Joy',mins:10,pic:'board-d',play:'soldier',
 idea:'This is one of the oldest and best-loved fiddle tunes there is. It is hard. Don’t rush it. A few notes a day is how everyone learns it.',
 steps:[
  ['One bar at a time','The first bar is open A, then 2, open and 2 on D, twice. That is half of the A part already.'],
  ['Slow is the trick','Start at 40. If you can’t play it clean, it is still too fast.'],
  ['Save your bow','Quick notes get an inch or two each.'],
  ['Link two bars','When two bars feel easy, join them. Then add the next.']
 ],
 task:'Learn one new bar today. Play yesterday’s bar first.',
 mistakes:[['Practicing it fast to see if it works','That teaches your hands the mistakes. Speed comes from clean and slow.']],
 ready:'There is no hurry. This one stays with you for years.'}
];
if(typeof module!=='undefined')module.exports={stages:stages,lessons:lessons};else root.Course={stages:stages,lessons:lessons};
})(this);