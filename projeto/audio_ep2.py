import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
R=48000;D=35.5;N=int(R*D);rg=np.random.default_rng(7);T=np.arange(N)/R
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
# tempos iguais aos do ep2.js
sw=lambda d=.3:flt(ns(d),500,2600)*np.sin(np.pi*tt(d)/d)**2
def click(t,g=1,pan=0):
    c=flt(ns(.03),1800,9000)*np.exp(-tt(.03)*180);put(c,t,1.5*g,pan);put(c,t+.035,.8*g,pan);put(step(.5),t,.3*g,pan)
def hb(t0,g):put(boom(52,.35,14),t0,g);put(boom(46,.35,14),t0+.17,g*.7)
def breath(t,d=.3,g=.15,lo=700,hi=2400,pan=0):put(flt(ns(d),lo,hi)*np.sin(np.pi*tt(d)/d)**1.5,t,g,pan)
dark=[(1.05,1.9),(2.35,2.75),(3.1,3.4),(3.65,3.85),(5.45,12.5),(18.1,23.9),(30.35,35.5)]
# zumbido da luz: para quando apaga
he=np.ones(N)
for s,e in dark:he[int(s*R):int(e*R)]=0
hum=sum(np.sin(2*np.pi*f*T)/i for i,f in enumerate((120,240,360,600),1));put(hum*he,0,.014)
put(flt(ns(D),120,420)*(.6+.4*np.sin(T*.7)),0,.028)
# drone
dr=(np.sin(2*np.pi*46*T)+.7*np.sin(2*np.pi*46.6*T)+.35*np.sin(2*np.pi*69.3*T)+.22*np.sin(2*np.pi*97.8*T)+.13*np.sin(2*np.pi*185*T)+.13*np.sin(2*np.pi*196.4*T)+.05*np.sin(2*np.pi*277*T))
g=np.interp(T,[0,5.4,5.5,7,7.1,8,11.2,11.4,12.4,12.5,15.8,16,18,18.15,20,23.8,23.95,24.5,28.5,28.8,30.3,30.4,31,31.2,35.5],[1.5,1.5,.15,.15,1,.8,.8,.2,.15,1.2,1.5,1.3,1.5,.05,.03,.03,.6,1.6,1.2,.6,1.4,.05,.05,.8,.3])
for s,e in dark[:4]:g[int(s*R):int(e*R)]*=.15
put(dr*np.convolve(g,np.ones(480)/480,'same'),0,.085)
# 1. sala: susto no primeiro instante e duelo no interruptor
put(sting(1.4),.02,.8);put(boom(),.02,.9);put(sw(.35),.45,.4,.2);put(step(),.95,.5)
for s,e in dark[:4]:
    click(s,.9,-.1);click(e,1.1,-.1);put(boom(56,.7,6),e,.55)
breath(1.25,.3,.13);breath(1.6,.26,.1)
put(sting(.9,(233,247,349,370,740,784)),3.85,.7);put(riser(.9),4.5,.35);put(sw(.3),4.95,.35)
gl=sum(np.sin(2*np.pi*f*tt(.5))*np.exp(-tt(.5)*(14+i*3)) for i,f in enumerate((2900,3700,4650,6100)))*.16+flt(ns(.5),3000,None)*np.exp(-tt(.5)*16)*.7
put(gl,5.45,.8);put(boom(60,.8,6),5.45,.6);put(step(),5.9,.6)
for i in range(7):put(np.sin(2*np.pi*rg.uniform(3000,6000)*tt(.08))*np.exp(-tt(.08)*55),5.95+rg.uniform(0,.5),.05,rg.uniform(-.5,.5))
q=6.0
for i in range(4):breath(q,.24,.12 if i%2 else .15);q+=.27
click(7.05,1,-.7);put(boom(50,1,4),7.05,.55,-.3)
# 2. corredor: apaga uma por uma, depois acendem sozinhas
t=np.arange(8,11.25,.002);p=np.floor(1000*(t-8)/733.2*2)
for i in np.where(np.diff(p)!=0)[0]:put(step(),t[i],.55)
bpm=.24
for i in range(13):
    q=8+i*bpm
    if i%4==0:put(boom(55,.5,9),q,.5)
    f=[82.4,82.4,87.3,82.4,82.4,98,87.3,77.8][i%8];s=tt(.2);put(flt(np.sign(np.sin(2*np.pi*f*s))+.6*np.sign(np.sin(2*np.pi*f*2.01*s)),60,1100+i*90)*np.exp(-s*12),q,.16)
    if i%2:put(flt(ns(.05),5000,None)*np.exp(-tt(.05)*70),q,.07)
