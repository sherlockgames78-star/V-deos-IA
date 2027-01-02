// Curiosidade 1: a luva de boxe. Luta por quadros-chave (em unidades de altura), com mira automática no alvo.
const G=1420,WB=1235,H=620,NAVY='#0b1233',YEL='#ffc42e',RED='#ff4b4b';
const pulse=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
const S0={x:0,hip:.43,px:0,lean:.13,ht:.0,h1x:.21,h1y:.70,h2x:.15,h2y:.655,f1x:.15,f1y:0,f2x:-.17,f2y:0,wind:.25};
const EZ={io:k=>k*k*(3-2*k),hit:k=>k*k*k,out:k=>1-Math.pow(1-k,3),bk:k=>{const q=k-1;return 1+2.4*q*q*q+1.4*q*q},lin:k=>k};
const GD={hip:.43,px:0,lean:.13,ht:0,h1x:.21,h1y:.70,h2x:.15,h2y:.655,f1x:.15,f1y:0,f2x:-.17,f2y:0,wind:.25};
function track(x,keys){let p={...S0,x};const K=[[-9,p,'io']];for(const[t,ch,e]of keys){p={...p,...ch};K.push([t,p,e||'io'])}
 return c=>{let i=1;while(i<K.length&&K[i][0]<c)i++;if(i>=K.length)return{...K[K.length-1][1]};const a=K[i-1],b=K[i];return mixP(a[1],b[1],EZ[b[2]](cl((c-a[0])/(b[0]-a[0]))))}}
const PUN=4.62; // soco da pergunta
const HK=[ // heroi
 [.0,GD],[.30,{x:330}],[.46,{lean:.34,ht:-.1,hip:.395,px:-.03,x:322},'out'],            // esquiva do jab
 [.62,{...GD,x:330}],[.80,{hip:.27,lean:.62,ht:-.35,px:-.02,h1x:.16,h1y:.50,h2x:.2,h2y:.52,f1x:.2,f2x:-.2},'out'], // agacha
 [.96,{h1x:-.06,h1y:.40,lean:.5}],[1.06,{x:368,hip:.36,lean:.42,px:.07,h1x:.42,h1y:.5,h2x:.17,h2y:.64,ht:-.2},'hit'], // soco no corpo
 [1.22,{h1x:.1,h1y:.42,h2x:.16,h2y:.6,hip:.33,lean:.4}],[1.30,{h2x:.03,h2y:.38,hip:.31}],
 [1.42,{x:392,hip:.455,lean:.02,px:.06,h2x:.36,h2y:.86,h1x:.16,h1y:.66,ht:-.1,f2y:.03},'hit'],      // gancho de baixo
 [1.62,{h2x:.3,h2y:.92}],[1.95,{...GD,x:380}],[2.30,{x:372}],
 [2.40,{x:360,lean:.5,px:-.1,ht:.25,h1x:.3,h1y:.5,h2x:.26,h2y:.48,hip:.40,f1x:.16,f2x:-.12,wind:.0},'out'],  // leva o chute
 [2.72,{x:205,lean:.42,px:-.06,hip:.36,h1x:.2,h1y:.4,f1x:.22,f2x:-.2},'out'],[2.92,{...GD,x:205,hip:.415}],
 [3.06,{lean:-.02,px:-.04,h1x:.17,h1y:.90,h2x:.15,h2y:.78,hip:.40},'out'],[3.20,{h1x:.14,h1y:.88,x:196}],     // bloqueia
 [3.395,{lean:.02,h1x:.2,h1y:.62,h2x:.14,h2y:.6}],[3.47,{lean:-.3,ht:-.55,px:-.06,x:186,h1x:.12,h1y:.5,h2x:.02,h2y:.5},'out'],
 [3.66,{x:150,lean:-.16,ht:-.25,f2x:-.24,hip:.40,h1x:.1,h1y:.44,h2x:-.02,h2y:.46},'out'],[3.9,{lean:.2,ht:.25,hip:.41}], // cambaleia, balança a cabeça
 [4.08,{...GD,x:165,lean:.2,ht:.05,hip:.41}],
 [4.38,{x:180,lean:-.12,px:-.07,hip:.395,h1x:-.2,h1y:.70,h2x:.24,h2y:.72,f1x:.2,f2x:-.2,ht:.12,wind:.1}],         // arma
 [PUN,{x:322,lean:.40,px:.06,hip:.405,h1x:.52,h1y:.84,h2x:.06,h2y:.60,f1x:.25,f2x:-.28,f2y:.03,ht:-.22,wind:1},'hit'],
 [4.70,{}],[4.86,{h1x:.22,h1y:.66,lean:.1,ht:-.1,px:0,x:300,f2y:0,wind:.5},'out'],
 // dor na mão: pula segurando
 [5.02,{x:285,hip:.37,lean:.34,h1x:.13,h1y:.52,h2x:.14,h2y:.50,ht:.2,f1x:.07,f2x:-.07}],
 [5.20,{x:268,hip:.52,lean:-.1,ht:-.35,f1y:.11,f2y:.13,h1x:.15,h1y:.62,h2x:.16,h2y:.60},'out'],[5.38,{x:250,hip:.37,lean:.36,ht:.2,f1y:0,f2y:0,h1x:.13,h1y:.5,h2x:.14,h2y:.48},'hit'],
 [5.56,{x:232,hip:.52,lean:-.12,ht:-.4,f1y:.14,f2y:.10,h1x:.15,h1y:.63,h2x:.16,h2y:.61},'out'],[5.74,{x:215,hip:.37,lean:.4,ht:.25,f1y:0,f2y:0,h1x:.13,h1y:.5,h2x:.14,h2y:.48},'hit'],
 [6.0,{hip:.41,lean:.25,h1x:.17,h1y:.60,h2x:.15,h2y:.52}],[6.5,{h1x:.20,h1y:.64,lean:.1,ht:.1}],
 // luvas
 [6.8,{...GD,h1x:.26,h1y:.66,h2x:.22,h2y:.58,lean:.02,f1x:.1,f2x:-.1,hip:.45,x:225}],[7.55,{}],
 [7.75,{h1x:.30,h2x:.08,h1y:.60,h2y:.60}],[7.83,{h1x:.205,h2x:.175},'hit'],[7.98,{h1x:.30,h2x:.08}],[8.06,{h1x:.205,h2x:.175},'hit'],
 [8.3,{...GD,x:240}],[8.58,{x:330,hip:.41,f1x:.2}],[8.74,{h1x:.02,h1y:.68,lean:.0}],
];
const FL=[8.84,9.04,9.24,9.44,9.64,9.84,10.04,10.24,10.60]; // sequência com luva
FL.forEach((c,i)=>{const o=i%2,big=i==8,x=345+i*13;if(big)HK.push([10.44,{h1x:-.22,h1y:.62,h2x:.2,h2y:.7,lean:-.16,px:-.06,hip:.39,x:x-20}]);
 HK.push([c,o?{x,h2x:.5,h2y:.86,h1x:.1,h1y:.66,lean:.34,px:.05,hip:.41,wind:.7,ht:-.15}:{x,h1x:.5,h1y:.86,h2x:.08,h2y:.64,lean:big?.46:.28,px:.06,hip:.41,wind:.7,ht:-.15},'hit']);
 HK.push([c+.10,o?{h2x:.16,h2y:.68,lean:.14}:{h1x:.17,h1y:.69,lean:.12},'out'])});
