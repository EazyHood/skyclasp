import {clock,course,ease,moment,replay,report,snapshot} from './race.mjs';

// A single source of time bounds for the dispatch path and both pilots.
// A press stamped exactly at close is still accepted if its event was
// queued. Show the result only once nothing in that queue can change it.
export const EVENT_LAG=310;
export const READY_MS=30000;
export const seats=['A','L'];
// One description for the desk and the audience, including the signed
// offset on a red X. A withheld input never turns into a time of zero.
export function tapTiming(row,es,short=false){
  if(!row.tap){
    if(row.trap)return es?'Dejó pasar':'Skipped';
    return es?'Sin toque':'No tap';
  }
  const n=Math.abs(row.offset)+' ms';
  if(short&&(row.trap||row.offset!==0))return (row.offset<0?'−':row.offset>0?'+':'')+n;
  const when=row.offset===0?(es?'Centro exacto':'Dead center'):
    n+(es?(row.offset<0?' antes':' después'):(row.offset<0?' early':' late'));
  return row.trap?(es?'Cayó en la X, ':'Hit the X, ')+when:when;
}

export function seatForKey(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.repeat)return null;
  // The printed letter wins even on layouts where e.code is a different key.
  const letter=e.key?.toUpperCase();
  if(letter&&letter!=='UNIDENTIFIED')return seats.includes(letter)?letter:null;
  return e.code==='KeyA'?'A':e.code==='KeyL'?'L':null;
}
export function seatForX(clientX,{left,width}){
  const x=clientX-left;
  return Number.isFinite(x)&&Number.isFinite(width)&&x>=0&&x<width?(2*x<width?'A':'L'):null;
}

// Duels get a fresh shared course without showing the next solo course.
// The index never persists, and neither pilot's taps enter the daily wall.
export function pairSeed(day,previous){
  const n=day%65521;
  let next=((previous??n)+8191)%65521;
  if(next===n)next=(next+8191)%65521;
  return next;
}
const decisionOf=(l,a,b,empty)=>a!==empty&&b!==empty?l.mid+Math.max(a,b):l.open+EVENT_LAG+1;
export class Duel {
  constructor(seed,a=course(seed),l=course(seed)){
    this.seed=seed;this.a=a;this.l=l;
    this.past=null;
  }
  press(seat,ms){
    const host=seat==='A'?this.a:seat==='L'?this.l:null;
    if(!host||!Number.isInteger(ms)||ms<0||ms>=this.a.duration)return -1;
    const hit=host.f.press(ms);
    if(hit>=0)this.past=null;
    return hit;
  }
  // An accepted event can be newer than the last screen the pilots saw,
  // even with the same rounded timestamp. Keep only visible key locks.
  rewind(frame){
    const restore=(plan,bit)=>{
      const tape=snapshot(plan).map((offset,i)=>
        i<frame.i||(i===frame.i&&(frame.locked&bit))?offset:plan.f.empty);
      return replay(plan,tape);
    };
    return new Duel(this.seed,restore(this.a,1),restore(this.l,2));
  }
  flags(through){
    if(this.past?.through===through)return this.past;
    const {a,l}=this,flags=[];
    let left=0,right=0;
    for(let i=0;i<through;i++){
      const won=a.f.flag(i,a.f.offset(i),l.f.offset(i));
      if(won>0)left++;
      if(won<0)right++;
      flags.push(won);
    }
    return this.past={through,flags,left,right};
  }
  frame(t){
    const {a,l}=this,base=moment(a,t);
    if(base.phase!=='run'){
      const tally=this.flags(base.phase==='finish'?a.legs.length:0);
      return {...base,score:tally.left,tally,locked:0};
    }
    const jet=base.l,i=jet.i,empty=a.f.empty;
    const x=a.f.offset(i),y=l.f.offset(i);
    const hasA=x!==empty&&t>=jet.mid+x,hasL=y!==empty&&t>=jet.mid+y;
    const decision=decisionOf(jet,x,y,empty);
    const known=t>=decision;
    const tally=this.flags(known?i+1:i);
    const best=known?Math.max(a.f.points(i,x),l.f.points(i,y)):0;
    // Do not let an early tap remove a cloud or bend the jet for the other
    // pilot. Feedback on a decoy waits for the sealed result.
    const hidden=jet.veil&&!known?ease((base.p+.43)/.12)*(1-ease((base.p-.065)/.07)):0;
    return {...base,hidden,known,age:t-decision,decision,
      locked:(hasA?1:0)+(hasL?2:0),pressed:false,offset:empty,
      points:best,score:tally.left,tally,flag:known?tally.flags[i]:null,
      tapA:known?x:empty,tapL:known?y:empty,
      result:!known?null:jet.trap?(best===0?'safe':'trap'):best===1000?'clean':best>0?'catch':'pass'};
  }
  result(){
    const left=report(this.a),right=report(this.l);
    const tally=this.flags(this.a.legs.length);
    let gap=0,turn=null,closest=null,spread=Infinity;
    const rows=left.rows.map((a,i)=>{
      const l=right.rows[i],flag=tally.flags[i],before=gap;
      gap+=flag;
      if(Math.sign(before)!==Math.sign(gap))turn=i;
      const difference=Math.abs(Math.abs(a.offset)-Math.abs(l.offset));
      if(a.pts>0&&l.pts>0&&difference<spread){closest=i;spread=difference;}
      return {i,a,l,flag,gap,trap:a.trap,veil:a.veil};
    });
    const contested=left.presses>0&&right.presses>0;
    return {...tally,rows,turn,closest,focus:turn??closest??0,contested,
      winner:contested?Math.sign(gap):null,hitsA:left.hits,hitsL:right.hits};
  }
  // Only sealed offsets go out. The board cannot leak an early tap
  // even if it is on a second monitor closer to one side of the booth.
  packet(mode,frame,review=null){
    const elapsed=mode==='finish'?this.a.duration:clock(frame?.t);
    const through=mode==='finish'?this.a.legs.length:frame.tally.through;
    const cut=p=>snapshot(p).map((n,i)=>i<through?n:p.f.empty);
    return {seed:this.seed,elapsed,through,review:mode==='finish'?review:null,a:cut(this.a),l:cut(this.l)};
  }
}

export function readPair(data,mode,stamp){
  const {seed,elapsed,through,review=null,a,l}=data??{};
  if(review!==null&&(mode!=='finish'||!Number.isInteger(review)||review<0||review>=12))return null;
  if(!Number.isInteger(seed)||seed<0||seed>=65521||
     !Number.isInteger(elapsed)||elapsed<0||
     !Number.isInteger(through)||through<0||through>12||
     !['race','pause','finish'].includes(mode))return null;
  const ref=course(seed);
  if(elapsed>ref.duration||(mode==='finish')!==(elapsed===ref.duration))return null;
  const clean=tape=>Array.isArray(tape)&&tape.length===ref.legs.length&&
    tape.slice(through).every(t=>t===ref.f.empty)?replay(ref,tape):null;
  const plan=clean(a),other=clean(l);
  if(!plan||!other)return null;
  const duel=new Duel(seed,plan,other),frame=duel.frame(elapsed);
  if(frame.tally.through!==through)return null;
  return {duel,plan,mode,stamp,elapsed,review,frame:mode==='finish'?null:frame,
    eligible:false,playback:false,info:mode==='finish'?duel.result():null};
}
