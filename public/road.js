'use strict';
const Road=(()=>{
 const {PI,TAU,clamp,seed,canvas,ramp,gradient,rect,circle,poly,line,halo,neon,star,btc,eth,candles,city,coin,tweet}=Art
 const sky=document.getElementById('sky'),screen=document.getElementById('track')
 const ctx=screen.getContext('2d'),sc=sky.getContext('2d',{alpha:false})
 const hero=Idle.body,sheet=new Image()
 sheet.src='runner.webp'
 let w,h,pr,small,mid,hy,H,L,heroMode,fp,span,front,dust=[],caches=[],menuTweet,menuBitmap
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const flyers=['HYPERLIQUID','GM','HODL','BTFD','₿','1 BTC = 1 BTC','GN','NGMI','DEGEN','FUNDS SAFU','21M MAX','ZOOM OUT','WAGMI','ETH','SER','NO FUD','WEN LAMBO','SEND IT','HALVING','STILL HERE']
 // Select a smaller drawing buffer on devices that repeatedly miss their frame budget.
 // Keep coordinates, UI and the shared 120 Hz simulation independent of this scale.
 let pixelLimit=2300
 function budget(n){pixelLimit=Math.min(pixelLimit,n)}
 function size(isMenu){
  if(isMenu){wasStunt=false;cutShot=null}
  heroMode=isMenu;w=window.innerWidth;h=window.innerHeight;pr=Math.min(window.devicePixelRatio||1,1.8,(isMenu?2300:pixelLimit)/Math.max(w,h))
  small=w/h<=.9;mid=isMenu?small?w*.59:w/2+Math.min(w*.181,h*.295):w*.5
  hy=isMenu?h*(small?.58:.615):h*(small?.315:.338)
  fp=small?12.3:10.5;front=h*(isMenu?.961:small?.817:.844)
  H=(isMenu?1:Math.min(1,w/h*1.85))*h
  L=isMenu?Math.min(w*.31,h*.37):Math.min(w*.301,h*.287)
  span=isMenu?L*1.65:L*1.61
  for(let q of [sky,screen]){q.width=Math.round(w*pr);q.height=Math.round(h*pr);q.getContext('2d').setTransform(pr,0,0,pr,0,0)}
  Views.resize(w,h,pr);city(sc,w,h,mid,hy,isMenu,small)
  const rng=seed(2100)
  dust=Array.from({length:80},()=>[rng(),rng(),rng(),rng()])
  const a=gradient(sc,hy,h,[[0,'#7d365c'],[.028,'#592963'],[.13,'#342160'],[.53,'#211947'],[1,'#0d0d23']])
  rect(sc,0,hy,w,h-hy,a)
  let gg=ramp(sc.createLinearGradient(0,0,w,0),[[0,'#07051a'],[Math.max(0,mid/w-.22),'#23064322'],[mid/w,'#fa654f44'],[Math.min(1,mid/w+.22),'#23165318'],[1,'#08071d']])
  rect(sc,0,hy,w,h-hy,gg)
  for(let i=0;i<w*h/174;i++){
   let rnd=rng(),y=hy+(h-hy)*rnd,x=w*rng(),width=.6+rng()*rnd*4
   rect(sc,x,y,width,.3+rnd*.85,i%3===0?'#b390ed17':'#0807232a')
  }
  let street=front-hy
  for(let side of [-1,1]){
   for(let j=0;j<9;j++){
    const dx=side*span*(.12+j*.113),b=side*span*(.25+.12*j)
    poly(sc,[mid,hy,mid+dx*(h-hy)/street,h,mid+b*(h-hy)/street,h],j%2?'#11091915':'#cc95ff05')
   }
   for(let f of [.967,1.002,1.032]){
    let x2=mid+side*span*f*(h-hy)/street
    line(sc,mid,hy,x2,h,'#b196ff26',h*.008)
   }
  }
  halo(sc,mid,hy,h*.18,'#ff92798a',.32)
  for(let i=0;i<510;i++){
   const f=rng()**2,x=mid+(rng()-.5)*L*(f*1.8+.02)
   rect(sc,x,hy+street*f,rng()*L*.085,h*.0017,'#ffac7640')
  }
  if(isMenu){
   menuTweet=tweet('@paperhands',Art.ticker()==='ETH'?'ETH is dead.':'Bitcoin is dead.',0,true)
   menuBitmap=canvas(sky.width,sky.height)
   const bg=menuBitmap.getContext('2d');bg.setTransform(pr,0,0,pr,0,0);road(bg,11.2,0,0)
   streaks(bg,rng)
  }
  caches=[]
 }
 function streaks(c,rng){
  const bright=['#ffd05b','#ff7434','#ef316f','#47dae6','#cab8ff']
  for(let i=0;i<87;i++){
   const side=i%2?-1:1,r=rng(),x=mid+side*w*(.07+r*.54),y=h*(.03+.94*rng()),len=.088+rng()*.64
   let g=c.createLinearGradient(x,y,x+(x-mid)*len,y+(y-hy)*len)
   let col=bright[i%5];g.addColorStop(0,col+'00');g.addColorStop(1,col+(rng()>.75?'bd':'50'))
   line(c,x,y,x+(x-mid)*len,y+(y-hy)*len,g,h*(.0006+.003*rng()))
  }
 }
 function proj(z){return fp/(fp+Math.max(-fp+.01,z))}
 function road(c,d,pan,pow,curve=()=>0,zone=-1){
  const height=front-hy,far=(h-hy)/height,edge=mid+pan*far
  function P(x,y,f){return [mid+f*(x*L+pan)+curve(f),hy+f*(height-L*y)]}
  function quad(x1,x2,y1,y2,p,q,col){
   if(zone!==4||q-p<.11||p>1)return poly(c,[...P(x1,y1,p), ...P(x2,y2,p),...P(x2,y2,q),...P(x1,y1,q)],col)
   const path=[]
   for(let v=p;v<Math.min(1,q);v+=.055)path.push(...P(x1,y1,v))
   path.push(...P(x1,y1,q),...P(x2,y2,q))
   for(let v=Math.min(1,q);v>p;v-=.055)path.push(...P(x2,y2,v))
   path.push(...P(x2,y2,p));poly(c,path,col)
  }
  let teal=pow?'#36fddc':zone===2||zone===6?'#ff5763':zone===4?'#42ffc6':'#29caff'
  if(zone>=0){
   const fill=zone===0?'#83ccff38':zone===4?'#22bd9333':'#de123936'
   quad(-1.49,1.49,0,0,0,far,fill)
  }
  for(let side of [-1,1]){
   const reach=side*1.585
   const shoulder=zone===0?gradient(c,hy,h,[[0,'#09143700'],[.13,'#16294b9e'],[.34,'#0a112cdf'],[1,'#0a0d28ed']]):gradient(c,hy,h,[[0,'#0a081f00'],[.21,'#0a081fc4'],[1,'#0a081fe8']])
   quad(reach,side*240,0,0,0,far,shoulder)
   quad(reach,side*240,.22,.22,0,far+3,'#130c2925')
   quad(side*1.49,side*1.57,0,0,0,far,'#170e32')
   quad(side*1.455,side*1.464,0,0,0,far,pow?'#8affea':'#bda1df')
   quad(side*.498,side*.505,0,0,0,far,'#a796de59')
   quad(side*1.49,side*1.51,0,0,0,far,'#ed668d')
   quad(reach,reach,.0,.12,0,far+2,'#2d184d')
   quad(reach,side*1.685,.12,.12,0,far+2,'#875697')
   quad(side*1.67,side*1.67,.12,.27,0,far+2,'#190d34')
   const tint=side===-1?teal:zone===0?'#bbf0ff':zone===4?'#ffe173':'#ff376e'
   for(let k of [0,.12,.26]){
    let xx=side*(k===.26?1.67:1.59)
    quad(xx,xx,k,k+.025,0,far+2,tint+'33')
    quad(xx,xx,k+.005,k+.015,0,far+2,k===0?'#feb175':tint)
    quad(xx,xx,k+.006,k+.009,0,far+2,'#ffefff')
   }
   for(let j=17;j>=-1;j--){
    let z=(j*4.2)-(d%4.2),q=proj(z),p=proj(z+2.3)
    if(p>far+1.4)continue
    quad(side*.488,side*.514,0,0,p,q,'#e7dbffbe')
    quad(side*1.41,side*1.439,0,0,proj(z+3.5),q,side<0?'#4eb8ddaa':'#f54c8e99')
    quad(reach,reach,.036,.086,proj(z+3.8),q,j%2===0?'#e9b6ea':'#ddd0ffad')
    quad(reach,reach,.034,.09,proj(z+1),q,tint)
    quad(side*1.67,side*1.67,.12,.31,proj(z+.35),q,'#080723')
    quad(side*1.67,side*1.67,.32,.34,proj(z+.28),q,'#fff')
    if(side===1)quad(-1.5,1.5,0,0,proj(z+1.67),proj(z+1.645),'#9689dc4a')
   }
   if(zone===0){
    quad(side*1.54,side*1.705,.275,.275,.01,far,'#d2f7ff')
    for(let j=22;j>=-1;j--){
     const z=j*4.5-d%4.5,f=proj(z)
     if(f>1.54)continue
     const key=Math.abs(j+Math.floor(d/4.5)+side*45)
     const x=side*(2.65+.87*Math.sin(key*6.554)),a=.33+.6*Math.abs(Math.sin(key*7.35))
     const v=P(x,0,f),t=P(x+side*.29,a,f),b=P(x+side*.37,0,f)
     poly(c,[...v,...t,...b,...P(x-.22*side,.119,f)],'#87d6f6ad')
     poly(c,[...v,...t,...P(x+.07*side,.34*a,f)],'#f2feff')
     poly(c,[...b,...t,...P(x+.24*side,.24*a,f)],'#1e7dd9bb')
    }
   }
   for(let j=17;j>=-1;j--){
    const z=j*8-(d%8),f=proj(z),id=(j+Math.floor(d/8))*2+(side===1?1:0)
    if(f>1.5||z>114)continue
    let x=mid+(side*2.17*L+pan)*f+curve(f),y=hy+(height-.17*L)*f,wx=L*f
    if(x<-wx||x>w+wx)continue
    c.save();c.globalAlpha=clamp((114-z)/51)
    if(!heroMode){
     const code=Math.abs(id+16),dir=zone===2||zone===6?code%7===0:zone===4?code%9!==0:(code%5<=2),color=dir?'#21efb8':'#ff316a',k=.35+(Math.sin(code*19.318)+1)*.69
     line(c,x,y-k*wx-wx*.24,x,y+wx*.25,color,Math.max(1,.018*wx))
     rect(c,x-.068*wx,y-k*wx,wx*.136,k*wx,color)
     rect(c,x-.05*wx,y-k*wx+.02*wx,wx*.09,k*wx-.04*wx,'#180c2e8f')
     halo(c,x,y-k*wx,wx*.24,color+'55')
     if(code%5===1||code%7===0){
      let t=Market.signs(zone,code,flyers[(code*7)%flyers.length]),xx=x-side*wx*.12,yy=y-(.67+k*.5)*wx
      line(c,xx,yy,xx,y+.12*wx,'#0d0929',wx*.04)
      rect(c,xx-wx*.466,yy-wx*.24,wx*.932,wx*.48,'#120b24')
      rect(c,xx-wx*.45,yy-wx*.225,wx*.9,wx*.45,color)
      rect(c,xx-wx*.44,yy-wx*.215,wx*.88,wx*.43,'#120b2e')
      c.textAlign='center';c.textBaseline='middle';c.font=wx*.233+'px Cond,Impact';c.fillStyle='#fff0cc';if(t==='₿')btc(c,xx,yy,wx*.22,'#fca741');else if(t==='ETH')eth(c,xx,yy,wx*.19,'#b2b2ff');else c.fillText(t,xx,yy+.01*wx,wx*.8)
     }
    }else{
     let y1=y-wx*.43
     line(c,x,y1,x,y+.2*wx,'#180e36',.039*wx)
     neon(c,x,y1,x,y+.2*wx,tint,.013*wx)
     halo(c,x,y1,wx*.25,tint+'8a');circle(c,x,y1,.02*wx,'#fff')
    }
    c.restore()
   }
  }
  halo(c,mid+curve(0),hy,w*.12,zone===0?'#b5e4ffdb':zone===4?'#6affc7c6':'#ffa56d94',.18)
 }
 let lastMenu=0
 function home(t,backgroundOnly=false){
  lastMenu=t
  if(!motion)t=0
  let c=ctx
  c.clearRect(0,0,w,h);c.drawImage(menuBitmap,0,0,w,h)
  const personH=small?Math.min(h*.617,w*1.284):Math.min(h*.926,w*.703)
  let personX=small?w*.719:mid,personY=small?h*.453:h*.519
  let heroW=personH*1120/1440,pulse=Math.sin(t*1.87),bounce=pulse*h*.0045
  const cardW=small?Math.min(w*.38,h*.19):Math.min(w*.173,h*.261),cardX=small?w*.244:Math.min(w-cardW*.612,mid+personH*.366),cardY=small?h*.54:h*.614
  c.save();c.translate(cardX,cardY+Math.sin(t*1.62)*4);c.rotate((small?-.12:.14)+.03*pulse);c.shadowBlur=cardW*.118;c.shadowColor='#ff2c597d';c.drawImage(menuTweet,-cardW*.5,-cardW*.284,cardW,cardW*.568);c.restore()
  const cm=small?Math.min(h*.89,w*1.33):personH
  let coins=small?[[.175,.153,.043,.65],[.934,.652,.04,-.56],[.371,.676,.043,.89]]:[[.512,.348,.051,.6],[.882,.244,.079,-.64],[.512,.737,.081,.53],[.946,.824,.041,-.33]]
  for(let i=0;i<coins.length;i++){
   const [X,Y,r,tilt]=coins[i],cx=X*w,cy=Y*h+Math.sin(i*1.2+t*1.6)*h*.012,cr=cm*r
   coin(c,cx,cy,cr,tilt+Math.cos(t+i)*.2,tilt*.97)
   star(c,cx+cr*.36,cy-cr*.8,cr*(.19+.09*Math.sin(i+t*2.8)),'#fffceb')
  }
  for(let [x,y,f,v] of dust){
   let px=x*w,py=((y-t*.029*f)%1+1)%1*h
   if(Math.abs(px-personX)<personH*.174&&py<personY)continue
   if(f>.86)star(c,px,py,cm*(.003+v*.008),v>.44?'#fff698':'#fff')
   else line(c,px,py,px+Math.sign(px-personX)*v*cm*.007,py-f*cm*.004,v<.55?'#ffe79b9a':'#ff774697',cm*.0025)
  }
  let shadowY=personY+personH*.432
  halo(c,personX,shadowY,personH*.21,'#020313e8',.18)
  
  if(!backgroundOnly)Idle.draw(c,t,personX,shadowY,personH*.875)
 }
 let cutShot=null,wasStunt=false
 function wipe(progress,color){
  if(!cutShot||progress>=1){cutShot=null;return}
  const a=clamp(progress),s=a*a*(3-2*a),x=(1-s)*(w+h*.26)
  ctx.save()
  ctx.beginPath();ctx.moveTo(-1,0);ctx.lineTo(x,0);ctx.lineTo(x-h*.26,h);ctx.lineTo(-1,h);ctx.clip()
  ctx.drawImage(cutShot,0,0,w,h)
  ctx.restore()
  neon(ctx,x,0,x-h*.26,h,color,Math.min(w,h)*.013)
 }
 function frame(run,empty=false){
  if(!empty&&wasStunt!==run.stunt){
   cutShot=null
   if(motion&&(run.auto||run.stunt)){
    cutShot=canvas(screen.width,screen.height)
    cutShot.getContext('2d').drawImage(screen,0,0)
   }
   wasStunt=run.stunt
  }
  scene(run,empty)
  if(!empty&&cutShot)wipe(run.stunt?run.shotProgress/.064:(HANDOFF-run.power)/.255,['#47f2ff','#37fc9c','#ffd347'][run.autoType])
 }
 function scene(run,empty=false){
  if(run.stunt&&!empty)return Rush.draw(ctx,w,h,run,document.documentElement.lang)

  if(run.flat)return Views.side(ctx,run)
  const c=ctx,pan=-run.x*L*(small?.116:.235),lift=run.y,hc=Math.min(H*.325,w*.485),playerX=mid+run.x*L+pan,playerY=front-lift*hc*.49
  const p=run.power>0
  c.clearRect(0,0,w,h);c.save()
  if(motion&&run.flash>.11)c.translate(Math.sin(run.t*119)*run.flash*11,Math.cos(run.t*87)*run.flash*7)
  Market.sky(c,w,h,run,hy)
  const bend=motion&&run.zone===4?Math.sin((run.d-run.base)*.047)*L*(small?.38:.77):0
  const curve=bend?(f=>bend*Math.max(0,1-f)**2):()=>0
  Raids.sky(c,w,h,run,hy,mid,pan,L,proj,front,curve)
  road(c,run.d,pan,p,curve,run.zone)
  Raids.storm(c,w,h,run,hy,front,L,pan)
  Market.telegraph(c,run,proj,L,hy,front,pan,mid,curve)
  Market.atmosphere(c,w,h,run,hy)
  if(p)halo(c,mid,hy,H*.47,'#33fff66a',.5)
  for(let [s,y,speed,rnd] of dust){
    if(!p&&speed<.53)continue
    const f=((run.d/23*(speed+.1)+y)%1)**2,x=(s>.5?1:-1)*(.39+rnd*.59)*w,y0=(speed-.34)*h
    line(c,mid+x*f,hy+y0*f,mid+x*f*(1+(p?.31:.11)),hy+y0*f*(1+(p?.31:.11)),p?'#62ffe6a0':'#ffbd9c7a',h*.002*f)
  }
  const visible=run.items.filter(o=>o.at-run.d<72&&!o.broken&&o.at-run.d>-4.3).sort((a,b)=>b.at-a.at)
  for(const o of visible){
   const z=o.at-run.d,f=proj(z),x=mid+(run.orderLane(o)*L+pan)*f+curve(f),y=hy+(front-hy)*f,bw=L*f
   if(x<-bw||x>w+bw||z<-2.9)continue
   c.save();c.globalAlpha=clamp((72-z)/30)*clamp((z+2.5)/2.25)
   if(o.type==='coin'){
    const cy=y-(o.h*.49*hc+.007*h*Math.sin(run.t*4.5+o.at))*f,r=hc*f*.118
    halo(c,x,y,r,'#fe961b70',.25)
    coin(c,x,cy,r,Math.sin(run.t*3.3+o.at*.37)*1.125,.13*Math.sin(o.at+.4*run.t))
    if(Math.sin(o.at+run.t*6)>.76)star(c,x+.27*r,cy-r*.78,r*.35)
   }else if(o.type==='liq'){
    Market.liquidation(c,o,x,y,bw,z,run)
   }else if(o.type==='post'){
    const tw=bw*.94,th=tw*.568,base=y-.125*hc*f
    if(o.fake&&z>run.speed*.74){
     const target=mid+(o.lane*L+pan)*f+curve(f)
     rect(c,target-tw/2,base-th,tw,th,'#ff274647')
     neon(c,x,y,target,y,'#ffbd3c',bw*.019)
     halo(c,x,base-th*.55,tw*.88,'#ffbf335e')
    }
    const sCol='#ff3152'
    if(z<26)halo(c,x,y,tw*.98,'#ff165764',.29)
    for(let side of [-1,1]){
     const x1=x+side*tw*.373
     line(c,x1,base-th*.27,x1,y,'#320f28',bw*.042)
     line(c,x1,base-th*.02,x1,y,sCol,bw*.018)
    }
    rect(c,x-tw*.5,y-bw*.028,tw,bw*.042,'#922141')
    neon(c,x-tw*.5,y-bw*.02,x+tw*.5,y-bw*.02,sCol,bw*.015)
    if(!caches[o.id])caches[o.id]=tweet(...POSTS[o.id].slice(0,2),o.id)
    c.drawImage(caches[o.id],x-tw/2,base-th,tw,th)
    if(z<21)for(let m=0;m<3;m++){
     let k=bw*.069,y1=y-f*hc*.065,dx=x+k*(m-1)*.79,sg=o.lane===1?-1:1
     if(o.lane===0)sg=o.safe||1
     poly(c,[dx,y1-k/2,dx+sg*k*.42,y1,dx,y1+k/2,dx-sg*k*.29,y1+k/2,dx+sg*k*.13,y1,dx-sg*k*.29,y1-k/2],'#ff9ca0')
    }
   }else{
    if(o.tidal){Raids.wave(c,w,h,run,x,y,bw,f);c.restore();continue}
    let gh=hc*f*.345,gw=L*2.96*f
    halo(c,x,y,gw*.63,'#ff65194a',.17)
    rect(c,x-gw*.5,y-gh,gw,gh,'#1d0c22')
    for(let i=0;i<19;i++){
     const xx=x-gw*.49+i*gw*.051
     poly(c,[xx,y-gh*.04,xx+gw*.022,y-gh*.04,xx+gw*.05,y-gh*.96,xx+gw*.028,y-gh*.96],'#f07415')
    }
    const panelW=Math.min(gw*.62,gh*4.55)
    rect(c,x-panelW/2,y-gh,panelW,gh,'#331528')
    neon(c,x-gw/2,y-gh,x+gw/2,y-gh,'#ff8036',gh*.075)
    rect(c,x-gw/2,y-gh*.064,gw,gh*.06,'#ff9c23')
    c.fillStyle='#ffeb9d';c.textAlign='center';c.textBaseline='middle';c.font=gh*.63+'px Cond,sans-serif'
    c.fillText(GATES[o.id][0],x,y-gh*.45,panelW*.9)
    for(let i of [-1,0,1]){
     const b=x+gw*.304*i,v=y-gh*1.24,k=gh*.6
     poly(c,[b-k/2,v,b,v-.42*k,b+k/2,v,b+k/2,v+.28*k,b,v-.14*k,b-k/2,v+.28*k],'#ffdf83')
    }
   }
   c.restore()
  }
  if(empty){c.restore();return}
  halo(c,playerX,front,hc*(.4-.066*lift),'#040419fb',.23)
  halo(c,playerX,front,hc*.22,'#02021dc6',.16)
  if(p){
   halo(c,playerX,playerY-hc*.5,hc*.68,'#36ffe0b8')
   c.save();c.translate(playerX,playerY-hc*.5);c.scale(.6,1);c.lineWidth=hc*.009;c.strokeStyle='#48ffe2c2'
   c.beginPath();c.arc(0,0,hc*(.589+.01*Math.sin(8*run.t)),0,TAU);c.stroke();c.restore()
  }
  if(sheet.naturalWidth){
   c.save();c.translate(playerX,playerY-hc*.5);c.rotate(run.side*.19)
   if(run.inv>.15&&run.inv<1.46)c.globalAlpha=.71+.29*Math.cos(run.t*35)
   Cinema.runner(c,run,hc,sheet)
   c.restore()
  }
  for(const ob of run.fx){
   const t=run.t-ob.t,life=1-t/ob.life
   if(life<0)continue
   c.globalAlpha=life;c.fillStyle=ob.color
   const xx=mid+L*(ob.x+ob.vx*t)+pan,yy=front-hc*(ob.y+ob.vy*t-t*t*2.22)
   if(ob.gem)star(c,xx,yy,ob.r*hc,ob.color)
   else rect(c,xx,yy,hc*ob.r*1.42,hc*ob.r,ob.color)
  }
  c.globalAlpha=1
  if(run.flash>0||run.turbo>0){
   const red=run.flash>0
   let g=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,Math.hypot(w,h)*.52)
   g.addColorStop(.12,'#ffffff00');g.addColorStop(1,red?'#ff123b':'#43ffe1')
   c.globalAlpha=red?run.flash*1.91:run.turbo;c.fillStyle=g;c.fillRect(0,0,w,h)
  }
  c.restore()
 }
 function burst(run,color,gem=false,x=run.x,y=.58,num=14){
   if(!motion)return
   for(let i=0;i<num;i++){
     let a=Math.random()*TAU,spd=.23+Math.random()*1.52
     run.fx.push({x,y,vx:spd*Math.cos(a),vy:spd*Math.sin(a)+.61,r:.009+Math.random()*(gem?.044:.035),color,gem,t:run.t,life:.25+Math.random()*.32})
   }
 }
 function focus(time,zone){Cinema.draw(ctx,w,h,time,ACCENTS[zone])}
 // A live push in, a blink on the FBX, then one camera track from shoe height.
 // The hero keeps running forward. The final lens matches the gameplay projection.
 let saved=null
 const orbit=Cinema.chase[0]
 function take(){
  if(!heroMode)return
  const still=canvas(sky.width,sky.height),c=still.getContext('2d')
  home(lastMenu,true);c.drawImage(sky,0,0);c.drawImage(screen,0,0)
  const ph=small?Math.min(h*.617,w*1.284):Math.min(h*.926,w*.703)
  const y=h*(small?.453:.519)+ph*.432
  saved={still,x:small?.719:mid/w,feet:y/h,H:ph*.875/h,t:lastMenu}
 }
 function release(){saved=null}
 function intro(time,run){
  const c=ctx,cx=w*.5,cy=h*.5
  const mix=(x,y,u)=>x+(y-x)*u,S=v=>(v=clamp(v),v*v*(3-2*v))
  if(time<.55&&saved){
   const t=S(time/.55),zoom=mix(1,Math.min(5.4,Math.min(2.5,w/h*2.33)/saved.H),t)
   const x=w*saved.x,y=h*saved.feet,H=h*saved.H
   const left=clamp(mix(x,cx,t)-x*zoom,w*(1-zoom),0)
   const top=clamp(mix(y-.897*H,h*.379,t)-(y-.897*H)*zoom,h*(1-zoom),0)
   c.save();c.translate(left,top);c.scale(zoom,zoom)
   c.drawImage(saved.still,0,0,w,h)
   Idle.draw(c,saved.t+time,x,y,H,S(time/.35));c.restore()
   const band=.08*h*t
   rect(c,0,0,w,band,'#070616');rect(c,0,h-band,w,band,'#070616')
   if(time>.469)shutter(.08+.423*S((time-.469)/.081))
   return
  }
  function shutter(amount){
   const b=h*amount
   rect(c,0,0,w,b,'#070616');rect(c,0,h-b,w,b,'#070616')
   line(c,0,b,w,b,ACCENTS[0]+'8a',2);line(c,0,h-b,w,h-b,ACCENTS[0]+'8a',2)
  }
  if(time<1.55){
   Cinema.draw(c,w,h,time-.55,ACCENTS[0],true)
   if(time<.65)shutter(.503-.426*S((time-.55)/.1))
   return
  }
  const q=clamp((time-1.55)/(Cinema.opening-1.55)),k=Math.round(89*q)
  const page=Math.floor(k/30),j=k%30,cols=page?6:3,sw=page?576:1152
  const m=Math.min(h,w),Hf=Math.min(H*.325,w*.485)*1.25
  const approach=S((q-.497)/.5),fade=S((q-.455)/.44),heroDraw=S((q-.34)/.24)
  const sh=mix(mix(Math.max(h*1.066,w*.543),h*.909,S((q-.2)/.3)),Hf,approach)
  const x=cx-w*.044*Math.sin(Math.PI*q),y=mix(h*(.495-.019*heroDraw),front-Hf*.4,approach)
  const foot=y+sh*mix(.332,.4,heroDraw)
  if(fade>0){
   const D=run.d,T=run.t
   run.d=D-(1-q)*15.2;run.t=T+q*1.52
   frame(run,true)
   run.d=D;run.t=T
  }
  c.save()
  c.globalAlpha=1-fade
  if(fade<1){
   rect(c,0,0,w,h,gradient(c,0,h,[[0,'#0e0726'],[.32,'#73295c'],[.655,'#ff7135'],[.67,'#342342'],[1,'#140929']]))
   halo(c,x,foot-.31*sh,w*.55,'#ffdb669e',.47)
   for(let i=0;i<80;i++){
    const [a,b,g,r]=dust[i],sx=((a-q*(2.7+g*1.3)+9)%1)*1.54*w
    const dy=b*h,width=w*(.11+.42*g)
    line(c,sx-width,dy,sx,dy+h*.034*(1-heroDraw),r>.52?'#ffbb84a6':'#7bcfff7d',1.5+g*3)
   }
   rect(c,0,foot,w,h-foot,gradient(c,foot,h,[[0,'#312452'],[1,'#060919']]))
   neon(c,0,foot,w,foot,'#ffc047',h*.008)
  }
  c.restore()
  halo(c,x,foot,sh*.38,'#040327da',.103)
  halo(c,x,y,sh*.63,'#6adff943')
  const rw=sh*sw/576
  c.drawImage(Cinema.chase[page],(j%cols)*sw,Math.floor(j/cols)*576,sw,576,x-rw/2,y-sh/2,rw,sh)
  if(q<.5){
   for(const at of [.081,.361]){
    const dt=(q-at)*7
    if(dt<=0||dt>1)continue
    c.save();c.globalAlpha=1-dt
    const dx=x+sh*(at<.2?.193:.074)
    halo(c,dx,foot,.36*sh,'#ffad2df3',.18)
    for(let i=0;i<54;i++){
     const [a,b,d,e]=dust[i]
     const px=dx-sh*(a+.16)*dt,py=foot+sh*(.3*dt*dt-dt*.41*b)
     line(c,px,py,px+.07*sh*a,py+.022*sh*d,e>.47?'#faffbb':'#ff9c47',m*.004)
    }
    c.restore()
   }
  }
  const bars=h*(.103+.4*(1-S(q/.08)))*(1-approach)
  rect(c,0,0,w,bars,'#060518');rect(c,0,h-bars,w,bars,'#060518')
 }
 return {size,budget,home,frame,burst,sheet,hero,focus,intro,take,release,orbit}
})()