HK.push([10.95,{...GD,x:425,hip:.45,lean:-.03,h1x:.16,h1y:.52,h2x:.1,h2y:.5}],[11.8,{}],[12.25,{lean:-.1,ht:-.05}],[12.5,{lean:-.2,px:-.05,h1x:.22,h1y:.62,h2x:.18,h2y:.6,x:415}],[13.0,{lean:-.24,hip:.41}],[13.055,{}],
 [13.17,{x:370,lean:-.62,ht:-.6,px:-.12,h1x:.12,h1y:.42,h2x:.06,h2y:.46,f1x:.22,f1y:.1,hip:.40,wind:1.5},'out'],[13.5,{x:210,lean:-.3,ht:-.3,f1y:0,f2x:-.26,hip:.36},'out'],
 [13.9,{x:200,lean:.3,ht:.3,hip:.38}],[14.25,{...GD,x:215}],[14.9,{x:200}],[15.5,{x:222}],[16.1,{x:205}],[16.35,{x:210}],[16.66,{x:190,lean:-.12,px:-.07,hip:.395,h1x:-.2,h1y:.70,h2x:.24,h2y:.72,f1x:.2,f2x:-.2,ht:.12}]);
const RK=[ // rival
 [.0,GD],[.22,{x:712,h1x:.1,lean:.02}],[.40,{x:690,h1x:.5,h1y:.84,lean:.28,px:.05,h2x:.1,h2y:.7},'hit'],[.56,{h1x:.18,h1y:.7,lean:.1,h2x:-.06,h2y:.7,px:0}],
 [.78,{x:672,h2x:.52,h2y:.84,lean:.38,px:.07,f2y:.03,h1x:.14,h1y:.62},'hit'],[.98,{h2x:.42,h2y:.8,f2y:0}],
 [1.06,{}],[1.16,{lean:.62,ht:.3,px:-.11,hip:.40,h1x:.22,h1y:.46,h2x:.26,h2y:.5,x:690},'out'],[1.36,{lean:.5,ht:.3}],[1.42,{}],
 [1.53,{lean:-.36,ht:-.65,px:0,hip:.47,h1x:.12,h1y:.5,h2x:.06,h2y:.52,f1y:.05,x:715,wind:.5},'out'],[1.78,{x:800,lean:-.2,ht:-.2,f1y:0,f2x:-.26,hip:.39},'out'],
 [2.0,{...GD,x:800}],[2.16,{x:775,px:-.03,f1x:.1,f1y:.3,lean:-.05,hip:.44}],[2.32,{x:735,f1x:.46,f1y:.46,lean:-.34,px:.05,h1x:.06,h1y:.66,h2x:-.02,h2y:.6},'hit'],[2.44,{}],
 [2.62,{f1x:.2,f1y:0,lean:.1,px:0,x:690,...{h1x:.2,h1y:.68,h2x:.14,h2y:.66}}],[2.86,{x:620,h1x:-.14,h1y:.98,lean:-.1,hip:.45}],
 [3.06,{x:560,h1x:.48,h1y:.88,lean:.36,px:.06,hip:.41},'hit'],[3.2,{h1x:.2,h1y:.68,lean:.15}],[3.28,{h2x:-.1,h2y:.72,lean:.02}],
 [3.40,{x:548,h2x:.46,h2y:.86,lean:.34,px:.07,h1x:.14,h1y:.66,f2y:.03},'hit'],[3.6,{h2x:.34,h2y:.78,f2y:0}],[3.85,{...GD,x:570}],[4.15,{x:600}],
 [4.42,{x:650,h1x:.17,h1y:.60,h2x:.12,h2y:.56,lean:.22,ht:.24}],[PUN,{x:668,lean:.20,ht:.28}],[4.70,{}],[4.80,{lean:.1,ht:.05,x:676},'out'],[5.0,{lean:.15,ht:.2}],
 [5.35,{...GD,x:690,lean:0,hip:.455,h1x:.07,h1y:.5,h2x:.03,h2y:.47,f1x:.08,f2x:-.08}],[5.6,{h1x:.15,h1y:.90,ht:.1}],[5.75,{h1x:.2,h1y:.93}],[5.88,{h1x:.15,h1y:.9}],[6.0,{h1x:.2,h1y:.93}],[6.13,{h1x:.15,h1y:.9}],[6.5,{h1x:.07,h1y:.48,ht:0}],
 [8.3,{}],[8.5,{...GD,x:690,lean:.02,h1y:.6,h2y:.58}]];
