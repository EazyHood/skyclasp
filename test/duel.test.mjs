import test from 'node:test';
import assert from 'node:assert/strict';
import {Booth,eventTime,receive,wallStatus,RESET_MS} from '../src/booth.mjs';
import {Duel,seatForKey,seatForX,EVENT_LAG,pairSeed,READY_MS} from '../src/duel.mjs';
import {describeDuel,why} from '../src/split.mjs';
import {course,snapshot,moment,WALL_KEY} from '../src/race.mjs';

const day=20261227;
const store=()=>{const data=new Map();return {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),data}};
const play=(g,epoch=5000)=>{
  g.pair(epoch-250,day);
  assert.ok(g.ready('L',epoch-100));
  assert.ok(g.ready('A',epoch));
  assert.equal(g.state.mode,'race');
  return g.state.plan;
};
test('two seats can arm in either order and a single player cannot start by repeating a key',()=>{
  for(const [a,l] of [['A','L'],['L','A']]){
    const g=new Booth(store());
    g.pair(100,day);
    assert.ok(!g.ready('',135));
    assert.ok(!g.ready(a,99));
    assert.ok(g.ready(a,142));
    assert.equal(g.state.ready,a==='A'?1:2);
    assert.ok(!g.ready(a,170));
    assert.ok(g.ready(l,170));
    assert.equal(g.state.mode,'race');
    assert.ok(!g.ready(a,180));
    assert.equal(g.tap(180,l),-1);
    assert.ok(!g.state.eligible);
    assert.equal(g.tap(170+g.state.plan.legs[0].mid),-1);
  }
});
test('waiting for a second pilot is bounded, including a key queued across the timeout',()=>{
  const g=new Booth(null);
  for(const idle of [true,false]){
    g.pair(100,day);
    g.ready('A',180);
    g.step(100+READY_MS-1);
    assert.equal(g.state.mode,'pair');
    if(idle)g.step(100+READY_MS);
    else assert.ok(!g.ready('L',100+READY_MS));
    assert.equal(g.state.mode,'home');
    assert.equal(g.state.ready,0);
    assert.equal(g.state.duel,null);
  }
});
test('printed keys, international layout and the physical center of a letterboxed stage',()=>{
  assert.equal(seatForKey({key:'a',code:'KeyQ'}),'A');
  assert.equal(seatForKey({key:'q',code:'KeyA'}),null);
  assert.equal(seatForKey({key:'L',shiftKey:true}),'L');
  assert.equal(seatForKey({code:'KeyA'}),'A');
  for(const opt of ['repeat','isComposing','ctrlKey','altKey','metaKey']){
    assert.equal(seatForKey({key:'l',[opt]:true}),null);
  }
  for(const width of [320,410.5,900,1673,4038]){
    const r={left:174,width};
    assert.equal(seatForX(r.left-.01,r),null);
    assert.equal(seatForX(r.left,r),'A');
    assert.equal(seatForX(r.left+width/2-.01,r),'A');
    assert.equal(seatForX(r.left+width/2,r),'L');
    assert.equal(seatForX(r.left+width,r),null);
  }
});

