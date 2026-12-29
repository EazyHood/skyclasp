import * as T from 'three';
import { Assembly, group, raceway, shell, TAU, canvasTexture, noise } from './forge.mjs';
import { bound, swing } from './race.mjs';
const polar=(r,t,z)=>[r*Math.cos(t),r*Math.sin(t),z];
// The capture gate is anchored by two canted spars to the tether cradle.
// All contact surfaces are behind the playing line. The scoring circle is
// projected separately through its aperture in screen space.
export function magneticGate(m){
  const root=group('Collet MK IX'), fixed=new Assembly(), iris=new Assembly(),dial=new Assembly();
  const lumen=m.lamp('Latch perimeter',0xffdc44);
  fixed.add(raceway(1.024,1.229,.18),m.marine);
  fixed.add(raceway(1.168,1.244,.158),m.hinge,[0,0,-.065]);
  fixed.add(raceway(1.036,1.116,.093),m.black,[0,0,.078]);
  fixed.add(raceway(1.011,1.04,.115),m.steel,[0,0,.094]);
  fixed.add(raceway(.999,1.014,.029),lumen,[0,0,.154]);
  fixed.add(raceway(1.094,1.119,.026),m.ice,[0,0,.142]);
  const n=16;
  for(let i=0;i<n;i++){
    const a=(i-.5)*TAU/n,t=i*TAU/n,d=TAU/n;
    const cap=i%4===0;
    fixed.add(raceway(1.126,1.254,.227,a+.023,d-.046),cap?m.deep:m.enamel,[0,0,.047]);
    fixed.add(raceway(1.18,1.212,.011,a+.06,d-.12),cap?lumen:m.marine,[0,0,.163]);
    for(const s of [-1,1]){
      const angle=t+s*.146;
      fixed.rod(m.hinge,polar(1.161,angle,.157),polar(1.161,angle,.173),.015,.013,8);
    }
    if(cap){
      fixed.add(raceway(1.205,1.333,.221,t-.057,.114),m.black,[0,0,-.01]);
      fixed.block(m.yolk,polar(1.28,t,.155),[.194,.117,.09],.018,[0,0,t]);
      fixed.block(m.white,polar(1.275,t,.203),[.11,.031,.018],.007,[0,0,t]);
    }else{
      fixed.add(raceway(1.223,1.256,.02,t-.11,.12),m.side,[0,0,.165]);
    }
    iris.add(raceway(.93,.977,.046,t+.01,d-.036),i%4===0?lumen:m.steel,[0,0,.025]);
    iris.add(raceway(.952,.992,.028,t+.036,.081),i%2?m.black:m.marine,[0,0,.047]);
    dial.add(raceway(1.319,1.339,.032,a+.087,d-.11),i%2?m.marine:m.hinge,[0,0,-.098]);
    dial.add(raceway(1.331,1.365,.064,a+.067,.063),i%4?m.enamel:m.ice,[0,0,-.08]);
  }
  for(const s of [-1,1]){
    const P=(x,y,z)=>[s*x,y,z];
    fixed.rod(m.deep,P(.687,-1.012,-.078),P(1.229,-1.735,-.238),.083,.127,8);
    fixed.rod(m.steel,P(.796,-.973,-.228),P(1.35,-1.771,-.346),.038,.073,12);
    fixed.rod(m.marine,P(.736,-1.058,-.078),P(1.115,-1.53,-.201),.089,.117,8);
    fixed.rod(m.yolk,P(1.04,-1.436,-.175),P(1.078,-1.484,-.19),.121,.125,8);
    fixed.rod(m.enamel,P(.922,-.86,-.09),P(1.484,-1.662,-.24),.067,.112,8);
    fixed.rod(m.marine,P(1.097,-1.56,-.071),P(1.4,-1.57,-.107),.086,.081);
    fixed.block(m.hinge,P(1.315,-1.74,-.166),[.52,.206,.63],.055);
    fixed.block(m.marine,P(1.31,-1.90,-.155),[.382,.168,.55],.03);
    fixed.rod(m.steel,P(1.26,-1.835,-.16),P(1.26,-4,-.16),.09,.08);
    fixed.rod(m.black,P(1.409,-1.815,-.16),P(1.414,-4,-.16),.028,.029);
    fixed.rod(m.alloy,P(1.27,-1.81,-.16),P(2.76,-4,-.24),.018);
    fixed.rod(m.hinge,P(1.112,.532,-.17),P(6.1,3.53,-1.4),.012);
    fixed.rod(m.marine,P(.959,.793,-.17),P(6.1,3.53,-1.4),.008);
    fixed.rod(m.black,P(1.091,.629,-.17),P(1.686,.959,-.32),.047,.022);
    fixed.rod(m.ice,P(1.603,.907,-.301),P(1.74,.996,-.341),.037,.023);
  }
  fixed.finish('Fixed spar',root,{cast:false});
  const blades=iris.finish('Iris',root,{cast:false});
  const gyre=dial.finish('Halo',root,{cast:false});
  return {
    root,
    update(t,impact=0,trap=false,quiet=false){
      const progress=swing(impact);
      blades.rotation.z=quiet?0:t*.00024+progress*.43;
      gyre.rotation.z=quiet?.21:-t*.00019-progress*.5;
      const close=.962-.101*Math.sin(bound(impact)*Math.PI);
      blades.scale.setScalar(close);
      lumen.color.setHex(trap?0xff8065:impact>0&&impact<.94?0x6dffde:0xffda41);
    }
  };
}

