
let c=document.querySelector('canvas'),g=c.getContext('2d'),pi=Math.PI,S=Math.sin,C=Math.cos,gold='#f4d699',ink='#080e18';
function box(x,y,w,h,k){g.fillStyle=k;g.fillRect(x,y,w,h)}
function dot(x,y,r,k){g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
function poly(k,...a){g.fillStyle=k;g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.fill()}
function line(x,y,X,Y,k,w=1){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function label(s,x,y,n,k=gold,a='center'){g.font=n+'px Georgia,serif';g.textAlign=a;g.fillStyle=k;g.fillText(s,x,y)}
function light(x,y,r,k){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,k);l.addColorStop(1,'transparent');dot(x,y,r,l)}
let seed=82;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
let bg=document.createElement('canvas');bg.width=1560;bg.height=540;
function scenery(g){
let grad=g.createLinearGradient(0,0,0,450);['#090e21','#29485e','#82b2ad','#395464'].forEach((v,i)=>grad.addColorStop(i/3,v));box(0,0,1560,540,grad)
for(let i=0;i<500;i++)dot(rand()*1560,rand()*250,rand(), '#ffeccb88')
light(699,145,244,'#fff6bbcc');dot(699,145,81,'#fff1c8')
for(let i=0;i<120;i++){let x=rand()*1560,y=rand()*260;poly('#a9d2c927',x,y,x+180,y-5,x+65,y+5)}
for(let j=0;j<3;j++){
let k=['#466876','#2c495b','#152737'][j]
for(let i=0;i<40;i++){let x=rand()*1560,y=185+j*58+rand()*120;poly(k,x-180,440,x-40,y+35,x,y,x+90,y+72,x+210,440)}
for(let x=0;x<1560;x+=16+rand()*62){
let y=175+j*60+rand()*100,w=9+rand()*18;if(Math.abs(x-700)<110)y+=70
box(x-w,y,w*2,435-y,k);poly(k,x-w-5,y,x,y-w*3,x+w+5,y);box(x-1,y-w*4,2,w*4,k)
for(let z=y+12;z<385;z+=21)for(let b=-1;b<2;b++)if(rand()<.34)box(x+b*w*.55,z,2,8,'#ffcb86aa')
}
}
function tree(x,y,h,a,d){let X=x+S(a)*h,Y=y-C(a)*h;line(x,y,X,Y,'#0c1824',d*d*.42);if(d>1){tree(X,Y,h*.77,a+rand()*.95-.28,d-1);tree(X,Y,h*.71,a-rand()*.98,d-1)}}
for(let x of [25,135,892,1020,1410,1540])tree(x,440,110,rand()-.5,8)
for(let i=0;i<68;i++){let x=rand()*1560,y=400+rand()*38;g.save();g.translate(x,y);g.rotate(rand()*.6-.3);box(-5,-41,10,90,ink);box(-17,-31,34,7,ink);g.restore()}
}
let main=g;g=bg.getContext("2d");scenery(g);g=main


let mode='title',p,foes,wave,t=0,keys={},sparks=[],delay=0,ac,shake=0
function sound(f,d=.2){if(!ac)return;let o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*.4,ac.currentTime+d);v.gain.value=.09;v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
const nature=new Image();nature.src='./nature-9f424f639e.png';const atlas=new Image(),stone=new Image()
atlas.src='./atlas-4b52d1799d.png'
stone.src='./stone-efed18b901.png'
const rects=[[26,6,268,337],[378,0,320,343],[790,5,212,339],[1127,5,286,340],[60,358,235,345],[426,354,232,348],[840,351,132,353],[1129,407,281,296],[10,719,345,358],[392,709,309,373],[730,765,339,312],[1087,719,361,361]]
rects.push([80,0,470,623],[720,10,460,609],[10,630,610,619],[650,626,560,617]);function art(i,x,y,h,f=1,w=0){
let [a,b,c,d]=rects[i];w=w||Math.round(h*c/d)
g.save();g.translate(Math.round(x),Math.round(y));g.scale(f,1)
g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium'
g.drawImage(scaled(i>=12?nature:atlas,a,b,c,d,w,h),Math.round(-w/2),-h);g.restore()}
function shadow(x,y,r){g.save();g.translate(x,y);g.scale(1,.24);light(0,0,r,'#00020aff');light(0,0,r*.87,'#000212fa');g.restore()}
function glow(x,y,r,power=1){power*=1-.76*sun;
g.save();g.globalCompositeOperation='lighter';g.globalAlpha=power*(.86+.06*S(t*10+x)+.06*S(t*17+y))
light(x,y,r,'#ff630d68');light(x,y,r*.37,'#ff822451');g.restore()}
function flame(x,y,r){
glow(x,y,r)
for(let i=0;i<9;i++){let u=(i*.39+t*.59+x)%1;box(x+S(i*13+t*3)*12*u,y-u*48,1.5,2,'rgba(255,172,54,'+(1-u)+')')}}
const melee=new Image(),demon=new Image(),sellers=new Image()
melee.src='./melee-05b12e5cff.png'
demon.src='./demon-59b7074c9b.png'
sellers.src='./sellers-947d36b2fa.png'
let shots=[],pulse=null,ground,cache=new Map()
function scaled(img,x,y,w,h,W,H){
let key=[img===atlas?1:img===houses?2:img===melee?3:img===demon?4:5,x,y,w,h,W,H].join()
if(!cache.has(key)){
let b=document.createElement('canvas');b.width=W;b.height=H
let h2=b.getContext('2d');h2.imageSmoothingQuality='high';h2.drawImage(img,x,y,w,h,0,0,W,H);cache.set(key,b)}
return cache.get(key)}
function terrainLayer(){
if(!ground){
ground=document.createElement('canvas');ground.width=6000;ground.height=1800
let prev=g;g=ground.getContext('2d');stones();seed=76
for(let i=0;i<17500;i++){let x=rand()*6000,y=rand()*1790;line(x,y,x+8,y-2,'#97bbb12b',2)}
g=prev}
let w=Math.min(6000-cam,960/zoom),y=Math.max(0,cy),h=Math.min(1800,cy+540/zoom)-y
if(h>0)g.drawImage(ground,cam,y,w,h,cam,y,w,h)}
const heroCells=[
[0,0,312,301,168,295],[314,0,311,301,482,295],[628,0,314,302,785,288],[944,0,310,301,1093,289],
[0,313,312,303,168,607],[314,313,310,303,482,607],[628,313,314,303,780,605],[944,313,310,303,1093,606],
[0,624,312,306,160,924],[314,624,310,306,469,922],[628,624,314,307,779,924],[943,624,311,307,1104,922],
[0,944,312,300,163,1233],[314,944,315,300,456,1230],[635,944,307,300,763,1230],[943,944,311,300,1079,1230]]
function terror(a){
let v=a.vertical,att=a.cd>0,age=.61-a.cd,k=Math.floor(a.phase/2),big=q.meta>0
let j=0,cell,scale
if(big){
j=(v>0?0:v<0?3:6)+(att&&age>.09&&age<.47?2:a.walk&&k%2?1:0)
cell=[[0,0,424,385,221,365],[425,0,408,385,627,371],[835,0,419,385,1047,368],[0,414,425,387,220,783],[426,414,405,387,626,783],[833,414,421,387,1045,783],[0,837,408,403,269,1208],[411,837,371,403,615,1209],[785,837,469,403,1002,1209]][j]
scale=.57
}else{
j=v?(v<0?4:0)+(att?age<.305?2:3:a.walk?k%2:0):att?12+(age<.135?0:age<.285?1:age<.392?2:3):a.walk?8+k:8
cell=heroCells[j];scale=.423}
let [x,y,w,h,c,b]=cell
g.save()
if(v&&a.walk&&!att&&k>=2)g.scale(-1,1)
if(v&&att&&!big&&age>.305)g.scale(-1,1)
let bob=big?4+S(t*4)*3:a.walk?Math.abs(S(a.phase*pi/2))*2:0
let slide=att&&!big?Math.max(0,S(age*10.4-0.4))*9:0
g.translate(v?0:slide,(v||0)*slide-bob)
g.drawImage(scaled(big?demon:melee,x,y,w,h,Math.round(w*scale),Math.round(h*scale)),Math.round((x-c)*scale),Math.round((y-b)*scale))
g.restore()
g.save();g.globalCompositeOperation='lighter'
light(0,big?-124:-72,big?63:36,'#ff021d43')
if(att&&!big){
for(let i=0;i<2;i++){
let u=(age-.08-i*.238)/.235
if(u<0||u>1)continue
g.save();g.translate(0,-48);if(v)g.rotate(v*pi/2);if(i)g.scale(1,-1)
g.scale(1,v?.93:.83)
for(let m=0;m<14;m++){
let angle=-1.05+u*2.35-m*.074
g.globalAlpha=(1-m/14)*Math.sin(pi*u);g.strokeStyle=m<3?'#ffc7a6':'#ff163b';g.lineWidth=6-m*.37
g.beginPath();g.arc(0,0,108-i*9,angle-.09,angle+.01);g.stroke()}
g.restore()}}
g.restore()}
function ripple(x,y){pulse={x,y,age:0};sound(92,.63)}
function morph(){
if(q.cdR>0||p.cd>0||room)return
q.meta=15;q.cdR=q.bag[18]===3?18:24;ripple(p.x,p.y);save()}
function castBolt(){
let dx=p.vertical?0:p.f,dy=p.vertical||0
shots.push({x:p.x,y:p.y,dx,dy,travel:0,power:q.bag[17]?3:2})
sound(260,.31)}
function magicTick(d){
if(pulse&&(pulse.age+=d)>.65)pulse=null
q.cdR=Math.max(0,q.cdR-d)
if(q.meta>0){q.meta=Math.max(0,q.meta-d);if(!q.meta){p.cd=0;ripple(p.x,p.y)}}
for(let b of shots){
let travel=d*640;b.travel+=travel;b.x+=travel*b.dx;b.y+=travel*b.dy
let e=foes.find(e=>e.h>0&&Math.hypot(e.x-b.x,e.y-b.y)<44)
if(e){hitMob(e,b.power);b.travel=600;sound(115,.17)
for(let j=0;j<20;j++)sparks.push({x:e.x,y:e.y-55,u:C(j*2.4)*178,v:S(j*2.4)*178,l:.22})}}
shots=shots.filter(b=>b.travel<510)
if(foes.some(e=>!e.h)){foes=foes.filter(e=>e.h);save()}}
function aura(){
g.save();g.globalCompositeOperation='lighter'
for(let b of shots){
let y=b.y-55-Math.max(0,1-b.travel/158)*53
for(let i=9;i>=0;i--)dot(b.x-b.dx*i*6,y-b.dy*i*6+S(t*18+i)*3,12-i,'#f00c314d')
light(b.x,y,54,'#ff0a22');dot(b.x,y,10,'#ff4a26');dot(b.x,y,6,'#ffe9c3')}
if(pulse){let {x,y,age}=pulse,r=42+age*195
g.globalAlpha=1-age/.65;light(x,y-80,r*1.6,'#ff153e98')
for(let i=0;i<24;i++){let a=i*pi/12,X=x+C(a)*r,Y=y+S(a)*r*.4
poly('#ff093762',X-7,Y,X+7,Y,X+C(a)*28,Y-170*S(age*4.8)-i%5*11)}}
if(burst){let {x,y,age}=burst,u=age/.53,r=190*Math.min(1,age*4.5)
g.globalAlpha=1-u;light(x,y,190,'#ff193686')
for(let i=0;i<3;i++){g.beginPath();g.arc(x,y,r*(1-i*.11),0,pi*2);g.strokeStyle=['#ffd795','#ff5422','#ff153b'][i];g.lineWidth=4-i;g.stroke()}
for(let i=0;i<48;i++){let a=pi*i/24+u*.44,X=x+C(a)*r,Y=y+S(a)*r
poly('#ff3d1677',X-8,Y,X+9,Y,X+S(i)*20,Y-28-25*C(i*29))
gem(X,Y,4,'#ffe695')}}
if(q.ward>0){
let big=q.meta>0,Y=p.y-(big?95:58),W=big?126:74,H=big?115:73
g.globalAlpha=Math.min(1,q.ward);light(p.x,Y,H*1.25,'#427fff72')
for(let m=0;m<2;m++){g.beginPath();g.ellipse(p.x,Y,W-m*5,H-m*5,0,0,pi*2);g.strokeStyle=m?'#604df3':'#95eaff';g.lineWidth=1.6;g.stroke()}
for(let i=0;i<12;i++){let a=t*1.4+i*pi/6;gem(p.x+W*C(a),Y+H*S(a),4,'#9dfbff')}}
g.restore()}
const merchants={forge:['Бран · кузнец','Кираса выдержит удар, а клинок усилит обе твои атаки. Посмотри, что вышло из моей кузни.',0],inn:['Мира · хозяйка','Путь через лес неблизкий. Возьми с собой зелье, а если хватит монет, присмотрись к перстню.',1]}
function trade(){
let [name,msg,i]=merchants[room.id]
say(name,msg,['Показать товары','До встречи'])
dialog.seller=i;dialog.face=6+i}
function vendor(k){
let [name,,i]=merchants[k]
shadow(704,328,65);g.drawImage(sellers,i*627,637,627,610,632,188,144,141)
box(591,156,226,27,'#06101cec');label(name,704,175,17,gold)}

const cast=new Image(),lake=new Image()
cast.src='./cast-339b3d99a2.png'
lake.src='./lake-6843daf2e6.png'
function heading(a,x,y){
if(!x&&!y)return
if(Math.abs(y)>Math.abs(x)){a.vertical=Math.sign(y);return}
a.vertical=0;a.f=Math.sign(x)}
function controls(){return [+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),+(keys.KeyS||keys.ArrowDown||0)-(keys.KeyW||keys.ArrowUp||0)]}
function aim(){
let [x,y]=controls()
if(x&&y&&p.lastY)x=0
heading(p,x,y)}
function forward(a,b,range,width){
let dx=b.x-a.x,dy=b.y-a.y
let along=a.vertical?dy*a.vertical:dx*a.f
return along>=-8&&along<range&&Math.abs(a.vertical?dx:dy)<width}
const castFrames=[
[50,22,280,310,176,305],[346,22,582,310,482,304],[652,0,897,310,771,305],[949,65,1237,309,1085,301],
[60,320,286,617,171,613],[371,320,610,617,481,612],[652,313,905,619,778,613],[939,340,1254,617,1086,611],
[20,623,274,928,166,918],[310,670,664,928,425,910],[683,632,872,934,779,922],[1004,632,1199,934,1100,922],
[54,940,255,1247,159,1237],[383,940,577,1247,480,1237],[675,940,877,1247,783,1237],[990,940,1199,1247,1094,1237]]
function figure(i,h,mirror=false){
let [l,u,r,b,c,v]=castFrames[i],s=h/(v-u)
g.save();if(mirror)g.scale(-1,1)
g.drawImage(cast,l,u,r-l,b-u,(l-c)*s,(u-v)*s,(r-l)*s,(b-u)*s);g.restore()}
function sweep(dir,z,color){
g.save();g.translate(0,-47+dir*11);g.scale(1,dir*.73);g.rotate(pi/2)
for(let j=0;j<12;j++){g.beginPath();g.strokeStyle=color;g.globalAlpha=(j+1)*.067;g.lineWidth=1+j*.29
let ang=-1.05+z*2.15-(12-j)*.08
g.arc(0,0,81,ang,ang+.089);g.stroke()}g.restore()}
function monster(a){
let raise=a.w>0,hit=a.hit>0,k=Math.floor(a.phase/2)
if(a.vertical){
figure((a.vertical<0?4:0)+(raise?2:hit?3:a.walk?k%2:0),raise?119:hit?86:106,a.walk&&k>=2&&!raise&&!hit)
if(hit)sweep(a.vertical,1-a.hit/.18,'#ffb05e')
}else if(raise||hit)figure(raise?8:9,raise?120:91)
else art(3,0,a.walk?-Math.abs(S(a.phase*pi/4))*4:0,105+Math.round(2*S(t*5)),-1)
if(raise){glow(0,-87,70);let v=a.vertical
g.save();if(v)g.rotate(v*pi/2)
g.globalAlpha=.35+.26*S(t*20);box(0,-38,103,76,'#ce371638');line(0,0,103,0,'#ff9b55',2);g.restore()}
}
function coast(){
for(let x=Math.floor(cam/1086)*1086;x<cam+1300;x+=1086){
if(cy<84)g.drawImage(lake,0,0,2172,334,x,-175,1087,248)
if(cy>1160)g.drawImage(lake,0,397,2172,327,x,1712,1087,232)}
if(cy<80||cy>1160){
for(let j=0;j<115;j++){
let y=cy<80?-14-(j*119%146):1810+(j*119%137)
let x=cam-cam%1086+(j*227%1086)+S(t+j)*6
if(x<cam)x+=1086
let fade=(S(t*2.4+j*34)+1)*.24
box(x,y,3+6*fade,1,'rgba(138,218,244,'+fade+')')
}}
if(cam<720&&cy>950){
for(let j=0;j<23;j++){let y=1520+j*14
box(527,y,106,14,'#140f12');box(529+j%3,y,101,12,j%3?'#5c4034':'#70503b')
line(529,y,628,y,'#b68c60');line(537,y+5,605-j%5*7,y+6,'#392c25')
for(let x of [537,620])dot(x,y+5,1.7,ink)
if(j%5===0)for(let x of [525,635]){box(x-6,y-23,12,34,'#38241e');dot(x,y-23,7,'#967153');dot(x,y-23,4,'#57392b')}}
for(let x of [525,635]){box(x-4,1782,8,12,gold);glow(x,1784,76)}
}}

