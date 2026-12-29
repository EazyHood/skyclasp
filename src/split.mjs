import {pad,bound,swing,rules} from './race.mjs';
import {seats,READY_MS,tapTiming as timing} from './duel.mjs';

const white='#f3faff',amber='#ffd144',blue='#80e4ff',deep='#051932',ice='#beddef',muted='#91bad6',hot='#ff9479',mint='#5affd5';
const tone=winner=>winner===1?amber:winner===-1?blue:white;
const letter=winner=>winner===1?'A':winner===-1?'L':'=';
const colors=[amber,blue];
function resultText(r,es){
  if(!r.contested)return es?'FALTÓ UN PILOTO':'NO CONTEST';
  if(r.winner===0)return es?'EMPATE':'DRAW';
  return es?'GANA '+letter(r.winner):letter(r.winner)+' WINS';
}
export function flagLine(flag,es){
  return flag===0?(es?'Sin bandera':'No flag'):(es?'Bandera para ':'Flag to ')+letter(flag);
}
// Explain comparisons without counting a miss as a slower valid hit.
// In particular, two perfect taps share a flagless pass even with a gap.
export function why(row,es){
  if(row.trap){
    if(row.flag)return es?letter(row.flag)+' evitó la X':letter(row.flag)+' skipped X';
    return row.a.tap?(es?'Dos toques':'Both tapped'):(es?'Sin toques':'Both skipped');
  }
  if(row.a.pts===rules.max&&row.l.pts===rules.max)return '±'+rules.perfect+' ms';
  if(!row.a.pts&&!row.l.pts)return es?'Dos fallos':'Both missed';
  if(!row.a.pts||!row.l.pts)return es?'Un acierto':'One hit';
  if(!row.flag)return es?'Iguales':'Level';
  const spread=Math.abs(Math.abs(row.a.offset)-Math.abs(row.l.offset));
  return (es?'Por ':'By ')+spread+' ms';
}
export function describeDuel(v){
  const es=v.lang==='es',f=v.frame;
  if(v.mode==='pair'){
    const instruction=es?'Duelo. Pulsa A a la izquierda o L a la derecha. También puedes tocar tu lado. Gana cada bandera el mejor acierto. Evita la X.':
      'Duel. Press A on the left or L on the right, or tap your side. Best hit wins each flag. Skip the X.';
    return v.ready===1?(es?'Falta L':'Waiting for L'):v.ready===2?(es?'Falta A':'Waiting for A'):instruction;
  }
  if(v.mode==='pause')return es?'Duelo en pausa. Espacio para continuar.':'Duel paused. Space to resume.';
  if(v.mode==='finish'){
    const r=v.info,row=r.rows[v.review??r.focus];
    if(v.camera){
      const c=v.camera;
      const clock=c.playing?(es?'A un octavo de velocidad':'One eighth speed'):
        (c.pin==='pinA'?'A. ':c.pin==='pinL'?'L. ':'')+timing({tap:true,offset:Math.round(c.at)},es);
      return [(es?'Repetición del cruce ':'Pass replay ')+(row.i+1),
        row.veil?(es?'Sin nube':'Cloud lifted'):'',
        clock,'A '+timing(row.a,es),'L '+timing(row.l,es),flagLine(row.flag,es),why(row,es),
        es?'A o L para ver cada toque. Cero para centrar. Espacio para reproducir o pausar. Escape para el resultado.':
          'A or L to inspect a recorded tap. Zero for the crossing. Space to play or pause. Escape for the result.'].filter(Boolean).join('. ');
    }
    const end=es?'Flechas para revisar. R para repetir el cruce. Espacio para salir.':'Arrows to review. R for a slow replay. Space to exit.';
    return [resultText(r,es),'A '+r.left,'L '+r.right,(es?'Cruce ':'Pass ')+(row.i+1),
      'A '+timing(row.a,es),'L '+timing(row.l,es),flagLine(row.flag,es),why(row,es),end].join('. ');
  }
  if(f.phase==='intro')return es?'Duelo. A y L. Preparados.':'Duel. A and L. Get ready.';
  const cue=f.l.trap?(es?'Espera':"Don't tap"):(es?'Rombo':'Diamond');
  return [f.i+1,f.known?flagLine(f.flag,es):cue,'A '+f.tally.left,'L '+f.tally.right].join(' · ');
}

