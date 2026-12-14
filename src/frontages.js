// Shop infill on existing street walls. Measurements use the local wall tangent and outward normal.
// The glazing is inset relative to the frames. All projecting furniture starts above head height.
function frontages(t){
 const colors=[0x932d34,0xb36b40,0x284764,0x255344,0x343c64,0x624534,0x624364,0x2f5059];
 const roomLight=[0xffd08e,0xffe3bc,0xd9eaff,0xffebc2,0xe6d9ff,0xffc397,0xffe5d4,0xfff6ce];
 const menus=[
  [t.food,names[4],names[8],names[9]],[names[1],names[6],t.coffee],
  [names[2],names[10],t.title],[t.grocery,names[0],names[3]],
  [t.sky,t.upper,names[5]],[names[8],names[9],names[4]],
  [t.book,t.stage,names[11]],[names[7],names[0],names[2]]
 ];
 // The signed tangent determines the reading direction. Positive offsets point out of each block.
 function street(a,b,id,district,upper=2,ends=0){
  let state=Math.imul(87317,id+49)>>>0;
  function rand(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
  const L=dist(a,b),p=basis(a,b),n=max(1,Math.round(L/(district===4?7.15:5.97)));
  const pane=(x,v,y,h,z,c,uv=null,mode=1,top=null)=>wall(p(x,z),p(v,z),y,y+h,c,uv,mode,top);
  const soffit=(x,v,y,z1,z2,c)=>slab([p(x,z1),p(v,z1),p(v,z2),p(x,z2)],y,c);
  const face=(x,v,y,h,z,c,depth=.075)=>{
   pane(x,v,y,h,z,c);soffit(x,v,y,z-depth,z,mul(c,.58));
   for(let u of [x,v])wall(p(u,z-depth),p(u,z),y,y+h,mul(c,.7))
  };
  function lantern(q,y,c){
   // Glazed paper lanterns with black caps and a thin hanger.
   const [x,d]=p(q,.561);
   pole(x,d,y+.235,.12,.014,0x2d2428,4);
   pole(x,d,y,.247,.115,mul(c,1.19),7,.103);
   for(let h of [y-.027,y+.238])pole(x,d,h,.036,.084,0x30242b,6)
  }
  function blade(q,v){
   const top=5.85+rand()*1.78,bottom=top-1.66,sgn=signStack[v%8];
   for(let h of [bottom+.13,top-.18])wall(p(q,.04),p(q,.76),h,h+.054,0x675361);
   // Two separate prints on either side of the metal box, readable from both ends.
   pane(q-.063,q+.063,bottom,1.66,.788,0x41434d);
   pane(q-.05,q+.05,bottom+.09,1.48,.794,v%2?0xf5d89c:0xb2edff);
   for(let s of [-1,1]){
    let x=q+s*.062;
    let l=p(x,s<0?.24:.772),r=p(x,s<0?.772:.24);
    wall(l,r,bottom,top,0x1c1d24);
    panel(l,r,bottom+.035,top-.035,sgn,1.22,.013)
   }
  }
  // Vary bay widths while preserving the actual ends of each wall.
  let prev=.036,last=-1;
  for(let k=0;k<n;k++){
   const u=prev,v=k+1===n?L-.036:(k+1+rand()*.21-.105)*L/n;
   prev=v;
   const w=v-u,mid=(u+v)*.5;
   let kind=(k===0?district:floor(rand()*8));
   if(kind===last)kind=(kind+3)%8;
   last=kind;
   const food=kind===0||kind===5,hotel=kind===4,book=kind===2,mart=kind===3,theatre=kind===6;
   const accent=colors[kind],lamp=roomLight[kind];
   const joinery=food?0x492d29:hotel?0x947151:mart?0x577378:0x3d3944;
   const tint=food?0xffe3c5:book?0xebeaff:hotel?0xfff3dd:0xf5f3ff;
   const open=.87+rand()*.45;
   const img=[t.cafe,shops[0],shops[0],shops[1],t.lounge,shops[3],shops[2],shops[k%3]][kind];
   const crop=img===t.cafe||img===t.lounge?.28+rand()*.17:.78+rand()*.2;
   const start=rand()*(1-crop),uv=portion(img,start,start+crop,.028,.99);
   const entryLeft=rand()<.48;
   const door=entryLeft?u+.23:v-1.54;
   pane(u,v,.02,2.52,.234,joinery);
   pane(u+.086,v-.086,.19,2.298,.243,mul(tint,open*(hotel?1.58:1.06)),uv,7);
   pane(door,door+1.32,.107,2.24,.253,mul(tint,open*.865),portion(shops[hotel?1:kind%4],.36,.64,.018,.967),7);
   for(let m of [door,door+.65,door+1.3])pane(m,m+.041,.076,2.339,.271,joinery);
   for(let m of [door+.589,door+.727])pane(m,m+.024,.875,.424,.285,0xd8bc98);
   let v0=entryLeft?door+1.38:u+.1,v1=entryLeft?v-.1:door-.055;
   let panes=max(2,Math.round((v1-v0)/(food?1.02:1.73)));
   for(let j=1;j<panes;j++){
    let q=mix(v0,v1,j/panes);
    pane(q-.023,q+.023,.16,2.33,.266,joinery);
    pane(q+.018,q+.028,.17,2.31,.274,0xa89a92)
   }
   pane(u+.033,v-.033,2.075,.047,.276,joinery);
   pane(v0,v1,.15,food?.48:.18,.277,mul(white,food?.47:.76),portion(t.tile,.074,.78,.21,.73));
   face(u,u+.11,.05,2.435,.297,joinery,.117);
   if(k+1===n)face(v-.11,v,.05,2.435,.297,joinery,.117);
   // Partial field of light under a projecting sign cabinet. The interior has its own exposure.
   face(u+.003,v-.003,2.465,.766,.409,food?0x342129:hotel?0x24222b:0x292939,.251);
   let signs=menus[kind],name=signs[floor(rand()*signs.length)];
   let aspect=name===t.upper?10.71:name===t.title||name===t.coffee?8.38:name===t.sky?5.62:4.26;
   let sw=min(w-.41,aspect*(.445+rand()*.229)),sh=sw/aspect;
   pane(mid-sw/2,mid+sw/2,2.86-sh*.5,sh,.424,mul(white,1+rand()*.23),name);
   pane(u+.078,v-.078,3.183,.053,.433,mul(accent,1.49));
   // Alternate fabric awnings, glass canopies, grilles and individually lit hotel entries.
   if(food||kind===1){
    let l=u+.114,r=v-.114,c=food?accent:0x706055;
    quad(point(p(l,.735),2.313),point(p(r,.735),2.313),point(p(r,.416),2.583),point(p(l,.416),2.583),c,null,0,mul(c,1.44));
    pane(l,r,2.214,.1,.735,c);
    pane(l,r,2.228,.014,.741,0xdac7b6);
    for(let m=0;m<3;m++){
     let q=door+.059+.406*m;
     pane(q,q+.389,1.856+rand()*.025,.406,.311,mul(accent,1+rand()*.26));
     pane(q+.133,q+.269,2.004,.036,.319,0xdac7b6)
    }
    if(food){
     lantern(door+.255,2.141,kind?0xffd484:0xff5635);
     lantern(door+1.063,2.141,kind?0xffdc9c:0xff6947)
    }
   }else if(hotel){
    // Overhead entry slab, edge illumination, fluted brass divider and two wall sconces.
    face(u+.08,v-.08,2.383,.114,.767,0x694f43,.528);
    pane(u+.11,v-.11,2.413,.032,.769,0xffdda8);
    for(let m=0;m<5;m++){
     let q=(entryLeft?v1-.674:v0)+.128*m;
     pane(q,q+.048,.14,2.28,.292,0xa68b69)
    }
    for(let m of [door-.061,door+1.389])pane(m-.039,m+.039,1.21,.621,.303,0xffdfa0)
   }else{
    pane(u+.06,v-.06,2.47,.076,.417,mart?0x9dffdf:lamp);
    if(theatre||book){
     let q=entryLeft?v1-.947:v0+.087;
     face(q-.039,q+.873,.495,1.49,.286,0x1f1828,.04);
     pane(q,q+.838,.541,1.397,.294,mul(white,open),[ads.bloom,ads.herb,ads.pink,ads.lime][(id+k)%4])
    }
   }
   for(let m=0;m<3;m++){
    let q=u+w*(m+.38)/3;
    pane(q,q+.29,2.375,.06,.387,mul(lamp,.93+rand()*.33))
   }
   if(!upper)continue;
   let left=max(u+.111,ends?2.35:.12),right=min(v-.111,L-(ends?4.87:.12));
   if(right-left<1.38)continue;
   if((id+k)%3===1&&right-left>2.1)blade(left+.39,id+k);
   // Vary occupancy, number of storeys and window spacing per tenant.
   for(let s=0;s<upper;s++){
    if(s>0&&rand()<(s>2?.56:.34))continue;
    let base=3.57+3.16*s,span=right-left,lit=rand()>.231;
    const cafe=(s===0&&(food||kind===1||kind===5))||rand()>.79;
    let mat=cafe?t.cafe:t.lounge;
    let start=rand()*.53,len=min(.98-start,span/13);
    let c=cafe?0xffddbb:hotel?0xffe4b8:0xd8eaff;
    let power=(lit?.79+rand()*.48:.246)*(s>2?.773:1);
    let m=max(1,Math.round(span/(hotel?2.49:1.57)));
    pane(left,right,base,2.26,.315,mul(c,power),portion(mat,start,start+len,.028,.978),7);
    pane(left,right,base-.079,.144,.411,joinery);
    pane(left,right,base+1.67,.047,.354,0x2a2836);
    for(let i=0;i<m;i++){
     let a=left+i*span/m,b=a+span/m;
     pane(a,a+.066,base,2.28,.373,joinery);
     if(lit&&rand()>.21)pane(a+.156,b-.157,base+1.991,.075,.34,mul(c,power*(cafe?.74:.98)));
     if(hotel||rand()<.214){
      let q=a+(b-a)*(.32+rand()*.4);
      pane(a+.073,q,base+.11,2.15,.344,mul(c,power*.387),null,1,mul(c,power*.58))
     }
    }
    if(s===0&&(hotel||cafe)){
     pane(left,right,base+.81,.049,.643,0x8a8188);
     pane(left,right,base+.289,.036,.643,0x59505b);
     for(let i=0;i<=m;i++){
      let q=left+(span-.039)*i/m;
      pane(q,q+.034,base,.85,.639,0x6a5e66)
     }
     soffit(left,right,base-.062,.294,.68,0x302937)
    }
   }
  }
 }
 // Rectangular footprint edges 0/2 face -D/+D, 1/3 face +X/-X.
 // Keep the existing 0/6 corners, the three afterHours shopfronts and all large screens.
 const runs=[
  [1,'023',0],[2,'012',2],[25,'0123',3],[26,'023',1],
  [3,'0123',4],[4,'0123',0],[5,'123',2],[7,'0123',5],[8,'123',4],[9,'23',1],
  [18,'0123',3],[19,'023',0],[20,'03',6],[23,'123',4],[24,'123',1],
  [10,'12',2],[11,'01',1],[12,'01',4],[13,'013',6],[14,'013',0],[15,'01',5],[16,'0123',3],
  [17,'023',6],[21,'0123',1],[22,'013',4]
 ];
 for(let [id,edges,kind] of runs){
  let [x,d,r,b]=backBlocks[id],A=rect(x,d,r,b);
  for(let s of edges){
   let i=+s,a=A[i],e=A[(i+1)%4],top=id<9&&i===2?0:3;
   // Leave the auxiliary service tower on the north side of block 8 unobstructed.
   if(id===8&&i===2)e=[53,b];
   if(id===8&&i===3)e=[x,-40.91];
   if(id===7&&i===1)e=[r,-50.09];
   if(id===7&&i===2)a=[39.9,b];
   street(a,e,10+4*id+i,(kind+3*i)%8,top,id<9)
  }
 }
 // The long wall on the back of the mall and the bridge approach, away from the gateway screens.
 street([-9,65],[-33,65],311,4,4);
 street([-35,65],[-60,65],312,0,3);
 street([-.55,74],[-.55,87],314,3,3);
 street([-.55,87],[-10,87],315,1,2);
 street([8.25,89],[14.4,85],318,0,2);
 street([14.4,85],[19,87],319,1,3);
 street([19,102],[8.25,102],320,3,2);

 street([-27,124],[-27,106],322,5,3);
 street([-3,124],[-27,124],323,7,2);
 street([8.25,102],[8.25,89],316,2,3);
 street([20.2,104],[20.2,82],317,5,3);
}
