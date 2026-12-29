import test from 'node:test';
import assert from 'node:assert/strict';
import {Surface,drawPose,poseBounds} from '../src/project.mjs';

test('alpha crop includes single-pixel details and never cuts the depth sheet',()=>{
  const s=new Surface(80,96);
  assert.throws(()=>poseBounds(s),/Empty/);
  for(let n=1;n<=90;n++){
    const pts=Array.from({length:3},(_,i)=>[(n*17+i*7)%s.width,(n*13+i*9)%s.height]);
    for(const [x,y] of pts)s.rgba[4*(s.width*y+x)+3]=1;
    const {left,top,width,height}=poseBounds(s);
    assert.ok(left>=0&&top>=0&&left+width<=s.width&&top+height<=s.height);
    assert.ok([left,top,width,height].every(v=>v%2===0));
    for(const [x,y]of pts){
      assert.ok(left<=x&&x<left+width);
      assert.ok(top<=y&&y<top+height);
    }
    s.reset();
  }
});

test('trimming a racing pose preserves its screen origin and scale on both axes',()=>{
  for(const m of [20,32]){
    const projection={left:41,top:28,fullWidth:15*m,fullHeight:17*m};
    const c={drawImage(...args){this.last=args}};
    const img={projection,width:15*m-55,height:17*m-35};
    for(const width of [73.8,190,311.725,517]){
      const height=width*17/15;
      drawPose(c,img,width,height);
      const [tile,x,y,w,h]=c.last;
      assert.equal(tile,img);
      const {left,top,fullWidth,fullHeight}=projection;
      const zero=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
      zero(x+(fullWidth*.5-left)*w/img.width,0);
      zero(y+(fullHeight*.5-top)*h/img.height,0);
      for(const t of [0,.125,.72,1]){
        zero(x+w*t,(left+t*img.width)*width/fullWidth-width/2);
        zero(y+h*t,(top+t*img.height)*height/fullHeight-height/2);
      }
    }
  }
});
