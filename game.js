
let c=document.querySelector('canvas'),g=c.getContext('2d'),pi=Math.PI,S=Math.sin,C=Math.cos,gold='#f4d699',ink='#080e18';
function box(x,y,w,h,k){g.fillStyle=k;g.fillRect(x,y,w,h)}
function dot(x,y,r,k){g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
function poly(k,...a){g.fillStyle=k;g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.fill()}
function line(x,y,X,Y,k,w=1){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function label(s,x,y,n,k=gold,a='center'){g.font=n+'px Valley,serif';g.textAlign=a;g.fillStyle=k;g.fillText(s,x,y)}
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
g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low'
drawHD(scaled(i>=12?nature:atlas,a,b,c,d,w,h),Math.round(-w/2),-h);g.restore()}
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
function drawHD(b,x,y){g.drawImage(b,x,y,b.logicalW,b.logicalH)}
function scaled(img,x,y,w,h,W,H){
let key=[img===atlas?1:img===houses?2:img===melee?3:img===demon?4:img===diagonal?6:img===ascended?7:img===sigils?8:img===itemsImage?9:img===stone?10:img===visages?11:img===flight?12:img===airborne?13:img===tides?14:img===plumes?15:img===steed?16:img===rift?17:img===dualist?18:img===still?19:5,x,y,w,h,W,H].join()
if(!cache.has(key)){
let b=document.createElement('canvas'),ratio=c.width>970?2:1;b.width=Math.round(W*ratio);b.height=Math.round(H*ratio);b.logicalW=W;b.logicalH=H
let h2=b.getContext('2d');h2.imageSmoothingQuality='high';h2.drawImage(img,x,y,w,h,0,0,b.width,b.height);if(img===steed||img===rift)cutMatte(h2,b.width,b.height);cache.set(key,b)}
return cache.get(key)}
let plazaHD;function terrainLayer(){
if(!ground){
ground=document.createElement('canvas');ground.width=8400;ground.height=1800
let prev=g;g=ground.getContext('2d');stones();seed=76
for(let i=0;i<17500;i++){let x=rand()*8400,y=rand()*1790;line(x,y,x+8,y-2,'#97bbb12b',2)}
g=prev}
let w=Math.min(8400-cam,960/zoom),y=Math.max(0,cy),h=Math.min(1800,cy+540/zoom)-y
if(h>0)g.drawImage(ground,cam,y,w,h,cam,y,w,h)
if(c.width>970&&cam<2300&&cam+w>1150&&y<1040){
if(!plazaHD){
plazaHD=document.createElement('canvas');plazaHD.width=2300;plazaHD.height=2080
let prev=g;g=plazaHD.getContext('2d');g.scale(2,2);g.translate(-1150,0);drawPlaza();g=prev}
let l=Math.max(cam,1150),W=Math.min(cam+w,2300)-l,H=Math.min(y+h,1040)-y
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
drawHD(scaled(houses,[0,437,864][i],0,widths[i],1180,220,H),x-110,y-H)}
function actor(a,enemy){
let {x,y,f}=a;if(enemy){if(a.vertical)f=1}else f=[3,4,5].includes(bearing(a))?-1:1
shadow(x,y,48)
g.save();g.translate(x,y);g.scale(f,1)
if(a.flash>0){light(0,-53,73,'#ff3309ce');for(let i=0;i<8;i++){let r=15+(.15-a.flash)*270;line(C(i*2.4)*r,-53+S(i*2.4)*r,C(i*2.4)*(r+14),-53+S(i*2.4)*(r+14),'#ff6037',2)}}if(a.flash>0)g.filter='brightness(2.5)'
if(enemy&&a.boss){light(0,-62,104,'#b52aff8f');g.scale(1.23,1.23)}
if(enemy&&a.warden){
let y=4*S(t*4)-6
if(a.w>0){g.strokeStyle='#ff814b';g.lineWidth=2;g.beginPath();g.ellipse(0,0,85,40,0,0,pi*2);g.stroke()}
coastSprite(7,a.hit>0?16:0,y,131);light(0,y-103,54,'#2bf7dc67')
}else if(enemy)monster(a);else terror(a)
if(enemy){
let cap=a.cap,w=a.boss?108:90,Y=a.warden?-153:-133
g.scale(f,1)
box(-w/2,Y-18,w,18,a.boss?'#230d34f5':'#090d14e8')
label('Ур. '+a.level+'   ·   '+a.coins+' з.',0,Y-5,13,a.boss?'#efc1ff':gold)
bar(-w/2,Y,w,16,a.h/cap,a.boss?'#80268f':'#a42133',a.h+' / '+cap)}
g.restore()}
function sceneryArt(a){
let [n,x,y,id]=a
if(x<cam-150||x>cam+960/zoom+150||y<cy-20||y>cy+540/zoom+570)return
if(id==='crag'){g.save();if(Math.abs(p.x-x)<67&&p.y<y&&p.y>y-136)g.globalAlpha=.38;coastSprite(6,x,y,119);g.restore();return}
if(id in eastArt){coastDraw(x,y,id);return}
let i=({marta:2,anna:2,witch:5,rada:5,leo:4,pilgrim:4,fire:7,camp:7,lamp:6,house:8,mill:8,bell:9,tower:9,beacon:9,market:10,altar:11,crypt:11})[id]
if(id==='pier'){gate(x,y);return}if(i===undefined){sprite(a);return}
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
box(0,0,8400,1800,moss)
let haze=g.createLinearGradient(5800,0,8400,0)
haze.addColorStop(0,'#06101b00');haze.addColorStop(.4,'#0d4c5660');haze.addColorStop(1,'#29143877');box(5800,0,2600,1800,haze)
for(let j=0;j<55;j++)light(6080+j*647%2310,100+j*271%1550,134,j%2?'#68978d24':'#05071d6b')
for(let r of roads)path(r,'#453931',74);g.globalAlpha=.74;for(let r of roads)path(r,pavement,68);g.restore()
drawPlaza()}
function drawPlaza(){g.save();g.beginPath();g.rect(1150,0,1150,1040);g.clip()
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
['Рада · купчиха',1940,442,'rada'],['Рынок · Северные ряды',1690,222,'market'],['Врата клятвы',580,1530,'pier'],
['Соляная башня',3700,1330,'tower'],['Странник',4190,620,'pilgrim'],['Зеркальный пруд',4780,1400,'pool'],
['Потерянный груз',5600,430,'cargo'],['Восточный маяк',5650,1570,'beacon'],['Южный костёр',1970,1470,'camp']]
function safe(x,y){return x>=1150&&x<=2300&&y<=1040}
const blocks=[[1330,218],[1530,194],[1900,191],[1250,961],[1600,984],[2170,951],[2120,221],[1690,222],[2450,455],[3700,1330],[5650,1570]]

const saveKey='ashbell_world_1'
let q,cam=0,cy=0,near,dialog,notice='',timer=0,sw=0
function start(load){dead=0;duel=null;reserveFoes=[];

q={x:1610,y:480,h:6};if(load)try{Object.assign(q,JSON.parse(localStorage.getItem(saveKey)))}catch{}
if(!q.hpScale){
q.h*=100
if(q.duel)q.duel.h*=100
q.hpScale=100}
if(q.h<=0){delete q.duel;
q.x=1660;q.y=520;q.h=600;q.meta=0}if(!q.city){q.x=1610;q.y=480;q.city=true}
p={x:q.x,y:q.y,h:q.h,f:-1,dash:0,roll:0,inv:0,cd:0,phase:0,vertical:0}
q.lvl=clamp(q.lvl||1,1,50);if(q.lvl===50)q.xp=0;q.elapsed=q.elapsed||0;timeOfDay();foes=[];populate(true);askNew=false;
mode='play';keys={};near=null;timer=0;initRpg();for(let e of foes)if(!walkable(e.x,e.y)){[e.x,e.y]=point(snap(e.x,e.y));e.base=e.x;e.home=e.y}if(q.duel)enterDuel(q.duel);update(0);save()}
function save(){try{if(duel){duel.px=p.x;duel.py=p.y}
Object.assign(q,{x:p.x,y:p.y,h:p.h});localStorage.setItem(saveKey,JSON.stringify(q));return true}catch{return false}}
function toast(s){notice=s;timer=3}
function say(name,msg,choices=[]){mode='talk';dialog={name,msg,choices,face:near&&near[0]===name?faces[near[3]]:undefined};sound(395)}
function count(){return +!!q.flower+!!q.flower2+!!q.flower3}
function goal(){return q.end?'Вернись к Марте за эпилогом':!q.begin?'Поговори с Мартой в городе':!q.west?'Пробуди лесной алтарь на северо-западе':!q.east?'Найди осколок в склепе к юго-востоку от города':!q.anna?'Отыщи эхо Анны к северу от склепа':'Поднимись к колоколу за восточными воротами'}
function use(inside=false){
if(!near)return
let [n,x,y,id]=near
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
case 'sign':say(n,'← Лес и травница     •     Город и колокол →     •     Склеп к юго-востоку от города. Нажми M, чтобы увидеть карту.');break
case 'house':say(n,'На двери записка «Марта у костра. Лев ушёл на юг, к воде».');break
case 'mill':say(n,'На стене детские зарубки. «Анна, 9 лет. Марта, 7 лет». Последняя зарубка сделана семь лет назад.');break
default:q[id]=true;toast('Лунник собран   ·   '+count()+' / 3');sound(700)}
rewards();save()}
function input(k){if(dead)return;if(duel&&mode==='play'&&['KeyT','KeyF','KeyM','KeyJ','Escape','KeyC','Equal','Minus','Space'].includes(k))return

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
if(k==='Tab'&&mode==='shop'){openUI('bag');return}
if(k==='Escape'||k==='Tab')closeUI()
return}
if(mode==='play'&&k==='Tab'){openUI('bag');return}
if(room&&mode==='play'){if(k==='Escape')leaveRoom();else if(k==='KeyF')insideUse();return}
if(['KeyM','KeyJ','Escape'].includes(k)){hot=-1;mode=k==='Escape'?(mode==='play'?'map':'play'):k==='KeyJ'?(mode==='log'?'play':'log'):(mode==='map'?'play':'map');save();return}
if(mode!=='play')return
if(p.cd<=0&&k==='KeyT'&&near&&['pier','beacon'].includes(near[3])){let west=near[3]==='beacon';p.x=west?580:5650;p.y=west?1580:1620;stopAll();centerCamera(true);save();sound(430);return}
if(p.cd>0)return
if(k==='KeyF'){stopAll();use();return}
let ix=['KeyQ','KeyW','KeyE','KeyR','KeyB','KeyN','ShiftLeft','ShiftRight'].indexOf(k)
if(ix>=0){spell(ix<4?ix:ix<6?ix-4:2);return}
if(k==='KeyX'&&p.cd<=0&&p.dash<=0&&!safe(p.x,p.y)){if(p.reload>0)return;p.reload=.85/atkSpeed();p.cd=.61;sound(310,.09)}}
onblur=()=>{keys={};mid=null;pressR=false;inView=false;if(mode==='play'){if(duel)mode='help';else if(!room)mode='map';save()}}
onpagehide=()=>{if(p)save()}
function toWorld(x,y){return room?[x,y]:[cam+x/zoom,cy+y/zoom]}
function pointer(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*540/r.height]}
function titleItem(x,y){return x>=65&&x<=347?(y>=315&&y<=362?0:y>=376&&y<=423?1:-1):-1}
c.onpointermove=e=>{let xy=pointer(e);inView=true;if(mid){panX=cam=mid[2]+(mid[0]-xy[0])/zoom;panY=cy=mid[3]+(mid[1]-xy[1])/zoom;bounds()}mouse=xy;hover=titleItem(...xy);hot=mode==='map'?marker(...xy):-1}
c.oncontextmenu=e=>e.preventDefault()
c.onpointerdown=e=>{let [x,y]=pointer(e);mouse=[x,y];if(duel&&mode==='play'&&(y<65||e.button===1||onMini(x,y)))return;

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
if(mode==='talk'&&(dialog.tide||dialog.gate)){if(y>418&&y<488)input(y<456?'Digit1':'Digit2');return}
if(mode==='talk'&&dialog.seller!=null){if(y>419&&y<492)input(y<456?'Digit1':'Digit2');return}
if(mode==='bag'||mode==='shop'){
if(x>790&&y<85){closeUI();return}
if(mode==='bag'){selected=slotAt(x,y);if(q.bag[selected]!=null){drag=selected;c.setPointerCapture?.(e.pointerId)}}
else if(!e.button&&x>=54&&x<906&&y>=100&&(y-100)%72<65)buy(stockList()[Math.floor((y-100)/72)])
return}
if(room&&mode==='play'){if(x>782&&y<60)leaveRoom();return}
if(mode==='map'&&y>80){hot=marker(x,y);return}
if(mode==='title'){let i=titleItem(x,y);if(i===0)input('Enter');if(i===1&&(askNew||hasSave()))input(askNew?'Escape':'KeyN');return}

if((mode==='map'||mode==='log')&&y<80&&x>684){input(x>800?'Escape':mode==='map'?'KeyJ':'KeyM');return}
input('Click')}
for(let ev of ['keydown','pointerdown'])addEventListener(ev,()=>{if(!ac&&window.AudioContext)ac=new AudioContext()},true)
function visible(id){return !(q[id]&&(id.startsWith('flower')||id==='book'))}
function clamp(x,a,b){return Math.max(a,Math.min(x,b))}
function update(d){beat=(beat+d*(q.meta>0?(p.walk?6.6:4.7):(p.walk?5.4:3.2)))%(pi*2);if(dead){dead-=d;if(dead<=0)rebirth();return}p.hurt=(p.hurt||0)-d;recoverHP(d);p.reload-=d;q.potion=Math.max(0,q.potion-d);q.mana=Math.min(manaCap(),q.mana+d*1.2);if(pressR&&(room||mouse[1]<414)&&t>repeatAt){repeatAt=t+.14;command(...toWorld(...mouse),null,false,false)}q.elapsed+=d;timeOfDay();
for(let k of ['cdB','cdN','ward'])q[k]=Math.max(0,q[k]-d)
if(burst&&(burst.age+=d)>.53)burst=null
if(room){roomStep(d);return}if(q.storedBlade&&stash(q.storedBlade)){delete q.storedBlade;save()}

let before=p.cd,ox=p.x,oy=p.y
for(let b of sparks){b.l-=d;b.x+=b.u*d;b.y+=b.v*d;b.v+=520*d}
sparks=sparks.filter(b=>b.l>0)
timer-=d;for(let k of ['dash','roll','inv','cd'])p[k]-=d
let [x,y]=controls()
magicTick(d)
if(q.meta>0){if(before>.34&&p.cd<=.34)castBolt()}
else if(before>.43&&p.cd<=.43||before>.18&&p.cd<=.18)strike()
if(p.cd<=0){
if(x||y)order=null;else attackOrder();let speed=stride()
if(x||y){order=null;face(p,x,y)}
if(p.dash>0||x||y){
let v=d*(p.dash>0?810:speed),xx=p.x+v*C(p.angle),yy=p.y+v*S(p.angle)
if(clearLine(p.x,p.y,xx,p.y))p.x=xx
if(clearLine(p.x,p.y,p.x,yy))p.y=yy
}else follow(p,d,speed)}
turn(p,d)
let moved=Math.hypot(p.x-ox,(p.y-oy)/.79)
p.walk=moved>.001
p.phase=p.walk?(p.phase+moved/16)%8:0
wakeStep();if(duel){duelTick(d);return}camera(d);survey()
for(let i=q.drops.length-1;i>=0;i--){let [X,Y]=q.drops[i];if(Math.hypot(X-p.x,Y-p.y)<52&&stash(0)){q.drops.splice(i,1);toast('Получено зелье жизни');save()}}
near=null;let best=104
for(let a of [...places,...extraDoors]){let r=Math.hypot(p.x-a[1],p.y-a[2]);if(r<best&&visible(a[3])){near=a;best=r}}
for(let e of foes){
let dx=p.x-e.x,dy=p.y-e.y,r=Math.hypot(dx,dy)
if(e.warden)surge(e,d,r);e.flash-=d;e.hit-=d;e.wait-=d;e.walk=false
function advance(X,Y){
let dist=Math.hypot(X,Y);if(dist<1)return
if(!clearLine(e.x,e.y,e.x+X,e.y+Y)){
if(!e.route||q.elapsed>e.plan){e.plan=q.elapsed+.42;e.route=route(e.x,e.y,e.x+X,e.y+Y)}
let next=e.route[0];if(!next)return;X=next[0]-e.x;Y=next[1]-e.y;dist=Math.hypot(X,Y);if(dist<=d*94)e.route.shift();if(!dist)return}
heading(e,X,Y);let step=Math.min(dist,94*d)
e.x+=X/dist*step;e.y+=Y/dist*step;e.walk=true;e.phase=(e.phase+step/12)%8}
if(safe(p.x,p.y)){e.w=e.hit=0;advance(e.base-e.x,e.home-e.y);continue}
if(e.w>0){e.w-=d;if(e.w<=0){e.hit=.18;e.wait=1;sound(88);if(clearLine(e.x,e.y,p.x,p.y)&&forward(e,p,105,53)&&p.inv<=0&&q.ward<=0){p.hurt=.19;p.inv=1;takeDamage(e.power||100)}}}
else if(e.hit<=0){
if(r<(e.warden?470:220)&&Math.abs(p.x-e.base)<(e.warden?520:270)){heading(e,dx,dy);if(r>67||!clearLine(e.x,e.y,p.x,p.y))advance(dx,dy);else if(e.wait<=0)e.w=.65}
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
let grove=null;function ensureForest(){if(grove)return;seed=76;for(let i=0;i<35000;i++)rand();if(!grove){grove=[];for(let i=0;i<440;i++){let x=rand()*6000,y=rand()*1800;if(safe(x,y)||places.some(a=>Math.hypot(x-a[1],y-a[2])<139))continue
if(roadDistance(x,y)<96||yards.some(([a,b])=>Math.abs(x-a)<210&&Math.abs(y-b)<210)||y<100||y>1710||Math.abs(x-580)<130&&y>1480)continue
if(x>1150&&i%3)continue;let j=x<1150&&i%4?12:14,h=149+Math.floor(x%54)
grove.push([x,y,j,h,i])}}eastForest()}
let vignette
function world(){if(duel)return arenaWorld()

g.save()
if(mode==='play'){g.beginPath();g.rect(0,0,960,414);g.clip()}
g.save();g.scale(zoom,zoom);g.translate(-cam,-cy)
terrainLayer();coast()
ensureForest();for(let [x,y,j,h,i] of grove){if(x<cam-110||x>cam+960/zoom+110||y<cy||y>cy+540/zoom+206)continue;shadow(x,y,52);art(j,x,y,h,i%2?1:-1)
}for(let [x,y] of yards)cemetery(x,y)
for(let x of [1150,2300])for(let y=0;y<1040;y+=35){if(Math.abs(y-(x===1150?520:480))<96)continue;box(x-19,y,38,34,'#111a28');box(x-14,y,28,26,'#505364')}
for(let x=1150;x<2300;x+=40)if(Math.abs(x-1950)>80)box(x,1020,38,20,'#606071')
for(let x of [1150,2300])for(let y of [216,415,795,1000]){if(x<cam-165||x>cam+960/zoom+165||y<cy-40||y>cy+540/zoom+230)continue;art(15,x,y,185,x===1150?1:-1);glow(x+(x===1150?62:-62),y-121,93)}
let scene=places.filter(a=>visible(a[3])).concat(blocks.slice(1,6).map(([x,y])=>['',x,y,'house']))
for(let x of [1260,1430,1840,2080,2240])for(let y of [320,806])scene.push(['',x,y,'lamp'])
if(cam+960/zoom>5900)for(let [x,y] of crags)scene.push(['',x,y,'crag'])
if(q.lantern)glow(p.x,p.y-36,135)
for(let a of [...foes,p])if(a.x>cam-150&&a.x<cam+960/zoom+150&&a.y>cy-15&&a.y<cy+540/zoom+240)scene.push(['',a.x,a.y,'actor',a])
surgeArt();targetRing();wake();for(let a of scene.sort((a,b)=>a[2]-b[2]))if(a[4])actor(a[4],a[4]!==p);else sceneryArt(a)
for(let [n,x,y,id] of [...places,...extraDoors])if((rooms[id]||id==='market')&&Math.hypot(p.x-x,p.y-y)<650){
let X=x,Y=y+23;if(id==='market'){icon(4,X,Y-64,45)}
if(Math.hypot(p.x-X,p.y-Y)>78){gem(X,Y,13,ink);gem(X,Y,8,id==='market'?'#ffcd53':'#f2dfb6')}
}
for(let [x,y] of q.drops)if(x>cam-30&&x<cam+960/zoom+30&&y>cy&&y<cy+540/zoom+40)icon(0,x,y-14,32);markerPing();aura();for(let b of sparks)line(b.x,b.y,b.x-b.u*.025,b.y-b.v*.025,'#ffcf74',2)
g.restore()
if(!vignette){vignette=document.createElement('canvas');vignette.width=960;vignette.height=540
let old=g;g=vignette.getContext('2d')
let shade=g.createRadialGradient(480,295,142,480,295,550);shade.addColorStop(0,'transparent');shade.addColorStop(1,'#010412a6');box(0,0,960,540,shade);g=old}g.drawImage(vignette,0,0);atmosphere();g.restore()
if(mode==='play')hud()}
const panorama=new Image(),houses=new Image()
panorama.src='./panorama-3aada8e7ef.png'
houses.src='./houses-f4bb42e89b.png'
const homes=[[700,640],[2820,330],[3900,920],[5070,530],[2750,1490],[938,467],[2590,456],[1950,1220],[355,380],[960,1200],[2520,980],[3160,582],[4650,460],[5350,1190],[4150,1370]]
function populate(first=false){
for(let i=0;i<homes.length;i++){
let [x,y]=homes[i],id='foe'+i
if(i===21&&q.tide?.step!==7)continue
let present=foes.find(e=>e.id===id)
if(present){if(present.h===present.cap&&Math.hypot(present.x-p.x,present.y-p.y)>610)tune(present,i)
continue}
if(q[id]===true)delete q[id]
if(q[id]>Date.now())continue
if(i!==21&&first&&Math.hypot(p.x-x,p.y-y)<155){q[id]=Date.now()+1500;continue}
if(i!==21&&(!first||q[id])&&Math.abs(x-p.x)<730&&Math.abs(y-p.y)<580)continue
delete q[id];let [X,Y]=!built||walkable(x,y)?[x,y]:point(snap(x,y))
foes.push({x:X,y:Y,id,base:X,home:Y,vertical:0,phase:0,warden:i===21,boss:i===14||i===21,f:1,w:0,hit:0,flash:0,wait:0});tune(foes.at(-1),i)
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
if(i>=8)g.drawImage(tides,i===8?81:521,2,264,265,55,247,246,252);else if(i>=6)g.drawImage(sellers,(i-6)*627,0,627,627,55,247,246,252);else g.drawImage(portraits,(i%3)*512,Math.floor(i/3)*512,512,500,55,247,246,252)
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
terrain=document.createElement('canvas');terrain.width=3360;terrain.height=720
let original=g,keep=seed;g=terrain.getContext('2d');seed=145
g.scale(.4,.4)
let grad=g.createLinearGradient(0,0,8400,1700)
;['#132e2c','#354535','#5a523a','#364338','#5d523a'].forEach((col,i)=>grad.addColorStop(i/4,col))
box(0,0,8400,1800,grad)
for(let i=0;i<450;i++)light(rand()*8400,rand()*1800,90+rand()*400,i%2?'#a8975c38':'#00171c72')
for(let i=0;i<20000;i++){let x=rand()*8400,y=rand()*1800;line(x,y,x+12,y-5,i%2?'#d4c6951c':'#07172036',3)}
for(let j=0;j<7;j++){
let x=j*1200
g.drawImage(lake,0,10,2172,270,x,0,1200,68)
g.drawImage(lake,0,454,2172,270,x,1732,1200,68)}
for(let [gx,gy] of crags)coastSprite(6,gx,gy,110);for(let [gx,gy,j,h] of grove)art(j,gx,gy,h*.74);box(1150,60,1150,980,'#675945')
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
if(id in eastArt)coastSprite(eastArt[id],x,y,115);if(id==='pool'){g.save();g.beginPath();g.ellipse(x,y,155,90,0,0,pi*2);g.clip();g.drawImage(lake,0,0,450,154,x-160,y-96,320,192);g.restore()}
if(id==='pier')drawHD(scaled(rift,135,0,606,512,170,144),x-85,y-140)
if(id==='crypt'||id==='altar')art(11,x,y,171)
if(id==='fire'||id==='camp')art(7,x,y,101)}
g=original;seed=keep;return terrain}
function marker(x,y){
return places.findIndex((a,i)=>Math.hypot(x-42-a[1]*876/8400,y-76-a[2]*.128)<11||x>=43+Math.floor(i/8)*219&&x<255+Math.floor(i/8)*219&&Math.abs(y-(329+i%8*26))<13)}

function district(){return p.x>=7600?'Чёрные скалы':p.x>=6000?'Солёный предел':safe(p.x,p.y)?'Вельград':p.x>3500?'Янтарный берег':p.y>1040?'Южные пустоши':p.x<1150?'Сумрачный лес':'Земли эха'}
function target(){if(q.tide.track&&eastTarget())return eastTarget();return q.ep?(q.knightWon?'':'pier'):q.end||!q.begin?'marta':!q.west?'altar':!q.east?'crypt':!q.anna?'anna':'bell'}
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
background();label('Карта долины',45,54,30,'#ffedcb','left')
label('◆ Цель',368,51,16,gold);label('● Герой',464,51,16,'#75fadd');label('● Враг',556,51,16,'#ff7866');label(''+keyName('KeyJ')+'   Задания       '+keyName('KeyM')+'   Закрыть',908,52,16,gold,'right')
g.drawImage(chart(),42,76,876,230.4)
box(42,72,876,5,'#102b3c');box(42,306,876,8,'#102b3c')
const mx=x=>42+x*876/8400,my=y=>76+y*.128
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
let u=52+Math.floor(i/8)*219,v=334+i%8*26
if(i===hot){box(u-4,v-19,207,25,'#1c413f');line(u-4,v-19,u-4,v+6,'#89ead5',2)};if(key)gem(u-7,v-5,4,gold)
label(i+1,u+19,v,15,key?gold:'#b79968','right');label(n.split(' ·')[0],u+31,v,15,color,'left')}
for(let a of [p,...foes]){
let X=mx(a.x),Y=my(a.y),r=a===p?5:3
for(let j=0;j<65;j++){let d=j?17+Math.floor((j-1)/16)*6:0,A=X+d*C(j*pi/8),B=Y+d*S(j*pi/8)
if(A>47&&A<913&&B>80&&B<307&&used.every(([x,y])=>Math.hypot(x-A,y-B)>r+11)){dot(A,B,r+1,ink);dot(A,B,r,a===p?'#75fadd':'#ff6553');used.push([A,B]);break}}}}
function logbook(){
background();label('Журнал заданий',50,66,33,'#ffedcb','left');label(''+keyName('KeyM')+'   Карта       '+keyName('KeyJ')+'   Закрыть',910,63,16,gold,'right')
btn(355,38,235,37,eastPage?'← Долина пепла':'Солёный предел  →')
if(eastPage){tideJournal();return}
box(48,93,864,142,'#18252bf0');rim(48,93,864,142)
art(9,124,224,121)
label('ГЛАВНАЯ ИСТОРИЯ',211,124,14,gold,'left')
label('Пепельный звон',210,161,29,'#fff0cd','left')
label(q.ep&&!q.knightWon?'Врата клятвы на юго-западе':q.ep?'История завершена':goal(),210,202,19,'#e3eaeb','left')
label('Осколки   '+(+!!q.west + +!!q.east)+' / 2',882,125,17,gold,'right')
let jobs=[['Оберег Ивы',5,q.charm?'Оберег получен':q.herbs?count()>=2?'Отнеси лунники Иве':'Собери лунники   '+count()+' / 2':'Поговори с Ивой в лесу',q.charm],['Полевой дневник',4,q.boots?'Сапоги получены':q.book?'Верни дневник Льву':q.job?'Ищи дневник восточнее города':'Найди Льва на юге города',q.boots],['Пропавший груз',10,q.lantern?'Фонарь получен':q.cargo?'Отнеси груз Раде':q.order?'Ищи груз севернее маяка':'Поговори с Радой на рынке',q.lantern]]
jobs.forEach(([name,i,task,done],j)=>{let y=252+j*79
box(49,y,862,71,'#111e29dc');line(48,y,911,y,'#67583f');art(i,100,y+65,60)
label(name,156,y+43,21,gold,'left');label(task,392,y+43,17,'#e4e6df','left');label(done?'✓ Завершено':'◆',880,y+43,16,done?'#92dbb1':gold,'right')})}

function frame(){if(resizePending){fitGame();resizePending=false}
if(!steed.naturalWidth||!rift.naturalWidth||!dualist.naturalWidth||!still.naturalWidth||!plumes.naturalWidth||!tides.naturalWidth||!airborne.naturalWidth||!visages.naturalWidth||!flight.naturalWidth||!sigils.naturalWidth||!diagonal.naturalWidth||!ascended.naturalWidth||!itemsImage.naturalWidth||!roomsImage.naturalWidth||!melee.naturalWidth||!demon.naturalWidth||!sellers.naturalWidth||!cast.naturalWidth||!lake.naturalWidth||!atlas.naturalWidth||!stone.naturalWidth||!nature.naturalWidth)return;if(!portraits.naturalWidth||!panorama.naturalWidth||!houses.naturalWidth)return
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
if(mode==='talk')conversation()}
const roomsImage=new Image(),itemsImage=new Image()
roomsImage.src='./roomsImage-7e472c9ad0.png'
itemsImage.src='./itemsImage-ec7a01b10b.png'
const goods=[
['Зелье жизни',10,'Восстанавливает 300 здоровья.'],
['Кираса стража',40,'+200 HP и +2 брони.'],
['Клинок зари',60,'+100 за удар клинком, +250 за снаряд.'],
['Перстень ветра',45,'Сокращает перезарядку способностей на 25%.']]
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
const slots=Array.from({length:21},(_,i)=>i<16?[100+i%4*83,159+Math.floor(i/4)*80]:[515+(i-16)*87,174])
function icon(id,x,y,h=48){if(id>=9)return gearArt(id,x,y,h);if(id===5){drawHD(scaled(rift,975,5,700,508,h,Math.round(h*.75)),x-h/2,y-h*.375);return}

let w=itemsImage.naturalWidth/3
drawHD(scaled(itemsImage,w*(id%3),w*Math.floor(id/3),w,w,h,h),x-h/2,y-h/2)}
function maxHealth(){return (q.tide?.ending===1?200:0)+(q.charm?800:600)+(q.bag[16]===1?200:q.bag[16]===9?300:0)+(q.bag[20]===12?400:0)}
function rewards(){
for(let [id,value] of [['charm',25],['boots',25],['lantern',30],['ep',60]]){
if(q[id]&&!q.paid[id]){q.paid[id]=true;earn(value,'Задание выполнено')}}}
function earn(sum,why,xp=why==='В сундуке'?5:60){q.money+=sum;gain(xp);toast(why+'   +'+sum+' зол.');sound(620,.23)}
function initRpg(){motes=[];tideSave();fogAt=-1;
ensureForest();buildGrid();stopAll();dead=0
if(!walkable(p.x,p.y))[p.x,p.y]=point(snap(p.x,p.y))
p.reload=0;q.lvl??=1;q.mana??=manaCap();q.xp??=0;q.points??=0;q.ranks??=[1,1,1,1];p.angle=p.view=pi;zoom=zoomGoal=.83;tracking=q.follow??false;cameraSpeed=q.speed||620;centerCamera(true)

room=null;drag=selected=-1;tipUntil=0;burst=null
q.money??=0;q.bag??=[0,...Array(18).fill(null)];q.qty??=q.bag.map(a=>a==null?0:1);while(q.bag.length<21){q.bag.push(null);q.qty.push(0)}
q.rest??=0;q.healPart??=0;q.potion??=0;q.drops??=[];q.paid??={};q.opened??={}
q.meta??=0;q.cdR??=0;shots=[];pulse=null;q.cdB??=0;q.cdN??=0;q.ward??=0
q.cdB=Math.min(q.cdB,cooldown(0));q.cdN=Math.min(q.cdN,cooldown(1))
if(q.meta>0&&q.cdR<=q.meta)q.cdR=q.meta+cooldown(3)
q.cdR=Math.min(q.cdR,q.meta+cooldown(3));rewards()}
function hitMob(e,n){
e.h=Math.max(0,e.h-n);e.flash=.15;if(e.rider){if(!e.h){e.w=e.charge=0;save()}return}

if(!e.h){if(e.warden){q.tide.step=8;earn(e.coins,'Хранитель пал');save();return}if(Math.random()<.38&&q.drops.length<24)q.drops.push([e.x,e.y]);q[e.id]=Date.now()+90000;earn(e.coins,e.boss?'Страж пепла повержен':'Рыцарь повержен',e.boss?60:30)}}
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
if(q.ward>0)label('Щит '+Math.ceil(q.ward)+' с',58,419,16,'#aff1ff')
if(q.meta>0)label('Метаморфоза',164,419,16,'#ffb8a0')}
function message(s){tip=s;tipUntil=t+2.6}
function closeUI(){mode='play';drag=-1;selected=-1;tipUntil=0;keys={};save()}
function openUI(v){if(duel&&v==='shop')return;
mode=v;drag=selected=-1;tipUntil=0;keys={}}
function enterRoom(a){stopAll();shots=[];q.meta=0;pulse=null;
room={id:a[3],door:a,actor:{...p,x:480,y:435,walk:false,vertical:-1,dash:0,inv:0,cd:0}}
p.dash=0;timer=0;keys={};save();sound(182)}
function leaveRoom(){stopAll();room=null;timer=0;keys={};p.inv=Math.max(p.inv,.8);sound(212);save()}
function roomStep(d){
let a=room.actor,[x,y]=controls(),speed=d*220/Math.max(1,Math.hypot(x,y))
let ox=a.x,oy=a.y;if(x||y){order=null;face(a,x,y)}else follow(a,d,220)
turn(a,d);a.walk=x||y||ox!==a.x||oy!==a.y;a.phase=a.walk?(a.phase+speed/16)%8:0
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
function canPlace(id,i){return id==null||i<16||gearSlot[id]===i}
function swap(a,b){
if(a<0||b<0||a===b)return
let z=q.bag
if(!canPlace(z[a],b)||!canPlace(z[b],a)){message('Для этого предмета нужна другая ячейка');return}
let old=maxHealth();[z[a],z[b]]=[z[b],z[a]];[q.qty[a],q.qty[b]]=[q.qty[b],q.qty[a]];
p.h=Math.max(1,Math.floor(p.h*maxHealth()/old));selected=b;save();sound(430,.11)}
function useSlot(i){
let z=q.bag,id=z[i];if(id==null)return
if(supplies[id]){
if(q.potion>0){message('Еда и фласки пока недоступны');return}
let [hp,mp]=supplies[id]
if(!(hp&&p.h<maxHealth()||mp&&q.mana<manaCap())){message('Запас уже полон');return}
p.h=Math.min(maxHealth(),p.h+hp);q.mana=Math.min(manaCap(),q.mana+mp)
q.potion=6;if(--q.qty[i]<=0)z[i]=null;sound(680);save();return}
let dest=i<16?gearSlot[id]:z.indexOf(null)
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
function inventory(){
menuTop('Инвентарь')
label('РЮКЗАК    ·    1–6 БЫСТРЫЕ ЯЧЕЙКИ',64,111,14,gold,'left')
for(let [i,[x,y]] of slots.entries()){
let h=slotAt(...mouse)===i
box(x-35,y-35,70,70,h?'#344457':i>=16?'#332b22':'#11202b');rim(x-35,y-35,70,70)
if(i>=16)label(['Броня','Оружие','Кольцо','Обувь','Амулет'][i-16],x,y-49,15)
let id=q.bag[i]
itemCell(i,x,y,68)
if(i===selected||h)gem(x-28,y-28,4,'#fff2b1')}
label('Здоровье   '+p.h+' / '+maxHealth()+'      Урон   '+(q.meta>0?damage():'2 × '+damage()),485,240,17,'#d7e5df','left')
label('Броня '+armor()+' (−'+protection()+'%)    Скорость '+stride()+'    Лечение +'+maxHealth()/100+'/с',485,265,16,'#a8c8bc','left')
let id=q.bag[drag>=0?drag:slotAt(...mouse)]??q.bag[selected]
if(id!=null){label(goods[id][0]+' · '+rarity[id],485,306,20,rarityInk[id],'left');label(goods[id][2],485,337,17,'#e1e6e1','left')}
else label('Выбери предмет в рюкзаке',485,315,19,'#d6d4c7','left')
icon(6,503,383,37);label(keyName('KeyQ')+'   Волна огня   ·   урон вокруг героя',533,389,16,gold,'left')
icon(7,503,418,34);label(keyName('KeyW')+'   Барьер   ·   защита от ударов',533,423,16,gold,'left');g.drawImage(demon,66,34,297,267,485,433,34,30);label(keyName('KeyR')+'   Метаморфоза   ·   дальняя атака',533,454,16,gold,'left')
label(t<tipUntil?tip:'Перетаскивай предметы мышью. Двойной щелчок — использовать, надеть или снять.',480,486,17)
if(drag>=0)icon(q.bag[drag],...mouse,62)}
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
solid(0,0,8400,59);solid(0,1759,8400,50);solid(0,0,29,1800);solid(8360,0,40,1800)
for(let [x,y] of blocks)solid(x-99,y-99,198,115)
for(let x of [1150,2300]){let y=x===1150?520:480;solid(x-32,0,64,y-86);solid(x-32,y+86,64,1040-y-86)}
solid(1150,1005,717,44);solid(2032,1005,270,44)
for(let [x,y] of yards){
for(let i of [-150,150])solid(x+i-12,y-102,24,229)
solid(x-150,y-109,300,26)
for(let i of [-150,43])solid(x+i,y+99,107,25)
for(let i of [-96,0,96])for(let j of [-3,88])solid(x+i-19,y+j-22,38,34)}
for(let [x,y] of crags)solid(x-53,y-54,106,65)
for(let [,x,y,id] of coastSites)if(eastArt[id]>1){let w=bowls.includes(id)?23:65;solid(x-w,y-55,w*2,66)}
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
a.view+=clamp(delta,-d*23,d*23)}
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
if(!e&&o.hunt&&!safe(p.x,p.y)){e=o.track=closest(p.x,p.y,q.meta?395:230)}
if(!e){if(!o.way.length)order=null;return}
let x=e.x-p.x,y=e.y-p.y,d=Math.hypot(x,y)
if(d<(q.meta?438:91)&&!safe(p.x,p.y)&&clearLine(p.x,p.y,e.x,e.y)){
face(p,x,y);o.way=[]
if(p.dash<=0&&p.reload<=0){p.cd=.61;p.reload=.85/atkSpeed();sound(258,.08)}
}else if(q.elapsed>o.next){
o.next=q.elapsed+.27;o.way=route(p.x,p.y,e.x,e.y)
if(!o.way.length&&o.hunt){o.track=null;o.way=route(p.x,p.y,o.X,o.Y)}}}
function atkSpeed(){return 1+(q.lvl-1)*.025}
function damage(meta=q.meta>0){let base=(q.bag[17]===5?500:q.bag[17]===10?320:q.bag[17]?200:100)+100*Math.floor((q.lvl-1)/5);return meta?Math.round(base*2.5):base}
function heroHit(e){
let dx=e.x-p.x,dy=e.y-p.y,l=C(p.angle)*dx+S(p.angle)*dy
return l>=-5&&l<=128&&Math.abs(S(p.angle)*dx-C(p.angle)*dy)<60&&clearLine(p.x,p.y,e.x,e.y)}
function down(){
dead=1.48;stopAll();shots=[];p.inv=2;sound(64,1)}
function rebirth(){if(duel)endDuel(false);

dead=0;p.x=1660;p.y=520;q.cdR=Math.max(0,q.cdR-q.meta);q.meta=0;p.h=maxHealth();p.inv=2;centerCamera(true);toast('Костёр вернул тебя к жизни');save()}

