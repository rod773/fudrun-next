'use strict';
const POSTS=[
 ['@perma_bear','BTC IS DEAD','Bitcoin died again. See you at ATH.'],
 ['@paper_hands','SELL IT ALL','You sold. It pumped. Classic.'],
 ['@zeroSoon','GOING TO $0','He’s been waiting for $12k since 2020.'],
 ['@4h_guru','TOP IS IN','Called 17 of the last 2 tops.'],
 ['@exit_liquidity','IT’S OVER','It was over for exactly 3 minutes.'],
 ['@jpeg_police','NFTS ARE DEAD','He saved your JPEG. You still own the ape.'],
 ['@weekly_close','LOWER SOON','Bro zoomed in on the 1s chart.'],
 ['@eth_obituary','ETH TO ZERO','His entire net worth is in gas fees.'],
 ['@spot_only','SHORT IT','Spot only. Except for that 100x short.'],
 ['@bearish_af','NO BOUNCE','He deleted the tweet. You kept the receipt.'],
 ['@paid_group','EXIT NOW','Full thread in the paid group.'],
 ['@macro_larp','DEAD CAT','Sir, this is a higher low.'],
 ['@bagholder','ALTS ARE DEAD','Altseason postponed until next Thursday.'],
 ['@zero_utility','JUST A JPEG','That JPEG ran farther than his portfolio.'],
 ['@sl_tight','DUMP INCOMING','Stopped out to the tick. Again.'],
 ['@trust_me_bro','BANNED AGAIN','Source? Trust me bro.']
]
const GATES=[
 ['RUG PULL','The dev is still typing…'],
 ['100x LONG','Your position lasted one candle.'],
 ['GAS FEES','Swapped $3. Paid $84 in gas.'],
 ['MARGIN CALL','Have you tried adding more collateral?'],
 ['WRONG CHAIN','Your funds are on a spiritual journey.'],
 ['FAT FINGER','You meant to sell 0.1, right?'],
 ['BAD BRIDGE','Estimated arrival time… soon™.'],
 ['SEED LEAK','Support will never DM first.'],
 ['FTX','Funds were, in fact, not SAFU.'],
 ['MEV BOT','That sandwich cost you the whole bag.'],
 ['PUMP & DUMP','You bought the wick. All of it.'],
 ['HARD FORK','Not that kind of fork.']
]
const POWER_TIME=5.5, HANDOFF=1.1, POWER_COST=48, DAILY_CYCLES=3
// A common clock keeps the skeleton, projected obstacles and audio cues together.
// Each power has its own slow-motion shot, with every camera meeting the same key poses.
const STUNT_CUES=[.097,.216,.345,.507,.638,.808,.949]
const STUNT_SPEED=[
 [[0,0],[.64,.7296],[.902,.874224],[1,1]],
 [[0,0],[.218,.275],[.44,.392],[.735,.767],[.875,.865],[1,1]],
 [[0,0],[.333,.414],[.56,.562],[.754,.773],[.895,.867],[1,1]]
]
function stuntTime(u,type=0){
 const keys=STUNT_SPEED[type]||STUNT_SPEED[0]
 for(let i=1;i<keys.length;i++){
  const [end,q]=keys[i],[start,p]=keys[i-1]
  if(u<=end)return p+(q-p)*(u-start)/(end-start)
 }
 return 1
}
const BOSS={2:'AI DRAINER',4:'MARKET MAKER',6:'THE WHALE'}
const dailySeed=day=>Number(day.replaceAll('-',''))+3776
function randomCourse(seed){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
const POWERS=['GHOST MODE','GOD CANDLE','DIAMOND HANDS']
const STAGES=['CRYPTO WINTER','ACCUMULATION','SHAKEOUT','HALVING','BULL RUN','EUPHORIA','CAPITULATION']
const ACCENTS=['#96ebff','#53ffcf','#ff5176','#ffb542','#4bffbc','#ffa0ea','#ff5970']
// The side-scrolling chapters keep their original lengths. The chase spans 1,162 m.
const SECTIONS=[0,236,384,696,846,1158,1298,1600]
const CYCLE_METERS=SECTIONS.at(-1)
function cruise(distance){
 const lap=distance/CYCLE_METERS
 // Carry momentum across the HODL cut, with diminishing gains in endless play.
 return 10+6.7*Math.min(1,lap)+12.8*(1-Math.exp(-.22*Math.max(0,lap-1)))
}
const VIEWS=SECTIONS.slice(1).map((_,i)=>i%2?'side':'runner')
class Run{
 constructor(emit=()=>{},rng=Math.random){
  this.event=emit;this.rand=rng;this.reset()
 }
 daily(day){
  this.rand=randomCourse(dailySeed(day))
  this.reset()
  this.rotation=dailySeed(day)%3
  this.day=day
 }
 reset(){
  Object.assign(this,{x:0,lane:0,y:0,side:0,jumpT:-1,buffer:0,life:3,power:0,autoType:-1,autoZone:-1,spent:false,rotation:0,day:null,loss:0,held:0,taken:false,bonus:0,bossKills:0,steps:0,autoTotal:0,landing:0,banked:0,inv:0,t:0,d:0,speed:10,cycle:0,stage:0,sats:0,stride:0,flash:0,turbo:0,dead:false,cleared:false,items:[],fx:[],row:0,next:38,lastLane:0,prevGate:false,postId:0,gateId:0,lastAlarm:-1,lastCrash:-1,avoided:0,liquidations:0,rescued:0,sweeps:0,lastHit:null})
  this.section(0)
 }
 get flat(){return this.view==='side'}
 section(idx){
  this.zone=idx;this.base=this.cycle*CYCLE_METERS+SECTIONS[idx];this.edge=this.cycle*CYCLE_METERS+SECTIONS[idx+1]
  this.view=VIEWS[idx];this.ice=0;this.chain=0;this.boss=BOSS[idx]||null;this.bossDown=false;this.wounds=0;this.items=[];this.pads=[];this.fx=[]
  this.x=this.side=this.lane=this.lastLane=this.buffer=this.y=this.vy=this.airTime=this.jumps=0
  this.jumpT=-1;this.landing=0;this.prevGate=false;this.row=0;this.warned=false;this.reclaim=false
  if(this.flat)this.makeRoofs()
  else if(this.zone===2||this.zone===6)this.makeCascade()
  else{
   this.next=this.base+(idx===0?38:32)
   this.addCoins(0,this.base+7,6,3.1);this.makeRows()
  }
  if(this.base>0)this.event('section',this.view)
 }
 // Each squeeze has its own trading side and pattern. A row is always
 // reachable from the preceding safe lane with a single lane change.
 makeCascade(){
  const closing=this.zone===6
  const flip=this.rand()<.5?-1:1
  this.addCoins(0,this.base+4,4,3.2)
  let before=0,at=this.base+(closing?23:25)
  for(let j=0;at<this.edge-10;j++){
   const shorts=closing&&[0,1,5].includes(j%8)
   const spacing=(closing?14.3:16.6)-Math.min(3.2,this.cycle*.72)+1.85*this.rand()
   const next=at+Math.max(spacing,cruise(at)*.58)
   if(closing&&(j%8===2||j%8===5)){
    // A tail slap sends a shockwave across every lane. Players can stay in their lane.
    this.items.push({type:'gate',id:3,at,lane:0,tidal:true})
    this.addCoins(before,at-4,4,2.6,true);at=next
    continue
   }
   let safe=j%2?0:(j===0?-flip:(this.rand()<.5?-1:1))
   if(closing&&Math.abs(safe-before)>1)safe=0
   const blocked=j===0&&!closing?[before]:[-1,0,1].filter(x=>x!==safe)
   for(const lane of blocked){
    const leverage=[10,25,50,100,125][Math.min(4,Math.floor(j*.7)+Number(lane===1))]
    this.items.push({type:'liq',drain:!closing,at,lane,safe,shorts,leverage,triggered:false,landed:false})
   }
   this.addCoins(safe,at-4.6,3,3.7)
   before=safe;at=next
  }
 }
 makeRoofs(){
  this.addCoins(0,this.base+5,3,3.3)
  let n=0
  for(let at=this.base+22;at<this.edge-11;){
   const type=(this.zone===3?[3,0,1,5,3,0,2,5]:this.zone===5?[1,2,5,1,3,5,2,3]:[0,1,2,3,4,1,0,4])[n%8]
   const item={type:type===3?'hole':type===1||type===4?'post':'gate',at,lane:0,first:n===0,high:type===5}
   if(this.zone===3&&item.type==='hole'){item.split=true;item.radius=2.12+.34*(n%3)}
   if(item.type==='post')item.id=this.postId++%POSTS.length
   else item.id=item.type==='hole'?0:this.gateId++%GATES.length
   this.items.push(item)
   let len=n%2?14.7:13.6
   if(type===5){
    for(let k=0;k<8;k++)this.items.push({type:'coin',at:at-9+k*2.45,lane:0,h:.9+Math.sin(k*Math.PI/7)*3.35})
   }else if(type===1||type===3){
    this.pads.push({start:at-len*.52,end:at+len*.48,h:1.66})
    this.pads.push({start:at-.9,end:at+len*.87,h:3.05})
    if(this.zone===3||this.zone===5)this.items.push({type:'rescue',at:at+8.8,lane:0,h:3.93})
    for(let k=0;k<5;k++)this.items.push({type:'coin',at:at-6+k*2.9,lane:0,h:2.38})
    for(let k=0;k<(this.zone===1?4:2);k++)this.items.push({type:'coin',at:at+1.1+k*3.15,lane:0,h:3.8})
   }else{
    for(let k=0;k<5;k++)this.items.push({type:'coin',at:at-5.8+k*2.9,lane:0,h:.83+Math.sin(k*Math.PI/4)*1.93})
   }
   if(this.zone===1&&[0,3,6].includes(n)){
    // A single jump follows the low arc. A second jump gets the premium ledge.
    this.pads.push({start:at+.22,end:at+8.2,h:3.07,upper:true})
    for(let j=0;j<3;j++)this.items.push({type:'coin',at:at+.75+j*3.02,h:4.52,lane:0,premium:true})
   }
   if(this.zone===5&&n%2===0){
    this.items.push({type:'coin',at:at+3.9,h:4.99,lane:0,fomo:true})
   }
   n++
   const gap=this.zone===1?15.8:this.zone===3?17.9:18.65
   const v=cruise(at+11)
   const nextTall=this.zone===3?[3,7].includes(n%8):this.zone===5?[2,5].includes(n%8):false
   at+=Math.max(gap,v*1.025)+this.rand()*1.97+(type===5?4:0)+(nextTall?4.15:0)
  }
 }
 roofMotion(dt){
  const y0=this.y
  this.vy-=22.8*dt;this.y+=this.vy*dt
  let floor=0
  if(this.vy<=0){
   for(const pad of this.pads){
    if(this.d>=pad.start-.35&&this.d<=pad.end+.35&&y0>=pad.h-.01&&this.y<=pad.h)floor=Math.max(floor,pad.h)
   }
  }
  if(this.y<=floor&&this.vy<=0){
   if(this.jumpT>=0&&this.airTime>.12)this.touchdown()
   this.y=floor;this.vy=0;this.jumps=0;this.airTime=0;this.jumpT=-1
  }else{
   if(!this.jumps)this.jumps=1
   this.airTime+=dt;this.jumpT=Math.min(.729,this.airTime*.886)
   if(this.y>=4.75){this.y=4.75;this.vy=Math.min(0,this.vy)}
  }
 }
 touchdown(){
  this.landing=.193;this.stride=0;this.event('land')
 }
 get airPhase(){
  if(!this.flat)return Math.min(1,this.jumpT/.80)
  // Drive the falling half from velocity and the nearest landing surface.
  if(this.vy>0)return .5*Math.min(1,1-this.vy/(this.jumps>1?9.15:10.1))
  let floor=0
  for(const p of this.pads)if(this.d>=p.start-.1&&this.d<p.end&&this.y>=p.h)floor=Math.max(floor,p.h)
  const eta=(this.vy+Math.sqrt(this.vy*this.vy+45.6*Math.max(0,this.y-floor)))/22.8
  return .5+.5*Math.max(0,Math.min(1,1-eta/.442))
 }
 get multiple(){return Math.min(5,this.cycle+1)}
 get multiplier(){return this.multiple*(this.zone===4&&this.chain>=5?2:1)}
 get exposed(){return Math.floor(this.held/2)}
 get canHold(){return !this.day||this.cycle+1<DAILY_CYCLES}
 // Charge measures the route to the first rooftop exit. The same unlock
 // condition is replayed by the daily verifier, including after HODL.
 get charge(){
  if(this.spent)return 0
  if(this.zone>=2)return POWER_COST
  const travelled=this.d-this.cycle*CYCLE_METERS
  return Math.max(0,Math.min(POWER_COST-1,Math.floor(POWER_COST*travelled/SECTIONS[2])))
 }
 get ready(){return this.zone>=2&&!this.flat&&!this.spent&&!this.dead&&!this.cleared}
 get nextCycle(){return (this.cycle+1)*CYCLE_METERS}
 stack(n){
  const earned=n*this.multiplier
  this.sats+=earned
  if(this.auto)this.banked+=earned
 }
 get auto(){return this.power>0}
 get stunt(){return this.power>HANDOFF}
 get shotProgress(){return Math.min(1,(POWER_TIME-this.power)/(POWER_TIME-HANDOFF))}
 get nextPower(){return (this.rotation+this.autoTotal)%POWERS.length}
 ignite(){
  if(!this.ready||this.auto)return false
  this.autoType=this.nextPower;this.autoTotal++;this.spent=true
  this.power=POWER_TIME;this.turbo=.39;this.autoZone=this.base
  this.banked=0;this.buffer=0
  // Ease time when used right before a cut. Control always returns in the same zone.
  this.ampSpeed=Math.min(1,Math.max(0,(this.edge-this.d-1)/(POWER_TIME*Math.max(14.5,(this.speed+1.3)*.67))))
  this.event('power',this.autoType)
  return true
 }
 autoMotion(dt){
  const was=this.power
  this.power=Math.max(0,was-dt)
  if(was>HANDOFF&&this.power<=HANDOFF){
   this.inv=0;this.x=this.lane=this.side=this.y=this.vy=this.jumps=this.buffer=0;this.jumpT=-1
   this.fx=[];this.event('handoff',this.banked)
  }
  if(this.power===0){
   this.inv=1.08;this.event('manual')
  }else if(this.stunt){
   const u=stuntTime(this.shotProgress,this.autoType)
   const oldU=stuntTime((POWER_TIME-was)/(POWER_TIME-HANDOFF),this.autoType)
   const beats=STUNT_CUES
   for(let i=0;i<beats.length;i++)if(oldU<beats[i]&&u>=beats[i]){
    this.stack(this.autoType===1?2:1);this.avoided++;this.event('stunt',i)
    if(i===6&&this.autoType===2)this.life=Math.min(3,this.life+1)
   }
  }
 }
 addCoins(lane,from,n,gap,arc=false){
  for(let i=0;i<n;i++)this.items.push({type:'coin',lane,at:from+i*gap,h:arc?.72+Math.sin(Math.PI*i/(n-1))*1.25:.79})
 }
 makeRows(){
  while(this.next<this.d+115&&this.next<this.edge-10){
   const row=this.row++,at=this.next,late=Math.min(1,at/1030),gap=Math.max(cruise(at)*.58,(this.zone===0?17.4:14.9)+this.rand()*2.48-Math.min(3.2,this.cycle*.76)),r=this.rand(),lanes=[-1,0,1]
   const gate=(this.zone===0&&!this.cycle?(row===1||row===4||row>5&&r<.25):(r<.32||row===3))&&!this.prevGate
   const safeLanes=lanes.filter(l=>l!==this.lastLane&&Math.abs(l-this.lastLane)<=1)
   const safe=gate?this.lastLane:row===0?-1:safeLanes[Math.floor(this.rand()*safeLanes.length)]
   if(gate){
    this.items.push({type:'gate',lane:0,at,id:this.gateId++%GATES.length,first:row===1&&!this.zone&&!this.cycle})
    this.addCoins(safe,at-4.8,5,2.4,true)
   }else{
    const closed=[this.lastLane]
    if(row>=3&&r<.66+.24*late+.04*this.cycle||row===2||this.zone===4||this.cycle>=2)closed.push(lanes.find(l=>l!==safe&&l!==this.lastLane))
    for(let l of closed){
     let id=this.postId++%POSTS.length
     if(row>=6&&this.rand()<.52)id=Math.floor(this.rand()*POSTS.length)
     if(this.zone===4)id=[9,4,8,10,2,3,14,7,13,1][(row*2+(l+1))%10]
     const fake=this.zone===4&&row%3!==0&&l===this.lastLane
     this.items.push({type:'post',lane:l,at,id,safe,fake,origin:fake?safe:l,first:row===0&&!this.zone&&!this.cycle})
    }
    this.addCoins(safe,at-6,4,3.8)
   }
   this.lastLane=safe;this.prevGate=gate;this.next+=gap
  }
 }
 move(delta){
  if(this.dead||this.cleared||this.flat||this.auto)return
  const to=Math.min(1,Math.max(-1,this.lane+delta))
  if(to!==this.lane){this.lane=to;this.event('move',delta)}
 }
 jump(){
  if(this.dead||this.cleared||this.auto)return
  if(this.flat){
   if(this.jumps>=2)return
   this.landing=0;this.vy=this.jumps===0?10.1:9.15;this.jumps++;this.airTime=0;this.jumpT=0;this.event('jump')
   return
  }
  if(this.jumpT>=0){if(this.jumpT>.6)this.buffer=.13;return}
  this.jumpT=0;this.buffer=0;this.landing=0;this.event('jump')
 }
 settle(){
  if(!this.cleared||this.taken)return false
  this.taken=true;this.held=0
  return true
 }
 more(){
  if(!this.cleared||this.taken||!this.canHold)return false
  this.held=this.sats
  this.cycle++;this.stage=0;this.spent=false;this.cleared=false;this.next=this.d+37;this.inv=1;this.life=3
  this.section(0);return true
 }
 command(code){
  if(code===0)this.move(-1)
  else if(code===1)this.move(1)
  else if(code===2)this.jump()
  else if(code===3)this.ignite()
  else if(code===4)return this.more()
 }
 // Market Maker orders slide from the decoy to the final solid lane before collision.
 orderLane(o){
  if(!o.fake)return o.lane
  const f=Math.min(1,Math.max(0,(1.50-(o.at-this.d)/this.speed)/.76))
  return o.origin+(o.lane-o.origin)*f*f*(3-2*f)
 }
 tick(dt){
  if(this.dead||this.cleared)return
  this.steps++;this.t+=dt;this.speed=cruise(this.d)
  let progress=(this.d-this.base)/(this.edge-this.base)
  if(this.zone===1)this.speed*=.97
  if(this.zone===2)this.speed+=Math.sin(Math.PI*progress)*1.48
  if(this.zone===4)this.speed+=Math.sin(Math.PI*progress)*2.25
  if(this.zone===6)this.speed+=Math.sin(Math.PI*progress)*2.7
  if(this.auto)this.autoMotion(dt)

  const previous=this.d-this.cycle*CYCLE_METERS;this.d+=dt*this.speed*(this.auto?this.ampSpeed*(this.stunt?.54:.64):1);
  for(const m of [69,420,666,1000,1337])if(previous<m&&this.d-this.cycle*CYCLE_METERS>=m)this.event('meme',m);
  if(this.boss&&!this.bossDown&&this.edge-this.d<5){
   this.bossDown=true;this.bossKills++
   const reward=this.wounds===0?12:4
   this.stack(reward);this.event('bossEnd',reward*this.multiplier)
  }
  if(this.zone<VIEWS.length-1&&this.d>=this.edge){this.section(this.zone+1);progress=0}
  if(this.zone<VIEWS.length-1&&!this.warned&&this.edge-this.d<=this.speed*1.26){this.warned=true;this.event('warning',VIEWS[this.zone+1])}
  if(!this.reclaim&&((this.zone===3&&progress>.656)||(this.zone===5&&progress>.762))){
   this.reclaim=true;this.event('reclaim',this.zone)
  }
  this.stride=(this.stride+dt*(1.55+this.speed*.032))%1
  let delta=this.lane-this.x
  if(this.zone===0){
   // Damped spring. Short overshoot on ice settles before the next winter row.
   this.ice+=dt*(delta*170-this.ice*16.2)
   this.x+=this.ice*dt
   if(Math.abs(this.x)>1){this.x=Math.sign(this.x);this.ice=0}
   if(Math.abs(delta)<.002&&Math.abs(this.ice)<.08){this.x=this.lane;this.ice=0}
  }else this.x+=Math.sign(delta)*Math.min(Math.abs(delta),dt*5.65)
  this.side+=(Math.sign(delta)*Math.min(1,Math.abs(delta)*4)-this.side)*(1-Math.exp(-dt*16))
  for(let k of ['inv','buffer','flash','turbo','landing'])this[k]=Math.max(0,this[k]-dt)
  if(this.flat)this.roofMotion(dt)
  else if(this.jumpT>=0){
   this.jumpT+=dt;const q=this.jumpT/.80
   this.y=1.69*Math.max(0,4*q*(1-q))*(1+.068*Math.sin(q*Math.PI))
   if(q>=1){this.jumpT=-1;this.y=0;this.touchdown();if(this.buffer)this.jump()}
  }
  for(let o of this.items){
   if(o.done)continue
   const z=o.at-this.d,diff=Math.abs(o.lane-this.x)
   if(o.tidal&&!o.warned&&z<this.speed*1.04){o.warned=true;this.event('wave',o)}
   if(o.fake&&!o.warned&&z<this.speed*1.42){o.warned=true;this.event('spoof',o)}
   if(o.type==='rescue'){
    if(Math.abs(z)<1.2&&Math.abs(o.h-this.y-.8)<.88){
     o.done=true;this.rescued++
     if(this.life<3){this.life++;this.event('rescue',true)}
     else{this.stack(5);this.event('rescue',false)}
    }
    continue
   }
   if(o.type==='liq'){
    if(z<=this.speed*1.47&&!o.triggered){
     o.triggered=true
     if(this.lastAlarm!==o.at){this.lastAlarm=o.at;this.event('alarm',o)}
    }
    if(z<=this.speed*.43&&!o.landed){
     o.landed=true;this.liquidations++
     if(this.lastCrash!==o.at){this.lastCrash=o.at;this.sweeps++;this.event('liquidated',o)}
    }
   }
   if(o.type==='coin'){
    if(z>1.1||z<-.98||(!this.auto&&(diff>.48||Math.abs(o.h-this.y-.8)>(this.flat?1.15:1.04))))continue
    o.done=true
    if(this.zone===4&&++this.chain===5)this.event('rally')
    this.stack(o.fomo?6:o.premium?3:1)
    this.event('coin',o)
    if(o.fomo)this.event('fomo')
   }else{
    const tol=this.flat?(o.type==='hole'?o.radius||1.75:1.02):.62
    if(z>tol)continue
    if(z< -tol*.84){
     o.done=true;this.avoided++
     if(o.type==='post'&&!this.auto)this.event('dodge',o)
     continue
    }
    if(!this.auto&&(this.flat ? this.y>(o.type==='hole'?.15:o.type==='post'?1.04:o.high?2.42:.76) : (o.type==='post'||o.type==='liq')?diff>.52:this.y>.65))continue
    o.done=true;o.broken=true
    if(this.power>0){this.avoided++;this.event('smash',o);continue}
    if(this.inv>0){this.avoided++;continue}
    this.wounds++;this.chain=0
    if(o.drain){
     o.stolen=Math.min(this.sats-this.held,7*this.multiple);this.sats-=o.stolen
    }
    this.inv=1.46;this.life--;this.flash=.42;this.lastHit=o
    if(!this.life){this.dead=true;this.loss=this.exposed;this.sats-=this.loss;this.event('death',o);return}
    this.event('hit',o)
   }
  }
  this.items=this.items.filter(o=>o.at>this.d-(this.flat?21:8)&&!((o.type==='coin'||o.type==='rescue')&&o.done))
  if(!this.flat&&this.zone!==2&&this.zone!==6)this.makeRows()
  const st=Math.min(3,Math.floor((this.d-this.cycle*CYCLE_METERS)/(CYCLE_METERS/4)))
  if(st!==this.stage){this.stage=st;let recovered=st===2&&this.life<3;if(recovered)this.life++;this.event('stage',recovered)}
  if(this.d>=this.nextCycle){this.d=this.nextCycle;this.cleared=true;this.event('clear')}
 }
}

