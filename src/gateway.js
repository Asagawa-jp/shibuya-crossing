// Observations from 0287, 0288 and 0289. Give each occupied floor actual bays and ceiling tubes.
function eastLights(){
 let hold=seed;seed=609297;
 function bay(a,b,y,h,count,level,warm=false,z=.34){
  const p=basis(a,b),L=dist(a,b),w=L/count,lit=warm?[0xffce8c,0xf5c198,0xffeed4,0xbc8087]:[0xe5eafa,0xf0f5e6,0x9ebde3,0xfff2cd];
  band(a,b,y-.09,.09,z-.024,.15,0x343440);
  for(let i=0;i<count;i++){
   const k=i*w,room=level*random(.46,1.07)*(y>=23?.44:y>15?.66:1),c=pick(lit),on=random()>.14;
   wall(p(k,z),p(k+w,z),y,y+h,mul(c,room*(on?.237:.058)),null,0,mul(c,room*(on?.48:.105)));
   if(on){
    for(let j=0;j<3;j++){
     let t=k+w*(.055+j*.305),q=random(.64,1.42);
     wall(p(t,z+.022),p(t+w*.235,z+.022),y+.717*h,y+.857*h,mul(c,level*q));
     if(j===1||random()<.28)wall(p(t,z+.023),p(t+.212*w,z+.023),y+.466*h,y+.523*h,mul(0xfff9e3,level*.72))
    }
    if(random()<.8){
     let a=k+w*random(.05,.52),b=a+w*random(.14,.39);
     wall(p(a,z+.035),p(b,z+.035),y,y+h*random(.19,.51),mul(0x262438,level*.74));
    }
   }
   wall(p(k,z+.053),p(k+w*.061,z+.053),y,y+h,0x16151e);
   if(i%3===0)band(p(k),p(k+w*.046),y,h,z+.022,.103,0x242631);
  }
  band(a,b,y+h*.31,.038,z+.05,.05,0x222432)
 }
 // Station entrance and a line of small construction lights underneath the hoarding.
 const m=basis(station[0],station[1]);
 for(let [i,j,f] of [[.28,3.61,.868],[4.09,6.9,.36],[14.3,18.3,.66],[22.6,25.8,.51]]){
  panel(m(i),m(j),.12,2.44,shops[1],f,.395,7);
  band(m(i),m(j),2.432,.079,.3,.48,0x28212a);
  for(let t=i+.06;t<j;t+=.92){
   band(m(t),m(t+.045),0,2.49,.402,.038,0x403b41);
   band(m(t),m(min(t+.752,j)),2.338,.059,.47,.145,mul(0xfff6db,f))
  }
 }
 for(let i=0;i<17;i++)band(m(i*1.8+.21),m(i*1.8+1.3),5.51,.036,.294,.074,i%4?0x211a21:0x31262a);
 // Recessed hall at street level and a warm second-floor shop facing the crosswalk.
 const q=basis(A,B),L=dist(A,B);
 for(let [i,j,k] of [[L-5.29,L-2.67,1.56],[L-2.6,L-.25,.93],[10.1,16.4,.54],[16.8,20.55,.43]]){
  band(q(i),q(j),.05,6.94,.39,.49,0x242029);
  panel(q(i),q(j),.15,3.04,shops[1],k,.935,7);
  bay(q(i),q(j),3.17,3.51,3,k,false,.937);
  for(let t=i;t<j;t+=1.27)band(q(t),q(t+.056),.1,6.77,.94,.13,0x2b2832);
  band(q(i),q(j),6.82,.102,.84,.39,0x302a36)
 }
 for(let a of [20.43,22.67,24.85]){
  let [x,d]=q(a,1.75);
  band(q(a-.36),q(a+.36),6.08,.086,1.43,.33,0xffe1ae);flare(x,6.07,d,.91,0xffaf6e,.3)
 }
 // Glazed portal beside the trees, warm display case, parallel ceiling lights.
 for(let t of [20.4,24.98,28.97]){
  panel(q(t),q(t+3.63),.23,2.93,shops[t<23?3:1],t<23?1.12:.52,1.75,7);
  for(let k=0;k<4;k++)band(q(t+.081+k*.873),q(t+.13+k*.873),.09,2.91,1.754,.075,0x151621);
  for(let k=0;k<6;k++)band(q(t+.13+k*.57),q(t+.326+k*.57),2.49,.07,1.87,.12,0xffdc90)
 }
 for(let k=0;k<5;k++)band(q(19.86),q(22.33),6.23+k*.25,.052,1.705,.069,0xe9eff8);
 wall(q(25.4,1.51),q(28.35,1.51),3.46,5.94,0x7d5442,null,0,0x553629);
 for(let k=0;k<5;k++)band(q(25.41+k*.56),q(25.77+k*.56),5.84,.057,1.64,.154,0xffddb6);
 // DJI 0289 at 25s. Keep the original nine 50x138 atlas cells: six for the
 // rooftop blades beside the tracks and three for the station fascia below.
 const blade=(title,paint)=>{
  const t=tile(50,138,paint);
  lettering.set(t,{txt:title,vertical:true});return t
 };
 function spine(x,d,y,w,rows){
  const height=rows.reduce((sum,row)=>sum+row[0],0);
  box(x,y-.07,d+.16,w+.105,height+.14,.38,0x1a1620);
  for(let [h,texture,power] of rows){
   panel([x-w*.5,d],[x+w*.5,d],y,y+h-.05,texture,power,.105);
   y+=h;
   box(x,y-.052,d-.109,w+.086,.046,.085,0x585464)
  }
 }
 const cream='#fff4e8',navy='#181452';
 spine(-1.72,72.52,5.77,.654,[
  [1.21,blade('3F',g=>{
   fill(g,'#a99da1',0,0,50,138);fill(g,'#cfc0b9',2,3,46,57);
   label(g,'3F',25,31,36,'#24212c',43,'Arial');
   path(g,[[18,93],[32,93],[25,105]],'#564345',1,true)
  }),.62],
  [1.84,blade('BAR カラオケ 4F',g=>{
   fill(g,'#0d0d18',0,0,50,138);
   [...'カラオケ'].forEach((ch,i)=>label(g,ch,14,18+i*23,22,cream,22,japanese));
   [...'BAR'].forEach((ch,i)=>label(g,ch,37,31+i*21,18,cream,16,'Arial'));
   label(g,'4F',25,119,24,cream,38)
  }),1.18],
  [1.86,blade('5F',g=>{
   fill(g,'#1b3938',0,0,50,138);fill(g,'#efe6c3',1,1,48,86);
   disc(g,25,42,18,'#816944');disc(g,25,42,16,'#f6e8b6');
   label(g,'5F',25,111,27,cream,45)
  }),1.05]
 ]);
 // Glazed upper bar, a canopy sign and the three narrow lights
 // visible at the right edge of the tower behind the trees in 0287.
 for(let i=0;i<5;i++){
  const x=-3.11+.275*i;
  wall([x,73.44],[x+.239,73.44],9.93,12.84,0x42577d,null,0,0xbbd7f1);
  wall([x,73.41],[x+.231,73.41],10.31,10.53,0xb4cdec);
  wall([x,73.41],[x+.231,73.41],11.27,11.34,0xb0ccfd)
 }
 const fascia=ledger('DARTS & BAR   3F',284,128,(g,w,h)=>{
  fill(g,'#172436',0,0,w,h);glow(g,130,62,162,'#6892c5cc');
  label(g,'DARTS & BAR',119,41,32,'#cffbff',210,'Arial',650);
  label(g,'3F',250,45,38,'#fff9d2',52,'Arial',600);
  for(let i=0;i<7;i++)fill(g,'#92deef',i*41,101,33,5)
 });
 panel([-3.45,73.59],[-1.53,73.59],11.31,12.28,fascia,1.99,1.33);
 for(let i=0;i<3;i++){
  let x=-1.335+.216*i;
  wall([x,72.37],[x+.16,72.37],10.32,13.94,i===1?0xfff5ce:0xb4c4df);
  wall([x,72.36],[x+.16,72.36],12.21,12.27,0x1c2438);
 }
 for(let i=0;i<3;i++){
  const y=7.84+.45*i;
  wall([-3.16,73.27],[-2.13,73.27],y,y+.192,0x98c7ec);
  wall([-1.20,72.33],[-.79,72.33],y,y+.24,0xffe290)
 }
 for(let i=0;i<2;i++){
  let u=-1.46+i*.429;
  wall([u,72.26],[u+.144,72.26],8.94,10.89,i?0xe3f3ff:0xb9d9ff);
  wall([u,72.25],[u+.144,72.25],9.91,9.99,0x212739)
 }
 for(let y of [7.09,7.46])wall([-2.97,73.39],[-1.89,73.39],y,y+.072,0xbfe4ff);
 // Latin letters run as one word down the narrow case, Japanese upright below.
 spine(-.31,72.48,8.58,.797,[
  [3.38,blade('みずほ銀行',g=>{
   fill(g,navy,0,0,50,138);
   [...'みずほ銀行'].forEach((c,i)=>label(g,c,25,16+26*i,25,'#f6f6ff',35,japanese,650))
  }),.82],
  [3.03,blade('MIZUHO',g=>{
   fill(g,navy,0,0,50,138);g.translate(25,69);g.rotate(PI/2);
   label(g,'MIZUHO',0,1,28,'#fffafe',125,'Arial',750)
  }),.96]
 ]);
 // Tie both cases back to the corner of the tower.
 for(let y of [5.94,8.85,10.53])box(-1.72,y,73.38,.13,.101,1.35,0x41363c);
 for(let y of [8.83,11.79,14.68])box(-.69,y,73.36,.75,.084,1.43,0x383845);
 spine(16.08,82.53,7.4,1.19,[
  [3.48,blade('楽待 不動産投資',g=>{
   fill(g,'#eedadb',0,0,50,138);fill(g,'#ffefeb',0,0,50,95);
   label(g,'ラクマチ',25,18,10,'#573e4a',44,japanese);
   label(g,'楽待',25,43,23,'#372838',48,japanese);
   label(g,'不動産投資',25,67,10,'#542943',48,japanese);
   fill(g,'#7e4452',0,77,50,2);fill(g,'#e8aaaa',0,100,50,2)
  }),.822]
 ]);
 for(let y of [7.56,11.79])box(15.68,y,84.39,.15,.102,3.42,0x493640);
 // DJI 0289 at 38s. One 264x46 sign split over the three remaining cells.
 // Redraw a margin outside each crop for bilinear filtering at the seams.
 const header='JR 渋谷駅 Shibuya Sta. 入口専用 出口専用';
 function entrance(g){
  fill(g,'#ebe8ee',-4,-4,272,54);
  fill(g,'#226040',0,0,37,24);
  label(g,'JR',19,13,18,'#fff',28,'Arial',700);
  label(g,'渋谷駅',63,13,16,'#131527',48,japanese,800);
  label(g,'Shibuya',105,9,8,'#212332',36,'Arial');
  label(g,'Sta.',105,17,8,'#212332',35,'Arial');
  fill(g,'#9d102c',0,24,124,22);
  label(g,'入口専用',48,36,15,'#fff5f5',74,japanese);
  label(g,'Entrance',99,32,7,'#fff5f5',40,'Arial');
  label(g,'Only',99,39,7,'#fff5f5',40,'Arial');
  fill(g,'#272835',124,0,34,23);
  path(g,[[129,9],[142,9],[142,6],[152,12],[142,18],[142,15],[129,15]],cream,0,true);
  path(g,[[135,33],[141,27],[147,33]],'#222431',2.6);fill(g,'#222431',139.5,27,3,16);
  fill(g,'#97909e',158,0,1,46);
  for(let x of [172,251]){
   disc(g,x,23,10,'#ad102d');fill(g,'#fff4ef',x-8,21,16,4)
  }
  label(g,'出口専用',211,20,14,'#991433',56,japanese);
  label(g,'Exit Only',211,33,8,'#991433',50,'Arial')
 }
 band(m(4.012),m(7.068),2.055,.582,.391,.263,0x302934);
 for(let col=0;col<3;col++){
  const t=tile(50,138,g=>{
   for(let row=0;row<2;row++){
    g.save();g.translate(0,11+69*row);g.beginPath();g.rect(0,-4,50,54);g.clip();
    g.translate(3-44*(col+3*row),0);entrance(g);g.restore()
   }
  });
  for(let row=0;row<2;row++){
   const y=11+69*row,u=4.04+.5*(col+3*row),uv=portion(t,3/50,47/50,1-(y+46)/138,1-y/138);
   lettering.set(uv,{txt:header});
   panel(m(u),m(u+.5),2.085,2.608,uv,.296,.663)
  }
 }
 for(let j=0;j<3;j++){
  const t=4.15+j*.966;
  band(m(t),m(t+.776),2.023,.031,.457,.179,0xfff4df)
 }
 // Two illuminated stories in the construction frame. Behind glass use warm offices and a cool lobby.
 bay([23.55,79.46],[36.81,79.46],16.28,1.91,11,1.22,false,.204);
 bay([24.1,79.33],[34.3,79.33],20.67,1.12,9,.74,true,.19);
 for(let i=0;i<15;i++)box(22.33+i*1.07,15.63,78.98,.069,3.35,.122,0x211e29);
 for(let i=0;i<4;i++)box(29.35,15.48+i*.145,79,15.35,.068,.131,0x34323f);
 for(let y of [27.77,29.35])for(let i=0;i<8;i++)box(24+i*.76,y,81.15,.32,.071,.10,0x777783);
 // Facing side of the glass tower: only the occupied floors get full fluorescent strips.
 const highCorner=[44.5,51.17],p=basis(highCorner,glassC);
 for(let i=0;i<6;i++){
  let u=lerp(glassB,highCorner,i/6),v=lerp(glassB,highCorner,(i+1)/6);
  wall(u,v,30.31,95,0x080911);
  for(let y of [31.47,32.92,35.3,36.72,38.1])band(u,v,y,.051,.063,.103,0x262732);
  for(let k=0;k<3;k++)band(lerp(u,v,k/3),lerp(u,v,k/3+.05),30.32,9,.096,.089,0x1a1a24);
  for(let y of [39.1,43.13,47.21,51.28,55.3])bay(u,v,y,1.37,1,.896,false,.18);
 }

 for(let [i,y] of [24.6,28,35.3,39.1,43.13,47.21,51.28,55.3,62.6,72.2,83].entries()){
  let level=i>=4&&i<=6?1.08:.36;
  bay(p(.31),p(25.53),y,1.51,23,level,i<2,.331);
  for(let j=0;j<14;j++){
   let t=.67+j*1.33;if(random()<.31)continue;
   wall(p(t,.475),p(t+random(.26,1.1),.475),y+1.24,y+1.45,mul(0xf5ffec,level*random(.61,1.39)))
  }
 }
 // Recessed white-blue strip lights. The staggered breaks belong to the
 // outer edge of the actual facade, independent of camera yaw and tilt.
 for(let [t,r,rows] of [
   [-1.53,.051,[[50.24,51.94],[54.46,58.04]]],
   [.32,.059,[[40.95,44.39],[46.14,49.68],[54.91,56.56]]],
   [1.44,.059,[[37.91,39.72],[39.91,41.4],[43.26,46.73],[50.23,53.67]]],
   [3.53,.025,[[39.97,43.83],[45.23,48.49],[50.38,53.79],[55.94,57.24]]]
 ]){
  let a=p(t,t<0?.552:.716);
  for(let [y,b] of rows){
   let tint=t>3?0xc4b8da:0xffd7ff;
   beam(point(a,y),point(a,b),r,tint);
   wall([a[0]-r,a[1]-.046],[a[0]+r,a[1]-.046],y,b,t>3?0xb9accd:[1.21,.99,1.34]);
  }
 }
 for(let i=0;i<26;i++)band(p(i),p(i+.072),20.3,71,.44,.088,0x11111c);
 // Office pin lights above the curved mall. Thin blue framing, mostly unoccupied.
 let edge=basis(sideA,sideB);for(let j=0;j<5;j++){
  let y=27.3+j*1.42;
  for(let i=0;i<28;i++)if(random()>.52)wall(edge(.2+i*.267,.18),edge(.34+i*.267,.18),y,y+.061,pick([0x635565,0x464762,0x6e7c7c,0xa3adba]));
 }
 for(let j=0;j<16;j++)band(arc[j],arc[j+1],26.87,.064,.11,.134,j%2?0x433a83:0x514794);
 seed=hold
}
