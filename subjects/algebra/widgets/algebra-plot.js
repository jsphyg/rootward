// A shared coordinate window for the algebra course. Each model supplies
// its domain, parameter range, readout and any points of interest.
LW.widget('algebra-plot',(el,lw,args)=>{
 const id=args.lines[0],square=x=>x*x
 let label='Slope',lo=-4,hi=4,start=2,step=.25
 const ranges={
  absolute:['Center',-4,4,1],absbounds:['Distance',0,5,2],
  quad:['Constant',-5,4,-4],vertex:['Shift',-4,4,1],shift:['Shift',-4,4,1],
  sqrtquad:['Height',0,5,4],exponential:['Base',.25,3,2],log:['Base',1.25,5,2],
  asym:['Vertical asymptote',-4,4,1],variation:['Product',1,6,3],
  circle:['Radius',.5,5,3],ellipse:['Long half-axis',2,5,4],
  stars:['Distance',1,5,2],radical:['Left endpoint',-4,4,0],
  multi:['Exponent',1,5,2,1],launch:['Launch speed (m/s)',1,9,6,.5],
  graphsys:['Second intercept',-4,5,3]
 }
 if(ranges[id])[label,lo,hi,start,step=.25]=ranges[id]
 el.innerHTML='<div class="algplot"><output></output><svg viewBox="0 0 320 250" role="img"></svg><label>'+label+' <b></b><input type="range" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+start+'"></label><p>'+args.caption+'</p></div>'
 const slider=el.querySelector('input'),svg=el.querySelector('svg')
 function paint(){
  const a=+slider.value,points=[],curves=[]
  let rule='',shape=''
  const X=x=>160+20*x,Y=y=>125-20*y
  const add=(r,...fs)=>{rule=r;curves.push(...fs)}
  const mark=(x,y)=>points.push([x,y])
  const round=x=>+x.toFixed(3)
  switch(id){
   case 'point':add('y = '+a+'(x − 1) + 2',x=>a*(x-1)+2);mark(1,2);break
   case 'absolute':add('y = |x − ('+a+')|',x=>Math.abs(x-a));mark(a,0);break
   case 'absbounds':add('|x| ≤ '+a+'   ·   ['+(-a)+', '+a+']',Math.abs,()=>a);mark(-a,a);mark(a,a);break
   case 'graphsys':add('y = x and y = '+a+' − x   ·   ('+a/2+', '+a/2+')',x=>x,x=>a-x);mark(a/2,a/2);break
   case 'quad':add('y = x² + ('+a+')   ·   '+(a>0?'No real zeros':'x = '+(a?'±':'')+round(Math.sqrt(-a))),x=>x*x+a);if(a<=0){mark(Math.sqrt(-a),0);mark(-Math.sqrt(-a),0)}break
   case 'vertex':case 'shift':add('y = (x − ('+a+'))² − 2',x=>square(x-a)-2);mark(a,-2);break
   case 'sqrtquad':add('x² = '+a+'   ·   x = '+(a?'±':'')+round(Math.sqrt(a)),square,()=>a);mark(Math.sqrt(a),a);mark(-Math.sqrt(a),a);break
   case 'exponential':add('y = '+a+'^x',x=>a**x);mark(0,1);mark(1,a);break
   case 'log':add('y = log base '+a+' of x',x=>Math.log(x)/Math.log(a));mark(1,0);mark(a,1);break
   case 'asym':add('y = 1 / (x − ('+a+'))',x=>1/(x-a));break
   case 'variation':add('xy = '+a,x=>a/x);mark(2,a/2);break
   case 'stars':add('b = 4/d²   ·   brightness ≈ '+round(4/(a*a)),x=>x>0?4/(x*x):NaN);mark(a,4/(a*a));break
   case 'radical':add('y = √(x − ('+a+'))',x=>Math.sqrt(x-a));mark(a,0);break
   case 'multi':add('y = x^'+a,x=>x**a);mark(0,0);break
   case 'launch':add('h = '+a+'t − 5t²   ·   peak '+round(a*a/20)+' m',t=>t>=0&&t<=a/5?a*t-5*t*t:NaN);mark(a/10,a*a/20);break
   case 'ellipse':case 'circle':{
    const b=id==='circle'?a:2,f=Math.sqrt(a*a-b*b)
    rule=id==='circle'?'x² + y² = '+round(a*a):'Foci at x = ±'+round(f)
    shape='<ellipse cx="160" cy="125" rx="'+20*a+'" ry="'+20*b+'" stroke="#8be2ce" stroke-width="2.5" fill="none"/>'
    mark(-f,0);mark(f,0);break
   }
   default:{const b=id==='line'?1:0;add('y = '+a+'x'+(b?' + 1':''),x=>a*x+b);mark(0,b);mark(1,a+b)}
  }
  el.querySelector('output').textContent=rule
  el.querySelector('b').textContent=a
  svg.setAttribute('aria-label',rule)
  let html=''
  for(let j=-8;j<=8;j++){
   const x=X(j),y=Y(j)
   html+='<path stroke="'+(j?'#303750':'#8695af')+'" d="M'+x+' 0v250 M0 '+y+'h320"/>'
   if(j&&j%2===0&&Math.abs(j)<=6)html+='<g fill="#bdc7e0" font-size="10"><text x="'+x+'" y="138">'+j+'</text><text x="144" y="'+y+'">'+j+'</text></g>'
  }
  curves.forEach((fn,i)=>{
   let path='',pen=false
   for(let n=-320;n<=320;n++){
    const x=n/40,y=fn(x)
    if(!Number.isFinite(y)||Math.abs(y)>7){pen=false;continue}
    path+=(pen?'L':'M')+X(x)+' '+round(Y(y));pen=true
   }
   html+='<path fill="none" stroke="'+(i?'#ffb776':'#8be2ce')+'" stroke-width="2.4" d="'+path+'"/>'
  })
  svg.innerHTML=html+shape+points.map(([x,y])=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4" fill="#ffb776"/>').join('')
 }
 slider.oninput=paint;paint()
})

// Reuse the same lesson order, quizzes and progress indicators in Orbit.
const algebraIds=ORDER.filter(id=>id.startsWith('alg-'))
const isAlgebraSite=SUBJ.name==='Algebra'
const defaultMap=mapHTML,defaultPage=pageHTML
const algebraUnit=id=>C[id].body.match(/<h2>(Unit [^<]+)/)[1]
mapHTML=function(){
 if(!algebraIds.includes(cur))return defaultMap()
 let last=''
 return algebraIds.map((id,i)=>{
  const unit=algebraUnit(id)
  const heading=unit===last?'':'<div class="lvl">'+unit+'</div>'
  last=unit
  return heading+'<button class="mi '+(id===cur?'on':'')+'" data-c="'+id+'"><i class="dot '+status(id)+'"></i>'+ (i+1)+' · '+esc(title(id))+'</button>'
 }).join('')
}
pageHTML=function(id){
 let html=defaultPage(id)
 const i=algebraIds.indexOf(id)
 if(i<0)return html
 const next=algebraIds[i+1]
 const path='<div id="reviewBox"></div><div class="algpath"><button id="reviewUnit">Unit review</button><span>Lesson '+(i+1)+' of '+algebraIds.length+'</span>'+(next?'<button data-c="'+next+'">Next · '+esc(title(next))+' →</button>':'<button data-c="alg-sign">Back to the start</button>')+'</div>'
 return html.replace('A wrong answer sends '+ 'you to that page.', 'A wrong answer offers a link to review that idea.').replace('</article>',path+'</article>')
}
if(isAlgebraSite){
 document.body.classList.add('algweb')
 const map=document.querySelector('nav.map'),btn=document.createElement('button')
 map.classList.add('algroute')
 btn.id='algmap';btn.textContent='Lessons'
 document.querySelector('header.top').append(btn)
 const input=document.createElement('input')
 input.type='search';input.placeholder='Find a lesson';input.className='algsearch';input.setAttribute('aria-label',input.placeholder)
 $('maplist').before(input)
 let topY=0
 btn.onclick=()=>{
  const open=document.body.classList.toggle('algmenu')
  btn.textContent=open?'Resume':'Lessons'
  if(open){topY=scrollY;window.scrollTo(0,0)}else window.scrollTo(0,topY)
 }
 input.oninput=()=>{
  const query=input.value.trim().toLowerCase()
  map.querySelectorAll('.mi').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(query))
  map.querySelectorAll('.lvl').forEach(b=>b.hidden=!!query)
 }
 map.addEventListener('click',e=>{
  if(!e.target.closest('.mi'))return
  input.value='';input.oninput()
  if(document.body.classList.contains('algmenu'))btn.click()
 },true)
}

