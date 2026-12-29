import {bound,ease,swing,pad,verdict,nameFor,rules,leadGap} from './race.mjs';
import {flightReview} from './photo.mjs';
import {invite,pair,playPair,resultPair,wallPair} from './split.mjs';
import {track,approach} from './sky.mjs';
const paper='#f3faff', gold='#ffcf35', deep='#071c33', ink='#03152c', ice='#8bdfff', pale='#cce5f6', mint='#55f4d8', red='#ff765d';
const TAU=Math.PI*2;
const nibs={
  play:'M5 2 L21 12 5 22 Z',
  speaker:'M2 9H6L11.5 4V20L6 15H2Z M15 8Q19 12 15 16 M18 5Q25 12 18 19',
  moon:'M21 15A9.5 9.5 0 0 1 9 3A9.5 9.5 0 1 0 21 15Z M17 4V10 M14 7H20',
  sun:'M17 12A5 5 0 1 1 7 12A5 5 0 0 1 17 12Z M12 1V4 M12 20V23 M1 12H4 M20 12H23 M4 4L6 6 M18 18L20 20 M4 20L6 18 M18 6L20 4',
  silent:'M2 9H6L11.5 4V20L6 15H2Z M16 9L22 15 M16 15L22 9',
  pause:'M8 5V19 M16 5V19',
  screen:'M3 9V4H9 M15 4H21V9 M21 15V20H15 M9 20H3V15',
  compact:'M9 4V9H3 M21 9H15V4 M15 20V15H21 M3 15H9V20',
  board:'M2 4H22V17H2Z M12 17V21 M7 21H17 M7 13V11 M12 13V7 M17 13V9',
  help:'M8 8C8 3 17 3 17 8S12 11 12 15 M12 19V19.4 M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12',
  close:'M5 5L19 19M5 19L19 5',
  arrow:'M3 12H21M13 4L21 12L13 20',
  again:'M4 11A8 8 0 1 1 6.6 18 M4 4V11H11',
  award:'M6 3H18L17 10Q16 15 12 15Q8 15 7 10Z M18 5H22Q22 12 17 12 M6 5H2Q2 12 7 12 M12 15V21M8 21H16',
  prev:'M16 4L8 12L16 20',
  next:'M8 4L16 12L8 20',
  clock:'M12 7V12L15 14M22 12A10 10 0 1 0 2 12A10 10 0 1 0 22 12',
  tick:'M4 12L10 18L20 6',
  replay:'M4 9A9 9 0 1 1 4 16 M4 3V9H10 M10 9L15 12L10 15Z',
  move:'M4 8H12V20H2V8H4 M11 4H22V15H16M15 10L22 4M16 4H22V10',
  download:'M12 3V16L7 11M12 16L17 11M3 16V21H21V16'
};
const icons=Object.fromEntries(Object.entries(nibs).map(([k,d])=>[k,new Path2D(d)]));
const fScore=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const messages={
  clean:['DEAD CENTER','AL CENTRO'],great:['SHARP','PRECISO'],catch:['CAUGHT','ATRAPADO'],early:['TOO EARLY','MUY PRONTO'],
  late:['TOO LATE','MUY TARDE'],pass:['MISSED','SE ESCAPÓ'],trap:['DECOY','SEÑUELO'],safe:['LET THROUGH','BIEN VISTO']
};
const stamp=(day,lang)=>{
  const date=new Date(Math.floor(day/10000),Math.floor(day/100)%100-1,day%100);
  return date.toLocaleDateString(lang==='es'?'es-CO':'en-GB',{day:'numeric',month:'short'}).replace('.','').toUpperCase();
};