const mini=[10,432,202,92]
let fogCanvas=null,miniStatic=null,fogAt=-1
function survey(){
let x=Math.floor(p.x/50),y=Math.floor(p.y/50),index=y*168+x
if(fogAt===index)return
fogAt=index
if(!fogCanvas){fogCanvas=document.createElement('canvas');fogCanvas.width=168;fogCanvas.height=36}
let ctx=fogCanvas.getContext('2d')
ctx.fillStyle='#020811';ctx.fillRect(0,0,168,36)
for(let j=0;j<36;j++)for(let i=0;i<168;i++){
let k=j*168+i,r=(x-i)**2+(y-j)**2
if(r<111)q.explored[k]=1
if(q.explored[k]){ctx.clearRect(i,j,1,1);if(r>=111){ctx.fillStyle='#06132273';ctx.fillRect(i,j,1,1)}}}}
function mappoint(x,y){return [clamp((x-mini[0])/mini[2],0,1)*8400,clamp((y-mini[1])/mini[3],0,1)*1800]}
function onMini(x,y){return x>=10&&x<=212&&y>=432&&y<=524}
function minimap(){if(duel)return ringMini()

survey()
let [l,u,w,h]=mini,X=x=>l+x*w/8400,Y=y=>u+y*h/1800
if(!miniStatic){
miniStatic=document.createElement('canvas');miniStatic.width=w*2;miniStatic.height=h*2
let tmp=g;g=miniStatic.getContext('2d');g.scale(2,2);g.imageSmoothingQuality='high';g.drawImage(chart(),0,0,w,h)
for(let r of roads)path(r.map(([x,y])=>[X(x)-l,Y(y)-u]),'#c09962',.78)
for(let [x,y] of blocks)box(X(x)-l-3,Y(y)-u-3,6,4,'#342c21')
g=tmp}
g.save();g.beginPath();g.rect(l,u,w,h);g.clip()
g.drawImage(miniStatic,l,u,w,h);g.globalAlpha=.78;g.drawImage(fogCanvas,l,u,w,h);g.globalAlpha=1
for(let [n,x,y,id] of [...places,...extraDoors]){
if(!visible(id))continue
if(id===target()){gem(X(x),Y(y),5,ink);gem(X(x),Y(y),4,'#ffb832');continue}if(id==='pier'){gem(X(x),Y(y),4,'#60fff1');continue}

if(!q.explored[Math.floor(y/50)*168+Math.floor(x/50)])continue
if(id in eastArt&&!(id in faces))gem(X(x),Y(y),2.3,'#7ae7d2')
if((id==='leo'&&q.boots)||(id==='marta'&&q.begin)||(id==='anna'&&q.anna))dot(X(x),Y(y),2.3,'#52baff');else if(['forge','inn','market'].includes(id)||id in faces)dot(X(x),Y(y),2,'#fff37c')
else if(rooms[id])box(X(x)-1,Y(y)-1,2.4,2.4,'#e6d3bc')
else if(id==='camp'||id==='fire')dot(X(x),Y(y),1.9,'#ff9348')}
for(let e of foes)if(Math.hypot(e.x-p.x,e.y-p.y)<515)dot(X(e.x),Y(e.y),e.boss?3.5:2.5,e.boss?'#cf70ff':'#ff4340')

g.strokeStyle='#ffffffda';g.lineWidth=1;g.strokeRect(X(cam),Y(cy),w*960/zoom/8400,h*414/zoom/1800)
dot(X(p.x),Y(p.y),4,ink);dot(X(p.x),Y(p.y),3,'#58ff8b')
if(order)dot(X(order.X),Y(order.Y),1.5,'white')
g.restore();rim(l,u,w,h)}


