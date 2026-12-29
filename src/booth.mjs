import {clock,daily,Wall,matchesPlace,leadGap,course,snapshot,replay,moment,report,nameFor,restoreWall,bound,WALL_KEY} from './race.mjs';

import {finishCamera,operateCamera,advanceCamera} from './finish.mjs';
import {Duel,tapTiming,readPair,pairSeed,EVENT_LAG,READY_MS} from './duel.mjs';

export const CHANNEL='skyclasp-live-v1', PING='skyclasp:signal:1';
export const RESET_MS=16900;
const away=30000;
const gapLimit=EVENT_LAG;

// Event timestamps use the same clock as the race on modern browsers.
// Never move a queued press to the current frame. Old presses from a
// previous game and invalid events must not become new center hits.
export function eventTime(stamp,now,origin){
  const t=stamp>1e11?stamp-origin:stamp;
  return Number.isFinite(t)&&t>0&&t<=now+1&&now-t<=gapLimit ? Math.min(now,t) : null;
}
// The only persisted values are game events and explicitly toggled kiosk
// preferences. Nothing is sent over the network.
export function storage(){
  try{const s=window.localStorage;s.setItem('skyclasp:probe','1');s.removeItem('skyclasp:probe');return s}
  catch{return null}
}
export function readSettings(s){
  try{const x=JSON.parse(s?.getItem('skyclasp:setup')||'{}');return {muted:x?.muted===true,lang:x?.lang==='es'?'es':'en'}}
  catch{return {muted:false,lang:'en'}}
}
export function writeSettings(s,v){
  try{s?.setItem('skyclasp:setup',JSON.stringify({lang:v.lang,muted:v.muted}));}catch{}
}
// A flight, including any comparison trace, is dropped wholesale on handoff.
export class Booth {
  constructor(store,hall=false){
    this.hall=hall;
    this.wall=new Wall(store);
    this.state={...readSettings(store),mode:hall?'wall':'home',board:this.wall.data,
      camera:null,duel:null,ready:0,entry:'',temporary:this.wall.temporary,hot:'',eligible:false,
      full:false,offline:false,toast:'',ambient:0,inMode:0,
      quiet:false,playback:false,practice:false,frame:null,broadcast:null};
    this.entered=0;this.lastTap=-1000;this.lastSwitch=0;
  }
  transition(mode,now){
    this.state.mode=mode;this.state.hot='';this.entered=now;this.state.inMode=0;
  }
  home(now,day=daily()){
    this.minTap=now;
    Object.assign(this.state,{camera:null,duel:null,ready:0,plan:null,rival:null,rivalId:null,rivalName:'',review:null,frame:null,receipt:null,info:null,
      entry:'',eligible:false,playback:false,practice:false,board:this.wall.refresh(day),toast:'',broadcast:null});
    this.transition('home',now);
  }
  start(now,practice=false,day=daily()){
    this.home(now,day);
    const v=this.state, plan=course(day,practice);
    const top=!practice&&v.board.rows[0];
    v.plan=plan;v.practice=practice;v.eligible=!practice;
    v.rival=top?replay(plan,top.tape):null;
    v.rivalId=v.rival?top.id:null;
    v.rivalName=v.rival?nameFor(top.id,day):'';
    v.entry=practice?'':nameFor(v.board.seq+1,day);
    v.frame=moment(plan,0);
    this.epoch=now;this.lastTap=-1000;this.transition('race',now);
  }
  pair(now,day=daily()){
    this.home(now,day);
    this.transition('pair',now);
  }
  ready(seat,now){
    const v=this.state;
    if(v.mode!=='pair'||now<this.entered||!Number.isFinite(now))return false;
    if(now-this.entered>=READY_MS){this.home(now);return false}
    const bit=seat==='A'?1:seat==='L'?2:0;
    if(!bit||v.ready&bit)return false;
    v.ready|=bit;
    if(v.ready===3){
      const seed=pairSeed(v.board.day,this.lastSeed);
      this.lastSeed=seed;
      v.duel=new Duel(seed);v.plan=v.duel.a;
      v.frame=v.duel.frame(0);this.epoch=now;this.minTap=now;
      this.transition('race',now);
    }
    return true;
  }
  nowPlaying(elapsed){
    const v=this.state;
    return v.duel?v.duel.frame(elapsed):moment(v.plan,elapsed);
  }
  // The last committed frame is the last chance the player could see.
  // The abandonment timeout starts when the interruption is noticed.
  interrupted(now){
    const v=this.state;
    if(v.mode!=='race'||v.playback)return false;
    const elapsed=now-this.epoch;
    if(elapsed<v.plan.f.intro||elapsed-v.frame.t<=gapLimit)return false;
    if(v.duel){
      v.duel=v.duel.rewind(v.frame);
      v.plan=v.duel.a;
    }
    this.pause(now,this.epoch+v.frame.t);
    return true;
  }
  pause(now,frozenAt=now){
    if(this.state.mode!=='race')return;
    if(this.state.playback){this.after(now);return}
    if(this.state.duel&&clock(frozenAt-this.epoch)>=this.state.plan.duration){this.finish(now);return}
    this.state.eligible=false;this.state.entry='';this.stopped=now;this.freeze=frozenAt;
    this.state.frame=this.nowPlaying(clock(this.freeze-this.epoch));
    this.transition('pause',now);
  }
  resume(now){
    if(this.state.mode!=='pause')return;
    if(now-this.stopped>=away){this.home(now);return}
    this.minTap=now;this.epoch+=now-this.freeze;this.transition('race',now);
  }
  tap(now,seat=null){
    const v=this.state;
    if(v.mode!=='race'||v.playback||!Number.isFinite(now)||now<this.epoch||now<this.minTap)return -1;
    if(v.duel)return v.duel.press(seat,clock(now-this.epoch));
    if(now-this.lastTap<60)return -1;
    const ms=clock(now-this.epoch);
    const i=v.plan.f.press(ms);
    if(i>=0)this.lastTap=now;
    return i;
  }
  after(now){
    this.state.playback=false;this.state.frame=null;
    this.timeout=now+RESET_MS;
    this.transition('finish',now);
  }
  finish(now){
    const v=this.state;
    if(v.playback){this.after(now);return}
    if(v.duel){v.info=v.duel.result();this.after(now);return}
    v.info=report(v.plan,v.rival);
    v.receipt=this.wall.enter(v.plan,v.eligible);
    v.board=this.wall.data;v.temporary=this.wall.temporary;
    v.eligible=!!v.receipt;v.entry=v.receipt?.name||'';
    this.after(now);
  }
  watch(now){
    const v=this.state;
    if(v.mode!=='finish'||v.duel)return;
    v.playback=true;
    this.epoch=now;
    v.frame=moment(v.plan,0);
    this.transition('race',now);
  }
  inspect(now,id){
    const v=this.state;
    if(v.mode!=='finish'||!v.duel||!Number.isFinite(now))return false;
    if(now>=this.timeout){this.home(now);return false}
    if(id==='photo'&&!v.camera){
      v.camera=finishCamera(v,now);
      if(!v.camera)return false;
    }else if(id==='verdict'&&v.camera){
      v.camera=null;
    }else if(!operateCamera(v.camera,id,now))return false;
    v.hot='';this.timeout=now+RESET_MS;
    return true;
  }
  review(now,delta){
    const v=this.state;
    if(v.mode!=='finish'||!Number.isFinite(now)||![-1,1].includes(delta))return;
    if(now>=this.timeout){this.home(now);return}
    v.review=((v.review??(v.duel?v.info.focus:v.info.swingRow.i))+delta+12)%12;
    if(v.camera)v.camera=finishCamera(v,now);
    this.timeout=now+RESET_MS;
  }
  // A spectator can request the state even when the pilot page is
  // hidden and its animation clock is not producing frames.
  expire(now){
    const mode=this.state.mode;
    if(mode==='finish'&&now>=this.timeout||
        mode==='pause'&&now-this.stopped>=away||
        mode==='pair'&&now-this.entered>=READY_MS||
        mode==='help'&&now-this.entered>47000){
      this.home(now);
    }
  }
  step(now){
    this.expire(now);
    const v=this.state;
    v.inMode=Math.max(0,now-this.entered);
    v.ambient=now;
    if(v.mode==='race'){
      const elapsed=clock(now-this.epoch);
      v.frame=this.nowPlaying(elapsed);
      if(v.frame.phase==='finish')this.finish(now);
    } else if(v.mode==='finish'){
      advanceCamera(v.camera,now);
    }
    if(v.mode==='finish')v.left=Math.max(0,this.timeout-now);
    return v;
  }
  parcel(now,sent=Date.now()){
    this.expire(now);
    const v=this.state;
    const live=v.plan&&['race','finish','pause'].includes(v.mode);
    return {v:1,sent,day:v.board.day,wall:{day:v.board.day,seq:v.board.seq,rows:v.board.rows},temporary:v.temporary,mode:v.mode,
      pair:live&&v.duel?v.duel.packet(v.mode,v.frame,v.review):null,
      trace:live&&!v.duel?{tape:snapshot(v.plan),practice:v.practice,playback:v.playback,
        eligible:v.eligible,versus:v.rival?snapshot(v.rival):null,rivalId:v.rivalId,
        id:v.receipt?.id??v.board.seq+1,rank:v.receipt?.rank??null,
        elapsed:v.mode==='finish'?v.plan.duration:clock((v.mode==='pause'?this.freeze:now)-this.epoch)}:null};
  }
}

