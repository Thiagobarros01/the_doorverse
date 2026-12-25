const canvas=document.querySelector('#world'),g=canvas.getContext('2d'),held=new Set(),touches=new Map();
const ink='#25494a',cream='#fff1ca';
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function round(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill()}
function text(s,x,y,size=14,c=ink){g.fillStyle=c;g.font='bold '+size+'px Trebuchet MS, sans-serif';g.fillText(s,x,y)}
function tree(x,y,r){dot(x+6,y+6,r,'#507d6b');dot(x,y,r,'#548f70');dot(x-5,y-5,r*.72,'#79b184');dot(x+r*.3,y-r*.4,r*.36,'#a2c68d')}
function street(t,progress,destination,driving=false){
  rect(0,0,800,360,'#96d9d6');dot(689,61,32,'#ffdb87');
  for(let i=0;i<7;i++){const x=i*130-32,y=78+i%3*15;round(x,y,116,139,5,['#e4af70','#a8c6bc','#ebbf9f'][i%3]);rect(x-4,y,124,10,'#bb794f');for(let j=0;j<3;j++)round(x+9+j*35,y+19,22,43,8,'#577d78')}
  round(446,102,241,115,6,'#ffe4aa');round(457,107,217,24,4,ink);text(destination,468,124,14,cream);rect(598,145,43,70,'#276d71');
  for(let i=0;i<3;i++)rect(468+i*39,146,29,33,'#649b99');
  rect(0,215,800,54,'#d8c9a6');for(let i=0;i<17;i++)rect(i*50,252,2,17,'#bcb399');
  rect(0,269,800,91,'#526469');rect(0,268,800,4,cream);for(let i=0;i<10;i++)rect(i*110-20,315,52,3,'#f8d480');
  for(const x of [40,355,751]){rect(x-4,163,8,60,'#9a7456');tree(x,155,30)}
  if(driving){car(130+progress*470,300,0,'#e77b51');return}
  const x=115+progress*500,y=246,bob=Math.sin(t*10)*2;
  g.save();g.translate(x,y+bob);for(const d of [-1,1]){g.save();g.translate(d*4,-17);g.rotate(Math.sin(t*9)*d*.47);round(-3,0,7,18,3,'#335575');round(-3,13,11,6,3,ink);g.restore()}
  round(-10,-39,20,24,6,'#e77748');dot(0,-48,10,'#b87953');dot(-3,-54,9,'#443e39');dot(6,-48,1.5,ink);g.restore()
}
function car(x,y,a,c){
  g.save();g.translate(x,y);g.rotate(a);round(-31,-12,66,31,10,'#36494d78');round(-33,-16,66,32,9,ink);round(-31,-14,62,28,8,c);
  round(-17,-12,33,24,6,'#46747b');round(-10,-11,15,22,4,c);rect(26,-12,4,6,'#fff3b2');rect(26,6,4,6,'#fff3b2');rect(-31,-10,3,5,'#a64a3a');rect(-31,5,3,5,'#a64a3a');g.restore()
}
function createYard(parallel){
  const target=parallel?{x:374,y:254,a:0,l:130,w:56}:{x:372,y:222,a:-Math.PI/4,l:120,w:65};
  const vehicle=parallel?{x:515,y:174,a:0}:{x:464,y:130,a:-Math.PI/4};
  return {...vehicle,target,parallel,speed:0,turn:0,reverseEntry:false,bumps:0,contact:false,notice:'',noticeTime:0,
    obstacles:parallel?[{x:249,y:254,a:0},{x:502,y:254,a:0}]:[{x:284,y:222,a:target.a},{x:460,y:222,a:target.a}]}
}
function corners(c,halfL=33,halfW=16){const u=Math.cos(c.a),v=Math.sin(c.a);return [[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>[c.x+i*halfL*u-j*halfW*v,c.y+i*halfL*v+j*halfW*u])}
function local(x,y,c){const dx=x-c.x,dy=y-c.y;return [dx*Math.cos(c.a)+dy*Math.sin(c.a),-dx*Math.sin(c.a)+dy*Math.cos(c.a)]}
function overlaps(a,b){return [a,b].every(c=>{
  const p=corners(a).map(([x,y])=>local(x,y,c)),q=corners(b).map(([x,y])=>local(x,y,c));
  return [0,1].every(i=>Math.min(...p.map(v=>v[i]))<=Math.max(...q.map(v=>v[i]))&&Math.min(...q.map(v=>v[i]))<=Math.max(...p.map(v=>v[i])))
})}
function centered(v){return corners(v).every(([x,y])=>{const [a,b]=local(x,y,v.target);return Math.abs(a)<=v.target.l/2&&Math.abs(b)<=v.target.w/2})}
function inBay(v){const [x,y]=local(v.x,v.y,v.target);return Math.abs(x)<=v.target.l/2&&Math.abs(y)<=v.target.w/2}
function parked(v){return centered(v)&&Math.cos(v.a-v.target.a)>.965&&Math.abs(v.speed)<1.5&&(v.parallel||v.reverseEntry)}
function updateYard(v,dt){
  const down=k=>held.has(k)||[...touches.values()].includes(k);
  const power=Number(down('up'))-Number(down('down'));
  v.turn+=(Number(down('right'))-Number(down('left'))-v.turn)*Math.min(1,dt*9);
  const goal=power*(power>0?78:57);v.speed+=Math.sign(goal-v.speed)*Math.min(Math.abs(goal-v.speed),dt*(power?126:230));
  const a=v.a+v.speed/44*Math.tan(v.turn*.58)*dt;
  const next={x:v.x+v.speed*Math.cos(a)*dt,y:v.y+v.speed*Math.sin(a)*dt,a};
  const hit=corners(next).some(([x,y])=>x<24||x>776||y<60||y>291)||v.obstacles.some(o=>overlaps(next,o));
  if(hit){if(!v.contact&&power){v.bumps++;v.notice='Contato com o limite. Pare e corrija a trajetória.';v.noticeTime=2}v.speed=0;v.contact=true}
  else{if(!inBay(v)&&inBay({...next,target:v.target}))v.reverseEntry=v.speed<0;Object.assign(v,next);if(Math.abs(v.speed)>1)v.contact=false}
  v.noticeTime=Math.max(0,v.noticeTime-dt)
}
function drawYard(v,t){
  rect(0,0,800,360,'#adc2a2');rect(0,40,800,270,'#53686b');rect(0,43,800,6,cream);rect(0,293,800,8,'#ead8ac');
  for(let i=0;i<14;i++)rect(i*63+(i%2)*6,90,30,2,'#d9cb985e');
  for(let i=0;i<11;i++){rect(i*80,302,2,21,'#8c9d88');tree(i*92+24,338,15+i%3*4)}
  const b=v.target;g.save();g.translate(b.x,b.y);g.rotate(b.a);rect(-b.l/2,-b.w/2,b.l,b.w,'#50877e');
  g.strokeStyle='#bff2c7';g.lineWidth=3;g.setLineDash([9,4]);g.strokeRect(-b.l/2,-b.w/2,b.l,b.w);g.setLineDash([]);text('VAGA',-21,6,16,'#cff2cf');g.restore();
  v.obstacles.forEach((o,i)=>car(o.x,o.y,o.a,i?'#e1b855':'#84a5b4'));
  if(!v.parallel){g.save();g.translate(b.x,b.y);g.rotate(b.a);g.strokeStyle='#f6e0a8';g.lineWidth=2;g.setLineDash([3,7]);g.beginPath();g.moveTo(b.l/2+5,0);g.lineTo(b.l/2+95,0);g.stroke();g.restore()}
  car(v.x,v.y,v.a,'#f18b59');text(v.parallel?'ESTACIONAMENTO PARALELO':'ESTACIONAMENTO EM ÂNGULO',20,29,17,ink);
  if(parked(v))text('Posição correta · confirme o estacionamento',20,334,17,ink)
}
