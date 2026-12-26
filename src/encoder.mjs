// This file is bundled separately. Standard play never initializes an
// encoder, a WebCodecs worker or any offscreen export surfaces.
import {Output,Mp4OutputFormat,WebMOutputFormat,BufferTarget,CanvasSource,
        AudioBufferSource,MediaStreamAudioTrackSource,canEncodeAudio,canEncodeVideo} from 'mediabunny';

export async function mux({canvas,rate,draw,sound,duration,tick,signal}){
  const frames=Math.ceil(duration*rate);
  const target=new BufferTarget();
  // Prefer software for both capture paths. On a tested Windows setup
  // hardware AVC encoded black macroblocks in otherwise valid frames.
  const videoConfig={hardwareAcceleration:'prefer-software',width:canvas.width,height:canvas.height,
      bitrate:canvas.width>=1920?21_000_000:8_500_000,frameRate:rate};
  const audioConfig={numberOfChannels:2,sampleRate:48000,bitrate:192000};
  let codecs;
  for(const [video,audio,container] of [['avc','aac','mp4'],['vp9','opus','webm'],['vp8','opus','webm']]){
    if(await canEncodeVideo(video,videoConfig)&&await canEncodeAudio(audio,audioConfig)){
      codecs={video,audio,container};break;
    }
  }
  if(!codecs)throw new Error('This browser has no compatible local video and audio encoders.');
  const ext=codecs.container;
  const output=new Output({format:ext==='mp4'?new Mp4OutputFormat({fastStart:'in-memory'}):new WebMOutputFormat(),target});
  const vid=new CanvasSource(canvas,{codec:codecs.video,bitrate:videoConfig.bitrate,
    keyFrameInterval:1,latencyMode:'quality',hardwareAcceleration:'prefer-software'});
  const mix=new AudioBufferSource({codec:codecs.audio,bitrate:audioConfig.bitrate});
  output.addVideoTrack(vid,{frameRate:rate});
  output.addAudioTrack(mix);
  await output.start();
  try{
    const audio=await sound(frames/rate);
    async function picture(){
      for(let i=0;i<frames;i++){
        if(signal.aborted)throw Error('Cancelled');
        const time=i/rate;
        draw(time);
        await vid.add(time,1/rate);
        if(i%15===0){
          tick(i,frames,ext);
          // Give progress, focus and cancellation events room during a long export.
          await new Promise(resolve=>setTimeout(resolve,0));
        }
      }
      vid.close();
    }
    await Promise.all([picture(),mix.add(audio).then(()=>mix.close())]);
    if(signal.aborted)throw Error('Cancelled');
    await output.finalize();
    return {file:new Blob([target.buffer],{type:'video/'+ext}),ext};
  }catch(e){
    await output.cancel().catch(()=>{});
    throw e;
  }
}

// Optional event operator capture. The only two image sources are the game
// and its HUD. No microphone, camera or desktop access. Timestamp each live
// frame by its actual drawing time. Skip samples under encoder backpressure
// rather than delaying a player's controls.
export async function liveVideo(canvas,bus){
  const {width,height}=canvas;
  const bitrate=18_000_000;
  const avc=await canEncodeVideo('avc',{width,height,bitrate,hardwareAcceleration:'prefer-software'})&&
      await canEncodeAudio('aac',{numberOfChannels:2,sampleRate:48000,bitrate:192000});
  const ext=avc?'mp4':'webm';
  const target=new BufferTarget();
  const output=new Output({format:avc?new Mp4OutputFormat({fastStart:'in-memory'}):new WebMOutputFormat(),target});
  const video=new CanvasSource(canvas,{codec:avc?'avc':'vp9',bitrate,keyFrameInterval:1,latencyMode:'quality',hardwareAcceleration:'prefer-software'});
  const audio=new MediaStreamAudioTrackSource(bus.stream.getAudioTracks()[0],
    {codec:avc?'aac':'opus',bitrate:192000},{timestampBase:'zero'});
  output.addVideoTrack(video);output.addAudioTrack(audio);
  let problem=null,inFlight=null,last=-1;
  audio.errorPromise.catch(e=>{problem=e});
  await output.start();
  const zero=performance.now();
  function shouldRender(now){
    return !inFlight&&Math.floor((now-zero)*.030)>last;
  }
  function frame(now){
    if(problem)throw problem;
    last=Math.max(0,Math.floor((now-zero)*.030));
    inFlight=video.add(last/30,1/30)
      .catch(e=>{problem=e}).finally(()=>{inFlight=null});
  }
  async function stop(){
    await inFlight;
    if(problem)throw problem;
    video.close();audio.close();
    await output.finalize();
    return {ext,blob:new Blob([target.buffer],{type:'video/'+ext})};
  }
  return {shouldRender,frame,stop,cancel:async()=>output.cancel().catch(()=>{})};
}
