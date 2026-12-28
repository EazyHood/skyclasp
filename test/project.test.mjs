import test from 'node:test';
import assert from 'node:assert/strict';
import {Surface} from '../src/project.mjs';

const tri=(z,col)=>new Float32Array([1,2,z,...col,0,0,7,2,z,...col,1,0,1,7,z,...col,0,1]);
const rgba=(s,x,y)=>Array.from(s.rgba.slice((x+y*s.width)*4,(x+y*s.width+1)*4));
test('software projection handles occlusion in both submission orders and windings',()=>{
  for(const reverse of [false,true])for(const winding of [[0,8,16],[0,16,8]]){
    const surface=new Surface(8,8);
    const near=tri(1.1,[245,197,0]),far=tri(.8,[0,30,190]);
    for(const item of reverse?[near,far]:[far,near])surface.facet(item,...winding);
    assert.deepEqual(rgba(surface,2,3),[245,197,0,255]);
    assert.deepEqual(rgba(surface,0,0),[0,0,0,0]);
    surface.reset();
    surface.facet(far,...winding);
    assert.deepEqual(rgba(surface,2,3),[0,30,190,255]);
  }
});
test('empty decals leave the hull visible, opaque ones use the texture',()=>{
  const s=new Surface(8,8);
  s.facet(tri(.9,[73,100,222]),0,8,16);
  const p=tri(1.1,[100,0,100]);
  const tex={width:1,height:1,data:[24,65,94,0]};
  s.facet(p,0,8,16,tex);
  assert.deepEqual(rgba(s,2,3),[73,100,222,255]);
  tex.data[3]=255;
  s.facet(p,0,8,16,tex);
  assert.deepEqual(rgba(s,2,3),[24,65,94,255]);
  const detached=tri(5,[0,0,190]);
  for(const i of [0,8,16])detached[i]-=14;
  s.facet(detached,0,8,16);
  s.facet(p,0,0,8);
  assert.deepEqual(rgba(s,2,3),[24,65,94,255]);
});
