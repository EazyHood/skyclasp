import {finish} from './forge.mjs';
import {kestrel} from './kestrel.mjs';

// The night circuit runs on machines without WebGL. Project the actual K-09
// meshes into a small bank of poses once. No GPU readback, network models,
// or per-frame geometry work. All projections use one reusable depth buffer.
export class Surface {
  constructor(width,height){
    this.width=width;this.height=height;
    this.rgba=new Uint8ClampedArray(width*height*4);
    this.depth=new Float32Array(width*height);
  }
  reset(){
    this.rgba.fill(0);this.depth.fill(0);
  }
  // Rasterize pixel centers. Attributes are x y inverse distance r g b u v.
  facet(p,i,j,k,decal=null){
    const x=p[i],y=p[i+1],ax=p[j]-x,ay=p[j+1]-y,bx=p[k]-x,by=p[k+1]-y;
    const det=ax*by-ay*bx;
    if(Math.abs(det)<.0001)return;
    const lo=Math.max(0,Math.ceil(x+Math.min(0,ax,bx)-.5));
    const hi=Math.min(this.width-1,Math.floor(x+Math.max(0,ax,bx)-.5));
    if(hi<lo)return;
    const top=Math.max(0,Math.ceil(y+Math.min(0,ay,by)-.5));
    const bottom=Math.min(this.height-1,Math.floor(y+Math.max(0,ay,by)-.5));
    const du=by/det,dv=-ay/det;
    const rgb=this.rgba,z=this.depth;
    for(let row=top;row<=bottom;row++){
      const sy=row+.5-y,sx=lo+.5-x;
      let u=sx*du-sy*bx/det,v=sx*dv+sy*ax/det;
      let pos=row*this.width+lo;
      for(let col=lo;col<=hi;col++,pos++,u+=du,v+=dv){
        const w=1-u-v;
        if(u<-.00001||v<-.00001||w<-.00001)continue;
        const depth=w*p[i+2]+u*p[j+2]+v*p[k+2];
        if(depth<=z[pos])continue;
        const m=pos*4;
        if(decal){
          const s=w*p[i+6]+u*p[j+6]+v*p[k+6],t=w*p[i+7]+u*p[j+7]+v*p[k+7];
          const px=Math.min(decal.width-1,Math.max(0,Math.floor(decal.width*s)));
          const py=Math.min(decal.height-1,Math.max(0,Math.floor(decal.height*(1-t))));
          const a=4*(px+py*decal.width);
          if(decal.data[a+3]<82)continue;
          rgb[m]=decal.data[a];rgb[m+1]=decal.data[a+1];rgb[m+2]=decal.data[a+2];
        }else{
          rgb[m]=w*p[i+3]+u*p[j+3]+v*p[k+3];
          rgb[m+1]=w*p[i+4]+u*p[j+4]+v*p[k+4];
          rgb[m+2]=w*p[i+5]+u*p[j+5]+v*p[k+5];
        }
        z[pos]=depth;rgb[m+3]=255;
      }
    }
  }
}
// Keep the same projection origin when discarding transparent rows and
// columns. The remaining 2×2 samples per output pixel keep the leading
// edges and the small engine markings clear on a frozen approach.
export function poseBounds(surface){
  const {width:w,height:h,rgba}=surface;
  let l=w,r=-1,t=h,b=-1;
  for(let y=0;y<h;y++){
    let first=0,last=w-1;
    const a=y*w*4+3;
    while(first<w&&!rgba[a+4*first])first++;
    if(first===w)continue;
    while(last>first&&!rgba[a+4*last])last--;
    if(first<l)l=first;
    if(last>r)r=last;
    if(y<t)t=y;
    b=y;
  }
  if(r<l||b<t)throw Error('Empty airframe projection');
  const left=Math.max(0,Math.floor(l/2)*2-10);
  const top=Math.max(0,Math.floor(t/2)*2-10);
  const right=Math.min(w,Math.ceil((r+1)/2)*2+10);
  const bottom=Math.min(h,Math.ceil((b+1)/2)*2+10);
  return {left,top,width:right-left,height:bottom-top};
}
export function drawPose(ctx,tile,width,height){
  const {left,top,fullWidth,fullHeight}=tile.projection;
  const x=width/fullWidth,y=height/fullHeight;
  ctx.drawImage(tile,(left-fullWidth*.5)*x,(top-fullHeight*.5)*y,tile.width*x,tile.height*y);
}

