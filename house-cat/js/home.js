/* Side-on dollhouse. Interactive surfaces use the same dimensions as the simulation. */
const furniture = {
  desk: {x:-8, top:1.85, half:1.8},
  sofa: {x:-.7, top:.98, half:2.0},
  table: {x:8, top:1.64, half:1.55}
};

function makeHome(canvas) {
  const T=THREE, renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'});
  T.ColorManagement.legacyMode=false;
  renderer.outputEncoding=T.sRGBEncoding;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.91;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-7,7,4,-4,.1,70);
  scene.background=new T.Color(0xead5af);
  scene.add(new T.HemisphereLight(0xfff7de,0xd4b0a7,.82));
  const sunlight=new T.DirectionalLight(0xffe3b1,1.08);sunlight.position.set(-5,10,6);scene.add(sunlight);
  sunlight.castShadow=true;sunlight.shadow.mapSize.set(1024,1024);
  Object.assign(sunlight.shadow.camera,{left:-15,right:15,top:10,bottom:-10,near:.1,far:36});sunlight.shadow.camera.updateProjectionMatrix();
  sunlight.shadow.normalBias=.024;
  const box=new T.BoxGeometry(),ball=new T.SphereGeometry(1,18,12),cone=new T.ConeGeometry(1,1,4),disc=new T.CylinderGeometry(1,1,1,32);
  const wood=0xaf7049,oak=0xe0a76b,cream=0xffe5b2,teal=0x31847d,ink=0x413330,orange=0xe8893b,stripe=0x9e532f,blush=0xe59484;
  const mats=new Map();
  function part(root,geo,color,x,y,z,a,b,c){
    if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.85}));
    const m=new T.Mesh(geo,mats.get(color));m.position.set(x,y,z);m.scale.set(a,b,c);root.add(m);return m
  }
  function group(root,x=0,y=0,z=0){const g=new T.Group();root.add(g);g.position.set(x,y,z);return g}
  const block=(r,k,x,y,z,a,b,c)=>part(r,box,k,x,y,z,a,b,c);
  const oval=(r,k,x,y,z,a,b,c)=>part(r,ball,k,x,y,z,a,b,c);
  const tube=(r,k,x,y,z,a,b,c)=>part(r,disc,k,x,y,z,a,b,c);
  function label(root,text,x,y,z,w,h,fg,bg){
    const cv=document.createElement('canvas');cv.width=512;cv.height=192;
    const cx=cv.getContext('2d');cx.fillStyle=bg;cx.fillRect(0,0,512,192);cx.fillStyle=fg;cx.textAlign='center';cx.textBaseline='middle';cx.font='bold 92px Trebuchet MS, sans-serif';cx.fillText(text,256,99,480);
    const texture=new T.CanvasTexture(cv);texture.encoding=T.sRGBEncoding;
    const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture}));root.add(m);m.position.set(x,y,z);return m
  }
  // Three rooms share a continuous walkable floor.
  for(const [x,color] of [[-8.7,0xd0b1b9],[0,0x93beb0],[8.7,0xf4c892]]){
    block(scene,color,x,3.3,-2.9,8.7,6.8,.24);
    block(scene,cream,x,.18,-2.7,8.7,.36,.1);
  }
  for(let i=0;i<40;i++)block(scene,i%3?0xdca971:0xd5a06a,-13+i*.67,-.12,-.1,.657,.24,6.2);
  function rug(x,c1,c2,w){oval(scene,c1,x,.012,.35,w,.024,1.18);oval(scene,c2,x,.034,.35,w*.94,.013,1.05);
    for(let i=-3;i<=3;i++)block(scene,c1,x+i*w*.23,.052,.35,.035,.015,1.28)}
  rug(-.65,0xcb806e,0xf2b491,3.1);rug(-8,teal,0x96beb0,2.3);
  function windowAt(x){block(scene,oak,x,3.8,-2.68,3.7,2.75,.18);block(scene,0x9ed4dc,x,3.8,-2.56,3.48,2.52,.1);
    oval(scene,0xffdb89,x+.93,4.45,-2.47,.31,.31,.04);
    for(let i=0;i<5;i++)oval(scene,i%2?0x8fbb94:0x76ab8a,x-1.24+i*.59,2.96,-2.48,.47,.42+i%2*.14,.035);
    block(scene,cream,x,3.8,-2.4,.1,2.58,.13);block(scene,cream,x,3.72,-2.4,3.5,.1,.13);
    block(scene,oak,x,2.48,-2.36,3.95,.15,.46)}
  windowAt(1.1);windowAt(9.2);
  function plant(x,y,z,size){const p=group(scene,x,y,z);p.scale.setScalar(size);tube(p,0xc47352,0,.23,0,.31,.46,.31);tube(p,0xe7976c,0,.45,0,.35,.11,.35);
    for(let i=0;i<7;i++){let a=i*2.4;let l=oval(p,i%2?0x639668:0x40775f,Math.sin(a)*.23,.75+i%3*.13,Math.cos(a)*.18,.13,.43,.1);l.rotation.z=-Math.sin(a)*.65}}
  plant(-11,.02,-1.65,1.42);plant(4.15,.02,-1.6,1.27);plant(11.45,.02,-1.8,1.5);
  for(const [x,y] of [[-10,3.5],[-6,4.4],[5.2,3.5]]){
    block(scene,wood,x,y,-2.67,1.3,1.53,.13);block(scene,cream,x,y,-2.55,1.14,1.37,.05);
    oval(scene,0xf2ae65,x+.21,y+.28,-2.5,.2,.2,.035);
    oval(scene,teal,x-.1,y-.24,-2.48,.45,.24,.04)
  }
  function table(x,top,half){block(scene,oak,x,top-.09,-.1,half*2,.18,1.55);
    for(const side of [-1,1])for(const z of [-.65,.45])block(scene,wood,x+side*(half-.19),(top-.18)/2,z,.14,top-.18,.15)}
  table(-8,1.85,1.8);table(8,1.64,1.55);
  const laptop=group(scene,-8,1.86,.06);
  block(laptop,0x686580,0,.04,0,1.03,.08,.72);block(laptop,0x49465c,0,.41,-.32,1.04,.78,.09);
  const screen=label(laptop,'09:00',0,.42,-.257,.9,.57,'#baf9df','#344d59');
  const typo=label(laptop,'jjjjjjjj',0,.42,-.25,.9,.57,'#fff0ad','#775779');typo.visible=false;
  for(let i=0;i<8;i++)block(laptop,cream,-.39+i*.11,.089,-.03,.072,.018,.17);
  for(let i=0;i<6;i++)block(scene,[teal,blush,oak][i%3],-9.45+i*.16,2.13,-.48,.14,.54+i%2*.13,.48);
  block(scene,wood,-8.5,3.36,-2.45,3.2,.12,.6);plant(-7.4,3.43,-2.45,.65);
  const sofa=group(scene,-.7,0,-.32);
  block(sofa,0x906453,0,.27,0,3.55,.35,1.47);
  block(sofa,0xea9875,0,.67,-.06,3.8,.60,1.47);block(sofa,0xe69072,0,1.18,-.65,3.85,1.08,.33);
  for(const i of [-1,1]){oval(sofa,0xf4ad88,i*1.80,.91,0,.23,.32,.78);oval(sofa,0xf0a780,i*.86,.92,.06,.87,.08,.66);const pillow=block(sofa,i<0?0xffce83:teal,i*1.17,1.35,-.38,.65,.67,.22);pillow.rotation.z=i*.15}
  const clawMarks=group(sofa,0,0,0);for(let i=0;i<3;i++)block(clawMarks,0xa65347,-.35+i*.13,.68,.691,.039,.32,.018).rotation.z=-.28;
  const crate=group(scene,3.4,0,.15);block(crate,0xaa7045,0,.12,0,1.28,.24,1.03);
  for(const z of [-.49,.49])block(crate,0xd79b61,0,.34,z,1.28,.59,.065);
  for(const sign of [-1,1]){block(crate,oak,sign*.6,.32,0,.08,.58,1);block(crate,0xebba81,sign*.78,.61,0,.37,.06,1).rotation.z=sign*.22}
  label(crate,'PUDIM',0,.35,.53,.85,.29,'#754a38','#d79b61');
  const cup=group(scene,8.65,1.65,.22);tube(cup,teal,0,.25,0,.25,.48,.25);tube(cup,0x503727,0,.494,0,.21,.014,.21);
  const handle=new T.Mesh(new T.TorusGeometry(.15,.046,8,16),mats.get(teal));handle.position.set(.26,.25,0);cup.add(handle);
  const spill=oval(scene,0x895835,9.87,.025,.22,.57,.022,.36);
  const vacuum=group(scene,0,0,.3);tube(vacuum,0x3c575b,0,.17,0,.65,.31,.55);tube(vacuum,0xa2c4b7,0,.34,0,.61,.07,.51);oval(vacuum,teal,.28,.39,.03,.13,.042,.1);
  const yarn=group(scene,-4.5,.25,.34);oval(yarn,0xbc6e92,0,0,0,.25,.25,.25);
  for(let i=0;i<4;i++){const loop=new T.Mesh(new T.TorusGeometry(.239,.015,6,25),mats.get(cream));loop.rotation.set(.2,i*.63,.4);yarn.add(loop)}

  // Pudim faces +X. The slight turn toward the camera keeps both eyes readable.
  const cat=group(scene),rig=group(cat),head=group(rig,.4,.9,.03);
  oval(rig,orange,-.05,.58,0,.66,.41,.36);oval(rig,cream,.34,.62,.02,.35,.33,.32);
  oval(head,orange,.06,0,0,.43,.4,.38);
  for(const side of [-1,1]){
    const ear=part(head,cone,orange,-.06,.39,side*.24,.235,.42,.21);ear.rotation.y=Math.PI/4;
    const inner=part(head,cone,blush,-.002,.40,side*.24,.16,.27,.15);inner.rotation.y=Math.PI/4;
  }
  const eyes=[];for(const side of [-1,1]){
    const e=group(head,.381,.066,side*.197);oval(e,cream,0,0,0,.066,.106,.099);oval(e,ink,.047,.009,side*.018,.04,.078,.051);oval(e,0xffffff,.077,.045,side*.02,.019,.021,.019);eyes.push(e);
    oval(head,cream,.396,-.078,side*.094,.115,.105,.106);
    for(let j=0;j<2;j++){const whisker=block(head,ink,.407,-.068-j*.05,side*.33,.013,.012,.36);whisker.rotation.x=side*(.1-j*.2)}
  }
  oval(head,blush,.49,-.027,0,.065,.048,.06);
  for(let i=-1;i<=1;i++)oval(head,stripe,.20,.323,i*.12,.15,.045,.034);
  for(let i=0;i<3;i++)oval(rig,stripe,-.42+i*.22,.89,0,.062,.07,.23);
  const collar=tube(rig,teal,.31,.84,0,.31,.09,.31);collar.rotation.z=-.23;oval(rig,0xffc148,.43,.77,.27,.08,.09,.045);
  const legs=[];for(const x of [-.39,.32])for(const z of [-.21,.21]){const leg=group(rig,x,.47,z);oval(leg,orange,0,-.15,0,.145,.21,.13);oval(leg,cream,.044,-.34,0,.16,.10,.14);legs.push(leg)}
  const tail=[];let joint=group(rig,-.56,.58,0);for(let i=0;i<6;i++){const seg=group(joint,i?-.14:0,i?.08:0,0);oval(seg,i%2?stripe:orange,-.072,.045,0,.18-i*.012,.13-i*.008,.12-i*.008);tail.push(seg);joint=seg}
  const rivalCat=cat.clone(true),rivalRig=rivalCat.children[0];
  rivalCat.traverse(m=>{if(m.isMesh&&m.material&&[orange,stripe].includes(m.material.color.getHex())){
    const material=m.material.clone();material.color.setHex(m.material.color.getHex()===orange?0x71899a:0x43515e);m.material=material
  }});
  rivalCat.visible=false;scene.add(rivalCat);
  const shadow=oval(scene,0xb18565,0,.027,.3,.67,.018,.31);
  const human=group(scene,0,0,-1.12),body=group(human);
  const feet=[];for(const i of [-1,1]){const thigh=group(body,i*.20,1.1,0);block(thigh,0x52647c,0,-.42,0,.33,.9,.38);oval(thigh,cream,0,-.96,.10,.21,.12,.32);feet.push(thigh)}
  oval(body,0xa377a2,0,1.57,0,.52,.61,.34);oval(body,0xb98566,0,2.41,0,.36,.42,.31);oval(body,0x514240,0,2.70,-.035,.38,.20,.32);
  oval(body,0xb57b59,0,2.36,.291,.069,.073,.071);
  oval(body,0x784d43,0,2.25,.274,.083,.026,.024);
  for(const side of [-1,1]){
    oval(body,0x514240,side*.125,2.53,.281,.055,.016,.018).rotation.z=side*.12;
    oval(body,0xb98566,side*.338,2.42,0,.06,.085,.058);
  }
  const arms=[];for(const i of [-1,1]){oval(body,ink,i*.12,2.46,.288,.031,.043,.034);const arm=group(body,i*.43,1.89,0);oval(arm,0xa377a2,0,-.18,0,.145,.25,.16);oval(arm,0xb98566,0,-.49,0,.129,.21,.13);arms.push(arm)}
  const sparkle=group(scene);for(let i=0;i<8;i++)oval(sparkle,0xffcc60,0,0,0,.054,.054,.054);
  // Keep shadow casters to silhouettes, so small fittings stay inexpensive on phones.
  for(const root of [cat,human,sofa,cup,crate,laptop,vacuum])root.traverse(m=>{if(m.isMesh)m.castShadow=true});
  scene.traverse(m=>{if(m.isMesh && m.geometry===box)m.receiveShadow=true});
  let cameraX=0,span=8;
  function resize(){const aspect=canvas.clientWidth/Math.max(1,canvas.clientHeight);span=Math.max(5.65,Math.min(10.8,6.3*aspect));const vertical=span/aspect;
    camera.left=-span/2;camera.right=span/2;camera.top=vertical/2;camera.bottom=-vertical/2;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.55));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)}
  addEventListener('resize',resize);resize();
  return function draw(s,dt){
    const {t,x,y,face}=s,walk=s.walk,phase=s.stride,rest=s.nap;
    rivalCat.visible=s.phase===2;rivalCat.position.set(s.rivalX,.055,.47);rivalRig.rotation.y=-Math.PI+.51;
    rivalRig.position.y=Math.sin(t*3.1)*.025+(s.rivalState==='windup'?Math.sin(Math.min(1,s.rivalTimer/.82)*Math.PI)*.17:0);
    cat.position.set(x,y+.055,.49);rig.rotation.y=face>0?-.51:-Math.PI+.51;
    rig.position.y=rest?-.18:walk?Math.abs(Math.cos(phase))*.052:Math.sin(t*2.4)*.014;rig.scale.set(1,rest?.81:1,1);
    head.rotation.z=rest?-.22:Math.sin(t*2)*.035+s.mew*.15;head.rotation.y=Math.sin(t*.9)*.08;
    eyes.forEach(e=>e.scale.y=rest?.07:(t%3.8>.15?1:.13));
    legs.forEach((l,i)=>{l.rotation.z=rest?.75:(walk?Math.sin(phase+(i===0||i===3?0:Math.PI))*.63:s.y>.1?.24:0)+(i===3?s.swat*1.45:0)});
    tail.forEach((seg,i)=>{seg.rotation.z=i===0?-.29:-.15;seg.rotation.y=Math.sin(t*3.1-i*.43)*.24});
    shadow.position.x=x;shadow.scale.x=.67/(1+y*.25);
    cup.position.set(8.65+Math.min(1,s.cupAge*1.8)*1.27,Math.max(.24,1.65+1.3*s.cupAge-4.8*s.cupAge*s.cupAge),.22);cup.rotation.z=-Math.min(1,s.cupAge*1.7)*1.6;
    spill.visible=s.cupAge>.75;clawMarks.visible=s.scratches>0;clawMarks.scale.x=Math.min(1,s.scratches/3);typo.visible=s.typed;screen.visible=!s.typed;
    vacuum.position.x=s.robot;vacuum.rotation.y=Math.sin(t*.7)*.08;yarn.position.x=s.yarn;yarn.rotation.z=-s.yarn*3.9;
    human.position.x=s.human;body.position.y=Math.abs(Math.sin(t*6))*s.humanSpeed*.019;feet.forEach((f,i)=>f.rotation.x=Math.sin(t*6+i*Math.PI)*s.humanSpeed*.16);
    arms.forEach((arm,i)=>arm.rotation.z=(i?1:-1)*(s.reaction>0?1.3+Math.sin(t*8)*.12:.10));
    sparkle.visible=s.effect>0;sparkle.position.set(s.fx,s.fy,.85);sparkle.children.forEach((p,i)=>{const a=i*.785,r=(1-s.effect)*.85;p.position.set(Math.cos(a)*r,Math.sin(a)*r+.22,0);p.visible=s.effect>.04});
    const goal=Math.max(-13+span/2,Math.min(13-span/2,x+face*.35));
    cameraX+=(goal-cameraX)*(1-Math.exp(-dt*6));const cy=1.83+Math.max(0,y-1.5)*.15;
    camera.position.set(cameraX,cy+2.25,12);camera.lookAt(cameraX,cy,0);renderer.render(scene,camera)
  }
}

