import {noise,TAU} from './forge.mjs';
import {bound,ease} from './race.mjs';
import {track} from './sky.mjs';
import {forgePoses} from './project.mjs';

function sprite(w,h,draw){
  const el=document.createElement('canvas');el.width=w;el.height=h;
  draw(el.getContext('2d'),w,h);
  return el;
}
function poly(c,col,...points){
  c.beginPath();c.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  c.closePath();c.fillStyle=col;c.fill();
}
function wire(c,col,ys,...points){
  c.beginPath();c.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  c.lineWidth=ys;c.strokeStyle=col;c.stroke();
}
function disc(c,x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill();
}
function bloom(c,x,y,r,col){
  const t=c.createRadialGradient(x,y,0,x,y,r);
  t.addColorStop(0,col);t.addColorStop(1,'rgba(92,204,255,0)');
  disc(c,x,y,r,t);
}
function strip(c,x,y,r,a,b,col,thick){
  c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=thick;c.strokeStyle=col;c.stroke();
}
function wash(c,y,h,stops){
  const gr=c.createLinearGradient(0,y,0,h);
  for(const [pos,col] of stops)gr.addColorStop(pos,col);
  return gr;
}

// Reproducible skyline in device pixels. The peaks share their silhouette
// with a broken snow line. The terrain is only re-created after a resize.
function ridge(c,w,h,y,depth,colors,seed){
  const rand=noise(seed),points=[];
  const dy=Math.min(h,w*.84);
  const height=x=>y*h+dy*(Math.cos(9*x-4.7)*.039+Math.sin(x*21+1.61*seed)*.034
    -Math.abs(x-.5)**1.24*.53)-depth*.035*h;
  const add=(x,a,xx,b,n)=>{
    if(!n){points.push([x*w,a]);return}
    const mx=(x+xx)/2,my=(a+b)/2+(rand()-.52)*Math.sqrt(xx-x)*dy*.096;
    add(x,a,mx,my,n-1);add(mx,my,xx,b,n-1);
  };
  for(let i=0;i<16;i++)add(i/16,height(i/16),(i+1)/16,height((i+1)/16),5);
  points.push([w,height(1)]);
  const base=wash(c,(y-.24)*h,h,[[0,colors[0]],[.8,colors[1]]]);
  c.beginPath();c.moveTo(0,h);
  for(const [x,k]of points)c.lineTo(x,k);
  c.lineTo(w,h);c.fillStyle=base;c.fill();
  for(let i=0;i<points.length-5;){
    const n=1+Math.floor(rand()*5);
    const [x0,y0]=points[i],[x1,y1]=points[i+n];
    const light=y0<y1;
    const d=dy*(.013+.153*rand()**2);
    const skirt=y0+d,offset=d*(light?.37:-.69);
    c.globalAlpha=.20+rand()*.47;
    poly(c,light?colors[2]:colors[3],x0,y0,x1,y1,x1+offset,skirt);
    poly(c,light?colors[3]:colors[2],x0,y0,x1+offset,skirt,x0+offset*.52,skirt+d*.46);
    if(light&&depth<2&&rand()>.16){
      c.globalAlpha=.31+rand()*.48;
      poly(c,'#cff4ff',x0,y0,x1,y1,x1+d*.07,y0+d*.23,x0+d*.068,y0+d*.166);
    }
    i+=n;
  }
  c.globalAlpha=1;
}
function vista(c,w,h){
  const rnd=noise(88451);
  c.fillStyle=wash(c,0,h,[[0,'#050e31'],[.23,'#192e65'],[.475,'#50699b'],[.629,'#f89983'],[.70,'#ffcb90'],[.76,'#b77985'],[.94,'#182a51']]);
  c.fillRect(0,0,w,h);
  for(let i=0;i<570;i++){
    const x=rnd()*w,y=rnd()*h*.49;
    const r=.45+Math.pow(rnd(),7)*1.27;
    disc(c,x,y,r,'rgba(220,250,255,'+(.15+.66*rnd())+')');
    if(r>1.47)bloom(c,x,y,11,'#72caffb8');
  }
  c.globalCompositeOperation='lighter';
  for(let i=0;i<46;i++){
    const t=i/45;
    const delay=t*t*.076;
    const hue=wash(c,h*.035,h*.35+h*delay,[[0,'#221b6d00'],[.48,'#23688d02'],[.93,'#1e9c9105'],[1,'#3587ca01']]);
    c.beginPath();c.moveTo(0,h*.02);
    for(let j=0;j<=84;j++){
      const p=j/84;
      const y=.206+.109*Math.sin(p*6.8-2.33)+.016*Math.cos(p*16+t*.44)+.019*Math.sin(p*29+1.72*t);
      c.lineTo(p*w,h*(y+delay+Math.sin(p*13)*t*.047));
    }
    c.lineTo(w,0);c.fillStyle=hue;c.fill();
  }
  c.globalCompositeOperation='source-over';
  const mx=w*.781,my=h*.237,mr=Math.min(w,h)*.061;
  bloom(c,mx,my,mr*4.3,'#c0faff78');
  disc(c,mx,my,mr,'#e8fcff');
  c.save();c.clip();
  for(let i=0;i<54;i++){
    const q=mr*(rnd()*.21+.025);
    disc(c,mx+(rnd()-.5)*mr*2,my+(rnd()-.5)*mr*2,q,'#829cca2d');
  }
  disc(c,mx+mr*.52,my-mr*.06,mr,'#81aee466');
  c.restore();
  for(let i=0;i<33;i++){
    const k=rnd(),a=k*w,z=(.28+rnd()*.36)*h;
    poly(c,'#e8cfe424',a-.13*w,z,a,z-2,a+.16*w,z-1,a-w*.003,z+3);
  }
  ridge(c,w,h,.705,0,['#826e9a','#3b4a76','#ada5ce','#3e4d7d'],18);
  ridge(c,w,h,.826,1,['#4a5882','#243459','#94aed0','#1c315b'],22);
  ridge(c,w,h,.917,2,['#1c395d','#0a1833','#3c7195','#07182e'],887);
  for(let i=0;i<17;i++){
    const u=rnd(),v=.945-Math.abs(u-.5)*.25;
    const x0=u*w,y0=(v-.071*rnd())*h;
    for(let j=0;j<93;j++){
      const d=(rnd()-.5)*w*.162;
      const x=x0+d,y=y0+d*.27+(rnd()-.5)*h*.039;
      c.fillStyle=rnd()>.28?'#ffbd70':'#fff1d7';
      c.fillRect(x,y,.85+rnd()*2,.68+rnd()*1.3);
      if(j%4===0)bloom(c,x,y,10,'#ff862666');
    }
  }
  c.fillStyle=wash(c,.79*h,h,[[0,'#060e2100'],[1,'#020b21cc']]);c.fillRect(0,.79*h,w,.21*h);
}

