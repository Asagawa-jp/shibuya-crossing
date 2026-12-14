const player={x:0,d:0,yaw:0,pitch:basePitch,meters:0,t:0,replaying:false,live:false};
function canStand(x,z,r=.32){
 if(x< -142||x>142||z< -135||z>180)return false;
 for(let poly of nearbyWalls(x,z)){
  let inside=false;
  for(let i=0;i<poly.length;i++){
   let [a,b]=poly[i],[u,v]=poly[(i+1)%poly.length],du=u-a,dv=v-b;
   if((b>z)!==(v>z)&&x<a+(z-b)*du/dv)inside=!inside;
   let m=clamp(((x-a)*du+(z-b)*dv)/(du*du+dv*dv));
   if((x-a-du*m)**2+(z-b-dv*m)**2<r*r)return false
  }
  if(inside)return false
 }
 return true
}
function move(dx,dz){
 let n=Math.ceil(hypot(dx,dz)/.15);
 for(let i=0;i<n;i++){
  if(canStand(player.x+dx/n,player.d))player.x+=dx/n;
  if(canStand(player.x,player.d+dz/n))player.d+=dz/n
 }
}
function journey(t){
 let f=clamp((t-.26)/11.83),u=f<.1?5*f*f:f>.9?.9-5*(1-f)**2:f-.05;
 u/=.9;
 let d=34.74*u,x=-9.74*u-.96*sin(u*PI)-.87*smooth(8.71,13.84,t);
 let pace=smooth(0,.99,t)*(1-smooth(10.85,12.47,t));
 let p=12.53*t-.52;
 let y=1.62+.025*sin(p)*pace+.013*sin(t*1.76)*pace;
 let yaw=-.216*smooth(.23,3.1,t)-.208*smooth(3.61,6.9,t)+.181*smooth(6.9,9.21,t)+3.139*smooth(9.30,14.34,t)-.067*smooth(14.12,15,t);
 let pitch=basePitch-.343*smooth(.12,3.09,t)+.173*smooth(3.55,6.51,t)-.108*smooth(7.91,10.86,t)+.101*smooth(11.76,14.94,t);
 return [x+.025*sin(p*.5)*pace,d,y,yaw+.0023*sin(.5*p)*pace,pitch+.0017*sin(p)*pace,-.011*sin(.5*p)*pace-.017*sin(PI*smooth(9.53,14.19,t))]
}
// A second crossing, from the station toward the glass corner (the panorama in 0290).
function nightRoute(t){
 const u=clamp(t/15),f=(.94*u+.06*smooth(0,1,u)),pace=sin(PI*u);
 let x=9.6-23.6*f,d=28.7-15.6*f-1.6*sin(PI*u);
 let h=1.681+.019*sin(12.6*t)*pace;
 let yaw=2.31+.68*smooth(0,4,t)+.63*smooth(2.1,7.8,t)+.48*smooth(6.9,10.8,t)+1.927*smooth(10.36,14.88,t);
 let pitch=.261+.094*smooth(.1,3,t)-.121*smooth(3.4,7.1,t)+.194*smooth(7.1,10.3,t)-.208*smooth(10.49,14.76,t);
 return [x,d,h,yaw+.002*sin(6.3*t)*pace,pitch+.002*sin(12.6*t)*pace,-.006*sin(6.3*t)*pace]
}
// Five continuous shots in the extended district, ending with a view across the roofs.
function neighbourhood(t){
 let i=min(4,Math.floor(t/5)),u=clamp((t-i*5)/5),h=1.641+.017*sin(t*12.8),v=.0023*sin(t*6.4);
 if(i===0)return [1.18-.38*sin(PI*u),-5.1-10.3*u,h,3.31-.31*u+v,.257-.159*u+v];
 if(i===1)return [-42.73-10.48*u,10.85+.68*u,h,-1.84+.4*u+v,.132+.073*sin(PI*u)+v];
 if(i===2)return [-.63+.94*smooth(0,.7,u),66.6+10.7*u,h,.29+.12*u+v,.102+.132*sin(PI*u)+v];
 if(i===3)return [33.52+12.56*u,28.45+.38*u,h,1.71-.462*u+v,.13+.176*u+v];
 return [-26-34*u,55+25*u,54+27*u,2.79-.367*u,-.408+.313*u]
}
function tour(t,cut=false){
 setView(...journey(t));
 if(cut&&t<2.15){
  let q=camera.quaternion.clone(),pos=camera.position.clone();
  shot(t+9.16);camera.position.copy(pos);
  camera.quaternion.slerp(q,smooth(0,2.15,t))
 }
}
const jumpPoints=[
 ['剧场街',.81,-7.6,3.29,.214],['咖啡楼侧街',-32,15,-1.85,.143],
 ['车站长廊',35.2,27.62,1.5,.126],['铁路桥外',4.23,74,.074,.13],
 ['商场后街',-49,69.85,1.49,.109],['圆楼广场',1.63,-59,3.23,.216],
 ['东口远街',4.47,115,.119,.129],['西侧街口',-118.7,24.62,1.67,.195],
 ['街边交谈',-10.16,-44.15,1.90,-.116],['商场门口',-9,23,-.47,.274]
];
function interact(){
 const keys=new Set(),pad=$('pad'),knob=$('knob'),help=$('help');
 let stick=null,look=null,sx=0,sy=0,lx=0,ly=0,ax=0,az=0,bob=0,sound=null,muted=false,shown=0;
 function message(v){help.textContent=v;help.style.opacity=1;clearTimeout(shown);shown=setTimeout(()=>help.style.opacity=0,3700)}
 function enableAudio(){
  if(sound){sound.resume();return}
  if(typeof startSound==='function')try{sound=startSound(player);if(muted)sound.mute(true)}catch(e){console.warn(e)}
 }
 function begin(allowSound=true){
  if(allowSound)enableAudio();
  if(player.live)return;
  player.live=true;
  $('welcome').hidden=true;
  if(mobile){help.style.bottom='auto';help.style.top='14%';pad.style.display='block';$('keys').style.display='flex'}
  message(mobile?'左手摇杆走动　右手滑动环视':'WASD 行走　鼠标环视　数字键换地点　R 复位　M 声音');
 }
 let waypoint=-1,replay=false;
 function beginReplay(){
  begin();clear();reset();replay=player.replaying=true;
  help.style.opacity=0
 }
 $('replay').onclick=beginReplay;
 $('watch').onclick=beginReplay;
 $('enter').onclick=()=>{
  begin();
  if(!mobile)try{canvas.requestPointerLock()?.catch(()=>{})}catch{}
 };
 function untrack(){
  if(!replay)return;
  replay=player.replaying=false;
  let e=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ');
  player.pitch=e.x;player.yaw=-e.y;
 }
 function jump(i){
  replay=player.replaying=false;
  let [name,x,d,yaw,pitch]=jumpPoints[i];
  if(!canStand(x,d))return;
  waypoint=i;clear();
  Object.assign(player,{x,d,yaw,pitch,meters:0});bob=0;message((i+1)%10+'　'+name);
 }
 $('jump').onclick=()=>jump((waypoint+1)%jumpPoints.length);
 function reset(){
  replay=player.replaying=false;
  waypoint=-1;
  Object.assign(player,{x:0,d:0,yaw:0,pitch:basePitch,meters:0,t:0});ax=az=bob=0;keys.clear();sound?.sync();message('已回到拍摄机位')
 }
 function silence(){muted=!muted;sound?.mute(muted);$('mute').textContent=muted?'×':'♫';message(muted?'声音已关闭':'环境声已开启')}
 $('home').onclick=reset;$('mute').onclick=silence;
 function gaze(dx,dy){if(dx||dy)untrack();player.yaw+=dx;player.pitch=clamp(player.pitch-dy,-1.43,1.45)}
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||['Tab','Escape'].includes(e.code))return;
  if((e.code==='Enter'||e.code==='Space')&&e.target.closest?.('button,a'))return;
  if(!player.live)begin();if(e.code==='Escape')return;
  if(e.code==='KeyP'){if(!e.repeat)beginReplay();return}
  if(/^Key[WASD]$/.test(e.code))untrack();
  if(!e.repeat&&/^Digit[0-9]$/.test(e.code))jump((+e.code.slice(5)+9)%10);
  keys.add(e.code);
  if(!e.repeat&&e.code==='KeyR')reset();if(!e.repeat&&e.code==='KeyM')silence();
  if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault();
 });
 addEventListener('keyup',e=>keys.delete(e.code));
 function clear(){keys.clear();sx=sy=ax=az=0;stick=look=null;knob.style.transform='none'}
 addEventListener('blur',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();sound?.pause()}else sound?.resume()});
 canvas.addEventListener('pointerdown',e=>{
  begin(e.pointerType==='mouse');
  if(e.pointerType==='mouse'&&document.pointerLockElement!==canvas){try{canvas.requestPointerLock()?.catch(()=>{})}catch{}}
  if(e.pointerType!=='mouse'){$('keys').style.display='flex';pad.style.display='block'}
  look=e.pointerId;lx=e.clientX;ly=e.clientY;try{canvas.setPointerCapture(look)}catch{}
 });
 pad.addEventListener('pointerdown',e=>{stick=e.pointerId;pad.setPointerCapture(stick);joystick(e)});
 function joystick(e){
  untrack();
  let p=pad.getBoundingClientRect(),x=e.clientX-p.x-58,y=e.clientY-p.y-58,l=max(36,hypot(x,y));sx=x/l;sy=-y/l;
  knob.style.transform='translate('+36*sx+'px,'+(-36*sy)+'px)'
 }
 addEventListener('pointermove',e=>{
  if(e.pointerId===stick){joystick(e);return}
  if(e.pointerId===look&&!document.pointerLockElement){
   let z=e.pointerType==='mouse'?.0031:2.15/min(innerWidth,innerHeight);gaze((e.clientX-lx)*z,(e.clientY-ly)*z);
   lx=e.clientX;ly=e.clientY
  }
 });
 addEventListener('mousemove',e=>{if(document.pointerLockElement===canvas)gaze(.00225*e.movementX,.00225*e.movementY)});
 // Touch browsers grant the first audio activation on release.
 addEventListener('pointerup',e=>{if(player.live&&e.pointerType!=='mouse')enableAudio()});
 function release(e){if(e.pointerId===stick){stick=null;sx=sy=0;knob.style.transform='none'}if(e.pointerId===look)look=null}
 addEventListener('pointerup',release);addEventListener('pointercancel',release);
 addEventListener('contextmenu',e=>e.preventDefault());
 let prev=performance.now(),frames=0,amount=0;
 const k=s=>+keys.has(s);
 function animate(now){
  requestAnimationFrame(animate);let dt=min(.07,(now-prev)/1000);prev=now;if(!player.live||document.hidden)return;
  player.t+=dt;
  gaze((k('ArrowRight')-k('ArrowLeft'))*dt*1.69,(k('ArrowDown')-k('ArrowUp'))*dt*1.23);
  let x=sx+k('KeyD')-k('KeyA'),z=sy+k('KeyW')-k('KeyS'),d=max(1,hypot(x,z)),speed=k('ShiftLeft')||k('ShiftRight')?5.15:mobile?3.21:2.76;
  let a=1-Math.exp(-dt*15);
  ax=mix(ax,x*speed/d,a);az=mix(az,z*speed/d,a);
  let c=cos(player.yaw),s=sin(player.yaw);
  move((ax*c+az*s)*dt,(az*c-ax*s)*dt);
  player.meters+=hypot(ax,az)*dt;bob=mix(bob,clamp(hypot(ax,az)*.36),a);
  if(replay){draw(min(25.025,player.t));if(player.t>=25.025)untrack();return}
  setView(player.x,player.d,1.608+surfaceAt(player.x,player.d)+.024*bob*sin(player.meters*7.86),player.yaw,player.pitch,.006*sin(player.meters*3.93)*bob);
  draw(player.t,'free');frames++;amount+=dt;
  if(amount>1){player.fps=frames/amount;amount=frames=0}
 }
 requestAnimationFrame(animate)
}
Object.assign(window,{checkWalk:(x,d,r)=>canStand(x,d,r),state3D:player,journey,nightRoute,neighbourhood,jumpPoints});
