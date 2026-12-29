import test from 'node:test';
import assert from 'node:assert/strict';
import {Booth,RESET_MS,receive,wallStatus} from '../src/booth.mjs';
import {snapshot,rules} from '../src/race.mjs';
import {describeDuel,why,playPair} from '../src/split.mjs';
import {reviewKey,finishCamera,cameraScene,advanceCamera,operateCamera,SLOWDOWN} from '../src/finish.mjs';
import {pinLayout} from '../src/photo.mjs';
import {Duel,tapTiming} from '../src/duel.mjs';
import {track} from '../src/sky.mjs';

const start=5000,day=20261227;
function run(pick,quiet=false,n=day){
  const b=new Booth(null);
  b.state.quiet=quiet;
  b.pair(start-1000,n);b.ready('L',start-500);b.ready('A',start);
  const {plan}=b.state;
  for(const l of plan.legs){
    const [a,r]=pick(l);
    for(const [tap,seat] of [[a,'A'],[r,'L']].filter(x=>x[0]!==null).sort((x,y)=>x[0]-y[0])){
      assert.equal(b.tap(start+l.mid+tap,seat),l.i);
    }
  }
  const end=start+plan.duration;
  const s=b.step(end);
  assert.equal(s.mode,'finish');
  return {b,s,end};
}

test('finish camera is unreachable before a completed duel, and never arms in solo or practice',()=>{
  const b=new Booth(null);
  assert.equal(finishCamera(b.state,1000),null);
  b.pair(0,day);b.ready('A',100);
  assert.equal(b.inspect(105,'photo'),false);
  b.ready('L',155);
  assert.equal(b.inspect(200,'photo'),false);
  b.pause(300);
  assert.equal(b.inspect(333,'photo'),false);
  b.home(500);
  for(const practice of [true,false]){
    b.start(start,practice,day);
    const end=start+b.state.plan.duration;
    b.step(end);
    assert.equal(b.inspect(end+10,'photo'),false);
    assert.equal(b.state.camera,null);
    b.watch(end+250);
    assert.ok(b.state.playback);
  }
});

test('pins are the two original timestamps, even when a cloud or an early miss hid the aircraft',()=>{
  let checked=0;
  const seen=new Set();
  for(let n=0;n<32;n++){
    for(const taps of [l=>[-l.speed,l.open-l.mid],l=>[l.w,-l.w],
      l=>[0,50],l=>[-l.w-1,l.w+1],l=>[-rules.perfect,rules.perfect],
      l=>[null,l.w],l=>[-35,null],l=>[null,null]]){
      const {b,s,end}=run(taps,false,day+n);
      const before=b.parcel(end,10);
      const data=JSON.stringify(s.info);
      const seal=[snapshot(s.duel.a),snapshot(s.duel.l)];
      assert.ok(b.inspect(end+1,'photo'));
      for(let j=0;j<12;j++){
        const c=s.camera,i=c.index,l=s.plan.legs[i],mark=end+10+100*j;
        seen.add([l.dir,l.veil,l.trap].join(':'));
        const [a,r]=taps(l);
        assert.deepEqual(c.pins,{pinA:a,pinZero:0,pinL:r});
        for(const [pin,at] of Object.entries(c.pins)){
          assert.equal(b.inspect(mark,pin),at!==null);
          if(at===null)continue;
          assert.equal(c.at,at);
          const view=cameraScene(c);
          assert.equal(view.frame.dt,at);
          assert.equal(view.frame.t,l.mid+at);
          assert.equal(view.frame.hidden,0);
          assert.equal(view.frame.l.veil,false);
          assert.equal(view.frame.l.trap,l.trap);
          assert.deepEqual(track(view.frame.l,at),track(l,at));
          assert.equal(s.plan.legs[i].veil,c.row.veil);
          assert.ok(at>=c.from&&at<=c.to);
          assert.equal(c.playing,false);
          assert.equal(c.pin,pin);
        }
        assert.equal(b.tap(mark,'A'),-1);
        assert.deepEqual([snapshot(s.duel.a),snapshot(s.duel.l)],seal);
        assert.equal(data,JSON.stringify(s.info));
        const packet=b.parcel(mark,10);
        assert.deepEqual(packet.pair.a,before.pair.a);
        assert.deepEqual(packet.pair.l,before.pair.l);
        assert.equal(packet.pair.review,s.review);
        assert.equal(packet.trace,null);
        const onWall=receive(packet,20).broadcast;
        assert.ok(onWall);
        assert.deepEqual(onWall.info,s.info);
        assert.equal(onWall.review??onWall.info.focus,c.index);
        const next=(i+1)%12;
        b.review(mark+1,1);
        assert.equal(s.camera.index,next);
        assert.notEqual(s.camera,c);
        checked++;
      }
      assert.equal(s.camera.index,s.info.focus);
      assert.equal(s.board.seq,0);
    }
  }
  assert.equal(seen.size,8);
  assert.equal(checked,3072);
});

