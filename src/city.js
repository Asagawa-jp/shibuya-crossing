let glass=[],shops=[],names=[],signStack=[];
// Baselines follow the facade tangent. Lettering is composed at its native aspect inside the fascia.
function panel(a,b,y,h,tex,lum=1,z=.055,mode=1){
 const L=dist(a,b),p=basis(a,b),meta=lettering.get(tex),H=h-y;
 if(!meta?.ratio){wall(p(0,z),p(L,z),y,h,[lum,lum,lum],tex,mode);return}
 let w=min(L,H*meta.ratio),ht=w/meta.ratio,margin=(L-w)*.5,rise=(H-ht)*.5;
 const cut=(s,t,v,u,mat)=>{if(t>s+.0001&&u>v+.0001)wall(p(s,z),p(t,z),v,u,[lum,lum,lum],mat,mode)};
 const pad=portion(tex,.002,.012,.035,.06);
 cut(0,margin,y,h,pad);cut(L-margin,L,y,h,pad);
 cut(margin,L-margin,y,y+rise,pad);cut(margin,L-margin,h-rise,h,pad);
 cut(margin,L-margin,y+rise,h-rise,tex)
}
// Short-throw asymmetric downlights. Lamp coordinates and the shader share one wall basis.
function litPanel(a,b,lo,hi,tex,level,z,count=1,arm=.322,principal=false){
 let L=dist(a,b),p=basis(a,b),span=L/count,H=hi+(principal?.065:.055),half=min(.289,span*.26);
 const origin=p(span*.5,z+arm);
 fixture={u:(b[0]-a[0])/L,w:(b[1]-a[1])/L,x:origin[0],z:origin[1],y:H,spacing:span,arm};
 if(principal){mainLamp.set(origin[0],H,origin[1]);hoodAxis.set(fixture.u,fixture.w)}
 if(isTest)litFaces.push({origin,H,arm,count,span,lo,hi});
 panel(a,b,lo,hi,tex,level,z);
 fixture=null;
 for(let i=0;i<count;i++){
  let t=span*(i+.5);
  for(let d of [-1,1]){
   let x=t+d*half*.69;
   beam(point(p(x,z-.09),H+.065),point(p(x,z+arm),H+.079),.027,0x554c56);
   beam(point(p(x,z-.04),H-.07),point(p(x,z+arm*.57),H+.076),.015,0x37303a)
  }
  band(p(t-half-.038),p(t+half+.038),H+.016,.093,z+arm-.105,.192,0x433a41);
  band(p(t-half-.019),p(t+half+.019),H+.006,.034,z+arm-.102,.18,0x7e7472);
  band(p(t-half),p(t+half),H,.018,z+arm-.095,.124,0xffeccd);
  slab([p(t-half,z+arm-.1),p(t+half,z+arm-.1),p(t+half,z+arm+.027),p(t-half,z+arm+.027)],H-.002,0xfff4da);
  if(principal){
   let [x,d]=p(t,z+arm-.028);let glow=flare(x,H-.027,d,.94,0xffcfbc,.28);if(isTest)window.lampGlow=glow
  }
 }
}
function shop(a,b,y=0,h=3.2,lum=.68,count=0){
 let L=dist(a,b),n=count||max(1,Math.round(L/6.4)),p=basis(a,b);
 for(let i=0;i<n;i++){
  let t=i*L/n,r=(i+1)*L/n,u=p(t,.09),v=p(r,.09);
  const image=pick(shops),light=lum*random(.54,1.22);
  if(a!==low[1]&&a!==low[2])panel(u,v,y+.1,y+h*.82,image,light,.055,7);
  band(u,v,y+h*.81,h*.21,0,.23,0x14131e);
  let name=pick(names),power=lum*random(.58,1.4),width=min(r-t-.37,h*.78);
  if(a!==low[1]&&a!==low[2]&&a!==low[0]&&a!==station[0]&&a!==A&&width>.28){
   let left=p((t+r-width)*.5),right=p((t+r+width)*.5);
   if((y===0&&((i+floor(abs(a[0])))%3!==0||a===low[2]))&&width>1.12)
    litPanel(left,right,y+h*.838,y+h*1.002,name,power*.906,.34,2,.28);
   else panel(left,right,y+h*.838,y+h*1.002,name,power,.34)
  }
  box(...[u[0],y,u[1]],.21,h,.27,0x222027)
 }
}
function mall(){
 panel(A,B,7.82,25,ads.marble,.78,.04);let L=dist(A,B),p=basis(A,B),m=(t,z=0)=>p(L-t,z),strip=(t,z)=>m(t-.69,z);
 for(let y of [11.1,14.46,17.88,21.42]){
  for(let [s,t] of [[0,3.3],[7.85,43]])panel(m(t,.11),m(s,.11),y,y+.91,pick(glass),.46,0);
  for(let j=0;j<15;j++)wall(arc[j],arc[j+1],y,y+.91,0x0a0b11)
 }
 band(A,B,7.66,.23,.04,.26,0x18141a);
 panel(strip(7.6,.15),strip(4.80,.15),10.45,24.95,ads.strip,1.16,0);
 for(let i of [4.79,6.2,7.64]){let [x,d]=strip(i,.24);pole(x,d,10.09,15.7,.086,0x483f43)}
 for(let i of [5.39,6.77]){let [x,d]=strip(i,.44);box(x,25.15,d,.62,.19,.42,0xcdedff)}
 for(let i=0;i<19;i++){
  let a=strip(4.79+i*.151,.256);
  for(let y of [11.41,15.54,19.72,22.53,24.11])box(a[0],y,a[1],.093,.031,.052,0x3a3642)
 }
 for(let y of [10.1,11.65,14.76,16.5,18.54,20.77,22.77,24.57])band(strip(7.7,.24),strip(4.75,.24),y,.045,.01,.13,0x524b50)
 for(let j=0;j<24;j++){
  let v=j/24;
  for(let r of [2,13]){
   let a=lerp([-19,43.67],arc[r],1.065);
   box(a[0],9.1+v*12.35,a[1],.041,.118,.043,0x958383)
  }
 }
 panel(m(8.39,.4),m(3.31,.4),8,9.49,marquee('MAGNET'),1.61,0);
 let sub=type('SHIBUYA109','#24161b','#ffb36c',210,48,'Arial');
 panel(m(6.93,.41),m(4.77,.41),7.61,7.96,sub,1.28,0);
 panel(m(6.16,.44),m(5.54,.44),7.97,8.19,extraType('by','#22131a','#ffbc83',96,40,'Georgia'),1.1,0);
 for(let j=0;j<16;j++){
  let a=arc[j],b=arc[j+1];
  for(let [y,t] of [[7.8,11.1],[12,14.46],[15.37,17.88],[18.79,21.42],[22.33,25]])panel(a,b,y,t,portion(ads.marble,.91+j*.005,.915+j*.005,(y-7.8)/17.2,(t-7.8)/17.2),.97-j*.024,.036);
  if(j>=3&&j<14){let u=lerp([-19,43.67],a,1.049),v=lerp([-19,43.67],b,1.049);wall(u,v,8.94,21.11,0xc3bed4,portion(ads.magnet,(j-3)/11,(j-2)/11));
   for(let y of [8.86,21.115])band(u,v,y,.097,.02,.063,j<10?0xc3bdc3:0x93888a);
   if(j===3||j===13){
    let e=lerp(u,v,j===3?.001:.999),f=lerp(u,v,j===3?.16:.84);
    beam(point(e,8.96),point(e,21.16),.035,0x99929d);
    for(let q=0;q<42;q++)beam(point(e,9+q*.29),point(f,9.18+q*.29),.013,0xdcd1ce)
   }
  }
  for(let y of [8.79,21.14,25.6,26.81])band(a,b,y,.065,.06,.18,y>26?0x633080:0x665966);
  pole(...[a[0],a[1]],25,1.8,.045,0x46404c,4)
 }
 for(let i=0;i<43;i+=2.55){let a=p(i,.16),b=p(i+2.55,.16);beam(point(a,25),point(b,26.4),.046,0x25232a);beam(point(a,26.4),point(b,25),.046,0x25232a);beam(point(a,26.4),point(b,26.4),.06,0x27242b)}
 for(let i=17;i<main.length;i++){let a=main[i],b=main[(i+1)%main.length];panel(a,b,3.3,24.8,glass[1],.52);shop(a,b,0,3.3,.49)}
 shop(A,B,0,3.38,.46);shop(A,B,3.4,4.25,.29);
 for(let i=0;i<5;i++){let a=low[i],b=low[i+1];shop(a,b,0,2.66,.63);panel(a,b,3,7.8,glass[1],.31);band(a,b,2.72,.38,.04,.68,0x242334);band(a,b,7.9,.39,.02,.49,0x161521)}
 let q=basis(low[1],low[2]);
 band(q(2.06),q(8.34),3.14,4.075,.19,.08,0x26304b);
 panel(q(2.635),q(7.435),3.906,6.648,ads.bulletin,.956,.31,2);
 for(let i=0;i<2;i++)band(q(2.13),q(8.37),3.17+i*4.054,.069,.27,.113,0x12121a);
 for(let i=0;i<3;i++)band(q(2.84+i*1.35),q(3.99+i*1.35),2.37,.041,.14,.26,0x4a4854);
 // The recessed screen has a lip and a narrow black gasket around its metal housing.
 for(let y of [3.858,6.65])band(q(2.584),q(7.486),y,.044,.273,.065,0x0f1424);
 for(let i of [2.585,7.436])band(q(i),q(i+.049),3.87,2.82,.27,.069,0x141729);
 for(let i of [2.25,8.01])for(let h of [6.69,6.83,6.97])band(q(i),q(i+.086),h,.042,.272,.022,0x0f1320);

 for(let i=0;i<10;i++){let x=q(2.13+i*.61,.41);box(x[0],2.61,x[1],.019,.433,.011,0x33303b)}
 const starts=type('STARTS','#142849','#69d6fc',368,80,'Arial');
 panel(q(4.09),q(5.98),6.72,7.164,starts,1.36,.32);
 panel(q(4.09),q(5.98),3.28,3.83,extraType('STARTS','#313451','#89849d',368,80,'Arial'),.71,.32);
 band(q(.64),q(1.94),3.17,3.99,.09,.24,0x352934);
 litPanel(q(.74),q(1.89),3.32,7.092,chestnuts(),.977,.356,1,.462,true);
 for(let r of [.691,1.89])band(q(r),q(r+.048),3.25,3.856,.33,.056,0x433843);
 band(q(.59),q(1.94),2.24,.558,.33,.14,0x30232e);
 litPanel(q(.633),q(1.91),2.28,2.76,type('天津甘栗','#231620','#ac827a',232,86,japanese),.53,.48,1,.24);
 for(let t of [.585,2.013])band(q(t),q(t+.045),3.15,4.11,.35,.04,0x433743);
 shoppingHall(q);
 // A recessed row of doors below the civic screen, lit from the soffit.
 for(let i=0;i<7;i++){
  let a=1.54+i*.985;
  band(q(a-.032),q(a+.032),.076,2.292,.238,.114,0x272535);
  band(q(a+.023),q(a+.032),.1,2.23,.35,.013,0x817880);
  if(i<6){
   band(q(a+.016),q(a+.96),.078,.11,.22,.163,0x231f2a);
   band(q(a+.016),q(a+.96),2.24,.119,.22,.163,0x302b34);
   band(q(a+.22),q(a+.75),2.219,.03,.38,.11,i===1||i===5?0x77767e:0xe2d9c6)
  }
 }
 for(let t of [4.37,4.59]){
  beam(point(q(t,.389),.78),point(q(t,.389),1.34),.026,0x949094)
 }
 let cafeFront=type('COFFEE','#15171d','#ffefd5',356,143,'Arial');
 litPanel(lerp(low[2],low[3],.34),lerp(low[2],low[3],.61),4.89,5.48,cafeFront,1.16,.16,2,.35);
 panel(lerp(low[2],low[3],.39),lerp(low[2],low[3],.55),5.62,6.14,extraType('珈琲','#17161c','#fdeddb',144,80),1.14,.16);
 panel(lerp(low[2],low[3],.66),lerp(low[2],low[3],.98),4.87,5.47,extraType('星乃珈琲','#1f1919','#fff1cf',328,95,'serif'),.88,.17);
 let pointSign=basis(low[2],low[3]);let support=pointSign(4.41,.73);
 pole(support[0],support[1],0,7,.041,0x282935);
 for(let k=0;k<2;k++)panel(pointSign(4.03+k*.4),pointSign(4.39+k*.4),5.61,7.06,extraType(['渋谷駅前','スクランブル式'][k],'#d9e0ed','#192951',68,292),.65,.79);
 panel(pointSign(3.61),pointSign(5.83),2.37,2.72,extraType('GINZA  Cozy Corner','#7f1530','#f1d6cd',434,68,'Georgia'),.67,.364);
 for(let j=0;j<9;j++){let [x,d]=lerp(low[2],low[3],j/9);box(x+.2,5.74+sin(j)*.2,d-.21,.098,.091,.088,0xffc581)}
 // rear slab to the right of the rounded shop
 panel(sideBlock[0],sideA,8.1,33.8,glass[1],.42);
 for(let y=8;y<34;y+=1.65)band(sideBlock[0],sideA,y,.045,.02,.04,0x262430)
 let a=sideA,b=sideB,s=basis(a,b);panel(a,b,0,33.7,glass[2],.27);
 band(s(2),s(18.4),8.3,19,.08,.29,0x090a12);
 ledProgramme(s(8.46),s(15.98),16.3,21.36,.51);
 panel(s(9.22),s(15),15.3,16.13,type('MAGNET by SHIBUYA109','#ddeafa','#29378a'),1.25,.54);
 panel(s(10.00),s(15.40),24.15,26.27,marquee('MAGNET'),1.48,.48);
 for(let j=0;j<3;j++)beam(point(s(12.94,.5),25.87),point(s(11.91+j*1.2,.5),27.19-.1*j),.059,0xffcea2);
 panel(s(11.5),s(14.9),23.34,23.8,sub,1.25,.49);
 panel(s(3),s(18),7.9,10.8,ads.sky,.78,.46);
 for(let j=0;j<8;j++)band(s(2+j*1.82),s(2.08+j*1.82),8,2.5,.48,.05,ink);
 let v=s(18.52,.55);pole(v[0],v[1],0,38,.14,0x34303c);
 for(let [y,h,a1,b1,txt,tint,fg] of [[31.9,37,15.9,20,'アコム','#a20e39','#ffefeb'],[27,31.6,15.9,20,'レイク','#6cc439','#fffddd'],[22.7,26.9,16,21,'アイフル','#bed6ff','#b21442'],[11,14,17,19.7,'レイク','#5ed856','#fffbe9']]) panel(s(a1),s(b1),y,h,type(txt.replaceAll(' ',''),tint,fg,152,170),1.07,.7)
}
function stationDistrict(){
 let a=[-9.95,74],b=[-.58,74];panel(a,b,0,32.64,glass[0],.52);
 let topA=[-7.07,73.91],topB=[-.037,72.94];
 band(topA,topB,22.42,9.93,-1.1,1.14,0x191e29);
 panel(topA,topB,22.72,32.15,ads.mint,1.12,.09,4);
 panel([-7.3,74],[-2.9,74],10,21.58,ads.tea,1.04,.41,4);
 const fins=[
  ['プロミス','#fcdc38','#1f2c83',4.21],['アコム','#af1342','#ffefec',2.72],
  ['イースト駅前クリニック','#183776','#fcfbff',3.77],['EAST','#f0f8f7','#2b488e',1.14],
  ['レイク','#6cd046','#fffceb',3.81],['8F','#ffeff5','#1b3270',1.22],
  ['アイフル','#faf6ed','#b01645',2.81],['栄来ビル','#faf7f1','#4a4946',2.8]
 ];
 let bottom=6.88;
 for(let [j,[text,bg,fg,h]] of fins.entries()){
  const tag=tile(64,192,(g,w,H)=>{
   fill(g,bg,0,0,w,H);
   if(text==='8F'||text==='EAST')label(g,text,32,99,78,fg,59,'Arial',700);
   else{
    let list=[...text],dv=174/list.length;
    list.forEach((ch,n)=>label(g,ch,32,9+dv*(n+.5),.93*dv,fg,59,japanese,700));
   }
  });
  lettering.set(tag,{txt:text,vertical:!['8F','EAST'].includes(text)});
  panel([-8.43,73.7],[-7.45,73.7],bottom,bottom+h-.064,tag,.94,.4);
  bottom+=h
 }
 for(let j=0;j<12;j++)band([-7.4,74],b,.5+j*1.79,.092,.07,.11,0x38384a);
 a=[8.25,89];b=[14.4,85];
 for(let j=0;j<8;j++){band(a,b,2.5*j,1.58,0,.2,0x211c22);panel(a,b,j*2.5+1.61,j*2.5+2.5,glass[2],.34)}
 const tosei=tile(385,205,(g,w,h)=>{
  fill(g,'#45ccbe',0,0,w,h);glow(g,191,108,200,'#e4ffe5');
  label(g,'都市に、心を。',192,48,19,'#27625d',156,japanese,500);
  label(g,'T O S E I',192,101,52,'#184748',238,'Arial',600);
  label(g,'トーセイ株式会社',192,155,23,'#205557',199,japanese,600)
 });
 lettering.set(tosei,{txt:'都市に、心を。 TOSEI トーセイ株式会社'});
 panel([7.51,89],[13.64,85],19.18,23.18,tosei,1.22,.36);
 panel([7.51,89],[13.64,85],17.72,18.24,extraType('エステ ダンディハウス    11F','#17151b','#ede6e3',348,48),.86,.27);
 beam([10.3,23,86],[12.3,25,86],.042,0x62656c);
 // A deep track deck and portal with a clear roadway
 for(let z of [66.42,71.58]){
  for(let j=0;j<5;j++)box(3,4.08+.32*j,z,43,.038,.065,0x151727);
  let s=type('JR　 渋　 谷　 駅','#333347','#101225',600,81);
  panel(z<69?[1,66.3]:[9,71.7],z<69?[9,66.3]:[1,71.7],4.38,5.45,s,.93);
  for(let x=-17;x<21;x+=2.1)box(x,4.06,z,.041,1.48,.056,0x404050)
 }
 for(let i=0;i<7;i++)box(3,3.84,66.6+i*.78,43,.25,.23,0x14151b);
 for(let x=-3;x<14;x+=4.4){box(x,3.77,68,.95,.06,.34,0xb9c5e8);box(x,3.77,70.7,.95,.06,.34,0xf1d4bc)}
 // recessed tower, smaller light floors, crane
 panel([29,110],[54,110],29,86.7,glass[2],.17);
 beam([33.7,82.9,109.8],[47.85,81.3,109.8],.04,0xa7a598);
 box(28.8,24,108,4.3,60,5,0x111117);
 panel([20.2,82],[47,82],0,36.43,glass[1],.25);
 band([20,82],[47,82],35.75,.83,0,.72,0x14151b);
 for(let i=0;i<2;i++){
  let y=12.1+i*4.78;band([20.6,82],[42,82],y,3.87,.45,1.7,0x0c0e16);
  panel([23,82],[40,82],y+.57,y+3.3,portion(glass[0],.1,.95,.732,.822),i?1.38:2.6,2.22);
  band([21,82],[42,82],y+3.67,.36,.3,2.3,0x34313c)
 }
 for(let x=20.5;x<43;x+=.52)box(x,20.7,81.58,.1,14.75,.32,0x18181c)
 for(let x of [20.4,42.7])box(x,17.2,81,1.22,19.2,2.6,0x191923)
 let c=[25,33.7,78],f=[24,8.2,41],off=(a,h)=>[a[0]+h,a[1]+h*.5,a[2]];
 for(let i=0;i<25;i++){
  let u=lerp(c,f,i/25),v=lerp(c,f,(i+1)/25);
  for(let j of [-.56,.56])beam(off(u,j),off(v,j),.048,i<7?0x511529:0x463c54);
  beam(off(u,i%2?.56:-.56),off(v,i%2?-.56:.56),.049,0x4b4054)
 }
 panel([23.05,79.14],[27.86,79.14],18.45,19.1,extraType('Shibuya Hikarie','#13151a','#fffbf4',394,60,'Arial'),.98,.15);
 // Right tower curtain wall
 for(let j=0;j<tower.length;j++){
  let a=tower[j],b=tower[(j+1)%tower.length];
  for(let k=0;k<3;k++)panel(a,b,k*39,min(k*39+39,110),glass[(k+j)%3],j===0?.41:.22,.055,(k>0&&j>1)||k>1?10:1);
  for(let k=0;k<41;k++)band(a,b,k*2.7,.16,.064,.14,0x060609)
 }
 ledProgramme(glassA,glassB,8.57,18.66,.37,true);
 panel(glassA,lerp(glassA,glassB,.5),31.94,33.04,type('SHIBUYA SCRAMBLE SQUARE','#080915','#dae4ff',434,80,'Arial'),.9,.42);
 let p=basis(glassA,glassB);
 for(let k=0;k<9;k++){
  let y=24.15+3.26*k;
  if(k===1||k===3||k===5||k===8)continue;
  for(let i=0;i<49;i++){
    let t=.238*i,v=p(t,.37),u=p(t+.149,.37);
    if((k*37+i*71)%13<5)continue;
    wall(v,u,y+.08*sin(i),y+.128+.08*sin(i),[0xa1a7af,0x535357,0x92909b,0xb1a992][i%4])
  }
 }
 for(let i=0;i<=22;i++){let [x,d]=p(i*.53,.42);box(x,8.76,d,.058,18.3,.079,0x111322)}
 for(let i=0;i<4;i++)band(glassA,glassB,9+2.55*i,.096,.43,.04,0x13111d);
 for(let j=0;j<24;j++){
  let [x,d]=lerp(glassB,glassC,j/24);beam([x-4.6,7,d-.98],[x,22,d-.92],.13,0x17161b);
  beam([x,22,d-.92],[x,32,d-.7],.09,0x15161a)
 }
 for(let k=0;k<19;k++)box(43.5,33+k*3.36,51.22,.084,2.34,.1,0xe0deff);
 for(let i=0;i<96;i++){
  let y=30.67+floor(i/16)*4.44+(i%4===0?.12:0);if(i%16>=14||floor(i/16)===1||i%7===5)continue;
  let t=(i%16)*.82;panel(p(t),p(t+.73),y,y+.85,portion(glass[0],.02,.13,.788,.81),random(.64,1.69),.23)
 }
 for(let i=0;i<17;i++){
  let q=lerp([34.52,50.2],[47.1,50.2],i/16);
  beam([q[0],7.7,q[1]],[q[0]+4.15,20.6,q[1]+1],.12,0x0d0e14)
 }
 for(let k=0;k<64;k++){
   let x=random(23,37);
   box(x,17.17+random(-.47,.55),79.52,.51,1.12,.085,pick([0xfefede,0x9c9fbe,0xead175,0xd1e1ff,0x414693,0x252538]))
 }
 let u=station[0],v=station[1],m=basis(u,v);shop(u,v,0,2.43,.25);
 // Cloth hoardings sit in a recessed, unlit frame above the station entrance.
 // Match the observed 2.41 m height and the soffit shadow, with a separate long fascia.
 let posters=[0,1,2,3].map(stationPosters);
 for(let [l,r,id] of [[.16,2.29,0],[2.32,4.49,1],[4.52,6.71,2],[7.74,15.68,3]]){
  band(m(l-.025),m(r+.025),2.93,2.55,.025,.21,0x171320);
  for(let y of [2.938,5.414])band(m(l-.012),m(r+.012),y,.063,.24,.105,0x28212a);
  for(let x of [l-.016,r-.01]){
   band(m(x),m(x+.038),2.922,2.583,.219,.086,0x26232d);
   beam(point(m(x,.176),5.42),point(m(x,.036),5.75),.032,0x322932);
   for(let y of [3.01,5.363])beam(point(m(x,.31),y),point(m(x,.37),y),.019,0x58454b)
  }
  wall(m(l,.261),m(r,.261),3.003,5.412,[.172,.171,.207],posters[id],1,[.195,.194,.235])
 }
 panel(m(15.84),m(24.29),3.003,5.412,extraType('渋谷駅　　工事中','#4a505e','#b9bec1',426,68),.31,.25);
 band(m(.014),m(25.79),5.512,.09,.043,.267,0x18151d);
 // The long billboard is interrupted by a low temporary fascia.
 band(m(10.78),m(15.66),2.892,.584,.319,.099,0x1a1724);
 for(let k=0;k<7;k++){
  let a=10.82+.683*k,b=a+.639;
  panel(m(a),m(b),2.935,3.435,portion(posters[k%3],.05,.95,.125,.814),.237,.437)
 }
 band(m(10.78),m(15.66),3.469,.035,.342,.106,0x37333b);
 for(let j=0;j<24;j++)band(m(j),m(j+.04),5.57,1.68,.023,.076,0x18161d);
 for(let j=0;j<14;j++){
  let x=2.48+j*.94;
  beam(point(m(x,.115),5.54),point(m(x+.54,.115),7.19),.021,0x191822)
 }
 for(let j=1;j<station.length;j++){let a=station[j],b=station[(j+1)%station.length];shop(a,b,0,3.3,.55);panel(a,b,3.4,7.18,glass[1],.4)}
 let bottle=extraTile(196,174,(g,w,h)=>{
  fill(g,grad(g,['#2556ac','#1bbbe0','#1946a1'],168,125),0,0,w,h);
  fill(g,'#e6ebfb',65,11,132,144);
  label(g,'ファイト',129,55,30,'#901130',123,japanese,800);
  label(g,'イッパツ',129,98,30,'#901130',122,japanese,800);
  fill(g,'#dad1ad',24,28,19,35);fill(g,'#25266a',15,52,37,103);
  fill(g,'#eee6d3',17,71,33,74);disc(g,34,95,14,'#3175c6');
  label(g,'D',34,95,18,'#f8f4dd',24)
 });
 panel([21.31,43],[23.7,43],7.56,10.68,bottle,.79);
 // Backlit truss work in front of the LED wall.
 for(let j=0;j<3;j++){
  let a=[24.9+j*.45,43],b=[25.23+j*.45,43];
  for(let i=0;i<6;i++){
   let y=7.31+i*.52;
   beam(point(a,y),point(a,y+.53),.03,0x0a0b13);
   beam(point(a,y),point(b,y+.49),.02,0x141726)
  }
 }
 for(let j=0;j<3;j++){
  beam([21.9,11.27+j*.17,42.47],[24.86,9.39+j*.17,42.47],.08,0x121422)
 }
 box(25.36,10.94,43,1.31,.42,.65,0x171224);
}
function decorate(){
 paint();glass=[0,1,2].map(glassTexture);shops=[0,1,2,3].map(shopTexture);
 names=['夜風商店','花と月','青空書房','氷のしずく','山吹食堂','星 雲 堂','雨音珈琲','七色地下街','風待ち酒店','海辺食堂','夕凪書店','星を聴く夜'].map((s,i)=>type(s,...[['#952345','#ffe8ce'],['#161727','#fbc673'],['#2f417e','#eefaff'],['#fff1c9','#9d293b']][i%4],268,66));
 mall();stationDistrict();generalAds();
 signStack=['地下入口','居酒屋','カラオケ','内科','レストラン','眼科','珈琲','薬'].map((word,i)=>extraType(word,i%2?'#1e396c':'#7b1e3a','#f9ebd8',64,152));
 for(let [j,[x,d,r,b,h]] of backBlocks.entries()){
  if(j===0||j===6)continue;
  let A=rect(x,d,r,b);
  A.forEach((a,i)=>{
   let e=A[(i+1)%4],p=basis(a,e),L=dist(a,e);
   for(let y=3;y<h;y+=40)panel(a,e,y,min(y+40,h),pick(glass),random(.38,.93),.055,j===14?1:10);
   for(let y=3;y<h;y+=3.16)band(a,e,y,.115,.1,.16,0x1a1a26);
   if(j<9||dist(a,[0,20])<57){
    shop(a,e,0,3.14,.84);
    if(j<9){panel(p(.8),p(2.15),3.6,11.8,type(["夕月堂","夜風文庫","星の茶店"][(j+i)%3],"#202044","#ffcc95",96,327),1.12,.48);
    for(let k=0;k<4;k++)panel(p(L-4.7),p(L-.59),4.1+k*2,6+k*2,pick(names),random(.75,1.2),.52)}
   }
  });
  if(j<9){
   let a=A[2],e=A[3],m=basis(a,e),L=dist(a,e);
   panel(m(3.2),m(L-5),7,h*.83,[ads.pink,ads.herb,ads.neon,ads.sky,ads.bloom][j%5],1.04,.62,3);
   for(let k=0;k<L;k+=1.24)band(m(k),m(k+.04),4,h-5,.67,.09,0x1a1a2a)
  }
  box((x+r)/2,h,(d+b)/2,6,2.34,3,0x13131b);
  pole(x+1,d+1,h,2.46,.044,0x363439,5);box(x+1,h+2.4,d+1,.102,.12,.111,0xd72149)
 }
 // The original distant blockers and floating window dots have been retired.
 // Consume their seeded samples to keep the calibrated mall materials unchanged.
 for(let k=0;k<12*4+14*4;k++)random();
 for(let i=0;i<14;i++){
  let a=lerp(A,B,.34+i*.023);
  let b=lerp(A,B,.34+(i+1)*.023);
  panel(a,b,.17,6.72,portion(shops[1],i/14,(i+1)/14),i<7?.48:.51,.63);
  band(a,b,3.18,.46,.65,.11,0x221c21);
 }
 for(let k of [0,1,2]){let [x,d]=lerp(A,B,.55+.052*k);box(x,0,d-.82,.47,7.6,.46,0x373136)}
 // Small scale illuminated detail along the shop fronts and underpass.
 for(let [x,d] of [[-5.91,40.46],[-4.7,46.1],[-1.01,72],[11.04,61.7],[-4.37,61]]){
  pole(x,d,.15,4.62,.029,0x1e2028);
  for(let k=0;k<3;k++){
   box(x,1.64+1.04*k,d,1.02,.95,.23,0x10131d);
   panel([x-.48,d-.12],[x+.48,d-.12],1.67+1.04*k,2.51+1.04*k,[ads.pink,type('案内','#ffde6c','#3b299d',120,96),ads.sky][k],k===1?1.03:.54,.03)
  }
 }
 let shopWall=basis(A,B);
 panel(shopWall(20.4),shopWall(25.56),4.45,6.14,portion(ads.bloom,.1,.9,.1,.56),.9,1.54);
 panel(shopWall(23.67),shopWall(25.65),4.5,6.12,type('◉','#501219','#fff4df',128,134),1.22,1.62);
 panel(shopWall(21.31),shopWall(25.12),1.1,2.59,portion(shops[3],.19,.84,.1,.91),1.06,1.64);
 // Back-project the upper-left billboard from its roof line, rather than yawing it to the viewer.
 const ra=[-65.73,55.6],rb=[-55.6,60],roof=basis(ra,rb),length=dist(ra,rb);
 band(ra,rb,33.54,7.94,-.09,.099,0x212231);
 litPanel(ra,rb,33.666,41.336,roofPoster(),1.02,.024,4,1.96);
 for(let y of [33.58,41.339])band(ra,rb,y,.097,.024,.12,0x302e39);
 for(let j=0;j<5;j++){
  let [x,d]=roof(.14+j*length*.24,-.2);
  pole(x,d,25.85,15.58,.108,0x292635);
  if(j<4){
   let u=roof(.14+(j+1)*length*.24,-.2);
   beam([x,31.65,d],point(u,33.6),.07,0x29282f);
   beam([x,33.62,d],point(u,31.65),.07,0x2b2933)
  }
 }
}
// Additional shafts, reflection strips, suspended signs and reflected ceiling lights.
function detailPass(){
 let p=basis(glassA,glassB);
 for(let i=0;i<48;i++){
  let t=.238*i,u=p(t,.71),v=p(t+.187,.71);
  if(i>16&&i<45){
   wall(u,v,26.81,27.49,0x544e45);
   for(let j=0;j<3;j++)wall(u,v,26.8+.248*j,26.94+.248*j,[0xdcdbc8,0x8b949e,0xfffee1,0xb5bac0][(j+i)%4])
  }
  if(i%4===0||i%5===0)wall(u,v,47.6,47.79,0xfcfcee);
  if(i%3)wall(u,v,41.22,41.45,0xe3e8ee)
 }
 // Bright grid receding along the upper corner, with irregular office occupancies.
 for(let j=0;j<3;j++){
  let y=39.8+j*5.4;
  for(let i=0;i<27;i++){
   if(sin(i*71.8+j*12)>.59)continue;
   let a=lerp(glassB,glassC,i*.012),b=lerp(glassB,glassC,(i+.68)*.012);
   band(a,b,y,.095,.14,.046,[0xc2c8b4,0x727b80,0xffffef,0x666562][(j+i)%4]);
   if(i%3)band(a,b,y+.18,.068,.14,.04,0x76786f)
  }
 }
 for(let i=0;i<13;i++){
  let u=lerp(glassB,glassC,i*.024),v=lerp(glassB,glassC,(i+.82)*.024);
  panel(u,v,10.2,11.21,portion(shops[3],.07,.22,.15,.78),.52,.22);
  panel(u,v,8.68,9.77,portion(glass[0],.43,.78,.78,.811),1.04,.29)
 }
 // A second layer of glass facing the street.
 for(let j=0;j<9;j++){
  let x=34.65+j*.756,z=49.83;
  beam([x,7.42,z],[x+4.12,20.62,z+1],.096,0x2d292d)
 }
 for(let j=0;j<3;j++){
  let a=[35.46+j*.77,50.1],b=[44.88+j*.77,50.1];
  panel(a,b,8.25+j*2.44,9.54+j*2.44,portion(shops[3],.01,.83,.13,.76),j===0?.29:.53,.07)
 }
 for(let j=0;j<16;j++){
  let t=j*.66,z=49.45;
  let at=(x,y)=>[x+t,y,z+.041*t],u=at(30.95,7.15),v=at(37.82,19.06);
  quad(u,at(31.63,7.15),at(38.5,19.06),v,j%3?0x0b0b11:0x100f16);
  for(let k=0;k<3;k++){
    let y=8.36+k*2.1,dy=1.13,x=30.95+(y-7.15)*.577;
    quad(at(x,y),at(x+.63,y),at(x+1.28,y+dy),at(x+.65,y+dy),mul(0xffffff,k===1?.64:.37),portion(shops[k===1?3:0],j/16,(j+1)/16,.23,.79))
  }
  beam(u,v,.102,0x242229)
 }
 let m=basis(A,B);
 for(let k=0;k<6;k++){
  let a=m(4.4+2.94*k),b=m(4.4+2.94*(k+1));
  panel(a,b,3.83,6.98,portion(ads.bloom,.01,.89,.35,.71),.49,.83);
  band(a,b,6.91,.14,.74,.36,0x372c39)
 }
 panel(m(20.8),m(26.22),4.13,6.01,type('2F','#281915','#f8e1c2',430,180,'Arial'),.67,1.04);
 panel(m(25.36),m(32.71),2.913,3.62,extraType('lululemon','#111117','#fff7ed',518,70,'Arial'),.98,2.01);
 const clinic=ledger("MOM'S TOUCH",104,492,(g,w,h)=>{
  fill(g,'#ffbc24',0,0,w,h);g.translate(w*.5,h*.5);g.rotate(-PI/2);
  label(g,"MOM'S TOUCH",0,0,63,'#613b2d',446,'Arial',600)
 },true);
 let st=m(2.43,1.17);pole(...st,0,19.4,.086,0x393949);
 panel(m(1.94),m(2.96),4.8,9.44,clinic,.96,1.34);
 for(let i=0;i<3;i++){
  let h=12.08+i*2.22;
  panel(m(1.94),m(2.96),h,h+2.18,extraType(['処方せん','内科','皮ふ科'][i],'#e2ecff','#3b4a83',96,207),1.06,1.34)
 }
 panel(m(21.2),m(25.4),1.23,2.54,portion(shops[3],.22,.8,.13,.96),1.12,.94);
 for(let k=0;k<11;k++){
  let a=m(20+k*.68,.97);box(a[0],6.31,a[1],.44,.05,.16,k<7?0xf4f5f4:0x767272)
 }
 let v=basis(sideA,sideB);
 panel(v(2),v(17),8.42,10.95,ads.sky,.54,.63);
 for(let k=0;k<14;k++)band(v(2+k),v(2.063+k),8.41,2.57,.67,.03,0x0d121f);
 for(let k=0;k<17;k++){
  let c=lerp(sideBlock[0],sideA,.68+k*.019);
  pole(c[0],c[1]-.12,8.29,24.7,.027,0x24212c,4)
 }
 let a=lerp(sideBlock[0],sideA,.86);panel(a,sideA,8.76,23.42,ads.magnet,.23,.19);
 for(let y=9;y<31;y+=2.84)band(a,sideA,y,.086,.22,.03,0x303139);
 pole(-14.41,45,33.77,2.31,.055,0x4a414c);
 // Cluster lamps along the far carriageway and passing glints in the glazing.
 for(let i=0;i<4;i++)flare(1.29+i*.59,.73+i*.22,74+i*6,2.7,0xfd2036,.76);
 for(let [x,y,d,r,c,k] of [[-4.1,25.52,72,17,0x13bca8,.34],[6.02,.77,40.19,10.3,0x497dff,.35],[4.81,.67,40.37,7.52,0x458cff,.53],[5.97,.74,39.98,3.1,0x80cdff,.51],[-10.4,16.97,50.24,13.85,0x3c67ca,.43]])flare(x,y,d,r,c,k);
}
