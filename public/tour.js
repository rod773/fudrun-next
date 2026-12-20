'use strict'
const Tour=(()=>{
 const $=id=>document.getElementById(id)
 const en=()=>document.documentElement.lang==='en'
 const say=(fr,eng)=>en()?eng:fr
 const fmt=n=>n.toLocaleString(en()?'en-US':'fr-CH')
 const mood=new Image()
 mood.src='reactions.webp'
 const profile=$('mood').getContext('2d')
 let seq=-1,from=0,until=0,last=-1
 function react(g,id,life=.84){
  seq=id;from=g.t;until=g.t+life
 }
 function face(g){
  if(!mood.naturalWidth)return
  if(g.t<from||g.t>until)seq=-1
  const k=seq<0?Math.min(11,Math.floor(g.t%3.47*22)):Math.min(11,Math.max(0,Math.floor(12*(g.t-from)/(until-from))))
  const n=Math.max(0,seq)
  if(n*12+k===last)return
  last=n*12+k
  profile.clearRect(0,0,234,234)
  profile.drawImage(mood,k*244,n*244,244,244,-49,-43,332,332)
  $('portrait').dataset.mood=n
 }
 // In-game start, followed by the hardware-decoded shot on devices that support it.
 const film=$('take')
 let videoRunning=false,fail=false,stuck=0,prev=0
 function preload(){
  if(Cinema.reduced||!film.canPlayType('video/mp4'))return
  const url='film/start-'+(innerWidth/innerHeight<.9?'p':'d')+'.mp4'
  if(film.getAttribute('src')!==url){film.src=url;film.load()}
 }
 function resetFilm(){
  videoRunning=false;film.pause();film.hidden=true
  if(film.readyState>0)film.currentTime=0
  fail=false;stuck=prev=0
 }
 function clip(old,t,dt){
  if(old<.55&&t>=.55&&film.readyState>=2&&!film.error){
   videoRunning=true;film.hidden=false
   film.play().catch(()=>{fail=true})
  }
  if(!videoRunning)return t
  const now=film.currentTime
  stuck=now===prev?stuck+dt:0;prev=now
  if(film.ended)return Cinema.opening
  if(fail||stuck>.20){film.hidden=true;videoRunning=false;film.pause();return t}
  return .55+now
 }
 function pauseFilm(){if(videoRunning)film.pause()}
 function playFilm(){if(videoRunning)film.play().catch(()=>{fail=true})}
 function running(){return videoRunning}
 let day='',commands=[],nickname='',serial=0,request=0,clockDiff=0
 const serverNow=()=>Date.now()+clockDiff
 const today=()=>new Date(serverNow()).toISOString().slice(0,10)
 // Keep a guest result tied to the same browser for today's UTC course.
 const guestKeys=new Map()
 function guestHeaders(date){
  if(!guestKeys.has(date)){
   const slot='fudrun.dailyGuest'
   let key
   try{
    const saved=JSON.parse(localStorage.getItem(slot)||'null')
    if(saved?.date===date&&/^[a-f0-9]{32}$/.test(saved.key))key=saved.key
   }catch{}
   if(!key){
    key=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
    try{localStorage.setItem(slot,JSON.stringify({date,key}))}catch{}
   }
   guestKeys.set(date,key)
  }
  return {'X-Fud-Guest':guestKeys.get(date)}
 }
 function dateLabel(){
  $('sessionDate').textContent=day+' UTC'
  const left=Math.max(0,Date.parse(day+'T00:00:00Z')+86400000-serverNow())
  const t=new Date(left).toISOString().slice(11,19)
  $('sessionTime').textContent=say('Reset dans ','Reset in ')+t
 }
 function showBoard(data){
  const table=$('board')
  table.replaceChildren()
  if(!data.rows.length)$('standings').textContent=say('Aucun score aujourd’hui. À toi de jouer.','No runs yet. Set the first score.')
  else $('standings').textContent=''
  for(const item of data.rows){
   const row=document.createElement('tr')
   if(item.mine)row.className='myRun'
   for(let value of [item.place,item.handle,fmt(item.distance)+' m',fmt(item.score)+' '+(item.asset==='BTC'?'sats':'gwei')]){
    const td=document.createElement('td');td.textContent=value;row.appendChild(td)
   }
   table.appendChild(row)
  }
  $('boardWrap').scrollTop=0
 }
 async function loadBoard(){
  const id=++request
  day=today();dateLabel()
  $('badName').hidden=true;$('board').replaceChildren()
  $('standings').textContent=say('Chargement du classement…','Loading leaderboard…')
  if(!$('handle').value){
   try{$('handle').value=localStorage.getItem('fudrun.handle')||''}catch{}
   if(!$('handle').value)$('handle').value='Ape_'+Math.floor(Math.random()*9000+1000)
  }
  try{
   const res=await fetch('/api/daily',{headers:guestHeaders(day),cache:'no-store',signal:AbortSignal.timeout(9000)})
   if(!res.ok)throw Error()
   const data=await res.json()
   if(id!==request)return
   if(Number.isFinite(data.utc))clockDiff=data.utc-Date.now()
   day=data.day;dateLabel();showBoard(data)
  }catch{
   if(id===request)$('standings').textContent=say('Classement indisponible. Tu pourras renvoyer ton score en fin de course.','Standings unavailable. Retry your score after the run.')
  }
 }
 setInterval(()=>{
  if(document.body.dataset.scene==='daily'){
   if(day!==today())loadBoard()
   else dateLabel()
  }
 },1000)
 function choose(){
  const h=$('handle').value.trim()
  if(!/^@?[a-zA-Z0-9_]{2,16}$/.test(h)){
   $('badName').textContent=say('Utilise de 2 à 16 lettres, chiffres ou _ après le @ facultatif.','Choose 2 to 16 letters, digits or underscores. The @ is optional.')
   $('badName').hidden=false;$('handle').focus();return false
  }
  nickname=h
  try{localStorage.setItem('fudrun.handle',h)}catch{}
  return true
 }
 function begin(g,daily,rotation){
  commands=[];serial++;seq=-1;until=0
  $('ranking').hidden=true
  if(daily)g.daily(today())
  else {g.rand=Math.random;g.reset();g.rotation=rotation}
 }
 function input(g,code){
  if(g.day)commands.push(g.steps*8+code)
  return g.command(code)
 }
 async function submit(g,open){
  const id=++serial,btn=$('ranking')
  btn.hidden=!g.day
  if(!g.day)return
  const proof=JSON.stringify({day:g.day,handle:nickname,asset:Art.ticker(),commands})
  btn.disabled=true;btn.textContent=say('Vérification de la partie…','Verifying run…')
  try{
   const res=await fetch('/api/daily',{method:'POST',headers:{...guestHeaders(g.day),'Content-Type':'application/json'},body:proof,signal:AbortSignal.timeout(12000)})
   if(id!==serial)return
   if(res.status===409){btn.textContent=say('Défi terminé. Voir le classement du jour','Challenge closed. See today’s board');btn.onclick=open;btn.disabled=false;return}
   if(!res.ok)throw Error()
   const data=await res.json()
   if(id!==serial)return
   const self=data.rows.find(v=>v.mine)
   btn.textContent=(data.accepted?say('Score validé','Score verified'):say('Ton record','Your best'))+'   ·   #'+self.place+'   /   '+say('Classement','Leaderboard')
   btn.onclick=open
  }catch{
   if(id!==serial)return
   btn.textContent=say('Score non envoyé. Réessayer','Score not saved. Retry')
   btn.onclick=()=>submit(g,open)
  }
  btn.disabled=false
 }
 function decision(g){
  const v=' '+Art.unit().toLowerCase()
  $('bankSum').textContent='+'+fmt(g.sats)
  $('bankUnit').textContent=Art.unit()
  $('bossRecap').textContent=fmt(g.d)+' m   /   '+g.bossKills+say(' boss passés',' bosses cleared')
  $('secureInfo').textContent=say('Termine avec ','Finish with ')+fmt(g.sats)+v
  $('riskInfo').textContent=say('Tu risques ','You risk ')+fmt(Math.floor(g.sats/2))+v
  $('nextMult').textContent='×'+Math.min(5,g.multiple+1)
  $('holdHelp').textContent=say('HODL te redonne 3 vies. Le rythme accélère à chaque cycle. Si tu perds, tu rends la moitié de tes gains.','HODL restores 3 lives. Each cycle gets faster. Lose and you give back half your stack.')+(g.day?say(' Encaissement automatique après 3 cycles.',' Automatic cash-out after 3 cycles.'):'')
 }
 return {face,react,preload,clip,resetFilm,pauseFilm,playFilm,running,loadBoard,begin,submit,choose,input,decision}
})()