const sigils=new Image()
sigils.src='./sigils-40f4907244.png'
const spells=['Волна огня','Ледяной барьер','Рывок','Метаморфоза'],fees=[35,40,15,60]
let hint=null
function rune(i,x,y,w){let z=sigils.naturalWidth/3;drawHD(scaled(sigils,z*(i%3),z*Math.floor(i/3),z,z,w,w),x,y)}
function xpGoal(){return 60+20*q.lvl}
function manaCap(){return (q.tide?.ending===2?130:100)+10*(q.lvl-1)}
function stride(){return (q.boots?315:244)+(q.bag[19]===14?85:q.bag[19]===11?45:0)+3*(q.lvl-1)}
function gain(n){
if(q.lvl>=50)return;q.xp+=n
while(q.lvl<50&&q.xp>=xpGoal()){
q.xp-=xpGoal();q.lvl++;q.mana=manaCap()
q.points=Math.min(12-q.ranks.reduce((a,b)=>a+b-1,0),q.points+1)
if(q.lvl===50)q.xp=0
toast('Уровень '+q.lvl+(q.lvl%10===0?'   ·   +1 брони':q.lvl%10===1?'   ·   '+palettes[tier()][3]+' огонь':q.points?'   ·   Улучши способность':''))
sound(780,.5)}}
function study(i){if(q.points&&q.ranks[i]<4){q.points--;q.ranks[i]++;save();sound(440)}}
function cooldown(i){
let seconds=[5,10,1.8-.25*q.ranks[2],2][i]
return seconds*(q.bag[18]===3?.75:1)}
function cds(){return [q.cdB,q.cdN,Math.max(0,p.roll),q.cdR]}
function spell(i,mouseCast=false){
if(p.cd>0||cds()[i]>0||dead||room)return
if(q.mana<fees[i]){toast('Не хватает маны');return}
if(i===0&&safe(p.x,p.y)){toast('Волна доступна за городом');return}
q.mana-=fees[i]
if(i===2){
let [X,Y]=toWorld(...mouse)
if(!mouseCast&&inView&&mouse[1]<414)face(p,X-p.x,Y-p.y)
stopAll();p.roll=cooldown(2);p.dash=.15+q.ranks[2]*.02;p.inv=.34;sound(120)}
else if(i===3)morph()
else ability(i?'KeyN':'KeyB')}
function spellText(i){return [100*(1+q.ranks[0])+' урона врагам в радиусе 190.',(3+q.ranks[1])+' сек. полной защиты от урона.','Рывок к курсору. Уровень увеличивает дальность.','Полёт '+(13+2*q.ranks[3])+' с. Снаряд наносит '+damage(true)+' урона.'][i]}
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
if(y<419&&q.points)study(i);else if(y>=419&&y<478)spell(i,true)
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
let grad=g.createLinearGradient(0,414,0,540);grad.addColorStop(0,'#262731');grad.addColorStop(.24,'#111a25');grad.addColorStop(1,'#060912')
box(0,414,960,126,grad);g.save();g.globalAlpha=.135;drawHD(scaled(stone,0,0,1039,235,960,126),0,414);g.restore()
line(0,414,960,414,'#b68b53',2)
for(let i of [3,218,423,682,825,956]){line(i,418,i,535,'#725b3f',1);gem(i,415,5,gold);gem(i,533,4,gold)}
minimap()
livingPortrait()
if(hitBox(222,420,198,116))hint=['Уровень '+q.lvl+(q.lvl===50?'   ·   Максимум':'   ·   '+q.xp+' / '+xpGoal()+' XP'),'Броня '+armor()+'   ·   Снижение урона '+protection()+'%','Клинки 2 × '+damage(false)+'   ·   Снаряд '+damage(true)]
for(let i=0;i<4;i++){
let X=435+i*63,Y=423
rune(i+2,X,Y,50);cdMask(X,Y,50,cds()[i],cooldown(i)+(i===3&&q.meta>0?13+2*q.ranks[3]:0));rim(X,Y,50,50)
keyBadge('Key'+'QWER'[i],X,Y,50)
box(X+29,Y+34,21,16,ink);label(fees[i],X+39,Y+47,13,'#92dfff')
for(let j=0;j<4;j++)box(X+2+j*12,475,10,3,q.ranks[i]>j?gold:'#544a3b')
if(q.points&&q.ranks[i]<4)btn(X+13,395,25,20,'+')
if(hitBox(X,421,50,57))hint=[spells[i]+'   ·   Ур. '+q.ranks[i],spellText(i),fees[i]+' маны  ·  КД '+Number(cooldown(i).toFixed(2))+' с'+(i===3?' после формы':'')]}
bar(434,484,242,20,p.h/maxHealth(),'#9e2235',p.h+' / '+maxHealth()+'  HP'+(p.h>0&&p.h<maxHealth()&&!q.rest?'    +'+maxHealth()/100+'/с':''))
bar(434,508,242,20,q.mana/manaCap(),'#195c9c',Math.floor(q.mana)+' / '+manaCap()+'  MP    +1,2/с')
quickHud()
icon(4,848,439,31);label(q.money,884,445,20,gold,'left')
if(!duel)btn(833,461,115,30,'Рынок');btn(833,500,115,30,keyName('Tab')+'  Рюкзак')
let buffs=[dead?'Возрождение…':q.meta>0?'Мета '+Math.ceil(q.meta)+' с':'',q.ward>0?'Щит '+Math.ceil(q.ward)+' с':'',p.inv>0?'Неуязвимость':'',p.h<=200?'Мало здоровья':''].filter(Boolean).join('   ·   ')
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
quickPos.forEach(([x,y],i)=>itemCell(i,x,y,39))
if(j>=0&&quickPick<0&&q.bag[j]!=null){let id=q.bag[j]
hint=[goods[id][0]+'   ·   '+rarity[id],goods[id][2],!supplies[id]?'Нажми, чтобы надеть.':'Восстановление 6 сек.   ·   '+(q.qty[j]||1)+' шт.']}
if(quickPick>=0)icon(q.bag[quickPick],...mouse,42)}
function stash(id){
let i=supplies[id]?q.bag.indexOf(id):-1
if(i>=0){q.qty[i]=(q.qty[i]||1)+1;return true}
i=q.bag.indexOf(null);if(i<0||i>=16)return false
q.bag[i]=id;q.qty[i]=1;return true}
function quickUse(i){if(!dead&&i>=0&&i<6&&q.bag[i]!=null){tipUntil=0;useSlot(i);if(tipUntil>t)toast(tip)}}