function circuit(c,w,h,parked){
  const x=parked?w*.893:w/2,y=parked?h*.609:h/2;
  const r=parked?Math.min(w*.232,h*.412):.1*w;
  const m=Math.min(w,h)/800;
  for(const dir of [-1,1]){
    const ax=dir<0?w*.081:w*.919,ay=.68*h;
    const t=x+dir*r*.78,y1=y-r*.78;
    wire(c,'#070e22',4*m,t,y1,x+dir*r*2.64,-.2*h);
    wire(c,'#788a9a',1*m,t,y1,x+dir*r*2.64,-.2*h);
    if(parked)continue;
    wire(c,'#061735',5*m,ax,ay,t,y+r*.59);
    wire(c,'#58c8ff',1*m,ax,ay,t,y+r*.59);
    c.save();c.translate(ax,ay);c.scale(dir*m,m);
    poly(c,'#081129',-30,500,-18,0,-3,-82,16,-73,36,500);
    poly(c,'#155c94',-14,400,-13,-7,-5,-60,2,-59,4,450);
    wire(c,'#4adaff',3,-11,180,-12,-8,-5,-46);
    for(let j=0;j<4;j++)wire(c,'#ffd64b',4,-10,43+21*j,5,54+21*j,23,43+21*j);
    wire(c,'#0a233c',2,4,-73,4,-129);
    disc(c,4,-129,3,'#ffc57b');bloom(c,4,-129,31,'#ff6b55af');
    c.restore();
  }
  if(!parked)wire(c,'#09132e',7*m,x,y+r,x,h*1.22);
  c.save();c.translate(x,y);if(parked){c.rotate(-.144);c.scale(.764,1)}
  const band=(rad,width,col)=>strip(c,0,0,r*rad,0,TAU,col,r*width);
  band(1.153,.293,'#08132a');band(1.221,.107,'#233c54');band(1.302,.019,'#6a9ead');
  band(1.128,.085,'#14284a');band(1.061,.013,'#9dd8ff');
  for(let i=0;i<48;i++){
    const start=i*TAU/48;
    const primary=i%6===0,minor=i%3===0;
    strip(c,0,0,r*1.184,start+.009,start+.115,primary?'#ffc857':minor?'#a7e8ff':'#44567c',r*(primary?.15:.069));
    strip(c,0,0,r*1.234,start+.051,start+.084,'#0a172c',r*.057);
    if(i%3===0)strip(c,0,0,r*1.309,start+.016,start+.114,'#64e8ff',r*.028);
  }
  c.restore();
}
// A low-resolution density field sampled once. The moon-facing slope
// catches light while the base remains blue. The scoring cue still uses
// the exact same hidden interval as the daylight renderer.
function vapor(c,w,h){
  const rng=noise(623);
  const bank=c.createImageData(w,h),data=bank.data;
  const density=new Float32Array(w*h);
  for(let o=0;o<6;o++){
    const pitch=101/(1<<o),nx=2+Math.floor(w/pitch),ny=2+Math.floor(h/pitch);
    const field=Float32Array.from({length:nx*ny},()=>rng()-.5);
    const amp=.827*(.57**o);
    for(let y=0;y<h;y++){
      const sy=y/pitch,iy=Math.floor(sy),b=ease(sy-iy);
      for(let x=0;x<w;x++){
        const sx=x/pitch,ix=Math.floor(sx),a=ease(sx-ix),i=iy*nx+ix;
        density[y*w+x]+=((field[i]*(1-a)+field[i+1]*a)*(1-b)+(field[i+nx]*(1-a)+field[i+nx+1]*a)*b)*amp;
      }
    }
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,px=x/w*2-1,py=y/h*2-1;
    const swell=.091*Math.sin(px*7.1)+.084*Math.sin(px*14.44+.86);
    const d=1-px*px*1.37-(py-swell)**2*2.36+density[i]*.82;
    const shadow=(density[Math.max(0,i-w*6+5)]||0)-density[i];
    const light=bound(.63-.34*py-.34*d-shadow*1.78+density[i]*.45);
    const a=i*4;
    data[a]=104+light*139;
    data[a+1]=142+light*109;
    data[a+2]=191+light*64;
    data[a+3]=241*ease(d/.48);
  }
  c.putImageData(bank,0,0);
}

