const W=1080,HH=1920;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,k)=>a+(b-a)*k;
const ss=(a,b,t)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)};
const back=(a,b,t)=>{const k=cl((t-a)/(b-a))-1;return 1+2.2*k*k*k+1.2*k*k};
const rnd=s=>{const x=Math.sin(s*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const mix=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],k))).join()})`;
const mk=(w=W,h=HH)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cv=document.getElementById('c'),X=cv.getContext('2d');
const shC=mk(),SX=shC.getContext('2d'),liC=mk(W/4,HH/4),LX=liC.getContext('2d');
// ---- poses (h = altura do boneco)
function base(x,g,h,dir){return{h,dir,hx:x,hy:g-.455*h,lean:0,ht:0,a1:.12,e1:.25,a2:-.12,e2:.2,f1x:x+.06*h*dir,f1y:g,f2x:x-.07*h*dir,f2y:g,wind:.1,look:dir}}
function stand(x,g,h,dir,t,amp=1){const p=base(x,g,h,dir),b=Math.sin(t*2.4)*amp;p.hy+=b*.004*h;p.lean=.03+b*.012;p.a1+=b*.03;p.a2-=b*.03;return p}
function foot(p,S,d,lift,run){p=((p%1)+1)%1;if(p<d)return[S-2*S*p/d,0];const u=(p-d)/(1-d),e=run?u*u*(3-2*u):u*u*(3-2*u);
 return[-S+2*S*e-(run?.10*Math.sin(Math.PI*u)*(1-u)*2:0),lift*Math.pow(Math.sin(Math.PI*Math.pow(u,run?.72:.8)),1)]}
function gait(x,g,h,dir,ph,run){const S=run?.22:.165,d=run?.36:.6,p=base(x,g,h,dir),L=run?.27:.055;
 const A=foot(ph,S,d,L,run),B=foot(ph+.5,S,d,L,run),c=Math.cos(ph*2*Math.PI);
 p.f1x=x+A[0]*h*dir;p.f1y=g-A[1]*h;p.f2x=x+B[0]*h*dir;p.f2y=g-B[1]*h;
 if(run){p.hy=g-(.425-.03*Math.cos((ph-.18)*4*Math.PI))*h;p.lean=.30+.05*Math.sin(ph*4*Math.PI);p.ht=-.2;
  p.a1=-.15-1.0*c;p.e1=1.5+.35*c;p.a2=-.15+1.0*c;p.e2=1.5-.35*c;p.wind=.95}
 else{p.hy=g-(.446+.010*Math.cos((ph-.3)*4*Math.PI))*h;p.lean=.05+.015*Math.sin(ph*4*Math.PI);
  p.a1=.02-.42*c;p.e1=.3-.12*c;p.a2=.02+.42*c;p.e2=.3+.12*c;p.wind=.4}
 return p}
const walkLen=h=>.55*h, runLen=h=>1.222*h;
function mixP(a,b,k){const o={};for(const q in a)o[q]=lerp(a[q],b[q],k);return o}
function joints(p){const h=p.h,d=p.dir,T=.30*h,r=.092*h;
 const nx=p.hx+Math.sin(p.lean)*d*T,ny=p.hy-Math.cos(p.lean)*T,ha=p.lean+p.ht;
 const hd=[nx+Math.sin(ha)*d*r*1.25,ny-Math.cos(ha)*r*1.25];
 const s=[lerp(nx,p.hx,.14),lerp(ny,p.hy,.14)];
 const arm=(a,e)=>{const u=.155*h,f=.15*h,el=[s[0]+Math.sin(a)*d*u,s[1]+Math.cos(a)*u];return[s,el,[el[0]+Math.sin(a+e)*d*f,el[1]+Math.cos(a+e)*f]]};
 const leg=(fx,fy)=>{const l=.236*h;let dx=fx-p.hx,dy=fy-p.hy,D=Math.hypot(dx,dy);const m=2*l*.999;if(D>m){dx*=m/D;dy*=m/D;D=m}
  const mm=Math.sqrt(Math.max(0,l*l-D*D/4)),sx=dy/D,sy=-dx/D,sg=d;return[[p.hx,p.hy],[p.hx+dx/2+sx*mm*sg,p.hy+dy/2+sy*mm*sg],[p.hx+dx,p.hy+dy]]};
 return{n:[nx,ny],hd,r,A1:arm(p.a1,p.e1),A2:arm(p.a2,p.e2),L1:leg(p.f1x,p.f1y),L2:leg(p.f2x,p.f2y)}}
function limb(c,[a,b,e],w1,w2){const m=(p,q,k)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k)];
 const p1=m(b,a,.45),p2=m(b,e,.45);c.lineWidth=w1;c.beginPath();c.moveTo(...a);c.lineTo(...p1);c.quadraticCurveTo(...b,...p2);c.lineTo(...e);c.stroke()}
function scarf(c,J,p,t,col,back){const h=p.h,d=p.dir,n=J.n;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';
 if(back){for(let k=0;k<2;k++){let x=n[0]-d*.02*h,y=n[1]+.005*h;c.lineWidth=.042*h;c.beginPath();c.moveTo(x,y);
  for(let i=1;i<=9;i++){const a=lerp(.25,1.62,p.wind)+Math.sin(t*(5+5*p.wind)-i*.75+k)*(.12+.28*p.wind)*(i/9)+k*.16;x-=Math.sin(a)*d*.029*h;y+=Math.cos(a)*.029*h;c.lineTo(x,y)}c.stroke()}}
 else{c.lineWidth=.058*h;c.beginPath();c.moveTo(n[0]-.037*h,n[1]+.004*h);c.quadraticCurveTo(n[0],n[1]+.026*h,n[0]+.037*h,n[1]);c.stroke()}}
function figure(c,p,t,st){const J=joints(p),h=p.h,w=.05*h;c.lineCap='round';c.lineJoin='round';
 scarf(c,J,p,t,st.sc2,true);
 c.strokeStyle=st.far;limb(c,J.A2,w*.9);limb(c,J.L2,w);foota(c,J.L2[2],p,w);
 c.strokeStyle=st.near;limb(c,J.L1,w);foota(c,J.L1[2],p,w);
 c.lineWidth=w*1.45;c.beginPath();c.moveTo(p.hx,p.hy);const mx=(p.hx+J.n[0])/2-p.dir*.012*h,my=(p.hy+J.n[1])/2;c.quadraticCurveTo(mx,my,J.n[0],J.n[1]+.02*h);c.stroke();
 c.fillStyle=st.near;c.beginPath();c.arc(J.hd[0],J.hd[1],J.r,0,7);c.fill();
 scarf(c,J,p,t,st.sc,false);c.strokeStyle=st.near;limb(c,J.A1,w*.9);
 return J}
function foota(c,f,p,w){c.lineWidth=w*.9;c.beginPath();c.moveTo(f[0],f[1]-w*.3);c.lineTo(f[0]+p.dir*w*.95,f[1]-w*.25);c.stroke()}
// rosto: open 0..1.4, pup tamanho pupila, brow -1 bravo +1 medo, mouth 0..1
function face(c,J,p,o){const r=J.r,d=p.look??p.dir,[x,y]=J.hd;c.save();c.translate(x,y);c.rotate((p.lean+p.ht)*p.dir*.8);
 for(const s of[-1,1]){const ex=d*r*.34+s*r*.33,ey=-r*.05+(o.ly||0)*r*.1,rx=r*.21,ry=r*.32*o.open;
  c.fillStyle='#fff';c.beginPath();c.ellipse(ex,ey,rx,Math.max(ry,1.5),0,0,7);c.fill();
  if(o.open>.25){c.fillStyle='#0a1020';c.beginPath();c.arc(ex+d*r*.07,ey+(o.ly||0)*r*.12,r*.1*o.pup,0,7);c.fill()}
  c.strokeStyle='#0b1a3d';c.lineWidth=r*.1;c.lineCap='round';c.beginPath();const by=ey-r*.36*Math.max(o.open,.7)-r*.13,k=o.brow*r*.13;
  c.moveTo(ex-r*.2,by+(s<0?k:-k));c.lineTo(ex+r*.2,by+(s<0?-k:k));c.stroke()}
 if(o.mouth>0){c.fillStyle='#0a1433';c.beginPath();c.ellipse(d*r*.34,r*.52,r*.17,r*.05+r*.2*o.mouth,0,0,7);c.fill()}
 c.restore()}
function sEyes(c,J,p,k,smile=0){if(k<=0)return;const r=J.r,d=p.dir,[x,y]=J.hd;c.save();c.translate(x,y);c.rotate((p.lean+p.ht)*d*.8);c.shadowColor='#fff';c.shadowBlur=26;c.fillStyle='#fff';
 for(const s of[-1,1]){c.beginPath();c.ellipse(d*r*.32+s*r*.34,-r*.05,r*.24,r*.2*k,s*.38,0,7);c.fill()}
 if(smile>0){c.strokeStyle='#fff';c.lineWidth=r*.09;c.lineCap='round';c.beginPath();c.arc(d*r*.3,r*.12,r*.48,Math.PI*(.5-.33*smile),Math.PI*(.5+.33*smile));c.stroke()}c.restore()}
const HERO=k=>({near:mix([30,55,120],[62,142,255],k),far:mix([20,38,88],[38,98,196],k),sc:mix([95,25,45],[240,62,62],k),sc2:mix([75,18,36],[196,40,46],k)});
const BLK={near:'#000',far:'#000',sc:'#000',sc2:'#000'};
function cam(c,k,s=1){c.setTransform(1,0,0,1,0,0);c.scale(s,s);c.translate(W/2+(k.sx||0),HH/2+(k.sy||0));c.scale(k.z,k.z);c.rotate(k.r||0);c.translate(-k.x,-k.y)}
function shadowLayer(k,fn,alpha,blur=3){SX.setTransform(1,0,0,1,0,0);SX.clearRect(0,0,W,HH);cam(SX,k);fn(SX);X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=alpha;X.filter=`blur(${blur}px)`;X.drawImage(shC,0,0);X.restore()}
function lights(k,amb,list){LX.setTransform(1,0,0,1,0,0);LX.globalCompositeOperation='source-over';LX.fillStyle=amb;LX.fillRect(0,0,W,HH);LX.globalCompositeOperation='lighter';cam(LX,k,.25);
 for(const l of list){if(l.i<=0)continue;LX.save();LX.translate(l.x,l.y);LX.scale(1,l.sy||1.5);const g=LX.createRadialGradient(0,0,0,0,0,l.r);const[a,b,c]=l.c;const f=q=>`rgba(${a},${b},${c},${q*l.i})`;g.addColorStop(0,f(1));g.addColorStop(.35,f(.62));g.addColorStop(.7,f(.18));g.addColorStop(1,f(0));LX.fillStyle=g;LX.fillRect(-l.r,-l.r,2*l.r,2*l.r);LX.restore()}
 X.save();X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='multiply';X.imageSmoothingQuality='high';X.drawImage(liC,0,0,W,HH);X.restore()}
function vig(a=.6){X.setTransform(1,0,0,1,0,0);const g=X.createRadialGradient(W/2,HH*.48,500,W/2,HH*.48,1150);g.addColorStop(0,'rgba(0,0,8,0)');g.addColorStop(1,`rgba(0,0,8,${a})`);X.fillStyle=g;X.fillRect(0,0,W,HH)}
function txt(s,x,y,size,o={}){X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=o.a??1;X.translate(x,y);X.scale(o.s??1,o.s??1);X.font=`700 ${size}px Poppins`;X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';
 s.split('\n').forEach((l,i,a)=>{const yy=(i-(a.length-1)/2)*size*1.16;X.lineWidth=size*.24;X.strokeStyle=o.st||'#05070f';X.strokeText(l,0,yy);X.fillStyle=o.c||'#fff';X.fillText(l,0,yy)});X.restore()}
function say(k,J,t,a,b,s,size=62,c){if(t<a||t>b)return;const q=back(a,a+.22,t),f=1-ss(b-.15,b,t);X.font=`700 ${size}px Poppins`;const n=s.split('\n'),w=Math.max(...n.map(l=>X.measureText(l).width))/2+30;
 const x=W/2+(k.sx||0)+(J.hd[0]-k.x)*k.z,y=HH/2+(k.sy||0)+(J.hd[1]-J.r-k.y)*k.z-50-(n.length-1)*size*.58;txt(s,cl(x,w,W-w),Math.max(y,230),size,{s:.6+.4*q,a:f*cl(q),c})}
function shake(t,a){return{sx:a*(Math.sin(t*71)+Math.sin(t*113+1))*.5,sy:a*(Math.sin(t*89+2)+Math.sin(t*131))*.5}}
