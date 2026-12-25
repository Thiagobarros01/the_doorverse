'use strict';
const $=id=>document.getElementById(id), gameId='driving-school',version='1.0.0';
const host=parent!==window&&document.referrer?new URL(document.referrer).origin:'',session=new URLSearchParams(location.search).get('session');
function emit(type,data={}){if(/^https?:\/\//.test(host))parent.postMessage({type,gameId,version,session,...data},host)}
let progress={step:0,slot:'',score:0};try{Object.assign(progress,JSON.parse(localStorage.getItem(gameId+'.career')))}catch{}
function save(step){progress.step=step;try{localStorage.setItem(gameId+'.career',JSON.stringify(progress))}catch{}}
let mode='home',walk=null,quiz=null,yard=null,purpose='',faults=[],routeIndex=0,last=0,anim=0,paused=false,pauseStart=0;
const durations=[60,120];
function clearKeys(){held.clear();touches.clear();document.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))}
function screen(type,tag,title,desc){clearKeys();mode=type;document.body.className=type;$('world').hidden=!['drive','walk'].includes(type);
  $('tag').textContent=tag;$('title').textContent=title;$('desc').textContent=desc;$('extra').replaceChildren();$('actions').replaceChildren();window.scrollTo(0,0)}
function button(text,fn,parent=$('actions'),primary=false){const b=document.createElement('button');b.type='button';b.textContent=text;if(primary)b.classList.add('primary');b.onclick=fn;parent.append(b);return b}
function home(){screen('home','Maranhão · Categoria B','Rota da Ilha','Da sala de prova ao volante: assuma o controle do carro e conquiste sua permissão no jogo.');
  button(progress.step===0?'Começar jornada':progress.step===8?'Ver minha permissão':'Continuar jornada',()=>{emit('GAME_STARTED');career()},$('actions'),true);button('Simulado livre',()=>beginQuiz(true));button('Treinar baliza',()=>beginDrive('parallel'))}
function goTo(place,arrive,vehicle=false){screen('walk',vehicle?'Percurso simulado':'Centro de formação',place,vehicle?'Observe a via e prepare sua próxima decisão.':'Acompanhe Joana até a entrada.');walk={place,arrive,elapsed:0,vehicle};
  button('Chegar agora',()=>{if(walk){walk=null;arrive()}})}