function recordValid(packet,t){
  return packet&&packet.v===1&&Number.isFinite(packet.sent)&&Math.abs(t-packet.sent)<3400&&
    Number.isInteger(packet.day)&&packet.day>=20200101&&packet.day<=22001231;
}
export function receive(packet,when=Date.now()){
  if(!recordValid(packet,when))return null;
  const board=restoreWall(packet.wall,packet.day);
  const base={board,temporary:packet.temporary===true,broadcast:null,received:when};
  if(packet.pair){
    if(!packet.trace)base.broadcast=readPair(packet.pair,packet.mode,packet.sent);
    return base;
  }
  const trace=packet.trace;
  if(!trace||!['race','finish','pause'].includes(packet.mode))return base;
  if(!Number.isInteger(trace.id)||trace.id<=0||trace.id>1e8||!Number.isFinite(trace.elapsed))return base;
  const practice=trace.practice===true;
  const p=replay(course(packet.day,practice),trace.tape);
  if(!p)return base;
  const done=packet.mode==='finish',watching=trace.playback===true;
  if(!Number.isInteger(trace.elapsed)||trace.elapsed<0||done&&trace.elapsed<p.duration)return base;
  const receipt=trace.rank==null?null:{id:trace.id,rank:trace.rank};
  const eligible=trace.eligible===true;
  if(receipt){
    if(!eligible||practice||(!done&&!watching)||!matchesPlace(board,p,trace.id,trace.rank))return base;
  }else if(eligible&&(practice||done||watching||packet.mode!=='race'||trace.id!==board.seq+1)){
    return base;
  }
  const elapsed=clock(trace.elapsed);
  const rival=trace.versus&&!practice&&Number.isInteger(trace.rivalId)&&trace.rivalId>=1&&trace.rivalId<trace.id?
    replay(course(packet.day),trace.versus):null;
  const rivalName=rival?nameFor(trace.rivalId,packet.day):'';
  base.broadcast={plan:p,mode:packet.mode,rival,rivalName,practice,eligible,entry:eligible?nameFor(trace.id,packet.day):'',
    receipt,playback:trace.playback===true,info:packet.mode==='finish'?report(p,rival):null,
    frame:packet.mode==='finish'?null:moment(p,elapsed),elapsed,stamp:packet.sent};
  return base;
}

