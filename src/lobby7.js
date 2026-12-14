// 0287: cool retail display under STARTS, warmer bay at the return.
// 0290: the glazed enclosure is see-through, with a grille at its east end.
// Reuse the static street capture taken for the car paint; keep the glass out of that capture.
let glazing;
function streetGlass(a,b,lo,hi,z){
 const L=dist(a,b),p=basis(a,b),[x,d]=p(L/2,z);
 if(!glazing)glazing=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{probe7:reflectionProbe},
  vertexShader:`
   varying vec3 n,ray;varying vec2 st;
   void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    n=mat3(modelMatrix)*normal;ray=p.xyz-cameraPosition;st=uv;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`
   uniform samplerCube probe7;
   varying vec3 n,ray;varying vec2 st;
   void main(){
    vec3 v=normalize(ray), r=reflect(v,n);
    // Slight bow across the glazing and localized grazing highlights at the seal.
    r.xz+=.002*vec2(sin(st.x*34.),sin(st.x*23.+st.y));
    vec3 reflected=textureCube(probe7,r,1.15).rgb;
    float edge=pow(1.-clamp(abs(dot(n,v)),0.,1.),4.);
    reflected*=.65+.35*smoothstep(.25,.5,st.y);
    float seal=exp(-26.*min(st.y,1.-st.y));
    vec3 tint=vec3(.045,.076,.119)+vec3(.065,.07,.09)*seal;
    gl_FragColor=vec4(tint+reflected*1.45,.235+.52*edge+.107*seal);
   }`
 });
 let pane=new T.Mesh(new T.PlaneGeometry(L,hi-lo),glazing);
 pane.rotation.y=atan2(b[1]-a[1],b[0]-a[0]);pane.position.set(x,(lo+hi)/2,-d);
 pane.visible=false;world.add(pane);updates.push(()=>pane.visible=!!reflectionProbe.value)
}
function shoppingHall(p){
 const saved=seed;seed=9287;
 const L=dist(low[1],low[2]),q=basis(low[2],low[3]),W=dist(low[2],low[3]);
 // Join the back walls at the inside corner without turning the whole building into glass.
 const bar=(a,b,y,h,z,w,c)=>band(p(a),p(b),y,h,z,w,c);
 const wing=(a,b,y,h,z,w,c)=>band(q(a),q(b),y,h,z,w,c);
 const floorPlate=(fn,a,b,z,y,c)=>slab([fn(a,z),fn(b,z),fn(b,.28),fn(a,.28)],y,c);
 const poster=(s,t,y,h,z,tex,light)=>panel(p(s),p(t),y,h,tex,light,z);
 const print=(title,sub,bg,fg)=>extraTile(180,128,(g,w,h)=>{
  fill(g,bg,0,0,w,h);
  label(g,title,w*.5,48,35,fg,w*.9,'Arial',900);
  label(g,sub,w*.5,83,23,fg,w*.87,'Arial',700);
  fill(g,fg,77,104,26,2)
 });
 const banner=print('MAGNET','SHIBUYA109','#eeeef1','#252331');
 const special=print('SALE','30% OFF','#ae1935','#ffe9c7');
 const direction=print('↗  2F','珈琲','#ffbc20','#763728');
 // Different wall depths, reveal walls, skirting and vertical expansion joints.
 for(let [a,b,z,base,lit] of [[0,2.14,-.61,0x221821,0x514047],[2.14,4.54,-.97,0x807d81,0xf7f1ea],[4.54,6.47,-1.65,0x88889b,0xfffcf2],[6.47,L,-1.83,0x875843,0xf5c695]]){
  wall(p(a,z),p(b,z),.02,2.2,base,null,0,lit);
  wall(p(a,z),p(a,.029),.02,2.2,mul(base,.63),null,0,mul(lit,.67));
  floorPlate(p,a,b,z,.135,mul(lit,.56));floorPlate(p,a,b,z,2.15,mul(lit,.67));
  bar(a,b,.07,.071,z,.06,mul(base,.74));
  for(let x=a+.115;x<b-.1;x+=.58){
   wall(p(x,z+.009),p(x+.009,z+.009),.08,2.14,mul(base,.86),null,0,mul(lit,.76));
   bar(x-.025,x+.086,2.084,.061,-.48,.11,0x675d5f);
   bar(x-.011,x+.074,2.067,.018,-.47,.087,a?0xfff8e7:0x9c6e4b)
  }
  if(a)bar(a+.055,b-.055,2.044,.04,z+.15,.089,mul(a>6?0xffbb76:0xddefff,1.4))
 }
 wall(p(L,-1.84),p(L,.28),.02,2.15,0x6f534b,null,0,0xcc9c74);
 // Chestnut counter and the recessed lit display cabinets. Tray fronts sit behind the glass.
 for(let [a,b,z,rows,palette] of [
  [.18,2.04,-.28,2,[0x71391b,0xa06a47,0x8f5733,0xa57650]],
  [2.28,3.42,-.55,4,[0x414659,0x9b908d,0xe1c5bf,0xc9b6a6]],
  [5.29,6.34,-1.19,4,[0x909aa7,0xa74946,0xd8c9bf,0xb3b0a3]],
  [6.64,8.28,-.74,2,[0xa84e39,0xce8750,0xb78763,0xd2ae8a]]
 ]){
  let warm=a<2||a>6,wood=warm?0x57352b:0x8f8787;
  bar(a,b,.081,.55,z-.18,.275,wood);
  for(let x=a+.08;x<b;x+=.26)bar(x,x+.01,.092,.52,z+.096,.01,mul(wood,.62));
  for(let j=0;j<rows;j++){
   let y=.62+j*.245;
   bar(a,b,y,.047,z-.21,.396,mul(wood,1.36));
   bar(a+.017,b-.017,y-.016,.016,z+.13,.039,warm?0xe4a566:0xe1e7ec);
   for(let x=a+.041;x<b-.125;x+=.143){
    if(random()<.08)continue;
    let h=random(.083,.183),w=random(.089,.133),front=z+random(.042,.11);
    bar(x,x+w,y+.049,h,front-.13,.13,pick(palette));
    wall(p(x+.014,front+.005),p(x+w-.014,front+.005),y+.078,y+.111,warm?0xd7bb92:0xe9e0ce)
   }
  }
 }
 const feature=extraTile(180,128,(g,w,h)=>{
  fill(g,'#e5e4df',0,0,w,h);
  path(g,[[47,71],[71,24],[147,24],[126,71]],'#837269',1,true);
  path(g,[[72,24],[142,25],[121,46],[62,45]],'#625247',1,true);
  disc(g,128,70,28,'#cbc8bc');disc(g,128,70,24,'#8a7164');
  label(g,'SUMMER COLLECTION',89,106,13,'#21263b',156)
 });
 poster(3.05,4.21,1.188,1.98,-.935,feature,.97);
 poster(4.8,5.81,1.41,2.12,-1.57,banner,1.23);
 poster(7.28,8.28,1.055,1.77,-1.801,special,.98);
 poster(6.65,7.09,1.47,1.81,-.34,direction,1.12);
 for(let t of [6.7,7.04])bar(t,t+.013,1.8,.35,-.352,.019,0x473732);
 bar(3.21,4.22,.079,.753,-.51,.39,0xc8c0ba);
 bar(3.19,4.25,.832,.032,-.54,.45,0xf4eee5);
 bar(3.64,3.69,.86,.23,-.304,.065,0x534953);
 bar(3.48,3.87,.996,.235,-.311,.066,0x393641);
 bar(3.503,3.847,1.012,.193,-.242,.021,0x5e6573);
 for(let t of [.07,.585,2.093,6.451,L-.08])bar(t,t+.071,.062,2.122,.169,.192,0x413a42);
 for(let t of [1.63,2.6,3.6,4.67,5.65,6.61,7.6])bar(t,t+.37,1.076,.025,.293,.012,0xb1adb1);
 streetGlass(p(.04),p(L),.104,2.165,.287);
 // 0290 at 34s: pearl wall, a stepped entry and a closed shop shutter.
 floorPlate(q,0,W,-1.9,.116,0x574e57);floorPlate(q,0,W,-1.9,2.144,0x7b7070);
 wall(q(0,-1.9),q(W,-1.9),.05,2.15,0x493f4a,null,0,0xc3a285);
 wall(q(W,-1.9),q(W,.2),.05,2.15,0x372932);
 wall(q(.024,-.07),q(1.73,-.07),.067,2.16,0x504f59,null,0,0x8a858c);
 for(let x of [.06,.915,1.715,3.616,W-.12])wing(x,x+.062,.056,2.148,.01,.22,0x39343d);
 for(let x of [1.73,3.57])wall(q(x,-1.9),q(x,.13),.065,2.16,0x54443f,null,0,0xe4c7ad);
 for(let i=0;i<5;i++){
  wing(1.75,3.56,.069+i*.136,.137,-.24-i*.293,.294,0x655f5a);
  wing(1.76,3.55,.177+i*.136,.018,.055-i*.293,.026,0xcebe96)
 }
 wing(1.75,3.56,.615,.136,-1.902,.492,0x655f5a);
 panel(q(1.8),q(3.53),.758,2.1,portion(shops[3],.23,.81,.015,.945),.77,-1.83,7);
 for(let x of [1.81,2.61,3.48])wing(x,x+.054,.756,1.35,-1.821,.052,0x4f3e38);
 for(let x of [1.822,3.45]){
  beam(point(q(x,.042),.932),point(q(x,-1.496),1.614),.023,0x7b716a);
  for(let z of [.04,-1.41])pole(...q(x,z),.192-z*.441,.742,.017,0x877773)
 }
 for(let i=0;i<4;i++)wing(1.76,3.55,2.092,.04,-.251-.473*i,.064,0xffe3bd);
 wall(q(3.66,-.037),q(W,-.037),.065,2.153,0x231e26,null,0,0x67545b);
 for(let j=0;j<31;j++)wing(3.66,W-.02,.088+j*.066,.019,-.034,.025,mul(0x493840,.55+j*.021));
 streetGlass(q(0),q(1.732),.103,2.16,.114);
 seed=saved
}
function cornerPavilion(booth){
 const [a,b]=booth,p=basis(a,b),width=dist(a,b);
 const strip=(x,r,y,h,z,w,c)=>band(p(x),p(r),y,h,z,w,c);
 strip(-.08,width+.08,2.317,.05,-1.45,1.62,0x83787c);
 for(let j=0;j<5;j++){
  let x=.16+.789*j;
  strip(x,x+.615,2.279,.042,-.86,.33,0x4c4346);
  strip(x+.047,x+.567,2.268,.013,-.839,.28,0xf0effd);
  strip(x-.063,x-.041,2.297,.021,-1.367,1.41,0x554f55)
 }
 for(let z of [-.09,-1.15]){
  for(let x of [.21,1.72,3.05])pole(...p(x,z),.643,.36,.024,0x635962);
  beam(point(p(.14,z),1.022),point(p(3.08,z),1.022),.033,0x86828a);
  strip(.006,.079,.678,1.612,z,.078,0x847783)
 }
 strip(3.08,4.108,.65,.517,-1.29,1.335,0x433b42);
 strip(3.03,4.143,1.156,.042,-1.327,1.41,0x6b6067);
 for(let j=0;j<7;j++){
  strip(3.136,4.08,.706+j*.062,.032,.045,.054,0x79646e);
  strip(4.105,4.147,.706+j*.062,.032,-1.26,1.29,0x63545a)
 }
 for(let x of [3.075,4.022])strip(x,x+.064,1.18,1.151,-1.26,.066,0x58525d)
}
