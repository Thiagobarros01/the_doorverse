import {chapters,FLOOR} from './levels.js';
import {createSound} from './audio.js';
import {createRenderer} from './render.js';

const $ = selector => document.querySelector(selector);
const canvas = $('canvas');
const render = createRenderer(canvas);
const sound = createSound();
const saveKey = 'doorverse:last-light:1';
const session = new URLSearchParams(location.search).get('session');
const held = new Set(), pressed = new Set();
const bindings = {
  ArrowLeft:'left', KeyA:'left', ArrowRight:'right', KeyD:'right',
  ShiftLeft:'run', ShiftRight:'run', ArrowDown:'down', KeyS:'down',
  Space:'jump', ArrowUp:'jump', KeyW:'jump', KeyE:'use', KeyF:'light'
};
const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
let state, mode = 'menu', primaryAction, messageUntil = 0;
let saved = {index:0, solved:false};
try {
  const data = JSON.parse(localStorage.getItem(saveKey));
  if (Number.isInteger(data?.index) && chapters[data.index]) saved = data;
} catch {}

function notify(type) {
  if (parent!==window && session) parent.postMessage({type,session,gameId:'forest-guardian',version:'2.0.0'},location.origin);
}

function save(index,solved=false,complete=false) {
  saved = {index,solved,complete};
  try { localStorage.setItem(saveKey,JSON.stringify(saved)); } catch {}
}

function load(index, solved=false) {
  const chapter = chapters[index], puzzle = chapter.puzzle;
  const platforms = chapter.ledges.map(([x,y,w]) => ({x,y,w, raised:true}));
  let left = 0;
  for (const [start,end] of [...chapter.gaps,[chapter.length,chapter.length]]) {
    platforms.push({x:left,y:FLOOR,w:start-left});
    left = end;
  }
  const crossing = ['boat','rope'].includes(puzzle.type);
  const checkpoint = crossing ? puzzle.to + 24 : (puzzle.items?.at(-1) || puzzle.x) + 44;
  const x = solved ? checkpoint : 88;
  state = {
    index,chapter,puzzle,platforms,checkpoint,solved,time:0,age:0,
    player:{x,y:FLOOR,vx:0,vy:0,face:1,ground:true,crouch:false,light:true,hidden:false,coyote:0},
    dog:{x:x-37,y:FLOOR}, bird:{x:x+39,y:FLOOR-82},
    enemy:{...chapter.threat,face:-1,alert:0,phase:0,disabled:solved && index===9},
    camera:clamp(x-295,0,chapter.length-1000),zoom:1,shake:0,step:0,
    order:0,pull:0,clue:false,flash:0,
    crate:puzzle.crate ? {x:puzzle.crate,y:FLOOR,w:49,h:53} : null,
    boat:puzzle.type==='boat' ? {x:solved?puzzle.to+4:puzzle.x+18, moving:false, arrived:solved} : null
  };
  $('#chapter').textContent = `CAPÍTULO ${String(index+1).padStart(2,'0')} / 10`;
  objective();
}

function objective() {
  const {chapter,solved,player,enemy} = state;
  $('#objective').textContent = solved ? 'Alcance a saída.' : chapter.goal;
  $('#status').textContent = player.hidden ? 'Escondida' : enemy.alert > .8 ? 'Perigo' : player.light ? 'Chama acesa' : 'Chama apagada';
}

function say(message, seconds=5) {
  $('#subtitle').textContent = message;
  messageUntil = state.time + seconds;
}

function panel(nextMode, eyebrow, title, story, label, action) {
  mode = nextMode;
  held.clear();
  pressed.clear();
  const screen = $('#screen');
  screen.hidden = false;
  screen.classList.toggle('cover',mode === 'menu');
  $('#eyebrow').textContent = eyebrow;
  $('#heading').textContent = title;
  $('#story').textContent = story;
  $('#primary').textContent = label;
  $('#restart').hidden = mode !== 'menu' || (!saved.index && !saved.solved && !saved.complete);
  $('#hud').hidden = $('#touch').hidden = $('#pause').hidden = true;
  $('#subtitle').textContent = '';
  primaryAction = action;
  $('#primary').focus({preventScroll:true});
}