FL.forEach((c,i)=>{const o=i%2,x=694+i*15,big=i==8;RK.push([c,{}]);RK.push([c+.07,{x:x+10,lean:big?-.6:(o?-.2:-.28),ht:big?-.75:(o?-.35:-.5),px:-.02,h1x:.12,h1y:.5-.01*i,h2x:.07,h2y:.48-.01*i,hip:.425,wind:.5},'out']);if(!big)RK.push([c+.17,{x:x+13,lean:o?.02:-.04,ht:o?.12:0}])});
RK.push([10.95,{x:850,lean:-.2,ht:-.1,f2x:-.28,hip:.38},'out'],[11.15,{lean:.2,ht:.35,f2x:-.15,hip:.4,h1x:.08,h1y:.4,h2x:.0,h2y:.4}],[11.4,{lean:-.12,ht:-.2,x:838}],[11.65,{lean:.26,ht:.4,x:826}],[11.9,{lean:.3,ht:.5}],
 [12.25,{...GD,x:815,lean:.06,hip:.45,h1x:.26,h1y:.68,h2x:.20,h2y:.60}],[12.62,{}],[12.78,{x:800,h1x:-.22,h1y:.72,h2x:.24,h2y:.72,lean:-.16,px:-.07,hip:.39}],[12.9,{}],
 [13.05,{x:735,h1x:.52,h1y:.86,lean:.46,px:.08,hip:.40,f1x:.26,f2x:-.28,f2y:.03,h2x:.08},'hit'],[13.14,{}],[13.45,{h1x:.42,h1y:.78,f2y:0,lean:.3}],[13.9,{...GD,x:730}],[14.6,{x:745}],[15.3,{x:722}],[16,{x:740}],[16.66,{x:655,lean:.2,ht:.22}]);
HK.sort((a,b)=>a[0]-b[0]);RK.sort((a,b)=>a[0]-b[0]);
const TH=track(330,HK),TR=track(725,RK);
// [tempo, quem bate (1 heroi), membro, alvo, força]
const HITS=[[1.06,1,'h1','body',.7],[1.42,1,'h2','chin',1],[2.32,0,'f1','body',1],[3.06,0,'h1','guard',.6],[3.40,0,'h2','head',.9],[PUN,1,'h1','fore',1.2],
 ...FL.map((c,i)=>[c,1,i%2?'h2':'h1','head',i==8?1.3:.55]),[13.05,0,'h1','head',1.4]];
// relógio: tempo do vídeo -> tempo da luta
const HOOK=2.25,REW=2.65,XR=3.95;const WP=[[0,4.405],[.62,PUN],[HOOK,PUN+.0001],[REW,0]];
{let t=REW,c=0;const add=(c2,hold)=>{t+=c2-c;c=c2;WP.push([t,c]);if(hold){t+=hold;WP.push([t,c+1e-4])}};
 for(const h of HITS)add(h[0],h[0]==PUN?XR:h[4]>=1.3?.16:h[4]>=.9?.11:h[4]<.6?.045:.07);add(16.66,0)}
const DUR=WP[WP.length-1][0];
const t2c=t=>{let i=1;while(i<WP.length-1&&WP[i][0]<t)i++;const a=WP[i-1],b=WP[i];return lerp(a[1],b[1],cl((t-a[0])/(b[0]-a[0])))};
const c2t=c=>{for(let i=4;i<WP.length;i++)if(WP[i][1]>=c-1e-6){const a=WP[i-1],b=WP[i];return lerp(a[0],b[0],(c-a[1])/Math.max(1e-9,b[1]-a[1]))}return DUR};
function ik(p,J,n,x,y){const s=J['A'+n][0],u=.155*H,f=.15*H;let X1=(x-s[0])*p.dir,Y1=y-s[1];const D=cl(Math.hypot(X1,Y1),12,(u+f)*.999);
 const th=Math.atan2(X1,Y1),a=th-Math.acos(cl((u*u+D*D-f*f)/(2*u*D),-1,1)),ex=Math.sin(th)*D-Math.sin(a)*u,ey=Math.cos(th)*D-Math.cos(a)*u;p['a'+n]=a;p['e'+n]=Math.atan2(ex,ey)-a}
function build(k,dir,c,aim){const b=(c<4||c>13.9)?Math.sin(c*9+(dir<0?1.3:0))*.006:Math.sin(c*3)*.003;
 const p={h:H,dir,look:dir,hx:k.x+k.px*H*dir,hy:G-(k.hip+b)*H,lean:k.lean,ht:k.ht,a1:0,e1:0,a2:0,e2:0,f1x:k.x+k.f1x*H*dir,f1y:G-k.f1y*H,f2x:k.x+k.f2x*H*dir,f2y:G-k.f2y*H,wind:k.wind};
 let J=joints(p);const T={h1:[k.x+k.h1x*H*dir,G-(k.h1y+b)*H],h2:[k.x+k.h2x*H*dir,G-(k.h2y+b)*H]};
 if(aim)for(const a of aim){if(a.m=='f1'){p.f1x=lerp(p.f1x,a.x,a.w);p.f1y=lerp(p.f1y,a.y,a.w)}else T[a.m]=[lerp(T[a.m][0],a.x,a.w),lerp(T[a.m][1],a.y,a.w)]}
 ik(p,J,1,...T.h1);ik(p,J,2,...T.h2);p.J=joints(p);return p}
const fr=(c,w)=>w?(c>7.0?.082:.05):(c>12.3?.082:.05); // raio do punho/luva
function aims(c,who){const o=[];for(const h of HITS){if(h[1]!=who)continue;const w=pulse(h[0]-.075,h[0],h[0]+.05,h[0]+.13,c);if(w<=0)continue;
  const v=build(kf(h[0],who?0:1),who?-1:1,h[0]),J=v.J,d=who?1:-1,r=fr(h[0],who)*H;let x,y;
  if(h[3]=='body'){x=lerp(J.n[0],v.hx,.45)-d*.045*H;y=lerp(J.n[1],v.hy,.45)}else if(h[3]=='guard'){x=J.A1[2][0]-d*.05*H;y=J.A1[2][1]-4}
  else{const a={fore:-.42,head:-.05,chin:.75}[h[3]];x=J.hd[0]-d*Math.cos(a)*(J.r+r*.72);y=J.hd[1]+Math.sin(a)*(J.r+r*.72)}
  if(h[2]=='f1')x-=d*6;o.push({m:h[2],x,y,w})}return o}
