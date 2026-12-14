// Procedural ambience for the side streets and for time beyond the source recording.
function makeStreetAudio(rate=24000) {
 let seed=123987;
 const {PI,sin,cos,exp,max,min,sqrt,tanh,floor,abs}=Math,TAU=2*PI;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function noise(){return rand()*2-1}
 function filter(freq,bw){
  let r=exp(-PI*bw/rate),a=2*r*cos(TAU*freq/rate),b=-r*r,y=0,z=0;
  return input=>{let x=(1-r)*input+a*y+b*z;z=y;y=x;return x}
 }
 let voices=Array.from({length:22},(_,i)=>({
  pitch:108+rand()*127,ph:rand(),pan:.09+rand()*.82,vol:.023+.016*rand(),len:0,pos:0,
  f1:filter(420+rand()*410,130),f2:filter(850+rand()*1340,204),f3:filter(2250+rand()*710,340)
 }));
 let bedL=0,bedR=0,deep=0,rumble=0,dust=0,step=0,engine=0;
 let hiss=filter(1840,2250),heel=filter(184,121);
 let echoL=new Float32Array(floor(.1367*rate)),echoR=new Float32Array(floor(.1927*rate)),ix=0;
 return (left,right,offset,duration,start,listener)=>{
  let gain=1+.51*exp(-((listener.d-23)**2)/150),distance=sqrt((listener.x+5.4)**2+(listener.d-36)**2);
  let fade=1/(1+.00039*distance*distance);
  gain*=.71+.29*fade+.39*exp(-(listener.x**2)/196-((listener.d+21)**2)/861);
  // As the crossing fills, a second cluster of footsteps passes the camera.
  let now=((start%68)+68)%68;
  let crossing=Math.min(1,Math.max(0,(now-10.36)*.14),Math.max(0,(41-now)*.159));
  let near=crossing/(1+(listener.x*listener.x+(listener.d-5)**2)*.0048);
  gain*=1+.29*near;
  for(let i=0;i<duration;i++){
   let u=start+i/rate,t=((u%68)+68)%68,white=noise();
   deep=deep*.982+.018*white;rumble=rumble*.93+.07*white;
   bedL=bedL*.89+.11*noise();bedR=bedR*.89+.11*noise();
   let env=.13*deep+.061*rumble+.012*white;
   let l=env+.027*bedL,r=env+.027*bedR;
   for(let v of voices){
    if(v.pos>=v.len){
     v.pos=0;v.len=floor((.084+rand()*.246)*rate);v.dv=v.pitch*(.83+rand()*.31);v.end=v.dv*(.86+rand()*.28);v.amp=rand()<.35?0:rand()*v.vol;v.breath=rand()*.19
    }
    let f=v.pos++/v.len,a=f*(1-f)*4;
    v.ph+=(v.dv+(v.end-v.dv)*f+noise()*2.46)/rate;v.ph-=floor(v.ph);
    let src=(v.ph-.5)+v.breath*noise(),vowel=.56*v.f1(src)+.78*v.f2(src)+.41*v.f3(src);
    let q=(vowel+.18*src)*v.amp*a*gain;
    l+=q*(1-v.pan);r+=q*v.pan
   }
   let pass=(t-4.99)-listener.x/(-5.05),car=1/(1+pass*pass*1.23+((listener.d-5.42)/9)**2);
   engine+=TAU*(96-17*tanh(pass*1.4))/rate;
   dust=.8*dust+.2*white;
   let auto=(.151*dust+.11*hiss(white)+.035*sin(engine)+.012*sin(engine*2.02))*car;
   let pan=.5+.435*tanh(pass*1.8);
   l+=pan*auto;r+=(1-pan)*auto;
   step+=listener.speed/(.825*rate);step-=floor(step);
   let foot=listener.speed>.1?exp(-step*21):0;
   let s=heel(white*foot)*.029+foot*dust*.036;
   l+=s;r+=s;
   if(near>0){
    let shoe=0;
    for(let j=0;j<5;j++){
     let gap=(t*(1.706+.054*j)+.61*j+.026*sin(t*2.84+j))%1;
     let strike=exp(-gap*25)+.32*exp(-abs(gap-.18)*21);
     shoe+=strike*(.31+.26*cos(t*1.32+j*12.2));
    }
    let scuff=near*shoe*(.044*dust+.057*rumble+.003*white),cross=.5+.35*tanh(t-17.8);
    l+=scuff*cross;r+=scuff*(1-cross)
   }
   if(t>44&&t<60){
    let w=.5-.5*cos(TAU*(t-44)/16);l+=w*(.06*rumble+.067*bedL);r+=w*(.06*rumble+.071*bedR)
   }
   let a=ix%echoL.length,b=ix%echoR.length,el=echoL[a],er=echoR[b];
   echoL[a]=l+.32*er;echoR[b]=r+.35*el;ix++;
   left[offset+i]=.84*tanh(2.76*(l+.274*er));right[offset+i]=.84*tanh(2.76*(r+.267*el))
  }
 }
}
// Synthesize the entire stereo field without any recordings.
function mixStreet9(){
 const gen=makeStreetAudio(48000);
 return (left,right,start,listener)=>gen(left,right,0,left.length,start,listener)
}
function startSound(p){
 const ctx=new (window.AudioContext||window.webkitAudioContext)(),master=ctx.createGain();
 master.gain.value=.76;master.connect(ctx.destination);

 let mix=mixStreet9(),next=ctx.currentTime+.02,cursor=p.t,lastMeters=p.meters,live=new Set();
 const size=3840,span=size/48000;
 let speed=0;
 function flush(){
  const now=ctx.currentTime;
  for(const v of live){
   v.fade.gain.cancelScheduledValues(now);v.fade.gain.setValueAtTime(v.fade.gain.value,now);
   v.fade.gain.linearRampToValueAtTime(0,now+.012);
   v.src.stop(now+.013)
  }
  live.clear();next=now+.014;cursor=p.t;lastMeters=p.meters;speed=0;
  mix=mixStreet9()
 }
 function feed(){
  if(ctx.state!=='running')return;
  if(next<ctx.currentTime||Math.abs((cursor-p.t)-(next-ctx.currentTime))>.14)flush();
  while(next<ctx.currentTime+.155){
   const b=ctx.createBuffer(2,size,48000),src=ctx.createBufferSource(),fade=ctx.createGain(),v={src,fade};
   speed+=.56*(Math.max(0,Math.min(4,(p.meters-lastMeters)/span))-speed);
   mix(b.getChannelData(0),b.getChannelData(1),cursor,{x:p.x,d:p.d,speed});
   lastMeters=p.meters;src.buffer=b;src.connect(fade);fade.connect(master);
   src.onended=()=>{live.delete(v);fade.disconnect()};live.add(v);src.start(next);
   next+=span;cursor+=span
  }
 }
 ctx.resume().then(feed);setInterval(feed,45);
 return {mute(v){master.gain.setTargetAtTime(v?0:.76,ctx.currentTime,.013)},resume(){if(ctx.state==='suspended')ctx.resume().then(feed)},pause(){ctx.suspend()},sync(){flush();feed()}}
}
