// These LED programmes have independent clocks. Both surfaces stay behind the
// mullions and obey the actual depth buffer when viewed obliquely from the street.
function ledProgramme(a,b,lo,hi,z,east=false){
 const width=480,height=400,count=east?6:4;
 let film=document.createElement('canvas');film.width=width;film.height=height*count;
 let g=film.getContext('2d');
 for(let k=0;k<count;k++){
  g.save();g.translate(0,height*k);g.beginPath();g.rect(0,0,width,height);g.clip();
  if(k===count-1)livePoster(g,east);else (east?shrineFeature:streetMusic)(g,k);
  g.restore()
 }
 const sampler=new T.CanvasTexture(film);sampler.anisotropy=4;
 (east?['east0','east1','east2','east3','east4','dip']:['west0','west1','west2','west3']).forEach((id,k)=>onShot(id,img=>{g.drawImage(img,0,height*k,width,height);sampler.needsUpdate=true}));
 const program=new T.ShaderMaterial({uniforms:{reel:{value:sampler},time:clock},side:T.DoubleSide,
  vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`
   varying vec2 v;uniform sampler2D reel;uniform float time;
   vec3 plate(float id,vec2 xy){
    return texture2D(reel,vec2(xy.x,1.-(id+clamp(xy.y,.005,.995))/${count}.0)).rgb;
   }
   void main(){
    float t=mod(time,35.);
    vec2 q=vec2(v.x,1.-v.y);
    vec3 c;
    ${east?`
    // Hard edits centred between camera exposures, ahead of frames 41,82,130,210.
    float id=step(1.351,t)+step(2.719,t)+step(4.321,t)+step(6.99,t);
    vec2 d=q-.5;
    float zoom=t<1.351?.10*t:t<2.719?.022*(t-1.351):t<4.321?.115*(t-2.719):t<6.99?.052*(t-4.321):.063+.053*cos(5.9*t);
    d*=1.-zoom;
    d.y+=t<1.351?.033*t:t<6.99?zoom*.36:.036*sin(t*3.2);
    if(t>=10.42&&t<13.15){
     c=mix(plate(id,d+.5),vec3(.775,.844,1.)-vec3(.26,.21,.08)*q.y,smoothstep(10.42,10.61,t));
    }else if(t>=13.15){
     float w=sin(t*.7)*.018;
     c=plate(5.,(q-.5)*(.961+w)+.5+vec2(w,0.));
    }else c=plate(id,d+.5)*.924;
    `:`
    c=mix(plate(0.,q),plate(1.,q),smoothstep(4.50,4.89,t));
    c=mix(c,plate(2.,q),smoothstep(9.275,9.59,t))*.985;
    if(t>=13.43)c=plate(3.,q);
    `}
    float scan=1.-.024*(1.+sin(36.*t+45.*q.y));
    float lattice=.038*(1.-smoothstep(.0008,.005,length(fwidth(q))));
    c*=scan-lattice*(2.+sin(1206.*q.y)+sin(1520.*q.x));
    gl_FragColor=vec4(c,1.);
   }`});
 let geo=new T.PlaneGeometry(dist(a,b),hi-lo),p=basis(a,b),[x,d]=p(dist(a,b)/2,z);
 let panel=new T.Mesh(geo,program);panel.position.set(x,(lo+hi)/2,-d);
 panel.rotation.y=atan2(b[1]-a[1],b[0]-a[0]);world.add(panel)
}
// Original music feature, three editorial layouts and a fixed programme rail.
function streetMusic(g,k){
 fill(g,grad(g,k===0?['#fbd5ea','#ffc0e6','#53ddff','#044fff']:['#00d9ff','#eef4fc','#60c2ff','#006ccb'],401,138),0,0,480,400);
 if(k===2){
  for(let i=0;i<4;i++){
   let y=116+i*37;
   fill(g,'#317ebe',0,y,301,220);
   for(let j=0;j<15;j++)fill(g,'#9adefd',j*20,y+2,18,28);
   fill(g,'#134b79',0,y,300,3)
  }
  fill(g,'#1b5683',172,136,33,195);
  fill(g,'#27aae4',302,240,64,160)
 }else{
  label(g,'CITY  LIGHTS',196,60,48,'#fffcffca',327,'Georgia',500);
  label(g,'夏の音楽会',205,105,21,'#fff6ff',175,japanese,500);
  for(let i=0;i<4;i++){
   let x=(k?35:80)+i*(k?97:65),y=212+24*sin(i*4.2);
   g.save();g.translate(x,y);g.scale(k?1.41:.94,k?1.47:.94);
   path(g,[[-19,92],[-15,44],[-7,18],[11,19],[23,80],[39,147],[-35,147]],['#493076','#991b6d','#c22974','#58326c'][i],1,true);
   disc(g,2,2,19,'#7d406e');disc(g,-2,5,13,'#ffc5bf');
   path(g,[[-17,-7],[-5,-20],[14,-14],[21,28],[9,38],[2,-4]],'#61315c',0,true);
   path(g,[[-9,23],[-7,44],[7,48],[18,17],[15,63],[-12,59]],'#fff1f9',1,true);
   path(g,[[-9,30],[-34,7],[-32,-35]],'#ae3471',7);g.restore()
  }
 }
 fill(g,'#052e78ba',0,341,480,59);
 fill(g,'#08abc8',54,318,258,41);
 label(g,'SHIBUYA      /      SUMMER   LIVE',183,338,17,'#ecffff',245);
 fill(g,grad(g,['#002abb','#023eae','#0049bd'],0,400),380,0,100,400);
 label(g,'ON AIR',430,42,20,'#e3f4ff',82);
 for(let y of [69,85,112,238,251,288])fill(g,'#a6e9ff',392,y,69,5);
 for(let y=0;y<13;y++)for(let x=0;x<13;x++)if(sin(x*y*5481+x+2*y)>.04)fill(g,'#c6f0ff',400+x*5,139+y*5,5,5);
 label(g,'渋谷',428,367,24,'#ecfaff',66,japanese,600)
}
function shrineFeature(g,k){
 fill(g,grad(g,['#028dff','#bdeaff','#f0f1ff'],459,38),0,0,480,400);
 for(let i=0;i<12;i++)path(g,[[0,50+i*27],[250,201],[480,95+i*26]],'#618de229',3);
 fill(g,grad(g,['#92dfff','#51a6ff','#349bff','#1b4cc9'],0,390),0,215,480,185);
 path(g,[[151,400],[201,314],[240,226],[265,228],[301,339],[341,400]],'#10224a',1,true);
 path(g,[[209,319],[259,225],[281,317],[256,292],[241,316],[229,299]],k<3?'#ffea64':'#eaeaff',1,true);
 g.save();g.beginPath();g.rect(84,0,300,209);g.clip();
 fill(g,['#e1e5f5','#0d0d25','#d8805f','#f6dec2','#fee6ec'][k],82,0,306,215);
 let eaves=(x,y,b,d)=>{
  path(g,[[x-b,y],[x,y-d],[x+b,y],[x+b-5,y+12],[x,y-d+9],[x-b+11,y+11]],'#28223b',1,true);
  path(g,[[x-b+10,y+8],[x,y-d+4],[x+b-10,y+8]],'#d9976b',5)
 };
 for(let i=0;i<380;i++){
  let x=97+cos(i*2.675)*65,y=50+sin(i*75.68)*63;
  if(k===0||k===3||k===4)disc(g,i%2===0?x:460-x,y,6+sin(i)*4,i%2===0?'#134b4787':k===0?'#be185e85':'#517b4098')
 }
 if(k===1){
  fill(g,'#970523',74,8,351,33);
  label(g,'神 楽   と   灯 り の 夜',215,22,26,'#fff19b',244,japanese);
  for(let x=151;x<351;x+=39){
   for(let y=69;y<167;y+=14)disc(g,x,y,2,'#ddb879');
  }
  glow(g,169,126,72,'#ff7407');fill(g,'#ffefd8',160,88,23,72)
 }else if(k===4){
  for(let i=0;i<7;i++){
   let w=176*.753**i;
   for(let s of [-1,1])fill(g,'#e20a44',233+s*w*.79-w*.06,209-w,w*.11,w);
   fill(g,'#df084b',233-w,209-w*1.09,2*w,w*.135);
   fill(g,'#a8154d',233-w,209-w*1.05,2*w,w*.037);
   fill(g,'#ef265b',233-w*.94,209-w*.81,1.88*w,w*.045)
  }
 }else{
  let y=k===0?80:77;
  if(k===3)eaves(106,68,165,60);
  fill(g,k===0?'#103B55':'#f3cca5',121,y,219,120);
  for(let j=0;j<13;j++){
   let x=125+17*j;
   fill(g,'#552339',x,y,4,110);
   fill(g,k===0?'#5e1844':'#b1452b',x+3,y,4,110)
  }
  fill(g,'#451839',188,y+23,90,108);
  fill(g,k===0?'#206476':'#fff0ff',195,y+35,74,87);
  eaves(230,y,145,k===0?18:55);
  for(let i=0;i<4;i++)fill(g,k===0?'#aca5ae':'#e8d8de',149-i*7,y+86+i*8,155+i*14,6)
  if(k===0){
   for(let i=0;i<26;i++){
    let y=134+i*3;
    path(g,[[134,y],[300,y+3],[378,y-5]],i%4?'#009cd044':'#75e1ff6e',3)
   }
  }
 }
 g.restore()
}