// passo à frente de quem bate, para o braço chegar esticado no alvo
const kf=(c,who)=>{const k=(who?TH:TR)(c);let a=0,n=0;for(const h of HITS)if(h[1]==who&&h[5]){const w=pulse(h[0]-.24,h[0]-.01,h[0]+.07,h[0]+.4,c);a+=w*h[5];n+=w}k.x+=a/Math.max(1,n);return k};
const pose=(c,who)=>build(kf(c,who),who?1:-1,c,aims(c,who));
for(const h of HITS){const d=h[1]?1:-1,a=aims(h[0],h[1]).find(q=>q.m==h[2]);if(h[2]=='f1')continue;const J=build(kf(h[0],h[1]),d,h[0]).J,s=J.A1[0],L=(h[3]=='chin'?.25:h[3]=='body'?.27:.292)*H,dy=a.y-s[1];h[5]=a.x-d*Math.sqrt(Math.max(0,L*L-dy*dy))-s[0]}
// ---------- desenho com contorno
const SH={near:'#3e8eff',far:'#2a6ad0',line:NAVY,sc:'#f03e3e',sc2:'#c22a32',gl:'#ff3b3b',gl2:'#c9252f'},SR={near:'#232c63',far:'#161d47',line:'#ffffff',gl:'#eef2ff',gl2:'#bfc8e6'};
function parts(c,p,t,st,o,cc){const J=p.J,w=.05*H,C=k=>o?st.line:st[k],W2=o*2,g1=fr(cc,st===SH)*H,gl=g1>40;c.lineCap='round';c.lineJoin='round';
 if(st.sc&&!o)scarf(c,J,p,t,C('sc2'),true);if(st.sc&&o){c.save();c.restore()}
 const fist=(f,col,el,hurt)=>{const r=g1*(hurt||1)+o;c.fillStyle=o?st.line:col;c.beginPath();if(gl){const a=Math.atan2(f[1]-el[1],f[0]-el[0]);c.save();c.translate(...f);c.rotate(a);c.ellipse(r*.15,0,r*1.12,r*.95,0,0,7);c.roundRect(-r*1.25,-r*.62,r*.9,r*1.24,r*.2);c.fill();if(!o){c.fillStyle='rgba(255,255,255,.85)';c.fillRect(-r*1.22,-r*.6,r*.3,r*1.2);c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(r*.4,-r*.4*(p.dir),r*.4,r*.2,0,0,7);c.fill()}c.restore()}else{c.arc(f[0],f[1],r,0,7);c.fill()}};
 const hurt=st===SH&&cc>PUN&&cc<7.0?1+.4*ss(PUN+.1,5,cc)*(1+.13*Math.sin(cc*22))*(1-ss(6.7,7,cc)):1;
 c.strokeStyle=C('far');limb(c,J.A2,w*.9+W2);fist(J.A2[2],gl?st.gl2:st.far,J.A2[1]);limb(c,J.L2,w+W2);c.lineWidth=w*.9+W2;const ft=f=>{c.beginPath();c.moveTo(f[0],f[1]-w*.3);c.lineTo(f[0]+p.dir*w*.95,f[1]-w*.25);c.stroke()};ft(J.L2[2]);
 c.strokeStyle=C('near');limb(c,J.L1,w+W2);c.lineWidth=w*.9+W2;ft(J.L1[2]);
 c.lineWidth=w*1.5+W2;c.beginPath();c.moveTo(p.hx,p.hy);c.quadraticCurveTo((p.hx+J.n[0])/2-p.dir*.02*H,(p.hy+J.n[1])/2,J.n[0],J.n[1]+.02*H);c.stroke();
 c.fillStyle=C('near');c.beginPath();c.arc(J.hd[0],J.hd[1],J.r+o,0,7);c.fill();
 if(!o)return{J,arm(){if(st.sc)scarf(c,J,p,t,st.sc,false);c.strokeStyle=st.line;limb(c,J.A1,w*.9+10);c.fillStyle=st.line;c.beginPath();c.arc(J.A1[2][0],J.A1[2][1],g1*(hurt)*(gl?1.08:1)+5,0,7);c.fill();c.strokeStyle=st.near;limb(c,J.A1,w*.9);
   fist(J.A1[2],gl?st.gl:(hurt>1?mix([62,142,255],[255,120,150],cl((hurt-1)*2.1)):st.near),J.A1[1],hurt)}}}
function smear(c,who,cc,col){for(const m of['A1','A2']){const P=[];for(let i=0;i<5;i++)P.push(pose(cc-i*.011,who).J[m][2]);const d=Math.hypot(P[0][0]-P[4][0],P[0][1]-P[4][1]);if(d<70)continue;
  const r=fr(cc,who)*H*.85;c.fillStyle=col;c.globalAlpha=.42;c.beginPath();const a=Math.atan2(P[0][1]-P[1][1],P[0][0]-P[1][0]),nx=-Math.sin(a),ny=Math.cos(a);c.moveTo(P[0][0]+nx*r,P[0][1]+ny*r);c.quadraticCurveTo(P[2][0]+nx*r*.6,P[2][1]+ny*r*.6,P[4][0],P[4][1]);c.quadraticCurveTo(P[2][0]-nx*r*.6,P[2][1]-ny*r*.6,P[0][0]-nx*r,P[0][1]-ny*r);c.fill();c.globalAlpha=1}}
const FH=[[-9,{open:1,pup:1,brow:-.5,mouth:0}],[1.0,{open:1,pup:1,brow:-1,mouth:.3}],[1.6,{open:1,pup:1,brow:-.6,mouth:0}],[2.33,{open:1.3,pup:.6,brow:1,mouth:1}],[2.8,{open:1.1,pup:.8,brow:.6,mouth:.3}],[3.41,{open:.12,pup:.6,brow:1,mouth:.8}],[3.85,{open:.9,pup:.8,brow:.2,mouth:.2}],[4.15,{open:.9,pup:1,brow:-1,mouth:.1}],[4.5,{open:1,pup:1,brow:-1,mouth:.8}],
 [4.72,{open:1.4,pup:.35,brow:.6,mouth:.15}],[5.0,{open:.12,pup:.6,brow:1,mouth:1.2}],[5.95,{open:1.2,pup:.6,brow:1,mouth:.5}],[6.9,{open:1.35,pup:1.2,brow:.5,mouth:.3}],[7.75,{open:1,pup:1.1,brow:-.8,mouth:0}],[8.8,{open:1,pup:1,brow:-1,mouth:.6}],[10.95,{open:.75,pup:1,brow:-.3,mouth:0}],[12.35,{open:1.4,pup:.4,brow:1,mouth:.2}],[12.8,{open:1.5,pup:.3,brow:1,mouth:.9}],[13.06,{open:.1,pup:.6,brow:1,mouth:1}],[13.9,{open:1,pup:1,brow:-.5,mouth:0}]];
