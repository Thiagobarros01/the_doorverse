'use strict';
const $=id=>document.getElementById(id),gameId='midnight-tape',version='1.0.0';
const host=parent!==window&&document.referrer?new URL(document.referrer).origin:'',session=new URLSearchParams(location.search).get('session');
function emit(type,extra={}){if(/^https?:\/\//.test(host))parent.postMessage({type,gameId,version,session,...extra},host)}
let night=createNight(),mode='intro',last=0,hand=0,noticeUntil=0,ctx,master,hum,muted=false;
try{muted=localStorage.getItem(gameId+'.mute')==='1'}catch{}
const render=makeRoom($('room')), defenses=[$('closet'),$('bed')];
function volume(){if(ctx)master.gain.setTargetAtTime(muted||document.hidden?0:.36,ctx.currentTime,.035);$('audio').textContent=muted?'Som desligado':'Som ligado';$('audio').setAttribute('aria-pressed',String(!muted))}
function unlock(){try{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination);
    const motor=ctx.createOscillator();hum=ctx.createGain();hum.gain.value=.018;motor.frequency.value=51;motor.connect(hum).connect(master);motor.start();volume()}
    if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  }catch{}}
function sound(kind,index=0){if(!ctx||muted)return;const osc=ctx.createOscillator(),amp=ctx.createGain(),now=ctx.currentTime;
  const [a,b,len]=({stir:index?[105,60,.42]:[330,132,.44],seen:[78,55,.42],guard:index?[148,67,.23]:[91,34,.19],lost:[105,32,.65],won:[330,494,.85]})[kind];
  osc.type=kind==='stir'?'sawtooth':'triangle';osc.frequency.setValueAtTime(a,now);osc.frequency.exponentialRampToValueAtTime(b,now+len);
  amp.gain.setValueAtTime(.001,now);amp.gain.exponentialRampToValueAtTime(kind==='stir'?.12:.26,now+.025);amp.gain.exponentialRampToValueAtTime(.001,now+len);
  const pan=ctx.createStereoPanner?.();osc.connect(amp);if(pan){pan.pan.value=index?.65:-.65;amp.connect(pan).connect(master)}else amp.connect(master);
  osc.start();osc.stop(now+len+.02);osc.onended=()=>{osc.disconnect();amp.disconnect();pan?.disconnect()}}
function overlay(tag,title,desc,actions){$('eyebrow').textContent=tag;$('title').textContent=title;$('description').textContent=desc;$('options').replaceChildren();
  for(const [label,fn] of actions){const button=document.createElement('button');button.textContent=label;button.onclick=()=>{unlock();fn()};$('options').append(button)}
  $('overlay').hidden=false;$('options').firstElementChild.focus({preventScroll:true})
}
function intro(){night=createNight();mode='intro';noticeUntil=0;$('caption').textContent='';overlay('Arquivo doméstico / Fita 003','Até as seis','São 00:00. Se ouvir o armário ranger, feche as portas. Se algo se mexer debaixo da cama, baixe o cobertor. Afaste as sombras até amanhecer.',[['Iniciar vigília',start],['Controles',help]]);hud()}
function help(){overlay('Manual da vigília','Olhe os dois lados','Clique nos móveis ou nos botões. A fecha o armário. D cobre a cama. Cada proteção dura pouco. Se os dois olhos brancos aparecerem, ainda dá tempo de agir. Esc pausa a fita.',[['Voltar',intro]])}
function start(){night=createNight();hand=0;mode='play';noticeUntil=0;$('overlay').hidden=true;$('caption').textContent='';emit('GAME_STARTED');hud();defenses[0].focus({preventScroll:true})}
function note(text,duration){$('caption').textContent=text;noticeUntil=night.elapsed+duration}
function use(index){if(mode!=='play'||hand>0)return;const danger=night.threats[index].phase!=='quiet';if(!defend(night,index))return;
  unlock();hand=.45;sound('guard',index);note(danger?'A sombra recuou.':index?'O cobertor encosta no chão.':'As portas se fecham.',1.15);hud()}
