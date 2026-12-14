// The same paving and wall polygons drive the human gait, collision and rendered geometry.
let wallCells=null,deckCells=null;
const noCells=[],binAt=(x,z)=>floor(x/6)*1024+floor(z/6);
function nearbyWalls(x,z){return wallCells?wallCells.get(binAt(x,z))||noCells:obstacles}
function binPolygons(list,pad){
 const cells=new Map();
 for(let P of list){
  let xx=P.map(v=>v[0]),zz=P.map(v=>v[1]);
  for(let i=floor((min(...xx)-pad)/6);i<=floor((max(...xx)+pad)/6);i++)
   for(let j=floor((min(...zz)-pad)/6);j<=floor((max(...zz)+pad)/6);j++){
    let k=i*1024+j;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(P)
   }
 }
 return cells
}
function insideLot(x,z,P){
 let hit=false;
 for(let i=0,j=P.length-1;i<P.length;j=i++){
  let a=P[i],b=P[j];
  if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])hit=!hit
 }
 return hit
}
function surfaceAt(x,d){
 const list=deckCells?.get(binAt(x,d));
 if(list)for(let i=list.length-1;i>=0;i--)if(insideLot(x,d,list[i]))return list[i].level||.079;
 return .012
}
// Push any avoidance step that reaches a wall to its nearest unobstructed edge.
function keepOutside(o){
 let x=o.x,z=o.z;
 for(let poly of nearbyWalls(x,z)){
  let best=1e8,u,v;
  for(let j=0,k=poly.length-1;j<poly.length;k=j++){
   let a=poly[j],b=poly[k],dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz+.00000001));
   let rx=x-(a[0]+dx*t),rz=z-(a[1]+dz*t),d2=rx*rx+rz*rz;
   if(d2<best){best=d2;u=rx;v=rz}
  }
  let inLot=insideLot(x,z,poly);
  if(best>.416*.416&&!inLot)continue;
  let scale=(inLot?-.42:.42)/sqrt(best+1e-10)-1;x+=u*scale;z+=v*scale
 }
 o.x=x;o.z=z
}
const streetFurniture=[];
function district(){
 const restore=seed;seed=7392025;batch();
 // Block the drum, the signs' bases, projecting windows and the enclosed colonnade.
 obstacles.push(Array.from({length:28},(_,i)=>[-.42+4.39*cos(i*TAU/28),-76+4.39*sin(i*TAU/28)]));
 for(let [x,d] of [[-3.45,-24.36],[-14.99,-17.93],[7.36,-28.22]])obstacles.push(rect(x-.969,d-.856,x+.969,d+.18));
 const m=basis(A,B);for(let [u,v,ext] of [[10,20.1,.93],[20.2,32.59,1.77],[39.13,44.06,1.01]])
  obstacles.push([m(u,.03),m(v,.03),m(v,ext),m(u,ext)]);
 // Narrow lots on the shoulders of the long approaches. Each one sits on solid ground.
 let apron=sidewalks.slice(),h=.084;
 function paving(poly,col=0x3d3841){
  h+=.00052;poly.level=h+.004;apron.push(poly);slab(poly,h,col,null,-3);
  for(let i=0;i<4;i++){let a=poly[i],b=poly[(i+1)%4];wall(a,b,-.009,h,0x57515c)}
 }
 function pavingBox(...r){paving(rect(...r))}
 function kerb(a,b,offset=.49){
  const p=basis(a,b),L=dist(a,b);
  line(a,b,.125,.111,0x6a6570);
  line(p(.35,offset),p(L-.35,offset),.231,.111,0x947143,null,-2);
  for(let t=1.1;t<L-1;t+=3.32)line(p(t),p(t+.36),.127,.113,0x38343c)
 }
 // Shop-side pavement on the road to the station, then two narrower strips beyond the bridge.
 pavingBox(-8.85,44,-3.15,73);pavingBox(9.63,40,18.6,73);
 pavingBox(-11,72.9,.83,103);pavingBox(7.32,72.9,21,103);
 pavingBox(-14.3,104,.52,152);pavingBox(8.9,104,23,152);
 pavingBox(-12,154,.56,206);pavingBox(9.52,154,22,206);
 for(let [a,b,z] of [[73,102,.81],[73,102,7.32],[104,152,.51],[104,152,8.93],[154,200,.55],[154,200,9.54]])
  kerb([z,a],[z,b],z>2?.57:-.57);
 for(let z=74;z<212;z+=5.6){
  line([4.08,z],[4.08,z+2.88],.124,.013,0x9f8f81,null,-2);
  for(let x of [1.24,z<103?6.98:8.33])line([x,z],[x,z+5.6],.102,.012,0x807787,null,-2)
 }
 // East/west lanes, rear arcade and pedestrianised uphill shopping street.
 pavingBox(72,28,200,37.74);pavingBox(43.2,17.71,199,21.14);
 pavingBox(39.49,-14.18,202,-1.74);pavingBox(42,3.87,201,7.56);
 pavingBox(-187,4.68,-45.8,10.19);pavingBox(-134,12.1,-45.3,18.24);
 pavingBox(-110,64.78,-7.5,67.68);pavingBox(-108,71.3,-9,76.25);
 paving([[-109,48.24],[-48,33.6],[-43,38.34],[-109,54.14]]);
 paving([[-186,44.9],[-97,52.9],[-97,63.1],[-186,66.4]]);
 pavingBox(-193,16.06,-108,21.89);pavingBox(-193,28.51,-111,39.21);
 pavingBox(-10.44,-72.21,8.97,-4.36);pavingBox(-13.68,-92,6.81,-68.8);
 pavingBox(-9.11,-139,6.48,-91.44);pavingBox(-13.4,-12.04,11.43,-2.97);
 pavingBox(-93.62,-28.14,-12.19,-17.1);pavingBox(12.8,-42.12,111.45,-35.46);
 for(let [a,b,w] of [[[34,28.22],[185,28.22],-.73],[[43,21.08],[184,21.08],.64],
 [[38,-1.92],[191,-1.92],.55],[[-90,9.99],[-26,9.03],.54],[[-93,12.28],[-48,12.28],-.51],
 [[-94,67.54],[-12,67.54],.47],[[-97,71.42],[-16,71.42],-.55],[[-94,58.82],[-46,43.54],.64],
 [[-102,46.77],[-50,34.58],.61],[[7.46,-64.38],[7.46,-5],-.72],[[-3.61,-58],[-3.61,-9],.61],
 [[-9.91,-86.13],[-9.91,-72],.54],[[4.9,-89],[4.9,-63],.61]])kerb(a,b,w);
 for(let [x,z] of [[49,22],[77,22],[112,22],[167,22],[-112,22]]){
  for(let i=0;i<9;i++)line([x,z+i*.69],[x+3.62,z+i*.69],.328,.019,0x867d86,null,-2)
 }
 for(let z of [103,152,182])for(let i=0;i<11;i++)line([.83+i*.683,z],[.83+i*.683,z+1.8],.36,.021,0x87818e,null,-2);
 for(let x=-108;x> -197;x-=6.51)line([x,25.6],[x-3.51,25.6],.14,.01,0x80767d,null,-2);
 for(let x=44;x<190;x+=6.12)line([x,1.21],[x+3.07,1.21],.1,.014,0x78717e,null,-2);
 deckCells=binPolygons(apron,0);wallCells=binPolygons(obstacles,.77);
 roofDetails();streetDetails();batch();seed=restore
}
// Light boxes, printed hanging pennants and tapered lamp poles on the extended pavements.
function streetDetails(){
 const palette=[0xffe4b5,0xc7dcff,0xffcdb8,0xd8e9ff];
 let count=0;
 function fixture(x,d,angle,i){
  if(!canStand(x,d,.65))return;
  const k=count++,u=cos(angle),v=sin(angle),pos=(r,s=0)=>[x+r*u-v*s,d+r*v+u*s];
  let y=k%4===0?6.57:4.4,c=palette[i%4];
  streetFurniture.push([x,d,.34]);
  pole(x,d,0,y,.073,0x393844,7,.047);
  pole(x,d,0,.86,.14,0x282831,8,.115);
  let q=pos(.52);beam([x,y-.29,d],point(q,y),.054,0x655e62);
  pole(...q,y-.29,.29,.162,c,8,.227);
  pole(...q,y,.163,.298,0x3e4457,8,.11);
  if(k%2===1){
   beam(point(pos(-.13),3.67),point(pos(.96),3.67),.028,0x6b6971);
   let a=pos(.113),b=pos(.907),ad=[ads.herb,ads.bloom,ads.neon,ads.pink][(k>>1)%4];
   wall(a,b,2.29,3.63,0xdad9de,ad);
   wall(pos(.907,.018),pos(.113,.018),2.29,3.63,0xdad9de,ad);
  }
  if(k%3!==1)flare(q[0],y-.2,q[1],2.21,c,.47);
  if(k%4===0){
   let a=pos(-1.71),b=pos(-.59);
   band(a,b,.079,.37,-.295,.59,0x38343b);
   band(a,b,.45,.049,-.348,.696,0x897963);
   for(let j=0;j<9;j++){
    let p=pos(random(-1.67,-.62),random(-.22,.22));
    pole(...p,.495,random(.19,.56),.142,pick([0x3a503b,0x324637,0x465235]),5,.078)
   }
  }
 }
 for(let [a,b,spacing,r] of [
  [[-37,9.86],[-164,9.86],10.67,PI*.5],[[42,21.15],[148,21.15],12.7,PI*.5],
  [[47,28.42],[169,28.42],14.4,-PI*.5],[[26,-2.46],[145,-2.46],11.13,PI*.5],
  [[-34,67.56],[-105,67.56],9.63,PI*.5],[[-31,40.65],[-94,59.51],10.39,-PI*.5],
  [[-2.3,-10.4],[-2.3,-55.8],7.86,0],[[6.82,-8.91],[6.82,-70],10.21,PI],
  [[-11.75,-33],[-11.75,-131],10.79,.36],[[4.29,-86],[4.29,-131],9.73,0],
  [[13,52],[13,74],9.82,PI],[[.28,150],[.28,182],8.51,0],
  [[9.89,148],[9.89,183],8.51,PI],[[-130,31],[-93,31],9.9,-PI*.5],
  [[-111,-107],[106,-107],14,PI*.5],[[111,-90],[111,147],16,PI]]){
  let L=dist(a,b);for(let i=0;i*spacing<L;i++)fixture(...lerp(a,b,i*spacing/L),r,i)
 }
 // A covered walkway behind the station. Columns stand clear of the main shopping lane.
 for(let x=48;x<108;x+=6){
  box(x,0,30.31,.17,4.46,.15,0x463844);
  box(x+3,4.31,32.16,6,.25,4.33,0x313340);
  box(x+3,4.211,30.47,5.96,.08,.112,0xf8e4ba);
  box(x+3,4.207,33.84,3.69,.083,.135,0xb7c8f3);
  for(let i=0;i<4;i++)box(x+i*1.5,4.14,32.11,.053,.13,4.31,0x645a5b);
  streetFurniture.push([x,30.31,.35])
 }
 // Paired shop entrances at the base of the circular tower.
 let P=(i,n=0)=>[-.42-(4.49+n)*sin(i*PI/18),-76+(4.49+n)*cos(i*PI/18)];
 for(let i=-18;i<18;i++){
  wall(P(i,.14),P(i+1,.14),.094,3.46,0xd7c8bd,portion(shops[2],(i+18)%6/6,((i+18)%6+1)/6),7);
  band(P(i),P(i+1),3.34,.23,.11,.62,0x403644);
  band(P(i),P(i+1),3.29,.048,.22,.38,0xffd597);
  pole(...P(i,.19),.08,3.41,.05,0x534954,5)
 }
}
// Mechanical decks, ventilation cowls and rooftop safety rails, visible from the opposite side.
function roofDetails(){
 let k=seed;seed=7452;
 for(let [x,z,r,b,h] of backBlocks){
  if(z===-16||x===11)continue;
  let w=r-x,t=b-z;
  const a=x+.26*w,e=z+.63*t;
  for(let i=0;i<4;i++){
   let d=e+i*.94;
   box(a,h+.04,d,2.7,.74,.83,0x49455a);
   for(let j of [-.55,.55])pole(a+j,d,h+.78,.071,.364,0x171824,8)
  }
  for(let i=0;i<3;i++)box(a+i*.178,h+.08,e-3,.137,.135,5.81,0x6a6674);
  for(let i=0;i<5;i++){
   let u=x+w*.68+i*.493;
   box(u,h+.08,z+.34*t,.34,.43,.539,0x383440)
  }
  let R=rect(x+.41,z+.36,r-.41,b-.42);
  for(let i=0;i<4;i++)band(R[i],R[(i+1)%4],h,.38,0,.151,0x353445);
  if(random()<.42){
   pole(a,e-2.56,h,4.13,.054,0x4b5765);
   box(a,h+4.12,e-2.56,.24,.211,.21,0xc42749)
  }
 }
 seed=k
}