const FR=[[-9,{open:.9,pup:1,brow:-1,mouth:0}],[.35,{open:.9,pup:1,brow:-1,mouth:.5}],[1.07,{open:1.4,pup:.5,brow:1,mouth:1}],[1.95,{open:.8,pup:1,brow:-1,mouth:.2}],[2.9,{open:1,pup:1,brow:-1,mouth:.8}],[3.6,{open:.8,pup:1,brow:-1,mouth:0}],[4.5,{open:1.2,pup:.6,brow:.4,mouth:.2}],[4.95,{open:1.1,pup:1,brow:.5,mouth:.1}],[5.5,{open:.75,pup:1.1,brow:.2,mouth:0}],[8.45,{open:1.3,pup:.6,brow:1,mouth:.3}],[8.79,{open:.12,pup:.6,brow:1,mouth:.8}],[12.0,{open:.7,pup:1.1,brow:-1,mouth:0}],[12.8,{open:.9,pup:1.1,brow:-1,mouth:.7}],[13.9,{open:.9,pup:1,brow:-1,mouth:0}]];
const fc=(L,c)=>{let i=0;while(i<L.length-1&&L[i+1][0]<=c)i++;if(!i)return{...L[0][1]};return mixP(L[i-1][1],L[i][1],ss(L[i][0],L[i][0]+.07,c))};
// ---------- ginásio
const BW=2000,bg=mk(BW,1920),b=bg.getContext('2d'),crowd=mk(BW,420),cr=crowd.getContext('2d');
{const g=b.createLinearGradient(0,0,0,WB);g.addColorStop(0,'#c9501f');g.addColorStop(.45,'#f08a24');g.addColorStop(1,'#ffc94a');b.fillStyle=g;b.fillRect(0,0,BW,WB);
 b.globalAlpha=.16;b.fillStyle='#fff2c0';for(const[x,a]of[[500,-.25],[1000,.0],[1500,.25]]){b.beginPath();b.moveTo(x-30,0);b.lineTo(x+30,0);b.lineTo(x+a*1500+330,WB);b.lineTo(x+a*1500-330,WB);b.fill()}b.globalAlpha=1;
 b.fillStyle='#5a2415';b.fillRect(0,60,BW,14);for(const x of[500,1000,1500]){b.fillStyle='#3a170e';b.beginPath();b.roundRect(x-60,60,120,60,10);b.fill();b.fillStyle='#fff6d0';b.beginPath();b.ellipse(x,120,50,14,0,0,7);b.fill()}
 const f=b.createLinearGradient(0,WB,0,1920);f.addColorStop(0,'#fdf3dd');f.addColorStop(1,'#d9c19a');b.fillStyle=f;b.fillRect(0,WB,BW,700);b.strokeStyle='rgba(150,110,60,.28)';b.lineWidth=4;for(let i=-9;i<=9;i++){b.beginPath();b.moveTo(1000+i*120,WB);b.lineTo(1000+i*260,1920);b.stroke()}for(const y of[1290,1370,1490,1660]){b.beginPath();b.moveTo(0,y);b.lineTo(BW,y);b.stroke()}
 for(let r=0;r<2;r++)for(let i=0;i<30;i++){const x=i*70+r*35+rnd(i+r*50)*20,y=150+r*85+rnd(i*3+r)*30;cr.fillStyle=r?'#6d2b17':'#93411d';cr.beginPath();cr.arc(x,y,34,0,7);cr.fill();cr.beginPath();cr.roundRect(x-46,y+38,92,330,40);cr.fill();if(rnd(i*7+r)>.72){cr.lineWidth=20;cr.lineCap='round';cr.strokeStyle=cr.fillStyle;cr.beginPath();cr.moveTo(x+34,y+60);cr.lineTo(x+48,y-40);cr.stroke()}}}
function ropes(k){for(const[y,c]of[[905,'#fff'],[1005,'#e23b3b'],[1105,'#fff']]){X.strokeStyle=NAVY;X.lineWidth=20;X.beginPath();X.moveTo(-460,y);X.lineTo(1540,y);X.stroke();X.strokeStyle=c;X.lineWidth=12;X.stroke()}
 for(const x of[-150,1230]){X.fillStyle=NAVY;X.fillRect(x-30,850,60,WB-840);X.fillStyle='#2d5bd1';X.fillRect(x-22,858,44,WB-856)}}
// câmera por trechos da luta
const CAM=[[-9,545,1055,1.16],[1.0,540,1060,1.2],[1.5,590,1030,1.25],[2.0,585,1050,1.12],[2.4,530,1060,1.15],[2.9,440,1050,1.15],[3.5,370,1030,1.3],[3.95,300,1020,1.42],[4.3,420,1030,1.25],[PUN,505,1000,1.42],[4.9,490,1040,1.22],[5.6,470,1055,1.16],[6.5,450,1050,1.16],[7.1,330,1030,1.5],[8.1,330,1030,1.5],[8.6,520,1040,1.2],[10.3,620,1010,1.3],[10.9,640,1040,1.15],[11.8,650,1040,1.17],[12.3,740,1010,1.45],[12.55,740,1010,1.45],[12.8,610,1030,1.18],[13.05,590,1010,1.3],[13.6,500,1060,1.08],[16.66,470,1060,1.12]];
function camAt(c){let i=1;while(i<CAM.length-1&&CAM[i][0]<c)i++;const a=CAM[i-1],b=CAM[i],u=ss(Math.max(a[0],b[0]-1),b[0],c);const o={x:lerp(a[1],b[1],u),y:lerp(a[2],b[2],u),z:lerp(a[3],b[3],u)};
 let m=0,sp=0;for(let j=-4;j<=4;j++){const A=kf(c+j*.07,1),B=kf(c+j*.07,0),hA=A.x+Math.sin(A.lean)*.42*H,hB=B.x-Math.sin(B.lean)*.42*H,lo=Math.min(A.x,hA),hi=Math.max(B.x,hB);m+=(lo+hi)/18;sp+=(hi-lo)/9}
 const cu=Math.max(ss(6.7,7.1,c)*(1-ss(8.1,8.5,c)),ss(12.05,12.3,c)*(1-ss(12.55,12.75,c)));
 return{x:lerp(m,o.x,cu),y:lerp(1020,o.y,cu),z:lerp(Math.min(o.z+.16,1080/(sp+470)),o.z,cu)}}
