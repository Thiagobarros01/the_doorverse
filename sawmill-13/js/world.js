function createSawmill(canvas){
  const T=THREE,renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene();scene.background=new T.Color(0x0b100f);scene.fog=new T.FogExp2(0x111613,.031);
  const camera=new T.PerspectiveCamera(74,1,.08,65);camera.rotation.order='YXZ';camera.position.set(0,1.68,4.7);scene.add(camera);
  const wallMat=new T.MeshStandardMaterial({color:0x342d23,roughness:.96}),beamMat=new T.MeshStandardMaterial({color:0x493522,roughness:.9});
  const floorMat=new T.MeshStandardMaterial({color:0x34362f,roughness:.94}),woodMat=new T.MeshStandardMaterial({color:0x79502e,roughness:.86});
  const freshWood=new T.MeshStandardMaterial({color:0xb17b46,roughness:.75}),ironMat=new T.MeshStandardMaterial({color:0x626765,metalness:.65,roughness:.4});
  const glassMat=new T.MeshStandardMaterial({color:0x18272a,roughness:.28,metalness:.1,transparent:true,opacity:.38,depthWrite:false});
  const darkMat=new T.MeshStandardMaterial({color:0x050706,roughness:1}),eyeMat=new T.MeshStandardMaterial({color:0xe9d9a0,emissive:0x99805a,emissiveIntensity:2});
  function group(parent=scene,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
  function box(parent,x,y,z,w,h,d,mat,cast=true){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;parent.add(m);return m}
  function cylinder(parent,x,y,z,r,h,mat,segments=16){const m=new T.Mesh(new T.CylinderGeometry(r,r,h,segments),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
  const hemi=new T.HemisphereLight(0x87938b,0x211711,.55);scene.add(hemi);
  const ceiling=new T.PointLight(0xd5a363,2.2,20,1.6);ceiling.position.set(0,5.15,0);ceiling.castShadow=true;scene.add(ceiling);
  const sawLight=new T.PointLight(0xe4a653,2.8,8,2);sawLight.position.set(5.8,3,-1.5);scene.add(sawLight);
  const windowLight=new T.PointLight(0x9cadad,.7,17,2);windowLight.position.set(0,2.7,-8.4);scene.add(windowLight);

  box(scene,0,-.22,0,20,.44,20,floorMat);
  box(scene,0,5.95,0,20,.3,20,wallMat);
  box(scene,-9.85,3,0,.3,6,20,wallMat);box(scene,9.85,3,0,.3,6,20,wallMat);
  box(scene,0,.8,-9.85,20,1.6,.35,wallMat);box(scene,0,5.1,-9.85,20,1.7,.35,wallMat);
  for(const [x,w] of [[-8.65,2.7],[-3,3.4],[3,3.4],[8.65,2.7]])box(scene,x,2.9,-9.85,w,2.6,.35,wallMat);
  const windows=[-6,0,6].map((x,index)=>{
    box(scene,x-1.42,2.9,-9.58,.16,2.72,.24,beamMat);box(scene,x+1.42,2.9,-9.58,.16,2.72,.24,beamMat);
    box(scene,x,1.54,-9.58,2.96,.18,.24,beamMat);box(scene,x,4.26,-9.58,2.96,.18,.24,beamMat);
    const glass=box(scene,x,2.9,-9.69,2.62,2.54,.035,glassMat,false);
    box(scene,x,2.9,-9.55,.09,2.54,.07,ironMat,false);box(scene,x,2.9,-9.55,2.62,.08,.07,ironMat,false);
    const creature=group(scene,x,0,-10.5);
    box(creature,0,2.5,0,.62,1.82,.38,darkMat);const head=new T.Mesh(new T.SphereGeometry(.31,16,12),darkMat);head.position.set(0,3.55,0);creature.add(head);
    for(const side of [-1,1]){const eye=new T.Mesh(new T.SphereGeometry(.055,8,8),eyeMat);eye.position.set(side*.13,3.58,.27);creature.add(eye)}
    for(const side of [-1,1])box(creature,side*.4,2.3,0,.16,1.9,.18,darkMat);
    creature.visible=false;return {x,index,glass,creature,boarded:false}
  });
  for(let x=-8.5;x<=8.5;x+=2.8)box(scene,x,5.54,0,.22,.35,19,beamMat);
  for(let z=-8;z<=8;z+=3.2)box(scene,0,5.52,z,19,.3,.2,beamMat);
  for(let x=-8;x<=8;x+=2){box(scene,x,.055,0,.035,.02,19,beamMat,false)}
  for(let z=-8;z<=8;z+=2.6)box(scene,0,.06,z,19,.02,.035,beamMat,false);

  box(scene,-8.25,2.8,9.85,3.5,5.6,.4,wallMat);box(scene,8.25,2.8,9.85,3.5,5.6,.4,wallMat);box(scene,0,5.35,9.85,13,1.1,.4,wallMat);
  const door=group(scene,0,0,9.55);box(door,0,2.65,0,3.3,4.9,.34,beamMat);
  for(let i=0;i<8;i++)box(door,0,1+i*.47,.19,3.1,.035,.03,woodMat,false);
  for(const x of [-1.7,1.7]){box(scene,x,2.8,9.45,.16,5.4,.28,ironMat);box(scene,x,5.5,9.45,3.5,.17,.28,ironMat)}
  box(scene,0,5.63,9.48,.5,.16,.12,ironMat);
  const exitLamp=new T.PointLight(0x6a2014,.45,6,2);exitLamp.position.set(0,4.4,8.8);scene.add(exitLamp);
  box(scene,0,4.73,9.35,1.1,.25,.12,new T.MeshStandardMaterial({color:0x521e18,emissive:0x4c140e,emissiveIntensity:.7}),false);

  const bench=group(scene,5.85,0,-1.55);
  box(bench,0,1.11,0,4.2,.22,2.35,beamMat);
  for(const x of [-1.8,1.8])for(const z of [-.85,.85])box(bench,x,.54,z,.18,1.12,.18,ironMat);
  box(bench,0,1.23,1.08,3.8,.1,.12,ironMat);
  const logs=[];
  for(let i=0;i<3;i++){const log=cylinder(bench,0,1.38,-.72+i*.58,.22,3.05,woodMat,12);log.rotation.z=Math.PI/2;logs.push(log)}
  const bladeGroup=group(bench,.72,1.55,-.72);
  const blade=new T.Mesh(new T.CylinderGeometry(.43,.43,.09,28),ironMat);blade.rotation.x=Math.PI/2;bladeGroup.add(blade);
  const rim=new T.Mesh(new T.TorusGeometry(.38,.035,8,24),freshWood);rim.rotation.x=Math.PI/2;bladeGroup.add(rim);
  for(const z of [-.94,-.50])box(bench,.72,1.55,z,.12,.85,.11,ironMat);
  box(bench,.72,1.02,-.72,.16,.12,.42,ironMat);
  box(scene,5.85,.7,-2.95,2.8,1.4,.32,wallMat);box(scene,5.85,1.5,-2.75,2.6,.08,.58,woodMat);
  for(let i=0;i<3;i++)box(scene,5.1+i*.72,1.74,-2.75,2.6,.1,.16,woodMat);
  for(let i=0;i<4;i++){const plank=box(scene,4.25+i*.42,.15,-6.8,3.1,.19,.3,woodMat);plank.rotation.y=(i%2?-.08:.06)}
  box(scene,-6,.62,2.4,2.4,1.2,1.4,wallMat);
  for(let i=0;i<4;i++)box(scene,-6,.6+i*.28,2.4,2.5,.06,1.5,woodMat);
  for(const x of [-8,8]){box(scene,x,3,2,.22,5.8,.22,beamMat);for(let y=1;y<5;y+=1.2)box(scene,x*.91,y,1.8,1.5,.08,.45,woodMat)}
  for(let i=0;i<7;i++){const chain=cylinder(scene,-2.2+i*.73,4.9,1.2,.025,1.6,ironMat,8);chain.material=ironMat}

  const handGroup=group(camera,.38,-.42,-.82);
  const handSaw=group(handGroup);box(handSaw,0,0,0,.78,.045,.045,ironMat);box(handSaw,-.43,.04,0,.18,.16,.08,woodMat);handSaw.visible=false;
  const heldBoard=box(handGroup,0,0,0,1.2,.13,.28,freshWood);heldBoard.rotation.z=-.42;heldBoard.position.set(.13,-.08,0);heldBoard.visible=false;
  const built=[];
  function resize(){const w=canvas.clientWidth||window.innerWidth,h=canvas.clientHeight||window.innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  new ResizeObserver(resize).observe(canvas);resize();window.addEventListener('resize',resize);
  function reset(){logs.forEach(log=>log.visible=true);windows.forEach(w=>{w.boarded=false;w.creature.visible=false});built.forEach(obj=>scene.remove(obj));built.length=0;heldBoard.visible=false;handSaw.visible=false;bladeGroup.position.x=.72}
  function placeBoard(index){
    const plank=group(scene,0,0,9.28);box(plank,0,1.65+index*.8,0,3.12,.22,.22,freshWood);
    for(const x of [-1.38,1.38]){const nail=cylinder(plank,x,1.65+index*.8,.13,.045,.07,ironMat,8);nail.rotation.x=Math.PI/2}
    built.push(plank);return plank
  }
  function update(dt,state){
    const t=performance.now()*.001;
    ceiling.intensity=2.15+Math.sin(t*7)*.12+(Math.sin(t*21)>.985?-.8:0);
    sawLight.intensity=2.5+Math.sin(t*4)*.3+(state.danger>55&&Math.sin(t*17)>.94?-1.4:0);
    windowLight.intensity=.55+state.danger*.008;
    blade.rotation.z+=dt*(state.sawing?9:1);
    if(state.sawing){bladeGroup.position.x=.72+Math.sin(state.sawProgress*Math.PI*20)*.15;handSaw.visible=true;handSaw.position.x=Math.sin(state.sawProgress*Math.PI*20)*.14;heldBoard.visible=false}
    else {bladeGroup.position.x=.72;handSaw.visible=false;heldBoard.visible=!!state.carrying}
    const active=state.danger>12?Math.floor((state.danger-12)/17)%3:-1;
    windows.forEach((w,i)=>{const shown=i===active&&!w.boarded;w.creature.visible=shown;if(shown){const growth=Math.min(1,.55+state.danger*.004);w.creature.scale.set(growth,growth,growth);w.creature.position.y=Math.sin(t*2+i)*.04}});
    if(state.flash>0){renderer.toneMappingExposure=1.05+state.flash*.45}else renderer.toneMappingExposure=1.05;
    renderer.render(scene,camera)
  }
  return {scene,camera,renderer,windows,reset,update,cutLog(i){if(logs[i])logs[i].visible=false},placeBoard,setCarrying(v){heldBoard.visible=v},setSaw(p){bladeGroup.position.x=.72+Math.sin(p*Math.PI*20)*.14}}
}
