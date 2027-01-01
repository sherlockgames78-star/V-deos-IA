// Minha Sombra, ep. 2. Cenas: sala 0-8 | corredor 8-16 | quadro de luz 16-31 | chamada 31-35.5
const DUR=35.5,G=1420,WB=1255,H=600;
const WARM=[255,205,140],DARK='rgb(38,48,104)',LIT=[255,226,178];
const pulse=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
// braço alcança um ponto (x,y)
function reach(p,x,y,n=1,k=1){const J=joints(p),s=J['A'+n][0],u=.155*p.h,f=.15*p.h,X1=(x-s[0])*Math.sign(p.dir||1),Y1=y-s[1],D=Math.min(Math.hypot(X1,Y1),(u+f)*.999);
 const th=Math.atan2(X1,Y1),a=th-Math.acos(cl((u*u+D*D-f*f)/(2*u*D),-1,1)),ex=Math.sin(th)*D-Math.sin(a)*u,ey=Math.cos(th)*D-Math.cos(a)*u;
 let e=Math.atan2(ex,ey)-a;while(e<-Math.PI)e+=2*Math.PI;while(e>Math.PI)e-=2*Math.PI;p['a'+n]=lerp(p['a'+n],a,k);p['e'+n]=lerp(p['e'+n],e,k);return p}
function sit(x,t){const p=base(x,G,H,1);p.hy=G-.065*H;p.f1x=x+.34*H;p.f2x=x+.27*H;p.lean=-.16+.012*Math.sin(t*3);p.a1=.75;p.e1=.55;p.a2=.6;p.e2=.6;p.ht=.05;p.wind=.05;return p}
function dots(x,y,a,r=7){if(a<=0)return;X.save();X.globalAlpha=a;X.fillStyle='#d9cf9a';X.shadowColor='#d9cf9a';X.shadowBlur=14;for(const s of[-1,1]){X.beginPath();X.arc(x+s*r*2.1,y,r,0,7);X.fill()}X.restore()}
function bulb(x,y,L,top=-400){X.strokeStyle='#14151f';X.lineWidth=7;X.beginPath();X.moveTo(x,top);X.lineTo(x,y-46);X.stroke();X.fillStyle='#1d1e2a';X.beginPath();X.moveTo(x-20,y-52);X.lineTo(x+20,y-52);X.lineTo(x+66,y-4);X.lineTo(x-66,y-4);X.fill();
 X.fillStyle=mix([58,58,70],[255,238,190],L);X.beginPath();X.arc(x,y+4,25,0,7);X.fill();
 if(L>.05){X.save();X.globalCompositeOperation='lighter';const g=X.createRadialGradient(x,y,0,x,y,240);g.addColorStop(0,`rgba(255,205,120,${.6*L})`);g.addColorStop(1,'rgba(255,180,90,0)');X.fillStyle=g;X.fillRect(x-240,y-240,480,480);X.restore()}}
// ---- sala (a mesma do ep. 1)
const room=mk(),q=room.getContext('2d');
{q.fillStyle='#b9a68f';q.fillRect(0,0,W,WB);for(let i=0;i<14;i++){q.fillStyle=i%2?'#b19c84':'#bfae98';q.fillRect(i*80,0,80,WB)}
 q.fillStyle='#8c7058';q.fillRect(0,WB-46,W,46);q.fillStyle='#7a5a44';q.fillRect(0,WB,W,700);q.strokeStyle='#5f4434';q.lineWidth=5;for(let i=0;i<7;i++){const y=WB+i*i*13+i*28;q.beginPath();q.moveTo(0,y);q.lineTo(W,y);q.stroke()}
 q.fillStyle='#5b4030';q.fillRect(80,330,230,290);q.fillStyle='#d9d2c2';q.fillRect(100,350,190,250);q.fillStyle='#3e8eff';q.beginPath();q.arc(170,455,24,0,7);q.fill();q.fillRect(163,480,14,85);q.fillStyle='#c06a86';q.beginPath();q.arc(228,480,20,0,7);q.fill();q.fillRect(222,500,12,65);
 q.fillStyle='#eee7d8';q.beginPath();q.roundRect(478,768,62,92,8);q.fill();q.fillStyle='#fffaf0';q.beginPath();q.roundRect(495,788,28,50,5);q.fill();q.strokeStyle='#a79c88';q.lineWidth=3;q.strokeRect(495,788,28,50);
 q.fillStyle='#5b4030';q.fillRect(782,502,286,WB-502);q.fillStyle='#8a5b3c';q.fillRect(800,520,250,WB-520);q.fillStyle='#764a30';q.fillRect(835,570,180,260);q.fillRect(835,890,180,300);q.fillStyle='#e0b95a';q.beginPath();q.arc(830,870,12,0,7);q.fill()}