function scene(t,c,k,o={}){X.setTransform(1,0,0,1,0,0);X.fillStyle='#c9501f';X.fillRect(0,0,W,HH);
 const q={...k,x:540+(k.x-540)*.7};cam(X,q);X.fillStyle='#d9c19a';X.fillRect(-900,1915,3000,600);X.drawImage(bg,-460,0);let ex=0;for(const h of HITS)if(c>=h[0])ex=Math.max(ex,h[4]*Math.exp(-(c-h[0])*3.5));
 cam(X,{...k,x:540+(k.x-540)*.8});X.save();X.beginPath();X.rect(-800,0,2800,WB);X.clip();X.drawImage(crowd,-460,800-26*ex*Math.abs(Math.sin(t*13)));X.restore();
 cam(X,q);X.fillStyle='#8a6a3c';X.fillRect(-460,WB-3,2000,6);cam(X,k);ropes();
 const pr=pose(c,0),ph=pose(c,1);for(const p of[pr,ph]){X.fillStyle='rgba(70,35,10,.28)';X.beginPath();X.ellipse((p.f1x+p.f2x)/2+p.dir*12,G+4,120+Math.abs(p.f1x-p.f2x)*.35,17,0,0,7);X.fill()}
 parts(X,pr,t,SR,6,c);const A=parts(X,pr,t,SR,0,c);smear(X,0,c,c>12.3?'#fff':'#39458c');let f=fc(FR,c);face(X,pr.J,pr,f);
 if(c>5.5&&c<8.4||c>12&&c<12.75){const r=pr.J.r,[x,y]=pr.J.hd;X.strokeStyle='#fff';X.lineWidth=r*.1;X.lineCap='round';X.beginPath();X.arc(x-r*.28,y+r*.3,r*.34,.3,2.2);X.stroke()}A.arm();
 parts(X,ph,t,SH,5,c);const B=parts(X,ph,t,SH,0,c);smear(X,1,c,c>7?'#ff8a8a':'#a9cdff');f=fc(FH,c);face(X,ph.J,ph,f);B.arm();
 if(c>4.95&&c<6.5){const[x,y]=ph.J.A1[2],p=(c*3.2)%1;X.strokeStyle='#fff';X.lineCap='round';X.lineWidth=9;X.globalAlpha=1-p;for(let i=0;i<7;i++){const a=i/7*6.28+.3,r1=58+34*p;X.beginPath();X.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);X.lineTo(x+Math.cos(a)*(r1+26),y+Math.sin(a)*(r1+26));X.stroke()}X.globalAlpha=1}
 // suor e poeira
 for(const h of HITS){const u=c-h[0];if(u<0||u>.55)continue;const v=(h[1]?pr:ph),J=build((h[1]?TR:TH)(h[0]),h[1]?-1:1,h[0]).J,d=h[1]?1:-1,[x,y]=h[3]=='body'?[J.n[0],J.n[1]+90]:J.hd;
  for(let i=0;i<5+7*h[4];i++){const a=-.9+rnd(i+h[0]*9)*1.5,s=(240+rnd(i*3+h[0])*560)*h[4];X.fillStyle=`rgba(255,255,255,${.95*(1-u/.55)})`;X.beginPath();X.arc(x+d*J.r*.5+d*Math.cos(a)*s*u,y+Math.sin(a)*s*u+700*u*u,4+rnd(i)*5,0,7);X.fill()}}
 for(const[a,x,d]of[[2.4,330,-1],[3.5,160,-1],[10.6,830,1],[13.1,330,-1],[4.6,170,-1]]){const u=c-a;if(u>0&&u<.6)for(let i=0;i<7;i++){X.fillStyle=`rgba(200,165,110,${.5*(1-u/.6)})`;X.beginPath();X.arc(x+d*(rnd(i+a)*190*u+u*130),G-10-rnd(i)*60*u,10+38*u,0,7);X.fill()}}
 if(c>10.95&&c<12.05){const[x,y]=pr.J.hd;for(let i=0;i<4;i++){const a=t*5+i*1.57;star(x+Math.cos(a)*78,y-70+Math.sin(a)*18,15,YEL)}}
 return{pr,ph}}