// Single-screen interaction. The visual separator is also the exact 50%
// touch boundary. Keys remain on their respective sides in both languages.
export function invite(g,x,y,w,h){
  const over=g.bind('pair',g.en('1 v 1 · Two players','1 contra 1 · Dos jugadores'),x,y,w,h);
  const rise=over?4:0;
  g.box(x,y+7-rise,w,h,'#187da6',h*.2,8);
  g.box(x,y-rise,w,h,over?'#ccf7ff':blue,h*.2,8);
  g.path([x+h*.2,y+1-rise,x+w-2,y+1-rise],null,white,3);
  g.txt('1 V 1',x+w*.5,y+h*.37-rise,h*.465,deep,'big','center',w-h*.38);
  g.txt(g.en('DUEL','DUELO'),x+w*.5,y+h*.76-rise,h*.202,deep,'mono','center',w-h*.39,1.7);
}
function shade(g,density=.8){
  const {w,h}=g;
  g.box(0,0,w,h,'rgba(1,15,37,'+density+')');
  g.box(0,0,w,h,g.gradient(0,0,0,h,[[0,'rgba(1,15,37,.75)'],[.46,'rgba(4,30,60,.06)'],[1,'rgba(1,15,37,.91)']]));
}
function flag(g,x,y,color,k=1){
  g.path([x-13*k,y+16*k,x-10*k,y-15*k],null,color,k*3.2);
  g.path([x-10*k,y-15*k,x+17*k,y-15*k,x+9*k,y-7*k,x+15*k,y+1*k,x-12*k,y+1*k],color);
}
export function pair(g,v){
  const {w,h,portrait:sm,c}=g,mid=w/2;
  const x=sm?31:Math.max(54,(w-1340)/2),area=w-2*x;
  const k=sm?Math.min(1.14,h/1110):Math.min(1.2,h/880),mh=sm?Math.min(1560,h):Math.min(h,1150),cy=(h-mh)/2;
  shade(g,.61);
  g.brand(x,39,.72);
  g.txt('SKYCLASP   /   1 V 1',x+78,60,sm?22:18,white,'mono','left',area-202,2);
  g.key('home',g.en('Back to start','Volver al inicio'),w-x-85,27,85,72,'close');
  g.txt(g.en('WING TO WING','ALA CON ALA'),mid,cy+mh*.205,sm?90:116*k,white,'big','center',area-16,-1.8);
  g.txt(g.en('12 passes. Most flags wins.','12 cruces. Gana quien sume más banderas.'),mid,cy+mh*.306,sm?31:27*k,ice,'text','center',area);
  const top=cy+mh*.39,bh=mh*(sm?.325:.341),bw=area/2-12;
  for(const i of [0,1]){
    const ready=v.ready&(1<<i),key=seats[i],col=colors[i],sx=x+i*(bw+24);
    const over=g.bind('pilot'+key,g.en('Press '+key+' to get ready','Pulsa '+key+' para empezar'),sx,top,bw,bh);
    const cx=sx+bw/2,y=top+bh*.50;
    const ink=ready?deep:col;
    c.save();
    const d=v.quiet?1:swing((v.inMode-i*66)/350);
    c.translate((i?1:-1)*(1-d)*58,0);
    g.box(sx,top,bw,bh,ready?col:over?'#143f65':'#081f3ee8',0,21);
    g.box(sx,top,bw,7,col);
    const edge=i?sx+bw:sx;
    for(let n=0;n<3;n++){
      const a=edge+(i?-1:1)*(10+n*20);
      g.path([a,y-30,a+(i?-1:1)*17,y,a,y+30],null,ink,4.5);
    }
    g.txt(key,cx,y-(sm?29:18),sm?171*k:169*k,ink,'big','center',bw*.51);
    const prompt=g.en('Press '+key+' or tap here','Pulsa '+key+' o toca aquí');
    if(ready)g.icon('tick',cx-(sm?73:75),top+bh*.816,sm?37:35,deep,3);
    g.txt(ready?g.en('READY','LISTO'):prompt,cx+(ready?16:0),top+bh*.815,sm?30:29*k,ready?deep:white,'text','center',bw-28);
    c.restore();
  }
  const ruleY=cy+mh*.817;
  const row=(x,y,width,trap,copy)=>{
    g.diamond(x+20,y,sm?21:19,trap);
    g.txt(copy,x+61,y,sm?27:24*k,white,'text','left',width-69);
  };
  row(x+9,ruleY-(sm?33:0),sm?area-10:bw-12,false,g.en('Best hit wins a flag. Ties score none.','Mejor acierto, una bandera. Empate, cero.'));
  row(sm?x+9:mid+24,ruleY+(sm?30:0),sm?area-10:bw-12,true,g.en('Skip the X. A lone tap loses the flag.','Evita la X. Si solo tú pulsas, pierdes la bandera.'));
  const wait=v.ready===1?'L':v.ready===2?'A':null;
  const msg=wait?g.en('Waiting for ','Falta ')+wait:g.en('Each pilot presses once to start','Cada piloto pulsa una vez para empezar');
  g.txt(msg+'   ·   '+Math.ceil((READY_MS-v.inMode)/1000)+' s',mid,cy+mh*.94,sm?23:20*k,wait?colors[wait==='A'?0:1]:ice,'mono','center',area);
}

