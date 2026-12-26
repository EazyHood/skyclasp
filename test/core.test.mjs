import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { Flight } from '../src/engine/flight.mjs';

const vectors = '.build/jvm.ndjson';
test("identical Kotlin JVM and JS courses, event tapes and scores", {skip:existsSync(vectors)?false:'Run npm run kotlin to generate JVM vectors.'}, () => {
  const lines=readFileSync(vectors,'utf8').trim().split(/\r?\n/);
  assert.equal(lines.length,512);
  for(const line of lines){
    const [day,practice,plan,intents,tape,score] = JSON.parse(line);
    const f=new Flight(day,practice);
    assert.deepEqual(plan, Array.from({length:f.count},(_,i)=>[f.start(i),f.center(i),f.direction(i),f.slope(i),f.decoy(i),f.veil(i)]));
    for (const t of intents) { assert.ok(f.press(t)>=0);assert.equal(f.press(t),-1); }
    assert.deepEqual(Array.from({length:f.count},(_,i)=>f.offset(i)),tape);
    assert.equal(f.score(f.count),score);
  }
});
test("the first press wins, with no carryover across 5,000 consecutive booth turns",()=>{
  for(let d=0;d<5000;d++) {
    const f=new Flight(20261225+d,false);
    assert.equal(f.score(f.count),0);
    let good=0;
    for(let i=0;i<f.count;i++){
      assert.equal(f.offset(i),f.empty);
      assert.equal(f.indexAt(f.start(i)-1),i-1);
      assert.equal(f.indexAt(f.end(i)-1),i);
      assert.equal(f.indexAt(f.end(i)),i+1);
      assert.equal(f.valid(i,-f.travel(i)-1),false);
      assert.equal(f.valid(i,f.deadline(i)-f.center(i)+1),false);
      if(f.decoy(i)){assert.equal(f.points(i,0),-450);continue;}
      assert.equal(f.points(i,f.width(i)),300);
      assert.equal(f.points(i,-f.width(i)-1),0);
      assert.equal(f.press(f.center(i)+16),i);
      assert.equal(f.press(f.center(i)+17),-1);
      assert.equal(f.press(f.deadline(i)+1),-1);
      assert.equal(f.offset(i),16);
      good++;
    }
    assert.equal(good,9);
    assert.equal(f.score(f.count),9000);
    assert.ok(f.duration>=26000&&f.duration<33000);
  }
});
test("pressing in every frame is worse than aiming and never claims a win",()=>{
  const f=new Flight(20261226,false);
  for(let t=0;t<=f.duration+1500;t+=7) f.press(t);
  assert.equal(f.score(12),0);
  for(let i=0;i<12;i++)assert.ok(f.offset(i)<=-f.travel(i)+6);
});
test("a stored clean replay cannot reconstruct an offset outside the input fence",()=>{
  const f=new Flight(20270101,false);
  assert.throws(()=>f.points(0,f.travel(0)+1));
  assert.equal(f.press(-5),-1);
  assert.equal(f.press(f.start(0)-1),-1);
  assert.equal(f.press(f.deadline(0)),0);
  assert.equal(f.press(f.end(0)-1),-1);
  assert.equal(f.press(f.duration),-1);
});

test('the pre-race briefing matches the compiled jet and decoy rules across course variations',async()=>{
  const {rules,scoringRules,course}=await import('../src/race.mjs');
  assert.deepEqual(rules,{penalty:450,perfect:16,max:1000,edge:300});
  for(let i=0;i<240;i++){
    const p=course(20261225+i,i%2===1);
    assert.deepEqual(scoringRules(p),rules);
    for(const l of p.legs){
      if(l.trap)assert.equal(p.f.points(l.i,0),-rules.penalty);
      else{
        assert.equal(p.f.points(l.i,rules.perfect),rules.max);
        assert.equal(p.f.points(l.i,l.w),rules.edge);
      }
    }
  }
});