function star(x,y,r,col){X.fillStyle=col;X.strokeStyle=NAVY;X.lineWidth=5;X.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;X.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}X.closePath();X.stroke();X.fill()}
const pop=(t,a,b,s,x,y,n,col,o={})=>{if(t<a||t>b)return;txt(s,x,y,n,{s:(.55+.45*back(a,a+.2,t))*(1+.012*Math.sin(t*6)),a:cl((t-a)/.07)*(1-ss(b-.1,b,t)),c:col,...o})};
const scr=(k,x,y)=>[W/2+(k.sx||0)+(x-k.x)*k.z,HH/2+(k.sy||0)+(y-k.y)*k.z];
function arrow(x,y,ty,a,col){X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=a;X.lineCap='round';X.lineJoin='round';for(const[w,c]of[[34,NAVY],[17,col]]){X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.moveTo(x,y);X.lineTo(x,ty);X.moveTo(x-34,ty-36);X.lineTo(x,ty);X.lineTo(x+34,ty-36);X.stroke()}X.restore()}
// raio-x do impacto
function bone(x1,y1,x2,y2,w,col='#f4f8ff'){X.strokeStyle=col;X.fillStyle=col;X.lineCap='round';X.lineWidth=w;X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.stroke();const a=Math.atan2(y2-y1,x2-x1)+Math.PI/2;for(const[x,y]of[[x1,y1],[x2,y2]])for(const s of[-1,1]){X.beginPath();X.arc(x+Math.cos(a)*s*w*.45,y+Math.sin(a)*s*w*.45,w*.62,0,7);X.fill()}}
function xray(k,R,u){const a=ss(.3,.55,u);X.setTransform(1,0,0,1,0,0);X.fillStyle=`rgba(7,14,54,${.93*a})`;X.fillRect(0,0,W,HH);cam(X,k);X.globalAlpha=a;
 const{J}=R.pr,r=J.r,[hx,hy]=J.hd;X.save();X.translate(hx,hy);X.rotate(-(R.pr.lean+R.pr.ht)*.8);
 X.fillStyle='rgba(70,110,230,.55)';X.beginPath();X.arc(0,0,r,0,7);X.fill();const gl=.5+.5*Math.sin(u*9),hl=pulse(.5,.7,1.55,1.75,u);
 X.fillStyle='#eaf1ff';X.beginPath();X.arc(0,-r*.1,r*.84,0,7);X.fill();X.beginPath();X.roundRect(-r*.66,r*.3,r*.9,r*.6,r*.16);X.fill();
 X.fillStyle='#16235e';X.beginPath();X.ellipse(r*.18,-r*.12,r*.44,r*.4,0,0,7);X.fill();X.beginPath();X.ellipse(-r*.5,r*.12,r*.17,r*.2,0,0,7);X.fill();
 X.strokeStyle='#16235e';X.lineWidth=r*.045;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-r*.56+i*r*.17,r*.56);X.lineTo(-r*.56+i*r*.17,r*.78);X.stroke()}
 X.strokeStyle=`rgba(255,196,46,${hl*(.6+.4*gl)})`;X.lineWidth=r*.17;X.beginPath();X.arc(0,-r*.1,r*.76,Math.PI*.98,Math.PI*1.55);X.stroke();X.restore();
 const A=R.ph.J.A1,f=A[2],el=A[1],an=Math.atan2(f[1]-el[1],f[0]-el[0]),q=fr(4,1)*H,L=Math.hypot(f[0]-el[0],f[1]-el[1]);X.save();X.translate(...f);X.rotate(an);
 X.fillStyle='rgba(90,160,255,.55)';X.beginPath();X.arc(0,0,q*1.16,0,7);X.fill();X.fillRect(-L,-q*.5,L,q);
 bone(-L*.93,-q*.2,-q*1.15,-q*.24,q*.2);bone(-L*.93,q*.24,-q*1.15,q*.22,q*.17);
 const crk=ss(2.15,2.25,u),sh=crk*(1-ss(2.25,2.6,u))*Math.sin(u*90)*q*.06;
 for(let i=0;i<4;i++){const y=(-.72+i*.48)*q,br=crk&&(i>1);if(br){const d=q*.11*crk*(i==3?1.3:1);bone(-q*.85,y*.75+sh,-q*.28,y+d*1.5,q*.13,'#ffd9d9');bone(-q*.1,y-d+sh,q*.42,y,q*.13,'#ffd9d9')}else bone(-q*.85,y*.75,q*.42,y,q*.13);bone(q*.72,y*.94,q*.78,y*.9+.2*q*(i<2?.5:-.5),q*.11)}
 const h2=pulse(1.75,1.9,2.2,2.3,u);X.strokeStyle=`rgba(255,196,46,${h2*(.6+.4*gl)})`;X.lineWidth=q*.1;X.beginPath();X.arc(0,0,q*1.28,0,7);X.stroke();
 if(crk){const p=.5+.5*Math.sin(u*14);X.strokeStyle=`rgba(255,60,60,${.95*crk})`;X.lineWidth=q*.085;X.lineJoin='miter';X.beginPath();X.moveTo(-q*.3,-q*.05);X.lineTo(-q*.12,q*.22);X.lineTo(-q*.28,q*.42);X.lineTo(-q*.06,q*.92);X.stroke();X.globalCompositeOperation='lighter';const g=X.createRadialGradient(-q*.1,q*.45,0,-q*.1,q*.45,q*1.5);g.addColorStop(0,`rgba(255,40,40,${.5*p*crk+.2})`);g.addColorStop(1,'rgba(255,0,0,0)');X.fillStyle=g;X.fillRect(-q*2,-q*2,q*4,q*4)}
 X.restore();X.globalAlpha=1}
