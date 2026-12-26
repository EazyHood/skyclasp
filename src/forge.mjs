import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const TAU=Math.PI*2, RAD=Math.PI/180;
export const v=(...p)=>new T.Vector3(...p);
export const group=(name,parent)=>{
  const g=new T.Group();g.name=name;parent?.add(g);return g;
};
export function canvasTexture(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const tex=new T.CanvasTexture(c);
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  return tex;
}
export function noise(seed=1024){
  return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
}

// Paint is subtly pebbled, with a second frequency of rolled metal marks.
// A deterministic map affects light response rather than drawing dirt on the sky.
export function finish(){
  const n=512, a=new Uint8Array(n*n*4), rnd=noise(8227);
  for(let y=0;y<n;y++){
    const brush=(rnd()-.5)*12;
    for(let x=0;x<n;x++){
      const offset=4*(y*n+x), val=225+brush+(rnd()-.5)*30;
      a[offset]=a[offset+1]=a[offset+2]=val;a[offset+3]=255;
    }
  }
  const tex=new T.DataTexture(a,n,n);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(2,1);
  tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
  const mat=(name,color,metalness,roughness,envMapIntensity=1,extras={})=>{
    const m=new T.MeshStandardMaterial({name,color,metalness,roughness,envMapIntensity,roughnessMap:tex,...extras});
    return m;
  };
  const lamp=(name,color)=>new T.MeshBasicMaterial({name,color,toneMapped:false});
  const glass=new T.MeshPhysicalMaterial({name:'Ion glass',color:0x193d58,metalness:.74,
    roughness:.14,envMapIntensity:1.6,clearcoat:1,clearcoatRoughness:.07});
  return {
    enamel:mat('Ceramic white',0xe7f2f8,.27,.38), side:mat('Pearl steel',0xa9bfd2,.46,.41),
    yolk:mat('Safety yellow',0xffbb04,.2,.34), amber:mat('Orange anodized',0xf06512,.5,.42),
    deep:mat('Ultramarine blue',0x134cc2,.36,.3), marine:mat('Night lacquer',0x0e203d,.41,.39),
    black:mat('Carbon',0x080e19,.22,.73), rubber:mat('Rubber',0x141c25,.05,.85),
    hinge:mat('Exposed hinge',0x59718a,.82,.42,1.35), steel:mat('Polished rim',0xc3d3df,.92,.285,1.45),
    alloy:mat('Tool steel',0x315170,.71,.53), heat:mat('Heat shield',0x4c4144,.68,.48),
    ice:mat('Glacial blue',0x0daff6,.3,.37), red:mat('Decoy',0xff351b,.29,.37),
    glass,
    arc:lamp('Arc light',0x99f8ff), sun:lamp('Sun light',0xffec64),
    led:lamp('Position light',0xff5429), aqua:lamp('Indicator',0x08cafb), white:lamp('White-emitting',0xf5ffff),
    mat,lamp
  };
}

// Group rigid parts by material. Welding is per panel, preserving machined
// edges. Pivots that must spin or slide are separate assemblies.
export class Assembly {
  byMat=new Map();
  add(mesh,material,at=[0,0,0],rotation=null,scale=null){
    if(rotation) mesh.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rotation)));
    if(scale)mesh.scale(...scale);
    mesh.translate(...at);
    if(!this.byMat.has(material))this.byMat.set(material,[]);
    this.byMat.get(material).push(mesh);
    return this;
  }
  block(material,at,size,radius,rotation) {
    return this.add(new RoundedBoxGeometry(...size,1,radius),material,at,rotation);
  }
  rod(material,a,b,r,r2=r,n=8){
    const d=v(...b).sub(v(...a)), mid=v(...a).lerp(v(...b),.5);
    const tube=new T.CylinderGeometry(r2,r,d.length(),n);
    tube.applyQuaternion(new T.Quaternion().setFromUnitVectors(v(0,1,0),d.normalize()));
    return this.add(tube,material,mid.toArray());
  }
  pipe(material,points,r,closed=false){
    return this.add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>v(...p)),closed),Math.max(14,points.length*6),r,7,closed),material);
  }
  finish(name,parent,{cast=true,receive=true}={}){
    const target=group(name,parent);
    for(const [m,parts] of this.byMat){
      const ready=parts.map(part=>{
        // Match attribute order without sacrificing UVs on airfoils.
        if(!part.getAttribute('normal'))part.computeVertexNormals();
        if(!part.getAttribute('uv'))part.setAttribute('uv',new T.BufferAttribute(new Float32Array(part.getAttribute('position').count*2),2));
        if(!part.index){
          const count=part.getAttribute('position').count;
          const index=count>65534?new Uint32Array(count):new Uint16Array(count);
          for(let i=0;i<count;i++) index[i]=i;
          part.setIndex(new T.BufferAttribute(index,1));
        }
        return part;
      });
      const g=ready.length===1?ready[0]:mergeGeometries(ready);
      if(!g)throw Error('Incompatible shell in '+name);
      g.computeBoundingSphere();
      const mesh=new T.Mesh(g,m);
      mesh.name=name+' · '+m.name;
      mesh.castShadow=cast&&!m.isMeshBasicMaterial;
      mesh.receiveShadow=receive&&!m.isMeshBasicMaterial;
      target.add(mesh);
    }
    this.byMat.clear();
    return target;
  }
}

