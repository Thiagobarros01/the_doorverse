'use strict';
const $=id=>document.getElementById(id), panel=$('panel'),hud=$('hud'),dialog=$('dialog'),keys=new Set();
const gameId='skydive-first-jump',version='1.0.0',embedded=parent!==window;
const parentOrigin=embedded && document.referrer ? new URL(document.referrer).origin : '';
const session=new URLSearchParams(location.search).get('session');
function emit(type,data={}){if(embedded && /^https?:\/\//.test(parentOrigin))parent.postMessage({type,gameId,version,session,...data},parentOrigin)}
function read(key,defaults){try{return {...defaults,...JSON.parse(localStorage.getItem(gameId+key))}}catch{return {...defaults}}}
function save(key,value){try{localStorage.setItem(gameId+key,JSON.stringify(value))}catch{}}
const prefs=read('.prefs',{music:55,effects:65,mute:false,quality:navigator.hardwareConcurrency<=4?'Baixa':'Média'}),stats=read('.stats',{jumps:0,best:0});
const sound=createAudio(prefs);let world;
try{world=createWorld($('world'));world.quality(prefs.quality)}catch{panel.innerHTML='<h2>O céu precisa de WebGL</h2><p>Ative a aceleração gráfica no navegador ou abra o jogo em outro dispositivo.</p>';throw new Error('WebGL unavailable')}
const s={stage:'menu',age:0,t:0,gear:0,alt:0,x:4,z:9,dx:0,motion:0,speaker:-1};
let paused=false,dialogPaused=false,stickX=0,stickY=0,drag=null,oldPad=[],padX=0,padY=0,utterance='',nextLine=0;
const equipment=['Vestir macacão','Colocar capacete','Ajustar óculos','Conferir mochila'];
const people=[
 {name:'Lia',role:'instrutora',lines:['A pista é nossa. Vamos juntos até a asa.','Quando a porta abrir, você decide.','Na queda, acompanhe a faixa do altímetro.']},
 {name:'Bento',role:'estreante',lines:['Minhas pernas já estão tremendo.','Será que dá pra ver o hangar lá de cima?','Eu contei essas fivelas umas três vezes.']},
 {name:'Sol',role:'veterana',lines:['Viu a neve nas agulhas?','Da janela dá pra ver o vale inteiro.','Eu sempre volto por essa vista.']}
];
function chatter(){const prior=s.speaker;s.speaker=(Math.max(0,prior)+1+Math.floor(Math.random()*2))%3;const npc=people[s.speaker];utterance=npc.name+' · “'+npc.lines[Math.floor(Math.random()*npc.lines.length)]+'”';nextLine=s.t+4.4}
function button(label,action,primary=false){const b=document.createElement('button');b.textContent=label;if(primary)b.className='primary';b.onclick=()=>{sound.start();action()};return b}
function card(tag,title,copy,buttons=[]){panel.replaceChildren();const eye=document.createElement('div');eye.className='eyebrow';eye.textContent=tag;const heading=document.createElement('h2');heading.textContent=title;const p=document.createElement('p');p.textContent=copy;panel.append(eye,heading,p);const actions=document.createElement('div');actions.className='actions';for(const [i,args] of buttons.entries())actions.append(button(args[0],args[1],i===0));panel.append(actions)}
function go(stage){s.stage=stage;s.age=0;keys.clear();stickX=stickY=0;$('stick').firstElementChild.style.transform='';drag=null;if(['gear','board','takeoff','climb','wait'].includes(stage))chatter();render()}
function start(){Object.assign(s,{gear:0,follow:false,x:4,z:9,alt:0,elapsed:0,fallTime:0,opening:0,travel:0,wind:Math.random()*6.28,dx:0,motion:0,assisted:false});emit('GAME_STARTED');go('gear')}
function exitGame(){if(embedded)emit('PORTAL_EXIT_REQUEST');else go('menu')}
function jump(){s.alt=3200;s.x=8+Math.random()*12;s.z=-12;s.speed=22;go('fall');sound.cue(310)}
function deploy(auto=false){if(s.stage!=='fall')return;s.opening=s.alt;s.assisted=auto;s.glideStart=Math.hypot(26-s.x,-28-s.z);go('glide');sound.cue(96)}
function finish(){s.distance=Math.hypot(26-s.x,-28-s.z);s.accuracy=Math.max(0,1-s.distance/65);const timing=Math.max(0,1-Math.max(0,750-s.opening,s.opening-1350)/1350);
  const efficiency=Math.min(1,(s.glideStart+3)/(s.travel+s.distance+3));s.score=Math.round(1000*(.51*s.accuracy+.33*timing+.16*efficiency)*(s.assisted?.85:1));s.grade=s.distance<=3&&s.score>=900?'Pouso perfeito':s.score>=820?'Excelente':s.score>=670?'Muito bom':s.score>=500?'Bom':'Precisa melhorar';stats.jumps++;stats.best=Math.max(stats.best,s.score);save('.stats',stats);emit('GAME_OVER',{score:s.score});go('result')}
function openSheet(html){dialogPaused=!paused&&s.stage!=='menu'&&s.stage!=='result';if(dialogPaused)setPause(true);$('sheet').innerHTML=html;dialog.showModal()}
function settings(){openSheet('<h2>Configurações</h2><label>Música <input id="music" type="range" min="0" max="100"></label><label>Efeitos <input id="effects" type="range" min="0" max="100"></label><label>Gráficos <select id="quality"><option>Baixa</option><option>Média</option><option>Alta</option></select></label>');for(const k of ['music','effects','quality']){$(k).value=prefs[k];$(k).oninput=()=>{prefs[k]=k==='quality'?$(k).value:+$(k).value;save('.prefs',prefs);sound.level();if(k==='quality')world.quality(prefs[k]);else if(k==='effects')sound.cue(460)}}}
function help(){openSheet('<h2>Como jogar</h2><p>Vista cada peça do equipamento e caminhe até o avião. A decisão de saltar é sua.</p><p>Use WASD, setas, analógico ou arraste o controle na tela. Na queda, abra o paraquedas entre 1.350 e 750 m com Espaço, botão A ou o botão na tela.</p><p>Na planagem, siga a seta até o alvo. Esc ou Start pausa a partida.</p>')}
function records(){openSheet('<h2>Estatísticas</h2><p>Saltos concluídos · '+stats.jumps+'</p><p>Recorde pessoal · '+stats.best+' pontos</p>')}
$('close').onclick=()=>dialog.close();dialog.onclose=()=>{if(dialogPaused){dialogPaused=false;setPause(false)}};
function setPause(value){if(['menu','result'].includes(s.stage)||paused===value)return;paused=value;keys.clear();drag=null;stickX=stickY=0;emit(value?'GAME_PAUSED':'GAME_RESUMED');render()}
$('pause').onclick=()=>setPause(!paused);function muteLabel(){$('mute').textContent=prefs.mute?'Som desligado':'Som ligado'}
$('mute').onclick=()=>{prefs.mute=!prefs.mute;sound.start();sound.level();save('.prefs',prefs);muteLabel()};muteLabel();
function render(){const stage=s.stage;document.body.dataset.stage=stage;document.body.dataset.ready='false';const active=['fall','glide','walk'].includes(stage)&&!paused;
  document.body.classList.toggle('play',active);$('stick').hidden=!active;hud.hidden=paused||!['fall','glide','walk','board','takeoff','climb','choice','wait'].includes(stage);
  $('pause').hidden=['menu','result'].includes(stage);$('pause').textContent=paused?'Continuar':'Pausar';
  if(paused){card('Expedição em pausa','Respire um pouco.','',[['Continuar',()=>setPause(false)],['Configurações',settings],['Sair da partida',()=>{setPause(false);exitGame()}]]);return}
  switch(stage){
    case 'menu':card('Vale das Agulhas','SKYDIVE','Pule entre as nuvens e acerte o alvo lá embaixo!',[['Jogar agora',start],['Como jogar',help],['Configurações',settings]]);panel.querySelector('h2').outerHTML='<h1>SKYDIVE<small>Primeiro salto</small></h1>';break;
    case 'gear':card('Equipamento · '+s.gear+' de 4','Vamos nos vestir?',['Primeiro, vista o macacão de salto.','Agora é a vez do capacete!','Coloque os óculos para enxergar no vento.','Confira a mochila do paraquedas. Tudo pronto?'][s.gear],[[equipment[s.gear],()=>{s.gear++;sound.cue(390+s.gear*80);if(s.gear===4)go('walk');else render()}]]);break;
    case 'walk':card('Na pista','Vamos até o avião!','Use as setas, arraste o controle ou siga a instrutora.',[['Seguir a Lia',()=>{s.follow=true}]]);break;
    case 'board':case 'takeoff':case 'climb':card('03 / A bordo',{board:'Pela janela',takeoff:'Decolagem',climb:'Subindo entre as nuvens'}[stage],utterance);break;
    case 'choice':card('04 / Porta aberta','Vai saltar?','Lia abre a porta. O vale inteiro cabe na sua visão.',[['Quero saltar',jump],['Prefiro não saltar',()=>go('wait')]]);break;
    case 'wait':card('04 / Voo panorâmico','A vista também é sua.',utterance,[['Agora quero saltar',jump],['Encerrar o passeio',exitGame]]);break;
    case 'fall':card('Queda livre','Olhe o altímetro!','Toque no botão quando aparecer «Abra agora!».',[['Abrir paraquedas',()=>deploy()]]);break;
    case 'glide':card('Paraquedas aberto','Mire no alvo!',s.assisted?'Reserva aberta. Siga a seta até o centro.':'Compense o vento e siga a seta até o centro.');break;
    case 'land':card('07 / Chegada','Pés no chão.','');break;
    case 'result':card('Relatório de salto   /   '+s.score+' pontos',s.grade,'Salto de 3.200 m · '+Math.round(s.elapsed)+' s de experiência · abertura a '+Math.round(s.opening)+' m · pouso a '+s.distance.toFixed(1).replace('.',',')+' m do centro · precisão '+Math.round(s.accuracy*100)+'%.',[['Saltar novamente',start],['Estatísticas',records],[embedded?'Voltar ao portal':'Menu inicial',exitGame]]);break;
  }
}
function direction(x,z){return ['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(Math.atan2(x,-z)/(Math.PI/4))+8)%8]}
function update(dt){s.age+=dt;s.t+=dt;if(!['menu','result'].includes(s.stage))s.elapsed+=dt;
  const stage=s.stage,ax=stickX+padX+Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft')),az=stickY+padY+Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup')),len=Math.max(1,Math.hypot(ax,az));s.dx=ax/len;let dz=az/len;s.motion=Math.min(1,Math.hypot(ax,az));
  if(['board','takeoff','climb','wait','gear'].includes(stage)&&s.t>=nextLine){chatter();render()}
  if(stage==='walk'){
    if(s.motion>0)s.follow=false;
    if(s.follow){const distance=Math.max(1,Math.hypot(s.x,s.z+10));s.dx=-s.x/distance;dz=(-10-s.z)/distance;s.motion=1}
    s.x=Math.max(-28,Math.min(28,s.x+s.dx*6*dt));s.z=Math.max(-50,Math.min(35,s.z+dz*6*dt));const dist=Math.hypot(s.x,s.z+10);hud.textContent='AVIÃO  '+direction(-s.x,-10-s.z)+'  '+Math.round(dist)+' m';if(dist<4.5)go('board')}
  if(stage==='board'&&s.age>3)go('takeoff');
  if(stage==='takeoff'||stage==='climb'){s.alt=Math.min(3200,s.alt+dt*(stage==='takeoff'?85:345));if(stage==='takeoff'&&s.age>5)go('climb');if(s.alt===3200)go('choice')}
  if(['board','takeoff','climb','choice','wait'].includes(stage))hud.textContent='ALTITUDE   '+Math.round(s.alt)+' m';
  if(stage==='fall'||stage==='glide'){
    const free=stage==='fall';if(free)s.fallTime+=dt;s.speed+=(free?1-Math.exp(-dt*.8):1-Math.exp(-dt*2.4))*((free?114:33)-s.speed);
    const windX=Math.sin(s.wind+s.t*.22)*(free?.9:2.1),windZ=Math.cos(s.wind+s.t*.16)*1.15;
    const vx=s.dx*(free?4:8)+windX,vz=dz*(free?4:8)+windZ;s.x=Math.max(-145,Math.min(145,s.x+vx*dt));s.z=Math.max(-145,Math.min(145,s.z+vz*dt));if(!free)s.travel+=Math.hypot(vx,vz)*dt;
    s.alt=Math.max(0,s.alt-s.speed*dt);const dist=Math.hypot(26-s.x,-28-s.z);
    document.body.dataset.ready=String(free&&s.alt<=1350&&s.alt>=750);
    hud.textContent='Altura  '+Math.round(s.alt)+' m\nVEL  '+Math.round(s.speed*3.6)+' km/h\n'+(free?'QUEDA  '+s.fallTime.toFixed(1)+' s\n'+(s.alt>1350?'Espere um pouco…':s.alt>=750?'★ Abra agora!':'Abra já!'):'ALVO  '+(dist<3?'◎':direction(26-s.x,-28-s.z))+'  '+Math.round(dist)+' m\nVENTO  '+direction(windX,windZ)+'  '+Math.round(Math.hypot(windX,windZ)*3.6)+' km/h');
    if(free&&s.alt<=260)deploy(true);else if(!free&&s.alt===0){sound.cue(150);go('land')}
  }if(stage==='land'&&s.age>1.7)finish()
}
function focusStep(delta){const all=[...(dialog.open?dialog:document).querySelectorAll('button,select,input')].filter(b=>b.offsetWidth&&b.offsetHeight);if(all.length)all[(all.indexOf(document.activeElement)+delta+all.length)%all.length].focus()}
function keyboard(e){let k=e.key.toLowerCase();if(dialog.open){if(k.startsWith('arrow')&&document.activeElement.tagName==='BUTTON'){e.preventDefault();focusStep(['arrowup','arrowleft'].includes(k)?-1:1)}return}
  if(['escape','backspace'].includes(k)){e.preventDefault();if(!e.repeat)setPause(!paused);return}
  if(!paused&&['fall','glide','walk'].includes(s.stage)&&(/^(arrow|[wasd]$)/.test(k)||k===' ')){e.preventDefault();keys.add(k);if(k===' '&&!e.repeat)deploy();return}
  if(k.startsWith('arrow')){e.preventDefault();focusStep(['arrowup','arrowleft'].includes(k)?-1:1)}
  if(k==='enter'&&document.activeElement===document.body){e.preventDefault();panel.querySelector('button')?.click()}}
addEventListener('keydown',keyboard);addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>{keys.clear();setPause(true)});document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});
for(const el of [$('stick'),$('world')]){
  el.onpointerdown=e=>{if(paused||!['walk','fall','glide'].includes(s.stage))return;el.setPointerCapture(e.pointerId);const r=el.getBoundingClientRect();drag={id:e.pointerId,x:el===$('stick')?r.left+r.width/2:e.clientX,y:el===$('stick')?r.top+r.height/2:e.clientY};el.onpointermove(e)};
  el.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;const x=e.clientX-drag.x,y=e.clientY-drag.y,len=Math.max(26,Math.hypot(x,y));stickX=x/len;stickY=y/len;$('stick').firstElementChild.style.transform='translate('+stickX*22+'px,'+stickY*22+'px)'};
  el.onlostpointercapture=()=>{drag=null;stickX=stickY=0;$('stick').firstElementChild.style.transform=''}
}
function controller(){let p;try{p=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}padX=padY=0;if(!p){oldPad=[];return}const buttons=p.buttons.map(b=>b.pressed);const edge=i=>buttons[i]&&!oldPad[i];padX=Math.abs(p.axes[0])>.16?p.axes[0]:0;padY=Math.abs(p.axes[1])>.16?p.axes[1]:0;
  if(dialog.open||paused||!['walk','fall','glide'].includes(s.stage)){if(edge(12)||edge(14))focusStep(-1);if(edge(13)||edge(15))focusStep(1)}else{padX+=Number(buttons[15])-Number(buttons[14]);padY+=Number(buttons[13])-Number(buttons[12])}
  if(edge(9)){if(dialog.open)dialog.close();else setPause(!paused)}if(edge(0)){sound.start();if(s.stage==='fall'&&!paused&&!dialog.open)deploy();else (dialog.open?(dialog.contains(document.activeElement)?document.activeElement:$('close')):(document.activeElement?.matches('button')?document.activeElement:panel.querySelector('button')))?.click()}oldPad=buttons}
addEventListener('message',e=>{const m=e.data;if(!embedded||e.source!==parent||e.origin!==parentOrigin||!m||m.session!==session||m.gameId!==gameId||m.version!==version)return;if(m.type==='PORTAL_PAUSE')setPause(true);if(m.type==='PORTAL_RESUME')setPause(false)});
let previous=0;function frame(now){requestAnimationFrame(frame);if(document.hidden||now-previous<(prefs.quality==='Baixa'?32:15))return;const dt=Math.min(.075,(now-previous)/1000);previous=now;controller();if(!paused&&!dialog.open)update(dt);if(s.stage!=='menu')world.draw(s,dt);sound.tick(s.stage,paused||dialog.open)}
render();emit('GAME_READY');if(embedded && new URLSearchParams(location.search).get('play')==='1')start();requestAnimationFrame(frame);