test('144,000 flag decisions on 12,000 courses agree with local points, swap signs and ignore dispatch order',()=>{
  const offsets=[null,-16,0,16,-88,88,56,-40,null,99,-224,203];
  let totals=[0,0,0];
  for(let seed=0;seed<12000;seed++){
    const d=new Duel(seed),other=new Duel(seed),reverse=new Duel(seed);
    for(const leg of d.a.legs){
      const i=leg.i, u=offsets[(seed+i*3)%offsets.length], v=offsets[(seed*3+i+1)%offsets.length];
      const first=[['A',u],['L',v]];
      for(const [game,seq] of [[d,first],[other,[...first].reverse()],[reverse,[['L',u],['A',v]]]]){
        for(const [seat,dt] of seq)if(dt!==null)assert.equal(game.press(seat,leg.mid+dt),i);
      }
      const before=d.frame(leg.mid-310);
      assert.equal(before.l,leg);
      assert.ok(Number.isFinite(before.p*before.l.dir));
      assert.equal(before.tally.through,i);
      assert.equal(before.flag,null);
      const a=d.a.f.points(i,u??d.a.f.empty),l=d.l.f.points(i,v??d.l.f.empty);
      const flag=Math.sign(a-l);
      totals[1+flag]++;
      const after=d.frame(leg.end-1);
      assert.equal(after.flag,flag);
      assert.equal(after.tally.through,i+1);
      assert.equal(other.frame(leg.end-1).flag,flag);
      assert.equal(reverse.frame(leg.end-1).flag,flag?-flag:0);
    }
    const r=d.result(),s=other.result(),z=reverse.result();
    assert.equal(r.left,s.left);
    assert.equal(r.right,z.left);
    assert.equal(r.left,z.right);
    assert.equal(r.winner,s.winner);
    assert.equal(z.winner,r.winner?-r.winner:0);
  }
  assert.ok(totals.every(n=>n>10000));
});
test('two perfect taps share a gate, a miss never beats a skip, only a single decoy tap loses a flag',()=>{
  const g=new Booth(null),p=play(g),d=g.state.duel;
  for(const leg of p.legs){
    const t=leg.mid+5000;
    if(!leg.trap){
      assert.equal(g.tap(t-16,'A'),leg.i);
      assert.equal(g.tap(t,'A'),-1);
      assert.equal(g.tap(t+16,'L'),leg.i);
      assert.equal(g.tap(t+16,'L'),-1);
      assert.equal(d.frame(leg.mid+16).flag,0);
    }else{
      assert.equal(g.tap(t,'A'),leg.i);
      assert.equal(d.frame(leg.end-1).flag,-1);
    }
  }
  const result=g.step(5000+p.duration).info;
  assert.deepEqual([result.left,result.right,result.winner,result.hitsA,result.hitsL],[0,3,-1,9,9]);
  assert.equal(result.turn,p.legs.find(x=>x.trap).i);
  assert.equal(result.focus,result.turn);
  assert.ok(!g.state.receipt);
  assert.equal(g.state.board.seq,0);
});
test('concealed flight, course direction, outcome, and spectator packets are blind to the first press',()=>{
  for(const seat of ['A','L']){
    const g=new Booth(null),p=play(g),d=g.state.duel;
    const jet=p.legs.find(l=>l.veil&&!l.trap);
    const offset=-Math.floor(jet.speed*.27);
    assert.equal(g.tap(5000+jet.mid+offset,seat),jet.i);
    const clean=course(p.day),other=seat==='A'?'L':'A';
    const early=jet.mid+offset+7;
    const before=g.step(5000+early).frame;
    assert.equal(before.known,false);
    assert.equal(before.l,jet);
    assert.equal(before.hidden,moment(clean,early).hidden);
    assert.equal(before.hidden,1);
    assert.deepEqual([before.result,before.points,before.tapA,before.tapL],[null,0,p.f.empty,p.f.empty]);
    assert.equal(before.locked,seat==='A'?1:2);
    const pkt=g.parcel(5000+early,40);
    assert.equal(pkt.trace,null);
    assert.ok(pkt.pair.a.concat(pkt.pair.l).every(n=>n===p.f.empty));
    const wall=receive(pkt,50).broadcast;
    assert.equal(wall.frame.locked,0);
    assert.equal(wall.frame.hidden,before.hidden);
    assert.equal(g.tap(5000+jet.mid,other),jet.i);
    const after=d.frame(jet.mid);
    assert.equal(after.known,true);
    assert.equal(after.flag,seat==='A'?-1:1);
    assert.equal(after.points,1000);
    assert.equal(after.locked,3);
    assert.equal(after.l,jet);
  }
});
test('the last valid queued tap wins before a missing input is resolved, with a one millisecond fence',()=>{
  const p=new Duel(day),jet=p.a.legs.find(l=>l.trap);
  assert.equal(p.press('A',jet.mid),jet.i);
  assert.ok(eventTime(jet.open,jet.open+EVENT_LAG,0)!==null);
  assert.equal(p.frame(jet.open+EVENT_LAG).known,false);
  assert.equal(p.press('L',jet.open),jet.i);
  assert.equal(p.frame(jet.open+EVENT_LAG).flag,0);
  const d=new Duel(day);
  assert.equal(d.press('A',jet.mid),jet.i);
  assert.equal(eventTime(jet.open,jet.open+EVENT_LAG+1,0),null);
  assert.equal(d.press('L',jet.open+1),-1);
  assert.equal(d.frame(jet.open+EVENT_LAG+1).flag,-1);
  assert.equal(d.press('X',jet.mid),-1);
  assert.equal(d.press('L',NaN),-1);
});