// Wingtip lamps, the engine wake and the heat plume use the aircraft's
// attitude. They stay behind the airframe even in a banking exit.
function launch(c,shape,x,y,units,dir,slope,pose,bank,t,hidden,trap){
  const px=300*surfaceUnit,py=340*surfaceUnit;
  const k=units*px;
  c.save();c.translate(x,y);c.scale(dir,1);c.rotate(Math.atan(slope)-bank*.60);
  c.globalAlpha=1-hidden;
  const extent=units*(1.9+.21*Math.sin(t*.039));
  for(const sign of [-1,1]){
    const back=units*(-2.139-.133*sign*Math.cos(pose));
    const yy=units*Math.sin(pose)*sign;
    const s=units*.186;
    const gr=c.createLinearGradient(back,yy,back-extent,yy);
    gr.addColorStop(0,trap?'#ffad68':'#e5ffff');
    gr.addColorStop(.23,trap?'#ff7243cf':'#49eeffff');
    gr.addColorStop(1,trap?'#ff522500':'#31b9ff00');
    poly(c,gr,back,yy-s,back,yy+s,back-extent*1.35,yy);
    bloom(c,back,yy,s*3.5,trap?'#ff8959fa':'#7beaffd9');
  }
  c.scale(dir,1);
  c.drawImage(shape,-k*.5,-py*units*.5,k,py*units);
  c.restore();
}
const surfaceUnit=480/300/71;
export async function createNight(canvas){
  const {poses,show,decoy,triangles}=await forgePoses();
  const mist=sprite(652,359,vapor);
  const c=canvas.getContext('2d',{alpha:false});
  let width=0,height=0,ratio=1,gate,parked,radius;
  const rng=noise(9590),dust=Array.from({length:37},()=>[rng(),rng(),.21+rng()]);
  function size(w,h,dpr){
    ratio=Math.min(dpr||1,1.6,Math.sqrt(1036800/(w*h)));
    const x=Math.round(w*ratio),y=Math.round(h*ratio);
    if(width===x&&height===y)return;
    width=canvas.width=x;height=canvas.height=y;
    const shrink=Math.min(1,Math.sqrt(780000/(x*y)));
    const bw=Math.round(x*shrink),bh=Math.round(y*shrink);
    parked=sprite(bw,bh,vista);
    gate=sprite(bw,bh,(ctx,a,b)=>{
      ctx.drawImage(parked,0,0);circuit(ctx,a,b,false);
    });
    circuit(parked.getContext('2d'),bw,bh,true);
    radius=width*.1;
  }
  function render(view){
    const {mode,frame:f,quiet}=view;
    const t=quiet?0:view.ambient;
    const w=width,h=height;
    const racing=mode==='race'||mode==='pause',finish=mode==='finish';
    const active=racing&&f?.phase==='run';
    c.drawImage(racing?gate:parked,0,0,w,h);
    const sm=w/h<1.09;
    if(!racing){
      const k=sm?Math.min(w*1.135,h*.845):Math.min(w*.747,h*1.288);
      const span=k*(finish?.63:1);
      const cx=sm?w*.50:finish?w*.768:w*.674;
      const cy=(sm?h*.336:finish?h*.348:h*.485)+Math.sin(t*.00153)*w*.0048;
      c.save();c.translate(cx,cy);c.rotate(.023*Math.sin(t*.00098));
      bloom(c,0,0,span*.415,'#3375a080');
      c.drawImage(show,-span*.5,-span*4/11,span,span*8/11);
      c.restore();
    }else{
      const tint=active&&f.l.trap?'#ff6140':'#4df4ff';
      const r=radius;
      for(let j=0;j<8;j++){
        const a=t*.00027+j*TAU/8;
        strip(c,w/2,h/2,r*1.085,a,a+.31,tint,r*.025);
      }
      if(active){
        const {l}=f,trail=track(l,f.dt);
        const dt=quiet||!f.known||f.points<=0?0:bound(f.age/597);
        const bank=dt*dt;
        const side=l.dir===1?'right':'left',tiles=poses[side];
        const pose=Math.round(bank*(tiles.length-1));
        const hull=l.trap?decoy[side]:tiles[pose];
        const x=(1+trail.x)*w/2,y=h/2+(trail.y-bank*.08625)*w/2;
        const unit=w/16*bound(1.72*h/w,.58,1.52)*.573;
        if(f.hidden<.992&&Math.abs(trail.x)<1.62){
          launch(c,hull,x,y,unit,l.dir,l.slope/58,.461+pose*1.701/(tiles.length-1),bank,t,f.hidden,l.trap);
        }
        if(l.veil){
          const haze=ease((f.p+.83)/.31)*(1-ease((f.p-.14)/.52));
          c.globalAlpha=haze*.91;
          const extent=w*(sm?.86:.587);
          c.drawImage(mist,w*.478-extent*.5+f.p*w*.033,h*.5-extent*.271,extent,extent*.55);
          c.globalAlpha=1;
        }
      }
    }
    c.fillStyle='#dbfaffbb';
    for(const [x,y,step] of dust){
      c.fillRect(w*((x+t*.000013*step)%1),h*((y+t*.00001*step)%1),step*1.39,step*1.65);
    }
  }
  size(Math.max(1,canvas.clientWidth),Math.max(1,canvas.clientHeight),devicePixelRatio);
  function dispose(){
    for(const surface of [gate,parked,show,mist,decoy.left,decoy.right,...poses.left,...poses.right]){
      if(surface)surface.width=surface.height=1;
    }
  }
  return {night:true,size,render,dispose,tune(){},stats:()=>({night:true,triangles,canvas:[width,height],deviceScale:ratio})};
}
