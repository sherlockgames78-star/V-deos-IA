import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
R=48000;D=36.0;N=int(R*D);rg=np.random.default_rng(7);T=np.arange(N)/R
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
# ambiente: noite
wind=flt(ns(D),120,520)*(.6+.4*np.sin(T*.7))
cr=np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*22*T)>0)*((T%1.3)<.42)
a=env([(0,1),(9,1),(10.2,0),(26.9,0),(27,0),(36,0)]);put(wind*env([(0,1),(26.8,1),(27,.12),(33.4,.12),(33.5,0),(36,0)]),0,.05);put(flt(cr,3000,6000),0,.011*1);M[:, :]-=0
M-=np.stack([flt(cr,3000,6000)*.011*(1-a)]*2,1)
# zumbido do poste, some nos apagões
hum=sum(np.sin(2*np.pi*f*T)/i for i,f in enumerate((120,240,360,600),1));he=np.ones(N)
for s,e in[(15.5,15.72),(15.8,15.88),(16.35,16.62),(17.0,17.12),(17.2,17.5)]:
    he[int(s*R):int(e*R)]=0
    for q in(s,e):put(flt(ns(.07),1500,8000)*np.exp(-tt(.07)*60),q,.35)
    put(boom(58,.8,5),e,.35)
put(hum*he*env([(0,.4),(9,.5),(14.5,1.3),(17.5,1),(20.2,.8),(20.4,0),(36,0)]),0,.017)
# passos
def cross(ph,t0,t1,g,hard=1,pan=0):
    t=np.arange(t0,t1,.002);p=np.floor(ph(t)*2)
    for i in np.where(np.diff(p)!=0)[0]:put(step(hard),t[i],g*rg.uniform(.85,1.1),pan)
cross(lambda t:(700-330*(1.5-t))/330,0,1.55,.42,pan=-.2);put(step(),1.55,.35,-.2)
cross(lambda t:(1000-330*(1.5-t))/376.2,1.55,2.5,.30,pan=.5)          # a sombra segue andando sozinha
for q in(3.95,4.3,4.65):put(step(.8),q,.24,.35)
cross(lambda t:1250*(t-20.3)/733.2,20.3,26,.6)
for q in(19.2,19.4,19.62,19.85):put(step(),q,.5,-.3)
for q in(26.35,26.6):put(step(),q,.6,.4)
# drone de tensão
dr=(np.sin(2*np.pi*46*T)+.7*np.sin(2*np.pi*46.6*T)+.35*np.sin(2*np.pi*69.3*T)+.22*np.sin(2*np.pi*97.8*T)+.13*np.sin(2*np.pi*185*T)+.13*np.sin(2*np.pi*196.4*T)+.05*np.sin(2*np.pi*277*T))
put(dr*env([(0,.25),(2,.3),(2.4,.8),(9,.55),(9.9,.1),(10.4,1),(14.5,1.3),(17.4,1.6),(17.55,.3),(18,1.6),(20.3,.7),(26.7,.7),(27,.15),(30.5,.05),(31,0),(31.05,1.6),(33.4,1.5),(33.6,.8),(36,0)]),0,.085)
# virada da cabeça: agudo fino
t=tt(4);put(np.sin(2*np.pi*(880*t+6*np.sin(2*np.pi*4.5*t)/4.5))*np.minimum(t/2,1)*np.exp(-np.maximum(t-3,0)*4),9.95,.022,.4)
sw=lambda d=.3:flt(ns(d),500,2600)*np.sin(np.pi*tt(d)/d)**2
for q,g,p in((5.0,.10,-.2),(6.0,.12,.4),(7.0,.08,-.2),(8.0,.1,.4),(9.95,.12,.4),(11.15,.14,.4)):put(sw(.45),q,g,p)
# coração
def hb(t0,g):put(boom(52,.35,14),t0,g);put(boom(46,.35,14),t0+.17,g*.7)
q=12.2;
while q<18:hb(q,.35+.4*(q-12.2)/5.5);q+=.95-.42*(q-12.2)/5.5
put(riser(1.1),16.95,.5)
put(sting(2.0),18.0,.85);put(boom(),18.0,.9);put(sw(.35),18.9,.35,-.3)
# perseguição
bpm=.24
for i in range(int(5.75/bpm)):
    q=20.3+i*bpm
    if i%4==0:put(boom(55,.5,9),q,.5)
    f=[82.4,82.4,87.3,82.4,82.4,98,87.3,77.8][i%8];s=tt(.2);put(flt(np.sign(np.sin(2*np.pi*f*s))+.6*np.sign(np.sin(2*np.pi*f*2.01*s)),60,1100+i*70)*np.exp(-s*12),q,.16)
    if i%2:put(flt(ns(.05),5000,None)*np.exp(-tt(.05)*70),q,.07)
put(riser(5.4),21.0,.38)
for j in range(5):
    q=20.3+(380+1500*j)/1250
    if q<26:put(sw(.4),q-.2,.22)
# porta
put(flt(ns(.12),200,2500)*np.exp(-tt(.12)*30),26.22,.8,.5);put(boom(62,.9,6),26.98,1.0,.4);put(flt(ns(.25),150,3000)*np.exp(-tt(.25)*28),26.98,.9,.4)
# respiração ofegante
q=27.3;i=0
while q<30.3:
    d=.26+.06*i/3;b=flt(ns(d),700,2400)*np.sin(np.pi*tt(d)/d)**1.5;put(b,q,(.16 if i%2==0 else .11)*(1-(q-27.3)/5),.4);q+=.31+.045*i;i+=1
# silêncio... CLIQUE
ck=flt(ns(.03),1800,9000)*np.exp(-tt(.03)*180);put(ck,31.0,1.6,-.3);put(ck,31.035,.8,-.3);put(step(.5),31.0,.3,-.3)
put(sting(2.4,(233,247,349,370,740,784)),31.45,.95);put(boom(44,2.4,1.7),31.45,1.0)
put(riser(1.0),32.5,.4);put(boom(40,2.4,1.8),33.5,1.0)
put(sw(.2),35.0,.06)
# reverb curto + master
ir=ns(1.1)*np.exp(-tt(1.1)*5.5);ir=flt(ir,250,4500);ir/=np.sqrt((ir**2).sum())
from scipy.signal import fftconvolve
W=np.stack([fftconvolve(M[:,c],np.roll(ir,c*211))[:N] for c in(0,1)],1);O=M+.2*W
O=flt(O.T,28,None).T;O=np.tanh(O*1.5)/1.05;O*=.89/np.abs(O).max();O[-int(.3*R):]*=np.linspace(1,0,int(.3*R))[:,None]
wavfile.write('ep1.wav',R,(O*32767).astype(np.int16))