test('late lead, last-pass draw, handoff, pause and rematch never mutate stored solo replays',()=>{
  const disk=store(),g=new Booth(disk);
  g.start(50,false,day);
  g.tap(50+g.state.plan.legs[0].mid);
  g.step(50+g.state.plan.duration);
  const saved=disk.getItem(WALL_KEY);
  assert.ok(saved);
  for(const draw of [false,true]){
    const epoch=55000,p=play(g,epoch);
    assert.notEqual(p.day,day%65521);
    const live=g.state;
    assert.equal(live.entry,'');
    for(const jet of p.legs){
      if(jet.trap)continue;
      let i=jet.i;
      const offset=i===0?60:0,late=i===1||i===11?60:0;
      g.tap(epoch+jet.mid+offset,'A');
      g.tap(epoch+jet.mid+((draw&&i===11)?0:late),'L');
    }
    const end=epoch+p.duration;
    g.step(end);
    assert.equal(live.mode,'finish');
    assert.equal(live.info.winner,draw?0:1);
    assert.equal(live.info.turn,draw?1:11);
    assert.equal(live.info.focus,live.info.turn);
    assert.equal(live.receipt,null);
    const data=receive(g.parcel(end,22),33);
    assert.deepEqual(data.broadcast.info,live.info);
    assert.match(wallStatus({...data,lang:'es'}),draw?/Empate/:/Gana A/);
    assert.match(describeDuel(live),draw?/DRAW/:/A WINS/);
    g.watch(end+215);
    assert.equal(live.mode,'finish');
    g.review(end+230,1);
    assert.equal(live.review,(live.info.focus+1)%12);
    g.step(end+230+RESET_MS);
    assert.equal(live.mode,'home');
    assert.ok(!live.plan&&!live.info&&!live.duel&&!live.rival&&!live.review);
    assert.equal(g.parcel(end+20000,323).pair,null);
    assert.equal(disk.getItem(WALL_KEY),saved);
    assert.notEqual(pairSeed(day,p.day),p.day);
    assert.equal(disk.data.size,1);
  }
});
test('display interruption freezes both pilots on the last committed frame and rejects pre-resume events',()=>{
  const g=new Booth(null),p=play(g),jet=p.legs[0];
  const start=5000,t=start+jet.mid;
  g.tap(t-15,'L');
  g.step(t);
  assert.ok(g.interrupted(t+355));
  assert.equal(g.state.mode,'pause');
  assert.equal(g.state.frame.t,jet.mid);
  assert.equal(g.tap(t+440,'A'),-1);
  assert.equal(receive(g.parcel(t+3400,270),301).broadcast.frame.t,jet.mid);
  g.resume(t+4200);
  assert.equal(g.tap(t+4199,'A'),-1);
  assert.equal(g.tap(t+4200,'A'),0);
  assert.equal(g.step(t+4200+1).frame.flag,0);
  g.pause(t+4210);
  g.step(t+4210+30000);
  assert.equal(g.state.mode,'home');
  assert.ok(!g.state.duel);
});
test('the optional audience rejects incomplete, malformed, premature and unsealed packets',()=>{
  const g=new Booth(null),p=play(g);
  const t=5000+p.legs[0].mid;
  g.tap(t,'L');g.tap(t,'A');g.step(t+15);
  const m=g.parcel(t+15,822),data=m.pair;
  assert.equal(data.through,1);
  assert.equal(receive(m,825).broadcast.frame.flag,0);
  const send=x=>receive({...m,pair:{...data,...x}},825).broadcast;
  for(const bad of [{through:-1},{through:2},{through:0},{through:12},{elapsed:33},{seed:2e10},
       {a:[0]},{l:[...data.l,0]},{a:null},{l:data.l.map((n,i)=>i===8?3:n)},
       {a:data.a.map((n,i)=>i===0?2e8:n)},{seed:'5'},{elapsed:Infinity}])assert.equal(send(bad),null);
  assert.equal(receive({...m,mode:'finish'},825).broadcast,null);
  assert.equal(receive({...m,trace:{}},825).broadcast,null);
  assert.equal(receive(m,5600),null);
});
test('five thousand handoffs with one missing player leave no ranked entry or stale input',()=>{
  const s=store(),g=new Booth(s);
  let last=null;
  for(let n=0;n<5000;n++){
    const start=1000+45000*n,p=play(g,start);
    assert.notEqual(last,p.day);
    last=p.day;
    assert.equal(g.state.review,null);
    assert.ok(snapshot(p).concat(snapshot(g.state.duel.l)).every(t=>t===p.f.empty));
    g.tap(start+p.legs[0].mid,n%2?'A':'L');
    const v=g.step(start+p.duration);
    assert.equal(v.info.winner,null);
    assert.equal(v.info.contested,false);
    assert.ok(!v.eligible);
    assert.equal(v.board.seq,0);
    assert.equal(v.board.rows.length,0);
  }
  g.start(5000*45000,false,day);
  assert.equal(g.state.duel,null);
  assert.equal(g.state.plan.day,day);
  assert.ok(g.state.eligible);
  assert.equal(s.data.size,0);
});

