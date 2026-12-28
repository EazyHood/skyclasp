import { Flight } from './engine/flight.mjs';

export const daily = (date=new Date()) =>
  date.getFullYear()*10000+(date.getMonth()+1)*100+date.getDate();
export const clock = ms=>Number.isFinite(ms)?Math.min(180000,Math.max(0,Math.round(ms))):0;
export const range = n=>Array.from({length:n},(_,i)=>i);
export const bound = (x,lo=0,hi=1)=>Math.max(lo,Math.min(x,hi));
export const ease = x=>{const k=bound(x);return k*k*(3-2*k)};
export const swing = x=>1-(1-bound(x))**3;
export const pad = (n,len=2)=>String(n).padStart(len,'0');
const ids = ['OSPREY','PEREGRINE','SWIFT','FINCH','RAVEN','FALCON','HARRIER','KITE','IBIS','JAY','ROOK','HERON','TERN','MERLIN','LARK','KESTREL','KEEL','HAWK','GULL','STARLING','WREN','EGRET','DOVE','ORIOLE'];
export function nameFor(id,day) {
  const offset=(day*13)%ids.length;
  const index=(id-1+offset)%ids.length;
  return ids[index]+' '+pad(Math.floor((id-1)/ids.length)+1);
}

export function course(day=daily(),practice=false) {
  const f = new Flight(day,practice);
  const legs = range(f.count).map(i=>({
    i, start:f.start(i), end:f.end(i), mid:f.center(i), open:f.deadline(i),
    speed:f.travel(i), w:f.width(i), dir:f.direction(i), veil:f.veil(i),
    slope:f.slope(i), trap:f.decoy(i)
  }));
  return { f, day, legs, practice, duration:f.duration };
}
// The briefing is available before there is a race. Read its invariant
// scoring vocabulary from the same compiled rules as an active run.
export function scoringRules(plan=course(20000101)){
  const {f,legs}=plan;
  const first=legs.find(l=>!l.trap);
  return Object.freeze({penalty:f.penalty,perfect:f.perfect,
    max:f.points(first.i,0),edge:f.points(first.i,first.w)});
}
export const rules=scoringRules();
export function replay(plan,tape) {
  if(!Array.isArray(tape)||tape.length!==plan.legs.length) return null;
  // Never trust stored totals or arbitrary user-supplied strings. All races
  // on the wall can be recreated with a day and twelve signed offsets.
  const fresh=course(plan.day,plan.practice);
  for(let i=0;i<tape.length;i++){
    const n=tape[i];
    if(!Number.isInteger(n)||Math.abs(n)>10000||!fresh.f.valid(i,n)) return null;
    if(n!==fresh.f.empty && fresh.f.press(fresh.legs[i].mid+n)!==i) return null;
  }
  return fresh;
}
export function snapshot(plan) {
  return plan.legs.map(l=>plan.f.offset(l.i));
}
export function verdict(plan,leg,offset=plan.f.offset(leg.i)){
  const f=plan.f;
  if(leg.trap) return offset===f.empty?'safe':'trap';
  if(offset===f.empty) return 'pass';
  if(Math.abs(offset)>leg.w) return offset<0?'early':'late';
  if(Math.abs(offset)<=f.perfect) return 'clean';
  if(Math.abs(offset)<=leg.w*.43) return 'great';
  return 'catch';
}
export function moment(plan,t) {
  const {f,legs}=plan;
  const i=f.indexAt(Math.floor(t));
  if(i<0) return {phase:'intro',t,i,score:0};
  if(i>=legs.length) return {phase:'finish',t,i,score:f.score(legs.length)};
  const l=legs[i], dt=t-l.mid, offset=f.offset(i), pressed=offset!==f.empty;
  const decision=pressed?l.mid+offset:l.open+1;
  const known=t>=decision;
  // Normalized progress. The marker is one gate radius from the centre
  // at exactly +/-w. Keep this independent of aspect ratio and visual motion.
  const p=dt/l.speed;
  return {phase:'run',t,i,l,dt,offset,p,pressed,known,decision,age:t-decision,
    score:f.score(known?i+1:i),
    result:known?verdict(plan,l,offset):null,
    points:known?f.points(i,offset):0,
    hidden:l.veil&&!known?ease((dt/l.speed+.43)/.12)*(1-ease((dt/l.speed-.065)/.07)):0};
}
// Compare only decided passes, even if one pilot tapped earlier on this leg.
export function leadGap(frame,rival){
  if(!rival||frame?.phase!=='run')return null;
  return frame.score-rival.f.score(frame.i+(frame.known?1:0));
}
export function report(plan,leader=null) {
  const {f,legs}=plan;
  const rows=legs.map(l=>({
    i:l.i, trap:l.trap, veil:l.veil, offset:f.offset(l.i),
    tap:f.offset(l.i)!==f.empty, res:verdict(plan,l),
    pts:f.points(l.i,f.offset(l.i)), total:f.score(l.i+1),
    rival:leader?.f.offset(l.i)??null,
    target:leader?.f.points(l.i,leader.f.offset(l.i))??null,
    gap:leader?leader.f.score(l.i+1)-f.score(l.i+1):0
  }));
  const sorted=rows.filter(r=>r.tap&&!r.trap).map(r=>r.offset).sort((a,b)=>a-b);
  const n=sorted.length;
  const bias=n?Math.round((sorted[(n-1)>>1]+sorted[n>>1])/2):null;
  const deviants=rows.filter(r=>!r.trap||r.res==='trap');
  const impact=r=> (r.target??(r.trap?0:1000))-r.pts;
  let swingRow=deviants[0];
  for (const row of deviants) if(impact(row)>impact(swingRow))swingRow=row;
  let overtook=null;
  if(leader) {
    for(let j=0;j<rows.length;j++) {
      const before=j?rows[j-1].gap:0,after=rows[j].gap;
      if((before>=0&&after<0)||(before<=0&&after>0)) overtook=j;
    }
    if(rows.at(-1).gap===0)overtook=null;
  }
  return {rows,bias,score:f.score(legs.length),hits:rows.filter(r=>r.pts>0).length,
    avoids:rows.filter(r=>r.res==='safe').length,centers:rows.filter(r=>r.pts===1000).length,
    presses:rows.filter(r=>r.tap).length,swingRow,swingLoss:Math.max(0,impact(swingRow)),overtook};
}
// A bounded in-memory wall is also the fallback for privacy mode, quota
// errors or a venue without persistent storage. An empty run isn't a score.
export const WALL_KEY='skyclasp:wall:1';
const LIMIT=18;
const emptyWall=day=>({day,seq:0,rows:[]});
const validSeq=n=>Number.isSafeInteger(n)&&n>=0&&n<1e8;
export function restoreWall(raw,day){
  const board=emptyWall(day);
  if(!raw||raw.day!==day||!validSeq(raw.seq)||!Array.isArray(raw.rows))return board;
  const seen=new Set(), plan=course(day);
  function restore(entries,cap){
    const restored=[];
    for(const entry of entries.slice(0,cap)){
      if(!validSeq(entry?.id)||entry.id<1||entry.id>raw.seq||seen.has(entry.id))continue;
      const p=replay(plan,entry.tape);if(!p)continue;
      const info=report(p);if(!info.presses)continue;
      seen.add(entry.id);
      restored.push({id:entry.id,tape:snapshot(p),score:info.score,clean:info.centers});
    }
    return restored;
  }
  board.rows=restore(raw.rows,LIMIT);
  if(board.rows.length===LIMIT&&Array.isArray(raw.history))board.history=restore(raw.history,LIMIT*8);
  board.seq=raw.seq;
  return sortWall(board);
}
const order=(a,b)=>b.score-a.score||b.clean-a.clean||a.id-b.id;
// Compare a claimed finish against the verified rows. Rank 0 means
// the new score fell below all 18 retained places. Its tape must be
// plausible for that position even though it is no longer on the board.
export function matchesPlace(board,plan,id,rank){
  if(!Number.isInteger(rank)||rank<0||rank>LIMIT||id!==board.seq)return false;
  const record=report(plan);
  if(!record.presses||board.rows.length!==Math.min(board.seq,LIMIT))return false;
  const tape=snapshot(plan);
  if(rank>0){
    const row=board.rows[rank-1];
    return row?.id===id&&row.tape.every((x,i)=>tape[i]===x);
  }
  return board.rows.length===LIMIT&&!board.rows.some(x=>x.id===id)&&
    order({id,score:record.score,clean:record.centers},board.rows.at(-1))>0;
}