export class Ink{
  constructor(canvas){
    this.canvas=canvas;this.c=canvas.getContext('2d');this.buttons=[];
    this.book=new Map();
  }
  resize(w,h,pr){
    const max=Math.sqrt(3900000/(w*h));
    const d=Math.min(pr,2.5,max);
    this.portrait=w/h<1.09;
    this.scale=this.portrait?Math.min(w/715,h/980):Math.min(w/1440,h/810);
    this.w=w/this.scale;this.h=h/this.scale;this.d=d*this.scale;
    this.canvas.width=w*d;this.canvas.height=h*d;
    this.c.setTransform(this.d,0,0,this.d,0,0);this.book.clear();
  }
  txt(str,x,y,size,color=paper,style='text',align='left',max=Infinity,tracking=0){
    const c=this.c;
    if(this.enlarge)size=Math.max(size,this.enlarge);
    c.font=style==='big'?'900 '+size+'px Race':style==='mono'?'600 '+size+'px Code':(style==='book'?500:700)+' '+size+'px Signal';
    c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';
    if(tracking)c.letterSpacing=tracking+'px';
    if(max===Infinity)c.fillText(str,x,y);else c.fillText(str,x,y,max);
    if(tracking)c.letterSpacing='0px';
  }
  instruction(detail,x,y,width){
    const c=this.c,size=27;
    c.font='500 '+size+'px Signal';
    if(c.measureText(detail).width<=width){
      this.txt(detail,x,y,size,pale,'book','left',width);return;
    }
    const words=detail.split(' ');
    let best=1,span=Infinity;
    for(let i=1;i<words.length;i++){
      const widest=Math.max(c.measureText(words.slice(0,i).join(' ')).width,c.measureText(words.slice(i).join(' ')).width);
      if(widest<span){best=i;span=widest}
    }
    this.txt(words.slice(0,best).join(' '),x,y,size,pale,'book','left',width);
    this.txt(words.slice(best).join(' '),x,y+33,size,pale,'book','left',width);
  }
  path(coords,fill,stroke=null,line=1){
    const c=this.c;c.beginPath();c.moveTo(coords[0],coords[1]);
    for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}
  }
  box(x,y,w,h,bg,skew=0,cut=0){
    this.path([x+skew,y,x+w,y,x+w-skew,y+h-cut,x+w-skew-cut,y+h,x,y+h,x+skew,y],bg);
  }
  circle(x,y,r,fill,line=null,width=1){
    if(r<=0)return;
    const c=this.c;c.beginPath();c.arc(x,y,r,0,TAU);
    if(fill){c.fillStyle=fill;c.fill()}
    if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke()}
  }
  gradient(x,y,toX,toY,colors){
    const g=this.c.createLinearGradient(x,y,toX,toY);
    for(const [stop,color] of colors)g.addColorStop(stop,color);return g;
  }
  icon(name,x,y,r,col,width=2.1){
    const c=this.c;if(!icons[name])return;
    c.save();c.translate(x-r/2,y-r/2);c.scale(r/24,r/24);c.lineWidth=width;
    c.lineJoin='round';c.lineCap='round';c.strokeStyle=col;c.fillStyle=col;
    if(name==='play')c.fill(icons[name]);else c.stroke(icons[name]);
    c.restore();
  }
  brand(x,y,k=1,light=gold){
    const c=this.c;
    c.save();c.translate(x,y);c.scale(k,k);
    this.path([0,9,37,26,79,0,62,29,37,41],light);
    this.path([14,33,36,44,61,32,37,65],light);
    this.path([25,6,50,7,37,19],paper);c.restore();
  }
  diamond(x,y,r,trap=false,outline=deep){
    const c=this.c;
    if(!trap){
      this.path([x,y-r,x+r,y,x,y+r,x-r,y,x,y-r],gold,outline,r*.15);
      this.circle(x,y,r*.26,deep);
    }else{
      c.save();c.lineCap='square';
      for(const [width,col] of [[.72,deep],[.42,red]]){
        this.path([x-r*.68,y-r*.68,x+r*.68,y+r*.68],null,col,r*width);
        this.path([x-r*.68,y+r*.68,x+r*.68,y-r*.68],null,col,r*width);
      }
      c.restore();
    }
  }
  en(a,b){return this.es?b:a}
  bind(id,label,x,y,w,h){
    this.buttons.push({id,label,left:x*this.scale,top:y*this.scale,w:w*this.scale,h:h*this.scale});
    return this.view.hot===id;
  }
  key(id,label,x,y,width,height,shape,copy='',solid=false){
    const over=this.bind(id,label,x,y,width,height);
    const col=solid?deep:over?gold:paper;
    this.box(x,y,width,height,solid?over?'#ffe788':gold:over?'#092c4a':'rgba(4,21,45,.79)',height*.131,4);
    if(shape)this.icon(shape,x+(copy?height*.55:width*.52),y+height*.5,height*.45,col,shape==='pause'?3.7:2);
    if(copy)this.txt(copy,x+width*.50+(shape?height*.24:0),y+height*.51,height*.33,col,'text','center',width-(shape?1.35:.4)*height);
  }
  top(view,race=false){
    const es=this.es,small=this.portrait;
    const y=small?28:32,h=small?74:this.scale<.58?69:54;
    let x=this.w-(small?28:44);
    const item=(id,label,icon,copy='',wid=h*1.22)=>{
      x-=wid;this.key(id,label,x,y,wid,h,icon,copy);x-=9;
    };
    if(race){item('pause',this.en('Pause','Pausar'),'pause');}
    else if(view.fullAllowed)item('full',this.en('Fullscreen','Pantalla completa'),view.full?'compact':'screen');
    item('audio',view.muted?this.en('Enable sound','Activar audio'):this.en('Mute sound','Silenciar'),view.muted?'silent':'speaker');
    if(!race){
      item('lang',es?'English':'Español',null,es?'EN':'ES');
      if(view.canCycle)item('light',view.night?this.en('Day circuit (N)','Circuito diurno (N)'):this.en('Night circuit · no WebGL (N)','Circuito nocturno sin WebGL (N)'),view.night?'sun':'moon');
      item('wall',this.en('Open spectator wall','Abrir marcador de público'),'board',small?'':this.en('Live board','Marcador'),small?h*1.2:this.scale<.57?217:173);
      if(view.connected)this.circle(x+20,y+9,6,mint,ink,2);
    }
  }
  cta(id,label,x,y,w,h,showKey=false){
    const hot=this.bind(id,label,x,y,w,h);
    const off=hot?4:0;
    const bg=hot?'#ffe581':gold;
    const c=this.c;c.save();c.translate(0,-off);
    this.box(x,y+7,w,h,'#be6508',h*.20,8);
    this.box(x,y,w,h,bg,h*.20,8);
    this.path([x+h*.20,y+1,x+w-2,y+1],null,'#fff1a9',3);
    this.icon('play',x+h*.59,y+h*.51,h*.383,deep);
    this.txt(label,x+h*.93,y+h*.49,h*.47,deep,'big','left',w-h*(showKey?2.51:1.35));
    if(showKey){
      const key=this.en('SPACE','ESPACIO'), q=w-h*1.49;
      this.box(x+q,y+h*.306,h*1.137,h*.405,'rgba(7,28,51,.13)',5);
      this.txt(key,x+q+.569*h,y+h*.508,h*.186,deep,'mono','center',h*.997);
    }
    c.restore();
  }
  mini(id,label,icon,x,y,w,h=55){
    const over=this.bind(id,label,x,y,w,h);
    const col=over?gold:paper;
    this.icon(icon,x+.35*h,y+.5*h,.463*h,col);
    this.txt(label,x+.736*h,y+.5*h,h*.358,col,'text','left',w-.9*h);
    if(over)this.box(x+.74*h,y+h*.807,w-.93*h,2.5,gold);
  }
  markTitle(x,y,scale){
    const c=this.c;
    c.save();c.translate(x,y);c.scale(scale,scale);
    this.txt('SKY',1,-23,146,paper,'big','left',234,-2);
    for(let i=0;i<3;i++)this.box(236+i*44,-65,42,34,i===2?gold:'#effaff',10);
    this.txt('CLASP',-2,105,181,gold,'big','left',479,-5);
    c.restore();
  }
  base(){
    const w=this.w,h=this.h;
    const g=this.gradient(0,0,0,h,[[0,'rgba(1,16,42,.45)'],[.19,'rgba(1,29,61,0)'],[.65,'rgba(1,27,59,0)'],[1,'rgba(2,14,32,.80)']]);
    this.box(0,0,w,h,g);
  }
  home(view){
    const w=this.w,h=this.h,small=this.portrait,c=this.c;
    const x=small?39:Math.max(69,w*.062),b=view.board,lead=b.rows[0];
    const el=view.quiet?1700:view.inMode;
    this.base();
    const side=small?this.gradient(0,h*.27,0,h*.895,[[0,'rgba(4,21,43,0)'],[.38,'rgba(3,25,54,.55)'],[.69,'rgba(1,18,41,.92)'],[1,'rgba(0,15,36,.99)']]):
      this.gradient(0,h*.28,w*.59,h*.36,[[0,'rgba(2,18,43,.96)'],[.45,'rgba(3,25,54,.86)'],[.74,'rgba(2,30,60,.55)'],[1,'rgba(2,29,58,0)']]);
    this.box(0,0,w,h,side);
    const local=this.en('DAILY RACE','CARRERA DEL DÍA');
    if(small){this.brand(33,36,.78)}
    else {
      this.brand(47,36,.68);
      this.txt('KESTREL BASIN',117,57,17,paper,'mono','left',212,1.4);
      this.box(342,46,1.4,21,'rgba(193,228,246,.5)');
      this.txt(stamp(b.day,view.lang),366,57,16,pale,'mono');
    }
    this.top(view);
    let a=small?h*.502:h*.287;
    const k=small?Math.min(1.25,(h-490)/606):Math.min(h/795,w/1540,1.4);
    const wide=small?w-2*x:Math.min(477*k,w*.362);
    const ty=small?a+139*k:a+199*k;
    c.save();c.translate(-34*(1-swing(el/550)),0);c.globalAlpha=.5+.5*swing(el/430);
    if(small){
      this.txt('SKY',x-4,a,124*k,paper,'big','left',193*k,-4);
      this.txt('CLASP',x+194*k,a,124*k,gold,'big','left',w-2*x-194*k,-4);
    }else this.markTitle(x,a,k);
    c.restore();
    const row=small?57:42*k;
    const first=small?ty-30*k:ty;
    const fs=small?32:Math.max(25,22*k);
    this.diamond(x+fs*.56,first,fs*.65,false,'#071932');
    this.txt(this.en('Tap as the diamond crosses the ring.','Pulsa cuando el rombo cruce el aro.'),x+fs*1.82,first,fs,paper,'text','left',wide-fs*1.94);
    this.diamond(x+fs*.56,first+row,fs*.64,true);
    this.txt(this.en('Let the decoys pass.','Deja pasar las equis.'),x+fs*1.82,first+row,fs,paper,'text','left',wide-fs*1.93);
    const playY=small?first+row+49:first+row+56*k;
    const bh=small?108:92*k;
    const split=wide*.647;
    this.cta('race','SOLO',x,playY,split,bh,!small&&this.scale>.61);
    invite(this,x+split+9,playY,wide-split-9,bh);
    const sh=small?75:Math.max(66,59*k);
    this.mini('practice',this.en('Practice','Practicar'),'clock',x+4,playY+bh+17,wide*.47,sh);
    this.mini('help',this.en('How to play','Cómo jugar'),'help',x+wide*.50,playY+bh+17,wide*.5,sh);
    const boardX=small?x:w-427, boardY=small?h-97:h-99;
    if(!small||boardY>playY+bh+sh+43){
      if(!small)this.box(boardX-30,boardY-3,w-boardX+45,76,'rgba(3,20,45,.76)',15);
      this.icon(lead?'award':'clock',boardX+11,boardY+31,small?49:40,gold,1.9);
      const caption=lead?this.en('TODAY’S LEADER','LÍDER DEL DÍA'):this.en('RACE FORMAT','FORMATO');
      this.txt(small&&!lead?local+'   /   '+stamp(b.day,view.lang):caption,boardX+52,boardY+15,small?19:13,ice,'mono','left',w-boardX-64,1.7);
      this.txt(lead?nameFor(lead.id,b.day)+'    '+fScore(lead.score):this.en('12 passes   /   30 seconds','12 cruces   /   30 segundos'),boardX+52,boardY+47,small?29:22,paper,'text','left',w-boardX-65);
    }
    if(!small){
      const state=view.temporary?this.en('Scores in memory','Resultados temporales'):view.offline?this.en('Ready offline','Disponible sin conexión'):this.en('Local leaderboard','Marcador local');
      this.circle(58,h-39,4,view.temporary?gold:mint);this.txt(state,73,h-40,15,pale,'text');
    }
  }

  lapBar(view,f){
    const w=this.w,h=this.h,sm=this.portrait,c=this.c;
    const {plan}=view;
    const gy=sm?148:52;
    const p=plan.legs, slots=sm?42:35;
    const bx=w*.5-slots*p.length*.5;
    this.txt(view.playback?this.en('REPLAY','REPETICIÓN'):view.practice?this.en('PRACTICE','PRÁCTICA'):this.en('SCORE','PUNTOS'),sm?34:56,sm?34:40,sm?21:15,ice,'mono','left',240,1.6);
    this.txt(fScore(f.score),sm?31:53,sm?85:89,sm?74:67,paper,'big','left',sm?235:250);
    for(const l of p){
      const x=bx+l.i*slots;
      const on=l.i===f.i,done=l.i<f.i||(on&&f.known);
      let col=on?gold:'rgba(215,237,255,.34)';
      if(done){
        const o=plan.f.offset(l.i),pts=plan.f.points(l.i,o);
        col=pts>0?gold:l.trap&&pts===0?mint:red;
      }
      this.box(x,gy+(on?0:3),slots-4,on?13:7,col,3);
    }
    const ratio=(Math.min(plan.duration,Math.max(0,f.t))/plan.duration);
    this.box(0,0,w,4,'#061b37');this.box(0,0,w*ratio,4,gold);
    if(f.i>=0){
      const stage=!view.eligible&&!view.practice&&!view.playback?this.en('UNRANKED','SIN PUESTO'):
        f.l?.veil?this.en('CLOUD RUN','ENTRE NUBES'):this.en('PASS','CRUCE');
      const word=stage+'   '+pad(Math.min(12,1+f.i))+' / 12';
      this.txt(word,w/2,gy+40,sm?22:16,paper,'mono','center',380,1.3);
    }
    if(!view.playback)this.top(view,true);
    else this.key('back',this.en('Back','Volver'),w-(sm?125:106),30,sm?95:67,sm?76:52,'close');
    if(view.rival&&f.i>=0){
      const gap=leadGap(f,view.rival)??0;
      const x=sm?35:56,y=sm?225:151;
      const text=this.en('vs ','vs ')+view.rivalName;
      const rub=gap>0?'+'+fScore(gap):gap===0?'±0':'−'+fScore(-gap);
      this.box(x-12,y-18,sm?300:258,37,'rgba(3,21,46,.65)',5);
      this.txt(text,x,y,sm?19.5:15.4,paper,'mono','left',sm?178:162);
      this.txt(rub,x+(sm?267:224),y,sm?21:17,gap<0?'#ffad95':mint,'mono','right',77);
    }
    if(view.entry&&!sm){
      this.txt(view.entry,w-45,h-40,17,pale,'mono','right',310,1);
    }
  }
  marker(view,f){
    const c=this.c, w=this.w,h=this.h,sm=this.portrait,l=f.l;
    const center=w/2, cy=h/2,radius=center*l.w/l.speed;
    const m=track(l,f.dt),cx=center*(1+m.x),y=cy+center*m.y;
    const age=f.age;
    const color=l.trap?red:gold;
    const hit=f.known&&f.points>0;
    const pulse=view.quiet?0:.5+.5*Math.cos(f.t*.009);
    // The single gold hoop is the scoring edge. The stroke is thin at the
    // top/bottom, with weight near the two places the diamond crosses.
    c.save();
    c.translate(center,cy);
    c.rotate(Math.atan(l.dir*l.slope/58));
    const trackLen=w*.43;
    c.setLineDash([7,13]);
    this.path([-trackLen,0,-radius,0],null,'rgba(239,252,255,.5)',2);
    this.path([radius,0,trackLen,0],null,'rgba(239,252,255,.5)',2);
    c.setLineDash([]);
    const rcol=hit?mint:color;
    if(!l.trap){
      this.path([0,-radius*.68,0,-radius*.26],null,'rgba(0,20,42,.60)',3.5);
      this.path([0,radius*.26,0,radius*.68],null,'rgba(0,20,42,.60)',3.5);
      this.path([0,-radius*.69,0,-radius*.24],null,'#fbfdff',1.5);
      this.path([0,radius*.24,0,radius*.69],null,'#fbfdff',1.5);
    }
    this.circle(0,0,radius,l.trap?'rgba(244,73,37,.105)':hit?'rgba(48,239,215,.16)':'rgba(255,216,23,.104)',deep,7);
    this.circle(0,0,radius,null,rcol,3);
    for(const s of [-1,1]){
      this.path([s*(radius+11),-14,s*(radius-1),0,s*(radius+11),14],rcol);
    }
    if(hit&&age>=0&&age<540&&!view.quiet){
      const k=age/540;
      c.globalAlpha=(1-k)**2;
      this.circle(0,0,radius*(1+.94*swing(k)),null,mint,10*(1-k));
      for(let i=0;i<31;i++){
        const a=i*TAU/31+Math.sin(i*17.9)*.12;
        const dx=Math.cos(a),dy=Math.sin(a),d=radius*(.8+swing(k)*(.44+.61*(.5+.5*Math.sin(i*5.72))));
        this.path([dx*d,dy*d,dx*(d+10+13*Math.sin(i*7)),dy*(d+10+13*Math.sin(i*7))],null,i%2?paper:gold,3);
      }
    }
    c.restore();
    if(!f.known){
      const scale=sm?29:24;
      c.save();c.globalAlpha=1-f.hidden;
      this.circle(cx,y,scale+6,'rgba(1,18,41,.9)',paper,2);
      this.diamond(cx,y,scale,l.trap);
      c.restore();
      // An incoming mark on the rail tells a first-time player where to look.
      if(!view.camera&&f.p<-.68) {
        const fade=ease((-f.p-.68)/.19);
        c.save();c.globalAlpha=fade;
        this.icon(l.dir>0?'next':'prev',center-l.dir*w*.433,cy+center*track(l,-.87*l.speed).y+60,41,color,3.5);c.restore();
      }
    }else if(f.pressed) {
      const at=track(l,f.offset),x=center*(1+at.x),yy=cy+center*at.y;
      const col=hit?mint:red;
      this.circle(x,yy,17,deep,col,3);
      this.icon(hit?'tick':'close',x,yy,24,col,3);
      if(Math.abs(x-center)>23){
        this.path([x,yy+22,x,cy+radius*.54,center,cy+radius*.54],null,deep,5);
        this.path([x,yy+22,x,cy+radius*.54,center,cy+radius*.54],null,col,2);
      }
    }
  }
  race(view){
    const w=this.w,h=this.h,c=this.c,sm=this.portrait;
    const f=view.frame;
    this.base();
    this.box(0,0,w,sm?300:202,this.gradient(0,0,0,sm?300:202,[[0,'rgba(0,18,46,.65)'],[1,'rgba(0,14,35,0)']]));
    this.lapBar(view,f);
    if(f.phase==='intro'){
      const part=Math.max(0,Math.floor(f.t/(view.plan.f.intro/3))), n=3-part;
      const phase=view.quiet?0:f.t%650/650;
      this.circle(w/2,h/2,sm?63:107,'rgba(4,22,47,.91)');
      this.txt(String(n),w/2,h/2,sm?99:140+12*(1-swing(phase*3)),gold,'big','center');
      const y=h*(sm?.69:.828);
      this.diamond(w*.5-120,y,21);
      this.txt(this.en('TAP','PULSA'),w*.5-87,y,27,paper,'text');
      this.diamond(w*.5+53,y,19,true);
      this.txt(this.en('SKIP','PASA'),w*.5+86,y,27,paper,'text');
      if(view.playback)this.txt(this.en('Recorded timing','Tiempos grabados'),w*.5,y+52,19,ice,'text','center');
      return;
    }
    if(f.phase!=='run')return;
    this.marker(view,f);
    const mid=w/2, line=sm?h*.743:Math.max(.823*h,h/2+w*.139+31);
    const down=sm?76:55;
    const label=sm?30:25;
    if(f.known){
      const ok=f.result==='safe'||f.points>0;
      const hue=ok?mint:red;
      const msg=messages[f.result][this.es?1:0];
      const value=f.points!==0?'  '+(f.points>0?'+':'−')+Math.abs(f.points):'';
      const k=view.quiet?1:swing((f.age+23)/152);
      c.save();c.translate(0,12*(1-k));
      this.box(mid-230,line-39,460,79,'rgba(1,19,39,.83)',15,9);
      this.txt(msg+value,mid,line-1,sm?60:53,hue,'big','center',393);
      c.restore();
      const typ=f.l.trap?(ok?this.en('Good read','Bien leído'):this.en('Skip every X','Deja pasar la X')):!f.pressed?this.en('One tap per diamond','Un toque por rombo'):
        f.offset===0?this.en('Exactly on time','Justo a tiempo'):
        Math.abs(f.offset)+this.en(' ms '+(f.offset<0?'early':'late'),f.offset<0?' ms antes':' ms después');
      this.txt(typ,mid,line+down+3,sm?24:20,paper,'mono','center',598);
    }else{
      const a=f.l.trap?this.en('LET IT PASS','DÉJALO PASAR'):f.l.veil?this.en('PREDICT THE CROSSING','ANTICIPA EL CRUCE'):this.en('TAP INSIDE THE RING','PULSA DENTRO DEL ARO');
      const more=f.l.trap?this.en('Decoy  /  −'+rules.penalty+' if tapped','Señuelo  /  −'+rules.penalty+' si pulsas'):f.l.veil?
        this.en('The jet fades before the ring','El avión se ocultará antes del aro'):
        this.en('One tap or spacebar','Un toque o barra espaciadora');
      this.box(mid-237,line-35,474,71,'rgba(2,19,42,.86)',15,10);
      this.diamond(mid-193,line,19,f.l.trap);
      this.txt(a,mid+17,line,sm?43:39,f.l.trap?'#ff997c':gold,'big','center',339);
      this.txt(more,mid,line+down,sm?label-5:19,paper,'text','center',624);
    }
    if(view.playback&&view.rival){
      const off=view.rival.f.offset(f.i);
      if(off!==view.rival.f.empty&&f.dt>=off){
        const at=track(f.l,off), x=mid*(1+at.x), y=h/2+mid*at.y;
        this.path([x-8,y-51,x+8,y-51,x,y-35],ice,deep,2);
      }
    }
  }

  strip(info,x,y,w,h,selected=-1){
    const sm=this.portrait;
    const sector=w/info.rows.length, mid=y+h*.48;
    this.box(x,y,w,h,'rgba(0,14,34,.55)');
    this.path([x,mid,x+w,mid],null,'#6594b0',1.3);
    for(const row of info.rows){
      const j=row.i,u=x+(j+.5)*sector;
      const good=row.pts>0||row.res==='safe';
      const col=good?row.trap?mint:gold:red;
      const py=mid+(row.tap?bound(row.offset/200,-1,1):0)*h*.335;
      if(j===selected)this.box(x+sector*j,y,sector,h,'rgba(139,223,255,.18)');
      if(row.trap)this.icon(good?'tick':'close',u,mid,sm?25:20,col,2.7);
      else if(row.tap){
        this.path([u,mid,u,py],null,col,2.9);this.circle(u,py,sm?6.4:5.5,col);
      }else this.icon('close',u,mid,sm?24:17,red,2.9);
      if(!row.trap&&row.rival!==null&&row.rival>-9999){
        const ty=mid+bound(row.rival/200,-1,1)*h*.335;
        this.path([u-6,ty-7,u+6,ty-7,u,ty+5,u-6,ty-7],ice,'#092342',1.2);
      }
      this.txt(String(j+1),u,y+h+(sm?17:13),sm?17:13,j===selected?gold:pale,'mono','center');
    }
  }
  result(view){
    const {info,receipt,rival,rivalName,playback,practice}=view;
    if(!info)return;
    const w=this.w,h=this.h,sm=this.portrait;
    this.base();
    const x=sm?38:Math.max(70,w*.063),y=sm?44:47;
    const right=sm?w:x+Math.min(w*.556,798);
    this.box(0,0,right+53,h,this.gradient(0,0,right+53,h*.12,
      [[0,'#03162e'],[.68,'rgba(3,23,49,.974)'],[1,'rgba(2,26,52,.86)']]),0,sm?0:128);
    const k=sm?bound(h/1255,.83,1.24):bound(h/841,.953,1.45);
    const wide=sm?w-2*x:right-x-69;
    const title=receipt?receipt.name:practice?this.en('PRACTICE','PRÁCTICA'):this.en('UNRANKED','SIN PUESTO');
    this.brand(x,y,.669);
    this.txt(title,x+72,y+21,sm?27:22,paper,'mono','left',wide*.58);
    const tag=receipt?.rank===1?this.en('LEADER','LÍDER'):receipt?receipt.rank?'#'+pad(receipt.rank):this.en('FINISHED','FINAL'):this.en('FREE RUN','VUELO LIBRE');
    const lb=sm?181:159;
    this.box(x+wide-lb,y-4,lb,51,receipt?.rank===1?gold:'#173957',11);
    this.txt(tag,x+wide-lb/2,y+20,sm?26:22,receipt?.rank===1?ink:paper,'big','center',lb-39,1.1);
    const scoreY=y+(sm?169:146)*k;
    // Both screens show the final total from the first result frame.
    const beat=view.quiet?1:bound(view.inMode/440);
    const accent=1-.15*(1-swing(beat*1.8))+.046*Math.sin(Math.PI*beat)**2;
    this.txt(fScore(info.score),x-3,scoreY,(sm?171:157)*k*accent,gold,'big','left',wide*.64);
    this.txt(this.en('OUT OF 9,000','DE 9.000'),x+wide,scoreY+20,sm?20:17,pale,'mono','right',wide*.31);
    let row=scoreY+(sm?134:110)*k;
    this.box(x,row-36,wide,1,'rgba(178,221,248,.33)');
    const facts=[[info.hits+'/9',this.en('Caught','Aciertos')],[info.avoids+'/3',this.en('X skipped','X evitadas')],[info.bias===null?'—':(info.bias>0?'+':'')+info.bias+' ms',this.en('Median tap','Mediana')]];
    for(let j=0;j<facts.length;j++){
      const fx=x+j*wide/3;
      this.txt(facts[j][0],fx,row+3,(sm?53:47)*k,paper,'big','left',wide/3-20);
      this.txt(facts[j][1],fx,row+(sm?51:42)*k,sm?24:19,pale,'text','left',wide/3-13);
    }
    row+=(sm?115:97)*k;
    const mark=view.review??info.swingRow.i;
    this.txt(this.en('EARLY','ANTES'),x,row+1,sm?18:13,pale,'mono');
    if(rival)this.txt('▼  '+rivalName,x+wide,row+1,sm?19:14,ice,'mono','right',wide/2);
    const chartH=(sm?156:94)*k;
    this.strip(info,x,row+22,wide,chartH,mark);
    let below=row+22+chartH+54*k;
    this.txt(this.en('LATE','DESPUÉS'),x,below-5,sm?18:13,pale,'mono');
    const leg=info.rows[mark];
    let tip='',detail='';
    if(info.presses===0){tip=this.en('No inputs recorded','No hubo pulsaciones');detail=this.en('Tap once inside the ring. Try practice for a slower run.','Pulsa dentro del aro. La práctica es más lenta.');}
    else if(leg.res==='trap'){
      tip=this.en('Hold back on the X','Espera ante la X');
      detail=this.en('Letting this decoy through saves '+rules.penalty+' points.','Dejar pasar este señuelo ahorra '+rules.penalty+' puntos.');
    }else if(leg.res==='safe'){
      tip=this.en('Clean read','Buena lectura');
      detail=this.en('You let a decoy go. No penalty.','Dejaste pasar el señuelo. Sin penalización.');
    }else if(!leg.tap){
      tip=this.en('A diamond slipped away','Se escapó un rombo');
      detail=leg.veil?this.en('Keep counting its speed once the cloud rolls in.','Mantén el ritmo cuando aparezca la nube.'):this.en('Catch it anywhere inside the ring.','Pulsa en cualquier punto dentro del aro.');
    }else{
      tip=leg.pts===1000?this.en('Dead center','Al centro'):(Math.abs(leg.offset)+this.en(leg.offset<0?' ms early':' ms late',leg.offset<0?' ms antes':' ms después'));
      detail=leg.pts===1000?this.en('Within the '+rules.perfect+' ms center window.','Dentro del margen de '+rules.perfect+' ms.'):leg.offset<0?this.en('Let the jet fly a little farther.','Deja que avance un poco más.'):this.en('Start the tap a little sooner.','Anticipa un poco la pulsación.');
    }
    if(rival&&leg.rival!==null){
      const tag=leg.rival===view.plan.f.empty?this.en('skipped','pasó'):leg.rival+' ms';
      detail=rivalName+'  '+tag+'    /    '+this.en('You ','Tú ')+(leg.tap?leg.offset+' ms':this.en('skipped','pasaste'));
    }
    const blockY=below+(sm?51:32)*k;
    this.txt(this.en('Pass ','Cruce ')+pad(mark+1)+'   /   '+tip,x,blockY,sm?32:27,paper,'text','left',wide-(sm?151:121));
    this.txt(detail,x,blockY+(sm?47:35)*k,sm?24:19,ice,'book','left',wide-14);
    this.key('prev',this.en('Previous pass','Cruce anterior'),x+wide-(sm?136:113),blockY-(sm?34:24),sm?67:53,sm?62:48,'prev');
    this.key('next',this.en('Next pass','Cruce siguiente'),x+wide-(sm?67:55),blockY-(sm?34:24),sm?67:53,sm?62:48,'next');
    const bottom=h-(sm?173:137)*k;
    const actionW=wide*(sm?.566:.578);
    this.cta('home',this.en('NEXT PILOT','SIGUIENTE'),x,bottom,actionW,(sm?95:77)*k,false);
    this.key('again',this.en('Replay run','Ver repetición'),x+actionW+14,bottom,wide-actionW-14,(sm?95:77)*k,'replay',this.en('Replay','Ver vuelo'));
    this.txt(this.en('Resets in ','Reinicio en ')+Math.max(0,Math.ceil(view.left/1000))+' s',x,h-28,sm?22:15,pale,'mono');
    if(view.temporary)this.txt(this.en('In memory only','Solo en memoria'),x+wide,h-28,sm?22:16,gold,'text','right',wide*.44);
    const freeTop=blockY+47*k+33;
    if(!sm||bottom-freeTop>=120){
      const dx=sm?x+14:right+89,dw=sm?wide-28:w-dx-54;
      const dy=sm?(bottom+freeTop)*.5-39:h*.657;
      if(sm){
        this.box(x,dy-24,wide,126,'rgba(1,18,41,.83)',13,11);
        this.box(x+6,dy-15,5,100,ice,0);
      }else{
        this.box(dx-23,dy-33,dw+43,174,'rgba(1,18,41,.83)',17,15);
        this.txt(rival?this.en('LEAD TRACE','DUELO'):this.en('FLIGHT NOTE','NOTA DE VUELO'),dx+8,dy+1,16,ice,'mono','left',dw-15,1.5);
      }
      let top=receipt?.id>1?this.en('Earlier time unavailable','Sin registro anterior'):this.en('No rival yet','Todavía sin rival');
      let sub=this.en('Your run sets a target for the next pilot.','Tu vuelo marca el reto para el siguiente.');
      if(!receipt){
        top=practice?this.en('Clear skies','Cielo despejado'):this.en('No score saved','Sin guardar');
        sub=practice?this.en('Practice stays off the board.','La práctica queda fuera del marcador.'):this.en('Return to race for a place on the board.','Vuelve a competir por un puesto.');
      } else if(rival){
        top=info.overtook===null?this.en('Tied on points','Empate en puntos'):
          (info.rows.at(-1).gap>0?rivalName:this.en('You','Tú'))+this.en(' led from #',' al frente desde #')+pad(info.overtook+1);
        sub=info.swingLoss>0?this.en('Largest loss: ','Mayor diferencia de ')+info.swingLoss+this.en(' points on pass ',' puntos en el cruce ')+pad(info.swingRow.i+1)+'.':this.en('You matched or beat them on every pass.','Igualaste o superaste cada cruce del rival.');
      }
      this.txt(top,dx+8,dy+(sm?15:50),sm?42:41,gold,'big','left',dw-15);
      this.txt(sub,dx+8,dy+(sm?65:99),sm?24:18,paper,'text','left',dw-15);
    }
  }
  curtain(view){
    const w=this.w,h=this.h,s=this.portrait;
    const pause=view.mode==='pause';
    this.box(0,0,w,h,'rgba(1,18,39,.84)');
    const a=s?w-72:938,b=s?Math.min(h-71,1050):Math.min(h-63,715);
    const x=(w-a)*.5,y=(h-b)*.5;
    this.box(x,y,a,b,'#071d36',0,39);
    this.box(x,y,a,5,gold);
    this.txt(pause?this.en('PAUSED','EN PAUSA'):this.en('FLIGHT SCHOOL','ESCUELA DE VUELO'),x+40,y+75,s?61:69,gold,'big','left',a-(pause?128:s?232:351));
    this.key(pause?'unpause':'back',this.en('Close','Cerrar'),x+a-93,y+32,68,62,'close');
    if(!pause)this.key('desk',this.en('Save replays','Guardar vídeos'),x+a-(s?184:292),y+32,s?79:190,62,'download',s?'':this.en('Replays','Vídeos'));
    const rows=pause&&view.duel?[
      [this.en('Both pilots are on hold.','Ambos pilotos en pausa.'),this.en('A on the left, L on the right. Your flags are safe.','A a la izquierda y L a la derecha. Conservan sus banderas.')],
      [this.en('Leaving the booth?','¿Se van del puesto?'),this.en('A reset clears both sides. Duels never change the daily board.','Reiniciar borra el duelo. Ningún duelo cambia la clasificación diaria.')]
    ]:pause?[
      [this.en('Your turn is on hold.','Tu turno está en pausa.'),this.en('A paused race finishes off the leaderboard.','Una carrera pausada queda fuera de la clasificación.')],
      [this.en('Need a new pilot?','¿Cambia el piloto?'),this.en('Return to the start to reset the booth.','Vuelve al inicio para reiniciar el puesto.')]
    ]:[
      [this.en('One press per pass','Una pulsación por cruce'),this.en('Tap anywhere or press Space when the gold diamond is inside the ring.','Toca o pulsa Espacio con el rombo dorado dentro del aro.')],
      [this.en('Closer is better','Apunta al centro'),this.en('Score '+rules.edge+'–'+fScore(rules.max)+'. Within '+rules.perfect+' ms of center earns the full '+fScore(rules.max)+'.','De '+rules.edge+' a '+rules.max.toLocaleString('es-CO')+' puntos. A '+rules.perfect+' ms del centro o menos ganas el máximo.')],
      [this.en('Ignore every X','Deja pasar cada X'),this.en('Three decoys cost '+rules.penalty+' points each if tapped.','Pulsar un señuelo cuesta '+rules.penalty+' puntos. Hay tres por vuelo.')],
      [this.en('Read the clouds','Lee las nubes'),this.en('The final four jets fade out. Follow their pace to predict the crossing.','Los últimos cuatro se ocultan. Sigue su ritmo y anticipa el cruce.')],
      [this.en('Slow practice','Práctica lenta'),this.en('A clear sky and more time to learn. Only uninterrupted races rank.','Cielo despejado. Solo se clasifican carreras sin pausa.')]
    ];
    const r=(b-277)/rows.length;
    rows.forEach(([label,detail],i)=>{
      const top=y+147+i*r;
      this.txt(pad(i+1),x+41,top,s?24:21,ice,'mono');
      this.txt(label,x+99,top,s?29:24,paper,'text','left',a-142);
      if(s)this.instruction(detail,x+41,top+42,a-82);
      else this.txt(detail,x+99,top+35,20,pale,'book','left',a-142);
    });
    const play=pause?this.en('RESUME','CONTINUAR'):this.en('RACE','COMPETIR');
    this.cta(pause?'resume':'race',play,x+38,y+b-109,a*.499,73);
    this.mini(pause?'home':'practice',pause?this.en('Start over','Reiniciar'):this.en('Practice','Practicar'),pause?'again':'clock',x+a*.604,y+b-107,a*.36,68);
  }

  wall(view){
    const w=this.w,h=this.h,sm=this.portrait;
    this.box(0,0,w,h,this.gradient(0,0,w,h,[[0,'rgba(2,14,36,.98)'],[.42,'rgba(6,31,62,.92)'],[1,'rgba(5,32,66,.69)']]));
    const board=view.board,live=view.broadcast;
    const x=sm?34:65,y=sm?39:47;
    this.brand(x,y,.841);
    this.txt('SKYCLASP',x+84,y+28,58,paper,'big','left',264);
    if(!sm){
      this.txt(this.en('KESTREL BASIN','KESTREL BASIN')+'   /   '+stamp(board.day,view.lang),x+341,y+31,18,ice,'mono','left',396,1.6);
    }
    const buttonH=sm?68:56;
    const back=w-(sm?243:336);
    this.key('lang',this.en('Español','English'),back,y,buttonH*1.24,buttonH,null,this.es?'EN':'ES');
    if(view.fullAllowed)this.key('full',this.en('Fullscreen','Pantalla completa'),back+buttonH*1.34,y,buttonH*1.24,buttonH,view.full?'compact':'screen');
    const bodyW=sm?w-2*x:w*.5, bodyY=sm?139:151;
    const bodyH=sm?Math.max(455,h*.46):h-bodyY-72;
    this.txt(this.en('TODAY’S TOP PILOTS','MEJORES DE HOY'),x,bodyY+22,sm?49:54,paper,'big','left',bodyW*.65);
    this.txt(board.seq+'   '+this.en(board.seq===1?'RUN':'RUNS',board.seq===1?'VUELO':'VUELOS'),x+bodyW-10,bodyY+26,sm?17:19,ice,'mono','right',bodyW*.3);
    const count=Math.min(8,Math.floor((bodyH-70)/53)),gap=Math.min(89,(bodyH-70)/Math.max(1,count));
    for(let i=0;i<count;i++){
      const item=board.rows[i],first=i===0&&item,active=!!item&&item.id===live?.receipt?.id;
      const z=bodyY+72+i*gap;
      this.box(x,z,bodyW,gap-6,first?gold:active?'#125378':'rgba(3,19,40,.69)',9);
      const hue=first?ink:paper;
      this.txt(pad(i+1),x+28,z+gap*.454,gap*.41,first?deep:ice,'big');
      if(item){
        this.txt(nameFor(item.id,board.day),x+91,z+gap*.452,gap*.51,hue,'big','left',bodyW*.54);
        this.txt(fScore(item.score),x+bodyW-32,z+gap*.452,gap*.481,hue,'mono','right',bodyW*.29);
      }else this.txt(this.en('Open spot','Puesto libre'),x+94,z+gap*.45,sm?22:19,'#8ba8c2','text');
    }
    const tx=sm?x:bodyW+x+65,ty=sm?bodyY+bodyH+18:bodyY+9,tw=w-tx-x,th=h-ty-46;
    this.box(tx-8,ty,tw+8,th,'rgba(2,21,42,.82)',0,36);
    if(!live){
      this.icon('award',tx+tw/2,ty+th*.28,Math.min(th*.245,123),gold,1.58);
      this.txt(this.en('STEP UP TO FLY','TU TURNO'),tx+tw/2,ty+th*.51,Math.min(66,th*.153),paper,'big','center',tw-50);
      this.txt(this.en('Start a race on the game screen.','Inicia una carrera en la pantalla de juego.'),tx+tw/2,ty+th*.70,sm?25:23,pale,'text','center',tw-43);
      this.txt(this.en('The live score will appear here.','Aquí verás el marcador en vivo.'),tx+tw/2,ty+th*.80,sm?23:21,ice,'book','center',tw-51);
    }else{
      const {frame,info,entry,mode,practice,playback}=live;
      const change=info&&live.eligible&&live.rival?info.overtook:null;
      const title=playback?this.en('REPLAY','REPETICIÓN'):mode==='pause'?this.en('PAUSED','PAUSA'):
        practice?this.en('PRACTICE','PRÁCTICA'):live.eligible===false?this.en('UNRANKED','SIN PUESTO'):
        mode==='finish'?this.en('FINISHED','FINAL'):this.en('ON COURSE','EN VUELO');
      this.circle(tx+34,ty+th*.089,6,mode==='finish'?gold:mint);
      this.txt(title,tx+53,ty+th*.09,sm?20:17,ice,'mono','left',tw*.54,1.3);
      if(frame?.phase==='run')this.txt(pad(frame.i+1)+' / 12',tx+tw-31,ty+th*.09,20,paper,'mono','right');
      if(change!==null){
        const ahead=info.rows.at(-1).gap<0;
        const copy=(ahead?this.en('LED FROM #','LÍDER DESDE #'):this.en('BEHIND FROM #','DETRÁS DESDE #'))+pad(change+1);
        this.txt(copy,tx+tw-29,ty+th*.09,sm?19:17,ahead?mint:paper,'mono','right',tw*.46);
      }
      this.txt(entry||this.en('PILOT','PILOTO'),tx+tw*.5,ty+th*.227,Math.min(63,th*.12),paper,'big','center',tw-44);
      this.txt(fScore(frame?.score??info?.score??0),tx+tw*.5,ty+th*.428,Math.min(139,th*.25),gold,'big','center',tw-36);
      if(frame?.phase==='run'&&mode!=='finish'){
        const gap=live.eligible?leadGap(frame,live.rival):null;
        const ph=approach(frame.p),cy=ty+th*(gap===null?.674:.64);
        const radius=Math.min(tw*.395,th*.453);
        const r=radius*(frame.l.w/frame.l.speed);
        if(gap!==null){
          const sign=gap>0?'+':gap<0?'−':'±';
          this.txt(sign+fScore(Math.abs(gap))+'   vs   '+live.rivalName,tx+tw/2,ty+th*.790,Math.min(25,th*.054),gap<0?'#ffad95':mint,'mono','center',tw-58);
        }
        this.path([tx+tw*.1,cy,tx+tw*.9,cy],null,'#6890aa',3);
        this.circle(tx+tw*.5,cy,r,'#193857',gold,4);
        if(!frame.known&&frame.hidden<.75)this.diamond(tx+tw*.5+radius*ph*frame.l.dir,cy,Math.min(21,th*.05),frame.l.trap);
        const call=frame.known?messages[frame.result][this.es?1:0]:frame.l.veil?this.en('CLOUD RUN','ENTRE NUBES'):this.en('WATCH THE RING','MIRA EL ARO');
        this.txt(call,tx+tw/2,ty+th*.888,Math.min(46,th*.116),paper,'big','center',tw-51);
      }else if(info){
        this.strip(info,tx+29,ty+th*.57,tw-56,th*.21,change??info.swingRow.i);
        this.txt(info.hits+'/9   '+this.en('caught','aciertos')+'    '+info.avoids+'/3   '+this.en('skipped','evitadas'),tx+tw/2,ty+th*.902,23,ice,'text','center',tw-52);
      }else{
        this.txt(this.en('GET READY','PREPÁRATE'),tx+tw/2,ty+th*.73,52,ice,'big','center',tw-42);
      }
    }
    this.txt(this.en('This browser only','En este navegador')+'    /    '+(view.offline?this.en('Ready offline','Disponible sin conexión'):this.en('Local board','Marcador local')),x,h-25,sm?18:14,pale,'mono','left',w-2*x);
  }
  draw(view){
    this.view=view;this.es=view.lang==='es';this.buttons=[];
    const duel=view.duel||view.broadcast?.duel||view.mode==='pair';
    this.enlarge=duel||view.mode==='home'?Math.min(27,10.5/this.scale):0;
    this.c.clearRect(0,0,this.w+1,this.h+1);
    switch(view.mode){
      case 'home':this.home(view);break;
      case 'pair':pair(this,view);break;
      case 'wall':if(view.broadcast?.duel)wallPair(this,view.broadcast);else this.wall(view);break;
      case 'finish':
        if(view.camera)flightReview(this,view);
        else if(view.duel)resultPair(this,view);
        else this.result(view);
        break;
      case 'race':if(view.duel)playPair(this,view);else this.race(view);break;
      case 'pause':
      case 'help':this.curtain(view);break;
    }
    if(view.toast){
      const y=this.h-96;
      this.box(this.w/2-327,y,654,69,'#082b49',12,8);
      this.txt(view.toast,this.w/2,y+34,22,paper,'text','center',588);
    }
    return this.buttons;
  }
}
