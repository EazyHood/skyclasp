import test from 'node:test';
import assert from 'node:assert/strict';
import {Surface,drawPose,poseBounds} from '../src/project.mjs';
import {Scene} from 'three';
import {wingNumber} from '../src/kestrel.mjs';
import {landmarks} from '../src/gantry.mjs';
import {finish} from '../src/forge.mjs';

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

test('the K-09 stencils turn with each wingtip and face away from the metal',()=>{
  const star=wingNumber(1),port=wingNumber(-1);
  const near=(a,b)=>assert.ok(Math.abs(a-b)<.000005,a+' vs '+b);
  for(const [s,g] of [[1,star],[-1,port]]){
    const {normal:n,position:p,uv}=g.attributes;
    assert.equal(p.count,17*7);
    for(let i=0;i<p.count;i++){
      // A viewer outside the wing faces toward the centerline. Increasing
      // texture U moves to the viewer's right. V rises toward the fuselage.
      near((p.getX(i)+.745)*s,(uv.getX(i)-.5)*.686);
      near(2.188-p.getZ(i)*s,(uv.getY(i)-.5)*.348);
      assert.ok(n.getY(i)>.78);
    }
    for(let j=0;j<g.index.count;j+=3){
      const [a,b,c]=[0,1,2].map(k=>g.index.getX(j+k));
      const dx=i=>p.getX(i)-p.getX(a),dz=i=>p.getZ(i)-p.getZ(a);
      assert.ok(dz(b)*dx(c)-dx(b)*dz(c)>0,'upper surface winding');
    }
    g.dispose();
  }
});

test('the marshal moves clear of the wing for close-ups and keeps the original race path',()=>{
  const scene=new Scene(),arrange=landmarks(finish(),scene);
  const ship=scene.getObjectByName('Marshals');
  assert.ok(ship);
  const span=8,depth=13;
  const check=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
  for(const aspect of [.462,1.1,1.4,1.44,16/9,21/9]){
    for(let k=0;k<32;k++){
      const t=k*2*Math.PI/(32*.00005),scale=Math.max(.62,Math.min(1.48,1.12/aspect));
      arrange(t,span,depth,aspect,scale,true);
      assert.equal(ship.visible,aspect>=1.44);
      if(ship.visible){
        const x=ship.position.x/(5*span),y=ship.position.y*aspect/(5*span);
        assert.ok(x>.39&&x<.47&&y>.72&&y<.76);
      }
      arrange(t,span,depth,aspect,scale,false);
      assert.ok(ship.visible);
      check(ship.position.x,(.129+Math.sin(t*.00005)*.202)*span*5);
      check(ship.position.y,span*5*.68/aspect);
      check(ship.position.z,-depth*4);
    }
  }
});
