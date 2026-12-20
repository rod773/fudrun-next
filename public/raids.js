'use strict'
const Raids=(()=>{
 const {PI,TAU,clamp,seed,rect,gradient,circle,halo,poly,star,line,neon}=Art
 const rand=seed(1776),dust=Array.from({length:110},()=>[rand(),rand(),rand(),rand()])
 const move=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const text=(c,str,x,y,h,w,col='#fff')=>{
  c.font='italic 800 '+h+'px Race, Impact, sans-serif';c.textAlign='center';c.textBaseline='middle'
  c.fillStyle=col;c.fillText(str,x,y,w)
 }
 function disc(c,x,y,rx,ry,col){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=col;c.fill()
 }
 function drone(c,t,p){
  const eye=10*Math.sin(t*2.7)
  for(const dir of [-1,1]){
   c.save();c.scale(dir,1);c.rotate(.08*Math.sin(7*t)+p*.08)
   poly(c,[6,-5,103,-41,83,2,36,30],'#120f32')
   poly(c,[20,-7,103,-41,64,-5,32,2],'#b9edff')
   poly(c,[32,2,64,-5,103,-41,83,2,36,23],'#4b4d89')
   neon(c,37,17,84,-3,'#ff2362',3)
   for(let i=0;i<3;i++){
    const x=60+i*10,y=10-i*4,h=14+22*(.5+.5*Math.sin(t*23+i))*(.3+p)
    poly(c,[x-4,y,x+5,y-3,x+1,y+h],'#52e3ff9b')
   }
   c.save();c.translate(92,-24);c.rotate(-.26)
   rect(c,-8,-6,28,15,'#221336',7)
   disc(c,6,-7,34,6,'#c5efff8c')
   const f=38*Math.cos(t*42)
   line(c,6-f,-8,6+f,-6,'#fbffff',2.2);c.restore()
   c.restore()
  }
  circle(c,0,0,43,'#dbecff');circle(c,0,2,43,'#39234c')
  circle(c,0,2,37,'#05071d')
  for(let i=0;i<16;i++){
   const a=t*1.56+i*TAU/16
   c.beginPath();c.arc(0,0,33,a,a+.249);c.strokeStyle=i%4===0?'#fff':'#ff3264';c.lineWidth=3;c.stroke()
  }
  halo(c,eye,0,46+p*17,'#ff275eed')
  circle(c,eye,0,20,'#fa1c54');circle(c,eye,0,13,'#631a57')
  circle(c,eye,0,8+p*5,'#fff3cd');star(c,eye-3,-4,8+12*p)
 }
 function mask(c,t,p){
  const tilt=7*Math.sin(1.94*t)
  c.save();c.transform(1,tilt*.008,tilt*.006,1,0,0)
  for(let sign of [-1,1]){
   c.save();c.scale(sign,1)
   poly(c,[0,-47,60,-34,54,14,0,64],'#301422')
   poly(c,[0,-42,35,-33,70,-62,50,-11,0,2],sign>0?'#f9a43a':'#ffe8a4')
   poly(c,[0,-42,17,-18,0,27],sign>0?'#bf4f13':'#ffcc40')
   poly(c,[0,23,50,-1,41,23,0,61],'#f79616')
   poly(c,[50,-2,19,11,34,23,49,13],'#ffde6c')
   poly(c,[0,35,38,19,19,42,0,48],'#391333')
   for(let i=1;i<=4;i++)line(c,i*6,34-2.46*i,i*6,45-i*2.15,'#ffd358',2.5)
   poly(c,[8,-5,46,-18,30,-1,17,3],'#29152d')
   neon(c,13,-3,36,-11,sign>0?'#00ffc2':'#ff1951',4)
   c.translate(85+p*8,15+Math.sin(t*4+sign)*13)
   for(let i=0;i<3;i++){
    const col=sign>0?'#40ffc6':'#ff4874',y=14*Math.sin(t*5+i)
    rect(c,i*11,y-11,7,23,col)
    line(c,i*11+3,y-25,i*11+3,y+22,col,1.5)
   }
   c.restore()
  }
  c.restore()
 }
 function whale(c,t,p){
  // Twin fins, a segmented fluke and a luminous ridged belly.
  c.save();c.rotate(-.10+.082*Math.sin(t*3)-p*.17)
  const k=17*Math.sin(t*5.1)+14*p
  c.beginPath();c.moveTo(-91,17);c.bezierCurveTo(-108,-66,-19,-64,29,-21)
  c.quadraticCurveTo(67,15,98,-13+k);c.quadraticCurveTo(68,48,3,46)
  c.quadraticCurveTo(-59,50,-91,17)
  c.fillStyle=gradient(c,-52,42,[[0,'#dcffff'],[.19,'#4cb7ed'],[.62,'#12448b'],[1,'#050f46']]);c.fill()
  c.beginPath();c.moveTo(-92,11);c.quadraticCurveTo(-33,51,33,6);c.quadraticCurveTo(-19,85,-92,17);c.fillStyle='#a8efff';c.fill()
  for(let j=0;j<5;j++){
   c.beginPath();c.moveTo(-78+j*8,20+j*2);c.quadraticCurveTo(-37+j*4,45+j*3,0+j*6,27-j*3);c.lineWidth=1.9;c.strokeStyle='#285993';c.stroke()
  }
  poly(c,[2,1,42,13,55,41,17,32,-7,20],'#173071')
  line(c,-6,18,54,41,'#56bdfa',2.1)
  c.save();c.translate(90,k-8);c.rotate(.4*Math.sin(t*4))
  poly(c,[-9,6,-32,-5,-49,-33,-15,-27,0,-10,15,-34,43,-43,29,-8,0,6],'#2379bd')
  poly(c,[-49,-33,-15,-27,-3,-16,14,-34,43,-43,14,-16,0,-6],'#87e8ff')
  c.restore()
  halo(c,-48,-2,23,'#fe205cee');neon(c,-57,-6,-37,-1,'#fe255a',5)
  for(let i=0;i<32;i++){
   const [a,b,v,f]=dust[i],u=(f+t*1.75)%1
   const x=-16+(a-.5)*89*u,y=-37-(12+v*33)*Math.sin(u*3.1)
   circle(c,x,y,1+b*1.6,'#d2fbff')
  }
  c.restore()
 }
 function sky(c,w,h,r,hy,mid,pan,L,project,front,curve){
  if(!r.boss)return
  const t=move?r.t:0,m=Math.min(h,w),mobile=w/h<.9
  const p=(r.d-r.base)/(r.edge-r.base),q=clamp((r.edge-r.d-3)/10)
  const ob=r.items.find(o=>!o.done&&(o.type==='liq'||o.tidal||o.fake)&&o.at>r.d)
  const a=ob?clamp(1-(ob.at-r.d)/r.speed/1.33):0
  const col=r.zone===2?'#ff315f':r.zone===4?'#ffce42':'#79efff'
  const x=mid+Math.sin((r.d-r.base)*.041)*(mobile?.18*w:.206*w)
  const y=hy-m*(mobile?.142:.083)+m*Math.sin(t*3.8)*.009
  const z=(mobile?.00135:.00104)*m*(1+.047*a)*(.66+.34*clamp(p*14))
  c.save();c.globalAlpha=q
  if(ob&&a>0){
   for(const o of r.items){
    if(o.at!==ob.at||o.type==='coin'||o.done||o.tidal||r.zone===6)continue
    const f=project(o.at-r.d),xx=mid+(L*r.orderLane(o)+pan)*f+curve(f),yy=hy+(front-hy)*f-L*.61*f
    c.save();c.globalAlpha=q*(.28+.65*a)
    if(r.zone===2)neon(c,x,y,xx,yy,col,m*.0031)
    else if(o.fake){
     line(c,x,y,xx,yy,col+'ac',2.2)
     for(let j=0;j<5;j++)star(c,x+(xx-x)*((j/5+t*1.4)%1),y+(yy-y)*((j/5+t*1.4)%1),.006*m,col)
    }
    c.restore()
   }
  }
  halo(c,x,y,m*.23,'#0c0734dc',.63);halo(c,x,y,m*.17,col+'55',.52)
  c.translate(x,y);c.scale(z,z)
  if(r.zone===2)drone(c,t,a)
  if(r.zone===4)mask(c,t,a)
  if(r.zone===6)whale(c,t,a)
  c.restore()
 }
 function wave(c,w,h,r,x,y,bw,f){
  const b=bw*1.52,k=bw*.4
  halo(c,x,y,b*1.27,'#00d5ff8c',.29)
  const fill=gradient(c,y-k*1.22,y,[[0,'#dbffff'],[.37,'#00ddfc'],[.94,'#28377e']])
  for(let j=0;j<32;j++){
   const xx=x-b+j*b/16,v=.68+.13*Math.sin(j*.52+r.t*8)+.084*Math.sin(j*1.84+r.t*12)
   rect(c,xx,y-k*v,b/16+1,k*v,fill)
   circle(c,xx,y-k*v,k*.135,'#a5f6ff')
   if(j%2===1)circle(c,xx+k*.15,y-k*(v+.26+.15*Math.cos(j+r.t*9)),k*.044,'#bbfdff')
  }
  rect(c,x-.71*b,y-k*.84,b*1.42,k*.81,'#051733',k*.076)
  neon(c,x-b,y,x+b,y,'#60ddff',k*.062)
  text(c,document.documentElement.lang==='fr'?'VAGUE   /   SAUTE !':'WAVE   /   JUMP!',x,y-.45*k,k*.52,b*1.34,'#d2fdff')
 }
 function storm(c,w,h,r,hy,front,L,pan){
  if(r.zone===0){
   const gust=move?Math.pow(Math.sin(r.d/21),2):.20
   c.save()
   rect(c,0,0,w,front,gradient(c,hy*.38,hy+h*.31,[[0,'#ddfaff00'],[.43,'#e1f5ff'+Math.round(48+83*gust).toString(16)],[1,'#dbf5ff00']]))
   for(const [u,v,a,b] of dust){
    const k=(u+(move?r.t:0)*(.15+a*.37))%1
    const x=k*(w+200),y=((v+(move?r.t:0)*.23)%1)*h
    line(c,x,y,x-(4+b*52)*gust,y-5-18*gust,'#daf4ff66',.6+1.75*a)
   }
   for(let j=0;j<17;j++){
    const f=((r.d*.029+j*.168)%1)**2,x=w/2+f*(pan+L*((j*6.36)%2.75-1.38)),y=hy+f*(front-hy)
    line(c,x,y,x+(x-w/2)*.062,y+(y-hy)*.062,'#b4eaff67',.4+1.52*f)
   }
   c.restore()
  }
  if(r.zone!==6)return
  const y=front+h*.035
  for(let i=0;i<17;i++){
   const x=i*w/16,w0=w*.073,drop=move?Math.sin(17*r.t+i*.73):0
   const b=y+drop*h*.024
   poly(c,[x-w0*.5,h,x-w0*.5,b+h*.05,x-w0*.32,b+h*.026,x+w0*.28,b,x+w0*.58,b+h*.044,x+w0*.63,h],'#0b0419')
   neon(c,x-w0*.33,b+h*.026,x+w0*.28,b,'#fe225b',h*.0037)
   if(!move)continue
   const p=(i*.36+r.t*2.14)%1,sz=w0*(.18+.33*p)
   c.save();c.translate(x,b+h*.025+p*p*h*.183);c.rotate((p-.5)*i*.84)
   rect(c,-sz,-sz*.5,sz*1.73,sz*.85,i%2?'#5f2540':'#301837')
   rect(c,-sz,-sz*.5,sz*1.73,sz*.14,'#f03a5d');c.restore()
  }
 }
 function fireworks(c,r,w,h,floor){
  if(!move||r.zone!==5)return
  for(let i=0;i<5;i++){
   let k=(r.t*.52+i*.61)%1,m=Math.min(w,h)
   const u=m*k*.28,x=w*(.1+.20*i),y=floor*(.29+.3*((i*.723)%1))+k*k*m*.11
   if(k>.88)continue
   c.save();c.globalAlpha=(1-k)*.97
   for(let j=0;j<31;j++){
    const a=TAU*j/31,q=Math.sin(a),b=Math.cos(a),d=u*(j%2?.73:1)
    if(j%3===0){
     const cx=x+d*b,cy=y+d*q,s=m*(.006+.008*(j%4)/3)*Math.min(1,k*7)
     line(c,cx,cy-2.3*s,cx,cy+2.2*s,'#b9ffe9',Math.max(1,s*.21))
     rect(c,cx-s*.5,cy-s*1.26,s,s*2.44,'#25ffad')
     rect(c,cx-s*.5,cy-s*1.26,s,s*.33,'#e8fff7')
    }else line(c,x+d*b,y+d*q,x+d*b*.87,y+d*q*.87,['#ff75ed','#ffdd72','#99ffe8'][i%3],m*.003)
   }
   c.restore()
  }
 }
 return {sky,wave,storm,fireworks}
})()
