import * as T from 'three';
import {finish,noise,group} from './forge.mjs';
import {cloudBank} from './cloud.mjs';
import {kestrel} from './kestrel.mjs';
import {magneticGate,landmarks} from './gantry.mjs';
import {bound,swing,ease} from './race.mjs';

const V=8; // half-width in metres in the scoring plane
const GATE_Z=-2.1;
// Start off screen and settle onto a constant-speed straight well before
// the cloud or timing gate. The marker shares this exact approach curve.
export const approach=p=>p-.32*ease((-p-.73)/.27);
export function track(l,dt){
  const slope=l.slope/58;
  const p=approach(dt/l.speed)/Math.hypot(1,slope);
  return {x:p*l.dir,y:p*slope};
}

// A stroke of exhaust follows the rear nozzles. Update an existing ribbon,
// avoiding the creation of a new geometry/material for each rendered frame.
function plume(root,side){
  const steps=15, positions=new Float32Array(steps*6),colors=new Float32Array(steps*8),ix=[];
  const g=new T.BufferGeometry();
  for(let i=0;i<steps;i++){
    const p=i/(steps-1),fade=(1-p)**1.75;
    for(let j=0;j<2;j++){
      const o=i*6+j*3;
      positions[o]=-2.2-p*3.68;
      positions[o+1]=(j===0?-1:1)*(.158-.114*p);
      positions[o+2]=.994*side;
      colors.set([.33+.66*fade,.84+.16*fade,1,fade*.74],(i*2+j)*4);
    }
    if(i){const a=i*2;ix.push(a-2,a-1,a,a,a-1,a+1)}
  }
  g.setIndex(ix);g.setAttribute('position',new T.BufferAttribute(positions,3));
  g.setAttribute('color',new T.BufferAttribute(colors,4));
  const mat=new T.MeshBasicMaterial({name:'Exhaust',vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false,forceSinglePass:true});
  const mesh=new T.Mesh(g,mat);
  root.add(mesh);return mat;
}
function dust(scene) {
  const rng=noise(2105),a=new Float32Array(182*3);
  for(let i=0;i<a.length;i+=3){
    a[i]=rng()*25-12.5;a[i+1]=rng()*18-9;a[i+2]=rng()*6-4;
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(a,3));
  const flakes=new T.Points(geometry,new T.PointsMaterial({size:.021,color:0xfffcea,
    opacity:.47,transparent:true,depthWrite:false,toneMapped:false}));
  flakes.name='Ice crystals';scene.add(flakes);return flakes;
}
function loadImage(src){
  return new Promise((ok,bad)=>{
    const im=new Image();im.onload=()=>ok(im);im.onerror=bad;im.src=src;
  });
}
function terrain(img){
  const map=new T.Texture(img);
  map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;
  return map;
}
// Lighting is built from a separate reflection probe. White and black strips
// mimic the race truss in the glass. The actual background never moves.
function reflections(img){
  const imgs=[];
  for(let i=0;i<6;i++){
    const el=document.createElement('canvas');el.width=el.height=384;
    const c=el.getContext('2d');
    if(i===2||i===3){
      c.fillStyle=i===2?'#76a6ce':'#42536a';c.fillRect(0,0,384,384);
      if(i===2){ c.fillStyle='#fff5da'; c.fillRect(110,0,56,384);c.fillRect(174,0,11,384); }
    }else{
      c.drawImage(img,0,0,384,384);
      const x=i===0?70:295;
      c.fillStyle='rgba(11,26,42,.86)';c.fillRect(x,0,21,384);
      c.fillStyle='white';c.fillRect(x+22,122,7,151);
      c.fillRect(0,140,384,6);
    }
    imgs.push(el);
  }
  const probe=new T.CubeTexture(imgs);
  probe.colorSpace=T.SRGBColorSpace;probe.needsUpdate=true;
  return probe;
}
export async function createSky(canvas,quality='auto',context=null){
  const image=await loadImage(document.getElementById('basin').href);
  const r=new T.WebGLRenderer({canvas,context,powerPreference:'high-performance',alpha:false,
    antialias:true,stencil:false,depth:true,preserveDrawingBuffer:false});
  r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.09;
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
  r.shadowMap.autoUpdate=true;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.12,310);
  const bg=terrain(image);
  scene.background=bg;scene.environment=reflections(image);
  scene.fog=new T.FogExp2(0x92bedc,.009);
  const env=new T.HemisphereLight(0xbcdbff,0xb7c4df,.69);
  const key=new T.DirectionalLight(0xffe0ad,3.57);
  key.position.set(6.2,8.6,3.4);key.castShadow=true;
  const shadow=quality==='light'?512:quality==='high'?1536:768;
  key.shadow.mapSize.set(shadow,shadow);
  Object.assign(key.shadow.camera,{near:.05,far:28,left:-3.95,right:3.95,top:3.95,bottom:-3.95});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias=-.00027;key.shadow.normalBias=.012;key.shadow.radius=2.1;
  const rim=new T.DirectionalLight(0xa6e0ff,2.25);rim.position.set(-4,1,-5);
  const coil=new T.PointLight(0x55dcff,0,5,1.1);
  coil.position.set(0,.4,.74);
  scene.add(env,key,key.target,rim,coil);
  const m=finish(),gate=magneticGate(m),plane=kestrel(m),cloud=cloudBank(scene,quality,r);
  const plumes=[plume(plane.root,-1),plume(plane.root,1)];
  scene.add(gate.root,plane.root);
  const arrange=landmarks(m,scene),motefield=dust(scene);
  let aspect=1,z=13,portrait=false,landscale=1,ratio=1,viewW=0,viewH=0;
  let compact=false,viewDPR=1;
  function tune(reduce){
    if(quality!=='auto'||reduce===compact)return;
    compact=reduce;
    size(viewW,viewH,viewDPR);
  }
  function size(w,h,pr){
    aspect=w/h;portrait=aspect<1.09;viewW=w;viewH=h;viewDPR=pr;
    const budget=quality==='high'?3628800:quality==='light'||compact?970000:1824000;
    ratio=Math.min(pr,2,Math.sqrt(budget/(w*h)));
    r.setPixelRatio(ratio);r.setSize(w,h,false);
    const fov=bound(38/aspect*1.666,31,58);
    camera.aspect=aspect;camera.fov=fov;
    z=V/(aspect*Math.tan(fov*Math.PI/360));
    camera.position.set(0,0,z);
    camera.updateProjectionMatrix();
    const newRatio=aspect/(image.width/image.height);
    bg.repeat.set(Math.min(newRatio,1),Math.min(1/newRatio,1));
    bg.offset.set((1-bg.repeat.x)*.50,(1-bg.repeat.y)*.5);
    const scale=V*.2*(z-GATE_Z)/z;
    gate.root.scale.setScalar(scale);gate.root.position.z=GATE_Z;
    landscale=bound(1.12/aspect,.62,1.48);
    scene.fog.density=.008*Math.min(1.4,13/z);
  }

  function render(view){
    const {ambient,mode,quiet,frame}=view;
    const tm=quiet?0:ambient, ship=plane.root;
    const home=mode==='home'||mode==='finish'||mode==='help'||mode==='pair'||mode==='loading';
    const finish=mode==='finish';
    const race=frame?.phase==='run'&&!home;
    const flying=race&&frame.l;
    const trap=!!flying&&frame.l.trap;
    const impact=flying&&frame.known&&frame.points>0?frame.age:0;
    const hit=impact>0?bound(impact/597):0;
    plane.match(trap);plane.update(tm);
    gate.update(tm,hit,trap,quiet);
    gate.root.visible=mode!=='wall';
    gate.root.rotation.set(0,0,0);
    gate.root.position.set(0,0,GATE_Z);
    gate.root.scale.setScalar(V*(flying?frame.l.w/frame.l.speed:.2)*(z-GATE_Z)/z);
    for(const p of plumes) {p.color.setHex(trap?0xff5755:0xffffff);p.opacity=home?.64:.97}
    ship.visible=false;
    key.castShadow=true;
    coil.intensity=hit?8*(1-ease(hit)):0;
    if(home) {
      const size=(portrait?1.51:1.394)*(finish?.677:1);
      const high=portrait?.34:finish?.214:.05;
      ship.visible=true;
      ship.scale.setScalar(size*bound(1.67/aspect,.77,1.09));
      ship.position.set(finish?V*.514:portrait?-.12:V*.246,V/aspect*high+Math.sin(tm*.00142)*.088,-.24);
      // Three-quarter nose, showing both intakes and the wing planform.
      const orbit=tm*.00036;
      ship.rotation.set(-.556+Math.sin(orbit*1.8)*.087,-2.49+Math.sin(orbit)*.085,
        -.127+Math.cos(orbit*1.4)*.046,'YXZ');
      gate.root.position.set(V*1.29,-V/aspect*.31,-10.4);
      gate.root.scale.setScalar(4.23);
      gate.root.rotation.set(-.08,.52,-.11);
      if(portrait){gate.root.position.set(V*.6,0,-11);gate.root.scale.setScalar(5.72)}
    }else if(flying){
      const {l,dt,hidden}=frame, dir=l.dir;
      const c=track(l,dt), curve=quiet?0:hit*hit;
      const sign=dir>0?0:Math.PI;
      const size=bound(1.72/aspect,.58,1.52)*.573;
      ship.visible=hidden<.982&&Math.abs(c.x)<1.66;
      ship.scale.setScalar(size*(1-hidden*.39));
      ship.position.set(c.x*V,(-c.y+curve*.69)*V,curve*2.54);
      ship.rotation.set(.465*dir+.086*Math.sin(tm*.00349)+curve*1.67,-sign-.171*dir,
        -Math.atan(l.slope/58)+curve*.68,'YXZ');
      if(quiet)ship.rotation.x=dir*.32;
    }
    if(ship.visible){
      key.target.position.copy(ship.position);
      key.position.set(ship.position.x+6.2,ship.position.y+8.6,ship.position.z+3.4);
    }
    motefield.position.set(Math.sin(tm*.00043)*1.9,Math.cos(tm*.00019)*.67,0);
    arrange(tm,V,z,aspect,landscale,home);
    cloud(flying?frame:null,tm,aspect,mode==='loading');
    r.render(scene,camera);
  }
  function stats(){
    const info=r.info;
    return {draws:info.render.calls,triangles:info.render.triangles,textures:info.memory.textures,
      geometry:info.memory.geometries,programs:info.programs?.length,
      canvas:[canvas.width,canvas.height],deviceScale:ratio };
  }
  size(Math.max(1,canvas.clientWidth),Math.max(1,canvas.clientHeight),devicePixelRatio);
  render({ambient:0,mode:'loading',quiet:false});
  await r.compileAsync(scene,camera);
  function dispose(){
    r.dispose();
    if(!r.getContext().isContextLost())r.forceContextLoss();
  }
  return {render,size,stats,tune,dispose};
}
