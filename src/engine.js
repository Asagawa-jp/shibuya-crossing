// World coordinates are [east-on-screen, up, forward]. Only convert the third axis at upload.
const T=THREE,$=s=>document.getElementById(s), canvas=$('view'),params=new URLSearchParams(location.search),
 isTest=params.has('film'),clay=params.has('clay'),mobile=matchMedia('(pointer:coarse)').matches,
 renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,preserveDrawingBuffer:isTest,powerPreference:'high-performance'}),
 scene=new T.Scene(),camera=new T.PerspectiveCamera(52.500485,16/9,.075,1000);
renderer.info.autoReset=false;
const PI=Math.PI,TAU=2*PI,{sin,cos,atan2,hypot,sqrt,abs,min,max,floor}=Math,
 clamp=(a,b=0,c=1)=>min(c,max(a,b)),mix=(a,b,t)=>a+(b-a)*t,
 ease=x=>(x=clamp(x),x*x*(3-2*x)),smooth=(a,b,t)=>ease((t-a)/(b-a)),
 lerp=(a,b,t)=>a.map((u,i)=>mix(u,b[i],t)),dist=(a,b)=>hypot(b[0]-a[0],b[1]-a[1]),
 point=(a,y)=>[a[0],y,a[1]],rect=(l,f,r,b)=>[[l,f],[r,f],[r,b],[l,b]];