function strike(){
sound(145,.14)
for(let e of foes)if(forward(p,e,120,53)){
e.flash=.15;sound(83,.15)
for(let j=0;j<12;j++)sparks.push({x:e.x,y:e.y-56,u:p.vertical?Math.random()*250-125:p.f*(50+Math.random()*180),v:(p.vertical||0)*115+Math.random()*220-160,l:.22})
hitMob(e,q.bag[17]?2:1)}
foes=foes.filter(e=>e.h);save()}
function townhouse(x,y,f){
let i=x===1330||x===2170?0:x===1530||x===1250?1:2
let widths=[437,425,448],H=[542,493,566][i]
g.drawImage(scaled(houses,[0,437,864][i],0,widths[i],1180,220,H),x-110,y-H)}
function actor(a,enemy){
let {x,y,f}=a;if(a.vertical)f=1
shadow(x,y,48)
g.save();g.translate(x,y);g.scale(f,1)
if(a.inv>0&&S(t*42)>0)g.globalAlpha=.48
if(a.dash>0&&!a.vertical)g.rotate(.26)
if(a.flash>0)g.filter='brightness(2.5)'
if(enemy)monster(a);else terror(a)
if(enemy)for(let i=0;i<a.h;i++)box(i*13-18,-114,10,3,'#ff7653')
g.restore()}
function sceneryArt(a){
let [n,x,y,id]=a
if(x<cam-150||x>cam+960/zoom+150||y<cy-20||y>cy+540/zoom+570)return
let i=({marta:2,anna:2,witch:5,rada:5,leo:4,pilgrim:4,fire:7,camp:7,lamp:6,house:8,mill:8,bell:9,tower:9,beacon:9,market:10,altar:11,crypt:11})[id]
if(id==='pier')return;if(i===undefined){sprite(a);return}
let h=[0,0,101,0,106,100,127,82,566,405,187,162][i]
if(y>cy+540/zoom+h||i===8&&y>700&&p.y<=y-280)return;shadow(x,y,i>=8?130:51)
g.save()
if(i>=8&&p.y<y&&p.y>y-h-55&&Math.abs(p.x-x)<140)g.globalAlpha=.18
if(i===8&&y>700&&p.y<y-140)g.globalAlpha=clamp((p.y-y+280)/140,.0,g.globalAlpha)
if(id==='anna'){light(x,y-55,121,'#7effee99');g.filter='hue-rotate(160deg) brightness(1.6)';g.globalAlpha=q.end===1?.16:.8}
if(id==='rada')g.filter='hue-rotate(270deg)'
if(id==='leo')g.filter='hue-rotate(160deg)'
let f=['rada','leo','anna'].includes(id)||i===8&&x%3===0?-1:1
if(i===2||i===4||i===5){
let dx=p.x-x,dy=p.y-y
if(Math.hypot(dx,dy)<235){
if(Math.abs(dy)>Math.abs(dx)){g.translate(x,y);figure(({2:10,4:12,5:14})[i]+(dy<0?1:0),h);g.restore();if(i===2)glow(x+(dy<0?-1:1)*20,y-52,55);return}
f=dx<0?-1:1}}
if(i===8)townhouse(x,y,f);else art(i,x,y,h,f,i===9?228:0)
g.restore()
if(i===6||i===7){flame(x,y-(i===6?99:41),i===6?129:160);glow(x,y,96,.58)}
if(i===2)glow(x+f*22,y-55,55)
if(i===8&&!(y>700&&p.y<y-140))glow(x-37*f,y-60,102,.6)
if(i===11)glow(x-41,y-28,82)
if(i===10)glow(x+54,y-70,74)}
let pavement
function stones(){
if(!pavement){pavement=g.createPattern(stone,'repeat');pavement.setTransform(new DOMMatrix().scale(.61,.31))}
g.save();if(!window.earth){
window.earth=document.createElement('canvas');earth.width=earth.height=512
let ctx=earth.getContext('2d');seed=32
ctx.fillStyle='#132526';ctx.fillRect(0,0,512,512)
for(let i=0;i<19000;i++){let x=rand()*512,y=rand()*512;ctx.fillStyle=['#243634','#0a1a1e','#1c3231','#102027','#2b3831'][i%5];ctx.fillRect(x,y,rand()*8,rand()*4)
if(i%49===0){ctx.fillStyle=i%3?'#3b4a39':'#735638';for(let j=0;j<4;j++)ctx.fillRect(x+rand()*12,y+rand()*7,3,1.5)}}
window.moss=g.createPattern(earth,'repeat')}
box(0,0,6000,1800,moss);for(let r of roads)path(r,'#453931',74);g.globalAlpha=.74;for(let r of roads)path(r,pavement,68);g.restore()
g.save();g.beginPath();g.rect(1150,0,1150,1040);g.clip()
box(1150,0,1150,1040,pavement);box(1150,0,1150,1040,'#06091555')
for(let r of roads)path(r,'#b5864e19',85)
g.save();g.translate(1660,555);g.scale(2.38,1.52)
for(let r of [131,139,161,165]){g.beginPath();g.arc(0,0,r,0,pi*2);g.strokeStyle='#bc976558';g.lineWidth=3;g.stroke()}
for(let i=0;i<24;i++){g.rotate(pi/12);poly('#c09a6166',-5,150,0,141,5,150,0,159)}
g.restore();g.restore()}
const places=[
['Лесной алтарь',230,170,'altar'],['Ива · травница',780,320,'witch'],['Лунник',440,790,'flower'],
['Дом у колодца',1330,218,'house'],['Марта · звонарь',1530,485,'marta'],['Костёр',1700,635,'fire'],
['Лев · смотритель',1940,762,'leo'],['Старая мельница',2120,221,'mill'],['Колокольня',2450,455,'bell'],
['Затопленный склеп',3090,810,'crypt'],['Эхо Анны',3280,205,'anna'],['Полевой дневник',2680,710,'book'],
['Лунник',1050,120,'flower2'],['Лунник',2280,890,'flower3'],['Камень дорог',1210,546,'sign'],
['Рада · купчиха',1940,442,'rada'],['Рынок · Северные ряды',1690,222,'market'],['Западный причал',580,1530,'pier'],
['Соляная башня',3700,1330,'tower'],['Странник',4190,620,'pilgrim'],['Зеркальный пруд',4780,1400,'pool'],
['Потерянный груз',5600,430,'cargo'],['Восточный маяк',5650,1570,'beacon'],['Южный костёр',1970,1470,'camp']]
function safe(x,y){return x>=1150&&x<=2300&&y<=1040}
const blocks=[[1330,218],[1530,194],[1900,191],[1250,961],[1600,984],[2170,951],[2120,221],[1690,222],[2450,455],[3700,1330],[5650,1570]]