function spire(m){
  const a=new Assembly();
  const P=(x,y,z)=>[x,y,z];
  for(const s of [-1,1]){
    a.rod(m.alloy,P(.44*s,-14,.23),P(.253*s,2.29,.16),.141,.102);
    a.rod(m.marine,P(.46*s,-14,-.39),P(.25*s,2.36,-.27),.134,.071);
    a.rod(m.hinge,P(s*.35,-4,0),P(s*3.46,-15,0),.046);
    a.rod(m.hinge,P(s*.233,2.1,.15),P(s*3.74,-15,-.2),.025);
    a.rod(m.marine,P(s*.249,2.314,-.159),P(s*.18,3.553,-.2),.06,.032);
    a.rod(m.hinge,P(s*.187,3.26,-.16),P(s*.172,4.31,-.13),.019);
    a.rod(m.led,P(s*.172,4.27,-.13),P(s*.172,4.36,-.13),.029);
    for(let i=0;i<13;i++){
      const y=-2.53-i*.97;
      a.rod(m.side,P(s*(.318+.009*i),y,.20),P(-s*(.337+.009*i),y-1,.215),.046,.048);
    }
  }
  a.block(m.marine,[0,0,0],[1,4.89,.844],.129);
  a.block(m.deep,[0,.04,.338],[.926,4.16,.262],.086);
  a.block(m.enamel,[0,2.35,.01],[1.24,.456,1.119],.144);
  a.block(m.marine,[0,2.539,.01],[1.071,.26,1.107],.051);
  a.block(m.enamel,[0,-2.293,.01],[1.017,.524,1.071],.14);
  a.block(m.ice,[0,-2.205,.296],[1.098,.133,.528],.042);
  a.block(m.sun,[0,2.427,.581],[.744,.081,.041],.01);
  for(let i=0;i<4;i++) for(const s of [-1,1]){
    a.block(i===0?m.yolk:m.enamel,[.174*s,.656-.5*i,.477],[.48,.148,.036],.019,[0,0,-.65*s]);
  }
  return a.finish('Timing mast',null,{cast:false,receive:false});
}
export function landmarks(m,scene) {
  // Six towers share a rigid assembly. Their transforms only change when
  // the viewport changes. Batch the six copies of each material.
  const base=spire(m), gantries=[];
  const batches=base.children.map(source=>{
    const batch=new T.InstancedMesh(source.geometry,source.material,6);
    batch.name='Masts · '+source.material.name;
    scene.add(batch);
    return batch;
  });
  for(let j=0;j<3;j++){
    for(const s of [-1,1]){
      const g=new T.Object3D();
      g.rotation.y=-s*.37;gantries.push({g,j,s});
    }
  }
  let previous=0;
  const t=new Assembly();
  t.add(shell([[-2,.005],[-1.77,.304],[-1.24,.562],[-.46,.714],[.405,.686],
    [1.11,.525],[1.58,.282],[1.732,.003]],28),m.enamel);
  t.add(shell([[-1.34,.565],[-1.128,.655],[-.928,.656]],28),m.deep);
  t.add(shell([[.637,.68],[.745,.661]],28),m.yolk);
  t.block(m.marine,[0,-.712,0],[1.01,.31,.313],.101);
  t.block(m.ice,[.19,-.728,.16],[.55,.081,.06],.011);
  for(let i=0;i<4;i++)t.block(m.deep,[-1.682,.434*Math.cos(i*TAU/4),.434*Math.sin(i*TAU/4)],[.54,.657,.064],.031,[i*TAU/4,0,-.32]);
  const ship=t.finish('Marshals',scene,{cast:false,receive:false});
  return (time,span,depth,aspect,scale,closeup=false)=>{
    if(aspect!==previous){
      previous=aspect;
      gantries.forEach(({g,j,s},i)=>{
        const distance=(18+23*j)+(s<0?4:0), size=bound(aspect,.62,1.7)*.63;
        const factor=(depth+distance)/depth;
        const frac=[.895,.67,.538][j]+s*.027;
        g.position.set(s*frac*span*factor,(-.29-.088*j)*span*factor/aspect,-distance);
        g.scale.setScalar(factor*.895/(1+.72*j)*scale/size);
        g.updateMatrix();
        for(const batch of batches)batch.setMatrixAt(i,g.matrix);
      });
      for(const batch of batches){batch.instanceMatrix.needsUpdate=true;batch.computeBoundingSphere()}
    }
    // Give the wingtip a clear silhouette in the close-up. Keep the
    // original path in every race and leave narrow menus uncluttered.
    const drift=Math.sin(time*.00005);
    ship.visible=!closeup||aspect>=1.44;
    const x=closeup ? .429+.037*drift : .129+.202*drift;
    const y=closeup ? .738 : .68;
    ship.position.set(x*span*5,span*5*y/aspect,-depth*4);
    ship.scale.setScalar(1.17*scale);ship.rotation.y=-.44;
  }
}
