// Cross-section model in metres. Local +Z is the front. Ring normals are smoothed within a garment.
function human(id,near,remote=false){
 const pos=[],shade=[],part=[],indices=[],N=near?(mobile?12:16):7;
 const female=id%2===1,coat=[3,6,11,14].includes(id),skirt=[1,5,11,15].includes(id),
 slim=female?.89:1,pack=[0,3,8,12].includes(id),strap=[1,4,7,10,13].includes(id),cap=[2,9].includes(id),
 longHair=[1,5,11,15].includes(id),bun=[3,13].includes(id),mask=[4,11,14].includes(id),
 phone=[2,5,10,13].includes(id),suit=[4,6,7,14].includes(id),tote=[6,9,15].includes(id);
 const hair=[0x17131b,0x23191c,0x13131a,0x171218,0x1c1821,0x47312a,0x181721,0x2c1e1e][id%8];
 // Materials 1-3 use instance colours, 4 hair, 5 skin with face map, 6 emissive phone glass.
 function rings(rows,c,bone=0,factor=1,n=N,deform=null,mat=0){
  let from=pos.length/3;if(!near)n=min(7,n);
  if(typeof c==='number'&&c>0&&c<=3){mat=c;c=white}
  for(let i=0;i<rows.length;i++){
   let [y,rx,rz,x=0,z=0,v=1]=rows[i];
   for(let j=0;j<n;j++){
    let t=j*TAU/n,s=sin(t),k=cos(t),a=[x+s*rx,y,z+k*rz,1];
    if(deform)deform(a,t,s,k,i);
    pos.push(...a.slice(0,3));part.push(bone);
    shade.push(...mul(c,factor*v*a[3]),mat);
    let u=from+i*n+j,r=from+i*n+(j+1)%n;
    if(i)indices.push(u-n,r-n,u,r-n,r,u);
   }
  }
  for(let b of [0,rows.length-1]){
   let i=from+b*n,cnt=pos.length/3,a=[0,0,0];
   for(let j=0;j<n;j++)for(let l=0;l<3;l++)a[l]+=pos[(i+j)*3+l]/n;
   pos.push(...a);part.push(bone);shade.push(...mul(c,factor*(b?.96:.62)),mat);
   for(let j=0;j<n;j++){
    let u=i+j,v=i+(j+1)%n;
    if(b)indices.push(cnt,u,v);else indices.push(cnt,v,u)
   }
  }
 }
 function bead(x,y,z,rx,ry,rz,c,bone=0,bright=1,n=9){
  rings([[-1,.13],[-.68,.75],[0,1],[.68,.75],[1,.13]].map(([v,r])=>[y+ry*v,rx*r,rz*r,x,z]),c,bone,bright,n)
 }
 function cord(a,b,width,col,j=0){
  let axis=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize(),
  s=new T.Vector3().crossVectors(axis,abs(axis.x)>.85?new T.Vector3(0,1,0):new T.Vector3(1,0,0)).normalize(),
  v=new T.Vector3().crossVectors(axis,s),i=pos.length/3;
  for(let k=0;k<2;k++)for(let r=0;r<5;r++){
   let t=r*TAU/5,q=new T.Vector3(...(k?b:a)).addScaledVector(s,width*cos(t)).addScaledVector(v,width*sin(t));
   pos.push(...q.toArray());shade.push(...(col===3?[.98,.91,.94,3]:[...rgb(col),0]));part.push(j);
   if(k){let m=i+r,l=i+(r+1)%5;indices.push(m,l,m+5,l,l+5,m+5)}
  }
 }
 // A fully rigged low-poly body for far pavements, still animated through both knees and elbows.
 if(remote){
  for(let s of [-1,1]){
   let x=s*.092;
   rings([[.09,.057,.069,x],[.49,.073,.074,x],[.91,.098,.092,x]],2,s,1,4);
   rings([[.015,.068,.131,x,.052],[.1,.062,.089,x,.033]],0x5c5863,3*s,1,4);
   rings([[.78,.032,.044,s*.23],[1.09,.05,.051,s*.218],[1.38,.074,.068,s*.183]],1,2*s,1,4)
  }
  rings([[skirt?.54:.85,skirt?.204:.173,.142],[1.1,.168,.115],[1.36,.222,.129],[1.46,.091,.078]],1,0,1,5);
  rings([[1.42,.072,.071],[1.6,.108,.113],[1.715,.084,.079]],3,5,1,5);
  rings([[1.61,.109,.112,0,-.024],[1.719,.115,.121],[1.774,.071,.084]],hair,5,1,5);
  if(pack)rings([[.955,.15,.084,0,-.144],[1.338,.143,.069,0,-.146]],0x23212a,0,1,4);
  return finishBody()
 }
 const denim=id===2||id===8||id===12,wide=denim?1.115:female?.9:1.01,leg=.089*slim;
 for(let sign of [-1,1]){
  let x=sign*leg;
  let levels=near?[[.086,.056,.061,-.003,.6],[.117,.066,.069,.001,1.04],[.148,.062,.066,-.008,.84],[.184,.064,.068,-.004,1],[.282,.069,.077,-.009,1],[.352,.067,.073,-.005,1.07],[.407,.061,.068,.003,.8],[.451,.064,.079,.009,1.1],[.483,.068,.073,.006,.92],[.55,.076,.089,-.002,.99],[.71,.088,.107,.0,.94],[.837,.091,.113,.006,.81],[.942,.093,.115,0,.66]]:[[.094,.059,.069,0,.74],[.302,.069,.081,-.01,1],[.46,.064,.07,.009,1],[.69,.086,.101,0,1],[.927,.093,.109,0,.82]];
  rings(levels.map(([y,rx,rz,z,k])=>[y,rx*wide,rz*wide,x,z,k]),skirt&&id!==11?3:2,sign,skirt?.74:1,N,(p,t,s,k,i)=>{
   if(skirt)return;
   let crease=sin(t*5+sin(p[1]*64)*.3+sign*id);p[2]+=.0035*k*crease;p[3]*=1+.062*crease
  });
  let shoec=id%5===1||id%5===2?0x918b88:0x191920;
  rings([[.009,.06,.125,x,.053,.72],[.026,.067,.139,x,.055,1],[.045,.067,.139,x,.055,1.2],[.057,.067,.136,x,.055,.9]],id%3===1?0x27252c:0x8a8584,3*sign,.76,near?12:6);
  rings([[.05,.067,.137,x,.055,.76],[.072,.067,.135,x,.051],[.092,.061,.112,x,.029],[.131,.057,.079,x,.001,.86],[.149,.055,.062,x,-.005,.53]],shoec,3*sign,1,near?12:6);
  if(near){
   for(let i=0;i<4;i++)cord([x-.028,.095+i*.009,.124-i*.014],[x+.029,.097+i*.009,.123-i*.014],.0035,0x9e9490,3*sign)
  }
  // The shoulder is slightly inside the sleeve. Forearm and fingers are separate from the cuff.
  let u=.191*slim*sign,v=(.224*slim)*sign,h=(.234*slim)*sign;
  let end=coat||suit?.864:id%3===0?1.096:1.155;
  let axis=end>1?v:h,depth=end>1?-.014:.017;
  const arm=[[.829,.027,.034,h,.023,.8],[.86,.031,.033,h,.019],[.889,.03,.036,h,.013],[.945,.036,.042,h,.01],[1.009,.046,.051,v,-.003],[1.052,.045,.052,v,-.012],[1.091,.041,.044,v,-.021,.86],[1.13,.045,.05,v,-.014]];
  // Stop the arm inside the cuff. Covered upper-arm geometry can pierce
  // the fabric when forearm and sleeve are skinned at different tangents.
  rings([...arm.filter(([y])=>y<end-.009),[end,.038,.044,axis,depth,.88],[end+.012,.03,.034,axis,depth,.64],[end+.025,.014,.018,axis,depth,.52]],3,2*sign,.92,N);
  rings([[.754,.013,.035,h,.03],[.77,.019,.041,h,.03],[.794,.023,.044,h,.029],[.836,.027,.036,h,.021],[.862,.028,.032,h,.019]],3,2*sign,.93,near?10:5);
  if(near){
   bead(h-sign*.021,.812,.074,.016,.043,.019,3,sign*2,.89,6);
   for(let j=0;j<4;j++){
    let z=.001+j*.019,l=[.728,.713,.707,.714][j],bend=phone&&sign>0?.008:.022;
    rings([[l,.005,.006,h-sign*bend,z,.86],[l+.009,.008,.009,h-sign*bend*.88,z],[.747,.01,.01,h-sign*.005,z],[.763,.012,.01,h,z],[.782,.011,.01,h,z]],3,sign*2,.92,6)
   }
  }
  let sleeve=[[end,.057,.063,axis,depth,.89],[end+.01,.058,.064,axis,depth,1.06],[end+.017,.056,.062,axis,depth,.79],[end+.029,.062,.067,axis,depth,1.02]];
  if(end<1)sleeve.push([.936,.063,.068,h,.006,.92],[1.044,.065,.067,v,-.016,.92],[1.093,.062,.066,v,-.02,.78],[1.122,.066,.072,v,-.016,1.02]);
  sleeve.push([1.211,.069,.073,v,-.013,1],[1.318,.072,.083,u,0,.95],[1.378,.069,.082,u*.95,0],[1.402,.044,.061,u*.897,0,1.09],[1.413,.021,.034,u*.822,0]);
  rings(sleeve,1,2*sign,.99,N,(p,t,s,k,i)=>{let fold=sin(5*t+.62*i+id)+.6*sin(t*3-1.2*i);
   p[0]+=.003*fold*s;p[2]+=.003*fold*k;p[3]*=.95+.083*fold;p[1]-=.014*s*sign+.005*sin(t*3+id)});
  if(near&&id%4===0&&sign===-1)rings([[.854,.042,.047,h,.02],[.885,.042,.047,h,.016]],0x161825,-2,1,10)
 }
 if(skirt){
  let low=id===5?.257:id===15?.413:.586;
  rings([[low,.248,.213],[low+.03,.245,.209],[.704,.215,.173],[.837,.18,.147],[.965,.143,.119]],2,6,1,near?36:10,(p,t,s,k,i)=>{
   let f=cos(t*(near?11:4)+.45)*(1-i*.18);p[0]+=.009*s*f;p[2]+=.014*k*f;p[1]+=.007*f;p[3]*=1+.16*f
  })
 }
 let hem=coat?.654:suit?.771:skirt?.942:.805;
 let body=[[hem,.201,.151,0,0,.76],[hem+.013,.205,.153,0,.001,.91],[hem+.041,.199,.142,0,0,1.05]];
 if(hem<.8)body.push([.808,.193,.149,0,-.003]);
 if(hem<.91)body.push([.914,.193,.146,0,0,.96]);
 body.push([.999,.181,.127,0,0,.89],[1.023,.179,.121,0,.006,.96],[1.078,.169,.119,0,.01],[1.195,.182,.129,0,.016],[1.258,.199,.139,0,.022],[1.342,.209,.123,0,0,.96],[1.392,.203,.096,0,-.008,1.06],[1.421,.164,.077,0,-.001,1.13],[1.449,.072,.062,0,.003,.9]);
 rings(body.map(([y,a,b,x,z,k])=>[y,a*slim,b*(female?.94:1),x,z,k]),1,0,1,near?24:8,(p,t,s,k,i)=>{
  let f=sin(t*9+.7*sin(8*p[1])+id)*.54+sin(t*5-2*p[1])*.44;
  p[1]+=.009*sin(3*t+id)*(1-smooth(1.35,1.44,p[1]))-.022*max(k,0)*smooth(1.377,1.45,p[1]);p[0]+=.006*s*f;p[2]+=.006*k*f;p[3]*=1+.097*f;
  if(pack&&k<-.4)p[3]*=.78;
  if(p[1]<1.01){p[0]*=1+.063*(1-smooth(.90,1.01,p[1]));p[2]*=1+.069*(1-smooth(.91,1.01,p[1]))}
 });
 // The ribbed collar bridges the rounded shoulders and the neck, following the neckline.
 rings([[1.394,.078,.073,0,.004,.53],[1.437,.067,.062,0,.009,.9],[1.457,.053,.052,0,.01,.83],[1.483,.046,.049,0,.011,.68],[1.521,.048,.049,0,.009,.57],[1.546,.053,.052,0,.008,.47]],3,0,.85,N,(p,t,s,k)=>{p[0]*=slim;p[3]*=1-.12*k+.075*sin(5*t)})
 rings([[1.422,.095,.073,0,.005,.94],[1.433,.098,.078,0,.005,.94],[1.441,.091,.075,0,.006,1.02],[1.452,.077,.071,0,.006,.91],[1.454,.074,.068,0,.006,1.03],[1.453,.063,.058,0,.008,.74]],suit?0xaba8a2:1,0,.98,near?26:8,(p,t,s,k)=>{p[0]*=slim;p[1]-=.024*max(k,0);p[3]*=.96+.057*sin(11*t)});
 if(suit){
  rings([[1.207,.003,.007,0,.157],[1.319,.034,.014,0,.142],[1.398,.067,.014,0,.095],[1.419,.07,.015,0,.075]],0xa19fa1,0,.88,8);
  if(id!==7)rings([[.98,.002,.01,0,.139],[1.025,.036,.009,0,.132],[1.266,.017,.012,0,.165],[1.384,.017,.012,0,.112],[1.399,.025,.012,0,.109]],id===4?0x4c2436:0x1a2239,0,.93,6)
 }
 if(near&&(suit||coat)){
  for(let s of [-1,1]){
   cord([0,1.104,.134],[.115*s,1.348,.119],.009,0x32323b);
   cord([.115*s,1.348,.119],[.075*s,1.427,.061],.013,0x24252d);
  }
  for(let j=0;j<4;j++)bead(0,1.115-.087*j,.14,.009,.009,.006,0x13151a,0,1,5)
 }
 if(near&&id===8)bead(0,1.338,-.123,.206,.107,.086,1,0,.76);
 // Dimensions in millimetres, shared with the portrait shader. A continuous
 // cheek / nose / philtrum profile avoids a seam at the base of the nose.
 const jaw=(female?.935:1)*(.985+.045*cos(id*3.7)),cheek=1+.055*sin(5.83*id);
 const square=.985+.085*cos(3.72*id),bridge=(female?.915:1.03)+.10*sin(id*13);
 const eyeSpacing=32+1.5*sin(id*3.4);
 const face=[[1467,16,36,64,.67],[1472,31,51,55,.85],[1482,45,63,45],[1492,56,72,36],[1501,62,76,32],[1508,66,79,30],[1515,69,81,29],[1522,71,82,28],[1530,74,85,25],[1536,76,87,23],[1540,77,88,22],[1544,78,89,21],[1549,79,90,20],[1554,80,90,20],[1560,81,91,19],[1569,82,91,18],[1576,82,92,17],[1582,81,92,17],[1588,81,92,17],[1594,82,94,16],[1601,83,96,15],[1609,84,97,14],[1623,85,99,12],[1646,84,99,9],[1670,78,91,7],[1693,60,74,6],[1709,35,48,4]];
 const faceRows=near?face:face.filter((_,i)=>[0,3,7,14,19,23,25].includes(i));
 rings(faceRows.map(([Y,w,d,z,k])=>[Y*.001,w*.001*jaw*mix(square,cheek,smooth(1475,1544,Y))*(1-.048*smooth(1564,1626,Y)),d*.001,0,z*.001,k]),white,5,1,near?(mobile?40:64):10,(p,t,s,k,i)=>{
  if(k<.05)return;
  // Allocate most angular samples to the face and especially the nasal bridge.
  if(near){
   let a=atan2(s,k),b=a-.375*sin(a*2)*.5-.09*sin(a*4)*.25;
   p[0]=sin(b)*faceRows[i][1]*.001*jaw*mix(square,cheek,smooth(1475,1544,faceRows[i][0]))*(1-.048*smooth(1564,1626,faceRows[i][0]));
   p[2]=(faceRows[i][2]*cos(b)+faceRows[i][3])*.001;
  }
  let x=abs(p[0]*1000),y=p[1]*1000;
  const G=(u,v,w,h)=>Math.exp(-(((x-u)/w)**2+((y-v)/h)**2));
  let a=4.15*G(44,1559,34,32)+6.1*G(38,1601,26,14)-4.6*G(eyeSpacing,1583,21,12)
      +3.1*G(eyeSpacing,1582,14,8)+7*G(0,1570,13,37)+10*G(0,1562,9,26)*bridge
      +12*G(0,1549,13,12)*bridge+5*G(12,1543,9.3,7)+4.5*G(0,1540,6,6)
      +5*G(10,1528,18,12)-1.6*G(23,1525,6,12)+1.05*G(37,1538,16,20)-1.6*G(0,1527,3.3,9)+4.3*G(0,1520,18,4.8)
      +4.6*G(0,1510,17,5.3)-1.6*G(0,1502,17,4)+5*G(0,1490,22,10);
  p[2]+=.001*a*smooth(.04,.36,k);
  p[3]*=1-.038*G(0,1539,17,4)-.054*G(41,1585,21,10)
 },5);
 if(near){
  for(let s of [-1,1]){
   // Ears lean back and carry a helix and a recessed, shaded inner fold.
   const ex=.079*jaw;
   bead(s*ex,1.557,.011,.015,.031,.017,3,5,.89,12);
   bead(s*(ex+.012),1.558,.014,.003,.015,.008,3,5,.67,8);
   let prev;
   for(let i=0;i<13;i++){
    let t=-1.15+i*.407,v=[s*(ex+.009+.001*sin(t)),1.558+.019*sin(t),.011+.009*cos(t)-.002*sin(t)];
    if(prev)cord(prev,v,.0029,3,5);
    prev=v
   }
   if(female&&id%3)bead(s*.087*jaw,1.532,.013,.0037,.005,.004,0xcfb996,5,1.25,7);
   if([6,7,10].includes(id)){
    const rounded=id===7,wire=id===10?.00125:id===7?.00156:.0021;
    const col=id===10?0x675549:0x1d1921,pp=t=>{
     let c=cos(t),si=sin(t),curve=x=>rounded?x:Math.sign(x)*Math.pow(abs(x),.67);
     return [s*(.034+.025*curve(c)),1.582+(rounded?.020:.016)*curve(si),.129-.006*curve(c)]
    };
    for(let i=0;i<20;i++)cord(pp(TAU*i/20),pp(TAU*(i+1)/20),wire,col,5);
    cord([s*.059,1.588,.123],[s*.079,1.586,.098],wire,col,5);
    cord([s*.079,1.586,.098],[s*.09*jaw,1.582,.009],wire,col,5);
    cord([0,1.589,.136],[s*.010,1.587,.135],wire,col,5)
   }
  }
  if(mask){
   rings([[1.465,.03,.021,0,.087],[1.481,.065,.033,0,.088],[1.521,.076,.051,0,.089],[1.545,.072,.056,0,.095],[1.56,.059,.052,0,.099]],id===14?0xb5afb4:0x585660,5,.95,24,(p,t,s,k,i)=>{p[1]-=.021*abs(s);p[2]-=.047*s*s;p[3]*=.89+.12*abs(sin(t*3))});
   for(let s of [-1,1])for(let a of [-1,1])cord([s*.068,1.503+.026*a,.061],[s*.092*jaw,1.56+.013*a,.008],.0019,0x87818b,5)
  }
 }
 // Curved hairline and directional locks. Change the part, crown and temples
 // between models. Keep the hair under the cap below its shell.
 const partAt=[-.051,.027,0,-.016,.044,-.034,-.037,.004,-.03,0,.04,-.012,.033,-.025,.013,.004][id];
 const cropped=id===0||id===6||id===12,full=id===8||id===15||id===5;
 const scalp=[[1.555,.093,.109,0,-.003],[1.616,.095,.113,0,.001],[1.665,.09,.107,0,.001],[1.699,.071,.087,0,.002,1.11],[1.718,.042,.056,0,.002,1.14],[1.724,.01,.014,0,.002]];
 rings(scalp,hair,5,1,near?36:9,(p,t,s,k,i)=>{
   let wave=.004*sin(7*t+id)+.002*cos(t*13),rise=(cropped?.091:bun?.087:.071)*smooth(.29,.78,k)-.052*smooth(0,.64,-k);
   p[1]+=(i===0?1:i===1?.57:i===2?.18:0)*(rise+wave)+.011*+full*smooth(1.64,1.72,p[1]);
   p[0]+=.009*sin(id*14)*smooth(1.63,1.72,p[1]);p[3]*=.98+.114*cos(t*8+i*.51);
   if(cap){p[0]*=.956;p[2]*=.942;p[1]=min(p[1],1.665)}
 },4);
 if(near&&!cap){
  // Sweep curved strips over the crown from a shifted part; no repeated triangular bangs.
  for(let s of [-1,1])for(let i=0;i<12;i++){
   let f=(i+.4)/12,z=.113-.061*Math.pow(f,2.6),to=mix(partAt,.087*s,f),start=.48*partAt+.012*s+.014*s*f;
   let bottom=(cropped?1.647:bun?1.641:full?1.608:1.628)-.041*f**4+.008*sin(14*i+id)+.005*s+.009*cos(f*5+id);
   let thick=.0055+.002*cos(i*43+id);
   let lock=[];
   for(let k=0;k<=6;k++){
    let u=k/6,v=smooth(0,1,u),radius=.038+.93*sin(u*2.75),x=mix(to,start,v)+s*.018*sin(u*PI)+.004*cos(i*6.6+id)*(1-v);
    let depth=mix(z,.037,u*u)+.01*sin(u*PI);
    lock.push([mix(bottom,1.712+.011*+full,u),thick*radius,.007*radius,x,depth,1+.17*sin(k*.84+i)])
   }
   rings(lock,hair,5,.96+.26*cos(i*6.75+id),5,null,4)
   // Isolated tapered strands continue a few millimetres beyond the main fringe.
   if(!mobile)for(let l=0;l<2;l++){
    let tilt=Math.sin(62*i+id+5*l);
    const wisps=lock.slice(0,5).map(([y,rx,rz,x,z],k)=>[y-(.004+.009*tilt)*(1-k*.25),k?.0011:.00016,k?.0009:.00018,x+.003*tilt+.002*s*sin(.7*k+l),z+rz+.002+.001*tilt]);
    rings(wisps,hair,5,1+.28*tilt,3,null,4)
   }
  }
 }
 if(near&&!longHair){
  // Side pieces taper inward below the ears, then blend with the rear volume.
  for(let s of [-1,1]){
   for(let j=0;j<10;j++){
    let u=j/9,z=.06-u*.139,x=s*(.076+.013*sin(u*3.14)),base=1.551+.037*sin(u*Math.PI)+.004*sin(j*61+id)+.01*+cropped;
    let lock=[[base,.001,.003,x,z],[base+.026,.007,.012,x,z],[1.62,.009,.017,x,z-.004],[1.655,.009,.014,x*.973,z-.011],[1.697,.006,.009,x*.77,z*.76-.016],[1.716,.002,.003,x*.46,z*.63-.014]];
    if(cap)lock=lock.slice(0,4);
    rings(lock,hair,5,.98+sin(16*j)*.15,5,null,4)
   }
  }
  rings([[1.489,.043,.023,0,-.039],[1.509,.064,.032,0,-.05],[1.534,.078,.047,0,-.047],[1.563,.085,.057,0,-.049],[1.624,.084,.067,0,-.043]],hair,5,.88,19,(p,t,s,k,i)=>{if(i===0)p[1]+=.036*Math.abs(s)+.005*sin(t*13+id)},4)
 }
 if(longHair){
  let len=id===15?1.2:id===1?1.326:1.39;
  rings([[len,.097,.041,0,-.116],[len+.05,.128,.054,0,-.116],[1.517,.102,.074,0,-.061],[1.632,.094,.071,0,-.049],[1.69,.081,.067,0,-.045]],hair,7,1,N,(p,t,s,k,i)=>{
   p[1]+=.023*sin(6*t+id)*(i===0?1:.14);p[3]*=.89+.12*sin(t*9)
  },4);
  if(near)for(let s of [-1,1])for(let j=0;j<8;j++){
   let x=s*(.078+j*.0025),y=len+.009*j+.007*sin(6.3*j+id);
   rings([[y,.001,.002,x*1.14,.094],[y+.061,.008,.009,x*1.13,.088],[1.545,.009,.016,x,.06-.006*j],[1.61,.009,.018,x*.97,.036],[1.667,.007,.015,x*.82,.037],[1.692,.004,.005,x*.65,.02]],hair,5,.94+.24*cos(14*j),5,null,4)
  }
  for(let s of [-1,1])rings([[len+.014,.02,.026,s*.126,.069],[len+.055,.04,.047,s*.105,.056],[1.531,.028,.072,s*.085,.002],[1.633,.026,.077,s*.075,-.008],[1.686,.025,.065,s*.059,-.001]],hair,5,.89,9,null,4)
 }
 if(bun){bead(0,1.659,-.126,.063,.062,.063,hair,5,1,11);if(id===13)rings([[1.333,.013,.01,.018,-.194],[1.393,.032,.026,.018,-.192],[1.481,.043,.038,.004,-.173],[1.563,.042,.04,0,-.156],[1.64,.044,.046,0,-.131]],hair,7,1,9,null,4)}
 if(cap){
  rings([[1.611,.102,.124],[1.657,.104,.127],[1.718,.083,.096],[1.748,.052,.066],[1.754,.017,.021]],2,5);
  rings([[1.612,.104,.086,0,.117],[1.625,.105,.086,0,.117]],2,5,1,N,(p,t,s,k)=>p[1]-=.027*s*s)
 }
 if(pack){
  rings([[.902,.147,.062,0,-.152],[.94,.176,.096,0,-.181],[1.198,.167,.091,0,-.179],[1.302,.132,.068,0,-.162],[1.34,.095,.04,0,-.138]],0x1a1921,0,1,N);
  rings([[.942,.121,.033,0,-.26],[1.079,.139,.044,0,-.253],[1.124,.123,.027,0,-.252,1.34]],0x24222c);
  for(let s of [-1,1]){
   rings([[1.008,.016,.022,.172*s,.031],[1.193,.025,.015,.133*s,.115],[1.323,.022,.019,.119*s,.113],[1.42,.023,.031,.114*s,.058],[1.441,.021,.066,.116*s,0]],0x161721);
   if(near)cord([.111*s,1.425,-.04],[.124*s,1.303,-.145],.021,0x15151b)
  }
 }
 if(strap){
  let a=[-.124,1.413,.065],b=[-.061,1.292,.162],c=[.183,.97,.087];
  const strapPath=[c,[.141,1.027,.101],[.1,1.083,.122],[.046,1.159,.145],[-.02,1.243,.171],b,[-.088,1.343,.129],[-.107,1.382,.094],a,[-.122,1.435,.005],[-.11,1.387,-.098],[.03,1.218,-.131],[.143,1.083,-.086],[.189,.955,.004]];
  // One continuous flat woven strap follows the chest to the bag, without cylinder joints.
  const web=strapPath.slice(0,10);
  rings(web.map(([x,y,z],i)=>[y,.021,.006,x,z,i===4?.81:1]),0x141523,0,1,10,(p,t,s,k,i)=>{
    p[1]+=.011*s;
    p[3]*=1+.25*Math.abs(s)**5;
   });
  for(let i=10;i<strapPath.length;i++)cord(strapPath[i-1],strapPath[i],.016,0x141523);
  rings([[.777,.073,.071,.181,.074],[.823,.094,.121,.187,.07],[.963,.082,.108,.175,.072],[.984,.074,.091,.17,.072]],0x292331,8)
 }
 if(tote){
  let color=id===6?0x241f27:0x978579;
  for(let k of [-1,1])cord([-.243,.82,.042],[-.273,.672,.051+.125*k],.009,color,-8);
  rings([[.34,.072,.174,-.27,.064],[.371,.079,.178,-.27,.063],[.674,.062,.162,-.273,.058]],color,-8)
 }
 if(phone){
  const handleX=.234*slim;
  // Rounded casing and a screen on the same wrist pivot.
  for(let screen of [0,1]){
   let l=screen?.734:.727,h=screen?.864:.871,w=screen?.033:.0365;
   rings([[l,w-.006],[l+.004,w],[h-.004,w],[h,w-.006]].map(([y,r])=>[y,r,screen?.0008:.0045,handleX,screen?.0796:.075]),screen?0x8691a6:0x191926,9,1,10,
   (p,t,s,k)=>{p[0]=handleX+Math.sign(s)*Math.pow(abs(s),.28)*(screen?.033:.0365);p[2]=(screen?.0796:.075)+Math.sign(k)*Math.pow(abs(k),.31)*(screen?.0008:.0045)},screen?6:0)
  }
 }
 return finishBody()
 function finishBody(){
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('tone',new T.Float32BufferAttribute(shade,4));g.setAttribute('bone',new T.Float32BufferAttribute(part,1));g.setIndex(indices);g.computeVertexNormals();return g;
 }
}
// One 200 × 250 mm face per tile, z projection. Eyes and lips are rendered
// separately in the skin shader, so animated eyelids do not stretch a decal.
function facePaint(){
 const c=document.createElement('canvas');c.width=1024;c.height=1280;
 const g=c.getContext('2d');let n=488071;
 function rand(){n=(1664525*n+1013904223)>>>0;return n/4294967296}
 for(let j=0;j<16;j++){
  g.save();g.translate((j%4)*256,floor(j/4)*320);g.beginPath();g.rect(0,0,256,320);g.clip();
  g.translate(128,0);g.scale(1.28,1.28);
  const f=j%2===1,aged=[0,6,7,12].includes(j);
  fill(g,'#fff9f5',-100,0,200,250);
  function soft(x,y,w,h,c){g.save();g.translate(x,y);g.scale(1,h/w);glow(g,0,0,w,c);g.restore()}
  function arc(x,y,rx,ry,a,b,t,c){g.strokeStyle=c;g.lineWidth=t;g.beginPath();g.ellipse(x,y,rx,ry,0,a,b);g.stroke()}
  for(let i=0;i<5200;i++){
   const x=rand()*169-84.5,y=rand()*186+49;
   disc(g,x,y,.23+rand()*.58,i%3?'#82463412':'#eda58729')
  }
  soft(0,65,99,16,'#8a615033');soft(0,160,14,8,'#9f57497a');
  soft(0,151,12,12,'#ff9b8844');soft(0,147,7,5,'#fff8eb77');
  soft(0,176,6,12,'#8242334e');soft(0,198,19,5,'#76393446');
  for(let s of [-1,1]){
   g.save();g.scale(s,1);
   const eye=32+1.5*sin(3.4*j),arcY=97+2*sin(j*3.07)+s*cos(j)*.74;
   soft(54,147,37,24,f?'#ff988731':'#ffae8523');
   soft(60,162,24,18,'#a8655633');soft(76,111,21,94,'#643b3149');
   soft(eye,110,30,15,'#52242c57');soft(eye,122,24,8,'#a6605728');
   soft(eye,128,21,6,'#fcebdd8a');soft(eye,132,18,4,'#69332d23');
   soft(39,141,28,14,'#ffe8d374');soft(31,173,17,22,'#dd90791a');
   soft(23,168,5,12,'#8b3a3726');soft(25,187,10,6,'#91493927');
   soft(16,133,9,22,'#92463959');soft(17,154,5,10,'#79363331');
   soft(8.5,157,6.6,3.3,'#4b1f1b9a');soft(8.5,157,4.2,1.9,'#311316d0');
   soft(14.8,152,3.8,4,'#ffe7da77');soft(22,185,6,5,'#7b393750');
   if(aged){
    arc(18,183,10,22,-1.5,-.01,1,'#70342e2c');
    arc(39,116,15,11,.1,1.48,.74,'#7c48382b')
   }
   // Individual brow hairs over a soft, tapered brow. Variations in arc and length.
   let lift=f?3.7+sin(j):1.9+1.5*sin(j),width=f?4.35:6.8;
   soft(eye,arcY,27,7,'#4b222346');
   for(let k=0;k<88;k++){
    let u=(k+rand())/89,x=11+u*(41+3*cos(j)),y=arcY-lift*sin(u*2.9)+(u**6)*3.5+(rand()-.44)*width*(1-u*.67)+.9*cos(j*2.2+s)*u;
    path(g,[[x,y+1.2],[x+1.6+u*2,y-.6],[x+2.6+u*3.5,y-2.8+u*4.1]],f?'#39212580':'#21171da3',.45+rand()*.47)
   }
   if(j%4===0||j===5)for(let i=0;i<64;i++)disc(g,11+rand()*43,130+rand()*21,.3+rand()*.61,'#7d392827');
   g.restore()
  }
  if([0,6,12].includes(j)){
   soft(0,215,63,40,'#453c4348');soft(0,174,31,9,'#36262a31');
   for(let i=0;i<1450;i++){
    let x=rand()*67-33,y=170+rand()*59;if(abs(y-185)<8&&abs(x)<24)continue;
    disc(g,x,y,.14+.39*rand(),'#36232946')
   }
  }
  if(j%5===1)disc(g,36,145,.88,'#4c2b30b9');
  g.restore()
 }
 const tex=new T.CanvasTexture(c);tex.anisotropy=2;return tex
}
