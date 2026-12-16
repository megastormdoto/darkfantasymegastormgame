
let c=document.querySelector('canvas'),g=c.getContext('2d'),pi=Math.PI,S=Math.sin,C=Math.cos,gold='#f4d699',ink='#080e18';
function box(x,y,w,h,k){g.fillStyle=k;g.fillRect(x,y,w,h)}
function dot(x,y,r,k){g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
function poly(k,...a){g.fillStyle=k;g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.fill()}
function line(x,y,X,Y,k,w=1){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function label(s,x,y,n,k=gold,a='center'){g.font=n+'px Valley,serif';g.textAlign=a;g.fillStyle=k;g.fillText(s,x,y)}
const falloffs=new Map()
let footShade=null,panelArt=null,torchShade=null
function light(x,y,r,k){
if(r<=0)return
if(k[0]!=='#'){
let shade=g.createRadialGradient(x,y,0,x,y,r);shade.addColorStop(0,k);shade.addColorStop(1,'transparent');dot(x,y,r,shade);return}
let glow=falloffs.get(k)
if(!glow){
let d=144
glow=document.createElement('canvas');glow.width=glow.height=d
let ctx=glow.getContext('2d'),shade=ctx.createRadialGradient(72,72,0,72,72,72)
shade.addColorStop(0,k);shade.addColorStop(1,'transparent')
ctx.fillStyle=shade;ctx.fillRect(0,0,d,d)
if(falloffs.size>=96)falloffs.delete(falloffs.keys().next().value)
falloffs.set(k,glow)}
g.drawImage(glow,x-r,y-r,2*r,2*r)}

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
function sound(f,d=.2){if(!ac)return;let o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*.4,ac.currentTime+d);v.gain.value=.09*volumes[0]+.00001;v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
const nature=new Image();nature.src='./nature-9f424f639e.png';const atlas=new Image(),stone=new Image()
atlas.src='./atlas-4b52d1799d.png'
stone.src='./stone-efed18b901.png'
const rects=[[26,6,268,337],[378,0,320,343],[790,5,212,339],[1127,5,286,340],[60,358,235,345],[426,354,232,348],[840,351,132,353],[1129,407,281,296],[10,719,345,358],[392,709,309,373],[730,765,339,312],[1087,719,361,361]]
rects.push([80,0,470,623],[720,10,460,609],[10,630,610,619],[650,626,560,617]);function art(i,x,y,h,f=1,w=0){
let [a,b,c,d]=rects[i];w=w||Math.round(h*c/d)
g.save();g.translate(Math.round(x),Math.round(y));g.scale(f,1)
g.imageSmoothingEnabled=true
drawHD(scaled(i>=12?nature:atlas,a,b,c,d,w,h),Math.round(-w/2),-h);g.restore()}
function shadow(x,y,r){
if(!footShade){
footShade=document.createElement('canvas');footShade.width=256;footShade.height=80
let prev=g;g=footShade.getContext('2d')
g.translate(128,40);g.scale(1,.3125);light(0,0,128,'#00020aff');light(0,0,111,'#000212fa');g=prev}
g.drawImage(footShade,x-r,y-r*.24,r*2,r*.48)}
function glow(x,y,r,power=1){power*=1-.76*sun;
g.save();g.globalCompositeOperation='lighter';g.globalAlpha=power*(.86+.06*S(t*10+x)+.06*S(t*17+y))
if(!torchShade){
torchShade=document.createElement('canvas');torchShade.width=torchShade.height=224
let prev=g;g=torchShade.getContext('2d');g.globalCompositeOperation='lighter'
light(112,112,112,'#ff630d68');light(112,112,41,'#ff822451');g=prev}
g.drawImage(torchShade,x-r,y-r,2*r,2*r);g.restore()}
function flame(x,y,r){
glow(x,y,r)
for(let i=0;i<9;i++){let u=(i*.39+t*.59+x)%1;box(x+S(i*13+t*3)*12*u,y-u*48,1.5,2,'rgba(255,172,54,'+(1-u)+')')}}
const melee=new Image(),demon=new Image(),sellers=new Image()
function loadArchived_melee(){melee.src='./melee-05b12e5cff.png'}
demon.src='./demon-59b7074c9b.png'
sellers.src='./sellers-947d36b2fa.png'
let shots=[],pulse=null,ground,cache=new Map()
function drawHD(b,x,y){g.drawImage(b,x,y,b.logicalW,b.logicalH)}
function scaled(img,x,y,w,h,W,H){
let key=[img===atlas?1:img===houses?2:img===melee?3:img===demon?4:img===diagonal?6:img===ascended?7:img===sigils?8:img===itemsImage?9:img===stone?10:img===visages?11:img===flight?12:img===airborne?13:img===tides?14:img===plumes?15:img===steed?16:img===rift?17:img===dualist?18:img===still?19:5,x,y,w,h,W,H].join()
if(!cache.has(key)){
let b=document.createElement('canvas'),ratio=c.width>970?2:1;b.width=Math.round(W*ratio);b.height=Math.round(H*ratio);b.logicalW=W;b.logicalH=H
let h2=b.getContext('2d');h2.imageSmoothingQuality='high';h2.drawImage(img,x,y,w,h,0,0,b.width,b.height);if(img===steed||img===rift)cutMatte(h2,b.width,b.height);cache.set(key,b)}
return cache.get(key)}
let plazaHD;function terrainLayer(){
if(q.depth){paintHall();return}
if(!ground){
ground=document.createElement('canvas');ground.width=8400;ground.height=1800
let prev=g;g=ground.getContext('2d');stones();seed=76

g=prev}
let w=Math.min(8400-cam,960/zoom),y=Math.max(0,cy),h=Math.min(1800,cy+540/zoom)-y
if(h>0)g.drawImage(ground,cam,y,w,h,cam,y,w,h)
if(!q.north&&c.width>970&&cam<2300&&cam+w>1150&&y<1340){
if(!plazaHD){
plazaHD=document.createElement('canvas');plazaHD.width=2300;plazaHD.height=2680
let prev=g;g=plazaHD.getContext('2d');g.scale(2,2);g.translate(-1150,0);drawPlaza();edgeMask(1150,0,1150,1340);g=prev}
let l=Math.max(cam,1150),W=Math.min(cam+w,2300)-l,H=Math.min(y+h,1340)-y
if(W>0&&H>0)g.drawImage(plazaHD,(l-1150)*2,y*2,W*2,H*2,l,y,W,H)}}
const heroCells=[
[0,0,312,301,168,295],[314,0,311,301,482,295],[628,0,314,302,785,288],[944,0,310,301,1093,289],
[0,313,312,303,168,607],[314,313,310,303,482,607],[628,313,314,303,780,605],[944,313,310,303,1093,606],
[0,624,312,306,160,924],[314,624,310,306,469,922],[628,624,314,307,779,924],[943,624,311,307,1104,922],
[0,944,312,300,163,1233],[314,944,315,300,456,1230],[635,944,307,300,763,1230],[943,944,311,300,1079,1230]]
function terror(a){
let dir=bearing(a),v=dir===2?1:dir===6?-1:0,att=a.cd>0,age=.61-a.cd,k=Math.floor(a.phase/2),big=q.meta>0
let j=0,cell,scale
let hurt=a.hurt>0&&!room&&a.h<maxHealth()&&!att
let back=dir>4,diag=dir%2
if(big&&!dead){g.save();if(hurt)g.translate(-5,5);flyBody(a,dir,age);g.restore()}
else if(big&&(dead||hurt)){
let j=dead?(dead>1.17?6:dead>.81?7:8):hurt?6:3*back+(att&&age>.1&&age<.47?2:+(S(t*(a.walk?9:4))>0))
let [img,X,Y]=extraFrame(true,j)
g.save();if(dead)g.globalAlpha=Math.min(1,dead*3)
drawHero(img,-X,-Y-(dead?0:8+S(t*4)*4));g.restore()
if(dead)return
 }else if(dead){let [tex,X,Y]=extraFrame(false,Math.min(15,12+Math.floor((1.48-dead)*4)));g.save();g.globalAlpha=Math.min(1,dead*3);drawHero(tex,-X,-Y);g.restore();return}else grounded(a,dir,age,hurt)
g.save();g.globalCompositeOperation=blendFire()
if(att&&!big){
for(let i=0;i<2;i++){
let u=(age-.08-i*.238)/.235
if(u<0||u>1)continue
g.save();g.translate(0,-48);if(diag)g.rotate(back?-pi/4:pi/4);else if(v)g.rotate(v*pi/2);if(i)g.scale(1,-1)
g.scale(1,v?.93:.83)
for(let m=0;m<14;m++){
let angle=-1.05+u*2.35-m*.074
g.globalAlpha=(1-m/14)*Math.sin(pi*u);g.strokeStyle=m<3?auraColor(1,''):auraColor(0,'');g.lineWidth=6-m*.37
g.beginPath();g.arc(0,0,108-i*9,angle-.09,angle+.01);g.stroke()}
g.restore()}}
g.restore()}
function ripple(x,y){pulse={x,y,age:0};sound(92,.63)}
function morph(){
if(q.meta>0||q.cdR>0||p.cd>0||room)return
q.meta=13+q.ranks[3]*2;if(Math.abs((p.x-cam)*zoom-480)<32&&Math.abs((p.y-cy)*zoom-230)<35)centerCamera();q.cdR=q.meta+cooldown(3);ripple(p.x,p.y);save()}
function castBolt(){
let dx=C(p.angle),dy=S(p.angle)
let dir=bearing(p),sign=[3,4,5].includes(dir)?-1:1
let ox=sign*[55,44,0,44,55,56,0,56][dir],oy=[-89,-87,-81,-87,-89,-89,-91,-89][dir]
let target=order?.target||order?.track
let span=target?Math.min(390,Math.max(32,Math.hypot(target.x-p.x,target.y-p.y)-42)):310
shots.push({x:p.x,y:p.y,dx,dy,ox,oy,span,travel:0,power:damage()})
sound(260,.31)}
function magicTick(d){
if(pulse&&(pulse.age+=d)>.65)pulse=null
q.cdR=Math.max(0,q.cdR-d)
if(q.meta>0){q.meta=Math.max(0,q.meta-d);if(!q.meta){p.cd=0;ripple(p.x,p.y)}}
for(let b of shots){
let travel=d*640;b.travel+=travel;b.x+=travel*b.dx;b.y+=travel*b.dy
let e=foes.find(e=>e.h>0&&Math.hypot(e.x-b.x,e.y-b.y)<44)
if(!walkable(b.x,b.y)){b.travel=600;continue}if(e){hitMob(e,b.power);b.travel=600;sound(115,.17)
for(let j=0;j<20;j++)sparks.push({x:e.x,y:e.y-55,u:C(j*2.4)*178,v:S(j*2.4)*178,l:.22})}}
shots=shots.filter(b=>b.travel<510)
if(foes.some(e=>!e.h)){foes=foes.filter(e=>e.h);save()}}
function aura(){
g.save();g.globalCompositeOperation=blendFire()
for(let b of shots)boltFX(b)
if(pulse){let {x,y,age}=pulse,r=42+age*195
g.globalAlpha=1-age/.65
for(let i=0;i<3;i++){g.beginPath();g.ellipse(x,y-240*age+i*18,r,r*.32,0,0,2*pi);g.strokeStyle=i===1?auraColor(0,''):auraColor(1,'');g.lineWidth=3;g.stroke()}
light(x,y-80,r*1.6,auraColor(0,'98'))
for(let i=0;i<24;i++){let a=i*pi/12,X=x+C(a)*r,Y=y+S(a)*r*.4
poly(auraColor(0,'62'),X-7,Y,X+7,Y,X+C(a)*28,Y-170*S(age*4.8)-i%5*11)}}
g.globalCompositeOperation='lighter';if(burst){let {x,y,age}=burst,u=age/.53,r=190*Math.min(1,age*4.5)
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
const merchants={forge:['Бран · кузнец','Кираса выдержит удар, а клинок усилит обе твои атаки. Посмотри, что вышло из моей кузни.',0],inn:['Мира · хозяйка','Пироги ещё тёплые. А для долгой дороги есть фласки здоровья и маны.',1]}
function trade(){
let [name,msg,i]=merchants[room.id]
say(name,msg,['Показать товары','До встречи'])
dialog.seller=i;dialog.face=35+i}
function vendor(k){
let [name,,i]=merchants[k]
resident(15+i,704,328)
box(591,156,226,27,'#06101cec');label(name,704,175,17,gold)}

const cast=new Image(),lake=new Image()
cast.src='./cast-339b3d99a2.png'
lake.src='./lake-6843daf2e6.png'
function heading(a,x,y){if(x||y){a.look=Math.atan2(y,x);a.slant=Math.min(Math.abs(x),Math.abs(y))>.38*Math.max(Math.abs(x),Math.abs(y));if(x&&(!a.vertical||Math.abs(x)>.18*Math.abs(y)))a.f=Math.sign(x)}
if(!x&&!y)return
if(Math.abs(y)>Math.abs(x)*(a.vertical?.84:1.19)){a.vertical=Math.sign(y);return}
a.vertical=0;a.f=Math.sign(x)}
function controls(){return [+(keys.ArrowRight||0)-(keys.ArrowLeft||0),+(keys.ArrowDown||0)-(keys.ArrowUp||0)]}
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
function monster(a){livingFoe(a)}
function coast(){
for(let x=Math.floor(cam/1086)*1086;x<cam+960/zoom+10;x+=1086){
if(cy<84)g.drawImage(lake,0,0,2172,334,x,-175,1087,248)
if(cy+540/zoom>1712)g.drawImage(lake,0,397,2172,327,x,1712,1087,232)}
if(cy<80||cy>1160){
for(let j=0;j<115;j++){
let y=cy<80?-14-(j*119%146):1810+(j*119%137)
let x=cam-cam%1086+(j*227%1086)+S(t+j)*6
if(x<cam)x+=1086
let fade=(S(t*2.4+j*34)+1)*.24
box(x,y,3+6*fade,1,'rgba(138,218,244,'+fade+')')
}}
}
function strike(){
sound(145,.14)
for(let e of foes)if(heroHit(e)){
e.flash=.15;sound(83,.15)
for(let j=0;j<12;j++)sparks.push({x:e.x,y:e.y-56,u:p.vertical?Math.random()*250-125:p.f*(50+Math.random()*180),v:(p.vertical||0)*115+Math.random()*220-160,l:.22})
hitMob(e,damage())}
foes=foes.filter(e=>e.h);save()}
function townhouse(x,y,f){
let i=x===1330||x===2170?0:x===1530||x===1250?1:2
let widths=[437,425,448],H=[542,493,566][i]
drawHD(scaled(houses,[0,437,864][i],0,widths[i],1180,272,H),x-136,y-H)}
function actor(a,enemy){
let {x,y,f}=a;if(enemy){if(a.vertical&&!a.slant)f=1}else f=[3,4,5].includes(bearing(a))?-1:1
shadow(x,y,48)
g.save();g.translate(x,y);g.scale(f,1)
if(a.flash>0){light(0,-53,73,'#ff3309ce');for(let i=0;i<8;i++){let r=15+(.15-a.flash)*270;line(C(i*2.4)*r,-53+S(i*2.4)*r,C(i*2.4)*(r+14),-53+S(i*2.4)*(r+14),'#ff6037',2)}}if(a.flash>0){let force=S(pi*a.flash/.15);g.translate(-6*force,0);g.rotate(-.083*force)}if(a.stun>0)g.rotate(.052*S(t*6))
if(enemy&&a.boss){light(0,-62,104,'#b52aff8f');g.scale(1.23,1.23)}
if(enemy&&a.kind!=null)beast(a);else if(enemy&&a.warden){
let y=4*S(t*4)-6
if(a.w>0){g.strokeStyle='#ff814b';g.lineWidth=2;g.beginPath();g.ellipse(0,0,85,40,0,0,pi*2);g.stroke()}
g.save();g.translate(foeSwing(a)*21,y);g.rotate(foeSwing(a)*.17);coastSprite(7,0,0,131);g.restore();light(0,y-103,54,'#2bf7dc67')
}else if(enemy)monster(a);else{drawSven(a);if(q.nick&&!dead){g.save();g.scale(f,1);box(-67,-161,134,20,'#030916bc');g.font='15px Valley';g.textAlign='center';g.fillStyle='#ffedb9';g.fillText(q.nick,0,-146,130);g.restore()}}
if(enemy&&!a.hydra){
let cap=a.cap,w=a.boss?108:90,Y=a.hydra?-202:a.warden?-153:(a.kind!=null?-154:-133)-(a.kind==null||a.kind===3||a.kind===4?combatPose(a).apex*56:0)
g.scale(f,1)
box(-w/2,Y-18,w,18,a.boss?'#230d34f5':'#090d14e8')
label('Ур. '+a.level+'   ·   '+a.coins+' з.',0,Y-5,13,a.boss?'#efc1ff':gold)
if(a.boss||a.kind!=null)label(a.kind!=null?beasts[a.kind]:a.warden?'Salt Warden':'Ash Guardian',0,Y-23,14,'#fff2bf')
bar(-w/2,Y,w,16,a.h/cap,a.boss?'#80268f':'#a42133',a.h+' / '+cap)}
g.restore()}
function sceneryArt(a){
let [n,x,y,id]=a
if(x<cam-150||x>cam+960/zoom+150||y<cy-20||y>cy+540/zoom+570)return
if(mode==='play'&&y>cy+414/zoom+(id==='house'||id==='mill'||id==='bell'||id==='beacon'||id==='tower'?570:id==='herbage'?a[5]+10:280))return
if(id==='herbage')return herb(n,x,y,a[5]);if(id==='crag'){g.save();if(Math.abs(p.x-x)<67&&p.y<y&&p.y>y-136)g.globalAlpha=.38;coastSprite(6,x,y,119);g.restore();return}
if(extraArt(id,x,y))return;if(id in eastArt){coastDraw(x,y,id);return}
let i=({marta:2,anna:2,witch:5,rada:5,leo:4,pilgrim:4,fire:7,camp:7,lamp:6,house:8,mill:8,bell:9,tower:9,beacon:9,market:10,altar:11,crypt:11})[id]
if(id==='pier'){gate(x,y);return}if(i===undefined){sprite(a);return}
let h=[0,0,101,0,106,100,127,82,566,456,187,162][i]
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
if(i===8){if(q.north)snowHome(x,y);else townhouse(x,y,f);houseAir(x,y)}else if(i===9)towerArt(id,x,y);else art(i,x,y,h,f)
g.restore()
if(i===6||i===7){flame(x,y-(i===6?99:41),i===6?129:160);glow(x,y,96,.58)}
if(i===2)glow(x+f*22,y-55,55)
if(i===8&&!(y>700&&p.y<y-140))glow(x-37*f,y-60,102,.6)
if(i===11)glow(x-41,y-28,82)
if(i===10)glow(x+54,y-70,74)}
let pavement
function stones(){
if(!pavement){pavement=g.createPattern(stone,'repeat');pavement.setTransform(new DOMMatrix().scale(.61,.31))}
g.save();meadow()
let haze=g.createLinearGradient(5800,0,8400,0)
haze.addColorStop(0,'#06101b00');haze.addColorStop(.4,'#0d4c5660');haze.addColorStop(1,'#29143877');box(5800,0,2600,1800,haze)
for(let j=0;j<55;j++)light(6080+j*647%2310,100+j*271%1550,134,j%2?'#68978d24':'#05071d6b')
roadsAndSnow();g.restore()
if(!q.north)townBlend(false)}
function drawPlaza(){g.save();g.beginPath();g.rect(1150,0,1150,1340);g.clip()
box(1150,0,1150,1340,pavement);box(1150,0,1150,1340,'#06091555')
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
['Лунник',1050,120,'flower2'],['Лунник',2280,890,'flower3'],
['Рада · купчиха',1940,442,'rada'],['Рынок · Северные ряды',1690,222,'market'],['Врата клятвы',580,1530,'pier'],
['Соляная башня',3700,1330,'tower'],['Странник',4190,620,'pilgrim'],['Зеркальный пруд',4780,1400,'pool'],
['Потерянный груз',5600,430,'cargo'],['Восточный маяк',5650,1570,'beacon'],['Южный костёр',1970,1470,'camp']]
function safe(x,y){return q?.depth?false:q?.north?x>=780&&x<=2690&&y<=1345:x>=1150&&x<=2300&&y<=1340}
const blocks=[[1330,218],[1530,194],[1900,191],[1250,961],[1600,984],[2170,951],[2120,221],[1690,222],[2450,455],[3700,1330],[5650,1570]]

const saveKey='ashbell_world_1'
let q,cam=0,cy=0,near,dialog,notice='',timer=0,sw=0
function start(load){crownMessage=null;detonation=null;waves=[];cleaveFX=null;castTime=-10;lastStep=veil=null;prints.length=fallen.length=0;dead=0;duel=null;reserveFoes=[];

q={x:1610,y:480,h:6};if(load)try{Object.assign(q,JSON.parse(localStorage.getItem(saveKey)))}catch{}
if(!q.hpScale){
q.h*=100
if(q.duel)q.duel.h*=100
q.hpScale=100}
if(q.h<=0){delete q.duel;
q.x=1660;q.y=520;q.h=600;q.meta=0;q.depth=0}if(!q.city){q.x=1610;q.y=480;q.city=true}
p={x:q.x,y:q.y,h:q.h,f:-1,dash:0,roll:0,inv:0,cd:0,phase:0,vertical:0}
q.lvl=clamp(q.lvl||1,1,50);if(q.lvl===50)q.xp=0;q.elapsed=q.elapsed||0;setKit();timeOfDay();foes=[];ensureForest();buildGrid();populate(true);askNew=false;
mode='play';keys={};near=null;timer=0;initRpg()
if(q.north&&!q.depth&&!walkable(p.x,p.y)){[p.x,p.y]=point(snap(p.x,p.y));centerCamera(true)}
for(let e of foes)if(!walkable(e.x,e.y)){[e.x,e.y]=point(snap(e.x,e.y));e.base=e.x;e.home=e.y}if(q.duel)enterDuel(q.duel);update(0);save();askName()}
function save(){try{if(duel){duel.px=p.x;duel.py=p.y}
Object.assign(q,{x:p.x,y:p.y,h:p.h});localStorage.setItem(saveKey,JSON.stringify(q));return true}catch{return false}}
function toast(s){notice=s;timer=3}
function say(name,msg,choices=[]){mode='talk';dialog={name,msg,choices,face:near&&near[0]===name?(locals.includes(near[3])?20+locals.indexOf(near[3]):faces[near[3]]):undefined};sound(395)}
function count(){return +!!q.flower+!!q.flower2+!!q.flower3}
function goal(){return q.end?'Вернись к Марте за эпилогом':!q.begin?'Поговори с Мартой в городе':!q.west?'Пробуди лесной алтарь на северо-западе':!q.east?'Найди осколок в склепе к юго-востоку от города':!q.anna?'Отыщи эхо Анны к северу от склепа':'Поднимись к колоколу за восточными воротами'}
function use(inside=false){
if(!near)return
let [n,x,y,id]=near;if(questUse(n,id))return

if(id in eastArt){tideUse(n,id);return}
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
case 'witch':q.herbs=true;if(count()>=2&&!q.charm){q.charm=true;p.h=maxHealth();say(n,'Из лунника я сплела тебе оберег. Теперь у тебя на 200 HP больше.')}else say(n,q.charm?'Оберег по-прежнему хранит тебя.':'Мне нужны два лунника. Смотри у северной опушки и на юге леса. Принеси их, и я сплету оберег.');break
case 'leo':q.job=true;if(q.book&&!q.boots){q.boots=true;say(n,'Мой дневник! Возьми дорожные сапоги. В них ты будешь ходить быстрее.')}else say(n,q.boots?'Сапоги пришлись впору. Доброй дороги!':'Я обронил дневник по пути к склепу. Поищи у воды к востоку отсюда.');break
case 'book':q.book=true;say(n,'«Тени не покидают своих троп. Держись в стороне, и они пройдут мимо». На обложке имя смотрителя Льва.');break
case 'rada':q.order=true;if(q.cargo&&!q.lantern){q.lantern=true;say(n,'Мои фонари! Один оставь себе. Он будет освещать дорогу.')}else say(n,q.lantern?'Доброй дороги, путник.':'Груз фонарей пропал на дальнем востоке, к северу от маяка. Вернёшь его?');break
case 'cargo':q.cargo=true;say(n,'В ящике горят маленькие фонари. На крышке клеймо купчихи Рады.');break
case 'market':say(n,'Под навесом пахнет хлебом и сушёными яблоками. Торговцы ушли слушать песни Рады на востоке площади.');break
case 'pier':gateTalk();return
case 'beacon':say(n,'Отсюда видны огни западных Врат. Нажми T у маяка для обратного пути.');break
case 'pilgrim':say(n,'Если устал, найди Зеркальный пруд южнее дороги. Его вода исцеляет.');break
case 'tower':say(n,'На стене вырезана стрелка на восток. «К пруду и маяку».');break
case 'pool':case 'camp':case 'fire':p.h=maxHealth();toast('Силы восстановлены');break
case 'house':say(n,'На двери записка «Марта у костра. Лев ушёл на юг, к воде».');break
case 'mill':say(n,'На стене детские зарубки. «Анна, 9 лет. Марта, 7 лет». Последняя зарубка сделана семь лет назад.');break
default:q[id]=true;toast('Лунник собран   ·   '+count()+' / 3');sound(700)}
rewards();save()}
function input(k){if(dead)return;if(mode==='pawn'){if(k==='Escape'||k==='Tab')closeUI();return}
if(mode==='talk'&&dialog.cacheDone){
if(k==='Digit1'||k==='Enter'){mode='play';exitCave();earn(45,'Тайник зачищен');save()}
else if(k==='Escape'||k==='Digit2')mode='play'
return}
if(mode==='talk'&&dialog.pawn){if(['Digit1','Enter','KeyF'].includes(k)){sellIndex=-1;openUI('pawn')}else if(k==='Escape'||k==='Digit2')mode='play';return}
if(k==='Escape'&&castPending){castPending=false;return}
if(mode==='play'&&!room&&['KeyQ','KeyE','KeyR'].includes(k)){useWar('QWER'.indexOf(k.at(-1)));return}
if(duel&&mode==='play'&&['KeyT','KeyF','KeyM','KeyJ','Escape','KeyC','Equal','Minus','Space'].includes(k))return

if(mode==='help'){mode='play';return}
if(mode==='play'&&!room){
if(k==='F1'){mode='help';pressR=false;return}
if(k==='Space'){centerCamera();return}
if(k==='KeyC'){lockCam();return}
if(k==='Equal'||k==='Minus'){adjustCam(k==='Equal'?120:-120);return}}
if(mode==='play'&&/^Digit[1-6]$/.test(k)){quickUse(Number(k.at(-1))-1);return}
if(mode==='play'&&k==='KeyS'){stopAll();return}
if(!room&&mode==='play'&&k==='KeyA'){movingAttack=true;return}

if(mode==='title'){
if(askNew){if(k==='Enter')start(false);else if(k==='Escape')askNew=false;return}
if(k==='KeyN')askNew=true
if(k==='Enter'||k==='Click')start(true);return}
if(mode==='talk'){
if(dialog.gate){if(k==='Digit1'||k==='Enter')enterDuel();else if(k==='Digit2'||k==='Escape')mode='play';return}
if(dialog.tide){if(k==='Digit1'||k==='Digit2')tideFinish(+k.at(-1));else if(k==='Escape')mode='play';return}
if(dialog.seller!=null){
if(k==='Digit1'||k==='Enter'||k==='KeyF')openUI('shop')
else if(k==='Escape'||k==='Digit2')mode='play'
return}
if(dialog.choices.length&&['Digit1','Digit2'].includes(k)){q.end=Number(k.at(-1));save();say('Пепельный звон',q.end===1?'Свет разливается над крышами. В последнем отзвуке слышится «Спасибо».':'Ты прячешь бронзу под плитой. Над долиной впервые за семь лет звучит песня Анны.');return}
if(k==='Escape'||(!dialog.choices.length&&['KeyF','Enter','Click'].includes(k)))mode='play';return}
if(mode==='bag'||mode==='shop'){
if(mode==='shop'&&(k==='ArrowLeft'||k==='ArrowRight')){shopPage=clamp(shopPage+(k==='ArrowLeft'?-1:1),0,Math.ceil(stockList().length/8)-1);return}
if(k==='Tab'&&mode==='shop'){openUI('bag');return}
if(k==='Escape'||k==='Tab')closeUI()
return}
if(mode==='play'&&k==='Tab'){openUI('bag');return}
if(room&&mode==='play'){if(k==='Escape')leaveRoom();else if(k==='KeyF')insideUse();return}
if(['KeyM','KeyJ','Escape'].includes(k)){hot=-1;mode=k==='Escape'?(mode==='play'?'map':'play'):k==='KeyJ'?(mode==='log'?'play':'log'):(mode==='map'?'play':'map');save();return}
if(mode!=='play')return
if(p.cd<=0&&k==='KeyT'&&near&&['pier','beacon'].includes(near[3])){passage('cross');let west=near[3]==='beacon';p.x=west?580:5650;p.y=west?1580:1620;stopAll();centerCamera(true);save();sound(430);return}
if(p.cd>0)return
if(k==='KeyF'){stopAll();use();return}
let ix=['KeyQ',null,'KeyE','KeyR','KeyB',null,'ShiftLeft','ShiftRight'].indexOf(k)
if(ix>=0){spell(ix<4?ix:ix<6?ix-4:2);return}
if(k==='KeyX'&&p.cd<=0&&p.dash<=0&&!safe(p.x,p.y)){if(p.reload>0)return;startSwing()}}
onblur=()=>{keys={};mid=null;pressR=false;inView=false;if(mode==='play'){if(duel)mode='help';else if(!room)mode='map';save()}}
onpagehide=()=>{if(p)save()}
function toWorld(x,y){return room?[x,y]:[cam+x/zoom,cy+y/zoom]}
function pointer(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*540/r.height]}
function titleItem(x,y){return x>=65&&x<=347?(y>=315&&y<=362?0:y>=376&&y<=423?1:-1):-1}
c.onpointermove=e=>{let xy=pointer(e);inView=true;if(mid){panX=cam=mid[2]+(mid[0]-xy[0])/zoom;panY=cy=mid[3]+(mid[1]-xy[1])/zoom;bounds()}mouse=xy;hover=titleItem(...xy);hot=mode==='map'?marker(...xy):-1}
c.oncontextmenu=e=>e.preventDefault()
c.onpointerdown=e=>{let [x,y]=pointer(e);mouse=[x,y];if(mode==='naming'){if(hitBox(370,337,220,41))finishName();else nameField.focus();return}
if(mode==='pawn'){if(!e.button)pawn(true);return}
if(mode==='play'&&castPending&&y<414){
if(e.button===2){castPending=false;return}
let enemy=pickEnemy(...toWorld(x,y));if(!e.button&&enemy)useWar(0,enemy)
return}
if(duel&&mode==='play'&&(y<65||e.button===1||onMini(x,y)))return;

if(mode==='settings'){if(!e.button)configUI(true);return}
if(!e.button&&((mode==='title'||mode==='play'&&room)&&hitBox(650,12,120,33)||mode==='play'&&!room&&hitBox(375,10,113,27))){settings();return}
if(dead&&mode==='play')return;if(mode==='play'&&!room&&onMini(x,y)){
let [X,Y]=mappoint(x,y);if(e.button===2||movingAttack)command(X,Y,null,movingAttack);else focusAt(X,Y);return}
if(mode==='play'&&!room&&e.button===1){e.preventDefault();tracking=false;mid=[x,y,cam,cy];c.setPointerCapture?.(e.pointerId);return}
if(mode==='play'&&!room&&e.button===0&&quickIndex(x,y)>=0){let j=quickIndex(x,y);if(q.bag[j]!=null){quickPick=j;fromXY=[x,y];c.setPointerCapture?.(e.pointerId)}return}
if(mode==='play'&&!room&&e.button===0&&commandBar())return
if(mode==='play'&&!room&&y>=414)return
if(mode==='play'&&!room&&!movingAttack&&e.button===0){giveOrder(...toWorld(x,y),false,true);return}
if(mode==='play'&&(e.button===2||movingAttack)){if(dead)return;pressR=e.button===2&&!movingAttack;repeatAt=t+.15;giveOrder(...toWorld(x,y),movingAttack);return}
if(mode==='log'&&!e.button){
if(hitBox(355,38,235,37)){eastPage=!eastPage;return}
if(eastPage&&hitBox(53,472,278,34)){if(q.tide.step<9){q.tide.track=!q.tide.track;save()}return}}
if(mode==='talk'&&(dialog.tide||dialog.gate||dialog.pawn||dialog.cacheDone)){if(y>418&&y<488)input(y<456?'Digit1':'Digit2');return}
if(mode==='talk'&&dialog.seller!=null){if(y>419&&y<492)input(y<456?'Digit1':'Digit2');return}
if(mode==='bag'||mode==='shop'){
if(x>790&&y<85){closeUI();return}
if(mode==='bag'){if(e.button===0&&hitBox(462,312,418,34)){unlockSocket();return}confirmSocket=0;selected=slotAt(x,y);if(q.bag[selected]!=null){drag=selected;c.setPointerCapture?.(e.pointerId)}}
else if(!e.button)shelf(true)
return}
if(room&&mode==='play'){if(x>782&&y<60)leaveRoom();return}
if(mode==='map'&&y>80){hot=marker(x,y);return}
if(mode==='title'){let i=titleItem(x,y);if(i===0)input('Enter');if(i===1&&(askNew||hasSave()))input(askNew?'Escape':'KeyN');return}

if((mode==='map'||mode==='log')&&y<80&&x>684){input(x>800?'Escape':mode==='map'?'KeyJ':'KeyM');return}
input('Click')}
for(let ev of ['keydown','pointerdown'])addEventListener(ev,()=>{if(!ac&&window.AudioContext)ac=new AudioContext()},true)
function visible(id){return !(q[id]&&(id.startsWith('flower')||id==='book'))}
function clamp(x,a,b){return Math.max(a,Math.min(x,b))}
function update(d){
if(crownMessage&&t>=crownAt&&mode==='play'&&!dead){let show=crownMessage;crownMessage=null;show();return}
p.ice=Math.max(0,(p.ice||0)-d);beat=(beat+d*(q.meta>0?(p.walk?6.6:4.7):(p.walk?5.4:3.2)))%(pi*2);if(dead){let prev=dead;dead-=d;if(prev>.67&&dead<=.67)greatSound(true);if(dead<=0)rebirth();return}p.hurt=(p.hurt||0)-d;consumeTick(d);recoverHP(d);p.reload-=d;if(p.reload<.000001)p.reload=0;q.potion=Math.max(0,q.potion-d);q.mana=Math.min(manaCap(),q.mana+d*manaRate());if(pressR&&(room||mouse[1]<414)&&t>repeatAt){repeatAt=t+.14;command(...toWorld(...mouse),null,false,false)}q.elapsed+=d;timeOfDay();
for(let k of ['cdB','cdN','ward'])q[k]=Math.max(0,q[k]-d)
if(burst&&(burst.age+=d)>.53)burst=null
if(q.pendingArmor&&stash(q.pendingArmor))delete q.pendingArmor;if(room){roomStep(d);return}if(q.storedBlade&&stash(q.storedBlade)){delete q.storedBlade;save()}

let before=p.cd,ox=p.x,oy=p.y
for(let b of sparks){b.l-=d;b.x+=b.u*d;b.y+=b.v*d;b.v+=520*d}
sparks=sparks.filter(b=>b.l>0)
timer-=d;for(let k of ['dash','roll','inv'])p[k]-=d
let [x,y]=controls()
if(p.cd>0){
p.cd=.61*clamp(p.reload/(p.cycle||1/atkSpeed()),0,1)
if(before>.423&&p.cd<=.423)greatSound(false)}
warTick(d);if(before>.30&&p.cd<=.30)smash()
if(p.cd<=0){
if(x||y)order=null;else attackOrder();let speed=stride()
if(x||y){order=null;face(p,x,y)}
if(p.dash>0||x||y){
let v=d*(p.dash>0?810:speed),xx=p.x+v*C(p.angle),yy=p.y+v*S(p.angle)
if(clearLine(p.x,p.y,xx,p.y))p.x=xx
if(clearLine(p.x,p.y,p.x,yy))p.y=yy
}else follow(p,d,speed)}
turn(p,d)
let moved=Math.hypot(p.x-ox,p.y-oy)
travelCycle(p,d,moved)
if(duel){duelTick(d);return}lifeTick(d);camera(d);if(q.depth&&tracking)vaultCam();survey()
for(let i=q.drops.length-1;i>=0;i--){let [X,Y]=q.drops[i];if(Math.hypot(X-p.x,Y-p.y)<52&&stash(0)){q.drops.splice(i,1);toast('Получено зелье жизни');save()}}
near=null;let best=104
for(let a of [...places,...extraDoors]){let r=Math.hypot(p.x-a[1],p.y-a[2]);if(r<best&&visible(a[3])){near=a;best=r}}
for(let e of foes){
let dx=p.x-e.x,dy=p.y-e.y,r=Math.hypot(dx,dy)
if(e.stun>0){e.flash-=d;e.walk=false;e.motion=(e.motion||0)*Math.exp(-14*d);continue}
e.motion=(e.motion||0)+((e.walk?1:0)-(e.motion||0))*(1-Math.exp(-16*d));breath(e,d);if(e.warden)surge(e,d,r);e.flash-=d;e.hit-=d;e.wait-=d;e.walk=false
function advance(X,Y,speed=94){
let dist=Math.hypot(X,Y);if(dist<1)return
if(!clearLine(e.x,e.y,e.x+X,e.y+Y)){
if(!e.route||q.elapsed>e.plan){e.plan=q.elapsed+.42;e.route=route(e.x,e.y,e.x+X,e.y+Y)}
let next=e.route[0];if(!next)return;X=next[0]-e.x;Y=next[1]-e.y;dist=Math.hypot(X,Y);if(dist<=d*94)e.route.shift();if(!dist)return}
heading(e,X,Y);let step=Math.min(dist,speed*d)
e.x+=X/dist*step;e.y+=Y/dist*step;e.walk=true;e.strideSpan=e.kind===0?66:e.kind===1?52:clamp(43+speed*.28,46,74)
e.phase=(e.phase+step*8/e.strideSpan)%8}
if(safe(p.x,p.y)){e.w=e.hit=0;wander(e,advance);continue}
if(e.w>0){e.w-=d;if(e.w<=0){e.hit=.29;e.wait=1;fx(e.kind==null||e.kind>=3?'steel':'hurt');if(clearLine(e.x,e.y,p.x,p.y)&&forward(e,p,105,53)&&p.inv<=0){p.hurt=.19;p.inv=1;takeDamage(e.power||100)}}}
else if(e.hit<=0){
if(r<(q.depth?520:e.warden?470:220)&&Math.abs(p.x-e.base)<(q.depth?1700:e.warden?520:270)){heading(e,dx,dy);if(r>67||!clearLine(e.x,e.y,p.x,p.y))advance(dx,dy);else if(e.wait<=0)e.w=.65}
else wander(e,advance)}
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
else if(id==='book'){light(0,-12,56,gold);box(-15,-27,30,27,'#843b33');box(-12,-27,3,27,gold)}
else{light(0,-24,50,'#8de6ff');for(let i=-1;i<=1;i++){line(0,0,i*12,-28,'#75bca1',3);dot(i*12,-27+S(i*2)*4,6,'#e1ffff')}}
g.restore()
if(near===a){
let w=name.length*10+34,Y=Math.max(cy+93,y-117);x=clamp(x,cam+w/2+6,cam+954-w/2)
box(x-w/2,Y-19,w,26,'#08101de0');label(name,x,Y,16,near===a?gold:'#e1e9e9')}
}
let grove=null;function ensureForest(){if(grove)return;if(q.depth){grove=[];return}if(q.north)return northTrees();seed=76;for(let i=0;i<35000;i++)rand();if(!grove){grove=[];for(let i=0;i<440;i++){let x=rand()*6000,y=rand()*1800;if(safe(x,y)||places.some(a=>Math.hypot(x-a[1],y-a[2])<139))continue
if(roadDistance(x,y)<96||yards.some(([a,b])=>Math.abs(x-a)<210&&Math.abs(y-b)<210)||y<100||y>1710||Math.abs(x-580)<130&&y>1480)continue
if(x>1150&&i%3)continue;let j=x<1150&&i%4?12:14,h=149+Math.floor(x%54)
grove.push([x,y,j,h,i])}}eastForest()
let kept=[];for(let a of grove)if(!kept.some(b=>Math.hypot(a[0]-b[0],(a[1]-b[1])*.7)<131)&&!homes.some(b=>Math.hypot(a[0]-b[0],a[1]-b[1])<95))kept.push(a)
grove=kept}
let vignette
function world(){if(duel)return arenaWorld()

g.save()
if(mode==='play'){g.beginPath();g.rect(0,0,960,414);g.clip();impactCamera()}
g.save();g.scale(zoom,zoom);g.translate(-cam,-cy)
terrainLayer();if(!q.depth)coast();else vaultDecor();if(q.north&&!q.depth)imprint()
ensureForest();for(let [x,y,j,h,i] of grove){if(x<cam-110||x>cam+960/zoom+110||y<cy||y>cy+(mode==='play'?414:540)/zoom+h+6)continue;shadow(x,y,52);windTree(x,y,j,h,i)
}for(let [x,y] of yards)cemetery(x,y)
if(!q.depth)ramparts()
let scene=places.filter(a=>visible(a[3])).concat(blocks.slice(q.north?0:1,q.north?7:6).map(([x,y])=>['',x,y,'house']))
hedges(scene);if(!q.depth)for(let x of [1260,1430,1840,2080,2240])for(let y of [320,806,1240])scene.push(['',x,y,'lamp'])
if(cam+960/zoom>5900)for(let [x,y] of crags)scene.push(['',x,y,'crag'])
if(q.lantern)glow(p.x,p.y-36,135)
for(let a of [...foes,p])if(a.x>cam-150&&a.x<cam+960/zoom+150&&a.y>cy-15&&a.y<cy+540/zoom+240)scene.push(['',a.x,a.y,'actor',a])
remains();surgeArt();vaultFX();for(let e of foes)beastTelegraph(e);targetRing();for(let a of scene.sort((a,b)=>a[2]-b[2]))if(a[4])actor(a[4],a[4]!==p);else sceneryArt(a)
if(!q.depth)for(let [n,x,y,id] of [...places,...extraDoors])if((rooms[id]||id==='market')&&Math.hypot(p.x-x,p.y-y)<650){
let X=x,Y=y+23;if(id==='market'){icon(4,X,Y-64,45)}
if(Math.hypot(p.x-X,p.y-Y)>78){gem(X,Y,13,ink);gem(X,Y,8,id==='market'?'#ffcd53':'#f2dfb6')}
}
for(let [x,y] of q.drops)if(x>cam-30&&x<cam+960/zoom+30&&y>cy&&y<cy+540/zoom+40)icon(0,x,y-14,32);if(q.depth)elementBurst();markerPing();warAura();for(let b of sparks)line(b.x,b.y,b.x-b.u*.025,b.y-b.v*.025,'#ffcf74',2)
g.restore()
if(!q.depth)atmosphere();g.restore()
if(mode==='play'){hud();bossInfo()}}
const panorama=new Image(),houses=new Image()
panorama.src='./panorama-3aada8e7ef.png'
houses.src='./houses-f4bb42e89b.png'
const homes=[[700,640],[2820,330],[3900,920],[5070,530],[2750,1490],[938,467],[2590,456],[1950,1220],[355,380],[960,1200],[2520,980],[3160,582],[4650,460],[5350,1190],[4150,1370]]
function populate(first=false){
if(q.depth){if(first)stockVault();return}
let amount=(q.north?24:22)+Math.floor(q.lvl/5)*2
for(let i=0;i<Math.min(amount,homes.length);i++){
let [x,y]=homes[i],id=(q.north?'winter':'foe')+i
if(!q.north&&i===21&&q.tide?.step!==7)continue
let present=foes.find(e=>e.id===id)
if(present){if(present.h===present.cap&&Math.hypot(present.x-p.x,present.y-p.y)>610)tune(present,i)
continue}
if(q[id]===true)delete q[id]
if(q[id]>Date.now())continue
if(i!==21&&first&&Math.hypot(p.x-x,p.y-y)<155){q[id]=Date.now()+1500;continue}
if(i!==21&&(!first||q[id])&&Math.abs(x-p.x)<730&&Math.abs(y-p.y)<580)continue
delete q[id];let [X,Y]=!built||walkable(x,y)?[x,y]:point(snap(x,y))
foes.push({x:X,y:Y,id,base:X,home:Y,vertical:0,phase:0,warden:!q.north&&i===21,boss:!q.north&&(i===14||i===21),f:1,w:0,hit:0,flash:0,wait:0});tune(foes.at(-1),i)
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
if(x<cam-180||x>cam+960/zoom+180||y<cy-150||y>cy+540/zoom+170)return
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
if(i>=20)faceResident(i-20);else if(i>=8)g.drawImage(tides,i===8?81:521,2,264,265,55,247,246,252);else if(i>=6)g.drawImage(sellers,(i-6)*627,0,627,627,55,247,246,252);else g.drawImage(portraits,(i%3)*512,Math.floor(i/3)*512,512,500,55,247,246,252)
rim(55,247,246,252);g.restore()
}
let parts=dialog.name.split(' · ')
label(parts[0],left,329,29,'#ffe7b5','left')
if(parts[1])label(parts[1].toUpperCase(),881,326,14,'#cfa977','right')
line(left,345,881,345,'#816642');gem(left,345,3,gold)
let words='',y=376;g.font='19px Valley,serif'
for(let w of dialog.msg.split(' ')){if(g.measureText(words+w).width>878-left){label(words,left,y,19,'#edf0e7','left');words='';y+=26}words+=w+' '}
label(words,left,y,19,'#edf0e7','left')
dialog.choices.forEach((v,j)=>label((j+1)+'   '+v,left,445+j*30,18,gold,'left'))
label(dialog.choices.length?'Esc   позже':keyName('KeyF')+'   далее   ◆',881,484,16,gold,'right')}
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
sky=q.north?3:dailyWeather(day);previousSky=!q.north&&day?dailyWeather(day-1):sky
mix=previousSky===sky?1:Math.min(1,seconds%240/6)}
function weatherLayer(kind,alpha){
if(alpha<=0)return
let v=q.elapsed,wind=S(v*.28)
g.save();g.globalAlpha=alpha
if(kind===0){
if(sun>.01){
g.globalAlpha=alpha*sun*.61

for(let i=0;i<24;i++)dot((1030+i*273+v*9)%1030-35,260+S(v*.39+i*7)*225,1.15,'#ffe6a5a0')
}}
if(kind===1){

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
if(kind===3){
for(let j=0;j<3;j++){g.fillStyle=['#bddbf575','#d7ecfaaa','#f1faffef'][j];g.beginPath()
for(let i=0;i<40;i++){let x=(1060+i*163+j*274+v*18+S(v*.8+i)*23+wind*21)%1060-50,y=(i*133+v*(26+i%12+j*16)+j*37)%548
let r=.8+j*.56;g.moveTo(x+r,y);g.arc(x,y,r,0,pi*2)}g.fill()}}
g.restore()}
function atmosphere(){
let dawn=Math.max(0,1-Math.abs(Math.abs(clockHour-12)-6)/2)
let interval=sky===2||previousSky===2&&mix<1?.075:.28
let key=[c.width,sky,previousSky,Math.round(mix*45),Math.floor(q.elapsed/interval)].join()
if(!vignette||vignette.key!==key){
if(!vignette){vignette=document.createElement('canvas');vignette.width=480;vignette.height=270}
vignette.key=key
let prev=g;g=vignette.getContext('2d');g.save();g.scale(.5,.5)
g.clearRect(0,0,960,540)
let shade=g.createRadialGradient(480,295,142,480,295,550)
shade.addColorStop(0,'transparent');shade.addColorStop(1,'#010412a6')
box(0,0,960,540,shade);box(0,0,960,540,'rgba(249,218,162,'+(.146*sun)+')')
if(dawn)light(170,50,830,'rgba(255,123,53,'+dawn*.295+')')
box(0,0,960,540,'rgba(7,15,62,'+(.18*(1-sun))+')')
for(let [kind,alpha] of [[previousSky,1-mix],[sky,mix]]){
if(alpha<=0)continue
g.globalAlpha=alpha
if(!kind){g.globalAlpha=alpha*sun*.61;light((clockHour-6)*80,-66,510,'#ffde9152')}
else if(kind===1)box(0,0,960,540,'#071d3660')
else if(kind===2){
box(0,0,960,540,'#a6bdc928')
g.save();g.scale(1,.38)
for(let i=0;i<14;i++)light((i*343+q.elapsed*(11+i%4*5))%1640-340,i*277%1460,390,'#bbd0dc53')
g.restore()}
else box(0,0,960,540,'#b3d9f41e')}
g.restore();g=prev
if(!vignette.screen||vignette.screen.width!==c.width){
vignette.screen=document.createElement('canvas')
vignette.screen.width=c.width||960;vignette.screen.height=c.height||540}
let bake=vignette.screen.getContext('2d')
bake.globalCompositeOperation='copy';bake.drawImage(vignette,0,0,vignette.screen.width,vignette.screen.height)}
g.drawImage(vignette.screen,0,0,960,540)
weatherLayer(previousSky,1-mix);weatherLayer(sky,mix)}
let terrain=null,hot=-1

function marker(x,y){
return mapPins().findIndex((a,i)=>Math.hypot(x-a[0],y-a[1])<11||x>=43+Math.floor(i/10)*219&&x<255+Math.floor(i/10)*219&&Math.abs(y-(324+i%10*21))<13)}

function district(){if(q.depth)return (q.north?'Стужа ':'Тайник ')+q.depth+'/'+(q.north?20:3)+'   ·   '+foes.length+' враг.';if(q.north)return safe(p.x,p.y)?'Белоград':'Белый предел';
return p.x>=7600?'Чёрные скалы':p.x>=6000?'Солёный предел':safe(p.x,p.y)?'Вельград':p.x>3500?'Янтарный берег':p.y>1340?'Южные пустоши':p.x<1150?'Сумрачный лес':'Земли эха'}
function target(){if(q.depth)return 'nextFloor';if(q.north)return saga[q.story]?.[0]||'deep';if(q.knightWon&&!q.tide.track)return 'pier';
if(q.tide.track&&eastTarget())return eastTarget();return q.ep?(q.knightWon?'':'pier'):q.end||!q.begin?'marta':!q.west?'altar':!q.east?'crypt':!q.anna?'anna':'bell'}
function rim(x,y,w,h){
g.save();g.strokeStyle='#9f8052';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1)
for(let X of [x,x+w])for(let Y of [y,y+h])poly(gold,X-3,Y,X,Y-3,X+3,Y,X,Y+3)
g.restore()}
function gem(x,y,r,k){poly(k,x-r,y,x,y-r,x+r,y,x,y+r)}
function background(){
g.drawImage(panorama,0,0,960,540);box(0,0,960,540,'#040b13e5');rim(16,16,928,508)}
function hasSave(){try{return !!localStorage.getItem(saveKey)}catch{return false}} function title(){
g.drawImage(panorama,0,0,960,540)
let h=g.createLinearGradient(0,0,600,0);h.addColorStop(0,'#030913a6');h.addColorStop(1,'#03091300');box(0,0,600,540,h)
for(let i=0;i<50;i++)dot((i*219+t*8)%960,540-(i*83+t*12)%540,.6+i%3*.36,'#ffb2649a')
label('Д О Л И Н А   П Е П Л А',66,104,15,gold,'left')
label('Пепельный',61,174,62,'#fff0cf','left');label('звон',62,234,67,'#fff0cf','left')
line(66,265,346,265,'#ab8555');gem(206,265,5,gold)
btn(650,12,120,33,'F2  Настройки');let has=hasSave()
if(askNew)label('Заменить текущее сохранение?',65,297,17,'#f7dec2','left')
let items=askNew?['Начать заново','Отмена']:has?['Продолжить','Новая игра']:['Войти в долину']
items.forEach((v,i)=>{let y=315+61*i,active=hover===i||hover<0&&!i
box(65,y,282,47,active?'#e4c087':'#060f19e8');rim(65,y,282,47)
label(v,82,y+31,21,active?ink:gold,'left');label(i?askNew?'Esc':'N':'Enter',330,y+30,14,active?ink:gold,'right')})
label('ПКМ  Движение      '+keyName('KeyF')+'  Действие      '+keyName('Tab')+'  Рюкзак',66,485,15,'#ccbdac','left')}
function journal(){
background();label(q.depth?'План этажа':q.north?'Белый предел':'Карта долины',45,54,30,'#ffedcb','left')
label('◆ Цель',368,51,16,gold);label('● Герой',464,51,16,'#75fadd');label('● Враг',556,51,16,'#ff7866');label(''+keyName('KeyJ')+'   Задания       '+keyName('KeyM')+'   Закрыть',908,52,16,gold,'right')
if(q.depth){floorMap(179,87,602,354);label(storyHint(),480,464,19);return}g.drawImage(chart(),42,76,876,230.4)
box(42,72,876,5,'#102b3c');box(42,306,876,8,'#102b3c')
const mx=x=>42+x*876/8400,my=y=>76+y*.128
g.save();g.strokeStyle='#e3c48944';g.lineWidth=.5
for(let j=1;j<12;j++)line(42+j*73,78,42+j*73,306,'#e3c48927',.6)
for(let j=1;j<4;j++)line(42,76+j*57,918,76+j*57,'#e3c48927',.6)
g.restore()
rim(42,72,876,242)
let used=[[mx(p.x),my(p.y)]],pins=mapPins()
for(let [X,Y,dx,dy] of pins)line(X,Y,dx,dy,'#fff1c6a9',1)
for(let [i,[n,x,y,id]] of mapPlaces().entries()){
let [X,Y]=pins[i],key=id===target(),color=i===hot?'#8efce6':key?gold:visible(id)?'#e0d4b8':'#86938f'
used.push([X,Y]);if(i===hot){light(X,Y,41,'#77ffebbb');gem(X,Y,15,'#74ecd7')}
if(key)gem(X,Y,16,gold)
if(entryKind[id]!=null&&i!==hot&&!key){poiGlyph(id,X,Y,1.55)}
else{dot(X,Y,8.5,color);dot(X,Y,7.6,key?'#764529':'#09101bd9');label(i+1,X,Y+4,12,color)}
let u=52+Math.floor(i/10)*219,v=329+i%10*21
if(i===hot){box(u-4,v-19,207,25,'#1c413f');line(u-4,v-19,u-4,v+6,'#89ead5',2)};if(key)gem(u-7,v-5,4,gold)
label(i+1,u+19,v,15,key?gold:'#b79968','right');label(n.split(' ·')[0],u+31,v,15,color,'left')}
for(let a of foes){
let X=mx(a.x),Y=my(a.y),r=3
for(let j=0;j<65;j++){let d=j?17+Math.floor((j-1)/16)*6:0,A=X+d*C(j*pi/8),B=Y+d*S(j*pi/8)
if(A>47&&A<913&&B>80&&B<307&&used.every(([x,y])=>Math.hypot(x-A,y-B)>r+11)){dot(A,B,r+1,ink);dot(A,B,r,'#ff6553');used.push([A,B]);break}}}
compassPlayer(mx(p.x),my(p.y))}
function logbook(){if(q.north||q.depth)return winterLog()

background();label('Журнал заданий',50,66,33,'#ffedcb','left');label(''+keyName('KeyM')+'   Карта       '+keyName('KeyJ')+'   Закрыть',910,63,16,gold,'right')
btn(355,38,235,37,eastPage?'← Долина пепла':'Солёный предел  →')
if(eastPage){tideJournal();return}
box(48,93,864,142,'#18252bf0');rim(48,93,864,142)
art(9,124,224,121)
label('ГЛАВНАЯ ИСТОРИЯ',211,124,14,gold,'left')
label('Пепельный звон',210,161,29,'#fff0cd','left')
label(q.ep&&!q.knightWon?'Врата клятвы на юго-западе':q.ep?'Акт II   ·   Врата на юго-западе':goal(),210,202,19,'#e3eaeb','left')
label('Осколки   '+(+!!q.west + +!!q.east)+' / 2',882,125,17,gold,'right')
let jobs=[['Оберег Ивы',5,q.charm?'Оберег получен':q.herbs?count()>=2?'Отнеси лунники Иве':'Собери лунники   '+count()+' / 2':'Поговори с Ивой в лесу',q.charm],['Полевой дневник',4,q.boots?'Сапоги получены':q.book?'Верни дневник Льву':q.job?'Ищи дневник восточнее города':'Найди Льва на юге города',q.boots],['Пропавший груз',10,q.lantern?'Фонарь получен':q.cargo?'Отнеси груз Раде':q.order?'Ищи груз севернее маяка':'Поговори с Радой на рынке',q.lantern]]
jobs.forEach(([name,i,task,done],j)=>{let y=252+j*79
box(49,y,862,71,'#111e29dc');line(48,y,911,y,'#67583f');art(i,100,y+65,60)
label(name,156,y+43,21,gold,'left');label(task,392,y+43,17,'#e4e6df','left');label(done?'✓ Завершено':'◆',880,y+43,16,done?'#92dbb1':gold,'right')})}

function frame(){if(mode==='naming')return namePanel()
if(mode==='pawn')return pawn()
if(resizePending){fitGame();resizePending=false}
if(armSheets.some(im=>!im.naturalWidth)||!steed.naturalWidth||!rift.naturalWidth||!still.naturalWidth||!plumes.naturalWidth||!tides.naturalWidth||!itemsImage.naturalWidth||!roomsImage.naturalWidth||!demon.naturalWidth||!sellers.naturalWidth||!cast.naturalWidth||!lake.naturalWidth||!atlas.naturalWidth||!stone.naturalWidth||!nature.naturalWidth)return;if(!portraits.naturalWidth||!panorama.naturalWidth||!houses.naturalWidth)return
if(mode==='settings'){configUI();return}
if(mode==='help'){
world();box(0,0,960,540,'#02071281');panel(166,57,628,414)
label('Управление',480,107,28,gold)
let pair=(a,b)=>keyName(a)+'   /   '+keyName(b)
let rows=[['ПКМ / ЛКМ','ПКМ — идти, любая кнопка по врагу — атака'],[['North','West','South','East'].map(keyName).join(' '),'Камера • также СКМ и края экрана'],[keyName('KeyA')+' → ЛКМ / '+keyName('KeyS'),'Идти с атакой   /   Остановиться'],[keyName('KeyX'),'Удар • способности подписаны на панели'],[pair('KeyF','KeyT'),'Взаимодействие   /   Лодка у Врат'],[keyName('Tab'),'Рюкзак • первые шесть ячеек быстрые'],[pair('Space','KeyC'),'Найти героя   /   Закрепить камеру'],['Shift + колесо','Масштаб • F2 открывает настройки'],['Миникарта','ЛКМ — камера, ПКМ — движение'],[pair('KeyM','KeyJ'),'Карта   /   Журнал заданий']]
rows.forEach(([a,b],i)=>{label(a,202,145+i*29,16,gold,'left');label(b,389,145+i*29,16,'#e1e6e3','left')})
label('Нажми любую клавишу или щёлкни мышью',480,446,15,gold);return}
if(mode==='title'){title();return}
if(mode==='map'){journal();return}
if(mode==='log'){logbook();return}
if(mode==='bag'){inventory();return}
if(mode==='shop'){shop();return}
if(room){inside();if(mode==='play')btn(650,12,120,33,'F2  Настройки')}else world()
if(mode==='talk')conversation();else if(mode==='play')paintTransition()}
const roomsImage=new Image(),itemsImage=new Image()
roomsImage.src='./roomsImage-7e472c9ad0.png'
itemsImage.src='./itemsImage-ec7a01b10b.png'
const goods=[
['Зелье жизни',10,'Восстанавливает 300 здоровья.'],
['Кираса стража',40,'+200 HP и +2 брони.'],
['Клинок зари',60,'+100 за удар клинком.'],
['Перстень ветра',45,'−25% КД молота и клича.']]
const rooms={
house:['Дом у колодца',0,'Отдохнуть','В очаге ещё тлеют угли. Ты восстановил силы.'],
inn:['Таверна «У ворона»',0,'Прочитать записку','«Ива собирает лунники в лесу. Два цветка в обмен на оберег».'],
forge:['Оружейная',1,'Открыть магазин',''],
archive:['Городской архив',2,'Открыть летопись','На полях рукописи два имени. Анна и Марта учились звонить здесь вместе.'],
healer:['Дом лекаря',0,'Восстановить силы','Настой пахнет можжевельником. Раны затягиваются.'],
guild:['Дом гильдии',2,'Изучить доску','За рыцаря первого уровня гильдия платит 18 золотых. Каждый следующий уровень врага добавляет 4 золотых.'],
mill:['Старая мельница',0,'Осмотреть стену','На стене детские зарубки. «Анна, 9 лет. Марта, 7 лет». Последняя зарубка сделана семь лет назад.'],
bell:['Колокольня',3,'Осмотреть колокол',''],
tower:['Соляная башня',2,'Развернуть карту','На карте к востоку отмечен целебный пруд, за ним дорога к маяку.'],
beacon:['Восточный маяк',3,'Прочитать журнал','Лодочник ждёт снаружи. Выйди к двери маяка и нажми T для переправы на запад.']}
const extraDoors=blocks.slice(1,6).map(([x,y],j)=>{let k=['inn','forge','archive','healer','guild'][j];return [rooms[k][0],x,y,k]})
let room=null,drag=-1,mouse=[0,0],selected=-1,tip='',tipUntil=0,burst=null
const slots=Array.from({length:24},(_,i)=>i<16?[100+i%4*83,159+Math.floor(i/4)*80]:[503+i%4*111,i<20?157:265])

function icon(id,x,y,h=48){if(goodsImage(id,x,y,h))return;
if(gearSlot[id]===16||gearSlot[id]===17){g.save();g.translate(x,y);let st=knightStyle(id,id,false)
if(gearSlot[id]===16){
let {body,dx,w}=heroCell(0,st.rank,false),r=body.width/w
g.drawImage(body,(-dx-127)*r,0,254*r,254*r,-h/2,-h/2,h,h)}
else {g.rotate(.75);g.translate(0,h*.36);bladeArt(st,h*1.14)}
g.restore();return}if(id===5){drawHD(scaled(rift,975,5,700,508,h,Math.round(h*.75)),x-h/2,y-h*.375);return}

let w=itemsImage.naturalWidth/3
drawHD(scaled(itemsImage,w*(id%3),w*Math.floor(id/3),w,w,h,h),x-h/2,y-h/2)}
function maxHealth(){return wareBonus('hp')+(q.tide?.ending===1?200:0)+(q.charm?800:600)+({1:200,9:300,17:1100,18:500,19:750}[q.bag[16]]||0)+(q.bag.indexOf(12,20)>=20?400:0)}
function rewards(){
for(let [id,value] of [['charm',25],['boots',25],['lantern',30],['ep',60]]){
if(q[id]&&!q.paid[id]){q.paid[id]=true;earn(value,'Задание выполнено')}}}
function earn(sum,why,xp=why==='В сундуке'?5:60){q.money+=sum;gain(xp);toast(why+'   +'+sum+' зол.');sound(620,.23)}
function initRpg(){motes=[];tideSave();fogAt=-1;
ensureForest();buildGrid();stopAll();dead=0
if(!walkable(p.x,p.y))[p.x,p.y]=point(snap(p.x,p.y))
p.reload=0;q.lvl??=1;q.mana??=manaCap();q.xp??=0;q.points??=0;q.ranks??=[1,1,1,1];p.angle=p.view=pi;zoom=zoomGoal=.83;tracking=q.follow??false;cameraSpeed=q.speed||620;centerCamera(true)

room=null;drag=selected=-1;tipUntil=0;burst=null
q.money??=0;q.bag??=[0,...Array(18).fill(null)];q.qty??=q.bag.map(a=>a==null?0:1);q.openSockets=clamp(q.openSockets|0,0,3);while(q.bag.length<24){q.bag.push(null);q.qty.push(0)}
q.rest??=0;q.healPart??=0;q.potion??=0;q.drops??=[];q.paid??={};q.opened??={}
q.meta??=0;q.cdR??=0;shots=[];pulse=null;q.cdB??=0;q.cdN??=0;q.ward??=0
q.cdB=Math.min(q.cdB,cooldown(0));q.cdN=Math.min(q.cdN,cooldown(2))

q.cdR=Math.min(q.cdR,90);rewards()}
function hitMob(e,n){
e.h=Math.max(0,e.h-n);e.flash=.15;if(Math.hypot(e.x-p.x,e.y-p.y)<640)fx(e.h?'hurt':'death')
if(!e.h)collapse(e);if(e.kind!=null&&!e.h){spoils(e);return}
if(e.rider){if(!e.h){e.w=e.charge=0;save()}return}

if(!e.h){if(e.warden){q.tide.step=8;earn(e.coins,'Salt Warden пал');save();return}if(Math.random()<.38&&q.drops.length<24)q.drops.push([e.x,e.y]);q[e.id]=Date.now()+90000;earn(e.coins,e.boss?'Ash Guardian повержен':'Рыцарь повержен',e.boss?60:30)}}
function ability(key){

if(key==='KeyB'&&q.cdB<=0){
if(safe(p.x,p.y)){toast('Огненная волна доступна за городом');return}
q.cdB=cooldown(0);burst={x:p.x,y:p.y,age:0};sound(105,.56)
for(let e of foes)if(Math.hypot(p.x-e.x,p.y-e.y)<190)hitMob(e,100*(1+q.ranks[0]))
foes=foes.filter(e=>e.h);save()}
if(key==='KeyN'&&q.cdN<=0){q.cdN=cooldown(1);q.ward=3+q.ranks[1];sound(530,.7);save()}}
function bars(){
box(16,119,107,30,'#09111de8');icon(4,35,134,25);label(q.money,57,140,17,gold,'left')
for(let i=0;i<3;i++){
let x=22+68*i,cd=[q.cdB,q.cdN,q.cdR][i]
box(x,432,55,60,'#07101ced');rim(x,432,55,60)
if(i===2)g.drawImage(demon,66,34,297,267,x+3,433,50,45);else icon(i+6,x+28,455,44)
if(cd>0){box(x,432,55,43,'#07101cbb');label(Math.ceil(i===2&&q.meta>0?q.meta:cd),x+27,462,21,i===2&&q.meta>0?'#ff8b79':'white')}
label(['B','N','R'][i],x+27,488,14)}
if(q.ward>0)label('Клич '+Math.ceil(q.ward)+' с',58,419,16,'#aff1ff')
if(q.meta>0)label('God’s Strength',164,419,16,'#ffb8a0')}
function message(s){tip=s;tipUntil=t+2.6}
function closeUI(){mode='play';drag=-1;selected=-1;tipUntil=0;keys={};save()}
function openUI(v){confirmSocket=0;if(v==='shop')shopPage=0;if((duel||q.depth)&&v==='shop')return;
mode=v;drag=selected=-1;tipUntil=0;keys={}}
function enterRoom(a){castPending=false;passage(false);stopAll();shots=[];q.meta=0;pulse=null;
room={id:a[3],door:a,actor:{...p,x:480,y:435,walk:false,vertical:-1,dash:0,inv:0,cd:0}}
p.dash=0;timer=0;keys={};save();sound(182)}
function leaveRoom(){passage(false);stopAll();room=null;timer=0;keys={};p.inv=Math.max(p.inv,.8);sound(212);save()}
function roomStep(d){
let a=room.actor,[x,y]=controls(),speed=d*220/Math.max(1,Math.hypot(x,y))
let ox=a.x,oy=a.y;if(x||y){order=null;face(a,x,y)}else follow(a,d,220)
turn(a,d)
a.x=clamp(a.x+x*speed,90,870);a.y=clamp(a.y+y*speed*.8,282,466)
travelCycle(a,d,Math.hypot(a.x-ox,a.y-oy))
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
if(['inn','mill','healer'].includes(k)&&stash(0)){toast('Зелье жизни   +9 зол.')}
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
markerPing();actor(a,false)
box(0,0,960,60,'#050c17df');label(name,480,38,25);icon(4,42,30,30);label(q.money,68,36,19,gold,'left');label('Esc   Выйти',935,37,17,gold,'right')
if(mode==='play'){
let prompt={exit:keyName('KeyF')+'   Выйти на улицу',desk:keyName('KeyF')+'   '+action,loot:keyName('KeyF')+'   Открыть сундук'}[roomAction()]
box(0,481,960,59,'#060e19ef');label(timer>0?notice:prompt||'ПКМ   идти      '+keyName('KeyF')+'   действие      '+keyName('Tab')+'   инвентарь',480,516,19)}}
function slotAt(x,y){return slots.findIndex(([X,Y])=>Math.abs(X-x)<35&&Math.abs(Y-y)<35)}
function canPlace(id,i){return i<=amuletEnd()&&(id==null||i<16||gearSlot[id]===(i>=20?20:i))}
function swap(a,b){
if(a<0||b<0||a===b)return
let z=q.bag
if(!canPlace(z[a],b)||!canPlace(z[b],a)){message('Для этого предмета нужна другая ячейка');return}
let old=maxHealth();[z[a],z[b]]=[z[b],z[a]];[q.qty[a],q.qty[b]]=[q.qty[b],q.qty[a]];
p.h=Math.max(1,Math.floor(p.h*maxHealth()/old));q.mana=Math.min(q.mana,manaCap());selected=b;save();sound(430,.11)}
function useSlot(i){
let z=q.bag,id=z[i];if(id==null)return
if(supplies[id]){
if(q.potion>0){message('Еда и фласки пока недоступны');return}
let [hp,mp]=supplies[id],duration=wares[id-20]?.[4].time
if(!(hp&&p.h<maxHealth()||mp&&q.mana<manaCap())){message('Запас уже полон');return}
if(duration){q.tonics??=[];q.tonics.push({left:duration,hp:hp/duration,mp:mp/duration,rem:0});toast(goods[id][0]+' · '+duration+' с')}
else {p.h=Math.min(maxHealth(),p.h+hp);q.mana=Math.min(manaCap(),q.mana+mp)}
q.potion=6;if(--q.qty[i]<=0)z[i]=null;sound(680);save();return}
let dest=i<16?(gearSlot[id]===20?nextSocket():gearSlot[id]):z.indexOf(null)
if(i<16&&dest<0){message('Ячейки заняты. Перетащи амулет для замены или открой ещё одну ячейку.');return}
if(dest<0||i>=16&&dest>=16){message('Нет свободных ячеек');return}swap(i,dest)}
function buy(i){if(!stockList().includes(i)||duel)return;
let [name,cost]=goods[i],idx=q.bag.indexOf(null)
if(!supplies[i]&&q.bag.includes(i)){message('Уже куплено');return}
if((idx<0||idx>=16)&&!(supplies[i]&&q.bag.includes(i))){message('Рюкзак полон');return}
if(q.money<cost){message('Не хватает золота');return}
q.money-=cost;stash(i);message('В рюкзаке — '+name);sound(670);save()}
function menuTop(title){
background();label(title,54,67,32,'#ffefcc','left');icon(4,688,54,41);label(q.money,718,62,21,gold,'left')
label('Esc   Закрыть',908,61,17,gold,'right');line(52,86,908,86,'#90764f')}
function inventory(){pouch()}
c.onpointerup=e=>{if(quickPick>=0){let a=quickPick;quickPick=-1;if(mode==='play'){let b=quickIndex(...pointer(e));if(b===a&&distance(fromXY,pointer(e))<6)quickUse(a);else if(b>=0)swap(a,b)}}mid=null;pressR=false;if(mode==='bag'&&drag>=0){mouse=pointer(e);swap(drag,slotAt(...mouse))}drag=-1}
c.onpointercancel=()=>{drag=quickPick=-1;mid=null;pressR=false}
c.ondblclick=e=>{if(mode==='bag')useSlot(slotAt(...pointer(e)))}

const GRID=20,COLS=420,ROWS=90,SIZE=COLS*ROWS,field=new Uint8Array(SIZE)
const tile=(x,y)=>clamp(Math.floor(y/GRID),0,ROWS-1)*COLS+clamp(Math.floor(x/GRID),0,COLS-1)
const point=i=>[i%COLS*GRID+10,Math.floor(i/COLS)*GRID+10]
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
let built=false,order=null,pressR=false,movingAttack=false,ping=null,repeatAt=0,dead=0
function buildGrid(){
if(built)return
built=true
function solid(x,y,w,h){for(let j=Math.max(0,Math.floor(y/20));j<=Math.min(89,Math.floor((y+h)/20));j++)for(let i=Math.max(0,Math.floor(x/20));i<=Math.min(COLS-1,Math.floor((x+w)/20));i++)field[j*COLS+i]=1}
solid(0,0,8400,59);solid(0,1759,8400,50);solid(0,0,29,1800);solid(8360,0,40,1800);if(q.depth){solid(0,0,8400,379);solid(0,1460,8400,340);solid(0,0,739,1800);solid(2580,0,5820,1800);return}
for(let [x,y] of grove)solid(x-22,y-24,44,37)

for(let [x,y] of blocks)solid(x-99,y-99,198,115)
wallGrid(solid)
for(let [x,y] of yards){
for(let i of [-150,150])solid(x+i-12,y-102,24,229)
solid(x-150,y-109,300,26)
for(let i of [-150,43])solid(x+i,y+99,107,25)
for(let i of [-96,0,96])for(let j of [-3,88])solid(x+i-19,y+j-22,38,34)}
for(let [x,y] of crags)solid(x-53,y-54,106,65)
if(q.north)return;for(let [,x,y,id] of coastSites)if(eastArt[id]>1){let w=bowls.includes(id)?23:65;solid(x-w,y-55,w*2,66)}
for(let [x,y] of grove)solid(x-22,y-24,44,37)
for(let x of [1260,1430,1840,2080,2240])for(let y of [320,806])solid(x-9,y-12,18,22)
for(let i=-6;i<=6;i++){let h=Math.sqrt(1-i*i/36)*56;solid(4780+i*20,1400-h,19,2*h)}
for(let [x,y] of [[230,170],[3090,810]])for(let s of [-1,1])solid(x+s*64-17,y-30,34,48)
}
function walkable(x,y){if(duel)return inRing(x,y);
return x>=0&&y>=0&&x<8400&&y<1800&&!field[tile(x,y)]}
function snap(x,y){
let n=tile(x,y);if(!field[n])return n
let [a,b]=point(n)
for(let r=1;r<22;r++){let best=-1,min=Infinity
for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){
if(Math.abs(u)!==r&&Math.abs(v)!==r)continue
let X=a+u*20,Y=b+v*20,d=(X-x)**2+(Y-y)**2
if(walkable(X,Y)&&d<min){best=tile(X,Y);min=d}}
if(best>=0)return best}return -1}
function clearLine(x,y,X,Y){
let dx=X-x,dy=Y-y,n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/5)
for(let k=1;k<=n;k++){let a=x+dx*k/n,b=y+dy*k/n
if(!walkable(a,b)||!walkable(a-dx/n,b)||!walkable(a,b-dy/n))return false}
return true}
const cost=new Float32Array(SIZE),parent=new Int32Array(SIZE),seen=new Int32Array(SIZE)
let generation=0
function route(x,y,X,Y){if(duel)return [constrainRing(X,Y)]

let a=snap(x,y),b=snap(X,Y);if(a<0||b<0)return []
let dest=walkable(X,Y)?[X,Y]:point(b)
if(clearLine(x,y,...dest))return [dest]
let heap=[],tx=b%COLS,ty=b/COLS|0
function push(i,d){
let dx=Math.abs(i%COLS-tx),dy=Math.abs((i/COLS|0)-ty)
let v=[d+10*Math.max(dx,dy)+4*Math.min(dx,dy),i,d],k=heap.length
while(k&&heap[(k-1)>>1][0]>v[0]){heap[k]=heap[(k-1)>>1];k=(k-1)>>1}heap[k]=v}
function pop(){let first=heap[0],v=heap.pop(),k=0
if(heap.length){while(k*2+1<heap.length){let j=k*2+1;if(j+1<heap.length&&heap[j+1][0]<heap[j][0])j++;if(v[0]<=heap[j][0])break;heap[k]=heap[j];k=j}heap[k]=v}return first}
generation++;push(a,0);cost[a]=0;seen[a]=generation
while(heap.length){
let [,i,d]=pop();if(d!==cost[i])continue
if(i===b){
let seq=[dest];for(let z=b;z!==a;z=parent[z])seq.push(point(z))
seq.reverse();let out=[],cur=[x,y]
for(let j=0;j<seq.length;){let k=j;while(k+1<seq.length&&clearLine(...cur,...seq[k+1]))k++;cur=seq[k];out.push(cur);j=k+1}return out}
for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
let z=i+u+COLS*v
if(field[z]||field[i+u]||field[i+COLS*v])continue
let D=d+(u&&v?14:10);if(seen[z]===generation&&D>=cost[z])continue
parent[z]=i;cost[z]=D;seen[z]=generation;push(z,D)}
}return []}
function stopAll(cancel=true){order=null;pressR=false;movingAttack=false;ping=null;if(p&&cancel){p.cd=0;p.dash=0;p.walk=false}}
function command(X,Y,target=null,hunt=false,mark=true){if(duel)[X,Y]=constrainRing(X,Y);

let a=room?room.actor:p
if(mark&&!target){a.cd=0;a.dash=0}
let way=room?[[clamp(X,90,870),clamp(Y,282,466)]]:route(a.x,a.y,X,Y)
order={X,Y,target,hunt,way,track:null,next:0}
if(mark)ping={x:X,y:Y,time:t,bad:!!target}
movingAttack=false}
function face(a,x,y){if(!x&&!y)return;a.angle=Math.atan2(y,x);heading(a,x,y)}
function turn(a,d){a.angle??=pi;a.view??=a.angle;
let delta=Math.atan2(S(a.angle-a.view),C(a.angle-a.view))
if(a.rider){a.view+=clamp(delta,-d*23,d*23);return}
let torque=a.cd>0?26:16
let amount=Math.min(Math.abs(delta)*(1-Math.exp(-torque*d)),(a.cd>0?21:11.5)*d)
a.view+=Math.sign(delta)*amount
a.twist=(a.twist||0)+(clamp(delta,-1,1)-(a.twist||0))*(1-Math.exp(-15*d))
if(Math.abs(delta)<.002)a.view=a.angle}
function follow(a,d,speed){
if(!order||!order.way.length)return
let [X,Y]=order.way[0],dx=X-a.x,dy=Y-a.y,r=Math.hypot(dx,dy)
let f=r?Math.min(1,d*speed/r):0
face(a,dx,dy)
let xx=a.x+dx*f,yy=a.y+dy*f
if(room||clearLine(a.x,a.y,xx,yy)){a.x=xx;a.y=yy;if(f>=1||!r)order.way.shift()}
else order.way=route(a.x,a.y,X,Y).concat(order.way.slice(1))}
function markerPing(){
if(!ping||t-ping.time>.62)return
let {x,y,time,bad}=ping,u=(t-time)/.62
g.save();g.translate(x,y);g.scale(1,.55);g.globalAlpha=1-u;let color=bad?'#ff604c':'#76ff7c'
g.strokeStyle=color;g.lineWidth=3;g.beginPath();g.arc(0,0,9+25*u,0,pi*2);g.stroke()
for(let j=0;j<4;j++){g.rotate(pi/2);let z=28-17*u;poly(color,z,0,z+12,-7,z+12,7)}g.restore()}