// An independent mixed review never changes the learner's mastery markers.
function algebraReview(){
 const pool=algebraIds.filter(id=>algebraUnit(id)===algebraUnit(cur))
 for(let i=pool.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[pool[i],pool[j]]=[pool[j],pool[i]]
 }
 const ids=pool.slice(0,5),box=$('reviewBox')
 let at=0,correct=0,missed=[]
 function ask(){
  const id=ids[at],c=C[id]
  const choices=c.check.options.map((x,i)=>'<button class="opt" data-choice="'+i+'">'+x+'</button>').join('')
  box.innerHTML='<div class="q"><div class="tag">Unit review · '+(at+1)+' / '+ids.length+'</div><p>'+c.check.q+'</p><div class="opts">'+choices+'</div><div role="status"></div></div>'
  typeset(box)
  box.scrollIntoView({block:'center'})
  const buttons=box.querySelectorAll('[data-choice]')
  buttons.forEach(b=>b.onclick=()=>{
   buttons.forEach(t=>t.disabled=true)
   const ok=+b.dataset.choice===c.check.answer
   if(ok)correct++;else missed.push(id)
   b.classList.add(ok?'ok':'no')
   const feedback=box.querySelector('[role=status]')
   feedback.innerHTML='<p>'+(ok?'Correct. ':'Try this approach. ')+c.check.why+'</p><button class="lnk">'+(at+1===ids.length?'See results':'Next question →')+'</button>'
   typeset(feedback)
   feedback.querySelector('button').onclick=()=>{
    if(++at<ids.length)return ask()
    box.innerHTML='<p><strong>'+correct+' / '+ids.length+'</strong> '+(missed.length?'· Revisit these lessons':'· All correct')+'</p>'+missed.map(k=>'<button class="lnk" data-c="'+k+'">'+esc(title(k))+'</button>').join(' ')
   }
  })
 }
 ask()
}
document.addEventListener('click',event=>{
 if(event.target.closest('#reviewUnit'))algebraReview()
})
