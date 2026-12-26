import test from 'node:test';
import assert from 'node:assert/strict';
import {course, replay, report, snapshot, moment, Wall, restoreWall, nameFor, daily, WALL_KEY} from '../src/race.mjs';
const day=20261225;
class Memory {values=new Map();setItem(k,v){this.values.set(k,v)} getItem(k){return this.values.get(k)??null}}
function fly(day,dt=0,practice=false) {
  const plan=course(day,practice);
  for(const l of plan.legs) if(!l.trap)plan.f.press(l.mid+dt);
  return plan;
}
test('wall contains no names, re-scores stored tapes, respects ties and preserves restart',()=>{
  const m=new Memory(), w=new Wall(m,day),good=fly(day,36),best=fly(day);
  assert.equal(w.enter(good).rank,1);
  assert.equal(w.enter(best).rank,1);
  assert.equal(w.enter(best).rank,2);
  assert.deepEqual(new Wall(m,day).data.rows.map(r=>r.id),[2,3,1]);
  const raw=JSON.parse(m.getItem(WALL_KEY));
  raw.rows[0].score=-200;raw.rows[0].clean=-20;raw.rows[0].name='<script>';
  raw.rows[1].score=999999;raw.rows[1].tape[3]=2**32;
  raw.rows.push(raw.rows[0],null,{},{id:2,tape:[]});
  const fresh=restoreWall(raw,day);
  assert.equal(fresh.rows.length,2);assert.equal(fresh.rows[0].score,9000);
  assert.equal(fresh.rows[0].clean,9);assert.ok(!('name' in fresh.rows[0]));
  assert.equal(restoreWall(raw,day+1).rows.length,0);
  assert.deepEqual(new Wall(m,day+1).data,{day:day+1,seq:0,rows:[]});
  assert.equal(daily(new Date(2026,11,31,23,59)),20261231);
  assert.equal(daily(new Date(2027,0,1)),20270101);
});
test('ranked score survives a broken or unwritable store without saving practice or abandoned turns',()=>{
  const m=new Memory();m.setItem(WALL_KEY,'{');
  const w=new Wall(m,day);assert.equal(w.data.seq,0);
  assert.equal(w.enter(fly(day,0,true)),null);
  assert.equal(w.enter(fly(day),false),null);
  assert.equal(w.enter(course(day)),null);
  assert.equal(w.enter(fly(day)).id,1);
  const broken=new Wall({getItem(){throw Error('disabled')}},day);
  assert.ok(broken.temporary);
  assert.equal(broken.enter(fly(day)).id,1);
  m.setItem=()=>{throw Error('quota')};
  assert.equal(w.enter(fly(day)).id,2);
  assert.equal(w.enter(fly(day)).id,3);
  assert.ok(w.temporary);
});
test('10,000 turns keep a compact bounded wall, with unique automatic callsigns and exact best trace',()=>{
  const w=new Wall(null,day), calls=new Set();
  for(let i=0;i<10000;i++){
    const receipt=w.enter(fly(day,i%187));
    assert.equal(receipt.id,i+1);
    calls.add(receipt.name);
    assert.equal(receipt.name,nameFor(i+1,day));
  }
  assert.equal(calls.size,10000);
  assert.equal(w.data.seq,10000);assert.equal(w.data.rows.length,18);
  assert.ok(JSON.stringify(w.data).length<3000);
  const best=replay(course(day),w.data.rows[0].tape);
  assert.equal(report(best).score,9000);
});
test('the playback has the same score as a live run at every 7-ms step; it never shows a future impulse',()=>{
  const final=fly(day,-35), live=course(day);
  const ghost=replay(live,snapshot(final));
  const tape=snapshot(final);
  for(let t=0;t<=live.duration+10;t+=7){
    for(const l of live.legs){
      if(!l.trap&&l.mid-35<=t)live.f.press(l.mid-35);
    }
    const a=moment(live,t),b=moment(ghost,t);
    assert.equal(a.score,b.score);
    assert.equal(a.result,b.result);
    assert.equal(a.phase,b.phase);
  }
  assert.equal(report(final).bias,-35);
  assert.deepEqual(tape,snapshot(ghost));
  for(const bad of [null,[],Array(12).fill(undefined),Array(12).fill(4294967296),Array(12).fill(.3)]){
    assert.equal(replay(live,bad),null);
  }
});
test('a rival comparison flags the exact overtaking pass and largest missed swing',()=>{
  const rival=fly(day,60), pilot=course(day);
  for(const l of pilot.legs) if(!l.trap&&l.i!==0)pilot.f.press(l.mid);
  const info=report(pilot,rival);
  assert.equal(info.swingRow.i,0);assert.ok(info.swingLoss>800);
  assert.ok(info.overtook>0);assert.ok(info.rows[info.overtook].gap<0);
  assert.equal(info.hits,8);assert.equal(info.avoids,3);assert.equal(info.centers,8);
  assert.equal(report(pilot,pilot).overtook,null);
});
test('the exact edge of the ring and the last quiet instant both match scoring',()=>{
  const p=course(day);
  for(const l of p.legs){
    const first=moment(p,l.start);
    assert.equal(first.p,-1);assert.equal(first.known,false);
    assert.equal(moment(p,l.open).known,false);
    assert.equal(moment(p,l.open+1).result,l.trap?'safe':'pass');
    p.f.press(l.mid-l.w);
    assert.equal(moment(p,l.mid-l.w-1).result,null);
    const judged=moment(p,l.mid-l.w);
    assert.equal(judged.points,l.trap?-450:300);
    assert.equal(judged.hidden,0);
  }
});