let seed=287;
function random(a=0,b=1){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return mix(a,b,seed/4294967296)}
const pick=a=>a[floor(random(0,a.length))];
function rgb(c){if(Array.isArray(c))return c;let n=typeof c==='string'?parseInt(c.replace('#',''),16):c;return [(n>>16)/255,((n>>8)&255)/255,(n&255)/255]}
function mul(c,v){return rgb(c).map(k=>k*v)}
const white=0xffffff,ink=0x090911,obstacles=[],updates=[],world=new T.Group();scene.add(world);
const atlas=document.createElement('canvas');atlas.width=4096;atlas.height=4096;
const art=atlas.getContext('2d'),paper=new T.CanvasTexture(atlas);
paper.anisotropy=4;
// Reserve a second, independent sheet for close-up legends from the footage.
// Offset U by two so portions, awning lights and curved signs use the same surface pipeline.
const typeSheet=document.createElement('canvas');typeSheet.width=typeSheet.height=2048;
const typeMap=new T.CanvasTexture(typeSheet);typeMap.anisotropy=4;
// Third sheet: billboard artwork recreated from the footage (Nano Banana 3 in Flow). U is offset by four.
const screenSheet=document.createElement('canvas');screenSheet.width=screenSheet.height=2048;
const screenArt=screenSheet.getContext('2d'),screenMap=new T.CanvasTexture(screenSheet);screenMap.anisotropy=8;
let screenX=0;
function padTile(g,src,x,y,w,h,p=6){g.drawImage(src,x,y,w,1,x,y-p,w,p);g.drawImage(src,x,y+h-1,w,1,x,y+h,w,p);g.drawImage(src,x,y-p,1,h+2*p,x-p,y-p,p,h+2*p);g.drawImage(src,x+w-1,y-p,1,h+2*p,x+w,y-p,p,h+2*p)}
function screenTile(w,h,draw){
 const x=screenX+6,y=6;screenX+=w+12;
 if(screenX>2048||h+12>2048)throw Error('Screen sheet full at '+screenX);
 screenArt.save();screenArt.translate(x,y);screenArt.beginPath();screenArt.rect(0,0,w,h);screenArt.clip();draw(screenArt,w,h);screenArt.restore();
 padTile(screenArt,screenSheet,x,y,w,h);
 return [4+x/2048,1-(y+h)/2048,4+(x+w)/2048,1-y/2048]
}
// Hidden <img> tags in the page carry the artwork; they finish loading before the window load event.
function onShot(id,use){const img=$('scr-'+id);if(!img)return;const go=()=>{if(img.naturalWidth)use(img)};if(img.complete)go();else img.addEventListener('load',go,{once:true})}
function shotInto(region,id,box=[0,0,1,1],under=null){
 onShot(id,img=>{
  const x=(region[0]-4)*2048,y=(1-region[3])*2048,w=(region[2]-region[0])*2048,h=(region[3]-region[1])*2048;
  if(under&&under[0]==='#'){screenArt.fillStyle=under;screenArt.fillRect(x,y,w,h)}
  else if(under){const side=$('scr-'+under);if(side&&side.complete&&side.naturalWidth)screenArt.drawImage(side,x,y,w,h)}
  screenArt.drawImage(img,x+box[0]*w,y+box[1]*h,(box[2]-box[0])*w,(box[3]-box[1])*h);
  padTile(screenArt,screenSheet,x,y,w,h);screenMap.needsUpdate=true
 })
}
let extraRows=[];
function extraTile(w,h,paint){
 const W=w+12,H=h+12;
 let line=extraRows.filter(row=>row.x+W<=2048&&H<=row.h&&H>row.h*.53).sort((a,b)=>a.h-b.h)[0];
 if(!line){
  let y=extraRows.reduce((end,r)=>end+r.h,0);
  if(y+H>2048||W>2048)throw Error('Type sheet full '+y+' + '+H);
  line={x:0,y,h:H};extraRows.push(line)
 }
 let x=line.x+6,y=line.y+6,g=typeSheet.getContext('2d');
 line.x+=W;
 g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();paint(g,w,h);g.restore();
 g.drawImage(typeSheet,x,y,w,1,x,y-6,w,6);g.drawImage(typeSheet,x,y+h-1,w,1,x,y+h,w,6);
 g.drawImage(typeSheet,x,y-6,1,H,x-6,y-6,6,H);g.drawImage(typeSheet,x+w-1,y-6,1,H,x+w,y-6,6,H);
 return [2+x/2048,1-(y+h)/2048,2+(x+w)/2048,1-y/2048]
}
let ax=0,ay=0,ah=0;
function tile(w,h,draw){
 const pad=6,W=w+pad*2,H=h+pad*2;if(ax+W>4096){ax=0;ay+=ah;ah=0}
 if(ay+H>4096)throw Error('Texture atlas exceeds limit at '+ay);
 const l=ax+pad,t=ay+pad;
 art.save();art.translate(l,t);art.beginPath();art.rect(0,0,w,h);art.clip();draw(art,w,h);art.restore();
 art.drawImage(atlas,l,t,w,1,l,t-pad,w,pad);art.drawImage(atlas,l,t+h-1,w,1,l,t+h,w,pad);
 art.drawImage(atlas,l,t-pad,1,H,l-pad,t-pad,pad,H);art.drawImage(atlas,l+w-1,t-pad,1,H,l+w,t-pad,pad,H);
 ax+=W;ah=max(ah,H);return [l/4096,1-(t+h)/4096,(l+w)/4096,1-t/4096];
}
let clock={value:0},fixture=null;
const signPlanes=[],litFaces=[],mainLamp=new T.Vector3(),hoodAxis=new T.Vector2(),lampsOn={value:1};

