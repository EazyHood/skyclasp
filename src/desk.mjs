import {screening} from './film.mjs';
import {nameFor} from './race.mjs';
import {display,replaceWorld} from './view.mjs';

// Optional, offline event operator workspace. A snapshot keeps a new score
// arriving mid-render from changing an existing film. Refresh for new flights.
export async function openDesk({game,ink,arena,world,hud,lang,params}){
  const s=game.state;
  if(['en','es'].includes(params.get('lang')))s.lang=params.get('lang');
  document.documentElement.lang=s.lang;
  const title=lang('Replay desk','Repeticiones');
  document.title='Skyclasp · '+title;
  const {board}=s;
  const shell=document.createElement('section');
  shell.id='press';
  shell.innerHTML=`
    <header><a href="./"><img width="38" height="38" alt=""> SKYCLASP</a>
    <a class="link" href="./">${lang('Back to game','Volver al juego')} ↗</a></header>
    <h1>${title.toUpperCase()}</h1>
    <div class="bay">
      <div>
        <canvas id="picture" width="1280" height="720" aria-label="${lang('Preview image','Vista previa')}"></canvas>
        <label class="scrub"><span>${lang('Preview','Vista previa')}</span>
          <input type="range" id="cursor" min="0" max="55000" step="10" value="7040">
          <output id="timer" for="cursor"></output></label>
        <video controls playsinline hidden preload="metadata"></video>
      </div>
      <form>
        <label>${lang('Ranked flight','Vuelo clasificado')}<select id="take"></select></label>
        <label>${lang('View','Cámara')}<select id="camera">
          <option value="pilot">${lang('Flight deck','Cabina')}</option>
          <option value="wall">${lang('Audience board','Marcador del público')}</option>
        </select></label>
        <label>${lang('Movie size','Tamaño')}<select id="size">
          <option value="720:30">HD · 720p / 30</option>
          <option value="1080:30">Full HD · 1080p / 30</option>
          <option value="1080:60">Full HD · 1080p / 60</option>
        </select></label>
        <button id="encode" type="submit">${lang('Create replay','Crear vídeo')}</button>
        <button id="halt" type="button" hidden>${lang('Cancel','Cancelar')}</button>
        <progress hidden max="100"></progress>
        <span id="msg" role="status"></span>
        <a id="save" hidden></a>
      </form>
    </div>
    <p id="note"></p><a class="link" href="">${lang('Reload today’s board','Actualizar el marcador de hoy')} ↻</a>
    <p><a id="notices" class="link" target="_blank" rel="noopener" href="credits.txt">${lang('Licenses and library source','Licencias y código de las bibliotecas')} ↗</a></p>
  `;
  const $=q=>shell.querySelector(q), note=$('#note');
  const embedded=document.getElementById('licenses');
  if(embedded){
    const blob=new Blob([embedded.textContent],{type:'text/plain;charset=utf-8'});
    $('#notices').href=URL.createObjectURL(blob);
  }
  for(const link of shell.querySelectorAll('header a')){
    const u=new URL(location.href);u.search='?lang='+s.lang+(params.get('quality')==='night'?'&quality=night':'');link.href=u.href;
  }
  $('header img').src=document.querySelector('link[rel="icon"]').href;
  arena.classList.add('desk');arena.append(shell);
  document.getElementById('ready').hidden=true;
  if(!board.rows.length){
    $('.bay').hidden=true;
    note.textContent=s.temporary?lang('Local storage is unavailable. The video desk needs access to the game’s saved times in this browser.','El navegador bloqueó el almacenamiento necesario para recuperar los tiempos del juego.'):
      lang('No ranked flights yet. Finish a race with at least one press, then refresh this tab in the same browser.','Todavía no hay vuelos clasificados. Termina una carrera con al menos una pulsación y actualiza esta pestaña en el mismo navegador.');
    return;
  }
  note.textContent=lang('Exports use the 18 best timing records saved here today. A replay includes the earlier standings saved with that flight. Sound effects are included. Nothing is uploaded.','Los vídeos usan los 18 mejores tiempos guardados aquí hoy. Cada repetición incluye la clasificación guardada con ese vuelo. Incluyen sonido y se guardan solo en este equipo.');
  const take=$('#take'),camera=$('#camera'),size=$('#size'),msg=$('#msg'),halt=$('#halt'),start=$('#encode'),
    cursor=$('#cursor'),timer=$('#timer'),save=$('#save'),picture=$('#picture'),video=$('video'),bar=$('progress');
  const ctx=picture.getContext('2d',{alpha:false});
  let projection=null, film, address=null, ctl;
  const photo=new Image();photo.src=document.getElementById('basin').href;
  for(const row of board.rows){
    take.add(new Option(nameFor(row.id,board.day)+'   /   '+row.score.toLocaleString(s.lang),String(row.id)));
  }
  function busy(on){
    for(const el of [take,camera,size,cursor,start])el.disabled=on;
  }
  function prepare(height){
    const width=height*16/9;
    if(picture.height!==height){picture.height=height;picture.width=width;}
    ink.resize(width,height,1);
    projection?.size(width,height,1);
    return width;
  }
  function paint(ms){
    const {main,spectator}=film.view(ms);
    if(camera.value==='wall'){
      if(photo.naturalWidth>0){
        const d=Math.max(picture.width/photo.width,picture.height/photo.height);
        const w=photo.width*d,h=photo.height*d;
        ctx.drawImage(photo,(picture.width-w)/2,(picture.height-h)/2,w,h);
      }else{
        ctx.fillStyle='#102945';ctx.fillRect(0,0,picture.width,picture.height);
      }
      ink.draw(spectator);
    }else{
      projection.render(main);
      ctx.drawImage(world,0,0,picture.width,picture.height);
      ink.draw(main);
    }
    ctx.drawImage(hud,0,0);
    timer.textContent=(ms/1000).toFixed(1)+' s';
  }
  function clear(){
    if(address){
      video.pause();video.removeAttribute('src');video.load();
      URL.revokeObjectURL(address);address=null;
    }
    save.hidden=video.hidden=true;save.removeAttribute('href');msg.textContent='';
  }
  function refresh(){
    clear();
    film=screening(board,Number(take.value),s.lang);
    cursor.max=String(film.stop);
    paint(Number(cursor.value));
  }
  busy(true);
  msg.textContent=lang('Setting up…','Preparando…');
  try{
    [projection]=await Promise.all([display(world,params.get('quality')==='night'?'night':'auto'),photo.decode().catch(()=>{})]);
    world=projection.canvas;
    prepare(720);refresh();
  }catch(e){
    msg.textContent=lang('Could not open the renderer. Check canvas support and reload.','No se pudo abrir la vista. Comprueba la compatibilidad con Canvas y recarga.');
    console.error(e);return;
  }
  let restoring=false;
  if(!projection.night)world.addEventListener('webglcontextlost',async e=>{
    e.preventDefault();restoring=true;busy(true);ctl?.abort();
    const lost=projection;
    try{
      lost.dispose();
      world=replaceWorld(world);
      projection=await display(world,'night');
      prepare(720);paint(Number(cursor.value));
      restoring=false;busy(!!ctl);
      msg.textContent=lang('Night view ready. Restart any interrupted export.','Vista nocturna lista. Reinicia la exportación interrumpida.');
    }catch{
      msg.textContent=lang('Reload the desk to recover.','Recarga el escritorio para recuperar la vista.');
    }
  },{once:true});
  busy(false);
  take.onchange=camera.onchange=size.onchange=refresh;
  cursor.oninput=()=>paint(Number(cursor.value));
  halt.onclick=()=>{halt.disabled=true;ctl?.abort()};
  addEventListener('pagehide',e=>{if(!e.persisted){ctl?.abort();clear()}});
  $('form').onsubmit=async e=>{
    e.preventDefault();if(ctl||restoring)return;
    clear();busy(true);halt.hidden=false;halt.disabled=false;start.hidden=true;bar.hidden=false;bar.value=0;
    msg.textContent=lang('Preparing sound and picture…','Preparando imagen y sonido…');
    const [height,rate]=size.value.split(':').map(Number);
    const seek=cursor.value;
    ctl=new AbortController();
    try{
      const {mux}=await import('./encoder.js');
      prepare(height);
      const {file,ext}=await mux({canvas:picture,rate,draw:t=>paint(t*1000),duration:film.stop/1000,
        sound:film.mix,signal:ctl.signal,tick:(i,n,ext)=>{
          cursor.value=String(1000*i/rate);
          const pct=Math.floor(100*i/n);bar.value=pct;
          msg.textContent=ext.toUpperCase()+' · '+pct+'%';
        }});
      address=URL.createObjectURL(file);save.href=address;
      save.download=['skyclasp',film.day,film.entry.toLowerCase().replace(' ','-'),camera.value,height+'p'+rate].join('-')+'.'+ext;
      save.textContent=lang('Download ','Descargar ')+ext.toUpperCase()+' ↓';
      video.src=address;
      save.hidden=video.hidden=false;
      msg.textContent=lang('Ready to save','Listo para guardar')+' · '+(file.size/1e6).toFixed(1)+' MB';
    }catch(e){
      msg.textContent=ctl.signal.aborted?lang('Export cancelled.','Vídeo cancelado.'):
        lang('Could not export. Try 720p in a current desktop browser with WebCodecs.','No se pudo exportar. Prueba a 720p en un navegador de escritorio con WebCodecs.');
      if(!ctl.signal.aborted)console.error(e);
    }finally{
      ctl=null;busy(restoring);halt.hidden=bar.hidden=true;start.hidden=false;
      cursor.value=seek;if(!restoring){prepare(720);paint(Number(seek))}
    }
  };
}