function career(){
  switch(progress.step){
    case 0:return stageCard('Inscrição','Comece sua primeira habilitação','Joana escolheu a categoria B para dirigir um carro de passeio. Vamos abrir o requerimento fictício dela.','Abrir requerimento',1);
    case 1:screen('text','Formação · Curso teórico','Antes de dirigir','Na placa PARE, imobilize o carro e confira a preferência. Ao mudar de direção, indique a manobra com antecedência. Revise sinalização, convivência e manutenção no simulado.');
      button('Praticar questões',()=>beginQuiz(true),$('actions'),true);button('Concluir aula do jogo',()=>{save(2);career()});break;
    case 2:return stageCard('Identificação','Ficha Renach e biometria','No processo real há abertura da ficha e coleta de dados biométricos. A personagem usará uma ficha fictícia.','Registrar personagem',3);
    case 3:return stageCard('Avaliações','Psicologia e saúde','Joana passa pela avaliação psicológica e pelos exames de aptidão física e mental. Nesta história, ela recebeu resultado apto.','Ir para a prova teórica',4);
    case 4:screen('text','Prova teórica · Categoria B','Escolha o tempo da prova','São 30 questões de múltipla escolha. Você precisa acertar pelo menos 20. Pode revisar as respostas antes de entregar.');
      durations.forEach((n,i)=>button(n+' minutos'+(i?' · tempo ampliado':''),()=>goTo('Sala de prova',()=>beginQuiz(false,n)),$('actions'),!i));break;
    case 5:screen('text','Licença de aprendizagem','Aula prática com a instrutora','A aprovação teórica libera a aprendizagem supervisionada. Esta aula encurta o tempo de formação para você experimentar a marcha à ré e o alinhamento.');button('Ir ao pátio',()=>goTo('Aula prática',()=>beginDrive('lesson')),$('actions'),true);break;
    case 6:screen('text','Agendamento dentro do jogo','Marque a prova prática','Escolha um horário fictício para fazer o percurso e estacionar em ângulo, de ré.');['Terça · 08h00','Quinta · 14h30'].forEach(s=>button(s,()=>{progress.slot=s;save(7);career()}));break;
    case 7:screen('text','Prova agendada · '+progress.slot,'Dia da prova prática','Você começa com zero pontos. Durante o trajeto, cada infração entra na ficha. No fim, estacione o carro dentro da vaga.');button('Ir ao exame',()=>{faults=[];routeIndex=0;goTo('Pátio de exames',route)},$('actions'),true);break;
    case 8:screen('home','Permissão conquistada no jogo','Você passou!','Joana terminou a prova com '+progress.score+' ponto(s) de infração. Na primeira habilitação real, a PPD vale um ano. Nesse período, cometer infração grave ou gravíssima, ou reincidir em infração média, impede a obtenção da definitiva.');
      button('Treinar baliza',()=>beginDrive('parallel'),$('actions'),true);button('Repetir prova prática',()=>{faults=[];routeIndex=0;route()});button('Voltar ao início',home);if(host)button('Voltar às portas',()=>emit('PORTAL_EXIT_REQUEST'));return;
  }
  button('Menu',home)
}
function stageCard(tag,title,desc,action,next){screen('text',tag,title,desc);button(action,()=>{save(next);career()},$('actions'),true);button('Menu',home)}
function shuffled(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function beginQuiz(practice,n=60){
  quiz={practice,index:0,checked:false,end:practice?null:Date.now()+n*60000,items:shuffled(bank).slice(0,practice?5:30).map(q=>({q,options:shuffled([q.correct,...q.wrong]),answer:null}))};question()
}
function question(){
  const {index,items,practice}=quiz,entry=items[index];
  screen('text',(practice?'Treino':'Prova teórica')+' · '+(index+1)+' de '+items.length,entry.q.q,'');const list=document.createElement('div');list.className='answers';$('extra').append(list);
  for(const [i,option] of entry.options.entries()){const b=button(String.fromCharCode(65+i)+'. '+option,()=>{entry.answer=option;question()},list);b.classList.toggle('picked',option===entry.answer);b.setAttribute('aria-pressed',String(option===entry.answer));b.disabled=practice&&quiz.checked}
  if(!practice){const time=document.createElement('span');time.id='timer';time.className='status';$('extra').append(time);updateTimer();
    if(index>0)button('Anterior',()=>{quiz.index--;question()});if(index<items.length-1)button('Próxima',()=>{quiz.index++;question()},$('actions'),true);else button('Revisar e entregar',submitScreen,$('actions'),true)
  }else if(!quiz.checked){button('Conferir resposta',()=>{quiz.checked=true;question()},$('actions'),true).disabled=entry.answer===null}
  else{const p=document.createElement('p');p.textContent=(entry.answer===entry.q.correct?'Acertou! ':'Resposta correta: '+entry.q.correct+' ')+entry.q.note;$('extra').append(p);
    button(index===items.length-1?'Ver resultado':'Próxima questão',()=>{if(++quiz.index===items.length)finishQuiz();else{quiz.checked=false;question()}},$('actions'),true)}
  if(practice)button('Voltar ao menu',()=>{quiz=null;home()})
}
function updateTimer(){if(!quiz?.end)return;const remaining=Math.max(0,Math.ceil((quiz.end-Date.now())/1000));if($('timer'))$('timer').textContent='Tempo restante · '+Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');if(!remaining)finishQuiz()}
function submitScreen(){const blanks=quiz.items.filter(x=>x.answer===null).length;screen('text','Entrega da prova','Conferir cartão de respostas',blanks?blanks+' questão(ões) em branco. Cada uma contará como erro se você entregar agora.':'Todas as 30 questões estão marcadas.');
  const nav=document.createElement('div');nav.className='pad';$('extra').append(nav);quiz.items.forEach((q,i)=>button((i+1)+(q.answer?' ✓':' ·'),()=>{quiz.index=i;question()},nav));
  button('Entregar prova',finishQuiz,$('actions'),true)}
function finishQuiz(){const exam=quiz;if(!exam)return;quiz=null;const hits=exam.items.filter(x=>x.answer===x.q.correct).length,pass=hits>=20;
  if(!exam.practice&&pass)save(5);
  screen('text',exam.practice?'Resultado do treino':'Resultado da prova',hits+' de '+exam.items.length+' acertos',exam.practice?'Confira o gabarito comentado.':pass?'Aprovada! Sua licença de aprendizagem está liberada no jogo.':'Você precisa de 20 acertos. Revise as questões e tente de novo.');
  document.body.classList.add('results');
  for(const [i,e] of exam.items.entries()){const d=document.createElement('details');d.className='review';const sum=document.createElement('summary');sum.textContent=(e.answer===e.q.correct?'✓ ':'× ')+(i+1)+'. '+e.q.q;d.append(sum);
    for(const line of ['Sua resposta: '+(e.answer||'Em branco'),'Gabarito: '+e.q.correct,e.q.note,'Senatran · BNQ v1.0 · questão '+e.q.id+' · página '+e.q.page]){const p=document.createElement('p');p.textContent=line;d.append(p)}$('extra').append(d)}
  button(exam.practice?'Voltar à jornada':pass?'Iniciar aula prática':'Tentar outra prova',career,$('actions'),true);button('Menu',home)
}
const scenarios=[
  {place:'Partida',q:'Antes de colocar o carro em movimento…',choices:['Ajustar o banco e afivelar o cinto','Sair sem afivelar o cinto'],good:0,pts:4,why:'Dirigir sem cinto · grave · CTB art. 167'},
  {place:'Conversão',q:'A instrutora pede uma conversão à direita. A rua está livre.',choices:['Virar sem sinalizar','Sinalizar com antecedência e conferir a via'],good:1,pts:4,why:'Mudar de direção sem indicar a manobra · grave · CTB art. 196'},
  {place:'Fila de veículos',q:'O sinal abriu. O carro da frente ainda está parado e não há perigo. O que fazer?',choices:['Aguardar com distância','Buzinar prolongada e sucessivamente'],good:0,pts:1,why:'Uso prolongado e sucessivo da buzina · leve · CTB art. 227, II'},
  {place:'Limpeza da via',q:'Um passageiro entrega uma embalagem vazia. Onde ela vai?',choices:['Arremessar a embalagem na via','Guardar até encontrar uma lixeira'],good:1,pts:2,why:'Atirar objeto do veículo na via · média · CTB art. 172'},
  {place:'Cruzamento',q:'Você chegou à placa PARE. Qual é sua ação?',choices:['Parar antes da linha e observar','Passar direto porque a rua parece vazia'],good:0,pts:6,why:'Avançar a parada obrigatória · gravíssima · CTB art. 208'}
];
function route(){if(routeIndex===scenarios.length){beginDrive('exam');return}const s=scenarios[routeIndex];screen('walk','Percurso · '+(routeIndex+1)+'/'+scenarios.length,s.place,s.q);walk={place:s.place,elapsed:0,vehicle:true,arrive:null};
  s.choices.forEach((choice,i)=>button(choice,()=>{if(i!==s.good)faults.push(s);walk=null;screen('text','Ficha do percurso',i===s.good?'Conduta correta':'Infração registrada',i===s.good?'Nenhum ponto acrescido.':s.why+' · +'+s.pts+' pontos.');routeIndex++;button('Continuar percurso',()=>goTo(routeIndex===scenarios.length?'Estacionamento':scenarios[routeIndex].place,route,true),$('actions'),true)}))}
function beginDrive(type){purpose=type;yard=createYard(type==='parallel');screen('drive',type==='exam'?'Prova prática · '+faults.reduce((n,s)=>n+s.pts,0)+' pontos':type==='lesson'?'Aula supervisionada':'Treino livre',type==='parallel'?'Baliza paralela':'Estacione de ré',
  type==='parallel'?'Entre de ré na vaga entre os dois carros. Vire enquanto recua e depois endireite o volante.':'Siga a guia pontilhada de ré. Ajuste o volante e solte o pedal para parar dentro da vaga.');
  const pad=document.createElement('div');pad.className='pad';$('extra').append(pad);
  for(const [key,name] of [['left','← Esterçar'],['right','Esterçar →'],['up','↑ Frente'],['down','↓ Ré']]){const b=button(name,()=>{},pad);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touches.set(e.pointerId,key);b.classList.add('held')};b.onlostpointercapture=e=>{touches.delete(e.pointerId);b.classList.remove('held')}}
  const line=document.createElement('span');line.className='status';line.id='status';line.setAttribute('role','status');$('extra').append(line);
  button('Confirmar estacionamento',confirmParking,$('actions'),true);button('Reposicionar carro',()=>{yard=createYard(type==='parallel');clearKeys()});button('Menu',home)}
function confirmParking(){if(!parked(yard)){yard.notice='Ainda falta alinhar, entrar por completo e parar dentro da vaga.';yard.noticeTime=3;return}
  if(purpose==='exam'){
    const points=faults.reduce((n,s)=>n+s.pts,0),passed=points<=10;
    screen('text','Resultado prático',passed?'Aprovada no percurso!':'Nova tentativa',points+' pontos de infração. O limite para aprovação é 10.');
    for(const fault of faults){const row=document.createElement('p');row.className='review';row.textContent='+'+fault.pts+' · '+fault.why;$('extra').append(row)}
    progress.score=points;save(passed?8:6);emit('GAME_OVER',{score:points,passed});button(passed?'Receber permissão':'Agendar novamente',career,$('actions'),true)
  }else{const lesson=purpose==='lesson';if(lesson)save(6);screen('text','Manobra concluída','Na vaga!',yard.bumps+' contato(s) no exercício. As correções de trajetória servem para aprender; não geram pontos de infração.');button(lesson?'Marcar prova prática':'Treinar novamente',lesson?career:()=>beginDrive('parallel'),$('actions'),true);button('Menu',home)}
}
const directions={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'};
addEventListener('keydown',e=>{const dir=directions[e.key.toLowerCase()];if(mode==='drive'&&dir&&!paused){e.preventDefault();held.add(dir)}});
addEventListener('keyup',e=>held.delete(directions[e.key.toLowerCase()]));
function setPaused(on){if(paused===on)return;paused=on;clearKeys();if(on)pauseStart=Date.now();else if(quiz?.end)quiz.end+=Date.now()-pauseStart;emit(on?'GAME_PAUSED':'GAME_RESUMED')}
$('sources').onclick=()=>{setPaused(true);$('refs').showModal()};$('close').onclick=()=>$('refs').close();$('refs').onclose=()=>setPaused(document.hidden);
document.addEventListener('visibilitychange',()=>setPaused(document.hidden||$('refs').open));addEventListener('blur',clearKeys);
addEventListener('message',e=>{const m=e.data;if(!host||e.origin!==host||e.source!==parent||!m||m.gameId!==gameId||m.version!==version||m.session!==session)return;if(m.type==='PORTAL_PAUSE')setPaused(true);if(m.type==='PORTAL_RESUME')setPaused(false)});
function frame(now){requestAnimationFrame(frame);if(now-last<24)return;const dt=Math.min(.08,(now-last)/1000);last=now;if(paused)return;anim+=dt;
  if(mode==='walk'&&walk){walk.elapsed+=dt;street(anim,Math.min(1,walk.elapsed/3.6),walk.place,walk.vehicle);if(walk.elapsed>=3.6&&walk.arrive){const arrive=walk.arrive;walk=null;arrive()}}
  if(mode==='drive'){updateYard(yard,dt);drawYard(yard,anim);const txt=yard.noticeTime?yard.notice:parked(yard)?'Carro alinhado e parado. Confirme a manobra.':'Use as setas, WASD ou os pedais na tela.';if($('status').textContent!==txt)$('status').textContent=txt}
  if(quiz?.end)updateTimer()
}
home();emit('GAME_READY');requestAnimationFrame(frame);
