'use strict';
const $=id=>document.getElementById(id),gameId='sawmill-13',version='1.0.0',canvas=$('scene');
const host=parent!==window&&document.referrer?new URL(document.referrer).origin:'',session=new URLSearchParams(location.search).get('session');
function emit(type,extra={}){if(/^https?:\/\//.test(host))parent.postMessage({type,gameId,version,session,...extra},host)}
const world=createSawmill(canvas),keys=new Set(),player={x:0,z:4.7};
let mode='intro',resumeMode='play',yaw=0,pitch=0,elapsed=0,danger=4,cutCount=0,placed=0,carrying=false,sawProgress=0,sawDown=false,lastDirection=0,lastPointerX=null,lastTime=0,toastTimer=0,flash=0,hum=null,audio=null,muted=false;
const sawPosition={x:5.85,z:-1.55},doorPosition={x:0,z:8.4};
const forward=new THREE.Vector3(),right=new THREE.Vector3(),move=new THREE.Vector3();
function toast(text,duration=2.2){$('toast').textContent=text;$('toast').classList.add('show');toastTimer=duration}
function setPointerLock(){
  try{const result=canvas.requestPointerLock?.();if(result&&typeof result.catch==='function')result.catch(()=>toast('Clique e arraste a tela para olhar ao redor.'))}
  catch{toast('Clique e arraste a tela para olhar ao redor.')}
}
function startAudio(){
  if(muted)return;
  try{
    if(!audio){audio=new (window.AudioContext||window.webkitAudioContext)();const master=audio.createGain();master.gain.value=.18;master.connect(audio.destination);
      const filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=180;
      const tone=audio.createOscillator();hum=audio.createGain();tone.type='triangle';tone.frequency.value=47;hum.gain.value=.14;tone.connect(hum).connect(filter).connect(master);tone.start();
      const second=audio.createOscillator(),soft=audio.createGain();second.type='sine';second.frequency.value=51;soft.gain.value=.07;second.connect(soft).connect(filter);second.start();
    }
    if(audio.state==='suspended')audio.resume().catch(()=>{});
  }catch{toast('Áudio indisponível neste navegador.',3)}
}
function sound(freq=120,length=.12,volume=.12,type='triangle'){
  if(!audio||muted)return;
  try{const osc=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;osc.type=type;osc.frequency.setValueAtTime(freq,now);osc.frequency.exponentialRampToValueAtTime(Math.max(28,freq*.55),now+length);gain.gain.setValueAtTime(.001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.012);gain.gain.exponentialRampToValueAtTime(.001,now+length);osc.connect(gain).connect(audio.destination);osc.start();osc.stop(now+length+.02);osc.onended=()=>{osc.disconnect();gain.disconnect()}}catch{}
}
function begin(){
  world.reset();keys.clear();player.x=0;player.z=4.7;yaw=0;pitch=0;elapsed=0;danger=4;cutCount=0;placed=0;carrying=false;sawProgress=0;sawDown=false;lastDirection=0;flash=0;gameTick.lastThreat=0;gameTick.step=0;mode='play';
  $('intro').hidden=true;$('overlay').hidden=true;$('hud').hidden=false;$('sawHud').hidden=true;$('woodCount').textContent='0 / 3';$('clock').textContent='00:00';$('threatFill').style.width='4%';
  canvas.focus();startAudio();setPointerLock();emit('GAME_STARTED');toast('Encontre a bancada. O som da serra vai chamar atenção.',3);updatePrompt()
}
function controls(){
  mode='help';$('intro').hidden=true;$('overlay').hidden=false;$('overline').textContent='MANUAL DE SOBREVIVÊNCIA';$('endTitle').textContent='Como jogar';$('endText').textContent='WASD anda, Shift corre e o mouse olha ao redor. Aproxime-se da bancada e aperte E. Na tela de corte, segure o botão esquerdo e faça movimentos longos de um lado para o outro. Pegue a tábua, leve até a porta atrás de você e aperte E para pregá-la. Repita três vezes. Esc pausa.';
  $('again').textContent='Voltar ao início';$('again').onclick=()=>{mode='intro';$('overlay').hidden=true;$('intro').hidden=false};$('exit').hidden=true
}
function showEnd(won){
  mode=won?'won':'lost';sawDown=false;if(document.pointerLockElement===canvas)document.exitPointerLock();$('sawHud').hidden=true;$('hud').hidden=true;$('overlay').hidden=false;$('overline').textContent=won?'06:00 · SERRARIA 13':'SINAL PERDIDO · SERRARIA 13';
  $('endTitle').textContent=won?'Amanheceu':'Ela entrou';
  $('endText').textContent=won?'Você pregou as três tábuas e segurou a porta até o amanhecer. A criatura se afastou.':'O barulho parou. A criatura encontrou uma entrada antes de você terminar a barricada.';
  $('again').textContent='Jogar de novo';$('again').onclick=begin;$('exit').hidden=!host;$('exit').onclick=()=>emit('PORTAL_EXIT_REQUEST');document.body.classList.toggle('scare',!won);emit('GAME_OVER',{won,boards:placed})
}
function pause(){
  if(mode!=='play'&&mode!=='saw')return;resumeMode=mode;mode='paused';keys.clear();sawDown=false;if(document.pointerLockElement===canvas)document.exitPointerLock();$('sawHud').hidden=true;$('hud').hidden=true;$('overlay').hidden=false;
  $('overline').textContent='TURNO PAUSADO';$('endTitle').textContent='Escute.';$('endText').textContent='A serraria está quieta por enquanto. O tempo parou.';$('again').textContent='Voltar ao turno';$('again').onclick=resume;$('exit').hidden=!host;$('exit').textContent='Voltar às portas';$('exit').onclick=()=>emit('PORTAL_EXIT_REQUEST');emit('GAME_PAUSED')
}
function resume(){
  if(mode!=='paused')return;mode=resumeMode;$('overlay').hidden=true;$('hud').hidden=false;$('sawHud').hidden=mode!=='saw';startAudio();setPointerLock();lastTime=performance.now();emit('GAME_RESUMED')
}
function horizontalDistance(x,z,target){return Math.hypot(player.x-x,player.z-z)}
function nearestAction(){
  const atDoor=horizontalDistance(doorPosition.x,doorPosition.z)<2.75,atSaw=horizontalDistance(sawPosition.x,sawPosition.z)<2.5;
  if(carrying&&atDoor)return 'door';
  if(!carrying&&atSaw)return 'saw';
  if(carrying)return 'carry';
  if(cutCount>=3)return 'door';
  if(atDoor)return 'need-wood';
  return 'none'
}
function updatePrompt(){
  if(mode==='saw'){$('prompt').textContent='A serra está no corte. Mantenha o botão esquerdo pressionado e mova o mouse de um lado para o outro.';return}
  const action=nearestAction();
  $('prompt').textContent=action==='saw'?'[ E ] Preparar a tora na bancada':action==='door'?'[ E ] Pregar a tábua na barricada':action==='carry'?'Leve a tábua até a porta no fundo da serraria':action==='need-wood'?'A barricada precisa de tábuas. A bancada está do outro lado da serraria.':''
}
function interact(){
  if(mode==='saw'){mode='play';sawDown=false;$('sawHud').hidden=true;toast('Corte interrompido. A madeira continua na bancada.');updatePrompt();return}
  if(mode!=='play')return;
  const action=nearestAction();
  if(action==='saw'){
    if(cutCount>=3)return toast('Não restam toras na bancada.');
    mode='saw';sawProgress=0;lastDirection=0;sawDown=false;$('sawHud').hidden=false;$('sawFill').style.width='0%';updatePrompt();sound(78,.2,.09);return
  }
  if(action==='door'){
    if(!carrying)return toast('Corte uma tábua na bancada primeiro.');
    world.placeBoard(placed);placed++;carrying=false;world.setCarrying(false);$('woodCount').textContent=placed+' / 3';danger=Math.max(2,danger-13);flash=.15;startAudio();sound(98,.25,.18,'square');toast('Tábua pregada · '+placed+'/3',1.8);
    if(placed>=3){setTimeout(()=>showEnd(true),850);return}
    updatePrompt();return
  }
  if(action==='need-wood')return toast('Sem uma tábua, não há barricada. Vá até a bancada e serre a próxima tora.');
  if(action==='carry')return toast('A porta está atrás de você. Procure a moldura de madeira no fundo.');
  toast('Procure a bancada com as toras. Aproxime-se e aperte E.')
}
function finishCut(){
  if(mode!=='saw'||sawProgress<1)return;
  mode='play';sawDown=false;$('sawHud').hidden=true;world.cutLog(cutCount);cutCount++;carrying=true;world.setCarrying(true);
  danger=Math.min(96,danger+8);flash=.3;world.setSaw(0);sound(72,.42,.2,'sawtooth');toast('Tábua cortada! Leve-a até a porta e aperte E.',2.6);updatePrompt()
}
function pointerMove(e){
  let dx=0,dy=0;
  if(document.pointerLockElement===canvas){dx=e.movementX;dy=e.movementY}
  else if(lastPointerX!==null){dx=e.clientX-lastPointerX;dy=e.clientY-(pointerMove.lastY||e.clientY)}
  lastPointerX=e.clientX;pointerMove.lastY=e.clientY;
  if(mode==='saw'&&sawDown){
    const direction=Math.sign(dx);if(direction&&Math.abs(dx)>5&&direction!==lastDirection){lastDirection=direction;sawProgress=Math.min(1,sawProgress+Math.min(Math.abs(dx)/115,.22));$('sawFill').style.width=(sawProgress*100)+'%';world.setSaw(sawProgress);danger=Math.min(98,danger+.16);sound(115+Math.random()*38,.09,.045,'sawtooth');if(sawProgress>=1)finishCut()}
    return
  }
  if(mode==='play'&&(document.pointerLockElement===canvas||(e.buttons&1))){yaw-=dx*.0023;pitch=Math.max(-1.25,Math.min(1.25,pitch-dy*.0019))}
}
function movePlayer(dt){
  if(mode!=='play')return false;
  const w=keys.has('w')||keys.has('arrowup'),s=keys.has('s')||keys.has('arrowdown'),a=keys.has('a')||keys.has('arrowleft'),d=keys.has('d')||keys.has('arrowright');
  if(!w&&!s&&!a&&!d)return false;
  forward.set(-Math.sin(yaw),0,-Math.cos(yaw));right.set(Math.cos(yaw),0,-Math.sin(yaw));move.set(0,0,0);
  if(w)move.add(forward);if(s)move.sub(forward);if(d)move.add(right);if(a)move.sub(right);move.normalize();
  const speed=keys.has('shift')?5.15:3.55,step=speed*dt,nx=player.x+move.x*step,nz=player.z+move.z*step;
  const blocked=(x,z)=>Math.abs(x-5.85)<2.35&&Math.abs(z+1.55)<1.4;
  if(Math.abs(nx)<9.15&&!blocked(nx,player.z))player.x=nx;
  if(nz>-8.95&&nz<9&&!blocked(player.x,nz))player.z=nz;
  return true
}
function gameTick(now){
  requestAnimationFrame(gameTick);const dt=Math.min(.05,Math.max(0,(now-lastTime)/1000));lastTime=now;
  if(mode==='play'||mode==='saw'){
    elapsed+=dt;danger=Math.min(100,danger+dt*.245);flash=Math.max(0,flash-dt*1.6);
    if(elapsed>=240){showEnd(false);return}
    const moving=movePlayer(dt),camera=world.camera;
    camera.position.set(player.x,1.68+(moving?Math.sin(now*.012)*.035:0),player.z);
    const shake=danger>63?(Math.random()-.5)*(danger-63)*.00055:0;camera.rotation.set(pitch+shake,yaw,0,'YXZ');
    $('clock').textContent=(function(){const m=Math.floor(elapsed/240*360);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')})();
    $('threatFill').style.width=danger+'%';document.body.classList.toggle('scare',danger>72);
    const next=Math.floor(danger/20);if(next>gameTick.lastThreat&&next>0){gameTick.lastThreat=next;toast(next>=4?'A porta geme. Termine a barricada!':next>=3?'A sombra está dentro da serraria.':'Algo se moveu do lado de fora.',2.4);sound(54,.6,.11)}
    if(moving){gameTick.step+=dt;if(gameTick.step>.43){gameTick.step=0;sound(58,.06,.025)}}
    if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$('toast').classList.remove('show')}
    updatePrompt();world.update(dt,{danger,sawing:mode==='saw',sawProgress,carrying,flash})
  }else if(mode!=='intro'&&mode!=='help'&&mode!=='paused'&&mode!=='won'&&mode!=='lost')world.update(dt,{danger,sawing:false,sawProgress,carrying,flash:0})
  else if(mode==='paused'||mode==='intro'||mode==='help')world.update(dt,{danger,sawing:false,sawProgress,carrying,flash:0})
}
gameTick.lastThreat=0;gameTick.step=0;
$('start').onclick=begin;$('how').onclick=controls;
$('again').onclick=begin;$('exit').onclick=()=>emit('PORTAL_EXIT_REQUEST');
canvas.addEventListener('click',()=>{if(mode==='play'&&!document.pointerLockElement)setPointerLock()});
canvas.addEventListener('mousedown',e=>{if(mode==='saw'&&e.button===0){e.preventDefault();sawDown=true;lastDirection=0}});
addEventListener('mouseup',e=>{if(e.button===0)sawDown=false});
canvas.addEventListener('pointermove',pointerMove);canvas.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{
  const key=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(key))keys.add(key);
  if(key==='escape'){e.preventDefault();if(mode==='play'||mode==='saw')pause();else if(mode==='paused'&&document.pointerLockElement!==canvas)resume();return}
  if(key==='e'&&!e.repeat){e.preventDefault();interact()}
  if(mode==='play'&&key===' '){e.preventDefault();keys.add('shift')}
});
addEventListener('keyup',e=>{const key=e.key.toLowerCase();keys.delete(key);if(key===' ')keys.delete('shift')});
addEventListener('blur',()=>{keys.clear();if(mode==='play'||mode==='saw')pause()});
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement!==canvas&&(mode==='play'||mode==='saw'))pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(mode==='play'||mode==='saw'))pause()});
addEventListener('message',e=>{const m=e.data;if(!host||e.source!==parent||e.origin!==host||!m||m.gameId!==gameId||m.version!==version||m.session!==session)return;if(m.type==='PORTAL_PAUSE'&&(mode==='play'||mode==='saw'))pause();if(m.type==='PORTAL_RESUME'&&mode==='paused')resume()});
lastTime=performance.now();emit('GAME_READY');requestAnimationFrame(gameTick)
