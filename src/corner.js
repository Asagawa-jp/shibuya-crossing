// 0292 at 8–14 s and the left edge of 0290. A flat display beside a
// cylindrical one, with a recessed shopfront under the dining floors.
function westCorner(){
 const [x,d,r,b,h]=backBlocks[6],cx=x+6,cz=b-6,R=8.77,N=14;
 const curve=(i,z=0)=>[cx-(R+z)*sin(i*PI/(2*N)),cz+(R+z)*cos(i*PI/(2*N))];
 const front=basis([r,b],[x,b]),side=basis([x,b],[x,d]);
 // All graphics share a single texture allocation. No dependency on scene RNG.
 const W=920,H=316,plates={},artwork=tile(W,H,g=>{
  fill(g,'#121422',0,0,W,H);
  function clip(x,y,w,h,draw){
   g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();draw();g.restore()
  }
  clip(0,0,376,192,()=>{
   g.scale(1,.75);
   fill(g,grad(g,['#0256d8','#24b8fc','#9be5ff','#fbb8d1','#0071ed'],0,222),0,0,376,256);
   for(let j=0;j<78;j++){
    let y=26+(j*173)%142;
    path(g,[[-6,y],[140,y-14+7*cos(j)],[392,y-34]],j%4?'#e1f3ff27':'#3252ff32',j%3+.3)
   }
   glow(g,111,143,133,'#fff9dcba');
   for(let j=0;j<5;j++){
    let wave=[[-1,258]];
    for(let k=-1;k<129;k++){
     let y=176+j*18-27*cos(k*.043+j*.97)-36*Math.exp(-(((k-83)/23)**2))+3*sin(.18*k+j)+.9*sin(k*14);
     wave.push([k*3,y])
    }
    wave.push([385,258]);path(g,wave,['#449aee','#2780d4','#145cd9','#144bd7','#1036b4'][j],0,true)
   }
   label(g,'光のむこうへ',186,66,17,'#f8faff',206,japanese,400);
   label(g,'S H I B U Y A    /    0 7',186,90,8,'#ebfaff',206)
  });
  clip(384,0,287,192,()=>{
   g.scale(287/330,.75);
   fill(g,grad(g,['#090b31','#121948','#070924','#101326'],0,256),0,0,330,256);
   for(let j=0;j<65;j++)disc(g,(j*367)%329,(j*197)%254,.68,'#c2d8fc89');
   for(let j=0;j<80;j++){
    g.beginPath();g.moveTo(-5,41+j*1.43);
    g.bezierCurveTo(92,98+j*.86,177,13+j,351,24+j*1.21);
    g.strokeStyle=j<4?'#60c2ff':j<28?'#cbbdfe':j<67?'#ebe0ff':'#c4d9ff';
    g.lineWidth=2.1;g.stroke()
   }
   for(let j=0;j<14;j++){
    g.beginPath();g.moveTo(-9,169+j*.8);g.bezierCurveTo(103,208+j,191,37-j,351,69+j*2.5);
    g.strokeStyle=j<2?'#00dbff':j<11?'#163dae':'#a3c0fd';g.lineWidth=2;g.stroke()
   }
   label(g,'夜 を わ た る',167,205,23,'#e9eeff',199,japanese,600);
   label(g,'S H I B U Y A     S O U N D S',167,229,9,'#a9cff8',240)
  });
  // 0292, 11 s. These are typeset names. The mast artwork and both motion graphics are original.
  const mincho='"Hiragino Mincho ProN","Yu Mincho",serif';
  function plate(id,txt,x,y,w,h,paint,vertical=false){
   clip(x,y,w,h,()=>paint(w,h));
   plates[id]={txt,x,y,w,h,vertical}
  }
  // Thin tenant blades at the edges of the clinic. These use the spare strip beside the curved screen.
  function blade(k,txt,x,y,w,h,bg,fg){
   plate(k,txt,x,y,w,h,()=>{
    fill(g,bg,0,0,w,h);
    let chars=txt.match(/\dF|./gu),dy=h/chars.length;
    chars.forEach((ch,i)=>{
     if(ch==='ー')fill(g,fg,.47*w,dy*(i+.14),1.4,dy*.72);
     else label(g,ch,w*.5,(i+.55)*dy,min(w*.9,dy*.94),fg,w*.91,japanese,700)
    })
   },true)
  }
  blade('donor','献血ルーム6F',676,0,19,94,'#f6f6ff','#553957');
  blade('eyeSide','アイシティ',676,99,19,93,'#095ecd','#fcfbf9');
  blade('currency','外貨両替',699,0,18,91,'#991339','#fff1e8');
  blade('ophthal','加藤眼科5F',699,96,18,96,'#1f1f23','#ffdf9d');
  blade('sugi','スギ薬局',722,262,23,49,'#b91844','#fffdf0');
  blade('acom','アコム3F',752,262,26,49,'#a81430','#fff4ea');
  plate('banner','17LIVE',722,0,58,256,()=>{
   fill(g,grad(g,['#f3f2f5','#928696','#ded4d7'],0,225),0,0,58,256);
   // Folded paper and red seals, with a red footer. Avoid copying the mascot or the QR.
   for(let k=0;k<5;k++){
    g.save();g.translate(29+7*sin(k*3.4),20+k*42);g.rotate(.4+k*1.76);
    path(g,[[-26,-4],[-4,-18],[21,-8],[6,17]],k%2?'#342038':'#ba223c',0,true);
    path(g,[[-20,-9],[21,-8],[-4,12]],'#f2e8ec',0,true);
    disc(g,15,9,7,'#b52335');g.restore()
   }
   fill(g,'#b51d2c',0,217,58,39);
   label(g,'17LIVE',29,237,13,'#fff4dc',52,'Arial',800)
  },true);
  plate('eye','当ビル5F eyecity コンタクト アイシティ',788,0,132,192,()=>{
   fill(g,grad(g,['#ddf6ff','#afd7e8','#409bc3','#225485'],0,192),0,0,132,192);
   fill(g,'#b91e39',3,7,126,11);
   g.scale(4,1);
   label(g,'当ビル5F',16.5,12.7,7,'#fffbfb',30,japanese,700);
   label(g,'eyecity',16.5,37,10,'#133d60',29,'Arial',500);
   fill(g,'#197bb4',0,54,33,139);
   for(let [str,u] of [['コンタクト',24],['アイシティ',9]])[...str].forEach((ch,i)=>label(g,ch,u,77+i*22,15,'#f5fcff',14,japanese,700))
  },true);
  plate('shabu','しゃぶしゃぶバイキング 9F しゃぶ葉',0,200,228,47,()=>{
   fill(g,'#363038',0,0,228,47);
   label(g,'しゃぶしゃぶバイキング',114,7,14,'#e34152',222,japanese);
   fill(g,grad(g,['#cec0be','#fdf3dc','#a2908e'],0,48),28,15,200,32);
   label(g,'9F',14,29,19,'#f4eddf',25);
   label(g,'しゃぶ葉',130,31,29,'#422235',169,mincho,600)
  });
  plate('gusto','Caféレストラン ガスト',236,200,246,47,()=>{
   fill(g,'#1f1723',0,0,246,47);
   label(g,'Caféレストラン',66,25,21,'#ffbd53',125,japanese,700);
   label(g,'ガスト',186,24,37,'#eef5ff',107,japanese,900)
  });
  plate('contact','コンタクト',490,200,222,47,()=>{
   fill(g,'#341e29',0,0,222,47);label(g,'コンタクト',111,25,39,'#daba84',211,japanese)
  });
  plate('grill','渋谷 焼肉 Ushi8',0,255,130,55,()=>{
   fill(g,'#191824',0,0,130,55);
   label(g,'渋 谷',46,11,16,'#d8e6fe',38,japanese);
   label(g,'焼 肉',86,11,16,'#f01c45',38,japanese);
   g.translate(64,0);g.transform(1,0,-.21,1,0,0);
   label(g,'Ushi8',7,37,33,'#e2f6ff',120,'"Snell Roundhand",serif',800)
  });
  plate('cafe',"CAFÉ L'OCCITANE",138,255,134,55,()=>{
   fill(g,'#292024',0,0,134,55);label(g,'CAFÉ',67,16,21,'#f9f6f2',118,'Georgia');
   label(g,"L'OCCITANE",67,39,21,'#fff8ee',125,'Georgia')
  });
  plate('clinic','品川スキンクリニック 品川美容外科',280,255,173,55,()=>{
   fill(g,grad(g,['#cd498d','#862351'],0,55),0,0,173,55);
   label(g,'品川スキンクリニック',86,13,18,'#fff2eb',162,japanese,600);
   fill(g,'#f2bdc9',0,26,173,1.3);label(g,'品川美容外科',86,42,22,'#f6dbea',162,mincho,600)
  });
  plate('drug','薬 サンドラッグ',461,255,137,55,()=>{
   fill(g,'#a1112d',0,0,137,55);fill(g,'#ffc030',2,2,39,51);
   label(g,'薬',22,28,32,'#2c1a18',36,japanese);label(g,'サンドラッグ',89,21,19,'#fff6fc',88,japanese);
   label(g,'DRUG & COSMETIC',90,40,10,'#fff6fc',88,'Arial')
  });
  plate('camera','BIC CAMERA',606,255,106,55,()=>{
   fill(g,'#344360',0,0,106,55);
   g.translate(52,0);g.rotate(PI/2);g.scale(.55,4.57);
   label(g,'BIC CAMERA',50,0,18,'#fff9ed',97,'Arial')
  },true);
  plate('salon','脱毛 4F',788,200,130,48,()=>{
   fill(g,'#522733',0,0,130,48);
   for(let j=0;j<3;j++)label(g,'脱毛',16+32*j,25,18,'#ffebe6',29,japanese);
   fill(g,'#3e4e92',96,0,34,48);label(g,'4F',113,25,22,'#ffffff',32)
  });
  plate('floor','7F ガスト',788,256,130,52,()=>{
   fill(g,'#41262c',0,0,130,52);label(g,'7F',20,27,27,'#c9c6cf',33);
   label(g,'ガスト',83,27,32,'#fbeddf',90,japanese)
  })
 });
 const crop=(x,y,w,h)=>portion(artwork,x/W,(x+w)/W,1-(y+h)/H,1-y/H);
 const blue=crop(1,1,374,190),ribbon=crop(385,1,285,190);
 const signs={};
 for(let [id,{x,y,w,h,txt,vertical}] of Object.entries(plates)){
  signs[id]=crop(x+.5,y+.5,w-1,h-1);lettering.set(signs[id],{txt,vertical})
 }
 const {banner}=signs;
 const gray=0x313039,frame=0x141521,edge=0x514a54;
 const perfume=extraType("L'OCCITANE",'#231a22','#ffeedd',268,54,'Georgia');
 const medical=extraType('内科　婦人科　心療内科','#e3f0fa','#205f83',303,48);
 const entrance=extraType('7F  ガスト　9F  しゃぶ葉','#221d27','#f8e9dc',312,51);
 const glasses=extraType('コンタクトのアイシティ  5F','#245f96','#edf8ff',338,48);
 // The two lower floors show a cafe and planted window boxes, not the bookshop interior.
 const cafeWindow=extraTile(484,142,(g,w,h)=>{
  fill(g,grad(g,['#433024','#a87553','#52423e','#261920'],0,h),0,0,w,h);
  for(let j=0;j<23;j++){
   let x=j*22+5,y=68+6*sin(j*15);
   if(j%3===0){
    fill(g,'#372421',x,0,1,24);glow(g,x,25,30,'#ffe5a89d');disc(g,x,25,3.1,'#ffdf96')
   }
   if(j%5===2)continue;
   disc(g,x,y,7.7,'#2a2127');path(g,[[x-15,99],[x-11,y+12],[x-6,y+7],[x+7,y+7],[x+15,y+13],[x+16,99]],'#291e24',1,true)
  }
  fill(g,'#a67a51',0,99,w,5);
  for(let i=0;i<450;i++){
   let x=(i*83)%w,y=120+17*sin(i*29)+6*sin(x*.081);
   disc(g,x,y,1.9+1.2*sin(i),['#767040','#465334','#272a27','#999465'][i%4])
  }
  for(let x of [3,157,325,480])fill(g,'#33282b',x,0,3,h)
 });
 // Warm, recessed ground floor. The pedestrian collision box is unchanged.
 for(let p of [front,side]){
  for(let j=0;j<4;j++){
   let u=j*6;
   panel(p(u+.08),p(u+5.92),.09,2.88,shops[(j+(p===side?1:0))%4],j===2?1.08:.86,.098,7);
   band(p(u),p(u+.14),.04,3.16,.095,.13,gray);
   for(let v of [1.97,3.94]){
    band(p(u+v),p(u+v+.047),.1,2.78,.11,.052,0x52505c);
    wall(p(u+v,.17),p(u+v+.02,.17),.1,2.77,0x8a8185)
   }
   band(p(u),p(u+6),2.75,.66,.09,.25,frame);
   let place=(p===front?[medical,glasses,entrance,perfume]:[perfume,signs.drug,signs.acom,signs.sugi])[j];
   if(p===side&&j>1)place=j===2?extraType('アコム  3F','#9a1133','#fffaf2',180,51):extraType('スギ薬局','#991731','#fff2e5',184,52);
   panel(p(u+.67),p(u+5.33),2.76,3.38,place,.99,.349);
   band(p(u+.21),p(u+5.92),2.67,.065,.15,.49,0x4b4345);
   for(let t of [.67,2.22,3.8,5.31])wall(p(u+t,.651),p(u+t+.39,.651),2.687,2.724,0xffe0ad)
  }
 }
 // Radius and offset keep every facet outside the rectangular shell above the pavement.
 const straight=b+1.04,sideX=x-.91;
 const left=[r,straight],joint=[cx,straight],right=[sideX,cz],end=[sideX,d];
 const deck=[left,joint,...Array.from({length:N+1},(_,j)=>curve(j)),right,end];
 for(let i=0;i<deck.length-1;i++){
  let a=deck[i],e=deck[i+1],v=p=>[max(x+.22,p[0]),min(b-.22,p[1])];
  slab([a,e,v(e),v(a)],3.44,0x191723);slab([a,e,v(e),v(a)],h,0x1d1b23);
  wall(a,e,3.44,h,0x191925,null,0,0x343342);
  wall(a,e,3.44,3.63,0x5f5764)
 }
 for(let [a,e,z] of [[left,[r,b],0],[end,[x,d],1]]){
  wall(a,e,3.44,h,0x21222d);
  let f=[r,d],start=z?e:f,last=z?f:e;
  panel(start,last,3.36,h-.2,glass[z],.62);
  panel(start,last,.1,3.23,shops[2],.55,.1,7)
 }
 // Street wings with narrower, irregularly occupied office windows.
 for(let [a,e,k] of [[left,joint,0],[right,end,1]]){
  let p=basis(a,e);
  for(let row=0;row<8;row++){
   let y=3.64+row*2.91;
   for(let j=0;j<9;j++){
    let n=row*11+j*5+k*31,bright=(n*17)%23<4;
    let l=j*2+.14,m=l+1.72;
    let uv=portion(shops[n%4],.09*(n%7)+.02,.09*(n%7)+.35,.22,.91);
    panel(p(l),p(m),y+.23,y+2.49,uv,bright?.48:.109,.033,7);
    wall(p(l,.061),p(m,.061),y+1.7,y+1.8,frame);
    if(bright)wall(p(l+.14,.064),p(m-.3,.064),y+2.23,y+2.295,n%4?0xb0a9a4:0xe8c1a6)
   }
   band(a,e,y+2.57,.15,.025,.17,row===7?0x826268:gray)
  }
  for(let j=0;j<=9;j++)band(p(j*2-.055),p(j*2+.055),3.53,h-3.52,.07,.096,j%3?gray:edge)
 }
 // Curved dining decks. Each sign is unwrapped by arc length, never aimed at the camera.
 for(let j=0;j<N;j++){
  for(let row=0;row<8;row++){
   let y=3.64+row*2.91,lit=[.81,.59,.75,.26,.42,.153,.4,.62][row];
   let u=(j%7)/7,v=u+1/7;
   let t=portion(row<3||row===5||row===7?cafeWindow:shops[2],u,v,.066,.984);
   wall(curve(j,.032),curve(j+1,.032),y+.155,y+2.49,mul(white,lit*(.89+.13*cos(j*1.07+row*4))),t,7);
   wall(curve(j,.065),curve(j+1,.065),y+1.94,y+2.01,frame);
   wall(curve(j,.076),curve(j+1,.076),y+2.56,y+2.78,gray);
   if((row*29+j*7)%13<5&&row!==5)wall(curve(j+.17,.081),curve(j+.8,.081),y+2.22,y+2.28,row%2===1?0xefcca6:0xffdfb6);
   // Two upper dining signs follow the curve in two repeats. Lower floors have one window sign each.
   function curved(k,first,last,lo,hi,mult){
    if(j<first||j>=last)return;
    let tex=portion(signs[k],(j-first)/(last-first),(j-first+1)/(last-first));
    lettering.set(tex,lettering.get(signs[k]));
    wall(curve(j,.225),curve(j+1,.225),y+lo,y+hi,mul(white,mult),tex)
   }
   if(row===7)curved('shabu',j<7?0:7,j<7?7:14,.49,2.89,.94);
   if(row===6)curved('contact',7,13,.83,2.15,.43);
   if(row===5){
    curved('gusto',j<7?0:7,j<7?7:14,1.32,2.57,1.32);
    curved('floor',0,6,.07,1.31,.39)
   }
   if(row===2)curved('grill',7,12,.37,2.46,1.45);
   if(row===1)curved('cafe',8,11,1.39,2.64,1.36);
   if(row<2&&j>=4&&j<13){
    for(let u of [.12,2.74])wall(curve(j,.232),curve(j+1,.232),y+u,y+u+.038,0xffd6ac);
    if(j===12)wall(curve(12.955,.232),curve(13,.232),y+.12,y+2.755,0xffd6ac)
   }
  }
  let [u,v]=curve(j,.093);
  pole(u,v,3.55,h-3.55,.042,j%4?0x37323b:0x8c7880,5);
  if(j%2===1)slab([curve(j,.04),curve(j+.52,.04),curve(j+.52,-.21),curve(j,-.21)],3.429,0xffe4c1);
  // The second screen is lower than its neighbour, with a dark rear case.
  let h0=h+.24,h1=h+10.86;
  wall(curve(j,.043),curve(j+1,.043),h-.02,h1+.18,frame);
  wall(curve(j,.141),curve(j+1,.141),h0,h1,white,portion(ribbon,j/N,(j+1)/N),2);
  slab([curve(j,.15),curve(j+1,.15),curve(j+1,-.27),curve(j,-.27)],h1+.18,gray)
 }
 for(let j of [0,N]){
  wall(curve(j,.15),curve(j,-.27),h-.02,h+11.04,gray);
  let p=curve(j,.157);pole(p[0],p[1],h-.02,11.13,.075,0x151722,6)
 }
 // Cased rectangular screen and the narrow metal cheek where both displays meet.
 band(left,joint,h-.08,12.51,-.22,.42,frame);
 panel(front(.23),front(17.85),h+.19,h+12.19,blue,1.075,1.267,2);
 wall(joint,curve(0),h-.08,h+10.97,0x282733);
 wall(front(17.98,1.26),curve(0,.08),h-.08,h+10.97,0x202032);
 for(let i=0;i<8;i++){
  let v=front(.75+i*2.32,.7);
  pole(v[0],v[1],h,12.26,.08,0x3e3b47,5)
 }
 // A vertical illustrated cloth banner sits under a bank of cold lamps.
 let pa=curve(N-1.85,.18),pb=side(7.87,2.8);
 band(pa,pb,4.16,22.81,0,.108,0x26202b);
 panel(pa,pb,4.23,26.84,banner,.77,.125);
 let lamp=basis(pa,pb),span=dist(pa,pb);
 for(let k=0;k<4;k++){
  let s=(k+.5)*span/4;
  beam(point(lamp(s,.01),26.86),point(lamp(s,.57),27.25),.052,gray);
  band(lamp(s-.21),lamp(s+.21),27.18,.21,.34,.37,0x565970);
  wall(lamp(s-.18,.72),lamp(s+.18,.72),27.18,27.32,0xe0efff)
 }
 panel(front(13.71),front(16.37),9.97,26.55,signs.eye,.82,1.72);
 panel(front(1.44),front(9.18),21.95,26.42,signs.clinic,.905,1.33);
 for(let i=0;i<7;i++){
  let u=1.58+i*2.32;
  band(front(u-.21),front(u+.21),26.65,.19,1.31,.45,0x575364);
  wall(front(u-.16,1.77),front(u+.16,1.77),26.63,26.74,0xe8fcff)
 }
 // Shallow blade cases are fixed to the vertical reveal, leaving the glass itself clear.
 for(let [u,v,y,hi,uv] of [[16.51,17.06,20.51,23.93,signs.donor],[16.51,17.06,17.05,20.39,signs.eyeSide],[.1,.76,15.52,19.32,signs.currency],[.1,.76,11.31,15.36,signs.ophthal]]){
  band(front(u-.041),front(v+.041),y-.049,hi-y+.096,.91,1.02,0x252431);
  panel(front(u),front(v),y,hi,uv,1.04,1.954)
 }
 panel(side(8.51),side(17.25),24.7,26.71,signs.shabu,.81,1.32);
 panel(side(8.76),side(16.17),19.44,20.73,signs.gusto,1.27,1.32);
 panel(side(9.42),side(19.3),10.82,11.73,signs.salon,1.13,1.33);
 panel(side(9.02),side(12.95),5.18,7.32,signs.drug,1.035,1.35);
 panel(side(17.66),side(18.66),5.16,8.23,signs.acom,1.13,1.37);
 panel(side(20.09),side(21.3),3.02,7.95,signs.sugi,1.24,1.37);
 panel(side(21.73),side(23.68),12.24,23.87,signs.camera,1.19,1.36);
 for(let i=0;i<5;i++){
  let t=13.52+i*2.02;
  band(side(t),side(t+1.81),3.43,7.1,.92,.284,0x262232);
  panel(side(t+.054),side(t+1.76),3.54,8.87,[ads.pink,ads.strip,ads.herb,ads.neon,ads.sky][i],.97,1.234);
  panel(side(t+.03),side(t+1.78),9.05,9.59,[signs.drug,signs.grill,signs.gusto,signs.cafe,signs.shabu][i],1.025,1.23)
 }
}
