function landscape(){
 const c=document.querySelector('canvas'),g=c.getContext('2d'),w=c.width=1800,h=c.height=Math.round(1800*innerHeight/innerWidth),y=h*.64;
 let seed=312,rand=()=> (seed=seed*16807%2147483647)/2147483647;
 let sky=g.createLinearGradient(0,0,0,y);
 ['#09172f','#23385b','#53618a','#bc8996','#ffd0a3'].forEach((v,i)=>sky.addColorStop(i/4,v));
 g.fillStyle=sky;g.fillRect(0,0,w,y+1);
 for(let i=0;i<540;i++){g.fillStyle='rgba(255,246,223,'+rand()*.75+')';g.beginPath();g.arc(rand()*w,rand()*y*.69,rand()*1.45,0,7);g.fill()}
 for(let j=0;j<5;j++){
 g.fillStyle=['#8e7489','#635e7b','#434e6b','#253955','#112840'][j];
 let noise=Array.from({length:1024},rand);
 for(let x=0;x<w;x++){
 let u=x/w,n=0;
 for(let k=3;k<500;k*=2){let a=u*k,b=Math.floor(a);n+=((noise[k+b]-.5)*(1-a+b)+(noise[k+b+1]-.5)*(a-b))/Math.pow(k,.72)}
 let top=y*(.82+j*.051-Math.abs(2*u-1)*(.32-j*.034)+n*.32+.044*Math.sin(u*10+j*4));
 g.fillRect(x,top,1,y-top+1);
 if(j>=3&&rand()<.21){let size=(4+rand()**3*39)*(j-2)*Math.min(1,h/1100);
 for(let t=0;t<size;t++){let r=t*(.045+rand()*.12);g.fillRect(x-r,top-size+t,r*2+1,2)}}
 }}
 const source=document.createElement("canvas");source.width=w;source.height=h;source.getContext("2d").drawImage(c,0,0);for(let i=0;i<h-y;i++){
 let d=i/(h-y),offset=(rand()-.5)*(5+65*d);
 g.drawImage(source,0,y-2-i*.93,w,1,offset-40,y+i,w+80,1.5);
 g.fillStyle='rgba(5,22,43,'+(.32+rand()*.12+d*.51)+')';g.fillRect(0,y+i,w,1.1)
 }
}
landscape();window.addEventListener('resize',landscape)
