/* One in-game hour lasts 22 real seconds. Both hiding places run independent clocks. */
const nightLength=132;
function createNight(random=Math.random){
  const threats=['closet','bed'].map((id,index)=>({id,index,phase:'quiet',time:0,next:3+index*5+random()*2,shape:index,shut:0}));
  return {elapsed:0,repelled:0,outcome:null,killer:null,random,threats}
}
function defend(night,index){
  const threat=night.threats[index];
  if(night.outcome||threat.shut>0)return false;
  const caught=threat.phase==='stir'||threat.phase==='seen';
  if(caught)night.repelled++;
  threat.phase='quiet';threat.time=0;threat.shut=caught?2.5:1.15;
  // An empty check buys no extra quiet time.
  if(caught)threat.next=night.elapsed+5.5+night.random()*5-night.elapsed/nightLength*2.4;
  return true
}
function tickNight(night,dt,event){
  if(night.outcome)return;
  night.elapsed=Math.min(nightLength,night.elapsed+dt);
  if(night.elapsed>=nightLength){night.outcome='won';event('won');return}
  for(const t of night.threats){
    t.shut=Math.max(0,t.shut-dt);
    if(t.phase==='quiet'){
      if(night.elapsed<t.next)continue;
      t.phase='stir';t.time=0;t.shape=(t.shape+1+Math.floor(night.random()*2))%3;event('stir',t);
    }else{
      t.time+=dt;
      if(t.phase==='stir'&&t.time>=1.65){t.phase='seen';t.time=0;event('seen',t)}
      else if(t.phase==='seen'&&t.time>=4.2-1.9*night.elapsed/nightLength){night.outcome='lost';night.killer=t;event('lost',t);return}
    }
  }
}
function nightClock(elapsed){const m=Math.floor(360*elapsed/nightLength);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
