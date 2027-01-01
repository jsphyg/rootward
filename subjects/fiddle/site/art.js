// Every picture is drawn here as SVG. The fiddle itself is drawn to scale, in millimetres.
(function(root){
'use strict';
var S=['var(--s0)','var(--s1)','var(--s2)','var(--s3)'],SN=['G','D','A','E'];
var MM=328;
function at(semis){return MM*(1-Math.pow(2,-semis/12))}
function svg(w,h,label,body,cls){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'"'+(cls?' class="'+cls+'"':'')+'>'+body+'</svg>'}
function text(x,y,s,a,c){return '<text x="'+x+'" y="'+y+'"'+(a?' text-anchor="'+a+'"':'')+' class="'+(c||'t')+'">'+s+'</text>'}
function line(x1,y1,x2,y2,c,w,x){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(x||'')+'/>'}
var ID=0;

// Front view, scroll at the top. x=0 is the middle, y runs from 0 (scroll) to about 600 (end button).
var HALF='C18,238 30,238 46,245 C72,256 85,284 85,312 C85,334 76,346 80,362 C80,367 77,369 73,370 C59,378 55,392 55,406 C55,424 62,440 84,449 C89,451 91,454 90,459 C93,474 105,494 105,523 C105,566 70,594 0,594';
function mirror(d){return d.replace(/(-?[\d.]+),/g,function(_,x){return (-x)+','})}
function fiddle(){
 var id='f'+(++ID),b='';
 b+='<defs><linearGradient id="'+id+'a" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#d9772e"/><stop offset=".5" stop-color="#b9501b"/><stop offset="1" stop-color="#7f2d10"/></linearGradient><linearGradient id="'+id+'b" x1="0" x2="1"><stop offset="0" stop-color="#2b211f"/><stop offset=".45" stop-color="#4b3d39"/><stop offset="1" stop-color="#1c1513"/></linearGradient><radialGradient id="'+id+'c" cx=".42" cy=".4" r=".6"><stop offset="0" stop-color="#f3a552" stop-opacity=".85"/><stop offset="1" stop-color="#f3a552" stop-opacity="0"/></radialGradient></defs>';
 var body='M0,238 '+HALF+' M0,238 '+mirror(HALF);
 b+='<path d="'+body+'" fill="url(#'+id+'a)" stroke="#5a1f0b" stroke-width="5" stroke-linejoin="round"/><path d="'+body+'" fill="url(#'+id+'c)"/>';
 b+='<g transform="translate(0 418) scale(.945 .965) translate(0 -418)"><path d="'+body+'" fill="none" stroke="#3a1508" stroke-width="1.6" opacity=".7"/></g>';
 // f-holes
 [1,-1].forEach(function(k){b+='<g transform="scale('+k+' 1)"><path d="M33,392 C40,385 48,392 46,402 C45,414 51,430 56,444 C61,458 56,470 47,468" fill="none" stroke="#1c0d07" stroke-width="6.5" stroke-linecap="round"/><circle cx="35" cy="395" r="5" fill="#1c0d07"/><circle cx="48" cy="465" r="6" fill="#1c0d07"/>'+line(44,431,55,427,'#1c0d07',2.5)+'</g>'});
 // neck, pegbox, scroll
 b+='<path d="M-12,106 L-15,244 L15,244 L12,106Z" fill="#a8491b"/>';
 b+='<path d="M-12,108 C-14,80 -12,52 -9,36 L9,36 C12,52 14,80 12,108Z" fill="#b9501b" stroke="#5a1f0b" stroke-width="2"/><path d="M-6,102 L-5,48 L5,48 L6,102Z" fill="#3a1508"/>';
 b+='<path d="M0,2 C15,2 22,12 20,23 C18,34 8,39 0,39 C-8,39 -18,34 -20,23 C-22,12 -15,2 0,2Z" fill="#c05a20" stroke="#5a1f0b" stroke-width="2.5"/><path d="M-20,20 C-13,13 -9,20 -12,26 M20,20 C13,13 9,20 12,26 M0,4 V38" fill="none" stroke="#5a1f0b" stroke-width="2.5"/>';
 [[-1,92],[-1,67],[1,54],[1,80]].forEach(function(p){b+='<rect x="'+(p[0]>0?9:-27)+'" y="'+(p[1]-3)+'" width="18" height="6" fill="#241a18"/><ellipse cx="'+p[0]*35+'" cy="'+p[1]+'" rx="11" ry="8" fill="#2f2422" stroke="#120c0b"/>'});
 // fingerboard, nut, tailpiece, chin rest
 b+='<path d="M-12,108 L-21,378 Q0,384 21,378 L12,108Z" fill="url(#'+id+'b)"/><rect x="-12.5" y="104" width="25" height="5" rx="1.5" fill="#eadfca"/>';
 b+='<path d="M-20,492 Q0,484 20,492 L11,588 Q0,594 -11,588Z" fill="url(#'+id+'b)" stroke="#120c0b"/>';
 b+='<path d="M-24,596 C-30,560 -44,540 -74,540 C-100,540 -108,560 -100,578 C-90,600 -52,604 -24,598Z" fill="#2b211f" stroke="#120c0b" stroke-width="2"/><path d="M-36,584 C-44,560 -66,552 -84,558" fill="none" stroke="#6a5a55" stroke-width="3" stroke-linecap="round"/>';
 // bridge
 b+='<path d="M-27,440 L-23,431 Q0,425 23,431 L27,440 L16,440 Q0,435 -16,440Z" fill="#f0d5a2" stroke="#8a5f2c" stroke-width="1.5"/>';
 var top=[[-7.5,-4,92],[-2.5,-2,67],[2.5,2,54],[7.5,4,80]],w=[2.4,2,1.6,1.2];
 [0,1,2,3].forEach(function(i){var nx=-8+i*5.33,bx=-16.5+i*11,tx=-12+i*8;b+='<path d="M'+top[i][1]+','+top[i][2]+' L'+nx+',106 L'+bx+',432 L'+tx+',500" fill="none" stroke="#f1ece2" stroke-width="'+w[i]+'"/><circle cx="'+tx+'" cy="502" r="3.2" fill="#d9d2c6"/>'});
 return b;
}
function bow(len,tip){ // lying flat, frog at x=0, tip at x=len, hair below the stick
 return '<path d="M8,0 C'+len*.35+',7 '+len*.7+',7 '+(len-6)+',-1" fill="none" stroke="#5b2412" stroke-width="6" stroke-linecap="round"/><path d="M'+(len-8)+',-4 L'+(len+4)+',-2 L'+(len-3)+',15 L'+(len-9)+',14Z" fill="#4a1c0e"/>'+line(34,14,len-5,13,'#f5efe2',4)+'<path d="M12,1 H46 L42,17 H14Z" fill="#1d1614"/><circle cx="28" cy="9" r="3.5" fill="#e9dfd2"/><rect x="-6" y="-4" width="15" height="8" rx="2" fill="#c9ccd1"/><rect x="48" y="-2" width="34" height="7" rx="2" fill="#c9ccd1"/>';
}
function hero(){
 // The fiddle and bow lying in an open case.
 return svg(620,300,'A fiddle and bow lying in a plush-lined case','<g transform="translate(606 168) rotate(90)">'+fiddle()+'</g><g transform="translate(40 30) rotate(1.5)">'+bow(540)+'</g>','hero-art');
}

function label(x,y,tx,ty,s,a,key){return '<g class="part" data-part="'+key+'" tabindex="0" role="button" aria-label="'+s+'">'+line(x,y,tx,ty,'currentColor',1.5)+'<circle cx="'+tx+'" cy="'+ty+'" r="4" fill="var(--accent)" stroke="#fff" stroke-width="1.5"/><rect x="'+(a==='end'?x-96:x-4)+'" y="'+(y-19)+'" width="100" height="38" fill="transparent"/>'+text(x+(a==='end'?-6:6),y+5,s,a,'t b')+'</g>'}
var PARTS={
 scroll:['Scroll','The carved curl at the top. It is only decoration. Never hang anything on it.'],
 pegs:['Pegs','Each one winds up one string. They make big changes in pitch.'],
 nut:['Nut','The small ridge where the open strings begin. You measure finger places from here.'],
 board:['Fingerboard','The long black part you press the strings onto. There are no frets.'],
 fhole:['F-holes','The two openings that let the sound out. Look through the left one for a label.'],
 bridge:['Bridge','Holds the strings up and passes their shaking to the wood. Only string pressure keeps it standing.'],
 fine:['Fine tuners','Small screws for tiny changes in pitch. Yours may have four, or only one on the E string.'],
 tail:['Tailpiece','Anchors the strings at the bottom end.'],
 chin:['Chin rest','Where the side of your jaw rests.']
};
function parts(){
 return svg(440,620,'The parts of a fiddle','<g transform="translate(212 10)">'+fiddle()+'</g>'+
 label(300,26,228,24,'Scroll','','scroll')+label(300,84,250,92,'Pegs','','pegs')+label(116,116,202,117,'Nut','end','nut')+label(116,190,204,220,'Fingerboard','end','board')+
 label(326,372,266,442,'F-holes','','fhole')+label(96,404,188,446,'Bridge','end','bridge')+label(336,500,225,513,'Fine tuners','','fine')+label(336,596,218,570,'Tailpiece','','tail')+label(92,500,134,566,'Chin rest','end','chin'));
}
function pegs(){
 var b='<g transform="translate(150 6) scale(2.1)"><g>'+'<clipPath id="pg"><rect x="-70" y="-5" width="140" height="125"/></clipPath><g clip-path="url(#pg)">'+fiddle()+'</g></g></g>';
 var P=[[150-35*2.1,6+92*2.1,0],[150-35*2.1,6+67*2.1,1],[150+35*2.1,6+54*2.1,2],[150+35*2.1,6+80*2.1,3]];
 P.forEach(function(p){b+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="16" fill="'+S[p[2]]+'"/>'+text(p[0],p[1]+6,SN[p[2]],'middle','t w')});
 b+='<path d="M290,150 C304,120 304,90 290,62" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M282,70 L289,55 L299,68Z" fill="var(--ink)"/>'+text(308,74,'Top edge toward','','t')+text(308,92,'the scroll:','','t')+text(308,110,'higher','','t b');
 b+=text(308,152,'Toward the body:','','t')+text(308,170,'lower','','t b')+text(308,206,'Push in as you','','t')+text(308,224,'turn.','','t');
 return svg(456,262,'Which peg belongs to which string, and which way to turn it',b);
}
function hold(){
 // Seen from above. The bow crosses the strings at a right angle, so it is turned by the same amount as the fiddle.
 var b='<path d="M306,250 C356,222 350,140 290,104" fill="none" stroke="var(--blue)" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/><path d="M96,250 C58,214 62,138 104,92" fill="none" stroke="var(--blue)" stroke-width="32" stroke-linecap="round"/><ellipse cx="200" cy="242" rx="126" ry="38" fill="var(--blue)"/>';
 b+='<circle cx="106" cy="88" r="15" fill="#d9a07a"/><g transform="translate(96 40) rotate(-31) scale(.36)">'+fiddle()+'</g>';
 b+='<g transform="translate(285 97) rotate(149) scale(.4)">'+bow(540)+'</g><circle cx="284" cy="98" r="15" fill="#d9a07a"/>';
 b+='<g transform="rotate(-22 202 212)"><ellipse cx="202" cy="212" rx="34" ry="40" fill="#5b3a29"/><path d="M194,174 L202,160 L210,174Z" fill="#d9a07a"/></g>';
 b+='<path d="M184,186 L84,20" stroke="#fff" stroke-width="4.5"/><path d="M184,186 L84,20" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="7 5"/>';
 b+=text(392,24,'Nose, strings and scroll','end','t')+text(392,42,'point the same way','end','t')+text(392,294,'You, seen from above','end','t s');
 return svg(400,304,'Looking down from above: the fiddle rests on the left collarbone and points a little to the left',b);
}
function bowhold(){
 var b='<g transform="translate(60 92) scale(2.3)"><path d="M6,0 C80,2 130,3 170,3" fill="none" stroke="#5b2412" stroke-width="5"/>'+line(34,15,170,15,'#d9cfbd',3)+'<path d="M12,1 H46 L42,18 H14Z" fill="#1d1614"/><circle cx="28" cy="10" r="3.5" fill="#e9dfd2"/><rect x="-8" y="-3.5" width="16" height="7" rx="2" fill="#b9bdc4"/><rect x="49" y="-2" width="34" height="6.5" rx="2" fill="#b9bdc4"/></g>';
 function spot(x,y,n,s,lx,ly){return line(x,y,lx,ly+(ly<y?6:-16),'currentColor',1.5)+'<circle cx="'+x+'" cy="'+y+'" r="13" fill="var(--accent)"/>'+text(x,y+5,n,'middle','t w')+text(lx,ly,s,'middle','t b')}
 b+=spot(64,80,'4','Little finger',62,42)+text(62,22,'curved, on top','middle','t s')+spot(134,84,'3','Ring',138,48)+spot(170,84,'2','Middle',200,24)+spot(226,86,'1','First finger',300,54)+text(300,34,'resting on its side','middle','t s');
 b+=spot(176,118,'T','Thumb',176,186)+text(176,204,'bent, across from the middle finger','middle','t s');
 return svg(440,216,'Where each finger sits on the bow: little finger on top near the screw, ring and middle fingers over the frog, first finger on the grip, bent thumb underneath',b);
}
function neck(y0,h,scale){ // horizontal strings helper
 return '';
}
function contact(){
 var b='<rect x="0" y="0" width="190" height="220" fill="#2b211f"/><rect x="190" y="0" width="130" height="220" fill="#c0581f"/><rect x="215" y="0" width="52" height="220" fill="#f3a552" opacity=".55"/><rect x="320" y="0" width="16" height="220" fill="#f0d5a2"/><rect x="336" y="0" width="84" height="220" fill="#a84717"/>';
 [0,1,2,3].forEach(function(i){b+=line(0,40+i*46,420,40+i*46,'#f1ece2',4.5-i*.8)});
 b+='<rect x="228" y="-4" width="26" height="228" fill="#f8f3e8" opacity=".95"/>'+line(241,-4,241,224,'#5b2412',5);
 b+=text(95,24,'Fingerboard','middle','t w')+text(378,24,'Bridge side','middle','t w');
 return svg(420,262,'The bow crosses the strings halfway between the fingerboard and the bridge',b+text(241,250,'Halfway: the sweet spot','middle','t b'));
}
function straight(){
 function one(x,rot,ok,s){return '<g transform="translate('+x+' 12)"><g transform="translate(90 -150) scale(.72)">'+'<clipPath id="st'+x+'"><rect x="-120" y="262" width="240" height="250"/></clipPath><g clip-path="url(#st'+x+')">'+fiddle()+'</g></g><g transform="translate(90 137) rotate('+rot+')"><rect x="-88" y="-5" width="176" height="10" rx="5" fill="#f8f3e8" stroke="#5b2412" stroke-width="3"/></g>'+text(90,246,s,'middle','t b')+'<circle cx="90" cy="268" r="11" fill="'+(ok?'var(--good)':'var(--bad)')+'"/><path d="'+(ok?'M84,268 l4,5 l8,-10':'M85,263 l10,10 m0,-10 l-10,10')+'" stroke="#fff" stroke-width="2.5" fill="none"/></g>'}
 return svg(400,300,'A bow in line with the bridge is right. A slanted bow is wrong.','<g transform="translate(0 -34)">'+one(10,0,1,'In line')+one(210,22,0,'Slanted')+'</g>').replace('0 0 400 300','0 0 400 258');
}
function levels(hi){
 var cx=210,cy=262,r=150,b='<path d="M70,262 L96,150 Q210,70 324,150 L350,262 Q290,232 210,232 Q130,232 70,262Z" fill="#f0d5a2" stroke="#8a5f2c" stroke-width="2"/>';
 var A=[-31,-10.5,10.5,31],P=A.map(function(a){var t=a*Math.PI/180;return [210+175*Math.sin(t),281-175*Math.cos(t)]}),tilt=[-26,-9,9,26];
 P.forEach(function(p,i){b+='<g transform="translate('+p[0]+' '+p[1]+') rotate('+tilt[i]+')"><rect x="-190" y="-12" width="380" height="5" rx="2.5" fill="'+S[i]+'" opacity="'+(hi===undefined||hi===i?.9:.2)+'"/></g>'});
 P.forEach(function(p,i){b+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="12" fill="'+S[i]+'"/>'+text(p[0],p[1]+5,SN[i],'middle','t w')});
 b+=text(414,26,'G: elbow highest','end','t b')+text(414,284,'E: elbow lowest','end','t b');
 return svg(420,296,'The bridge from the front. Each string has its own bow angle, from a high elbow on G to a low elbow on E.','<g>'+b+'</g>');
}
function shuffle(){
 var b='',x=20,seq=[[1,'Down',0],[.5,'up',1],[.5,'down',0],[1,'Up',1],[.5,'down',0],[.5,'up',1]];
 seq.forEach(function(q){var w=q[0]*128-8,long=q[0]===1;b+='<rect x="'+x+'" y="'+(long?66:82)+'" width="'+w+'" height="'+(long?44:28)+'" fill="'+(long?'var(--accent)':'var(--blue)')+'"/>'+text(x+w/2,long?94:101,long?'Long':'short','middle','t w')+mark(x+w/2,34,q[2])+text(x+w/2,134,q[1],'middle','t s');x+=q[0]*128});
 b+=text(20+60,160,'foot tap','middle','t s')+text(20+128+60,160,'foot tap','middle','t s')+text(20+256+60,160,'foot tap','middle','t s')+text(20+384+60,160,'foot tap','middle','t s');
 return svg(540,172,'The shuffle: one long bow then two short ones, always swapping direction',b);
}
function mark(x,y,up){return up?'<path d="M'+(x-6)+','+(y-9)+' L'+x+','+(y+6)+' L'+(x+6)+','+(y-9)+'" fill="none" stroke="currentColor" stroke-width="2.4"/>':'<path d="M'+(x-6)+','+(y+6)+' V'+(y-7)+' H'+(x+6)+' V'+(y+6)+'" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M'+(x-7)+','+(y-7)+' H'+(x+7)+'" stroke="currentColor" stroke-width="5"/>'}
function lefthand(){
 // Looking down the neck from the scroll end: a slice through the neck with the hand around it.
 var skin='#d9a07a',b='';
 b+='<path d="M120,262 C104,214 108,168 132,132 C140,120 156,116 160,128 C164,140 150,152 148,172" fill="none" stroke="'+skin+'" stroke-width="30" stroke-linecap="round"/>';
 b+='<path d="M128,262 C170,282 252,272 268,206 C276,172 272,120 246,84 C236,70 222,66 214,76" fill="none" stroke="'+skin+'" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>';
 b+='<path d="M166,118 H242 C240,160 226,182 204,182 C182,182 168,160 166,118Z" fill="#a8491b" stroke="#5a1f0b" stroke-width="2"/><path d="M162,104 Q204,92 246,104 V120 H162Z" fill="#2b211f"/>';
 [0,1,2,3].forEach(function(i){b+='<circle cx="'+(178+i*17)+'" cy="'+(96-(i===1||i===2?3:0))+'" r="4.5" fill="'+S[i]+'"/>'});
 b+=line(204,226,204,196,'var(--accent)',2)+'<circle cx="204" cy="204" r="5" fill="var(--accent)"/>';
 b+=text(300,92,'Fingertip comes','','t')+text(300,110,'down from above','','t')+text(300,206,'Air gap. The neck','','t')+text(300,224,'doesn’t sink in.','','t')+line(296,206,212,205,'var(--accent)',2)+text(14,120,'Thumb','','t b')+text(14,138,'just touches','','t')+line(106,124,132,124,'currentColor',1.5);
 return svg(430,292,'A slice through the neck: thumb on one side, curved finger on the other, and a gap under the neck',b);
}
// Fingerboard, seen with the nut at the top. dots: [string, semitones, text]
function board(dots,o){
 o=o||{};var k=1.55,top=34,len=Math.max(118,o.len||118),H=top+len*k+20,b='',sx=function(i,mm){var u=mm/MM;return 150+(i-1.5)*(38+u*26)};
 b+='<path d="M'+(sx(0,0)-22)+','+top+' L'+(sx(0,len)-24)+','+(top+len*k)+' H'+(sx(3,len)+24)+' L'+(sx(3,0)+22)+','+top+'Z" fill="#2b211f"/><rect x="'+(sx(0,0)-24)+'" y="'+(top-7)+'" width="'+(sx(3,0)-sx(0,0)+48)+'" height="8" rx="2" fill="#eadfca"/>';
 [2,4,5].forEach(function(s){var y=top+at(s)*k;b+=line(sx(0,at(s))-24,y,sx(3,at(s))+24,y,'#fff',2,' opacity=".28" stroke-dasharray="5 5"')});
 [0,1,2,3].forEach(function(i){b+=line(sx(i,0),top,sx(i,len),top+len*k,S[i],4.5-i*.7)+'<g class="open" data-s="'+i+'">'+text(sx(i,0),20,SN[i],'middle','t b')+'</g>'});
 (dots||[]).forEach(function(d){var mm=at(d[1]),x=sx(d[0],mm),y=top+mm*k;if(d[1]===0)b+='<circle cx="'+x+'" cy="'+(top-3)+'" r="7" fill="none" stroke="'+S[d[0]]+'" stroke-width="3"/>';else b+='<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+S[d[0]]+'" stroke="#fff" stroke-width="2"/>'+text(x,y+5,d[2],'middle','t w')});
 if(o.side!==false)b+=text(262,top+at(2)*k+5,'1: '+(o.n1||'36 mm'),'','t s')+text(262,top+at(4)*k-1,'high 2: 68 mm','','t s')+text(262,top+at(5)*k+10,'3: 82 mm','','t s')+text(262,top+2,'nut','','t s');
 if(o.heard)b+='<g id="heard"></g>';
 return svg(360,H,o.label||'The fingerboard with the nut at the top, and dots where the fingers go',b,'board');
}
var F={o:0,1:2,l:3,h:4,3:5};
function dots(list){return list.map(function(q){var s=SN.indexOf(q[0]);return [s,F[q[1]],q[1]==='l'||q[1]==='h'?'2':q[1]==='o'?'':q[1]]})}
var BOARDS={
 'board-open':['Go','Do','Ao','Eo'],'board-1':['D1','A1'],'board-3':['Go','D3','Do','A3'],'board-2':['D1','Dh','D3','A1','Ah','A3'],
 'board-d':['Do','D1','Dh','D3','Ao','A1','Ah','A3'],'board-angeline':['Ao','A1','A3','Eo','E1','E3'],'board-g':['Do','D1','D3','Ao','A1','A3','Eo'],
 'board-low':['Ao','A1','Al','A3','D1','Dh','D3'],'board-shady':['D3','Ao','A1','A3','Eo','El'],'board-joe':['D1','D3','Ao','A1','Ah','A3','Eo','E1','El']
};
function drone(){
 var b='<path d="M60,210 L86,118 Q210,34 334,118 L360,210Z" fill="#f0d5a2" stroke="#8a5f2c" stroke-width="2"/>';
 var A=[-31,-10.5,10.5,31],P=A.map(function(a){var t=a*Math.PI/180;return [210+175*Math.sin(t),249-175*Math.cos(t)]});
 b+='<rect x="20" y="'+(P[1][1]-20)+'" width="380" height="8" rx="4" fill="#f8f3e8" stroke="#5b2412" stroke-width="2.5"/>';
 P.forEach(function(p,i){var on=i===1||i===2;b+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(on?13:11)+'" fill="'+S[i]+'" opacity="'+(on?1:.35)+'"/>'+text(p[0],p[1]+5,SN[i],'middle','t w')});
 b+=text(210,34,'One bow, two strings','middle','t b')+text(210,150,'The bow sits level between D and A','middle','t k');
 return svg(420,222,'The bow lies flat across the D and A strings so both sound at once',b);
}
function slur(){
 var b=staffLines(20,60,360)+'';
 [['D4',90],['E4',140],['Fs4',220],['G4',270]].forEach(function(q,i){b+=head(q[1],60,q[0],1)});
 b+='<path d="M90,122 Q115,142 140,119 M220,116 Q245,136 270,113" fill="none" stroke="currentColor" stroke-width="2.5"/>'+mark(90,32,0)+mark(220,32,1)+text(115,160,'one down-bow','middle','t s')+text(245,160,'one up-bow','middle','t s');
 return svg(400,172,'A curved line joins two notes played in one bow',b);
}
// A fingertip on the string from the side, rolling back toward the scroll, and what the note does.
function vibrato(){
 var skin='#d9a07a',b='',x,d='';
 b+='<rect x="20" y="132" width="360" height="16" fill="#2b211f"/>'+line(20,126,380,126,S[1],4);
 b+='<g transform="rotate(-24 206 122)" opacity=".38"><path d="M190,30 V104 Q190,124 206,124 Q222,124 222,104 V30Z" fill="'+skin+'"/></g>';
 b+='<path d="M190,30 V104 Q190,124 206,124 Q222,124 222,104 V30Z" fill="'+skin+'"/><path d="M196,62 Q206,66 216,62" fill="none" stroke="#a86d49" stroke-width="2" stroke-linecap="round"/>';
 b+='<path d="M198,20 Q172,16 152,30" fill="none" stroke="var(--accent)" stroke-width="3.5"/><path d="M160,18 L148,33 L167,35Z M192,11 L207,21 L191,29Z" fill="var(--accent)"/>';
 b+=text(20,172,'toward the scroll','','t s')+text(380,172,'toward the bridge','end','t s')+text(238,60,'The tip stays put.','','t')+text(238,79,'The finger rolls.','','t');
 b+=line(20,216,380,216,'currentColor',1.5,' stroke-dasharray="5 5" opacity=".6"');
 for(x=0;x<=360;x+=3){var k=x<84?0:(1-Math.cos((x-84)/276*6.2832*4))*15;d+=(x?'L':'M')+(20+x)+','+(216+k).toFixed(1)}
 b+='<path d="'+d+'" fill="none" stroke="var(--blue)" stroke-width="4" stroke-linejoin="round"/>'+text(20,206,'the note','','t b')+text(20,266,'plain','','t s')+text(242,266,'down a little and back, evenly','middle','t s');
 return svg(400,278,'A fingertip on the string rolls back toward the scroll and up again, and the note dips a little and comes back each time',b);
}
var STEP={C:0,D:1,E:2,F:3,G:4,A:5,B:6};
function staffY(letter,oct,y0){return y0+40-((oct-4)*7+STEP[letter]-2)*5} // y0 = top line; E4 sits on the bottom line
function staffLines(x,y0,w){var b='';for(var i=0;i<5;i++)b+=line(x,y0+i*10,x+w,y0+i*10,'currentColor',1,' opacity=".55"');return b}
function head(x,y0,n,beats,color){
 var m=/^([A-G])(s?)(\d)$/.exec(n),y=staffY(m[1],+m[3],y0),b='',hollow=beats>=2,c=color||'currentColor',up=y>y0+20;
 for(var l=y0+50;l<=y+1;l+=10)b+=line(x-10,l,x+10,l,'currentColor',1.2,' opacity=".7"');
 for(l=y0-10;l>=y-1;l-=10)b+=line(x-10,l,x+10,l,'currentColor',1.2,' opacity=".7"');
 b+='<ellipse cx="'+x+'" cy="'+y+'" rx="6.2" ry="4.6" transform="rotate(-18 '+x+' '+y+')" fill="'+(hollow?'none':c)+'" stroke="'+c+'" stroke-width="'+(hollow?2.2:1)+'"/>';
 if(beats<4)b+=up?line(x+5.8,y-1,x+5.8,y-31,c,1.7):line(x-5.8,y+1,x-5.8,y+31,c,1.7);
 if(beats<1)b+=up?'<path d="M'+(x+5.8)+','+(y-31)+' q2,9 8,13 q3,4 0,9" fill="none" stroke="'+c+'" stroke-width="2"/>':'<path d="M'+(x-5.8)+','+(y+31)+' q2,-9 8,-13 q3,-4 0,-9" fill="none" stroke="'+c+'" stroke-width="2"/>';
 if(beats===1.5||beats===3)b+='<circle cx="'+(x+11)+'" cy="'+(y-(((y-y0)%10)===0?3:0))+'" r="2" fill="'+c+'"/>';
 return b;
}
function clef(x,y0){return '<path d="M'+(x+9)+','+(y0+52)+' q-8,5 -10,-2 q0,-6 6,-5 M'+(x+9)+','+(y0+52)+' q4,-4 3,-12 L'+(x+6)+','+(y0-6)+' q0,-12 6,-14 q5,8 -2,18 q-16,14 -15,26 q1,13 14,14 q12,-1 11,-12 q-2,-10 -11,-9 q-8,2 -7,10 q1,5 5,6" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>'}
// The sharps at the front: F, then C.
function sharps(x,y0,n){return [['F',5],['C',5],['G',5]].slice(0,n).map(function(q,i){var y=staffY(q[0],q[1],y0),a=x+i*9;return line(a-1.6,y-7,a-1.6,y+8,'currentColor',1.3)+line(a+1.6,y-8,a+1.6,y+7,'currentColor',1.3)+line(a-4,y-1.5,a+4,y-3.5,'currentColor',2.3)+line(a-4,y+3.5,a+4,y+1.5,'currentColor',2.3)}).join('')}
function staff(){
 var b=staffLines(14,60,392)+clef(20,60);
 [['G3',84,0],['D4',168,1],['A4',252,2],['E5',336,3]].forEach(function(q){b+=head(q[1],60,q[0],4,S[q[2]])+text(q[1],156,'Open '+SN[q[2]],'middle','t b')});
 return svg(420,172,'The four open strings as written notes: G below the staff, D just under it, A in the second space, E in the top space',b);
}
function jam(){
 var b='',x=18;
 [['Potatoes','var(--accent)',62],['A','var(--blue)',74],['A','var(--blue)',74],['B','var(--s0)',74],['B','var(--s0)',74]].forEach(function(q){b+='<rect x="'+x+'" y="40" width="'+(q[2]-6)+'" height="60" fill="'+q[1]+'"/>'+text(x+q[2]/2-3,q[0].length>1?75:78,q[0],'middle',q[0].length>1?'t w s':'t w big');x+=q[2]});
 b+='<path d="M376,112 C376,146 84,146 84,112" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M78,120 L84,106 L91,120Z" fill="currentColor"/>'+text(230,164,'again and again, until someone lifts a foot','middle','t s')+text(18,26,'Once','','t s')+text(84,26,'The tune','','t s');
 return svg(400,176,'The shape of a fiddle tune: potatoes once, then A A B B, repeated',b);
}
var PICS={parts:[parts,'Tap a name to see what it does.'],pegs:[pegs,'Front view. Check by following the string from the peg.'],hold:[hold,'The dashed line: nose, strings and scroll agree.'],bowhold:[bowhold,'Right hand. Every finger is curved, and nothing squeezes.'],
 contact:[contact,'Too near the fingerboard sounds airy. Too near the bridge sounds glassy.'],straight:[straight,'Seen from the front, as in a mirror.'],levels:[levels,'The bridge, as you see it from behind the fiddle. Each line is where the bow lies for that string.'],
 shuffle:[shuffle,'The small table shape means down-bow. The V means up-bow.'],lefthand:[lefthand,'A slice through the neck, seen from the scroll end.'],drone:[drone,'Halfway between the D level and the A level.'],vibrato:[vibrato,'The note dips less than a half step, which is one piano key.'],slur:[slur,'The curved line means: same bow.'],staff:[staff,'Only the height matters. Higher on the page, higher in sound.'],jam:[jam,'Each block is usually eight bars.']};
function pic(name){
 if(PICS[name])return {svg:PICS[name][0](),cap:PICS[name][1]};
 var c={'board-open':'You see it this way when you hold the fiddle up in front of you.','board-1':'Measurements are for a full-size violin. Your ear has the final word.','board-3':'Open rings and third fingers of the same letter should sound alike.','board-2':'2 and 3 touch. There is a gap between 1 and 2.','board-d':'The same shape on both strings. An open ring means no finger.','board-angeline':'Only A, B, D, E and F♯. The E string uses 1 and 3.','board-g':'No second finger anywhere.','board-low':'On A, finger 2 sits low, next to 1. On D, it stays high, next to 3.','board-shady':'Low 2 on the E string is G.','board-joe':'High 2 on A. Low 2 on E.'};
 return {svg:board(dots(BOARDS[name])),cap:c[name]};
}
var api={hero:hero,pic:pic,PARTS:PARTS,board:board,at:at,head:head,staffLines:staffLines,clef:clef,sharps:sharps,mark:mark,staffY:staffY,svg:svg,S:S,SN:SN,fiddle:fiddle,names:function(){return Object.keys(PICS).concat(Object.keys(BOARDS))}};
if(typeof module!=='undefined')module.exports=api;else root.Art=api;
})(this);
