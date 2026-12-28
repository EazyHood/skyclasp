// Opt-in event desk tool. A single, bounded real-time recording of the two
// canvases, with the game's own stereo mix. Only loaded on ?capture.
export function setupCapture({getWorld,hud,arena,air,lang,request}){
  const box=document.createElement('aside'),button=document.createElement('button'),
        status=document.createElement('span'),save=document.createElement('a');
  box.id='rec';button.type='button';
  save.hidden=true;status.setAttribute('role','status');
  button.textContent=lang('Record game','Grabar juego');
  status.textContent=lang('Game image and sound only · 70 s max','Solo imagen y audio del juego · máx. 70 s');
  box.append(button,status,save);arena.append(box);
  let enc=null,bus=null,started=0,url='',timer,canvas,ctx,previous='',resetAt=0;
  const cleanup=()=>{
    if(bus){
      air.out.disconnect(bus);
      for(const t of bus.stream.getTracks())t.stop();
      bus=null;
    }
    canvas=ctx=null;
    button.textContent=lang('Record game','Grabar juego');
    button.disabled=false;box.classList.remove('on');
  };
  function revoke(){if(url){URL.revokeObjectURL(url);url=''}save.hidden=true}
  function fail(err){
    clearTimeout(timer);enc?.cancel();enc=null;
    cleanup();
    status.textContent=lang('Recording unavailable. Replays are in How to play.','Grabación no disponible. Ver vídeos en Cómo jugar.');
    console.error(err);
  }
  async function stop(){
    if(!enc)return;
    button.disabled=true;clearTimeout(timer);
    const current=enc;enc=null;box.classList.remove('on');
    status.textContent=lang('Preparing download…','Preparando descarga…');
    try{
      const {ext,blob}=await current.stop();
      url=URL.createObjectURL(blob);
      save.href=url;save.download='skyclasp-live-'+Math.floor(Date.now()/1000)+'.'+ext;
      save.textContent=lang('Save ','Guardar ')+ext.toUpperCase()+' ↓';save.hidden=false;
      status.textContent=(blob.size/1e6).toFixed(1)+' MB';
      cleanup();
    }catch(e){await current.cancel();fail(e)}
  }
  async function start(){
    button.disabled=true;revoke();status.textContent=lang('Setting up…','Preparando…');
    try{
      air.start();
      if(!air.ctx)throw Error('Web Audio unavailable');
      bus=air.ctx.createMediaStreamDestination();air.out.connect(bus);
      canvas=document.createElement('canvas');
      canvas.width=1920;canvas.height=1080;
      ctx=canvas.getContext('2d',{alpha:false});
      const {liveVideo}=await import('./encoder.js');
      enc=await liveVideo(canvas,bus);
      started=performance.now();resetAt=0;previous='';
      button.textContent=lang('Stop recording','Detener grabación');
      status.textContent='0 s';
      button.disabled=false;box.classList.add('on');
      timer=setTimeout(stop,70000);request();
    }catch(e){fail(e)}
  }
  button.onclick=()=>{button.blur();if(enc)stop();else start()};
  window.addEventListener('pagehide',e=>{
    if(!e.persisted){clearTimeout(timer);enc?.cancel();enc=null;revoke()}
  });
  return {
    get active(){return !!enc},
    frame(now,s){
      if(!enc)return;
      if(s.mode==='home'&&previous==='finish')resetAt=now+3700;
      previous=s.mode;
      if(resetAt&&now>=resetAt){stop();return}
      if(!enc.shouldRender(now)||hud.width<32||hud.height<32)return;
      try{
        const time=Math.max(0,Math.floor((now-started)/1000))+' s';
        if(status.textContent!==time)status.textContent=time;
        const ratio=Math.min(canvas.width/hud.width,canvas.height/hud.height);
        const w=hud.width*ratio,h=hud.height*ratio,l=(canvas.width-w)/2,t=(canvas.height-h)/2;
        ctx.fillStyle='#03162e';ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(getWorld(),l,t,w,h);ctx.drawImage(hud,l,t,w,h);
        enc.frame(now);
      }catch(e){fail(e)}
    }
  };
}
