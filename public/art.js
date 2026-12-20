'use strict';
const Art=(()=>{
 const PI=Math.PI,TAU=PI*2,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
 function seed(n){return ()=>{n=(1664525*n+1013904223)>>>0;return n/4294967296}}
 function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
 function ramp(g,a){a.forEach(([p,k])=>g.addColorStop(p,k));return g}
 function gradient(c,y0,y1,a){return ramp(c.createLinearGradient(0,y0,0,y1),a)}
 function rect(c,x,y,w,h,k,r=0){if(!w||!h)return;c.fillStyle=k;if(!r)c.fillRect(x,y,w,h);else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}}
 function circle(c,x,y,r,k){c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 function poly(c,pts,k){c.beginPath();for(let i=0;i<pts.length;i+=2)i?c.lineTo(pts[i],pts[i+1]):c.moveTo(pts[i],pts[i+1]);c.closePath();c.fillStyle=k;c.fill()}
 function line(c,x1,y1,x2,y2,k,sz=1){c.strokeStyle=k;c.lineWidth=sz;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
 function halo(c,x,y,r,col,ay=1){c.save();c.translate(x,y);c.scale(1,ay);let grad=c.createRadialGradient(0,0,0,0,0,r);grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00');rect(c,-r,-r,2*r,2*r,grad);c.restore()}
 function neon(c,x,y,xx,yy,color,t){c.save();c.globalCompositeOperation='lighter';line(c,x,y,xx,yy,color+'23',t*5);line(c,x,y,xx,yy,color+'44',t*2.5);line(c,x,y,xx,yy,color,t);line(c,x,y,xx,yy,'#fff9',t*.35);c.restore()}
 function star(c,x,y,s,col='#fff5cb'){c.save();c.translate(x,y);c.scale(s,s);poly(c,[0,-1,.11,-.1,.68,0,.1,.1,0,1,-.1,.1,-.68,0,-.11,-.1],col);c.restore()}
 function btc(c,x,y,r,k){c.save();c.translate(x,y);c.scale(r/100,r/100);c.rotate(.22);c.fillStyle=k;c.fill(new Path2D('M-53 -65H-26V-88H-12V-65H1V-88H15V-64Q55-62 55-32Q55-11 36-5Q64 1 64 27Q64 62 15 64V88H1V65H-12V88H-26V65H-55L-50 46H-40Q-33 46-33 38V-39Q-33-46-42-46H-53ZM-7-46V-10Q24-10 24-29Q24-46-7-46ZM-7 7V46Q33 46 33 26Q33 7-7 7Z'),'evenodd');c.restore()}
 function eth(c,x,y,r,k){c.save();c.translate(x,y);c.scale(r,r);poly(c,[0,-1,.6,0,0,.34,-.6,0],k);poly(c,[.6,.11,0,.48,-.6,.11,0,1],k);poly(c,[0,-1,.6,0,0,.34],'#17075566');c.restore()}
 function candles(c,x,y,w,h,rng,opaque=1){
  c.save();c.translate(x,y);c.globalAlpha*=opaque;let n=15,dx=w/n,t=h*.7;
  for(let i=0;i<n;i++){
   let b=clamp(t+(rng()-.56)*h*.58,h*.08,h*.92),hi=Math.min(t,b),lo=Math.max(t,b),k=b>t?'#ff305f':'#29fac5';
   line(c,(i+.5)*dx,hi-rng()*h*.11,(i+.5)*dx,lo+rng()*h*.11,k,dx*.085);
   rect(c,(i+.18)*dx,hi,dx*.64,Math.max(dx*.21,lo-hi),k);t=b
  }
  c.restore()
 }
 function city(c,W,H,cx,hy,home,portrait){
  const rng=seed(3776),scale=Math.max(H/880,.48),sun=H*(home?(portrait?.167:.215):portrait?.103:.14);
  let sy=hy-sun*(home?.99:.87);
  c.save();rect(c,0,0,W,H,gradient(c,0,hy,[[0,'#090722'],[.22,'#21134d'],[.43,'#592392'],[.63,'#c13e99'],[.87,'#ff7553'],[1,'#ff944e']]));
  halo(c,cx,sy,sun*2.5,'#fe503da9',1);halo(c,cx,sy,sun*1.4,'#ff9526be',1.07)
  for(let i=0;i<410;i++){
   let x=W*rng(),y=hy*(.84*rng()),v=rng();if(v>.972)star(c,x,y,scale*(2+4*rng()),'#fff0d6bc');else rect(c,x,y,rng()*1.3*scale+.35,1.4*scale,'#dedbff'+(Math.floor((rng()*.7+.2)*200)).toString(16))
  }
  for(let i=0;i<8;i++){
   let x=rng()*W,y=rng()*hy*.6,l=(.04+.2*rng())*H;let g=ramp(c.createLinearGradient(x,y,x+l,y-.32*l),[[0,'#fff9e4a8'],[.17,'#fdd1efa0'],[1,'#ecabff00']]);
   poly(c,[x,y,x+l,y-.32*l,x+1,y+scale*.9],g)
  }
  let sg=gradient(c,sy-sun,sy+sun,[[0,'#fff2ac'],[.30,'#ffca63'],[.64,'#ff7547'],[1,'#ff315c']])
  c.save();c.beginPath();c.arc(cx,sy,sun,0,TAU);c.clip()
  rect(c,cx-sun,sy-sun,2*sun,1.01*sun,sg)
  for(let i=0;i<9;i++)rect(c,cx-sun,sy+sun*(.024+i*.12),2*sun,sun*(.106-.008*i),sg)
  c.restore()
  for(let i=0;i<70;i++){
   let x=rng()*W,y=hy*(.36+rng()*.55),sz=(.02+rng()*.32)*H,k=rng()>.5?'#ffb3a22a':'#ff90a045'
   poly(c,[x-sz,y,x-.21*sz,y-.007*H*rng(),x+.42*sz,y-.004*H*rng(),x+sz,y,x+.03*sz,y+.003*H],k)
  }
  for(let q=0;q<3;q++){
   let yp=hy-H*(.055-q*.027)
   const pts=[0,H];for(let x=-20*scale;x<=W+40*scale;x+=20*scale)pts.push(x,yp-Math.abs(x-cx)*.024-rng()*.03*H-.025*H*Math.sin(22*x/H));
   pts.push(W,H);poly(c,pts,['#a93a83','#83367f','#673275'][q])
  }
  const schemes=[['#742d77','#b14489','#ff99ab','#ee70a0'],['#44215f','#79307d','#dd589c','#6a65c0'],['#211548','#401b69','#d646b4','#5751bc'],['#100e2e','#211446','#e94b8c','#4140aa'],['#090b1e','#151236','#d13a96','#383594']]
  for(let layer=0;layer<5;layer++){
   const [black,purple,red,blue]=schemes[layer],sz=(.45+layer*.46)*scale
   for(let side of [-1,1]){
    let off=H*[.015,.055,.143,.265,.47][layer]
    while((side===1?cx+off<W:cx-off>0)){
     let bw=(21+rng()*44)*sz,axis=cx+side*(off+bw/2),x=axis-bw/2,orient=side>0?1:-1
     let bh=H*(.025+.032*layer+rng()*(.076+layer*.044))+off*(layer+1)*.055
     if(layer>1&&rng()>.71)bh*=1.39
     bh*=clamp(off/H*2.2+.39,.54,1.3)
     let y=hy-bh,x1=x+bw*.19,x2=x+bw*.81
     const tone=rng()>.45?red:blue;
     if(rng()<.77){
      let th=sz*(4+rng()*11)
      rect(c,x1,y-th,x2-x1,th+1,black);rect(c,x1,y-th,x2-x1,sz*.9,tone)
      if(rng()>.49){
       let top=y-sz*(15+40*rng());line(c,axis,top,axis,y,black,sz*1.41)
       line(c,axis,top,axis,y-th,tone,sz*.33);circle(c,axis,top,1.2*sz,'#ff795e');halo(c,axis,top,7*sz,'#ff603482')
      }
     }
     let gw=side===1?bw*.23:bw*.74
     rect(c,x,y,bw,bh+.15*H,black);rect(c,side===1?x:x+gw,y,side===1?gw:bw-gw,bh+.15*H,purple);
     rect(c,x,y,bw,1*sz,tone)
     for(let j=4*sz;j<bh;j+=5.3*sz){
      const chance=rng(),row=rng()>.86;
      for(let k=2*sz;k<bw-sz;k+=4.8*sz)if(rng()<chance*.69){
       const col=rng()>.94?'#ffb970':rng()>.37?tone:blue
       rect(c,x+k,y+j,sz*2.1,sz*(row?2.8:1.35),col+(rng()>.3?'6a':'dc'))
      }
     }
     if(layer>1){
      if(rng()>.37)neon(c,x+gw,y+sz*2,x+gw,y+bh*(.3+rng()*.65),rng()>.53?'#ef3a92':'#3c71ff',sz*.85)
      if(rng()>.53){
       for(let m=0;m<3;m++)rect(c,x,y+sz*(4+3*m),bw,sz*1.1,tone)
      }
      if(layer>=3&&rng()>.22){
       let bx=x+bw*.09,by=y+bh*(.07+rng()*.33),fw=bw*.82,fh=fw*(rng()*.42+.62),symbol=rng(),glow=rng()>.48?'#ff9d40':'#59e0ff'
       rect(c,bx,by,fw,fh,'#100a2c')
       if(symbol<.38)candles(c,bx,by,fw,fh,rng)
       else{
        let rad=Math.min(fh,fw)*.4;halo(c,axis,by+fh*.5,rad*1.6,glow+'63')
        if(symbol>.76)eth(c,axis,by+fh*.5,rad,glow)
        else if(symbol>.61){c.textAlign='center';c.fillStyle=glow;c.font=fw*.61+'px Cond';c.fillText('GM',axis,by+fh*.5+fw*.25,fw*.87)}
        else btc(c,axis,by+fh*.5,rad,glow)
       }
       rect(c,bx,by+fh,fw,1.3*sz,tone)
      }
     }
     off+=bw+sz*(rng()*7-2)
    }
   }
   if(layer===1)halo(c,cx,hy,H*.36,'#ff7435ad',.44)
  }
  halo(c,cx,hy,H*.36,'#ff4a7978',.32)
  c.restore()
 }
 let asset='BTC'
 function choose(ticker){asset=ticker==='ETH'?'ETH':'BTC'}
 const unit=()=>asset==='BTC'?'SATS':'GWEI'
 const ticker=()=>asset
 const shade=()=>asset==='BTC'?'#ffc13b':'#aeaaff'
 function coinArt(){
  const v=canvas(290,290),c=v.getContext('2d');c.translate(145,145);
  const gold=gradient(c,-142,142,[[0,'#fffada'],[.15,'#ffce37'],[.47,'#ff9214'],[.66,'#fff677'],[1,'#db520c']])
  circle(c,0,0,144,'#ba4c07');circle(c,0,0,141,gold);circle(c,0,0,129,'#fff7a1');circle(c,0,0,125,'#c85500');
  circle(c,0,0,120,gradient(c,-113,120,[[0,'#ffa50a'],[.58,'#ff7503'],[1,'#ffc827']]));
  for(let i=0;i<54;i++){c.rotate(TAU/54);rect(c,-2,-117,4,9,'#ffde65',2)}
  c.rotate(-TAU);btc(c,1,5,110,'#ba4504');btc(c,0,0,110,'#fff876');btc(c,0,-3,110,gradient(c,-90,90,[[0,'#fffce3'],[.5,'#ffe572'],[1,'#ffdb45']]))
  return v
 }
 const token=coinArt()
 const pearl=canvas(290,290)
 {
  const c=pearl.getContext('2d');c.translate(145,145)
  circle(c,0,0,144,'#22245e')
  circle(c,0,0,141,gradient(c,-142,142,[[0,'#f5fcff'],[.24,'#78afff'],[.52,'#6554d0'],[.82,'#e1d9ff'],[1,'#8461ff']]))
  circle(c,0,0,129,'#dde4ff');circle(c,0,0,125,'#242383')
  circle(c,0,0,120,gradient(c,-110,118,[[0,'#7d64ed'],[.58,'#453db4'],[1,'#928dff']]))
  for(let j=0;j<54;j++){c.rotate(TAU/54);rect(c,-2,-117,4,9,'#c8c0ff',2)}
  eth(c,2,4,99,'#221e78');eth(c,0,-1,99,'#ffffff')
  poly(c,[0,-100,59.4,-1,0,-31],'#a4c9ff');poly(c,[0,-31,0,32,-59.4,-1],'#d2d7ff')
 }

 function coin(c,x,y,r,phase=0,tilt=0){
  c.save();c.translate(x,y);c.rotate(tilt);let scale=Math.abs(Math.cos(phase)),d=Math.sin(phase)*.29*r;
  halo(c,0,0,r*1.65,asset==='ETH'?'#a076ffae':'#ff9b1b66');c.save();c.scale(Math.max(.04,scale),1);
  if(Math.abs(d)>1){let x1=-d/scale;x1=clamp(x1,-r*6,r*6)
   const metal=asset==='ETH'?gradient(c,-r,r,[[0,'#c5ecff'],[.55,'#2c238c'],[1,'#adacff']]):gradient(c,-r,r,[[0,'#ffed80'],[.32,'#f68f0c'],[.55,'#a53b06'],[.87,'#e7670a'],[1,'#ffbb14']])
   circle(c,x1,0,r,metal);rect(c,Math.min(x1,0),-r,Math.abs(x1),r*2,metal)
   if(r>15)for(let i=-.93;i<.94;i+=.12)rect(c,-Math.sign(d)*Math.sqrt(1-i*i)*r+Math.min(x1,0),i*r,Math.abs(x1),r*.033,'#62200783')
  }
  c.drawImage(asset==='ETH'?pearl:token,-r,-r,r*2,r*2);c.restore();c.restore()
 }
 function avatar(c,x,y,r,kind=0){
  c.save();c.translate(x,y);c.scale(r/20,r/20);circle(c,0,0,20,['#482635','#353864','#603431','#0e505b'][kind%4]);
  for(let i of [-1,1]){circle(c,i*10,-9,5,'#cf8053');circle(c,i*10,-9,2.8,'#73342b')}
  circle(c,0,1,13.4,'#bd6d42');circle(c,0,6,7,'#f4bc8f');
  for(let i of [-1,1]){circle(c,i*6,-.5,1.8,'#281523');line(c,i*9,-4,i*3,-2,'#381527',1.9)}
  circle(c,0,4,2.7,'#291321');line(c,-3,9,3,9,'#2a1720',1.4)
  c.restore()
 }
 function tweet(name,body,kind=0,cover=false){
  const v=canvas(564,320),c=v.getContext('2d')
  rect(c,3,3,558,314,'#ff345f',28);rect(c,8,8,548,304,gradient(c,0,320,[[0,'#301937'],[1,'#180d25']]),24)
  rect(c,25,285,514,5,'#fa3456',2)
  avatar(c,68,63,37,kind)
  c.textAlign='left';c.fillStyle='#fff3ec';c.font='700 29px Grotesk,Arial';c.fillText(name,121,74,325)
  for(let i=0;i<3;i++)circle(c,476+i*17,62,4,'#ccb6d8')
  c.fillStyle='#fff';c.font=cover?'700 62px Grotesk,Arial':'78px Cond,Impact'
  c.fillText(body,35,199,496)
  c.strokeStyle='#c395ab';c.lineWidth=3
  c.beginPath();c.arc(52,248,13,2.1,PI*2+1.7);c.lineTo(42,265);c.closePath();c.stroke()
  c.font='700 22px Grotesk,Arial';c.fillStyle='#d1adc4';c.fillText('69',80,256)
  c.stroke(new Path2D('M201 259V239L194 246M201 239L208 246M201 259H220M229 238H213M229 238V259L222 252M229 259L236 252'))
  c.fillText('420',247,256)
  c.fillStyle='#ff4463';c.fill(new Path2D('M390 261C386 256 365 243 378 235Q384 231 390 239Q396 231 403 235C416 243 395 256 390 261'))
  c.fillStyle='#f6b5c3';c.fillText('1.2k',419,256)
  return v
 }
 return {choose,unit,ticker,shade,PI,TAU,clamp,seed,canvas,ramp,gradient,rect,circle,poly,line,halo,neon,star,btc,eth,candles,city,coin,tweet}
})()
