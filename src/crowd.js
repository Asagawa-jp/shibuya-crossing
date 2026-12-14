let streetWalkers=[];
function populate(){batch();captureStreet();streetWalkers=crowd();traffic()}
function wagonTurn(s){
 const h=clamp(s-5,-1.65,1);
 let x=-.06+h*(-4.92955+h*(.15737-.10472*h)),d=5.42356+h*(-2.56029-h*(1.03327+.01165*h)),a=.47903+h*(.35627-.06366*h);
 if(s<3.35){x+=(3.35-s)*6.3;d-=(3.35-s)*.66}
 if(s>6){x-=(s-6)*4.93;d-=(s-6)*4.66}
 return s>6.37?[-240,0]:[x,d,-PI/2+a]
}
function traffic(){
 let n=0;
 function add(ob,motion,angle=0){
  n++;ob.rotation.y=angle;
  updates.push(t=>{let [x,d,yaw]=motion(cycle(t),t);if(yaw!==undefined)ob.rotation.y=yaw;ob.position.set(x,0,-d);ob.visible=d<230&&d> -148&&x> -220&&x<220;if(ob.visible)steerAuto(ob,x,d,t)})
 }
 for(let i=0;i<9;i++){
  let x=i===1?7.88:5.595+(i%2)*2.46,d=i===1?45.82:43.8+floor(i/2)*6.69;
  add(vehicle(pick([0x161423,0x302e39,0x252431,0x171a23]),i%3,0,i<=1?2:1),s=>{
   let time=clamp(s-46-.71*floor(i/2),0,19),k=time<4?time*time*1.4:22.4+(time-4)*11.2;
   // Turn onto the eastbound street; the shopping lanes to the south are for pedestrians.
   let bend=max(0,30.08-(d-k)),turn=clamp(bend/12),a=turn*PI*.5;
   return [x+7.64*(1-cos(a))+max(0,bend-12),max(30.08,d-k)-7.64*sin(a)+(x>7?2.02:0)*smooth(0,1,turn),a]
  })
 }
 for(let i=0;i<8;i++){
  let v=vehicle(pick([0x191820,0x14141e,0x111018]),i%2,3,0);
  add(v,(s,t)=>[i%2?2.87:.7,72+((t*(6.5+i%2)+i*18.28)%148)],PI)
 }
 // Brake lights recede under the railway, with small variations in gaps and lane offsets.
 for(let j=0;j<4;j++){
  let v=vehicle([0x1c1922,0x1a1b28,0x34343a,0x2e2332][j],j===2?2:0,3);
  add(v,s=>[3.175-.146*j,50.15+j*6.32+.53*(1-cos(s*.26+j*.42))],PI)
 }
 add(vehicle(0x15131a,1,2),()=>[-2.78,46.82],PI);add(vehicle(0x383742,1),()=>[-.66,54.25],PI);
 add(vehicle(0x3b0914,1,1,1),wagonTurn);
 add(vehicle(0x171523,1,4,1),s=>s<.29?[-6.08-s*14.05,4.75]:[-245,0],-PI/2);
 for(let j=0;j<6;j++){
  add(vehicle(pick([0x191a26,0x21212a,0x5c5452]),j%2,0,1),s=>{
   let u=s>30?s-68:s;
   let x=min(33+j*6.15,(-u-7+j*.74)*10.28);
   if(x< -109)return [-245,0];
   let d=22.46+15.89*smooth(22,59,-x);
   return [x,d,-PI*.5-.57*sin(PI*clamp((-x-22)/37))]
  },-PI/2);
 }
 // A slower row along the covered taxi stand, clear of the crossing and the station columns.
 for(let j=0;j<7;j++){
  let car=vehicle(pick([0x191923,0x282331,0x3d4145,0x393644]),[2,0,1,0,2,1,2][j],0,0);
  add(car,()=>[45.51+6.56*j+(j>3?7:0),27.05],-PI/2)
 }
 // Taxi brakes beside the western kerb. Stop before the crossing, clear of both pavements.
 add(westTaxi(),s=>{
  let r=clamp((8.15-s)/2.65),approach=4.88*r*r+max(0,5.50-s)*3.68;
  let go=max(0,s-58.46),depart=go<4?go*go*.95:15.2+(go-4)*7.6;
  return [-22.57-approach+depart,33.09+.05*approach-2.89*smooth(0,23,depart),PI/2-.05*(1-smooth(6.12,8.15,s))-.19*sin(PI*clamp(depart/23))]
 });
 add(vehicle(0x0d0d14,1,0,0),()=>[-27.49,35.25],PI*.48);
 window.carCount=n
}
