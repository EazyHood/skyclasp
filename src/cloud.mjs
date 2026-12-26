import * as T from 'three';
import {noise} from './forge.mjs';
import {ease} from './race.mjs';

// A shallow, sunlit volume in front of the flight line. The density field
// is fixed to the course and drifts with the wind, independently of the jet.
// The gold stroke and the crosshair are rendered above it in the HUD.
export function cloudBank(scene,quality,r){
  const n=32, bytes=new Uint8Array(n*n*n),random=noise(9048);
  for(let i=0;i<bytes.length;i++)bytes[i]=Math.floor(256*random());
  const field=new T.Data3DTexture(bytes,n,n,n);
  field.format=T.RedFormat;
  field.wrapS=field.wrapT=field.wrapR=T.RepeatWrapping;
  field.minFilter=field.magFilter=T.LinearFilter;field.needsUpdate=true;
  const uniforms={field:{value:field},aspect:{value:1},wind:{value:0},amount:{value:0}};
  const material=new T.ShaderMaterial({
    name:'Sunlit inversion',uniforms,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,
    defines:{SLICES:quality==='light'?7:quality==='high'?18:11},
    vertexShader:`
      varying vec2 xy;
      uniform float aspect;
      void main(){
        xy=position.xy;
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D field;
      varying vec2 xy;
      uniform float wind;
      uniform float amount;

      float density(vec3 p) {
        vec3 q=p*vec3(.17,.088,.096)+vec3(wind,.42,.31+wind*.165);
        float n=texture(field,q).r*.57
          +texture(field,q*2.23+vec3(.57,.31,.069)).r*.27
          +texture(field,q*4.91).r*.116
          +texture(field,q*11.31).r*.044;
        float height=.104*sin(p.x*7.6+.3)+.044*sin(p.x*15.);
        vec3 local=p-vec3(0.,height,0.);
        float edge=dot(local,local*vec3(1.35,1.45,1.28));
        return clamp((.741-edge+(n-.42)*1.55)*1.65,0.,1.);
      }
      void main(){
        float edge=(1.-smoothstep(.67,.991,abs(xy.x)))*(1.-smoothstep(.61,.985,abs(xy.y)));
        if(edge<.001)discard;
        vec4 sum=vec4(0.);
        for(int i=0;i<SLICES;i++){
          float z=(float(i)+.5)*(2./float(SLICES))-1.;
          vec3 p=vec3(xy,z);
          float d=density(p);
          if(d>.002){
            float light=clamp(.36+1.1*(d-density(p+vec3(.118,.165,-.127)))+.39*p.y+.14*p.x,.04,1.);
            vec3 shade=mix(vec3(.184,.302,.509),vec3(.703,.84,1.),light);
            shade=mix(shade,vec3(1.0,.883,.728),smoothstep(.68,1.,light)*.87);
            float a=1.-exp(-d*12./float(SLICES));
            sum+=vec4(shade*a,a)*(1.-sum.a);
          }
          if(sum.a>.996)break;
        }
        gl_FragColor=vec4(sum.rgb/max(sum.a,.001),sum.a*amount*edge);
        #include <colorspace_fragment>
      }`
  });
  // Keep the volume light enough for repeated booth play. Mist is low
  // frequency. Ray-march into a small buffer, then composite over the
  // full-resolution airframe without softening the game's timing cues.
  const width=quality==='light'?380:quality==='high'?1152:616;
  const target=new T.WebGLRenderTarget(width,Math.round(width*.47),{depthBuffer:false,stencilBuffer:false});
  const pass=new T.Scene(),camera=new T.Camera(),quad=new T.PlaneGeometry(2,2);
  material.transparent=false;
  uniforms.amount.value=1;
  const volume=new T.Mesh(quad,material);
  volume.frustumCulled=false;pass.add(volume);
  const layer=new T.ShaderMaterial({
    name:'Mist composite',transparent:true,depthWrite:false,depthTest:false,toneMapped:false,
    uniforms:{map:{value:target.texture},aspect:uniforms.aspect,gain:{value:0}},
    vertexShader:`
      varying vec2 coord;
      uniform float aspect;
      void main(){
        coord=uv;
        gl_Position=vec4(position.x*.715,position.y*.336*aspect,0.,1.);
      }`,
    fragmentShader:`
      varying vec2 coord;
      uniform sampler2D map;
      uniform float gain;
      void main(){
        gl_FragColor=texture2D(map,coord);
        gl_FragColor.a*=gain;
        #include <colorspace_fragment>
      }`
  });
  const mesh=new T.Mesh(quad,layer);
  mesh.frustumCulled=false;mesh.renderOrder=150;mesh.visible=false;
  scene.add(mesh);
  let baked=-Infinity;
  return (f,time,ratio,preload=false)=>{
    const rising=f?.l?.veil?ease((f.dt/f.l.speed+.75)/.41):0;
    const gone=f?.known?ease(f.age/220):0;
    layer.uniforms.gain.value=rising*(1-gone);
    uniforms.aspect.value=ratio;
    mesh.visible=preload||layer.uniforms.gain.value>.003;
    if(mesh.visible&&Math.abs(time-baked)>=(quality==='high'?10:31)){
      baked=time;uniforms.wind.value=(time%1000000)*.000013;
      const prev=r.getRenderTarget(),color=r.getClearColor(new T.Color()),alpha=r.getClearAlpha();
      r.setRenderTarget(target);r.setClearColor(0,0);
      r.render(pass,camera);
      r.setRenderTarget(prev);r.setClearColor(color,alpha);
    }
  };
}