let mid=null,inView=false,cameraSpeed=620,zoomGoal=.83,panX=0,panY=0,tracking=true
function centerCamera(snap=false){
panX=p.x-480/zoom;panY=p.y-(q.meta>0?Math.min(330,45+254*zoom):230)/zoom
if(snap){cam=panX;cy=panY;bounds()}}
function bounds(){
panX=clamp(panX,0,8400-960/zoom);panY=clamp(panY,-165,Math.max(1920-540/zoom,1740-390/zoom))
cam=clamp(cam,0,8400-960/zoom);cy=clamp(cy,-165,Math.max(1920-540/zoom,1740-390/zoom))}
function camera(d){
let [x,y]=mouse
let newZ=zoom+(zoomGoal-zoom)*Math.min(1,d*14)
if(Math.abs(newZ-zoomGoal)<.001)newZ=zoomGoal
if(!tracking){let dx=x/zoom-x/newZ,dy=y/zoom-y/newZ;cam+=dx;cy+=dy;panX+=dx;panY+=dy}
zoom=newZ
let dx=(keys.East||0)-(keys.West||0),dy=(keys.South||0)-(keys.North||0)
if(dx||dy)tracking=false
if(tracking||keys.Space)centerCamera()
else if(!mid){
if(!dx&&!dy&&inView){dx=(x>947)-(x<13);dy=(y>527)-(y<13)}
let speed=cameraSpeed*d/zoom/Math.max(1,Math.hypot(dx,dy))
panX+=speed*dx;panY+=speed*dy}
bounds()
let f=1-Math.exp(-16*d)
cam+=(panX-cam)*f;cy+=(panY-cy)*f}
function focusAt(X,Y){tracking=false;panX=X-480/zoom;panY=Y-213/zoom;bounds()}
c.onpointerleave=()=>{inView=false;pressR=false}
function adjustCam(n){cameraSpeed=q.speed=clamp(cameraSpeed+n,260,1340);toast('Скорость камеры  '+cameraSpeed);save()}
function lockCam(){tracking=q.follow=!tracking;if(tracking)centerCamera();toast(tracking?'Камера закреплена':'Камера свободна');save()}

