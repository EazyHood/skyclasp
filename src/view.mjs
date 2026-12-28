import {createSky} from './sky.mjs';
import {createNight} from './night.mjs';

// Canvas context types cannot be changed after first use. Release the
// old backing store before preparing a second circuit in the same page.
export function replaceWorld(canvas){
  const next=canvas.cloneNode(false);
  next.width=next.height=1;
  canvas.replaceWith(next);
  canvas.width=canvas.height=1;
  return next;
}
function night(canvas){
  return createNight(canvas).then(s=>({...s,canvas}));
}
export async function display(canvas,quality='auto'){
  if(quality==='night')return night(canvas);
  let gl=null;
  try{
    gl=canvas.getContext('webgl2',{powerPreference:'high-performance',alpha:false,
      antialias:true,stencil:false,depth:true,preserveDrawingBuffer:false,
      failIfMajorPerformanceCaveat:quality==='auto'});
  }catch{/* Restricted or unavailable context. */}
  if(!gl)return night(canvas);
  let timer,lost,abandoned=false;
  const stop=new Promise((_,reject)=>{
    lost=()=>reject(new Error('Graphics initialization interrupted'));
    canvas.addEventListener('webglcontextlost',lost,{once:true});
    timer=setTimeout(lost,11500);
  });
  try{
    const init=createSky(canvas,quality,gl);
    init.then(view=>{if(abandoned)view.dispose()},()=>{});
    const sky=await Promise.race([init,stop]);
    if(gl.isContextLost()){sky.dispose();throw new Error('Context lost')}
    return {...sky,canvas};
  }catch{
    abandoned=true;
    try{if(!gl.isContextLost())gl.getExtension('WEBGL_lose_context')?.loseContext()}catch{}
    return night(replaceWorld(canvas));
  }finally{
    canvas.removeEventListener('webglcontextlost',lost);
    clearTimeout(timer);
  }
}
