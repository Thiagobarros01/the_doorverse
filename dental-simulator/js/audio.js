function clinicAudio(settings){
  let ctx,music,effects,next=0,beat=0;
  function levels(){if(!ctx)return;music.gain.setTargetAtTime(settings.muted?0:settings.music/100,ctx.currentTime,.04);effects.gain.setTargetAtTime(settings.muted?0:settings.effects/100,ctx.currentTime,.04)}
  function init(){try{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();music=ctx.createGain();effects=ctx.createGain();music.connect(ctx.destination);effects.connect(ctx.destination);levels()}if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}}
  function note(bus,freq,seconds,level,type='sine'){if(!ctx||ctx.state!=='running')return;const osc=ctx.createOscillator(),env=ctx.createGain(),t=ctx.currentTime;osc.type=type;osc.frequency.value=freq;env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(level,t+Math.min(.25,seconds*.25));env.gain.exponentialRampToValueAtTime(.0001,t+seconds);osc.connect(env).connect(bus);osc.start();osc.stop(t+seconds+.02);osc.onended=()=>{env.disconnect();osc.disconnect()}}
  setInterval(()=>{if(!ctx||document.hidden||document.querySelector('dialog').open||ctx.currentTime<next)return;const tones=[[174.6,261.6,349.2],[196,246.9,392],[146.8,220,329.6],[164.8,246.9,369.99]],ch=tones[Math.floor(beat/4)%4];note(music,ch[beat%3],2.7,.045);if(beat%4===0)note(music,ch[0]/2,4,.045);beat++;next=ctx.currentTime+1.3},300);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)ctx?.suspend().catch(()=>{});else if(ctx)ctx.resume().catch(()=>{})});
  return {init,levels,cue(kind){const f={chair:75,tool:460,cup:135,arrive:380,error:165}[kind]||325;note(effects,f,kind==='chair'?.6:.16,.09,kind==='cup'?'triangle':'sine')}}
}
