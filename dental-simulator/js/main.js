'use strict';
const $=id=>document.getElementById(id),work=$('work'),actions=$('actions'),dialog=$('dialog'),db=$('dialogBody');
const gameId='dental-simulator',host=parent!==window&&document.referrer?new URL(document.referrer).origin:'',session=new URLSearchParams(location.search).get('session');
function emit(type,extra={}){if(/^https?:\/\//.test(host))parent.postMessage({type,gameId,version:'1.0.0',session,...extra},host)}
function read(key,fallback){try{return JSON.parse(localStorage.getItem(gameId+'.'+key))??fallback}catch{return fallback}}
function store(key,value){try{localStorage.setItem(gameId+'.'+key,JSON.stringify(value));return true}catch{status('Não foi possível salvar os ajustes neste navegador.');return false}}
const prefs={quality:'Média',music:32,effects:50,muted:false,...read('settings',{})},audio=clinicAudio(prefs);
let studio,run=null,stage='',pausedAt=0;
try{studio=createStudio($('scene'),id=>interact(id,true));studio.quality(prefs.quality)}catch{studio=null}
function el(tag,text='',parent=work,cls=''){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;parent.append(e);return e}
function button(label,fn,parent=actions,primary=false){const b=el('button',label,parent,primary?'primary':'');b.type='button';b.onclick=()=>{audio.init();fn()};return b}
function field(label,type,value,parent=work,options=[]){const w=el('label',label,parent,'field'),e=el(type==='select'?'select':type==='area'?'textarea':'input','',w);
  if(type==='select')for(const [v,text] of options){const o=el('option',text,e);o.value=v}
  else if(type!=='area')e.type=type;e.value=value??'';return e}
function check(text,value,parent=work){const l=el('label','',parent,'check'),i=el('input','',l);i.type='checkbox';i.checked=value;l.append(document.createTextNode(text));return i}
function status(text){$('status').textContent=text}
function page(key,tag,title,desc,view='cover'){stage=key;document.body.classList.toggle('cover',view==='cover'||!studio);$('tag').textContent=tag;$('title').textContent=title;$('desc').textContent=desc;work.replaceChildren();actions.replaceChildren();status('');
  $('caption').textContent=view==='cover'?'':!studio?'Modo 2D · use o odontograma':view==='oral'?'Selecione dentes no modelo 3D ou no odontograma':run?.seated?'Consultório':'Recepção';
  $('viewTools').hidden=view!=='oral'||!studio;if(run)run.oral=view==='oral';studio?.set(view==='cover'?null:run)}
function modal(title){db.replaceChildren();el('h2',title,db);if(!dialog.open){if(run)run.paused=true;emit('GAME_PAUSED');dialog.showModal()}}
$('close').onclick=()=>dialog.close();dialog.onclose=()=>{if(run)run.paused=false;emit('GAME_RESUMED')};
function home(){run=null;page('home','Dental Practice','Dental Practice','O paciente pediu uma limpeza. Prepare o atendimento, remova os depósitos com a cureta e finalize com o polimento.');button('Atender paciente',nextPatient,actions,true)}
function nextPatient(){const index=Math.floor(Math.random()*clinical.profiles.length);start(defaultCase(index))}
function start(config){
  run={config:structuredClone(config),prep:[],seated:false,recline:25,light:35,arc:'inferior',selected:0,tool:'scaler',cleaned:0,polished:false,paused:false,oral:false};
  emit('GAME_STARTED');audio.cue('arrive');reception()
}
function reception(){const c=run.config;page('reception','Pedido do paciente',c.patient+', '+c.age+' anos','“'+c.complaint+'”','room');
  button('Acomodar paciente',hygiene,actions,true)}
function hygiene(){page('prep','Preparação rápida','Preparar o atendimento','Marque os três passos e a limpeza já começa.','room');const list=el('div','',work,'grid');
  clinical.safety.forEach((name,i)=>{const done=run.prep.includes(i),b=button((done?'✓ ':'')+name,()=>{if(done)return;run.prep.push(i);audio.cue('tool');hygiene()},list);b.disabled=done});
  const ready=button('Ir para a boca',()=>{run.seated=true;audio.cue('chair');procedure()},actions,true);ready.disabled=run.prep.length<clinical.safety.length
}
function instrumentRow(keys){const row=el('div','',work,'row');for(const k of keys){const b=button(clinical.tools[k][0],()=>{run.tool=k;audio.cue('tool');procedure();status(clinical.tools[k][1])},row);b.classList.toggle('active',run.tool===k)}}
function teethGrid(){const grid=el('div','',work,'chart');for(const id of fdi.filter(id=>(id<30)===(run.arc==='superior'))){const b=button(String(id),()=>interact(id,false),grid);b.setAttribute('aria-label','Selecionar FDI '+id);b.setAttribute('aria-pressed',String(run.selected===id))}
  const row=el('div','',work,'row');button('Trocar para arcada '+(run.arc==='superior'?'inferior':'superior'),switchArc,row)}
function switchArc(){if(!run?.oral)return;run.arc=run.arc==='superior'?'inferior':'superior';run.selected=0;procedure()}
function refreshOral(){if(stage==='procedure')procedure()}
function procedure(){page('procedure','Limpeza solicitada · '+(run.arc==='superior'?'arcada superior':'arcada inferior'),'Hora da limpeza','Toque no dente com depósitos. Use a cureta para remover e a taça para polir.','oral');
  instrumentRow(['scaler','cup']);teethGrid();
  if(run.selected){el('b','FDI '+run.selected+' · '+toothName(run.selected));el('p','Depósitos removidos: '+run.cleaned+'/3')}
  if(run.polished)button('Concluir atendimento',complete,actions,true);
  else {const b=button(run.tool==='scaler'?'Usar cureta neste dente':'Usar taça neste dente',()=>perform(run.selected),actions,true);b.disabled=!run.selected}
  if(run.cleaned===3&&!run.polished)status('Depósitos removidos! Agora escolha a taça de profilaxia para polir.')
}
function interact(id,direct){if(!run||stage!=='procedure'||!fdi.includes(id))return;run.selected=id;if(direct)perform(id);else refreshOral()}
function error(message){audio.cue('error');status(message)}
function perform(id){if(!id)return status('Toque em um dente para começar.');const target=run.config.target;studio?.pulse();
  if(id!==target)return error('Neste dente não há depósitos no modelo. Tente outro.');
  if(run.tool==='scaler'&&run.cleaned<3){run.cleaned++;audio.cue('tool');procedure();return status(run.cleaned===3?'Pronto! Os depósitos foram removidos. Escolha a taça para polir.':'Depósito removido · '+run.cleaned+'/3.')}
  if(run.tool==='cup'&&run.cleaned===3&&!run.polished){run.polished=true;audio.cue('cup');procedure();return status('Polimento concluído!')}
  if(run.tool==='cup'&&run.cleaned<3)return error('Remova os depósitos com a cureta antes de polir.');
  status('Esse passo já foi feito. Escolha outro instrumento ou conclua o atendimento.')
}
function complete(){if(!run.polished)return;page('closing','Paciente atendido','Limpeza concluída','“Muito obrigado! Meus dentes estão bem mais limpos.”','room');emit('GAME_OVER');
  button('Atender outro paciente',nextPatient,actions,true);button('Voltar ao início',home)}
$('references').onclick=()=>{modal('Sobre o jogo');el('p','Dental Practice · versão '+clinical.version+' · '+clinical.status,db);for(const k of ['objective','anatomy','scope','limits'])el('p',clinical[k],db);for(const [name,url] of refs){const p=el('p','',db),a=el('a',name,p);a.href=url;a.target='_blank';a.rel='noopener'}};
$('settings').onclick=()=>{modal('Ajustes');const q=field('Qualidade gráfica','select',prefs.quality,db,['Baixa','Média','Alta'].map(x=>[x,x]));q.onchange=()=>{prefs.quality=q.value;studio?.quality(q.value);store('settings',prefs)};
  const mute=check('Silenciar',prefs.muted,db);mute.onchange=()=>{prefs.muted=mute.checked;audio.init();audio.levels();store('settings',prefs)};
  for(const [k,n] of [['music','Música ambiente'],['effects','Efeitos']]){const slider=field(n,'range',prefs[k],db);slider.min=0;slider.max=100;slider.oninput=()=>{prefs[k]=+slider.value;audio.init();audio.levels();store('settings',prefs)}}};
$('plus').onclick=()=>studio?.zoom(-.12);$('minus').onclick=()=>studio?.zoom(.12);$('rotate').onclick=()=>studio?.rotate();$('arch').onclick=switchArc;
$('return').hidden=!host;$('return').onclick=()=>emit('PORTAL_EXIT_REQUEST');
function focusMove(dir){const root=dialog.open?dialog:document;const all=[...root.querySelectorAll('button:not(:disabled),select,input,textarea,summary,a')].filter(x=>x.offsetWidth>0&&x.offsetHeight>0);if(!all.length)return;const i=all.indexOf(document.activeElement);all[(i+dir+all.length)%all.length].focus()}
addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select'))return;if(e.key.startsWith('Arrow')){e.preventDefault();focusMove(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)}if(e.key==='Escape'&&!dialog.open)$('settings').click()});
let padPrev=[];setInterval(()=>{if(document.hidden)return;let p;try{p=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{return}if(!p){padPrev=[];return}const b=p.buttons.map(x=>x.pressed),edge=i=>b[i]&&!padPrev[i];if(edge(12)||edge(14))focusMove(-1);if(edge(13)||edge(15))focusMove(1);if(edge(0))document.activeElement?.click();if(edge(9)){if(dialog.open)dialog.close();else $('settings').click()}padPrev=b},90);
addEventListener('message',e=>{const m=e.data;if(!host||e.source!==parent||e.origin!==host||!m||m.gameId!==gameId||m.version!=='1.0.0'||m.session!==session)return;if(m.type==='PORTAL_PAUSE'&&!dialog.open)$('settings').click();if(m.type==='PORTAL_RESUME'&&dialog.open)dialog.close()});
home();emit('GAME_READY');