// A concise spoken equivalent of the public board. Preserve unranked
// status even on clients that can only read the accessible status line.
export function wallStatus(s){
  const b=s.broadcast,es=s.lang==='es';
  const lead=s.board.rows.slice(0,5).map(r=>r.score).join(' • ');
  const count=s.board.seq;
  const title='Skyclasp. '+count+(es?(count===1?' vuelo':' vuelos'):(count===1?' run':' runs'))+(lead?' · '+lead:'');
  if(!b)return title;
  if(b.duel){
    const r=b.info||b.frame.tally;
    const label=b.mode==='pause'?(es?'Pausa':'Paused'):b.info?(es?'Final':'Finished'):(es?'Duelo':'Duel');
    const result=b.info?(r.winner===null?(es?'Sin duelo':'No contest'):r.winner===0?(es?'Empate':'Draw'):(es?'Gana ':'Winner ')+(r.winner===1?'A':'L')):'';
    const selected=b.info?(es?'Cruce ':'Pass ')+((b.review??r.focus)+1):'';
    const row=b.info?.rows[b.review??r.focus];
    const times=row?'A '+tapTiming(row.a,es)+', L '+tapTiming(row.l,es):'';
    return [label,'A '+r.left,'L '+r.right,result,times,selected].filter(Boolean).join(' · ');
  }
  const phase=b.mode==='pause'?(es?'Pausa':'Paused'):b.playback?(es?'Repetición':'Replay'):
    b.practice?(es?'Práctica':'Practice'):b.eligible===false?(es?'Sin puesto':'Unranked'):
    b.mode==='finish'?(es?'Final':'Finished'):(es?'En vuelo':'On course');
  const delta=b.eligible?leadGap(b.frame,b.rival):null;
  const margin=delta===null?'':' · '+(delta>0?'+':'')+delta+' vs '+b.rivalName;
  return title+' · '+phase+' '+(b.entry?b.entry+' ':'')+(b.frame?.score??b.info?.score??0)+margin;
}