test('the photo finish explains the difference in distance, including ties inside the perfect zone',()=>{
  const compare=(x,y)=>{
    const d=new Duel(day),m=d.a.legs[0].mid;
    if(x!==null)d.press('A',m+x);
    if(y!==null)d.press('L',m+y);
    return d.result().rows[0];
  };
  assert.equal(why(compare(-20,80),false),'By 60 ms');
  assert.equal(why(compare(-12,15),false),'±16 ms');
  assert.equal(why(compare(-45,45),false),'Level');
  assert.equal(why(compare(-600,325),true),'Dos fallos');
  assert.equal(why(compare(80,null),true),'Un acierto');
  const jet=course(day).legs.find(l=>l.trap),d=new Duel(day);
  d.press('L',jet.mid);
  assert.equal(why(d.result().rows[jet.i],true),'A evitó la X');
});

test('a stall between equal-time deliveries never lets a hidden press win after recovery',()=>{
  for(const lag of [0,1,79,309,310])for(const first of ['A','L']){
    const g=new Booth(null),p=play(g),at=5000+p.legs[0].mid;
    g.step(at-lag);
    assert.ok(!g.interrupted(at));
    assert.equal(g.tap(at,first),0);
    assert.ok(g.interrupted(at+311-lag));
    assert.equal(g.state.frame.locked,0);
    for(const seat of [g.state.duel.a,g.state.duel.l])assert.equal(seat.f.offset(0),seat.f.empty);
    const resume=at+1900;
    g.resume(resume);
    for(const seat of ['A','L'])assert.equal(g.tap(resume+lag,seat),0);
    assert.equal(g.step(resume+lag+1).frame.flag,0);
    assert.equal(g.step(g.epoch+p.duration).info.winner,0);
  }
});
test('a displayed key lock survives a stall but an undisplayed second press does not',()=>{
  const g=new Booth(null),p=play(g),at=5000+p.legs[0].mid;
  g.tap(at-68,'A');
  assert.equal(g.step(at-65).frame.locked,1);
  g.tap(at,'L');
  assert.ok(g.interrupted(at+331));
  assert.equal(g.state.frame.locked,1);
  g.resume(at+500);
  assert.equal(g.tap(at+565,'A'),-1);
  assert.equal(g.tap(at+565,'L'),0);
  assert.equal(g.step(at+599).frame.flag,-1);
});
test('the booth and wall inspect the same gate and reject out-of-range selections',()=>{
  const g=new Booth(null),p=play(g);
  g.tap(5000+p.legs[0].mid,'A');g.tap(5050+p.legs[0].mid,'L');
  const end=5000+p.duration;
  g.step(end);
  for(let n=0;n<13;n++){
    g.review(end+n,1);
    const m=g.parcel(end+n,570);
    const pub=receive(m,601);
    assert.equal(pub.broadcast.review,g.state.review);
    assert.ok(wallStatus(pub).endsWith('Pass '+(1+g.state.review)));
    for(const review of [-1,12,0.8,'6'])assert.equal(receive({...m,pair:{...m.pair,review}},605).broadcast,null);
  }
});
test('solo receipts must match the signed offsets, finishing time and actual place on this board',()=>{
  const g=new Booth(null);
  g.start(0,false,day);
  const p=g.state.plan,t=p.duration;
  g.tap(p.legs[0].mid);
  g.step(t);
  const m=g.parcel(t,7);
  assert.equal(receive(m,8).broadcast.receipt.rank,1);
  const clean=Array(12).fill(p.f.empty);
  for(const patch of [{rank:-77},{rank:19},{rank:0},{rank:null},{rank:'1'},{rank:2},{id:2},
    {tape:clean},{elapsed:0},{elapsed:-20},{tape:[12,...clean.slice(1)]},{eligible:false}]){
    assert.equal(receive({...m,trace:{...m.trace,...patch}},9).broadcast,null);
  }
  g.watch(t+412);g.after(t+940);
  assert.equal(receive(g.parcel(t+941,20),23).broadcast.info.score,1000);
});