const basic=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{map:{value:paper},extraSheet:{value:typeMap},screenSheet:{value:screenMap},secondAd:{value:duskArtwork()},notices:{value:noticeReel()},time:clock,mainLamp:{value:mainLamp},hoodAxis:{value:hoodAxis},lampsOn},vertexShader:`
attribute vec3 tint;attribute vec4 photometry;attribute float mode;
varying vec3 col;varying vec4 rel;varying float wy;varying vec2 wpos;varying vec2 tex;varying float flag,depth;
void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;depth=-p.z;wpos=vec2(position.x,-position.z);col=tint;tex=uv;wy=position.y;rel=photometry;flag=mode;}`,
fragmentShader:`
uniform sampler2D map,secondAd,extraSheet,notices,screenSheet;uniform float time;
uniform vec3 mainLamp;uniform vec2 hoodAxis;uniform float lampsOn;
float sq(float a){return a*a;}
// rel = tangent offset, distance below hood, half spacing, reach of arm (metres).
vec3 wash(vec4 r){
 float down=max(0.,r.y),arm=r.w;
 float x=abs(mod(r.x+r.z,2.*r.z)-r.z);
 float side=max(0.,x-min(.198,r.z*.31));
 float cone=exp(-sq(side/(arm*.62+.56*down+.051)));
 float radius=sq(arm)+sq(side)+sq(down);
 float aim=smoothstep(.025,.31,down/arm);
 float incident=arm*inversesqrt(radius);
 float falloff=incident*(.59+.78/(1.+1.08*radius));
 float value=lampsOn*cone*aim*falloff;
 if(arm>1.)value=lampsOn*(.317+.361*cone*aim/(1.+.06*down*down));
 return vec3(.235,.228,.301)+vec3(1.58,1.46,1.30)*value;
}
varying vec3 col;varying vec4 rel;varying float wy;varying vec2 wpos;varying vec2 tex;varying float flag,depth;
float hash2(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.11369,.13787));v+=dot(v,v.yzx+19.19);
 return fract((v.x+v.y)*v.z);
}
float gravel(vec2 p){
 vec2 u=floor(p),q=fract(p);q=q*q*(3.-2.*q);
 return mix(mix(hash2(u),hash2(u+vec2(1.,0.)),q.x),mix(hash2(u+vec2(0.,1.)),hash2(u+1.),q.x),q.y);
}
void main(){
 vec3 c=col;
 if(flag<-.5){
  vec2 p=wpos;
  float footprint=length(fwidth(p));
  float grit=mix(gravel(p*18.),gravel(p*84.),.76*(1.-smoothstep(.006,.044,footprint)));
  float pat=gravel(p*2.3)*.64+gravel(p*.64)*.36;
  float fleck=gravel(p*vec2(8.,43.))*(1.-smoothstep(.022,.13,footprint));
  float tread=pow(abs(sin(p.x*.947+.027*p.y+.067*pat)),7.);
  float sheen=.76+.27*pat+.27*tread+.33*fleck;
  float shine=exp(-.034*pow(abs(p.x+13.-.1*p.y),2.)-.006*pow(abs(p.y-35.),2.));
  float pool=exp(-.031*pow(abs(p.x-6.),2.)-.002*pow(abs(p.y-28.),2.));
  c+=vec3(.035,.032,.057)*shine+vec3(.034,.044,.077)*pool*(.48+.52*grit);
  c*=.73+.21*grit+.23*pat+.077*fleck;
  c+=vec3(.046,.039,.097)*exp(-sq((p.x+15.5)/2.33)-sq((p.y-34.)/8.2))*sheen;
  c+=vec3(.04,.019,.013)*exp(-sq((p.x+17.)/1.3)-sq((p.y-36.4)/2.1))*sheen;
  // Microfacet road reflection follows the eye-to-lamp axis in the pavement.
  vec2 eye=vec2(cameraPosition.x,-cameraPosition.z);
  for(int k=0;k<4;k++){
    vec2 lamp=vec2((k<2?5.595:7.92)+(mod(float(k),2.)-.5)*1.18,k<2?41.3:43.17);
    vec2 ray=normalize(lamp-eye),off=p-eye;
    float t=dot(ray,off),L=length(lamp-eye),d=abs(dot(vec2(-ray.y,ray.x),off));
    float axis=exp(-sq((t-L*.694)/9.6))*smoothstep(1.,9.,t)*(1.-smoothstep(L-1.,L,t));
    float shine=axis*(.81+.24*grit)*(.25+.67*fleck+.39*pat)
      *(.36*exp(-sq(d/1.28))+.64*exp(-sq(d/.32)))*(1.-smoothstep(45.75,49.1,mod(time,68.)));
    c+=vec3(.266,.335,.426)*shine;
  }
  float cafe=exp(-sq((length(p-vec2(-33.,-10.3))-16.8)/7.3))*smoothstep(-32.,-22.,p.x);
  float signs=exp(-sq((p.x+10.)/7.2)-sq((p.y+9.)/13.));
  float corner=exp(-sq((p.x-14.)/12.)-sq((p.y+8.)/9.));
  c+=(cafe*vec3(.116,.072,.124)+signs*vec3(.081,.071,.12)+corner*vec3(.066,.079,.13))*sheen;
  c+=exp(-sq((p.x+8.)/3.2)-sq((p.y-39.3)/4.8))*vec3(.058,.049,.091)*sheen;
  float town=smoothstep(17.,39.,length(p-vec2(0.,19.)));
  float pools=.5+.5*cos(p.x*.506+.1*p.y)*sin(.47*p.y+.14*p.x);
  c+=town*(.13+.62*pools)*sheen*mix(vec3(.163,.089,.053),vec3(.064,.116,.197),pat);
  if(flag< -2.5){
   vec2 grid=p*vec2(2.,3.8);grid.x+=.5*mod(floor(grid.y),2.);
   vec2 m=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
   vec2 seam=min(fract(grid),1.-fract(grid));
   float gap=min(seam.x,seam.y);
   c*=(.83+.27*hash2(floor(grid)))*mix(.62,1.,smoothstep(.003,.035,gap+footprint*.37));
  }else if(flag< -1.5){
   float paintWear=gravel(p*vec2(7.3,4.4)+pat);
   float chips=1.-smoothstep(.19,.36,grit*.59+pat*.21+paintWear*.20);
   c*=.986+.107*grit-.37*chips-.178*tread;
   c*=.985+.118*(paintWear-.5)*(1.-smoothstep(.04,.19,footprint));
   c+=.012*(fleck-.4);
  }else{
   float mrk=abs(p.y-12.92+p.x*.229+.077*pat+.023*grit+.047*sin(p.x*2.66));
   c*=1.-.31*(1.-smoothstep(.005,.019+footprint,mrk))*(1.-smoothstep(.01,.083,footprint));
   c+=.0145*(grit-.5)+.009*(sin(p.y*.7+p.x*.33)*cos(p.x*1.6));
   c*=.84+.16*smoothstep(.06,.23,abs(sin(p.x*.99+.02*p.y)));
  }
 }
 if(flag>.5){vec4 item=tex.x>3.5?texture2D(screenSheet,tex-vec2(4.,0.)):tex.x>1.5?texture2D(extraSheet,tex-vec2(2.,0.)):texture2D(map,tex);if(item.a<.38) discard;c*=item.rgb;
 if(flag>1.5&&flag<5.5){float t=time+flag*2.;
 c*=.966+.034*sin(t*2.7+tex.y*79.);
 if(flag<2.5&&rel.z>.99){
  float n=mod(time,35.)*29.97003;
  if(n>=362.5){
   float i=step(391.5,n)+step(512.5,n)+step(626.5,n)+step(734.5,n);
   c=texture2D(notices,vec2(rel.x,(4.-i+clamp(rel.y,.004,.996))*.2)).rgb*vec3(.922,.933,.983);
  }
 }
 if(flag>2.5&&flag<3.5)c=mix(c,c.brg,.66*smoothstep(.4,.65,sin(time*1.6)));
 if(flag>3.5&&flag<4.5){
  vec2 uv=rel.xy;
  uv.y=uv.y*.884+.062+.047*sin(time*.53-1.);
  c=mix(c,texture2D(secondAd,uv).rgb*vec3(.95,.96,.99),smoothstep(13.09,13.126,mod(time,35.)));
 }
 if(flag>4.5)c=mix(c,c.gbr,.55*smoothstep(.65,.85,sin(time*.93)));
 }}
 // Light inside selected rooms, continuous across the different glass modules of each facade.
 if(flag>9.5){
  vec2 v=vec2((wpos.x+wpos.y)*.52,wy*(1./3.42));
  vec2 z=floor(v),uv=fract(v);
  vec2 footprint=min(fwidth(v),vec2(.45));
  float group=hash2(vec2(floor(z.x/4.),z.y));
  float shift=hash2(vec2(50.,z.y));
  float lamp=hash2(z+70.);
  float lit=smoothstep(.51,.76,.65*group+.29*lamp+.29*shift);
  vec3 tint=mix(vec3(.6,.74,1.),vec3(1.,.726,.433),smoothstep(.28,.87,hash2(floor(z/vec2(6.,1.))+101.)));
  float frame=1.-smoothstep(.406-.45*footprint.x,.45+.45*footprint.x,abs(uv.x-.5));
  float office=1.-smoothstep(.259-.5*footprint.y,.311+.5*footprint.y,abs(uv.y-.464));
  float tube=1.-smoothstep(.028,.059+.5*footprint.y,abs(uv.y-.68));
  c=c*.95+tint*lit*frame*(office*(.094+.215*lamp)+tube*.62/(1.+3.*footprint.y))*smoothstep(4.,11.,wy);
 }
 if(flag>6.5&&flag<9.5){
  // Screen reflections on glass, driven by the horizontal viewing direction.
  vec3 world=vec3(wpos.x,wy,-wpos.y);
  vec3 dx=dFdx(world),dy=dFdy(world);
  vec3 n=normalize(cross(dx,dy));
  vec3 ray=normalize(world-cameraPosition);
  vec3 reflected=reflect(ray,n);
  vec2 glazingUV=vec2(atan(reflected.x,reflected.z)*4.7,reflected.y*12.);
  float band=gravel(glazingUV*vec2(6.,.65));
  float rim=.022+.29*pow(1.-abs(dot(n,ray)),4.);
  vec3 glint=vec3(.1,.16,.35)*band+vec3(.42,.5,.8)*smoothstep(.54,.89,gravel(glazingUV*1.14))*band;
  c=c*(1.-rim*.64)+glint*(.43+rim);
  if(flag>7.5&&flag<8.5){
   // Reflected advertising against a nearly black upper curtain wall.
   float az=atan(reflected.x,reflected.z);
   float column=1.-smoothstep(.096,.127,abs(az-1.846-.046*sin(wy*.16)));
   float d=exp(-sq((wy-15.8)/5.3));
   vec3 poster=mix(vec3(.59,.05,.19),vec3(.018,.61,.44),smoothstep(.06,.88,sin(time*.36)));
   c=c*.64+vec3(.022,.022,.038)+column*d*(poster*(.37+.12*sin(wy*3.))+vec3(.23)*step(.84,sin(wy*2.)));
   c+=vec3(.15,.18,.26)*exp(-sq((az+2.87)*9.)-sq((wy-13.)*.31));
  }
  if(flag>8.5)c=c*.39+vec3(.71,.614,.49)*exp(-.091*abs(30.95-wy))*(.88+.21*band);

 }
 if(rel.w>0.)c*=wash(rel);
 // Occluded spill on the recess and metal edges adjacent to the tall red board.
 if(wy<mainLamp.y&&wy>3.04&&abs(wpos.x-mainLamp.x)<1.44&&abs(wpos.y-mainLamp.z)<1.1&&rel.w==0.){
  vec2 off=wpos-mainLamp.xz;
  float across=abs(dot(off,hoodAxis)),back=dot(off,vec2(-hoodAxis.y,hoodAxis.x));
  float height=mainLamp.y-wy;
  float penumbra=smoothstep(.525,.63,across+max(0.,.465-back)*.64);
  float mask=smoothstep(.073,.27,back)*(1.-smoothstep(.66,.97,back))*penumbra;
  c+=vec3(.63,.41,.31)*mask*lampsOn*exp(-sq(across/(.49+height*.39))-.96*height);
 }
 // Screen irradiance stays on the fascia and eaves. A camera-facing sprite here
 // would slice diagonally through the housing when seen from either sidewalk.
 if(wy>.16&&wy<9.8&&wpos.x< -7.&&wpos.x> -21.&&wpos.y>33.&&wpos.y<45.){
  vec2 offset=wpos-mainLamp.xz;
  float along=dot(offset,hoodAxis)-3.72;
  float z=dot(offset,vec2(-hoodAxis.y,hoodAxis.x))-.51;
  vec2 outside=max(abs(vec2(along,wy-5.277))-vec2(2.4,1.371),vec2(0.));
  float light=exp(-1.28*dot(outside,outside)-2.08*z*z);
  float wide=exp(-.082*along*along-.174*sq(wy-5.13)-.27*z*z);
  vec3 cool=(vec3(.048,.078,.154)*light+vec3(.062,.06,.133)*wide);
  float storefront=exp(-sq((wy-1.76)/1.29)-.154*sq(along)-.529*z*z);
  c+=(cool+vec3(.173,.179,.221)*storefront)*(1.-min(c,vec3(1.)))*((flag>1.5&&flag<2.5)?.27:1.);
 }
 if(wy<2.29&&wy>.12&&wpos.x< -10.&&wpos.y>37.&&wpos.y<41.5){
  float reveal=exp(-sq((wpos.x+14.32)/2.5)-sq((wy-1.55)/1.01));
  c+=vec3(.208,.232,.286)*reveal*smoothstep(.51,.91,c.b);
 }
 // Overhanging louvers on the upper floors of the east tower.
 if(wy>31.&&wpos.x>33.&&wpos.y>48.&&wpos.y<78.2){
  c*=mix(.73,.865,smoothstep(.37,.89,c.g));
 }
 if(wy>27.&&wpos.x< -16.&&wpos.y>51.&&wpos.y<95.){
  c*=1.-.79*smoothstep(27.,32.,wy);
 }
 float fog=.218*smoothstep(38.,138.,depth)+.255*smoothstep(125.,360.,depth)+.38*smoothstep(360.,730.,depth);
 vec3 air=mix(vec3(.048,.051,.087),vec3(.014,.017,.044),smoothstep(9.,127.,wy));
 gl_FragColor=vec4(mix(c,air,fog),1.);
}`});
let positions=[],colors=[],uvs=[],flags=[],photons=[],indices=[];
function quad(a,b,c,d,k,tex=null,mode=1,top=null){
 let n=positions.length/3,p=rgb(k),q=top===null?p:rgb(top);
 for(let v of [a,b,c,d]){
  positions.push(v[0],v[1],-v[2]);
  if(mode===2&&tex===ads.bulletin){
   photons.push((v===a||v===d)?0:1,(v===a||v===b)?0:1,1,0)
  }else if(mode===4&&tex){
   let u=(v===a||v===d)?0:1;
   if(tex===ads.tea)u=.14+.644*u;
   photons.push(u,(v[1]-10)/22.15,0,0);
  }else if(fixture){
   let {u,w,x,z,y,spacing,arm}=fixture;
   photons.push((v[0]-x)*u+(v[2]-z)*w,y-v[1],spacing*.5,arm);
  }else photons.push(0,0,0,0)
 }
 if(isTest&&tex){
  const tag=lettering.get(tex);
  if(tag||Object.values(ads).includes(tex)||tex[0]>=ads.bloom?.[0]&&tex[2]<=ads.bloom?.[2]&&tex[1]>=ads.bloom?.[1]&&tex[3]<=ads.bloom?.[3]){
   let board={name:tag?.txt||'poster',vertical:!!tag?.vertical,a,b,c,d,lit:!!fixture,tex};
   signPlanes.push(board)
  }
 }
 colors.push(...p,...p,...q,...q);indices.push(n,n+1,n+2,n,n+2,n+3);
 let [l,m,r,t]=tex||[0,0,0,0];uvs.push(l,m,r,m,r,t,l,t);let z=tex||mode<0?mode:0;flags.push(z,z,z,z)
}
function batch(parent=world){
 if(!indices.length)return;
 const g=new T.BufferGeometry();for(let [name,a,k] of [['position',positions,3],['tint',colors,3],['uv',uvs,2],['photometry',photons,4],['mode',flags,1]])g.setAttribute(name,new T.Float32BufferAttribute(a,k));
 g.setIndex(indices);let ob=new T.Mesh(g,basic);parent.add(ob);positions=[];colors=[];uvs=[];flags=[];photons=[];indices=[];return ob
}
function wall(a,b,l,h,k,tex,mode,top){quad(point(a,l),point(b,l),point(b,h),point(a,h),k,tex,mode,top)}
function slab(A,y,k,tex,mode){quad(...A.map(a=>point(a,y)),k,tex,mode)}
function line(a,b,w,y,c,tex,mode){
 let n=dist(a,b),u=(b[1]-a[1])*w/(2*n),v=(a[0]-b[0])*w/(2*n);
 slab([[a[0]+u,a[1]+v],[b[0]+u,b[1]+v],[b[0]-u,b[1]-v],[a[0]-u,a[1]-v]],y,c,tex,mode)
}
function block(A,l,h,k,solid=false){
 if(solid)obstacles.push(A);
 A.forEach((a,i)=>{let b=A[(i+1)%A.length],s=.74+.26*cos(atan2(b[1]-a[1],b[0]-a[0])+.32);
 wall(a,b,l,h,mul(k,s),null,0,mul(k,s*.84))});
 if(A.length===4){slab(A,h,mul(k,1.16));if(l>0)slab(A,l,mul(k,.56))}
 else for(let j=1;j<A.length-1;j++)slab([A[0],A[j],A[j+1],A[0]],h,k);
}
function box(x,y,d,w,h,b,c,solid=false){block(rect(x-w/2,d-b/2,x+w/2,d+b/2),y,y+h,c,solid)}
function basis(a,b){let L=dist(a,b),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L;return (t,r=0)=>[a[0]+u*t+v*r,a[1]+v*t-u*r]}
function band(a,b,y,h,z,w,c){let p=basis(a,b),l=dist(a,b);block([p(0,z+w),p(l,z+w),p(l,z),p(0,z)],y,y+h,c)}
function pole(x,d,y,h,r,c,n=8,r2=r){
 for(let j=0;j<n;j++){let t=TAU*j/n,u=t+TAU/n,v=(t,h,r)=>[x+cos(t)*r,h,d+sin(t)*r];quad(v(t,y,r),v(u,y,r),v(u,y+h,r2),v(t,y+h,r2),mul(c,.78+.37*cos(t+1)))}
}
function beam(a,b,r,c){
 let p=new T.Vector3(...a),q=new T.Vector3(...b),n=q.clone().sub(p).normalize(),u=new T.Vector3().crossVectors(n,abs(n.y)>.85?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).normalize(),v=new T.Vector3().crossVectors(u,n);
 let poly=(a,i)=>a.clone().addScaledVector(u,cos(i*PI*.5+.7854)*r).addScaledVector(v,sin(i*PI*.5+.7854)*r).toArray();
 for(let i=0;i<4;i++)quad(poly(p,i),poly(q,i),poly(q,i+1),poly(p,i+1),mul(c,[1,.7,.45,.82][i]))
}
const basePitch=Math.atan(430/1095);
function shot(t=0){
 let s=clamp(t*30000/1001,0,TRACK.length-1),i=floor(s),[y,p,r]=lerp(TRACK[i],TRACK[min(i+1,TRACK.length-1)],s-i);
 camera.position.set(0,1.62,0);camera.rotation.set(basePitch,0,0,'YXZ');camera.rotateY(-y);camera.rotateX(p);camera.rotateZ(r)
}
function setView(x,d,y,yaw,pitch,roll=0){camera.position.set(x,y,-d);camera.rotation.set(pitch,-yaw,roll,'YXZ')}
// Render with multisampling. Downsample highlights and accumulate two spatial scales.
function effects(){
 let base=new T.WebGLRenderTarget(1,1,{samples:mobile?0:4}),pass=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,.01,5);eye.position.z=1;
 let levels=Array.from({length:4},()=>new T.WebGLRenderTarget(1,1,{depthBuffer:false}));
 let vert='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 function program(u,f){return new T.ShaderMaterial({vertexShader:vert,fragmentShader:'varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false})}
 let blur=program({src:{value:null},px:{value:new T.Vector2()},first:{value:0}},`
 uniform sampler2D src;uniform vec2 px;uniform float first;
 vec3 glow(vec2 at){
  vec3 c=texture2D(src,at).rgb;
  return c*mix(1.,smoothstep(.21,.82,max(c.b,max(c.r,c.g))),first);
 }
 void main(){vec2 d=vec2(px.x,-px.y);gl_FragColor=vec4((glow(v)*.4+glow(v+px)+glow(v-px)+glow(v+d)+glow(v-d))/4.4,1.);}
 `);
 let film=program({src:{value:base.texture},nearGlow:{value:levels[1].texture},farGlow:{value:levels[3].texture},time:clock,dx:{value:new T.Vector2()}},`
 uniform sampler2D src,nearGlow,farGlow;uniform float time;uniform vec2 dx;
 float noise(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 void main(){
  vec3 c=texture2D(src,v).rgb;
  vec3 a=texture2D(nearGlow,v).rgb,b=texture2D(farGlow,v).rgb;
  vec2 o=v-.5;
  // Mild off-axis diffusion at the edge of the wide lens.
  vec2 delta=dx*o*(.78+2.25*dot(o,o));
  vec3 halo=.5*(texture2D(src,v+delta).rgb+texture2D(src,v-delta).rgb);
  c=mix(c,halo,.218+dot(o,o)*.31);
  vec3 filmColor=(c*.99+(.27*a+.46*b)*vec3(.65,.8,1.18)*(1.-.89*c))*(1.02-.36*dot(o,o));
  filmColor+=vec3(.0,.0015,.0039)*(1.-smoothstep(.01,.14,c.g));
  filmColor+=(.023*(noise(gl_FragCoord.xy)-.5)+.021*(noise(gl_FragCoord.xy+mod(floor(time*29.97),117.))-.5))*smoothstep(.003,.08,dot(c,vec3(.5)));
  gl_FragColor=vec4(filmColor,1.);
 }`);
 let strip=new T.Mesh(new T.PlaneGeometry(2,2),blur);pass.add(strip);
 return {resize(w,h){film.uniforms.dx.value.set(1/w,1/h);base.setSize(w,h);for(let t of levels){w=max(1,w>>1);h=max(1,h>>1);t.setSize(w,h)}},
 draw(){
  renderer.setRenderTarget(base);renderer.render(scene,camera);
  strip.material=blur;let src=base;
  for(let target of levels){
   blur.uniforms.src.value=src.texture;blur.uniforms.first.value=+(src===base);
   blur.uniforms.px.value.set(.89/src.width,.89/src.height);
   renderer.setRenderTarget(target);renderer.render(pass,eye);src=target
  }
  strip.material=film;renderer.setRenderTarget(null);renderer.render(pass,eye)
 }}
}
