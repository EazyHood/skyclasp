import test from 'node:test';
import assert from 'node:assert/strict';
import {course,Wall,report,moment,nameFor} from '../src/race.mjs';
import {screening} from '../src/film.mjs';
import {RESET_MS} from '../src/booth.mjs';

function flight(wall,timing) {
  const p=course(wall.data.day);
  for(const leg of p.legs){
    const n=timing(leg);
    if(n!==null)assert.equal(p.f.press(leg.mid+n),leg.i);
  }
  const {id}=wall.enter(p);
  return {p,id};
}
test('both camera angles follow saved inputs and agree on the result, board and end of handoff',()=>{
  const today=20261225;
  const wall=new Wall(null,today);
  const rival=flight(wall,l=>l.trap?null:37);
  const {id,p}=flight(wall,l=>l.trap?null:l.i%2?-33:35);
  flight(wall,l=>l.trap?null:0);
  const frozen=structuredClone(wall.data);
  const movie=screening(wall.data,id,'es');
  assert.equal(movie.entry,nameFor(id,today));
  assert.equal(movie.view(movie.open-1).main.board.seq,id-1);
  assert.equal(movie.view(movie.open-1).main.mode,'home');
  assert.equal(movie.view(movie.open).main.mode,'race');
  assert.equal(movie.view(movie.open).main.frame.phase,'intro');
  for(let t=0;t<p.duration;t+=13){
    const {main,spectator}=movie.view(movie.open+t);
    assert.equal(main.playback,true);
    assert.equal(main.rivalName,nameFor(rival.id,today));
    assert.equal(main.lang,'es');
    assert.equal(main.board.rows.length,1);
    assert.deepEqual(main.frame,moment(p,t));
    assert.deepEqual(spectator.broadcast.frame,main.frame);
  }
  const end=movie.view(movie.done);
  assert.deepEqual(end.main.info,report(p,rival.p));
  assert.equal(end.main.mode,'finish');
  assert.equal(end.main.info.score,movie.score);
  assert.equal(end.main.receipt.rank,1);
  assert.equal(end.spectator.broadcast.info.score,movie.score);
  assert.equal(end.spectator.board.seq,id);
  assert.equal(movie.reset-movie.done,RESET_MS);
  assert.equal(movie.view(movie.reset-1).main.left,1);
  assert.equal(movie.view(movie.reset).main.mode,'home');
  assert.equal(movie.view(movie.stop).spectator.broadcast,null);
  assert.deepEqual(wall.data,frozen);
});
test('the movie cannot promote fake score fields, corrupt offsets or future rivals',()=>{
  const w=new Wall(null,20261226);
  const {id,p}=flight(w,l=>l.i===0?41:null);
  const board=w.data;
  board.rows[0].score=9000;
  assert.equal(screening(board,id).score,report(p).score);
  assert.equal(screening(board,id).view(4500).main.rival,null);
  assert.throws(()=>screening(board,900),/no longer/);
  board.rows[0].tape[1]=9999;
  assert.throws(()=>screening(board,id),/Unrecognized/);
});

test('an evicted leader is still visible and comparable in the replay of the next winner',()=>{
  const store={value:null,setItem(k,s){this.value=s},getItem(){return this.value}};
  const day=20261225,wall=new Wall(store,day);
  const first=flight(wall,l=>l.trap?null:80);
  for(let i=0;i<18;i++)flight(wall,l=>l.trap?null:0);
  assert.ok(!wall.data.rows.some(row=>row.id===1));
  const fresh=new Wall(store,day);
  const run=screening(fresh.data,2),before=run.view(0),end=run.view(run.done);
  assert.equal(before.spectator.board.rows[0].id,1);
  assert.equal(end.main.info.overtook,0);
  assert.equal(end.main.rivalName,nameFor(first.id,day));
  assert.equal(end.main.receipt.rank,1);
  assert.deepEqual(end.spectator.board.rows.map(r=>r.id),[2,1]);
  assert.deepEqual(end.main.info.rows.map(r=>r.rival),first.p.legs.map(l=>first.p.f.offset(l.i)));
});

test('old eight-place boards survive turnover, reloads and ties without unbounded history',()=>{
  const store={value:null,setItem(k,s){this.value=s},getItem(){return this.value}};
  const day=20261226, snapshots=new Map();
  let wall=new Wall(store,day);
  const chart=board=>board.rows.slice(0,8).map(r=>[r.id,r.score,r.clean]);
  for(let i=0;i<420;i++){
    const before=chart(wall.data);
    const n=i<65?180-2*i:i%12===6?Math.max(0,68-Math.floor(i/6)):60+(i*47%140);
    const {id}=flight(wall,l=>l.trap?null:n);
    snapshots.set(id,{before,after:chart(wall.data)});
    if(i%7===0)wall=new Wall(store,day);
    assert.ok((wall.data.history||[]).length<=18*8);
    assert.ok(store.value.length<40000);
    if(i%9===0||i===419){
      for(const r of wall.data.rows){
        const film=screening(wall.data,r.id);
        const prior=snapshots.get(r.id);
        assert.deepEqual(chart(film.view(0).spectator.board),prior.before);
        assert.deepEqual(chart(film.view(film.done).spectator.board),prior.after);
      }
    }
  }
  const raw=JSON.parse(store.value),original=chart(wall.data);
  raw.history=[{id:0,score:9000,tape:[]},{id:420,tape:Array(12).fill(0),score:9000},{id:100,tape:Array(12).fill(4920)},...raw.history||[]];
  store.value=JSON.stringify(raw);wall=new Wall(store,day);
  assert.deepEqual(chart(wall.data),original);
  assert.ok(!wall.data.history?.some(r=>r.id===420));
});
