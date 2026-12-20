'use strict';
const Idle=(()=>{
 const body=new Image(),head=new Image(),pos=[[-0.00087, 1.66252], [0.00266, 1.66447], [0.00613, 1.66611], [0.00935, 1.66727], [0.01212, 1.66781], [0.01426, 1.66769], [0.01569, 1.66695], [0.01644, 1.66571], [0.01658, 1.66414], [0.01615, 1.66248], [0.01514, 1.66099], [0.01355, 1.6599], [0.0114, 1.65937], [0.00876, 1.65946], [0.00572, 1.66013], [0.00243, 1.66122], [-0.00098, 1.66252], [-0.0044, 1.66379], [-0.00772, 1.66479], [-0.01085, 1.66536], [-0.01364, 1.66538], [-0.01592, 1.66484], [-0.01756, 1.66377], [-0.01849, 1.6623], [-0.01871, 1.66064], [-0.01826, 1.65903], [-0.01719, 1.65772], [-0.01552, 1.65694], [-0.01332, 1.65685], [-0.01065, 1.65748], [-0.00762, 1.65877], [-0.00433, 1.66053]]
 body.src='bodies.webp';head.src='faces.webp'
 let cursor=null,gx=0,gy=0,pressed=false
 const point=e=>{if(document.body.dataset.scene==='menu')cursor=[e.clientX,e.clientY]}
 window.addEventListener('pointermove',point,{passive:true})
 window.addEventListener('pointerdown',point,{passive:true})
 window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')cursor=null})
 document.documentElement.addEventListener('pointerleave',()=>cursor=null)
 window.addEventListener('blur',()=>cursor=null)
 function draw(c,t,x,y,H,focus=0){
  const pp=H/1.988,f=t*9%32,k=Math.floor(f),k2=(k+1)%32,u=f-k
  const xx=x+(pos[k][0]*(1-u)+pos[k2][0]*u)*pp
  const zz=pos[k][1]*(1-u)+pos[k2][1]*u
  const hy=y-zz*pp
  let ax=0,ay=0
  if(cursor){
   ax=8.4*Math.tanh((cursor[0]-xx)/(H*.432))
   ay=3.1*Math.tanh((cursor[1]-hy+.167*pp)/(H*.36))
  }
  if(!focus){gx+=(ax-gx)*.28;gy+=(ay-gy)*.26}
  let tx=Math.max(0,Math.min(16,Math.round(gx*(1-focus))+8)),ty=Math.max(0,Math.min(6,Math.round(gy*(1-focus))+3))
  c.save();c.translate(x,y);c.scale(1,.194)
  const glow=c.createRadialGradient(0,0,.08*pp,0,0,pp*.65)
  glow.addColorStop(0,'#0d0519ee');glow.addColorStop(.57,'#1009289e');glow.addColorStop(1,'#843ef600')
  c.fillStyle=glow;c.fillRect(-pp*.65,-pp*.65,pp*1.3,pp*1.3)
  for(let j=0;j<3;j++){
   c.beginPath();c.arc(0,0,pp*(.42+j*.038),0,Math.PI*2)
   c.lineWidth=j===0?pp*.01:pp*.005;c.strokeStyle=['#ffeeaf','#ff902d','#ffaa4859'][j];c.stroke()
  }
  for(let i=0;i<6;i++){c.beginPath();c.arc(0,0,pp*.523,i*Math.PI/3-t*.45,i*Math.PI/3+.64-t*.45);c.lineWidth=pp*.013;c.strokeStyle='#ff995caa';c.stroke()}
  c.restore()
  if(!body.naturalWidth||!head.naturalWidth){return}
  const crop=Math.max(0,Math.round((1.66-zz+.074)*400)),s=pp/400
  c.drawImage(body,(k%8)*384,Math.floor(k/8)*688+crop,384,688-crop,x-.48*pp,y+(.06-1.72)*pp+crop*s,384*s,(688-crop)*s)
  c.drawImage(head,tx*224,ty*224,224,206,xx-.28*pp,hy-.43*pp,224*s,206*s)
 }
 return {draw,body,head}
})()
