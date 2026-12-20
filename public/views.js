'use strict';
const Views=(()=>{
 const {PI,TAU,clamp,seed,canvas,ramp,gradient,rect,circle,poly,line,halo,neon,star,btc,eth,candles,city,coin,tweet}=Art
 const sprites={}
 for(let k of ['side']){let m=new Image();m.src=k+'.webp';sprites[k]=m}
 let w,h,ratio,isMobile,background,skyline,scenery,cache=[],floor
 const msg=['HODL','WAGMI','GM','WEN LAMBO','1 BTC = 1 BTC','STILL HERE','GMI','HYPERLIQUID','NOT YOUR KEYS','ZOOM OUT','SEND IT','HAVE FUN STAYING POOR','ATH','DCA','TO THE MOON']
 function resize(W,H,P){
  w=W;h=H;ratio=P;isMobile=w/h<.9;scenery=null;cache=[]
 }
 function reset(){
  floor=(isMobile?.697:.784)*h
  background=canvas(Math.round(w*ratio),Math.round(h*ratio))
  let bg=background.getContext('2d',{alpha:false});bg.scale(ratio,ratio)
  city(bg,w,h,w*.5,floor,true,isMobile)
   rect(bg,0,floor,w,h-floor,'#160c32')
   rect(bg,0,0,w,h,gradient(bg,0,h,[[0,'#000421b0'],[.32,'#28095344'],[.78,'#e636310a'],[1,'#251244']]))
   skyline=canvas(1800,480)
   const b=skyline.getContext('2d'),rand=seed(1641)
   for(let x=0;x<1800;){
    let width=Math.min(1800-x,44+rand()*125),height=100+rand()*311,y=480-height
    rect(b,x,y,width,height,'#12102e');rect(b,x+1,y+2,width*.23,height,'#32194d')
    line(b,x,y,x+width,y,'#844774',3)
    for(let i=4;i<width-3;i+=8)for(let j=10;j<height-5;j+=10)if(rand()<.56)rect(b,x+i,y+j,5,4,rand()>.92?'#ffa858':rand()>.5?'#a9427f':'#3a3982')
    if(width>80){rect(b,x+10,y+12,width-20,75,'#091129')
     if(rand()>.44)candles(b,x+10,y+12,width-20,68,rand)
     else if(rand()>.5)btc(b,x+width*.5,y+48,33,'#ffb31d')
     else eth(b,x+width*.5,y+48,32,'#99a0ff')
    }
    x+=width+rand()*20
   }
  scenery=true
 }
 function actor(c,r,x,y,H){
  c.save();c.translate(x,y-H*.5);c.rotate(.13*r.side)
  if(r.power>0){
   halo(c,0,0,H*.79,'#23ffb2b0')
   c.lineWidth=H*.012;c.strokeStyle='#7bfff2';c.beginPath();c.ellipse(0,0,H*.375,H*.609,0,0,TAU);c.stroke()
  }
  if(r.inv>.16&&r.inv<1.46)c.globalAlpha=.71+.29*Math.cos(r.t*35)
  Cinema.runner(c,r,H,sprites.side,true)
  c.restore()
  for(const ob of r.fx){
   const t=r.t-ob.t,life=1-t/ob.life
   if(life<0)continue
   c.globalAlpha=life;c.fillStyle=ob.color
   const xx=x+H*(ob.vx*t-t*1.1),yy=y-H*(Math.min(ob.y,.65)+ob.vy*t-t*t*2.22)
   if(ob.gem)star(c,xx,yy,ob.r*H,ob.color)
   else rect(c,xx,yy,H*ob.r*1.42,H*ob.r,ob.color)
  }
  c.globalAlpha=1
 }
 function effect(c,r){
  if(r.flash>0||r.turbo>0){
   const red=r.flash>0
   let g=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,Math.hypot(w,h)*.53)
   g.addColorStop(.12,'#ffffff00');g.addColorStop(1,red?'#ff123b':'#43ffe1')
   c.globalAlpha=red?r.flash*1.95:r.turbo;c.fillStyle=g;c.fillRect(0,0,w,h);c.globalAlpha=1
  }
 }
 function gate(c,id,x,y,W,H){
  rect(c,x-W/2,y-H,W,H,'#28162b')
  for(let i=0;i<19;i++){let u=x-W*.49+i*W*.051
   poly(c,[u,y-H*.04,u+W*.022,y-H*.04,u+W*.05,y-H*.96,u+W*.028,y-H*.96],'#fe6c15')
  }
  const pw=Math.min(W*.81,4.5*H)
  rect(c,x-pw/2,y-H,pw,H,'#361830')
  neon(c,x-W*.5,y-H,x+W*.5,y-H,'#ff8f1e',H*.07)
  rect(c,x-W*.5,y-H*.055,W,H*.055,'#ff9327')
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff1b7';c.font=H*.58+'px Cond,sans-serif'
  c.fillText(GATES[id][0],x,y-H*.46,pw*.9)
  const sz=Math.min(W*.15,H*.7)
  for(let dx of W/H>4?[-.32,0,.32]:[0]){
   let m=x+W*dx,b=y-H*1.165
   poly(c,[m-sz*.5,b,m,b-sz*.4,m+sz*.5,b,m+sz*.5,b+sz*.235,m,b-sz*.14,m-sz*.5,b+sz*.235],'#fff793')
  }
 }
 function post(c,id,x,y,W){
  if(!cache[id])cache[id]=tweet(...POSTS[id].slice(0,2),id)
  halo(c,x,y,W*.75,'#ff194c83',.22)
  for(let i of [-1,1])rect(c,x+i*W*.39-W*.01,y-W*.16,W*.025,W*.16,'#fa3671')
  neon(c,x-W*.5,y,x+W*.5,y,'#ff145b',W*.014)
  c.drawImage(cache[id],x-W*.5,y-W*.662,W,W*.568)
 }
 function side(c,r){
  if(!scenery)reset()
  c.drawImage(background,0,0,w,h)
  const U=Math.min(h*.096,w*.122),H=2.3*U,px=w*(isMobile?.2:.232),mx=Math.min(w*.032,h*.063),X=n=>px+(n-r.d)*mx,Y=n=>floor-U*n
  Market.chart(c,w,h,r,floor,px,mx)
  Raids.fireworks(c,r,w,h,floor)
  const bandH=h*.266,bandW=bandH*3.75
  c.globalAlpha=.52
  for(let x=-r.d*mx*.23%bandW;x<w;x+=bandW)c.drawImage(skyline,x,floor-bandH,bandW,bandH)
  c.globalAlpha=1
  const tint=ACCENTS[r.zone]
  const boost=r.zone===5
  for(let i=0;i<7;i++){
   const a=(r.t*(boost?.56:.27)+.154*i)%1,yy=floor-h*(.148+(i%3)*.035)
   const xx=w*(1.14-1.35*a)
   halo(c,xx,yy,h*.055,tint+'85',.27)
   line(c,xx,yy,xx+w*.068,yy,tint+'b1',2.7)
   poly(c,[xx,yy,xx+h*.028,yy-h*.007,xx+h*.02,yy+h*.004],'#e7ffff')
  }
  for(let i=-3;i<Math.ceil(w/(U*2.7))+2;i++){
   const x=i*U*2.7-((r.d*mx*.48)%(U*2.7)),y=floor-U*1.22
   line(c,x,floor,x,y,'#11132f',U*.048);neon(c,x,y,x+U*.25,y,tint,U*.032)
   halo(c,x,y,U*.53,'#6cefff83')
  }
  rect(c,0,floor,w,h-floor,gradient(c,floor,h,[[0,'#422266'],[.16,'#211737'],[.9,'#09051c']]))
  for(let i=-1;i<w/(mx*4)+2;i++){
   const n=Math.floor(r.d/4)+i,x=i*mx*4-r.d*mx%(mx*4),b=mx*4
   rect(c,x,floor+U*.28,b-2,h*.31,'#120f2a')
   rect(c,x,floor+U*.31,b-3,U*.056,'#764179')
   rect(c,x+b*.05,floor+U*.39,b*.9,U*.03,'#472151')
   for(let j=0;j<8;j++){
    let yy=floor+U*(.65+j*.29)
    for(let k=0;k<7;k++)if(Math.sin(87*n+j*1.45+k*8.3)>.02)rect(c,x+b*(k+.5)/8,yy,.09*b,.144*U,(k+j+n)%6===0?'#e98948':'#453460')
   }
  }
  for(let i=-2;i<w/(mx*4)+1;i++){
   const n=Math.floor(r.d/4)+i,x=i*mx*4-r.d*mx%(mx*4),b=mx*4
   if(n%4===1){
    rect(c,x,floor+U*.48,b*1.53,U*.81,'#ff387e')
    rect(c,x+2,floor+U*.48+2,b*1.53-4,U*.81-4,'#180b29')
    c.textAlign='center';c.textBaseline='middle';c.font=U*.49+'px Cond';c.fillStyle='#ffb9cf';c.fillText(msg[(Math.abs(n)+9)%msg.length],x+b*.765,floor+U*.91,b*1.4)
   }
  }
  neon(c,0,floor,w,floor,tint,U*.054);line(c,0,floor+U*.149,w,floor+U*.149,'#b476fd',U*.046)
  for(const pl of r.pads){
   let x=X(pl.start),width=mx*(pl.end-pl.start),y=Y(pl.h)
   if(x>w||x+width<0)continue
   for(let i=0;i<6;i++){
    const dx=width/6,xx=x+i*dx,low=floor-y,b=low*(.33+.29*Math.sin(i*2.7+r.t*3.42+pl.start))
    const col=i%4===2?'#ff5176':'#45efc0'
    rect(c,xx+.09*dx,y+.15*U,dx*.82,b,col+'50')
    line(c,xx+.5*dx,y+.15*U,xx+.5*dx,y+.15*U+b*1.21,col+'a5',1.35)
   }
   if(pl.upper){
    rect(c,x,y-U*.25,width,U*.24,'#f4b03678')
    neon(c,x,y-U*.25,x+width,y-U*.25,'#ffc447',U*.029)
    rect(c,x,y+U*.22,width,U*.46,'#0e2338')
    c.font='italic 800 '+U*.43+'px Race';c.textAlign='center';c.fillStyle='#ffda75';c.textBaseline='middle'
    c.fillText('DCA   ×3',x+width/2,y+.46*U,width*.91)
   }
   rect(c,x,y,width,U*.24,'#110e20',U*.048)
   neon(c,x,y,x+width,y,'#48ffcb',U*.048)
   rect(c,x+2,y+.13*U,width-4,U*.044,'#14736b')
   for(let k=0;k<4;k++)rect(c,x+width*(k+.2)/4,y+.09*U,width*.135,.052*U,'#61ffe0')
   halo(c,x+width*.5,y,width*.7,'#38fede20',.21)
  }
  const list=r.items.filter(o=>!o.broken&&X(o.at)>-4*U&&X(o.at)<w+U*2)
  for(let o of list.filter(o=>o.type!=='coin'&&o.type!=='rescue')){
   const x=X(o.at)
   if(o.type==='hole'){
    let ww=mx*4.1
    if(o.split){
     const t=(o.at-r.d)/r.speed,p=clamp((1.49-t)/.96)
     ww=mx*(2*o.radius+.27)*(.06+.94*p*p)
     for(const side of [-1,1]){
      const lx=x+side*ww*.5
      neon(c,lx,floor,lx,floor+h*.24,'#ffe262',U*.046)
      for(let j=0;j<7;j++){
       const a=((r.t*1.2+j*.7)%1),sx=lx-side*a*ww*.22
       const sy=floor+U*(.22+a*a*3)
       rect(c,sx,sy,U*.11,U*.15,'#ffa041')
      }
     }
     if(p<.68){
      const a=U*.25
      for(let h=-3;h<=3;h++)line(c,x+h*a,floor-a*.36,x+h*a+.14*U,floor+.04*U,'#ffb629',.05*U)
     }
    }
    rect(c,x-ww*.5,floor-U*.025,ww,h-floor,gradient(c,floor,h,[[0,'#2c0927'],[1,'#ec2551']]))
    for(let k=0;k<5;k++){
     const xx=x-ww*.5+k*ww*.2
     poly(c,[xx,floor+U*.45,xx+.1*ww,floor+.04*U,xx+.2*ww,floor+U*.45],'#ff3a64')
    }
    c.fillStyle='#ffc4da';c.textAlign='center';c.textBaseline='middle';c.font=U*.42+'px Cond';c.fillText(o.split?'HALVING':'RUG',x,floor+.9*U,ww*.8)
   }else if(o.type==='post')post(c,o.id,x,floor,2.02*U)
   else if(o.high){
    const yy=floor-U*2.5,ww=1.38*U
    rect(c,x-ww/2,yy,ww,floor-yy,gradient(c,yy,floor,[[0,'#ff8b38'],[.18,'#ed374f'],[1,'#8a0937']]))
    for(let n=0;n<5;n++){
     const a=yy+U*((r.t*1.4+n*.46)%2.3)
     poly(c,[x-.47*ww,a,x,a-.14*U,x+.47*ww,a,x+.47*ww,a+.14*U,x,a,x-.47*ww,a+.14*U],'#34082d73')
    }
    rect(c,x-ww*.5,yy+.82*U,ww,.96*U,'#1b0f24')
    c.fillStyle='#ffdf70';c.textAlign='center';c.textBaseline='middle';c.font=.38*U+'px Cond'
    c.fillText('DOUBLE',x,yy+1.09*U,ww*.89);c.fillText('JUMP',x,yy+1.52*U,ww*.8)
    neon(c,x-ww*.52,yy,x+ww*.52,yy,'#ffa427',.067*U)
   }else gate(c,o.id,x,floor,1.81*U,.77*U)
  }
  for(let o of list.filter(o=>o.type==='coin')){
   const x=X(o.at),y=Y(o.h)
   if(o.fomo||o.premium){
    halo(c,x,y,U*.78,o.fomo?'#ff36eaa6':'#ffe657ad')
    if(o.fomo){
     rect(c,x-.74*U,y-.89*U,1.48*U,.53*U,'#ff39b7',.09*U)
     c.font='italic 800 '+U*.38+'px Race';c.textAlign='center';c.fillStyle='#fff';c.textBaseline='middle'
     c.fillText('FOMO',x,y-.62*U,U*1.3)
    }
   }
   coin(c,x,y,Math.min((o.fomo?.382:o.premium?.325:.26)*U,mx*1.12),Math.sin(o.at+r.t*3.1),.1)
  }
  for(let o of list.filter(o=>o.type==='rescue')){
   const x=X(o.at),y=Y(o.h)+Math.sin(r.t*6)*U*.056,d=U*.33
   halo(c,x,y,d*2.18,'#35fccdbe')
   poly(c,[x,y-d*1.22,x+d,y,x,y+d*1.22,x-d,y],'#6bffdb')
   poly(c,[x,y-d*.93,x+d*.76,y,x,y+d*.93,x-d*.76,y],'#083146')
   rect(c,x-d*.49,y-d*.14,.98*d,.28*d,'#affff6')
   rect(c,x-d*.14,y-d*.49,.28*d,.98*d,'#affff6')
  }
  const ground=r.pads.reduce((acc,pl)=>r.d>=pl.start&&r.d<=pl.end&&r.y>=pl.h-.01?Math.max(acc,pl.h):acc,0)
  halo(c,px,Y(ground),H*.4,'#08021cd9',.11)
  if(r.jumpT>0){
   const ay=Y(r.y)-H*.49
   for(let j=0;j<9;j++){
    const q=(j*.71+r.t*3.92)%1
    line(c,px-H*(.17+q*.48),ay+H*(j/15-.24),px-H*(.29+q*.67),ay+H*(j/15-.24+r.vy*.013),tint+'91',.017*U)
   }
  }
  actor(c,r,px,Y(r.y),H)
  effect(c,r)
 }
 return {sprites,resize,side}
})()
