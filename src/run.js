scene.background=new T.Color(0,0,0);if(clay)scene.background.setRGB(.25,.31,.42);
if(clay)whiteRoad();else ground();
stripes();volumes();
if(!clay){decorate();detailPass();street();eastLights();if(typeof westCorner==='function')westCorner();if(typeof evening==='function')evening();skyline();district();if(typeof populate==='function')populate()}
batch();
const finish=typeof effects==='function'&&!clay?effects():null;
function resize(){
 let W=innerWidth,H=innerHeight,k=isTest?1:min(devicePixelRatio,sqrt((mobile?1250000:2520000)/(W*H)));
 let w=Math.round(W*k),h=Math.round(H*k);renderer.setSize(w,h,false);
 camera.aspect=W/H;camera.fov=52.500485+(1-smooth(.55,1.65,W/H))*20;camera.updateProjectionMatrix();finish?.resize(w,h);
}
addEventListener('resize',resize);resize();
function draw(t,kind='shot',s=t){
 clock.value=t;
 if(kind==='shot')shot(t);
 if(isTest&&kind==='car')setView(-4.78,3.48,1.29,1.215,-.077);
 if(isTest&&kind==='rearcar')setView(4.59,3.31,1.14,-1.099,-.056);
 if(isTest&&kind==='low')setView(0,0,1.62,0,-.06);
 if(isTest&&kind==='fleet')setView(1.82,37.57,1.154,.586,-.062);
 if(kind==='walk'||kind==='cut')tour(s,kind==='cut');
 if(kind==='overview')setView(0,6,71,0,-1.37);
 if(kind==='front'||kind==='dark'){setView(-14.736,33.651,1.62,-.506098,.512)}
 if(kind==='angle')setView(-10.27,36.35,1.62,-1.177,.457);
 if(kind==='shops')setView(-18.67,32.61,1.62,.253,.442);
 if(isTest){lampsOn.value=kind==='dark'?0:1;if(window.lampGlow)lampGlow.visible=!!lampsOn.value}
 if(kind==='plaza')setView(13.02,30.24,1.653,-2.734,.292);
 if(kind==='district')setView(...neighbourhood(s));
 if(kind==='lantern')setView(...nightRoute(s));
 if(kind==='night')setView(-8.87,36.67,1.62,3.371,.265);
 if(kind==='cafe')setView(-2,13,1.62,-2.20,.285);
 if(kind==='station')setView(0,24,1.62,.37,.3);
 if(kind==='street')setView(-5,24,1.62,-.49,.19);
 if(kind==='reverse')setView(-7,33,1.62,PI,.18);
 if(isTest&&kind==='friends')setView(-10.16,-44.15,1.62,1.90,-.116);
 if(isTest&&kind==='entry')setView(19.7,23.5,1.62,.21,.124);
 if(isTest&&kind==='circle')setView(-7,33,1.62,PI,.32);
 if(isTest&&kind==='eats')setView(1,15,1.62,2.37,.313);
 if(isTest&&kind==='facade')setView(-9,23,1.62,-.47,.4);
 if(isTest&&kind==='eastbank')setView(-1,39,1.62,.03,.265);
 if(isTest&&kind==='chestnut')setView(-12.8,32.2,1.62,-.4,.386);
 if(isTest&&kind==='mallside')setView(-23,28,1.62,-.735,.387);
 if(kind==='alley')setView(-25,69,1.62,PI/2,.12);
 for(let u of updates)u(t);
 renderer.info.reset();if(finish)finish.draw();else renderer.render(scene,camera)
}
if(isTest)window.inspectScene={signPlanes,litFaces,sim(t,walking=true){if(walking==='district')setView(...neighbourhood(t-9.16));else if(walking==='lantern')setView(...nightRoute(t-9.16));else if(walking)tour(t-9.16);else shot(t);flowCheck.step(t);return [camera.position.x,-camera.position.z]},project(p){return new T.Vector3(p[0],p[1],-p[2]).project(camera).toArray()},canStand};
if(isTest)window.inspectScene.screens=()=>{
 const out={},inside=(b,t)=>b.tex&&b.tex[0]>=t[0]-1e-6&&b.tex[2]<=t[2]+1e-6&&b.tex[1]>=t[1]-1e-6&&b.tex[3]<=t[3]+1e-6;
 for(let name of ['bloom','mint','tea'])out[name]=signPlanes.filter(b=>inside(b,ads[name])).map(b=>({a:b.a,b:b.b,c:b.c,d:b.d,tex:b.tex}));
 out.led=[];
 scene.traverse(o=>{if(o.isMesh&&o.material&&o.material.uniforms&&o.material.uniforms.reel){let p=o.geometry.attributes.position,q=[];for(let i=0;i<p.count;i++){let v=new T.Vector3().fromBufferAttribute(p,i);o.localToWorld(v);q.push([v.x,v.y,-v.z])}out.led.push({corners:q,rows:o.material.uniforms.reel.value.image.height/400})}});
 return out
};
draw(0);window.demo={draw,info:()=>({triangles:renderer.info.render.triangles,calls:renderer.info.render.calls,textureRows:ay+ah,additionalRows:extraRows.reduce((n,r)=>n+r.h,0),obstacles:obstacles.length,people:window.peopleCount,cars:window.carCount,camera:camera.position.toArray()}),frame:()=>canvas.toDataURL('image/jpeg',.958)};
if(!isTest&&typeof interact==='function')interact()
