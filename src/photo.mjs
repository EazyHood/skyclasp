import {bound,pad,rules} from './race.mjs';
import {track} from './sky.mjs';
import {cameraScene,SLOWDOWN} from './finish.mjs';
import {flagLine,why} from './split.mjs';

const gold='#ffd144',blue='#82e6ff',white='#f5fbff',ice='#c0e4f6';
const dark='#04152e',mint='#5affd5',peach='#ff9a89';
const ms=n=>{
  const m=Math.round(n);
  return (m<0?'−':m>0?'+':'')+Math.abs(m)+' ms';
};

export function pinLayout(leg,at,w,h,sm,side='A'){
  const p=track(leg,at),raw=w*(1+p.x)/2,inset=sm?51:60;
  const edge=raw<0?-1:raw>w?1:0;
  const tip=bound(raw,0,w),v=side==='A'?-1:1;
  const slope=leg.dir*leg.slope/58,rail=x=>h/2+(x-w/2)*slope;
  const top=sm?265:202,bottom=h-(sm?304:192),gap=sm?79:75;
  let x=bound(raw,inset,w-inset);
  // A steep approach on a wide screen can run right under the label.
  // Move the label along the rail until its whole footprint is clear,
  // including the off-screen arrow. The pointer stays at the measured tap.
  const limit=v<0?top+gap:bottom-gap;
  if(slope&&(rail(x)-limit)*v>0)x=bound(w/2+(limit-h/2)/slope,inset,w-inset);
  const hy=bound(rail(x)+v*(sm?122:134),top,bottom);
  return {x,tip,y:rail(tip),edge,hy};
}

// Separate leaders let the two pins coincide without hiding each
// other. The labels stay outside the diamond even on a dead heat.
function pin(g,c,side){
  const isA=side==='A',tone=isA?gold:blue,v=isA?-1:1;
  const at=c.pins['pin'+side];
  if(at===null)return;
  const {w,h,portrait:sm}=g;
  const {edge,x,tip,y,hy}=pinLayout(c.leg,at,w,h,sm,side);
  const near=Math.abs(at-c.at)<1,marked=c.pin==='pin'+side;
  const tag=sm?47:41;
  const a=y+v*(sm?39:34),b=hy-v*tag*.49;
  if(Math.abs(x-tip)>.1||(b-a)*v>3){
    const stem=[tip,a,tip,a+v*11,x,b];
    g.path(stem,null,dark,7);
    g.path(stem,null,tone,3);
  }
  if(!edge){
    const y0=y+v*(sm?37:32);
    g.path([tip,y0,tip-8,y0+v*12,tip+8,y0+v*12],tone,dark,1.8);
  }
  const ink=near||marked?dark:tone;
  g.box(x-tag*.50-2,hy-tag*.50-2,tag+4,tag+4,dark,5,3);
  g.box(x-tag*.50,hy-tag*.50,tag,tag,near||marked?tone:'#0b2a50',5,3);
  g.txt(side,x,hy,tag*.81,ink,'big','center',tag*.72);
  if(edge)g.icon(edge<0?'prev':'next',x+edge*(tag/2+12),hy,23,tone,4);
}

function tile(g,c,id,x,y,w,h){
  const a=id==='pinA',center=id==='pinZero',color=a?gold:center?mint:blue;
  const at=c.pins[id],empty=at===null;
  const pilot=center?null:a?c.row.a:c.row.l;
  const side=center?'0':a?'A':'L';
  const caption=center?g.en('Center','Centro'):empty?
    (c.row.trap?g.en('Skipped','Evitó X'):g.en('No tap','Sin toque')):ms(at);
  const desc=center?g.en('Jump to the crossing','Ir al centro'):
    g.en('Inspect tap ','Ver toque ')+side+' · '+caption;
  const selected=c.pin===id;
  const hot=!empty&&g.bind(id,desc,x,y,w,h);
  const color2=empty?ice:color,col=hot||selected?dark:color2;
  g.box(x,y,w,h,hot||selected?color:empty?'#0b1c33':'#071d3bf5',0,11);
  const miss=!empty&&!center&&pilot.pts<=0;
  if(!empty)g.box(x,y,w,5,miss?peach:color);
  const sm=g.portrait;
  if(sm){
    g.txt(side,x+w/2,y+h*.292,38,col,'big','center',w-12);
    g.txt(caption,x+w/2,y+h*.714,25,hot||selected?dark:white,center||empty?'text':'mono','center',w-16);
  }else{
    g.txt(side,x+36,y+h*.50,45,col,'big','center',44);
    g.txt(caption,x+65,y+h*.534,25,hot||selected?dark:white,center||empty?'text':'mono','left',w-85);
  }
}

