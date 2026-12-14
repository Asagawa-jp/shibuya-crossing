// The public notice changes at source frames 363, 392 and 513.
// The five frames share one UV rectangle. No footage or photo textures.
function noticeReel(){
 const image=document.createElement('canvas');image.width=720;image.height=1800;
 const g=image.getContext('2d');
 for(let k=0;k<5;k++){
  g.save();g.translate(0,k*360);
  fill(g,grad(g,['#d9e2ff','#f1ecff','#e4e6ff'],720,360),0,0,720,360);
  const ink='#5267a5',face='"Hiragino Sans","Yu Gothic",sans-serif';
  if(!k){
   for(let j=0;j<6;j++){
    let a=j*PI/3;disc(g,291+15*cos(a),177+15*sin(a),9,ink);disc(g,291+15*cos(a),177+15*sin(a),5,'#e8edff')
   }
   label(g,'渋谷区',372,168,34,ink,153,face,500);
   label(g,'SHIBUYA CITY',373,196,11,ink,126,face,500)
  }else{
   g.save();g.beginPath();g.rect(41,56,294,218);g.clip();
   fill(g,grad(g,['#5f74b6','#ced6f9'],160,260),40,51,300,225);
   for(let j=0;j<17;j++){
    let x=j*21;
    fill(g,'#43599a',x,24,19,133);
    for(let t=0;t<7;t++)fill(g,sin(j*9+t*11.8)>.26?'#6373b2':'#bfd6ff',x+1,30+t*18,16,14);
   }
   path(g,[[20,143],[359,124],[351,301],[30,309]],'#7b88c3',1,true);
   for(let j=0;j<11;j++)path(g,[[14+j*32,280],[86+j*19,139]],'#bec8eb',4);
   let x=k===1?189:k===2?258:143;
   fill(g,k===1?'#dcdeff':'#9daee5',52,140,277,40);
   label(g,'安全なまち 渋谷',134,161,17,'#435d9c',152,face,600);
   for(let j=0;j<21;j++)fill(g,'#8ca4e5',56+j*13,187,10,24);
   if(k>1){
    fill(g,'#cedafa',89,117,136,102);fill(g,'#788acc',97,129,117,28);
    label(g,'ごみ箱',156,184,25,'#7181af',104,face,600)
   }
   if(k===3) {disc(g,198,110,83,'#b5c6ed');path(g,[[189,44],[240,114],[148,201]],'#667bbf',10)}
   if(k===4){x=91;fill(g,'#e1ebff',0,146,359,64);disc(g,267,167,36,'#95abec')}
   let suit=k===1?'#394986':'#e0e5fc';
   disc(g,x,86,19,suit);path(g,[[x-12,104],[x+14,104],[x+20,171],[x-17,174]],suit,0,true);
   path(g,[[x-10,111],[x-26,140],[x-42,154]],suit,10);
   for(let s of [-1,1])path(g,[[x+9*s,168],[x+18*s,201],[x+34*s,233]],suit,15);
   for(let j=0;j<1700;j++)fill(g,j%2?'#dde6ff35':'#3e479338',40+147*(1+sin(51*j)),56+109*(1+cos(5.44*j)),2,3);
   g.restore();
   const words=k<4?['渋谷のまちをきれいに。','ごみはお持ち帰りください。','Please keep our streets clean.','Take your litter home.']:['安全で快適な街へ。','歩行者にご配慮ください。','Please be considerate','of the people around you.'];
   for(let j=0;j<4;j++)label(g,words[j],510,j<2?104+j*36:191+(j-2)*23,j<2?21:15,ink,303,face,j<2?600:500);
   fill(g,'#a0afdd',357,167,300,1)
  }
  g.restore()
 }
 const map=new T.CanvasTexture(image);map.anisotropy=4;return map
}
// A fictional summer live poster, drawn in half-tone ink.
function livePoster(g,east){
 fill(g,grad(g,['#008fea','#004794','#0281c0'],242,409),0,0,480,400);
 for(let j=0;j<23;j++)path(g,[[33*j,-6],[33*j-130,404]],j%2?'#38b1ff92':'#0b4db585',7);
 for(let j=0;j<17;j++){let x=375+69*cos(j*2.3),y=144+128*sin(j*4.3);disc(g,x,y,20,'#ff304e55')}
 g.save();g.translate(east?194:119,east?164:219);g.rotate(-.12);g.scale(east?1:.62,east?1:.62);
 path(g,[[-208,272],[-164,162],[-64,115],[-42,66],[53,58],[65,102],[176,142],[259,265]],'#191c48',0,true);
 path(g,[[-94,140],[-44,109],[17,132],[62,97],[148,193],[87,288],[-45,261]],'#fc5771',1,true);
 path(g,[[-67,-86],[25,-106],[88,-48],[82,24],[59,71],[17,105],[-31,91],[-66,33]],'#f6bbc1',1,true);
 path(g,[[21,-97],[88,-55],[79,26],[41,83],[25,29],[54,15]],'#dc5780',1,true);
 for(let j=0;j<18;j++)disc(g,72*cos(j*.219),-46-76*sin(j*.219),30+10*cos(j*67),'#101336');
 for(let j=0;j<46;j++)path(g,[[-80+3*j,-124],[-24+3*j,-76],[-131+3*j,-6+sin(j)*13]],j%3?'#181542':'#2f2e66',6);
 for(let s of [-1,1]){
  path(g,[[35*s-23,-7],[35*s,-13],[35*s+22,-11]],'#271d4a',6);
  path(g,[[35*s-18,8],[35*s,4],[35*s+19,6]],'#171733',5);disc(g,35*s,9,5,'#152044')
 }
 path(g,[[5,8],[-5,36],[11,39]],'#a95378',5);path(g,[[-19,61],[9,58],[28,62]],'#782254',6);
 g.restore();
 if(east){label(g,'dip',422,46,59,'#e4f7ff',75,'sans-serif',700);label(g,'音 楽 と、夏。',82,53,17,'#d8fbff',125,japanese)}
 else{
  label(g,'つかめ！',310,110,63,'#ffffcf',276,japanese);
  label(g,'この夏のチャンス',316,188,34,'#ffffeb',275,japanese);
  fill(g,'#ffc23c',219,224,260,93);label(g,'SUMMER',345,273,54,'#fffdf7',236)
 }
 for(let y=0;y<400;y+=4)fill(g,'#10103f22',0,y,480,1)
}
