const DUR=36,G=1420,WB=1255,H=600;
// ---- parede da rua (ladrilho de 1500)
const TW=1500,wall=mk(TW,2100),w=wall.getContext('2d'),OY=100;
{w.fillStyle='#4a3a44';w.fillRect(0,0,TW,2100);const bw=100,bh=42;for(let r=0;r*bh<WB+OY;r++)for(let i=-1;i<=15;i++){const col=((i%15)+15)%15,v=rnd(r*31+col*7),x=i*bw+(r%2)*50;w.fillStyle=mix([150,92,84],[196,128,112],v);w.beginPath();w.roundRect(x+3,r*bh+3,bw-6,bh-6,4);w.fill()}
 // janela, cartaz, cano
 w.fillStyle='#2b2430';w.fillRect(1010,250,250,340);w.fillStyle='#3d4a78';w.fillRect(1028,268,214,304);w.fillStyle='#2b2430';w.fillRect(1129,268,12,304);w.fillRect(1028,412,214,12);w.fillStyle='#6d5a60';w.fillRect(990,590,290,28);
 w.fillStyle='#d8cfb8';w.save();w.translate(120,760);w.rotate(-.04);w.fillRect(0,0,150,205);w.fillStyle='#6b4a48';w.fillRect(18,22,114,18);w.beginPath();w.arc(75,100,38,0,7);w.fill();w.fillRect(28,158,94,10);w.fillRect(38,176,74,10);w.restore();
 w.fillStyle='#5a5663';w.fillRect(1400,0,30,WB+OY);w.fillStyle='#74707e';w.fillRect(1405,0,8,WB+OY);for(const y of[200,620,1050]){w.fillStyle='#45424e';w.fillRect(1390,y,50,22)}
 w.fillStyle='#5d5058';w.fillRect(0,WB+OY-60,TW,60);
 w.fillStyle='#8b8792';w.fillRect(0,WB+OY,TW,270);w.strokeStyle='#6d6975';w.lineWidth=4;for(let i=0;i<5;i++){w.beginPath();w.moveTo(i*300+80,WB+OY);w.lineTo(i*300,WB+OY+270);w.stroke()}
 w.fillStyle='#a8a4ae';w.fillRect(0,WB+OY+270,TW,20);w.fillStyle='#55525c';w.fillRect(0,WB+OY+290,TW,30);w.fillStyle='#3a3a46';w.fillRect(0,WB+OY+320,TW,900)}
function street(k){cam(X,k);const hw=W/2/k.z+60;for(let i=Math.floor((k.x-hw)/TW);i*TW<k.x+hw;i++)X.drawImage(wall,i*TW,-OY,TW+1,2100)}
function lamp(x,L){X.fillStyle='#14151f';X.fillRect(x-9,300,18,G+60-300);X.beginPath();X.roundRect(x-26,G+30,52,40,8);X.fill();X.fillRect(x-60,286,120,22);X.beginPath();X.moveTo(x-46,286);X.lineTo(x+46,286);X.lineTo(x+28,238);X.lineTo(x-28,238);X.fill();
 X.fillStyle=mix([60,58,66],[255,236,180],L);X.beginPath();X.roundRect(x-44,306,88,24,10);X.fill();if(L>.05){X.save();X.globalCompositeOperation='lighter';const g=X.createRadialGradient(x,320,0,x,320,260);g.addColorStop(0,`rgba(255,205,120,${.6*L})`);g.addColorStop(1,'rgba(255,180,90,0)');X.fillStyle=g;X.fillRect(x-260,60,520,520);
  const b=X.createLinearGradient(0,330,0,G);b.addColorStop(0,`rgba(255,200,120,${.17*L})`);b.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=b;X.beginPath();X.moveTo(x-40,330);X.lineTo(x+40,330);X.lineTo(x+470,G+30);X.lineTo(x-470,G+30);X.fill();X.restore()}}