function closest(x,y,r,select=false){
let result=null
for(let e of foes){let d=Math.hypot(e.x-x,(e.y-y-(select?46:0))*(select?.67:1))
if(d<r&&e.h>0){r=d;result=e}}return result}
function pickEnemy(x,y){
let best=null,score=Infinity
for(let e of foes){
if(!e.h)continue
let h=e.rider?203:e.warden?182:e.boss?162:134,w=e.rider?86:e.boss?57:43
let dx=(x-e.x)/w,dy=(y-e.y+h*.48)/(h*.59)
let d=dx*dx+dy*dy
if(d<=1&&d<score){score=d;best=e}}
return best}
function targetRing(){
if(mode!=='play')return
if(castPending)aimHammer()
let hover=inView&&mouse[1]<414?pickEnemy(...toWorld(...mouse)):null
for(let e of foes){
let locked=e===order?.target||e===order?.track
if(!e.h||(!locked&&e!==hover))continue
g.save();g.strokeStyle=locked?'#ff3e32':'#ffdba0';g.lineWidth=3/zoom
g.beginPath();g.ellipse(e.x,e.y,e.rider?88:e.boss?56:42,e.rider?28:15,0,0,2*pi);g.stroke();g.restore()}}
function giveOrder(x,y,hunt=false,onlyTarget=false){
let e=room?null:pickEnemy(x,y)
if(!e&&onlyTarget)return
if(e){
pressR=movingAttack=false
if(order?.target===e)return
command(e.x,e.y,e,false)}
else command(x,y,null,hunt)}
function attackOrder(){
if(!order)return
let o=order,e=o.target||o.track
if(e&&!foes.includes(e)){
if(o.target){order=null;return}
o.track=e=null;o.way=route(p.x,p.y,o.X,o.Y)}
if(!e&&o.hunt&&!safe(p.x,p.y)){e=o.track=closest(p.x,p.y,230)}
if(!e){if(!o.way.length)order=null;return}
let x=e.x-p.x,y=e.y-p.y,d=Math.hypot(x,y)
if(d<(99)&&!safe(p.x,p.y)&&clearLine(p.x,p.y,e.x,e.y)){
face(p,x,y);o.way=[]
if(p.dash<=0&&p.reload<=0){startSwing()}
}else if(q.elapsed>o.next){
o.next=q.elapsed+.27;o.way=route(p.x,p.y,e.x,e.y)
if(!o.way.length&&o.hunt){o.track=null;o.way=route(p.x,p.y,o.X,o.Y)}}}
function atkSpeed(){
let haste=wareBonus('haste')
return Math.min(2,(.98+.52*(q.lvl-1)/49)*(1+haste))}
function startSwing(){
p.stroke=(p.stroke==null||t-p.strokeAt>2.4)?0:(p.stroke+1)%3
p.strokeAt=t;p.cycle=1/atkSpeed()
p.cd=.61;p.reload=p.cycle;p.tone=Math.random()
}
function damage(meta=q.meta>0){let base=wareBonus('power')+(q.bag[17]===5?500:q.bag[17]===10?320:q.bag[17]?200:100)+100*Math.floor((q.lvl-1)/5);return meta&&q.ranks[3]?Math.round(base*(1.5+q.ranks[3]*.5)):base}
function heroHit(e){
let dx=e.x-p.x,dy=e.y-p.y,l=C(p.angle)*dx+S(p.angle)*dy
return l>=-5&&l<=128&&Math.abs(S(p.angle)*dx-C(p.angle)*dy)<60&&clearLine(p.x,p.y,e.x,e.y)}
function down(){castPending=false;voice(0);
dead=1.48;stopAll();shots=[];p.inv=2;sound(64,1)}
function rebirth(){if(q.depth){dead=0;p.h=maxHealth();exitCave();toast('Забег окончен. Враги вернулись');return}
if(duel)endDuel(false);

dead=0;p.x=1660;p.y=520;resetMagic();p.h=maxHealth();p.inv=2;centerCamera(true);toast('Костёр вернул тебя к жизни');save()}

const mini=[10,432,202,92]
let fogCanvas=null,miniStatic=null,fogAt=-1
function survey(){
let x=Math.floor(p.x/50),y=Math.floor(p.y/50),index=y*168+x
if(fogAt===index)return
fogAt=index
if(!fogCanvas){fogCanvas=document.createElement('canvas');fogCanvas.width=168;fogCanvas.height=36}
let ctx=fogCanvas.getContext('2d')
if(fogCanvas.visited!==q.explored){
ctx.fillStyle='#020811';ctx.fillRect(0,0,168,36)
ctx.fillStyle='#06132273'
for(let i=0;i<q.explored.length;i++)if(q.explored[i]){
let X=i%168,Y=Math.floor(i/168);ctx.clearRect(X,Y,1,1);ctx.fillRect(X,Y,1,1)}
fogCanvas.visited=q.explored}
let old=fogCanvas.prev
if(old){
ctx.fillStyle='#06132273'
for(let j=old.y-10;j<=old.y+10;j++)for(let i=old.x-10;i<=old.x+10;i++)
if((i-old.x)**2+(j-old.y)**2<111&&(i-x)**2+(j-y)**2>=111)ctx.fillRect(i,j,1,1)}
for(let j=Math.max(0,y-10);j<=Math.min(35,y+10);j++){
let half=Math.floor(Math.sqrt(110-(y-j)**2)),l=Math.max(0,x-half),r=Math.min(168,x+half+1)
ctx.clearRect(l,j,r-l,1);q.explored.fill(1,168*j+l,168*j+r)}
fogCanvas.prev={x,y}}
function mappoint(x,y){if(q.depth)return [740+(x-10)*1840/202,380+(y-432)*1080/92];let [a,b]=localMap();return [a+(x-10)*2240/202,b+(y-432)*1020/92]}
function onMini(x,y){return x>=10&&x<=212&&y>=432&&y<=524}
function minimap(){if(duel)return ringMini();if(q.depth)return floorMap(10,432,202,92);detailedMini()}

const sigils=new Image()
function loadArchived_sigils(){sigils.src='./sigils-40f4907244.png'}
const spells=['Штормовой молот','Прорубание','Боевой клич','God’s Strength'],fees=[25,0,20,45]
let hint=null
function oldRune(i,x,y,w){let z=sigils.naturalWidth/3;drawHD(scaled(sigils,z*(i%3),z*Math.floor(i/3),z,z,w,w),x,y)}
function xpGoal(){return 60+20*q.lvl}
function manaCap(){return wareBonus('mp')+(q.tide?.ending===2?130:100)+10*(q.lvl-1)}
function stride(){return Math.round((wareBonus('speed')+(q.boots?198:178)+(q.bag[19]===14?53:q.bag[19]===11?30:0)+Math.min(25,q.lvl-1))*(q.ward?1.18:1)*(p.ice>0?.55:1))}
function gain(n){
if(q.lvl>=50)return;q.xp+=n
while(q.lvl<50&&q.xp>=xpGoal()){
q.xp-=xpGoal();q.lvl++;q.mana=manaCap()
q.ranks[3]=Math.min(4,Math.floor(q.lvl/10));q.points=Math.min(12-q.ranks.slice(0,3).reduce((a,b)=>a+b,0),q.points+1)
if(q.lvl===50)q.xp=0
toast('Уровень '+q.lvl+(q.lvl%10===0?'   ·   +1 брони':q.points?'   ·   Улучши способность':''))
sound(780,.5)}}
function study(i){if(i===3){toast('Уровни ульты — 10, 20, 30, 40');return}if(q.points&&q.ranks[i]<4){q.points--;q.ranks[i]++;save();sound(440)}}
function cooldown(i){return i===3?90:[7,0,16][i]*(q.bag[18]===3?.75:1)*(wareBonus('cdr')||1)}
function cds(){return [q.cdB,0,q.cdN,q.cdR]}
function spell(i){useWar(i)}
function spellText(i){return ['Бросок в цель. Оглушение в радиусе 154.','Пассивно · '+(20+15*q.ranks[1]+100*wareBonus('cleave'))+'% урона в радиусе 185 за целью.','+'+(3+q.ranks[2]+wareBonus('guard'))+' брони и +18% скорости на '+(4+q.ranks[2]+wareBonus('cry'))+' с.',q.ranks[3]?'Урон ×'+(1.5+.5*q.ranks[3])+' на 40 с.':'Откроется на уровне 10.'][i]}

function hitBox(x,y,w,h){return mouse[0]>=x&&mouse[0]<x+w&&mouse[1]>=y&&mouse[1]<y+h}
function btn(x,y,w,h,name){
box(x,y,w,h,hitBox(x,y,w,h)?'#593932':'#121b27ed');rim(x,y,w,h);g.font='14px Valley';g.textAlign='center';g.fillStyle='#f3d9aa';g.fillText(name,x+w/2,y+h*.68,w-6)}
function bar(x,y,w,h,v,color,str){
box(x,y,w,h,'#101019');box(x+1,y+1,(w-2)*clamp(v,0,1),h-2,color);box(x+1,y+1,w-2,3,'#ffffff25')
if(str)label(str,x+w/2,y+h-4,13,'#fff7e2')}
function cdMask(x,y,w,left,total){
if(left<=0)return
g.save();g.beginPath();g.rect(x,y,w,w);g.clip();g.beginPath();g.moveTo(x+w/2,y+w/2)
g.arc(x+w/2,y+w/2,w,-pi/2,-pi/2+pi*2*clamp(left/total,0,1));g.fillStyle='#030813cb';g.fill();g.restore()
label(Math.ceil(left),x+w/2,y+w*.65,18,'#fff')}
function hoverTip(){
if(!hint)return
let [n,desc,more]=hint,w=375,x=clamp(mouse[0]-w/2,8,950-w),y=clamp(mouse[1]-113,10,315)
box(x,y,w,93,'#070d17fa');rim(x,y,w,93);label(n,x+13,y+24,18,gold,'left')
label(desc,x+13,y+52,14,'#e5e9ef','left');label(more,x+13,y+78,14,'#98c9d5','left')}

function commandBar(){
let [x,y]=mouse
if(onMini(x,y))return false
if(hitBox(494,10,63,27)){input('F1');return}
if(y<40&&x>=561){
if(x<626)input('KeyM');else if(x<713)input('KeyJ');else if(x<845)lockCam();else adjustCam(x<894?-120:120)
return true}
if(y>=397&&x>=429&&x<681){
let i=Math.floor((x-429)/63)
if(y<419&&q.points)study(i);else if(i!==1&&y>=419&&y<478)spell(i,true)
return true}
if(y>=414){
if(x>827&&y>458)openUI(y<496?'shop':'bag')
else if(x>220&&x<420)centerCamera()
return true}
return false}
function hud(){
hint=null
if(!duel){box(10,9,353,30,'#06101cec')
g.font='16px Valley';g.textAlign='left';g.fillStyle=gold;g.fillText(district()+'   ·   '+String(Math.floor(clockHour)).padStart(2,'0')+':'+String(Math.floor(clockHour%1*60)).padStart(2,'0')+'   ·   '+weathers[sky],22,30,264)
label('День '+(day+1),352,30,14,'#c9d6d3','right')
if(safe(p.x,p.y)){box(10,40,169,22,'#06101cc9');label('✦  Безопасная зона',94,56,14,'#9bdfbe')}
btn(375,10,113,27,'F2  Настройки');btn(494,10,63,27,'F1  ?');btn(562,10,62,27,keyName('KeyM')+' Карта');btn(629,10,81,27,keyName('KeyJ')+' Журнал');btn(715,10,125,27,tracking?keyName('KeyC')+' Следовать ✓':keyName('KeyC')+' Свободная');btn(846,10,45,27,'−');btn(896,10,46,27,'+')
if(hitBox(845,9,100,31))hint=['Камера   ·   '+cameraSpeed,'Скорость прокрутки у края экрана.',''+keyName('Space')+' — к герою, СКМ — перетаскивать']
}
if(!panelArt||panelArt.width!==c.width){
let prev=g;panelArt=document.createElement('canvas')
panelArt.width=c.width||960;panelArt.height=Math.ceil(panelArt.width*126/960)
g=panelArt.getContext('2d');g.scale(panelArt.width/960,panelArt.height/126);g.translate(0,-414)
let grad=g.createLinearGradient(0,414,0,540);grad.addColorStop(0,'#262731');grad.addColorStop(.24,'#111a25');grad.addColorStop(1,'#060912')
box(0,414,960,126,grad);g.save();g.globalAlpha=.135;drawHD(scaled(stone,0,0,1039,235,960,126),0,414);g.restore();g=prev}
g.drawImage(panelArt,0,414,960,126)
line(0,414,960,414,'#b68b53',2)
for(let i of [3,218,423,682,825,956]){line(i,418,i,535,'#725b3f',1);gem(i,415,5,gold);gem(i,533,4,gold)}
minimap()
livingPortrait()
if(hitBox(222,420,198,116))hint=['Уровень '+q.lvl+(q.lvl===50?'   ·   Максимум':'   ·   '+q.xp+' / '+xpGoal()+' XP'),'Броня '+armor()+'   ·   Снижение урона '+protection()+'%','Урон '+damage(false)+'   ·   God’s Strength '+damage(true)]
for(let i=0;i<4;i++){
let X=435+i*63,Y=423
pressEffect(i,X,Y,50,()=>{crest(i,X,Y,50);cdMask(X,Y,50,cds()[i],cooldown(i));rim(X,Y,50,50)})
if(i!==1){keyBadge('Key'+'QWER'[i],X,Y,50)
box(X+29,Y+34,21,16,ink);label(fees[i],X+39,Y+47,13,'#92dfff')}
for(let j=0;j<4;j++)box(X+2+j*12,475,10,3,q.ranks[i]>j?gold:'#544a3b')
if(q.points&&i<3&&q.ranks[i]<4)btn(X+13,395,25,20,'+')
if(hitBox(X,421,50,57))hint=[spells[i]+'   ·   Ур. '+q.ranks[i],spellText(i),i===1?'Автоматически при ударе · 0 маны':fees[i]+' маны  ·  КД '+Number(cooldown(i).toFixed(2))+' с'+(i===3?' · 10/20/30/40':'')]}
bar(434,484,242,20,p.h/maxHealth(),'#9e2235',p.h+' / '+maxHealth()+'  HP'+(p.h>0&&p.h<maxHealth()&&!q.rest?'    +'+healRate()+'/с':''))
bar(434,508,242,20,q.mana/manaCap(),'#195c9c',Math.floor(q.mana)+' / '+manaCap()+'  MP    +'+manaRate()+'/с')
quickHud()
icon(4,848,439,31);label(q.money,884,445,20,gold,'left')
if(!duel&&!q.depth)btn(833,461,115,30,'Рынок');btn(833,500,115,30,keyName('Tab')+'  Рюкзак')
let buffs=[dead?'Возрождение…':q.meta>0?'Сила '+Math.ceil(q.meta)+' с':'',q.ward>0?'Клич '+Math.ceil(q.ward)+' с':'',p.inv>0?'Неуязвимость':'',p.h<=200?'Мало здоровья':''].filter(Boolean).join('   ·   ')
if(buffs){box(78,383,338,26,'#090e19e6');label(buffs,247,401,13,'#ffa999')}
if(!dead&&(near||timer>0||movingAttack)){box(272,353,416,30,'#080f19eb');label(movingAttack?'ЛКМ   ·   Идти с атакой':timer>0?notice:keyName('KeyF')+'    ◆    '+(rooms[near[3]]?'Войти · ':near[3]==='market'?'Магазин · ':'')+near[0],480,374,16)}
hoverTip()}

let quickPick=-1,fromXY=[0,0]
const quickPos=Array.from({length:6},(_,i)=>[709+i%3*44,448+Math.floor(i/3)*53])
function quickIndex(x,y){return quickPos.findIndex(([X,Y])=>Math.abs(X-x)<21&&Math.abs(Y-y)<23)}
const rarity=['Обычное','Редкое','Эпическое','Редкое'],rarityInk=['#d7c899','#66ceff','#df93ff','#66ceff']
function itemCell(i,x,y,w){
let id=q.bag[i]
box(x-w/2,y-w/2,w,w,'#060c16cc');rim(x-w/2,y-w/2,w,w)
if(id!=null&&i!==drag&&i!==quickPick){
icon(id,x,y,w-3);line(x-w/2,y+w/2,x+w/2,y+w/2,rarityInk[id],2)
if(supplies[id]&&q.potion>0)cdMask(x-w/2,y-w/2,w,q.potion,6)
if(supplies[id]){box(x+w/2-15,y+w/2-14,15,14,ink);label(q.qty[i]||1,x+w/2-7,y+w/2-2,12,'white')}}
if(i<6){keyBadge('Digit'+(i+1),x-w/2,y-w/2,w)}}
function quickHud(){
let j=quickIndex(...mouse)
quickPos.forEach(([x,y],i)=>pressEffect(4+i,x,y,39,()=>itemCell(i,x,y,39)))
if(j>=0&&quickPick<0&&q.bag[j]!=null){let id=q.bag[j]
hint=[goods[id][0]+'   ·   '+rarity[id],goods[id][2],!supplies[id]?'Нажми, чтобы надеть.':'Общий откат 6 с   ·   '+(q.qty[j]||1)+' шт.']}
if(quickPick>=0)icon(q.bag[quickPick],...mouse,42)}
function stash(id){
let i=supplies[id]?q.bag.indexOf(id):-1
if(i>=0){q.qty[i]=(q.qty[i]||1)+1;return true}
i=q.bag.indexOf(null);if(i<0||i>=16)return false
q.bag[i]=id;q.qty[i]=1;return true}
function quickUse(i){pressTimes[4+i]=t;if(!dead&&i>=0&&i<6&&q.bag[i]!=null){tipUntil=0;useSlot(i);if(tipUntil>t)toast(tip)}}

const diagonal=new Image(),ascended=new Image()
function loadArchived_diagonal(){diagonal.src='./diagonal-98df22c3c6.png'}
function loadArchived_ascended(){ascended.src='./ascended-52d20bf30d.png'}
function bearing(a){return (Math.round((a.view??pi)*4/pi)%8+8)%8}
function extraFrame(big,j){
let n=big?3:4,img=big?ascended:diagonal,b=img.naturalWidth/n,x=Math.round(j%n*b),y=Math.round(Math.floor(j/n)*b),w=Math.floor(b)
let h=big?238:131
if(!big&&j===6)return [scaled(img,x,y,w-18,w,h-8,h),61,127]
return [scaled(img,x,y,w,w,h,h),big?[132,124,111,130,114,106,135,118,118][j]:[66,68,64,59,66,66,61,55,56,52,66,66,66,66,66,66][j],big?(j>=6?196:218):127]}

