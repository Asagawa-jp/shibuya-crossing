function crowd(){
 const all=[],kinds=16,groups=Array.from({length:kinds},()=>[]),savedSeed=seed;
 seed=912287;
 const shirtColors=[0x2d2832,0x242333,0x282735,0x191722,0x2d2732,0x2e2a2f,0x1e1c2a,0x171725,0x0f111e,0x91919b,0xccc2b7,0xbdaeb0,0xc2c3d4,0x847e7d,0x936456,0x414968,0x494a63,0x4d3751,0x7f5e64,0x77645e,0x302930,0x684448,0xa5a2a6,0xafb0c8];
 function person(a,b,delay,speed,local=false){
  const k=floor(random(0,kinds)),tall=k%2?.951:1.002;
  let o={a,b,delay,speed,local,k,dist:dist(a,b),s:tall*random(.941,1.064),width:random(.886,1.167),
    sway:random(0,TAU),value:random(.84,1.09),index:all.length,vx:0,vz:0,activity:0,gait:random(0,1),
    arms:random(.56,1.04),legs:[[0,0,0,0],[0,0,0,0]],turn:random(.85,1.22),
    phone:[2,5,10,13].includes(k),tote:[6,9,15].includes(k),curve:random(-.76,.76),attention:random(.81,1.13),
    stride:0,clock:0,focus:random(-.4,.4),initial:random(0,1),spacing:random(.27,.343)};
  o.stride=clamp(.68+.425*speed+random(-.06,.057),1.11,1.411);
  o.shirt=rgb(pick([4,6,7,14].includes(k)?[0x242532,0x282637,0x39333e,0x23222d,0x292b3f]:shirtColors));
  o.pants=rgb(pick([0x312b32,0x252535,0x1f1c25,0x302933,0x2d314d,0x393445,0x79767a,0x49425a,0x35465e,0x252333,0x1b1821]));
  o.skin=rgb(pick([0xac8071,0xb9877a,0xc49b87,0x987162,0x997566,0xb3897e,0x825c55,0x926e5f]));
  o.palette=[o.shirt,o.pants,o.skin].map(([r,g,b])=>Math.round((65536*r+256*g+b)*255));
  all.push(o);groups[k].push(o)
 }
 function stream(a,b,c,d,count,rows,late=0){
  for(let j=0;j<count;j++){
   let row=j%rows,u=(floor(j/rows)+random(.12,.91))/Math.ceil(count/rows);
   let start=lerp(a,b,u),end=lerp(c,d,clamp(u+random(-.105,.105)));
   let l=dist(start,end),dx=(end[0]-start[0])/l,dz=(end[1]-start[1])/l;
   let o=row*.57+random(-.19,.22),e=row*.51+random(.08,.37);
   start=[start[0]-dx*o,start[1]-dz*o];end=[end[0]+dx*e,end[1]+dz*e];
   let delay=9.24+random(.06,.84)+row*random(.46,1.47)+late;
   if(j%13===5)delay+=random(1.25,3.25);
   let speed=max((l+o+e)/(40.55-delay),random(1.12,1.66));
   person(start,end,delay,speed)
  }
 }
 // Branches are staggered along the curbs, with outbound and inbound pedestrians offset.
 stream([-21.48,36.18],[-14.48,36.5],[-17.4,9.4],[-12.73,5.18],35,3);
 stream([-14.22,36.33],[-5.44,36.4],[9.27,-2.41],[17.52,-.42],38,3,.24);
 stream([7.85,32.36],[13.1,30.46],[-15.7,6.3],[-10.63,2.46],30,3,.07);
 stream([13.47,30.4],[23.13,29.98],[11.46,-.13],[19.1,-1.65],47,3,.48);
 stream([8.67,32.65],[13.72,31.14],[-20.43,22.5],[-19,15.81],22,3,.26);
 stream([-19.86,14.45],[-18.69,21.09],[9.9,30.66],[13.71,33.72],33,3,.73);
 stream([-16.92,7.85],[-9.87,.75],[-20.87,36.69],[-6.74,36.72],43,3,.08);
 stream([10.55,.21],[18.83,-.46],[9.06,32.3],[18.47,30.43],40,3,.5);
 for(let [a,b,n] of [[[-35,41.87],[-21,37.76],9],[[11.55,34.28],[32.4,31.33],15],[[-16.44,37.29],[-7.41,37.42],8],[[10.97,39],[11.48,62.5],13],[[-4.2,46],[-4.48,64],9],[[-30,8.2],[-19.6,9.22],7],[[12.6,-6.21],[25,-4.5],14],[[-26,68.1],[-10,69],9]]){
  for(let j=0;j<n;j++){let off=random(-.59,.59);person([a[0]+(abs(b[0]-a[0])<2?off:0),a[1]+off],[b[0],b[1]+off],random(0,66),random(.79,1.38),true)}
 }
 districtWalks(all,person);
 // South curb. A shallow fan of people goes diagonally past the observer
 // after the light changes. Keep their starts outside the original lens.
 const curbStart=all.length;
 seed=725189;
 for(let j=0;j<8;j++)for(let i=0;i<6;i++){
  let a=[5.42+.91*i+.12*j+random(-.16,.16),.55-.89*j+random(-.15,.12)];
  let b=[-16.42+i*1.71+random(-.34,.34),36.55+(j%3)*.36+random(-.15,.12)];
  if(i===0&&j===0){a=[2.2,.17];b=[8.97,32.75]}
  if(j>2||i===5){
   // The right-hand ranks continue up the station side. Do not funnel
   // the entire width of the sidewalk into the centre of the shot.
   b=[9.09+1.97*i+.21*(j-3)+random(-.39,.38),32.33-i*.36+.46*(j-2)+random(.03,.41)]
  }
  let delay=9.3+random(.03,.65)+j*.68+(i%4===1?.24:0);
  if(i===0&&j===0)delay=9.31;
  if(i===0&&j===1)delay=11.64;
  let pace=max(dist(a,b)/(39.8-delay),random(1.25,1.56));
  person(a,b,delay,i===0&&j===0?1.4:pace);
 }
 // Near passers in the last ten seconds move across the lens, along the curb.
 for(let [x,d,end,z,start,speed] of [[7.5,3.48,-15.6,8.72,10.75,1.38],
    [8.61,2.62,-17.6,7.52,16.13,1.32],[9.1,2.03,-16.4,5.17,16.78,1.4],
    [10.22,1.32,-16.86,6.66,17.18,1.36],[11.46,1.42,-14.94,4.68,16.76,1.39]]){
  person([x,d],[end,z],start,speed)
 }
 for(let [offset,k,shirt,pants,s] of [[0,0,0xb7afa9,0x64595a,1.036],[2,9,0x322f3c,0x726c7b,.938],[48,4,0xbeb5ac,0x2f2933,1.025],[49,0,0x14131a,0x2a2731,1.047],[50,1,0xc3babe,0xddd2c5,.974]]){
  let o=all[curbStart+offset];
  groups[o.k].splice(groups[o.k].indexOf(o),1);groups[k].push(o);
  o.k=k;o.s=s;o.tote=[6,9,15].includes(k);o.curve*=.28;
  o.shirt=rgb(o.palette[0]=shirt);o.pants=rgb(o.palette[1]=pants);
 }
 seed=savedSeed;window.peopleCount=all.length;
 // Keep identities stable across turns and camera cuts. A pair shares a clock even out of view.
 function link(a,b){
  a.partner=b.index;b.partner=a.index;
  a.chatPeriod=b.chatPeriod=9.8+a.initial*5.6;
  a.chatPhase=b.chatPhase=a.sway+a.initial*7;
 }
 for(let o of all){
  // The queues may request a phone. Only raise a hand when the mesh actually includes one.
  o.phone=[2,5,10,13].includes(o.k);
  o.partner=-1;o.turnRate=0;
 }
 for(let o of all)if(o.trip?.paired&&o.partner<0){
  let q=all[o.index+1];
  if(q?.trip?.paired&&q.trip.track===o.trip.track)link(o,q);
 }
 for(let i of [2,8,16,25,35,43])link(all[curbStart+i],all[curbStart+i+1]);
 let waiting=all.filter(o=>o.idleAt);
 for(let o of waiting)if(o.partner<0){
  let best=null,cost=Infinity;
  for(let q of waiting){
   if(q===o||q.partner>=0)continue;
   let x=q.a[0]-o.a[0],z=q.a[1]-o.a[1],d=hypot(x,z);
   if(d<.45||d>2.5)continue;
   let a=(sin(o.idleAt[2])*x-cos(o.idleAt[2])*z)/d;
   let b=(cos(q.idleAt[2])*z-sin(q.idleAt[2])*x)/d;
   let score=d-.57*(a+b);
   if(min(a,b)>.31&&score<cost){best=q;cost=score}
  }
  if(best)link(o,best)
 }
 // Shape the waiting lines around gaps under the shop windows, posts and lamp beams.
 // Reuse existing agents so the seed sequence, crosswalk destinations and district remain stable.
 function place(id,x,d,heading){
  let o=all[id];o.a=[x,d];o.dist=dist(o.a,o.b);
  o.speed=max(o.speed,o.dist/(40.55-o.delay));
  o.focus=heading-atan2(o.b[0]-x,d-o.b[1]);
  return o
 }
 for(let o of all.slice(0,172)){
  let east=o.index>=73,x=o.a[0],z=o.a[1];
  let curl=sin(1.79*x+o.sway*.27),shift=.27*curl+.12*sin(4.87*x);
  let standoff=(east?.41:.23)*sin(x*1.48+o.sway*.64)+.146*cos(3.*o.sway);
  if(east&&x>14)standoff+=.3*cos(x*2.37)-.18;
  let dir=atan2(o.b[0]-x,z-o.b[1])+o.focus*1.32;
  if(o.index%5===1)dir+=.65*curl;
  place(o.index,x+shift,z+standoff,dir)
 }
 for(let a of [[0,-25.03,37.45,.43],[3,-23.46,37.03,-.58],[6,-22.14,36.86,.18],
               [9,-21.43,37.77,.77],[11,-20.89,37.76,-.59],[31,-14.81,37.65,.42],
               [73,7.92,32.79,-.22],[74,8.68,32.76,-.55],[76,8.23,32.19,-.44],
               [119,17.59,29.41,.53],[120,18.21,29.65,-.66]])place(...a);
 all[0].shirt=rgb(all[0].palette[0]=0x24202c);
 const frontA=place(77,6.50,32.43,.16),frontB=place(84,7.23,32.21,-.52);
 for(let o of [frontA,frontB]){
  o.backlit=true;o.delay=o===frontA?9.34:9.58;
  o.palette[0]=o===frontA?0xbcb7c7:0xaaa7b5;
  o.palette[1]=o===frontA?0xd7ccda:0xede6e8;
  o.shirt=rgb(o.palette[0]);o.pants=rgb(o.palette[1]);
  o.s=o===frontA?.949:1.005;
 }
 link(frontA,frontB);
 // Three nearby silhouettes at the left edge. The outer walker takes a few steps while waiting.
 for(let [id,x,d] of [[174,-16.66,20.62],[175,-16.89,21.16],[177,-16.32,20.05],[180,-15.36,21.06]]){
  let o=place(id,x,d,1.66);
  o.palette[0]=id===175?0x9a9096:0x111018;o.palette[1]=id===174?0x625d63:0x121119;
  o.shirt=rgb(o.palette[0]);o.pants=rgb(o.palette[1]);
 }
 all[180].delay=8.88;
 // Positive speech drives the mouth and one arm. The listener pauses, watches and nods.
 function attention(o,t){
  let phase=t*(.61+.23*o.initial)+o.sway;
  let glance=smooth(.39,.94,cos(phase+sin(.73*phase)*.37));
  let look=glance*(.38*sin(o.sway*5+t*.29)+o.focus*.26)*(1.-.38*o.activity);
  let lift=0,speech=0,engaged=0;
  if(o.partner>=0){
   let q=all[o.partner],x=q.x-o.x,z=q.z-o.z,d=hypot(x,z);
   let s=sin(o.dir),c=cos(o.dir),side=x*c+z*s,front=x*s-z*c;
   let when=((t+o.chatPhase)%o.chatPeriod)/o.chatPeriod;
   let first=smooth(.02,.085,when)*(1-smooth(.31,.375,when));
   let second=smooth(.386,.456,when)*(1-smooth(.69,.75,when));
   let near=(1-smooth(1.44,2.63,d))*smooth(-.95,-.28,front/max(.01,d));
   speech=(first-second)*(o.index<o.partner?1:-1)*near;
   engaged=(first+second)*near;
   let turn=-atan2(side,max(front,.12));
   let share=engaged*(o.idleAt?.89:.48+.17*cos(phase*2.04));
   look=mix(look,clamp(turn,-.77,.77),share);
  }
  if(o.phone){
   // Glance at the screen, carry it low, then raise it again. The hand no longer freezes halfway.
   let p=(t*(.068+.037*o.initial)+o.sway/TAU)%1;
   lift=smooth(.043,.131,p)*(1-smooth(.45+.19*o.initial,.54+.19*o.initial,p));
   lift*=1-engaged;
  }
  // Wearers occasionally check a wristwatch at a stop.
  let watch=o.k%4===0?smooth(.827,.988,cos(t*(.302+.11*o.initial)+o.sway))*(1.-o.activity)*(1-engaged):0;
  // The geometry's local +Z points forwards. World Y yaw uses the opposite sign to turn(xz).
  let gaze=clamp(look*(1.-max(lift,watch))-.49*o.lean+.032*sin(t*1.67+o.sway),-.73,.73);
  let dt=t-o.lastAttention;
  if(dt>=0&&dt<=.35){
   // Limit head and wrist speed when a walking partner moves behind us or the signal changes.
   gaze=o.gaze+clamp((gaze-o.gaze)*(1-Math.exp(-dt*14)),-dt*2.35,dt*2.35);
   lift=o.lift+clamp(lift-o.lift,-dt*1.79,dt*1.79);
   watch=o.watch+clamp(watch-o.watch,-dt*1.64,dt*1.64);
  }
  o.gaze=gaze;o.lift=lift;o.speech=speech;o.watch=watch;o.lastAttention=t
 }
 // Three meshes per archetype. Actual draws are compacted per frame, excluding off-camera agents.
 function rendererGroup(id,high,remote=false){
  let count=groups[id].length,g=human(id,high,remote),mesh=new T.InstancedMesh(g,peopleMat,count);
  let attrs={};for(let [key,n] of Object.entries({palette:3,body:4,legL:4,legR:4,life:4,gesture:4})){
   attrs[key]=new T.InstancedBufferAttribute(new Float32Array(count*n),n).setUsage(T.DynamicDrawUsage);g.setAttribute(key,attrs[key])
  }
  mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(mesh);return {mesh,attrs}
 }
 let batches=groups.map((a,k)=>[rendererGroup(k,false),rendererGroup(k,true),rendererGroup(k,false,true)]);
 let plane=new T.PlaneGeometry(1,1);plane.rotateX(-PI/2);
 let shadows=new T.InstancedMesh(plane,new T.MeshBasicMaterial({color:0x020105,transparent:true,map:radial,opacity:.9,depthWrite:false}),all.length*3+20);
 shadows.frustumCulled=false;scene.add(shadows);
 let m=new T.Matrix4(),tmp=new T.Object3D(),clockTime=-1,previousX=0,previousD=0,vx=0,vz=0;
 let bins=new Map(),pairs=Array.from({length:all.length},()=>[]);
 function shopLimit(x){
  if(x< -23.19||x> -5.1)return 1e3;
  return x< -18.78?37.57+(-18.78-x)*.79:37.57+min(.34,(x+18.78)*.55)+max(0,x+10.1)*.55
 }
 function target(o,t){
  if(o.trip||o.idleAt)return sidewalkTarget(o,t);
  let s=cycle(t),dir=(floor(t/68)%2)?-1:1,elapsed=s-o.delay,span=o.dist/o.speed;
  let u=clamp((elapsed-.31)/span);
  if(o.local){
   const travel=span+1,phase=(t+o.delay)/travel;
   dir=floor(phase)%2?-1:1;u=clamp(((phase%1)*travel-.39)/span)
  }
  let progress=dir===1?u:1-u;
  let xdir=dir*(o.b[0]-o.a[0])/o.dist,zdir=dir*(o.b[1]-o.a[1])/o.dist;
  let bend=Math.sin(PI*progress)*(o.curve+.19*sin(o.sway+progress*TAU));
  let steer=dir*bend;
  o.tx=mix(o.a[0],o.b[0],progress)+zdir*steer;
  o.tz=mix(o.a[1],o.b[1],progress)-xdir*steer;
  // 0287, frames 350–488: the first backpacker walks almost straight ahead
  // before curving east towards the station curb. Both directions share the arc.
  if(o.index===curbStart)o.tx+=5.94*(smooth(.49,1,progress)-progress);
  let going=u>0&&u<1;
  let lead=going?min(.77,o.dist*(1-u)):0;
  o.tx+=xdir*lead;o.tz+=zdir*lead;
  if(o.index===180&&dir===1){let walk=1.65*smooth(4.4,8.95,s)*(1-smooth(9.3,22,s));o.tx+=walk;o.tz+=walk*.16}
  if(o.a[1]<43)o.tz=min(o.tz,shopLimit(o.tx)-.12);
  o.going=going;
  o.endDir=atan2(xdir,-zdir);
  if(!o.local&&u===1&&s>43.4+o.initial*11)o.endDir+=PI;
  o.waitHeading=o.endDir+o.focus+.081*sin(t*1.14+o.sway);
 }
 function locate(o,t){
  target(o,t);
  o.x=o.tx;o.z=o.tz;o.dir=o.going?o.endDir:o.waitHeading;
  o.vx=o.going?sin(o.dir)*o.speed:0;o.vz=o.going?-cos(o.dir)*o.speed:0;
  o.activity=+o.going;o.gait=o.initial+(o.local?t:max(0,cycle(t)-o.delay))*o.speed/o.stride;
  o.lean=0;o.turnRate=0;o.side=0;o.lastAttention=-10
 }
 function neighbors(range){
  bins.clear();
  for(let o of all){
   let i=floor(o.x/range),j=floor(o.z/range),key=500*i+j;
   let a=pairs[o.index];a.length=0;
   for(let k=-1;k<=1;k++)for(let l=-1;l<=1;l++){
    let cell=bins.get(key+500*l+k);if(!cell)continue;
    for(let q of cell){
     let dx=q.x-o.x,dz=q.z-o.z;
     if(dx*dx+dz*dz<range*range){a.push(q);pairs[q.index].push(o)}
    }
   }
   let b=bins.get(key);if(b)b.push(o);else bins.set(key,[o])
  }
 }
 function advance(t,dt,cx,cz){
  neighbors(2.13);
  for(let o of all){
   target(o,t);
   let dx=o.tx-o.x,dz=o.tz-o.z,d=hypot(dx,dz);
   let f=d>.001?dx/d:sin(o.endDir),g=d>.001?dz/d:-cos(o.endDir);
   let catching=!o.local&&cycle(t)>36&&d>1.16;
   let speed=min(o.speed*(o.going?1.11:catching?1.17:.8),d*(o.going?1.91:1.23))*smooth(.051,.19,d);
   let boost=0,side=0,brake=1;
   function avoid(x,z,rx,rz,rad,player=false){
    let l2=x*x+z*z;
    if(l2>(player?29:4.54))return;
    let front=x*f+z*g,lateral=x*(-g)+z*f;
    let dist=sqrt(l2+.00001);
    if(dist<rad*1.1){
     let repel=(rad*1.1-dist)*2.25;
     boost-=repel*front/dist;side-=repel*lateral/dist
    }
    if(front<.03&&!player)return;
    let ux=f*speed-rx,uz=g*speed-rz,v=ux*ux+uz*uz;
    let eta=(x*ux+z*uz)/(v+.002),limit=player?1.38:.87*o.attention;
    if(eta<=0||eta>limit)return;
    let offX=x-ux*eta,offZ=z-uz*eta,pass=hypot(offX,offZ);
    if(pass>=rad+.17)return;
    let pressure=(1-smooth(rad*.48,rad+.17,pass))*(1-eta/limit);
    let toward=rx*f+rz*g;
    if(!player&&toward>.42&&abs(lateral)<.44){
     brake=min(brake,1-pressure*.83);return
    }
    let bias=abs(lateral)<.14?1:lateral<0?1:-1;
    side+=bias*pressure*(player?2.7:1.01);
    if(!player)brake=min(brake,1-pressure*.46)
   }
   for(let q of pairs[o.index])avoid(q.x-o.x,q.z-o.z,q.vx,q.vz,o.spacing+q.spacing);
   avoid(cx-o.x,cz-o.z,vx,vz,o.trip||o.idleAt?1.54:1.12,true);
   side=clamp(side,-1.16,1.16);
   let v=speed*brake+boost,tx=v*f-side*g,tz=v*g+side*f;
   let r=min(1,1.79/max(.001,hypot(tx,tz)));
   let ux=tx*r-o.vx,uz=tz*r-o.vz;
   let ratio=min(1-Math.exp(-dt*6.3),dt*3.85/(hypot(ux,uz)+1e-7));
   o.ux=o.vx+ratio*ux;o.uz=o.vz+ratio*uz;
   o.side=mix(o.side,side,.14);
  }
  for(let o of all){
   o.lastX=o.x;o.lastZ=o.z;o.vx=o.ux;o.vz=o.uz;
   o.x+=o.vx*dt;o.z+=o.vz*dt
  }
  separate(cx,cz,2);
  for(let o of all){
   let dx=o.x-o.lastX,dz=o.z-o.lastZ,length=hypot(dx,dz),v=min(2.1,length/dt);
   let heading=o.going?o.endDir:o.waitHeading;
   let real=atan2(o.vx,-o.vz);
   if(v>.24&&hypot(o.vx,o.vz)>.18&&(o.going||o.local||v>.61))heading=real;
   let delta=atan2(sin(heading-o.dir),cos(heading-o.dir));
   // Resolve the 180-degree ambiguity consistently, then ease into and out of the turn.
   if(abs(delta)>2.87)delta=abs(delta)*(abs(o.turnRate)>.36?Math.sign(o.turnRate):o.curve<0?-1:1);
   let cap=3.17*o.turn,goal=clamp(7.35*delta,-cap,cap);
   o.turnRate+=clamp(goal-o.turnRate,-dt*21,dt*21);
   o.dir+=o.turnRate*dt;
   o.lean=mix(o.lean,clamp(delta,-.65,.65),1-Math.exp(-dt*9.2));
   let pace=clamp((v-.042)/max(.88,.87*o.speed));
   o.activity=mix(o.activity,sqrt(pace),1-Math.exp(-dt*11));
   // Shorter steps near a stop. During a standing U-turn the feet must step even at zero speed.
   o.gait+=length/(o.stride*max(.31,o.activity))+.38*abs(o.turnRate)*dt*(1-o.activity)*smooth(.21,.81,abs(o.turnRate))
  }
 }
 function separate(cx,cz,reps){
  for(let r=0;r<reps;r++)for(let o of all){
   for(let q of pairs[o.index]){
    if(q.index>o.index)continue;
    let dx=q.x-o.x,dz=q.z-o.z,sq=dx*dx+dz*dz;if(sq>.31)continue;
    let l=sqrt(sq+.000001),b=max(0,(o.spacing+q.spacing)*.836-l)*.485/l;
    q.x+=dx*b;q.z+=dz*b;o.x-=dx*b;o.z-=dz*b
   }
   let dx=o.x-cx,dz=o.z-cz,d=hypot(dx,dz);
   let gap=o.trip||o.idleAt?.987:.68;
   if(d<gap){let r=(gap-d)/max(.001,d);o.x+=dx*r;o.z+=dz*r}
   if(!o.trip&&!o.idleAt&&o.a[1]<43)o.z=min(o.z,shopLimit(o.x));
   for(let a of postBins.get(binAt(o.x,o.z))||noCells){
    let x=o.x-a[0],z=o.z-a[1],sq=x*x+z*z;
    if(sq<a[2]*a[2]){let l=sqrt(sq+1e-6),k=(a[2]-l)/l;o.x+=x*k;o.z+=z*k}
   }
   if(o.local)keepOutside(o);
  }
 }
 const streetPosts=[[-25.4,38,.43],[-22.5,37.55,.43],[-3.76,40,.44],[10.1,33.67,.47],[13.22,34.1,.42],[-14.2,4,.46],[-21,8,.43],[-18.3,37.2,.31],[-5.4,36.1,.33],[9.21,32.3,.34],[15.82,29.46,.34],[-19.21,36.8,.39],[-7,69,.93],[-4.82,37.4,.36],[-5.97,36.65,.33],[8.35,34.1,.33],[-20,37.4,.34],[-14.3,8,.31],[21,29.4,.31],[-6.45,40.21,.61]];
 const postBins=new Map();
 for(let a of [...streetPosts,...streetFurniture,[-4.37,61,.72],[-4.7,46.1,.74],[11.04,61.7,.69],[12.6,-5.7,.46],[17,-4,.47],[28,32,.53],[34,31,.48]]){
  const k=binAt(a[0],a[1]);for(let ix=-1;ix<=1;ix++)for(let iz=-1;iz<=1;iz++){
   let slot=k+ix*1024+iz;if(!postBins.has(slot))postBins.set(slot,[]);postBins.get(slot).push(a)
  }
 }
 let frustum=new T.Frustum(),sphere=new T.Sphere(new T.Vector3(),1.16);
 function frame(t){
  let cx=camera.position.x,cz=-camera.position.z,dt=t-clockTime;
  if(clockTime<0||dt<0||dt>.35){
   for(let o of all)locate(o,t);
   neighbors(1.26);separate(cx,cz,7);vx=vz=0;
  }else if(dt>.00001){
   let frames=Math.ceil(dt*30-.000001);
   vx=clamp((cx-previousX)/dt,-5.5,5.5);vz=clamp((cz-previousD)/dt,-5.5,5.5);
   for(let k=1;k<=frames;k++)advance(clockTime+dt*k/frames,dt/frames,mix(previousX,cx,k/frames),mix(previousD,cz,k/frames));
  }
  if(hypot(cx-previousX,cz-previousD)>3){neighbors(1.2);separate(cx,cz,4)}
  previousX=cx;previousD=cz;clockTime=t;
  camera.updateMatrixWorld(true);frustum.setFromProjectionMatrix(m.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  for(let pair of batches)for(let batch of pair)batch.mesh.count=0;
  let n=0,visible=0,detail=0;
  function shade(x,y,z,sx,sz,dir){
   m.makeRotationY(dir);m.scale(tmp.scale.set(sx,1,sz));m.setPosition(x,y,-z);shadows.setMatrixAt(n++,m)
  }
  for(let o of all){
   o.clock=t;
   let distance=hypot(cx-o.x,cz-o.z);
   if(distance>(mobile?118:181))continue;
   let high=distance<(mobile?8.1:11.11)+(o.high?1.85:0);
   o.high=high;
   sphere.center.set(o.x,.89,-o.z);
   if(!frustum.intersectsSphere(sphere))continue;
   o.y=surfaceAt(o.x,o.z);visible++;if(high)detail++;
   legs(o);
   let {mesh,attrs}=batches[o.k][distance>(mobile?29:51)?2:+high],i=mesh.count++;
   let stridePhase=TAU*o.gait;
   tmp.position.set(o.x,o.y,-o.z);tmp.rotation.y=o.dir;tmp.scale.set(o.width,o.s,1);
   tmp.updateMatrix();mesh.setMatrixAt(i,tmp.matrix);
   attention(o,t);
   attrs.body.setXYZW(i,stridePhase,o.activity,o.hip,o.value);
   attrs.life.setXYZW(i,o.sway,o.arms,o.turnRate,o.gaze);
   attrs.gesture.setXYZW(i,o.k,o.lift,o.tote?1:-o.watch,o.speech);
   attrs.legL.setXYZW(i,...o.legs[1]);attrs.legR.setXYZW(i,...o.legs[0]);
   attrs.palette.setXYZ(i,...o.palette);
   shade(o.x,o.y+.006,o.z,1.55,2.03,o.dir);
   if(o.backlit){
    // Headlamps project two soft shadows towards the camera across the crossing.
    let reach=1-smooth(1.06,3.6,dist(o.a,[o.x,o.z]));
    if(reach>.02){
     let dir=atan2(o.x-9.51,46.1-o.z);
     for(let j=0;j<8;j++){
      let d=(.55+2.04*j)*reach;
      shade(o.x+d*sin(dir),.028,o.z-d*cos(dir),(1.69+.123*j)*reach,9.6*reach,dir)
     }
    }
   }
   if(high){
    let s=sin(o.dir),c=cos(o.dir);
    for(let r of [-1,1]){
     let f=o.legs[r>0?1:0][3]+.042;
     shade(o.x+r*.092*c+f*s,o.y+.008,o.z+r*.092*s-f*c,.49,.836,o.dir)
    }
   }
  }
  shadows.count=n;shadows.instanceMatrix.needsUpdate=true;
  for(let pair of batches)for(let {mesh,attrs} of pair){
   mesh.visible=mesh.count>0;if(!mesh.visible)continue;
   mesh.instanceMatrix.needsUpdate=true;for(let a of Object.values(attrs))a.needsUpdate=true
  }
  window.crowdStats={visible,detail}
 }
 if(isTest)window.flowCheck={agents:all,step:frame,ik:legs,batches};
 updates.push(frame);return all
}
