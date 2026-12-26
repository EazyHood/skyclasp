// Active displays occasionally stop sending vsync callbacks while the page
// is still visible. Sample the regular browser clock as well. The alternate
// tick also protects menus on partially occluded kiosks. Never advance the game
// twice for the same timestamp. It cannot force a monitor to present frames.
export function frameLoop(draw,needsClock){
  let previous=0, native=0, timer, taking=false;
  const tick=viaTimer=>{
    const now=performance.now();
    if(document.hidden||taking)return;
    if(!viaTimer)native=now;
    if(viaTimer&&(now-native<29||now-previous<12))return;
    if(!viaTimer&&now-previous<2.4)return;
    previous=now;taking=true;
    try{draw(now,viaTimer)}
    finally{taking=false;}
  };
  const animate=()=>{requestAnimationFrame(animate);tick(false)};
  const backup=()=>{
    const hot=needsClock()&&!document.hidden;
    if(document.hidden)return;
    const target=hot?15.1:30;
    if(hot||performance.now()-native>46)tick(true);
    const work=performance.now()-previous;
    timer=setTimeout(backup,Math.max(4,Math.round(target-work)));
  };
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){clearTimeout(timer);native=0}
    else {clearTimeout(timer);backup()}
  });
  requestAnimationFrame(animate);backup();
}

// Operator-facing independent measurement, before loading any 3D assets.
// It uses no network, clocks outside the browser or game session data.
export function checkDisplay(ready){
  ready.querySelector('strong').textContent='DISPLAY CHECK';
  const panel=ready.querySelector('#stage');
  const a=[],b=[],start=performance.now();
  let r=start,t=start;
  function format(xs){
    const x=xs.slice().sort((a,b)=>a-b),p=n=>x[Math.max(0,Math.ceil(x.length*n)-1)]?.toFixed(1)||'—';
    return x.length+' samples · median '+p(.5)+' ms · p95 '+p(.95)+' · p99 '+p(.99)+' · >100 ms '+x.filter(y=>y>100).length;
  }
  function render(at){
    if(document.hidden)return;
    a.push(at-r);r=at;
    if(at-start<8500)requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
  const sample=setInterval(()=>{
    const now=performance.now();b.push(now-t);t=now;
    const done=now-start>=9000;
    if(done)clearInterval(sample);
    panel.textContent=(done?'Complete':'Sampling')+' · '+document.visibilityState+' · '+(document.hasFocus()?'focused':'unfocused')+
      ' / Animation '+format(a)+' / Timer (16 ms) '+format(b);
  },16);
}

// Evaluate only at the start, before the first timing window opens. A
// compositor starved of vsync callbacks or more than 20% slow frames earns
// a smaller 3D buffer for this race. Never change the UI raster or hit test.
export class RasterBudget {
  reset(){
    this.total=this.late=this.backup=this.last=this.slowStreak=0;this.compact=false;
  }
  constructor(){this.reset()}
  sample(state,now,viaTimer){
    if(state.mode==='pause')return this.compact;
    if(state.mode!=='race'){
      if(this.last||this.compact)this.reset();
      return false;
    }
    if(state.frame?.phase==='intro'&&state.frame.t<1450&&!this.compact){
      if(this.last&&now>this.last){
        this.total++;
        if(now-this.last>22.5)this.late++;
        if(viaTimer)this.backup++;
        // Very slow devices do not accumulate fourteen samples in time.
        this.slowStreak=now-this.last>=80?this.slowStreak+1:0;
        if(this.slowStreak>=3||(this.total>=14&&(this.late*5>this.total||this.backup*3>this.total)))this.compact=true;
      }
      this.last=now;
    }
    return this.compact;
  }
}

// A compositor can report a transient empty viewport while a window is
// being sampled or resized. Keep the last useful buffers until it settles.
export const drawableSize=(width,height)=>
  Number.isFinite(width)&&Number.isFinite(height)&&Math.min(width,height)>=32;