const saveKey='ashbell_world_1'
let q,cam=0,cy=0,near,dialog,notice='',timer=0,sw=0
function start(load){
q={x:1610,y:480,h:6};if(load)try{Object.assign(q,JSON.parse(localStorage.getItem(saveKey)))}catch{}
if(!q.city){q.x=1610;q.y=480;q.city=true}
p={x:q.x,y:q.y,h:q.h,f:-1,dash:0,roll:0,inv:0,cd:0,phase:0,vertical:0}
q.elapsed=q.elapsed||0;timeOfDay();foes=[];populate(true);askNew=false;
mode='play';keys={};near=null;timer=0;initRpg();update(0);save()}
function save(){try{Object.assign(q,{x:p.x,y:p.y,h:p.h});localStorage.setItem(saveKey,JSON.stringify(q));return true}catch{return false}}
function toast(s){notice=s;timer=3}
function say(name,msg,choices=[]){mode='talk';dialog={name,msg,choices,face:near&&near[0]===name?faces[near[3]]:undefined};sound(395)}
function count(){return +!!q.flower+!!q.flower2+!!q.flower3}
function goal(){return q.end?'Вернись к Марте за эпилогом':!q.begin?'Поговори с Мартой в городе':!q.west?'Пробуди лесной алтарь на северо-западе':!q.east?'Найди осколок в склепе к юго-востоку от города':!q.anna?'Отыщи эхо Анны к северу от склепа':'Поднимись к колоколу за восточными воротами'}
function use(inside=false){
if(!near)return
let [n,x,y,id]=near
if(!inside&&rooms[id]){enterRoom(near);return}
if(id==='market'){openUI('shop');return}
switch(id){
case 'marta':
if(q.end){q.ep=true;say(n,q.end===1?'Сегодня впервые за семь лет я услышала птиц. А голос сестры… Я уже не помню, как он звучал.':'Слышишь? Анна напевает за окном. Колокол молчит, но сегодня мы снова будем петь вместе.');break}
if(q.begin){say(n,goal()+'. Карта откроется клавишей M.');break}
q.begin=true;say(n,'Семь лет назад моя сестра Анна ударила в колокол и пропала. С тех пор на закате я слышу её голос. Верни два осколка колокола. Один в лесном алтаре, второй в склепе.');break
case 'altar':q.west=true;say(n,'Под корнями мерцает бронза. На осколке выбито «Первый удар зовёт рассвет». Вдали отзывается женский голос.');break
case 'crypt':q.east=true;say(n,'Ты поднимаешь второй осколок со дна чаши. Надпись гласит «Второй удар забирает голос звонаря». На севере вспыхивает огонёк.');break
case 'anna':if(q.end===1){say('Тишина','В траве лежит белое перо.');break}
if(q.west&&q.east){q.anna=true;say(n,'Я удержала второй удар. Пока колокол молчит, Марта ещё слышит меня. У колокола решишь сам. Позвонишь — рассеется проклятие. Спрячешь осколки — я останусь.')}else say(n,'Голос едва слышен. «Собери обе половины… Тогда я смогу говорить».');break
case 'bell':if(q.end)say(n,q.end===1?'Проклятие снято. Колокол снова звучит.':'Бронза спит под камнями.')
else if(q.anna&&q.begin)say(n,'Осколки срастаются в твоих руках. Марта ждёт в городе. Что ты оставишь ей?',['Позвонить и снять проклятие','Сохранить голос Анны'])
else say(n,goal()+'.');break
case 'witch':q.herbs=true;if(count()>=2&&!q.charm){q.charm=true;p.h=maxHealth();say(n,'Из лунника я сплела тебе оберег. Теперь у тебя восемь сердец.')}else say(n,q.charm?'Оберег по-прежнему хранит тебя.':'Мне нужны два лунника. Смотри у северной опушки и на юге леса. Принеси их, и я сплету оберег.');break
case 'leo':q.job=true;if(q.book&&!q.boots){q.boots=true;say(n,'Мой дневник! Возьми дорожные сапоги. В них ты будешь ходить быстрее.')}else say(n,q.boots?'Сапоги пришлись впору. Доброй дороги!':'Я обронил дневник по пути к склепу. Поищи у воды к востоку отсюда.');break
case 'book':q.book=true;say(n,'«Тени не покидают своих троп. Держись в стороне, и они пройдут мимо». На обложке имя смотрителя Льва.');break
case 'rada':q.order=true;if(q.cargo&&!q.lantern){q.lantern=true;say(n,'Мои фонари! Один оставь себе. Он будет освещать дорогу.')}else say(n,q.lantern?'Доброй дороги, путник.':'Груз фонарей пропал на дальнем востоке, к северу от маяка. Вернёшь его?');break
case 'cargo':q.cargo=true;say(n,'В ящике горят маленькие фонари. На крышке клеймо купчихи Рады.');break
case 'market':say(n,'Под навесом пахнет хлебом и сушёными яблоками. Торговцы ушли слушать песни Рады на востоке площади.');break
case 'pier':say(n,'На причале осталась лодка до маяка. Нажми T рядом с причалом, чтобы переправиться.');break
case 'beacon':say(n,'Отсюда видны огни западного причала. Нажми T у маяка для обратного пути.');break
case 'pilgrim':say(n,'Если устал, найди Зеркальный пруд южнее дороги. Его вода исцеляет.');break
case 'tower':say(n,'На стене вырезана стрелка на восток. «К пруду и маяку».');break
case 'pool':case 'camp':case 'fire':p.h=maxHealth();toast('Силы восстановлены');break
case 'sign':say(n,'← Лес и травница     •     Город и колокол →     •     Склеп к юго-востоку от города. Нажми M, чтобы увидеть карту.');break
case 'house':say(n,'На двери записка «Марта у костра. Лев ушёл на юг, к воде».');break
case 'mill':say(n,'На стене детские зарубки. «Анна, 9 лет. Марта, 7 лет». Последняя зарубка сделана семь лет назад.');break
default:q[id]=true;toast('Лунник собран   ·   '+count()+' / 3');sound(700)}
rewards();save()}
function input(k){
if(mode==='title'){
if(askNew){if(k==='Enter')start(false);else if(k==='Escape')askNew=false;return}
if(k==='KeyN')askNew=true
if(k==='Enter'||k==='Click')start(true);return}
if(mode==='talk'){
if(dialog.seller!=null){
if(k==='Digit1'||k==='Enter'||k==='KeyF')openUI('shop')
else if(k==='Escape'||k==='Digit2')mode='play'
return}
if(dialog.choices.length&&['Digit1','Digit2'].includes(k)){q.end=Number(k.at(-1));save();say('Пепельный звон',q.end===1?'Свет разливается над крышами. В последнем отзвуке слышится «Спасибо».':'Ты прячешь бронзу под плитой. Над долиной впервые за семь лет звучит песня Анны.');return}
if(k==='Escape'||(!dialog.choices.length&&['KeyF','Enter','Click'].includes(k)))mode='play';return}
if(mode==='bag'||mode==='shop'){
if(k==='KeyE'&&mode==='shop'){openUI('bag');return}
if(k==='Escape'||k==='KeyE')closeUI()
return}
if(mode==='play'&&k==='KeyE'){openUI('bag');return}
if(room&&mode==='play'){if(k==='Escape')leaveRoom();else if(k==='KeyF')insideUse();return}
if(['KeyM','KeyQ','Escape'].includes(k)){hot=-1;mode=k==='Escape'?(mode==='play'?'map':'play'):k==='KeyQ'?(mode==='log'?'play':'log'):(mode==='map'?'play':'map');save();return}
if(mode!=='play')return
if(p.cd<=0&&k==='KeyT'&&near&&['pier','beacon'].includes(near[3])){let west=near[3]==='beacon';p.x=west?580:5650;p.y=west?1580:1620;save();sound(430);return}
if(p.cd>0)return
if(k==='KeyF'){use();return}
if(k==='KeyR'){morph();return}
if(k==='KeyB'||k==='KeyN'){ability(k);return}
if((k==='Space'||k.startsWith('Shift'))&&p.roll<=0&&p.cd<=0){p.roll=.85;p.dash=.17;p.inv=.34;sound(120)}
if(k==='KeyX'&&p.cd<=0&&p.dash<=0&&!safe(p.x,p.y)){aim();p.cd=.61;sound(310,.09)}}
onkeydown=e=>{if(!e.repeat){keys[e.code]=1;if(p&&/^(Key[WASD]|Arrow)/.test(e.code))p.lastY=/^(Key[WS]|ArrowUp|ArrowDown)$/.test(e.code);input(e.code)}}
onkeyup=e=>keys[e.code]=0
onblur=()=>{keys={};if(mode==='play'){if(!room)mode='map';save()}}
onpagehide=()=>{if(p)save()}
function pointer(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*540/r.height]}
function titleItem(x,y){return x>=65&&x<=347?(y>=315&&y<=362?0:y>=376&&y<=423?1:-1):-1}
c.onpointermove=e=>{let xy=pointer(e);mouse=xy;hover=titleItem(...xy);hot=mode==='map'?marker(...xy):-1}
c.onpointerdown=e=>{let [x,y]=pointer(e);mouse=[x,y]
if(mode==='talk'&&dialog.seller!=null){if(y>419&&y<492)input(y<456?'Digit1':'Digit2');return}
if(mode==='bag'||mode==='shop'){
if(x>790&&y<85){closeUI();return}
if(mode==='bag'){selected=slotAt(x,y);if(q.bag[selected]!=null){drag=selected;c.setPointerCapture?.(e.pointerId)}}
else if(x>=54&&x<=906&&y>=106&&y<450&&(y-106)%86<76)buy(room?.id==='inn'?(y<192?0:y<278?3:1):Math.floor((y-106)/86))
return}
if(room&&mode==='play'){if(x>782&&y<60)leaveRoom();return}
if(mode==='map'&&y>80){hot=marker(x,y);return}
if(mode==='title'){let i=titleItem(x,y);if(i===0)input('Enter');if(i===1&&(askNew||hasSave()))input(askNew?'Escape':'KeyN');return}
if(mode==='play'&&x>765&&y<227){input(y>198&&x>850?'KeyQ':'KeyM');return}
if((mode==='map'||mode==='log')&&y<80&&x>684){input(x>800?'Escape':mode==='map'?'KeyQ':'KeyM');return}
input('Click')}
for(let ev of ['keydown','pointerdown'])addEventListener(ev,()=>{if(!ac&&window.AudioContext)ac=new AudioContext()},true)
function visible(id){return !(q[id]&&(id.startsWith('flower')||id==='book'))}
function clamp(x,a,b){return Math.max(a,Math.min(x,b))}
function update(d){q.elapsed+=d;timeOfDay();
for(let k of ['cdB','cdN','ward'])q[k]=Math.max(0,q[k]-d)
if(burst&&(burst.age+=d)>.53)burst=null
if(room){roomStep(d);return}
let before=p.cd,ox=p.x,oy=p.y
for(let b of sparks){b.l-=d;b.x+=b.u*d;b.y+=b.v*d;b.v+=520*d}
sparks=sparks.filter(b=>b.l>0)
timer-=d;for(let k of ['dash','roll','inv','cd'])p[k]-=d
let [x,y]=controls()
magicTick(d)
if(q.meta>0){if(before>.34&&p.cd<=.34)castBolt()}
else if(before>.43&&p.cd<=.43||before>.18&&p.cd<=.18)strike()
if(p.cd>0){x=0;y=0}
if(x||y)aim()
if(p.dash>0&&!x&&!y){if(p.vertical)y=p.vertical;else x=p.f}
let v=d*(p.dash>0?810:q.boots?315:244)/Math.max(1,Math.hypot(x,y))
let blocked=(X,Y)=>blocks.some(([a,b])=>Math.abs(X-a)<(a===1690?65:92)&&Y>b-88&&Y<b+12)
let nx=clamp(p.x+x*v,45,5955),ny=clamp(p.y+y*v*.79,70,1750)
if(!blocked(nx,p.y)||blocked(p.x,p.y))p.x=nx
if(!blocked(p.x,ny)||blocked(p.x,p.y))p.y=ny
let moved=Math.hypot(p.x-ox,(p.y-oy)/.79)
p.walk=moved>.001
p.phase=p.walk?(p.phase+moved/16)%8:0
zoom=1-.25*clamp(Math.min(p.x-820,2630-p.x,1390-p.y)/330,0,1)
cam=clamp(p.x-480/zoom,0,6000-960/zoom);cy=clamp(p.y-369/zoom,-165,1920-540/zoom)
near=null;let best=104
for(let a of [...places,...extraDoors]){let r=Math.hypot(p.x-a[1],p.y-a[2]);if(r<best&&visible(a[3])){near=a;best=r}}
for(let e of foes){
let dx=p.x-e.x,dy=p.y-e.y,r=Math.hypot(dx,dy)
e.flash-=d;e.hit-=d;e.wait-=d;e.walk=false
function advance(X,Y){
let dist=Math.hypot(X,Y);if(dist<1)return
heading(e,X,Y);let step=Math.min(dist,94*d)
e.x+=X/dist*step;e.y+=Y/dist*step;e.walk=true;e.phase=(e.phase+step/12)%8}
if(safe(p.x,p.y)){e.w=e.hit=0;advance(e.base-e.x,e.home-e.y);continue}
if(e.w>0){e.w-=d;if(e.w<=0){e.hit=.18;e.wait=1;sound(88);if(forward(e,p,105,53)&&p.inv<=0&&q.ward<=0){p.inv=1;if(--p.h<=0){p.x=1660;p.y=520;q.meta=0;shots=[];p.h=maxHealth();p.cd=0;toast('Костёр вернул тебя к жизни');save()}}}}
else if(e.hit<=0){
if(r<220&&Math.abs(p.x-e.base)<270){heading(e,dx,dy);if(r>67)advance(dx,dy);else if(e.wait<=0)e.w=.65}
else advance(e.base-e.x,e.home-e.y)}
if(safe(e.x,e.y)){e.x=e.base;e.y=e.home;e.w=e.hit=0}}
if((sw+=d)>2){sw=0;populate();save()}}
function panel(x,y,w,h){box(x,y,w,h,'#09111d');g.strokeStyle='#977e56';g.lineWidth=1;g.strokeRect(x+4,y+4,w-8,h-8)}
function path(a,k,w){g.lineJoin='round';g.beginPath();for(let [x,y] of a)g.lineTo(x,y);g.strokeStyle=k;g.lineWidth=w;g.stroke()}
let roads=[[[0,230],[230,170],[780,320],[1210,546],[1530,485],[1700,635],[2450,455],[2820,330],[3280,205],[3500,200]],[[440,790],[780,320],[1050,120]],[[1330,218],[1530,485],[1940,762],[2280,890],[2680,710],[3090,810],[3280,205]],[[2120,221],[2450,455],[2680,710]]]
roads.push([[3500,200],[4190,620],[4950,380],[5600,430],[5650,1570],[4780,1400],[3700,1330],[3090,810]],[[440,790],[580,1530],[1970,1470],[3700,1330],[4190,620]],[[1940,762],[1970,1470]],[[1690,222],[1530,485],[1940,442],[2120,221]],[[4190,620],[4780,1400]])
function sprite(a){
let [name,x,y,id]=a;g.save();g.translate(x,y)
g.scale(.83,.83)
let k='#141c29',b='#394555',l='#8a7762'
g.save();g.scale(1,.24);dot(0,0,45,'#03081577');g.restore()
if(['marta','anna','leo','witch','rada','pilgrim'].includes(id)){
let col={rada:'#b67939',pilgrim:'#604887',marta:'#983f48',anna:'#80dbcd',leo:'#82613c',witch:'#457866'}[id]
if(id==='anna'){light(0,-54,130,'#9bffef88');g.globalAlpha=q.end===1?.18:.84;g.translate(0,S(t*3)*6-12)}
poly(k,-27,0,-13,-62,0,-79,16,-59,28,0)
poly(col,-23,-4,-12,-56,11,-54,23,-7,4,-16)
poly(col,-21,-55,-14,-83,0,-96,15,-79,19,-51,0,-38)
poly(k,-12,-65,-3,-82,11,-68,6,-54,-6,-55)
line(-6,-65,5,-65,gold,2);dot(0,-40,4,gold)
line(22,-82,28,1,l,4);light(21,-82,37,gold);dot(21,-82,5,gold)
}else if(['house','mill','bell','beacon','tower'].includes(id)){
let h=['bell','beacon','tower'].includes(id)?192:104
box(-79,-h,158,h,k);box(-68,-h,136,h,b)
for(let j=0;j<h;j+=14)box(-68,-j,136,2,'#19253566')
box(40,-h-48,18,60,k);poly(k,-107,-h,0,-h-96,107,-h);line(-104,-h,0,-h-96,l,3)
dot(0,-46,23,k);box(-23,-46,46,46,k)
for(let i of [-48,48]){box(i-8,-75,16,30,gold);light(i,-60,54,'#ffb74c77');line(i,-75,i,-45,k,3)}
if(id==='beacon'){light(0,-153,190,gold);dot(0,-153,26,gold)}if(id==='bell'){dot(0,-136,42,k);box(-42,-136,84,38,k);poly(gold,-29,-108,-18,-120,-12,-156,12,-156,18,-120,29,-108);dot(0,-103,6,gold)}
if(id==='mill'){g.translate(0,-126);g.rotate(t*.28);for(let i=0;i<4;i++){g.rotate(pi/2);box(0,0,105,6,k);box(35,5,70,17,l)}dot(0,0,11,gold)}
}else if(id==='market'){
box(-74,-42,148,42,'#714130');for(let i=-1;i<=1;i+=2)box(i*70,-101,5,101,l)
for(let i=-4;i<=4;i++){box(i*20-10,-103,20,44,i%2?'#a34438':gold);dot(i*20,-59,10,i%2?'#a34438':gold);dot(i*15,-48,6,i%2?'#df9935':'#b74226')}
}else if(id==='pool'){g.scale(1,.47);dot(0,0,140,'#17292a');g.beginPath();g.arc(0,0,132,0,2*pi);g.clip();g.drawImage(lake,320+S(t)*4,0,400,162,-133,-133,266,266);light(0,0,119,'#59d6db75')}
else if(id==='pier'){for(let i=-4;i<=4;i++)box(i*20,-25,19,116,l);for(let i of [-80,80])box(i,-62,9,65,k)}
else if(id==='cargo'){box(-33,-45,66,45,l);line(-33,-45,33,0,gold,5);light(0,-32,65,gold)}
else if(id==='fire'||id==='camp'){light(0,-25,115,'#ff9137bb');for(let i=0;i<14;i++){let j=(t*80+i*11)%65;dot(S(i*37)*14,-j,10-j/7,i%2?gold:'#ff6733')}line(-25,0,18,-10,l,8)}
else if(id==='crypt'||id==='altar'){box(-62,-14,124,14,b);box(-45,-26,90,12,k);for(let i of [-34,34]){box(i-9,-103,18,78,b);box(i-12,-109,24,10,l)}
poly(k,-62,-109,0,-153,62,-109);light(0,-60,76,'#63fbe688');poly('#acfce2',0,-93,9,-65,0,-42,-9,-65)}
else if(id==='sign'){box(-4,-69,8,69,l);poly(l,-40,-70,38,-70,51,-58,38,-46,-40,-46);label('←   →',0,-53,18)}
else if(id==='book'){light(0,-12,56,gold);box(-15,-27,30,27,'#843b33');box(-12,-27,3,27,gold)}
else{light(0,-24,50,'#8de6ff');for(let i=-1;i<=1;i++){line(0,0,i*12,-28,'#75bca1',3);dot(i*12,-27+S(i*2)*4,6,'#e1ffff')}}
g.restore()
if(near===a){
let w=name.length*10+34,Y=Math.max(cy+93,y-117);x=clamp(x,cam+w/2+6,cam+954-w/2)
box(x-w/2,Y-19,w,26,'#08101de0');label(name,x,Y,16,near===a?gold:'#e1e9e9')}
}
let grove=null;function world(){
g.save();g.scale(zoom,zoom);g.translate(-cam,-cy)
terrainLayer();coast()
if(!grove){grove=[];for(let i=0;i<440;i++){let x=rand()*6000,y=rand()*1800;if(safe(x,y)||places.some(a=>Math.hypot(x-a[1],y-a[2])<139))continue
if(roadDistance(x,y)<96||yards.some(([a,b])=>Math.abs(x-a)<210&&Math.abs(y-b)<210)||y<100||y>1710||Math.abs(x-580)<130&&y>1480)continue
if(x>1150&&i%3)continue;let j=x<1150&&i%4?12:14,h=149+Math.floor(x%54)
grove.push([x,y,j,h,i])}}for(let [x,y,j,h,i] of grove){if(x<cam-110||x>cam+1390||y<cy||y>cy+970)continue;shadow(x,y,52);art(j,x,y,h,i%2?1:-1)
}for(let [x,y] of yards)cemetery(x,y)
for(let x of [1150,2300])for(let y=0;y<1040;y+=35){if(Math.abs(y-(x===1150?520:480))<96)continue;box(x-19,y,38,34,'#111a28');box(x-14,y,28,26,'#505364')}
for(let x=1150;x<2300;x+=40)if(Math.abs(x-1950)>80)box(x,1020,38,20,'#606071')
for(let x of [1150,2300])for(let y of [216,415,795,1000]){art(15,x,y,185,x===1150?1:-1);glow(x+(x===1150?62:-62),y-121,93)}
let scene=places.filter(a=>visible(a[3])).concat(blocks.slice(1,6).map(([x,y])=>['',x,y,'house']))
for(let x of [1260,1430,1840,2080,2240])for(let y of [320,806])scene.push(['',x,y,'lamp'])
if(q.lantern)glow(p.x,p.y-36,135)
for(let a of [...foes,p])if(a.x>cam-150&&a.x<cam+960/zoom+150&&a.y>cy-15&&a.y<cy+540/zoom+240)scene.push(['',a.x,a.y,'actor',a])
for(let a of scene.sort((a,b)=>a[2]-b[2]))if(a[4])actor(a[4],a[4]!==p);else sceneryArt(a)
for(let [n,x,y,id] of [...places,...extraDoors])if((rooms[id]||id==='market')&&Math.hypot(p.x-x,p.y-y)<650){
let X=x,Y=y+23;if(id==='market'){icon(4,X,Y-64,45)}
if(Math.hypot(p.x-X,p.y-Y)>78){gem(X,Y,13,ink);gem(X,Y,8,id==='market'?'#ffcd53':'#f2dfb6')}
}
aura();for(let b of sparks)line(b.x,b.y,b.x-b.u*.025,b.y-b.v*.025,'#ffcf74',2)
g.restore()
let shade=g.createRadialGradient(480,295,142,480,295,550);shade.addColorStop(0,'transparent');shade.addColorStop(1,'#010412a6');box(0,0,960,540,shade);atmosphere()
if(mode==='play')hud()}
const panorama=new Image(),houses=new Image()
panorama.src='./panorama-3aada8e7ef.png'
houses.src='./houses-f4bb42e89b.png'
const homes=[[700,640],[2820,330],[3900,920],[5070,530],[2750,1490],[938,467],[2590,456],[1950,1220],[355,380],[960,1200],[2520,980],[3160,582],[4650,460],[5350,1190],[4150,1370]]
function populate(first=false){
for(let i=0;i<homes.length;i++){
let [x,y]=homes[i],id='foe'+i
if(foes.some(e=>e.id===id))continue
if(q[id]===true)delete q[id]
if(q[id]>Date.now())continue
if(first&&Math.hypot(p.x-x,p.y-y)<155){q[id]=Date.now()+1500;continue}
if((!first||q[id])&&Math.abs(x-p.x)<730&&Math.abs(y-p.y)<580)continue
delete q[id];foes.push({x,y,id,base:x,home:y,vertical:0,phase:0,h:3,f:1,w:0,hit:0,flash:0,wait:0})
}}
const yards=[[3470,765],[5010,935]]
function roadDistance(x,y){
let m=1e6
for(let r of roads)for(let j=1;j<r.length;j++){
let [a,b]=r[j-1],[u,v]=r[j];u-=a;v-=b
let h=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v),0,1)
m=Math.min(m,Math.hypot(a+u*h-x,b+v*h-y))}
return m}
function cemetery(x,y){
if(x<cam-180||x>cam+1450||y<cy-150||y>cy+850)return
g.save();g.translate(x,y)
box(-150,-94,300,207,'#141920ba')
for(let Y of [-94,113])for(let i=-150;i<=150;i+=10){
if(Y>0&&Math.abs(i)<32)continue
line(i,Y,i,Y-30,'#080e13',3);line(i,Y-27,i,Y-31,'#827c64',1)
if(i%50===0){box(i-6,Y-40,12,43,'#394045');box(i-8,Y-43,16,6,'#666962')}
if(i<150)line(i,Y-16,i+10,Y-16,'#090d14',4)}
for(let i of [-150,150])for(let j=-90;j<110;j+=10)box(i-3,j,6,9,'#404143')
for(let j of [-3,88])for(let i of [-96,0,96]){shadow(i,j,40);art(13,i,j,79);glow(i,j-13,42,.35)}
g.restore()}
let zoom=1,sun=0,clockHour=0,sky=0,mix=0,hover=-1,askNew=false
const portraits=new Image()
portraits.src='./portraits-b91fc7838e.png'
const faces={marta:0,witch:1,leo:2,rada:3,anna:4,pilgrim:5}
function conversation(){
let i=dialog.face,person=Number.isInteger(i),left=person?321:98
box(0,0,960,540,'#02081250')
let grad=g.createLinearGradient(0,230,0,540);grad.addColorStop(0,'#03091300');grad.addColorStop(1,'#030913ef');box(0,230,960,310,grad)
box(47,285,866,222,'#08101bfa');rim(47,285,866,222)
if(person){
g.save()
box(55,247,246,252,'#131e27')
if(i>=6)g.drawImage(sellers,(i-6)*627,0,627,627,55,247,246,252);else g.drawImage(portraits,(i%3)*512,Math.floor(i/3)*512,512,500,55,247,246,252)
rim(55,247,246,252);g.restore()
}
let parts=dialog.name.split(' · ')
label(parts[0],left,329,29,'#ffe7b5','left')
if(parts[1])label(parts[1].toUpperCase(),881,326,14,'#cfa977','right')
line(left,345,881,345,'#816642');gem(left,345,3,gold)
let words='',y=376;g.font='19px Georgia,serif'
for(let w of dialog.msg.split(' ')){if(g.measureText(words+w).width>878-left){label(words,left,y,19,'#edf0e7','left');words='';y+=26}words+=w+' '}
label(words,left,y,19,'#edf0e7','left')
dialog.choices.forEach((v,j)=>label((j+1)+'   '+v,left,445+j*30,18,gold,'left'))
label(dialog.choices.length?'Esc   позже':'F   далее   ◆',881,484,16,gold,'right')}
const weathers=['Ясно','Дождь','Туман','Снег']
let day=0,previousSky=0
function dailyWeather(n){
let a=(q.climate+Math.imul(n,0x9e3779b9))|0
a=Math.imul(a^(a>>>16),0x7feb352d);a=Math.imul(a^(a>>>15),0x846ca68b)
let v=((a^(a>>>16))>>>0)/4294967296
return v<.60?0:v<.80?1:v<.92?2:3}
function timeOfDay(){
if(q.climate==null)q.climate=Math.floor(Math.random()*4294967296)
let seconds=70+q.elapsed
day=Math.floor(seconds/240)
clockHour=seconds%240/10
sun=clamp(.48+.91*S((clockHour-6)*pi/12),0,1)
sky=dailyWeather(day);previousSky=day?dailyWeather(day-1):sky
mix=previousSky===sky?1:Math.min(1,seconds%240/6)}
function weatherLayer(kind,alpha){
if(alpha<=0)return
let v=q.elapsed,wind=S(v*.28)
g.save();g.globalAlpha=alpha
if(kind===0){
if(sun>.01){
g.globalAlpha=alpha*sun*.62;g.globalCompositeOperation='screen'
let x=(clockHour-6)*80;light(x,-66,510,'#ffde9152')
for(let i=0;i<24;i++)dot((1030+i*273+v*9)%1030-35,260+S(v*.39+i*7)*225,1.15,'#ffe6a5a0')
}}
if(kind===1){
box(0,0,960,540,'#071d3660')
for(let j=0;j<2;j++){
g.beginPath();g.strokeStyle=j?'#afdafa8c':'#b8e3ff4a';g.lineWidth=j?1:.8
for(let i=0;i<48;i++){
let x=(i*149.41+j*315+1030-(v*56)%1030+wind*19)%1030-30,y=(i*117.78+j*39+v*(339+j*105+i%4*11))%554-8
g.moveTo(x,y);g.lineTo(x-1.1-wind*.7,y+4+j*3)}
g.stroke()}
g.beginPath();g.strokeStyle='#c2e0fa70';g.lineWidth=.85
for(let j=0;j<15;j++){
let cycle=v*2+j*.39,u=cycle%1,idx=Math.floor(cycle)+j*123
let x=(idx*381.39)%960,y=110+(idx*177.19)%420
if(u<.55){g.moveTo(x+u*7,y);g.ellipse(x,y,u*7,u*2,0,0,pi*2)}}
g.stroke()}
if(kind===2){box(0,0,960,540,'#a6bdc928')
g.scale(1,.38);for(let i=0;i<14;i++)light((i*343+v*(11+i%4*5))%1640-340,i*277%1460,390,'#bbd0dc53')}
if(kind===3){box(0,0,960,540,'#b3d9f41e')
for(let j=0;j<3;j++){g.fillStyle=['#bddbf575','#d7ecfaaa','#f1faffef'][j];g.beginPath()
for(let i=0;i<40;i++){let x=(1060+i*163+j*274+v*18+S(v*.8+i)*23+wind*21)%1060-50,y=(i*133+v*(26+i%12+j*16)+j*37)%548
let r=.8+j*.56;g.moveTo(x+r,y);g.arc(x,y,r,0,pi*2)}g.fill()}}
g.restore()}
function atmosphere(){
let dawn=Math.max(0,1-Math.abs(Math.abs(clockHour-12)-6)/2)
g.save();g.globalCompositeOperation='screen'
box(0,0,960,540,'rgba(249,218,162,'+(.18*sun)+')')
if(dawn)light(170,50,830,'rgba(255,123,53,'+dawn*.37+')')
g.restore();box(0,0,960,540,'rgba(7,15,62,'+(.18*(1-sun))+')')
weatherLayer(previousSky,1-mix);weatherLayer(sky,mix)}
let terrain=null,hot=-1
function chart(){
if(terrain)return terrain
terrain=document.createElement('canvas');terrain.width=2400;terrain.height=720
let original=g,keep=seed;g=terrain.getContext('2d');seed=145
g.scale(.4,.4)
let grad=g.createLinearGradient(0,0,6000,1700)
;['#132e2c','#354535','#5a523a','#364338','#5d523a'].forEach((col,i)=>grad.addColorStop(i/4,col))
box(0,0,6000,1800,grad)
for(let i=0;i<450;i++)light(rand()*6000,rand()*1800,90+rand()*400,i%2?'#a8975c38':'#00171c72')
for(let i=0;i<20000;i++){let x=rand()*6000,y=rand()*1800;line(x,y,x+12,y-5,i%2?'#d4c6951c':'#07172036',3)}
for(let j=0;j<5;j++){
let x=j*1200
g.drawImage(lake,0,10,2172,270,x,0,1200,68)
g.drawImage(lake,0,454,2172,270,x,1732,1200,68)}
for(let i=0;i<840;i++){
let x=rand()*5960+20,y=rand()*1570+120
if(safe(x,y)||roadDistance(x,y)<76||places.some(a=>Math.hypot(a[1]-x,a[2]-y)<125)||yards.some(([a,b])=>Math.abs(a-x)<190&&Math.abs(b-y)<148))continue
if(x>1180&&rand()>.41)continue
let h=55+rand()*97;shadow(x,y,h*.4);art(i%7?12:14,x,y,h)}
box(1150,60,1150,980,'#675945')
for(let j=0;j<100;j++){let x=1165+j%10*111,y=76+Math.floor(j/10)*95;box(x,y,103,87,j%3?'#594c40':'#766449')}
for(let r of roads){path(r,'#211d19',48);path(r,'#a3895c',35);path(r,'#ead2a0',14)}
for(let i=0;i<3;i++){let a=[[1150,60],[2300,60],[1150,1040]][i]
for(let j=0;j<(i===2?1150:980);j+=28){
let x=a[0]+(i===2?j:0),y=a[1]+(i===2?0:j)
if(Math.abs((i===2?x:y)-[520,480,1950][i])<94)continue
box(x-11,y-11,28,28,'#242328');box(x-8,y-10,21,17,'#b4a28a')}}
for(let [x,y] of yards){box(x-150,y-94,300,207,'#282924');rim(x-150,y-94,300,207)
for(let j of [-3,88])for(let i of [-96,0,96])art(13,x+i,y+j,88)}
for(let [x,y] of blocks){
if(x===1690)art(10,x,y,137)
else if(x>=2450)art(9,x,y,208)
else {let j=x===1330||x===2170?0:x===1530||x===1250?1:2
g.drawImage(houses,[0,437,864][j],0,[437,425,448][j],1180,x-82,y-203,165,208)}}
for(let [,x,y,id] of places){
if(id==='pool'){g.save();g.beginPath();g.ellipse(x,y,155,90,0,0,pi*2);g.clip();g.drawImage(lake,0,0,450,154,x-160,y-96,320,192);g.restore()}
if(id==='pier'){for(let i=0;i<25;i++)box(x-45,y+i*12,90,10,'#b68a54')}
if(id==='crypt'||id==='altar')art(11,x,y,171)
if(id==='fire'||id==='camp')art(7,x,y,101)}
g=original;seed=keep;return terrain}
function minimap(){
let X=854,Y=103,R=83
dot(X,Y,R+7,'#050b14');dot(X,Y,R+5,'#b38b51');dot(X,Y,R+3,ink)
g.save();g.beginPath();g.arc(X,Y,R,0,pi*2);g.clip()
box(768,15,180,180,'#102b3c');g.translate(X,Y);g.scale(.155,.155);g.translate(-p.x,-p.y)
g.drawImage(chart(),0,0,6000,1800)
for(let [,x,y,id] of places)if(visible(id)&&Math.hypot(p.x-x,p.y-y)<530){
let active=id===target()
if(active){gem(x,y,53,ink);gem(x,y,42,gold);gem(x,y,18,'#8b4e21')}
else if(id in faces){dot(x,y,29,ink);dot(x,y,20,'#b3d7f0')}
else if(id.startsWith('flower')||id==='book'||id==='cargo')gem(x,y,19,'#c6e7c3')}
for(let [,x,y,id] of [...places,...extraDoors])if(rooms[id]||id==='market'){gem(x,y,27,ink);gem(x,y,19,id==='market'?'#ffcd53':'#ebd69f')}
for(let e of foes){dot(e.x,e.y,32,ink);dot(e.x,e.y,22,'#ff6553')}
g.restore()
for(let i=0;i<48;i++){let a=i*pi/24;line(X+C(a)*82,Y+S(a)*82,X+C(a)*(i%6?80:75),Y+S(a)*(i%6?80:75),'#f1d59b',1)}
dot(X,Y,9,'#061521c9');g.save();g.translate(X,Y);g.rotate(p.vertical?p.vertical*pi/2:p.f<0?pi:0);poly('#85ffe5',11,0,-6,-6,-3,0,-6,6);g.restore()
for(let [n,x,y] of [['С',X,Y-R],['Ю',X,Y+R],['З',X-R,Y],['В',X+R,Y]]){dot(x,y,9,ink);label(n,x,y+4,12)}
let a=places.find(z=>z[3]===target())
if(a&&Math.hypot(a[1]-p.x,a[2]-p.y)>490){let ang=Math.atan2(a[2]-p.y,a[1]-p.x);gem(X+71*C(ang),Y+71*S(ang),6,gold)}
box(770,202,168,24,'#06101cee');label('M  Карта   Q  Журнал',854,219,14)}
function marker(x,y){
return places.findIndex((a,i)=>Math.hypot(x-42-a[1]*.146,y-76-a[2]*.128)<11||x>=43+Math.floor(i/6)*219&&x<255+Math.floor(i/6)*219&&Math.abs(y-(335+i%6*28))<13)}

