import {RasterBudget} from '../src/pacing.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const race=(phase,t)=>({mode:'race',frame:{phase,t}});
const home={mode:'home'};
function sample(budget,step,backup=false){
  let t=1;
  for(;t<1300;t+=step)budget.sample(race('intro',t),t,backup);
}
test('unhealthy countdown chooses the smaller buffer, frozen until handoff',()=>{
  for(const [rate,backup] of [[16,true],[31,false],[48,true],[105,false],[165,false],[260,false]]){
    const b=new RasterBudget();
    sample(b,rate,backup);
    assert.equal(b.compact,true);
    for(let t=2000;t<=30000;t+=16)assert.equal(b.sample(race('run',t),t,false),true);
    assert.equal(b.sample({mode:'pause'},30100,false),true);
    assert.equal(b.sample(race('run',30005),30125,false),true);
    assert.equal(b.sample(home,30200,false),false);
    assert.equal(b.compact,false);
    sample(b,16,false);assert.equal(b.compact,false);
  }
});
test('a smooth intro stays full resolution even after a delayed input frame',()=>{
  const b=new RasterBudget();
  sample(b,16.6);
  assert.equal(b.compact,false);
  for(let t=2000;t<30000;t+=51)assert.equal(b.sample(race('run',t),t,true),false);
});

test('an empty layout during window capture cannot collapse either game canvas to a pixel',async()=>{
  const {drawableSize}=await import('../src/pacing.mjs');
  for(const bad of [[1,1],[0,0],[0,1160],[1920,1],[NaN,1080]])assert.equal(drawableSize(...bad),false);
  for(const good of [[1920,1080],[360,740],[844,390],[3840,1080]])assert.ok(drawableSize(...good));
});
