// Distance in metres advances the gait. Analytic two-link leg IK keeps the support sole at road height.
function legs(o){
 const stride=o.stride, g=o.activity, base=o.gait, phase=base-floor(base);
 let hip=.906-.039*g+.038*g*(.5-.5*cos(phase*TAU*2-.66));
 // Preserve a fixed stance while waiting. On a tight turn take small alternating pivot steps.
 let idle=sin(o.sway*3.1)*.066,l=.42;
 let pivot=smooth(.26,2.54,abs(o.turnRate||0))*(1-g);
 for(let s=0;s<2;s++){
  let f=(phase+.5*s)%1,r=s===0?1:-1,leg=o.legs[s];
  let u=clamp((f-.572)/.428),v=sin(u*PI),d=(.286-f+u*u*(3-2*u))*stride;
  // Rock from the heel through a flat plant to toe-off. Keep the pivot on the asphalt.
  let toe=smooth(.389,.607,f)*(1-smooth(.61,.846,f)),heel=f<.15?1-smooth(0,.119,f):smooth(.80,.985,f);
  let pitch=(.452*toe-.286*heel)*g;
  let lift=(g*.069+pivot*.054)*v*v+.18*max(0,sin(pitch))-.072*min(0,sin(pitch))+.075*(cos(pitch)-1);
  d+=.075*sin(pitch)+(pitch>0?.18:-.072)*(1-cos(pitch));
  let fwd=mix(r*idle,d,g);
  leg[2]=pitch;leg[3]=fwd;leg[0]=.084+lift;
  hip=min(hip,leg[0]+sqrt(max(.02,4*l*l-fwd*fwd))-.0012)
 }
 o.hip=hip;
 for(let leg of o.legs){
  let y=hip-leg[0],z=leg[3],a=Math.atan2(z,y),bend=Math.acos(clamp(hypot(y,z)/(.84)));
  leg[0]=a+bend;leg[1]=a-bend
 }
}
const peopleMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time:clock,face:{value:facePaint()}},vertexShader:`
 attribute vec4 tone,body,legL,legR,life,gesture;
 attribute vec3 palette;
 vec3 unpackRGB(float x){return mod(floor(x/vec3(65536.,256.,1.)),256.)/255.;}
 attribute float bone;
 varying vec3 light,local;varying vec4 expression;
 varying vec2 category;varying float skirtOcclusion;
 uniform float time;
 vec2 turn(vec2 v,float a){float s=sin(a),c=cos(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
 void main(){
  vec3 q=position,n=normal;
  float a=body.x,w=body.y,r=sign(bone),j=abs(bone),id=gesture.x;
  float s=cos(a+.01),bounce=body.z-.924,phone=gesture.y,carry=max(0.,gesture.z);
  float checkTime=max(0.,-gesture.z),speaking=max(0.,gesture.w),listening=max(0.,-gesture.w);
  float stepTurn=life.z,beat=time*(3.7+life.y)+life.x;
  float breath=.0036*sin(life.x+time*(1.25+.42*life.y));
  float balance=sin(life.x+time*(.53+.17*life.y)+.74*sin(life.x*3.+time*.54));
  // The pelvis travels over the support foot. An idle weight shift leaves both soles planted.
  float lateral=-.024*w*sin(a-.17)+.032*(1.-w)*balance;
  float twist=(.066+.036*life.y)*s*w+life.w*.21-.037*stepTurn;
  float tilt=-.023-.041*w-.016*(1.-w)*balance-phone*.059-.032*checkTime;
  expression=vec4(life.x,phone,speaking,0.);
  skirtOcclusion=1.;
  if(j==1.||j==3.){
   vec4 leg=r>0.?legL:legR;
   vec2 root=vec2(body.z,0.),knee=root+turn(vec2(-.42,0.),-leg.x);
   vec2 ankle=knee+turn(vec2(-.42,0.),-leg.y);
   vec2 high=root+turn(q.yz-vec2(.924,0.),-leg.x);
   vec2 low=knee+turn(q.yz-vec2(.504,0.),-leg.y);
   float f=smoothstep(.435,.557,q.y);
   if(j==3.){q.yz=ankle+turn(q.yz-vec2(.084,0.),leg.z);n.yz=turn(n.yz,leg.z);}
   else{q.yz=mix(low,high,f);n.yz=turn(n.yz,-mix(leg.y,leg.x,f));}
   if(j==1.){
    // Keep the waist inside the coat as the pelvis rotates.
    float waist=smoothstep(.748,.899,position.y);
    q.x*=1.-.175*waist;q.z*=1.-.298*waist;
   }
   if(j==1.&&(id==1.||id==5.||id==11.||id==15.)){
    float hem=(id==5.?.257:id==15.?.413:.586);
    skirtOcclusion=hem+bounce+.052-q.y;
    q.z*=1.-.28*smoothstep(hem-.1,hem+.035,position.y);
   }
   q.x+=lateral*smoothstep(.084,.88,position.y)+r*.016*(1.-w)*(1.-f);
   // In a turn the planted ankle trails the hips and catches up during swing.
   float phase=fract(a*.1591549431+(r>0.?.5:0.));
   float lag=phase-.286-smoothstep(.572,1.,phase);
   float yaw=clamp(lag*stepTurn*(.78-.51*w),-.43,.43)*(1.-smoothstep(.17,.74,position.y));
   q.xz=turn(q.xz,yaw);n.xz=turn(n.xz,yaw);
  }else{
   if(j==2.||bone==-8.||j==9.){
    // A shoulder leads the hand. Elbow and wrist reverse slightly later,
    // and the person carrying a bag keeps that arm closer to their side.
    float offset=sin(life.x*5.1+r*1.32),lag=.14+.07*offset;
    float swing=life.y*w*((.303+.031*offset)*cos(a-.19*life.y)+.034*sin(2.*a+1.6));
    float top=-r*(swing-.039*balance*(1.-w));
    float flex=.17+.042*offset+.022*sin(beat*.37+r)+.12*w
               +w*(.15*max(0.,r*cos(a-lag))+.049*r*sin(a-.44));
    float bag=r<0.?carry:0.,readScreen=r>0.?phone:0.,watch=r<0.?checkTime:0.;
    float stress=smoothstep(-.81,.95,sin(beat+.38*sin(beat*1.83)));
    float talk=(r<0.?1.-carry:carry)*speaking*(.43+.45*stress);
    top=mix(top*(1.-.71*bag),-.148+.146*cos(beat+.14)+.052*sin(beat*1.54),talk);
    flex=mix(flex*(1.-.43*bag),1.39+.18*sin(beat-.4)+.085*cos(beat*1.36),talk);
    top=mix(top,-.49+.026*sin(life.x+.83*time)+.024*s*w,readScreen);
    flex=mix(flex,1.64+.041*sin(time*1.92+life.x),readScreen);
    top=mix(top,-.24,watch);flex=mix(flex,1.61,watch);
    vec2 shoulder=vec2(1.371,.0);
    vec2 elbow=vec2(1.087,-.02);
    vec2 hinge=shoulder+turn(elbow-shoulder,top);
    float mixElbow=1.-smoothstep(1.042,1.151,q.y);
    float wrist=1.-smoothstep(.81,.894,position.y);
    float bend=wrist*(.064*r*w*cos(a-.91)+.036*sin(beat*.37+offset))*(1.-readScreen-bag-watch)
              +(j==9.?-.16:wrist*-.09)*readScreen+talk*wrist*.22*cos(beat-.51);
    vec2 palm=vec2(.839,.019);
    vec2 fore=hinge+turn(palm+turn(q.yz-palm,bend)-elbow,top-flex);
    float spin=top-flex*mixElbow+bend;
    if(bone==-8.){
     vec2 grip=vec2(.82,.042);
     vec2 handle=hinge+turn(grip-elbow,top-flex);
     spin=.112*w*sin(a-.72)+.018*balance+tilt;
     fore=handle+turn(q.yz-grip,spin);
    }
    q.yz=mix(shoulder+turn(q.yz-shoulder,top),fore,mixElbow);
    n.yz=turn(n.yz,spin);
    float inward=.143*readScreen+.215*watch+(.061+.029*sin(beat-.55))*talk;
    float freeArm=1.-max(max(bag,readScreen),watch);
    q.x+=r*mixElbow*freeArm*(.007*balance+.006*offset+.014*talk*sin(beat*.7)
         -.029*w*max(0.,r*cos(a-.32))*wrist);
    q.x-=r*inward*(1.-smoothstep(.88,1.113,position.y));
    q.x+=r*(.009+.012*w)*(1.-bag-readScreen-watch)*mixElbow;
   }else if(j==5.||j==7.){
    if(tone.a==5.){
     float syllable=.38+.41*sin(23.7*time+life.x)+.23*sin(35.1*time+life.x*4.);
     float speak=speaking*smoothstep(.05,.95,syllable);
     expression.w=speak;
     q.y-=.0058*speak*(1.-smoothstep(1.507,1.523,q.y));
     q.z-=.0026*speak*(1.-smoothstep(1.483,1.519,q.y));
     q.y+=.0025*speaking*smoothstep(1.576,1.596,q.y)*(1.-smoothstep(1.601,1.634,q.y));
    }
    // A little per-person variation in the jaw, cheeks and cranium.
    float variation=sin(life.x*21.39),temple=smoothstep(1.53,1.598,position.y);
    q.x*=1.+.047*variation*(1.-temple)+.019*cos(life.x*9.71)*temple;
    q.y+=.005*variation*(1.-smoothstep(1.48,1.581,position.y));
    float look=life.w-.054*w*s-.17*phone+.077*checkTime;
    float nod=.105*listening*smoothstep(.12,.99,cos(beat*.59))*(.63+.37*sin(beat*1.95));
    float pitch=.022+.022*balance+.019*w*sin(a*2.-.6)+phone*.49+checkTime*.61+nod+.036*speaking*sin(beat-.6);
    // Anchor the ponytail at the scalp and let only the ends lag the head.
    float ends=j==7.?1.-smoothstep(1.29,1.612,position.y):0.;
    float hair=1.-.66*ends;
    float roll=(.031*balance+.053*listening*sin(.37*beat)-.008*stepTurn+.025*speaking*sin(beat*.59))*hair;
    q.xy=turn(q.xy-vec2(0.,1.482),roll)+vec2(0.,1.482);n.xy=turn(n.xy,roll);
    q.yz=turn(q.yz-vec2(1.481,0.),pitch*hair)+vec2(1.481,0.);
    n.yz=turn(n.yz,pitch*hair);q.xz=turn(q.xz,look*hair);n.xz=turn(n.xz,look*hair);
    if(j==7.){q.x+=ends*(.024*w*sin(a-.8)+.013*stepTurn);q.z+=.016*ends*w*sin(a*2.-.5);}
   }else if(j==6.){
    float h=1.-smoothstep(.32,.92,q.y);
    // Envelope of the two thighs and knees, with a small lag in the fabric.
    float ly=clamp(.92-q.y,0.,.42),by=clamp(.50-q.y,0.,.36);
    vec2 dz=ly*sin(vec2(legL.x,legR.x))+by*sin(vec2(legL.y,legR.y));
    float upper=max(dz.x,dz.y),lower=min(dz.x,dz.y);
    q.z+=mix(lower,upper,smoothstep(-.13,.13,q.z))*.96;
    q.z+=.024*h*w*sin(a*2.-.47);
    q.y+=.024*h*w*sin(a*2.-.8);q.x+=h*w*.019*sin(a-.56);
   }else if(j==8.){
    q.z+=w*.044*sin(a-.81);q.y+=.016*w*sin(a*2.+.8);
   }
   float core=smoothstep(.89,1.391,position.y);
   float b=(j==2.||j==8.||j==9.)?1.:core;
   q.xz=turn(q.xz,twist*b);n.xz=turn(n.xz,twist*b);
   q.yz=turn(q.yz-vec2(.92,0.),-tilt*b)+vec2(.92,0.);
   n.yz=turn(n.yz,-tilt*b);
   q.y+=bounce+breath*b+.038*b*w*sin(a-.27)*q.x;
   q.x+=lateral*(1.-.37*b)+.012*stepTurn*w*b;
  }
  vec4 p=instanceMatrix*vec4(q,1.);
  vec3 view=normalize(cameraPosition-p.xyz),norm=normalize(mat3(instanceMatrix)*n);
  vec3 cloth=tone.rgb;
  if(tone.a==1.)cloth*=unpackRGB(palette.x);
  if(tone.a==2.)cloth*=unpackRGB(palette.y);
  if(tone.a==3.||tone.a==5.)cloth*=unpackRGB(palette.z);
  vec3 mall=vec3(-13.,5.35,-38.)-p.xyz;
  vec3 east=vec3(6.,1.3,-41.)-p.xyz;
  vec3 back=vec3(18.,11.,12.)-p.xyz;
  vec3 west=vec3(-22.,9.,-4.)-p.xyz;
  float key=1./(1.+.0064*dot(mall,mall));
  float lamp=1./(1.+.0037*dot(east,east));
  float city=1./(1.+.0026*dot(back,back));
  float shop=1./(1.+.0031*dot(west,west));
  float M=max(dot(norm,normalize(mall)),0.),E=max(dot(norm,normalize(east)),0.);
  float B=max(dot(norm,normalize(back)),0.),W=max(dot(norm,normalize(west)),0.);
  float edge=pow(1.-abs(clamp(dot(view,norm),-1.,1.)),3.);
  vec3 ambient=(vec3(.23,.224,.284)+.099*norm.y)+.065*key;
  vec3 lit=vec3(.61,.67,.97)*M*key+vec3(.36,.51,.87)*lamp*E+vec3(.59,.38,.46)*B*city+vec3(.54,.42,.38)*W*shop;
  float tintShift=.5+.5*sin(time*.36);
  float reflectedLight=1./(1.+.007*dot(p.xz-vec2(-17.,-1.4),p.xz-vec2(-17.,-1.4)));
  lit+=mix(vec3(.31,.068,.126),vec3(.076,.231,.244),tintShift)*reflectedLight*(.46+.84*W);
  lit+=vec3(.068,.102,.18)*B*city;
  // Low magenta bounce in the west-facing footage. Keep the station side cooler.
  vec3 redSource=vec3(10.,5.,-10.)-p.xyz;
  float redBounce=max(0.,dot(norm,normalize(redSource)))/(1.+.0043*dot(redSource,redSource));
  lit+=vec3(.39,.038,.066)*redBounce*(1.-smoothstep(14.,28.,-p.z));
  // Alternating warm shop lights and cool transit windows beyond the central intersection.
  vec2 ground=vec2(p.x,-p.z);
  float outside=smoothstep(15.,34.,length(ground-vec2(0.,19.)));
  float shopWindow=.5+.5*sin(p.x*.384+p.z*.258+sin(p.z*.22));
  vec3 streetTint=mix(vec3(.23,.255,.359),vec3(.475,.314,.227),shopWindow);
  float facing=max(0.,dot(norm,normalize(vec3(sin(.2*p.x),.81,cos(.316*p.z)))));
  lit+=streetTint*outside*(.56+facing*.94);
  float ao=.61+.39*smoothstep(0.,.69,q.y);
  if(j==5.)ao*=1.-.18*smoothstep(1.53,1.625,position.y);
  float sheen=(tone.a==4.?.15:.054)*pow(max(0.,dot(norm,normalize(view+normalize(mall)))),10.)*key;
  light=(cloth*(ambient+lit)*body.w+sheen)*ao+edge*(lit*.136+vec3(.017,.016,.024))*ao;
  if(tone.a==5.||tone.a==3.){
   // Soft fill from the pavement, a cool sky band and bounce from the shop behind the observer.
   vec3 fill=vec3(.159,.153,.181)+vec3(.205,.175,.169)*max(0.,dot(norm,normalize(vec3(-.52,.69,.58))));
   float skinAO=1.-.34*smoothstep(1.594,1.644,position.y);
   // The broad backlit window adds a cool contour. Soft warm pavement bounce
   // survives on downward-facing cheeks and hands.
   float skinEdge=pow(1.-clamp(dot(norm,view),0.,1.),2.);
   float side=max(0.,dot(norm,normalize(vec3(1.,.21,-.05))));
   vec3 bounceSkin=vec3(.216,.257,.394)*skinEdge*(.43+side*.67)*(.41+key)
        +vec3(.093,.069,.058)*max(0.,-norm.y);
   vec3 soft=cloth*(vec3(.29,.272,.318)+fill+lit*.76+bounceSkin)*skinAO*body.w;
   light=mix(light,soft,tone.a==5.?.88:(j==5.?.85:.56));
   if(tone.a==5.){
    float gloss=pow(max(dot(norm,normalize(view+normalize(east))),0.),23.);
    float window=pow(max(dot(norm,normalize(view+normalize(vec3(-.72,.55,.48)))),0.),35.);
    light+=vec3(.075,.078,.1)*gloss*(.33+lamp)+vec3(.044,.044,.063)*window*(.34+key);
    light+=skinEdge*vec3(.064,.076,.137)*key;
    light+=phone*vec3(.061,.081,.114)*max(0.,dot(norm,normalize(vec3(.34,-.69,.64))));
   }
  }
  if(tone.a==3.&&j==0.&&position.y>1.39)light*=1.09;
  if(tone.a==4.){
   float tint=smoothstep(.33,1.,sin(life.x*16.7));
   light*=mix(vec3(1.),vec3(1.83,1.36,1.18),tint);
   light+=vec3(.043,.023,.008)*tint;
   float gloss=pow(max(0.,1.-abs(dot(view,norm))),2.);
   float shine=pow(max(dot(norm,normalize(view+normalize(vec3(-.42,.57,.61)))),0.),13.);
   light+=vec3(.022,.021,.032)*(.58+.42*norm.y)+vec3(.055,.055,.078)*gloss
         +vec3(.073,.071,.087)*shine*(.34+key);
  }
  if(tone.a==6.)light=vec3(.56,.65,.84)*(.45+.55*phone);
  // At the far curb the camera exposes for the windows behind the crowd.
  // Fade that low-light response away as the observer approaches the group.
  vec2 stand=vec2(instanceMatrix[3].x,-instanceMatrix[3].z);
  float farView=smoothstep(10.,28.,length(cameraPosition.xz-instanceMatrix[3].xz));
  float station=smoothstep(5.,7.,stand.x)*(1.-smoothstep(24.,32.,stand.x))
                *smoothstep(23.,30.,stand.y)*(1.-smoothstep(36.,41.,stand.y));
  float arcade=smoothstep(-39.,-31.,stand.x)*(1.-smoothstep(-6.,-3.,stand.x))
               *smoothstep(29.,36.,stand.y)*(1.-smoothstep(41.,47.,stand.y));
  float pale=.465+.227*exp(-.121*pow(abs(stand.x+14.),2.));
  float deep=mix(.69,.262,smoothstep(8.,17.,stand.x))+.11*smoothstep(20.,23.,stand.x);
  vec3 response=mix(vec3(1.),vec3(1.,1.,.876)*pale,arcade);
  response=mix(response,vec3(1.,1.065,.92)*deep,station);
  light*=mix(vec3(1.),response,farView);
  float beam=1.-smoothstep(6.78,9.18,stand.x);
  // Backlighting from the mall and blue LEDs leaves the near backs in shadow.
  float south=(1.-smoothstep(1.,19.,stand.y))*smoothstep(-6.,-.1,stand.y)
    *(1.-smoothstep(10.,19.,abs(stand.x)));
  float backFacing=smoothstep(-.38,.58,norm.z);
  light*=mix(vec3(1.),mix(vec3(.72,.84,.89),vec3(.42,.53,.61),backFacing),south);
  light+=south*vec3(.022,.033,.056)*M*edge;
  light+=station*beam*vec3(.101,.148,.283)*(.31+edge*.64+E*.63)*ao;
  float midStreet=(1.-smoothstep(13.,23.,abs(stand.x)))*smoothstep(-2.,3.,stand.y)*(1.-smoothstep(20.,30.,stand.y));
  light*=mix(vec3(1.),vec3(.74,.765,.818),midStreet*(.67+.33*backFacing));
  local=position;category=vec2(tone.a,id);
  gl_Position=projectionMatrix*modelViewMatrix*p;
 }`,fragmentShader:`
 uniform float time;uniform sampler2D face;
 varying vec3 light,local;varying vec4 expression;
 varying vec2 category;varying float skirtOcclusion;
 // Pixel calculations in mm. Local geometry coordinates remain attached
 // to the skull as the jaw and head rotate. AA tracks apparent feature size.
 float bandAA(float v,float width,float aa){return 1.-smoothstep(width-aa,width+aa,abs(v));}
 vec3 portrait(vec3 skin,vec3 p,float id){
  vec2 uv=vec2(p.x*5.+.5,(p.y-1.449)*4.);
  vec2 cell=vec2(mod(id,4.),3.-floor(id*.25));
  vec3 col=skin*texture2D(face,(cell+clamp(uv,.006,.994))*.25).rgb;
  float x=abs(p.x)*1000.,y=p.y*1000.,s=sign(p.x);
  float px=clamp(.47*(fwidth(x)+fwidth(y)),.44,5.);
  float fine=1.-smoothstep(1.8,5.,px);
  float seed=expression.x, girl=mod(id,2.);
  // Irregular independent blinks, including occasional pairs.
  float cycle=3.2+1.18*sin(seed*4.07);
  float t=mod(time+seed*2.72,cycle);
  float flick=1.-smoothstep(.01,.126,abs(t-.135));
  if(sin(seed*7.)>.38)flick=max(flick,1.-smoothstep(.004,.105,abs(t-.426)));
  // Brief saccades followed by a held gaze, biased toward the screen when reading.
  float lookClock=time*(.83+.27*sin(seed))+seed*1.57;
  float lookKey=floor(lookClock);
  float focus=mix(sin(lookKey*4.87+seed),sin((lookKey+1.)*4.87+seed),smoothstep(.925,1.,fract(lookClock)));
  focus*=1.-.72*expression.y;
  float eye=32.+1.5*sin(id*3.4);
  float X=x-eye,Y=y-1583.-X*(.061+.065*cos(7.*id));
  float r=X/(13.47+.72*girl+1.*sin(3.07*id));
  float h=max(0.,1.-r*r);
  float height=(3.64+.84*girl+.92*sin(7.94*id)+.39*sin(seed*4.))*(1.-.19*expression.y);
  height*=1.+.052*sin(seed+id*5.)*s-.078*expression.z;
  float top=mix(height,-2.95,flick)*h*(1.-.14*r),base=-3.22*h*(1.+.13*r);
  float lid=1.-smoothstep(.86,1.1,abs(r));
  vec3 ivory=vec3(.745,.717,.705)*(.244+dot(skin,vec3(.29,.67,.2)));
  if(abs(X)<22.&&abs(Y)<13.){
   float dx=X-s*1.72*focus+.52;
   float dy=Y+1.45*expression.y+.32*sin(2.*seed+time)-.65;
   float dist=length(vec2(dx,dy));
   float aperture=smoothstep(base-px,base+px,Y)*(1.-smoothstep(top-px,top+px,Y))*lid*(1.-flick);
   vec3 iris=mix(vec3(.102,.056,.044),vec3(.247,.151,.076),smoothstep(1.,5.,dist));
   iris*=.61+smoothstep(-2.,1.,-dy)*.57;
   iris*=1.-.64*bandAA(dist-5.29,.71,px);
   iris*=1.-.74*bandAA(dist,3.05,px);
   iris*=.39+dot(skin,vec3(.5,.62,.19));
   vec3 ball=mix(iris,ivory,smoothstep(5.65-px,5.65+px,dist));
   ball*=.54+.46*smoothstep(.35,3.4,top-Y);
   ball*=1.-.31*r*r;
   ball+=vec3(.81,.86,1.)*bandAA(length(vec2(dx+2.33*s,dy-1.19)),.85,px)*fine;
   ball+=vec3(.27,.22,.17)*bandAA(length(vec2(dx-1.8*s,dy+1.87)),.55,px)*fine;
   col=mix(col,ball,aperture);
   col*=1.-(.51+.16*girl)*bandAA(Y-top-.36,.88+.29*girl,px)*lid;
   col*=1.-.17*bandAA(Y-top-(2.66+.64*r),.58,px)*lid*fine;
   col*=1.-.069*bandAA(Y-base+5.14,.85,px)*lid*fine;
   col+=vec3(.04,.03,.029)*bandAA(Y-base+3.1,1.2,px)*lid*fine;
   col+=vec3(.029,.018,.023)*bandAA(Y-top-4.29,.67,px)*lid*fine;
   col*=1.-.17*bandAA(Y-base+.66,.49,px)*lid;
   col+=vec3(.049,.036,.029)*bandAA(Y-base+1.66,.58,px)*lid*fine;
  }
  if(x<30.&&y<1530.&&y>1493.){
   float u=x/(22.4+1.7*cos(id*7.8)),v=y-1515.-(1.38+1.61*sin(seed)+expression.z*2.56)*u*u-.74*s*u*sin(4.7*seed);
   float mask=1.-smoothstep(.88,1.07,u),curve=max(0.,1.-u*u);
   float upper=(4.25+.9*girl+1.28*sin(7.4*u))*curve;
   float lower=-(5.78+.82*girl)*curve;
   float opening=expression.w*4.7*curve;
   float a=smoothstep(lower-px,lower+px,v)*(1.-smoothstep(upper-px,upper+px,v))*mask;
   vec3 lip=skin*mix(vec3(.79,.46,.51),vec3(1.16,.737,.746),1.-smoothstep(-3.,1.,v));
   lip.gb*=1.-girl*.1;
   lip+=vec3(.069,.05,.052)*bandAA(v+3.21,.61,px)*curve*fine;
   col=mix(col,lip,a*(.68+.17*girl));
   vec3 mouth=vec3(.077,.022,.028);
   mouth+=ivory*.55*smoothstep(1.85,3.3,opening)*mask*bandAA(v-.79,1.,px);
   col=mix(col,mouth,mask*bandAA(v-.57*sin(u*5.),.59+opening*.59,px)*.88);
  }
  return mix(skin,col,smoothstep(.043,.092,p.z));
 }
 void main(){
  if(skirtOcclusion<0.)discard;
  vec3 c=light;
  // Reuse the existing mesh coordinates. Band-limit weave and strands
  // before they fall below one screen pixel to prevent glitter in motion.
  float footprint=length(fwidth(local));
  float detail=1.-smoothstep(.001,.009,footprint);
  if(category.x==5.&&local.z>.043)c=portrait(c,local,category.y);
  if(category.x>.5&&category.x<2.5){
   float a=local.y*45.+local.x*11.+sin(13.*local.x+local.z*11.)*3.;
   float hem=smoothstep(.994,1.12,local.y)*(1.-smoothstep(1.28,1.345,local.y));
   float knit=(1.-smoothstep(.0016,.0033,footprint))*sin(local.y*1230.+local.x*37.)*sin(local.x*1210.+local.z*450.);
   float pleat=sin(76.*local.x+local.z*53.+sin(local.y*16.+category.y)*1.74);
   c*=.962+.033*sin(a)+.034*cos(a*1.8+local.x*8.)+.046*pleat*(.57+hem)+.034*detail*knit;
  }
  if(category.x==4.){
   float u=atan(local.x,local.z+.001001)+.09*sin((local.y-1.6)*17.+category.y)+.053*sin(local.y*34.);
   float fibers=sin(u*96.+2.3*sin(u*63.+local.y*11.))+.6*cos(u*189.-local.y*91.);
   float locks=sin(u*19.+1.7*sin(u*7.+local.y*15.))+.57*cos(u*37.-local.y*39.);
   c*=.956+.061*locks+.087*detail*fibers;
  }
  gl_FragColor=vec4(c,1.);
 }`});