function pennants(g,record,x,y,w,h,selected=-1){
  const pitch=w/12;
  for(let i=0;i<12;i++){
    const won=record.flags[i],open=i===selected,col=tone(won),cx=x+(i+.5)*pitch;
    const mark=won===undefined?'':letter(won);
    const left=x+i*pitch+2,ww=pitch-4;
    g.box(left,y,ww,h,mark?col:open?'#41647d':'#284766',.135*h,2);
    if(mark)g.txt(mark,cx,y+h*.52,h*.67,deep,'mono','center',ww-6);
    else if(open)g.circle(cx,y+h/2,h*.13,white);
    if(open)g.path([cx-10,y+h+13,cx,y+h+4,cx+10,y+h+13],white);
  }
}
function score(g,record,x,y,w,h){
  for(const i of [0,1]){
    const edge=i?x+w:x,dir=i?-1:1;
    const col=colors[i],k=h/60;
    const center=edge+dir*.56*h;
    g.box(center-.5*h,y,h,h,col,.131*h,4);
    g.txt(seats[i],center,y+h*.486,.84*h,deep,'big','center');
    g.txt(String(i?record.right:record.left),center+dir*1.21*h,y+h*.497,1.12*h,white,'big','center',h*1.06);
    flag(g,center+dir*2.26*h,y+h*.51,col,k*.82);
  }
}
function pilotPad(g,v,i,x,y,w,h){
  const f=v.frame,ready=!!(f.locked&(1<<i)),col=colors[i],pilot=seats[i];
  const over=g.bind('pilot'+pilot,g.en('Pilot ','Piloto ')+pilot,x,y,w,h);
  // A lit pad would reveal an error on the X while the other seat is still live.
  const masked=f.l?.trap&&!f.known;
  const taken=f.known&&f.flag===(i?-1:1),pressed=ready&&!f.known&&!masked;
  const active=taken||pressed,ink=active?deep:col;
  g.box(x,y,w,h,active?col:over&&!masked?'#10416b':'#051a34ec',0,12);
  g.box(x,y,w,5,col);
  const keyX=x+w*(i?.827:.173),descX=x+w*(i?.35:.65);
  g.txt(pilot,keyX,y+h*.465,h*.692,ink,'big','center',w*.25);
  const label=f.known?(ready&&f.l.trap?g.en('Hit the X','Cayó en la X'):
    timing({trap:f.l.trap,tap:ready,offset:i?f.tapL:f.tapA},g.es)):
    pressed?g.en('Locked','Recibido'):f.phase==='intro'?g.en('Wait','Espera'):
    f.t>f.l.open?g.en('Closed','Cerrado'):f.l.trap?g.en("Don't tap",'Espera'):g.en('Tap here','Toca aquí');
  g.txt(label,descX,y+h*.527,g.portrait?29:26,active?deep:white,'text','center',w*.604);
  if(taken)flag(g,keyX+(i?-1:1)*w*.105,y+h*.245,deep,.67);
}
export function playPair(g,v){
  const {w,h,portrait:sm}=g,f=v.frame,mid=w/2;
  const margin=sm?26:44,bar=sm?68:56;
  g.base();
  g.box(0,0,w,sm?300:197,g.gradient(0,0,0,sm?300:197,[[0,'#031731ed'],[.52,'#061a37bb'],[1,'rgba(2,20,40,0)']]));
  g.top(v,true);
  const badge=sm?margin:margin+5;
  g.brand(badge,sm?37:40,.61);
  g.txt('1 V 1',badge+66,sm?60:60,sm?40:34,white,'big','left');
  const rowY=sm?138:32,apron=sm?margin:Math.max(225,(w-1110)/2);
  score(g,f.tally,apron,rowY,w-apron*2,bar);
  if(sm){
    pennants(g,f.tally,margin,232,w-2*margin,31,f.i);
  }else{
    const span=Math.min(569,w-apron*2-416);
    pennants(g,f.tally,mid-span/2,rowY+9,span,32,f.i);
  }
  const counter=f.i<0?g.en('READY','LISTOS'):pad(f.i+1)+' / 12';
  g.txt(counter,mid,sm?174:109,sm?27:19,white,'mono','center',sm?192:384);
  const padH=sm?143:107,padY=h-padH-(sm?36:30),padW=sm?mid-margin-8:Math.min(w*.276,456);
  pilotPad(g,v,0,margin,padY,padW,padH);
  pilotPad(g,v,1,w-margin-padW,padY,padW,padH);
  if(f.phase==='intro'){
    const k=v.quiet?0:1-swing(f.t%650/215);
    g.circle(mid,h/2,sm?92:105,'#041c39de');
    g.txt(String(3-Math.floor(f.t/650)),mid,h/2,(sm?113:140)+16*k,amber,'big','center');
    const y=sm?padY-83:padY+padH/2;
    if(sm)g.box(mid-204,y-40,408,80,'#071937d9',14);
    g.diamond(mid-143,y,21);
    g.txt(g.en('TAP','PULSA'),mid-102,y,28,white,'text');
    g.diamond(mid+34,y,18,true);
    g.txt(g.en('SKIP','PASA'),mid+68,y,28,white,'text');
    return;
  }
  g.marker(v,f);
  const cy=sm?padY-78:padY+padH/2;
  const span=sm?w-2*margin:Math.min(514,w-2*(margin+padW)-36);
  g.box(mid-span/2,cy-50,span,100,'#041b36eb',10,11);
  if(f.known){
    const color=tone(f.flag);
    const text=f.flag?flagLine(f.flag,g.es):g.en('NO FLAG','SIN BANDERA');
    const detail=f.l.trap?g.en('DECOY','SEÑUELO'):f.flag===0&&f.points===1000?
      g.en('BOTH PERFECT','AMBOS AL CENTRO'):f.flag===0&&!f.points?
      g.en('BOTH MISSED','FALLARON LOS DOS'):f.flag?g.en('BETTER HIT','MEJOR ACIERTO'):g.en('EVEN','EMPATE');
    g.txt(text.toUpperCase(),mid,cy-16,sm?47:42,color,'big','center',span-47);
    g.txt(detail,mid,cy+23,sm?22:17,white,'mono','center',span-50);
  }else if(f.t>f.l.open){
    g.txt(g.en('GATE CLOSED','ARO CERRADO'),mid,cy,sm?39:31,ice,'big','center',span-50);
  }else{
    const label=f.l.trap?g.en('SKIP THE X','EVITA LA X'):f.l.veil?g.en('PREDICT THE CROSSING','ANTICIPA EL CRUCE'):g.en('AIM FOR CENTER','APUNTA AL CENTRO');
    g.diamond(mid-span*.388,cy,21,f.l.trap);
    g.txt(label,mid+23,cy,sm?45:39,f.l.trap?hot:amber,'big','center',span-110);
  }
}

