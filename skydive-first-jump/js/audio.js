function createAudio(prefs) {
  let ctx,music,effects,wind,engine,gust,motor,beat=0,next=0;
  const chords=[[146.83,220,329.63],[174.61,261.63,392],[130.81,196,293.66],[164.81,246.94,369.99]];
  function level(){if(!ctx)return;music.gain.setTargetAtTime(prefs.mute?0:prefs.music/100,ctx.currentTime,.06);effects.gain.setTargetAtTime(prefs.mute?0:prefs.effects/100,ctx.currentTime,.06)}
  function start(){if(!ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;ctx=new Audio();music=ctx.createGain();effects=ctx.createGain();music.connect(ctx.destination);effects.connect(ctx.destination);
    const buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),samples=buf.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
    wind=ctx.createBufferSource();wind.buffer=buf;wind.loop=true;let filter=ctx.createBiquadFilter();filter.frequency.value=1350;gust=ctx.createGain();gust.gain.value=0;wind.connect(filter).connect(gust).connect(effects);wind.start();
    engine=ctx.createOscillator();engine.type='triangle';motor=ctx.createGain();motor.gain.value=0;engine.connect(motor).connect(effects);engine.start();level()}
    if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  }
  function tone(bus,freq,seconds,amplitude,type='sine'){if(!ctx)return;const osc=ctx.createOscillator(),env=ctx.createGain(),now=ctx.currentTime;osc.type=type;osc.frequency.value=freq;env.gain.setValueAtTime(.0001,now);env.gain.exponentialRampToValueAtTime(amplitude,now+Math.min(.22,seconds*.18));env.gain.exponentialRampToValueAtTime(.0001,now+seconds);osc.connect(env).connect(bus);osc.start();osc.stop(now+seconds+.02);osc.onended=()=>{env.disconnect();osc.disconnect()}}
  document.addEventListener('visibilitychange',()=>{if(ctx&&document.hidden)ctx.suspend().catch(()=>{});else if(ctx)ctx.resume().catch(()=>{})});
  return {start,level,cue(f){tone(effects,f,.28,.13,'triangle')},tick(stage,paused){if(!ctx)return;let now=ctx.currentTime;
    const plane=['board','takeoff','climb','choice','wait'].includes(stage);
    gust.gain.setTargetAtTime(paused?0:stage==='fall'?.52:stage==='glide'||stage==='choice'?.16:.026,now,.25);
    motor.gain.setTargetAtTime(plane&&!paused?.1:0,now,.45);engine.frequency.setTargetAtTime(stage==='board'?40:stage==='takeoff'?65:55,now,.8);
    if(paused||now<next)return;const fast=stage==='fall',chord=chords[Math.floor(beat/4)%4];tone(music,chord[beat%3]*(beat%4===3?2:1),fast?.65:2.2,.065,'triangle');if(beat%4===0)tone(music,chord[0]/2,fast?1.2:3.3,.09);beat++;next=now+(fast?.32:stage==='choice'?.5:.94)
  }}
}