const OFFS=[[1.05,1.9],[2.35,2.75],[3.1,3.4],[3.65,3.85]],BREAK=5.45;
const BX=610,BY=545;
function sala(t){
 let on=t<BREAK;for(const[a,b]of OFFS)if(t>=a&&t<b)on=false;
 const n=OFFS.filter(o=>t>=o[1]).length,L=on?1:0;let imp=0;for(const[a,b]of OFFS)for(const e of[a,b])if(t>=e)imp=Math.max(imp,Math.exp(-(t-e)*12));if(t>=BREAK)imp=Math.exp(-(t-BREAK)*6)*2;
 const zk=ss(1.1,3.7,t)*(1-ss(4.6,5.1,t));
 const k={x:lerp(540,545,zk),y:lerp(930,890,zk),z:lerp(1.02,1.4,zk),...shake(t,12*imp+(t<1?6:0))};
 cam(X,k);X.drawImage(room,0,0);X.fillStyle='#1b1410';X.fillRect(-200,HH,1500,300);X.fillStyle='#b9a68f';X.fillRect(-200,-300,1500,301);
 // heroi
 let hp,f={open:1.35,pup:.55,brow:1,mouth:.8};const SX1=640;
 const press=()=>{const p=stand(SX1,G,H,-1,t,.6);p.lean=.14;p.f2x=SX1+.15*H;return p};
 if(t<.42){hp=stand(765,G,H,-1,t,0);hp.lean=-.2;hp.a1=1.5;hp.e1=.9;hp.a2=1.2;hp.e2=1;hp.hx+=3*Math.sin(t*63);hp.ht=-.15;f.mouth=1}
 else if(t<1.0){const u=ss(.42,.95,t);const a=stand(765,G,H,-1,t,0);a.lean=-.2;a.a1=1.5;a.e1=.9;hp=mixP(a,press(),u);const j=Math.sin(u*Math.PI);hp.hy-=j*40;hp.f1y-=j*80;hp.f2y-=j*30*(1-u);hp.lean=lerp(hp.lean,.45,j);reach(hp,512,815,2,ss(.6,1,t));hp.wind=.9}
 else if(t<4.55){hp=press();let hit=0;for(const[a]of OFFS)hit=Math.max(hit,pulse(a-.13,a,a+.05,a+.3,t));const rest=(t>4)?ss(4,4.2,t):0;reach(hp,lerp(555,512,hit),lerp(800,815,hit),2,1-rest);hp.a1=.5;hp.e1=1.5;
  if(rest){hp.lean=lerp(.14,-.1,rest);hp.a1=lerp(.5,2.3,rest);hp.e1=lerp(1.5,1.1,rest);hp.a2=lerp(hp.a2,2.2,rest)}
  f={open:on?1.35:1,pup:on?.55:.8,brow:on?1:.5,mouth:on?.6:.25}}
 else if(t<5.95){ // pulo na lampada
  const c=pulse(4.55,4.85,4.88,5.02,t),u=cl((t-4.95)/.95),j=t>4.95?4*u*(1-u)*215:0;hp=stand(SX1+10,G,H,-1,t,0);hp.hy+=c*.1*H-j;hp.lean=.1+c*.25;hp.f1y-=Math.max(0,j-10)*.85;hp.f2y-=Math.max(0,j-10)*1.05;
  const s=ss(5.2,5.45,t)*(1-ss(5.6,5.9,t));hp.a1=lerp(-.7*c+.2,2.9,s);hp.e1=.25;hp.a2=lerp(-.9*c,1.0,s);f={open:1.3,pup:.7,brow:-1,mouth:.7}}
 else{hp=stand(SX1+10,G,H,-1,t,1);const br=Math.sin(t*9)*.05;hp.lean=.1+br;hp.a1=.2;hp.ht=-.05;f={open:.9,pup:1,brow:.3,mouth:.25}
  if(t>7){const r=ss(7.05,7.2,t);f={open:1.35,pup:.6,brow:1,mouth:.5*r};hp.lean=lerp(.1,-.14,r);hp.a1=lerp(.2,.9,r);hp.e1=lerp(.25,1.4,r)}}
 hp.look=hp.dir;
 // sombra
 let sp;
 if(on){const gr=[1.42,1.5,1.58,1.66,1.8][n]+(n==0?.14*ss(.05,.5,t):0);sp=stand([265,300,290,280,270][n]+(n==0?50*ss(.05,.5,t):0),WB,H*gr,1,t,.5);sp.lean=n==0?lerp(.22,.36,ss(0,.4,t)):.18+.05*n;sp.ht=.26;
  if(n<4){reach(sp,509,800,1,n?1:1);if(n==0){sp.a2=lerp(-.1,1.75,ss(.05,.4,t));sp.e2=.3}}else{const r=ss(3.85,4.2,t);sp.a1=lerp(1,1.9,r)+.05*Math.sin(t*9);sp.e1=.5;sp.a2=lerp(.5,1.4,r)+.05*Math.sin(t*8);sp.e2=.6;sp.lean=.38;if(t>5){sp.a1=2.3;sp.a2=1.9}}
  shadowLayer(k,c=>figure(c,sp,t,BLK),.9,2.2)}
 const spill=ss(7.05,7.12,t);
 lights(k,mix([38,48,104],LIT,L),on?[]:[{x:-120,y:900,r:900,i:.95*spill,c:WARM,sy:1.3}]);
 cam(X,k);bulb(BX,BY,t<BREAK?L:0,-400);
 if(sp)sEyes(X,joints(sp),sp,1,n==0?1:n==4?ss(3.95,4.3,t):.8);
 cam(X,k);const J=figure(X,hp,t,HERO(on?1:.34+.35*spill));face(X,J,hp,f);
 if(t>BREAK&&t<BREAK+.7){const u=t-BREAK;for(let i=0;i<22;i++){const a=rnd(i)*6.3,v=250+rnd(i+40)*520;X.fillStyle=i%3?`rgba(255,220,140,${1-u/.7})`:'#dfe6ff';X.beginPath();X.arc(BX+Math.cos(a)*v*u,BY+Math.sin(a)*v*u*.6+1100*u*u,5+rnd(i+9)*6,0,7);X.fill()}
  X.setTransform(1,0,0,1,0,0);X.fillStyle=`rgba(255,250,230,${.75*Math.exp(-u*22)})`;X.fillRect(0,0,W,HH)}
 vig(on?.45:.6);
 if(t<1.05)txt('Ela entrou\nna casa dele!',W/2,255,92,{s:.92+.08*back(-.15,.15,t),a:1-ss(.98,1.05,t)});
 say(k,J,t,1.2,1.88,'Ufa...',70);say(k,J,t,2.75,4.0,'Apaga!\nAPAGA!',76);
 say(k,J,t,5.85,7.0,'Agora acabou.',64);
}
// ---- corredor (lampada i em LX0-SP*i)
const SP=460,lampX=i=>-100-SP*i,NL=7,STOP=-3130,V=1000,T0=8;
const heroC=t=>Math.max(STOP,120-V*(t-T0));
const offT=i=>T0+(120-lampX(i)+10)/V;
const REON={3:12.5,4:13.0,5:13.45,6:13.85};
function corr(t){
 const tS=T0+(120-STOP)/V; // 11.25
 const Ls=i=>{const r=REON[i]??(i<3?12.5:99);return t<offT(i)?1:(t>r?(t<r+.05?.4:t<r+.09?.1:1):0)};
 const x=heroC(t),pan=ss(tS,tS+.7,t),run=t<tS;let imp=0;for(const i in REON)if(t>REON[i])imp=Math.max(imp,Math.exp(-(t-REON[i])*8));
 const close=ss(13.85,14.5,t),k={x:lerp(lerp(x-110,STOP+500,pan),STOP+230,close),y:lerp(870,900,close),z:lerp(lerp(1.02,.84,pan),1.05,close),...shake(t,(run?4:0)+13*imp),r:run?.01*Math.sin(t*3):0};
 cam(X,k);const hw=W/2/k.z+80,a=k.x-hw,b=k.x+hw;
 X.fillStyle='#8fa08e';X.fillRect(a,-220,b-a,WB+220);for(let i=Math.floor(a/92);i*92<b;i++){X.fillStyle=i%2?'#879a88':'#98a996';X.fillRect(i*92,-220,92,WB+220)}
 X.fillStyle='#6b5a4a';X.fillRect(a,930,b-a,325);X.fillStyle='#7d6a57';X.fillRect(a,915,b-a,18);for(let i=Math.floor(a/230);i*230<b;i++){X.fillStyle='#5d4d3f';X.fillRect(i*230+20,965,190,230)}
 X.fillStyle='#4b3c30';X.fillRect(a,WB-34,b-a,34);X.fillStyle='#6f4f3c';X.fillRect(a,WB,b-a,1400);X.fillStyle='#7f2f38';X.fillRect(a,WB+70,b-a,190);X.fillStyle='#b08a4a';X.fillRect(a,WB+80,b-a,8);X.fillRect(a,WB+242,b-a,8);
 X.fillStyle='#2b241f';X.fillRect(a,-1100,b-a,880);X.fillStyle='#4b3c30';X.fillRect(a,-220,b-a,30);
 for(let i=-1;i<=NL;i++){const c=lampX(i)+SP/2;if(c<STOP+150)continue;X.fillStyle='#4d3728';X.fillRect(c-62,560,124,160);X.fillStyle=['#c9c2ae','#aebfc4','#c7b3a0'][((i%3)+3)%3];X.fillRect(c-48,574,96,132);X.fillStyle='#55606b';X.beginPath();X.arc(c,628,24,0,7);X.fill();X.fillRect(c-34,662,68,40)}
 for(let i=0;i<NL;i++){const lx=lampX(i)-20;X.fillStyle='#eee7d8';X.beginPath();X.roundRect(lx-22,790,44,70,6);X.fill();X.fillStyle='#fff';X.fillRect(lx-9,808,18,34)}
 // porta do fim
 const dx=STOP-170,op=ss(14.95,15.2,t);X.fillStyle='#3d2c20';X.fillRect(dx-118,500,236,WB-500);X.fillStyle='#05060c';X.fillRect(dx-100,520,200,WB-520);X.fillStyle='#8a5b3c';const pw=200*(1-.8*op);X.fillRect(dx-100,520,pw,WB-520);X.fillStyle='#764a30';X.fillRect(dx-100+pw*.15,570,pw*.7,250);X.fillRect(dx-100+pw*.15,880,pw*.7,300);X.fillStyle='#e0b95a';X.beginPath();X.arc(dx-100+pw*.88,870,11,0,7);X.fill();
 // sombra sob a ultima lampada acesa
 let sp,cur=-1;for(const i of[3,4,5,6])if(t>REON[i])cur=i;
 if(cur>0){const u=t-REON[cur],sc=[1.25,1.4,1.55,1.75][cur-3],sx=lampX(cur)+[40,40,30,60][cur-3];sp=stand(sx,WB,H*sc,-1,t,.5);sp.ht=.24;sp.lean=.08+.06*(cur-3);sp.a1=.5+.3*(cur-3);sp.e1=.4;sp.a2=.2+.3*(cur-3);sp.e2=.5;
  if(cur==6){const r=ss(0,.5,u);sp.lean=lerp(.2,.42,r);sp.a1=1.6+.06*Math.sin(t*9);sp.e1=lerp(.9,.1,r);sp.a2=1.3+.06*Math.sin(t*8);sp.e2=.5;const fol=ss(14.9,15.7,t)*120;for(const q of['hx','f1x','f2x'])sp[q]-=fol}
  shadowLayer(k,c=>figure(c,sp,t,BLK),.88*Ls(cur),2.6)}
 const ls=[];for(let i=0;i<NL;i++)ls.push({x:lampX(i),y:800,r:i==3?950:600,i:Ls(i),c:WARM,sy:1.7});
 lights(k,DARK,ls);cam(X,k);for(let i=0;i<NL;i++)bulb(lampX(i),330,Ls(i),-200);
 dots(STOP+1010,790,.8*pulse(11.75,11.9,12.4,12.48,t)*(t>12.08&&t<12.16?0:1),8);
 if(sp&&Ls(cur)>.3)sEyes(X,joints(sp),sp,1,1);
 // heroi
 cam(X,k);let hp,f={open:1.25,pup:.65,brow:1,mouth:.7+.2*Math.sin(t*15)};
 if(t<tS+.25){hp=gait(x,G,H,-1,-x/runLen(H),true);let s=0;for(let i=0;i<NL;i++)s=Math.max(s,pulse(offT(i)-.16,offT(i),offT(i)+.04,offT(i)+.17,t));hp.a1=lerp(hp.a1,2.0,s);hp.e1=lerp(hp.e1,.25,s)}
 const st=()=>{const p=stand(STOP,G,H,1,t,1),br=Math.sin(t*11)*.05;p.lean=.16+br;p.a1=.3;p.e1=.5;p.f2x=STOP-.14*H;return p};
 if(t>=tS){const c=ss(tS,tS+.25,t);hp=c<1?mixP({...hp,dir:1,lean:-.2},st(),c):st();f={open:1.1,pup:.8,brow:.7,mouth:.35};
  if(t>12.5){const r=ss(12.5,12.7,t);hp.lean=lerp(.16,-.12,r);hp.a1=lerp(.3,.9,r);hp.e1=lerp(.5,1.5,r);f={open:1.35,pup:.6,brow:1,mouth:.35+.12*cur}}
  if(t>14.5){const u=ss(14.5,14.7,t),x2=lerp(STOP,dx-10,ss(14.9,15.6,t));const r=gait(x2,G-60*ss(15.1,15.6,t),H,-1,-(x2)/runLen(H),true);const p=stand(STOP,G,H,-1,t,0);p.lean=.25;reach(p,dx+70,870);hp=t<14.9?mixP({...hp,dir:-1},p,u):mixP(p,r,ss(14.9,15.05,t));f.mouth=.9}}
 hp.look=hp.dir;let l=0;for(let i=0;i<NL;i++)l=Math.max(l,Ls(i)*Math.exp(-(((hp.hx-lampX(i))/300)**2)));
 if(t<15.62){const J=figure(X,hp,t,HERO(.34+.66*l));face(X,J,hp,f);vig(.6);
  say(k,J,t,8.35,10.2,'Todas!\nTem que apagar todas!',60);say(k,J,t,11.5,12.45,'Foi... a última.',62);say(k,J,t,13.9,15.0,'NÃO! NÃO!',84)}else vig(.6)}