test('eight times slower, pausable and resumable without a jump on a repeated or backwards frame',()=>{
  const {b,s,end}=run(()=>[-13,72]);
  const now=end+10;
  b.inspect(now,'photo');
  const c=s.camera;
  assert.equal(SLOWDOWN,8);
  assert.equal(c.at,c.from);
  b.step(now+80);
  assert.equal(c.at,c.from+10);
  b.inspect(now+120,'roll');
  assert.equal(c.at,c.from+15);
  const held=c.at;
  b.step(now+200);
  assert.equal(c.at,held);
  b.inspect(now+310,'roll');
  advanceCamera(c,now+334);
  advanceCamera(c,now+326);
  assert.equal(c.at,held+3);
  b.inspect(now+366,'pinL');
  assert.equal(c.at,72);
  assert.equal(c.playing,false);
  b.inspect(now+422,'roll');
  b.step(now+430);
  assert.equal(c.at,73);
  b.step(now+5200);
  assert.equal(c.at,c.to);
  assert.equal(c.playing,false);
  b.inspect(now+5320,'roll');
  assert.equal(c.at,c.from);
  b.step(now+5368);
  assert.equal(c.at,c.from+6);
  assert.equal(b.inspect(now+5370,'verdict'),true);
  assert.equal(s.camera,null);
  assert.equal(s.mode,'finish');
});

test('reduced motion starts at the crossing and stepping across all twelve legs stays still',()=>{
  const {b,s,end}=run(()=>[0,50],true);
  b.inspect(end+1,'photo');
  const initial=s.camera.index;
  for(let j=1;j<=12;j++){
    b.review(end+2*j,-1);
    b.step(end+2*j+1);
    const c=s.camera;
    assert.equal(c.index,(initial+12-j)%12);
    assert.equal(c.at,0);
    assert.equal(c.playing,false);
    assert.equal(cameraScene(c,true).quiet,true);
    assert.equal(cameraScene(c).frame.t,c.leg.mid);
    assert.equal(cameraScene(c).frame.p,0);
  }
  assert.equal(operateCamera(s.camera,'pinL',NaN),false);
  assert.equal(operateCamera(s.camera,'constructor',end+30),false);
  assert.equal(operateCamera(s.camera,'foo',end+30),false);
  assert.equal(s.camera.at,0);
  assert.equal(s.mode,'finish');
});

test('no invented time for an untouched X, no phantom flag on an unplayed pass, ties retain the 16 ms band',()=>{
  const {b,s,end}=run(l=>l.trap?[null,null]:[-16,16],true);
  assert.equal(s.info.winner,0);
  b.inspect(end+15,'photo');
  for(let j=0;j<12;j++){
    const c=s.camera;
    if(c.row.trap){
      assert.equal(b.inspect(end+20+j,'pinL'),false);
      assert.equal(c.at,0);
      assert.equal(why(c.row,false),'Both skipped');
    }else{
      assert.equal(why(c.row,false),'±16 ms');
      assert.ok(b.inspect(end+20+j,'pinA'));
      assert.equal(c.at,-16);
    }
    assert.equal(c.row.flag,0);
    b.review(end+j+20,1);
  }
  const silent=run(()=>[null,null]);
  assert.equal(silent.s.info.winner,null);
  assert.equal(silent.b.inspect(silent.end+10,'photo'),true);
  assert.equal(silent.b.inspect(silent.end+20,'pinA'),false);
});

test('the 50 ms decision is readable in two languages and survives a return to the verdict',()=>{
  const {b,s,end}=run(l=>l.i===11?[0,50]:[null,null],true);
  assert.equal(s.info.focus,11);
  assert.equal(s.info.winner,1);
  assert.ok(b.inspect(end+90,'photo'));
  assert.ok(b.inspect(end+100,'pinL'));
  assert.match(describeDuel(s),/Pass replay 12.*Cloud lifted.*L[.] 50 ms late.*Flag to A.*By 50 ms/);
  s.lang='es';
  assert.match(describeDuel(s),/Repetición del cruce 12.*Sin nube.*50 ms después.*Bandera para A.*Por 50 ms/);
  assert.ok(b.inspect(end+300,'verdict'));
  assert.match(describeDuel(s),/GANA A.*Cruce 12.*Por 50 ms/);
});