function play() {
  const resumed = mode==='pause';
  mode = 'play';
  notify(resumed ? 'GAME_RESUMED' : 'GAME_STARTED');
  $('#screen').hidden = true;
  $('#hud').hidden = $('#touch').hidden = $('#pause').hidden = false;
  canvas.tabIndex = 0;
  canvas.focus({preventScroll:true});
  objective();
}

function intro(index, solved=false) {
  load(index,solved);
  panel('intro',`CAPÍTULO ${index+1} DE 10`,state.chapter.name,state.chapter.story,
    solved ? 'Retomar do checkpoint' : 'Entrar no capítulo',play);
}

function advance() {
  const {index,chapter} = state;
  sound.play('activate');
  if (index === chapters.length-1) {
    save(index,true,true);
    notify('GAME_OVER');
    panel('end','AO AMANHECER','A Última Luz do Rio',chapter.exit,'Jogar novamente',newGame);
    return;
  }
  save(index+1);
  panel('transition',`CAPÍTULO ${index+1} CONCLUÍDO`,chapter.name,chapter.exit,'Continuar',() => intro(index+1));
}

function newGame() {
  save(0);
  intro(0);
}

function die(fell) {
  const {index,solved,enemy} = state;
  const retry = solved && (!state.boat || state.boat.arrived);
  sound.play(fell ? 'splash' : 'fall');
  notify('GAME_OVER');
  panel('dead','A CHAMA SE APAGOU',fell ? 'A corrente levou Lay' : enemy.name + ' encontrou Lay',
    retry ? 'A chama guardou sua passagem pelo último marco.' : 'Jade espera no início deste capítulo.',
    'Tentar de novo',() => {load(index,retry);play();});
}

function solve() {
  state.solved = true;
  state.flash = 1;
  sound.play('activate');
  if (state.boat) {
    state.boat.moving = true;
    state.player.x = state.boat.x+41;
    state.player.y = FLOOR;
    state.player.vy = 0;
    say('A canoa se soltou. Fique a bordo.');
    return;
  }
  if (state.index===9) state.enemy.disabled = true;
  save(state.index,true);
  say('Passagem aberta · checkpoint salvo',3);
}

function interact(dt) {
  const {player,puzzle,chapter} = state;
  if (pressed.has('light')) {
    player.light = !player.light;
    sound.play('lamp');
  }
  if (state.solved) return;
  const near = (x,y=FLOOR) => Math.abs(player.x-x)<48 && Math.abs(player.y-y)<58;
  if (puzzle.type==='rope' && near(puzzle.x)) {
    state.pull = held.has('use') ? state.pull+dt : Math.max(0,state.pull-dt*2);
    if (state.pull>=.85) solve();
    return;
  }
  if (!pressed.has('use')) return;
  if (near(puzzle.x,puzzle.y) && !['order','choice'].includes(puzzle.type)) {
    if (puzzle.type==='flame' && !player.light) say('Acenda o colar para despertar o símbolo.');
    else solve();
    return;
  }
  const item = puzzle.items?.findIndex(x => near(x)) ?? -1;
  if (item<0) {
    if (near(puzzle.x)) say(chapter.clue,7);
    return;
  }
  if (puzzle.type==='choice') {
    if (item===puzzle.correct) solve();
    else {sound.play('wrong');say('A raiz está seca. Jade fareja mais adiante.');}
    return;
  }
  if (item===puzzle.order[state.order]) {
    state.order++;
    sound.play('activate',[196,294,440][item]);
    if (state.order===puzzle.order.length) solve();
    else say(`${puzzle.labels[item]} · ${state.order}/${puzzle.order.length}`,2);
  } else {
    state.order = 0;
    sound.play('wrong');
    say('A sequência se desfez. ' + chapter.clue,7);
  }
}

function surfaces() {
  const {platforms,puzzle,solved,boat,crate} = state;
  const extra = [];
  if (boat) extra.push({x:boat.x,y:FLOOR,w:90});
  if (solved && puzzle.type==='rope') extra.push({x:puzzle.x,y:FLOOR,w:puzzle.to-puzzle.x+18});
  if (crate) extra.push({x:crate.x-crate.w/2,y:crate.y-crate.h,w:crate.w});
  return platforms.concat(extra);
}

