import test from 'node:test';
import assert from 'node:assert/strict';
import {Booth, receive, RESET_MS, eventTime, joinWall, PING, wallStatus} from '../src/booth.mjs';
import {course,moment,replay,snapshot,daily} from '../src/race.mjs';
import {track} from '../src/sky.mjs';
const day=20261225;
const perfect=(g,epoch=0)=>{
  for(const l of g.state.plan.legs)if(!l.trap)g.tap(epoch+l.mid);
};
test('center, entry and exit are geometrically consistent on every supported slope',()=>{
  for(let seed=0;seed<512;seed++){
    const {legs}=course(day+seed,seed%2===0);
    for(const l of legs){
      const p=track(l,0);
      assert.equal(Math.abs(p.x)+Math.abs(p.y),0);
      for(const dt of [-l.w-1,-l.w,0,l.w,l.w+1]){
        const {x,y}=track(l,dt);
        const radius=l.w/l.speed;
        assert.equal(Math.hypot(x,y)<=radius+1e-8,Math.abs(dt)<=l.w);
        const at={x:8*x,y:-8*y};
        for(const [w,h] of [[390,844],[1920,1080],[1366,768]]){
          assert.ok(Math.abs(w/2+w/2*x-(w/2+at.x*w/16))<1e-7);
          assert.ok(Math.abs(h/2+w/2*y-(h/2-at.y*w/16))<1e-7);
        }
      }
    }
  }
});
test('two players exchange places, independent wall replays each signed trace, watching again creates no score',()=>{
  const booth=new Booth(null);booth.start(0,false,day);
  const f=booth.state.plan;
  booth.tap(f.legs[0].mid+41);booth.tap(f.legs[9].mid-51);
  booth.step(f.duration+4);
  assert.equal(booth.state.info.score,477);
  const receipt=booth.state.receipt;
  const one=receive(booth.parcel(f.duration+200,1000),1010);
  assert.equal(one.broadcast.info.score,477);
  assert.equal(one.board.rows[0].id,receipt.id);
  booth.start(50000,false,day);
  const p=booth.state.plan;
  const accepted=50000+p.legs[11].mid+46;
  booth.tap(accepted);booth.step(accepted+33);
  const packet=booth.parcel(accepted+33,5000);
  const two=receive(packet,5030);
  assert.ok(two.broadcast.frame.score>477);
  assert.equal(booth.state.frame.score,two.broadcast.frame.score);
  booth.step(50000+p.duration);
  assert.equal(booth.state.info.overtook,11);
  const after=receive(booth.parcel(90000,11000),11020);
  assert.deepEqual(after.board.rows.map(r=>r.id),[2,1]);
  assert.equal(after.broadcast.info.score,booth.state.info.score);
  assert.equal(after.broadcast.receipt.rank,1);
  booth.watch(95000);
  assert.equal(booth.tap(95000+p.legs[1].mid),-1);
  booth.step(95000+p.duration+1);
  assert.equal(booth.state.board.seq,2);
  assert.equal(booth.state.mode,'finish');
  booth.step(95000+p.duration+RESET_MS+1);
  assert.equal(booth.state.mode,'home');
  assert.equal(booth.state.info,null);
  assert.equal(booth.state.plan,null);
  assert.equal(booth.state.rival,null);
  assert.equal(booth.state.entry,'');
});
test('pause forfeits ranking, preserves elapsed time and clears a forgotten station',()=>{
  const g=new Booth(null);g.start(0,false,day);
  const p=g.state.plan,first=p.legs[0];
  g.step(first.mid-103);g.pause(first.mid-100);
  assert.equal(g.tap(first.mid),-1);
  g.resume(first.mid+900);
  assert.equal(g.tap(first.mid+1000),0);
  g.step(first.mid+1031);assert.equal(g.state.frame.score,1000);
  g.step(p.duration+1000);assert.equal(g.state.mode,'finish');assert.equal(g.state.receipt,null);
  assert.equal(g.state.board.rows.length,0);
  g.start(50000,false,day);g.pause(51000);g.step(81000);
  assert.equal(g.state.mode,'home');
});
test('clock discipline and abandoned/practice protections hold for a full day of serial players',()=>{
  const g=new Booth(null);
  let t=0,ranked=0;
  for(let i=0;i<3000;i++){
    const practice=i%7===0,afk=i%13===0;
    g.start(t,practice,day);
    assert.equal(g.state.frame.score,0);
    assert.equal(g.state.info,null);
    assert.equal(g.state.review,null);
    const p=g.state.plan;
    if(!afk)perfect(g,t);
    t+=p.duration;g.step(t);
    if(!practice&&!afk)ranked++;
    assert.equal(g.state.board.seq,ranked);assert.equal(g.state.info.score,afk?0:9000);
    assert.equal(!!g.state.receipt,!practice&&!afk);
    assert.equal(g.state.playback,false);
    t+=1300;
  }
});
test('stale, malformed and non-reproducible transmissions do not enter the spectator channel',()=>{
  const g=new Booth(null);
  g.start(0,false,day);g.step(50);
  const valid=g.parcel(50,10000);
  assert.equal(receive(valid,15000),null);
  assert.equal(receive(null),null);
  assert.equal(receive({...valid,day:'<img>'},10010),null);
  valid.trace.tape[0]=200000;
  assert.equal(receive(valid,10100).broadcast,null);
});

