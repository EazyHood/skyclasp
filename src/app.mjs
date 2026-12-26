import {frameLoop, checkDisplay, RasterBudget, drawableSize} from './pacing.mjs';
import {createSky} from './sky.mjs';
import {Booth,storage,joinWall,writeSettings,eventTime,wallStatus} from './booth.mjs';
import {Ink} from './ink.mjs';
import {Air} from './audio.mjs';

const $=id=>document.getElementById(id);
const params=new URL(location.href).searchParams;
const hall=params.has('wall');
const dimensions=()=>[$('arena').clientWidth,$('arena').clientHeight,devicePixelRatio||1];
const isLocal=['localhost','127.0.0.1','[::1]'].includes(location.hostname);

async function init(){
  if(params.has('timing')){checkDisplay($('ready'));return;}
  const arena=$('arena'),world=$('world'),hud=$('overlay'),controls=$('controls'),live=$('live');
  const store=storage(),game=new Booth(store,hall),s=game.state,ink=new Ink(hud),air=new Air();
  const lang=(en,es)=>s.lang==='es'?es:en;
  if(['en','es'].includes(params.get('lang')))s.lang=params.get('lang');
  document.documentElement.lang=s.lang;
  s.fullAllowed=document.fullscreenEnabled===true;
  s.quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
  air.muted=s.muted;
  await Promise.all(['900 90px Race','600 20px Signal','600 14px Code'].map(font=>document.fonts.load(font)));
  if(params.has('desk')){
    const {openDesk}=await import('./desk.mjs');
    await openDesk({game,ink,air,arena,world,hud,controls,live,lang,params});
    return;
  }
  if(document.documentElement.hasAttribute('data-portable'))s.offline=true;
  let sky;
  if(hall){
    document.title='Skyclasp · Live board';
    world.style.background='url("'+$('basin').href+'") center center / cover';
  }else{
    sky=await createSky(world,params.get('quality')||'auto');
  }
  let lastSize='',dirty=true,nextTick=0,current='',spoken='',tipUntil=0;
  let lockout=0;
  const stats=params.has('meter')?new Meter():null;
  const raster=new RasterBudget();
  const request=()=>{
    dirty=true;
    if(hall){
      // Keep the text score current for assistive technology and restored
      // windows, even while the compositor explicitly suspends painting.
      live.textContent=wallStatus(s);
    }
  };
  let recording;
  if(!hall&&params.has('capture')){
    arena.classList.add('capture');
    const {setupCapture}=await import('./capture.mjs');
    recording=setupCapture({world,hud,arena,air,lang,request});
  }
  const comm=joinWall(game,store,request);
  const resize=()=>{
    const d=dimensions();
    if(!drawableSize(...d)||d.join('-')===lastSize)return;
    lastSize=d.join('-');current='';sky?.size(...d);
    ink.resize(d[0],d[1],Math.min(d[2],d[0]>1250?1.3:2.25));request();
  };
  resize();
  window.addEventListener('resize',resize);
  document.addEventListener('fullscreenchange',()=>{resize();s.full=!!document.fullscreenElement;request()});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{s.quiet=e.matches;request()});
  function speak(text){
    if(text===spoken)return;
    spoken=text;
    live.textContent=text;
  }
  function toast(text){s.toast=text;tipUntil=performance.now()+3100;request()}
  const announce=()=>{
    const f=s.frame;
    if(s.mode==='home')speak(lang('Skyclasp. Tap or press Space as the gold diamond crosses the ring. Skip the X.','Skyclasp. Pulsa o usa Espacio cuando el rombo cruce el aro. Evita las equis.'));
    if(s.mode==='help')speak(lang('One press per pass. Up to 1,000 for the center. Skip the three X decoys. The final four planes vanish briefly. Try practice for slower passes without clouds.','Una pulsación por cruce. Hasta mil puntos por el centro. Evita las tres equis. Los últimos cuatro se ocultan. Practica más despacio y sin nubes.'));
    if(s.mode==='race'&&f?.phase==='run')speak((f.i+1)+' / 12   '+(f.l.trap?lang('Skip','Espera'):lang('Diamond','Rombo'))+(f.known?'  '+f.score+'   '+lang('points','puntos'):''));
    if(s.mode==='finish')speak((s.entry||(s.practice?lang('Practice','Práctica'):lang('Unranked','Sin puesto')))+' '+s.info.score+' / 9000. '+s.info.hits+' / 9. '+lang('Space for next pilot.','Espacio para otro piloto.'));
    if(s.mode==='pause')speak(lang('Paused. Resume unranked or return to start.','Pausa. Continúa sin ranking o vuelve al inicio.'));
    if(s.mode==='wall')speak(wallStatus(s));
  };
  const issue=id=>{
    const now=performance.now();
    if(id==='lang'){
      s.lang=s.lang==='es'?'en':'es';document.documentElement.lang=s.lang;
      if(!hall)writeSettings(store,s);
      current='';request();return;
    }
    if(id==='desk'){
      const u=new URL(location.href);u.search='?desk&lang='+s.lang;window.open(u,'skyclasp_desk','noopener');return;
    }
    if(id==='full'){
      const p=document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();
      p?.catch(()=>toast(lang('Use the browser’s fullscreen shortcut.','Usa la pantalla completa del navegador.')));return;
    }
    if(id==='wall'){
      const url=new URL(location.href);url.search='?wall&lang='+s.lang;
      const target=window.open(url,'skyclasp_wall','popup,width=1180,height=716');
      if(target)toast(lang('Move the board window to your second screen.','Mueve el marcador a la segunda pantalla.'));
      else toast(lang('Allow popups or open ?wall in a separate window.','Abre ?wall en otra ventana o habilita las ventanas emergentes.'));
      return;
    }
    if(hall)return;
    if(id==='audio'){
      air.changeMute();s.muted=air.muted;writeSettings(store,s);current='';request();return;
    }
    if(id==='race'||id==='practice'||id==='again'||id==='resume'){
      air.start();air.reset();
    }
    if(id==='race'||id==='practice'){
      game.start(now,id==='practice');stats?.reset();
    }else if(id==='pause'){if(!game.interrupted(now))game.pause(now)}
    else if(id==='resume'){game.resume(now);lockout=now}
    else if(id==='again')game.watch(now);
    else if(id==='help')game.transition('help',now);
    else if(id==='prev'||id==='next')game.review(now,id==='prev'?-1:1);
    else if(id==='back'&&s.playback)game.after(now);
    else if(id==='home'||id==='back')game.home(now);
    else return;
    air.click();s.toast='';request();
  };
  function interrupted(now){
    if(!game.interrupted(now))return false;
    toast(lang('Display interrupted. Your run is safe to resume.','Imagen interrumpida. Puedes reanudar la partida.'));
    return true;
  }
  function hit(e){
    if(hall||s.mode!=='race'||s.playback)return;
    const now=performance.now();
    if(interrupted(now))return;
    const t=eventTime(e.timeStamp,now,performance.timeOrigin);
    if(t===null||t<lockout)return;
    const used=game.tap(t);
    if(used>=0){air.click();request();}
  }
  arena.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
    if(s.mode==='race'){e.preventDefault();hit(e)}
  });
  arena.addEventListener('contextmenu',e=>e.preventDefault());
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.target.closest?.('button')&&['Enter','Space'].includes(e.code)){
      if(e.repeat)e.preventDefault();return;
    }
    if(['Space','Enter','Escape','KeyP','KeyM','KeyF','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
    if(e.repeat||e.isComposing)return;
    if(e.code==='KeyF')issue('full');
    else if(e.code==='KeyM')issue('audio');
    else if(e.code==='Escape'||e.code==='KeyP'){
      if(s.mode==='race')issue(s.playback?'back':'pause');
      else if(s.mode==='pause')issue('resume');
      else if(s.mode==='finish'||s.mode==='help')issue('home');
    }else if(s.mode==='finish'&&e.code==='ArrowLeft')issue('prev');
    else if(s.mode==='finish'&&e.code==='ArrowRight')issue('next');
    else if(['Space','Enter'].includes(e.code)){
      if(s.mode==='race')hit(e);
      else if(s.mode==='home'||s.mode==='help')issue('race');
      else if(s.mode==='finish'&&s.inMode>650)issue('home');
      else if(s.mode==='pause')issue('resume');
    }
  });
  function syncButtons(items){
    const signature=s.mode+'-'+s.lang+'-'+items.map(b=>b.id+'|'+b.label).join('.');
    if(signature===current)return;
    const focusId=document.activeElement?.dataset?.action;
    current=signature;controls.replaceChildren();
    for(const b of items){
      const el=document.createElement('button');
      el.type='button';el.title=b.label;el.dataset.action=b.id;
      el.setAttribute('aria-label',b.label);
      Object.assign(el.style,{left:b.left+'px',top:b.top+'px',width:b.w+'px',height:b.h+'px'});
      el.addEventListener('click',()=>{el.blur();issue(b.id)});
      el.addEventListener('pointerenter',()=>{s.hot=b.id;request()});
      el.addEventListener('pointerleave',()=>{if(s.hot===b.id)s.hot='';request()});
      controls.append(el);
      if(focusId===b.id)el.focus({preventScroll:true});
    }
  }
  function suspend(){
    if(s.mode==='race'){const now=performance.now();if(!game.interrupted(now))game.pause(now);air.update(null,false)}
    air.ctx?.suspend().catch(()=>{});
    comm.send(performance.now(),true);request();
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)suspend();
    else {air.ctx?.resume().catch(()=>{});request()}
  });
  window.addEventListener('blur',()=>{
    if(!hall&&s.mode==='race'&&!s.playback)suspend();
  });
  window.addEventListener('focus',()=>{if(!document.hidden)air.ctx?.resume().catch(()=>{})});
  window.addEventListener('pageshow',request);
  window.addEventListener('pagehide',()=>{suspend()});
  world.addEventListener('webglcontextlost',e=>{
    e.preventDefault();suspend();
    $('ready').hidden=false;$('stage').textContent=lang('Graphics interrupted. Restoring the flight deck…','Recuperando la imagen del circuito…');
  });
  world.addEventListener('webglcontextrestored',()=>location.reload());
  if(location.protocol!=='file:'&&!document.documentElement.hasAttribute('data-portable')&&'serviceWorker' in navigator&&(!isLocal||params.has('offline'))){
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready)
      .then(()=>{s.offline=true;request()}).catch(()=>{s.offline=false});
  }
  const draw=(time,viaTimer)=>{
    if(document.hidden)return;
    if(!dirty&&time<nextTick&&!recording?.active)return;
    interrupted(time);
    const previous=s.mode;
    game.step(time);
    if(s.toast&&time>tipUntil)s.toast='';
    comm.update(time);
    if(s.mode==='finish'&&previous==='race'){air.sweep(174,641,.37,.117);stats?.report(sky?.stats())}
    if(s.mode==='race'&&s.frame?.phase==='run'&&!s.playback)stats?.sample(time,sky?.stats(),viaTimer);
    // Never thin out input or the race for gameplay performance. Reduce the
    // load only for noninteractive static panels and the idle podium.
    const full=s.mode==='race'||(hall&&s.broadcast?.mode==='race');
    nextTick=time+(full?0:hall?93:s.quiet||s.mode==='pause'||s.mode==='help'?140:28);
    dirty=false;
    sky?.tune(raster.sample(s,time,viaTimer));
    sky?.render(s);
    const buttons=ink.draw(s);syncButtons(buttons);
    if(!hall)air.update(s.frame,s.mode==='race');
    announce();
    recording?.frame(time,s);
  };
  $('ready').hidden=true;
  frameLoop(draw,()=>s.mode==='race'||(hall&&s.broadcast?.mode==='race')||recording?.active);
}

