'use strict';
// Distances and cue points match the 120 rig samples in path.js.
// The camera turns with the performer. Obstacles move in world coordinates.
const Rush=(()=>{
 const {TAU,PI,seed,clamp,canvas,gradient,ramp,rect,circle,poly,line,halo,neon,star,btc,coin,tweet}=Art
 const sheet=new Image();sheet.src='stunt.webp'
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const palettes=[
  ['#3beeff','#fc236b','#103463','#55ffef','AI WILL DRAIN YOU','ACCESS DENIED.'],
  ['#4dffad','#ff3f42','#1b4954','#e0ff5b','SHORT THE TOP','SHORTS REKT.'],
  ['#ffc937','#ff2c80','#692b6f','#ffe991','SELL EVERYTHING','STILL HOLDING.']
 ]
 const rng=seed(690420)
 const spark=Array.from({length:165},()=>[rng(),rng(),rng(),rng()])
 const cards=[tweet('@ai_agent','AI STOLE MY BTC',2),tweet('@short_king','125x SHORT',0),tweet('@paperhands','IT’S OVER',1)]
 const ethCard=tweet('@ai_agent','AI STOLE MY ETH',2)
 const ease=(a,b,t)=>{const z=clamp((t-a)/(b-a));return z*z*(3-2*z)}
 const peak=(a,b,c,d,t)=>ease(a,b,t)*(1-ease(c,d,t))
 const lerp=(a,b,t)=>a+(b-a)*t
 const marks=STUNT_CUES
 const cameraTime=stuntTime
 function draw(c,w,h,r,lang='en'){
  const u=clamp(r.shotProgress),phase=Math.max(0,r.autoType)%3,t=clamp(cameraTime(u,phase))
  const [ice,fire,deep,flare,threat,punch]=palettes[phase],m=Math.min(w,h),portrait=w/h<.9
  const j=Math.min(118,Math.floor(119*t)),f=t*119-j
  const [x,y,rot,pitch,roll,slide]=STUNT[j].map((a,i)=>lerp(a,STUNT[j+1][i],f))
  const heroZ=t*72,epic=peak(.67,.784,.863,.952,t),lower=peak(.41,.49,.54,.63,t)
  const flash=Math.max(...marks.map(k=>clamp(1-Math.abs(k-t)*45)))
  const lens=Math.min(.955*h,w*(portrait?1.21:.93)),distance=5.17-.9*lower-1.48*epic+.38*Math.sin(6*t*PI)
  const ang=rot*PI/180,ca=Math.cos(ang),sa=Math.sin(ang),cp=Math.cos(pitch*PI/180),sp=Math.sin(pitch*PI/180)
  const X=x*(portrait?.79:.56)+x*.19*epic,Y=1.06+y*.74-.47*slide,Z=heroZ+.44-.49*epic
  const cx=w*.5,cy=h*(portrait?.51:.535)
  function pt(a,b,d){
   const dx=a-X,dy=b-Y,dz=d-Z,dp=sa*dx+ca*dz,D=distance+cp*dp-sp*dy,scale=lens/Math.max(.16,D)
   return [cx+(-ca*dx+sa*dz)*scale,cy-(cp*dy+sp*dp)*scale,D,scale]
  }
  c.save()
  rect(c,0,0,w,h,gradient(c,0,h,[[0,'#040318'],[.29,'#161134'],[.53,deep],[1,'#070519']]))
  const horizon=cy-sp*lens/cp
  halo(c,cx,horizon,w*.64,ice+'7c',.47)
  halo(c,cx+w*.21,horizon,w*.34,fire+'66',.27)
  for(let i=0;i<100;i++){
   const [a,b,d,e]=spark[i],xx=w*((a+rot*.004+2)%1),yy=horizon-h*(b*.62)
   if(i%7===0)star(c,xx,yy,m*(.003+e*.006),ice+'bd')
   else circle(c,xx,yy,1+d,'#dddfff80')
  }
  const horizonMark=(rot/180)*w
  for(let i=-2;i<38;i++){
   const [a,b,d,e]=spark[i+9],xx=((i*.037*w+horizonMark*.79+1.34*w)%(1.34*w))-w*.14
   const H=m*(.06+b*.49),W=w*.048
   rect(c,xx,horizon-H,W,h+H,'#0a0a25bb')
   rect(c,xx,horizon-H,W,1.7,a>.5?ice:fire)
   for(let k=1;k<H/8;k++)if(Math.sin(i*78+k*8)>.1)rect(c,xx+W*.13,horizon-H+8*k,W*.56,1.7,a>.5?ice+'6b':fire+'73')
  }
  if(!reduced){
   c.translate(cx,cy);c.rotate(roll*PI/210);c.translate(-cx,-cy)
   c.translate(Math.sin(t*224)*flash*m*.007,Math.cos(t*346)*flash*m*.006)
  }
  // Clip the edge of a world-space surface against the near plane before projection.
  function clip(path){
   let P=[],b=path[path.length-1],B=pt(...b)
   for(const a of path){
    let A=pt(...a)
    if((A[2]>.44)!==(B[2]>.44)){
     const q=(.44-B[2])/(A[2]-B[2])
     let v=pt(lerp(b[0],a[0],q),lerp(b[1],a[1],q),lerp(b[2],a[2],q));P.push(v[0],v[1])
    }
    if(A[2]>.44)P.push(A[0],A[1])
    B=A;b=a
   }
   return P
  }
  const flat=(a,b,z,d,H,col)=>{const p=clip([[a,H,z],[b,H,z],[b,H,d],[a,H,d]]);if(p.length>=6)poly(c,p,col)}
  const st=heroZ-65,en=heroZ+65
  flat(-25,25,st,en,-.12,'#100b23')
  flat(-3.2,3.2,st,en,0,'#161433')
  for(let i=-5;i<=5;i++){
   const x=i*1.0
   flat(x-.008,x+.008,st,en,.01,ice+'4b')
  }
  for(let i=-13;i<=13;i++){
   const z=(i+Math.floor(heroZ/1.96))*1.96
   flat(-12,12,z,z+.023,0,ice+'33')
   for(let s of [-1,1]){
    flat(s*.892,s*.91,z,z+.86,.02,'#fff9da')
    flat(s*2.86,s*3.05,z,z+1.54,.02,(i%2?fire:ice)+'ca')
   }
  }
  for(let s of [-1,1]){
   flat(s*3.07,s*3.14,st,en,.02,ice);flat(s*3.14,s*3.9,st,en,.02,ice+'38')
   flat(s*3.65,s*3.69,st,en,.02,fire)
  }
  const objects=[]
  function layer(p,fn){if(p[2]>.47&&p[2]<57&&p[0]>-m*1.6&&p[0]<w+1.6*m)objects.push([p[2],fn])}
  function solid(x,y,z,W,H,D,col,face,label,roof=false){
   const p=pt(x,y+H*.5,z)
   layer(p,()=>{
    const a=x-W*.5,b=x+W*.5,q=z-D*.5,v=z+D*.5
    const nearZ=ca>0?q:v,nearX=sa>0?a:b
    const front=clip([[a,y,nearZ],[b,y,nearZ],[b,y+H,nearZ],[a,y+H,nearZ]])
    const side=clip([[nearX,y,q],[nearX,y,v],[nearX,y+H,v],[nearX,y+H,q]])
    const top=clip([[a,y+H,q],[b,y+H,q],[b,y+H,v],[a,y+H,v]])
    c.save()
    c.globalAlpha=clamp((p[2]-1.35)/1.4)*clamp((52-p[2])/30)
    if(p[2]<distance-.18&&Math.abs(p[0]-cx)<p[3]*1.28)c.globalAlpha*=.17
    if(side.length>=6)poly(c,side,face)
    if(front.length>=6)poly(c,front,col)
    if(top.length>=6&&Y+sp*distance>y+H)poly(c,top,'#ffdad1')
    const lineColor=roof?ice:'#ffccbc'
    for(const face of [side,front])if(face.length>=8){
     line(c,...face.slice(4,8),lineColor,Math.max(1,p[3]*.023))
     line(c,...face.slice(2,6),lineColor+'a9',Math.max(1,p[3]*.015))
    }
    if(label&&p[2]>1.9){
     const [sx,sy,z,px]=p,mw=Math.min(m*.53,px*W*.89)
     rect(c,sx-mw*.5,sy-px*.188,mw,.376*px,'#09051be9',2)
     c.font=''+px*.252+'px Cond';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff6ed'
     c.fillText(label,sx,sy,mw*.91)
    }
    c.restore()
   })
  }
  for(let k=-12;k<=12;k++){
   const z=(k+Math.floor(heroZ/3.38))*3.38
   for(const a of [-1,1]){
    const id=Math.abs(Math.floor(z*34.33)+a*14),hh=1.2+5.62*Math.abs(Math.sin(id*311.43))
    const col=(id%4===0?ice:fire)
    solid(6.4*a,-.15,z,.84,hh,.85,col+'bd',deep,'',true)
    const p=pt(4.21*a,1.1,z)
    if(id%3===0)layer(p,()=>{
     const [sx,sy,d,px]=p
     const p1=pt(4.21*a,.21,z),p2=pt(4.21*a,3.55,z)
     if(Math.min(p1[2],p2[2])<1.1)return
     line(c,p1[0],p1[1],p2[0],p2[1],col,px*.067)
     halo(c,sx,sy,px*.73,col+'70')
     if(id%2===0&&d>2.1){
      c.save();c.translate(sx,sy);c.rotate(.24*Math.sin(id*.1))
      c.drawImage(!phase&&Art.ticker()==='ETH'?ethCard:cards[phase],-px*.86,-px*.49,px*1.72,px*.98);c.restore()
     }
    })
   }
  }
  // Two slaloms, a hurdle, a sliding laser gate, then a closing wall and aerial escape.
  for(const [when,opening] of [[.097,-1],[.216,1],[.638,-1]]){
   const z=when*72
   for(let lane=-1;lane<=1;lane++)if(lane!==opening){
    const k=clamp((when-t)*7),a=lane*1.81+(phase===2?Math.sin((when-t)*32)*1.46*k:0)
    const drop=phase===1?0:Math.max(0,(when-t)*36-1.19)
    const height=phase===1?.56+ease(when-.087,when-.011,t)*(2.37+.42*Math.cos(t*32+lane)):2.55
    if(phase===1){
     solid(a,0,z,.105,height+1.02,.16,fire,'#ca2636','')
     // A liquidation wick punches out of each red lane in succession.
     for(let j=0;j<4;j++){
      const mult=clamp((t-when-.009*j)*12)
      if(mult>0)solid(a+(j-2)*.26,.14,z-1.61-j*1.45,.15,4*mult,.19,ice,'#1f996d','')
     }
    }
    solid(a,drop,z,1.63,height,.79,fire,'#8f1457',['AI DRAINER','125x LONG','BAD TWEET'][phase])
    flat(a-.72,a+.72,z-2.6,z+.59,.018,fire+'67')
   }
   flat(1.81*opening-.8,1.81*opening+.8,z-2,z+1,.02,ice+'75')
  }
  for(const a of [.345,.808]){
   const z=a*72
   const height=a>.7?1.48:1.20
   const shift=phase===2?Math.max(0,1-ease(a-.113,a-.01,t))*2.98:0
   if(shift>0)for(let s of [-1,1])solid(s*(1.5+shift),0,z,3,height,.57,fire,'#8d1845','FUD WALL')
   else solid(0,0,z,6.02,height,.57,fire,'#8d1845',['WALLET DRAIN','LIQUIDATED','FUD WALL'][phase])
   for(let s of [-1,1])solid(s*2.82,0,z,.21,2.47,.23,ice,deep,'',true)
  }
  function beam(z,Y,k){
   const C=pt(0,Y,z)
   if(C[2]>.68&&C[2]<25){
    const span=2.55+.19*Math.sin(t*31),A=pt(-span,Y,z),B=pt(span,Y,z)
    if(A[2]>.24&&B[2]>.24){
     const a=clamp((C[2]-1.5)/.85)
     c.save();c.globalAlpha=a
     neon(c,A[0],A[1],B[0],B[1],fire,.055*C[3])
     line(c,A[0],A[1],B[0],B[1],'#fff4e3',Math.max(1,.016*C[3]))
     c.restore()
    }
   }
   for(const s of [-1,1]){
    const p=pt(s*(2.55+.19*Math.sin(t*31)),Y,z)
    layer(p,()=>{
     const [sx,sy,d,f]=p,Q=Math.min(m*.097,f*.25)
     if(d<1.06)return
     halo(c,sx,sy,Q*2.2,fire+'bd')
     c.save();c.translate(sx,sy);c.rotate(s*.32*Math.sin(t*32))
     for(let i of [-1,1]){
      poly(c,[i*Q*.5,0,i*Q*1.8,-Q*.66,i*Q*1.48,Q*.32,i*Q*.5,.52*Q],'#9f9bb4')
      line(c,i*Q*1.8,-Q*.66,i*Q*.58,-Q*.20,ice,.13*Q)
     }
     circle(c,0,0,Q,'#7785a2');circle(c,0,0,Q*.86,'#0c0823');circle(c,0,0,Q*.64,fire);circle(c,0,0,Q*.35,'#fff1c2')
     c.restore()
    })
   }
  }
  for(let i=-1;i<2;i++){
   const z=.507*72+i*.98
   beam(z,1.12+i*.16+.26*Math.abs(Math.sin(t*12+.16)),i)
  }
  beam(.808*72,1.61+.23*Math.sin(21*t),1)
  // Position the feet on the same projected surface as the obstacle bank.
  const hp=pt(x,y+1,heroZ),feet=pt(x,.016,heroZ),scale=hp[3]
  halo(c,feet[0],feet[1],scale*.88,'#000018ed',.2)
  halo(c,feet[0],feet[1],scale*.59,ice+'a6',.104)
  for(let i=0;i<13;i++){
   const at=.054+i*.072
   if(at<t-.006||at>t+.174)continue
   const pose=STUNT[Math.min(119,Math.round(at*119))]
   const p=pt(pose[0],pose[1]+.86-pose[5]*.46,72*at)
   layer(p,()=>{
    if(p[2]<2)return
    coin(c,p[0],p[1],p[3]*.171,1.1*Math.sin(t*21+i),-.15)
   })
  }
  layer(hp,()=>{
   const [hx,hy]=hp,d=scale*2.92
   halo(c,hx,hy-scale*.1,scale*1.61,ice+'90')
   for(let k=0;k<23;k++){
    const [a,b,e,i]=spark[k],px=x+Math.sin(a*TAU)*.36,py=y+1+(b-.5)*1.7
    const p=pt(px,py,heroZ-.12),q=pt(px,py+.13,heroZ-.76-1.1*i)
    if(q[2]>.63)line(c,p[0],p[1],q[0],q[1],ice+'64',scale*(.008+.014*e))
   }
   // Ghost mode shakes the AI tracking reticle. Its last lock breaks over the wall.
   if(!phase){
    const lock=peak(.009,.056,.759,.824,t)
    const tx=hx+Math.sin(t*34)*scale*.36,ty=hy+slide*scale*.53+Math.cos(t*48)*scale*.08
    const R=scale*(.81+.19*Math.sin(t*42)+.66*(1-lock))
    if(lock>0){
     c.save();c.globalAlpha=.86*lock
     for(const a of [-1,1])for(const b of [-1,1]){
      const xx=tx+a*R,yy=ty+b*R
      line(c,xx,yy,xx-a*R*.22,yy,fire,2.5);line(c,xx,yy,xx,yy-b*R*.22,fire,2.5)
     }
     const sy=ty+Math.sin(t*53)*R
     line(c,tx-R,sy,tx+R,sy,fire+'b5',scale*.015)
     c.restore()
    }
   }
   if(phase===2){
    // A trail of gold facets follows the arc, flaring at the near misses.
    for(let k=0;k<13;k++){
     const [a,b,e,i]=spark[k],v=a*TAU+t*8.5,dist=scale*(.81+.46*e+flash*.3)
     const px=hx+dist*Math.cos(v),py=hy+dist*Math.sin(v)*.76
     const s=(.018+.049*i)*scale
     poly(c,[px,py-1.63*s,px+s,py,px,py+s*1.56,px-s,py],ice)
     poly(c,[px,py-1.63*s,px+s,py,px,py+s*1.56],'#fffedc')
    }
   }
   if(sheet.naturalWidth){
    const n=Math.round(t*119)
    c.drawImage(sheet,(n%10)*380,Math.floor(n/10)*380,380,380,hx-d*.5,hy-d*.5,d,d)
   }else Idle.draw(c,r.t,hx,hy+scale,scale*2)
   if(slide>.3){
    const a=pt(x,.1,heroZ-.7)
    for(let i=0;i<24;i++){
     const dx=(i*1.89+t*47)%1,dy=Math.sin(i*17)*.51
     line(c,a[0]-dx*scale,a[1]-Math.abs(dy)*dx*scale,a[0]-dx*scale*1.24,a[1]-Math.abs(dy)*dx*scale*1.23,i%2?ice:'#ffd075',2)
    }
   }
   if(epic>.04){
    c.save();c.translate(hx,hy);c.globalAlpha=epic
    for(let i=0;i<3;i++){
     c.rotate(.37+i)
     c.beginPath();c.ellipse(0,0,scale*(1.15+.17*i),scale*(1.2+.12*i),0,t*27+i,t*27+i+1.57);c.lineWidth=.011*scale;c.strokeStyle=i===0?'#fff5bb':ice;c.stroke()
    }
    c.restore()
   }
  })
  objects.sort((a,b)=>b[0]-a[0]);for(const item of objects)item[1]()
  // Shards break out sideways from the two edges of each near miss.
  if(!reduced)for(const when of marks){
   const age=(t-when)/.088
   if(age<0||age>1)continue
   c.save();c.globalAlpha=(1-age)**1.65
   const [a,b]=hp
   for(let n=0;n<30;n++){
    const [k,e,j,d]=spark[n+58],side=n%2?-1:1
    const dx=side*(.52+age*(1.04+e*2.92)),dy=(.5-k)*1.32+age*(j-.7)*1.84
    const xx=a+scale*dx,yy=b+scale*(dy+.34+age*age*.98)
    const s=scale*(.015+.102*d)*(1-age)
    poly(c,[xx,yy,xx+s*side*2,yy+s*dy,xx+s*side*.8,yy-s],n%3===0?'#fff1ce':phase===2?ice:n%2?fire:flare)
   }
   c.restore()
  }
  c.restore()
  c.save()
  const v=c.createRadialGradient(cx,cy,m*.21,cx,cy,Math.hypot(w,h)*.54)
  v.addColorStop(0,'#08051900');v.addColorStop(1,'#070219e0')
  rect(c,0,0,w,h,v)
  if(!reduced)for(let i=0;i<96;i++){
   const [a,b,p,q]=spark[i],A=a*TAU,R=(b+t*(1.8+3*p))%1
   const start=.23+R*.43,dx=Math.cos(A)*w,dy=Math.sin(A)*h
   line(c,cx+dx*start,cy+dy*start,cx+dx*(start+.089*q),cy+dy*(start+.089*q),i%2?ice+'aa':'#ffce9c82',m*(.0008+.003*p**5))
  }
  const band=Math.max(h*(portrait?.095:.075),Math.min(38,h*.13))
  rect(c,0,0,w,band,'#060516');rect(c,0,h-band,w,band,'#060516')
  line(c,0,band,w,band,ice,1.8);line(c,0,h-band,w,h-band,ice,1.8)
  rect(c,0,h-band-3,w*u,4,ice)
  c.textBaseline='middle';c.textAlign='center'
  const ty=band*.51
  c.font='italic 800 '+Math.max(16,m*.032)+'px Race,Impact'
  c.fillStyle=ice;c.fillText(POWERS[phase]+'    /    AUTO',cx,ty,w*.65)
  const bottom=(lang==='fr'?'INTOUCHABLE':'UNTOUCHABLE')+'     +'+r.banked+' '+Art.unit()
  c.fillStyle='#ffdf71';c.font='italic 800 '+Math.max(16,m*.031)+'px Race,Impact';c.fillText(bottom,cx,h-ty,w*.84)
  if(t<.254||t>.75){
   const early=t<.254,txt=early?threat:punch
   const k=early?clamp((.254-t)/.054):clamp((t-.75)*18)
   c.globalAlpha=k;c.font='italic 800 '+(m*(early?.057:.075))+'px Race, Impact'
   c.lineWidth=m*.012;c.lineJoin='round';c.strokeStyle='#14051b';c.fillStyle=early?'#ffdce8':'#fff09f'
   const pos=early?band+m*.074:h-band-m*.082
   c.strokeText(txt,cx,pos,w*.91);c.fillText(txt,cx,pos,w*.91)
  }
  c.restore()
 }
 return {draw,sheet,cameraTime}
})()
