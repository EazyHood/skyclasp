import {course,moment,nameFor,replay,report,restoreWall} from './race.mjs';
import { RESET_MS } from './booth.mjs';
import {Air} from './audio.mjs';

// This is a game replay. Its only input is the recorded local timing tape.
// Never update the live ranking, never synthesize a player's actions.
export function screening(board,id,lang='en'){
  const entrant=board.rows.find(row=>row.id===id);
  if(!entrant)throw Error('That run is no longer on the local board.');
  const {day}=board;
  const race=replay(course(day),entrant.tape);
  if(!race)throw Error('Unrecognized flight data.');
  // The present top 18 is supplemented by earlier timing records that
  // still explain a saved contest. Never include a future entrant.
  const participants=[...board.rows,...(board.history||[])];
  const slice=limit=>restoreWall({day,seq:limit,rows:participants.filter(e=>e.id<=limit)},day);
  const before=slice(id-1),after=slice(id);
  const earned=report(race);
  const rank=after.rows.findIndex(r=>r.id===id)+1;
  const top=before.rows[0],rival=top?replay(course(day),top.tape):null;
  const info=report(race,rival),entry=nameFor(id,day);
  const receipt={id,rank,name:entry};
  const open=4000,done=open+race.duration,reset=done+RESET_MS,stop=reset+4200;
  const common={hot:'',toast:'',lang,eligible:false,fullAllowed:true,full:false,muted:false,
    offline:false,connected:false,practice:false,quiet:false,temporary:false,review:null};
  const rivalName=top?nameFor(top.id,day):'';
  const view=ms=>{
    const t=Math.round(ms),ambient=t+2101;
    const phase=t<open||t>=reset?'home':t<done?'race':'finish';
    const board=t<done?before:after;
    const frame=phase==='race'?moment(race,t-open):null;
    const inMode=t>=reset?t-reset:t>=done?t-done:t>=open?t-open:t;
    const left=reset-t;
    const main={...common,ambient,inMode,mode:phase,board,plan:race,rival,rivalName,entry,frame,
      playback:phase==='race',receipt:phase==='finish'?receipt:null,info:phase==='finish'?info:null,left};
    const broadcast=phase==='home'?null:{entry,rival,rivalName,eligible:true,mode:phase,frame,receipt:main.receipt,info:main.info,playback:main.playback};
    return {main,spectator:{...common,ambient,inMode,mode:'wall',board,broadcast}};
  };
  async function mix(duration){
    const offline=new OfflineAudioContext(2,Math.ceil(duration*48000),48000),air=new Air();
    air.start(offline);
    if(!air.ctx)throw Error('The audio renderer is not available.');
    for(let tick=0;tick<duration*60;tick++){
      const ms=tick*1000/60, t=Math.round(ms-open);
      air.offTime=tick/60;
      const playing=t>=0&&t<race.duration;
      air.update(playing?moment(race,t):null,playing);
    }
    air.offTime=open/1000;air.click();
    for(const l of race.legs){
      const offset=race.f.offset(l.i);
      if(offset!==race.f.empty){air.offTime=(open+l.mid+offset)/1000;air.click()}
    }
    air.offTime=done/1000;air.sweep(174,641,.37,.117);
    air.main.gain.setValueAtTime(.51,duration-.38);
    air.main.gain.linearRampToValueAtTime(0,duration);
    return offline.startRendering();
  }
  return {entry,score:earned.score,view,mix,open,done,reset,stop,day,id};
}