test('a gap across the start or a scoring window freezes both displays and removes ranking',()=>{
  const g=new Booth(null);g.start(0,false,day);
  g.step(1920);
  assert.equal(g.state.frame.phase,'intro');
  assert.equal(g.interrupted(3896),true);
  assert.equal(g.state.mode,'pause');
  assert.equal(g.state.eligible,false);
  assert.equal(g.state.frame.t,1920);
  g.step(3896+29999);assert.equal(g.state.mode,'pause');
  g.step(3896+30000);assert.equal(g.state.mode,'home');
  const b=50000;g.start(b,false,day);
  const {legs,duration}=g.state.plan;
  const near=b+legs[0].mid-41;
  g.step(near);
  assert.equal(g.interrupted(near+530),true);
  const board=receive(g.parcel(near+534,1000),1010).broadcast;
  assert.equal(board.frame.dt,-41);
  assert.equal(g.state.frame.dt,board.frame.dt);
  assert.equal(board.eligible,false);
  assert.equal(board.entry,'');
  g.resume(near+3000);
  g.step(near+3000);assert.equal(g.state.frame.dt,-41);
  perfect(g,b+3000);
  g.step(b+3000+duration);
  const finished=receive(g.parcel(b+3000+duration,2000),2010).broadcast;
  assert.equal(finished.info.score,9000);
  assert.equal(finished.eligible,false);
  assert.equal(finished.entry,'');
  const pub={board:g.state.board,broadcast:finished,lang:'en'};
  assert.equal(wallStatus(pub),'Skyclasp. 0 runs · Unranked 9000');
  assert.equal(wallStatus({...pub,lang:'es'}),'Skyclasp. 0 vuelos · Sin puesto 9000');
  assert.equal(g.state.receipt,null);
  assert.equal(g.state.board.seq,0);
  g.start(100000,false,day);g.step(100000+duration);
  const idle=receive(g.parcel(100000+duration,3000),3010).broadcast;
  assert.equal(idle.eligible,false);assert.equal(idle.entry,'');
});

test('queued input is never moved to a higher-scoring frame',()=>{
  const origin=1800000000000;
  assert.equal(eventTime(2812,3232,origin),null);
  assert.equal(eventTime(3032,3232,origin),3032);
  assert.equal(eventTime(origin+3132,3232,origin),3132);
  for(const t of [0,NaN,Infinity,-1,3250,undefined])assert.equal(eventTime(t,3232,origin),null);
});

