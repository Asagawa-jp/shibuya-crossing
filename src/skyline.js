// Beyond the surveyed crossing: fictional office, hotel and shopping blocks.
// Dimensions use the same X,D coordinates and metres as blocks.js. Every lot
// has a closed roof and a full perimeter, including faces away from the crossing.
function skyline(){
 const old=seed;seed=740612;
 batch();
 const sectors=new Map(), towers=[];
 const panes=[0xd9e6ff,0xc0cfea,0xb9bbce,0xd6d1b7,0xffd49c,0xc8eae7];
 const facade=[0x292532,0x222938,0x25202b,0x152335,0x1a1e2a,0x2f2a30];
 const crowns=[0x7086ba,0xb8987c,0xc9d3e1,0x7986a9,0x678799];
 // Parcels are set back independently on each side of the street grid.
 function lot(l,f,r,b,height=0,close=false){
  let dx=r-l,dz=b-f,slack=close?.83:Math.min(11,dx*.19,dz*.2);
  l+=random(.28,slack);f+=random(.28,slack);r-=random(.28,slack);b-=random(.28,slack);
  let x=.5*(l+r),d=.5*(f+b),w=r-l,t=b-f;
  let h=height||random(close?21:31,close?65:101);
  let central=false;
  if(f>100){
   // Keep the low strip of sky along the bridge axis visible from camera zero.
   let side=Math.max(0,l,-r)/b;
   if(side<.94){
    central=true;
    let limit=f*(.129+.176*smooth(.087,.35,side)+.091*smooth(.41,.72,side));
    h=min(h,limit*random(.66,.97));
   }
  }
  const solid=close&&l<143&&r> -143&&f<181&&b> -136;
  let key=floor(x/142)+':'+floor(d/143);
  if(!sectors.has(key))sectors.set(key,[]);
  sectors.get(key).push({x,d,w,t,h,close,solid,central});
 }
 // The innermost shop fronts continue the existing side streets. Keep the two
 // transverse carriageways and the central through road free of footprints.
 const ends=[[-107,-79],[-72,-43],[-34,-8],[17,45],[51,77],[87,109]];
 for(let [l,r] of [[-145,-114],[116,146]]){
  for(let [f,b] of [[-132,-108],[-101,-76],[-67,-43],[-36,-7],[7.5,15.9],[38,66],[74,99],[111,145],[157,183]])
   lot(l,f,r,b,0,true);
 }
 for(let [l,r] of ends){
  lot(l,-134,r,-110,0,true);
  lot(l,157,r,182,0,true);
 }
 // Tower clusters punctuate the second and third streets out from the core.
 const high=new Map([
  ['-1:0:5',134],['-1:1:6',181],['-1:1:3',215],['-1:2:8',159],
  ['-1:3:4',191],['-1:3:9',225],['-1:1:9',196],
  ['1:0:6',148],['1:1:4',202],['1:2:6',172],['1:2:2',218],
  ['1:2:9',183],['1:3:7',219],['1:3:1',154],['1:0:3',141]
 ]);
 const strips=[[161,220],[239,301],[316,379],[399,478]];
 const rows=[[-488,-406],[-388,-323],[-309,-249],[-234,-159],[-147,-88],[-77,-9],
             [40,87],[101,147],[161,222],[241,303],[319,381],[396,474]];
 function parcel(l,f,r,b,H){
  if(H){lot(l,f,r,b,H);return}
  let mx=.5*(l+r),md=.5*(f+b);
  if(random()<.55){
   if(random()>.5){lot(l,f,mx-3,b);lot(mx+3,f,r,b)}
   else{lot(l,f,r,md-3);lot(l,md+3,r,b)}
  }else lot(l,f,r,b)
 }
 for(let side of [-1,1])for(let [i,[a,b]] of strips.entries()){
  let l=side<0?-b:a,r=side<0?-a:b;
  for(let [j,[f,z]] of rows.entries()){
   if(hypot((l+r)*.5,(f+z)*.5)>537)continue;
   parcel(l,f,r,z,high.get(side+':'+i+':'+j))
  }
  // Successively smaller shop buildings partway down the transverse street.
  if(!i)for(let k=0;k<2;k++)lot(l+k*30,7.3,l+k*30+24,15.9,random(17,29));
  else lot(l,-1,r,28,random(29,68))
 }
 for(let [i,[l,r]] of [[-146,-78],[-67,-9],[18,74],[83,148]].entries()){
  for(let [j,[f,z]] of [...rows.slice(0,4),[196,233],[249,320],[338,411],[433,502]].entries()){
   let h=(i===0&&j===2)?187:(i===2&&j===1)?214:(i===3&&j===3)?142:0;
   parcel(l,f,r,z,h)
  }
 }
 // Ends of distant vistas, well beyond the playable road network.
 lot(-6,-490,16,-433,107);lot(-6,464,14,497,54);
 function outline(x,d,w,t,s){
  const a=x-w*.5,b=x+w*.5,u=d-t*.5,v=d+t*.5;
  if(s<.25)return rect(a,u,b,v);
  return [[a+s,u],[b-s,u],[b,u+s],[b,v-s],[b-s,v],[a+s,v],[a,v-s],[a,u+s]];
 }
 function retail(a,b,c){
  let L=dist(a,b),p=basis(a,b);
  if(L<3.45){wall(p(0,.03),p(L,.03),.21,3.5,c);return}
  let n=Math.max(1,Math.round(L/6.5));
  band(a,b,3.61,.195,.08,.61,0x262531);
  for(let i=0;i<n;i++){
   let s=L*i/n,e=L*(i+1)/n,k=random();
   panel(p(s+.12),p(e-.12),.13,2.89,pick(shops),k<.19?.28:random(.71,1.15),.049,7);
   band(p(s+.02),p(s+.19),.04,3.57,0,.18,c);
   if(k>.14){
    let mid=(s+e)*.5,w=min(1.25,(e-s)*.44);
    panel(p(mid-w),p(mid+w),2.94,3.53,pick(names),random(.66,1.24),.112);
    wall(p(mid-w,.59),p(mid+w,.59),3.56,3.6,pick(panes));
   }
  }
 }
 function build(o){
  let {x,d,w,t,h,close,solid,central}=o;
  let col=pick(facade),trim=pick(crowns),height=h>125,style=floor(random(0,5));
  let bevel=(style===1||style===4)?min(w,t)*random(.105,.254):0;
  let base=outline(x,d,w,t,bevel),lit=pick(panes),stack=style===3||height;
  let top=stack?h*.77:h;
  // Glass modules span several storeys. Bright fragments sit on the actual
  // facade planes, so they disappear behind the reveals at a corner.
  function volume(P,lo,hi,atGround=false){
   block(P,lo,hi,col,atGround&&solid);
   for(let i=0;i<P.length;i++){
    const a=P[i],b=P[(i+1)%P.length],p=basis(a,b),L=dist(a,b);
    const outward=p(L*.5,1),mid=p(L*.5);
    let seen=close||((outward[0]-mid[0])*mid[0]+(outward[1]-mid[1])*mid[1]<193);
    let brightness=random(.47,.88)*(central?.66:1);
    let store=close&&atGround;
    if(store)retail(a,b,mul(col,1.58));
    let y0=store?4.13:lo+.35;
    if(hi-y0<1.5)continue;
    let modules=Math.ceil((hi-y0)/54);
    for(let j=0;j<modules;j++){
     let u=mix(y0,hi,j/modules),v=mix(y0,hi,(j+1)/modules)-.35;
     let uv=portion(pick(glass),0,Math.min(1,L/36),0,Math.min(1,(v-u)/48));
     wall(p(.15,.08),p(L-.15,.08),u,v,mul(white,brightness),uv,central?1:10,mul(white,brightness*1.21));
    }
    if(!seen||L<3)continue;
    let pitch=style===4?3.07:3.69;
    for(let y=y0+.45;y<hi-.98;y+=pitch){
     if(close||style===2){
      wall(p(0,.141),p(L,.141),y-.42,y-.19,mul(col,1.38));
     }
     if(random()>(central?.16:style===4?.59:.42))continue;
     let span=random(.08,style===2?.95:.58)*L,s=random(.15,L-span-.16);
     let tint=mul(random()<.7?lit:pick(panes),random(.44,1.13)*(central?.55:1));
     let count=min(close?6:3,Math.ceil(span/3.2));
     for(let k=0;k<count;k++){
      let at=s+k*span/count;
      wall(p(at,.163),p(at+span/count*.853,.163),y,y+(style===4?.82:.43),tint,null,0,mul(tint,.67));
     }
    }
    if(height||close){
     let step=style===1?2.24:5.23;
     for(let u=.21;u<L;u+=step){
      if(close)band(p(u-.062),p(u+.062),y0,hi-y0,.11,.133,mul(col,1.56));
      else wall(p(u-.088,.205),p(u+.088,.205),y0,hi,mul(col,1.47))
     }
    }
    if(height&&L>12){
     for(let k=0;k<3;k++){
      let u=1.27+.44*k;
      wall(p(u,.297),p(u+.184,.297),max(y0,hi-39),hi-.36,mul(trim,.73+k*.25))
     }
     wall(p(0,.19),p(L,.19),hi-1.33,hi-.82,trim);
     if(style===0||style===3)wall(p(.07,.23),p(.39,.23),y0,hi,mul(trim,.64));
    }
   }
  }
  volume(base,0,top,true);
  if(stack){
   let q=style===3?.71:.864;
   volume(outline(x,d,w*q,t*q,bevel*q),top,h);
  }
  let crownW=w*random(.26,.52),crownD=t*random(.28,.56),crownH=height?random(5,9):random(1.28,3.94);
  box(x,h,d,crownW,crownH,crownD,mul(col,1.24));
  if(close||height){
   for(let k=0;k<3;k++)box(x+(k-1)*crownW*.26,h+crownH,d,crownW*.17,.67,crownD*.64,0x32323f);
  }
  if(height){
   let reach=random(4.1,9.2);
   if(style===1||style===2){
    let y=h+crownH+.4;
    for(let z of [-1,1]){
     let a=d+z*crownD*.45;
     beam([x-crownW*.49,y,a],[x+crownW*.47,y+reach*.67,a],.26,trim);
     beam([x+crownW*.47,y,a],[x+crownW*.47,y+reach*.67,a],.26,trim)
    }
   }
   pole(x,d,h+crownH,reach,.21,0x373443,5,.088);
   box(x,h+crownH+reach,d,.69,.65,.69,0xff193b);
   for(let k of [-1,1])box(x+k*crownW*.43,h+crownH+.1,d-crownD*.47,.42,.36,.42,0xb32339)
  }
  towers.push([x,d,h,w,t,+solid]);
 }
 for(let [key,lots] of sectors){
  for(let o of lots)build(o);
  let group=batch();if(group)group.name='skyline '+key;
 }
 if(isTest)window.skylineInfo={buildings:towers,sectors:sectors.size};
 seed=old;
}
