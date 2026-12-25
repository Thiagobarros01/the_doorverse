'use strict';
const $=id=>document.getElementById(id), modal=$('modal'), keys=new Set(), held=new Map();
const gameId='house-cat',version='1.0.0',session=new URLSearchParams(location.search).get('session');
const host=parent!==window&&document.referrer?new URL(document.referrer).origin:'';
function emit(type,extra={}){if(/^https?:\/\//.test(host))parent.postMessage({type,gameId,version,session,...extra},host)}
let draw;
try{draw=makeHome($('world'))}catch{document.querySelector('#modal section').innerHTML='<h1>Cadê o Pudim?</h1><p>Este jogo precisa de WebGL. Ative a aceleração gráfica do navegador para entrar na casa.</p>';modal.showModal();throw Error('WebGL unavailable')}
function load(key){try{return localStorage.getItem(gameId+key)}catch{return null}}
function save(key,value){try{localStorage.setItem(gameId+key,value)}catch{}}
let muted=load('.mute')==='true',best=Number(load('.best'))||0,audio;
function unlock(){try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
function sound(kind){
  if(!audio||muted)return;const now=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain();
  const [start,end,duration,type]={meow:[490,315,.38,'triangle'],jump:[205,420,.13,'sine'],paw:[185,52,.11,'triangle'],crash:[360,46,.27,'sawtooth'],purr:[82,64,.6,'triangle'],key:[720,490,.09,'square']}[kind];
  osc.type=type;osc.frequency.setValueAtTime(start,now);if(kind==='meow')osc.frequency.linearRampToValueAtTime(740,now+.12);
  osc.frequency.exponentialRampToValueAtTime(end,now+duration);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(kind==='crash'?.065:.09,now+.014);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
  osc.connect(gain).connect(audio.destination);osc.start();osc.stop(now+duration+.01);osc.onended=()=>{osc.disconnect();gain.disconnect()}
}
function initial(){return {t:0,x:2,y:0,vy:0,face:-1,walk:false,stride:0,ground:'floor',swat:0,mew:0,nap:false,
  scratches:0,typed:false,cup:false,cupAge:0,ride:0,taxi:false,robot:-4,human:-4,humanGoal:-4,humanSpeed:0,reaction:0,
  yarn:-4.5,yarnV:0,effect:0,fx:0,fy:0,elapsed:0,meows:0,free:false,cooldown:0,speech:0,room:'',
  phase:1,rivalX:12,rivalState:'approach',rivalTimer:0,rivalHits:0,paws:3}}
let s=initial(),mode='intro',last=0;
function clearInput(){keys.clear();held.clear()}
function showDialog(label,title,copy,actions){clearInput();$('label').textContent=label;$('title').textContent=title;$('copy').textContent=copy;$('buttons').replaceChildren();
  for(const [i,[text,action]] of actions.entries()){const b=document.createElement('button');b.textContent=text;if(i===0)b.className='primary';b.onclick=()=>{unlock();action()};$('buttons').append(b)}
  if(!modal.open)modal.showModal();$('buttons').firstChild.focus()}
function intro(){mode='intro';showDialog('Universo 002 · Simulador de gato','Dono da Casa','Você é Pudim. Bagunce a casa, tire uma soneca na caixa e, quando Tigrão aparecer, dispute o sofá numa briga de brincadeira.',[['Virar gato',start],['Como brincar',()=>help(intro)]])}
function help(back){showDialog('Controles','Manual do Pudim','Ande com A/D ou ← →. Espaço pula, E dá uma patada e M faz miau. No celular, segure uma seta e toque na ação com outro dedo. Na fase 2, pule o bote do Tigrão e aperte E quando ele errar.',[['Entendi',back]])}
function play(){mode='play';if(modal.open)modal.close();for(const id of ['controls','mission','pause'])$(id).hidden=false}
function start(){s=initial();play();say('Pudim acordou. A paz acabou.',2.8);hud();emit('GAME_STARTED')}
function pause(){if(mode!=='play')return;mode='paused';clearInput();emit('GAME_PAUSED');pauseSheet()}
function resume(){play();emit('GAME_RESUMED')}
function pauseSheet(){const fight=s.phase===2;showDialog(fight?'Disputa pausada':'Pausa',fight?'Patinhas descansando?':'Soneca rápida?',fight?'Tigrão está esperando para continuar a disputa.':'O humano está aproveitando o sossego.',[['Voltar à casa',resume],['Como brincar',()=>help(pauseSheet)],[muted?'Ligar som':'Desligar som',()=>{muted=!muted;save('.mute',muted);pauseSheet()}]])}
function done(){return Number(s.scratches>=3)+Number(s.typed)+Number(s.cup)+Number(s.taxi)}
function clockTime(seconds){return Math.floor(seconds/60)+'min '+Math.floor(seconds%60)+'s'}
function finish(){
  if(s.phase===1){startFight();return}
  finishFight()
}
function startFight(){
  s.phase=2;s.x=3.4;s.y=0;s.vy=0;s.ground='floor';s.face=1;s.rivalX=12;s.rivalState='approach';s.rivalTimer=0;s.rivalHits=0;s.paws=3;s.nap=false;s.free=false;
  play();sound('meow');say('Tigrão chegou! Ele quer o sofá. Desvie do bote e dê uma patada quando ele errar.',4);hud();emit('PHASE_CHANGED',{phase:2})
}
function finishFight(){
  if(mode==='result')return;
  s.nap=true;mode='result';const seconds=Math.max(1,Math.ceil(s.elapsed));best=best?Math.min(best,seconds):seconds;save('.best',best);sound('purr');emit('GAME_OVER',{score:7,seconds});
  const actions=[['Revanche',startFight],['Outro dia',start],['Continuar brincando',()=>{s.free=true;s.nap=false;play();hud()}]];
  actions.push([host?'Voltar às portas':'Menu',()=>{if(host)emit('PORTAL_EXIT_REQUEST');else intro()}]);
  showDialog('Fase 2 · Briga de brincadeira','Dupla de bagunceiros!','Pudim venceu a disputa de patadas com Tigrão. Nenhum gato se machucou — o sofá só ficou mais amassado. Seu melhor tempo é '+clockTime(best)+'.',actions)
}
function loseFight(){
  if(mode==='result')return;
  mode='result';sound('purr');const actions=[['Tentar de novo',startFight],['Outro dia',start]];
  actions.push([host?'Voltar às portas':'Menu',()=>{if(host)emit('PORTAL_EXIT_REQUEST');else intro()}]);
  showDialog('Fase 2 · Pausa para lamber as patas','Tigrão ficou com o sofá','Você levou três trombadas de brincadeira. Recupere as patas e tente de novo.',actions);emit('GAME_OVER',{won:false,phase:2})
}
function say(text,time=2.6){$('speech').textContent=text;$('speech').hidden=false;s.speech=time}
function react(x,text){s.humanGoal=x;s.reaction=2.7;say('Humano: “'+text+'”');s.effect=1;s.fx=s.x;s.fy=s.y+1}
function meow(){if(mode!=='play'||s.mew>.28)return;s.nap=false;s.meows++;s.mew=1;sound('meow');react(s.x,['Eu já coloquei ração!','Sim, senhor proprietário.','Você me chamou só pra isso?'][((s.meows-1)%3)])}
function jump(){if(mode!=='play'||!s.ground)return;s.nap=false;s.ground=null;s.vy=8.8;sound('jump')}
function paw(){if(mode!=='play'||s.cooldown>0)return;s.cooldown=.27;s.swat=1;s.nap=false;sound('paw');
  if(s.phase===2){fightPaw();return}
  if(Math.abs(s.x-8.65)<1.32&&Math.abs(s.y-1.64)<.7&&!s.cup){s.cup=true;sound('crash');react(8.6,'Era a minha caneca favorita!')}
  else if(Math.abs(s.x+.7)<2.13&&s.y<1.38){s.scratches=Math.min(3,s.scratches+1);react(-.7,s.scratches===3?'Agora é um sofá desfiado. Chiquérrimo.':'Pudim! Esse sofá ainda tem etiqueta!')}
  else if(Math.abs(s.x+8)<1.15&&Math.abs(s.y-1.85)<.65){typeReport()}
  else if(Math.abs(s.x-s.yarn)<1.35&&s.y<.7){s.yarnV=s.face*6;say('Novelo em fuga!')}
  else if(Math.abs(s.x-3.4)<.92&&s.y<.7){if(done()===4)finish();else say('A caixa é ótima. Mas ainda tem coisa pra aprontar.')}
  else if(Math.abs(s.x-s.human)<1.1){react(s.x,'Ai, meu cadarço!')}
  else say('Uma patada no ar. Foi de propósito.',1.1);
  hud()
}
function typeReport(){if(s.typed)return;s.typed=true;sound('key');react(-8,'Você enviou “jjjjjj” pro meu chefe?!')}
function fightPaw(){
  const distance=Math.abs(s.x-s.rivalX);
  if(distance<1.9&&s.rivalState==='open'){
    s.rivalHits++;s.rivalState='stun';s.rivalTimer=0;s.rivalX+=Math.sign(s.rivalX-s.x||1)*.28;s.effect=1;s.fx=s.x;s.fy=s.y+.9;
    say('Patada certeira! Disputa '+s.rivalHits+'/3.',1.4);hud();if(s.rivalHits>=3)setTimeout(finishFight,550);return
  }
  if(distance>2.2)say('Chegue mais perto do Tigrão.',1.4);
  else say(s.rivalState==='windup'?'Pule o bote primeiro!':'Espere o Tigrão errar e acerte no intervalo.',1.4)
}
function fightStep(dt){
  const distance=Math.abs(s.x-s.rivalX);s.rivalTimer+=dt;
  if(s.rivalState==='approach'){
    if(distance>1.5)s.rivalX+=Math.sign(s.x-s.rivalX)*1.75*dt;
    else{s.rivalState='windup';s.rivalTimer=0;say('Tigrão levantou a pata! Pule agora!',1.5)}
  }else if(s.rivalState==='windup'&&s.rivalTimer>=.82){
    if(s.y>.38||distance>1.85){s.rivalState='open';s.rivalTimer=0;say('Ele errou! Aproxime-se e aperte E.',1.15);sound('jump')}
    else{s.paws--;s.rivalState='recover';s.rivalTimer=0;s.x+=Math.sign(s.x-s.rivalX||-1)*.34;sound('paw');say('Paf! Só uma trombada de brincadeira. Patas restantes: '+s.paws,1.3);if(s.paws<=0)loseFight()}
  }else if((s.rivalState==='open'&&s.rivalTimer>1.05)||((s.rivalState==='stun'||s.rivalState==='recover')&&s.rivalTimer>.62)){
    s.rivalState='approach';s.rivalTimer=0
  }
}
function jobs(){return [
  {x:-.7,finished:s.scratches>=3,text:'Arranhe o sofá com a pata ('+s.scratches+'/3).'},
  {x:8.65,finished:s.cup,text:'Pule na mesa e empurre a caneca.'},
  {x:-8,finished:s.typed,text:'Pise no teclado do escritório.'},
  {x:s.robot,finished:s.taxi,text:'Pule no aspirador e pegue carona.'}
]}
function hud(){
  const room=s.x< -4.35?'Escritório':s.x>4.35?'Cozinha':'Sala';
  if(room!==s.room){$('room').textContent=room;s.room=room}
  if(s.phase===2){
    $('counter').textContent='Disputa · '+s.rivalHits+'/3 · Patas '+s.paws;
    const arrow=Math.abs(s.rivalX-s.x)<1.5?'':s.rivalX>s.x?' →':' ←';
    $('hint').textContent=s.rivalState==='windup'?'Tigrão vai atacar: pule ou recue!':s.rivalState==='open'?'Ele errou: chegue perto e aperte E!':'Aproxime-se. Desvie do bote e contra-ataque com E.'+arrow;
    $('paw').textContent='Patada';return
  }
  const remaining=jobs().filter(j=>!j.finished).sort((a,b)=>Math.abs(a.x-s.x)-Math.abs(b.x-s.x));
  const target=remaining[0]||{x:3.4,text:'Entre na caixa e toque em Deitar.'};
  const arrow=Math.abs(target.x-s.x)<1.25?'':target.x>s.x?' →':' ←';
  $('counter').textContent=s.free?'Casa livre':'Travessuras · '+done()+'/4';
  $('hint').textContent=s.free?'Explore, mie e brinque com o novelo.':target.text+arrow;
  $('paw').textContent=Math.abs(s.x-3.4)<.92&&done()===4?'Deitar':'Patada';
}
function step(dt){
  s.t+=dt;s.elapsed+=dt;s.cooldown=Math.max(0,s.cooldown-dt);s.swat=Math.max(0,s.swat-dt*3.8);s.mew=Math.max(0,s.mew-dt*2);s.effect=Math.max(0,s.effect-dt*1.6);
  s.reaction=Math.max(0,s.reaction-dt);s.speech-=dt;if(s.speech<=0)$('speech').hidden=true;
  const prevRobot=s.robot;s.robot=-3.8+Math.sin(s.t*.52)*1.6;
  if(s.ground==='robot')s.x+=s.robot-prevRobot;
  const heldDirs=[...held.values()];const dir=Number(keys.has('arrowright')||keys.has('d')||heldDirs.includes(1))-Number(keys.has('arrowleft')||keys.has('a')||heldDirs.includes(-1));
  s.x=Math.min(12.1,Math.max(-12.1,s.x+dir*4.3*dt));s.walk=dir!==0;if(dir){s.face=dir;s.stride+=dt*12;s.nap=false}
  const surfaces=[...Object.entries(furniture).map(([id,f])=>({id,...f})),{id:'robot',x:s.robot,half:.62,top:.38}].filter(f=>Math.abs(f.x-s.x)<=f.half+.12);
  if(s.ground&&s.ground!=='floor'&&!surfaces.some(f=>f.id===s.ground))s.ground=null;
  if(!s.ground){const prior=s.y;s.vy-=18*dt;s.y+=s.vy*dt;
    if(s.vy<=0){const landing=surfaces.filter(f=>prior>=f.top-.04&&s.y<=f.top).sort((a,b)=>b.top-a.top)[0];
      if(landing){s.y=landing.top;s.ground=landing.id;s.vy=0}else if(s.y<=0){s.y=0;s.ground='floor';s.vy=0}}
  }
  if(s.ground==='desk'&&Math.abs(s.x+8)<.58&&!s.typed)typeReport();
  if(s.ground==='robot'&&!s.taxi){s.ride+=dt;if(s.ride>=1.6){s.taxi=true;react(s.x,'O aspirador virou táxi de gato.')}}else if(!s.taxi)s.ride=0;
  if(s.cup)s.cupAge=Math.min(2,s.cupAge+dt);
  s.yarn+=s.yarnV*dt;s.yarnV*=Math.exp(-dt*1.65);if(Math.abs(s.yarn)>11.8){s.yarn=Math.sign(s.yarn)*11.8;s.yarnV*=-.6}
  if(s.reaction<=0&&Math.abs(s.human-s.humanGoal)<.22)s.humanGoal=s.humanGoal>0?-7.4:7.4;
  const delta=s.humanGoal-s.human;s.humanSpeed=Math.min(s.reaction>0?2.7:1.12,Math.abs(delta)*3);s.human+=Math.sign(delta)*s.humanSpeed*dt;
  if(s.phase===2)fightStep(dt);
  hud()
}
for(const [id,dir] of [['left',-1],['right',1]]){
  const el=$(id);el.onpointerdown=e=>{e.preventDefault();unlock();el.setPointerCapture(e.pointerId);held.set(e.pointerId,dir)};
  el.onlostpointercapture=e=>held.delete(e.pointerId);
}
for(const [id,fn] of [['jump',jump],['paw',paw],['meow',meow],['pause',pause]])$(id).onclick=()=>{unlock();fn()};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(mode!=='play'){if(k==='escape'&&mode==='paused'){e.preventDefault();resume()}return}
  if(!['a','d','arrowleft','arrowright',' ','e','m','escape'].includes(k))return;e.preventDefault();unlock();keys.add(k);if(e.repeat)return;
  if(k===' ')jump();if(k==='e')paw();if(k==='m')meow();if(k==='escape')pause()
});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
modal.oncancel=e=>{e.preventDefault();if(mode==='paused')resume()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});addEventListener('blur',()=>{clearInput();if(mode==='play')pause()});
addEventListener('message',e=>{const m=e.data;if(e.source!==parent||e.origin!==host||!m||m.session!==session||m.gameId!==gameId||m.version!==version)return;if(m.type==='PORTAL_PAUSE')pause();if(m.type==='PORTAL_RESUME'&&mode==='paused')resume()});
function frame(now){requestAnimationFrame(frame);if(document.hidden||now-last<15)return;const dt=Math.min(.045,(now-last)/1000);last=now;if(mode==='play')step(dt);draw(s,dt)}
intro();emit('GAME_READY');requestAnimationFrame(frame);

