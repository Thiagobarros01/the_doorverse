function makeRoom(canvas){
  const ctx=canvas.getContext('2d',{alpha:false}), photo=new Image();
  photo.src='assets/bedroom.webp';
  const movement=matchMedia('(prefers-reduced-motion: reduce)');
  const noise=document.createElement('canvas');noise.width=140;noise.height=80;
  const nc=noise.getContext('2d'),pixels=nc.createImageData(140,80);let frame=0;
  const motion=[0,0];let finalAge=0;
  function oval(x,y,rx,ry){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()}
  function figure(x,y,size,kind,time,low){
    ctx.save();ctx.translate(x,y);ctx.scale(size*(low?1.28:1),size*(low?.65:1));
    ctx.rotate(Math.sin(time*1.3)*.034);
    ctx.shadowColor='#81918a';ctx.shadowBlur=2;ctx.fillStyle='#020303';ctx.strokeStyle='#020303';ctx.lineCap='round';
    const tall=kind===0,wide=kind===1;const headY=tall?-43:wide?-10:-26;
    function limb(points,width){ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.stroke()}
    for(const d of [-1,1]){
      const sway=Math.sin(time*2+d)*2;
      limb([[d*11,headY+21],[d*(wide?40:24),headY+27],[d*(wide?53:35),headY+60+sway],[d*(wide?62:40),headY+66]],wide?6:3.8);
      if(wide)limb([[d*16,12],[d*37,6],[d*55,35]],3.3)
    }
    oval(0,headY+45,wide?26:14,tall?39:29);oval(0,headY+4,wide?22:tall?10:17,tall?19:13);
    if(kind===2){ctx.beginPath();ctx.moveTo(-15,headY);ctx.lineTo(-23,headY-28);ctx.lineTo(-4,headY-9);ctx.lineTo(12,headY-10);ctx.lineTo(20,headY-23);ctx.lineTo(16,headY+3);ctx.fill()}
    ctx.shadowColor='#cbe9e6';ctx.shadowBlur=3;ctx.fillStyle='#faffff';
    for(const d of [-1,1])oval(d*(wide?10:5.1),headY+1+d*(kind===2?1.2:0),wide?2.9:2.2,tall?3.7:2.3);
    ctx.restore()
  }
  function cover(id,value){
    if(value<.006||!photo.naturalWidth)return;
    if(id===0){const w=86*value;
      // Reproject the panels already in the photograph as the doors swing shut.
      ctx.drawImage(photo,57,129,79,390,95,87,w,263);
      ctx.drawImage(photo,409,129,57,390,264-w,87,w,263);
      ctx.fillStyle='#8c7956';oval(94+w-5,220,1.8,2.8);oval(265-w+5,220,1.8,2.8)
    }else{
      const h=85*value;ctx.save();ctx.beginPath();ctx.moveTo(426,295);ctx.lineTo(778,294);ctx.lineTo(780,295+h);for(let x=780;x>=426;x-=3)ctx.lineTo(x,295+h+Math.sin(x*.12)*1.8);ctx.closePath();ctx.clip();
      ctx.drawImage(photo,675,411,347,28,425,294,358,h+4);
      for(let x=428;x<782;x+=14){ctx.fillStyle='#070d103e';ctx.fillRect(x,294,4,h+5)}ctx.restore()
    }
  }
  return function draw(n,dt,mode){
    const time=n.elapsed;ctx.fillStyle='#111717';ctx.fillRect(0,0,800,450);
    if(photo.naturalWidth)ctx.drawImage(photo,0,0,800,450);
    for(const t of n.threats){
      const i=t.index;const goal=t.shut>0?1:0;
      motion[i]+=(goal-motion[i])*(1-Math.exp(-dt*(goal?20:9)));
      if(t.phase==='seen'||t.phase==='stir'){
        const visible=t.phase==='stir'?Math.min(.45,t.time*.32):Math.min(1,.5+t.time*.8);
        ctx.save();ctx.globalAlpha=visible;
        ctx.beginPath();if(i===0)ctx.rect(97,90,165,257);else ctx.rect(426,334,350,49);ctx.clip();
        const low=i===1;figure(low?592+Math.sin(time*.8)*13:178,low?362:228,low?.90:1.50,t.shape,time,low);ctx.restore()
      }
      cover(i,motion[i])
    }
    if(mode==='lost'){finalAge=Math.min(1,finalAge+dt*2);ctx.fillStyle='rgba(3,7,7,'+(.34+finalAge*.32)+')';ctx.fillRect(0,0,800,450);figure(584,294,(movement.matches?2.8:2.2+finalAge*1.3),n.killer.shape,time,false)}
    else{finalAge=0;if(mode==='won'){ctx.fillStyle='#f2b57644';ctx.fillRect(0,0,800,450)}}
    if(!movement.matches&&frame++%3===0){for(let p=0;p<pixels.data.length;p+=4){const v=Math.random()*255;pixels.data[p]=pixels.data[p+1]=pixels.data[p+2]=v;pixels.data[p+3]=22}nc.putImageData(pixels,0,0)}
    if(!movement.matches){ctx.drawImage(noise,0,0,800,450);ctx.fillStyle='#d6e6d807';ctx.fillRect(0,(time*24)%450,800,5)}
  }
}