function grid(rows,cols,point,invert=false,closed=false){
  const vertices=[],uv=[],faces=[];
  for(let i=0;i<rows;i++){
    for(let j=0;j<cols;j++){
      const u=i/(rows-1),t=j/(cols-1);
      vertices.push(...point(i,j,u,t));uv.push(u,t);
      if(i&&j){
        const a=(i-1)*cols+j-1,b=a+1,c=a+cols,d=c+1;
        if(invert)faces.push(a,c,b,b,c,d);else faces.push(a,b,c,b,d,c);
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(faces);
  geo.computeVertexNormals();
  if(closed){
    const n=geo.getAttribute('normal');
    for(let i=0;i<rows;i++){
      const a=i*cols,b=a+cols-1;
      const normal=v().fromBufferAttribute(n,a).add(v().fromBufferAttribute(n,b)).normalize();
      n.setXYZ(a,normal.x,normal.y,normal.z);n.setXYZ(b,normal.x,normal.y,normal.z);
    }
  }
  return geo;
}
const pow=(x,p)=>Math.sign(x)*Math.abs(x)**p;
// Loft along X. Sections [station, height, beam, vertical bias, lateral bias,
// rounding exponent]. Reverse the section order to sweep the inside of a duct.
export function shell(sections,n=36,a=0,b=TAU){
  return grid(sections.length,n+1,(i,j,u,t)=>{
    const [x,h,w=h,y=0,z=0,r=1]=sections[i],q=a+(b-a)*t;
    return [x,y+h*pow(Math.cos(q),r),z+w*pow(Math.sin(q),r)];
  },false,Math.abs(b-a-TAU)<.001);
}
// Closed, cambered airfoils swept along Z. Section tuple
// [span, leading edge, trailing edge, elevation, thickness, camber].
export function blade(sections,sign=1,n=16){
  return grid(sections.length,n*2+1,(i,j,u,t)=>{
    const [z,le,te,y,h,k=.12]=sections[i],phi=TAU*t;
    const x=(1-Math.cos(phi))*.5;
    const thick=5*h*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x*x*x-.1036*x**4);
    return [le+(te-le)*x,y+4*x*(1-x)*k*h+(t<.5?1:-1)*thick,sign*z];
  },sign<0,true);
}
// Bevelled annulus in XY. Its curved bevel is visible even in profile.
export function raceway(inner,outer,depth,start=0,span=TAU,bevel=.025){
  const b=Math.min((outer-inner)*.38,depth*.42,bevel),z=depth/2;
  const section=[[inner,-z+b],[inner+b,-z],[outer-b,-z],[outer,-z+b],[outer,z-b],[outer-b,z],[inner+b,z],[inner,z-b],[inner,-z+b]];
  return grid(section.length,Math.max(4,Math.ceil(60*span))+1,(i,j,u,t)=>{
    const [r,h]=section[i],a=start+t*span;
    return [Math.cos(a)*r,Math.sin(a)*r,h];
  },false,span===TAU);
}
