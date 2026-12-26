import {FLOOR} from './levels.js';

const HEIGHT = 560;
const TAU = Math.PI*2;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const number = seed => {
  const x = Math.sin(seed*127.1+311.7)*43758.5453;
  return x-Math.floor(x);
};

export function createRenderer(canvas) {
  const c = canvas.getContext('2d');
  let width = 1000, center = 340, skyCache, cacheKey;
  const viewWidth = () => canvas.clientHeight ? Math.round(canvas.clientWidth/canvas.clientHeight*HEIGHT) : 1000;
  function poly(color,...points) {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(...points[0]);
    for (const point of points.slice(1)) c.lineTo(...point);
    c.closePath();
    c.fill();
  }
  function ellipse(color,x,y,rx,ry,angle=0) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x,y,rx,ry,angle,0,TAU);
    c.fill();
  }
  function stroke(color,weight,...points) {
    c.strokeStyle=color;
    c.lineWidth=weight;
    c.lineCap='round';
    c.beginPath();
    c.moveTo(...points[0]);
    for (const point of points.slice(1)) c.lineTo(...point);
    c.stroke();
  }
  function glow(color,x,y,r,alpha=1) {
    const light = c.createRadialGradient(x,y,0,x,y,r);
    light.addColorStop(0,color);
    light.addColorStop(1,'transparent');
    c.save();
    c.globalAlpha=alpha;
    c.fillStyle=light;
    c.fillRect(x-r,y-r,r*2,r*2);
    c.restore();
  }
  function tree(x,y,s,color,seed) {
    c.save();
    c.translate(x,y);
    c.scale(s,s);
    const bend = (number(seed)-.5)*73;
    poly(color,[-50,8],[-16,-23],[-9,-161],[bend-15,-359],[bend+12,-359],[12,-170],[25,-34],[62,9],[10,-4],[-6,-19]);
    stroke(color,11,[-6,-116],[-59,-213],[-107,-244]);
    stroke(color,8,[2,-168],[51,-240],[108,-266]);
    stroke(color,4,[-53,-203],[-41,-260],[-59,-299]);
    for (let i=0;i<7;i++) {
      const r = number(seed+i+15);
      ellipse(color,(i-3)*37+bend,-300-r*66,48+r*25,18+r*22,-.12);
    }
    c.restore();
  }
  function architecture(scene,x,y,s,color,seed,accent) {
    c.save();
    c.translate(x,y);
    c.scale(s,s);
    if (['village','dawn','market','house'].includes(scene)) {
      const h = scene==='house' ? 283 : 110+number(seed)*88;
      stroke(color,12,[-78,9],[-72,-h+38]);
      stroke(color,10,[75,7],[76,-h+35]);
      poly(color,[-95,-h+4],[-70,-52],[87,-48],[78,-h-1]);
      poly(color,[-125,-h+16],[-39,-h-76],[44,-h-63],[112,-h+11],[63,-h-2],[-75,-h-3]);
      if (scene==='market') {
        poly(accent,[-91,-h+13],[82,-h+11],[102,-h+46],[-112,-h+45]);
        for (let i=-87;i<84;i+=29) stroke(color,7,[i,-h+16],[i-9,-h+44]);
      } else {
        c.fillStyle=accent;c.fillRect(-46,-h+39,25,36);
        stroke(color,3,[-34,-h+38],[-34,-h+76]);
        stroke(color,3,[-47,-h+58],[-21,-h+58]);
      }
      for (let i=0;i<5;i++) stroke('#080d113d',2,[-68,-65-i*14],[76,-65-i*14]);
    } else if (['bells','bridge'].includes(scene)) {
      const h = 195+number(seed)*85;
      stroke(color,13,[-53,30],[-24,-h],[54,-h],[86,22]);
      stroke(color,9,[-46,-37],[63,-h+29],[-36,-h+48],[75,-46]);
      stroke(color,3,[12,-h],[13,-h+68]);
      if (scene==='bells') {
        c.fillStyle=accent;
        c.beginPath();c.moveTo(-14,-h+110);c.quadraticCurveTo(0,-h+102,1,-h+76);
        c.quadraticCurveTo(12,-h+60,25,-h+76);c.quadraticCurveTo(25,-h+101,40,-h+111);c.fill();
        ellipse(color,13,-h+114,7,6);
      }
    } else if (['mountain','heart'].includes(scene)) {
      const h = 180+number(seed)*150;
      poly(color,[-179,40],[-129,-h*.5],[-63,-h*.73],[-28,-h],[53,-h*.7],[72,-h*.34],[185,44]);
      poly(accent,[-63,-h*.73],[-28,-h],[-22,-h*.64],[-62,-h*.34],[-86,-h*.32]);
      if (scene==='heart') stroke(accent,2,[19,6],[12,-83],[41,-136],[11,-190],[24,-230]);
    } else {
      tree(0,0,scene==='forest'?1.24:1,color,seed);
      if (scene==='river') {
        stroke(color,4,[-65,6],[-70,-52]);
        stroke(color,3,[-84,10],[-92,-29]);
      }
    }
    c.restore();
  }

  function backdrop(state) {
    const {chapter,camera,age:t,index} = state;
    const [ink,mist,amber] = chapter.palette;
    const key = index+':'+width;
    if (cacheKey!==key) {
      cacheKey = key;
      skyCache = c.createLinearGradient(0,0,0,HEIGHT);
      skyCache.addColorStop(0,'#080f19');skyCache.addColorStop(.44,ink);
      skyCache.addColorStop(.78,mist);skyCache.addColorStop(1,'#0a191c');
    }
    c.fillStyle=skyCache;c.fillRect(0,0,width,HEIGHT);
    const moon = width*.71-camera*.059;
    glow(index===9?'#f5d38b55':'#a9d8cd35',moon,177,242);
    ellipse(index===9?'#f3d692':'#b0c4b0a0',moon,153,index===9?45:25,index===9?45:25);
    for (let layer=0;layer<3;layer++) {
      const step=layer===0?123:layer===1?182:275;
      const offset=camera*(.12+layer*.145);
      const base=395+layer*20;
      const fill=[ink,'#13262a','#102023'][layer];
      for (let i=Math.floor(offset/step)-2;i<Math.ceil((offset+width)/step)+2;i++) {
        const seed = i+index*44+layer*377;
        const x=i*step-offset+number(seed)*79;
        architecture(chapter.scene,x,base, .55+layer*.32+number(seed+5)*.29,fill,seed,layer===2?amber+'65':mist+'45');
      }
      glow(mist+'44',width*(.24+layer*.29)+Math.sin(t*.21+layer)*68,345+layer*23,240);
    }
    // Light shafts and drifting fog separate the stage from the silhouettes.
    c.save();
    const beam=c.createLinearGradient(moon,50,moon,425);
    beam.addColorStop(0,mist+'40');beam.addColorStop(1,mist+'00');
    poly(beam,[moon-19,49],[moon+37,38],[moon-158,428],[moon-320,440]);
    poly(beam,[moon+52,26],[moon+80,26],[moon+19,425],[moon-90,435]);
    c.restore();
    const water=c.createLinearGradient(0,FLOOR,0,HEIGHT);
    water.addColorStop(0,ink);water.addColorStop(.35,'#1b343b');water.addColorStop(1,'#090f17');
    c.fillStyle=water;c.fillRect(0,FLOOR,width,HEIGHT-FLOOR);
    for(let i=0;i<34;i++){
      const x=((number(i+11)*(width+140)-t*31*(index===9?-1:1)-camera*.19)%(width+140)+width+140)%(width+140)-65;
      const y=FLOOR+5+number(i+614)*101;
      stroke(i%7===0?amber+'44':mist+'32',1+(i%3)*.4,[x,y],[x+9+number(i+91)*65,y]);
    }
  }

  function floor(platform,index) {
    const {x,y,w,raised} = platform;
    const wooden=raised || [0,1,2,3,5,6,9].includes(index);
    const depth=raised?20:HEIGHT-y+56;
    const top = c.createLinearGradient(0,y,0,y+depth);
    top.addColorStop(0,wooden?'#534a39':'#536052');
    top.addColorStop(.22,wooden?'#302820':'#2a3933');top.addColorStop(1,'#0c1214');
    poly(top,[x,y],[x+w,y],[x+w-3,y+depth],[x+2,y+depth]);
    stroke(wooden?'#93846a':'#788b67',2,[x,y+1],[x+w,y+1]);
    for(let j=x+12;j<x+w;j+=wooden?34:25){
      if (j<leftEdge-90 || j>leftEdge+width+90) continue;
      const n=number(j+index*31);
      if(wooden){
        stroke('#14161891',1,[j,y+2],[j-3,y+Math.min(depth-2,22+n*18)]);
        stroke('#a1906940',1,[j-7,y+8],[j+17,y+7+n*6]);
        if(!raised && n>.44) poly('#10191a',[j-5,y+24],[j+8,y+22],[j+10,y+96],[j-6,y+110]);
      } else {
        poly('#253831',[j-5,y+3],[j+n*8,y-7-n*6],[j+9,y+3]);
        stroke('#6a79524c',1,[j+8,y+5],[j+24,y+9]);
      }
    }
  }

  function cover(x) {
    const y=FLOOR;
    poly('#263732',[x-46,y],[x-43,y-48],[x-27,y-63],[x+32,y-62],[x+45,y-47],[x+47,y]);
    poly('#172623',[x-46,y-1],[x-41,y-44],[x+39,y-42],[x+47,y-1]);
    for(let i=-35;i<42;i+=12) stroke('#6f79604c',2,[x+i,y-43],[x+i-4,y-2]);
    stroke('#9ea78b95',2,[x-42,y-46],[x-25,y-60],[x+31,y-59],[x+42,y-47]);
  }

  function marker(x,y,label,lit,t,shape) {
    const aura=lit?'#82efe9':'#e0b77b';
    glow(aura+'45',x,y-32,44+Math.sin(t*3)*4);
    stroke('#373731',7,[x,y],[x,y-34]);
    if (shape==='rope') {
      stroke('#9b8061',3,[x,y-43],[x-6,y-82],[x+4,y-188]);
    }
    poly('#221f20',[x,y-56],[x+15,y-36],[x,y-17],[x-15,y-36]);
    stroke(aura,1.4,[x,y-48],[x+9,y-36],[x,y-25],[x-9,y-36],[x,y-48]);
    ellipse(aura,x,y-36,2,3);
    c.font='600 12px system-ui';c.textAlign='center';
    c.fillStyle='#efe5c7';c.fillText(label,x,y-66);
  }

  function props(state,gate) {
    const {puzzle,chapter,solved,crate,boat,age,order,pull} = state;
    for (const [a,b] of chapter.tunnels || []) {
      poly('#151b1d',[a,FLOOR-37],[a+4,FLOOR-111],[b-3,FLOOR-105],[b,FLOOR-37]);
      stroke('#76614b',5,[a,FLOOR-39],[b,FLOOR-39]);
      for(let x=a+10;x<b;x+=24) stroke('#3d3930',2,[x,FLOOR-97],[x-3,FLOOR-43]);
    }
    if(crate){
      const {x,y,w,h}=crate;
      poly('#694b32',[x-w/2,y],[x-w/2,y-h],[x+w/2,y-h],[x+w/2,y]);
      poly('#3c2f26',[x-w/2+5,y-4],[x-w/2+5,y-h+6],[x+w/2-6,y-h+6],[x+w/2-6,y-4]);
      stroke('#a1794e',4,[x-w/2+4,y-3],[x+w/2-4,y-h+4]);
    }
    if(boat){
      const x=boat.x;
      poly('#865e46',[x-4,FLOOR-4],[x+94,FLOOR-4],[x+75,FLOOR+18],[x+16,FLOOR+18]);
      stroke('#d1a97d',3,[x-3,FLOOR-3],[x+93,FLOOR-3]);
    }
    if (!['boat','rope'].includes(puzzle.type) && !solved) {
      poly('#0d1417',[gate-4,FLOOR],[gate-4,FLOOR-241],[gate+12,FLOOR-254],[gate+18,FLOOR]);
      stroke('#725945',2,[gate-4,FLOOR-241],[gate-4,FLOOR]);
    }
    if(!solved){
      const labels={lever:'Alavanca',order:'Pista de Tico',choice:'Pista de Jade',flame:'Símbolo',boat:'Corda da canoa',rope:'Segure Usar'};
      marker(puzzle.x,puzzle.y??FLOOR,pull>0?`Puxando · ${Math.round(pull/.85*100)}%`:labels[puzzle.type],false,age,puzzle.type);
      puzzle.items?.forEach((x,i)=>marker(x,FLOOR,puzzle.labels[i],puzzle.order?.slice(0,order).includes(i),age,puzzle.type));
    } else if(!boat) marker(puzzle.x,puzzle.y??FLOOR,'',true,age,puzzle.type);
    marker(chapter.length-90,FLOOR,'Saída',solved,age);
  }

  function creature(e,t) {
    if(e.disabled) return;
    c.save();c.translate(e.x,FLOOR+1);c.scale(e.face*e.size/100,e.size/100);
    const sway=Math.sin(t*3)*5;
    const step=Math.sin(e.phase*(e.alert>.1?11:5))*13;
    const outline='#293b3c', body='#0b1318', rim=e.alert>.1?'#e4a781':'#9baa92';
    ellipse('#050b10a0',0,-1,40,9);
    stroke(outline,11,[-13,-53],[-19+step,-27],[-15+step,0]);
    stroke(body,9,[14,-54],[20-step,-29],[14-step,0]);
    if(e.kind==='water'){
      poly(body,[-48,-15],[-26,-65],[5,-86],[35,-67],[54,-26],[24,-13]);
      stroke(outline,5,[-40,-19],[-9,-8],[42,-17]);
    } else {
      c.fillStyle=body;c.beginPath();c.moveTo(-34,-37);c.bezierCurveTo(-47,-93,-23+sway,-126,9+sway,-114);
      c.bezierCurveTo(39,-101,38,-54,27,-34);c.fill();
      stroke(outline,4,[-31,-75],[-42,-45],[-38-step*.3,-13]);
      stroke(body,10,[24,-77],[45,-53],[53+step*.3,-20]);
      if(e.kind==='light') poly('#1e2930',[19,-78],[70,-128],[54,-63],[64,-35],[14,-50]);
      if(e.kind==='sound') poly(outline,[-8,-98],[-39,-142],[-18,-129],[4,-105],[32,-133],[37,-101]);
      if(e.kind==='chase') stroke(outline,3,[8,-113],[33,-126],[44,-166]);
    }
    const eyeY=e.kind==='water'?-56:-94;
    glow(rim+'58',18+sway,eyeY,19);
    ellipse(rim,17+sway,eyeY,2.8,4);
    ellipse(rim,28+sway,eyeY-1,2.2,3);
    c.restore();
  }

  function companions(state) {
    const {dog,bird,player:p,age:t}=state;
    c.save();c.translate(dog.x,dog.y);c.scale(p.face,1);
    const stride=Math.sin(t*14)*Math.min(5,Math.abs(p.vx)/28);
    stroke('#281a19',4,[-10,-9],[-13+stride,0]);
    stroke('#53362a',4,[10,-9],[10-stride,0]);
    stroke('#93674c',3,[-14,-10],[-24,-17+Math.sin(t*7)*3]);
    ellipse('#7b503a',0,-10,16,8);
    ellipse('#b48159',13,-14,8,8,-.2);
    poly('#4d3024',[8,-17],[9,-27],[16,-20]);
    ellipse('#22201d',20,-13,3.8,2.7);
    ellipse('#e2cb9e',16,-16,1,1);
    stroke('#a9e1b0',2,[7,-11],[11,-8]);
    c.restore();
    c.save();c.translate(bird.x,bird.y+Math.sin(t*5)*5);c.scale(p.face,1);
    const wing=Math.sin(t*18)*13;
    poly('#285859',[-6,0],[-22,19],[-14,2]);
    ellipse('#477059',0,0,9,6,-.47);
    poly('#669768',[0,0],[-11,-10-wing],[-16,-4-wing],[-8,4]);
    ellipse('#82a363',6,-5,6,6);
    poly('#d7aa62',[9,-8],[16,-6],[10,-1]);
    ellipse('#111c20',7,-6,1.4,1.4);
    c.restore();
  }

  function protagonist(p,t,index) {
    const motion=Math.min(1,Math.abs(p.vx)/170);
    const stride=p.ground?Math.sin(t*(motion>.94?16:11))*9*motion:8;
    const h=p.crouch?.63:1;
    ellipse('#070e17ad',p.x+(index>=4?Math.sin(t*2.5)*22:-10),p.y+1,28,5,.05);
    if(index>=4){
      c.save();c.translate(p.x-23+Math.sin(t*2.7)*13,p.y);c.rotate(-.58+Math.sin(t*2)*.15);
      ellipse('#090f175e',0,-16,7,19);ellipse('#090f176e',0,-36,8,8);
      c.restore();
    }
    c.save();c.translate(p.x,p.y);c.scale(p.face,h);c.globalAlpha=p.hidden?.60:1;
    if(p.light) glow('#75dff77a',8,-32,113,.78+Math.sin(t*8)*.08);
    stroke('#272527',5,[-5,-21],[-5-stride*.65,-9],[-5-stride,0]);
    stroke('#404345',6,[5,-21],[5+stride*.73,-10],[5+stride,0]);
    stroke('#b28a62',3,[3+stride,-1],[10+stride,-1]);
    poly('#715c3d',[-10,-37],[7,-39],[11,-20],[-9,-19]);
    poly('#ac8c52',[-10,-37],[7,-39],[3,-34],[-13,-28],[-19-stride*.55,-31]);
    stroke('#84604d',4,[6,-34],[11+stride*.34,-26],[13+stride*.58,-20]);
    ellipse('#382721',-3,-46,11,12,-.19);
    ellipse('#a76e4e',3,-45,8,9,.13);
    poly('#25262a',[-12,-46],[-9,-56],[-3,-59],[8,-55],[11,-51],[1,-50],[-6,-42],[-7,-33]);
    stroke('#292226',5,[-8,-48],[-11-stride*.48,-37],[-10-stride*.65,-32]);
    ellipse('#1d2225',7,-46,1.3,1.3);
    if(p.light){
      glow('#81e9ff',7,-31,19);
      poly('#c9fbff',[5,-27],[3,-32],[8,-40],[10,-32],[9,-28]);
    }
    c.restore();
  }

  function atmosphere(state) {
    const {age:t,index,chapter,flash} = state;
    const [ink,mist,amber]=chapter.palette;
    for(let i=0;i<48;i++){
      const speed=reduced?0:12+number(i+332)*29;
      const x=((number(i+421)*(width+70)+Math.sin(t*.42+i)*15+t*speed)%(width+70))-30;
      const y=(number(i+601)*HEIGHT+t*(reduced?0:index===7?45:9))%HEIGHT;
      if(i%5===0 && [1,3,5,6,7].includes(index)) stroke(mist+'4a',1,[x,y],[x-6,y+23]);
      else ellipse(i%6===0?amber+'a0':mist+'4a',x,y,1.3+number(i)*1.3,1.05);
    }
    glow(ink+'68',width*.23+Math.sin(t*.24)*72,HEIGHT*.94,240);
    glow(mist+'38',width*.77+Math.sin(t*.19)*82,HEIGHT*.78,162);
    const vignette=c.createRadialGradient(width*.52,HEIGHT*.55,Math.min(width,HEIGHT)*.23,width*.49,HEIGHT*.53,Math.max(width,HEIGHT)*.68);
    vignette.addColorStop(0,'transparent');vignette.addColorStop(.7,'#08101737');vignette.addColorStop(1,'#03070bd9');
    c.fillStyle=vignette;c.fillRect(0,0,width,HEIGHT);
    if(flash>0) glow('#b3efe188',center,HEIGHT*.70,250,flash);
  }

  let leftEdge=0;
  function draw(state,platforms,gate) {
    width=viewWidth();
    if(canvas.width!==width) canvas.width=width;
    center=width*.34;
    backdrop(state);
    const shake=reduced?0:Math.sin(state.age*71)*state.shake*9;
    const zoom=reduced?1:state.zoom;
    leftEdge=state.camera;
    c.save();
    c.translate(center+shake,FLOOR);c.scale(zoom,zoom);c.translate(-center-state.camera,-FLOOR);
    for(const platform of platforms){
      if(platform.x+platform.w<leftEdge-70 || platform.x>leftEdge+width+70) continue;
      floor(platform,state.index);
    }
    props(state,gate);
    creature(state.enemy,state.age);
    companions(state);
    protagonist(state.player,state.age,state.index);
    for(const x of state.chapter.cover) cover(x);
    c.restore();
    atmosphere(state);
  }
  return {draw,viewWidth};
}