function pause(){if(mode!=='play')return;mode='paused';emit('GAME_PAUSED');overlay('Gravação pausada','Fita em pausa','O relógio parou. Retome quando estiver pronto.',[['Retomar vigília',resume],['Recomeçar',start]]);hud()}
function resume(){if(mode!=='paused')return;mode='play';last=performance.now();$('overlay').hidden=true;emit('GAME_RESUMED');hud();defenses[0].focus({preventScroll:true})}
function event(kind,t){
  sound(kind,t?.index||0);
  if(kind==='stir'){note(t.index?'Algo arranha o estrado.':'Uma dobradiça range.',1.5);return}
  if(kind==='seen'){note(t.index?'Dois olhos debaixo da cama.':'Dois olhos no armário.',1.3);return}
  mode=kind;$('caption').textContent='';
  const won=kind==='won',fromBed=t?.index===1;
  const actions=[[won?'Outra noite':'Tentar de novo',start]];
  if(host)actions.push(['Voltar às portas',()=>emit('PORTAL_EXIT_REQUEST')]);else actions.push(['Menu',intro]);
  overlay(won?'06:00 / Fim da fita':nightClock(night.elapsed)+' / Sinal perdido',won?'Amanheceu.':'Você não sobreviveu.',
    won?'A luz entrou pela janela. Você ficou acordado e afastou '+night.repelled+' aparições. Pode desligar a câmera.':fromBed?'A criatura saiu debaixo da cama. Na próxima vigília, baixe o cobertor ao ouvir o estrado.':'A criatura atravessou o quarto. Na próxima vigília, feche o armário ao ouvir a dobradiça.',actions);
  emit('GAME_OVER',{won,repelled:night.repelled});hud()
}
function hud(){const text=nightClock(night.elapsed);if($('clock').textContent!==text)$('clock').textContent=text;
  $('pause').disabled=mode!=='play';
  for(const t of night.threats){const b=defenses[t.index];b.disabled=mode!=='play'||hand>0||t.shut>0;
    const label=t.shut>0?(t.index?'Cama coberta':'Armário fechado'):t.phase==='seen'?'Olhos à vista':t.phase==='stir'?(t.index?'Ruído no estrado':'Dobradiça rangendo'):(t.index?'Baixar o cobertor':'Portas de madeira');
    b.dataset.alert=String(t.phase!=='quiet');if(b.querySelector('small').textContent!==label)b.querySelector('small').textContent=label}
}
defenses.forEach((b,i)=>b.onclick=()=>use(i));$('pause').onclick=pause;$('audio').onclick=()=>{muted=!muted;unlock();volume();try{localStorage.setItem(gameId+'.mute',muted?'1':'0')}catch{}};
$('room').onclick=e=>{const r=$('room').getBoundingClientRect();const scale=Math.min(r.width/800,r.height/450);const x=(e.clientX-r.left-(r.width-800*scale)/2)/scale,y=(e.clientY-r.top-(r.height-450*scale)/2)/scale;if(x>27&&x<325&&y>60&&y<383)use(0);if(x>412&&x<796&&y>206&&y<398)use(1)};
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key.toLowerCase();if(k==='escape'){if(mode==='play')pause();else if(mode==='paused')resume();return}
  if(mode==='play'&&['a','d','arrowleft','arrowright'].includes(k)){e.preventDefault();use(k==='a'||k==='arrowleft'?0:1)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();volume()});addEventListener('blur',pause);
addEventListener('message',e=>{const m=e.data;if(!host||e.source!==parent||e.origin!==host||!m||m.gameId!==gameId||m.version!==version||m.session!==session)return;if(m.type==='PORTAL_PAUSE')pause();if(m.type==='PORTAL_RESUME')resume()});
function frame(now){requestAnimationFrame(frame);if(document.hidden||now-last<32)return;const dt=Math.min(.12,(now-last)/1000);last=now;
  if(mode==='play'){hand=Math.max(0,hand-dt);tickNight(night,dt,event);if(noticeUntil&&night.elapsed>=noticeUntil){noticeUntil=0;$('caption').textContent=''}hud()}
  if(mode!=='paused')render(night,dt,mode)
}
intro();volume();emit('GAME_READY');requestAnimationFrame(frame);
