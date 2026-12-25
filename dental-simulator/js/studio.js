function createStudio(canvas,onTooth){
  const T=THREE,renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
  T.ColorManagement.legacyMode=false;renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
  const scene=new T.Scene();scene.background=new T.Color(0xc4d4ca);
  const camera=new T.PerspectiveCamera(39,1,.05,80),cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,20,14),rod=new T.CylinderGeometry(1,1,1,16),materials=new Map();
  scene.add(new T.HemisphereLight(0xfffcdf,0x91a99d,1.2));const sun=new T.DirectionalLight(0xffe9cc,1.4);sun.position.set(-4,8,6);scene.add(sun);
  function group(p,x=0,y=0,z=0){const obj=new T.Group();obj.position.set(x,y,z);p.add(obj);return obj}
  function mesh(p,geo,color,x,y,z,a,b,c){if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:color===0x9faeac?.28:.7,metalness:color===0x9faeac?.55:0}));const m=new T.Mesh(geo,materials.get(color));m.position.set(x,y,z);m.scale.set(a,b,c);p.add(m);return m}
  const box=(p,c,x,y,z,a,b,d)=>mesh(p,cube,c,x,y,z,a,b,d),oval=(p,c,x,y,z,a,b,d)=>mesh(p,sphere,c,x,y,z,a,b,d),cyl=(p,c,x,y,z,a,b,d)=>mesh(p,rod,c,x,y,z,a,b,d);
  const room=group(scene),mint=0x488a80,white=0xf7f3e4,wood=0xa98364,metal=0x9faeac;
  box(room,0xb1b5a1,0,-.12,0,16,.24,12);box(room,0xd9dfd2,0,2.7,-4.4,16,5.4,.15);box(room,0xc7d4c9,-7.9,2.6,0,.18,5.2,9);
  for(let x=-7;x<7;x+=1.55)box(room,0xa4afa1,x,.004,0,.015,.008,9);
  for(let x=-6.5;x<6.6;x+=1.36){box(room,wood,x,.7,-3.65,1.32,1.4,1);box(room,white,x,1.45,-3.65,1.37,.13,1.2);box(room,metal,x,1.19,-3.12,.4,.035,.045)}
  for(let x of [-4.8,-1.4,2]){box(room,wood,x,3.28,-4.28,2.9,2.23,.1);box(room,0x9bcbd2,x,3.28,-4.19,2.73,2.08,.08);box(room,white,x,3.28,-4.13,.065,2.07,.09);box(room,white,x,3.28,-4.13,2.73,.07,.09)}
  oval(room,metal,2.72,1.56,-3.58,.54,.11,.35);cyl(room,metal,3.2,1.78,-3.9,.05,.44,.05);
  box(room,0x304950,-.25,1.99,-3.67,1.2,.79,.12);box(room,0x77a7a1,-.25,2,-3.58,1,.58,.04);
  const chair=group(room,.5,0,.15);cyl(chair,metal,0,.43,0,.65,.8,.65);oval(chair,mint,0,1.04,0,.76,.22,1.14);
  const back=group(chair,0,1.14,-.5);oval(back,mint,0,.52,0,.74,.87,.22);oval(back,mint,0,1.4,0,.4,.28,.23);
  for(let side of [-1,1])box(chair,metal,side*.76,1.34,0,.12,.12,.81);
  const lamp=group(room,1.95,0,-.88);cyl(lamp,metal,0,1.65,0,.065,3.3,.065);box(lamp,metal,-.76,3.23,0,1.6,.09,.09);
  oval(lamp,white,-1.5,3.08,0,.48,.17,.32);oval(lamp,0xffe7ac,-1.5,2.98,.025,.37,.08,.25);
  cyl(room,metal,2.38,.71,.86,.055,1.42,.055);box(room,white,2.38,1.46,.86,1.2,.09,.87);
  for(let i=0;i<4;i++)box(room,metal,2.02+i*.19,1.53,.85,.044,.045,.51);
  box(room,wood,-4.9,.67,1.35,2.3,1.34,.9);box(room,white,-4.9,1.37,1.35,2.5,.12,1);
  for(let i=0;i<2;i++){oval(room,mint,-5.6+i*1.5,.65,-.9,.6,.14,.52);box(room,wood,-5.6+i*1.5,.32,-.9,.53,.63,.4)}
  const person=group(room),torso=group(person),legs=[];
  oval(torso,0x6788a1,0,1.12,0,.37,.52,.23);const head=group(torso,0,1.87,0);
  const skin=oval(head,0xb77e5e,0,0,0,.26,.34,.25);oval(head,0x493a36,0,.18,-.03,.276,.215,.259);
  const lips=oval(head,0x8a5650,0,-.117,.224,.088,.022,.027);for(let i of [-1,1]){oval(head,0x332d29,i*.092,.03,.23,.025,.022,.018);
    oval(torso,0x6788a1,i*.35,1.18,0,.115,.29,.12);oval(torso,0xb77e5e,i*.37,.87,.03,.085,.19,.09);
    const leg=group(person,i*.17,.77,0);oval(leg,0x435662,0,-.31,0,.14,.41,.15);oval(leg,0x5b524b,0,-.66,.06,.15,.11,.19);legs.push(leg)}
  const mouth=group(scene),arch=group(mouth),groups=[],teeth=new Map(),pickable=[],gums=[],enamel=0xffedcf;
  for(const upper of [true,false]){
    const row=group(arch);groups.push(row);const points=[];
    for(let j=0;j<16;j++){
      const id=fdi[(upper?0:16)+j],pos=id%10,angle=(j-7.5)*.199;
      const x=2.55*Math.sin(angle),z=2.86*Math.cos(angle)-.75-Math.max(0,pos-4)*.23;
      const unit=group(row,x,.04,z);unit.rotation.y=angle;points.push(new T.Vector3(x,-.19,z));
      const gum=oval(unit,0xc98a88,0,-.24,0,pos<4?.33:.46,.28,.47);
      const root=oval(unit,0xe8c697,0,-.64,0,.17,.62,.20);
      const crown=oval(unit,enamel,0,.085,0,pos<4?.257:.365,pos===3?.425:.31,pos<4?.18:.36);
      const surfaces=[crown];
      if(pos>=4){for(const xx of [-1,1])for(const zz of pos>=6?[-1,1]:[0])surfaces.push(oval(unit,enamel,xx*.14,.28,zz*.135,.16,.14,.15))}
      if(pos<=2)surfaces.push(oval(unit,enamel,0,.285,0,.234,.08,.09));
      const stains=[];for(let k=0;k<3;k++)stains.push(oval(unit,0xc09b4d,(k-1)*.12,.045, pos<4?.16:.31,.095,.089,.048));
      const marker=new T.Mesh(new T.TorusGeometry(.42,.022,8,40),new T.MeshBasicMaterial({color:0x2ba88f}));marker.rotation.x=Math.PI/2;marker.position.y=.40;unit.add(marker);
      for(const m of [...surfaces,gum,...stains]){m.userData.fdi=id;pickable.push(m)}
      teeth.set(id,{unit,root,gum,stains,marker});gums.push(gum)
    }
    mesh(row,new T.TubeGeometry(new T.CatmullRomCurve3(points),42,.26,9,false),0xc58983,0,0,0,1,1,1)
  }
  const tongue=oval(arch,0xca8989,0,-.27,-.29,1.44,.28,1.42);
  const tool=group(mouth);const shaft=cyl(tool,metal,0,.49,0,.043,.97,.043);
  const heads=[oval(tool,metal,0,.02,0,.17,.036,.17),cyl(tool,metal,0,-.08,0,.016,.25,.016),oval(tool,metal,.03,-.045,0,.061,.13,.025),cyl(tool,0x9dbdae,0,-.05,0,.082,.12,.082)];
  const ray=new T.Raycaster(),pointer=new T.Vector2(),focus=new T.Vector3(),eye=new T.Vector3(),look=new T.Vector3();
  let state=null,angle=.1,zoom=1,down=null,drag=false,quality='Média',last=0,time=0,seat=0,toolPulse=0,resetCamera=true;
  function resize(){const w=canvas.clientWidth||500,h=canvas.clientHeight||460;renderer.setPixelRatio(Math.min(devicePixelRatio,quality==='Baixa'?1:quality==='Alta'?2:1.4));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  new ResizeObserver(resize).observe(canvas);resize();
  canvas.onpointerdown=e=>{if(!state?.oral)return;down=[e.clientX,e.clientY];drag=false;canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{if(!down)return;const dx=e.clientX-down[0];if(Math.abs(dx)>4||drag){angle+=dx*.009;down=[e.clientX,e.clientY];drag=true}};
  canvas.onpointerup=e=>{if(!down)return;down=null;if(drag||!state?.oral)return;const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects(pickable.filter(m=>m.parent.parent.visible&&m.visible));if(hits.length)onTooth(hits[0].object.userData.fdi)};
  canvas.onlostpointercapture=()=>{down=null};canvas.onwheel=e=>{if(state?.oral){e.preventDefault();zoom=Math.max(.62,Math.min(1.55,zoom+Math.sign(e.deltaY)*.095))}};
  function frame(now){requestAnimationFrame(frame);if(!state||document.hidden||state.paused||lost||now-last<(quality==='Baixa'?45:30))return;const dt=Math.min(.08,(now-last)/1000);last=now;time+=dt;
    const s=state;room.visible=!s.oral;mouth.visible=!!s.oral;
    if(s.oral){
      scene.background.setHex(0x233b3c);const upper=s.arc==='superior';groups[0].visible=upper;groups[1].visible=!upper;tongue.visible=!upper&&!s.internal;
      for(const [id,v] of teeth){v.marker.visible=id===s.selected;v.root.visible=s.internal;v.gum.visible=!s.internal;v.stains.forEach((m,i)=>m.visible=id===s.config.target&&i>=s.cleaned);
        v.gum.material.color.setHex(0xc98a88)}
      const tooth=teeth.get(s.config.target);if(s.config.inflammation){if(!tooth.red){tooth.red=tooth.gum.material.clone();tooth.red.color.setHex(0xaf6263)}tooth.gum.material=tooth.red;tooth.red.color.setHex(0xaf6263)}
      const sel=teeth.get(s.selected);const goal=sel?.unit.position;const close=s.inspection&&goal;
      look.set(close?goal.x:0,0,close?goal.z:.1);let dist=(close?3.8:8.7)*zoom*Math.max(1,.94/camera.aspect);
      eye.set(look.x+Math.sin(angle)*dist*.6,dist*.87,look.z+Math.cos(angle)*dist*.55);
      tool.visible=!!s.tool&&!!sel;if(tool.visible){toolPulse=Math.max(0,toolPulse-dt*2);tool.position.copy(goal);tool.position.add(new T.Vector3(.23,.60+Math.sin(toolPulse*Math.PI)*-.28,.14));tool.rotation.z=-.48;const toolIndex=s.tool==='scaler'?2:3;heads.forEach((m,i)=>m.visible=i===toolIndex);shaft.rotation.y=time}
    }else{
      scene.background.setHex(0xc7d6ce);const seated=s.seated?1:0;seat+=(seated-seat)*(1-Math.exp(-dt*1.5));const moving=seat>.02&&seat<.94;
      person.position.set(-3.7+4.2*seat,.04+.58*seat,1.0-.98*seat);
      torso.rotation.x=-seat*(.28+(s.recline||0)*.006);legs.forEach((l,i)=>l.rotation.x=moving?Math.sin(time*7+i*Math.PI)*.52:-seat*1.1);
      lips.scale.y=s.seated?.052+.006*Math.sin(time*2):.022;head.rotation.z=.027*Math.sin(time*1.8);back.rotation.x=-(s.recline||0)*.007;lamp.rotation.y=(s.light||0)*.009;
      skin.material.color.setHex(s.config.profile?0xa67559:0xb77e5e);
      look.set(seated?.6:-2.4,1.25,0);eye.set(seated?4.7:3.4,3.25,seated?5.9:7.7)
    }
    if(resetCamera){camera.position.copy(eye);focus.copy(look);resetCamera=false}else{camera.position.lerp(eye,1-Math.exp(-dt*6));focus.lerp(look,1-Math.exp(-dt*6))}
    camera.lookAt(focus);renderer.render(scene,camera)
  }
  let lost=false;canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;document.getElementById('caption').textContent='Visualização interrompida. O odontograma continua disponível.'});canvas.addEventListener('webglcontextrestored',()=>{lost=false;resize()});requestAnimationFrame(frame);
  return {set(next){if(state?.oral!==next?.oral){resetCamera=true;zoom=1}if(state?.config!==next?.config){seat=0;for(const v of teeth.values())if(v.red)v.gum.material=materials.get(0xc98a88)}state=next},quality(q){quality=q;resize()},zoom(d){zoom=Math.max(.62,Math.min(1.55,zoom+d))},rotate(){angle+=Math.PI/6},pulse(){toolPulse=1}}
}