function sortWall(board){
  board.rows.sort(order);
  const dropped=board.rows.splice(LIMIT);
  if(!dropped.length&&!board.history)return board;
  // For every exportable run, preserve the previous eight visible places.
  // An evicted run can never gain a place in a newer top 18, but its
  // timing can still be essential to replaying an older lead change.
  const slots=board.rows.map(({id})=>({
    id,left:8-board.rows.filter(r=>r.id<id).length
  })).filter(s=>s.left>0);
  const prior=[...dropped,...(board.history||[])].sort(order);
  const history=[];
  for(const record of prior){
    if(order(record,board.rows.at(-1))<=0)continue;
    let needed=false;
    for(const slot of slots){
      if(slot.left>0&&record.id<slot.id){slot.left--;needed=true}
    }
    if(needed)history.push(record);
  }
  if(history.length)board.history=history;
  else delete board.history;
  return board;
}
export class Wall {
  constructor(store,day=daily()){
    this.store=store;this.temporary=!store;this.data=emptyWall(day);
    this.refresh(day);
  }
  refresh(day=daily()){
    if(this.data.day!==day)this.data=emptyWall(day);
    if(!this.store||this.temporary)return this.data;
    try{
      const raw=this.store.getItem(WALL_KEY);
      if(!raw)return this.data;
      const parsed=raw.length>40000?null:JSON.parse(raw);
      if(parsed?.day===day){
        const recovered=restoreWall(parsed,day);
        if(recovered.seq>=this.data.seq)this.data=recovered;
      }
    }catch(e){ if(!(e instanceof SyntaxError)) this.temporary=true; }
    return this.data;
  }
  enter(plan,eligible=true){
    if(!eligible||plan.practice||!report(plan).presses)return null;
    const d=this.refresh(plan.day);
    if(d.seq>=99999999)return null;
    const info=report(plan),id=++d.seq;
    d.rows.push({id,tape:snapshot(plan),score:info.score,clean:info.centers});
    sortWall(d);
    if(!this.temporary){
      try{this.store.setItem(WALL_KEY,JSON.stringify(d));}
      catch{this.temporary=true;}
    }
    return {id,rank:d.rows.findIndex(entry=>entry.id===id)+1,name:nameFor(id,d.day)};
  }
}