for i in range(7):
    q=8+(120+100+460*i+10)/1000
    click(q,.75)
put(step(),11.35,.5)
q=11.4
for i in range(4):breath(q,.24,.14);q+=.28
for i,(q,pn) in enumerate(((12.5,.8),(13.0,.6),(13.45,.4),(13.85,.1))):
    click(q,.9+.15*i,pn);put(boom(50+4*i,.9,4),q,.45+.15*i,pn*.5)
put(sting(1.5,(233,247,349,370,740,784)),13.87,.75);put(sw(.3),14.6,.3)
put(flt(ns(.12),200,2500)*np.exp(-tt(.12)*30),14.95,.8,-.4)
for q in(14.95,15.2,15.42):put(step(),q,.5,-.3)
put(boom(62,.9,6),15.75,.9,-.3);put(flt(ns(.25),150,3000)*np.exp(-tt(.25)*28),15.75,.8,-.3)
# 3. quadro de luz
for q in(16.1,16.35,16.6):put(step(),q,.55,.2)
q=16.4
while q<18:hb(q,.5);q+=.42
put(riser(1.1),16.98,.5);put(sw(.3),17.5,.25)
put(flt(ns(.2),150,4000)*np.exp(-tt(.2)*30),18.1,1.3,-.2);put(boom(44,1.6,3),18.1,1.0)
t=tt(1.3);put(np.sin(2*np.pi*np.cumsum(240*np.exp(-t*2.2))/R)*np.exp(-t*2.6),18.12,.25)
# silencio
breath(18.9,.5,.11);breath(19.6,.5,.10);put(step(.6),20.0,.5,-.1);put(step(.5),20.13,.35,.3)
breath(20.6,.7,.12);breath(21.5,.6,.08)
breath(22.3,.75,.15,180,750,.75);breath(23.2,.5,.12,180,700,.75)
# celular
s=tt(.5);put((np.sin(2*np.pi*1046*s)*(s<.11)+np.sin(2*np.pi*1568*s)*(s>=.11))*np.exp(-s*6),23.9,.16,.3)
put(sting(2.2),24.5,.9);put(boom(),24.5,1.0)
q=25.3
while q<30:hb(q,.35);q+=.75
put(flt(ns(1.2),2500,9000)*np.minimum(tt(1.2)/.12,1)*np.exp(-np.maximum(tt(1.2)-.6,0)*6),27.2,.2)
t=tt(1.7);put(np.sin(2*np.pi*(700*t+5*np.sin(2*np.pi*4.5*t)/4.5))*t/1.7,28.65,.03,.3)
for q in(29.5,29.58,29.85,29.98,30.15,30.2):put(flt(ns(.05),1500,8000)*np.exp(-tt(.05)*60),q,.3,.2)
click(30.35,.8,.2)
# chamada
put(boom(46,1.6,2.5),31.1,.7)
for q in(31.8,32.4):put(step(.6),q,.4)
breath(33.3,.8,.10,180,750,.7);breath(34.3,.8,.10,180,750,.7)
# reverb curto + master
ir=ns(1.1)*np.exp(-tt(1.1)*5.5);ir=flt(ir,250,4500);ir/=np.sqrt((ir**2).sum())
from scipy.signal import fftconvolve
W=np.stack([fftconvolve(M[:,c],np.roll(ir,c*211))[:N] for c in(0,1)],1);O=M+.2*W
O=flt(O.T,28,None).T;O=np.tanh(O*1.5)/1.05;O*=.89/np.abs(O).max();O[-int(.3*R):]*=np.linspace(1,0,int(.3*R))[:,None]
wavfile.write('ep2.wav',R,(O*32767).astype(np.int16))