function move(dt) {
  const {chapter,player:p,crate,boat} = state;
  const direction = Number(held.has('right'))-Number(held.has('left'));
  const tunnel = chapter.tunnels?.some(([a,b]) => p.x>a-10 && p.x<b+10 && p.y>FLOOR-67);
  p.crouch = held.has('down') || Boolean(tunnel);
  const running = held.has('run') && !p.crouch;
  if (direction) p.face = direction;
  const dragging = crate && held.has('use') && Math.abs(crate.x-p.x)<47 && p.ground && p.y>FLOOR-5;
  const speed = dragging ? 104 : p.crouch ? 121 : running ? 268 : 185;
  p.vx += (direction*speed-p.vx)*Math.min(1,dt*13);
  let target = clamp(p.x+p.vx*dt,18,chapter.length-18);
  if (crate && p.y>crate.y-crate.h+3) {
    if (dragging && direction) crate.x = clamp(crate.x+direction*speed*dt,crate.w,840);
    if (Math.abs(target-crate.x)<34) target = crate.x+(p.x<crate.x?-34:34);
  }
  if (!state.solved) target = Math.min(target,gateX(state)-17);
  for (const [a,b] of chapter.tunnels || []) {
    if (p.y<FLOOR-33 || p.crouch) continue;
    if (target>a-10 && target<b+10) target = p.x<a ? a-10 : b+10;
  }
  p.x = target;
  if (boat?.moving) {
    const dx = 180*dt;
    if (p.ground && p.x >= boat.x-5 && p.x<=boat.x+95) p.x += dx;
    boat.x += dx;
    if (boat.x+87 >= state.puzzle.to+4) {
      boat.arrived = true;
      boat.moving = false;
      save(state.index,true);
      say('Margem alcançada · checkpoint salvo',3);
    }
  }
  p.coyote = p.ground ? .09 : Math.max(0,p.coyote-dt);
  if (pressed.has('jump') && p.coyote>0 && !p.crouch) {
    p.vy = -474;
    p.ground = false;
    p.coyote = 0;
    sound.play('jump');
  }
  const oldY = p.y;
  p.vy += 1040*dt;
  p.y += p.vy*dt;
  p.ground = false;
  if (p.vy>=0) for (const platform of surfaces()) {
    if (p.x+7<=platform.x || p.x-7>=platform.x+platform.w || oldY>platform.y+1 || p.y<platform.y) continue;
    p.y = platform.y;
    p.vy = 0;
    p.ground = true;
  }
  p.hidden = p.crouch && p.ground && Math.abs(p.y-FLOOR)<10 && chapter.cover.some(x => Math.abs(x-p.x)<43);
  if (p.ground && Math.abs(p.vx)>50 && state.time>state.step) {
    state.step = state.time+(running?.23:.36);
    if (!p.crouch) sound.play('step');
  }
  if (p.y>FLOOR+92) die(true);
}

export function gateX({puzzle,chapter}) {
  // A boat itself is the barrier. Other locks sit beyond all puzzle pieces.
  if (puzzle.type==='boat') return puzzle.x+35;
  if (puzzle.type==='rope') return puzzle.x+40;
  const end = Math.max(puzzle.x,...(puzzle.items || []));
  return Math.min(chapter.length-180,end+132);
}

function updateEnemy(dt) {
  const {enemy:e,player:p,chapter,time} = state;
  if (e.disabled) return;
  const distance = Math.abs(e.x-p.x);
  const aligned = e.face*(p.x-e.x)>0;
  const pace = Math.abs(p.vx);
  const sensing = {
    watch:aligned && distance<175 && !p.crouch,
    sound:pace>150 && distance<225 && !p.crouch,
    light:p.light && distance<215,
    water:pace>180 && distance<175,
    chase:state.solved && p.x>e.low-110 && p.x<e.high+125
  };
  const seen = !p.hidden && Math.abs(p.y-FLOOR)<87 && sensing[e.kind];
  if (seen && e.alert<=0) {
    sound.play('danger');
    state.shake = .46;
    say(e.name + ' percebeu você.',1.7);
  }
  e.alert = seen ? 1.1 : Math.max(0,e.alert-dt);
  e.phase += dt;
  if (e.alert>.1 && !p.hidden) {
    const direction = Math.sign(p.x-e.x);
    if (direction) e.face = direction;
  } else if (e.x<=e.low || e.x>=e.high) {
    e.face = e.x<=e.low ? 1 : -1;
  }
  const awake = e.alert>.1 || Math.sin(time*1.7)>.02;
  const speed = e.alert>.1 ? (e.kind==='chase'?220:151) : 39;
  if (awake) e.x = clamp(e.x+e.face*speed*dt,e.low-60,Math.min(e.high+78,chapter.length-120));
  if (distance<24 && !p.hidden && p.y>FLOOR-52 && p.y<FLOOR+27) die(false);
}