// A photo finish drawn from each actual first input. Values beyond a
// scoring window keep their exact text and a chevron at the outer fence.
function detail(g,r,leg,x,y,w,h){
  const small=g.portrait,dx=small?Math.min(w*.42,313):Math.min(337,w*.29);
  const center=x+w/2,range=(w-dx-48)*.5,axis=x+dx+range;
  const half=range*.89;
  g.box(x,y,w,h,'#071b37ef',0,16);
  if(!r.trap){
    const z=half*rules.perfect/leg.w;
    g.box(axis-half,y+8,half*2,h-16,'#123558');
    g.box(axis-z,y+8,z*2,h-16,'#205760');
    g.path([axis,y+9,axis,y+h-9],null,mint,2);
    for(const d of [-1,1]){
      const edge=axis+half*d;
      g.path([edge,y+8,edge,y+h-8],null,muted,1.45);
    }
  }
  for(const i of [0,1]){
    const row=i?r.l:r.a,col=colors[i],y1=y+h*(i?.692:.308);
    const win=r.flag===(i?-1:1);
    const text=timing(row,g.es,small||r.trap);
    g.txt(seats[i],x+42,y1,small?42:41,col,'big','center');
    g.txt(text,x+82,y1,small?25:22,white,'mono','left',dx-97);
    if(r.trap){
      const at=row.tap?hot:mint;
      g.icon(row.tap?'close':'tick',center+22,y1,39,at,3);
      g.txt(row.tap?g.en('Decoy hit','Señuelo'):g.en('Clear','A salvo'),center+59,y1,small?24:23,at,'text','left',w/2-124);
    }else if(row.tap){
      const delta=row.offset/leg.w;
      const pin=axis+bound(delta,-1,1)*half;
      const line=Math.abs(delta)<=1?col:hot;
      g.path([axis,y1,pin,y1],null,line,4);
      if(Math.abs(delta)>1)g.icon(delta<0?'prev':'next',pin,y1,31,line,3.2);
      else g.circle(pin,y1,11,line,deep,3);
    }else{
      g.path([axis-13,y1,axis+13,y1],null,muted,4);
    }
    if(win)flag(g,x+w-28,y1,col,.88);
  }
  g.txt(why(r,g.es),x+83,y+h*.5,small?23:19,tone(r.flag),'text','left',dx-100);
  if(!r.trap){
    const a=g.en('early','antes'),b=g.en('late','después');
    g.txt('− '+a,axis-half,y+h-15,small?22:19,ice,'text','left',half*.84);
    g.txt(b+' +',axis+half,y+h-15,small?22:19,ice,'text','right',half*.84);
  }
}
function turnLine(r,es){
  if(!r.contested)return es?'Ambos deben jugar para disputar el duelo.':'Both pilots must play for a result.';
  if(r.turn===null)return es?'Los doce cruces terminaron en empate.':'All twelve passes were tied.';
  const pass=pad(r.turn+1);
  if(r.winner===0)return (es?'Volvieron a empatar en el cruce ':'Level again on pass ')+pass+'.';
  return letter(r.winner)+(es?' tomó la delantera en el cruce ':' took the lead on pass ')+pass+'.';
}
export function resultPair(g,v,wall=false){
  const {w,h,portrait:sm}=g,r=v.info,mid=w/2;
  const sel=v.review??r.focus,row=r.rows[sel],leg=v.plan.legs[sel];
  const gap=sm?33:Math.max(92,(w-1315)/2),span=w-gap*2;
  const hh=Math.min(h,sm?1450:1040),top=(h-hh)/2;
  const line=f=>top+hh*f;
  shade(g,.81);
  const color=r.contested?tone(r.winner):white;
  const apron=sm?gap:gap+span*.045;
  const railY=sm?line(.193):line(.17),bar=sm?74:85;
  const head=sm?line(.09):line(.13);
  const title=resultText(r,g.es);
  g.txt(title,mid,head,sm?87:106,color,'big','center',sm?span:span-660,-1);
  score(g,r,apron,sm?railY-bar*.5:head-bar*.5,w-2*apron,bar);
  if(sm)g.txt('1 V 1',mid,railY,32,white,'big','center',121);
  g.txt(turnLine(r,g.es),mid,line(sm?.279:.232),sm?28:26,white,'text','center',span-12);
  if(!sm){
    g.brand(45,32,.62);
    g.txt('1 V 1',116,51,28,ice,'big');
  }
  pennants(g,r,gap,line(sm?.337:.308),span,sm?43:48,sel);
  const toolbar=line(sm?.474:.461);
  if(!wall){
    g.key('prev',g.en('Previous pass','Cruce anterior'),gap,toolbar-36,86,72,'prev');
    g.key('next',g.en('Next pass','Siguiente cruce'),w-gap-86,toolbar-36,86,72,'next');
  }
  const code=(row.trap?g.en('DECOY','SEÑUELO'):row.veil?g.en('CLOUD','NUBE'):g.en('PASS','CRUCE'))+' '+pad(sel+1);
  const who=flagLine(row.flag,g.es);
  const text=code+'   /   '+who.toUpperCase();
  g.txt(text,mid,toolbar,sm?37:43,tone(row.flag),'big','center',span-(wall?0:198));
  const detailY=line(sm?.538:.539);
  detail(g,row,leg,gap,detailY,span,hh*(sm?.241:.244));
  if(wall){
    g.txt(g.en('SKYCLASP    /    LOCAL DUEL','SKYCLASP    /    DUELO LOCAL'),mid,line(.891),sm?26:24,ice,'mono','center',span,2);
    return;
  }
  const low=line(.839),bh=sm?90:74;
  g.cta('pair',g.en('REMATCH','REVANCHA'),gap,low,span*(sm?.375:.26),bh);
  const rx=gap+span*(sm?.397:.283);
  g.key('photo',g.en('Review this pass in slow motion','Repetir este cruce a cámara lenta'),
    rx,low,span*(sm?.345:.245),bh,'again',sm?g.en('Replay','Repetir'):g.en('Slow replay  ·  R','Cámara lenta  ·  R'));
  const px=gap+span*(sm?.764:.563);
  g.mini('home',sm?g.en('Exit','Salir'):g.en('Back to start','Volver al inicio'),'arrow',px,low,span*(sm?.236:.21),bh);
  const msg=g.en('Reset in ','Reinicio en ')+Math.ceil((v.left??16900)/1000)+' s';
  if(!sm)g.txt(msg,w-gap,low+bh/2,19,ice,'mono','right',span*.24);
  else g.txt(msg,mid,line(.969),21,ice,'mono','center',span);
}
export function wallPair(g,b){
  if(b.mode==='finish'){resultPair(g,b,true);return}
  const {w,h,portrait:sm}=g,f=b.frame,mid=w/2,r=f.tally;
  const x=sm?34:Math.max(95,(w-1380)/2),span=w-2*x;
  shade(g,.81);
  g.brand(x,39,.72);
  g.txt(g.en('SKYCLASP   /   LOCAL DUEL','SKYCLASP   /   DUELO LOCAL'),x+79,59,sm?21:20,ice,'mono','left',span-102,2);
  const phase=b.mode==='pause'?g.en('PAUSED','PAUSA'):f.phase==='intro'?g.en('GET READY','PREPÁRENSE'):
    g.en('PASS ','CRUCE ')+pad(f.i+1)+' / 12';
  g.txt(phase,mid,h*.223,sm?58:77,white,'big','center',span);
  for(const i of [0,1]){
    const cx=x+span*(i?.777:.223),col=colors[i];
    g.txt(seats[i],cx,h*.362,sm?64:74,col,'big','center');
    g.txt(String(i?r.right:r.left),cx,h*.515,sm?167:194,white,'big','center',span*.32);
    if(f.known&&f.flag===(i?-1:1))flag(g,cx+(i?-1:1)*span*.14,h*.355,col,1.45);
  }
  g.txt('VS',mid,h*.495,sm?59:96,ice,'big','center');
  pennants(g,r,x,h*.721,span,sm?44:68,f.i);
  if(f.phase==='run'){
    const remaining=12-r.through;
    const lead=Math.abs(r.left-r.right),leader=r.left>r.right?'A':'L';
    const chase=r.left>r.right?'L':'A';
    const score=lead===0?g.en('Tied','Empate'):
      g.en(leader+' leads by ',leader+' lleva ventaja de ')+lead;
    const played=[b.duel.a,b.duel.l].every(p=>p.legs.some(l=>l.i<r.through&&p.f.offset(l.i)!==p.f.empty));
    const status=!played?g.en('Both pilots need a tap for a result','Ambos pilotos deben pulsar para que haya resultado'):
      lead===remaining&&lead>0?g.en(chase+' needs all remaining flags to tie',chase+' necesita todas las banderas restantes para empatar'):
      lead>remaining?g.en('Uncatchable lead for ','Ventaja inalcanzable para ')+leader:
      remaining===1&&lead===0?g.en('One flag can decide it','Una bandera puede decidir el duelo'):
      score+'   /   '+remaining+g.en(' left',' por disputar');
    g.txt(status,mid,h*.657,sm?27:23,ice,'text','center',span-22);
    const note=f.known?flagLine(f.flag,g.es):f.l.trap?g.en('Decoy','Señuelo'):f.l.veil?g.en('Behind the cloud','Tras la nube'):g.en('On approach','En vuelo');
    g.txt(note,mid,h*.88,sm?38:48,f.known?tone(f.flag):white,'text','center',span);
  }
}