const diagonal=new Image(),ascended=new Image()
diagonal.src='./diagonal-98df22c3c6.png'
ascended.src='./ascended-52d20bf30d.png'
function bearing(a){return (Math.round((a.view??pi)*4/pi)%8+8)%8}
function extraFrame(big,j){
let n=big?3:4,img=big?ascended:diagonal,b=img.naturalWidth/n,x=Math.round(j%n*b),y=Math.round(Math.floor(j/n)*b),w=Math.floor(b)
let h=big?238:131
if(!big&&j===6)return [scaled(img,x,y,w-18,w,h-8,h),61,127]
return [scaled(img,x,y,w,w,h,h),big?[132,124,111,130,114,106,135,118,118][j]:[66,68,64,59,66,66,61,55,56,52,66,66,66,66,66,66][j],big?(j>=6?196:218):127]}

const sections=[
['Камера',[['North','Вверх','KeyW'],['West','Влево','KeyA'],['South','Вниз','KeyS'],['East','Вправо','KeyD'],['Space','Центр на герое'],['KeyC','Следовать','KeyL'],['Minus','Камера медленнее'],['Equal','Камера быстрее'],['ZoomIn','Приблизить','WheelUp'],['ZoomOut','Отдалить','PageDown']]],
['Бой',[['KeyQ','Волна огня'],['KeyW','Ледяной барьер','KeyV'],['KeyE','Рывок'],['KeyR','Метаморфоза'],['KeyX','Удар','KeyY'],['KeyA','Идти с атакой','KeyG'],['KeyS','Остановиться','KeyH'],['ArrowUp','Герой вверх'],['ArrowLeft','Герой влево'],['ArrowDown','Герой вниз'],['ArrowRight','Герой вправо']]],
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
label('Shift + колесо — масштаб   ·   Esc — назад',122,476,15,'#c7cdda','left')}
button(615,451,225,38,'Вернуть управление',()=>{binds={...defaults};waiting='';persistKeys()})}
function act(id){
if(!id)return
if(id==='ZoomIn'||id==='ZoomOut'){if(!room&&mode==='play')zoomGoal=clamp(zoomGoal*Math.exp(id==='ZoomIn'?.14:-.14),.68,1.52);return}
input(id)}
onkeydown=e=>{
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
visages.src='./visages-9417dc97a3.png'
flight.src='./flight-20813b9b1d.png'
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
airborne.src='./airborne-dcc9cb990b.png'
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
let bob=1.6*S(t*2.7),d=p.hurt>0?S(72*t)*2:0
g.drawImage(colored(scaled(visages,big?891:2,2,881,882,110,110)),221+d,425+bob,110,110)
for(let i=0;i<11;i++){let u=(t*.42+i*.377)%1;dot(229+((i*37)%86)+S(i+t*2)*4,535-104*u,.8,auraColor(1,'b0'))}
let fade=g.createLinearGradient(298,0,390,0)
fade.addColorStop(0,'#03071200');fade.addColorStop(.34,'#040813cf');fade.addColorStop(1,'#030811')
box(298,426,118,108,fade)
g.globalCompositeOperation=blendFire()
let power=p.cd>0?S(pi*p.cd/.61):0
light((big?295:282)+d,(big?466:473)+bob,10+power*15+S(t*4)*4,auraColor(0,'d9'))
if(p.hurt>0||pulse)box(225,426,102,108,p.hurt>0?'#ff16154b':'rgba(162,76,238,'+Math.max(0,.52-pulse.age)+')')
g.restore()
if(dead)box(225,426,102,108,'#070d18ac')
rim(225,425,191,110)
box(225,418,191,17,'#070e1bea')
heroTitle()
let vals=[['Урон',(big?'':'2×')+damage()],['Броня',armor()],['Атак/с',(atkSpeed()/.85).toFixed(2)],['Скор.',stride()],['Дальн.',big?438:91]]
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
coastSprite(j,x,y,h);g.restore()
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
let hints=['От западных Врат плыви к маяку, затем иди на восток.','Северный берег, между маяком и Чашей ветра.','Веста ждёт на развилке у южного берега.','Лодочник живёт на перекрёстке в центре предела.','Каменную книгу ищи юго-восточнее Яра.','Лодочник ждёт на центральном перекрёстке.','Прилив → ветер → пепел. Следующая чаша отмечена золотом.','На северо-востоке ожил Хранитель. Выходи из красного круга.','Подойди к арке и коснись колокола.',a.ending===1?'Дар покоя даёт +2 к здоровью.':'Дар проводника даёт +30 к мане.']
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
if(k===3){a.step=4;speak('Я вернулся один. За переправу Хранитель взял моё имя. Теперь даже мать меня не узнаёт. В книге у южной воды остался оттиск печати. Прочти его.')}
else if(k===5){pay(6,45);speak('Яр… Я вспомнил! Чаши зажигают в порядке гибели корабля. Сначала прилив, затем ветер, последним — пепел. Тогда услышишь колокол.')}
else speak(k===9?'Веста узнала меня по голосу. Теперь на столе две чашки.':k<3?'Мой дом на юге. Мать всё ещё ждёт корабль.':tideGoal()+'.')}
if(id==='drowned'){if(k===4){a.step=5;speak('В соляном налёте проступают буквы. «Яр, сын Весты. Отдал имя за право вернуться». Вода смывает строку. Вернись к лодочнику.')}else speak(k<4?'Без медного ключа книга молчит.':'На пустой странице осталась только соль.')}
if(bowls.includes(id)){
if(k!==6)speak(k<6?'Холодная бронза. Яр знает, как разжечь чаши.':'Огонь больше не гаснет.')
else if(bowls.indexOf(id)<a.fires)speak('Эта чаша уже горит.')
else if(id!==bowls[a.fires])speak('Влажный фитиль не загорается. Сначала '+['прилив','ветер','пепел'][a.fires]+'.')
else if(++a.fires===3){pay(7,55);populate();speak('Три огня отражаются в море. Под аркой на северо-востоке скрежещут цепи. Хранитель вышел на берег.')}
else speak(a.fires===1?'Над водой вспыхнул первый огонь. Ищи Чашу ветра на севере.':'Ветер подхватил искру. Последняя чаша на юго-востоке.')}
if(id==='hush'){
if(k===8){say(n,'В бронзе слышны голоса команды. Один удар отпустит их. Если сохранить эхо, оно будет вести корабли в тумане.',['Отпустить команду   ·   +200 здоровья','Оставить эхо   ·   +30 маны']);dialog.tide=true}
else speak(k===9?tideGoal()+'.':k===7?'Хранитель держит язык колокола. Победи его у арки.':'На арке три пустых гнезда. Под ними выбиты волна, перо и уголь.')}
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
if(Math.hypot(p.x-z.x,p.y-z.y)<100&&p.inv<=0&&q.ward<=0&&!dead){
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
dualist.src='./dualist-df03a9f4bc.png'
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
const AX=4200,AY=900,AR=335
let duel=null,reserveFoes=[],ringFloor
function inRing(x,y){return Math.hypot(x-AX,y-AY)<=AR}
function constrainRing(x,y){let f=Math.min(1,(AR-1)/Math.max(1,Math.hypot(x-AX,y-AY)));return [AX+(x-AX)*f,AY+(y-AY)*f]}
function gate(x,y){
if(x<cam-180||x>cam+960/zoom+180||y<cy-30||y>cy+540/zoom+300)return
shadow(x,y,145);g.save()
if(p.y<y&&p.y>y-255&&Math.abs(p.x-x)<130)g.globalAlpha=.32;else if(!q.ep||q.knightWon)g.globalAlpha=.6
drawHD(scaled(rift,135,0,606,512,308,260),x-154,y-254)
g.restore()
if(q.ep&&!q.knightWon){
light(x,y-98,124+S(t*4)*12,'#08efe15a')
for(let i=0;i<32;i++){let u=(t*.42+i*.618)%1;dot(x+S(t*2+i*11)*39,y-31-u*155,1+i%3*.55,'#acfff5')}}
box(x+118,y+8,220,23,'#060d18ec');label(keyName('KeyT')+'   ·   Переправа к маяку',x+228,y+25,14,gold)}
function gateTalk(){
if(!q.ep){say('Врата последней клятвы',q.end?'Поговори с Мартой в Вельграде, чтобы завершить историю и открыть Врата.':'Врата запечатаны. Заверши историю «Пепельный звон» и вернись к Марте.');return}
if(q.knightWon){say('Врата последней клятвы','Всадник повержен. Теперь по ту сторону слышен только ветер.');return}
say('Всадник без головы','100 000 HP   ·   Удар с учётом брони — '+mitigated(800)+' HP. Выйти можно только после победы или смерти. Награда — Клинок клятвы (+400 к урону).',['Переступить порог','Остаться в долине']);dialog.gate=true}
function enterDuel(saved){
if(duel||!q.ep||q.knightWon)return
stopAll();near=null;mode='play';keys={};shots=[];sparks=[];burst=pulse=null;motes=[];timer=0
reserveFoes=foes
duel=saved||{rider:true,x:AX+135,y:AY-35,h:100000,view:pi,angle:pi,walk:false,phase:0,w:0,hit:0,wait:.48,flash:0,charge:0,struck:false,round:0}
foes=duel.h?[duel]:[]
if(!saved){p.x=AX-150;p.y=AY+65;p.angle=p.view=0}
else {p.x=saved.px;p.y=saved.py}
q.duel=duel;arenaCamera();save()}
function arenaCamera(){
zoom=zoomGoal=.68
cam=panX=AX-480/zoom
cy=panY=AY-268/zoom+clamp((p.y-AY)*.68,-220,220)}
function endDuel(win){
stopAll();duel=null;delete q.duel;foes=reserveFoes;reserveFoes=[];shots=[];motes=[];sparks=[];pulse=burst=null
q.cdR=Math.max(0,q.cdR-q.meta);q.meta=q.ward=0;zoom=zoomGoal=.83;tracking=q.follow??false;keys={};near=null;fogAt=-1
if(win){
p.x=580;p.y=1610;p.inv=2;q.knightWon=true
let prev=q.bag[17]
if(prev!=null&&!stash(prev))q.storedBlade=prev
q.bag[17]=5;q.qty[17]=1;centerCamera(true);save()
say('Клятва исполнена','Всадник рассыпался в пепел. Клинок клятвы экипирован и даёт +400 за удар клинком и +1000 за снаряд.'+(prev!=null?(q.storedBlade?' Предыдущий клинок зарезервирован до освобождения ячейки.':' Прежний клинок в рюкзаке.'):''))
sound(590,.8)}}
function riderDamage(e){
if(e.struck||p.inv>0||q.ward>0||dead)return
e.struck=true;p.hurt=.19;p.inv=1;let lost=takeDamage(800);sound(72,.3);toast('−'+lost+' HP')
save()}
function duelTick(d){
let e=duel;near=null;arenaCamera()
if(!e.h){e.fall=(e.fall||0)+d;if(e.fall>1.18)endDuel(true);return}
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
shadow(0,0,90)
if(!e.h){g.globalAlpha=Math.max(0,1-(e.fall||0));g.translate(0,-(e.fall||0)*50)}
if(e.flash>0)g.filter='brightness(1.7)'
drawHD(scaled(rear?still:steed,x,y,w,h,W,H),-W/2,-H+6-bob)
g.filter='none'
let fx=(rear?10:row===2?9:0),fy=-160-bob
light(fx,fy,43,'#38ffdf91')
for(let i=0;i<12;i++){let u=(i*.618+t*1.25)%1;dot(fx+S(i*4+t*6)*10-u*10,fy-u*37,2.4*(1-u),'#85ffec')}
g.restore()
if(e.hit>0){g.beginPath();g.arc(e.x,e.y-49,118,e.angle-1.36,e.angle+1.36);g.lineWidth=e.hit*25;g.strokeStyle='#87fff6';g.stroke()}}
function arenaFloor(){
if(!ringFloor){
let old=g;ringFloor=document.createElement('canvas');ringFloor.width=ringFloor.height=900;g=ringFloor.getContext('2d')
g.translate(450,450);g.save();g.beginPath();g.arc(0,0,AR+24,0,pi*2);g.clip()
box(-370,-370,740,740,g.createPattern(stone,'repeat'));box(-370,-370,740,740,'#06101aca')
light(0,0,380,'#39566989');g.restore()
for(let r of [78,84,252,282,290,335,342,360]){
g.beginPath();g.arc(0,0,r,0,pi*2);g.strokeStyle=r===335?'#4ef4dc':r===342?'#172d33':'#936c45';g.lineWidth=r===342?9:2;g.stroke()}
for(let i=0;i<48;i++){g.rotate(pi/24);line(0,342,0,360,'#a07e57',2);gem(0,314,i%4?4:9,i%4?'#b29673':'#72fdf3')
if(i%6===0){poly('#98734c59',-23,74,0,244,23,74,0,118);gem(0,266,10,gold);light(0,344,47,'#27dbcd70')}}
g=old}
g.drawImage(ringFloor,AX-450,AY-450)
for(let i=0;i<12;i++){let a=i*pi/6;light(AX+C(a)*342,AY+S(a)*342,42+8*S(t*4+i),'#22ffd94a')}}
function arenaWorld(){
let e=duel;box(0,0,960,540,'#030911')
g.save();g.scale(zoom,zoom);g.translate(-cam,-cy);arenaFloor()
if(e.w>0){
g.save();g.translate(e.x,e.y);g.rotate(e.angle);g.fillStyle='#ff303952';g.strokeStyle='#ff8764';g.lineWidth=3
g.beginPath()
if(e.rush)g.rect(0,-61,e.distance,122)
else{g.moveTo(0,0);g.arc(0,0,146,-1.39,1.39);g.closePath()}
g.fill();g.stroke();g.restore()}
markerPing();targetRing();wake();aura()
if(p.y<e.y)actor(p,false)
drawSteed(e)
if(p.y>=e.y)actor(p,false)
for(let b of sparks)dot(b.x,b.y,2,'#ffb872')
g.restore()
if(mode==='play'){hud()
box(180,7,600,56,'#060b15ed');rim(180,7,600,56)
label('ВСАДНИК БЕЗ ГОЛОВЫ',480,29,18,'#ffdfaf')
bar(200,36,560,20,e.h/100000,'#9b2135',e.h+' / 100000')
if(e.w>0)label(e.rush?'Рывок   ·   Уйди с линии':'Замах   ·   Уйди из сектора',480,84,17,'#ffc397')
if(!e.h)label('Клятва исполнена',480,180,27,gold)}}
function ringMini(){
box(10,422,202,110,'#090f18');dot(64,477,47,'#24404a')
for(let a of [p,duel])dot(64+(a.x-AX)*.133,477+(a.y-AY)*.133,4,a===p?'#69ff94':'#ff5164')
label('Врата',161,454,16,gold);label('Удар  '+mitigated(800)+' HP',161,480,14,'#ff9887');label('Выход закрыт',161,507,13,'#c7d2d7')}


goods[5]=['Клинок клятвы',0,'+400 за удар клинком, +1000 за снаряд.'];rarity[5]='Легендарное';rarityInk[5]='#ffc354'
const stock={forge:[1,2,9,10],inn:[0,15,16],market:[3,11,12,13,14]}
const gearSlot={1:16,2:17,3:18,5:17,9:16,10:17,11:19,12:20,13:18,14:19}
const supplies={0:[300,0],15:[0,45],16:[160,20]}
function stockList(){return stock[room?.id]||stock.market}
function addItem(i,name,cost,desc,tier){
goods[i]=[name,cost,desc];rarity[i]=['Обычное','Редкое','Эпическое'][tier];rarityInk[i]=['#ddd1b8','#75d0ff','#de9aff'][tier]}
addItem(9,'Латы бастиона',180,'+300 HP и +4 брони.',2)
addItem(10,'Клык заката',165,'+220 за удар клинком, +550 за снаряд.',2)
addItem(11,'Сапоги гонца',55,'+45 к скорости передвижения.',1)
addItem(12,'Сердце рябины',135,'+400 к максимальному здоровью.',2)
addItem(13,'Печать утёса',95,'+2 брони. Складывается с доспехами.',1)
addItem(14,'Шаг бури',150,'+85 к скорости передвижения.',2)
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
function armor(){return Math.floor(q.lvl/10)+(q.bag[16]===9?4:q.bag[16]===1?2:0)+(q.bag[18]===13?2:0)}
function protection(){return Math.round(1000*armor()/(8+armor()))/10}
function mitigated(base){return Math.max(1,Math.round(base*8/(8+armor())))}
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
g.fillText('Terrorblade',320,431,151)
for(let x of [241,399]){gem(x,426,5,auraColor(1));gem(x,426,3.8,auraColor())}
g.restore()}
if(document.fonts){document.fonts.load('16px Valley');document.fonts.load('14px Herald')}