export function joinWall(booth,store,refresh){
  const s=booth.state;
  let bus=null;
  try{if(typeof BroadcastChannel==='function')bus=new BroadcastChannel(CHANNEL)}catch{/* Storage events still work in some restricted contexts. */}
  let next=0,received=-1,lastSigned='',lastSync=0,wallAck=0;
  s.connected=false;
  const send=(now,force=false)=>{
    if(booth.hall)return;
    const key=[s.mode,s.frame?.i,s.frame?.known,s.frame?.score,s.frame?.tally?.right,s.review,s.entry,s.board.seq,s.board.day].join('|');
    if(force||now>=next||lastSigned!==key){
      next=now+(s.mode==='race'?270:1020);lastSigned=key;
      const payload=booth.parcel(now);
      if(bus)bus.postMessage(payload);
      else try{
        store?.setItem(PING,JSON.stringify(payload));
        store?.removeItem(PING);
      }catch{}
    }
  };
  const read=m=>{
    if(!booth.hall){
      if(m?.ask===1)send(performance.now(),true);
      else if(m?.ack===1) {
        wallAck=Date.now();s.connected=true;refresh();
      }
      return;
    }
    const data=receive(m);
    if(!data)return;
    received=data.received;Object.assign(s,data);
    if(bus)bus.postMessage({ack:1});
    refresh();
  };
  if(bus)bus.onmessage=e=>read(e.data);
  window.addEventListener('storage',e=>{
    if(booth.hall&&e.key===WALL_KEY&&e.newValue&&e.newValue.length<40000){
      try{
        const rec=JSON.parse(e.newValue);
        if(rec?.day===daily()){
          const board=restoreWall(rec,rec.day);
          if(board.seq>s.board.seq||s.board.day!==board.day){s.board=board;refresh();}
        }
      }catch{}
    }
    if(booth.hall&&e.key===PING&&e.newValue&&e.newValue.length<40000){
      try{read(JSON.parse(e.newValue))}catch{}
    }
  });
  if(booth.hall&&bus)bus.postMessage({ask:1});
  const update=now=>{
    if(!booth.hall){
      if(s.mode==='home'&&now-lastSync>1800){
        lastSync=now;const day=daily();
        if(day!==s.board.day) s.board=booth.wall.refresh(day);
      }
      s.connected=Date.now()-wallAck<3850;
      send(now);
      return;
    }
    const tm=Date.now(),live=s.broadcast;
    if(tm-received>3450||tm<received-1200){
      s.broadcast=null;
      if(now-lastSync>1450){
        if(!s.temporary||s.board.day!==daily())s.board=booth.wall.refresh();
        lastSync=now;
      }
    }else if(live?.mode==='race'&&!live.duel){
      live.frame=moment(live.plan,clock(live.elapsed+bound(tm-live.stamp,0,550)));
    }
  };
  return {send,update,close:()=>bus?.close()};
}
