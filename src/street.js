const cycle=t=>((t%68)+68)%68;
function phase(t){let s=cycle(t);return {walk:s>=9.20&&s<43,road:s>=46&&s<57,side:s>=60||s<5,warn:s>=38&&s<43}}
function ground(){
 slab(rect(-620,-610,620,620),-.009,0x15141a,null,-1);
 for(let A of sidewalks){
  block(A,-.004,.074,0x39373d);
  for(let j=1;j<A.length-1;j++)slab([A[0],A[j],A[j+1],A[0]],.076,0x332f3a,null,-3);
  for(let j=0;j<A.length;j++){
   let a=A[j],b=A[(j+1)%A.length],p=basis(a,b),len=dist(a,b);line(a,b,.18,.084,0x55515a);
   if(len>7)line(p(1,-1),p(len-1,-1),.25,.088,0x826639)
  }
 }
 for(let x of [-2.9,.15,3.42,6.8,10.04]){
  for(let y=41;y<71;y+=6.6)line([x,y],[x,y+(x===3.42?6.6:3.2)],.13,.006,x===3.42?0x66452c:0x686476);

 }
 for(let x=24;x<199;x+=6.8)for(let d of [23.16,26.57])line([x,d],[x+3.7,d],.124,.013,0x6c6470);
 for(let x=-103;x<-30;x+=6.5)for(let d of [26,30])line([x,d-.17*x],[x+3.3,d-.17*x-.56],.135,.013,0x6b636e);
 for(let [a,b] of [[[3.4,39],[10,39]],[[20,20],[20,29]],[[-27,28],[-28.5,36]],[[-8,-2],[-1,-2]]])line(a,b,.35,.019,0x726b77);
 for(let [x,d] of [[-8,17],[9,28],[-13,32],[6,46],[11,-2],[-26,25]]){
   pole(x,d,.001,.01,.378,0x34323b,20);for(let j=0;j<20;j++){let a=j*TAU/20,b=(j+1)*TAU/20;
   line([x+cos(a)*.38,d+sin(a)*.38],[x+cos(b)*.38,d+sin(b)*.38],.07,.017,0x343137)}
   for(let i=-2;i<=2;i++)line([x-.21,d+i*.09],[x+.21,d+i*.09],.044,.018,0x0c0c13)
 }
}
const halos=new Map();let radial;
function flare(x,y,d,r,c,opacity=.55,parent=scene){
 if(!radial){
  let s=document.createElement('canvas');s.width=s.height=128;let g=s.getContext('2d'),grad=g.createRadialGradient(64,64,0,64,64,64);
  for(let [k,a] of [[0,1],[.065,.76],[.16,.36],[.38,.112],[.69,.036],[1,0]])grad.addColorStop(k,'rgba(255,255,255,'+a+')');
  fill(g,grad,0,0,128,128);radial=new T.CanvasTexture(s)
 }
 let id=c+'_'+opacity;
 if(!halos.has(id))halos.set(id,new T.SpriteMaterial({map:radial,color:new T.Color(...rgb(c)),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity,fog:false}));
 let s=new T.Sprite(halos.get(id));s.scale.set(r,r,1);s.position.set(x,y,-d);parent.add(s);return s
}
function lightpole(x,d,h=5.5,arm=0){
 pole(x,d,.02,h,.069,0x33303d,8,.046);pole(x,d,.02,.8,.117,0x22212b);
 if(arm)beam([x,h,d],[x+arm,h+.27,d],.07,0x564f5b);
 let v=h+(arm?.27:0);box(x+arm,v-.09,d,.36,.16,.26,0xddedff);
 box(x+arm,v+.07,d,.41,.071,.31,0x37323f);flare(x+arm,v,d-.22,2.2,0xa4c5ff,.46)
}
const trafficLenses=[];
function signal(x,d,h,walk=true,dx=0,other=false,suspended=false){
 if(!suspended){
 pole(x-dx,d,0,h+.31,.077,0x211f28);pole(x-dx,d,.07,.6,.14,0x26252b);
 if(dx)beam([x-dx,h+.21,d],[x,h+.21,d],.072,0x3f3941);
 }
 let group=new T.Group();scene.add(group);group.position.set(x,h,-d);if(other)group.rotation.y=PI-(suspended?.36:0);
 batch();box(0,-.31,0,walk?.31:.98,walk?.68:.408,.244,0x12101a);
 if(walk)box(0,-.46,0,.28,.129,.23,0x14131c);
 batch(group);
 // On the station side the upper panel changes to a pair of remaining-time bars.
 const stationWalk=walk&&!other&&x>15&&x<16&&d<30;
 let lamps=[],countdown,greenBloom,redDots;
 for(let i=0;i<(walk?2:3);i++){
  let u=walk?0:(1-i)*.32,y=walk?.18-i*.336:-.098,col=[0xff2115,walk?0x09ffac:0xffbc1b,0x08e89f][i];
  let light=new T.Group();group.add(light);lamps.push(light);
  let tex=suspended?trafficLenses[i]:tile(64,64,g=>{
   let c='#'+col.toString(16).padStart(6,'0');
   if(stationWalk){
    c=i?'#89fff3':'#ffe64f';
    g.lineCap='round';g.lineJoin='round';
    disc(g,i?39:32,10,8,c);
    path(g,i?[[36,21],[27,36]]:[[32,20],[32,38]],c,13);
    for(let sign of [-1,1]){
     path(g,i?(sign>0?[[28,36],[40,43],[49,55]]:[[27,36],[22,48],[11,54]]):[[32,35],[32+sign*6,56]],c,8);
     path(g,i?(sign>0?[[34,23],[40,32],[54,32]]:[[34,22],[21,24],[13,34]]):[[32,23],[32+sign*12,29],[32+sign*13,40]],c,7)
    }
   }else if(walk){
    disc(g,32,12,8,c);path(g,[[32,19],[32,39]],c,13);
    for(let j of [-1,1]){
     path(g,[[32,36],[32+j*(i?15:5),59]],c,6);
     path(g,[[32,23],[32+j*11,31],[32+j*(i?19:12),i&&j>0?24:41]],c,5)
    }
   }else{disc(g,32,32,30,c);disc(g,32,32,23,'#fff8ba85')}
  });
  if(!walk&&!suspended)trafficLenses[i]=tex;
  if(stationWalk){
   if(i){u=-.052;y=-.081}else{u=-.018;y=.226}
   wall([u-.144,-.142],[u+.144,-.142],y-.154,y+.154,white,tex);
   batch(light);
   if(i){
    countdown=new T.Group();light.add(countdown);countdown.position.set(-.059,.111,.153);
    for(let sign of [-1,1])box(sign*.113,0,0,.051,.253,.018,[.59,1.49,1.14]);
    batch(countdown);
    greenBloom=flare(-.056,-.005,-.212,2.72,0x05ffa0,.71,light);
    greenBloom.material=greenBloom.material.clone();
    flare(u,y,-.211,.86,0x08f4bc,.39,light);
   }else{
    flare(u,y,-.177,1.48,0xff0c06,1.38,light);
    flare(u,y,-.185,.57,0xff2604,.77,light);
    redDots=new T.Group();group.add(redDots);
    for(let sign of [-1,1]){
     box(sign*.096-.006,-.206,-.15,.042,.038,.014,[1.72,.20,.15]);
     flare(sign*.096-.006,-.187,-.182,.256,0xff1119,1.12,redDots)
    }
    batch(redDots)
   }
   continue
  }
  wall([u-.134,-.142],[u+.134,-.142],y-.15,y+.15,white,tex);
  if(i===0&&walk)for(let j of [-1,1])box(j*.046,-.39,-.153,.04,.031,.015,col);
  batch(light);flare(u,y,-.174,walk?1.72:1.93,col,walk?(i?1.63:1.34):1.33,light);
  if(!i)flare(u,y,-.181,walk?.43:.52,0xffcb51,.97,light)
 }
 updates.push(t=>{let f=phase(t),s=cycle(t),index=walk?(f.walk?1:0):other?(f.side?2:s<7?1:0):f.road?2:s>=57&&s<59?1:0;
 if(countdown){
  const elapsed=s-9.20;
  redDots.visible=elapsed<.02||!f.walk;
  countdown.visible=elapsed>=.065&&s<38;
  countdown.scale.y=1-.87*clamp(elapsed/38.4);
  greenBloom.material.opacity=.70+.92*smooth(.02,.082,elapsed)*(1.-smooth(.93,1.63,elapsed))+.41*smooth(.11,.49,elapsed)*(1.-smooth(.69,1.31,elapsed))
 }
 lamps.forEach((l,i)=>l.visible=i===index&&!(walk&&f.warn&&Math.floor(t*3)%2))})
}
function tree(x,d,h,w=1){
 let r=h*.34*w;
 pole(x,d,0,h*.69,.166,0x191518,8,.088);
 for(let j=0;j<8;j++){
  let t=j*2.4,u=x+cos(t)*r*.6,v=d+sin(t)*r*.6;
  let b=[u,h*random(.57,.82),v];
  beam([x,h*(.29+j*.033),d],b,.068,0x1c171c);
  for(let i=0;i<3;i++)beam(b,[u+random(-.54,.54),b[1]+.77,v+random(-.54,.54)],.034,0x151012)
 }
 for(let i=0;i<58;i++){
  let t=random(0,TAU),rr=r*sqrt(random()),xx=x+rr*cos(t),zz=d+rr*sin(t),yy=h*.747+random(-.96,.96)*h*.22*sqrt(1-(rr/r)**2),a=random(0,TAU),s=random(.23,.53)*r;
  wall([xx-cos(a)*s,zz-sin(a)*s],[xx+cos(a)*s,zz+sin(a)*s],yy-s,yy+s,mul(0x829480,random(.49,1.03)),leaf)
 }
}
let leaf;
function street(){
 leaf=tile(480,480,g=>{
  for(let i=0;i<1600;i++){
   let t=random(0,TAU),r=(189+18*sin(7*t)+12*cos(13*t)+15*sin(i))*sqrt(random()),x=240+r*cos(t),y=240+r*sin(t);
   g.beginPath();g.ellipse(x,y,random(3,17),random(2,9),t+.7*sin(8*i),0,TAU);g.fillStyle=pick(['#15141c','#211d28','#191620','#282331','#15161d','#37303a']);g.fill()
  }
 });
 for(let a of [[-25.4,38,6.43,.91],[-22.5,37.55,6.16,.83],[-3.76,40,7.35,1.14],[10.1,33.67,7.13,1.43],[13.22,34.1,7.17],[-14.2,4,4.19,.71],[-21,8,4.65,.69],[17,-4,5.6],[12.6,-5.7,5.5],[-41.8,44.8,6.17],[-44,46,6.7],[-24,69,4.7],[34,31,6.5],[28,32,6.1],[13.52,51,6]])tree(...a);
 for(let a of [[-23.7,37,4.1],[-3.55,45,4.3],[13.42,32,5.59,-1.14],[-19.21,36.8,5.4],[-23,9.6,5.5],[10,-3,6],[35,29,6],[23,-2,5.84],[-26,40,5.2],[-31,4,6.12],[-3.7,57,6.35,1.7],[9.6,64,5.8,-1.5]])lightpole(...a)
 for(let i=0;i<10;i++){lightpole(8.06,73.8+i*8,5.8,-1.7);lightpole(.06,73+i*8,5.65,1.8)}
 for(let [x,d,h] of [[-18.3,37.2,2.91],[-5.4,36.1,2.99],[9.21,32.3,3.05],[15.82,29.46,3.17]])signal(x,d,h);
 signal(-3.34,37.42,5.10,false,1.92);signal(4.91,32.63,5.25,false,-2.12);
 for(let [x,d] of [[-14,6.2],[10.1,-1],[15,-2],[-19.45,9.5]])signal(x,d,3.21,true,0,true);
 signal(-13.17,5.92,5,false,2,true);signal(8.27,-1.22,5.12,false,-1.77,true);
 for(let [x,d] of [[-5.97,36.65],[8.35,34.1],[-20,37.4],[-14.3,8],[21,29.4],[-4.2,41.4],[15.9,31.4]]){
  pole(x,d,0,4.32,.048,0x413b45);
  let t=tile(92,92,g=>{disc(g,46,46,46,'#9b9498');disc(g,46,46,42,'#203463');label(g,'↑',46,46,69,'#b5bfda',76)});
  wall([x-.31,d-.09],[x+.31,d-.09],3.84,4.46,0x8a8bb8,t);
  panel([x-.26,d],[x+.26,d],3.46,3.75,type('歩行者','#726e77','#0a0a12',130,64),.71,.085)
 }
 for(let [a,b] of [[[-38,41.7],[-25,37.74]],[[18.45,30.35],[34,29.56]],[[-48,9],[-25,9]],[[21,-2],[32,-2]],[[-4,39],[-3.28,58.5]],[[9.8,39.7],[10.6,63]]]){
  let L=dist(a,b);for(let y of [.31,.84])beam(point(a,y),point(b,y),.044,0x46404a);
  for(let j=0;j<L;j+=1.57){let [x,d]=lerp(a,b,j/L);pole(x,d,0,.92,.052,0x29252e,6)}
 }
 for(let [x,d] of [[-12.7,39.1],[21.2,32.44],[-17,5],[-6.45,40.21],[19,30.35]]){
  box(x,.08,d,.83,1.35,.47,0x2f2a34);
  panel([x-.37,d-.25],[x+.37,d-.25],.17,1.31,pick([ads.bloom,ads.pink,ads.herb]),.58)
 }
 for(let [x,d] of [[-25.7,42.4],[-24.4,41.75]])flare(x,25.36,d,2.15,0xd7f4ff,1.08)
 for(let [x,y,d,r,c] of [[-5,26,72,21,0x16afa4],[-10,17,51,12,0x4055eb],[36,14,53,14,0x346eff]])flare(x,y,d,r,c,.33)
}