// ---- quadro de luz
const ar=mk(),z=ar.getContext('2d');
{z.fillStyle='#8f8a96';z.fillRect(0,0,W,WB);for(let r=0;r<15;r++)for(let i=-1;i<8;i++){const v=rnd(r*17+i*5);z.fillStyle=mix([128,122,138],[150,144,158],v);z.fillRect(i*160+(r%2)*80+3,r*84+3,154,78)}
 z.fillStyle='#4a4652';z.fillRect(0,WB-30,W,30);z.fillStyle='#5f5a64';z.fillRect(0,WB,W,700);z.strokeStyle='#4b4751';z.lineWidth=4;for(let i=0;i<6;i++){z.beginPath();z.moveTo(0,WB+i*i*16+i*30);z.lineTo(W,WB+i*i*16+i*30);z.stroke()}
 z.fillStyle='#34303a';z.fillRect(60,300,240,330);z.fillStyle='#7f9be0';z.fillRect(78,318,204,294);z.fillStyle='#eef3ff';z.beginPath();z.arc(215,390,34,0,7);z.fill();z.fillStyle='#34303a';z.fillRect(174,318,12,294);z.fillRect(78,458,204,12);
 z.fillStyle='#55515c';z.fillRect(394,0,14,780);z.fillRect(424,0,10,780);
 z.fillStyle='#39414c';z.fillRect(325,775,190,250);z.fillStyle='#20252d';z.fillRect(340,790,160,220);for(let r=0;r<2;r++)for(let i=0;i<4;i++){z.fillStyle='#8d97a5';z.fillRect(352+i*36,930+r*36,26,26)}}