const tX=WP[3][0]; const XS=WP.findIndex((w,i)=>i>3&&Math.abs(w[1]-PUN)<1e-9),X0=WP[XS][0],X1=X0+XR;
function draw(t){X.setTransform(1,0,0,1,0,0);X.filter='none';X.globalAlpha=1;X.globalCompositeOperation='source-over';const c=t2c(t);
 let k=camAt(c);const sh=(tm,pw)=>{if(t>=tm){const e=pw*Math.exp(-(t-tm)*11);if(e>.3){const s=shake(t,e);k.sx=(k.sx||0)+s.sx;k.sy=(k.sy||0)+s.sy}}};
 const act=ss(c,c+1e-9,c);for(const h of HITS)if(t>REW)sh(c2t(h[0])- (h[0]==PUN?0:0),34*h[4]);if(t<REW)sh(.62,40);
 if(t<REW){const u=ss(.62,HOOK,t);if(t>=.62&&t<HOOK){k.z=lerp(1.5,1.64,u);k.x=lerp(465,480,u);k.y=985}else if(t<.62){k.z=lerp(1.3,1.5,t/.62);k.x=lerp(425,465,t/.62);k.y=985}}
 const inX=t>=X0&&t<X1;let u=t-X0,R;
 if(inX){const P=pose(PUN,1).J.A1[2],o=pose(PUN,0).J.hd,z1=ss(.18,.55,u)*(1-ss(XR-.3,XR,u)),z2=ss(1.55,1.85,u);const fx=lerp(lerp(P[0],o[0],.5),P[0]-5,z2),fy=lerp(lerp(P[1],o[1],.5),P[1]+10,z2);k.x=lerp(k.x,fx,z1);k.y=lerp(k.y,fy-15,z1);k.z=lerp(k.z,lerp(3.3,4.6,z2)+.12*Math.sin(u)*.5,z1);if(u>2.15)sh(X0+2.15,26)}
 R=scene(t,c,k);if(inX&&u>.28){X.save();const o=1-ss(XR-.3,XR-.05,u);if(o>0){X.globalAlpha=1;if(o<1){const keep=mk();keep.getContext('2d').drawImage(cv,0,0);xray(k,R,u);X.setTransform(1,0,0,1,0,0);X.globalAlpha=1-o;X.drawImage(keep,0,0)}else xray(k,R,u)}X.restore()}
 const M=W/2;
 // 1. gancho
 if(t<HOOK){if(t<.62)txt('Soco na testa\nSEM LUVA',M,360,128,{c:'#fff'});else{const fl=Math.exp(-(t-.62)*16);X.setTransform(1,0,0,1,0,0);X.fillStyle=`rgba(255,255,255,${.55*fl})`;X.fillRect(0,0,W,HH);
   pop(t,.66,HOOK,'Quem se\nMACHUCA?',M,320,150,YEL);const a=scr(k,...R.ph.J.hd),b2=scr(k,...R.pr.J.hd);const q=Math.sin(t*9)*12,al=ss(1.05,1.15,t),bl=ss(1.35,1.45,t);if(al)arrow(a[0],a[1]-285+q,a[1]-140+q,al,'#3e8eff');if(bl)arrow(b2[0],b2[1]-285-q,b2[1]-140-q,bl,RED);
   }}
 else if(t<REW){const d=mk();d.getContext('2d').drawImage(cv,0,0);X.setTransform(1,0,0,1,0,0);for(let i=0;i<14;i++){const y=i*138,o=(rnd(i+Math.floor(t*30))-.5)*130;X.drawImage(d,0,y,W,138,o,y,W,138)}X.fillStyle='rgba(20,30,90,.28)';X.fillRect(0,0,W,HH);X.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<5;i++)X.fillRect(0,(rnd(i+Math.floor(t*30)*3))*HH,W,8);
  X.fillStyle='#fff';X.strokeStyle=NAVY;X.lineWidth=14;X.lineJoin='round';for(const o of[0,120]){X.beginPath();X.moveTo(M-110+o,360);X.lineTo(M+o,290);X.lineTo(M+o,430);X.closePath();X.stroke();X.fill()}}
 // 2. luta
 pop(t,REW+.1,REW+2.0,'Olha bem quem\nse machuca...',M,340,104,'#fff');
 const q=x=>c2t(x);pop(t,q(3.55),q(4.35),'Agora ele\nficou bravo...',M,340,98,'#fff');
 // 3. raio-x
 if(inX){pop(u,.55,1.6,'O osso da testa\né GROSSO',M,350,112,'#fff');pop(u,1.7,2.15,'Já os da mão...',M,350,112,'#fff');pop(u,2.18,XR-.15,'CRACK!',M,360,190,RED);pop(u,2.6,XR-.1,'Quem se machuca\né QUEM BATE',M,1580,104,YEL)}
 const P1=q(4.98),a=scr(k,...R.ph.J.hd);if(t>X1)pop(t,P1,q(6.0),'AAAAI!',cl(a[0]+60,330,750),Math.max(a[1]-210,330),130,'#fff');
 // 4. luva
 pop(t,q(6.15),q(7.05),'Por isso existe\na LUVA',M,340,118,'#fff');
 pop(t,q(7.1),q(8.15),'Pra proteger\na cabeça?',M,340,118,'#fff');
 pop(t,q(8.2),q(9.3),'NÃO! A MÃO\nde quem bate',M,340,122,YEL);
 pop(t,q(9.35),q(11.95),'Sem quebrar a mão,\na cabeça leva\nMUITO MAIS soco',M,360,92,'#fff');
 if(c>8.84&&c<11.3&&t>X1){const n=FL.filter(f=>c>=f).length,l=FL[n-1],e=Math.exp(-(t-q(l))*12);txt('x'+n,860,1560,150*(1+.35*e),{c:n>8?RED:YEL})}
 const gp=(at,p)=>{const u=c-at;if(u>-.02&&u<.22&&t>X1)for(const m of['A1','A2']){const[x,y]=scr(k,...p.J[m][2]);X.setTransform(1,0,0,1,0,0);X.strokeStyle=`rgba(255,255,255,${1-u/.22})`;X.lineWidth=12;X.beginPath();X.arc(x,y,70+u*500,0,7);X.stroke()}};gp(7.0,R.ph);gp(12.3,R.pr);
 const b3=scr(k,...R.pr.J.hd);pop(t,q(12.22),q(12.82),'Minha vez.',cl(b3[0],300,760),b3[1]-240,112,'#fff');
 // 5. chamada
 const E=q(13.5);if(t>E){const v=t-E;X.setTransform(1,0,0,1,0,0);const g=X.createLinearGradient(0,0,0,1000);g.addColorStop(0,'rgba(11,18,51,.88)');g.addColorStop(.75,'rgba(11,18,51,.72)');g.addColorStop(1,'rgba(11,18,51,0)');X.globalAlpha=ss(0,.2,v)*(1-ss(DUR-.25,DUR-.02,t));X.fillStyle=g;X.fillRect(0,0,W,1000);X.globalAlpha=1;
  pop(t,E,DUR-.05,'Você lutaria\nCOM ou SEM luva?',M,310,106,'#fff');pop(t,E+.6,DUR-.05,'Comenta aí!',M,500,92,YEL);pop(t,E+1.2,DUR-.05,'Segue pra próxima\ncuriosidade',M,650,78,'#ff8080')}
 const wf=q(13.05);if(t>wf&&t<wf+.2){X.setTransform(1,0,0,1,0,0);X.fillStyle=`rgba(255,255,255,${.7*Math.exp(-(t-wf)*20)})`;X.fillRect(0,0,W,HH)}}