function district(){return safe(p.x,p.y)?'Вельград':p.x>3500?'Янтарный берег':p.y>1040?'Южные пустоши':p.x<1150?'Сумрачный лес':'Земли эха'}
function target(){return q.ep?'':q.end||!q.begin?'marta':!q.west?'altar':!q.east?'crypt':!q.anna?'anna':'bell'}
function rim(x,y,w,h){
g.save();g.strokeStyle='#9f8052';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1)
for(let X of [x,x+w])for(let Y of [y,y+h])poly(gold,X-3,Y,X,Y-3,X+3,Y,X,Y+3)
g.restore()}
function gem(x,y,r,k){poly(k,x-r,y,x,y-r,x+r,y,x,y+r)}
function hud(){
let hr=Math.floor(clockHour),mn=Math.floor(clockHour%1*60)
box(15,15,230,75,'#070e18e6');rim(15,15,230,75)
label(district(),29,40,19,gold,'left')
for(let i=0;i<(maxHealth());i++){gem(29+14*i,63,7,i<p.h?'#ec5a50':'#554049');if(i<p.h)gem(33+17*i,61,2,'#ffbc82')}
label(String(hr).padStart(2,'0')+':'+String(mn).padStart(2,'0'),230,41,16,'#f2e7d0','right')
label(weathers[sky],230,69,15,'#bfd2d7','right')
box(15,92,230,23,'#06101cec')
label('День '+(day+1),26,109,14,gold,'left')
if(safe(p.x,p.y))label('✦  Безопасная зона',233,109,14,'#ace3c7','right')
minimap()
if(near||timer>0){box(295,448,370,38,'#080f19ef');rim(295,448,370,38);label(timer>0?notice:'F    ◆    '+(rooms[near[3]]?'Войти · ':near[3]==='market'?'Магазин · ':'')+near[0],480,473,17)}
box(0,502,960,38,'#070d18eb');line(0,502,960,502,'#846b47')
bars();label('WASD   идти    F   действие    E   инвентарь    Пробел   рывок    X   удар    B / N / R   магия    M   карта    Q   задания',480,527,15,'#e8dbc4')}
function background(){
g.drawImage(panorama,0,0,960,540);box(0,0,960,540,'#040b13e5');rim(16,16,928,508)}
function hasSave(){try{return !!localStorage.getItem(saveKey)}catch{return false}} function title(){
g.drawImage(panorama,0,0,960,540)
let h=g.createLinearGradient(0,0,600,0);h.addColorStop(0,'#030913a6');h.addColorStop(1,'#03091300');box(0,0,600,540,h)
for(let i=0;i<50;i++)dot((i*219+t*8)%960,540-(i*83+t*12)%540,.6+i%3*.36,'#ffb2649a')
label('Д О Л И Н А   П Е П Л А',66,104,15,gold,'left')
label('Пепельный',61,174,62,'#fff0cf','left');label('звон',62,234,67,'#fff0cf','left')
line(66,265,346,265,'#ab8555');gem(206,265,5,gold)
let has=hasSave()
if(askNew)label('Заменить текущее сохранение?',65,297,17,'#f7dec2','left')
let items=askNew?['Начать заново','Отмена']:has?['Продолжить','Новая игра']:['Войти в долину']
items.forEach((v,i)=>{let y=315+61*i,active=hover===i||hover<0&&!i
box(65,y,282,47,active?'#e4c087':'#060f19e8');rim(65,y,282,47)
label(v,82,y+31,21,active?ink:gold,'left');label(i?askNew?'Esc':'N':'Enter',330,y+30,14,active?ink:gold,'right')})
label('WASD  Движение      F  Действие      E  Инвентарь',66,485,15,'#ccbdac','left')}
function journal(){
background();label('Карта долины',45,54,30,'#ffedcb','left')
label('◆ Цель',368,51,16,gold);label('● Герой',464,51,16,'#75fadd');label('● Враг',556,51,16,'#ff7866');label('Q   Задания       M   Закрыть',908,52,16,gold,'right')
g.drawImage(chart(),42,76,876,230.4)
box(42,72,876,5,'#102b3c');box(42,306,876,8,'#102b3c')
const mx=x=>42+x*.146,my=y=>76+y*.128
g.save();g.strokeStyle='#e3c48944';g.lineWidth=.5
for(let j=1;j<12;j++)line(42+j*73,78,42+j*73,306,'#e3c48927',.6)
for(let j=1;j<4;j++)line(42,76+j*57,918,76+j*57,'#e3c48927',.6)
g.restore()
rim(42,72,876,242)
let used=[]
for(let [i,[n,x,y,id]] of places.entries()){
let X=mx(x),Y=my(y),key=id===target(),color=i===hot?'#8efce6':key?gold:visible(id)?'#e0d4b8':'#86938f'
used.push([X,Y]);if(i===hot){light(X,Y,41,'#77ffebbb');gem(X,Y,15,'#74ecd7')}
if(key)gem(X,Y,16,gold)
dot(X,Y,10,color);dot(X,Y,9,key?'#764529':ink);label(i+1,X,Y+4,13,color)
let u=52+Math.floor(i/6)*219,v=340+i%6*28
if(i===hot){box(u-4,v-19,207,25,'#1c413f');line(u-4,v-19,u-4,v+6,'#89ead5',2)};if(key)gem(u-7,v-5,4,gold)
label(i+1,u+19,v,15,key?gold:'#b79968','right');label(n.split(' ·')[0],u+31,v,16,color,'left')}
for(let a of [p,...foes]){
let X=mx(a.x),Y=my(a.y),r=a===p?5:3
for(let j=0;j<65;j++){let d=j?17+Math.floor((j-1)/16)*6:0,A=X+d*C(j*pi/8),B=Y+d*S(j*pi/8)
if(A>47&&A<913&&B>80&&B<307&&used.every(([x,y])=>Math.hypot(x-A,y-B)>r+11)){dot(A,B,r+1,ink);dot(A,B,r,a===p?'#75fadd':'#ff6553');used.push([A,B]);break}}}}
function logbook(){
background();label('Журнал заданий',50,66,33,'#ffedcb','left');label('M   Карта       Q   Закрыть',910,63,16,gold,'right')
box(48,93,864,142,'#18252bf0');rim(48,93,864,142)
art(9,124,224,121)
label('ГЛАВНАЯ ИСТОРИЯ',211,124,14,gold,'left')
label('Пепельный звон',210,161,29,'#fff0cd','left')
label(q.ep?'История завершена':goal(),210,202,19,'#e3eaeb','left')
label('Осколки   '+(+!!q.west + +!!q.east)+' / 2',882,125,17,gold,'right')
let jobs=[['Оберег Ивы',5,q.charm?'Оберег получен':q.herbs?count()>=2?'Отнеси лунники Иве':'Собери лунники   '+count()+' / 2':'Поговори с Ивой в лесу',q.charm],['Полевой дневник',4,q.boots?'Сапоги получены':q.book?'Верни дневник Льву':q.job?'Ищи дневник восточнее города':'Найди Льва на юге города',q.boots],['Пропавший груз',10,q.lantern?'Фонарь получен':q.cargo?'Отнеси груз Раде':q.order?'Ищи груз севернее маяка':'Поговори с Радой на рынке',q.lantern]]
jobs.forEach(([name,i,task,done],j)=>{let y=252+j*79
box(49,y,862,71,'#111e29dc');line(48,y,911,y,'#67583f');art(i,100,y+65,60)
label(name,156,y+43,21,gold,'left');label(task,392,y+43,17,'#e4e6df','left');label(done?'✓ Завершено':'◆',880,y+43,16,done?'#92dbb1':gold,'right')})}

