// Aerodynamic noise, relay contacts and a short reversing servo. There are
// no sampled effects and no soundtrack. Everything follows the same flight clock.
export class Air {
  muted=false;
  last='';
  start(offline=null){
    if(!this.ctx){
      if(!offline&&!window.AudioContext)return;
      try{
        const a=this.ctx=offline??new AudioContext({latencyHint:'interactive'});
        const limiter=a.createDynamicsCompressor();
        limiter.threshold.value=-12;limiter.knee.value=8;limiter.ratio.value=6;
        limiter.attack.value=.003;limiter.release.value=.14;
        const main=this.main=a.createGain();main.gain.value=this.muted?0:.51;
        main.connect(limiter);limiter.connect(a.destination);this.out=limiter;
        const n=this.noise=a.createBuffer(1,2*a.sampleRate,a.sampleRate),buf=n.getChannelData(0);
        for(let i=0;i<buf.length;i++)buf[i]=Math.random()*2-1;
        this.air=this.loop('lowpass',412,.4,.052);
        this.engine=this.loop('bandpass',920,1.85,0);
        const p=this.motor=a.createOscillator();
        p.type='sine';p.frequency.value=229;
        const volume=this.motorVolume=a.createGain();
        volume.gain.value=0;p.connect(volume);volume.connect(this.engine.pan);p.start();
      }catch{this.ctx=null;this.muted=true;return}
    }
    if(!offline)this.ctx.resume().catch(()=>{});
  }
  loop(kind,freq,q,volume){
    const a=this.ctx,src=a.createBufferSource(),filter=a.createBiquadFilter(),amp=a.createGain(),pan=a.createStereoPanner();
    src.buffer=this.noise;src.loop=true;filter.type=kind;filter.frequency.value=freq;filter.Q.value=q; amp.gain.value=volume;
    src.connect(filter);filter.connect(amp);amp.connect(pan);pan.connect(this.main);src.start(0);
    return {filter,amp,pan};
  }
  changeMute(){
    this.muted=!this.muted;this.start();if(this.main)this.main.gain.setTargetAtTime(this.muted?0:.51,this.ctx.currentTime,.017);
  }
  sweep(from,to,secs,volume,delay=0,kind='sine'){
    if(!this.ctx||this.muted)return;
    const a=this.ctx,t=(this.offTime??a.currentTime)+delay,g=a.createGain(),n=kind==='air';
    let source=a.createOscillator(),out=source;
    if(n){
      source=a.createBufferSource();source.buffer=this.noise;
      out=a.createBiquadFilter();out.type='bandpass';out.Q.value=1.1;source.connect(out);
    }else source.type=kind;
    out.frequency.setValueAtTime(from,t);out.frequency.exponentialRampToValueAtTime(to,t+secs);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+Math.min(.009,secs*.13));
    g.gain.exponentialRampToValueAtTime(.0001,t+secs);
    out.connect(g);g.connect(this.main);source.start(t);source.stop(t+secs+.03);
  }
  click(){this.sweep(2400,730,.058,.155,0,'air');this.sweep(647,341,.083,.073,.008)}
  outcome(code){
    if(code==='clean'||code==='great'||code==='catch'){
      this.sweep(193,49,.31,.29);this.sweep(3500,580,.381,.245,0,'air');
      this.sweep(512,code==='clean'?1343:874,.196,.126,.014);
      if(code==='clean')this.sweep(1116,2059,.28,.056,.047);
    }else if(code==='safe'){
      this.sweep(860,1470,.102,.105);
    }else{
      this.sweep(330,68,.205,.09,0,'triangle');this.sweep(920,125,.227,.2,0,'air');
      if(code==='trap')this.sweep(343,72,.192,.12,.114,'triangle');
    }
  }
  reset(){this.last=''}
  update(frame,open){
    if(!this.ctx||!this.engine)return;
    const now=this.offTime??this.ctx.currentTime;
    if(frame?.phase==='intro'&&open){
      const n=Math.floor(frame.t/650),tag='in'+n;
      if(this.last!==tag){this.last=tag;this.sweep(557,387,.112,.124);this.sweep(131,122,.16,.19)}
    }
    const flying=frame?.phase==='run'&&open;
    const p=flying?frame.p:10;
    const vol=Math.max(0,1-Math.abs(p))**1.75;
    const L=this.engine;
    L.amp.gain.setTargetAtTime(.16*vol,now,.045);
    L.filter.frequency.setTargetAtTime(537+794*vol,now,.035);
    L.pan.pan.setTargetAtTime(flying?Math.min(1,Math.max(-1,p*frame.l.dir))*.8:0,now,.045);
    this.air.amp.gain.setTargetAtTime(open?.12:.035,now,.15);
    this.motor.frequency.setTargetAtTime(288-57*Math.tanh(p*4),now,.032);
    this.motorVolume.gain.setTargetAtTime(.039*vol,now,.032);
    if(flying){
      const tag=frame.i+(frame.known?':'+frame.result:':in');
      if(tag!==this.last){
        this.last=tag;
        if(frame.known)this.outcome(frame.result);
        else if(frame.l.trap)this.sweep(234,121,.26,.147,0,'triangle');
        else this.sweep(1210,840,.119,.087);
      }
    }
  }
}