test('stale clicks, expiry and a fresh pair never retain a previous review',()=>{
  for(const stale of ['roll','pinL','photo','verdict','prev']){
    const {b,s,end}=run(()=>[51,45]);
    const now=end+70;
    if(stale!=='photo')b.inspect(end+22,'photo');
    b.review(now,1);
    const expiry=now+RESET_MS;
    b.step(expiry-1);
    assert.equal(s.mode,'finish');
    if(stale==='prev')b.review(expiry,-1);
    else assert.equal(b.inspect(expiry,stale),false);
    assert.equal(s.mode,'home');
    assert.equal(s.camera,null);
    assert.equal(s.duel,null);
    assert.equal(s.info,null);
    assert.equal(s.review,null);
  }
  const {b,s,end}=run(()=>[0,30]);
  b.inspect(end+1,'photo');
  b.step(end+1+RESET_MS);
  assert.equal(s.mode,'home');
  b.pair(end+RESET_MS+5);
  assert.equal(s.ready,0);
  assert.equal(s.camera,null);
  assert.equal(s.board.seq,0);
});

test('asking the desk after inactivity cannot resurrect a hidden result or paused players',()=>{
  const {b,s,end}=run(()=>[0,33]);
  b.inspect(end+5,'photo');
  // No animation ticks between the result screen and the audience request.
  assert.ok(b.parcel(end+5+RESET_MS-1).pair);
  const expired=b.parcel(end+5+RESET_MS);
  assert.equal(expired.mode,'home');
  assert.equal(expired.pair,null);
  assert.equal(expired.trace,null);
  assert.equal(s.camera,null);
  assert.equal(s.review,null);
  assert.equal(receive(expired,expired.sent).broadcast,null);
  const t=end+5+RESET_MS+10;
  b.pair(t,day);b.ready('A',t+1);b.ready('L',t+5);b.pause(t+110);
  assert.equal(b.parcel(t+110+29999).mode,'pause');
  assert.equal(b.parcel(t+110+31000).pair,null);
  assert.equal(s.mode,'home');
  assert.equal(s.ready,0);
  assert.equal(s.duel,null);
  assert.equal(s.plan,null);
  b.pair(t+34000,day);b.ready('A',t+34001);
  assert.equal(b.parcel(t+64000).mode,'home');
  assert.equal(s.ready,0);
});

test('printed pilot letters win on an international keyboard when stopping a replay',()=>{
  for(const [key,code,action] of [
    ['l','KeyP','pinL'],['A','KeyR','pinA'],['a','Digit0','pinA'],
    ['r','KeyL','roll'],['p','KeyQ','roll'],['0','Digit0','pinZero'],
    ['0','Numpad0','pinZero'],['Escape','Escape','verdict'],
    [' ','Space','roll'],['Unidentified','KeyL','pinL']
  ]){
    assert.equal(reviewKey({key,code},true),action);
    for(const k of ['repeat','isComposing','altKey','ctrlKey','metaKey']){
      assert.equal(reviewKey({key,code,[k]:true},true),null);
    }
  }
  assert.equal(reviewKey({key:'r',code:'KeyL'},false),'photo');
  assert.equal(reviewKey({key:'l',code:'KeyP'},false),null);
});

test('an X keeps both signed times without encouraging a tap, on the desk and the wall',()=>{
  const duel=new Duel(23431),jet=duel.a.legs[8];
  assert.ok(jet.trap);
  assert.equal(duel.press('A',jet.mid-33),8);
  assert.equal(duel.press('L',jet.mid+52),8);
  const r=duel.result(),row=r.rows[8];
  assert.equal(tapTiming(row.a,false,true),'−33 ms');
  assert.equal(tapTiming(row.l,true,true),'+52 ms');
  assert.equal(tapTiming({...row.l,offset:0},true,true),'0 ms');
  assert.equal(tapTiming({...row.l,tap:false},true,true),'Dejó pasar');
  const m={mode:'finish',duel,review:8,info:r};
  const w={board:{rows:[],seq:0},broadcast:m};
  for(const [lang,expected] of [['en',/Hit the X, 33 ms early.*Hit the X, 52 ms late/],['es',/Cayó en la X, 33 ms antes.*Cayó en la X, 52 ms después/]]){
    assert.match(describeDuel({...m,lang}),expected);
    assert.match(wallStatus({...w,lang}),expected);
  }
});

test('keep a visible early tap on its true track, nudging only the label',()=>{
  const leg=new Duel(23431).a.legs[0];
  const ref=pinLayout(leg,-1027,1440,810,false);
  assert.equal(ref.edge,0);
  assert.equal(ref.x,60);
  assert.ok(ref.tip>44&&ref.tip<44.2);
  for(const [w,h,sm] of [[1440,810,false],[720,1370,true]]){
    for(const dir of [-1,1]){
      const l={...leg,dir};
      for(const at of [-leg.speed,-1027,-12,0,52,1027,leg.speed]){
        const p=track(l,at),chip=pinLayout(l,at,w,h,sm);
        assert.ok(chip.x>=51&&chip.x<=w-51);
        if(Math.abs(p.x)<=1){
          assert.equal(chip.edge,0);
          assert.equal(chip.tip,w*(1+p.x)/2);
          assert.ok(Math.abs(chip.y-(h/2+w*p.y/2))<1e-6);
        }else{
          assert.equal(chip.edge,Math.sign(p.x));
          assert.equal(chip.tip,p.x>0?w:0);
        }
      }
    }
  }
});