function paint(target,piece,vertices,scale,focal,cx,cy){
  const obj=piece.obj,geometry=obj.geometry,indices=geometry.index.array;
  const m=obj.matrixWorld.elements;
  const mat=obj.material,hex=mat.color.getHex();
  const red=(hex>>16)&255,green=(hex>>8)&255,blue=hex&255;
  const light=mat.isMeshBasicMaterial;
  const gloss=mat.metalness||0;
  const glass=mat.name==='Ion glass';
  const {position:pos,normal,uv}=geometry.attributes;
  const w=target.width,h=target.height;
  const p=vertices;
  for(let j=0;j<pos.count;j++){
    const i=j*8,x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j);
    const worldZ=m[2]*x+m[6]*y+m[10]*z+m[14];
    const depth=focal/(focal-worldZ);
    p[i]=w*cx+(m[0]*x+m[4]*y+m[8]*z+m[12])*scale*depth;
    p[i+1]=h*cy-(m[1]*x+m[5]*y+m[9]*z+m[13])*scale*depth;
    p[i+2]=depth;
    if(piece.decal){p[i+6]=uv.getX(j);p[i+7]=uv.getY(j);continue}
    if(light){p[i+3]=red;p[i+4]=green;p[i+5]=blue;continue}
    const a=normal.getX(j),b=normal.getY(j),c=normal.getZ(j);
    const nx=m[0]*a+m[4]*b+m[8]*c,ny=m[1]*a+m[5]*b+m[9]*c,nz=m[2]*a+m[6]*b+m[10]*c;
    // Blue floodlight, cyan rim and a warm light from the starting arch.
    const key=Math.max(0,-nx*.32+ny*.81+nz*.49);
    const rim=Math.max(0,nx*.54+ny*.51-nz*.665);
    const edge=(1-Math.abs(nz))**3;
    const h1=Math.max(0,-nx*.188+ny*.47+nz*.862)**18;
    const h2=Math.max(0,nx*.771+ny*.241+nz*.59)**14;
    const spec=(h1+.73*h2)*(32+108*gloss);
    const bar=glass&&Math.abs(.13+ny-.285*nx)<.067?92:0;
    p[i+3]=red*(.24+.67*key+.41*rim)+spec+edge*8+bar;
    p[i+4]=green*(.39+.67*key+.38*rim)+spec+edge*47+bar;
    p[i+5]=blue*(.58+.56*key+.23*rim)+spec*.88+edge*75+bar;
  }
  for(let j=0;j<indices.length;j+=3)target.facet(p,indices[j]*8,indices[j+1]*8,indices[j+2]*8,piece.decal);
}
function sheet(w,h){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  return c;
}
export async function forgePoses(){
  const plane=kestrel(finish()),pieces=[];
  let vertices=0,triangles=0;
  plane.root.traverse(obj=>{
    if(!obj.isMesh)return;
    vertices=Math.max(vertices,obj.geometry.attributes.position.count);
    triangles+=obj.geometry.index.count/3;
    const img=obj.material.map?.image;
    const decal=img?img.getContext('2d').getImageData(0,0,img.width,img.height):null;
    pieces.push({obj,decal});
  });
  const pool=new Float32Array(vertices*8);
  // The oblique showroom view is downsampled independently of the smaller
  // racing attitudes. Both use the same airfoil, turbine and decal geometry.
  let surface=new Surface(1672,1216);
  const sheet0=sheet(surface.width,surface.height);
  const c=sheet0.getContext('2d');
  function pose(pitch,yaw,roll,focal,scale,w,h,cx=.5,cy=.5,trim=false){
    plane.root.rotation.set(pitch,yaw,roll,'YXZ');
    plane.root.updateMatrixWorld(true);
    surface.reset();
    for(const p of pieces)paint(surface,p,pool,scale,focal,cx,cy);
    const sw=surface.width,sh=surface.height;
    c.putImageData(new ImageData(surface.rgba,sw,sh),0,0);
    const area=trim?poseBounds(surface):{left:0,top:0,width:sw,height:sh};
    const layer=sheet(trim?area.width/2:w,trim?area.height/2:h),out=layer.getContext('2d');
    out.imageSmoothingQuality='high';
    out.drawImage(sheet0,area.left,area.top,area.width,area.height,0,0,layer.width,layer.height);
    if(trim)layer.projection={left:area.left/2,top:area.top/2,fullWidth:w,fullHeight:h};
    return layer;
  }
  const show=pose(-.568,-2.54,-.137,10.4,204,1155,840,.403,.553);
  // Only the straight approach, decoy and first hint of bank need to
  // hold up to a freeze frame. Reuse each depth buffer for both sides.
  const poses={left:[],right:[]},decoy={};
  const count=22;
  async function bankRange(m,indices){
    const w=m*15,h=m*17,scale=w/240*71;
    surface=new Surface(w*2,h*2);
    sheet0.width=w*2;sheet0.height=h*2;
    for(const side of ['left','right']){
      const dir=side==='right'?1:-1;
      for(const i of indices){
        plane.match(i===count);
        const bank=i===count?.461:.461+1.701*(i/(count-1));
        const tile=pose(dir*bank,dir===1?-.146:-Math.PI+.146,0,16,scale,w,h,.5,.5,true);
        if(i===count)decoy[side]=tile;
        else poses[side][i]=tile;
        if(m===32||i%6===0)await new Promise(resolve=>setTimeout(resolve,0));
      }
    }
  }
  await bankRange(32,[0,1,count]);
  await bankRange(20,Array.from({length:count-2},(_,i)=>i+2));
  sheet0.width=sheet0.height=1;
  return {show,poses,decoy,triangles};
}