// A second scale under the scene shows temporal distance, not screen
// distance. The centre line stays fixed when both taps are off to one side.
function strip(g,c,x,y,w){
  const extent=Math.max(-c.from,c.to);
  const pos=n=>x+w*.5*(1+n/extent),h=g.portrait?22:18;
  const {row,leg}=c;
  g.box(x,y-h/2-3,w,h+6,'#041326ef');
  if(!row.trap){
    g.box(pos(-leg.w),y-h/2,pos(leg.w)-pos(-leg.w),h,'#315c84');
    g.box(pos(-rules.perfect),y-h/2,pos(rules.perfect)-pos(-rules.perfect),h,'#217163');
  }
  const zero=pos(0),head=pos(c.at);
  g.path([zero,y-h,zero,y+h],null,mint,2.8);
  for(const [pin,color,dir] of [['pinA',gold,-1],['pinL',blue,1]]){
    if(c.pins[pin]===null)continue;
    const cx=pos(c.pins[pin]);
    g.circle(cx,y+dir*(h/2+1),8,color,dark,2.7);
  }
  g.path([head,y-h-4,head,y+h+4],null,dark,6);
  g.path([head,y-h-4,head,y+h+4],null,white,2.7);
}

export function flightReview(g,v){
  const c=v.camera,{row,leg}=c,{w,h,portrait:sm}=g,mid=w/2;
  const margin=sm?31:Math.max(59,(w-1390)/2),span=w-2*margin;
  const color=row.flag===1?gold:row.flag===-1?blue:white;
  const height=sm?305:223;
  g.box(0,0,w,height,g.gradient(0,0,0,height,[[0,'#02142df9'],[.55,'#03152de1'],[1,'rgba(3,24,50,0)']]));
  const footer=h-(sm?295:193);
  g.box(0,footer,w,h-footer,g.gradient(0,footer,0,h,[[0,'rgba(4,19,43,0)'],[sm ? .115 : .32,'#041833ee'],[1,'#04152eff']]));
  g.marker(v,cameraScene(c,v.quiet).frame);
  pin(g,c,'A');pin(g,c,'L');

  const navY=sm?24:25,navH=sm?78:64;
  g.key('verdict',g.en('Back to the result','Volver al resultado'),margin,navY,sm?83:203,navH,'close',
    sm?'':g.en('Result','Resultado'));
  for(const [id,n] of [['prev',2],['next',1]]){
    const width=sm?76:82;
    g.key(id,id==='next'?g.en('Next pass','Siguiente cruce'):g.en('Previous pass','Cruce anterior'),
      w-margin-n*(width+12)+12,navY,width,navH,id);
  }
  const title=g.en('REPLAY','REPETICIÓN')+'   '+pad(c.index+1)+' / 12';
  const tx=sm?margin+106:mid;
  g.txt(title,tx,navY+navH*.48,sm?37:42,white,'big',sm?'left':'center',sm?span-292:span-469);
  const stamp=ms(c.at);
  const visible=c.at>=-leg.speed&&Math.abs(track(leg,c.at).x)<=1;
  const hint=v.left<=4900?(g.en('Reset in ','Reinicio en ')+Math.ceil(v.left/1000)+' s'):!visible?g.en('Before entry','Antes de entrar'):row.trap?
    g.en('Skip the X','Evita la X'):row.veil?g.en('Cloud lifted','Sin la nube'):g.en('Time from center','Desde el centro');
  const ruling=flagLine(row.flag,g.es)+'   /   '+why(row,g.es);
  if(sm){
    g.txt(stamp,mid,147,45,white,'mono','center',span*.51);
    g.txt(hint,mid,196,26,ice,'text','center',span);
    g.txt(ruling,mid,h-247,30,color,'text','center',span-30);
  }else{
    g.txt(stamp,mid,126,42,white,'mono','center',375);
    g.txt(hint,margin,128,25,ice,'text','left',span*.315);
    g.txt(ruling,w-margin,128,25,color,'text','right',span*.335);
  }
  const y=h-(sm?143:105),bh=sm?110:78;
  const gap=sm?10:16,bw=(span-3*gap)/4;
  strip(g,c,margin+12,y-(sm?43:38),span-24);
  for(const [i,id] of ['pinA','pinZero','pinL'].entries()){
    tile(g,c,id,margin+i*(bw+gap),y,bw,bh);
  }
  const atEnd=c.at>=c.to,icon=c.playing?'pause':atEnd?'again':'play';
  const caption=c.playing?g.en('Pause','Pausa'):atEnd?g.en('Replay','Repetir'):g.en('Play','Ver');
  const rate='1/'+SLOWDOWN+'×';
  const rx=w-margin-bw;
  if(sm){
    const over=g.bind('roll',caption+' · '+rate,rx,y,bw,bh);
    g.box(rx,y,bw,bh,over?'#fff198':gold,9,8);
    g.icon(icon,rx+bw/2,y+bh*.312,36,dark,3.1);
    g.txt(rate,rx+bw/2,y+bh*.734,26,dark,'mono','center',bw-25);
  }else{
    g.key('roll',caption+' · '+rate,rx,y,bw,bh,icon,caption+'  '+rate,true);
  }
}
