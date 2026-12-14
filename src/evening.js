// 0286, 0290 and 0292 give complementary views of the west side of the scramble.
// One additional atlas row, including a continuous dining room behind separate glass fins.
function litStreetAtlas(){
 let pages={},captions={},s=tile(3950,312,(g,W,H)=>{
  const region=(id,x,y,w,h,fn)=>{
   g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();
   fn(g,w,h);g.restore();pages[id]=[x/W,(x+w)/W,1-(y+h)/H,1-y/H]
  };
  region('cafe',4,4,1524,300,(g,w,h)=>{
   fill(g,grad(g,['#26212e','#966444','#e5ad77','#96604c','#342931','#141322'],0,h),0,0,w,h);
   for(let x=0;x<w;x+=37){
    let k=pick(['#332937','#694130','#633831','#a26551','#473536','#ab8668']);
    fill(g,k,x,86,35,142);fill(g,'#e1af88',x,89,1.2,137);
    if(random()>.61)for(let r=0;r<4;r++){
     for(let i=0;i<5;i++)fill(g,pick(['#f2bf6c','#9c5757','#b1c3ad','#593b32']),x+i*7,94+r*27,5,random(6,23));
     fill(g,'#fce6a3',x,118+r*27,34,1.3)
    }
   }
   for(let x=-20;x<w;x+=165){
    path(g,[[x,0],[x+55,85]],'#302b2a68',2.4);
    fill(g,'#393434',x+13,11,108,3);
    for(let k=0;k<4;k++){
     let a=x+19+k*28,b=18+random(-3,4);
     fill(g,'#352833',a,b-8,8,11);glow(g,a+4,b+6,43,'#ffcf968a');disc(g,a+4,b+5,3.7,'#fff7de')
    }
    for(let k=0;k<6;k++)disc(g,x+k*25,65+random(-4,4),2.8,'#fff5d2');
    let height=random(69,143);
    fill(g,'#161722',x+78,0,2,height);
    glow(g,x+78,height,51,'#fed098bb');disc(g,x+78,height,9,'#fff3cd')
   }
   for(let i=0;i<26;i++){
    let x=random(0,w),y=random(142,207),c=pick(['#342329','#383341','#443535','#201e2b','#332642','#59535e']);
    disc(g,x,y,random(9,15),'#312229');
    path(g,[[x-18,y+25],[x-7,y+11],[x+8,y+10],[x+16,y+22],[x+23,246],[x-20,243]],c,0,true)
   }
   fill(g,'#2a212d',0,232,w,45);fill(g,'#988171',0,229,w,5);
   for(let x=36;x<w;x+=130){
    fill(g,'#120b16',x,203,19,26);fill(g,'#aec4c6',x+2,201,12,4);
    for(let j=0;j<32;j++)disc(g,x+random(-26,26),206-random(1,32),random(1,6),pick(['#3b472d','#475433','#343b26']))
   }
   for(let x=0;x<w;x+=315){
    fill(g,grad(g,['#2e222b','#7c6155','#ddad8b','#69606a','#49343a'],0,h),x-7,0,24,h);
    path(g,[[x+32,h],[x+197,0]],'#70565499',19)
   }
  });
  region('lounge',1540,4,540,144,(g,w,h)=>{
   g.scale(w/760,1);w=760;
   fill(g,grad(g,['#4d4851','#312e3d','#191622','#6c6573','#322732'],0,h),0,0,w,h);
   for(let j=0;j<14;j++){
    for(let k=0;k<6;k++){
     let x=j*56+random(0,43),y=14+random(0,43);
     glow(g,x,y,9,'#ffad5796');disc(g,x,y,1.5,'#ffedca')
    }
    fill(g,'#15131d',j*56,48,2,h);fill(g,'#1a1824',j*56+11,93,18,44)
   }
   for(let i=0;i<4;i++){
    path(g,[[i*202-9,140],[i*202+105,0]],'#6d5b57',8);
    path(g,[[i*202+105,0],[i*202+203,140]],'#705f57',8)
   }
  });
  region('tile',1540,160,540,144,(g,w,h)=>{
   g.scale(w/760,1);w=760;
   fill(g,grad(g,['#453747','#3a3550','#372e43','#544356'],0,h),0,0,w,h);
   for(let i=0;i<40;i++)for(let j=0;j<8;j++)fill(g,'rgba(217,191,198,'+random(.15,.35)+')',i*19+1,j*18+1,18,17)
  });
  region('led',2312,4,564,300,(g,w,h)=>{
   fill(g,grad(g,['#192c70','#0039e4','#07b7fa','#8d5afd','#e35dba'],w,h),0,0,w,h);
   for(let j=0;j<84;j++){
    let pts=[];for(let k=0;k<=62;k++)pts.push([k*10,132+72*sin(k*.116+j*.025)+j*1.51-20*cos(k*.1+j*.09)]);
    path(g,pts,j%5?'#82e7ff9d':'#eff1ff',j%8?1.1:3.7)
   }
   for(let i=0;i<400;i++)disc(g,random(0,w),random(0,h),random(.4,2),'#f8f6ff92');
   label(g,'星 降 る 都 市',w*.5,99,56,'#fff7fe',450,japanese,700);
   label(g,'天 文 と 光 の 展 覧 会',w*.5,250,21,'#fffaff',395,japanese,600)
  });
  // 0290. Keep the generic shop set separate from the names actually seen on this block.
  function plate(k,x,y,w,h,txt,bg,draw,vertical=false){
   captions[k]={txt,vertical};
   region(k,x,y,w,h,(g,w,h)=>{if(bg)fill(g,bg,0,0,w,h);draw(w,h)})
  }
  function sign(k,x,y,w,h,txt,bg,col,size,face=japanese,bold=650){
   plate(k,x,y,w,h,txt,bg,(w,h)=>{
    g.shadowBlur=bg?0:2;g.shadowColor=col;
    label(g,txt,w*.5,h*.53,size,col,w*.95,face,bold)
   })
  }
  function stack(k,x,y,w,h,txt,bg,col){
   plate(k,x,y,w,h,txt,bg,(w,h)=>{
    let pitch=(h-5)/txt.length;
    [...txt].forEach((ch,j)=>{
     if(ch==='ー')fill(g,col,w*.5-1,(j+.11)*pitch+2,2,pitch*.78);
     else label(g,ch,w*.5,2+pitch*(j+.56),min(w*.84,pitch*.92),col,w*.92,japanese,700)
    })
   },true)
  }
  function blade(k,x,y,w,h,txt,bg,col){
   plate(k,x,y,w,h,txt,bg,(w,h)=>{
    g.translate(w*.5,h*.5);g.rotate(PI/2);
    label(g,txt,0,0,w*.71,col,h*.93,'Arial',650)
   },true)
  }
  sign('coffee',2886,5,372,42,'S O R A   C O F F E E',null,'#fff8d8',31,'Arial');
  sign('upper',2886,53,372,35,'M I D N I G H T    L O U N G E',null,'#ecfaff',21,'Arial');
  sign('title',2886,94,372,44,'碧　　空　　書　　店','#12132d','#f8faff',30);
  sign('food',2886,144,180,42,'夜ふかし食堂','#762338','#ffd482',25);
  sign('grocery',3073,144,185,42,'空色マーケット','#109579','#edffce',22);
  sign('sky',2886,193,372,58,'日々の小さな旅','#fff8db','#cc3256',39);
  sign('stage',2886,257,180,49,'L U M I N A','#713366','#ffeaff',23,'Arial');
  sign('book',3073,257,185,49,'星　の　劇　場','#182a65','#ffdf8a',22);
  sign('star',3266,4,305,40,'STARBUCKS',null,'#fff6cf',36,'Arial',700);
  sign('share',3578,4,363,40,'SHARE  LOUNGE',null,'#effff9',29,'Arial',550);
  sign('tsu',3266,50,244,40,'TSUTAYA','#1b2130','#f2fbff',31,'Arial',850);
  sign('taiseido',3516,50,214,40,'大 盛 堂 書 店','#c3bac6','#203773',25,japanese,700);
  sign('rakuten',3736,50,206,40,'Rakuten','#891c42','#e2fdff',32,'Arial',700);
  sign('markCity',3266,96,192,39,'SHIBUYA MARK CITY','#9acea7','#173238',23,'Georgia');
  sign('vision',3464,96,167,39,'Rakuten Vision','#702038','#fff2ef',21,'Arial',500);
  sign('dmm',3637,96,93,39,'DMM','#141424','#f3f7ff',26,'Arial',800);
  sign('uc',3736,96,94,39,'UC','#344da5','#fffaff',24,'Arial',700);
  sign('visa',3836,96,106,39,'VISA','#f4f6ff','#163f92',25,'Arial',650);
  plate('popup',3266,141,211,163,'MARVEL  POP-UP STORE  7F ↑','#118edf',(w,h)=>{
   fill(g,grad(g,['#1396db','#04b6f6','#3393d8'],w,h),0,0,w,119);
   for(let j=0;j<9;j++)path(g,[[0,8*j],[55,20+5*j],[211,49+j*8]],'#e5fbff44',.82);
   fill(g,'#cc1443',34,19,143,84);
   g.save();g.translate(w/2,64);g.scale(1,1.59);
   label(g,'MARVEL',0,0,39,'#f8f8fb',131,'Arial',700);g.restore();
   fill(g,'#f5f3f3',0,119,w,44);g.translate(w/2,143);g.scale(1,1.35);label(g,'POP-UP STORE  7F ↑',0,0,20,'#1b2f59',193,'Arial',500)
  });
  plate('fruit',3483,141,174,64,'渋谷 西村 FRUITS & PARLOR フルーツパーラー','#252335',()=>{
   label(g,'FRUITS & PARLOR',86,10,13,'#6effaa',147,'Arial');
   label(g,'渋谷 西村',86,32,29,'#49ff82',128,japanese,600);
   fill(g,'#660920',0,48,174,16);label(g,'フルーツパーラー',87,57,14,'#ff8176',164,japanese)
  });
  plate('round',3663,141,123,64,'109 SHIBUYA','#363141',()=>{
   g.shadowColor='#d22aff';g.shadowBlur=5;
   label(g,'109',62,22,43,'#fc16ff',119,'Arial',700);
   label(g,'SHIBUYA',62,53,13,'#fff3ff',108,'Arial',650)
  });
  sign('hm',3792,141,73,64,'H&M','#e93263','#fff5ed',25,'Arial');
  sign('ikea',3871,141,71,64,'IKEA','#284699','#ffeb63',26,'Arial');
  plate('med',3483,211,138,94,'龍角散 ダイレクト','#309eb0',()=>{
   fill(g,'#df7a8a',69,0,69,94);
   for(let x of [35,103]){
    label(g,'龍角散',x,34,20,'#f3fffb',62,japanese);
    label(g,'ダイレクト',x,60,20,'#f6ffff',64,japanese)
   }
  });
  plate('salonpas',3627,211,100,94,'Hisamitsu サロンパス','#178bd4',()=>{
   fill(g,'#29cf89',0,47,100,47);
   label(g,'Hisamitsu',50,25,19,'#f1ffff',94,'Arial');
   label(g,'サロンパス',50,72,20,'#f3fffa',96,japanese)
  });
  stack('monja',3733,211,31,94,'もんじゃ','#e5d8cd','#221a23');
  stack('gift',3770,211,19,94,'サマーフルーツギフト','#114578','#eaf8ff');
  stack('office',3795,211,18,94,'大盛堂商事ビル','#112870','#d6e7ff');
  stack('pharma',3819,211,18,94,'クスリのことなら三千里','#dd612c','#fff7e7');
  blade('seibu',3843,211,25,94,'SEIBU','#174299','#f7edee');
  sign('medic',3874,211,68,94,'薬','#edbd31','#a72637',43);
  sign('station',2087,4,214,40,'渋谷駅   Shibuya Sta.','#20242b','#fcfbe8',20);
  sign('chika',2087,50,134,41,'しぶちか','#1e2730','#f5fff5',24);
  plate('hotel',2227,50,74,41,'HOTEL INDIGO','#131521',()=>{
   label(g,'HOTEL',37,11,11,'#f7f5ef',61,'Arial');label(g,'INDIGO',37,28,17,'#f7f5ef',67,'Arial')
  });
  sign('reiwa',2087,97,214,40,'れいわクリニック','#ceffff','#214c79',23);
  sign('sanda',2087,143,214,40,'サンドラッグ','#ad1832','#fffeeb',26);
  sign('news',2087,189,214,41,'フルーツパーラー','#236442','#fff1e0',23);
  sign('pop',2087,236,214,66,'POP-UP STORE   7F ↑','#f8f1e8','#163478',26,'Arial',600)
 });
 let result={};for(let [k,b] of Object.entries(pages)){
  result[k]=portion(s,...b);
  if(!['cafe','lounge','tile'].includes(k))lettering.set(result[k],captions[k]||{txt:k});
 }
 return result
}
function coffeeBlock(t){
 const P=coffeePoint,N=32;
 function strip(a,b,y,h,uv,level=1,depth=.16,mode=1){
  for(let j=a;j<b;j++){
   let segment=portion(uv,(j-a)/(b-a),(j+1-a)/(b-a));
   if(lettering.has(uv))lettering.set(segment,lettering.get(uv));
   wall(P(j,depth),P(j+1,depth),y,h,mul(white,level),segment,mode)
  }
 }
 // The top is dark glass. Most of the light comes from the rooms at pavement level.
 strip(0,N,.18,3.76,shops[1],.84,.13,7);
 // Pink, patterned glass along the ground floor, based on the filmed lighting but no copied images.
 const wrap=extraTile(584,130,(g,w,h)=>{
  fill(g,grad(g,['#553264','#b14f9e','#d5a3cb','#644181'],0,h),0,0,w,h);
  for(let i=0;i<56;i++){
   let x=(i*97.7)%w,y=(i*53)%h;
   g.beginPath();g.arc(x,y,5+11*sin(i*.77)**2,0,TAU);g.strokeStyle=['#fdbbd46e','#faeafaba','#542d56ba'][i%3];g.lineWidth=1+i%3;g.stroke()
  }
  for(let x=0;x<w;x+=48){
   fill(g,'#2a253174',x,0,3,h);fill(g,'#fce9ec33',x+3,0,2,h);
   if(x%96===0)glow(g,x+10,96,71,'#ffd9efcb')
  }
 });
 strip(5,22,.16,3.42,wrap,.88,.18,7);
 for(let i of [1,27]){
  strip(i,i+4,.19,3.65,t.led,.88,.171,3)
 }
 for(let j of [5.5,13.5,25.1]){
  let a=P(j,.472),b=P(j+1.86,.472);
  panel(a,b,.135,2.95,portion(shops[1],.32,.67,.039,.9),1.35,.11,7);
  band(a,b,2.93,.41,.09,.34,0x201923);
  panel(a,b,2.96,3.32,j===25.1?t.star:t.tsu,1.02,.46)
 }
 strip(0,N,4.38,8.17,t.cafe,1.06,.14,7);
 strip(0,N,8.76,11.54,t.lounge,.79,.14,7);
 strip(0,24,11.89,30.94,glass[2],.19,.12,8);
 strip(24,N,11.86,30.96,t.tile,.95,.12,9);
 strip(0,24,31.18,35.32,t.led,.96,.16,3);
 // 0290 10 s. Independent curved names across the glass, left and right of the pop-up screen.
 strip(2,12,4.48,5.51,t.star,1.09,.43);
 strip(23,31,6.97,7.87,t.star,1.07,.43);
 strip(1,11,9.61,10.37,t.share,1.22,.44);
 strip(23,31,9.61,10.37,t.share,1.12,.44);
 strip(14,22,4.29,5.17,t.tsu,1.08,.531);
 strip(14,22,5.22,8.67,t.popup,1.04,.533,2);
 const door=extraType('STARBUCKS','#13523e','#f5f8ee',284,72,'Arial');
 strip(21,26,1.79,2.93,door,1.12,.49);
 strip(28,31,2.82,3.32,t.tsu,1.19,.51);
 strip(10,13,2.88,3.36,t.pop,.98,.50);
 for(let j=14;j<=22;j+=1.33){
  let v=P(j,.567);pole(...v,5.26,3.32,.021,0x40374a,4)
 }
 for(let j=0;j<N;j++){
  let x=P(j,.305),a=P(j),b=P(j+1);
  for(let [y,h,m] of [[3.76,.57,0x3e3543],[8.17,.53,0x45384a],[11.54,.32,0x3e3545],[30.97,.21,0x555260]])band(a,b,y,h,.01,.275,m);
  for(let y of [1.04,3.47,4.18,8.1,8.44,8.66,11.55,18.04,24.31,30.86])band(a,b,y,.059,.28,.112,0x545162);
  pole(x[0],x[1],.05,30.97,.058,0x747282,5);
  if(j%4===0){
   let q=P(j,.347);
   pole(q[0],q[1],.1,11.43,.091,0x686172,6);
   for(let y of [3.53,8.64])beam(point(P(j,.421),y),point(P(j+1,.421),y),.024,mul(0xffe2d2,random(.32,1.07)))
  }
  if(j<24){
   if(j%4===1)for(let k=0;k<3;k++){
    let y=12.68+(j%7)*.13;
    wall(P(j+k*.288,.193),P(j+k*.288+.172,.193),y,y+.043,0xb6b4d2)
   }
   wall(P(j,.022),P(j+1,.022),31,35.46,0x0c0d16);
   band(a,b,35.34,.18,.09,.27,0x151322);
   if(j%4===1)beam(point(P(j,.3),31.1),point(P(j,.387),35.45),.031,0x393843);
  }else{
   beam(point(P(j,.251),30.6),point(P(j,1.4),31.36),.064,0x48414a);
   beam(point(P(j,1.28),31.28),point(P(j+1,1.28),31.28),.096,0xfff8fc);
   let [x,d]=P(j,1.24);flare(x,31.26,d,4.31,0xffeeef,.21)
  }
 }
 // Recessed entrances, warm highlights and the pale cladding of the side wing.
 for(let i=0;i<24;i+=3){
  let a=P(i,.49),b=P(i+3,.49);
  band(a,b,3.53,.18,.05,.66,0x272333);
  band(a,b,3.51,.03,.09,.274,0xedddff);
  for(let j of [i+.13,i+2.86]){
   let q=P(j,.49);pole(...q,0,3.55,.064,0x666071,7);
  }
 }
 const f=P(N),end=[-39,f[1]];
 panel(f,end,0,30.99,t.tile,.68,.19,9);
 panel([-35.83,f[1]],[-38.31,f[1]],14.68,25.85,t.seibu,.91,.68);
 for(let k=0;k<6;k++)band(lerp(f,end,k/6),lerp(f,end,(k+.096)/6),0,31.12,.213,.17,0x685e69);
 let wing=backBlocks[1],a=[wing[2],wing[3]],b=[wing[0],wing[3]];
 for(let j=0;j<15;j++){
  let u=lerp(a,b,j/15),v=lerp(a,b,(j+.87)/15);
  panel(u,v,3.6,23.77,t.tile,j<8?.74:.92,1.22);
  band(u,v,23.58,.17,1.26,.69,j<8?0xb4b7ba:0xb2e97a);
  for(let k=0;k<7;k++)panel(lerp(u,v,.14),lerp(u,v,.85),3.92+2.81*k,6.1+2.81*k,glass[0],j<8?.8:1.5,1.26);
  band(u,lerp(u,v,.16),3.6,20.2,1.3,.27,j>8?0x859b61:0x746f75)
 }
}
function evening(){
 const save=seed;seed=24074;
 const t=litStreetAtlas();
 coffeeBlock(t);
 afterHours(t);
 plazaDetails(t);
 if(typeof frontages==="function")frontages(t);
 if(typeof theatreStreet==='function')theatreStreet(t);
 seed=save
}
function theatreStreet(t){
 // The narrow, multi-storey wedge between the two larger glass corners in 0290.
 const key=[[ -14.53,-22],[-4.8,-22],[-4.8,-12.53],[-7.3,-8.95],[-12.17,-8.95],[-14.53,-12.48]];
 block(key,0,21.8,0x251d2e,true);
 for(let i=0;i<6;i++){
  let a=key[i],b=key[(i+1)%6],p=basis(a,b),l=dist(a,b);
  panel(a,b,.05,3.04,shops[(i+1)%4],1.05,.28,7);
  panel(a,b,3.15,21.8,glass[2],.94,.074);
  for(let j=0;j<7;j++)band(a,b,3.07+j*3.03,.171,.09,.34,0x49404c);
  for(let j=0;j<l;j+=.83)band(p(j),p(j+.047),3.02,18.75,.22,.185,0x534957);
  if(!i)continue;
  // 0290 at 10–15 s. A continuous turned fascia over the bookshop; beside it, a shallow fruit shop.
  if(i===3){
   band(a,b,2.69,18.29,.387,.256,0x24222e);
   const curved=(u,z)=>p(l*u,z+.43*sin(PI*u));
   function fascia(lo,hi,tex,lum,mode=1){
    for(let j=0;j<12;j++){
     let uv=portion(tex,j/12,(j+1)/12);
     if(lettering.has(tex))lettering.set(uv,lettering.get(tex));
     wall(curved(j/12,.732),curved((j+1)/12,.732),lo,hi,mul(white,lum),uv,mode)
    }
   }
   fascia(2.81,4.36,t.taiseido,.902);
   fascia(5.79,9.83,ads.bloom,.88);
   fascia(4.65,5.77,t.dmm,1.13);
   fascia(11.3,11.83,t.vision,.84);
   fascia(11.85,15.93,t.led,1.14,3);
   fascia(15.98,17.12,t.rakuten,1.12);
   fascia(2.41,2.76,extraType('TAISEIDO','#182439','#e1d7c0',238,36,'Arial'),.91);
   for(let u of [.05,1.23,2.39,3.55,4.72])band(p(u),p(u+.061),.08,2.29,.3,.11,0x322d31);
   for(let k=0;k<9;k++){
    let q=curved((k+.5)/9,.83);
    box(q[0],15.83,q[1],.086,.073,.096,0xe5edff)
   }
   for(let j=0;j<12;j++)wall(curved(j/12,.78),curved((j+1)/12,.78),2.71,2.78,0x31374c);
  }else if(i===2){
   // Narrow cabinet at the right edge, deep green fascia and pink lettering behind.
   panel(a,b,2.68,3.29,t.news,.79,.46);
   panel(p(.16),p(.77),3.78,10.83,t.gift,.83,.654);
   panel(p(.80),p(l-.32),6.1,6.68,portion(shops[1],.04,.86,.53,.77),.79,.46,7);
   panel(p(.06),p(l-.27),11.46,13.48,t.fruit,1.27,.723);
   panel(p(.06),p(l-.27),13.52,18.29,ads.sky,.88,.722);
   panel(p(l-.69),p(l+.14),11.94,16.93,t.monja,.78,.84);
   for(let k=0;k<5;k++){
    let q=p(.32+k*.80,.84);box(q[0],13.46,q[1],.125,.057,.094,0xd7f8ff)
   }
  }else if(i===4){
   panel(a,b,2.68,3.41,t.sanda,.78,.52);
   panel(p(.21),p(.72),4.18,8.45,t.office,1.24,.766);
   panel(p(1.06),p(1.65),5.02,13.77,t.pharma,1.28,.767);
   panel(p(1.89),p(4.09),6.2,7.28,t.reiwa,1.19,.61);
   // Canopy and route indicators seen beneath the bookstore on 0292. No added obstacle on the lane.
   band(a,b,2.54,.62,.39,1.1,0x47454b);
   panel(p(.034),p(2.52),2.61,3.11,t.station,.91,1.511);
   panel(p(2.55),p(l-.054),2.61,3.11,t.chika,1.18,1.511);
   for(let j=0;j<6;j++)wall(p(.16+j*.67,1.19),p(.37+j*.67,1.19),2.509,2.54,0xe9ddbe);
  }else panel(a,b,2.68,3.47,i===1?t.sanda:t.reiwa,.966,.57);
  if(i===1||i===5){
   for(let k=0;k<4;k++){
    let q=p(k*2.1+.09,.55),r=p(k*2.1+.93,.55);
    band(q,r,3.8,8.46,.074,.26,0x24202b);
    for(let j=0;j<3;j++)panel(q,r,3.85+j*2.78,6.48+j*2.78,signStack[(k+j)%8],1.052,.397)
   }
  }
 }
 // Fine tubes, scaffold and the row of lights down the pedestrian lane.
 for(let k=0;k<11;k++){
  let x=-2.09-k*.24,d=-18.6-k*2.95;
  box(x,0,d,.042,6.3,.058,0x464357);
  box(x,6.27,d,.43,.098,.25,k%3?0xf9db99:0xadabff);
  flare(x,6.28,d,2.29,k%2?0xe4cfa8:0xabb7ff,.37);
 }
 // Staggered rooftop hoardings. Their horizontal extents are inferred from 0290.
 function roof(x0,x1,d,lo,hi,tex,gain){
  const mount=21.8;
  let a=[x0,d],b=[x1,d];
  band(a,b,lo-.078,hi-lo+.156,-.46,.403,0x30313b);
  panel(a,b,lo,hi,tex,gain,.029);
  for(let u of [.13,.87]){
   let x=mix(x0,x1,u);
   beam([x,mount,d-.29],[x,lo,d-.32],.055,0x464755);
   beam([x,mount,d-1.57],[x,hi-.06,d-.44],.032,0x545462)
  }
 }
 roof(-4.12,-7.23,-11.35,24.08,26.93,t.uc,1.09);
 roof(-4.38,-6.73,-11.35,23.11,23.97,t.visa,1.06);
 roof(-7.35,-11.96,-11.25,23.49,26.82,t.med,1.03);
 roof(-11.93,-14.61,-11.07,23.17,27.86,t.salonpas,1.16);
 // Blade bridging the upper part of the alley at the left edge of the glass facade.
 band([-14.52,-13.23],[-16.25,-13.23],18.42,2.1,-.27,.263,0x44434a);
 panel([-14.55,-13.23],[-16.22,-13.23],18.48,20.46,t.ikea,1.19,.033);
 // Deep views down two advertising alleys. Alternating side-lit lettering and dark stairwells.
 let variant=0;
 for(let [x,z,w,h] of [[-11.8,-34,6.25,30],[-8.6,-53,7.11,19],[3.2,-94,12.52,37],[8.43,-52,3.18,24],[-9,-85,8.11,32]]){
  variant++;box(x,0,z-3.55,w,h,7.1,0x34313f,true);
  let a=[x+w*.5,z],b=[x-w*.5,z],p=basis(a,b);
  panel(a,b,.2,3.2,shops[1],1.19,.06,7);
  for(let i=0;i<7;i++){
   let low=3.3+i*(h-3.3)/7,hi=low+(h-3.3)/7;
   if((i+variant)%3===1)panel(a,b,low,hi-.066,names[(variant*3+i)%12],.79,.24);
   else panel(a,b,low,hi-.066,[t.lounge,shops[3],t.book,shops[2],glass[1],t.food,t.stage][(i+variant*3)%7],.59,.18,7);
   for(let k=0;k<5;k++){
    let off=k*w*.2;
    band(p(off),p(off+.081),low,hi-low,.285,.09,0x1d1d24);
    if((k+variant+i)%4)band(p(off+.091),p(off+.43),hi-.312,.061,.34,.078,0xffe9bf)
   }
   band(a,b,hi-.095,.115,.156,.21,0x42353d)
  }
  if(variant===4){
   panel(p(.07),p(w-.07),4.6,12.99,t.medic,.93,.53);
   panel(p(.09),p(w-.12),3.1,4.38,extraType('くすり・化粧品','#f7bf44','#292739',246,63),.97,.61)
  }
  const neon=[null,t.led,ads.lime,t.hotel,t.hm,ads.pink][variant];
  if(variant===3){
   panel(p(4.08),p(8.54),h+.13,h+2.04,neon,1.08,.16)
  }else if(variant!==4)panel(a,b,h+.15,h+3+variant*.67,neon,1.14,.16,variant===1||variant===5?3:1);
  if(variant===4){
   panel(p(.04),p(.80),4.77,10.19,extraType('調剤薬局','#212140','#dbe7ff',55,316),1.22,.66)
  }else for(let i=0;i<6;i++)panel(p(.06),p(.93),4+2.3*i,6.2+2.3*i,signStack[i],1.14,.41)
 }
 // A rounded landmark at the end of the avenue. Stripes around the cylinder stay tangent.
 pole(-.42,-76,0,30,4.35,0x534a57,28);
 let drum=(i,z=0)=>[-.42-(4.39+z)*sin(i*.135),-76+(4.39+z)*cos(i*.135)];
 band([-3.24,-71.84],[-7.22,-71.84],17.53,4.39,-.56,.92,0x362e37);
 panel([-3.24,-71.84],[-7.22,-71.84],17.58,21.77,t.hm,1.2,.427);
 for(let i=-8;i<8;i++){
  for(let [y,h,s] of [[25.91,3.77,t.round],[8,7,ads.bloom]]){
   let last=s===t.round?3:8;if(i>=last)continue;
   let face=portion(s,(i+8)/(last+8),(i+9)/(last+8));
   if(lettering.has(s))lettering.set(face,lettering.get(s));
   wall(drum(i,.14),drum(i+1,.14),y,y+h,mul(white,s===t.round?1.39:.91),face)
  }
  for(let y=2.72;y<30;y+=2.36)band(drum(i),drum(i+1),y,.083,.04,.074,0x32293c)
 }
 // The glass concourse seen next to the two curved displays in 0292. Leave the road underneath open.
 const corridor=[[37,-10.5],[65,-12.7],[65,-5.36],[37,-3.23]];
 block(corridor,5.19,10.2,0x272735);
 for(let i=0;i<4;i++){
  let a=corridor[i],b=corridor[(i+1)%4],p=basis(a,b),L=dist(a,b);
  let n=Math.round(L/1.5);
  for(let j=0;j<n;j++){
   let s=j*L/n,e=(j+1)*L/n;
   panel(p(s),p(e),5.82,9.59,portion(t.lounge,(j%10)/10,(j%10+1)/10),j%4===0?1.18:.71,.1,7);
   band(p(s),p(s+.11),5.65,4.12,.097,.14,0x191824);
   wall(p(s+.28,.184),p(e-.19,.184),9.31,9.37,j%3===2?0x77706b:0xf8fbf0);
  }
  for(let h of [5.32,9.73])band(a,b,h,.41,.21,.36,0x514f60)
 }
 let ped=basis(corridor[2],corridor[3]);
 panel(ped(21.62),ped(27.64),8.14,9.39,t.markCity,.84,.38);
 for(let x of [39,55,63])box(x,0,-7,.76,5.22,.82,0x43424e,true);
 box(47,0,-22,10.7,55,15.22,0x151522,true);
 for(let i=0;i<17;i++){
  let y=3.34*i;
  box(44,y,-14.1,1.12,.19,.06,0xf5c982);
  box(45.46,y+.043,-14.1,.91,.17,.06,0xb2865e);
 }
 // Tiled, glass-sided corner pavilion from the last pan of 0290.
 let booth=rect(-10.26,39.34,-6.14,40.65);
 block(booth,.013,.64,0x242433,true);
 cornerPavilion(booth);
 for(let i=0;i<4;i++){
  let a=booth[i],b=booth[(i+1)%4],p=basis(a,b),L=dist(a,b),n=Math.round(L/.67);
  panel(a,b,.08,.612,t.tile,1.17,.087);
  streetGlass(a,b,.64,2.34,.09);
  band(a,b,.59,.082,.052,.146,0x65545d);
  band(a,b,2.34,.344,-.09,.57,0x695568);
  band(a,b,2.287,.039,.15,.18,0xdedcff);
  band(a,b,2.695,.041,-.09,.58,0x928e96);
  for(let j=0;j<=n;j++)band(p(L*j/n),p(L*j/n+.036),.616,1.74,.11,.094,0x68606d);
 }
 let aw=booth[0];
 box(aw[0]+3.62,2.54,40.1,.59,1.93,.69,0x75727a);
 for(let i=0;i<7;i++)box(aw[0]+3.62,3.9+.064*i,39.742,.62,.035,.07,0x222126);
 // Paired hanging flags and lanterns by the crossing.
 for(let [x,d] of [[-21.5,10.43],[15.88,-4.46],[23,-3.88],[9.61,33.31],[-11.74,38.63]]){
  pole(x,d,.03,4.91,.052,0x252328);
  pole(x,d,4.24,.424,.176,0xf4f1d3,10,.215);
  pole(x,d,4.65,.234,.33,0x35323c,10,.089);
  beam([x-1.031,3.93,d],[x+1.031,3.93,d],.028,0x403845);
  for(let s of [-1,1]){
   let u=x+s*.56;
   wall([u-.389,d],[u+.389,d],2.65,3.883,0xcebbc4,s<0?ads.bloom:ads.herb);
   wall([u+.389,d+.033],[u-.389,d+.033],2.65,3.883,0xcebbc4,s<0?ads.bloom:ads.herb)
  }
  flare(x,4.43,d,2.17,0xfff5e7,.66)
 }
}
// Flanking side streets. Select rooms in contiguous runs, leaving a mixture of open and closed businesses.
function afterHours(t){
 for(let j of [1,2,3,4,5,7,8,9,10,11,12,13,14,18,20,21,22,25,26]){
  let [x,d,r,b,h]=backBlocks[j],A=rect(x,d,r,b);
  for(let f=0;f<4;f++){
   let a=A[f],e=A[(f+1)%4],p=basis(a,e),L=dist(a,e);
   if((j===1&&f===2)||(j<10&&f===2))continue;
   const nearby=j===26&&f===1||j===1&&f===1||j===10&&f===0;
   const n=max(1,Math.round(L/3.29));
   for(let y=3.37,storey=0;y<h-1.84;y+=3.16,storey++){
    if(!nearby&&random()>.43)continue;
    let start=floor(random(0,n)),count=floor(random(1,n+1));
    let warm=random()<.47,k=random(.42,1.1),c=warm?0xffdfa8:0xd8e6ff;
    for(let i=0;i<n;i++){
     if((i+n-start)%n>=count)continue;
     let u=.06+i*L/n,v=(i+1)*L/n-.084;
     let lit=k*random(.45,1.11);
     if(nearby&&y<12)lit*=1.24;
     let z=nearby?.825:.188;
     if(!nearby&&j<10&&(u<2.27||v>L-4.75)&&storey<4)continue;
     wall(p(u,z),p(v,z),y,y+1.79,mul(c,lit*.106),null,0,mul(c,lit*.365));
     for(let l=0;l<3;l++){
      let q=u+l*(v-u)*.333;
      wall(p(q,z+.021),p(q+.056,z+.021),y,y+1.8,0x19151c);
      if(random()<.82)wall(p(q+.16,z+.019),p(q+(v-u)*.286,z+.019),y+1.379,y+1.486,mul(c,lit));
      let b=random(.18,.84);
      wall(p(q+.084,z+.027),p(q+random(.31,.91),z+.027),y,y+b,mul(0x242330,lit))
     }
     wall(p(u,z+.035),p(v,z+.035),y+.72,y+.77,0x19161e);
    }
   }
   if(!nearby)continue;
   let m=max(2,Math.round(L/5.75));
   for(let i=0;i<m;i++){
    let u=i*L/m,v=(i+1)*L/m,a=p(u+.097),b=p(v-.082);
    panel(a,b,.17,2.79,shops[(j+i)%4],.91,.77,7);
    band(a,b,2.73,.58,.71,.61,0x35313c);
    panel(p(u+.42),p(v-.42),2.77,3.24,names[(i*3+j)%12],.945,1.36);
    band(a,b,2.696,.031,.79,.19,0xffe9c2);
    for(let k=0;k<4;k++)band(p(u+(v-u)*k/4),p(u+.046+(v-u)*k/4),.12,2.57,.81,.19,0x34333c);
    if((j+i)%3===1)panel(a,b,4.01,7.99,[ads.pink,ads.bloom,t.led][i%3],.7,.99,3)
   }
   for(let y=3.7;y<h-1;y+=2.93)band(a,e,y,.11,.84,.25,0x413b47);
   for(let i=0;i<n;i++){
    let u=i*L/n;
    band(p(u),p(u+.139),3.6,h-3.6,.932,.36,j===26?0x8b946a:0x5e5968);
    band(p(u),p(u+.48),h-.3,.127,.932,.488,j===26?0xc0f984:0xd4cefa)
   }
  }
 }
 // Small luminous strips in the higher side faces instead of identical unbroken black slabs.
 for(let x of [-73,-63,-50,-41]){
  let r=x*.041;
  pole(x,27-r,.32,6.2,.076,0x3d3545,7);
  box(x,6.41,27-r,.39,.138,.46,0xffddac);
  flare(x,6.4,27-r,3.1,0xffecd7,.61)
 }
}
// The intersection marker is hung above the travel lane. The lamp faces the station,
// while camera zero sees only the rear of the housing. Reuse the existing signal atlas.
function plazaDetails(t){
 const x=10.45,d=22.39,h=5.26;
 signal(x,d,h,false,0,true,true);
 const dir=(u,v=0)=>[x-.936*u+.352*v,d+.352*u+.936*v];
 band(dir(-.585),dir(.585),h+.214,.381,-.09,.107,0x31313d);
 panel(dir(-.55),dir(.55),h+.235,h+.57,type('渋谷駅前','#d9ebf8','#1a3760',114,34),.89,.036);
 for(let u of [-.365,.365])beam(point(dir(u),h+.09),point(dir(u),h+.664),.022,0x25252e);
 for(let [i,j] of [[15.58,30.25],[10.12,-1.95]]){
  pole(i,j,0,6.96,.096,0x23212e,8,.065);
  pole(i,j,0,1.036,.157,0x292532);
  for(let u of [-.36,.36]){
   let end=point(dir(u),h+.618),start=[i,6.89,j];
   for(let k=0;k<8;k++){
    const cable=r=>lerp(start,end,r).map((a,n)=>n===1?a-.39*sin(r*PI):a);
    beam(cable(k/8),cable((k+1)/8),.0094,0x242330)
   }
  }
 }
 // A second mast, lit along the vertical edge of the glass and over the right wing.
 const P=coffeePoint;
 for(let j=0;j<8;j++){
  let a=P(.38,.87),c=P(24.36+j,1.47),y=24.81+j*.448;
  box(a[0],y,a[1],.228,.32,.197,0x53566d);
  box(a[0]+.146,y+.052,a[1],.119,.208,.237,0xfffbff);
  flare(a[0]+.23,y+.15,a[1]+.12,2.12,0xc4d4ff,1.24);
  box(c[0],31.109,c[1],.37,.177,.34,0xfff9e9);
  flare(c[0]+.19,31.136,c[1]+.33,3.67,0xbad4ff,1.13)
 }
 // Neon flanks, small blade signs and awnings backing onto the two alleys.
 for(let [x,z,width,level] of [[-6.02,-9.48,.699,1.17],[-12.93,-9.41,.729,1.3],[-16.01,-13.11,.572,1.16],[9.58,-16.5,.88,1.023],[-3.12,-33.22,.964,1.29],[5.95,-31.77,1.04,1.28]]){
  let a=[x+width*.5,z],b=[x-width*.5,z];
  if(x===-12.93)continue;
  if(x===-6.02){
   band(a,b,3.16,8.51,-.57,.42,0x292031);
   panel(a,b,3.22,8.19,extraType('もんじゃ焼','#ad0e2d','#fff0de',54,252),1.11,.042);
   panel(a,b,8.26,11.58,extraType('お好み焼','#a31027','#fff1ea',54,252),1.01,.046);
   continue
  }
  if(x===-16.01){
   band(a,b,2.86,8.12,-.57,.42,0x242431);
   panel(a,b,3.33,7.22,extraType('れいわクリニック','#dbfaff','#274a82',56,321),1.09,.034);
   panel(a,b,7.23,10.84,extraType('三千里','#d46728','#fdf3ec',56,243),1.12,.034);
   continue
  }
  if(x===9.58||x===5.95)continue;
  band(a,b,2.86,12.97,-.57,.42,0x292031);
  pole(x,z-.324,0,15.94,.118,0x2e2634);
  for(let h of [3.19,9.77,15.43])beam([x,h,z-.31],[x-.4,h,z-2.65],.067,0x2a2533);
  band(a,b,2.78,.093,.04,.19,0xd3cae7);
  for(let i=0;i<6;i++){
   const y=3.06+i*2.12,u=signStack[(Math.round(3*x+199)+i)%8];
   panel(a,b,y,y+2.02,u,level*(i%3===0?1.3:.825),.034);
   band(a,b,y+2.026,.043,.041,.15,0x81687c)
  }
  if(x!==-6.02&&x!==-12.93)flare(x,4.996,z+.31,3.86,0xf1b4ff,.53)
 }
 for(let [x,z,h] of [[-3.45,-24.36,6.83],[-14.99,-17.93,6.42],[7.36,-28.22,4.53]]){
  let a=[x+.96,z],b=[x-.96,z];
  band(a,b,.04,h+2.41,-.819,.87,0x383444);
  panel(a,b,.08,2.674,shops[0],1.32,.129,7);
  panel(a,b,2.83,h,ads.pink,1.65,.116,3);
  flare(x,3.69,z+.38,5,0xa9cfff,.76);
  for(let i=0;i<5;i++)wall([x+.74,z+.228],[x-.74,z+.228],h+.28+i*.49,h+.42+i*.49,0xb3d7fa)
 }
}