const LEV=18.1,LMP=[1010,290],PH=[770,1385],ON2=23.9,DIE=30.35;
function quadro(t){
 const on=t<LEV,sitK=ss(19.3,20.1,t),die=[[29.5,29.58],[29.85,29.98],[30.15,30.2]];let P=t>ON2&&t<DIE?(t<ON2+.07?.5:1):0;for(const[a,b]of die)if(t>a&&t<b)P=.08;
 const zs=ss(25.9,27.0,t)*(1-ss(28.6,28.9,t)*0),end=ss(30.5,31.0,t);
 let k={x:540,y:930,z:1.03};if(t<LEV+1){const c=ss(16.9,18,t);k={x:lerp(540,500,c),y:lerp(930,915,c),z:lerp(1.03,1.3,c*(1-ss(18.5,19.3,t))),...shake(t,t>LEV?22*Math.exp(-(t-LEV)*7):2)}}
 else if(t<ON2){const c=ss(20,23.5,t);k={x:lerp(540,600,c),y:lerp(930,1130,c),z:lerp(1.03,1.5,c)}}
 else if(t<DIE){const c=zs;k={x:lerp(560,675,c),y:lerp(925,430,c),z:lerp(1.0,2.1,c),...shake(t,16*Math.exp(-(t-24.5)*4)*(t>24.5?1:0)+1)}}
 cam(X,k);X.drawImage(ar,0,0);X.fillStyle='#8f8a96';X.fillRect(-200,-300,201,1555);X.fillRect(1079,0,200,1255);X.fillRect(-200,-300,1500,301);X.fillStyle='#5f5a64';X.fillRect(-200,WB,201,900);X.fillRect(1079,WB,200,900);X.fillRect(-200,HH,1500,300);
 // alavanca
 const lv=ss(LEV-.14,LEV,t),ly=lerp(835,905,lv);X.fillStyle='#14171c';X.fillRect(405,815,30,105);X.fillStyle=lv<.5?'#49c46a':'#e04545';X.beginPath();X.arc(465,830,9,0,7);X.fill();X.fillStyle='#e04545';X.fillRect(392,ly-11,56,22);
 // heroi
 let hp,f={open:1.25,pup:.65,brow:1,mouth:.6};const HXX=585;
 if(t<16.65){const x=lerp(1180,HXX,cl((t-16)/.6));hp=gait(x,G,H,-1,-x/runLen(H),true);const s=stand(HXX,G,H,-1,t,0);hp=mixP(hp,s,ss(16.5,16.65,t))}
 else if(t<19.0){hp=stand(HXX,G,H,-1,t,.6);hp.lean=.12+.16*pulse(LEV-.5,LEV-.3,LEV+.3,LEV+.7,t);const r=ss(16.7,17,t)*(1-ss(18.6,19,t));reach(hp,425,ly,1,r);reach(hp,420,ly+8,2,ss(17.5,17.65,t)*r);hp.f2x=HXX+.15*H;hp.f1x=HXX-.06*H;f={open:1.2,pup:.7,brow:t>17.4?-1:1,mouth:t>17.4?.9:.5};if(t>LEV+.2)f={open:1,pup:.9,brow:.4,mouth:.25}}
 else{const a=stand(HXX,G,H,1,t,1),S=sit(540,t);S.lean+=.03*Math.sin(t*5)*(1-ss(22,22.6,t));hp=mixP(a,S,sitK);if(t<19.25){hp.dir=lerp(-1,1,ss(19,19.25,t))}
  f={open:lerp(1,.7,ss(19.5,20.3,t)),pup:1,brow:.3,mouth:.18};
  if(t>20.6&&t<22.2){f.open=.08;f.mouth=.1;hp.ht=-.12*ss(20.6,20.9,t)}
  if(t>=22.2){const r=ss(22.2,22.35,t);f={open:lerp(.08,1.3,r),pup:.7,brow:1,mouth:.02}}
  if(t>ON2){const r=ss(24.0,24.25,t);f={open:1.4,pup:.5,brow:1,mouth:.3+.6*ss(24.4,24.6,t)*(1-ss(25.9,26.3,t)),ly:-1};hp.ht=-.3*r;hp.lean=lerp(hp.lean,-.34,r);hp.a1=lerp(.75,1.9,r);hp.e1=lerp(.55,.9,r);hp.a2=lerp(.6,-.7,r);hp.e2=lerp(.6,-.1,r);hp.hx+=2.5*Math.sin(t*63)}
  if(t>DIE){f={open:1.3,pup:.6,brow:1,mouth:0};hp.ht=-.02;const J=joints(hp);reach(hp,J.hd[0]+J.r*.5,J.hd[1]+J.r*.6,1)}}
 if(t>=19.25||t<19)hp.look=hp.dir;else hp.look=hp.dir;
 // sombra
 let sp,eye=0,sm=0,ed=-1,fin=0;
 if(on&&t>16.5){sp=stand(lerp(1120,905,ss(16.5,17.3,t)),WB,H*1.6,-1,t,.5);sp.lean=.2+.2*ss(17,17.6,t);sp.ht=.2;reach(sp,660,900,1,ss(16.9,17.4,t));sp.a2=1.1;sp.e2=.4;eye=1;ed=-.45+.6*Math.sin((t-17)*13)*ss(17,17.2,t)*(1-ss(17.95,18.05,t))-.3}
 if(P>0){const gr=back(ON2,24.5,t);sp=stand(860,WB,H*lerp(1.2,1.82,cl(gr)),-1,t,.5);sp.lean=.26+.06*ss(24.4,25.2,t);sp.ht=.34;const o=1-ss(26.6,27.1,t);sp.a1=lerp(.3,1.9,ss(24.2,24.6,t))*o+.3*(1-o)+.04*Math.sin(t*7);sp.e1=.5;sp.a2=lerp(.4,1.35,ss(24.2,24.6,t))*o+.25*(1-o);sp.e2=.55;
  const tr=ss(28.65,28.85,t);sp.ht=lerp(lerp(.34,-.2,ss(26.5,27,t)),-.3,tr);ed=lerp(-1,1.1,tr);sm=ss(25,25.4,t)*(1-ss(28.5,28.7,t));eye=ss(24.5,24.58,t)*(t>25.7&&t<25.8?.1:1)*lerp(1,.65,tr);if(tr>0&&t>29.2)eye*=1.5;
  fin=ss(26.7,27.15,t)*(1-ss(28.5,28.8,t));const J=joints(sp),th=-(sp.lean+sp.ht)*.8,lx=-J.r*.3,ly2=J.r*1.25;reach(sp,J.hd[0]+lx*Math.cos(th)-ly2*Math.sin(th),J.hd[1]+lx*Math.sin(th)+ly2*Math.cos(th),1,ss(26.7,27.15,t))}
 if(sp)shadowLayer(k,c=>figure(c,sp,t,BLK),.9*(on?1:P),2.4);
 // celular no chao
 const ph=ss(19.95,20.15,t);
 lights(k,on?mix([38,48,104],LIT,.55):DARK,[{x:LMP[0]-120,y:800,r:950,i:on?.8:0,c:WARM,sy:1.3},{x:215,y:470,r:330,i:on?0:.55,c:[120,150,255],sy:1.3},{x:PH[0],y:PH[1]-40,r:1250,i:P,c:[196,222,255],sy:1.15}]);
 cam(X,k);bulb(LMP[0],LMP[1],on?1:0,-400);
 if(sp&&eye>0&&(on||P>.5)){const J=joints(sp);sEyes(X,J,{...sp,dir:ed},eye,sm);
  if(fin>0){const r=J.r;X.save();X.translate(...J.hd);X.rotate(-(sp.lean+sp.ht)*.8);X.globalAlpha=fin;X.lineCap='round';for(const[w,c]of[[.32,'rgba(150,170,225,.9)'],[.24,'#000']]){X.strokeStyle=c;X.lineWidth=r*w;X.beginPath();X.moveTo(-r*.3,r*1.25);X.lineTo(-r*.3,r*.36);X.stroke()}X.restore()}}
 cam(X,k);
 const kk=on?1:.36+.5*P,J=figure(X,hp,t,HERO(kk));face(X,J,hp,f);
 if(ph>0){X.save();X.translate(PH[0],PH[1]-lerp(120,0,ph*ph));X.rotate(lerp(1.2,-.12,ph));X.fillStyle=P>0?'#20242e':'#0b0e1a';X.beginPath();X.roundRect(-46,-84,92,164,14);X.fill();X.fillStyle=P>.3?'#eaf3ff':'#151b30';if(P>.3){X.shadowColor='#cfe4ff';X.shadowBlur=60}X.beginPath();X.roundRect(-38,-74,76,144,8);X.fill();X.shadowBlur=0;
  if(P>.3){X.fillStyle='#d92c2c';X.font='700 40px Poppins';X.textAlign='center';X.textBaseline='middle';X.fillText('1%',0,18);X.strokeStyle='#d92c2c';X.lineWidth=5;X.strokeRect(-20,-44,36,20);X.fillRect(-17,-41,8,14);X.fillRect(18,-39,5,10)}X.restore()}
 vig(on?.5:.55);
 say(k,J,t,17.35,LEV+.05,'CHEGA!',96);say(k,J,t,20.5,22.1,'Acabou...',64);say(k,J,t,24.55,25.9,'Mas... não\ntem luz!',66);
 if(t>27.1&&t<28.6&&sp){const S=joints(sp),sx=W/2+k.sx+(S.hd[0]-k.x)*k.z,sy=HH/2+k.sy+(S.hd[1]-k.y)*k.z;txt('shhh...',sx-270,sy+230,110,{a:pulse(27.15,27.35,28.35,28.6,t),s:.95+.05*Math.sin(t*5),c:'#dfe9ff'})}
 if(t>31){const u=t-31.1;X.setTransform(1,0,0,1,0,0);const g=X.createLinearGradient(0,0,0,1150);g.addColorStop(0,'rgba(4,5,16,.8)');g.addColorStop(.8,'rgba(4,5,16,.7)');g.addColorStop(1,'rgba(4,5,16,0)');X.globalAlpha=ss(0,.2,u);X.fillStyle=g;X.fillRect(0,0,W,1150);X.globalAlpha=1;cam(X,k);dots(905,1010,.6*pulse(33.7,34.1,34.7,34.8,t),8);
  const p=(a,y,s,n,c)=>txt(s,W/2,y,n,{a:ss(a,a+.15,u),s:.8+.2*back(a,a+.25,u),c});
  p(0,430,'Por que ela\nfez "shhh"?',124);p(.7,660,'Comenta aí!',88,'#ffd24a');p(1.3,850,'Segue para ver\na parte final',88,'#ff6a6a')}
}
function draw(t){X.setTransform(1,0,0,1,0,0);X.filter='none';X.globalAlpha=1;X.globalCompositeOperation='source-over';X.fillStyle='#000';X.fillRect(0,0,W,HH);
 if(t<8)sala(t);else if(t<16)corr(t);else quadro(t)}
