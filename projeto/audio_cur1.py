import json,numpy as np
INF=json.load(open('info.json'));Q={float(k):v for k,v in INF['c'].items()}
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
R=48000;D=INF['dur'];N=int(R*D);rg=np.random.default_rng(7);T=np.arange(N)/R
M=np.zeros((N,2))
def flt(x,lo=None,hi=None,o=2):
    if lo and hi:s=butter(o,[lo,hi],'band',fs=R,output='sos')
    elif lo:s=butter(o,lo,'high',fs=R,output='sos')
    else:s=butter(o,hi,'low',fs=R,output='sos')
    return sosfilt(s,x)
def put(x,t,g=1,pan=0):
    i=int(t*R);n=min(len(x),N-i)
    if n>0:M[i:i+n,0]+=x[:n]*g*np.sqrt((1-pan)/2)*1.41;M[i:i+n,1]+=x[:n]*g*np.sqrt((1+pan)/2)*1.41
ns=lambda d:rg.standard_normal(int(d*R)); tt=lambda d:np.arange(int(d*R))/R
def env(pts):return np.interp(T,[p[0] for p in pts],[p[1] for p in pts])
def step(hard=1):
    t=tt(.18);return flt(ns(.18),180,1500)*np.exp(-t*45)*.5*hard+np.sin(2*np.pi*70*t)*np.exp(-t*38)*.6*hard
def boom(f=48,d=2.2,k=2.2):
    t=tt(d);return np.sin(2*np.pi*(f*t+14*(1-np.exp(-t*9))/9*4))*np.exp(-t*k)+flt(ns(d),None,300)*np.exp(-t*7)*.8
def sting(d=1.6,fs=(311,330,466,622,659,988)):
    t=tt(d);x=sum(np.sign(np.sin(2*np.pi*f*t*(1+.004*np.sin(2*np.pi*6.5*t+i))))*.12 for i,f in enumerate(fs));x=flt(x,250,4200);return x*np.minimum(t/.006,1)*np.exp(-t*2.3)
def riser(d):
    t=tt(d);k=t/d;x=ns(d);y=flt(x,900,5000)*k**3*.5+np.sin(2*np.pi*np.cumsum(90+500*k**2)/R)*k**2*.18;return y

def hb(t0,g):put(boom(52,.35,14),t0,g);put(boom(46,.35,14),t0+.17,g*.7)
# tempos vindos do cur1.js (info.json)
sw=lambda d=.25,lo=500,hi=3200:flt(ns(d),lo,hi)*np.sin(np.pi*tt(d)/d)**2
def thud(k=1,head=True):
    t=tt(.4);x=np.sin(2*np.pi*(58*t+9*(1-np.exp(-t*30))/3))*np.exp(-t*13)*1.1+flt(ns(.4),120,900)*np.exp(-t*32)*1.3
    if head:x=x+flt(ns(.4),1200,5200)*np.exp(-t*75)*.9
    return x*k
X0,X1=INF['x0'],INF['x1'];H=INF['hits'];hk=.62;END=Q[13.5]
# plateia
cw=flt(ns(D),350,1700)*(.75+.25*np.sin(T*1.7)*np.sin(T*.9))
cg=env([(0,1),(.6,1.3),(.7,.25),(2.2,.25),(2.7,1),(X0-.05,1.3),(X0+.1,.0),(X1-.2,0),(X1+.3,1),(16.3,1),(18.6,2.2),(19.6,1.2),(21,1),(21.25,2.3),(22.3,1.1),(D,1)])
put(cw*cg,0,.05)
def ooh(t,g):
    d=.9;s=tt(d);v=sum(np.sin(2*np.pi*np.cumsum(f*(1.06-.12*s/d)*(1+.01*np.sin(2*np.pi*5*s+f)))/R)+.5*np.sin(2*np.pi*np.cumsum(2*f*(1.06-.12*s/d))/R) for f in rg.uniform(130,300,14))/14
    put((v+.5*flt(ns(d),300,1100))*np.sin(np.pi*np.minimum(s/d,1))**.8,t,g)