const WARM=[255,205,140],AMB='rgb(44,50,104)';
function smear(c,ax,bx,h){c.fillStyle='#000';c.beginPath();c.moveTo(ax-.09*h,G);c.lineTo(ax+.09*h,G);c.lineTo(bx+.10*h,WB-4);c.lineTo(bx-.10*h,WB-4);c.fill()}
const X0=700,V=330; // para em X0
const LAMPX=640;
const heroX=t=>t<1.5?X0-V*(1.5-t):X0;
const SHO=300; // distância normal da sombra
function shX(t){if(t<2.45)return X0+SHO-V*(1.5-t);const o=X0+SHO+V*.95;return t<3.7?o:lerp(o,X0+SHO,ss(3.7,4.8,t))}
function flick(t){let L=1;for(const[a,b]of[[15.5,15.72],[15.8,15.88],[16.35,16.62],[17.0,17.12],[17.2,17.5]])if(t>=a&&t<b)L=0.02;return L*(.96+.04*Math.sin(t*37))}
function handUp(p,k,wv=0){const q={...p};q.a1=lerp(p.a1,2.45,k);q.e1=lerp(p.e1,.55+wv,k);return q}
function street1(t){ // 0 - 20.3
 let k;const L=flick(t);
 // heroi
 let hp;if(t<1.62){hp=gait(heroX(t),G,H,1,heroX(t)/walkLen(H),false);const s=stand(X0,G,H,1,t);hp=mixP(hp,s,ss(1.4,1.62,t))}else hp=stand(X0,G,H,1,t,.8);
 let f={open:1,pup:1,brow:.1,mouth:0};
 if(t>1.7){hp.ht=-.10*ss(1.8,2.2,t);f.open=1+.2*ss(1.9,2.1,t);f.brow=.7*ss(1.9,2.1,t)}
 hp=handUp(hp,ss(5.0,5.45,t)*(1-ss(7.0,7.4,t)),0);
 // sombra
 const sh=H*1.14;let sp,sx=shX(t);
 if(t<2.6){sp=gait(sx,WB,sh,1,sx/walkLen(sh),false);sp=mixP(sp,stand(sx,WB,sh,1,t),ss(2.35,2.6,t))}
 else if(t<4.85&&t>3.6){sp=mixP(gait(sx,WB,sh,1,sx/walkLen(sh)*1.0,false),stand(sx,WB,sh,1,t),1-ss(3.6,3.8,t)*(1-ss(4.65,4.85,t)))}
 else sp=stand(sx,WB,sh,1,t-.7,.8);
 sp=handUp(sp,ss(6.0,6.45,t)*(1-ss(8.0,8.4,t)),0);
 let eye=0,sm=0,op=.86;
 if(t>9.2){const tr=ss(9.9,10.35,t);sp.dir=lerp(1,-1,tr);sp.f1x=sx+.07*sh*sp.dir;sp.f2x=sx-.07*sh*sp.dir;sp.ht=.34*ss(10.4,11.0,t);
  const up=ss(11.1,11.6,t)*(1-ss(13.9,14.4,t));sp=handUp(sp,up,.45*Math.sin((t-11.5)*8.5)*ss(11.5,11.7,t)*(1-ss(13.5,13.8,t)));}
 if(t>14.5){ // aproximação a cada apagão
  const st=t<15.72?0:t<16.62?1:t<17.5?2:3;const sc=[1.14,1.36,1.62,1.92][st],of=[300,285,270,330][st];const h2=H*sc;sx=X0+of;
  sp=stand(sx,WB,h2,-1,t,.6);sp.ht=.3;
  if(st>=1){sp.lean=.16+.1*st;sp.a1=.5+.45*st;sp.e1=.4;sp.a2=.2+.5*st;sp.e2=.6;sp.hx+=.02*h2}
  if(st==3){sp.lean=.42;sp.ht=.18;sp.a1=1.75+.05*Math.sin(t*9);sp.e1=.45;sp.a2=1.35+.05*Math.sin(t*8+1);sp.e2=.7;eye=back(18.0,18.25,t)*ss(18.0,18.05,t);sm=ss(18.5,18.9,t)}
  f={open:1.25,pup:.62,brow:1,mouth:.25+.1*Math.sin(t*20)};hp.hx+=2.2*Math.sin(t*61);hp.a1=.5;hp.e1=1.5;hp.a2=.35;hp.e2=1.7;hp.lean=-.06;hp.ht=-.12;
  if(t>17.5){hp.ht=-.34;f.ly=-1;f.mouth=.5*ss(18,18.2,t)+.2}
 }
 if(t>10.3&&t<14.5){f={open:1.15,pup:.85,brow:.9,mouth:0};hp.lean-=.05*ss(10.6,11.2,t);if(t>12)f.open=1.3}
 let hop=0;
 if(t>18.85){const j=cl((t-18.85)/.32);hop=Math.sin(j*Math.PI)*70;const tr=ss(18.9,19.12,t);
  if(t<19.17){hp.dir=lerp(1,-1,tr);hp.look=hp.dir;hp.hy-=hop;hp.f1y-=hop*1.1;hp.f2y-=hop*.8;hp.f1x=X0+.1*H*hp.dir;hp.f2x=X0-.12*H*hp.dir;hp.a1=lerp(.5,2.2,Math.sin(j*Math.PI));hp.a2=lerp(.35,2.0,Math.sin(j*Math.PI))}
  else{const u=t-19.17,x=X0-(1150*u-180*(1-Math.exp(-u*5)));const r=gait(x,G,H,-1,-(x-X0)/runLen(H)+.1,true);hp=mixP({...hp,dir:-1,look:-1,hx:x,f1x:x-.1*H,f2x:x+.12*H,f1y:G,f2y:G},r,ss(19.17,19.33,t));f.ly=0}
  f.mouth=.9}
 // camera
 if(t<3.6)k={x:lerp(heroX(t)+190,X0+300,ss(1.5,2.6,t)),y:930,z:lerp(1.0,1.06,t/3.6)};
 else if(t<9.2)k={x:X0+165,y:935,z:1.22+.05*(t-3.6)/5.6};
 else if(t<14.5)k={x:lerp(X0+165,X0+200,ss(9.2,12,t)),y:lerp(935,900,ss(9.2,14.5,t)),z:lerp(1.27,1.42,ss(9.2,14.5,t))};
 else if(t<17.5)k={x:X0+100,y:920,z:lerp(2.25,2.5,(t-14.5)/3),...shake(t,2.5)};
 else k={x:X0+130,y:905,z:lerp(1.04,1.1,(t-17.5)/2.8),...shake(t,14*Math.exp(-(t-18)*3)*(t>18?1:0)+2)};
 street(k);
 if(L>.1)shadowLayer(k,c=>{if(t<18.95)smear(c,hp.hx,sp.hx,H);figure(c,sp,t,BLK)},op*L,2.6);
 lights(k,AMB,[{x:LAMPX+160,y:760,r:1000,i:L,c:WARM,sy:1.25}]);
 cam(X,k);if(t<14.5||t>17.5)lamp(LAMPX-330,L);
 if(eye>0){sEyes(X,joints(sp),sp,eye,sm)}
 cam(X,k);const J=figure(X,hp,t,HERO(.25+.75*L));face(X,J,hp,f);
 vig(.62);
 if(t<1.75)txt('Repara na\nsombra dele...',W/2,300,84,{s:.9+.1*back(0,.25,t+.12),a:1-ss(1.6,1.75,t)});
 say(k,J,t,2.3,3.55,'Ué...',74);
 say(k,J,t,5.5,7.9,'Ela tá...\natrasada?',62);
 say(k,J,t,12.3,14.45,'Eu não\nacenei.',68);
}
const RV=1250,RX=0;
function runS(t){ // 20.3 - 26
 const u=t-20.3,x=-RV*u,ph=-x/runLen(H);const near=u/5.7;
 const lampAt=i=>-1500*i-500;let L=0,ls=[];for(let i=-1;i<8;i++){const lx=lampAt(i);const d=x+120-lx;L=Math.max(L,Math.exp(-(d*d)/(420*420)));ls.push(lx)}
 const hp=gait(x,G,H,-1,ph,true);hp.a1+=.25*Math.sin(t*11);hp.a2+=.2*Math.sin(t*13);
 const pulse=Math.floor((-x+250)/1500);const dist=[620,560,480,390,330,300][cl(pulse,0,5)],sc=[1.45,1.55,1.68,1.82,1.95,2][cl(pulse,0,5)];
 const h2=H*sc,sx=x+dist;const sp=gait(sx,WB,h2,-1,ph*.72,true);sp.a1=1.55+.18*Math.sin(t*9);sp.e1=.12;sp.a2=lerp(sp.a2,1.2,.6);sp.e2=.5;sp.lean=.42;sp.ht=-.1;
 const k={x:x+lerp(140,95,near),y:905+10*Math.sin(ph*4*Math.PI),z:1.0+.1*near,...shake(t,5),r:.012*Math.sin(t*3)};
 street(k);
 if(L>.06)shadowLayer(k,c=>figure(c,sp,t,BLK),.88*L,3);
 lights(k,AMB,ls.map(q=>({x:q,y:780,r:900,i:1,c:WARM,sy:1.3})));
 cam(X,k);for(const q of ls)lamp(q,1);
 cam(X,k);sEyes(X,joints(sp),sp,.35+.65*L,1);
 const J=figure(X,hp,t,HERO(.3+.7*L));const lookB=t>22.1&&t<23.5;hp.look=lookB?lerp(-1,1,ss(22.1,22.25,t)*(1-ss(23.35,23.5,t))):-1;
 face(X,J,hp,{open:1.25,pup:.65,brow:1,mouth:.8+.2*Math.sin(t*15)});
 // riscos de velocidade
 X.setTransform(1,0,0,1,0,0);X.strokeStyle='rgba(190,210,255,.16)';X.lineWidth=4;for(let i=0;i<9;i++){const q=(rnd(i+3)+t*(1.8+rnd(i)))%1,y=300+rnd(i*9)*1250;X.beginPath();X.moveTo(q*1500-200,y);X.lineTo(q*1500-200+150+rnd(i)*160,y);X.stroke()}
 vig(.65);say(k,J,t,22.1,23.7,'ME DEIXA!',84);
}
// ---- quarto
const room=mk(),q=room.getContext('2d');
{q.fillStyle='#b9a68f';q.fillRect(0,0,W,WB);for(let i=0;i<14;i++){q.fillStyle=i%2?'#b19c84':'#bfae98';q.fillRect(i*80,0,80,WB)}
 q.fillStyle='#8c7058';q.fillRect(0,WB-46,W,46);q.fillStyle='#7a5a44';q.fillRect(0,WB,W,700);q.strokeStyle='#5f4434';q.lineWidth=5;for(let i=0;i<7;i++){const y=WB+i*i*13+i*28;q.beginPath();q.moveTo(0,y);q.lineTo(W,y);q.stroke()}
 q.fillStyle='#5b4030';q.fillRect(80,330,230,290);q.fillStyle='#d9d2c2';q.fillRect(100,350,190,250);q.fillStyle='#3e8eff';q.beginPath();q.arc(170,455,24,0,7);q.fill();q.fillRect(163,480,14,85);q.fillStyle='#c06a86';q.beginPath();q.arc(228,480,20,0,7);q.fill();q.fillRect(222,500,12,65);
 q.fillStyle='#eee7d8';q.beginPath();q.roundRect(478,768,62,92,8);q.fill();q.fillStyle='#fffaf0';q.beginPath();q.roundRect(495,788,28,50,5);q.fill();q.strokeStyle='#a79c88';q.lineWidth=3;q.strokeRect(495,788,28,50)}