test('labels stay clear of the jet for the entire pass at the widest booth aspect',()=>{
  const legs=new Duel(31620).a.legs;
  for(const [leg,at,side] of [[legs[11],-687,'A'],[legs[4],-866,'L']]){
    const p=pinLayout(leg,at,1863,810,false,side);
    assert.ok(Math.abs(p.x-p.tip)>140);
    assert.equal(p.tip,1863*(1+track(leg,at).x)/2);
    assert.equal(p.edge,0);
  }
  for(const [w,h,sm] of [[1863,810,false],[1440,810,false],[1440,1280,false],[1068,980,true],[715,1470,true]]){
    for(const slope of [-12,-6,0,6,12])for(const dir of [-1,1])for(const side of ['A','L']){
      const l={...legs[11],dir,slope};
      const v=side==='A'?-1:1;
      for(let at=-l.speed;at<=l.open-l.mid;at+=7){
        const a=pinLayout(l,at,w,h,sm,side);
        const line=x=>h/2+(x-w/2)*dir*slope/58;
        const half=sm?25.5:22.5;
        assert.ok(Math.abs(a.y-line(a.tip))<1e-9);
        assert.ok(a.x>=half&&a.x<=w-half);
        for(const x of [a.x-half,a.x+half,a.x+a.edge*(half+23)]){
          assert.ok((a.hy-line(x))*v-half>=(sm?37:32));
        }
      }
    }
  }
});

test('a decoy press stays neutral to both pilots and the audience until the result',()=>{
  const d=new Duel(23431),l=d.a.legs.find(v=>v.trap),at=l.mid-300;
  const record=(f,hover,small,es)=>{
    const draw=[];
    const g=new Proxy({w:small?715:1440,h:small?1233:810,portrait:small,es,
      top:()=>{},en:(en,sp)=>es?sp:en,bind:id=>id===hover,
      marker:(_,v)=>draw.push(['mark',v.p,v.hidden,v.flag,v.known,v.pressed])},
      {get:(o,k)=>k in o?o[k]:(...args)=>draw.push([k,...args])});
    playPair(g,{frame:f});
    return draw;
  };
  const before=d.frame(at);
  assert.equal(d.press('A',at),l.i);
  const after=d.frame(at);
  assert.equal(after.locked,1);
  assert.ok(!after.known);
  assert.equal(d.packet('race',after).a[l.i],d.a.f.empty);
  for(const sm of [false,true])for(const es of [false,true]){
    const neutral=record(before,'',sm,es);
    assert.deepEqual(record(after,'pilotA',sm,es),neutral);
    assert.deepEqual(record(after,'pilotL',sm,es),neutral);
    assert.match(JSON.stringify(neutral),es?/Espera/:/Don't tap/);
    const closed=record(d.frame(l.open+311),'',sm,es);
    assert.match(JSON.stringify(closed),es?/Cayó en la X/:/Hit the X/);
  }
});

test('recorded 5–4 match uses the second course, including the decoys and the two finish positions',()=>{
  const b=new Booth(null),s=b.state;
  b.pair(0,day);b.ready('A',50);b.ready('L',100);b.pause(305);b.home(500,day);
  b.pair(2000,day);b.ready('A',2400);b.ready('L',start);
  assert.equal(s.duel.seed,31620);
  const taps=[[0,0],[40,0],[0,40],[null,null],[0,48],[55,0],
    [0,null],[0,30],[null,0],[0,0],[50,0],[0,50]];
  const points=['00','01','11','11','21','22','23','33','43','43','44','54'];
  for(const l of s.plan.legs){
    const [a,r]=taps[l.i];
    for(const [ms,seat] of [[a,'A'],[r,'L']].filter(([n])=>n!==null).sort((x,y)=>x[0]-y[0])){
      assert.equal(b.tap(start+l.mid+ms,seat),l.i);
    }
    const {left,right}=b.step(start+l.open+311).frame.tally;
    assert.equal(''+left+right,points[l.i]);
  }
  const end=start+s.plan.duration;
  b.step(end);
  assert.equal(s.info.focus,11);
  const verdict=b.parcel(end);
  assert.deepEqual([s.info.left,s.info.right,s.info.winner],[5,4,1]);
  assert.ok(b.inspect(end+50,'photo'));
  let now=end+145;
  for(const [key,at] of [['pinA',0],['pinL',50],['pinZero',0]]){
    assert.ok(b.inspect(now+=71,key));
    assert.equal(s.camera.at,at);
  }
  assert.deepEqual(b.parcel(end+412).pair,verdict.pair);
});