function takeDamage(base){
let amount=mitigated(base)
p.h=Math.max(0,p.h-amount);q.rest=5;q.healPart=0
if(!p.h)down()
return amount}
function recoverHP(d){
let active=Math.max(0,d-q.rest)
q.rest=Math.max(0,q.rest-d)
if(p.h<=0||p.h>=maxHealth()){q.healPart=0;return}
q.healPart+=maxHealth()*.01*active
let heal=Math.floor(q.healPart+1e-8)
q.healPart-=heal;p.h=Math.min(maxHealth(),p.h+heal)}
function tune(e,i){
let offset=e.boss?0:[0,-1,0,1,0][i%5]
e.level=clamp((q.lvl||1)+offset,1,50)
let n=e.level-1
e.h=e.cap=e.warden?1200+160*n:e.boss?800+130*n:300+65*n
e.power=100+(e.boss?14:10)*n
e.coins=e.boss?36+8*n:18+4*n}
function gearArt(id,x,y,h){
g.save();g.translate(x,y);g.scale(h/64,h/64)
let k=['#7ddafa','#ff693a','#e9b574','#ff3156','#8cfcde','#c5a1ff','#349aff','#ffba62'][id-9]
light(0,0,32,k+'55')
if(id===9||id===10||id===13||id===15){
g.filter=id===15?'hue-rotate(220deg) saturate(1.7)':id===10?'hue-rotate(150deg) saturate(1.7)':id===13?'hue-rotate(88deg)':'saturate(.6) brightness(1.35)'
icon(({9:1,10:2,13:3,15:0})[id],0,0,62);g.filter='none'
if(id!==15){gem(19,17,11,'#211926');gem(19,17,8,k);gem(18,15,3,'#fff')}} 
else if(id===12){
for(let i=-1;i<=1;i+=2)for(let j=0;j<10;j++)dot(i*(19-j*2),-25+j*2.35,1.8,j%2?'#976042':'#ffce87')
poly('#fdc282',0,-7,14,5,0,26,-14,5);poly('#7d071f',0,-4,11,5,0,22,-11,5)
poly(k,0,-4,11,5,-11,5);poly('#dc1538',-11,5,0,22,0,5);gem(-3,3,3,'#fff');light(0,8,19,'#ff154444')}
else if(id===16){
for(let i=0;i<4;i++){g.save();g.translate(0,7-i*3);g.scale(1,.56);dot(0,0,26-i,['#361b17','#904322','#e6a14a','#ffca68'][i]);g.restore()}
for(let i=-1;i<=1;i++){line(i*10-3,-7,i*10+3,4,'#a24e28',4);line(i*10,-7,i*10+6,3,'#fff0ad',2)}}
else{
poly('#191421',-18,-23,7,-23,4,0,13,9,24,12,26,22,-19,22,-14,2)
poly('#72516c',-15,-20,4,-20,0,3,12,12,20,13,23,18,-15,18,-11,0)
poly('#332941',-15,-20,-6,-19,-6,9,20,16,-14,17,-11,0)
for(let i=0;i<3;i++){let b=i*8-17;poly(k,-18,b-5,6,b-4,2,b+1,-9,b+3)}
line(-17,20,24,20,k,2);gem(-4,4,5,k);gem(-4,3,2,'white')
if(id===14)for(let i=0;i<3;i++)poly('#dad4ff',-10,i*5,-27,-20+i*9,-19,-4+i*6)}
g.restore()}
function shop(){
menuTop(room&&merchants[room.id]?merchants[room.id][0]:'Северные ряды')
stockList().forEach((i,j)=>{
let [name,price,desc]=goods[i],y=100+j*72,over=hitBox(54,y,852,65),owned=!supplies[i]&&q.bag.includes(i)
box(54,y,852,65,over?'#293e51':'#14202cee');box(54,y,3,65,rarityInk[i]);icon(i,99,y+32,56)
label(name,144,y+27,20,rarityInk[i],'left');label(desc,144,y+50,16,'#cedadd','left')
let ok=!owned&&price<=q.money
box(695,y+10,190,45,ok?'#57432b':'#242934');rim(695,y+10,190,45)
label(owned?'Куплено':'Купить   ·   '+price+' зол.',790,y+39,17,ok?gold:'#bcbac3')})
label(t<tipUntil?tip:room?.id==='inn'?'Еда и фласки восстанавливаются вместе за 6 секунд.':'Оружие и броня у Брана   ·   Еда и фласки у Миры   ·   Сапоги и украшения на рынке',480,491,17)}

function loop(now){let d=Math.min(.05,(now-last)/1000);last=now;t+=d;if(mode==='play')update(d);frame();requestAnimationFrame(loop)}
let last=performance.now()
const loader=document.getElementById('loader')
const resources=[nature,atlas,stone,melee,demon,sellers,cast,lake,panorama,houses,portraits,roomsImage,itemsImage,sigils,diagonal,ascended,visages,flight,airborne,tides,plumes,steed,rift,dualist,still]
let loaded=0
Promise.all(resources.map(im=>im.decode().then(()=>{loader.textContent='Загрузка долины · '+(++loaded)+' / '+resources.length}))).then(()=>{loader.remove();last=performance.now();requestAnimationFrame(loop)}).catch(()=>{loader.textContent='Ошибка загрузки. Обновите страницу.'})
