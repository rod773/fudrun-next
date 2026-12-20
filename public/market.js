'use strict';
const Market=(()=>{
 const {PI,TAU,seed,clamp,gradient,ramp,rect,circle,poly,line,halo,star,neon}=Art
 const rng=seed(2601)
 const flakes=Array.from({length:240},()=>[rng(),rng(),rng(),rng()])
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const words=[['HODL','STILL HERE','BRRR','-90%','DOWN ONLY','GM','1 BTC = 1 BTC','BEARISH','DCA','NGMI'],[],['MARGIN CALL','50x','CLOSE LONG','SL HIT','10x','LIQUIDATED','NO BID','100x','GOING TO $0','DELEVERAGE'],[],['BULL TRAP?','STILL SHORT','ZOOM OUT','V RECOVERY','HIGHER','HATE RALLY','HFSP','BTFD','WEN LAMBO','FLIP BULLISH'],[],['TOP IS IN','BULL TRAP','MARGIN CALL','RUGGED','BLOOD','DELEVERAGE','SELL','NO BID','EXIT LIQUIDITY','MAX PAIN']]
 function signs(zone,id,regular){
  const pool=words[zone]
  return pool&&pool.length&&id%4!==0?pool[(id*7)%pool.length]:regular
 }
 function sky(c,w,h,r,hy){
  const k=r.zone,hot=k===2||k===6,ice=k===0,green=k===4
  c.save()
  if(ice){
   c.globalCompositeOperation='source-over'
   rect(c,0,0,w,h,gradient(c,0,h,[[0,'#071335c0'],[.13,'#2061af90'],[.27,'#499cccbb'],[.34,'#c2ebff9a'],[.39,'#62c6ff7a'],[1,'#09245c69']]))
   // Cold parallax ridges with separate snow and shadow faces.
   const fw=Math.max(h*.22,w*.132)
   for(let j=0;j<2;j++){
    for(let i=-1;i<w/fw+2;i++){
     const n=Math.floor(r.d*(.012+j*.009))+i
     const x=fw*(i-(r.d*(.012+j*.009))%1),height=hy*(.14+.33*Math.abs(Math.sin(n*37+j)))*(j?.78:1)
     const y=hy-height,b=fw*(.47+.15*Math.sin(n*2.94))
     poly(c,[x-fw*.73,hy,x-b*.69,y+.47*height,x,y,x+b*.48,y+.38*height,x+fw*.82,hy],j?'#2c5586':'#4372a2')
     poly(c,[x-fw*.73,hy,x,y,x-.12*b,y+height*.49,x+.042*fw,hy],j?'#448ac2':'#7bc3e5')
     poly(c,[x-.27*fw,y+.38*height,x,y,x+.25*fw,y+.37*height,x+b*.16,y+.27*height,x+b*.06,y+.37*height,x,y+.22*height,x-.17*b,y+.36*height,x-.16*fw,y+.32*height],j?'#dcf9ff':'#addeff')
    }
   }
   halo(c,w*.5,hy,w*.45,'#d7f7fff0',.15)
   for(let i=0;i<12;i++){
    const u=(i+1)/13
    const x=w*u+w*.023*Math.sin(i*3+r.t*.35)
    halo(c,x,hy+hy*.085*Math.sin(i*2.78),h*.18,'#96dafa63',.16)
   }
  }else{
   const col=hot?(k===6?'#ff2644':'#ee265e'):green?'#0dec9d':'#9543fe'
   rect(c,0,0,w,h,gradient(c,0,h,[[0,'#070b26a0'],[.26,col+'74'],[.36,col+'40'],[.68,col+'1c'],[1,'#06071866']]))
   if(green||hot){
    const pos=(r.d-r.base)/(r.edge-r.base)
    const y=hy*(green?.89-pos*.45:.42+pos*.43)
    const radius=Math.min(w*.25,h*.132)
    halo(c,w*.5,y,radius*2.6,col+'9b')
    circle(c,w*.5,y,radius,green?'#55ffc895':'#d41e42d1')
    Art.btc(c,w*.5,y,.7*radius,green?'#eeffc8d9':'#ffcf9baf')
    halo(c,w*.5,hy,h*.4,col+'bb',.48)
    for(let i=0;i<42;i++){
     const f=flakes[i],dx=(i%2?-1:1),x=w*.5+dx*w*(.086+f[0]*.43)
     let v=(f[1]+r.t*(.085+.12*f[3]))%1,y=hy*(green?1-v:v)
     const m=h*(.016+.12*f[2]),wide=h*(.003+.012*f[3])
     c.globalAlpha=.14+.3*Math.sin(v*PI)
     rect(c,x-wide/2,y-m*.5,wide,m,col)
     line(c,x,y-m*.82,x,y+m*.88,col+'cd',wide*.146)
    }
   }
  }
  c.restore()
 }
 function atmosphere(c,w,h,r,hy){
  const k=r.zone,ice=k===0||k===6&&r.edge-r.d<28,hot=k===2||k===6,green=k===4
  if(!motion)return
  const factor=Math.min(1.6,Math.max(.78,Math.min(w,h)/660))
  const amount=(ice?180:hot?87:green?116:45)*(w<h?.7:1)
  c.save()
  for(let i=0;i<amount;i++){
   const [u,v,a,b]=flakes[i],x0=u*w
   if(ice){
    const tv=r.t*(.09+.28*a*a),y=(v+tv)%1*h
    const x=(x0+Math.sin(2*u+r.t*1.3+8*v)*13+(r.t*(19+a*44)+w))%w
    const size=factor*(.78+2.72*a*a)
    c.globalAlpha=.44+.55*b
    if(y>h*.37&&Math.abs(x-.5*w)<Math.min(w*.4,h*.38))c.globalAlpha*=.49
    if(a>.83)line(c,x,y,x-size*.59,y-size*1.15,'#ccebff',size*.65)
    circle(c,x,y,size,'#e7fbff')
    if(i%15===0)star(c,x,y,size*2.3,'#fff')
   }else{
    const g=(v+r.t*(.4+b*.36))%1,dx=(i%2?-1:1),x=.5*w+dx*w*(.1+u*.48)*(.38+g)
    const y=green?(1-g)*h:g*h
    if(Math.abs(x-.5*w)<Math.min(w*.34,h*.325)&&y>hy)continue
    c.globalAlpha=.2+.6*clamp(Math.sin(g*PI))
    const col=hot?(b>.6?'#ffbb75':'#ff315c'):green?(b>.5?'#66ffb4':'#fff393'):'#d9b4ff'
    if(green&&r.edge-r.d<60){
     c.save();c.translate(x,y);c.rotate(9*g+u);rect(c,0,0,4*factor,9*factor,col);c.restore()
    }else line(c,x,y,x-dx*3,h*(green?1-g-.038*a:g-.032*a),col,factor*(.85+b))
   }
  }
  c.restore()
 }
 // Scrolling, authored candles. The accumulation breaks down just before the
 // cascade. The next panels show a reclaimed low and the final breakout.
 function chart(c,w,h,r,ground,px,mx){
  const k=r.zone,p=(r.d-r.base)/(r.edge-r.base),v=Math.min(w,h)
  const y0=ground-h*(w<h?.51:.54),height=h*(w<h?.292:.308)
  c.save()
  const ink=k===1?'#08738c':k===3?'#b65830':'#9b2287'
  const g=gradient(c,0,ground,[[0,'#06071aef'],[.3,'#0b142cde'],[.61,ink+'ec'],[.9,'#2d155d60'],[1,'#2f0c5220']])
  rect(c,0,0,w,ground,g)
  const mood=k===1?'#6decff':k===3?'#ffca50':'#ff78d2'
  const planet=Math.min(h*.145,w*.181),cx=w*(.747-.186*p),cy=y0+height*.35
  halo(c,cx,cy,planet*2.21,mood+'7a')
  c.save();c.globalAlpha=.56
  if(k===3){
   const split=planet*(.04+.19*clamp(p*3))
   for(let s of [-1,1]){
    c.save();c.translate(s*split,0);c.beginPath();c.rect(cx+(s<0?-planet:0),cy-planet,planet,2*planet);c.clip()
    circle(c,cx,cy,planet,'#ffd261');circle(c,cx,cy,planet*.917,'#ce6b15');Art.btc(c,cx,cy,planet*.78,'#ffde75');c.restore()
   }
   neon(c,cx,cy-1.2*planet,cx,cy+1.2*planet,mood,2)
  }else{
   circle(c,cx,cy,planet,mood+'4c')
   if(k===1)Art.btc(c,cx,cy,planet*.69,mood)
   else for(let j=0;j<6;j++){
    c.save();c.translate(cx,cy);c.rotate(r.t*.27+j*.3)
    c.beginPath();c.ellipse(0,0,planet*(1.24+j*.096),planet*.48,0,0,TAU);c.strokeStyle=mood;c.lineWidth=1.25;c.stroke()
    c.restore()
   }
  }
  c.restore()
  for(let i=0;i<64;i++){
   const [a,b,e,d]=flakes[i]
   const x=((a-r.d*(.0012+e*.0017))%1+1)%1*w, y=ground*(.08+((b-r.t*d*.045)%1+1)%1*.86)
   if(i%8===0)star(c,x,y,2.5+4*e,mood+'ba')
   else line(c,x,y,x+w*.017*d,y-h*.02*d,mood+'6d',.5+e)
  }
  const dx=Math.max(9,Math.min(w/28,h/36)),iw=dx*.59
  const price=(n)=>{
   const m=n/62
   const noise=.072*Math.sin(n*3.943)+.038*Math.sin(n*7.135)+.052*Math.sin(n*1.358)
   if(k===1){
    if(m>1.052)return .7+3.4*(m-1.052)+noise
    return .48+.184*Math.sin(n*.327)+.059*Math.sin(n*.58)+noise
   }
   if(k===3)return .64-.43*clamp((m-.38)*2.3)+.107*Math.sin(n*.24)+noise
   return .76-.49*m-.245*clamp((m-.41)*5.5)+.46*clamp((m-.89)*7)+.08*Math.sin(n*.29)+noise
  }
  const axis=px+.48*(w-px),at=p*62,phase=axis-at*dx
  const min=Math.floor(-phase/dx)-1,max=Math.ceil((w-phase)/dx)+1
  for(let j=-2;j<=7;j++)line(c,0,y0+j*height/5,w,y0+j*height/5,'#e8eeff17',1)
  for(let i=min;i<max;i++)if(i%6===0)line(c,phase+i*dx,y0-.12*height,phase+i*dx,y0+height*1.46,'#b2cdff1c',1)
  const bands=k===1?[.22,.755]:k===3?[.544]:[.39]
  for(let v of bands){
   const y=y0+height*v,col=v<.5?'#ffc87e':'#5dffeb'
   rect(c,0,y-height*.041,w,height*.082,col+'1c')
   c.setLineDash([9,5]);line(c,0,y,w,y,col+'cd',1.5);c.setLineDash([])
  }
  const teal='#4ffac7',coral='#ff4a79'
  c.save();c.beginPath();c.rect(0,y0-height*.17,w,height*1.46);c.clip()
  for(let j=min;j<=max;j++){
   const x=phase+j*dx,open=price(j-.97),close=price(j)
   let yy1=y0+height*open,yy2=y0+height*close
   const top=Math.min(yy1,yy2),bot=Math.max(yy1,yy2)
   const h1=(.023+.083*Math.abs(Math.sin(j*1.335)))*height
   const col=close<open?teal:coral
   let opacity=k===1?.91:.83
   if(x>axis)opacity*=1-.73*clamp((x-axis)/(.32*w))
   c.globalAlpha=opacity
   line(c,x,top-h1,x,bot+h1*.89,col,Math.max(1,dx*.085))
   rect(c,x-iw*.5,top,iw,Math.max(2,bot-top),col)
   const volume=height*(.028+Math.abs(open-close)*.46+.013*Math.sin(j))
   rect(c,x-iw*.5,y0+height*1.26-volume,iw,volume,col+'75')
  }
  c.restore()
  const a=Math.floor(at),fy=y0+height*(price(a)+(at-a)*(price(a+1)-price(a)))
  if(fy<y0+height*1.12){
   halo(c,axis,fy,dx*1.4,'#fff692b3');circle(c,axis,fy,dx*.15,'#ffffdd')
  }
  c.textAlign='left';c.textBaseline='middle'
  let f=Math.max(10,Math.min(16,v*.025));c.font='700 '+f+'px Grotesk,Arial'
  const labels=k===1?['RESISTANCE','SUPPORT']:k===3?['HALVING']:['ATH']
  for(let j=0;j<bands.length;j++){
   let l=labels[j],width=c.measureText(l).width+f,y=y0+height*bands[j]
   rect(c,.028*w,y-f*.8,width,f*1.6,'#0d112bd9',3)
   c.fillStyle=bands[j]<.5?'#ffdb8a':'#84fff3'
   c.fillText(l,.028*w+f*.5,y+.06*f)
  }
  c.restore()
 }
 function telegraph(c,r,project,L,hy,front,pan,mid,curve){
  const nearest=r.items.find(o=>!o.broken&&['liq','post','gate'].includes(o.type)&&o.at-r.d>-.46)
  if(!nearest||nearest.type==='gate'||nearest.at-r.d>r.speed*1.49)return
  const q=clamp(1-(nearest.at-r.d)/(r.speed*1.49))
  const pulse=motion?(Math.sin(8*q*PI)+1)*.5:.47
  const p=project(nearest.at-r.d),end=1.135
  c.save()
  for(let o of r.items){
   if(o.type!==nearest.type||o.at!==nearest.at)continue
   const X=(a,f)=>mid+(pan+L*(o.lane+a))*f+curve(f),Y=f=>hy+(front-hy)*f
   const g=gradient(c,Y(p),Y(end),[[0,'#ff214990'],[.44,'#ff164143'],[1,'#fc094908']])
   const points=[]
   for(let i=0;i<=8;i++){const f=p+(end-p)*i/8;points.push(X(-.47,f),Y(f))}
   for(let i=8;i>=0;i--){const f=p+(end-p)*i/8;points.push(X(.47,f),Y(f))}
   poly(c,points,g)
   c.globalAlpha=.63+.33*pulse
   for(let a of [-.46,.46])for(let i=0;i<8;i++){
    const f=p+(end-p)*i/8,v=f+(end-p)/8
    line(c,X(a,f),Y(f),X(a,v),Y(v),'#ff366c',.012*L)
   }
   for(let i=0;i<3;i++){
    const v=p+(end-p)*(i+.15)/3
    const x=X(0,v),y=Y(v),m=v*L*.13
    if(i===2){
     line(c,x-m,y-m*.32,x+m,y+m*.32,'#ff91a0',m*.16)
     line(c,x+m,y-m*.32,x-m,y+m*.32,'#ff91a0',m*.16)
    }else for(const d of [-1,1])line(c,x+d*m,y,x,y+m*.29,'#ff95ae',m*.18)
   }
  }
  c.restore()
 }
 function liquidation(c,o,x,y,bw,z,r){
  const t=z/r.speed,isShort=o.shorts
  const col=isShort?'#1cf9ad':'#ff234f',dark=isShort?'#0b805d':'#9e1242',pale=isShort?'#baffdf':'#ffd8b8'
  const q=clamp((.987-t)/.55),k=isShort?(1-(1-q)**2):q*q
  const s=bw*.86,h=bw*.92
  const t0=(r.t*9+o.lane*2)
  halo(c,x,y,bw*.74,'#ff124fd5',.245)
  neon(c,x-s*.5,y,x+s*.5,y,'#ff4362',bw*.03)
  if(t>1.01){
   if(t>1.53)return
   const a=bw*(.4+Math.sin(t0)*.05),dy=y-.42*bw
   poly(c,[x,dy-a*.97,x-a*.86,dy+a*.44,x+a*.86,dy+a*.44],'#ff3057')
   c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=a*1.01+'px Cond'
   c.fillText('!',x,dy-a*.062);return
  }
  c.save()
  let Y=y-(isShort?0:1-k)*bw*1.8,H=h*(isShort?(.08+.92*k):1)
  if(k<1)c.globalAlpha*=.52+.48*k
  halo(c,x,Y-H*.44,bw*.97,col+'88')
  line(c,x,Y-H*1.37,x,Y,col,bw*.049)
  poly(c,[x-.39*s,Y,x-.39*s,Y-H,x-.26*s,Y-H-bw*.08,x+.47*s,Y-H-bw*.08,x+.47*s,Y-.08*bw,x+.36*s,Y],dark)
  rect(c,x-.39*s,Y-H,.75*s,H,gradient(c,Y-H,Y,[[0,col],[.9,dark],[1,col]]))
  poly(c,[x-.39*s,Y-H,x-.26*s,Y-H-bw*.08,x+.47*s,Y-H-bw*.08,x+.36*s,Y-H],pale)
  line(c,x-.39*s,Y-H,x-.39*s,Y,'#ffefbe',bw*.018)
  if(H>.49*bw){
   c.fillStyle='#160820';rect(c,x-.405*s,Y-H*.76,.8*s,H*.55,'#170820e8')
   c.textAlign='center';c.textBaseline='middle';c.fillStyle=pale
   c.font=.132*bw+'px Cond';c.fillText((isShort?'SHORT':'LONG')+' '+o.leverage+'x',x,Y-H*.595,.63*s)
   c.font=.211*bw+'px Cond';c.fillStyle='#fff';c.fillText('REKT',x,Y-H*.365,.63*s)
  }
  if(t<.46&&t>0&&motion){
   for(let i=0;i<10;i++){
    const a=(i%2===0?1:-1),tt=.46-t
    const u=x+a*bw*(.21+tt*(1+Math.sin(i)*.3)),v=y-bw*tt*(2.4+i%3*.55-tt*5.5)
    line(c,u,v,u-a*.061*bw,v+.035*bw,i%3?pale:col,bw*.018)
   }
  }
  c.restore()
 }
 const cycle=[[0,53],[21,37],[41,39],[64,19],[90,24],[108,11],[145,14],[163,9],[188,17],[217,13],[241,19],[265,14],[279,20],[324,6],[364,14],[399,13],[420,21],[450,29],[474,24],[502,39],[523,30],[555,45],[578,42],[617,61],[639,55],[667,70],[690,62],[728,78],[761,74],[779,88],[799,82],[842,98],[859,90],[880,93],[914,66],[926,75],[945,42],[961,54],[980,26],[1000,18]]
 function ticker(c,W,H,r){
  const x=v=>W*(.022+.956*v/1000),y=v=>H*(.88-v*.0077),anchors=[0,108,256,420,570,726,866,1000]
  const a=anchors[r.zone]+(anchors[r.zone+1]-anchors[r.zone])*Math.min(1,Math.max(0,(r.d-r.base)/(r.edge-r.base)))
  c.save();c.clearRect(0,0,W,H);c.lineJoin='round'
  function trace(color){
   c.beginPath()
   for(let [d,v] of cycle)c.lineTo(x(d),y(v))
   c.strokeStyle=color;c.lineWidth=H*.086;c.stroke()
  }
  trace('#d6e2ff65')
  let b=cycle.findIndex(p=>p[0]>=a);if(b<1)b=1
  const [d0,p0]=cycle[b-1],[d1,p1]=cycle[b],v=p0+(a-d0)/(d1-d0)*(p1-p0)
  c.save();c.beginPath();c.rect(0,0,x(a),H);c.clip();trace(ACCENTS[r.zone]);c.restore()
  circle(c,x(a),y(v),H*.117,'#fffadb')
  c.restore()
 }
 return {sky,atmosphere,chart,signs,liquidation,telegraph,ticker}
})()
