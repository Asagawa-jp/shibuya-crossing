// All signs are drawn locally from curves, typography, fills and generated patterns.
function fill(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function label(g,txt,x,y,size,c,maxWidth,face='sans-serif',weight=800){
 g.save();g.font=weight+' '+size+'px '+face;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;
 g.fillText(txt,x,y,maxWidth);g.restore()
}
function grad(g,colors,x,y){let a=g.createLinearGradient(0,0,x,y);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a}
function disc(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function path(g,pts,color,l=1,solid=false){g.beginPath();for(let [x,y] of pts)g.lineTo(x,y);if(solid){g.fillStyle=color;g.fill()}else{g.strokeStyle=color;g.lineWidth=l;g.stroke()}}
function glow(g,x,y,r,c){let t=g.createRadialGradient(x,y,0,x,y,r);t.addColorStop(0,c);t.addColorStop(1,'rgba(0,0,0,0)');fill(g,t,x-r,y-r,2*r,2*r)}
function wristwatch(g){
 for(let y of [-220,152]){
  fill(g,grad(g,['#829933','#deed9b','#b7ca45'],94,0),-85,y,170,68);
  for(let i=0;i<8;i++)fill(g,'#eff8bd88',-82,y+i*8,164,3)
 }
 fill(g,'#6f708a',99,-63,13,31);
 for(let [w,h,tint] of [[210,289,'#576178'],[203,281,'#dae2dc'],[189,267,'#263659'],[174,246,grad(g,['#22d799','#a9e848','#e4e066'],123,60)]]){
  g.beginPath();g.roundRect(-w/2,-h/2,w,h,42);g.fillStyle=tint;g.fill()
 }
 label(g,'10',-19,-28,57,'#fffdf6',103,'Arial',800);label(g,'08',-19,21,57,'#fffdf6',103,'Arial',800);
 label(g,'20',48,-5,23,'#eafff6',45,'Arial',800)
}
function ad(style,w,h,place=tile){return place(w,h,(g,W,H)=>{
 if(style==='bulletin'){notice(g,W,H);return}
 g.scale(W/600,H/800);
 const form=({bloom:.334,mint:.673,tea:.38,sky:3.31,pink:1.28,neon:1.156})[style];
 let L=(txt,y,s,col='#fff',width=530,x=300,f=japanese)=>{
  let ratio=.75/form;
  g.save();g.translate(x,y);g.scale(ratio,1);
  label(g,txt,0,0,min(s,width/ratio/max(1,txt.replaceAll(' ','').length)),col,width/ratio,f,650);
  g.restore()
 };
 if(style==='bloom'){
  // Preserve the street's pre-existing random stream independent of artwork.
  for(let i=0;i<230*3;i++)random();
  fill(g,grad(g,['#080717','#121536','#263d83','#6082da','#fee6c8','#501123','#070814','#05050d'],0,778),0,0,600,800);
  for(let j=0;j<227;j++){
   let x=(j*237.548)%600,y=(j*90.77)%740;
   disc(g,x,y,j%11?.8:2.4,j%3?'#fffed689':'#7f80d9a6')
  }
  const poly=(pts,c)=>path(g,pts,c,0,true);
  // Two original paper birds share a gold ribbon across a night sky.
  function wing(x,y,r,dir,palette){
   g.save();g.translate(x,y);g.scale(r*dir,r);
   let [a,b,c,d,e]=palette;
   for(let i=0;i<10;i++){
    let t=i/9;
    let p=[-165+240*t,221-t*146],q=[345-176*t,86+43*t];
    poly([[3,18],p,[p[0]+45,p[1]-7],[-47,39]],i%2?a:b);
    poly([[16,22],q,[q[0]-47,q[1]+16],[69,38]],i%2?c:d);
    path(g,[[1,15],p],e,.97)
   }
   for(let i=0;i<13;i++){
    let t=i/12,x0=-295+246*t,y0=-92-51*sin(t*3.14);
    poly([[1,15],[x0,y0],[x0+31,y0+33],[38,12]],i%3===0?a:i%3===1?b:c);
    path(g,[[-5,8],[x0,y0]],d,1)
   }
   poly([[-184,-58],[-76,-44],[14,-27],[129,-96],[182,-102],[135,-52],[56,4],[-41,26]],b);
   poly([[-49,31],[96,-28],[189,-61],[129,18],[25,67]],a);
   poly([[-81,26],[27,4],[68,57],[10,99],[-110,66]],e);
   poly([[18,14],[68,57],[10,99]],d);
   poly([[9,-1],[125,-102],[190,-87],[153,-76],[171,-49]],c);
   poly([[141,-102],[258,-80],[140,-74]],e);
   poly([[159,-94],[181,-89],[155,-87]],a);
   g.restore()
  }
  glow(g,461,164,120,'#9c97b896');
  wing(340,268,.98,1,['#080923','#0c184d','#3d5081','#7288bf','#bfc4e1']);
  poly([[0,498],[151,462],[427,442],[600,391],[600,733],[0,729]],grad(g,['#f73520','#efac60','#5d0018','#130d1e'],550,700));
  let flare=g.createRadialGradient(24,655,0,24,655,218);
  flare.addColorStop(0,'#ffdfa4');flare.addColorStop(.65,'#ff643e9c');flare.addColorStop(1,'#ff482000');
  fill(g,flare,0,444,285,228);
  wing(422,537,.67,-1,['#220016','#542233','#c08757','#d6a07f','#ffe3d2']);
  for(let i=0;i<24;i++){
   let x=-100+i*16,y=570+115*cos(i*5.03);
   path(g,[[x,y],[380+85*cos(i),464],[568,411],[468,450],[249,532]],i%4?'#fff3ae8c':'#b9992fbd',i%4+2)
  }
  for(let i=0;i<34;i++){
   let x=i*17,y=531+135*sin(i*6.17);
   path(g,[[x-4,y],[x+4,y]],'#ffefe2',1.5);path(g,[[x,y-3],[x,y+3]],'#ffefe2',1.5)
  }
  g.save();g.translate(270,48);g.transform(1,-.038,-.35,1,0,0);
  label(g,'夜 翔',0,0,39,'#b0aacb',303,'serif',600);g.restore();
  label(g,'L U N A R    F L I G H T',266,74,11,'#928dac',248);
  fill(g,'#0b0d19cd',0,679,600,121);
  for(let [x,y,w,h] of [[39,679,157,60],[221,683,341,33]]){
   g.beginPath();g.roundRect(x,y,w,h,13);g.fillStyle='#e4e2fc';g.fill()
  }
  label(g,'夜 翔',116,712,29,'#382c4c',132,'serif',400);
  label(g,'劇場公開   7月25日（金）',390,702,16,'#1c1c30',292,japanese,600);
  label(g,'夜空を渡る、ふたつの翼。',374,733,13,'#e4e4f1',316,japanese,500);
  label(g,'S H I B U Y A    /    2 0 2 5',300,770,14,'#cac5e2',377,'Georgia',500);
  for(let x of [0,596])fill(g,'#edcecf',x,0,4,800)
 }else if(style==='mint'){
  for(let i=0;i<88*5;i++)random();
  fill(g,grad(g,['#0bfa51','#fffbd3','#f7ffec','#0df488','#08d1be'],137,331),0,0,600,800);
  let surf=[[0,96],[70,133],[222,98],[302,87],[466,119],[535,94],[410,136],[305,147],[265,211],[347,318],[447,398],[600,442],[600,591],[359,650],[0,646]];
  path(g,surf,grad(g,['#074733','#022453','#00486a','#00beab'],430,339),0,true);
  g.save();g.clip();
  for(let i=0;i<660;i++){
   let t=i/660,x=-20+620*t,y=470+105*sin(18*t)-190*sin(2.26*t)+28*cos(349*t);
   path(g,[[x,y],[31,521+197*cos(17*t)],[175,373+76*sin(25*t)],[x*.9,y*1.13]],['#0031768b','#0011419c','#325cbc7e','#43fff331','#0e2d7097','#00679865'][i%6],.64+(i%7)*.4)
  }
  for(let i=0;i<41;i++){
   let x=24+201*(1+sin(i*7.19)),y=376+161*cos(i*8.6);
   path(g,[[x-31,y+42],[x+47,y-51],[x-29,y+15],[x+33,y-38],[x+164,y-61]],i%3?'#0055ad7b':'#0aeafa9d',1+i%4)
  }
  g.restore();
  for(let i=0;i<147;i++){
   let x=i*37%546,y=461-1.07*x+85*sin(i*14.1);
   disc(g,x,y,i%7*.48,'#c4f4ec8f')
  }
  path(g,[[0,420],[126,220]],'#96e8ff',8);
  label(g,'HUAWEI',439,48,22,'#834d51',174,'Arial',600);
  g.save();g.transform(1,0,-.36,1,0,0);label(g,'FIT AI',354,566,88,'#f9f6f7',324,'Arial',500);g.restore();
  fill(g,'#f1f0ee',0,633,600,167);
  label(g,'WATCH FIT 4 Pro',203,691,29,'#455675',359,'Arial',500);
  g.save();g.translate(461,618);g.scale(.59,.51);wristwatch(g);g.restore()
 }else if(style==='tea'){
  fill(g,grad(g,['#c6d6ff','#ffedfd','#bfcfff'],0,800),0,0,600,800);
  label(g,'HUAWEI',300,65,42,'#554880',409,'Arial',600);
  g.save();g.translate(317,423);g.scale(1.53,.74);wristwatch(g);g.restore();
  label(g,'HUAWEI',300,686,76,'#414368',535,'Arial',600);
  label(g,'WATCH  FIT  4  Pro',300,747,31,'#5d6a72',505,'Arial',600)
 }else{
  let sky=style==='sky',neon=style==='neon';
  fill(g,grad(g,sky?['#027be8','#55cef8','#fd8fb3','#3466e8']:neon?['#3b6af5','#77e0fc','#ebcdef','#2152df']:['#ffa2cc','#f7d7ff','#6d89f4','#1966f9'],480,690),0,0,600,800);
  disc(g,348,294,192,'#f8b0cd');disc(g,360,258,146,grad(g,['#ea3388','#ffda98'],440,470));
  for(let j=0;j<8;j++){
   let pts=[[-10,840]];for(let i=-1;i<=61;i++)pts.push([10*i,413+49*j+63*sin(.095*i+j*.9)+28*cos(i*.27+j)]);
   pts.push([630,840]);path(g,pts,['#ac88e2','#6c71d1','#2a64ba','#0f4cc4','#1e3887','#171650','#252066','#0d1f53'][j],0,true)
  }
  for(let i=0;i<28;i++){
   g.strokeStyle='#bafffb9a';g.lineWidth=1.8;g.beginPath();g.ellipse(306,389,298-4*i,110+2*i,-.42+.019*i,0,TAU);g.stroke()
  }
  L(sky?'空の向こう':'光 の 潮 汐',94,68,'#fff');L(sky?'深 夜 展 望 台':'夜  の  音  楽  祭',697,43);
  L('S H I B U Y A    /    0 8 . 2 7',750,24)
 }
})}
const signs={},lettering=new Map();
function extraType(txt,bg,fg,w=320,h=84,font='sans-serif',vertical=h>w*1.85){
 return type(txt,bg,fg,w,h,font,vertical,extraTile)
}
function type(txt,bg,fg,w=320,h=84,font='sans-serif',vertical=h>w*1.85,allocate=tile){
 const id=[txt,bg,fg,w,h,font,vertical,allocate===tile].join('~');
 if(signs[id])return signs[id];
 const fam=font==='sans-serif'?japanese:font,letters=[...txt.replace(/\s+/g,'')];
 const region=allocate(w,h,(g,w,h)=>{
  fill(g,bg,0,0,w,h);
  if(vertical){
   let pitch=.91*h/letters.length;
   letters.forEach((ch,i)=>label(g,ch,w*.50,h*.045+(i+.5)*pitch,.86*min(w,pitch),fg,w*.91,fam,600))
  }else{
   let weight=txt.length>6?500:600;
   g.font=weight+' 100px '+fam;
   const size=min(h*.736,w*.927*100/g.measureText(txt).width);
   label(g,txt,w*.5,h*.518,size,fg,w*.934,fam,weight)
  }
 });
 lettering.set(region,{txt,bg,ratio:w/h,vertical});
 return signs[id]=region
}
function portion(t,a,b,l=0,h=1){return [mix(t[0],t[2],a),mix(t[1],t[3],l),mix(t[0],t[2],b),mix(t[1],t[3],h)]}
const ads={};
function paint(){
 for(let [style,w,h] of [['bloom',400,1024],['neon',900,590],['bulletin',720,360],['mint',424,594],['tea',336,720],['sky',640,460],['pink',442,392]])ads[style]=ad(style,w,h,style==='mint'||style==='tea'?(w,h,draw)=>screenTile(w*1.5,h*1.5,(g,W,H)=>{g.scale(1.5,1.5);draw(g,w,h)}):tile);
 // The corner poster, the column screens: footage artwork, footage crop boxes in tile units.
 {const b=ads.bloom,l=b[0]*4096,t=(1-b[3])*4096,w=(b[2]-b[0])*4096,h=(b[3]-b[1])*4096;
  ads.magnet=screenTile(600,1536,(g,W,H)=>{g.drawImage(atlas,l,t,w,h,0,0,W,H)})}
 shotInto(ads.magnet,'magnet',[0,0,.93,1],'#d9d6de');
 shotInto(ads.mint,'mint',[0,10/594,394/424,1],'#050507');
 shotInto(ads.tea,'tea',[44/336,0,1,1],'tea-side');
 ads.marble=tile(1536,576,(g,w,h)=>{
  fill(g,grad(g,['#29252b','#413d40','#65595e','#756674'],w,0),0,0,w,h);
  glow(g,1353,327,288,'#f1dce4a0');
  for(let i=0;i<32;i++)for(let j=0;j<16;j++){
   fill(g,'rgba(0,0,0,'+random(.04,.15)+')',i*48,j*36,48,36);
   fill(g,'#251f2c',i*48,j*36,1.2,36);fill(g,'#2c2530',i*48,j*36,48,1.2)
  }
  for(let x of [1252,1302]){glow(g,x,35,95,'#f4f3ff');glow(g,x,500,108,'#fffedc')}
 });
 ads.strip=tile(160,768,(g,w,h)=>{
 fill(g,grad(g,['#fcffef','#969598','#5d5962','#99978f','#fff9df'],0,h),0,0,w,h);
 for(let i=0;i<10;i++){let y=i*80;fill(g,'#211e25',0,y,w,4);path(g,[[0,y],[w/2,y+78],[w,y]],'#38303c',1.6)}
 for(let x of [3,76,154]){fill(g,'#2a272f',x,0,6,h);fill(g,'#95928c',x+3,0,2,h)}
 });
}
// Keep the two photographed advertising panels local to the east bank.
function generalAds(){
 ads.lime=ledger('夜の散歩',184,232,(g,w,h)=>{
  fill(g,grad(g,['#203399','#8467b0','#f6a2b1'],0,h),0,0,w,h);
  disc(g,110,61,46,'#fee6c1');
  for(let k=0;k<21;k++){
   let l=84+43*sin(k*13.14)+9*cos(k);
   fill(g,'#1e2548',k*9,h-l,10,l);
   for(let j=0;j<5;j++)if(sin(k+j)>0)fill(g,'#ffce91',k*9+3,h-l+5+9*j,3,4)
  }
  label(g,'夜の散歩',92,193,25,'#ffefec',157,japanese,500);
  label(g,'T O K Y O    2 0 2 5',92,216,9,'#ffdfcc',115)
 });
 ads.herb=ledger('緑茶',128,208,(g,w,h)=>{
  fill(g,grad(g,['#f4eee1','#fdfbea','#baeca3'],0,h),0,0,w,h);
  for(let i=0;i<16;i++){
   let x=64+sin(i*2.5)*51,y=72+39*sin(i*4.71);
   g.beginPath();g.ellipse(x,y,17,5.6,i,0,TAU);g.fillStyle=i%2?'#32683d':'#8cc751';g.fill()
  }
  fill(g,'#fffee3',45,36,38,99);
  label(g,'緑',64,71,31,'#1a5844',33,japanese);label(g,'茶',64,101,31,'#1a5844',33,japanese);
  label(g,'季節の香り',64,175,18,'#2a6940',112,japanese,600)
 })
}
function glassTexture(id){
 return tile(640,768,(g,w,h)=>{
  fill(g,'#08080e',0,0,w,h);
  for(let j=0;j<16;j++){
   let lit=id===0?[1,3,4,7,10,14].includes(j):random()<(id===1?.25:.17);
   for(let i=0;i<16;i++){
    let x=i*40,y=j*48,light=lit&&random()<.77,lum=light?random(.3,1):random(.02,.1);
    g.globalAlpha=lum;fill(g,grad(g,['#1d2130',pick(['#9899a1','#6a7066','#4a4342','#525770']),'#151826'],0,h),x+2,y+3,37,38);
    fill(g,'#181923',x+3,y+17,36,9);
    if(light||random()<.06){
     for(let u=0;u<3;u++)if(random()<.84)fill(g,pick(['#fffde0','#dde7ff','#bbb59c','#eef7fe']),x+4+u*11,y+7+(i%2)*2,8,3);
     fill(g,'#d9dde0',x+2,y+32,21,2)
    }
    g.globalAlpha=1;
    for(let o=0;o<4;o++)fill(g,'#080810',x+o*10,y,1,44);
    fill(g,'#010103',x,y+42,40,5)
   }
  }
 })
}
function shopTexture(j){return tile(512,228,(g,w,h)=>{
 const tone=['#ffd9a7','#fff9ee','#ccd2ff','#ffbb83'][j],color=['#744430','#837269','#3a4163','#713b2c'][j];
 // Preserve the sampler state used for the rest of the street.
 for(let i=0;i<504;i++)random();
 let state=seed;seed=1202+7431*j;
 fill(g,grad(g,['#0a0b13','#181521',color,'#211b21'],0,h),0,0,w,h);
 fill(g,grad(g,['#201e28',tone,'#554b55'],0,h),0,0,w,58);
 fill(g,grad(g,['#141119','#221e25',color,tone],0,h),0,168,w,60);
 for(let x=-120;x<736;x+=60)path(g,[[x,228],[200+(x-200)*.49,161]],'#39273691',1.4);
 for(let v=0;v<3;v++){
  for(let k=0;k<8;k++){
   let x=15+k*73-11*v,y=10+15*v,ww=44-4*v;
   fill(g,'#242432',x-2,y-2,ww+4,6);
   fill(g,tone,x,y,ww,3.5-v*.44);glow(g,x+ww*.5,y+3,36,tone+'78')
  }
 }
 for(let col=0;col<7;col++){
  let x=col*76+2,y=58+random(0,15);
  if(j===1&&(col===2||col===3)){
   fill(g,'#ede3d7',x,44,75,123);
   fill(g,'#8d8281',x,47,73,5);
   for(let u=0;u<3;u++){fill(g,'#a9947a',x+u*26,63,4,104);fill(g,'#a06845',x+u*26,99,27,4)}
   continue
  }
  fill(g,'#241926',x,y-5,74,175-y);fill(g,color,x+2,y,70,174-y);
  for(let r=0;r<4;r++){
   let yy=y+(r+1)*(174-y)/4;
   for(let u=0;u<10;u++){
    let t=x+3+u*6.7,sz=random(7,23),shade=pick(['#982625','#d9a96d','#e6e2c3','#71685b','#34243c','#bbbfa7','#553d39']);
    fill(g,shade,t,yy-sz,5.7,sz);fill(g,'#fff5c882',t+1,yy-sz+2,4,1.4);
    fill(g,'#f4debf8a',t+1,yy-6,4,3)
   }
   fill(g,'#201a1f',x,yy,71,3);fill(g,'#eee3bb',x+5,yy,12,1.8)
  }
  if((j+col)%3===0){
   let top=41+random(0,19);
   fill(g,'#11111b',x+4,top,60,24);fill(g,tone,x+6,top+1,56,20);
   label(g,['新刊','おみやげ','夜の市','純喫茶'][j],x+33,top+12,11,color,49,japanese,600)
  }
 }
 for(let i=0;i<3;i++){
  let x=i===0?0:i===1?368:62+20*j;
  fill(g,'#211923',x,137,113,59);fill(g,color,x,144,113,44);
  for(let k=0;k<10;k++)fill(g,'#2217236a',x+k*11,146,1.6,41);
  fill(g,tone,x,138,113,3);fill(g,'#14101b',x+43,113,26,22);
  fill(g,'#777590',x+45,116,22,13);
  for(let k=0;k<6;k++){let a=x+5+(k>2?49:0)+k*9;fill(g,random()>.6?tone:color,a,121,7,16)}
 }
 for(let x of [129,312,396]){
  let y=85+random(-9,11);
  disc(g,x,y,9,'#1f1c26');path(g,[[x-9,y+12],[x+6,y+9],[x+15,y+18],[x+12,y+58],[x-14,y+58],[x-16,y+21]],'#28232c',1,true)
 }
 fill(g,'#17142052',0,0,w,h);
 for(let i=0;i<13;i++){
  let x=random(0,493);fill(g,pick(['#b9bded14','#24203257','#a8b3f62a']),x,2,random(5,42),218)
 }
 for(let i=0;i<38;i++){
  let x=random(0,w),y=random(81,151),c=pick(['#dbe4ff','#f47677','#edeee2','#879aff']);
  glow(g,x,y,random(2,12),c+'81');disc(g,x,y,random(.6,1.6),c+'b7');
 }
 if(j===1){glow(g,208,66,211,'#f0f2ffbf');fill(g,'#dddfff38',0,0,w,h)}
 for(let x of [0,100,187,258,328,419,506]){
  fill(g,'#100d18',x,0,6,h);fill(g,'#76707e',x+5,0,1.4,h)
 }
 for(let x of [247,269]){
  fill(g,'#201923',x,109,3,42);fill(g,'#cecac3',x+1,109,1,41)
 }
 for(let y of [1,37,207,221]){fill(g,'#15131c',0,y,w,6);fill(g,'#7e7578',0,y,w,1)}
 seed=state
})}
// Stationary lettering on the building, red enamel with an illuminated rim.
function marquee(txt){
 const region=tile(560,144,(g,w,h)=>{
  g.textAlign='center';g.textBaseline='middle';g.font='900 110px Georgia';
  g.shadowBlur=3;g.shadowColor='#ed3b18';
  for(let i=0;i<txt.length;i++){
   let f=(i+.5)/txt.length-.5,xx=280+528*f,yy=66+113*f*f;
   g.save();g.translate(xx,yy);g.scale(.84,1.04);
   g.lineWidth=16;g.strokeStyle='#0c0712';g.strokeText(txt[i],0,0,89);
   g.lineWidth=9;g.strokeStyle='#ffda9a';g.strokeText(txt[i],0,0,89);
   g.lineWidth=3;g.strokeStyle='#ed3d28';g.strokeText(txt[i],0,0,89);
   g.fillStyle='#721018';g.fillText(txt[i],0,0,89);g.restore()
  }
 });
 lettering.set(region,{txt,vertical:false});return region
}
function ledger(name,w,h,fn,vertical=false){
 const t=extraTile(w,h,fn);lettering.set(t,{txt:name,vertical});return t
}
// The small commodity board is lit from a hood above it, with separate enamel characters.
const japanese='"Hiragino Kaku Gothic ProN","Hiragino Sans","Yu Gothic","Noto Sans CJK JP",sans-serif';
function chestnuts(){
 const region=tile(182,642,(g,w,h)=>{
  fill(g,'#211623',0,0,w,h);
  // Uniform enamel albedo. All direct light is evaluated from the fixture in world units.
  fill(g,'#877580',4,3,w-8,h-5);
  fill(g,'#97152b',10,9,w-20,h-18);
  for(let j=0;j<620;j++)fill(g,j%2?'#10061b0d':'#ffe8cc09',11+(j*37)%135,10+j,3+j%20,.78);
  for(let y=11;y<628;y+=14)for(let x of [10,w-11]){disc(g,x,y,2.5,'#ac8c86');disc(g,x-1,y+1,1.1,'#2e1522')}
  g.shadowBlur=0;
  label(g,'名 物',91,71,53,'#fffdf2',145,japanese,800);
  g.shadowBlur=0;
  for(let [i,ch] of [...'天津甘栗'].entries()){
   const y=162+126*i;
   label(g,ch,94,y+5,115,'#210d17',139,japanese,600);
   label(g,ch,90,y,115,'#ecdcce',139,japanese,600)
  }
 });
 lettering.set(region,{txt:"名物 天津甘栗",vertical:true});return region
}
function notice(g,w,h){
 fill(g,grad(g,['#7ab1f1','#c8dafe','#e3dcff'],w,h),0,0,w,h);
 for(let x=0;x<w;x+=14)fill(g,x%28?'#2656a112':'#dfe9ff38',x,0,8,h);
 fill(g,'#69afe59a',8,8,w*.46,64);
 label(g,'渋谷区からのお知らせ',172,39,23,'#f9f9ff',308,japanese,500);
 fill(g,'#eeeeff',14,87,692,176);fill(g,'#d7dfff',5,277,711,78);
 disc(g,112,173,77,'#dd114e');disc(g,112,173,59,'#f7f1ff');
 fill(g,'#444674',89,156,22,58);fill(g,'#575b86',94,134,12,24);
 fill(g,'#444674',123,174,25,39);path(g,[[65,120],[165,226]],'#e41158',19);
 g.strokeStyle='#c3266d';g.font='bold 55px '+japanese;g.lineWidth=6;g.textAlign='center';g.textBaseline='middle';
 g.strokeText('路上飲酒禁止',442,147,405);g.fillStyle='#ffdaef';g.fillText('路上飲酒禁止',442,147,405);
 label(g,'NO DRINKING ON THE STREET',442,219,28,'#b9306e',465,'sans-serif',600);
 label(g,'午後6時から翌朝5時までの間',360,302,20,'#415089',380,japanese,500);
 label(g,'Drinking alcohol will be banned',360,335,13,'#53658f',340,'sans-serif',400);
}

function roofPoster(){
 const region=tile(464,324,(g,w,h)=>{
  fill(g,'#d2d9ec',0,0,w,h);
  for(let x=0;x<w;x+=46)fill(g,'#4a5a8111',x,0,1,h);
  label(g,'すべての人に',232,75,47,'#254a83',368,japanese,600);
  label(g,'インターネット',232,133,43,'#2e4d7d',341,japanese,600);
  g.save();g.translate(232,228);g.scale(1.37,1);
  label(g,'GMO',0,0,99,'#254782',249,'Arial',750);g.restore();
 });
 lettering.set(region,{txt:'すべての人に インターネット GMO'});return region
}
function stationPosters(j){
 const tag='龍角散 ダイレクト';
 const region=tile(264,174,(g,w,h)=>{
  const wash=['#a05265','#335070','#9d4152','#73333d'][j];fill(g,wash,0,0,w,h);
  if(j===3){
   label(g,'水なしで飲む、のどに直接うるおう',132,49,12,'#f4e1d9',226,japanese,500);
   label(g,'龍角散ダイレクト',132,94,65,'#dad2d6',241,japanese,500)
  }else{
   label(g,'龍角散',132,59,49,'#f9efe8',161,japanese,500);
   label(g,'ダイレクト',132,106,37,'#ede4df',193,japanese,500)
  }
 });
 lettering.set(region,{txt:tag});return region
}
// A panoramic landscape fades between the two LED screens.
function duskArtwork(){
 const sheet=document.createElement('canvas');sheet.width=512;sheet.height=1536;
 const g=sheet.getContext('2d'),sky=g.createLinearGradient(0,0,0,1536);
 for(let [u,c] of [[0,'#0379f2'],[.21,'#08aaff'],[.34,'#40b4fd'],[.46,'#75b8f8'],[.556,'#e5def4'],[.61,'#9593da'],[.674,'#5591d5'],[.727,'#b8addc'],[.832,'#fbb7c8'],[1,'#5096ed']])sky.addColorStop(u,c);
 fill(g,sky,0,0,512,1536);
 for(let i=0;i<110;i++){
  let y=210+(i*131)%1080;
  path(g,[[-11,y],[241,y-9+sin(i)*5],[529,y-18]],i%3?'#efecff08':'#0036930b',i%8+1)
 }
 let ridge=[[0,1256],[37,1237],[85,1209],[142,1174],[198,1135],[256,1104],[284,1089],[306,1089],[331,1103],[373,1131],[460,1174],[512,1198],[512,1536],[0,1536]];
 path(g,ridge,grad(g,['#100f68','#194cba','#2454c9'],319,1536),0,true);
 for(let j=0;j<40;j++){
  let x=288+(j%17)*1.9,y=1094+(j%4);
  path(g,[[x,y],[x+9*sin(j*11),y+19],[x+144*sin(j*3),y+167]],j%5?'#0c318c32':'#9fb4ea41',1+j%4)
 }
 for(let i=0;i<4;i++){
  let line=[[0,1536]];for(let j=0;j<=64;j++)line.push([j*8,1270+i*53+33*sin(j*.145+i*5)+18*sin(j*.054+i*12)+2*sin(j*32)]);
  line.push([512,1536]);path(g,line,['#0f46a7','#17408f','#12397d','#0d275d'][i],0,true)
 }
 const map=new T.CanvasTexture(sheet);
 // Footage sky and Fuji, placed where each column screen samples the panorama (mean drift of the pan).
 onShot('dusk-top',img=>{g.drawImage(img,0,92,512,579);map.needsUpdate=true});
 onShot('dusk-bottom',img=>{g.drawImage(img,72,740,329,710);map.needsUpdate=true});
 return map
}