# bateria e baixo
BPM=.232
def kick():t=tt(.22);return np.sin(2*np.pi*(50*t+5*(1-np.exp(-t*40))/2))*np.exp(-t*17)
def snare():t=tt(.16);return flt(ns(.16),900,7000)*np.exp(-t*26)*.7+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.4
def hat():return flt(ns(.05),6500,None)*np.exp(-tt(.05)*85)
def bass(f,d=.21):t=tt(d);return flt(np.sign(np.sin(2*np.pi*f*t))+.6*np.sign(np.sin(2*np.pi*f*1.007*t)),50,900)*np.exp(-t*7)
LN=[55,55,65.4,55,55,73.4,65.4,49]
def groove(a,b,g,full=True):
    i=0;q=a
    while q<b-.03:
        if i%4==0 or i%8==6:put(kick(),q,.75*g)
        if i%8==4 and full:put(snare(),q,.42*g)
        put(hat(),q,(.16 if i%2 else .09)*g,.25);put(bass(LN[(i//2)%8]*(2 if i%2 else 1)),q,.17*g);i+=1;q+=BPM/1
groove(2.68,X0-.28,1);groove(13.65,16.2,.6,False);groove(16.2,20.1,1.15);groove(END,D-.1,.75)
# 1. gancho
put(riser(.6),0,.5);put(sw(.22),.42,.7,-.3);put(thud(1.3),hk,1.1);put(boom(44,1.6,3),hk,.9)
for i,q in enumerate((.75,1.05,1.35,1.65,1.95)):put(flt(ns(.03),1500,6000)*np.exp(-tt(.03)*170),q,1.1,(-.4,.4)[i%2]);put(np.sin(2*np.pi*(880 if i%2 else 1175)*tt(.08))*np.exp(-tt(.08)*45),q,.16)
t=tt(.42);put(np.sign(np.sin(2*np.pi*np.cumsum(300+1900*t/.42+250*np.sign(np.sin(2*np.pi*28*t)))/R))*.1+flt(ns(.42),800,5000)*.25,2.25,.5)
# sino
def bell(t0,g):
    t=tt(1.3);put(sum(np.sin(2*np.pi*f*t)*np.exp(-t*k)*a for f,k,a in((820,3,1),(1640,4,.6),(2310,6,.5),(3390,9,.35))),t0,g)
bell(2.66,.28);bell(2.84,.22)
# esquivas
put(sw(.2),Q[.4]-.1,.55,.3);put(sw(.24),Q[.78]-.12,.65,.3)
for q,w,p,c in H:
    if c==4.62:put(riser(.34),q-.34,.45);put(sw(.2),q-.17,.8,-.3);put(thud(1.3),q,1.25);put(boom(40,2.2,2),q,1.1);continue
    put(sw(.16),q-.12,.35+.3*w);put(thud(.55+.55*w,p!='body'),q,.55+.5*w,rg.uniform(-.15,.15))
    if w>=1.3:put(boom(46,1.3,3.5),q,.9);ooh(q+.05,.4)
    elif w>=.9:ooh(q+.08,.22)
# 2. raio-x: silencio, coracao e o estalo
for q in(.55,1.15,1.75):hb(X0+q,.55)
put(np.sin(2*np.pi*62*tt(2))*np.sin(np.pi*tt(2)/2)*.25,X0+.25,.5)
put(np.sin(2*np.pi*1320*tt(.5))*np.exp(-tt(.5)*9),X0+.6,.13);put(np.sin(2*np.pi*1760*tt(.5))*np.exp(-tt(.5)*9),X0+1.78,.13)
for d,g in((2.15,1),(2.18,.8),(2.235,1),(2.29,.6)):put(flt(ns(.06),900,7500)*np.exp(-tt(.06)*95),X0+d,1.7*g);put(np.sin(2*np.pi*310*tt(.05))*np.exp(-tt(.05)*70),X0+d,.5*g)
put(boom(42,1.8,2.6),X0+2.16,1);put(sting(1.3,(233,247,349,370)),X0+2.2,.45);ooh(X0+2.5,.4)
# 3. pulos de dor
for c in(5.2,5.56):
    t=tt(.3);put(np.sin(2*np.pi*np.cumsum(260+420*t/.3)/R)*np.exp(-t*7),Q[c]-.15,.2)
for c in(5.38,5.74):put(step(1.2),Q[c],.8)
# 4. luvas
for c in(7.0,12.3):
    t=tt(.14);put(np.sin(2*np.pi*np.cumsum(240+900*t/.14)/R)*np.exp(-t*20),Q[c]-.02,.55);put(flt(ns(.12),1500,7000)*np.exp(-tt(.12)*40),Q[c],.45)
for c in(7.83,8.06):put(thud(.6,False),Q[c],.9)
put(riser(.5),H[14][0]-.5,.4)
put(sting(1.0,(311,330,466,622)),Q[12.3]+.12,.4);put(riser(.45),Q[13.05]-.45,.45)
bell(END+.05,.2);put(sw(.25),END+.6,.2);put(sw(.25),END+1.2,.2);put(riser(.3),D-.3,.3)
# reverb curto + master
ir=ns(1.1)*np.exp(-tt(1.1)*5.5);ir=flt(ir,250,4500);ir/=np.sqrt((ir**2).sum())
from scipy.signal import fftconvolve
W=np.stack([fftconvolve(M[:,c],np.roll(ir,c*211))[:N] for c in(0,1)],1);O=M+.2*W
O=flt(O.T,28,None).T;O=np.tanh(O*1.5)/1.05;O*=.89/np.abs(O).max();O[-int(.02*R):]*=np.linspace(1,0,int(.02*R))[:,None]
wavfile.write('cur1.wav',R,(O*32767).astype(np.int16))