test('pilot, live audience and film compare against the same earlier leader',async()=>{
  const {screening}=await import('../src/film.mjs');
  const g=new Booth(null);
  function fly(epoch,a,b){
    g.start(epoch,false,day);
    const plan=g.state.plan;
    for(const l of plan.legs)if(!l.trap)g.tap(epoch+l.mid+(l.i===0?a:l.i===1?b:0));
    g.step(epoch+plan.duration);
    return receive(g.parcel(epoch+plan.duration,1000),1010).broadcast;
  }
  fly(0,180,0);
  const wall=fly(40000,100,45);
  const film=screening(g.state.board,2);
  assert.equal(wall.eligible,true);
  assert.equal(wall.info.score,8648);
  assert.equal(wall.info.swingRow.i,1);
  assert.equal(wall.info.swingLoss,107);
  assert.deepEqual(wall.info,g.state.info);
  assert.deepEqual(wall.info,film.view(film.done).spectator.broadcast.info);
  for(let i=0;i<18;i++)fly(80000+i*40000,0,0);
  const low=fly(900000,180,0);
  assert.equal(low.receipt.rank,0);
  assert.equal(low.eligible,true);
  assert.ok(low.entry);
});

test('a refused broadcast channel falls back to the storage signal',()=>{
  const original=globalThis.BroadcastChannel;
  const before=globalThis.window;
  try{
    globalThis.window={addEventListener(){}};
    globalThis.BroadcastChannel=class {constructor(){throw new DOMException('unavailable','SecurityError')}};
    const events=new Map(),posted=[];
    const g=new Booth(null);
    const bus=joinWall(g,{setItem:(k,v)=>{events.set(k,v);posted.push(v)},removeItem:k=>events.delete(k)},()=>{});
    bus.send(123,true);
    assert.equal(JSON.parse(posted[0]).mode,'home');
    assert.equal(events.has(PING),false);
    bus.close();
  }finally{
    globalThis.BroadcastChannel=original;
    if(before===undefined)delete globalThis.window;else globalThis.window=before;
  }
});

test('jet starts off screen and follows a constant-speed approach on the scoring straight',()=>{
  for(const l of course(day).legs){
    assert.ok(Math.abs(track(l,-l.speed).x)>1.27);
    let previous=-Infinity;
    for(let dt=-l.speed;dt<=l.speed;dt++){
      const {x,y}=track(l,dt);
      assert.ok(x*l.dir>previous);previous=x*l.dir;
      if(dt>=-.73*l.speed)assert.ok(Math.abs(Math.hypot(x,y)-Math.abs(dt/l.speed))<1e-8);
    }
  }
});

test('the public margin changes on the same decided pass as the pilot and replay',async()=>{
  const {leadGap}=await import('../src/race.mjs');
  const {screening}=await import('../src/film.mjs');
  const g=new Booth(null);
  function fly(epoch,negative){
    g.start(epoch,false,day);
    const plan=g.state.plan;
    for(const l of plan.legs)if(!l.trap)g.tap(epoch+l.mid+(negative?(l.i===10?81:0):(l.i===3?-62:0)));
    return plan;
  }
  const first=fly(0,true);g.step(first.duration);
  const epoch=40000;
  const second=fly(epoch,false);
  for(const [dt,expected] of [[-1,-187],[0,90],[150,90]]){
    const tick=epoch+second.legs[10].mid+dt;
    const v=g.step(tick);
    const pub=receive(g.parcel(tick,700),701);
    assert.equal(leadGap(v.frame,v.rival),expected);
    assert.equal(leadGap(pub.broadcast.frame,pub.broadcast.rival),expected);
    assert.equal(pub.broadcast.rivalName,v.rivalName);
    assert.ok(wallStatus(pub).includes(expected+' vs '+v.rivalName));
  }
  g.step(epoch+second.duration);
  const film=screening(g.state.board,2);
  const panel=film.view(film.open+second.legs[10].mid).spectator.broadcast;
  assert.equal(leadGap(panel.frame,panel.rival),90);
  assert.equal(film.view(film.done).spectator.broadcast.info.overtook,10);
});

test('replaying an idle flight cannot borrow the next player’s callsign',()=>{
  const g=new Booth(null);
  g.start(0,false,day);
  const t=g.state.plan.duration;
  g.step(t);
  g.watch(t+1000);
  const idle=receive(g.parcel(t+2200,123),125);
  assert.equal(idle.broadcast.playback,true);
  assert.equal(idle.broadcast.eligible,false);
  assert.equal(idle.broadcast.entry,'');
  assert.equal(idle.board.seq,0);
  assert.ok(!('history' in g.parcel(t+2200).wall));
});
