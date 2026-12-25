/* Local, low-poly flight scenery. Y is world altitude, Z follows the runway. */
function createWorld(canvas) {
  const T = THREE, renderer = new T.WebGLRenderer({canvas, antialias:true, powerPreference:'low-power'});
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(54,1,.07,4400);
  scene.background = new T.Color(0xaad4dd); scene.fog = new T.FogExp2(0xb5d5da,.00053);
  scene.add(new T.HemisphereLight(0xfff5db,0x768997,1.45));
  const sun = new T.DirectionalLight(0xffdbac,1.65); sun.position.set(-200,340,150); scene.add(sun);
  const sky = new T.Mesh(new T.SphereGeometry(3300,32,20),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:'varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:'varying vec3 ray; void main(){vec3 d=normalize(ray);float h=smoothstep(-0.12,0.68,d.y);vec3 sky=mix(vec3(0.89,0.84,0.69),vec3(0.20,0.54,0.70),h);float glow=max(dot(d,normalize(vec3(-0.8,0.34,-0.45))),0.0);sky+=vec3(0.32,0.19,0.08)*pow(glow,24.0)+vec3(0.7,0.57,0.35)*smoothstep(0.9987,0.9994,glow);gl_FragColor=vec4(sky,1.0);}'
  }));scene.add(sky);
  const materials = new Map(), cube = new T.BoxGeometry(), stone = new T.IcosahedronGeometry(1,0);
  function mesh(parent,geometry,color,x,y,z,sx=1,sy=1,sz=1) {
    if (!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,flatShading:true,roughness:.92,side:T.DoubleSide}));
    const m=new T.Mesh(geometry,materials.get(color));m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;
  }
  function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
  let seed=7409;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  mesh(scene,cube,0x7d9e70,0,-4,0,3600,8,3600);
  // Each peak has irregular ridges and a continuous snow line.
  const vertices=[],colors=[];
  for(let n=0;n<66;n++){
    const a=n*2.39996,r=420+random()*890,x=Math.sin(a)*r,z=Math.cos(a)*r;
    const h=140+random()*440,w=125+random()*185;
    const summit=[x+w*.16,h,z-w*.12], foot=[],snow=[];
    for(let j=0;j<9;j++){const b=j*2*Math.PI/9,rad=w*(.77+.36*random());foot.push([x+Math.sin(b)*rad,-3,z+Math.cos(b)*rad]);const t=.58+random()*.19;snow.push(foot[j].map((v,k)=>v+(summit[k]-v)*t))}
    function tri(a,b,c,color){vertices.push(...a,...b,...c);const tint=new T.Color(color).multiplyScalar(.84+.19*random());for(let j=0;j<3;j++) colors.push(tint.r,tint.g,tint.b)}
    for(let j=0;j<9;j++){const k=(j+1)%9;tri(foot[j],foot[k],snow[j],0x657e80);tri(foot[k],snow[k],snow[j],0x70898b);tri(snow[j],snow[k],summit,0xf5f4de)}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();scene.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide})))
  mesh(scene,cube,0x919482,0,.03,0,16,.1,168);
  for(let z=-76;z<80;z+=10)mesh(scene,cube,0xf8e9b9,0,.1,z,.44,.04,4.5);
  const treeGeo=new T.ConeGeometry(1,1,6),trees=new T.InstancedMesh(treeGeo,new T.MeshStandardMaterial({color:0x486d5f,flatShading:true}),620),dummy=new T.Object3D();
  for(let i=0;i<620;i++){let x=(random()-.5)*800,z=(random()-.5)*800;if(Math.abs(x)<42 && Math.abs(z)<100)x+=90;const h=3+random()*13;dummy.position.set(x,h/2,z);dummy.scale.set(h*.31,h,h*.31);dummy.updateMatrix();trees.setMatrixAt(i,dummy.matrix)}scene.add(trees);
  mesh(scene,cube,0x789294,-22,3,18,15,6,20);mesh(scene,cube,0x354e54,-22,3,28.1,12,5.5,.2);
  const clouds=group(scene);
  const vapor=new T.InstancedMesh(stone,new T.MeshStandardMaterial({color:0xf8f3e6,flatShading:true}),240);clouds.add(vapor);
  for(let i=0;i<80;i++){let x=(random()-.5)*1600,z=(random()-.5)*1600,y=50+random()*370;for(let j=0;j<3;j++){dummy.position.set(x+j*17,y+random()*4,z);dummy.scale.set(22+random()*19,7+random()*8,17);dummy.updateMatrix();vapor.setMatrixAt(i*3+j,dummy.matrix)}}
  for(let i=0;i<26;i++){
    const x=(i%5-2)*88+(random()-.5)*18,z=(Math.floor(i/5)-2)*96;
    if(Math.abs(x)<50 && Math.abs(z)<110)continue;
    const field=mesh(scene,cube,[0x95a779,0xa5ae80,0xb1af7b][i%3],x,.08,z,61+random()*18,.08,74);field.rotation.y=.09;
  }
  const water=new T.Shape();for(let i=0;i<=60;i++){const z=-930+i*31,x=132+Math.sin(z*.007)*46;if(i===0)water.moveTo(x,-z);else water.lineTo(x,-z)}
  for(let i=60;i>=0;i--){const z=-930+i*31;water.lineTo(150+Math.sin(z*.007)*46,-z)}water.closePath();mesh(scene,new T.ShapeGeometry(water),0x76acb0,0,.24,0).rotation.x=-Math.PI/2;
  const target=group(scene,26,.16,-28);
  for(const [radius,color,y] of [[13,0xf7e2a7,0],[10,0xe67445,.04],[6,0xffe5a6,.08],[2.5,0xeb7446,.12]]){const ring=mesh(target,new T.CircleGeometry(radius,40),color,0,y,0);ring.rotation.x=-Math.PI/2}
  const plane=group(scene,0,2,-10),cream=0xffe8b3,red=0xdd5935;
  mesh(plane,stone,cream,0,0,0,1.6,1.45,6.2);mesh(plane,cube,red,0,-.13,.3,2.27,.36,6.6);
  mesh(plane,stone,0x385c68,0,1,-1,1.32,1,2.5);mesh(plane,cube,cream,0,1.47,-.5,15,.22,2.5);
  for(const x of [-7.1,7.1])mesh(plane,cube,red,x,1.49,-.5,.8,.23,2.51);
  mesh(plane,cube,cream,0,.5,4.5,4.8,.16,1.4);mesh(plane,stone,red,0,1.1,4.7,.16,1.8,1.1);
  const prop=mesh(plane,cube,0x334752,0,0,-5.4,.19,3.5,.15);
  for(const x of [-1.3,1.3]){mesh(plane,cube,0x455863,x,-1,-1,.13,1.3,.14);mesh(plane,stone,0x283d46,x,-1.6,-1,.33,.5,.5)}
  function person(color){const g=group(scene),body=mesh(g,cube,color,0,1.12,0,.56,.78,.35),head=mesh(g,stone,0xc79373,0,1.78,0,.25,.3,.24);
    const helmet=mesh(g,stone,0xe7dbb6,0,1.94,0,.29,.21,.28), goggles=mesh(g,cube,0x294c59,0,1.83,-.21,.43,.14,.12),pack=mesh(g,cube,0x2e474e,0,1.15,.23,.48,.65,.32);
    const arms=[],legs=[];for(const side of [-1,1]){arms.push(mesh(g,cube,color,side*.37,1.09,0,.19,.68,.21));legs.push(mesh(g,cube,0x394e57,side*.16,.44,0,.23,.83,.26))}
    return {g,body,head,helmet,goggles,pack,arms,legs}}
  const hero=person(0x277c80),crew=[person(0x427d82),person(0xd7a849),person(0x718aaa)];
  // A rounded face and a striped helmet tie the playable explorer to the cover.
  const round=new T.SphereGeometry(1,16,12);
  hero.head.geometry=round;hero.head.scale.set(.32,.33,.30);
  hero.helmet.geometry=round;hero.helmet.scale.set(.35,.25,.32);
  hero.helmet.material=materials.get(red);
  mesh(hero.helmet,round,cream,0,.03,-.01,.19,1.025,1.01);
  hero.goggles.scale.set(.54,.14,.13);hero.goggles.position.z=-.27;
  for(const side of [-1,1])mesh(hero.head,round,0x253b42,side*.38,.04,-.9,.075,.11,.045);
  mesh(hero.head,stone,0x894a32,0,-.38,-.88,.26,.08,.06);
  hero.pack.material=materials.get(red);
  const canopy=group(scene);
  for(let i=-4;i<=4;i++){let wing=mesh(canopy,stone,i%3===0?cream:red,i*.92,4.1-i*i*.075,0,1.13,.55,2.1);wing.rotation.z=-i*.1}
  for(const x of [-3.7,-1.6,1.6,3.7])for(const z of [-1,1]){const line=new T.BufferGeometry().setFromPoints([new T.Vector3(x,4-x*x*.078,z),new T.Vector3(Math.sign(x)*.35,1.22,0)]);canopy.add(new T.Line(line,new T.LineBasicMaterial({color:0x37494b})))}
  const cabin=group(scene);mesh(cabin,cube,0x56686b,0,-.2,0,4,.4,7);mesh(cabin,cube,0x7d8c89,0,2.8,0,4,.25,7);mesh(cabin,cube,0x52686d,-1.92,1.25,0,.2,3,7);
  mesh(cabin,cube,0x698084,1.92,.45,0,.2,1,7);for(let z of [-3,-.6,2.8])mesh(cabin,cube,0x546e76,1.92,1.8,z,.18,1.8,.19);
  mesh(cabin,cube,0x394f53,-1,.45,0,1,.4,5);
  // Forward windshield, cockpit sill and wing seen from the passenger seat.
  mesh(cabin,cube,0x42616b,0,.6,-3.4,4,1.2,.2);
  mesh(cabin,cube,0x344851,0,1.21,-3.2,3.8,.12,.48);
  for(const x of [-1.86,0,1.86])mesh(cabin,cube,cream,x,1.98,-3.4,.12,1.6,.18);
  mesh(cabin,cube,cream,0,2.53,-3.4,4,.38,.2);
  mesh(cabin,cube,cream,3.8,2.42,-.95,4,.12,1.1);
  const brace=mesh(cabin,cube,0x667e84,2.9,1.55,-.95,.09,2.65,.09);
  brace.rotation.z=-.86;
  mesh(cabin,cube,red,1.81,.88,0,.05,.11,7);
  const cabinAim=new T.Vector3();
  let quality='Média',last='',look=new T.Vector3(),eye=new T.Vector3(),aim=new T.Vector3();
  function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,quality==='Alta'?2:quality==='Baixa'?1:1.4));renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
  addEventListener('resize',resize);resize();
  return {quality(q){quality=q;clouds.visible=q!=='Baixa';resize()}, draw(s,dt){
    const {stage,t,age}=s,air=['fall','glide','land','result'].includes(stage),inside=['board','takeoff','climb','choice','wait'].includes(stage);
    const flightHeight=inside?s.alt*.13:0,px=inside?Math.sin(t*.12)*8:0,pz=inside?-10-Math.min(140,s.alt*.05):-10;
    plane.position.set(px,2+flightHeight,pz);if(air){plane.position.set(14,416+Math.min(s.fallTime,20)*1.4,-14-Math.min(s.fallTime,50)*5)}
    plane.visible=!inside;prop.rotation.z=t*(inside?25:5);
    cabin.visible=inside;cabin.position.copy(plane.position);crew.forEach((p,i)=>{
      p.state=inside?(s.speaker===i?'talking':'seated'):stage==='walk'?'walking':i===1?'nervous':'preparing';
      p.g.visible=!air;p.g.position.set(inside?px-1: -6+i*1.4,inside?plane.position.y+.23:0,inside?pz-2+i*1.55:stage==='walk'?8-i*3-Math.min(15,age*1.7):10+i*.7);
      p.g.rotation.y=inside?-1.4:Math.sin(t*.55+i)*.32;p.head.rotation.z=Math.sin(t*(i+1)+i)*(p.state==='nervous'?.23:.10);
      p.arms[0].rotation.x=s.speaker===i?-.95+Math.sin(t*4)*.4:Math.sin(t*2+i)*.18;
      p.legs.forEach((l,j)=>l.rotation.x=inside?-1.05:stage==='walk'?Math.sin(t*5+i+j*Math.PI)*.46:0)
    });
    const h=hero.g;h.visible=!inside;h.rotation.set(0,0,0);
    hero.helmet.visible=stage!=='gear'||s.gear>1;hero.goggles.visible=stage!=='gear'||s.gear>2;hero.pack.visible=stage!=='gear'||s.gear>3;
    hero.body.material=materials.get(stage==='gear'&&s.gear===0?0x394e57:0x277c80);
    h.position.set(air?s.x:stage==='walk'?s.x:4,air?s.alt*.13:0,air?s.z:stage==='walk'?s.z:9);
    if(stage==='fall'){h.rotation.x=-1.32*Math.min(1,age*2.2);h.rotation.z=-s.dx*.42}
    if(stage==='glide')h.rotation.z=-s.dx*.26;
    hero.arms.forEach((a,i)=>{a.rotation.z=(i?1:-1)*(stage==='fall'?1.3:stage==='glide'?2.5:.13);a.rotation.x=stage==='walk'?Math.sin(t*8+i*Math.PI)*s.motion*.65:0});
    hero.legs.forEach((l,i)=>l.rotation.x=stage==='walk'?Math.sin(t*8+i*Math.PI)*s.motion*.75:stage==='land'?.5*Math.max(0,1-age):0);
    canopy.visible=stage==='glide'||stage==='land';canopy.position.copy(h.position);canopy.rotation.z=h.rotation.z;
    const open=stage==='land'?Math.max(.05,1-age*.6):Math.min(1,.15+age*2);canopy.scale.setScalar(open);
    if(stage==='menu'){h.position.set(5,0,5);eye.set(11+Math.sin(t*.12)*1.4,3.4,11);aim.set(-2,3.7,-10)}
    else if(stage==='gear'){eye.set(5.6,1.6,5.3);aim.set(3.5,1.0,9)}
    else if(stage==='walk'){eye.copy(h.position).add(new T.Vector3(5,5,8));aim.copy(h.position).add(new T.Vector3(-1,1,-3))}
    else if(inside){
      eye.set(.48,1.55+Math.sin(t*30)*.012,2.65).add(cabin.position);
      if(stage==='board')aim.set(-.65,1.52,-.8);
      else if(stage==='choice'||stage==='wait')aim.set(2.4,1.12,.15);
      else aim.set(.94,1.55,-2);
      // Smooth the head turn locally so climbing cannot pull the camera below the floor.
      if(stage==='board'&&last!=='board')cabinAim.copy(aim);
      else cabinAim.lerp(aim,1-Math.exp(-dt*3));
      aim.copy(cabinAim).add(cabin.position);
    }
    else if(stage==='fall'&&age<1.5){eye.set(17,417,-7);aim.copy(h.position)}
    else if(air){eye.set(s.x+2,s.alt*.13+(stage==='fall'?8:stage==='glide'?7:2.4),s.z+(stage==='fall'?5:10));aim.set(s.x,s.alt*.13+(stage==='fall'?-4:stage==='glide'?-1:1),s.z-1)}
    if(!last||inside||(stage==='fall'&&last!==stage)){camera.position.copy(eye);look.copy(aim)}else{let f=1-Math.exp(-dt*(air?10:4));camera.position.lerp(eye,f);look.lerp(aim,f)}last=stage;camera.lookAt(look);clouds.position.x=Math.sin(t*.015)*18;renderer.render(scene,camera)
  }}
}