function frame(){
if(!itemsImage.naturalWidth||!roomsImage.naturalWidth||!melee.naturalWidth||!demon.naturalWidth||!sellers.naturalWidth||!cast.naturalWidth||!lake.naturalWidth||!atlas.naturalWidth||!stone.naturalWidth||!nature.naturalWidth)return;if(!portraits.naturalWidth||!panorama.naturalWidth||!houses.naturalWidth)return
if(mode==='title'){title();return}
if(mode==='map'){journal();return}
if(mode==='log'){logbook();return}
if(mode==='bag'){inventory();return}
if(mode==='shop'){shop();return}
if(room)inside();else world()
if(mode==='talk')conversation()}
const roomsImage=new Image(),itemsImage=new Image()
roomsImage.src='./roomsImage-7e472c9ad0.png'
itemsImage.src='./itemsImage-ec7a01b10b.png'
const goods=[
['Зелье жизни',10,'Восстанавливает 3 здоровья.'],
['Кираса стража',40,'Увеличивает запас здоровья на 2.'],
['Клинок зари',60,'Добавляет 1 урон к ударам и снарядам.'],
['Перстень ветра',45,'Сокращает перезарядку способностей на 25%.']]
const rooms={
house:['Дом у колодца',0,'Отдохнуть','В очаге ещё тлеют угли. Ты восстановил силы.'],
inn:['Таверна «У ворона»',0,'Прочитать записку','«Ива собирает лунники в лесу. Два цветка в обмен на оберег».'],
forge:['Оружейная',1,'Открыть магазин',''],
archive:['Городской архив',2,'Открыть летопись','На полях рукописи два имени. Анна и Марта учились звонить здесь вместе.'],
healer:['Дом лекаря',0,'Восстановить силы','Настой пахнет можжевельником. Раны затягиваются.'],
guild:['Дом гильдии',2,'Изучить доску','За каждого поверженного рыцаря гильдия платит 12 золотых. Монеты поступают сразу.'],
mill:['Старая мельница',0,'Осмотреть стену','На стене детские зарубки. «Анна, 9 лет. Марта, 7 лет». Последняя зарубка сделана семь лет назад.'],
bell:['Колокольня',3,'Осмотреть колокол',''],
tower:['Соляная башня',2,'Развернуть карту','На карте к востоку отмечен целебный пруд, за ним дорога к маяку.'],
beacon:['Восточный маяк',3,'Прочитать журнал','Лодочник ждёт снаружи. Выйди к двери маяка и нажми T для переправы на запад.']}
const extraDoors=blocks.slice(1,6).map(([x,y],j)=>{let k=['inn','forge','archive','healer','guild'][j];return [rooms[k][0],x,y,k]})
let room=null,drag=-1,mouse=[0,0],selected=-1,tip='',tipUntil=0,burst=null
const slots=Array.from({length:19},(_,i)=>i<16?[100+i%4*83,159+Math.floor(i/4)*80]:[529+(i-16)*134,174])
function icon(id,x,y,h=48){
let w=itemsImage.naturalWidth/3
g.drawImage(itemsImage,w*(id%3),w*Math.floor(id/3),w,w,x-h/2,y-h/2,h,h)}
function maxHealth(){return (q.charm?8:6)+(q.bag[16]===1?2:0)}
function rewards(){
for(let [id,value] of [['charm',25],['boots',25],['lantern',30],['ep',60]]){
if(q[id]&&!q.paid[id]){q.paid[id]=true;earn(value,'Задание выполнено')}}}
function earn(sum,why){q.money+=sum;toast(why+'   +'+sum+' зол.');sound(620,.23)}
function initRpg(){
room=null;drag=selected=-1;tipUntil=0;burst=null
q.money??=0;q.bag??=[0,...Array(18).fill(null)];q.paid??={};q.opened??={}
q.meta??=0;q.cdR??=0;shots=[];pulse=null;q.cdB??=0;q.cdN??=0;q.ward??=0;rewards()}
function hitMob(e,n){
e.h=Math.max(0,e.h-n);e.flash=.15
if(!e.h){q[e.id]=Date.now()+90000;earn(12,'Рыцарь повержен')}}
function ability(key){
let rate=q.bag[18]===3?.75:1
if(key==='KeyB'&&q.cdB<=0){
if(safe(p.x,p.y)){toast('Огненная волна доступна за городом');return}
q.cdB=8*rate;burst={x:p.x,y:p.y,age:0};sound(105,.56)
for(let e of foes)if(Math.hypot(p.x-e.x,p.y-e.y)<190)hitMob(e,2)
foes=foes.filter(e=>e.h);save()}
if(key==='KeyN'&&q.cdN<=0){q.cdN=14*rate;q.ward=4;sound(530,.7);save()}}
function bars(){
box(16,119,107,30,'#09111de8');icon(4,35,134,25);label(q.money,57,140,17,gold,'left')
for(let i=0;i<3;i++){
let x=22+68*i,cd=[q.cdB,q.cdN,q.cdR][i]
box(x,432,55,60,'#07101ced');rim(x,432,55,60)
if(i===2)g.drawImage(demon,66,34,297,267,x+3,433,50,45);else icon(i+6,x+28,455,44)
if(cd>0){box(x,432,55,43,'#07101cbb');label(Math.ceil(i===2&&q.meta>0?q.meta:cd),x+27,462,21,i===2&&q.meta>0?'#ff8b79':'white')}
label(['B','N','R'][i],x+27,488,14)}
if(q.ward>0)label('Щит '+Math.ceil(q.ward)+' с',58,419,16,'#aff1ff')
if(q.meta>0)label('Метаморфоза',164,419,16,'#ffb8a0')}
function message(s){tip=s;tipUntil=t+2.6}
function closeUI(){mode='play';drag=-1;selected=-1;tipUntil=0;keys={};save()}
function openUI(v){mode=v;drag=selected=-1;tipUntil=0;keys={}}
function enterRoom(a){shots=[];q.meta=0;pulse=null;
room={id:a[3],door:a,actor:{...p,x:480,y:435,walk:false,vertical:-1,dash:0,inv:0,cd:0}}
p.dash=0;timer=0;keys={};save();sound(182)}
function leaveRoom(){room=null;timer=0;keys={};p.inv=Math.max(p.inv,.8);sound(212);save()}
function roomStep(d){
let a=room.actor,[x,y]=controls(),speed=d*220/Math.max(1,Math.hypot(x,y))
heading(a,x,y);a.walk=x||y;a.phase=a.walk?(a.phase+speed/16)%8:0
a.x=clamp(a.x+x*speed,90,870);a.y=clamp(a.y+y*speed*.8,282,466)
timer-=d}
function roomAction(){
let a=room.actor
if(a.y>404&&Math.abs(a.x-480)<106)return 'exit'
if(Math.hypot(a.x-245,a.y-334)<110)return 'loot'
if(Math.hypot(a.x-704,a.y-328)<113)return 'desk'
return ''}
function insideUse(){
let v=roomAction(),k=room.id,r=rooms[k]
if(v==='exit'){leaveRoom();return}
if(v==='loot'){
if(q.opened[k]){toast('Сундук пуст');return}
q.opened[k]=true;earn(9,'В сундуке')
let ix=q.bag.indexOf(null)
if(ix>=0&&ix<16&&['inn','mill','healer'].includes(k)){q.bag[ix]=0;toast('Зелье жизни   +9 зол.')}
save();return}
if(v!=='desk'){toast('Подойди к сундуку или к правому столу');return}
if(merchants[k]){trade();return}
if(k==='bell'){near=room.door;use(true);return}
if(k==='house'||k==='healer')p.h=maxHealth()
say(r[0],r[3]);save()}
function inside(){
let k=room.id,[name,i,action]=rooms[k],a=room.actor
if(merchants[k])action='Поговорить · '+merchants[k][0].split(' · ')[0]
let W=roomsImage.naturalWidth/2,H=roomsImage.naturalHeight/2
g.drawImage(roomsImage,i%2*W+2,Math.floor(i/2)*H+2,W-4,H-4,0,0,960,540)
box(0,0,960,540,'#050a1925')
for(let [x,y,j,title] of [[245,334,5,q.opened[k]?'Пусто':'Сундук'],[704,328,k==='forge'?1:k==='healer'?0:8,action]]){
if(x===704&&merchants[k]){vendor(k);continue}
shadow(x,y,60);light(x,y-30,88,'#ffb14548')
g.save();if(x===245&&q.opened[k])g.globalAlpha=.48;icon(j,x,y-33,79);g.restore()
box(x-115,y-103,230,25,'#060d18df');label(title,x,y-85,16)}
actor(a,false)
box(0,0,960,60,'#050c17df');label(name,480,38,25);icon(4,42,30,30);label(q.money,68,36,19,gold,'left');label('Esc   Выйти',935,37,17,gold,'right')
if(mode==='play'){
let prompt={exit:'F   Выйти на улицу',desk:'F   '+action,loot:'F   Открыть сундук'}[roomAction()]
box(0,481,960,59,'#060e19ef');label(timer>0?notice:prompt||'WASD   идти      F   действие      E   инвентарь',480,516,19)}}
function slotAt(x,y){return slots.findIndex(([X,Y])=>Math.abs(X-x)<35&&Math.abs(Y-y)<35)}
function canPlace(id,i){return id==null||i<16||id===i-15}
function swap(a,b){
if(a<0||b<0||a===b)return
let z=q.bag
if(!canPlace(z[a],b)||!canPlace(z[b],a)){message('Для этого предмета нужна другая ячейка');return}
let old=maxHealth();[z[a],z[b]]=[z[b],z[a]]
p.h=Math.min(p.h,maxHealth());selected=b;save();sound(430,.11)}
function useSlot(i){
let z=q.bag,id=z[i];if(id==null)return
if(id===0){if(p.h>=maxHealth()){message('Здоровье уже полное');return}
p.h=Math.min(maxHealth(),p.h+3);z[i]=null;sound(680);save();return}
let dest=i<16?15+id:z.indexOf(null)
if(dest<0||i>=16&&dest>=16){message('Нет свободных ячеек');return}swap(i,dest)}
function buy(i){if(room?.id==='inn'&&[1,2].includes(i))return;
let [name,cost]=goods[i],idx=q.bag.indexOf(null)
if(i&&q.bag.includes(i)){message('Уже куплено');return}
if(idx<0||idx>=16){message('Рюкзак полон');return}
if(q.money<cost){message('Не хватает золота');return}
q.money-=cost;q.bag[idx]=i;message('В рюкзаке — '+name);sound(670);save()}
function menuTop(title){
background();label(title,54,67,32,'#ffefcc','left');icon(4,688,54,41);label(q.money,718,62,21,gold,'left')
label('Esc   Закрыть',908,61,17,gold,'right');line(52,86,908,86,'#90764f')}
function shop(){
menuTop(room&&merchants[room.id]?merchants[room.id][0]:'Северные ряды')
goods.forEach(([n,price,desc],i)=>{if(room?.id==='inn'&&[1,2].includes(i))return;
let y=106+86*(room?.id==='inn'&&i===3?1:i),h=mouse[1]>=y&&mouse[1]<y+76,owned=i&&q.bag.includes(i)
box(54,y,852,76,h?'#263645':'#14202cee');icon(i,104,y+37,64)
label(n,157,y+32,22,gold,'left');label(desc,157,y+58,16,'#cedadd','left')
box(699,y+14,186,48,owned?'#333639':'#57432b');rim(699,y+14,186,48)
label(owned?'Куплено':'Купить   ·   '+price+' зол.',792,y+45,18)})
label(t<tipUntil?tip:'Нажми на товар для покупки. Клавиша E откроет рюкзак.',480,489,18)}
function inventory(){
menuTop('Инвентарь')
label('РЮКЗАК',64,111,14,gold,'left')
for(let [i,[x,y]] of slots.entries()){
let h=slotAt(...mouse)===i
box(x-35,y-35,70,70,h?'#344457':i>=16?'#332b22':'#11202b');rim(x-35,y-35,70,70)
if(i>=16)label(['Броня','Оружие','Кольцо'][i-16],x,y-49,17)
let id=q.bag[i]
if(id!=null&&i!==drag)icon(id,x,y,58)
if(i===selected||h)gem(x-28,y-28,4,'#fff2b1')}
label('Здоровье   '+p.h+' / '+maxHealth()+'      Урон   '+(q.meta>0?(q.bag[17]?3:2):'2 × '+(q.bag[17]?2:1)),485,251,19,'#d7e5df','left')
let id=q.bag[drag>=0?drag:slotAt(...mouse)]??q.bag[selected]
if(id!=null){label(goods[id][0],485,306,25,gold,'left');label(goods[id][2],485,337,17,'#e1e6e1','left')}
else label('Выбери предмет в рюкзаке',485,315,19,'#d6d4c7','left')
icon(6,503,383,37);label('B   Волна огня   ·   2 урона вокруг героя',533,389,16,gold,'left')
icon(7,503,418,34);label('N   Барьер   ·   4 секунды защиты',533,423,16,gold,'left');g.drawImage(demon,66,34,297,267,485,433,34,30);label('R   Метаморфоза   ·   дальняя атака на 15 с',533,454,16,gold,'left')
label(t<tipUntil?tip:'Перетаскивай предметы мышью. Двойной щелчок — использовать, надеть или снять.',480,486,17)
if(drag>=0)icon(q.bag[drag],...mouse,62)}
c.onpointerup=e=>{if(mode==='bag'&&drag>=0){mouse=pointer(e);swap(drag,slotAt(...mouse))}drag=-1}
c.onpointercancel=()=>drag=-1
c.ondblclick=e=>{if(mode==='bag')useSlot(slotAt(...pointer(e)))}

function loop(now){let d=Math.min(.05,(now-last)/1000);last=now;t+=d;if(mode==='play')update(d);frame();requestAnimationFrame(loop)}
let last=performance.now()
const loader=document.getElementById('loader')
const resources=[nature,atlas,stone,melee,demon,sellers,cast,lake,panorama,houses,portraits,roomsImage,itemsImage]
let loaded=0
Promise.all(resources.map(im=>im.decode().then(()=>{loader.textContent='Загрузка долины · '+(++loaded)+' / '+resources.length}))).then(()=>{loader.remove();last=performance.now();requestAnimationFrame(loop)}).catch(()=>{loader.textContent='Ошибка загрузки. Обновите страницу.'})
