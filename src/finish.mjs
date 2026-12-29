import {bound} from './race.mjs';
import {seatForKey} from './duel.mjs';

// Match the printed pilot letters before checking the physical positions
// of R, P and 0. For example, the L key can occupy KeyP on another layout.
export function reviewKey(e,open){
  if(e.repeat||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return null;
  const seat=seatForKey(e);
  if(seat)return open?'pin'+seat:null;
  const key=e.key?.toLowerCase();
  const physical=!key||key==='unidentified';
  if(key==='r'||physical&&e.code==='KeyR')return open?'roll':'photo';
  if(!open)return null;
  if(key==='0'||e.code==='Digit0'||e.code==='Numpad0')return 'pinZero';
  if(e.code==='Escape')return 'verdict';
  if(e.code==='Space'||e.code==='Enter'||key==='p'||physical&&e.code==='KeyP')return 'roll';
  return null;
}

// A finish camera reads the two sealed integer timestamps. It never calls
// Flight.press(), replays a duel, or awards a flag. Times here are relative
// to the crossing, so zero is the hoop on both directions of travel.
export const SLOWDOWN=8;
export function finishCamera(state,now) {
  if(state.mode!=='finish'||!state.duel||!state.info||!Number.isFinite(now))return null;
  const index=state.review??state.info.focus;
  const row=state.info.rows[index],leg=state.plan.legs[index];
  if(!leg||!row||row.i!==index)return null;
  const pins={pinA:row.a.tap?row.a.offset:null,pinZero:0,pinL:row.l.tap?row.l.offset:null};
  const marks=Object.values(pins).filter(v=>v!==null);
  const margin=135;
  const from=Math.max(-leg.speed,Math.min(-leg.w,...marks)-margin);
  const to=Math.min(leg.speed,Math.max(leg.w,...marks)+margin);
  // An analytical view. Show the unbanked approach with the cloud lifted
  // so that the marker and the edge of the scoring window can be compared.
  // The live leg (including its veil) and both tapes remain intact.
  const rail={...leg,veil:false};
  return {index,row,leg,rail,from,to,pins,
    at:state.quiet?0:from, pin:state.quiet?'pinZero':null, playing:!state.quiet,start:now};
}
export function advanceCamera(c,now) {
  if(c?.playing&&Number.isFinite(now)){
    c.at=bound(Math.max(c.at,c.from+(now-c.start)/SLOWDOWN),c.from,c.to);
    if(c.at>=c.to)c.playing=false;
  }
}
export function operateCamera(c,id,now) {
  if(!c||!Number.isFinite(now))return false;
  if(Object.hasOwn(c.pins,id)){
    if(c.pins[id]===null)return false;
    c.playing=false;c.pin=id;c.at=c.pins[id];
  }else if(id==='roll'){
    if(c.playing){
      advanceCamera(c,now);
      c.playing=false;
    }else{
      if(c.at>=c.to)c.at=c.from;
      c.playing=true;c.pin=null;c.start=now-(c.at-c.from)*SLOWDOWN;
    }
  }else return false;
  return true;
}

// Feed the normal renderer the original time and track, with the live
// reactions removed. Keep the underlying state in finish for both the
// timeout and the audience. The renderer cannot re-enter the race.
export function cameraScene(c,quiet=false){
  const dt=c.at,l=c.rail,t=l.mid+dt;
  return {mode:'race',quiet,ambient:t,frame:{phase:'run',i:c.index,l,t,dt,
    p:dt/l.speed,hidden:0,known:false,pressed:false,points:0,age:0}};
}
