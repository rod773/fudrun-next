'use strict';
const ScoreCard=(()=>{
 const {PI,TAU,seed,clamp,gradient,ramp,rect,circle,poly,line,halo,star,coin,btc}=Art
 const portraits=['grin','glory','charge','pump'].map(file=>{const a=new Image();a.src=file+'.webp';return a})
 const head=portraits[0]
 const lines=['I DID IT.','STILL BULLISH.','FUD? NEVER HEARD OF IT.','I BOUGHT YOUR FEAR.','I HELD. YOU POSTED.','SOLD? COULDN’T BE ME.','STILL EARLY.','FEW UNDERSTAND.']
 function next(key,n){
  let old=-1
  try{old=parseInt(localStorage.getItem('fudrun.'+key)??'-1')}catch{}
  const result=(old+1+Math.floor(Math.random()*(n-(old<0?0:1))))%n
  try{localStorage.setItem('fudrun.'+key,result)}catch{}
  return result
 }
 let number=0,photo=null,text='',name='',lang='en',native=false
 const $=k=>document.getElementById(k)
 const format=x=>Math.floor(x).toLocaleString('en-US')
 const local=(fr,en)=>lang==='fr'?fr:en
 const mac=/Mac|iPhone|iPad/.test(navigator.platform)
 function draw(el,info){
  const {meters,sats,best,chapter,cleared}=info
  const head=portraits[info.face||0],eth=Art.ticker()==='ETH'
  const w=1440,h=810
  el.width=w;el.height=h
  const c=el.getContext('2d'),rng=seed(3776)
  c.imageSmoothingQuality='high'
  function txt(str,x,y,sz,col,max,face='Grotesk',align='left'){
   c.font=face==='Race'?'italic 800 '+sz+'px Race, Impact,sans-serif':'700 '+sz+'px Grotesk,sans-serif'
   c.fillStyle=col;c.textAlign=align;c.textBaseline='alphabetic';c.fillText(str,x,y,max)
  }
  rect(c,0,0,w,h,ramp(c.createLinearGradient(0,0,w,h),[[0,'#0b0c25'],[.39,'#160d32'],[.67,'#68255e'],[1,'#1b1437']]))
  halo(c,1136,340,680,eth?'#6154fff5':'#ff5e24f5')
  halo(c,1016,294,446,eth?'#5bceffcf':'#ffcd50e1')
  for(let i=0;i<27;i++)line(c,i*69-280,0,i*69-445,h,'#bbc2fa10',1.7)
  for(let i=0;i<14;i++)line(c,0,i*69+6,w,i*69+6,'#ceb5f213',1.7)
  for(let i=0;i<88;i++){
   const a=rng()*TAU,d=310+396*rng(),x=1080+Math.cos(a)*d,y=412+Math.sin(a)*d
   if(x<523)continue
   const k=301*rng()+140
   line(c,x,y,x+Math.cos(a)*k,y+Math.sin(a)*k,i%4?'#fff4a434':'#ff8b4cb2',rng()*3+1)
  }
  let value=695
  for(let i=0;i<59;i++){
   const x=9+i*26,end=684-i*9.36-49*Math.sin(i*.5)+mathNoise(),col=end<value?'#3af7c4':'#ff4a76'
   line(c,x,Math.min(value,end)-rng()*29,x,Math.max(value,end)+rng()*47,col+'68',2)
   rect(c,x-7,Math.min(value,end),15,Math.max(4,Math.abs(end-value)),col+'53')
   value=end
  }
  function mathNoise(){return 84*(rng()-.5)}
  rect(c,0,0,960,810,ramp(c.createLinearGradient(0,0,960,0),[[0,'#080b20e6'],[.45,'#100b2ae8'],[.68,'#100b2ab0'],[1,'#0e0f2000']]))
  for(let j=0;j<61;j++){
   let x=662+rng()*824,y=rng()*746
   if(j%4===0)star(c,x,y,4+rng()*14,'#ffe685')
   else {c.save();c.translate(x,y);c.rotate(rng()*PI);rect(c,-4,-10,5+rng()*8,9+rng()*16,['#ffdf4f','#fc6b4b','#5affde'][j%3]);c.restore()}
  }
  coin(c,782,147,89,.75,.36);coin(c,1437,135,105,1.04,-.45)
  if(head.naturalWidth){
   c.save();c.shadowColor='#15031895';c.shadowOffsetY=29;c.shadowBlur=44
   c.drawImage(head,633,info.face?-92:-80,895,895);c.restore()
  }
  coin(c,1373,608,103,.38,-.57);coin(c,818,591,49,.64,.55)
  star(c,1363,542,24,'#fff7c2');star(c,726,113,19,'#fff6c1')
  rect(c,0,621,w,189,gradient(c,621,810,[[0,'#100b2500'],[1,'#090a22f2']]))
  // Wordmark and simulated run stats, in the same type and palette as the game.
  for(let j=0;j<3;j++){
   let x=71+20*j,y=62-12*(j===1)
   poly(c,[x,y,x+14,y,x+3,y+38,x-11,y+38],j===1?'#ffee86':'#ffb327')
   line(c,x+13,y-9,x-10,y+47,'#ffb327',3.5)
  }
  txt('FUD',142,105,69,'#fffffa',129,'Race')
  txt('RUN',259,105,69,'#ffc33b',144,'Race')
  if(info.level){
   txt((info.day?'DAILY    '+info.day+'     /     ':'')+'CYCLE   '+info.level,67,170,27,'#fbe2a2',511)
  }
  txt(Art.ticker()+'  /  '+Art.unit()+(info.loss?' NET':' STACKED'),66,242,31,'#afb9d8',470)
  const valueText='+'+format(sats)
  c.save();c.shadowColor='#58ffb331';c.shadowBlur=37
  const textColor=gradient(c,247,428,[[0,'#d1ffef'],[.41,'#75ffd5'],[1,'#21eab5']])
  txt(valueText,56,428,202,textColor,539,'Race')
  c.restore()
  c.font='italic 800 202px Race,Impact'
  let tagX=76+Math.min(c.measureText(valueText).width,532)
  coin(c,tagX+43,379,48,.1,-.13)
  line(c,68,479,632,479,'#ffffff44',2)
  for(const [i,l,v] of [[0,'DISTANCE',meters],[1,'BEST RUN',best]]){
   let x=67+296*i
   txt(l,x,550,27,'#a5acca',256)
   txt(format(v)+' m',x-4,626,65,'#fff7e9',265,'Race')
  }
  rect(c,0,699,w,111,'#090923ed')
  line(c,0,698,w,698,'#ffe2be50',2)
  txt(info.line||lines[0],65,769,44,eth?'#c5c7ff':'#ffcb42',475,'Race')
  txt(cleared?'TAKE PROFITS':info.loss?'HODL    −'+info.loss:chapter,706,766,30,'#a1efd8',420,'Race','center')
  txt('FUD RUN',1372,764,31,'#fffcf6',285,'Grotesk','right')
 }
 function download(){
  if(!photo)return
  const link=document.createElement('a'),url=URL.createObjectURL(photo)
  link.href=url;link.download=name;document.body.appendChild(link);link.click();link.remove()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
 }
 function note(s){$('shareTip').textContent=s}
 function fallbackHint(){
  const paste=mac?'⌘V':'Ctrl+V'
  if(navigator.clipboard?.write&&typeof ClipboardItem!=='undefined')
   return local('Sur X, colle la carte avec '+paste+' avant de publier.','Paste your card with '+paste+' on X before posting.')
  return local('Sur X, ajoute la carte PNG téléchargée.','Attach the downloaded PNG to your post on X.')
 }
 function writeCard(){
  if(!photo)return false
  try{
   const entry=new ClipboardItem({'image/png':photo})
   const p=navigator.clipboard.write([entry])
   p.catch(()=>{note(local('Ajoute la carte PNG téléchargée à ton post.','Attach the downloaded PNG to your post.'));download()})
   return true
  }catch{return false}
 }
 function compose(e){
  if(!photo){e.preventDefault();return}
  if(native){
   e.preventDefault()
   navigator.share({files:[photo],text}).catch(err=>{
    if(err.name==='AbortError')return
    native=false;note(fallbackHint())
   })
   return
  }
  if(!writeCard())download()
  note(fallbackHint())
 }
 async function prepare(info,language){
  const i=++number
  lang=language
  info={...info,face:next('portrait',portraits.length),line:lines[next('line',lines.length)]}
  const btn=$('twitter'),save=$('saveCard'),target=$('scoreImage')
  btn.setAttribute('aria-disabled','true');save.disabled=true;btn.removeAttribute('href')
  note(local('Création de la carte…','Preparing score card…'))
  photo=null;native=false
  text=(info.day?'Daily run '+info.day+'\n':'')+'Survived '+format(info.meters)+' m of Crypto Twitter. Stacked '+format(info.sats)+' '+Art.unit().toLowerCase()+'.'+(info.loss?' HODL cost me '+format(info.loss)+'.':info.cleared?' Took profits.':'')+'\n\n'+info.line+'\n\nFUD RUN'
  if(location.protocol==='https:')text+='\n'+location.origin+'/'
  name='FUD-RUN-'+info.meters+'m-'+info.sats+Art.unit().toLowerCase()+'.png'
  target.setAttribute('aria-label','Klintoshi #3776 · '+info.meters+' m · +'+info.sats+' '+Art.unit().toLowerCase()+' · '+local('Record','Best')+' '+info.best+' m')
  draw(target,info)
  await Promise.allSettled([portraits[info.face].decode(),document.fonts.ready])
  if(!portraits[info.face].naturalWidth)info.face=0
  if(i!==number)return
  draw(target,info)
  target.toBlob(b=>{
   if(i!==number||!b)return
   photo=new File([b],name,{type:'image/png'})
   try{native=!!(navigator.share&&navigator.canShare?.({files:[photo],text}))}catch{}
   btn.href='https://twitter.com/intent/tweet?text='+encodeURIComponent(text)
   btn.removeAttribute('aria-disabled');save.disabled=false
   note(native?local('Choisis X pour partager la carte et le score.','Choose X to share the card and score.'):fallbackHint())
  },'image/png')
 }
 $('twitter').onclick=compose;$('saveCard').onclick=download
 return {prepare,draw,head}
})()