class Meter{
  constructor(){
    this.el=document.createElement('output');
    this.el.style.cssText='position:absolute;inset:auto 12px 8px auto;z-index:4;background:#021426db;color:white;font:600 12px Code;padding:7px;pointer-events:none';
    $('arena').append(this.el);this.reset();
  }
  reset(){this.arr=[];this.last=0;this.backup=0;this.offFocus=0;this.slow=0;this.unfocusedStalls=0;this.el.textContent='Race frame meter ready'}
  sample(time,stat,alternate){
    if(alternate)this.backup++;
    if(this.last){
      const dt=time-this.last;
      this.arr.push(dt);
      if(!document.hasFocus())this.offFocus++;
      if(dt>100){this.slow++;if(!document.hasFocus())this.unfocusedStalls++;}
    }
    this.last=time;
    if(this.arr.length%121===0)this.report(stat);
  }
  report(stat){
    const d=this.arr.slice().sort((a,b)=>a-b);if(!d.length)return;
    const p=q=>d[Math.min(d.length-1,Math.ceil(q*d.length)-1)].toFixed(1);
    this.el.textContent=d.length+' frames / p50 '+p(.5)+' p95 '+p(.95)+' p99 '+p(.99)+' ms / '+(stat?.draws||0)+' draws / '+(stat?.canvas?.join('x')||'')+' / unfocused '+this.offFocus+' / stalls '+this.slow+' ('+this.unfocusedStalls+' unfocused) / timer '+this.backup;
  }
}
init().catch(e=>{
  $('stage').textContent='Could not start the 3D view. Use WebGL 2 on a recent browser and reload. '+e.message;
  console.error(e);
});