const sections=[
['Камера',[['North','Вверх','KeyW'],['West','Влево','KeyA'],['South','Вниз','KeyS'],['East','Вправо','KeyD'],['Space','Центр на герое'],['KeyC','Следовать','KeyL'],['Minus','Камера медленнее'],['Equal','Камера быстрее'],['ZoomIn','Приблизить','WheelUp'],['ZoomOut','Отдалить','PageDown']]],
['Бой',[['KeyQ','Штормовой молот'],['KeyE','Боевой клич'],['KeyR','God’s Strength'],['KeyX','Удар','KeyY'],['KeyA','Идти с атакой','KeyG'],['KeyS','Остановиться','KeyH'],['ArrowUp','Герой вверх'],['ArrowLeft','Герой влево'],['ArrowDown','Герой вниз'],['ArrowRight','Герой вправо']]],
['Предметы и мир',[...['KeyZ','KeyX','KeyC','WheelDown','KeyB','KeyN'].map((v,i)=>['Digit'+(i+1),'Ячейка '+(i+1),v]),['Tab','Рюкзак'],['KeyF','Взаимодействие'],['KeyT','Лодка'],['KeyM','Карта'],['KeyJ','Журнал']]]
]
const defaults=Object.fromEntries(sections.flatMap(([,a])=>a.map(([id,,v])=>[id,v||id]))),pref='ash-controls-v1'
let binds={...defaults},quality=2,section=0,waiting='',previousMode='title',statusText='',wheelTime=-1000
try{let v=JSON.parse(localStorage.getItem(pref));if(v&&Object.keys(defaults).every(id=>typeof v.keys[id]==='string')&&new Set(Object.keys(defaults).map(id=>v.keys[id])).size===Object.keys(defaults).length){binds=v.keys;quality=v.quality??2}}catch{}
function persistKeys(){try{localStorage.setItem(pref,JSON.stringify({keys:binds,quality}));statusText='Сохранено в этом браузере'}catch{statusText='Настройки действуют до перезагрузки'}}
function fitGame(){
let r=c.getBoundingClientRect?.();if(!r)return
let scale=Math.max(1,Math.min([1,1.5,2.5][quality],r.width*(window.devicePixelRatio||1)/960))
let w=Math.round(scale*960),h=Math.round(scale*540)
if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.setTransform(w/960,0,0,h/540,0,0);cache.clear()}}
let resizePending=true;addEventListener('resize',()=>{resizePending=true});fitGame()
function keyName(id){
let v=binds[id]||id
return ({WheelDown:'↓ кол.',WheelUp:'↑ кол.',Space:'Пробел',Minus:'−',Equal:'+',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',PageDown:'PgDn',PageUp:'PgUp',ShiftLeft:'LShift',ShiftRight:'RShift',Backquote:'~',BracketLeft:'[',BracketRight:']',Comma:',',Period:'.',Slash:'/',Semicolon:';',Quote:"'",Backslash:'\\',Backspace:'Back',CapsLock:'Caps'})[v]||v.replace(/^(Key|Digit)/,'').replace('Numpad','N')}
function binding(code){return Object.keys(defaults).find(id=>binds[id]===code)}
const held=id=>['North','West','South','East','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(id)
function assign(code){
let other=binding(code)
if(code.startsWith('Wheel')&&held(waiting)||other&&held(other)&&binds[waiting].startsWith('Wheel')){statusText='Для движения нужна клавиша';return}
if(other)binds[other]=binds[waiting]
binds[waiting]=code;waiting='';persistKeys()
if(other)statusText='Назначения поменялись местами'}
function settings(){
keys={};pressR=false;mid=null;quickPick=drag=-1;waiting=statusText=''
if(mode==='settings'){mode=previousMode;return}
previousMode=mode;mode='settings'}
function configUI(click=false){
function button(x,y,w,h,name,fn,active=false){
let hover=hitBox(x,y,w,h)
if(click){if(hover)fn();return}
box(x,y,w,h,active?'#70322b':hover?'#473334':'#172332');rim(x,y,w,h)
label(name,x+w/2,y+h*.68,15,active?'#fff3c9':gold)}
if(!click){
g.drawImage(panorama,0,0,960,540);box(0,0,960,540,'#020611ad');panel(83,22,794,496)
label('Настройки',118,68,30,'#ffe7b7','left')
label('Чёткость',405,64,15,gold)}
;['Эко','Средняя','Высокая'].forEach((a,i)=>button(454+99*i,41,95,34,a,()=>{quality=i;persistKeys();resizePending=true},quality===i))
button(764,41,80,34,'Готово',settings)
sections.forEach(([a],i)=>button(117+i*244,95,238,37,a,()=>{section=i;waiting=statusText=''},i===section))
sections[section][1].forEach(([id,name],i)=>{
let x=118+370*Math.floor(i/6),y=150+(i%6)*41
if(!click){label(name,x+6,y+22,16,'#e3dfd6','left');line(x,y+36,x+350,y+36,'#413938')}
button(x+228,y,120,31,waiting===id?'…':keyName(id),()=>{waiting=waiting===id?'':id;statusText=''},waiting===id)})
if(!click){
label(statusText||(waiting?'Нажми клавишу или прокрути колесо. Esc — отмена.':'Выбери клавишу для замены. Занятые клавиши меняются местами.'),480,422,16,gold)
}volumeUI(click)
button(615,451,225,38,'Вернуть управление',()=>{binds={...defaults};waiting='';persistKeys()})}
function act(id){
if(!id)return
if(id==='ZoomIn'||id==='ZoomOut'){if(!room&&mode==='play')zoomGoal=clamp(zoomGoal*Math.exp(id==='ZoomIn'?.14:-.14),.68,1.52);return}
input(id)}
onkeydown=e=>{if(mode==='naming')return

if(e.ctrlKey||e.altKey||e.metaKey||['ControlLeft','ControlRight','AltLeft','AltRight','MetaLeft','MetaRight'].includes(e.code))return
let v=e.code,id=binding(v)
if(id||mode==='settings'||['F1','F2','Tab','Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(v))e.preventDefault()
if(e.repeat)return
if(mode==='settings'){
if(v==='Escape'&&waiting){waiting=statusText='';return}
if(v==='Escape'||v==='F2'){settings();return}
if(waiting){if(['Enter','F1','F5','F11','F12','Unidentified'].includes(v))statusText='Системная клавиша. Выбери другую';else assign(v)}
return}
if(v==='F2'&&['play','title'].includes(mode)){settings();return}
if(mode==='title'||mode==='help'||v==='Escape'||v==='F1'||v==='Enter'||mode==='talk'&&['Digit1','Digit2'].includes(v)){input(v);return}
if(id){keys[id]=1;act(id)}}
onkeyup=e=>{let id=binding(e.code);if(id)keys[id]=0}
c.onwheel=e=>{
e.preventDefault();if(!e.deltaY)return
let v=e.deltaY>0?'WheelDown':'WheelUp'
if(mode==='settings'){if(waiting)assign(v);wheelTime=performance.now();return}
if(mode==='title'||mode==='help')return
mouse=pointer(e)
let id=e.shiftKey?(e.deltaY>0?'ZoomOut':'ZoomIn'):binding(v)
if(!id)return
let now=performance.now(),blocked=now-wheelTime<180;wheelTime=now
if(blocked&&!id.startsWith('Zoom'))return
act(id)}
function keyBadge(id,x,y,w){
let text=keyName(id),n=Math.min(w,Math.max(15,6+text.length*7))
box(x,y,n,15,ink);g.font='bold 12px Valley';g.fillStyle='#ffedbe';g.textAlign='center';g.fillText(text,x+n/2,y+12,n-3)}
const emberMaps=new WeakMap()
function emberMap(b){
if(emberMaps.get(b)?.grade===tier())return emberMaps.get(b)
let mask=document.createElement('canvas'),w=mask.width=Math.round(b.logicalW),h=mask.height=Math.round(b.logicalH)
let ctx=mask.getContext('2d');ctx.drawImage(b,0,0,w,h)
let grade=tier(),spots=[]
if(typeof ctx.getImageData==="function"&&w>0&&typeof ctx.putImageData==="function"&&b.width>1&&typeof document.body!=="undefined"){
let data=ctx.getImageData(0,0,w,h),v=data.data
if(v)for(let k=0;k<v.length;k+=4){
let red=v[k],index=k/4,x=index%w,y=Math.floor(index/w)
let hot=clamp((red-Math.max(v[k+1],v[k+2])-45)/120,0,1)*clamp((red-115)/98,0,1)
if(hot>.56&&v[k+3]>140&&y>h*.25)spots.push([x,y])
v[k]=[255,12,16,255,1][grade];v[k+1]=[47,90,255,255,1][grade];v[k+2]=[13,255,110,255,7][grade];v[k+3]*=hot}
if(v)ctx.putImageData(data,0,0)}
let glow=document.createElement('canvas');glow.width=w+36;glow.height=h+36
let layer=glow.getContext('2d');layer.filter='blur(4px)';layer.drawImage(mask,18,18)
layer.filter='blur(9px)';layer.drawImage(mask,18,18)
let info={mask,glow,spots,grade};emberMaps.set(b,info);return info}
function drawHero(b,x,y){
drawAuraSprite(b,x,y)
if(dead)return
let {mask,glow,spots}=emberMap(b),big=q.meta>0,attack=p.cd>0?S(pi*p.cd/.61):0
g.save();g.translate(x,y);g.globalCompositeOperation=blendFire()
g.globalAlpha=.55+.19*S(t*5)+.22*attack;g.drawImage(glow,-18,-18)
g.globalAlpha=.19+.12*C(t*6)+.25*attack;g.drawImage(mask,0,0)
for(let i=0;i<(big?25:16)&&spots.length;i++){
let u=(t*1.65+i*.618)%1,[X,Y]=spots[(i*773+31)%spots.length]
g.globalAlpha=(1-u)*.94
let a=X+u*(8*S(i*45+t*3)-6),d=Y-u*(14+i%5*5)
line(a,d,a+S(i)*2,d+2+i%4,i%3?auraColor(0,''):auraColor(1,''),1.45)}
g.restore()}
let motes=[],lastMote=0
function wakeStep(){
motes=motes.filter(m=>t-m.t<m.life)
if(dead||t-lastMote<.035||!p.walk&&!q.meta)return
lastMote=t
for(let i of [-1,1]){
let big=q.meta>0,x=p.x+i*(big?37:16)*S(p.angle),y=p.y-i*(big?30:14)*C(p.angle)
motes.push({x,y,t,life:big?.57:.42,seed:Math.random()*10,big})}}
function wake(){
for(let m of motes){
let u=(t-m.t)/m.life,x=m.x+u*S(m.seed)*13,y=m.y-u*(m.big?65:26)
g.save();g.globalAlpha=(1-u)*.85
if(m.big){light(x,y-17,26+u*18,'#120b21d9');light(x+6,y-29,16,auraColor(2,'b3'))}
else if(u<.5)light(x,y,14,auraColor(0,'86'))
g.globalCompositeOperation=blendFire()
line(x,y-4,x+S(m.seed)*3,y-9,auraColor(0,''),2);dot(x,y-6,1.3,auraColor(1,''));g.restore()}}
function boltFX(b){
g.save()
for(let i=16;i>=0;i--){
let dist=i*7;if(dist>b.travel)continue
let u=1-i/17,f=Math.max(0,1-(b.travel-dist)/b.span)
let X=b.x-b.dx*dist+b.ox*f,Y=b.y-b.dy*dist-55+b.oy*f
let w=S(i*2.7+t*16)*i*.7
g.globalAlpha=u*.82;g.globalCompositeOperation='source-over'
light(X+w,Y-w,19,auraColor(2,'ed'))
g.globalCompositeOperation=blendFire()
line(X,Y,X-b.dx*8,Y-b.dy*8,auraColor(0,'99'),1+u*4)
dot(X+w,Y+w,1.8,auraColor(1,''))
if(!i){light(X,Y,44,auraColor(0,''));dot(X,Y,8,auraColor(0,''));dot(X,Y,4,auraColor(1,''))}}
g.restore()}
const visages=new Image(),flight=new Image()
function loadArchived_visages(){visages.src='./visages-9417dc97a3.png'}
function loadArchived_flight(){flight.src='./flight-20813b9b1d.png'}
let beat=0
const plumes=new Image()
plumes.src='./plumes-84fb286e75.png'
// Source rectangles and the pivot on the inner row of scales.
const pinions=[
[28,0,252,395,52,222],[422,5,320,364,442,220],[814,34,425,308,836,229],
[3,422,419,306,23,601],[426,417,393,336,443,602],[826,414,361,388,846,605],
[27,800,230,454,58,986],[421,804,340,440,450,985],[812,805,442,434,845,987]]
function pinion(index,side,phase,spread,attack,large,depth,alpha){
let [x,y,w,h,root,base]=pinions[index],size=large?.428:.205
let W=Math.round(w*size),H=Math.round(h*size)
let tex=scaled(plumes,x,y,w,h,W,H)
let dx=(x-root)*size,dy=(y-base)*size
g.save()
// Project the span of each key pose onto the same continuous stroke.
let span=large?[209,283,394,394,369,321]:[182,294,392]
let lo=Math.floor(spread),hi=Math.min(lo+1,span.length-1)
let radius=span[lo]+(span[hi]-span[lo])*(spread-lo)
g.scale(side*depth*radius/span[large?index:index-6],1)
g.rotate((large?.165:.24)*S(phase-.47)+(large?.06:-.29)-attack*.09)
g.globalAlpha=alpha
drawAuraSprite(tex,dx,dy)
let {mask,glow,spots}=emberMap(tex)
g.globalCompositeOperation=blendFire()
g.globalAlpha=alpha*(.78+.19*S(phase+.3)+.21*attack)
g.drawImage(glow,dx-18,dy-18);light(dx+W*.36,dy+H*.47,large?60:34,auraColor(0,'60'))

g.globalAlpha=alpha*(.21+.11*C(phase)+attack*.21);g.drawImage(mask,dx,dy)
for(let i=0;i<(large?19:9)&&spots.length;i++){
let u=(t*.88+i*.618)%1,[X,Y]=spots[(i*197+19)%spots.length]
g.globalAlpha=alpha*(1-u)*.9
let a=dx+X+u*14,b=dy+Y-u*33
line(a,b,a-2,b+3,auraColor(0,''),1.25)}
g.restore()}
function shoulders(a,dir,pose,texture,x,y){
let large=q.meta>0,side=dir===0||dir===4,diag=dir%2,rear=dir>=5
let attack=a.cd>0?S(pi*(.61-a.cd)/.61):0
let open=large&&pulse?1-Math.pow(1-clamp(pulse.age/.42,0,1),3):1
let neckX,neckY
if(large){
let view=[2,1,0,1,2,3,4,3][dir]
neckX=[[0,-9,-14,-8,0],[0,-4,-10,-6,0],[0,-8,-14,-9,0],[0,-9,-11,-7,0],[0,-9,-14,-7,0],[0,-10,-17,-10,0]][pose][view]
neckY=[-135,-144,-138,-123,-132,-131][pose]
}else{
neckX=side?-10:diag?(rear?-5:-8):0;neckY=[-86,-83,-84,-68,-83][pose]}
let phase=beat+(large?0:.32),stride=a.walk&&!large?S(a.phase*pi/4):0
function wing(sign){
let close=sign<0,angle=phase+(side||diag?sign*.16:0)
let width=side?(close?.87:.65):diag?(close?1:.56):1
let spread=large?clamp(2.5+2.49*S(angle)-attack*.57,0,5):clamp(.85+.79*S(angle)+.48*attack,0,2)
let index=(large?0:6)+Math.round(spread)
let off=9
g.save()
g.translate(neckX+(side?0:diag?sign*off*(large?.57:.8):sign*off),neckY+sign*stride*2+(side||diag?(close?3:-4):0))
g.scale(.32+open*.68,.48+open*.52)
pinion(index,side?-1:sign,angle,spread,attack,large,width,side&&!close?.76:1)
g.restore()}
if((!rear||diag)&&(!side||large))wing(1)
if(!rear&&!side)wing(-1)
drawHero(texture,x,y)
if(side||rear){
if(rear&&!diag)wing(1)
wing(-1)
// The spine and upper shoulder plates cover the innermost barbs.
g.save();g.translate(neckX,neckY)
let w=large?10:7,h=large?36:24
g.beginPath();g.moveTo(-w*.54,-h*.65);g.lineTo(w*.54,-h*.65)
g.lineTo(w,.1*h);g.lineTo(w*.48,h*.49);g.lineTo(w*.28,h);g.lineTo(-w*.28,h)
g.lineTo(-w*.48,h*.49);g.lineTo(-w,.1*h);g.closePath();g.clip()
drawHD(colored(texture),x-neckX,y-neckY);g.restore()}}
const airborne=new Image()
function loadArchived_airborne(){airborne.src='./airborne-dcc9cb990b.png'}
function floatOffset(a){
let wind=a.cd>0?S(pi*(.61-a.cd)/.61):0
return 11+7*S(beat-.9)+2*S(beat*2)+wind*4}
function flyBody(a,dir,age){
let i=[2,1,0,1,2,3,4,3][dir],attack=a.cd>0
let breath=S(beat-.38)
let row=attack?(age<.19?3:age<.42?5:age<.53?2:4):a.walk?(S(beat-.6)>.15?1:2):breath>.36?0:breath<-.36?4:2
if(pulse&&pulse.age<.33&&!attack)row=pulse.age<.14?3:0
let bob=floatOffset(a),slide=attack?S(pi*clamp((age-.15)/.36,0,1))*8:0
g.save();g.translate(slide*Math.abs(C(a.view))+2.6*C(beat-.45),slide*S(a.view)-bob)
if(row>=4){
let x=[228,613,985,1360,1752][i]
shoulders(a,dir,row,scaled(flight,x-150,row===5?397:0,330,396,165,198),-75,-193)
}else{
let start=[0,287,556,841][row],h=[287,267,282,281][row]
let l=[20,297,558,844,1099][i],w=[268,258,263,253,289][i]
let center=[[164,452,706,974,1238],[163,435,697,973,1237],[161,430,691,967,1239],[162,433,688,970,1240]][row][i]
let height=[192,181,189,182][row],ratio=height/h
shoulders(a,dir,row,scaled(airborne,l,start,w,h,Math.round(w*ratio),height),Math.round((l-center)*ratio),-191+(row===3?9:0))}
if(row===3||row===5){
let x=(row===5?[0,44,55,56,0]:[0,16,30,22,0])[i],y=row===5?-136:-111
g.save();g.globalCompositeOperation=blendFire();light(x,y,44,auraColor(0,'67'))
for(let j=0;j<10;j++){let angle=t*10+j*2.4,r=12+(j*7+t*34)%22
line(x+C(angle)*r,y+S(angle)*r,x+C(angle-.22)*(r+5),y+S(angle-.22)*(r+5),auraColor(1,''),1.4)}
g.restore()}
g.restore()}

function livingPortrait(){
let big=q.meta>0
g.save()
g.beginPath();g.rect(225,426,102,108);g.clip()
g.translate(274,676);g.scale(1.78,1.78);mailSven(p,true);g.restore()
if(dead)box(225,426,102,108,'#070d18ac')
rim(225,425,191,110)
box(225,418,191,17,'#070e1bea')
heroTitle()
let vals=[['Урон',damage()],['Броня',armor()],['Атак/с',atkSpeed().toFixed(2)],['Скор.',stride()],['Дальн.',128]]
vals.forEach(([a,b],i)=>{label(a,326,449+i*15,12,'#c7c7c9','left');label(b,409,449+i*15,13,i?'#f7f3e9':'#7ae8fd','right')})
box(226,512,189,22,'#040813d9')
;[maxHealth()/100+' СИЛ',q.lvl+9+' ЛОВ',manaCap()/10+' ИНТ'].forEach((a,i)=>label(a,267+i*57,526,12,['#ff967c','#b2df83','#80d7ff'][i]))
dot(236,521,10,ink);label(q.lvl,236,526,13,gold)
bar(226,530,189,5,q.lvl===50?1:q.xp/xpGoal(),'#d89d39')}

const tides=new Image()
tides.src='./tides-ec4558d67b.png'
const coastSites=[
['Веста · смотрительница',6190,1350,'vesta'],
['Остов «Ласточки»',6450,300,'wreck'],
['Яр · лодочник',6910,900,'boatman'],
['Книга утонувших',7370,1460,'drowned'],
['Чаша прилива',6880,1540,'tideBowl'],
['Чаша ветра',7140,330,'windBowl'],
['Чаша пепла',8050,1440,'ashBowl'],
['Немой звон',8050,550,'hush']]
const bowls=['tideBowl','windBowl','ashBowl'],eastArt={vesta:0,boatman:1,wreck:3,drowned:5,hush:4,tideBowl:2,windBowl:2,ashBowl:2}
const crags=[[6100,345],[6310,830],[6680,650],[6900,205],[7200,1170],[7470,650],[7720,280],[7760,1050],[8190,970],[6560,1660],[7910,1680],[6130,980]]
places.push(...coastSites)
roads.push([[5650,1570],[6190,1350],[6550,1080],[6910,900],[7140,330],[7560,420],[8050,550]],[[5600,430],[6450,300],[6520,820],[6550,1080],[6880,1540],[7370,1460],[8050,1440],[8050,550]],[[6450,300],[7140,330]],[[6910,900],[7430,900],[8050,550]],[[6910,900],[7370,1460]])
homes.push([6360,610],[6710,1130],[6890,465],[7550,1290],[7690,790],[7920,1180],[8050,702])
Object.assign(faces,{vesta:8,boatman:9})
function coastSprite(j,x,y,h){
let [a,b,w,d]=[[64,0,292,426],[506,0,280,423],[964,0,294,432],[1340,0,416,420],[4,431,434,456],[450,460,431,406],[888,448,435,416],[1333,434,437,453]][j]
let W=Math.round(w*h/d)
drawHD(scaled(tides,a,b,w,d,W,h),Math.round(x-W/2),Math.round(y-h))}
function coastDraw(x,y,id){
let j=eastArt[id],h=[111,115,91,161,260,131][j]
shadow(x,y,h*.59);g.save()
if(p.y<y&&Math.abs(p.x-x)<h*.51&&p.y>y-h)g.globalAlpha=.35
if(j<2){
g.translate(x,y)
g.scale(p.x<x&&Math.hypot(p.x-x,p.y-y)<164?-1:1,1+.012*S(t*2.7+j))
g.transform(1,0,.012*S(t*1.7+x),1,0,0);coastSprite(j,0,0,h)}
else coastSprite(j,x,y,h);g.restore()
if(j===0)glow(x+23,y-60,72)
if(j===5||j===4&&q.tide.step>=6)light(x,y-h*.51,92,'#35e3cf5a')
if(j===2&&q.tide.fires>bowls.indexOf(id)){flame(x,y-h+10,100);light(x,y-h,74,'#ff93468c')}
if(id===eastTarget()||id==='vesta'&&!q.tide.step){let Y=y-h-20+S(t*3)*4;gem(x,Y,11,ink);gem(x,Y,8,gold);gem(x,Y,4,'#604421')}}
function eastForest(){
let keep=seed;seed=522
for(let i=0;i<195;i++){
let x=6030+rand()*2310,y=125+rand()*1540
if(roadDistance(x,y)<105||coastSites.some(([,a,b])=>Math.hypot(x-a,y-b)<165)||crags.some(([a,b])=>Math.hypot(x-a,y-b)<130)||grove.some(([a,b])=>Math.hypot(x-a,y-b)<91))continue
grove.push([x,y,i%3?14:12,120+Math.floor(rand()*80),i])}
seed=keep}
function tideSave(){
if(q.explored?.length===4320){let prior=q.explored;q.explored=Array(6048).fill(0)
for(let j=0;j<36;j++)for(let i=0;i<120;i++)q.explored[j*168+i]=prior[j*120+i]}
q.explored??=Array(6048).fill(0)
q.tide??={step:0,fires:0,ending:0}
eastPage=!!q.tide.track}
const tideNames=['Последний рейс','Имя под солью','Огни пролива','Немой звон']
let eastPage=false
function eastTarget(){let {step,fires}=q.tide
return ['vesta','wreck','vesta','boatman','drowned','boatman',bowls[fires],'hush','hush',''][step]}
function tideGoal(){let {step,fires,ending}=q.tide
return ['Найди Весту восточнее маяка','Обыщи остов «Ласточки» на севере','Верни судовой журнал Весте','Покажи Яру список команды','Прочти Книгу утонувших на юге','Назови Яру забытое имя','Зажги чаши по порядку  '+fires+' / 3','Победи Хранителя у Немого звона','Реши судьбу колокола у арки',ending===1?'Команда обрела покой':'Яр снова ведёт суда домой'][step]}
function tideJournal(){
let a=q.tide,n=a.step,chapter=[0,0,0,1,1,1,2,3,3,4][n]
label('Солёный предел',52,134,28,'#fff0cf','left')
label(n===9?'Финал   ·   '+tideGoal():'◆   '+tideGoal(),905,132,17,'#92e2da','right')
let hints=['От западных Врат плыви к маяку, затем иди на восток.','Северный берег, между маяком и Чашей ветра.','Веста ждёт на развилке у южного берега.','Лодочник живёт на перекрёстке в центре предела.','Каменную книгу ищи юго-восточнее Яра.','Лодочник ждёт на центральном перекрёстке.','Прилив → ветер → пепел. Следующая чаша отмечена золотом.','На северо-востоке ожил Salt Warden. Выходи из красного круга.','Подойди к арке и коснись колокола.',a.ending===1?'Дар покоя даёт +2 к здоровью.':'Дар проводника даёт +30 к мане.']
label(hints[n],53,171,17,'#e4ded0','left')
for(let i=0;i<4;i++){let y=193+i*68
box(51,y,858,60,i===chapter?'#213739':'#111e29ed');coastSprite([3,5,2,4][i],98,y+56,52)
label(tideNames[i],151,y+38,21,i===chapter?gold:'#dad2c5','left')
label([35,45,55,80][i]+' зол.   ·   60 опыта',635,y+36,16,gold)
label(i<chapter?'✓ Завершено':i===chapter?'◆ Сейчас':'Далее',884,y+36,16,i<chapter?'#8fdfb0':gold,'right')}
if(n<9)btn(53,472,278,34,a.track?'Вернуть метку сюжета':'Отслеживать на карте')
label(n===9?'Путь завершён':'В финале можно выбрать один из двух даров',905,495,15,'#c8d7dc','right')}
function tideUse(n,id){
let a=q.tide,k=a.step
let speak=msg=>say(n,msg)
let pay=(next,amount)=>{a.step=next;earn(amount,'Задание выполнено')}
if(id==='vesta'){
if(k===0){a.track=true;a.step=1;speak('«Ласточка» разбилась у северных скал. Каждый вечер я вижу её огни. Принеси судовой журнал с остова, пока море не смыло чернила.')}
else if(k===2){pay(3,35);speak('Семь чашек в каюте, шесть имён в журнале. Седьмую строку выскоблили ножом. Отнеси список Яру на перекрёсток. Он был на борту.')}
else {p.h=maxHealth();q.mana=manaCap();speak('У огня можно передохнуть. Я наполнила твою флягу. '+tideGoal()+'.')}}
if(id==='wreck'){if(k===1){a.step=2;speak('Под разбитым компасом лежит мокрый журнал. Между страниц зажат медный ключ. На бородке оттиснуто имя Весты.')}else speak(k?'Прибой вымыл из трюма последние щепки.':'На замке каюты вырезан знак маяка. Спроси Весту на юге.')}
if(id==='boatman'){
if(k===3){a.step=4;speak('Я вернулся один. За переправу Salt Warden взял моё имя. Теперь даже мать меня не узнаёт. В книге у южной воды остался оттиск печати. Прочти его.')}
else if(k===5){pay(6,45);speak('Яр… Я вспомнил! Чаши зажигают в порядке гибели корабля. Сначала прилив, затем ветер, последним — пепел. Тогда услышишь колокол.')}
else speak(k===9?'Веста узнала меня по голосу. Теперь на столе две чашки.':k<3?'Мой дом на юге. Мать всё ещё ждёт корабль.':tideGoal()+'.')}
if(id==='drowned'){if(k===4){a.step=5;speak('В соляном налёте проступают буквы. «Яр, сын Весты. Отдал имя за право вернуться». Вода смывает строку. Вернись к лодочнику.')}else speak(k<4?'Без медного ключа книга молчит.':'На пустой странице осталась только соль.')}
if(bowls.includes(id)){
if(k!==6)speak(k<6?'Холодная бронза. Яр знает, как разжечь чаши.':'Огонь больше не гаснет.')
else if(bowls.indexOf(id)<a.fires)speak('Эта чаша уже горит.')
else if(id!==bowls[a.fires])speak('Влажный фитиль не загорается. Сначала '+['прилив','ветер','пепел'][a.fires]+'.')
else if(++a.fires===3){pay(7,55);populate();speak('Три огня отражаются в море. Под аркой на северо-востоке скрежещут цепи. Salt Warden вышел на берег.')}
else speak(a.fires===1?'Над водой вспыхнул первый огонь. Ищи Чашу ветра на севере.':'Ветер подхватил искру. Последняя чаша на юго-востоке.')}
if(id==='hush'){
if(k===8){say(n,'В бронзе слышны голоса команды. Один удар отпустит их. Если сохранить эхо, оно будет вести корабли в тумане.',['Отпустить команду   ·   +200 здоровья','Оставить эхо   ·   +30 маны']);dialog.tide=true}
else speak(k===9?tideGoal()+'.':k===7?'Salt Warden держит язык колокола. Победи его у арки.':'На арке три пустых гнезда. Под ними выбиты волна, перо и уголь.')}
save()}
function tideFinish(choice){
if(q.tide.step!==8)return
Object.assign(q.tide,{step:9,ending:choice,track:false})
earn(80,'Немой звон завершён');p.h=maxHealth();q.mana=manaCap();save()
say('Солёный предел',choice===1?'Семь чаек поднялись над аркой. Веста поставила на подоконник две чашки. Твоё здоровье увеличено на 200.':'Голоса вплелись в прибой. Сквозь туман идёт первая лодка, а на носу стоит Яр. Твой запас маны вырос на 30.')}
function surge(e,d,r){
if(e.pool){
let z=e.pool;z.left-=d
if(z.left<=0&&!z.struck){
z.struck=true;sound(74,.28)
if(Math.hypot(p.x-z.x,p.y-z.y)<100&&p.inv<=0&&!dead){
p.hurt=.19;p.inv=1;takeDamage(2*(e.power??100))}}
if(z.left<-.36)e.pool=null
}else if(r<480&&q.elapsed>=(e.nextSurge||0)){
e.pool={x:p.x,y:p.y,left:1.55};e.nextSurge=q.elapsed+5.4}}
function surgeArt(){
for(let e of foes)if(e.warden&&e.pool){
let {x,y,left}=e.pool
g.save();let f=clamp(1-left/1.55,0,1)
if(left>0){dot(x,y,100,'#e6423228');dot(x,y,100*f,'#ff401e35')}
else{g.globalAlpha=clamp(1+left/.36,0,1);light(x,y,150,'#6cfaffd8')
for(let j=0;j<20;j++){let u=x+85*C(j*pi/10),v=y+85*S(j*pi/10)
poly('#a1f9fba1',u-7,v,u+7,v,u,v-43-24*S(j*513))}}
g.beginPath();g.arc(x,y,100,0,2*pi);g.strokeStyle=left>0?'#ff8b67':'#abfff9';g.lineWidth=2;g.stroke()
g.restore()}}

const steed=new Image(),rift=new Image(),dualist=new Image(),still=new Image()
steed.src='./steed-f53b29d932.png'
rift.src='./rift-ffc411ce47.png'
function loadArchived_dualist(){dualist.src='./dualist-df03a9f4bc.png'}
still.src='./still-98d4288f76.png'
function cutMatte(ctx,w,h){
if(!document.body)return
let data=ctx.getImageData(0,0,w,h),v=data.data
for(let i=0;i<v.length;i+=4){
let pale=Math.min(v[i],v[i+1],v[i+2]),a=clamp((228-pale)/65,0,1)
v[i+3]=255*a*clamp((v[i+3]-45)/108,0,1)}
ctx.putImageData(data,0,0)}
function grounded(a,dir,age,hurt){
let view=[2,1,0,1,2,3,4,3][dir],attack=a.cd>0,step=Math.floor(a.phase/2)
let row=attack?(age<.16||age>.28&&age<.41?2:3):a.walk?[0,4,1,4][step]:4
let X,Y,w,h,cx,H,base,src=dualist
if(row===4){
src=still;X=[25,411,813,1100,1427][view];Y=0
w=[345,320,191,294,339][view];h=395;cx=[204,581,914,1244,1596][view];H=128;base=390
}else{
X=[0,261,508,756,1007][view];Y=[0,315,621,956][row];w=[256,243,244,249,247][view];h=[305,300,320,293][row]
if(row===3){X=[0,250,493,750,987][view];w=[267,258,263,245,267][view]}
cx=[[140,397,620,876,1138],[137,398,620,878,1137],[140,389,628,873,1138],[115,366,593,834,1107]][row][view]
H=[126,124,136,119][row];base=h-6}
let bob=a.walk?Math.abs(S(a.phase*pi/2))*3:S(t*3)*1.5,slide=attack?S((age%.305)/.305*pi)*10:0
g.save();g.translate(Math.abs(C(a.view))*slide-(hurt?5:0),S(a.view)*slide-bob+(hurt?4:0))
shoulders(a,dir,row,scaled(src,X,Y,w,h,Math.round(w*H/h),H),Math.round((X-cx)*H/h),-Math.round(base*H/h))
g.restore()}
const AX=4200,AY=900,AR=540
let duel=null,reserveFoes=[],ringFloor
function inRing(x,y){return Math.hypot(x-AX,y-AY)<=AR}
function constrainRing(x,y){let f=Math.min(1,(AR-1)/Math.max(1,Math.hypot(x-AX,y-AY)));return [AX+(x-AX)*f,AY+(y-AY)*f]}
function gate(x,y){drawEntry('pier',x,y,target()==='pier')}
function gateTalk(){
if(!q.ep){say('Врата последней клятвы',q.end?'Поговори с Мартой в Вельграде, чтобы завершить историю и открыть Врата.':'Врата запечатаны. Заверши историю «Пепельный звон» и вернись к Марте.');return}
if(q.knightWon){travel(true,0,1520,580);toast('Акт II   ·   Белоград. Поговори с Ладой');return}
say('Headless Horseman','100 000 HP   ·   Удар с учётом брони — '+mitigated(800)+' HP. Выйти можно только после победы или смерти. Награда — Клинок клятвы (+400 к урону).',['Переступить порог','Остаться в долине']);dialog.gate=true}
function enterDuel(saved){
if(duel||!q.ep||q.knightWon)return
if(!saved)passage('horse')
stopAll();near=null;mode='play';keys={};shots=[];sparks=[];burst=pulse=null;motes=[];timer=0
reserveFoes=foes
duel=saved||{rider:true,x:AX+135,y:AY-35,h:100000,view:pi,angle:pi,walk:false,phase:0,w:0,hit:0,wait:.48,flash:0,charge:0,struck:false,round:0}
foes=duel.h?[duel]:[]
if(!saved){p.x=AX-150;p.y=AY+65;p.angle=p.view=0}
else {p.x=saved.px;p.y=saved.py}
q.duel=duel;arenaCamera();save()}
function arenaCamera(){
zoom=zoomGoal=.664
cam=panX=AX-480/zoom+clamp((p.x-AX)*.28,-120,120)
cy=panY=AY-260/zoom+clamp((p.y-AY)*.79,-415,415)}
function endDuel(win){if(win)passage('cross');
stopAll();duel=null;delete q.duel;foes=reserveFoes;reserveFoes=[];shots=[];motes=[];sparks=[];pulse=burst=null
resetMagic();zoom=zoomGoal=.83;tracking=q.follow??false;keys={};near=null;fogAt=-1
if(win){
p.x=580;p.y=1610;p.inv=2;q.knightWon=true
let prev=q.bag[17]
if(prev!=null&&!stash(prev))q.storedBlade=prev
q.bag[17]=5;q.qty[17]=1;centerCamera(true);save()
say('Клятва исполнена','Всадник рассыпался в пепел. Клинок клятвы экипирован и даёт +400 за удар клинком.'+(prev!=null?(q.storedBlade?' Предыдущий клинок зарезервирован до освобождения ячейки.':' Прежний клинок в рюкзаке.'):''))
sound(590,.8)}}
function riderDamage(e){
if(e.struck||p.inv>0||dead)return
fx('steel');e.struck=true;p.hurt=.19;p.inv=1;let lost=takeDamage(800);sound(72,.3);toast('−'+lost+' HP')
save()}
function duelTick(d){
let e=duel;near=null;arenaCamera()
if(e.stun>0&&e.h)return;if(!e.h){e.fall=(e.fall||0)+d;if(e.fall>1.18)endDuel(true);return}
let x=p.x-e.x,y=p.y-e.y,r=Math.hypot(x,y)
e.flash-=d;e.hit-=d;e.wait-=d;e.walk=false
if(e.charge>0){
let delta=Math.min(d*670,e.charge)
let X=e.x+C(e.angle)*delta,Y=e.y+S(e.angle)*delta
if(inRing(X,Y)){e.x=X;e.y=Y;e.charge-=delta;e.walk=true;e.phase+=delta/15}else e.charge=0
if(Math.hypot(p.x-e.x,p.y-e.y)<61)riderDamage(e)
if(!e.charge){e.wait=1.65;e.hit=.23}}
else if(e.w>0){
e.w-=d
if(e.w<=0){
sound(120,.18)
if(e.rush)e.charge=e.distance
else{e.hit=.28;e.wait=e.h<40000?1.15:1.65
if(r<=146&&x*C(e.angle)+y*S(e.angle)>=r*.18)riderDamage(e)}}}
else if(e.hit<=0){
e.angle=Math.atan2(y,x);turn(e,d)
if(e.wait<=0&&(r<112||r>205)){
e.rush=r>205;e.distance=Math.min(560,r+85);e.w=e.rush?1.32:1.02;e.struck=false;e.round++;sound(185,.16)}
else if(r>78){
let dist=Math.min(r-78,(e.h<40000?191:156)*d)
e.x+=x/r*dist;e.y+=y/r*dist;e.walk=true;e.phase+=dist/15}}
if((sw+=d)>1){sw=0;save()}}
function drawSteed(e){
let dir=bearing(e),rear=dir===5||dir===7,row=[2,1,0,3,2,3,3,3][dir]
let j=e.w>0||!e.h?3:e.hit>0?0:e.walk?[1,2,0,2][Math.floor(e.phase)%4]:0
let x=[0,314,629,945][j],y=row*314,w=[313,314,315,308][j],h=311
if(row===2&&j===1)w=325
if(row===2&&j===2){x=644;w=296}
if(rear){x=j*443;y=397;w=443;h=488}
let H=197,W=Math.round(w*H/h),flip=[3,4,5].includes(dir)?-1:1
let bob=e.walk?Math.abs(S(e.phase*pi/2))*8:S(t*3)*2
g.save();g.translate(e.x,e.y);g.scale(flip,1)
if(e.h)shadow(0,0,90)

if(e.flash>0)g.filter='brightness(1.7)'
drawHD(scaled(rear?still:steed,x,y,w,h,W,H),-W/2,-H+6-bob)
g.filter='none'
let fx=(rear?10:row===2?9:0),fy=-160-bob
light(fx,fy,43,'#38ffdf91')
for(let i=0;i<12;i++){let u=(i*.618+t*1.25)%1;dot(fx+S(i*4+t*6)*10-u*10,fy-u*37,2.4*(1-u),'#85ffec')}
g.restore()
if(e.hit>0){g.beginPath();g.arc(e.x,e.y-49,118,e.angle-1.36,e.angle+1.36);g.lineWidth=e.hit*25;g.strokeStyle='#87fff6';g.stroke()}}

function arenaWorld(){
let e=duel;box(0,0,960,540,'#030911')
g.save();impactCamera();g.scale(zoom,zoom);g.translate(-cam,-cy);arenaFloor()
if(e.w>0){
g.save();g.translate(e.x,e.y);g.rotate(e.angle);g.fillStyle='#ff303952';g.strokeStyle='#ff8764';g.lineWidth=3
g.beginPath()
if(e.rush)g.rect(0,-61,e.distance,122)
else{g.moveTo(0,0);g.arc(0,0,146,-1.39,1.39);g.closePath()}
g.fill();g.stroke();g.restore()}
markerPing();targetRing();warAura()
if(p.y<e.y)actor(p,false)
if(e.h)drawSteed(e);else steedFall(e)
if(p.y>=e.y)actor(p,false)
for(let b of sparks)dot(b.x,b.y,2,'#ffb872')
g.restore()
if(mode==='play'){hud()
box(180,7,600,56,'#060b15ed');rim(180,7,600,56)
label('HEADLESS HORSEMAN',480,29,18,'#ffdfaf')
bar(200,36,560,20,e.h/100000,'#9b2135',e.h+' / 100000')
if(e.w>0)label(e.rush?'Рывок   ·   Уйди с линии':'Замах   ·   Уйди из сектора',480,84,17,'#ffc397')
if(!e.h&&e.fall>.83)label('Клятва исполнена',480,180,27,gold)}}

goods[5]=['Клинок клятвы',0,'+400 за удар клинком.'];rarity[5]='Легендарное';rarityInk[5]='#ffc354'
const stock={forge:[1,2,9,10],inn:[0,15,16],market:[3,11,12,13,14]}
const gearSlot={1:16,2:17,3:18,5:17,9:16,10:17,11:19,12:20,13:18,14:19}
const supplies={0:[300,0],15:[0,45],16:[160,20]}
function stockList(){return stock[room?.id]||stock.market}
function addItem(i,name,cost,desc,tier){
goods[i]=[name,cost,desc];rarity[i]=['Обычное','Редкое','Эпическое'][tier];rarityInk[i]=['#ddd1b8','#75d0ff','#de9aff'][tier]}
addItem(9,'Латы бастиона',180,'+300 HP и +4 брони.',2)
addItem(10,'Клык заката',165,'+220 за удар клинком.',2)
addItem(11,'Сапоги гонца',55,'+30 к скорости передвижения.',1)
addItem(12,'Сердце рябины',135,'+400 к максимальному здоровью.',2)
addItem(13,'Печать утёса',95,'+2 брони. Складывается с доспехами.',1)
addItem(14,'Шаг бури',150,'+53 к скорости передвижения.',2)
addItem(15,'Фласка маны',16,'Восстанавливает 45 маны.',0)
addItem(16,'Пирог с дичью',12,'Восстанавливает 160 HP и 20 маны.',0)
const palettes=[
['#ff2712','#ffbc80','#580d26','Красный'],
['#1273ff','#9beaff','#071f61','Синий'],
['#09f879','#aeffd7','#044833','Зелёный'],
['#ffffff','#ffffff','#8496b3','Белый'],
['#03020a','#c4c6de','#010009','Чёрный']]
function tier(){return clamp(Math.floor(((q?.lvl||1)-1)/10),0,4)}
function auraColor(shade=0,alpha=''){return palettes[tier()][shade]+alpha}
function blendFire(){return tier()===4?'source-over':'lighter'}
let tinted=new WeakMap()
function colored(b){
let grade=tier()
if(!grade||!document.body)return b
let old=tinted.get(b)
if(old?.grade===grade)return old
let out=document.createElement('canvas'),w=out.width=b.width,h=out.height=b.height
out.grade=grade;out.logicalW=b.logicalW;out.logicalH=b.logicalH
let ctx=out.getContext('2d');ctx.drawImage(b,0,0)
let data=ctx.getImageData(0,0,w,h),v=data.data
for(let j=0;j<v.length;j+=4){
if(!v[j+3])continue
let r=v[j],a=v[j+1],c=v[j+2],base=Math.min(a,c),heat=r-base
if(r<=Math.max(a,c)||heat<4)continue
let white=grade===3
if(grade===4){
let edge=Math.max(0,(r-198)*2.5)
v[j]=base*.42+edge;v[j+1]=base*.46+edge;v[j+2]=base*.62+edge+heat*.055
}else{
v[j]=white?r:base
v[j+1]=grade===1?base+heat*.45:r
v[j+2]=grade===2?base+heat*.48:r}}
ctx.putImageData(data,0,0);tinted.set(b,out);return out}
function armor(){return wareBonus('armor')+Math.floor(q.lvl/10)+({1:2,9:4,18:6,19:8,17:10}[q.bag[16]]||0)+(q.ward>0?3+q.ranks[2]+wareBonus('guard'):0)+(q.bag[18]===13?2:0)}
function protection(){return Math.round(1000*armor()/(8+armor()))/10}
function mitigated(base){return Math.max(1,Math.round(base*8/(8+armor()))-wareBonus('block'))}
function drawAuraSprite(b,x,y){
if(tier()===4){
let sprite=colored(b)
if(!sprite.rim){
let rim=sprite.rim=document.createElement('canvas'),ratio=sprite.width/sprite.logicalW,pad=8*ratio
rim.width=sprite.width+2*pad;rim.height=sprite.height+2*pad
rim.logicalW=sprite.logicalW+16;rim.logicalH=sprite.logicalH+16
let ctx=rim.getContext('2d');ctx.shadowBlur=5*ratio;ctx.shadowColor='#bac5f591';ctx.drawImage(sprite,pad,pad)}
drawHD(sprite.rim,x-8,y-8)}
else drawHD(colored(b),x,y)}
function heroTitle(){
g.save();g.font='14px Herald, serif';g.fillStyle='#ffedcd';g.textAlign='center'
g.fillText('Sven',320,431,151)
for(let x of [241,399]){gem(x,426,5,'#dae9fa');gem(x,426,3.8,q.meta?'#ff2611':'#1091ff')}
g.restore()}
if(document.fonts){document.fonts.load('16px Valley');document.fonts.load('14px Herald')}


function takeDamage(base){if(dead)return 0;
let amount=mitigated(base)
p.h=Math.max(0,p.h-amount);q.rest=5;q.healPart=0
if(!p.h)down()
return amount}
function recoverHP(d){
let active=Math.max(0,d-q.rest)
q.rest=Math.max(0,q.rest-d)
if(p.h<=0||p.h>=maxHealth()){q.healPart=0;return}
q.healPart+=healRate()*active
let heal=Math.floor(q.healPart+1e-8)
q.healPart-=heal;p.h=Math.min(maxHealth(),p.h+heal)}
function tune(e,i){if(q.north){
e.level=Math.min(50,q.lvl+3);e.kind=i%5;e.cap=e.h=820+e.level*105+e.kind*90;e.power=155+14*e.level+e.kind*14;e.coins=48+e.level*7;return}

let offset=e.boss?0:[0,-1,0,1,0][i%5]
e.level=clamp((q.lvl||1)+offset,1,50)
let n=e.level-1
e.h=e.cap=e.warden?1200+160*n:e.boss?800+130*n:300+65*n
e.power=100+(e.boss?14:10)*n
e.coins=e.boss?36+8*n:18+4*n}
function shop(){shelf()}
// Articulated plate, cloth, and two-handed blade in local foot coordinates.
function plate(points,a,b,c='#080f21'){
let grad=g.createLinearGradient(-18,-16,16,14);grad.addColorStop(0,a);grad.addColorStop(.42,b);grad.addColorStop(1,c)
g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);g.closePath();g.strokeStyle='#050a16';g.lineWidth=1.6;g.stroke();g.fillStyle=grad;g.fill()}
function knightStyle(armorId=q.bag[16],weapon=q.bag[17],red=q.meta>0){
let rank=({1:1,9:2,18:3,19:4,17:5})[armorId]||0
return {rank,weapon,red,ice:red?'#ff3e1a':'#50eaff',trim:red?'#ffae79':['#e6f4ff','#eaffff','#9befff','#fff093','#d3c9ff','#a3e4ff'][rank],
steel:red?'#a11d26':['#6776a6','#9caec9','#36566f','#ab6729','#615084','#36446a'][rank],
cloth:red?'#cf1622':['#1255d5','#22479e','#115379','#1647a6','#412782','#292479'][rank]}}

function drawSven(a){
if(dead)return lastStand(1-dead/1.48)
mailSven(a)
}
function crest(i,x,y,w){g.drawImage(rune(i,!!q.meta),x,y,w,w)}
let hammer=null,shock=null,castPending=false
function resetMagic(){waves=[];cleaveFX=null;castTime=-10;hammer=shock=null;castPending=false;p.shout=0;q.meta=q.ward=0}
function smash(){
let pack=foes.filter(e=>e.h>0&&heroHit(e)).sort((a,b)=>distance([p.x,p.y],[a.x,a.y])-distance([p.x,p.y],[b.x,b.y]))
let main=pack.includes(order?.target)?order.target:pack[0];if(!main)return
for(let e of foes)if(e===main||e.h>0&&Math.hypot(e.x-main.x,e.y-main.y)<=185&&clearLine(p.x,p.y,e.x,e.y)&&forwardCone(e,main)){
hitMob(e,e===main?relicStrike(e):Math.round(damage()*(.2+.15*q.ranks[1]+wareBonus('cleave'))))
for(let j=0;j<12;j++)sparks.push({x:e.x,y:e.y-62,u:C(j*2.4)*156,v:S(j*2.4)*156,l:.29})}
foes=foes.filter(e=>e.h)
if(!p.stroke)cleaveFX={x:p.x,y:p.y,a:p.angle,time:t,red:!!q.meta}
if(p.stroke===2)p.impactAt=t
greatSound(true,main);save()}
function forwardCone(e,main){
let x=e.x-p.x,y=e.y-p.y,dx=main.x-p.x,dy=main.y-p.y,l=Math.hypot(dx,dy)
if(!l){dx=C(p.angle);dy=S(p.angle);l=1}
return x*dx+y*dy>=Math.hypot(x,y)*l*.26}
function warTick(d){
p.shout=Math.max(0,(p.shout||0)-d);q.cdR=Math.max(0,q.cdR-d);q.meta=Math.max(0,q.meta-d)
if(shock&&(shock.age+=d)>.56)shock=null
for(let e of foes)e.stun=Math.max(0,(e.stun||0)-d)
if(!hammer)return
if((hammer.delay-=d)>0)return
let b=hammer,e=b.target,dx=e.x-b.x,dy=e.y-b.y,r=Math.hypot(dx,dy)
if(r>780*d+10){b.x+=780*d*dx/r;b.y+=780*d*dy/r;return}
shock={x:e.x,y:e.y,age:0};hammer=null;fx('crash')
for(let a of foes)if(Math.hypot(a.x-e.x,a.y-e.y)<=154){
a.stun=(a.rider||a.hydra?.45:1)*(1.2+.4*q.ranks[0]+wareBonus('stun'));a.w=0;a.charge=0;a.wait=.6
hitMob(a,Math.round((220*q.ranks[0]+damage(false)*.7)*(1+wareBonus('hammer'))))}
foes=foes.filter(a=>a.h);save()}
function warAura(){battleLight()}
let castTime=-10,castIndex=-1,pressTimes=Array(10).fill(-10)
function easePose(u){return u*u*(3-2*u)}
function pressEffect(i,x,y,w,paint){
let u=clamp((t-pressTimes[i])/.34,0,1)
if(u===1){paint();return}
let k=1-.064*S(pi*Math.sqrt(u))
g.save();g.translate(x+w/2,y+w/2);g.scale(k,k);g.translate(-x-w/2,-y-w/2);paint();g.restore()
g.save();g.globalAlpha=(1-u)**2;g.strokeStyle=q.meta?'#ff8b38':'#ebbe81';g.lineWidth=2;g.strokeRect(x-u*7,y-u*7,w+14*u,w+14*u)
g.beginPath();g.rect(x,y,w,w);g.clip()
let sheen=g.createLinearGradient(x-20+u*100,y,x+u*100,y+12)
sheen.addColorStop(0,'transparent');sheen.addColorStop(.52,'#fff0cc');sheen.addColorStop(1,'transparent')
box(x,y,w,w,sheen);g.restore()}
function useWar(i,target){if(i===1)return;pressTimes[i]=t;
if(dead||room||cds()[i]>0)return

if(i===3&&!q.ranks[3]){toast('God’s Strength откроется на 10 уровне');return}
if(q.mana<fees[i]){voice(1);toast('Не хватает маны');return}
if(i===0){
if(safe(p.x,p.y)){toast('В городе оружие под запретом');return}
let e=target||(mouse[1]<414&&pickEnemy(...toWorld(...mouse)))||order?.target||order?.track
if(!e||!foes.includes(e)||Math.hypot(e.x-p.x,e.y-p.y)>530){castPending=true;toast('Молот  ·  ЛКМ по цели  ·  ПКМ отмена');return}
castPending=false;face(p,e.x-p.x,e.y-p.y);hammer={x:p.x,y:p.y,target:e,delay:.13,originX:p.x,originY:p.y,range:Math.max(1,Math.hypot(e.x-p.x,e.y-p.y))};q.cdB=cooldown(0);fx('throw');voice(2)}
if(i===2){p.h=Math.min(maxHealth(),p.h+Math.round(maxHealth()*wareBonus('restore')));q.ward=4+q.ranks[2]+wareBonus('cry');q.cdN=cooldown(2);fx('crash')}
if(i===3){q.meta=40;p.shout=.85;q.cdR=90;fx('roar');voice(3)}
castTime=t;castIndex=i;if(i>1){waves.push([p.x,p.y,t,i])}q.mana-=fees[i];save()}
let volumes=[.54,.8,.26],nextBeat=0,barStep=0,lastTrack='',lastLine=-3,noise
try{volumes=JSON.parse(localStorage.getItem('valleyMix'))||volumes}catch{}
const lines=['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ACAAIAD/+1DAwIAM1OMMDDzJSTyP3EGHmGEgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAg//tSwMMAAAABLAAAAAAAACWAAAAAACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAAA=','SUQzAwAAAAAea1RQRTEAAAAUAAAAMTAxc291bmRib2FyZHMuY29tAFRSQ0sAAAAFAAAAMS8xAFRJVDIAAAAUAAAAMTAxc291bmRib2FyZHMuY29tAFRYWFgAAAAbAAAAYXV0aG9yADEwMXNvdW5kYm9hcmRzLmNvbQBUUEUyAAAAFAAAADEwMXNvdW5kYm9hcmRzLmNvbQBUQUxCAAAAFAAAADEwMXNvdW5kYm9hcmRzLmNvbQBUWFhYAAAAHQAAAGdyb3VwaW5nADEwMXNvdW5kYm9hcmRzLmNvbQBUQ09NAAAAFAAAADEwMXNvdW5kYm9hcmRzLmNvbQBUWFhYAAAAGQAAAFVTTFQAMTAxc291bmRib2FyZHMuY29tAFRYWFgAAAAcAAAAY29tbWVudAAxMDFzb3VuZGJvYXJkcy5jb20AVENPTgAAABQAAAAxMDFzb3VuZGJvYXJkcy5jb20AVENPUAAAABQAAAAxMDFzb3VuZGJvYXJkcy5jb20AVFhYWAAAACAAAABkZXNjcmlwdGlvbgAxMDFzb3VuZGJvYXJkcy5jb20AVFhYWAAAAB0AAABzeW5vcHNpcwAxMDFzb3VuZGJvYXJkcy5jb20AVFhYWAAAABkAAABzaG93ADEwMXNvdW5kYm9hcmRzLmNvbQBUWFhYAAAAHwAAAGVwaXNvZGVfaWQAMTAxc291bmRib2FyZHMuY29tAFRYWFgAAAAcAAAAbmV0d29yawAxMDFzb3VuZGJvYXJkcy5jb20AVFhYWAAAABkAAAB5ZWFyADEwMXNvdW5kYm9hcmRzLmNvbQBUU1NFAAAADwAAAExhdmY1OC4xMi4xMDAAQVBJQwAADOIAAABpbWFnZS9wbmcAA0FsYnVtIGNvdmVyAIlQTkcNChoKAAAADUlIRFIAAAEsAAABLAgDAAAATqN+RwAAAIFQTFRF1uj10ePzKCwtKCsuxtjoSE5SlaGqMzc5scHOLkdpkp6pZ3F37monUlpfp7XCh5OdvMzalKm/CAsP45d0fYiQPUNGnau2TWSDcnyEXWVrssbZOFFybIOdU1xlfoiRq7rFxNbl1szN7HI03Lany9zptcXQLjQ6wNDeFRkd4Z+A1dTaGRXGBgAADARJREFUeNrs3cuunSAUBuCNGwqRcBmA0Xmbvv8bthxB5Oa2nbX+f5oe40k7+KLA8rJ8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2ZV/L3nMXjR7X2PR5t7GzZN0aFNT//tSwJWACfDVGEykZcFKnST08ZiYn5Ly8IYWVyc/DmLSVWXWaVttleOf8xYGIOSpQ7HMeaAAABRRmJu1ADnLYFmXdwnrrKQnPaqLI/YRBdzUhxS/jfkp9Ddg+Rnx9icKrGFm54/zn/6ymft89Uk5Fa28W+TMpMxdQVuGa5iHLP5rppm9Og2+3X8fuYGAIsYIbhn0MovkShIQGhXr+Z2OEUUcGnsSVBshIaMPji0Wy627ThJ8gdWOUXpy9qy6yPLJMz07JYp52WWhtluizJU9eIj/+1LAogAKdPEfTA0FyU+dJHTBGIhqTs759vnPTGzDRxMQ8e0JKXiF1M6jUX6AAG+AXIZzGcStQmqaQ6GwGiQCjYsiUsGtGi1UbBEjBLsckJJJPLEqrTiRIls/Xokl6vAZI6q2Z7AyPJB06CxUNA0IgVgrICLXxL2ldZZ6MOpEskF6MofZYCvLCQofJMh3FGWw40AjjpOZEikgEssDxoURFCgMxNDcr/zTs7FllXmzUs1xuUacWWUDhoGRQW/ULkTILCwqGTISF2f80FRUWJGgAP/7UsCsAArI7x2nhMQJeB2hxYSYuQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAg//tSwK+ACkyVDqw8woE8kFfA9hnAACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACD/+1LAvIAAAAEsAAAAAAAAJYAAAAAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAAA==']
function voice(i){
if(!ac||!volumes[1]||i===1&&t-lastLine<2)return
lastLine=t;let a=new Audio('data:audio/mpeg;base64,'+lines[i]);a.volume=volumes[1];a.play().catch(()=>{})}
function note(freq,end,len,gain,type='sine',delay=0){
if(!ac||!gain)return
let o,v=ac.createGain(),now=ac.currentTime+delay
if(type==='noise'){
if(!noise){noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);let b=noise.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1}
o=ac.createBufferSource();o.buffer=noise;let filter=ac.createBiquadFilter();filter.type='bandpass';filter.frequency.setValueAtTime(freq,now);filter.frequency.exponentialRampToValueAtTime(end,now+len);o.connect(filter).connect(v)}
else{o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(end,now+len);o.connect(v)}
v.gain.setValueAtTime(.0001,now);v.gain.linearRampToValueAtTime(gain,now+.012);v.gain.exponentialRampToValueAtTime(.0001,now+len)
v.connect(ac.destination);o.start(now);o.stop(now+len)}
function fx(k){
if(!ac)return
let v=volumes[0]
if(k==='roar'){for(let i of [68,72,132])note(i,43,.98,v*.15,'sawtooth');note(580,170,.96,v,'noise')}
else if(k==='steel'||k==='crash'){note(138,36,.48,v*.65);note(3500,200,.33,v,'noise');for(let f of [743,1329,2077])note(f,f*.97,.5,v*.105,'triangle')}
else if(k==='swing'||k==='throw'){note(1700,126,.38,v*.72,'noise');note(k==='throw'?660:172,61,.38,v*.21,'triangle')}
else{note(k==='death'?340:220,44,k==='death'?.58:.19,v*.23,'triangle');note(780,98,.37,v*.42,'noise')}}

const northSites=[
['Врата долины',490,900,'return'],['Лада · фонарщица',1520,515,'lada'],['Мирон · часовщик',1900,770,'miron'],
['Княгиня Вера',2300,490,'vera'],['Северные ряды',2040,230,'market'],['Тихон · скупщик',1210,815,'buyer'],
['Эльза · лекарь',1510,1070,'elsa'],['Ян · вестовой',2170,1070,'jan'],['Горн',1770,930,'fire'],
['Галерея стужи · 20 этажей',3000,710,'deep'],['Перевёрнутые сани',3630,360,'sled'],['Рубеж дозора',4250,750,'watch'],
['Рута · разведчица',4630,1230,'ruta'],['Ледяная обсерватория',5550,310,'scope'],['Затонувшая шахта',5850,1480,'mine'],
['Дом писем',6630,850,'letter'],['Полярный огонь',7810,390,'northLight'],['Южный огонь',7400,1500,'southLight'],
['Могила звонаря',4900,510,'grave'],['Заря · певчая',1260,420,'zara'],['Илья · страж',2530,840,'ilya'],
['Гавань',3340,1480,'port'],['Приют путников',6350,330,'camp'],['Зимний сад',950,1150,'garden']]
const saga=[
['lada','Город без утра','Каждую ночь часы бьют тринадцать. После последнего удара загорается один пустой дом. Вчера в нём я увидела маму. Она умерла семь зим назад. Отнеси Мирону эту стрелку.'],
['miron','Пощербленная стрелка','Часы стоят с похорон звонаря. Я сам вынул пружину. За восточной заставой разбились сани с его инструментами. Поищи там заводной ключ.'],
['sled','Следы в снегу','На дне саней остался тёплый ключ. Следы босых ног ведут к дозору. В сугробе кто-то выложил из косточек слово «домой».'],
['watch','Ночная смена','В журнале три подписи за эту ночь. Все трое давно погибли в шахте. Последняя запись Руты гласит «Иду к южному берегу».'],
['ruta','Отпечатки','Я видела брата. Он прошёл сквозь меня и даже не обернулся. За ним шли звери с осколками льда в груди. Добудь три осколка с северных тварей.'],
['ruta','Три осколка','В каждом осколке застыл один и тот же миг взрыва. Отнеси их в обсерваторию. Через старую линзу различишь лица.'],
['scope','Глаз зимы','В синем свете проступает лицо княгини. Она дёргает шнур тревожного колокола. Под рамой нацарапаны координаты шахты у южного берега.'],
['mine','Тонкая стена','За льдом стучат трижды. В нише лежит письмо с печатью дворца. Адресат — Ян, мальчик, которому в ту зиму было шесть.'],
['jan','Невручённое письмо','Это почерк отца. «Мы живы. Не открывайте нижнюю дверь». Он отправил ещё двенадцать писем! Их должны были сдать в Дом писем на востоке.'],
['letter','Тринадцать конвертов','Все конверты вскрыты одним ножом. На сургуче след герба. Вместо последнего письма — приказ княгини замуровать штольню.'],
['vera','Цена приказа','Под городом проснулся пёс трёх стихий. Я отрезала шахту, чтобы спасти город. Звонарь обещал провести людей через лёд. На его могиле хранится вторая половина ключа.'],
['grave','Вторая половина','Ключ поворачивается в надгробии. Внутри — нотная тетрадь. На полях записано «Когда два огня заговорят, пойте о тех, кто не вернулся». Покажи ноты Заре.'],
['zara','Песня переправы','Эту колыбельную пела моя бабушка. В конце пропущены две ноты. Зажги сначала полярный огонь, затем южный. Слушай, как звенит лёд.'],
['northLight','Первый голос','Северный огонь поёт высоким детским голосом. Его эхо уходит за реку, к южной чаше.'],
['southLight','Второй голос','Огонь отвечает хриплым басом. В снегу показались двенадцать теней и один человек. Он пошёл к гавани.'],
['port','Последний лодочник','На причале тебя ждёт звонарь. «Я могу вывести их только по одному. Но часы возвращают нас в начало ночи. Пусть Мирон пустит их вперёд».'],
['miron','Ход времени','Пружина цела. Не хватает тёплой смолы. У Эльзы остались семена огненной рябины. Спроси, где их посадили.'],
['elsa','Красные семена','На западе, в Зимнем саду. Собери одну ягоду. Остальные оставь птицам, иначе завтра здесь станет совсем тихо.'],
['garden','Живой уголь','Под ногами тает наст. Одна ягода раскололась на ладони и стала каплей золотой смолы. Теперь можно запустить часы.'],
['miron','Первый рассвет','Стрелки пошли. За воротами уже стоят шахтёры, но страж боится их впустить. Скорее к Илье.'],
['ilya','Лица из прошлого','Они помнят наши имена. Даже старик, который научил меня держать щит. Отнеси княгине список. Ей придётся рассказать городу правду.'],
['vera','Площадь свидетелей','Я прочла приказ вслух. Ян первым подошёл к отцу. Лада всё ещё ждёт у фонарей. Отнеси ей ключ от нижней двери.'],
['lada','Огонь в окне','Мама вернулась. На стекле больше нет инея. Но глубоко внизу всё ещё рычит Cerberus. Галерея стужи открыта. Найди её к востоку от города.']]
let southern,zoneKey='',vendorOverride='',sellIndex=-1
const extraSpawns=[[380,550],[3000,530],[3950,520],[5410,840],[7030,1290],[800,1540],[4790,260],[6470,1450],[3330,1330],[7750,420],[430,1080],[2800,1060],[5100,1460],[6780,750],[8020,1360],[680,220],[3180,280],[4210,1040],[6010,880],[7370,660]]
const northRoads=[[[490,900],[1260,420],[1520,515],[2040,230],[2300,490],[2690,703],[3000,710],[3630,360],[4250,750],[4900,510],[5550,310],[6350,330],[7810,390]],[[950,1150],[1210,815],[1770,930],[2170,1070],[2530,840],[2690,703],[3000,710],[3340,1480],[4630,1230],[5850,1480],[6630,850],[7400,1500],[7810,390]],[[4250,750],[4630,1230]],[[5550,310],[5850,1480]],[[6350,330],[6630,850]],[[1520,515],[1900,770],[2300,490]]]
function bend(rs){
return rs.map((road,i)=>road.flatMap(([x,y],j)=>{
if(!j)return [[x,y]]
let [a,b]=road[j-1],len=Math.hypot(x-a,y-b),n=Math.ceil(len/65)
return Array.from({length:n},(_,k)=>{let u=(k+1)/n,w=S(u*pi)*Math.min(56,len*.1)*S(7*u+i*3+j)
return [a+(x-a)*u+(b-y)*w/len,b+(y-b)*u+(x-a)*w/len]})}))}
function replaceAllSites(dest,arr){dest.splice(0,dest.length,...arr)}
function configureZone(){
let key=q.depth?'vault':q.north?'north':'valley'
if(!southern){
places.push(['Тихон · скупщик',1480,1180,'buyer'],['Склеп · 3 этажа',3770,830,'hollow'],['Нора · 3 этажа',690,1360,'burrow'])
homes[7]=[1890,1470];homes.push(...extraSpawns);roads.push([[1480,1180],[1950,1130],[1950,1470]])
southern=[places,homes,roads,blocks,extraDoors,yards,crags].map(a=>a.slice())}
if(key===zoneKey){
if(key==='vault')places[1][0]=q.depth===(q.north?20:3)?'Завершить забег':'Спуск на этаж '+(q.depth+1)
return}
scenerySet=null;zoneKey=key
let sets=southern.map(a=>a.slice())
if(key==='north'){
let buildings=[[950,210],[1340,220],[1700,220],[1100,660],[2520,255],[2400,1190],[2100,1240],[2040,230]]
let spawn=Array.from({length:44},(_,i)=>[3170+i*653%4960,180+i*389%1450])
sets=[northSites,spawn,northRoads,buildings,buildings.slice(1,6).map(([x,y],j)=>{let id=['inn','forge','archive','healer','guild'][j];return [rooms[id][0],x,y,id]}),[],[]]}
if(key==='vault')sets=[[['Выйти',824,920,'escapeCave'],[q.depth===(q.north?20:3)?'Завершить забег':'Спуск',2496,920,'nextFloor']],[],[],[],[],[],[]]
sets[2]=bend(sets[2])
;[places,homes,roads,blocks,extraDoors,yards,crags].forEach((a,i)=>replaceAllSites(a,sets[i]))
built=false;field.fill(0);grove=ground=terrain=plazaHD=miniStatic=fogCanvas=null;fogAt=-1;hot=-1}
function travel(north,depth=0,x=1660,y=520){
if(north&&!q.knightWon||depth&&north&&q.story<saga.length)return
stopAll()
passage(depth?'descend':q.depth?'rise':'cross');let descending=depth>0&&q.depth>0&&north===!!q.north&&depth===q.depth+1
if(descending){castTime=-10;cleaveFX=null;waves=[];hammer=shock=null;castPending=false;p.shout=0}else resetMagic()
keys={};mode='play';near=room=null
let mapId=()=>q.depth?'vault':q.north?'north':'valley'
q.regions??={};q.regions[mapId()]={fog:q.explored,drops:q.drops}
q.north=north;q.depth=depth
let map=q.regions[mapId()]
q.explored=map?.fog||Array(6048).fill(0);q.drops=depth?[]:map?.drops||[];delete q.regions[mapId()]
p.x=x;p.y=y;p.inv=2;foes=[];timeOfDay();shots=[];sparks=[];motes=[];configureZone();ensureForest();buildGrid()
if(!walkable(x,y))[p.x,p.y]=point(snap(x,y))
populate(true);if(depth){zoom=zoomGoal=.78;tracking=true}centerCamera(true);vaultCam();survey();save()}
function exitCave(){
let [x,y]=q.north?[3000,784]:q.cave==='burrow'?[690,1430]:[3770,900]
travel(!!q.north,0,x,y)}
function questUse(n,id){
if(id==='buyer'){say(n,'Скупаю припасы и снаряжение за половину лавочной цены. Реликвии оставь себе.',['Показать рюкзак','Отойти']);dialog.pawn=true;return true}
if(id==='return'){travel(false,0,580,1605);return true}
if(id==='escapeCave'){exitCave();return true}
if(id==='nextFloor'){
if(foes.some(e=>e.h)){toast('Сначала зачисти этаж');return true}
if(!q.north&&q.depth===3){
say('Тайник зачищен','Это последний этаж тайника. Подземелье на 20 этажей находится в Галерее стужи к востоку от Белограда. Оно откроется после сюжета II акта.',['Забрать 45 золота и выйти','Остаться'])
dialog.cacheDone=true;return true}
if(q.north&&q.depth===20)exitCave()
else travel(!!q.north,q.depth+1,1030,930)
return true}
if(['burrow','hollow','deep'].includes(id)){
if(id==='deep'&&(!q.north||q.story<saga.length)){say(n,'Печать держится. Заверши главу «Первый рассвет» и получи ключ у Лады.');return true}
q.cave=id;travel(id==='deep',1,1030,930)
toast(q.north?'Галерея стужи · 20 этажей':'Тайник · 3 этажа. Галерея стужи находится на севере во II акте.');return true}
if(!q.north||['market','fire','camp','inn','forge','archive','healer','guild'].includes(id))return false
let step=saga[q.story]
if(step&&step[0]===id){
if(q.story===5&&q.shards<3){say(n,'Собери три осколка с тварей за городом. Сейчас у тебя '+q.shards+' из 3.');return true}
say(n,step[2]);q.story++;earn(q.story===saga.length?250:32,'Глава завершена');save()}
else say(n,({lada:'Над городом горят фонари. Пока их свет виден издалека, никто не потеряется.',miron:'Часы считают не минуты, а удары сердца.',vera:'Во дворце холоднее, чем на улице.',jan:'Я храню письма, пока за ними не придут.',ilya:'За восточными воротами держись дороги.',elsa:'Лёд хорошо помнит всё, что под ним спит.',zara:'Эту мелодию здесь знают даже дети.',ruta:'К западу от берега есть тропа в город.'})[id]||'Холодный ветер заметает следы. '+storyHint())
return true}
function storyHint(){
if(q.depth)return foes.length?'Осталось врагов — '+foes.length:'Восточная арка открыта'
if(q.story===5&&q.shards<3)return 'Добудь осколки за городом   '+q.shards+' / 3'
return q.story>=saga.length?'Галерея стужи открыта':northSites.find(a=>a[3]===saga[q.story][0])[0]}
function winterLog(){
background();label('Акт II    ·    Первый рассвет',62,72,29,gold,'left');btn(795,38,116,36,'Esc   Назад')
let s=q.story
label('ГЛАВА   '+Math.min(s+1,saga.length)+' / '+saga.length,65,122,16,'#a2e8ff','left')
label(saga[s]?.[1]||'Рассвет над Белоградом',65,173,29,'white','left')
label('◆   '+storyHint(),65,216,20,gold,'left')
if(s){let words='',y=265;g.font='19px Valley'
for(let w of saga[s-1][2].split(' ')){if(g.measureText(words+w).width>735){label(words,65,y,19,'#ccdfee','left');words='';y+=27}words+=w+' '}label(words,65,y,19,'#ccdfee','left')}
label('Галерея стужи   ·   '+(s<saga.length?'Запечатана':q.cerberus?'Cerberus повержен':'Открыта')+'   ·   20 этажей',65,424,19,gold,'left')
label('На каждом новом заходе враги возвращаются. Выход на западе, спуск на востоке.',65,465,17,'#bdd6ec','left')}
function pawn(click=false){
if(!click){menuTop('Тихон   ·   Скупка');label('Выбери вещь в рюкзаке. За один раз продаётся одна штука.',64,119,17,gold,'left')}
for(let i=0;i<16;i++){
let x=100+i%4*83,y=171+Math.floor(i/4)*80
if(click&&hitBox(x-35,y-35,70,70))sellIndex=i
if(!click){itemCell(i,x,y,66);if(i===sellIndex)rim(x-36,y-36,72,72)}}
let id=q.bag[sellIndex],item=goods[id],value=item?.[1]/2
if(click){
if(hitBox(788,28,140,60)){closeUI();return}
if(value&&hitBox(500,315,305,52)){
q.money+=value;if(--q.qty[sellIndex]<=0)q.bag[sellIndex]=null
sound(635);save();sellIndex=-1}return}
if(item){icon(id,650,190,88);label(item[0],650,272,23)
if(value)btn(500,315,305,52,'Продать за '+value+' зол.')
else label('Реликвия не продаётся',650,341,18)}
else label('Цена — 50% от стоимости',650,273,20)
label('Сними экипированную вещь перед продажей.',650,408,16,'#c7e4f0')}

const beasts=['Иней · пёс','Ледяная слизь','Тролль','Орк','Минотавр','Cerberus']
function stockVault(){
let d=q.depth,last=d===20,kind=Math.floor((d-1)/4)
if(last){
for(let i=0;i<9;i++)essence(i)
renderCell(4,0,537,510,460)
for(let k=0;k<3;k++)renderCell(4,k*512,0,512,526)
renderCell(5,0,16,542,447);renderCell(5,1150,5,386,494)}
let n=last?1:3+Math.floor(d/5)
for(let i=0;i<n;i++){
let x=last?1940:1360+(i%3)*384+Math.random()*92,y=last?935:578+Math.floor(i/3)*454+Math.random()*144
let e={x,y,base:x,home:y,id:'floor'+i,phase:0,w:0,hit:0,flash:0,wait:1,vertical:0,f:-1,kind:last?5:kind,hydra:last,boss:last}
e.level=q.north?Math.min(50,q.lvl+d):q.lvl+d
e.h=e.cap=last?500000:Math.round((q.north?1050+q.lvl*80:260+60*q.lvl)*(1+d*.14))
e.coins=last?900:12+d*2;e.power=last?720:(q.north?126:70)+q.lvl*6+d*12;foes.push(e)}}
function beast(e){atlasBeast(e)}
const elements=['Пламя','Лёд','Ветер'],elColor=['#ff632d','#60c8ff','#7ffff0']
function breath(e,d){
if(!e.hydra)return
if(!e.wind){e.clock=(e.clock??3)-d
if(e.clock<=0){e.element=((e.element??-1)+1)%3;e.wind={x:p.x,y:p.y,left:1.55};e.clock=3.1}return}
let z=e.wind;z.left-=d
if(z.left<=0){
if(Math.hypot(p.x-z.x,p.y-z.y)<126&&p.inv<=0&&!dead){
takeDamage([850,360,450][e.element]);p.inv=.6
if(e.element===1)p.ice=2
if(e.element===2){stopAll();let a=Math.atan2(p.y-e.y,p.x-e.x),X=p.x+150*C(a),Y=p.y+150*S(a);if(clearLine(p.x,p.y,X,Y)){p.x=X;p.y=Y}}}
detonation={x:z.x,y:z.y,kind:e.element,at:t};fx('crash');e.wind=null}}

function spoils(e){
if(e.hydra){
if(!q.cerberus){
q.cerberus=true;let old=q.bag[16],cap=maxHealth()
if(old!=null&&!stash(old))q.pendingArmor=old
q.bag[16]=17;q.qty[16]=1;p.h=Math.round(p.h*maxHealth()/cap)
crownAt=t+1.68;crownMessage=()=>say('Cerberus','Три пасти смолкли. На камне осталась броня «Полярная корона». Она уже на тебе. Западные Врата ведут в Белоград.')}
earn(e.coins,'Cerberus повержен',220)}
else{if(q.north&&!q.depth&&q.story===5)q.shards=Math.min(3,q.shards+1)
if(!q.depth)q[e.id]=Date.now()+65000
earn(e.coins,beasts[e.kind],q.north?72:22)}
save()}

let nameField
function askName(){
if(!document.body||q.nick)return
mode='naming'
let input=document.createElement('input');nameField=input;input.maxLength=16;input.placeholder='Имя странника';input.autocomplete='off'
input.style='position:fixed;left:50%;top:52%;transform:translate(-50%,-50%);width:32%;min-width:170px;padding:10px;background:#101b29;color:#ffebbe;border:1px solid #bd9757;text-align:center;font:20px Valley'
document.body.appendChild(input);input.focus()
input.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')finishName()}}
function finishName(){
let v=nameField.value.trim()
if(!v){nameField.focus();return}
q.nick=v;nameField.remove();nameField=null;mode='play';keys={};save();say('Марта · звонарь','Добро пожаловать, '+v+'. Если заблудишься, открой карту. На площади у костра я расскажу тебе о колоколе.')}
function namePanel(){background();panel(206,123,548,280);label('Марта   ·   звонарь',480,180,22);label('Странник, как тебя зовут?',480,227,29,'white');btn(370,337,220,41,'Продолжить   ·   Enter')}
function extraArt(id,x,y){
let goalMark=id===target()
let index=locals.indexOf(id)
if(index>=0){
resident(index,x,y)
if(!index){icon(4,x,y-135,32);label('Скупщик',x,y-157,16)}
}else if(['return','deep','escapeCave','nextFloor','hollow','burrow'].includes(id)){
drawEntry(id,x,y,goalMark);return true}
else if(['sled','watch','scope','mine','letter','northLight','southLight','grave','port','garden'].includes(id)){
if(id==='sled'||id==='port')coastSprite(3,x,y,145)
else if(id==='scope'||id==='letter')towerArt(id,x,y,320)
else if(id==='mine'||id==='garden')art(11,x,y,175)
else if(id==='grave')art(13,x,y,127)
else {coastSprite(2,x,y,124);light(x,y-83,70,'#5bdeffab')}}
else return false
if(goalMark){gem(x,y-188,11,ink);gem(x,y-188,7,gold)}
return true}
function roadsAndSnow(){stonePaths()}
function northTrees(){
grove=[];seed=517
for(let i=0;i<1100;i++){
let x=rand()*8320+40,y=100+rand()*1610
if(nearFort(x,y)||safe(x,y)||roadDistance(x,y)<113||places.some(a=>Math.hypot(x-a[1],y-a[2])<180)||grove.some(a=>Math.hypot(x-a[0],(y-a[1])*.74)<136))continue
grove.push([x,y,12,140+~~(rand()*78),i])}}


function mapPlaces(){return [...places,...extraDoors]}
function mapLoc(i){return [52+Math.floor(i/10)*219,329+i%10*21]}
function volumeUI(click){
;['Эффекты','Реплики'].forEach((n,i)=>{
let x=116+i*158
if(click){if(hitBox(x,474,138,26)){volumes[i]=clamp(Math.round((mouse[0]-x)/13.5)/10,0,1);try{localStorage.setItem('valleyMix',JSON.stringify(volumes))}catch{}}}
else{label(n+' '+Math.round(volumes[i]*100)+'%',x,467,15,gold,'left');bar(x,478,135,10,volumes[i],'#5288af');gem(x+135*volumes[i],483,6,gold)}})}
function setKit(){if(!q.depth)q.depth=0;
q.story??=0;q.shards??=0
if(!q.sven){
q.sven=true;q.ranks=[1,1,1,0];q.points=Math.min(9,q.lvl-1);q.meta=q.cdB=q.cdN=q.cdR=q.ward=0}
q.ranks[3]=Math.min(4,Math.floor(q.lvl/10))
castPending=false;hammer=shock=null;p.shout=0
if(!q.knightWon)q.north=false
if(q.north&&q.story<saga.length)q.depth=0
configureZone()}
function bulkStock(){
if(q.depth){if(!foes.length)stockVault();return}
}
Object.assign(gearSlot,{17:16,18:16,19:16})
addItem(17,'Полярная корона',0,'+1100 HP, +10 брони. Доспех Cerberus.',2)
rarity[17]='Легендарное';rarityInk[17]='#ffbe50'
addItem(18,'Солнечный бастион',410,'+500 HP и +6 брони.',2)
addItem(19,'Сумеречный дозор',610,'+750 HP и +8 брони.',2)
stock.forge.push(18,19)
Object.assign(faces,{lada:0,vera:2,miron:4,jan:3,elsa:2,ilya:4,zara:0,ruta:8,buyer:6})

const armSheets=Array.from({length:32},()=>new Image())
const shell0=armSheets[0];shell0.src='./shell0-946122ddd9.png'
const shell1=armSheets[1];shell1.src='./shell1-b393ae36fe.png'
const shell2=armSheets[2];shell2.src='./shell2-7da59e2094.png'
const shell3=armSheets[3];shell3.src='./shell3-840717a374.png'
const shell4=armSheets[4];shell4.src='./shell4-9db214fe78.png'
const shell5=armSheets[5];shell5.src='./shell5-bfd5df21c6.png'
const shell6=armSheets[6];shell6.src='./shell6-329534c73e.png'
const shell7=armSheets[7];shell7.src='./shell7-513d47e75a.png'
const shell8=armSheets[8];shell8.src='./shell8-17149ff656.png'
const shell9=armSheets[9];shell9.src='./shell9-c730fd50cc.png'
const shell10=armSheets[10];shell10.src='./shell10-d15e2d3e38.png'
const shell11=armSheets[11];shell11.src='./shell11-d4390dd4c3.png'
const shell12=armSheets[12];shell12.src='./shell12-38260c2320.png'
const shell13=armSheets[13];shell13.src='./shell13-8d16e484cb.png'
const shell14=armSheets[14];shell14.src='./shell14-428604694e.png'
const shell15=armSheets[15];shell15.src='./shell15-35354f768c.png'
const shell16=armSheets[16];shell16.src='./shell16-33507dd1e2.png'
const shell17=armSheets[17];shell17.src='./shell17-ecb62f7290.png'
const shell18=armSheets[18];shell18.src='./shell18-0ab06d1774.png'
const shell19=armSheets[19];shell19.src='./shell19-37c5a2d6b1.png'
const shell20=armSheets[20];shell20.src='./shell20-f5f9ad7f34.png'
const shell21=armSheets[21];shell21.src='./shell21-1c8d825f5c.png'
const shell22=armSheets[22];shell22.src='./shell22-856ae07d3e.png'
const shell23=armSheets[23];shell23.src='./shell23-5375cd20c7.png'
const shell24=armSheets[24];shell24.src='./shell24-489fe271c1.png'
const shell25=armSheets[25];shell25.src='./shell25-ae3b5892f7.png'
const shell26=armSheets[26];shell26.src='./shell26-c35ab50876.png'
const shell27=armSheets[27];shell27.src='./shell27-a5a030021b.png'
const shell28=armSheets[28];shell28.src='./shell28-45ddfd80a0.png'
const shell29=armSheets[29];shell29.src='./shell29-d10fb4fe01.png'
const shell30=armSheets[30];shell30.src='./shell30-07d91744e0.png'
const shell31=armSheets[31];shell31.src='./shell31-e46ba1d250.png'
const poseCache=new Map()
function renderCell(id,x,y,w,h,red=false){
let key=[id,x,y,w,h,+red].join(',')
if(poseCache.has(key))return poseCache.get(key)
let b=document.createElement('canvas'),s=Math.min(1,420/Math.max(w,h))
b.width=Math.round(w*s);b.height=Math.round(h*s)
let ctx=b.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(armSheets[id],x,y,w,h,0,0,b.width,b.height)
if(document.body){
let data=ctx.getImageData(0,0,b.width,b.height),v=data.data
for(let j=0;j<v.length;j+=4){
let r=v[j],a=v[j+1],c=v[j+2],z=.24*r+.41*a+.35*c
if(!v[j+3])continue
if(id===5){
let white=Math.min(r,a,c)
v[j+3]=255*clamp((v[j+3]-130)/84,0,1)*clamp((248-white)/37,0,1)}
else if(id!==6)v[j+3]=255*clamp((v[j+3]-31)/195,0,1)
if(red){
let glow=Math.max(0,c-r)
v[j]=z*1.27+glow*.98
v[j+1]=z*.17+Math.max(0,z-149)*1.15
v[j+2]=z*.16+Math.max(0,z-185)*1.22}}
ctx.putImageData(data,0,0)}
poseCache.set(key,b);return b}
function bladeArt(st,h=142){
let i=({2:1,10:2,5:3})[st.weapon]||0,[l,r,pivot]=[[32,291,171],[297,608,460],[630,923,778],[926,1245,1087]][i]
let blade=renderCell(7,l,0,r-l,1220,st.red),s=h/1220
if(st.red||i===3){for(let j=1;j<=6;j++)light(0,-j*14,24,st.ice+'42')}
g.save();if(st.weapon===2)g.scale(-1,1);g.drawImage(blade,(l-pivot)*s,-995*s,(r-l)*s,h);g.restore()
if(st.red||i===3)for(let j=0;j<13;j++){let v=(t*1.75+j*.618)%1;g.globalAlpha=1-v;dot(16*S(j*34+t*3),-17-j*6-v*21,1,st.ice)}
g.globalAlpha=1}
function heroCell(pose,r,red){
let source=pose;if(pose>=8)pose=pose===8?1:0;let j=r%3,row=r>2?1:0
let edges=pose>1?[0,517,1001,1536]:[64,531,1008,1485]
let x=edges[j],y=row?504:0,w=edges[j+1]-x,h=row?520:504
let cx=[[305,761,1231],[294,768,1236],[285,771,1251],[286,766,1244]][pose][j]
let body=renderCell(source,x,y,w,h,red),base=pose===2?(row?487:475):row?503:496
let gripX=[[271,734,1185],[387,860,1326],[454,937,1415],[342,813,1280]][pose][j]+(row&&pose>=2?11:0)
let gripY=[row?260:255,215,163,208][pose]-(row&&pose>=2?12:0)
if(source===8){gripX=[415,868,1340][j];gripY=125;base=483}
if(source===9){gripX=[219,676,1138][j];gripY=185;base=486}
return {body,dx:x-cx,base,w,h,gx:gripX-cx,gy:gripY-base}}

function mailSven(a,portrait=false){
let st=knightStyle(),dir=portrait?1:bearing(a),rear=dir>=5,side=dir===0||dir===4
let step=portrait?0:S(a.phase*pi/4)*(a.motion??+!!a.walk),age=.61-a.cd,swing=!portrait&&a.cd>0,wind=swing?clamp(age/.22,0,1):0,cut=swing?clamp((age-.21)/.17,0,1):0,back=swing?clamp(a.cd/.23,0,1):0
let lift=(p.shout||0)/.85,attack=wind*back,lunge=S(pi*cut)*back
let pose=rear?(dir===6?1:8):side?3:0
let bodyMotion=footwork(portrait?{phase:0,motion:0}:a)
let turnBlend=portrait?0:(a.twist||0)*([3,4,5].includes(dir)?-1:1)
let cast=portrait?0:Math.sin(pi*clamp((t-castTime)/.51,0,1))
wind=easePose(wind);cut=easePose(cut);back=easePose(back)
attack=wind*back;lunge=S(pi*cut)*back
let swingPose=strokePose(a,portrait)
if(side)return sideKnight(a,st,swingPose,cast,lift)
if(!portrait&&a.hurt>0){let force=S(pi*a.hurt/.19);g.translate(-4*force,0);g.rotate(-.05*force)}
if(!portrait&&cast){g.translate(castIndex===0?cast*Math.abs(C(dir*pi/4))*9:0,-cast*4);g.rotate(cast*(castIndex===0?.12:-.085))}
let {gx,gy}=heroCell(pose,st.rank,st.red)
g.save()

if(a.hurt>0&&!portrait)g.translate(-6,4)
if(st.red||st.rank===5)light(0,-73,86,st.ice+'4d')
g.scale(dir===2?.96:1,1)
let {sway,bob,shoulder,carry,breath}=bodyMotion
g.translate((dir%2?10:1)*lunge+sway+turnBlend*1.6,bob+breath+S(dir*pi/4)*6*lunge-4*lift)
g.translate(0,-64)
g.rotate(.024*shoulder+.041*turnBlend)
g.translate(0,64)
g.translate(swingPose.step*(dir%2?.65:.22),swingPose.drop)
g.rotate((dir%2?.8:.52)*swingPose.lean-.08*lift)
function heldBlade(){
g.save();g.translate((pose===0||pose===9?-gx:pose===8?.88*gx:gx)*.285*(side&&!pose?.86:1),gy*.285)
let angle=(rear&&dir===6?.59:dir===2?.92:.84)+carry*.054-lift*.56+.07*turnBlend
angle+=swingPose.arc*(rear?(dir===6?-.89:-.75):1)
angle-=cast*.68
g.save();trailBlade(st,age,swing,angle,rear!==swingPose.reverse);g.rotate(angle);bladeArt(st,st.weapon===5?147:134);g.restore()
if(!rear)nativeGrip(st,gx,gy);g.restore()}
if(rear)heldBlade()
g.save()
if(!pose||pose===9)g.scale(-1,1)
if(side&&pose===0)g.scale(.86,1)
if(rear&&dir!==6)g.scale(.88,1)
if(portrait){
let part=heroCell(pose,st.rank,st.red)
g.drawImage(part.body,part.dx*.285,-part.base*.285,part.w*.285,part.h*.285)}
else marchPlate(a,pose,st,dir,attack,bodyMotion)
g.restore()
if(!portrait&&!rear)heldBlade()
if(st.rank>=4||st.red)for(let i=0;i<10;i++){let v=(t*.77+i*.618)%1;g.globalAlpha=1-v;dot(-24+S(t*4+i*23)*24-v*14,-95-v*47,1.3,st.ice)}
g.restore()}
function creatureFrame(id,x,y,w,h,W,H,step=0,cx=0,base=0){
let sprite=renderCell(id,x,y,w,h)
if(!step){g.drawImage(sprite,cx-W/2,base-H,W,H);return}
let k=.72
for(let s of [-1,1]){
g.save();g.translate(cx,base-H*(1-k));g.rotate(s*step*.11)
g.drawImage(sprite,s<0?0:sprite.width/2,sprite.height*(k-.03),sprite.width/2,sprite.height*(1.03-k),s<0?-W/2:0,-.03*H,W/2,H*(1.03-k)-Math.max(0,s*step)*H*.08);g.restore()}
g.drawImage(sprite,0,0,sprite.width,sprite.height*k,cx-W/2,base-H,W,H*k)}
function cerberus(e){
let u=(e.motion||0)*S((e.phase||0)*pi/4),hit=foeSwing(e)
g.save();g.translate(hit*20,-2.6*u*u+S(t*3)*1.3)
if(!e.wind&&e.vertical===-1)creatureFrame(5,1150,5,386,494,142,182,u)
else if(!e.wind&&e.vertical===0){
g.scale(1+hit*.09,1-hit*.1);creatureFrame(5,0,16,542,447,213,175,u)}
else {
creatureFrame(4,0,537,510,460,164,147,u)
for(let k of [0,2,1]){
let x=(k-1)*60,y=k===1?-150:-110
let active=e.wind&&e.element===k
g.save();g.translate(x+4*S(t*3+k),y+5*S(t*2.8+k*3)-(active?14:0)+hit*18)
g.rotate((k-1)*.24+.062*S(t*4+k))
let hue=elColor[k]
elementCrown(e,k,active)
let size=active?120:k===1?101:95
creatureFrame(4,k*512,0,512,526,size,size,0,0,size*.51)
headGlow(k,active);g.restore()}}
g.restore()}
function atlasBeast(e){if(e.hydra)cerberus(e);else livingFoe(e)}

function mapPins(){
let used=[],px=42+p.x*876/8400,py=76+p.y*.128
for(let [,x,y] of mapPlaces()){
let dx=42+x*876/8400,dy=76+y*.128,X=dx,Y=dy
for(let j=0;j<230;j++){
let r=j?12+Math.floor(j/18)*6:0
X=dx+r*C(j*pi/9);Y=dy+r*S(j*pi/9)
if(X>52&&X<909&&Y>85&&Y<297&&Math.hypot(X-px,Y-py)>20&&used.every(([a,b])=>Math.hypot(X-a,Y-b)>20))break}
used.push([X,Y,dx,dy])}
return used}
function localMap(){
let left=clamp(p.x-1120,0,6160),top=clamp(p.y-510,0,780)
return [left,top]}
function detailedMini(){
let [l,u,w,h]=mini,[left,top]=localMap(),X=x=>l+(x-left)*w/2240,Y=y=>u+(y-top)*h/1020
survey()
g.save();g.beginPath();g.rect(l,u,w,h);g.clip()
g.drawImage(chart(),left*.4,top*.4,896,408,l,u,w,h)

g.globalAlpha=.37;g.drawImage(fogCanvas,left/50,top/50,44.8,20.4,l,u,w,h);g.globalAlpha=1
for(let a of mapPlaces()){
let [,x,y,id]=a;if(!visible(id)||target()===id)continue
let A=X(x),B=Y(y)
if(['buyer','market','inn','forge'].includes(id)){dot(A,B,4,ink);gem(A,B,3.4,'#ffd472')}
else if(entryKind[id]!=null){poiGlyph(id,A,B)}
else if(rooms[id]){box(A-3,B-2,6,5,'#352b2e');poly('#e7cdb5',A-4,B,A,B-4,A+4,B)}
else {dot(A,B,3,ink);dot(A,B,1.9,'#f8eaca')}}
for(let e of foes){dot(X(e.x),Y(e.y),e.boss?4.7:3.1,ink);dot(X(e.x),Y(e.y),e.boss?3.7:2.1,e.boss?'#cf70ff':'#ff4340')}
g.strokeStyle='#ffffffaa';g.lineWidth=.9;g.strokeRect(X(cam),Y(cy),w*960/zoom/2240,h*414/zoom/1020)
let next=places.find(a=>a[3]===target())
if(next){
let x=clamp(X(next[1]),l+6,l+w-6),y=clamp(Y(next[2]),u+6,u+h-6)
gem(x,y,6,ink);gem(x,y,4.7,gold);gem(x,y,2,'#ac670e')}
compassPlayer(X(p.x),Y(p.y))
if(order)dot(X(order.X),Y(order.Y),1.8,'white')
g.restore();rim(l,u,w,h)}
function bossInfo(){
let e=foes.find(v=>v.hydra)
if(!e)return
box(8,42,270,49,'#090a18f0');rim(8,42,270,49)
let cast=e.wind?elements[e.element]+'  '+Math.max(.1,e.wind.left).toFixed(1)+' с':'Страж трёх стихий'
label('CERBERUS   ·   '+cast,143,60,15,e.wind?elColor[e.element]:gold)
bar(16,66,254,18,e.h/500000,'#921d38',e.h+' / 500000')}
function beastTelegraph(e){
if(!(e.w>0)||Math.abs(e.x-cam-480/zoom)>480/zoom+130||Math.abs(e.y-cy-270/zoom)>270/zoom+130)return
let angle=e.vertical?e.vertical*pi/2:e.f<0?pi:0,u=smooth(1-e.w/.65)
g.save();g.translate(e.x,e.y);g.rotate(angle)
let paint=g.createLinearGradient(-8,0,105,0)
paint.addColorStop(0,'#5c160530');paint.addColorStop(.8,'#cd351832');paint.addColorStop(1,'#ff522666')
g.fillStyle=paint;g.fillRect(-8,-53,113,106)
g.globalAlpha=.5+.5*u
for(let d of [-1,1]){
line(105,0,105,d*53,'#ff8745',1.8)
line(105,d*53,-8,d*53,'#de622e',1)
let x=96*u;line(x-8,d*16,x,0,'#ffe0a6',1.25)
for(let j=0;j<4;j++){let v=(u*53+j*14)%52
line(104,d*v,100-13*u,d*(v-2),'#ffd279',1)}}
g.restore()}
function rune(i,red=false){
let h=armSheets[10].naturalWidth>>1
return renderCell(10,i%2*h+3,(i>>1)*h+3,Math.max(1,h-6),Math.max(1,h-6),red)}
const groundTiles=[]
function landTile(i){
if(groundTiles[i])return groundTiles[i]
let h=armSheets[11].naturalWidth/2,sz=512,tile=document.createElement('canvas')
tile.width=tile.height=sz
let ctx=tile.getContext('2d')
ctx.imageSmoothingQuality='high'
for(let x of [-1,1])for(let y of [-1,1]){
ctx.save();ctx.translate(sz/2,sz/2);ctx.scale(x,y)
ctx.drawImage(armSheets[11],i%2*h+4,(i>>1)*h+4,Math.max(1,h-8),Math.max(1,h-8),0,0,sz/2,sz/2);ctx.restore()}
let pat=g.createPattern(tile,'repeat')
pat.setTransform(new DOMMatrix().scale(i%2?.82:1.04,i%2?.57:.8))
groundTiles[i]=pat;return pat}
function meadow(){
seed=q.north?767:132
box(0,0,8400,1800,landTile(q.north?2:0))
box(0,0,8400,1800,q.north?'#1e395f5a':'#03121f55')
for(let i=0;i<1050;i++){
let x=rand()*8400,y=rand()*1800
light(x,y,67+rand()*243,i%4===0?q.north?'#e6f9ff8c':'#b0c84b48':'#03122c61')}
for(let j=0;j<620;j++){
let x=rand()*8400,y=rand()*1800
let k=q.north?'#d7f0ff95':['#c1d59890','#e8bd6d99','#bcc4ff99'][j%3]
for(let i=0;i<18;i++){
let u=x+(rand()-.5)*85,v=y+(rand()-.5)*45
line(u,v,u+2,v-5,'#13221577',1.4);dot(u+2,v-5,rand()*1.7+.5,k)}}}
function stonePaths(){
let rock=landTile(q.north?3:1)
if(q.north)townBlend(true)
g.save();g.lineJoin=g.lineCap='round'
for(let r of roads){
if(r.length<2)continue
let a=[],b=[],u=0
for(let j=1;j<r.length;j++){
let [x,y]=r[j-1],[X,Y]=r[j],len=Math.hypot(X-x,Y-y)
if(!len)continue
let nx=(y-Y)/len,ny=(X-x)/len,n=Math.ceil(len/9)
for(let i=0;i<=n;i++){
let px=x+(X-x)*i/n,py=y+(Y-y)*i/n
u+=len/n
let w=35+6*S(u*.022)+4*S(u*.068)+6*rand(),w2=w+5*C(u*.053)
a.push([px+nx*w,py+ny*w]); b.push([px-nx*w2,py-ny*w2])
for(let m of [-1,1]){
let d=(w-7+rand()*28)*m
dot(px+d*nx,py+d*ny,rand()*4,q.north?'#d7e8f977':'#9487748c')}}}
let edge=a.concat(b.reverse())
if(!edge.length)continue
g.globalAlpha=.22;path(edge,rock,26);g.globalAlpha=.55;path(edge,rock,10)
g.globalAlpha=1;g.fillStyle=rock;g.fill()
path(r,rock,42)
g.globalAlpha=.27;path(r,q.north?'#435574':'#473523',55);g.globalAlpha=1
for(let d of [1,-1]){
let track=(d===1?a:b).map(([x,y],i)=>{let [X,Y]=(d===1?b:a)[a.length-1-i];return [.68*x+.32*X,.68*y+.32*Y]})
path(track,'#140f101c',7)}}
g.restore()}


function sideKnight(a,st,z,cast,lift){
let {bob,sway,carry,shoulder,breath}=footwork(a)
let motion=clamp(a.motion??+!!a.walk,0,1),turning=(a.twist||0)*(bearing(a)===4?-1:1)
let swing=a.cd>0,age=.61-a.cd,drive=z.drive,windup=z.wind
let hx=z.step+.72*sway,hy=-63+bob+z.drop+breath
let throwQ=castIndex===0?cast:0,cry=cast-throwQ
g.save()
if(st.red||st.rank===5)light(0,-69,95,st.ice+'45')
for(let sign of [-1,1]){
let [travel,pass,amount,roll]=knightStep(a,sign)
let liftFoot=pass*11.7
let foot=travel*(a.strideSpan||110)+sign*(12*(1-motion)+8*drive)
let fy=-11-liftFoot+sign*1.4*motion
let x=hx+sign*3.2,y=hy+2,dx=foot-x,dy=fy-y,d=Math.max(.001,Math.hypot(dx,dy))
let bend=Math.sqrt(Math.max(3,29.8**2-d*d/4))
let kx=x+dx*.5+dy*bend/d,ky=y+dy*.5-dx*bend/d
steelStep(st,x,y,kx,ky,foot,fy,sign<0,.29*roll+.12*pass)}
g.save();g.translate(hx,hy)
g.rotate(z.lean+.022*shoulder+.045*turning+.17*throwQ-.095*cry)
g.translate(0,60)
let gx=26+z.reach+2.7*carry+7*throwQ,gy=-81+z.lift-1.68*shoulder-14*cry-5*throwQ
let angle=.64+z.arc-.58*cry-.35*throwQ+.049*carry+.052*turning
// Constrain the actual sword tip to the floor, including the rotation at the waist.
let tilt=z.lean+.022*shoulder+.045*turning+.17*throwQ-.095*cry
let height=-(hy+S(tilt)*gx+C(tilt)*(gy+60))
angle=Math.min(angle,Math.acos(-clamp((height-6)/(st.weapon===5?120:110),0,1))-tilt)
profileTorso(st,gx,gy,angle,z,age,swing)
g.restore();g.restore()}
let scenerySet=null
function hedges(scene){
if(q.depth)return
if(!scenerySet){
let keep=seed;seed=q.north?2302:1102
scenerySet=[]
for(let j=0;j<1750;j++){
let x=76+rand()*8240,y=133+rand()*1550,city=safe(x,y)
if(nearFort(x,y)||city&&j>690||roadDistance(x,y)<(city?77:86))continue
if(places.some(a=>Math.abs(x-a[1])<108&&Math.abs(y-a[2])<125)||
blocks.some(a=>Math.abs(x-a[0])<167&&y<a[1]+70&&y>a[1]-390)||
grove.some(a=>Math.abs(x-a[0])<80&&Math.abs(y-a[1])<103)||
yards.some(a=>Math.abs(x-a[0])<208&&Math.abs(y-a[1])<190)||
scenerySet.some(a=>Math.abs(x-a[1])<(city?152:87)&&Math.abs(y-a[2])<(city?125:67)))continue
if(city&&[1260,1430,1840,2080,2240].some(a=>Math.abs(x-a)<75&&[320,806,1240].some(b=>Math.abs(y-b)<135)))continue
if(!q.north&&(Math.abs(x-1150)<60||Math.abs(x-2300)<60)&&y<1380)continue
let i=city?6+j%3:(q.north?3:0)+j%3,h=city?68:32+rand()*39
scenerySet.push([i,x,y,'herbage',null,h])}
seed=keep}
for(let a of scenerySet)if(a[1]>cam-65&&a[1]<cam+960/zoom+65&&a[2]>cy&&a[2]<cy+540/zoom+96)scene.push(a)}
function herb(i,x,y,h){
let col=i%3,row=Math.floor(i/3),L=[0,419,841,1254],T=[0,408,810,1254]
let img=renderCell(12,L[col]+2,T[row]+2,L[col+1]-L[col]-4,T[row+1]-T[row]-4)
g.save();shadow(x,y-5,h*.68)
if(Math.abs(p.x-x)<39&&p.y<y&&p.y>y-h)g.globalAlpha=.38
let w=h*(i<6?1.32:1)
if(i<6){let v=.041*S(t*2.7+x*.012)+.019*S(t*4.3+y);g.transform(1,0,v,1,-v*y,0)}
g.drawImage(img,x-w/2,y-h,w,h)
if(i===8)light(x,y-h*.78,62+5*S(t*9),'#ff792569')
g.restore()}


// Pose-space joints in atlas pixels. Each set has its own knee, ankle and wrist.
const harness=[
 [288,402,416,454,170],[768,872,886,940,170],[1255,1370,1393,1424,170],
 [303,435,435,470,158],[779,895,901,942,158],[1266,1391,1405,1426,158]]
function attachCell(cell,ax,ay,bx,by,X,Y,U,V,scale,mask){
let {body,dx,base,w,h}=cell
g.save();g.translate(X,Y);g.rotate(Math.atan2(V-Y,U-X))
g.scale(Math.hypot(U-X,V-Y)/Math.hypot(bx-ax,by-ay),scale)
g.rotate(-Math.atan2(by-ay,bx-ax));g.translate(-ax,-ay)
g.beginPath();for(let i=0;i<mask.length;i+=2)g.lineTo(mask[i],mask[i+1])
g.closePath();g.clip();g.drawImage(body,cell.left,0,w,h);g.restore()}
function metalKit(st){
let cell=heroCell(2,st.rank,st.red)
cell.left=[0,517,1001][st.rank%3];return cell}
function steelStep(st,hx,hy,kx,ky,fx,fy,far,tilt){
let cell=metalKit(st),[hip,k,a]=harness[st.rank],knee=st.rank<3?319:310,ank=st.rank<3?430:437
let cuff=st.rank<3?416:417
g.save()
if(far)g.globalAlpha=.96
attachCell(cell,hip+28,knee-12,k,knee,hx,hy,kx,ky,.246,
[hip+13,knee-68,k+12,knee-54,k+16,knee+33,hip+14,knee+32])
attachCell(cell,k,knee,a,ank,kx,ky,fx,fy,.232,
[k-5,knee-44,k+45,knee-30,a+36,cuff+23,a-28,cuff+30,k-42,knee+33,k-42,knee+12,k-20,knee+1])
g.save();g.translate(fx,fy);g.rotate(tilt)
g.scale(.23,.23)
g.drawImage(cell.body,(a-31-cell.left)*cell.body.width/cell.w,cuff*cell.body.height/cell.h,110*cell.body.width/cell.w,(cell.h-cuff)*cell.body.height/cell.h,-31,-13,110,cell.h-cuff)
g.restore();g.restore()}
function steelArm(st,ex,ey,x,y){
let cell=metalKit(st),[shoulder,k,a,w,v]=harness[st.rank],elbow=w-87
attachCell(cell,shoulder+21,v,elbow,v,-8,-89,ex,ey,.235,
[shoulder+2,v-32,elbow+20,v-27,elbow+18,v+30,shoulder-5,v+36])
vambrace(st,ex,ey,x,y)}
function marchPlate(a,pose,st,dir,attack,move){
let rear=pose===1||pose===8,diag=dir%2===1,scale=.285
let torso=heroCell(pose,st.rank,st.red)
let legs=pose===8?heroCell(1,st.rank,st.red):torso
let {dx,base,w,h,body}=legs
let pivot=rear?[-7,-4,-13,-2,-4,-11][st.rank]:[-12,-14,-13,-10,-15,-15][st.rank]
let bob=move.bob+move.breath
g.save();g.scale(scale,scale)
for(let sign of [1,-1]){
let [travel,lift,motion,roll]=knightStep(a,sign),stride=travel/.27
let top=rear?296:305,split=pivot-dx,L=sign<0?(rear?-dx-77:0):split,R=sign<0?split:w
let foot=rear?(sign<0?467:496):sign<0?481:497
if(st.rank>=3)foot+=rear?(sign<0?-4:7):7
let knee=rear?369:374
let depth=rear?1:-1
let travelPx=(a.strideSpan||110)*travel
let lead=diag?depth*travelPx*.59/scale:-stride*4
let liftY=(lift*8.6+depth*travelPx*(diag?.36:.4)+bob)/scale
let anchor=sign*(rear?32:66)+pivot
let plant=(rear?sign*6:sign*(diag?-21:-32))*motion
let aim=anchor+lead+plant+attack*sign*18+depth*(move.sway+move.shoulder*1.6)/scale
let middle=anchor+(aim-anchor)*.46+(diag?depth*lift*21:sign*lift*9)
let kneeY=knee-lift*15-liftY*.36

let sx=L*body.width/w,sw=(R-L)*body.width/w
function band(y0,y1,x0,Y0,x1,Y1){
g.save();g.translate(x0,Y0-base)
g.transform(1,0,(x1-x0)/(y1-y0),(Y1-Y0)/(y1-y0),0,0)
g.drawImage(body,sx,y0*body.height/h,sw,(y1-y0)*body.height/h,dx+L-anchor,0,R-L,y1-y0+.7)
g.restore()}
band(top,knee,anchor,top,middle,kneeY)
let ankle=foot-40,end=base-4-liftY
band(knee,ankle,middle,kneeY,aim,end-40)
g.save()
g.translate(aim,end-40);g.rotate(roll*(diag?.16:.067)*depth);g.translate(-aim,40-end)
band(ankle-2,h,aim,end-42,aim,end+h-foot);g.restore()}
let cap=pose===1?305:rear?298:341
g.save()

g.drawImage(torso.body,0,0,torso.body.width,cap*torso.body.height/torso.h,torso.dx,-torso.base,torso.w,cap)
g.restore();g.restore()}

const locals=['buyer','lada','vera','miron','jan','elsa','ilya','zara','ruta','marta','witch','leo','rada','anna','pilgrim','smithNPC','innNPC'],townTurns=new Map()
function personSprite(i,back){if(i>=9)return renderCell(back?20:19,(i-9)%4*443+9,i>=13?444:1,425,440);
let sheet=back?14:13,top=back?[1,415,831,1253]:[1,414,831,1253],j=Math.floor(i/3)
return renderCell(sheet,i%3*418+18,top[j]+1,382,top[j+1]-top[j]-3)}

function faceResident(i){
let im=personSprite(i,false)
g.save();g.beginPath();g.rect(55,247,246,252);g.clip()
light(184,384,175,'#ad743a9a')
let offset=[-16,3,7,-13,4,-10,-14,4,0][i]||0
g.drawImage(im,178-227+offset,251+S(t*2.1)*2,454,489)
g.restore()}
function wander(e,advance){
if(e.wind||e.charge||e.stun>0)return
if(e.patrolAngle==null)e.patrolAngle=(e.base*.017+e.home*.31)%(2*pi)
if(!e.patrol||Math.hypot(e.patrol[0]-e.x,e.patrol[1]-e.y)<3){
for(let j=0;j<9;j++){
e.patrolAngle+=2.39996
let r=(q.depth?69:105)*(1-j*.088)
let X=e.base+C(e.patrolAngle)*r,Y=e.home+S(e.patrolAngle)*r*.78
if(!safe(X,Y)&&walkable(X,Y)&&clearLine(e.x,e.y,X,Y)){e.patrol=[X,Y];e.route=null;break}}}
if(!e.patrol)return
let [X,Y]=e.patrol
if(safe(e.x+(X-e.x)*.04,e.y+(Y-e.y)*.04)){e.patrol=null;return}
advance(X-e.x,Y-e.y,e.kind===0?48:e.boss?25:33)}

function livingFoe(e){
let kind=e.kind,dir=e.vertical||0,phase=(e.phase||0)*pi/4,m=e.motion??+!!e.walk,step=S(phase)*m
let swing=foeSwing(e),idle=S(t*3+e.base*.013),dog=kind===0,slime=kind===1
let tex,W,H,flip=false,offset=0
if(kind==null){
if(dir){
let [l,u,r,b,c,v]=castFrames[dir>0?0:4]
tex=renderCellCast(l,u,r-l,b-u);H=109;W=H*(r-l)/(v-u);offset=(l-c+(r-l)/2)*H/(v-u)
}else{tex=renderCellCast(...rects[3],atlas);H=110;W=H*rects[3][2]/rects[3][3];flip=true}}
else if(dog){
let [x,y,w,h]=dir>0?[108,521,302,481]:dir<0?[1190,520,250,482]:[482,566,614,382]
tex=renderCell(5,x,y,w,h);H=dir?104:87;W=H*w/h}
else{
let row=kind-1,col=dir<0?3:dir>0?0:1,left=[0,313,610,990,1263],top=[0,281,591,898,1245]
let w=left[col+1]-left[col],h=top[row+1]-top[row]
tex=renderCell(6,left[col],top[row],w,h)
H=[83,131,119,145][row];W=w*H/h}
g.save()

let kit=kind===3||kind===4||kind==null?fieldKit(tex,kind,dir):null
if(kit){tex=kit.rest;flip=false}
if(e.fallPhase!=null){fallingBody(e,tex,kit,W,H,offset);g.restore();return}
let reach=swing*(dog?28:20),dive=dir?dir*reach*.7:0
g.translate(offset+(dir?0:reach*.35),dive*.38)
if(e.slant)g.transform(.92,.065*S(e.look),-.09,1,0,0)
if(slime){
let pulse=S(t*5+phase)*.07+.15*swing
g.scale(1+pulse,1-pulse);g.translate(dir?0:reach*.6,-m*9*S(phase)**2)
g.drawImage(tex,-W/2,-H,W,H);g.restore();return}
let k=dog?.78:kind==null?.665:.69,feet=H*(1-k)
let pivot=-feet+idle*.39+C(phase*2)*m*1.25+swing*2.7
let left=flip?-1:1
for(let s of [-1,1]){
let [travel,lift]=gait(e,s),start=s*left<0?0:tex.width*.5
let span=e.strideSpan||64
let spread=dir?0:(dog?.146:kind==null?.14:.127)*W
let foot=travel*(dir?2:span)-s*spread*m-reach*.29
let base=-lift*(dog?7:9)+(dir?dir*travel*span*.42:0)
let knee=foot*.43+(dir?s*2:8)*lift
let center=pivot*.5-lift*4
function segment(a,b,X,Y,U,V){
g.save();g.translate(X,Y)
g.transform(left,0,(U-X)/((b-a)*H),(V-Y)/((b-a)*H),0,0)
g.drawImage(tex,start,(a-.012)*tex.height,tex.width*.5,(b-a+.012)*tex.height,start?0:-W/2,-.012*H,W/2,(b-a+.012)*H+.4)
g.restore()}
segment(k,(k+1)/2,0,pivot,knee,center)
segment((k+1)/2,1,knee,center,foot,base)}
g.save();g.translate(0,pivot)
let lean=(dir?step*.015:swing*(dog?.24:.16)+step*.025)+idle*.009
g.transform(left,0,-lean,1+idle*.012-(dir?.065:.03)*swing,0,0)
g.drawImage(tex,0,0,tex.width,k*tex.height,-W/2,-k*H,W,k*H+.65)
if(kit)sweepRig(kit,e,W,H,k,step,idle)
g.restore();g.restore()}
function renderCellCast(x,y,w,h,image=cast){
let k='foe'+[x,y,w,h].join()
if(!poseCache.has(k)){
let b=document.createElement('canvas');b.width=w;b.height=h
b.getContext('2d').drawImage(image,x,y,w,h,0,0,w,h);poseCache.set(k,b)}
return poseCache.get(k)}



// Phase 0 is heel strike. The sole holds its world position until toe-off.
// The return stroke matches velocity at both ends of the contact interval.
function gait(a,s){
let u=((a.phase||0)/8+(s<0?.5:0))%1,m=clamp(a.motion??+!!a.walk,0,1)
let v=clamp((u-.53)/.47,0,1),h=S(pi*v)**2
return [(.265-u+easePose(v))*m,h*(1.24-.48*v)*m,m,S(2*pi*v)*h*m]}
function legCycle(a,s){
let [x,h,m]=gait(a,s);return [x/.265,h,m]}
function travelCycle(a,d,length){
let moving=length>.001
a.walk=moving
let speed=d>0?length/d:0,span=clamp(109+(speed-178)*.15,105,130)
a.strideSpan=span+((a.strideSpan||span)-span)*Math.exp(-11*d)
a.phase=((a.phase||0)+8*length/a.strideSpan)%8
let target=moving?clamp(speed/100,.18,1):0
a.motion=(a.motion||0)+(target-(a.motion||0))*(1-Math.exp(-(moving?15:11)*d))
if(!moving&&a.motion<.001)a.motion=0}
function knightStep(a,side){
let phase=(a.phase||0)/8+(side<0?.5:0),m=clamp(a.motion??+!!a.walk,0,1)
let u=phase-Math.floor(phase),v=clamp((u-.54)/.46,0,1)
let rise=S(pi*v)**2,roll=S(pi*2*v)*rise
// Ground contact moves exactly opposite the hip. The airborne foot eases into the next plant.
return [(.27-u+easePose(v))*m,rise*m,m,roll*m]}
function footwork(a){
let phase=(a.phase||0)*pi/4,m=clamp(a.motion??+!!a.walk,0,1)
return {bob:1.55*C(2*phase-.28)*m,sway:2.08*S(phase-.22)*m,
shoulder:S(phase-.77)*m,carry:S(phase-1.11)*m,breath:.65*S(t*2.7)*(1-.73*m)}}
function smooth(x){return easePose(clamp(x,0,1))}
function combatPose(e){
let u=e.w>0?1-e.w/.65:e.hit>0?1+(1-e.hit/.29)*.56:0
let load=smooth(u/.61),drop=smooth((u-.69)/.36),reset=smooth((u-1.10)/.46)
return {raise:load*(1-drop),cut:drop*(1-reset),apex:load*(1-smooth((u-.76)/.29)),speed:S(pi*clamp((u-.69)/.36,0,1)),u}}
function foeSwing(e){let z=combatPose(e);return z.cut-.46*z.raise}
const gearPieces=new Map()
// Atlas anchors for shoulder, elbow, wrist, limb width and edge of embedded weapon.
// Front, profile, rear each have different hand placement.
const armMasks=[
[[.66,.35,.69,.45,.745,.55,.042,[.72,.59,.78,.54,1,.96,.96,1]],
 [.36,.31,.33,.43,.325,.54,.055,[.29,.56,.365,.57,.239,.995,.19,.995]],
 [.68,.32,.74,.45,.78,.55,.045,[.75,.565,.81,.55,.94,.98,.89,.98]]],
[[.48,.29,.51,.44,.55,.575,.082,[.585,.525,.99,.73,.996,.86,.827,.825,.566,.66]],
 [.32,.30,.245,.44,.221,.58,.066,[.19,.588,.27,.61,.112,.996,.056,.984]],
 [.60,.31,.677,.454,.728,.593,.065,[.698,.623,.765,.58,.915,.979,.813,.941]]],
[[.49,.31,.53,.42,.626,.55,.092,[.47,.52,.71,.504,.804,.386,.994,.415,.994,.78,.725,.777,.679,.594,.47,.594]],
 [.31,.292,.239,.439,.228,.58,.073,[.12,.504,.242,.613,.27,.882,.042,.918,.012,.62]],
 [.67,.29,.734,.411,.771,.551,.076,[.756,.573,.975,.45,.986,.854,.768,.807]]]]
function fieldKit(tex,kind,dir){
if(gearPieces.has(tex))return gearPieces.get(tex)
let index=kind===4?2:kind===3?1:0
let [sx,sy,ex,ey,hx,hy,r,edge]=armMasks[index][dir===0?0:dir>0?1:2]
function canvas(){let b=document.createElement('canvas');b.width=tex.width;b.height=tex.height;return b}
let full=canvas(),c=full.getContext('2d')
if(!index&&!dir){c.translate(tex.width,0);c.scale(-1,1)}
c.drawImage(tex,0,0)
function mask(ctx){
ctx.beginPath()
for(let i=0;i<edge.length;i+=2)ctx.lineTo(edge[i]*tex.width,edge[i+1]*tex.height)
ctx.closePath();ctx.fill();ctx.lineJoin='round';ctx.lineWidth=tex.width*(index?.057:.032);ctx.stroke()}
c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-out';mask(c)
let rest=canvas(),rc=rest.getContext('2d')
rc.drawImage(full,0,0)
rc.globalCompositeOperation='destination-out';rc.lineWidth=r*tex.width*(dir?2.16:1.88);rc.lineCap='round'
rc.beginPath();rc.moveTo((sx*.32+ex*.68)*tex.width,(sy*.32+ey*.68)*tex.height)
rc.lineTo(ex*tex.width,ey*tex.height);rc.lineTo(hx*tex.width,hy*tex.height);rc.stroke()
if(dir&&index){
rc.beginPath()
if(dir===1){
rc.moveTo(.04*tex.width,.454*tex.height)
rc.lineTo(.18*tex.width,.372*tex.height)
rc.lineTo(.20*tex.width,.534*tex.height)
rc.lineTo(.05*tex.width,.82*tex.height)}
else{
rc.moveTo(.84*tex.width,.36*tex.height);rc.lineTo(.76*tex.width,.448*tex.height)
rc.lineTo(.81*tex.width,.72*tex.height);rc.lineTo(.99*tex.width,.88*tex.height)}
rc.closePath();rc.fill()}
if(!dir&&index){
rc.globalCompositeOperation='destination-over'
rc.drawImage(full,.38*tex.width,.338*tex.height,.137*tex.width,.266*tex.height,.413*tex.width,.328*tex.height,.198*tex.width,.291*tex.height)}
let kit={rest,full,index,sx,sy,ex,ey,hx,hy,r}
gearPieces.set(tex,kit);return kit}
function prop(index){
let h=armSheets[15].naturalWidth*.5
return renderCell(15,(index%2)*h,Math.floor(index/2)*h,Math.max(h,1),Math.max(h,1))}
function sweepRig(kit,e,W,H,k,step,idle){
let {sx,sy,ex,ey,hx,hy,r,index}=kit,z=combatPose(e),dir=e.vertical||0
let side=dir>0?-1:1,profile=!dir
let X=(sx-.5)*W,Y=(sy-k)*H
let R=H/120,wide=index===2,raise=z.raise,cut=z.cut
let handX=X+side*R*((profile?20:9)+(profile?-5:17)*raise+(profile?21:10)*cut+step*4)
let handY=Y+R*((profile?24:26)-(profile?49:46)*z.apex+cut*(dir<0?-45:dir>0?2:-5)+idle*1.4)
let elbowX=X+side*R*((profile?2:0)+(profile?19:21)*raise+(profile?16:6)*cut+2*step)
let elbowY=Y+R*(18-19*raise-(dir<0?27:4)*cut+idle)
function limb(a,b,c,d,x,y,U,V,width){
let ang=Math.atan2((d-b)*H,(c-a)*W),distance=Math.hypot((d-b)*H,(c-a)*W)
g.save();g.translate(x,y);g.rotate(Math.atan2(V-y,U-x));g.scale(Math.hypot(V-y,U-x)/distance,1)
g.beginPath();g.roundRect(-width*.45,-width,distance+width*1.22,width*2,width*.76);g.clip()
g.rotate(-ang);g.drawImage(kit.full,-W*a,-H*b,W,H);g.restore()}
limb(sx,sy,ex,ey,X,Y,elbowX,elbowY,r*W)
let theta=(profile?1.27:2.04)-raise*(profile?1.99:2.38)+cut*(dir<0?-1.75:dir>0?.32:.60)+.055*step+.02*idle
if(e.fallPhase==null){g.save();g.translate(handX,handY);g.scale(side,1);g.rotate(theta)
let size=(wide?88:82)*R
if(z.speed>0)smear(size*.78,z.speed,.98)
g.drawImage(prop(index),-size*(index===1?.477:.503),-size*(wide?.762:.794),size,size)
g.restore()
}
limb(ex,ey,hx,hy,elbowX,elbowY,handX,handY,W*r*.94)
g.save();g.translate(handX,handY);g.beginPath();g.arc(0,0,5.9*R,0,2*pi);g.clip()
g.drawImage(kit.full,-hx*W,-hy*H,W,H);g.restore()}


function dustTex(index){
let edge=armSheets[16].naturalWidth*.5
return renderCell(16,(index%2)*edge+4,Math.floor(index/2)*edge+4,Math.max(1,edge-8),Math.max(1,edge-8))}
function plume(i,x,y,W,H,rotation,opacity,px=.5,py=.5){
if(opacity<=.006)return
g.save();g.globalCompositeOperation='screen';g.globalAlpha=clamp(opacity,0,1)
g.translate(x,y);g.rotate(rotation);g.scale(W<0?-1:1,1)
g.drawImage(dustTex(i),-Math.abs(W)*px,-H*py,Math.abs(W),H);g.restore()}
function smear(r,power,opacity=1){
plume(3,-r*.55,-r*.68,r*1.52,r*1.52,-.65,opacity*power)
plume(3,-r*.57,-r*.58,r*1.33,r*1.27,-.8,opacity*power*.52)}
function trailBlade(st,age,swing,angle,reverse=false){
if(!swing||age<.218||age>.45)return
g.save();g.rotate(angle);if(reverse)g.scale(-1,1)
let strength=S(pi*(age-.218)/.232)
smear(st.weapon===5?116:104,strength)
if(st.red)plume(2,-40,-84,133,93,-1.7,.74*strength)
g.restore()}
function impactCamera(){
let force=shock?2.75*(1-smooth(shock.age/.21)):0
if(p?.impactAt!=null)force+=1.75*(1-smooth((t-p.impactAt)/.13))
if(castIndex===3&&t>=castTime+.21)force+=1.75*(1-smooth((t-castTime-.21)/.25))
if(force>0)g.translate(force*C(103*t),force*S(129*t))}
function grit(x,y,u,r,n,red){
g.save()
for(let j=0;j<n;j++){
let f=clamp(u*(1+(j*13%9)*.053),0,1)
if(f>=1)continue
let a=j*2.39996,dx=r*(.44+(j*7%13)*.045)*C(a),dy=.56*r*S(a)
let jump=(27+(j*47%94))*f*(1-f)*2.65
let X=x+dx*f,Y=y+dy*f-jump
g.globalAlpha=(1-f)**1.4
if(j%3){line(X,Y,X-dx*.044,Y-.044*dy+3*(1-2*f),red?'#ff6024':j%2?'#ffcf84':'#ff922f',.8+j%4*.21)}
else{g.save();g.translate(X,Y);g.rotate(12*f+j);let w=1.5+j%5
poly('#1c1513',-w,-1,w*.5,-w*.61,w,1,-1,w*.55);line(-w,-1,w*.5,-w*.61,'#937658',.9);g.restore()}}
g.restore()}
function surfaceBlast(x,y,u,r,red=false){
let swell=1-(1-u)**3
for(let j=0;j<10;j++){
let a=j*pi/5,d=r*swell*(.71+.21*C(j*17))
let size=r*(.39+.65*u)
plume(0,x+d*C(a),y+.49*d*S(a)-12*u,(C(a)>0?1:-1)*size,size*.66,.17*S(a),.89*(1-u)**1.7,.45,.78)}
grit(x,y,u,r,51,red)
if(u<.5)for(let j of [-1,1]){
plume(1,x,y-6,j*r*(1.07+u),r*.86,-.2*j,(1-2*u)**2,.09,.86)}
light(x,y-17,121,red?'#eb2e1166':'#f3992c45')}

// Stable inventory ids: save files store numbers, never reorder these entries.
const wares=[
['Power Treads',210,'+38 скорости, +15% к темпу атак','market',{speed:38,haste:.15}],
['Phase Boots',290,'+48 скорости, +2 брони, +55 урона','market',{speed:48,armor:2,power:55}],
['Arcane Boots',260,'+40 скорости, +85 MP, +1 MP/с','market',{speed:40,mp:85,mps:1}],
['Tranquil Boots',200,'+45 скорости, вне боя +22 HP/с','market',{speed:45,hps:22}],
['Boots of Travel',510,'+88 скорости, +150 HP','market',{speed:88,hp:150}],
['Boots of Bearing',490,'+52 скорости, клич дольше на 3 с','market',{speed:52,cry:3}],
['Ring of Regen',72,'Вне боя +12 HP/с','market',{hps:12}],
['Ring of Protection',150,'+3 брони','market',{armor:3}],
['Soul Ring',230,'+150 HP, +8 MP за попадание','market',{hp:150,leech:8}],
['Ring of Basilius',158,'+40 MP, +1,8 MP/с','market',{mp:40,mps:1.8}],
['Ring of Aquila',330,'+65 урона, +1 брони, +0,8 MP/с','market',{power:65,armor:1,mps:.8}],
['Perseverance',340,'+2 MP/с, вне боя +18 HP/с','market',{mps:2,hps:18}],
['Morbid Mask',360,'Лечит на 6% урона основной цели','forge',{drain:.06}],
['Mask of Madness',570,'+32% к темпу атак, 5% лечения, −2 брони','forge',{haste:.32,drain:.05,armor:-2}],
['Crystalys',450,'Каждый 4-й удар наносит ×1,8 урона','forge',{crit:true}],
['Skull Basher',560,'Каждый 5-й удар оглушает на 0,9 с','forge',{bash:true}],
['Heart of Tarrasque',820,'+800 HP, вне боя +32 HP/с','forge',{hp:800,hps:32}],
['Octarine Core',760,'+100 MP, −20% КД молота и клича','market',{mp:100,cdr:.8}],
['Vanguard',430,'+260 HP, −55 входящего урона','forge',{hp:260,block:55}],
['Solar Crest',540,'+90 урона, клич даёт ещё +4 брони','forge',{power:90,guard:4}],
['Tango',14,'+360 HP за 9 секунд','inn',{supply:[360,0],time:9}],
['Clarity',22,'+90 MP за 10 секунд','inn',{supply:[0,90],time:10}],
['Healing Salve',42,'+850 HP за 5 секунд','inn',{supply:[850,0],time:5}],
['Enchanted Mango',30,'Мгновенно восстанавливает 110 MP','inn',{supply:[0,110]}]]
// Old ids and quantities stay valid. Prices are fixed, including for returning players.
const retail={0:48,1:250,2:360,3:2400,9:2850,10:3900,11:420,12:3200,13:1360,14:4300,15:60,16:40,18:9300,19:18500}
for(let [id,cost] of Object.entries(retail))goods[id][1]=cost
const prices=[4200,6100,5700,3700,13400,10800,850,2100,4500,3200,7400,6800,8200,14600,11500,15800,23500,19200,9800,12800,90,120,240,160]
wares.forEach((v,i)=>v[1]=prices[i])
wares.push(
['Radiance',26400,'+140 урона, +15% к прорубанию','forge',{power:140,cleave:.15}],
['Shiva’s Guard',22500,'+5 брони, +125 MP, стан дольше на 0,4 с','forge',{armor:5,mp:125,stun:.4}],
['Багровые шипы',16800,'−85 урона за удар, +350 HP','forge',{block:85,hp:350}],
['Перо феникса',18400,'+500 HP, клич лечит на 18% макс. HP','market',{hp:500,restore:.18}],
['Shroud',13200,'+2 брони, +95 MP, +3 MP/с','market',{armor:2,mp:95,mps:3}],
['Молот бури',25600,'+100 урона, +60% к урону молота','forge',{power:100,hammer:.6}],
['Butterfly',28900,'+22% к темпу атак, +85 урона, +24 скорости','market',{haste:.22,power:85,speed:24}],
['Satanic',37500,'+620 HP, лечение на 10% урона главной цели','forge',{hp:620,drain:.1}],
['Следопыт',8600,'+64 скорости, вне боя +26 HP/с','market',{speed:64,hps:26}],
['Горн титана',16100,'+55 скорости, +4 брони, −30 урона за удар','forge',{speed:55,armor:4,block:30}],
['Кольцо прилива',12300,'+135 MP, +12 MP за попадание','market',{mp:135,leech:12}],
['Печать дракона',19800,'+135 урона, +260 HP','forge',{power:135,hp:260}],
['Пряный настой',290,'+750 HP и +90 MP за 8 секунд','inn',{supply:[750,90],time:8}],
['Эликсир сумерек',360,'Мгновенно восстанавливает 220 MP','inn',{supply:[0,220]}],
['Северный виноград',140,'+440 HP и +50 MP за 5 секунд','inn',{supply:[440,50],time:5}],
['Солнечный нектар',680,'+1500 HP и +160 MP за 6 секунд','inn',{supply:[1500,160],time:6}])
const socketCosts=[8000,24000,60000]
function amuletEnd(){return 20+(q.openSockets||0)}
function nextSocket(){
for(let i=20;i<=amuletEnd();i++)if(q.bag[i]==null)return i
return -1}
function unlockSocket(){
let price=socketCosts[q.openSockets]
if(!price)return
if(q.money<price){message('Не хватает '+(price-q.money)+' зол.');return}
if(confirmSocket!==price){confirmSocket=price;message('Подтверди покупку ещё одним нажатием на кнопку');return}
q.money-=price;q.openSockets++;confirmSocket=0;message('Открыта ячейка амулета № '+(1+q.openSockets));save();sound(675)}
let confirmSocket=0
function pouch(){
menuTop('Инвентарь')
label('РЮКЗАК    ·    1–6 БЫСТРЫЕ ЯЧЕЙКИ',64,111,14,gold,'left')
let hoverSlot=slotAt(...mouse)
for(let [i,[x,y]] of slots.entries()){
let h=hoverSlot===i
if(i>=16&&i<20)label(['Броня','Оружие','Кольцо','Обувь'][i-16],x,y-49,16,gold)
if(i>amuletEnd()){
box(x-35,y-35,70,70,'#101722');rim(x-35,y-35,70,70)
g.save();g.strokeStyle='#83796b';g.lineWidth=3;g.beginPath();g.arc(x,y-7,8,pi,2*pi);g.stroke();g.restore()
box(x-12,y-8,24,17,'#83796b');dot(x,y,2.4,ink);label(socketCosts[i-21],x,y+27,13,'#c7af86');continue}
box(x-35,y-35,70,70,h?'#3f596b':i>=16?'#332b22':'#11202b')
itemCell(i,x,y,69)
if(i===selected||h)gem(x-28,y-28,4,'#fff2b1')}
label('АМУЛЕТЫ   '+(1+q.openSockets)+' / 4',467,222,14,gold,'left')
let price=socketCosts[q.openSockets]
if(price)btn(462,312,418,34,(confirmSocket===price?'Подтвердить покупку':'Открыть ячейку № '+(2+q.openSockets))+'   ·   '+price+' зол.')
else label('Открыты все ячейки',671,334,17,gold)
let id=q.bag[drag>=0?drag:hoverSlot]??q.bag[selected]
if(id!=null){
label(goods[id][0]+'  ·  '+rarity[id],462,378,20,rarityInk[id],'left')
g.save();g.font='17px Valley';g.textAlign='left';g.fillStyle='#ded9cc';g.fillText(goods[id][2],462,405,429);g.restore()}
else label('Наведи курсор на предмет',462,388,17,'#b3c9d5','left')
label('HP  '+p.h+' / '+maxHealth()+'     Урон  '+damage()+'     Броня  '+armor(),462,435,16,'#d7e5df','left')
label('Скорость  '+stride()+'     Лечение  +'+healRate()+'/с     MP  +'+manaRate()+'/с',462,458,15,'#a8c8bc','left')
label(t<tipUntil?tip:'Двойной щелчок — использовать, надеть или снять. Для замены перетащи вещь в нужную ячейку.',480,493,16)
if(drag>=0)icon(q.bag[drag],...mouse,62)}
function strikeEffects(e){
let amount=damage()
q.hits??={}
for(let k=20;k<=amuletEnd();k++){
let id=q.bag[k],n=id===34?4:id===35?5:0
if(!n)continue
q.hits[id]=((q.hits[id]||0)+1)%n
if(!q.hits[id]){
if(n===4){amount=Math.round(amount*1.8);toast('Критический удар · '+amount)}
else{e.stun=Math.max(e.stun||0,e.rider||e.hydra?.4:.9);e.w=0;e.charge=0;e.hit=0;e.wait=.55;toast('Оглушение')}}}
return amount}
function storeImage(id,x,y,h){
let tile=id>=44?id-44:id>=20?id-20:({0:24,15:25,16:26,4:27,3:28,12:29,13:30,11:31,14:5})[id]
if(tile==null)return false
let j=tile%16,tex=renderCell(id>=44?24:tile<16?17:18,j%4*313+4,Math.floor(j/4)*313+4,305,305)
g.drawImage(tex,x-h*.5,y-h*.5,h,h);return true}

wares.forEach(([name,price,desc,shopName,mod],n)=>{
let i=20+n
addItem(i,name,price,desc,price<900?0:price<9500?1:2)
stock[shopName].push(i)
if(mod.supply)supplies[i]=mod.supply
else gearSlot[i]=n<6||i===52||i===53?19:n<12||i===54||i===55?18:20})
function wareBonus(stat){
let value=0
for(let i=18;i<=amuletEnd();i++)value+=wares[q.bag?.[i]-20]?.[4][stat]||0
return value}
function manaRate(){return +(1.2+wareBonus('mps')).toFixed(1)}
function healRate(){return maxHealth()/100+wareBonus('hps')}
function consumeTick(d){
if(!q.tonics?.length||dead)return
for(let i=q.tonics.length-1;i>=0;i--){
let v=q.tonics[i],dt=Math.min(d,v.left);v.left-=dt
v.rem+=v.hp*dt
let heal=Math.floor(v.rem+.000001)
p.h=Math.min(maxHealth(),p.h+heal);v.rem-=heal
q.mana=Math.min(manaCap(),q.mana+v.mp*dt)
if(v.left<1e-6)q.tonics.splice(i,1)}}
function relicStrike(e){
let amount=strikeEffects(e)
p.h=Math.min(maxHealth(),p.h+Math.floor(Math.min(e.h,amount)*wareBonus('drain')))
q.mana=Math.min(manaCap(),q.mana+wareBonus('leech'))
return amount}
function goodsImage(...args){return storeImage(...args)}
let shopPage=0
function shelf(click=false){
let items=stockList(),pages=Math.ceil(items.length/8)
shopPage=clamp(shopPage,0,pages-1)
if(click&&mouse[1]>=454){
if(hitBox(53,455,126,40))shopPage=Math.max(0,shopPage-1)
if(hitBox(780,455,126,40))shopPage=Math.min(pages-1,shopPage+1)
return}
if(!click)menuTop(room&&merchants[room.id]?merchants[room.id][0]:'Северные ряды')
for(let j=0;j<8;j++){
let i=items[j+8*shopPage];if(i==null)break
let x=54+434*(j%2),y=100+Math.floor(j/2)*87,over=hitBox(x,y,418,79)
if(click){if(over){buy(i);return}continue}
let [name,price,desc]=goods[i],owned=!supplies[i]&&q.bag.includes(i),ok=!owned&&price<=q.money
box(x,y,418,79,over?'#293845':'#111b24f7')
box(x,y,3,79,rarityInk[i]);icon(i,x+43,y+39,65);rim(x+10,y+6,66,66)
label(name,x+86,y+23,18,rarityInk[i],'left')
let slot=['Броня','Оружие','Кольцо','Обувь','Амулет'][gearSlot[i]-16]||'Расходник'
label(slot.toUpperCase(),x+86,y+66,12,'#91a7bb','left')
g.save();g.font='15px Valley';g.textAlign='left';g.fillStyle='#ded9cc';g.fillText(desc,x+86,y+45,322);g.restore()
label(owned?'Куплено':price+' зол.',x+407,y+22,16,ok?gold:'#b3a899','right')
if(over&&ok)label('Купить',x+407,y+66,14,'#f8de99','right')}
if(click)return
if(pages>1){
if(shopPage)btn(53,455,126,40,'‹  Назад')
if(shopPage+1<pages)btn(780,455,126,40,'Далее  ›')
label((shopPage+1)+'   /   '+pages,480,469,16,gold)}
label(t<tipUntil?tip:'Нажми на товар для покупки. Двойной щелчок в рюкзаке — использовать.',480,495,15,'#cacfcb')}



// Short walks stay anchored to the quest location. The map and dialogue share the same row.
const walks=new WeakMap(), prints=[],fallen=[],frosted=new Map()
let lastStep=null,veil=null
function lifeTick(dt){
if(dt<=0||q.depth||room)return
if(q.north){
let x=p.x,y=p.y,prev=lastStep
if(!prev)lastStep={x,y,s:1}
else if(Math.hypot(x-prev.x,y-prev.y)>23){
let a=Math.atan2(y-prev.y,x-prev.x)
if(Math.hypot(x-prev.x,y-prev.y)<55)prints.push([x-S(a)*6*prev.s,y+C(a)*6*prev.s,a,t])
lastStep={x,y,s:-prev.s}}
while(prints.length&&(prints.length>48||t-prints[0][3]>7))prints.shift()}
for(let site of places){
let [,x,y,id]=site,i=locals.indexOf(id)
if(i<0||!safe(x,y))continue
let a=walks.get(site)
if(!a){a={x,y,wait:.35+Math.random()*4,step:i,pace:0,dx:1,dy:0};walks.set(site,a)}
let stop=Math.hypot(p.x-x,p.y-y)<155||order&&Math.hypot(order.X-x,order.Y-y)<114
if(!stop&&!a.dest&&(a.wait-=dt)<=0){
a.wait=2+Math.random()*5
for(let j=0;j<6;j++){
let r=55+Math.random()*92,b=Math.random()*2*pi,u=a.x+C(b)*r,v=a.y+S(b)*r*.77
if(nearFort(u,v)||!safe(u,v)||Math.hypot(u-x,v-y)<45||!clearLine(x,y,u,v))continue
if(places.some(row=>row!==site&&Math.hypot(row[1]-u,row[2]-v)<96)||extraDoors.some(row=>Math.hypot(row[1]-u,row[2]-v)<88))continue
a.dest=[u,v];break}}
a.pace+=((stop||!a.dest?0:1)-a.pace)*(1-Math.exp(-10*dt))
if(stop||!a.dest)continue
let [u,v]=a.dest,dx=u-x,dy=v-y,len=Math.hypot(dx,dy),step=Math.min(len,dt*(42+i%5*4)*a.pace)
if(len<=2){a.dest=null;continue}
a.dx=dx/len;a.dy=dy/len
let X=x+step*a.dx,Y=y+step*a.dy
if(places.some(row=>row!==site&&Math.hypot(row[1]-X,row[2]-Y)<66&&Math.hypot(row[1]-x,row[2]-y)>Math.hypot(row[1]-X,row[2]-Y))){a.dest=null;continue}
site[1]=X;site[2]=Y;a.step+=step*pi/25
}}
function resident(i,x,y){
let viewer=room?.actor||p,dx=viewer.x-x,dy=viewer.y-y,close=Math.hypot(dx,dy)<157
let a=walks.get(places.find(s=>s[3]===locals[i])),pace=a?.pace||0,step=a?.step||0
let state=townTurns.get(i)||{dir:1,back:false,change:-1}
let dir=close&&Math.abs(dx)>7?Math.sign(dx):pace>.2&&Math.abs(a.dx)>.15?Math.sign(a.dx):state.dir
let back=close?dy<(state.back?-3:-15):pace>.2&&a.dy<-.32
if(dir!==state.dir||back!==state.back)state={dir,back,change:t}
townTurns.set(i,state)
let tex=personSprite(i,back),v=t*2.7+i*2,b=S(v),turn=clamp((t-state.change)/.22,0,1)
let height=i===15?131:i?116:121,sw=S(step)*pace,cloth=[2,5,7,9,10,12,13,16].includes(i)
shadow(x,y,44)
g.save();g.translate(x,y);g.scale(dir*(.79+.21*easePose(turn)),1)
if(i===13){light(0,-62,102,'#93e7fc66');g.globalAlpha=q.end===1?.26:.86;g.translate(0,-4+3*b)}
let bend=1.15*b+pace*C(2*step)*1.75,shift=1.3*S(v*.65)+2.1*pace+(close?1.6:0)
let seam=cloth?.86:.77,split=tex.height*seam,legH=height*(1-seam)
g.save();g.translate(0,-legH);g.transform(1,0,-shift/height,1,0,0)
g.drawImage(tex,0,0,tex.width,split,-54,-height*seam+bend,108,height*seam-bend+.45);g.restore()
for(let side of (cloth?[0]:[-1,1])){
let lift=side?Math.max(0,side*C(step))*pace*4.3:0
let tilt=side?side*sw*(5+4*Math.abs(a?.dx||0)):sw*3+.65*b
g.save();g.translate(0,-legH);g.transform(1,0,tilt/legH,1,0,0)
g.drawImage(tex,side>0?tex.width*.5:0,split,tex.width/(side?2:1),tex.height-split,side>0?0:-54,0,side?54:108,legH-lift);g.restore()}
if(i===1)light(27,-71+2*b,26,'#ffb64377')
g.restore()}
function imprint(){
for(let [x,y,a,b] of prints){
let fade=clamp((7-t+b)/4,0,1);if(!fade)continue
g.save();g.translate(x,y);g.rotate(a);g.globalAlpha=.48*fade
for(let k of [-1,0]){g.fillStyle=k?'#def6ff':'#264763';g.beginPath();g.ellipse(0,k,6.6,3,0,0,pi*2);g.fill()}
g.restore()}}
let crownAt=0,crownMessage=null
function collapse(e){
if(e.rider||duel)return
if(fallen.length>=12)fallen.shift()
let duration=e.hydra?2.16:e.boss?1.67:[1.08,.94,1.52,1.34,1.72][e.kind]||1.23
fallen.push({...e,flash:0,w:0,hit:0,charge:0,motion:0,walk:false,wind:null,fall:t,duration})}
function remains(){
for(let i=fallen.length-1;i>=0;i--){
let e=fallen[i],u=(t-e.fall)/e.duration
if(u>=1){fallen.splice(i,1);continue}
if(e.x<cam-228||e.x>cam+960/zoom+228||e.y<cy-95||e.y>cy+540/zoom+290)continue
let fade=1-smooth((u-.71)/.29),size=e.boss?1.23:1
g.save();g.translate(e.x,e.y);g.scale((e.vertical&&!e.slant?1:e.f||1)*size,size)
g.globalAlpha=fade
shadow(0,0,e.hydra?119:57)
e.fallPhase=u
if(e.hydra)lastBreath(u)
else if(e.warden)undertow(u)
else livingFoe(e)
g.restore()}}
function fallout(u,x,scale,color='#edc791'){
if(u<=0||u>=1)return
g.save();g.translate(x,-4);g.scale(scale,scale);g.globalAlpha*=1-u
for(let i=0;i<14;i++){
let a=i*5.61,h=14+18*(1+C(i*43)),r=22+54*(.5+.5*S(i*76))
let y=6*S(a)*u-h*4*u*(1-u),v=C(a)*r*u
line(v,y,v+C(a)*5*(1-u),y-3+u*5,color,1.6)}
g.restore()}
function lastStand(u){
let st=knightStyle(),stagger=S(pi*clamp(u/.32,0,1)),kneel=smooth((u-.13)/.37),sink=smooth((u-.44)/.28)
let hx=-8*stagger-9*kneel+14*sink,hy=-63+29*kneel+19*sink
let lean=-.31*stagger+.31*kneel+1.18*sink
let blade=.64-.39*stagger+.66*kneel
g.save()
for(let sign of [-1,1]){
let near=sign===1,fold=smooth((u-(near?.235:.125))/.34)
let foot=sign*10+(near?21:-24)*fold,fy=-11+4*fold
let x=hx+sign*3,y=hy+3,dx=foot-x,dy=fy-y,d=Math.max(.1,Math.hypot(dx,dy)),bend=Math.sqrt(Math.max(3,29.8**2-d*d/4))
let kx=x+dx*.5+dy*bend/d,ky=Math.min(-8,y+dy*.5-dx*bend/d)
steelStep(st,x,y,kx,ky,foot,fy,!near,fold*(near?.05:-.83))}
let gx=26-4*stagger+7*kneel,gy=-81+12*kneel
let z={reverse:false,dropped:u>.34}
g.save();g.translate(hx,hy);g.rotate(lean);g.translate(0,60)
profileTorso(st,gx-18*sink,gy-6*sink,blade,z,0,false);g.restore()
if(z.dropped){
let f=smooth((u-.34)/.21),settle=Math.max(0,u-.55)
let bounce=7*Math.abs(S(settle*30))*Math.exp(-14*settle)
let x=hx+C(lean)*gx-S(lean)*(gy+60),y=hy+S(lean)*gx+C(lean)*(gy+60)
g.save();g.translate(x*(1-f)+f*54,y*(1-f)-f*3-bounce)
g.rotate((lean+blade)*(1-f)+pi*.5*f-.025*bounce);bladeArt(st,st.weapon===5?147:134);g.restore()}
fallout((u-.47)/.31,-8,.75,st.trim);fallout((u-.68)/.31,50,.92,st.ice)
g.restore()}
function fallingBody(e,tex,kit,W,H,offset){
let u=e.fallPhase,kind=e.kind,jolt=S(pi*clamp(u/.28,0,1)),down=smooth((u-.16)/.43)
let rebound=S(pi*clamp((u-.56)/.15,0,1))
g.translate(offset,0)
if(kind===1){
let burst=smooth((u-.225)/.29),k=1+burst*.65-jolt*.19
g.drawImage(tex,-W*k/2,-H*(1-burst*.85)/k,W*k,H*(1-burst*.85)/k)
for(let i=0;i<9;i++){
let v=clamp((u-.21-i*.011)/.54,0,1),x=C(i*2.4)*95*v,y=-35*(1-v)-(28+i*5)*4*v*(1-v),r=(6+i%3*3)*S(pi*v)
if(r>.1){g.save();g.translate(x,y)
g.rotate(i+v*5);g.beginPath();g.ellipse(0,0,r*.68,r,0,0,pi*2);g.clip()
g.drawImage(tex,tex.width*.44,tex.height*.59,tex.width*.16,tex.height*.22,-r,-r,2*r,2*r);g.restore()}}
return}
if(kind===0){
let roll=smooth((u-.12)/.5),kick=S(pi*clamp(u/.44,0,1))
g.save();g.translate(-45*roll,-.46*H-21*kick+H*.23*roll-4*rebound)
g.rotate(.26*jolt-.15*roll)
let height=H*(1-.46*roll),pivot=-height*.54+height*.72
g.drawImage(tex,0,0,tex.width,.73*tex.height,-W*.5,-height*.54,W,height*.73)
for(let s of [-1,1]){
g.save();g.translate(0,pivot)
g.transform(1,0,s*(.19*kick+.82*roll),1,0,0)
g.drawImage(tex,s<0?0:tex.width*.5,tex.height*.71,tex.width*.5,tex.height*.29,s<0?-W*.5:0,-height*.01,W*.5,height*.29);g.restore()}
g.restore();fallout((u-.51)/.46,-40,.75);return}
// Knees give way before the centre of mass passes the supporting foot.
let heavy=kind===4||e.boss,front=kind===2||kind===3,dir=front?1:-1
let k=kind==null?.665:.69,m=(k+1)/2
let drop=smooth((u-(heavy?.32:.26))/(heavy?.32:.35))
let tilt=-.34*jolt+dir*(.18*down+1.32*drop-.107*rebound)
let hx=-8*jolt+dir*(H*.13*down+H*.08*drop)
let hy=-H*((1-k)*(1-down)+.105*down)-3*rebound
for(let side of [-1,1]){
let kneeX=hx+side*H*.025+down*H*(front?.14:-.095)
let kneeY=hy*.5-down*H*.04
let footX=side*H*.064*down-dir*H*.165*drop
// A common pelvis transform keeps both upper thighs joined to the cuirass.
function limb(a,b,x,y,X,Y){
let width=W/2,sh=(b-a)*H
g.save();g.translate(x,y);g.transform(1,0,(X-x)/sh,(Y-y)/sh,0,0)
g.drawImage(tex,side<0?0:tex.width/2,(a-.017)*tex.height,tex.width/2,(b-a+.017)*tex.height,side<0?-width:0,-.017*H,width,sh+1);g.restore()}
limb(k,m,hx,hy,kneeX,kneeY);limb(m,1,kneeX,kneeY,footX,0)}
g.save();g.translate(hx,hy);g.rotate(tilt)
g.drawImage(tex,0,0,tex.width,(k+.038)*tex.height,-W/2,-k*H,W,(k+.038)*H+1)
if(kit)sweepRig(kit,e,W,H,k,0,0)
g.restore()
if(kit){
let f=smooth((u-.098)/.42),bounce=6*S(pi*clamp((u-.52)/.13,0,1))
let side=e.vertical>0?-1:1,sz=H*.69
g.save();g.translate((kit.sx-.5)*W+side*(H*.14+46*f),-H*.46*(1-f)-6-bounce)
g.scale(side,1);g.rotate(1.27+f*.3-1.29*S(pi*f)-bounce*.032)
g.drawImage(prop(kit.index),-sz*.5,-sz*.79,sz,sz);g.restore()}
fallout((u-.57)/.42,hx+dir*H*.37,heavy?1.4:1,e.boss?'#c18dff':'#d7c5aa')}
function undertow(u){
let v=smooth((u-.1)/.74)
g.save();g.translate(-13*S(pi*u),-26*S(pi*u));g.rotate(-.27*S(pi*u))
g.beginPath();g.rect(-115,-168,230,168*(1-v));g.clip();coastSprite(7,0,0,131);g.restore()
for(let i=0;i<24;i++){
let j=(i*.618+u)%1,a=i*6.28/24+u*6,r=(21+44*j)*(1-v*.5)
dot(C(a)*r,-156*v-j*63+13*S(a),3*(1-j),'#66e5e3')}
fallout((u-.15)/.75,0,1.2,'#98ebff')}
function lastBreath(u){
let collapse=smooth((u-.36)/.33),lift=S(pi*clamp(u/.36,0,1))
g.save();g.translate(-11*lift,0);g.scale(1+collapse*.09,1+lift*.08-collapse*.55)
creatureFrame(4,0,537,510,460,164,147);g.restore()
for(let k of [0,2,1]){
let j=[0,.21,.105][k],v=smooth((u-.13-j)/.31)
let x=(k-1)*(60+v*12),y=(k===1?-150:-110)*(1-v)-v*(k===1?29:41)-12*lift
g.save();g.translate(x,y);g.rotate((k-1)*(.24+.87*v)-v*.27)
if(v<1)flare(k,0,-8,64+42*v,t*.85,(1-v)*.68)
let size=k===1?101:95
creatureFrame(4,k*512,0,512,526,size,size,0,0,size*.51);g.restore()
fallout((u-j-.39)/.34,x,.95,elColor[k])}}
function steedFall(e){
let u=clamp((e.fall||0)/1.18,0,1),rear=S(pi*clamp(u/.46,0,1)),fall=smooth((u-.23)/.45)
let s=[3,4,5].includes(bearing(e))?-1:1
g.save();g.translate(e.x,e.y)
g.globalAlpha=1-smooth((u-.61)/.36);shadow(s*39*fall,0,91)
g.translate(s*(-28*rear+35*fall),-12*rear-43*fall)
g.rotate(s*(-.38*rear+1.27*fall))
drawSteed({...e,x:0,y:0,walk:false,flash:0});g.restore()
falloutAt(e,u,s)}
function falloutAt(e,u,s){
g.save();g.translate(e.x,e.y);fallout((u-.52)/.48,s*38,1.75,'#86ddff')
for(let i=0;i<21;i++){
let v=(u*1.35+i*.618)%1
dot(S(i*4+v*3)*48+s*63*u,-v*153-27,3*(1-v)*(1-u),'#8affef')}
g.restore()}

function windTree(x,y,j,h,i){
h=Math.round(h/8)*8
g.save();g.translate(x,y);g.transform(1,0,.017*S(t*1.26+x*.008)+.009*S(t*2.17+i),1,0,0)
g.scale(i%2?1:-1,1)
if(!q.north)art(j,0,0,h)
else{
let key=j*10000+h,tex=frosted.get(key)
if(!tex){
let old=g;tex=document.createElement('canvas');tex.width=4*h;tex.height=2*h
g=tex.getContext('2d');g.scale(2,2);art(j,h,h,h)
g.globalAlpha=.66;g.filter='brightness(2) grayscale(1)';art(j,h,h,h);g=old
frosted.set(key,tex)}
g.drawImage(tex,-h,-h,2*h,h)}
g.restore()}
function towerArt(id,x,y,h=456){
let j=id==='bell'?0:id==='beacon'?2:1
g.drawImage(armSheets[21],512*j+2,0,508,1024,x-h*.25,y-h,h*.5,h)
let pulse=.55+.19*S(6*t+x)+.11*S(11*t)
g.save();g.globalAlpha*=pulse
light(x,y-h*(j===2?.78:j===1?.24:.17),j===2?93:54,'#ff9716af')
if(j!==2)light(x,y-h*(j?.8:.59),53,'#ffb74355');g.restore()}
function houseAir(x,y){
if(q.north)return;let h=x===1330||x===2170?542:x===1530||x===1250?493:566
let k=x%3-1
for(let j=0;j<4;j++){
let u=(t*.22+x+j*.25)%1
plume(0,x+k*45+35*u+S(u*6)*4,y-h*.85-u*113,21+53*u,25+48*u,u*1.7,.17*S(pi*u)*g.globalAlpha)}
light(x+4,y-87,56+5*S(x+t*5),'#ffb64440')}

// Render a transition into the static terrain once when a region loads.
function edgeMask(x,y,w,h){
if(!document.body)return
let b=document.createElement('canvas'),W=b.width=Math.ceil(w/3),H=b.height=Math.ceil(h/3)
let ctx=b.getContext('2d'),img=ctx.createImageData(W,H),v=img.data
let seed=31415
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
let d=3*Math.min(i,j,W-1-i,H-1-j)
if(d>178){v[(j*W+i)*4+3]=255;continue}
let ripple=13*S(i*.099+j*.041)+8*C(j*.23-i*.114)+16*C(j*.071+i*.02)+4*S(j+i*.75)
seed=seed*16807%2147483647
v[(j*W+i)*4+3]=255*smooth((d-22+ripple+16*(seed/2147483647-.5))/122)*smooth(d/26)}
ctx.putImageData(img,0,0)
g.save();g.globalCompositeOperation='destination-in'
g.drawImage(b,x,y,w,h);g.restore()}
function townBlend(north){
let x=north?780:1150,y=north?65:0,w=north?1910:1150,h=north?1280:1340
let layer=document.createElement('canvas');layer.width=w;layer.height=h
let old=g;g=layer.getContext('2d');g.translate(-x,-y)
if(north){box(x,y,w,h,landTile(3));box(x,y,w,h,'#1b385d72')}else drawPlaza()
edgeMask(x,y,w,h);g=old;g.drawImage(layer,x,y)}

function snowHome(x,y){
let type=x===1700?1:[950,1340,2400].includes(x)?0:2
let h=[496,482,528][type],w=h*.55
g.drawImage(armSheets[22],type*512+1,0,510,980,x-w/2,y-h,w,h)
light(x,y-h*.39,55+3*S(t*4+x),'#ffb3472a')
light(x-38,y-h*.165,38+3*S(t*6+x),'#ffb4484a')
if(type===1)for(let j=0;j<4;j++){
let u=(t*.21+j*.25)%1
plume(0,x+w*.31+u*52,y-h+10-u*113,26+55*u,31+57*u,u,.25*S(pi*u)*g.globalAlpha)}}
function vambrace(st,ex,ey,x,y){
let r=st.rank,sprite=renderCell(23,r%3*418+1,r>=3?494:87,415,242,st.red)
g.save();g.translate(ex,ey);g.rotate(Math.atan2(y-ey,x-ex))
let len=Math.hypot(y-ey,x-ex)
g.drawImage(sprite,-5,-11,len+6,20);g.restore()}

let cleaveFX=null,waves=[]
function flashWave(x,y,u,r,red=false){
if(u<0||u>=1)return
let radius=Math.max(1,r*(1-(1-u)**2))
g.save();g.translate(x,y);g.scale(1,.68)
g.globalCompositeOperation='lighter'
g.globalAlpha=Math.min(1,u*7,(1-u)*2.1)
let wave=g.createRadialGradient(0,0,0,0,0,radius)
wave.addColorStop(0,red?'#ff050a85':'#ffc83a54')
wave.addColorStop(.71,red?'#f0081e52':'#f3bf2509')
wave.addColorStop(.91,red?'#ff271883':'#ffb81b26')
wave.addColorStop(.945,red?'#ff8923ba':'#ffffa4a8')
wave.addColorStop(1,'transparent')
dot(0,0,radius,wave)
light(0,-45,radius*.92,red?'#ff220874':'#ffda5050')
g.restore()}
function goldenThrow(){
let b=hammer,d=Math.hypot(b.target.x-b.x,b.target.y-b.y)
let u=clamp(1-d/b.range,0,1),arm=smooth(1-b.delay/.13)
let x=b.x,y=b.y-76-12*arm-14*S(pi*u)+47*u
let angle=Math.atan2(b.target.y-b.y+u*20,b.target.x-b.x)
shadow(b.x,b.y,16)
g.save();g.translate(x,y);g.rotate(angle)
let length=clamp(u*b.range+12,12,105)
g.save();g.globalCompositeOperation='lighter'
let trail=g.createLinearGradient(-length,0,6,0)
trail.addColorStop(0,'#ffb61800');trail.addColorStop(.73,'#ffd64b9d');trail.addColorStop(1,'#fff3b4')
g.fillStyle=trail;g.beginPath();g.moveTo(-length,0);g.lineTo(0,-12);g.lineTo(9,0);g.lineTo(0,12);g.fill()
for(let i=0;i<17;i++){let f=(t*4+.618*i)%1,l=length*f,v=S(i*132)*(7+9*f)
g.globalAlpha=.83*(1-f);line(-l,v,-l-13,v*1.09,'#ffe87e',1.8)}
g.restore()
g.save();g.rotate(t*13);g.drawImage(prop(3),-20,-10,40,40);g.restore()
g.globalCompositeOperation='lighter';light(0,0,39,'#ffb113ee');light(-8,0,26,'#ffda4bda');light(0,0,15,'#fffed6')
g.restore()}
function battleLight(){
if(hammer)goldenThrow()
if(shock){
let u=shock.age/.56,{x,y}=shock
flashWave(x,y,u,154)
if(u<.68){
g.save();g.translate(x,y-38);g.globalCompositeOperation='lighter';g.globalAlpha=clamp((.68-u)*3,0,1)
light(0,0,105,'#ffee83f0')
for(let i=0;i<10;i++){
let a=i*2.4,r=34+u*103,z=S(8*a+u*30)
g.beginPath();g.moveTo(0,4)
for(let j=1;j<=6;j++){let v=r*j/6
g.lineTo(C(a)*v+S(j*35+a*3+u*23)*7,S(a)*v*.72-12+z*C(j*4)*6)}
g.strokeStyle=i%2?'#ffdc62':'#ffffd7';g.lineWidth=i%2?2.3:1.55;g.stroke()}
g.restore()}}
if(cleaveFX){
let {x,y,a,time,red}=cleaveFX,u=(t-time)/.28
if(u>=1)cleaveFX=null
else if(u>=0){
g.save();g.translate(x,y-47);g.rotate(a);g.scale(1,.76)
g.globalCompositeOperation='lighter';g.globalAlpha=.76*(1-u)
let reach=32+smooth(u)*145
for(let j=0;j<12;j++){
g.lineWidth=1+j*.29;g.strokeStyle=j<2?'#fff5b9':red?'#fc430f38':'#fdb94d32'
g.beginPath();g.arc(0,0,reach-j*2,-1.23+u*.44,1.1);g.stroke()}
g.restore()}}
while(waves.length&&t-waves[0][2]>.68)waves.shift()
for(let [x,y,when,type] of waves){
if(type===3){flashWave(x,y,(t-when)/.54,182,true);continue}
let u=(t-when)/.68
flashWave(x,y,u,128)
for(let j of [-1,1])plume(3,p.x+j*39*u,p.y-52-30*u,j*68,98,j*.32,.56*S(pi*u))}
if(q.ward>0){
let x=p.x,y=p.y-168
light(x,y,16,'#ebac22a0')
poly('#f8df99',x-7,y-6,x+7,y-6,x+6,y+2,x,y+8,x-6,y+2)
poly('#b87017',x-4,y-4,x+4,y-4,x+4,y+1,x,y+5,x-4,y+1)}
if(q.meta>0){
g.save();g.globalCompositeOperation='lighter';light(p.x,p.y-70,72,'#e210062b')
for(let j=0;j<10;j++){let u=(t*.73+j*.618)%1,x=p.x+S(j*12.1+t)*39,y=p.y-121*u
g.globalAlpha=S(pi*u)*.8;line(x,y,x+1,y+4,'#ff5617',1.3)}
g.restore()}
for(let e of foes)if(e.stun>0){
let y=e.y-(e.hydra?208:e.rider?186:117)
for(let j=0;j<3;j++){let a=t*7+j*2.094
light(e.x+17*C(a),y+5*S(a),8,'#f8ae43');dot(e.x+17*C(a),y+5*S(a),2,'#fff6d8')}}}
function aimHammer(){
let [x,y]=toWorld(...mouse),e=pickEnemy(x,y)
if(e){x=e.x;y=e.y}
let inReach=Math.hypot(x-p.x,y-p.y)<=530
g.save()
g.lineWidth=1.5
g.beginPath();g.arc(p.x,p.y,530,0,2*pi);g.strokeStyle='#e7d99488';g.stroke()
if(mouse[1]<414){
g.beginPath();g.arc(x,y,154,0,2*pi)
g.fillStyle=inReach?'#ffcd5311':'#c0463215';g.fill()
g.strokeStyle=!inReach?'#ff845d':e?'#fff5b3':'#ccb96fa0';g.stroke()
g.beginPath();g.moveTo(p.x,p.y);g.lineTo(x,y);g.stroke()}
g.restore()}

// The front atlas already includes interlocked steel gauntlets. Place the hilt underneath those pixels.
function nativeGrip(st,gx,gy){
let {body,dx,base,w,h}=heroCell(0,st.rank,st.red)
g.save();g.scale(-.285,.285)
g.beginPath();g.ellipse(0,1,37,27,.31,0,2*pi);g.clip()
g.drawImage(body,dx-gx,-base-gy,w,h);g.restore()}

// Collision, map and masonry share all entrances, including the two east roads of Belograd.
const forts=[
{left:1150,right:2300,end:1328,open:[[430,610],[390,570]],south:[1867,2032]},
{left:780,right:2690,end:1345,open:[[645,815],[613,797]],south:[1570,1870]}]
function fort(){return forts[+!!q.north]}
function nearFort(x,y){
let {left,right,end}=fort()
return q.north&&y<152&&x>left-40&&x<right+40||y<end+54&&(Math.abs(x-left)<82||Math.abs(x-right)<82)||x>left-65&&x<right+65&&Math.abs(y-end)<70}
function wallGrid(solid){
let {left,right,end,open,south}=fort()
for(let [i,x] of [left,right].entries()){
let [a,b]=open[i];solid(x-32,0,64,a);solid(x-32,b,64,end-b)}
if(q.north)solid(left,0,right-left,99)
solid(left,end-23,south[0]-left,45);solid(south[1],end-23,right-south[1],45)}
function fortTower(x,y,k,small){if(!small&&(x>cam+960/zoom+80||x<cam-80||y<cy-7||y>cy+414/zoom+252))return
let h=small?165:247,w=h*.58
let n=2*(+!!q.north)+(k&1)
g.save()
if(!small&&p.y<y&&p.y>y-h&&Math.abs(x-p.x)<46)g.globalAlpha=.52
g.drawImage(armSheets[26],n*362+38,611,290,473,x-w/2,y-h,w,h)
if(!small&&g.globalAlpha>.4){
for(let j of [-1,1])light(x+j*w*.36,y-h*.686,40+5*S(t*7+x+j),'#ff962664')}
g.restore()}
function ramparts(small=false){
let {left,right,end,open,south}=fort(),winter=!!q.north
if(winter&& (small||cy<122)){
let span=(right-left)/4,height=small?98:183
for(let i=0;i<4;i++){
let x=left+i*span
if(!small&&(x+span<cam||x>cam+960/zoom))continue
g.drawImage(armSheets[26],7,303,1429,298,x-2,100-height,span+4,height)
if(!small)for(let f of [.18,.52,.86])light(x+span*f,33,38+5*S(t*5+f*62),'#ff9b344b')}
for(let i=0;i<=4;i++)fortTower(left+i*span,106,i,small)}
for(let [i,x] of [left,right].entries()){
if(!small&&(x<cam-90||x>cam+960/zoom+90))continue
let [a,b]=open[i]
for(let [start,stop] of [[0,a],[b,end]]){
if(winter&&start===0)start=90
let n=Math.max(1,Math.round((stop-start)/286)),height=(stop-start)/n
for(let j=0;j<n;j++){
let y=start+j*height
if(!small&&(y>cy+414/zoom+4||y+height<cy-15))continue
g.drawImage(armSheets[25],winter?775:286,273,194,924,x-(winter?56:40),y-2,winter?112:80,height+4)}
for(let j=1;j<=n;j++){
let y=start+j*height
if(small||y>=cy-5&&y<cy+414/zoom+252)fortTower(x,y,j,small)}
}}
if(!small&&(end>cy+414/zoom+254||end+24<cy||right+90<cam||left-90>cam+960/zoom))return
for(let [start,stop] of [[left,south[0]],[south[1],right]]){
let len=stop-start,h=small?85:172
let n=Math.max(1,Math.round(len/525)),dx=len/n
for(let i=0;i<n;i++){
let x=start+i*dx;g.save()
if(!small&&(x>cam+960/zoom+20||x+dx<cam-20)){g.restore();continue}
if(!small&&p.y<end&&p.y>end-h-92&&p.x>x-60&&p.x<x+dx+60)g.globalAlpha=.24
g.drawImage(armSheets[26],7,winter?303:1,1429,winter?298:295,x-3,end-h,dx+6,h)
g.restore()}
for(let i=0;i<=n;i++)fortTower(start+i*dx+(i===0?36:i===n?-36:0),end+10,i,small)}}
function compassPlayer(x,y){
g.save();g.translate(x,y);g.rotate(p.angle||0);g.beginPath();g.moveTo(6.6,0);g.lineTo(-4.3,-4.4);g.lineTo(-2.2,0);g.lineTo(-4.3,4.4);g.closePath()
g.lineWidth=2;g.strokeStyle='#021015';g.stroke();g.fillStyle='#82ffcc';g.fill();g.restore()}
function poiGlyph(id,x,y,scale=1){
g.save();g.translate(x,y);g.scale(scale,scale)
dot(0,0,5,'#050b13')
if(entryKind[id]===5){g.strokeStyle='#62f7ff';g.lineWidth=1.5;g.beginPath();g.arc(0,0,3.2,0,pi*2);g.stroke();dot(0,0,1,'#b7faf9')}
else{poly('#ffba69',-4,-2,4,-2,0,3.7);line(-3,-3.6,3,-3.6,'#ffe7bb',1)}
g.restore()}
function chart(){
if(terrain)return terrain
let original=g,keep=seed
terrain=document.createElement('canvas');terrain.width=3360;terrain.height=720
g=terrain.getContext('2d');g.scale(.4,.4)
if(ground&&!q.depth)g.drawImage(ground,0,0)
else stones()
for(let j=0;j<8;j++){
g.drawImage(lake,0,0,2172,334,j*1086,-116,1087,207)
g.drawImage(lake,0,397,2172,327,j*1086,1685,1087,178)}
for(let r of roads){
path(r,'#29190f52',59)
path(r,q.north?'#abc6d577':'#b7925875',45)
path(r,q.north?'#f6ebe38c':'#f1cc889c',18)}
for(let [x,y] of crags)coastSprite(6,x,y,134)
for(let [x,y,j,h,i] of grove){
g.save();g.translate(x,y);g.scale(1,.31);dot(6,0,61,'#01070ea1');g.restore()
windTree(x,y,j,Math.round(h*.94),i)}
for(let [x,y] of yards){box(x-150,y-95,300,190,'#282924');rim(x-150,y-95,300,190)
for(let dx of [-91,0,91])art(13,x+dx,y+18,85)}
for(let [x,y] of blocks){
shadow(x,y,117)
if(x===(q.north?2040:1690))art(10,x,y,134)
else if(!q.north&&x>=2450)towerArt(x===5650?'beacon':x===2450?'bell':'tower',x,y,236)
else{
let j=x===1330||x===2170?0:x===1530||x===1250?1:2
if(q.north)g.drawImage(armSheets[22],((x===1700?1:x===950||x===1340||x===2400?0:2)*512),0,512,980,x-94,y-197,188,209)
else g.drawImage(houses,[0,437,864][j],0,[437,425,448][j],1180,x-93,y-194,186,207)}}
ramparts(true)
for(let [,x,y,id] of places){
if(id in eastArt)coastSprite(eastArt[id],x,y,120)
if(id==='pool'){g.save();g.beginPath();g.ellipse(x,y,155,90,0,0,pi*2);g.clip();g.drawImage(lake,0,0,450,154,x-160,y-96,320,192);g.restore()}
if(entryKind[id]!=null)entryTile(entryKind[id],x,y,185)
if(id==='crypt'||id==='altar')art(11,x,y,171)
if(id==='fire'||id==='camp'){light(x,y,83,'#ffb237a1');art(7,x,y,101)}}
let grad=g.createLinearGradient(0,0,0,1800)
for(let [v,k] of [[0,'#0005127a'],[.19,'#00051200'],[.79,'#00051200'],[1,'#00051296']])grad.addColorStop(v,k)
box(0,0,8400,1800,grad);g=original;seed=keep;return terrain}

function arenaFloor(){
let size=1280
g.drawImage(armSheets[28],AX-size/2,AY-size/2,size,size)
g.save();g.translate(AX,AY)
for(let i=0;i<8;i++){
let a=i*pi/4,x=600*C(a),y=573*S(a)-12
if(x+AX<cam-90||x+AX>cam+960/zoom+90||y+AY<cy-90||y+AY>cy+540/zoom+90)continue
light(x,y,82+8*S(i+t*6),'#ff991f75')
for(let j=0;j<4;j++){let v=(t*.57+j*.239+i)%1
dot(x+S(12*v+i+j)*v*18,y-v*48,1.9-v,'#ffb853df')}}
g.restore()}
function ringMini(){
g.drawImage(armSheets[28],10,424,106,106);rim(10,424,106,106)
for(let a of [p,duel]){
let x=63+(a.x-AX)*106/1280,y=477+(a.y-AY)*106/1280
if(a===p)compassPlayer(x,y);else{dot(x,y,5,ink);dot(x,y,3.8,'#ff6355')}}
label('Врата',164,454,16,gold);label('Удар '+mitigated(800)+' HP',164,480,13,'#ff9887');label('Выход закрыт',164,507,12,'#c7d2d7')}
function floorMap(x,y,w,h){
let big=w>300
g.drawImage(armSheets[q.north?29:30],110,124,1316,776,x,y,w,h)
rim(x,y,w,h)
let X=a=>x+(a-740)*w/1840,Y=a=>y+(a-380)*h/1080
g.save();g.beginPath();g.rect(x,y,w,h);g.clip()
g.strokeStyle='#e7e1d775';g.lineWidth=1;g.strokeRect(X(cam),Y(cy),w*960/zoom/1840,h*414/zoom/1080)
for(let e of foes){dot(X(e.x),Y(e.y),e.hydra?6:4,ink);dot(X(e.x),Y(e.y),e.hydra?4.7:2.6,e.hydra?'#ff8b38':'#ff514a')}
for(let [,a,b,id] of places){
let u=X(a),v=Y(b),left=id==='escapeCave'
if(big){
entryTile(left?4:3,u,v+18,66)
label(left?'Выход':foes.length?'Закрыто':'Дальше',u+(left?16:-16),v+39,14,gold)}
else {gem(u,v,5,ink);gem(u,v,3.5,left?'#e1fff6':gold)}}
compassPlayer(X(p.x),Y(p.y))
g.restore()
let name=q.north?'Галерея стужи':'Тайник'
label(name+'   '+q.depth+'/'+(q.north?20:3),x+w/2,y+19,15)}
function vaultCam(){
if(!q.depth)return
let x=clamp(p.x-480/zoom,534,Math.max(534,2786-960/zoom))
let y=clamp(p.y-(q.depth===20?264:232)/zoom,100,Math.max(137,1703-414/zoom))
cam=panX=x;cy=panY=y}
let detonation=null,hallKey=''
const fxCache=new Map()
function paintHall(){
let key=(q.north?'ice':'crypt')+Math.floor((q.depth-1)/4)
if(!ground||key!==hallKey){
hallKey=key
ground=document.createElement('canvas');ground.width=2016;ground.height=1350
let old=g;g=ground.getContext('2d')
g.drawImage(armSheets[q.north?29:30],0,0,2016,1350)
box(0,0,2016,1350,q.north?'#05101e30':'#140e1233')
if(q.north)light(1008,675,555,['#4dc8ff26','#30cb912a','#7f6df333','#db922c33','#ff4b3e31'][Math.floor((q.depth-1)/4)])
let fade=g.createRadialGradient(1008,675,475,1008,675,1160)
fade.addColorStop(0,'#00000000');fade.addColorStop(1,'#0104128a');box(0,0,2016,1350,fade)
g=old}
let x=589,y=208,w=2142,h=1424
if(cam<x||cy<y||cam+960/zoom>x+w||cy+414/zoom>y+h)box(cam,cy,960/zoom,540/zoom,'#030610')
g.drawImage(ground,x,y,w,h)}
function vaultDecor(){
if(!q.depth)return
let shade=q.north?'#98ddffad':'#ffac55b5'
for(let j=0;j<14;j++){
let x=771+((j*351.7+q.depth*65)%1780),y=1440-(j*811+t*31)%1060
if(x>=cam&&x<=cam+960/zoom&&y>cy&&y<cy+414/zoom)dot(x+5*S(t+j),y,1+j%2,shade)}}
function essence(i){
if(fxCache.has(i))return fxCache.get(i)
let row=Math.floor(i/3),col=i%3,src=armSheets[31],y=[0,463,724][row],h=[416,245,518][row]
let b=document.createElement('canvas'),ctx=b.getContext('2d')
b.width=row===1?184:330;b.height=row===1?112:330
ctx.drawImage(src,col*418+1,y,416,h,0,0,b.width,b.height)
// Store the additive art as premultiplied transparent sprites to avoid a full layer per glow.
if(document.body){
let pix=ctx.getImageData(0,0,b.width,b.height),v=pix.data
for(let n=0;n<v.length;n+=4){
let a=Math.max(v[n],v[n+1],v[n+2])
if(a<12){v[n+3]=0;continue}
v[n+3]=a;v[n]*=255/a;v[n+1]*=255/a;v[n+2]*=255/a}
ctx.putImageData(pix,0,0)}
fxCache.set(i,b);return b}
function flare(i,x,y,r,spin,alpha=1,stretch=1){
g.save();g.translate(x,y);g.rotate(spin);g.globalAlpha=clamp(alpha,0,1)
g.drawImage(essence(i),-r,-r*stretch,r*2,r*2*stretch);g.restore()}
function elementCrown(e,k,active){
flare(k,0,-8,active?92:65,t*[.46,-.32,1.84][k]+k,active?.91:.49)}
function headGlow(k,active){
if(active)flare(6+k,0,17,26+6*S(15*t),0,.87)
else dot(0,17,2,elColor[k])}
function vaultFX(){
if(!q.depth)return
for(let e of foes)if(e.wind){
let z=e.wind,k=e.element,col=elColor[k],u=clamp(1-z.left/1.55,0,1)
dot(z.x,z.y,126,col+'30')
flare(k,z.x,z.y,152,t*[.75,-.3,1.6][k],.8)
g.save();g.translate(z.x,z.y)
g.strokeStyle=col;g.lineWidth=1.5;g.beginPath();g.arc(0,0,126,0,pi*2);g.stroke()
g.lineWidth=3.5;g.strokeStyle='#fff4c9';g.beginPath();g.arc(0,0,126,-pi/2,-pi/2+2*pi*u);g.stroke()
g.restore()}}
function elementBurst(){
for(let e of foes)if(e.wind){
let k=e.element,u=1-e.wind.left/1.55,col=elColor[k]
let flip=e.vertical&&!e.slant?1:e.f||1
let hit=foeSwing(e),uStep=(e.motion||0)*S((e.phase||0)*pi/4)
let x=e.x+flip*1.23*((k-1)*60+4*S(t*3+k)+hit*20)
let y=e.y+1.23*((k===1?-150:-110)+5*S(t*2.8+k*3)+hit*18-2.6*uStep*uStep+S(t*3)*1.3)
let dx=e.wind.x-x,dy=e.wind.y-y
if(u>.57){
let f=clamp((u-.57)/.43,0,1),h=k===2?40:71
let X=x+dx*f,Y=y+dy*f-h*S(pi*f),a=Math.atan2(dy-h*pi*C(pi*f),dx)
let len=Math.min(168,35+Math.hypot(X-x,Y-y))
g.save();g.translate(X,Y);g.rotate(a)
g.drawImage(essence(3+k),-len*.92,-35,len,70);g.restore()}
else flare(6+k,x,y,10+u*50,t,.99)
}
if(!detonation)return
let {x,y,kind:k,at}=detonation,u=(t-at)/.68
if(u>=1){detonation=null;return}
let rise=smooth(u*3.1)
flare(k,x,y,117+u*68,t*(k===2?3:.6),1-u)
flare(6+k,x,y-(k===2?104:24)*rise,(k===2?108:147)*(.28+.74*rise),k===2?.06*S(u*9):.24*u,1-u*u,k===2?1.32:1)
g.save();g.globalAlpha=(1-u)**2
for(let j=0;j<12;j++){
let a=j*2.399+u*(k===2?3:.12),r=(91+61*S(71*j))*Math.sqrt(u)
let X=x+C(a)*r,Y=y+S(a)*r*.77-S(pi*u)*(k===2?141:85)
line(X,Y,X+C(a)*12,Y+S(a)*8,elColor[k],k===1?3:1.6)}
g.restore()}

const entryKind={burrow:0,hollow:1,deep:2,nextFloor:3,escapeCave:4,pier:5,return:5}
function entryTile(kind,x,y,h){
let cell=renderCell(27,kind%3*512+1,kind>=3?511:0,509,kind>=3?509:501)
g.drawImage(cell,x-h*.5,y-h,h,h)}
function drawEntry(id,x,y,goal){
let k=entryKind[id],portal=k===5,h=[204,226,256,151,154,260][k]
if(x<cam-h||x>cam+960/zoom+h||y<cy-20||y>cy+540/zoom+h+70)return
let sealed=id==='deep'&&q.story<saga.length||id==='nextFloor'&&foes.length||id==='pier'&&!q.ep
let exit=q.depth===(q.north?20:3)
let name=({pier:q.knightWon?'Белоград':'Врата клятвы',return:'Вельград',deep:'Галерея стужи · 20 этажей',hollow:'Склеп · 3 этажа',burrow:'Нора · 3 этажа',escapeCave:'Выход',nextFloor:sealed?'Закрыто':exit?'Завершить':'Этаж '+(q.depth+1)})[id]
g.save();shadow(x,y,h*.49)
if(p.y<y&&p.y>y-h&&Math.abs(p.x-x)<h*.43)g.globalAlpha=.31
if(sealed)g.globalAlpha*=.63
entryTile(k,x,y,h)
if(portal&&!sealed){
let cy=y-.45*h
g.save();g.translate(x,cy);g.globalCompositeOperation='lighter'
g.beginPath();g.arc(0,0,h*.179,0,2*pi);g.clip()
g.rotate(-t*1.6);g.globalAlpha*=.53;entryTile(5,0,.45*h,h);g.restore()
light(x,cy,81+S(t*4)*12,'#08efe15a')
for(let i=0;i<18;i++){
let u=(t*.35+i*.618)%1,a=t*1.8+i*7,r=65*(1-u)
dot(x+C(a)*r,cy+S(a)*r,1.3,'#cefdfa')}}
else if(k<3&&!sealed){
light(x+(k===0?66:0),y-h*.42,51+S(t*5)*5,k===2?'#37c7f688':'#ff922250')}
g.restore()
let yy=y-h-9
if(id==='pier'){box(x+118,y+8,220,23,'#060d18ec');label(keyName('KeyT')+'   ·   Переправа к маяку',x+228,y+25,14,gold)}
if(goal)gem(x,yy-25,8,'#ffcb71')
label(name,x,yy,16,sealed?'#baafb5':gold)}
function passage(kind){crownMessage=null;
prints.length=fallen.length=0;lastStep=detonation=null
let b=document.createElement('canvas');b.width=960;b.height=540
b.getContext('2d').drawImage(c,0,0,960,540)
veil={b,kind,at:t}}
function paintTransition(){
if(!veil)return
let {b,kind,at}=veil,u=(t-at)/(kind?.83:.35)
if(u>=1){veil=null;return}
let warp=kind==='cross'||kind==='horse',red=kind==='horse',down=kind==='descend'
let f=smooth(u),v=S(pi*u),k=1+f*(kind?.21:.07)
g.save();g.globalAlpha=1-smooth(u*1.6)
g.drawImage(b,480*(1-k),245*(1-k),960*k,540*k)
g.globalAlpha=v*.79
box(0,0,960,540,warp?(red?'#260e0e':'#041b26'):'#06070b')
if(warp){
g.translate(480,224)
let r=42+690*f,glow=red?'#ff8146':'#9bfff4'
flare(red?0:2,0,0,r,t*1.8,v)
g.globalAlpha=v
g.strokeStyle=glow;g.lineWidth=1.5
for(let d of [.63,.68,.82]){
g.beginPath();g.arc(0,0,d*r,0,pi*2);g.stroke()}
g.rotate(f*1.7)
for(let i=0;i<36;i++){g.rotate(pi/18)
gem(0,-.75*r,Math.min(12,r*.047),i%3?glow:gold)
let a=r*(.84+.18*S(33*i))
line(0,-a,0,-a*(1+.35*v),glow,1.3)}
light(0,0,170+v*245,red?'#ffbb666a':'#d7ffff92')}
else if(kind){
let cy=220+(down?-1:1)*58*f
g.globalAlpha=v;let shade=g.createRadialGradient(480,cy,22,480,cy,500)
shade.addColorStop(0,'#00000000');shade.addColorStop(1,'#010308')
box(0,0,960,540,shade)
for(let i=0;i<56;i++){
let j=(f+i*.618)%1,x=480+S(i*71)*(125+320*j),y=cy+(down?1:-1)*(j-.5)*640
line(x,y,x+(x-480)*.026,y+(down?12:-12),q.north?'#a6e2fcaa':'#faa251ac',1+i%2)}
let text=down?(q.north?'Галерея стужи':'Тайник')+'   ·   '+q.depth+' этаж':q.north?'Белый предел':'Долина пепла'
label(text,480,239,28,'#ffe7be');line(362,256,598,256,'#b29863',1);gem(480,256,5,gold)}
g.restore()}

// Three arcs share the same impact marker at 0.31 in a 0.61 clip.
const strokeKeys=[
 // load angle, finish, hip twist, front step, hand travel on load/release, change in stance
 [-.41,1.05,-.13,.14,9,-14,0,9,-3,3,4],
 [1.23,-.88,.17,-.16,7,3,17,7,-24,8,-2],
 [-1.47,1.37,-.16,.22,13,-7,-43,10,5,1,7]]
function strokePose(a,portrait=false){
let id=a.stroke||0,k=strokeKeys[id],u=!portrait&&a.cd>0?.61-a.cd:0
let cut=smooth((u-[.193,.222,.2][id])/[.175,.199,.171][id]),wind=smooth(u/.225)*(1-cut),drive=cut*(1-smooth((u-.399)/.211))
let speed=S(pi*cut),blend=i=>k[i]*wind+k[i+1]*drive
return {cross:id===0?wind+drive:0,arc:blend(0)-(id===1?-1:1)*.12*S(pi*clamp((u-.369)/.09,0,1)),lean:blend(2),step:k[4]*drive-3*wind,reach:k[5]*wind+k[7]*drive+speed*12,
lift:k[6]*wind+k[8]*drive-speed*3,drop:blend(9),wind,drive,reverse:id===1}}
function profileTorso(st,gx,gy,angle,z,age,swing){
let {body,dx,base,w,h}=heroCell(2,st.rank,st.red)
function part(points){
g.save();g.beginPath()
for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
g.closePath();g.clip();g.drawImage(body,dx*.285,-base*.285,w*.285,h*.285);g.restore()}
let col=[1,0,1,2,0,1][st.rank],fist=renderCell(23,418*col+9,860,404,358,st.red)
function arm(far){
let v=far?-5:10,x=gx-S(angle)*v,y=gy+C(angle)*v
let ax=far?7:-5,ay=-96,dx=x-ax,dy=y-ay,d=Math.max(.1,Math.hypot(dx,dy))
let bend=Math.sqrt(Math.max(4,21*21-.25*d*d))*(far?.75:1)
let ex=ax+dx*.44-dy*bend/d,ey=ay+dy*.44+dx*bend/d
steelArm(st,ex,ey,x-4*(x-ex)/Math.max(1,Math.hypot(x-ex,y-ey)),y-4*(y-ey)/Math.max(1,Math.hypot(x-ex,y-ey)))
}
arm(true)
// Keep the breastplate, crest, cloak and skirts. The baked arm and fists are outside both cuts.
let [brow,neck,chest,waist]=[
 [354,137,324,311],[827,149,797,787],[1311,151,1294,1283],
 [368,124,343,333],[831,122,812,794],[1337,124,1303,1284]][st.rank]
let axis=[285,771,1251][st.rank%3],X=x=>(x-axis)*.285,Y=y=>(y-base)*.285
let front=X(chest),edge=X(waist),chin=X(brow),collar=Y(neck)
part([-91,-160,chin,-160,chin,collar-1,front,collar+1,front,-79,edge,-66,
edge,-57,8,-49,2,-36,-8,-48,-26,-44,-72,-30,-90,-43])

if(!z.dropped){g.save();g.translate(gx,gy);trailBlade(st,age,swing,angle,z.reverse)
g.rotate(angle);if(z.cross)g.scale(1,1-.42*z.wind);bladeArt(st,st.weapon===5?147:134);g.restore()}
arm(false)
// The near pauldron covers the upper arm seam.
let cx=[-1,-6,-5,-6,-6,-5][st.rank],cy=st.rank<3?-91:-96
part([cx-16,cy-11,cx+3,cy-13,cx+13,cy-5,cx+8,cy+4,cx-3,cy+11,cx-13,cy+6])
g.save();g.translate(gx,gy);g.rotate(angle)
if(!z.dropped){line(0,-10,0,18,'#211b23',4);line(-1,-10,-1,18,'#866944',1)}
for(let v of [-5,10]){
g.save();g.translate(0,v);if(v<0)g.scale(-1,1)
g.drawImage(fist,-7.8,-6.1,14.4,12.2);g.restore()}
g.restore()}

// A moving air band followed on contact by a low thump and inharmonic steel overtones.
function greatSound(contact,target){
if(!ac||!volumes[0])return
let id=p.stroke||0,r=p.tone??.5,detune=.94+.12*r,v=volumes[0],now=ac.currentTime
if(!contact){
let len=.123*(p.cycle||.83)/.61
let start=[530,260,660][id]*detune,peak=[1790,2380,1340][id]*detune
if(!noise)note(450,90,.16,v*.22,'noise')
let source=ac.createBufferSource(),bp=ac.createBiquadFilter(),env=ac.createGain()
source.buffer=noise;bp.type='bandpass';bp.Q.value=1.1
bp.frequency.setValueAtTime(start,now);bp.frequency.exponentialRampToValueAtTime(peak,now+len*.8)
bp.frequency.exponentialRampToValueAtTime(130,now+len+.14)
env.gain.setValueAtTime(.0001,now);env.gain.linearRampToValueAtTime(v*.64,now+len*.83)
env.gain.exponentialRampToValueAtTime(.0001,now+len+.15)
source.connect(bp).connect(env).connect(ac.destination)
source.start(now,r*.42);source.stop(now+len+.16)
note(270*detune,54,len+.15,v*.38,'noise')
return}
let clang=target?.kind===0||target?.kind===1?.36:1
let root=[384,468,279][id]*detune*(r>.5?1:.81)
note([132,155,105][id],37,.39,v*.49)
note(1000,84,.27,v*.58,'noise')
note(5700,870,.093,v*.52*clang,'noise')
for(let [n,k] of [1,2.38,4.14,6.51,8.93].entries()){
let f=root*k;note(f,f*.989,(.62-.077*n)*clang+.08,v*clang*[.084,.11,.07,.046,.023][n],'sine',.003*n)}
if(r>.5)note(root*3.47,root*3.41,.4,v*.072*clang,'sine',.078)
else note(310,98,.19,v*.35,'noise',.082)
note(820*detune,129,.21,v*.49,'noise',.043+r*.027)
if(id===2)note(85,31,.49,v*.28,'sine',.054)}


function loop(now){let d=Math.min(.05,(now-last)/1000);last=now;t+=d;if(mode==='play')update(d);frame();requestAnimationFrame(loop)}
let last=performance.now()
const loader=document.getElementById('loader')
const resources=[nature,atlas,stone,demon,sellers,cast,lake,panorama,houses,portraits,roomsImage,itemsImage,tides,plumes,steed,rift,still,...armSheets]
let loaded=0
Promise.all(resources.map(im=>im.decode().then(()=>{loader.textContent='Загрузка долины · '+(++loaded)+' / '+resources.length}))).then(()=>{loader.remove();last=performance.now();requestAnimationFrame(loop)}).catch(()=>{loader.textContent='Ошибка загрузки. Обновите страницу.'})