function roomS(t){
 const on=t>=31.0,L=on?(t<31.12?.55:1):0;let k={x:W/2,y:960,z:1.02+.02*(t-26)/5};
 if(t<27.6)Object.assign(k,shake(t,t>26.98?26*Math.exp(-(t-26.98)*9):0));if(on)k={x:lerp(540,500,ss(31,33.4,t)),y:lerp(960,900,ss(31,33.4,t)),z:lerp(1.05,1.22,ss(31,33.4,t)),...shake(t,16*Math.exp(-(t-31)*6))};
 cam(X,k);X.drawImage(room,0,0);X.fillStyle='#1b1410';X.fillRect(-200,HH,1500,300);
 // porta
 const op=ss(26.2,26.34,t)*(1-cl((t-26.86)/.12)),dx=800,dw=250,dy=520;
 X.fillStyle='#5b4030';X.fillRect(dx-18,dy-18,dw+36,WB-dy+18);X.fillStyle='#fff';X.fillRect(dx,dy,dw,WB-dy);
 const pw=dw*(1-.82*op);X.fillStyle='#8a5b3c';X.fillRect(dx+dw-pw,dy,pw,WB-dy);X.fillStyle='#764a30';X.fillRect(dx+dw-pw+pw*.14,dy+50,pw*.72,260);X.fillRect(dx+dw-pw+pw*.14,dy+370,pw*.72,300);X.fillStyle='#e0b95a';X.beginPath();X.arc(dx+dw-pw+pw*.12,dy+350,12,0,7);X.fill();
 // heroi
 let hp,f={open:1.2,pup:.7,brow:1,mouth:.6};
 const br=Math.sin((t-27)*2*Math.PI*lerp(1.7,.7,cl((t-27)/4)))*lerp(1,.45,cl((t-27)/4));
 const lean=()=>{const p=stand(765,G,H,-1,t,0);p.lean=-.10+.03*br;p.hy+=.03*H+.008*H*br;p.f1x=765-.16*H;p.f2x=765-.02*H;p.a1=.15+.05*br;p.a2=-.35;p.e1=.35;p.e2=.3;p.ht=-.1-.05*br;return p};
 const vis=t>26.28;
 if(t<26.72){const x=lerp(960,690,cl((t-26.28)/.44));hp=gait(x,lerp(G-60,G,cl((t-26.28)/.3)),H,-1,-x/runLen(H),true)}
 else{const push=stand(700,G,H,1,t,0);push.lean=.30;push.a1=1.5;push.e1=.1;push.a2=1.35;push.e2=.2;push.f2x=700-.2*H;push.f1x=700+.04*H;
  const r=gait(690,G,H,-1,-690/runLen(H),true);
  hp=t<26.9?mixP(r,push,ss(26.72,26.88,t)):mixP(push,lean(),ss(27.25,27.6,t))}
 hp.look=hp.dir;
 if(t>28.2){const c=ss(28.2,29.4,t);f={open:lerp(1.2,.85,c),pup:lerp(.7,1,c),brow:lerp(1,.35,c),mouth:.35*(1-c)*(1+br)}}
 if(t>30.1&&!on){const c=ss(30.1,30.4,t);f.open=lerp(.85,.08,c);f.mouth=.12}
 if(on){hp=lean();f={open:1.4,pup:.5,brow:1,mouth:.3+.6*ss(31.2,31.5,t)};hp.hx+=2.5*Math.sin(t*63);hp.a1=lerp(.15,1.0,ss(31.1,31.35,t));hp.e1=lerp(.35,1.6,ss(31.1,31.35,t));hp.a2=-.6;hp.lean=-.14;hp.look=-1}
 let sp;
 if(on){const h2=H*1.42;sp=stand(265,WB,h2,1,t,.5);const rest=ss(31.7,32.3,t);sp.a1=.98-.05*rest;sp.e1=.12;sp.lean=.16+.06*rest;sp.ht=.26*rest;shadowLayer(k,c=>figure(c,sp,t,BLK),.9,2.2)}
 lights(k,on?mix([40,44,90],[255,226,178],L):'rgb(38,48,104)',on?[]:[{x:925,y:900,r:800,i:op*1.0,c:[255,190,120],sy:1.2},{x:200,y:760,r:560,i:.26,c:[130,165,255],sy:1.4}]);
 cam(X,k);if(sp)sEyes(X,joints(sp),sp,back(31.45,31.65,t)*ss(31.45,31.5,t),ss(32.1,32.6,t));
 cam(X,k);let J=joints(hp);if(vis){J=figure(X,hp,t,HERO(on?1:.32+.4*op));face(X,J,hp,f)}
 vig(on?.45:.6);
 say(k,J,t,28.4,30.6,'Sem luz...\nsem sombra.',62);
}
function end(t){X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,W,HH);const u=t-33.5;
 // olhos no escuro
 const o=ss(.05,.2,u)*(1-(u>1.5&&u<1.62?.9:0));sEyes(X,{hd:[W/2,700],r:150},{dir:0,lean:0,ht:0},o,1);
 txt('CONTINUA...',W/2,1010,112,{a:ss(.3,.5,u),s:.9+.1*back(.3,.55,u)});txt('Episódio 2 amanhã',W/2,1140,60,{a:ss(.7,.9,u),c:'#ff5a5a'})}
function draw(t){X.setTransform(1,0,0,1,0,0);X.filter='none';X.globalAlpha=1;X.globalCompositeOperation='source-over';X.fillStyle='#000';X.fillRect(0,0,W,HH);
 if(t<20.3)street1(t);else if(t<26)runS(t);else if(t<33.5)roomS(t);else end(t)}