function update(dt) {
  const {player:p,chapter,puzzle,dog,bird} = state;
  state.time += dt;
  state.shake = Math.max(0,state.shake-dt);
  state.flash = Math.max(0,state.flash-dt*1.5);
  if (state.time>messageUntil) $('#subtitle').textContent = '';
  move(dt);
  if (mode!=='play') return;
  if (!state.clue && p.x>Math.min(puzzle.x-125,640)) {
    state.clue = true;
    say(chapter.clue,8);
  }
  interact(dt);
  updateEnemy(dt);
  if (mode!=='play') return;
  const follow = Math.min(1,dt*5);
  dog.x += (p.x-p.face*46-dog.x)*follow;
  dog.y += (Math.min(FLOOR,p.y+14)-dog.y)*follow;
  bird.x += (p.x+p.face*53-bird.x)*follow;
  bird.y += (p.y-80-bird.y)*follow;
  const viewWidth = render.viewWidth();
  state.camera += (clamp(p.x-viewWidth*.34,0,chapter.length-viewWidth)-state.camera)*follow;
  state.zoom += ((state.enemy.alert>.1 ? 1.045 : 1)-state.zoom)*follow;
  objective();
  if (p.x>=chapter.length-100 && state.solved && p.ground) advance();
}

function pause() {
  if (mode==='play') {
    notify('GAME_PAUSED');
    panel('pause','JORNADA PAUSADA',state.chapter.name,'A chama espera por Lay.','Retomar',play);
  }
  else if (mode==='pause') play();
}

function down(action) {
  if (!held.has(action)) pressed.add(action);
  held.add(action);
}
addEventListener('keydown',event => {
  if (event.code==='Escape' && ['play','pause'].includes(mode)) {event.preventDefault();if (!event.repeat) pause();return;}
  const action = bindings[event.code];
  if (mode!=='play' || !action || (event.target instanceof HTMLButtonElement && event.code==='Space')) return;
  event.preventDefault();
  down(action);
});
addEventListener('keyup',event => held.delete(bindings[event.code]));
addEventListener('blur',() => {held.clear();pressed.clear();});
document.addEventListener('visibilitychange',() => {if (document.hidden && mode==='play') pause();});
for (const button of document.querySelectorAll('[data-key]')) {
  const action = button.dataset.key;
  button.onpointerdown = event => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    down(action);
  };
  button.onpointerup = button.onpointercancel = button.onlostpointercapture = () => held.delete(action);
}
$('#primary').onclick = () => {sound.unlock();primaryAction();};
$('#restart').onclick = () => {sound.unlock();newGame();};
$('#pause').onclick = pause;
$('#full').hidden = !document.fullscreenEnabled;
$('#full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await $('main').requestFullscreen();
  } catch {}
};
document.addEventListener('fullscreenchange',() => {
  $('#full').textContent = document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia';
});
$('#mute').onclick = event => {
  sound.unlock();
  const muted = sound.toggle();
  event.currentTarget.setAttribute('aria-pressed',String(muted));
  event.currentTarget.textContent = muted ? 'Sem som' : 'Som';
};
$('#back').onclick = event => {
  if (parent===window) return;
  event.preventDefault();
  notify('PORTAL_EXIT_REQUEST');
};

load(0);
panel('menu','UNIVERSO 005','A Última Luz do Rio',
  'O rio corre para trás. Na aldeia adormecida, só Lay vê a chama azul ainda viva.',
  saved.complete ? 'Rever o final' : saved.index || saved.solved ? 'Continuar jornada' : 'Começar jornada',
  () => {
    if (saved.complete) {
      load(9,true);
      advance();
    } else intro(saved.index,saved.solved);
  });
let previous = performance.now();
function frame(now) {
  const dt = clamp((now-previous)/1000,0,.034);
  previous = now;
  state.age += dt;
  if (mode==='play') update(dt);
  pressed.clear();
  render.draw(state,surfaces(),gateX(state));
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
notify('GAME_READY');
