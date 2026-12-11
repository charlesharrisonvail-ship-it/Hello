# Original creepy score for the Hidden Valley ghost reel: low E drone, a fierce Divide wind that peaks up top,
# a glassy shimmer for the northern lights, the ghost shuttle's engine far off, two ghostly elk bugles,
# and a detuned music box at the end (it's a sledding hill now). 70 s, 44.1 kHz stereo.
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR=44100; T=70; t=np.arange(SR*T)/SR; rng=np.random.default_rng(41)
def hz(n): return 440*2**((n-69)/12)
L=np.zeros_like(t); Rr=np.zeros_like(t)
def add(x,pan=0.0,at=0):
    i=int(at*SR); x=x[:len(t)-i]; L[i:i+len(x)]+=x*np.sqrt(0.5*(1-pan)); Rr[i:i+len(x)]+=x*np.sqrt(0.5*(1+pan))
def bump(c,w): return np.clip(1-np.abs(t-c)/w,0,1)
# 1 drone: E1 + B1 + a sour F2, slow beating, breathing
dr=sum(a*np.sin(2*np.pi*f*t+p) for a,f,p in [(1,hz(28),0),(.8,hz(28)*1.004,1),(.6,hz(35),2),(.45,hz(35)*0.997,.5),(.22,hz(41),1.3)])
dr*=0.15*(0.7+0.3*np.sin(2*np.pi*t/10.0))
add(dr,-.1); add(dr,.1)
# 2 wind off the Continental Divide: band-passed noise, gusting, fiercest on the upper T-bar and the bowl (25-44 s)
n=rng.standard_normal(len(t)); w=np.zeros_like(t); B=SR//4
for k in range(0,len(t),B):
    c=650+420*np.sin(k/SR/5.5)+200*np.sin(k/SR/1.9); b,a=sg.butter(2,[c*0.65/(SR/2),c*1.35/(SR/2)],'band')
    w[k:k+B]=sg.lfilter(b,a,n[k:k+B])
gust=(0.45+0.55*np.sin(2*np.pi*t/7+1)**2)
w*=0.05*gust*(0.6+1.1*np.clip(bump(34,13)*1.4,0,1))
add(w,-.55); add(np.roll(w,11000),.55)
# 3 northern lights: glassy high cluster with slow tremolo, swelling in the open and the close
gl=sum(a*np.sin(2*np.pi*f*t+p) for a,f,p in [(1,hz(88),0),(.8,hz(91)*1.002,1),(.7,hz(95),2),(.5,hz(100)*0.998,3)])
gl*=(0.5+0.5*np.sin(2*np.pi*t/2.7))*(0.4+0.6*np.sin(2*np.pi*t/13+2)**2)
gl*=0.022*(0.35+0.65*np.clip(bump(5,9)+bump(66,9),0,1))
add(gl,-.35); add(np.roll(gl,4000),.35)
# 4 the ghost shuttle: a far-off engine drone climbing Trail Ridge Road (11.5-24 s), pitch rising with the grade
env=np.clip((t-11)/2,0,1)*np.clip((24.5-t)/2,0,1); ef=38+10*np.clip((t-11)/13,0,1)+2*np.sin(2*np.pi*t*0.8)
ph=2*np.pi*np.cumsum(ef)/SR; eng=(np.sign(np.sin(ph))*0.4+np.sin(2*ph)*0.5)*env
b,a=sg.butter(2,[40/(SR/2),350/(SR/2)],'band'); eng=sg.lfilter(b,a,eng)*0.12
add(eng,.3)
# 5 elk bugles: a ghostly rising whistle that cracks and falls, then grunts (the herd on the ridge, 34-40 s)
def bugle(d=3.2):
    tt=np.arange(int(d*SR))/SR; f=np.interp(tt,[0,.4,1.3,1.9,2.3,d],[420,900,1650,1700,700,300])
    f*=1+0.01*np.sin(2*np.pi*6*tt); p=2*np.pi*np.cumsum(f)/SR
    e=np.interp(tt,[0,.2,1.8,2.2,d],[0,1,.9,.3,0]); x=(np.sin(p)+0.3*np.sin(2*p)+0.1*np.sin(3*p))*e*0.07
    for g0 in (2.45,2.7,2.95):
        i=int(g0*SR); gL=int(.12*SR); x[i:i+gL]+=rng.standard_normal(gL)*np.exp(-np.arange(gL)/gL*4)*0.05
    return x
add(bugle(),-.5,34.6); add(bugle()*0.6,.6,38.4)
# 6 low bell tolls through the middle
def toll(fr,dur=6):
    tt=np.arange(int(dur*SR))/SR
    return sum(a*np.sin(2*np.pi*fr*m*tt)*np.exp(-tt*dk) for a,m,dk in [(1,1,0.7),(.6,2.0,1.1),(.5,2.4,1.5),(.35,3.0,2),(.25,4.2,3),(.15,5.4,4)])*0.06
for s0 in [24.5,32.5,44.5,52.5]: add(toll(hz(40)),-.15,s0)
# 7 a detuned music box: a children's minor tune that winds down (57-68 s)
tune=[(57.0,76),(57.5,79),(58.0,83),(58.5,81),(59.0,79),(59.5,76),(60.5,74),(61.0,76),(61.5,79),(62.0,76),(63.0,71),(64.0,74),(65.2,72),(66.6,71)]
for s0,nn in tune:
    slow=1+0.012*(s0-57); d=2.5; tt=np.arange(int(d*SR))/SR; fr=hz(nn)*(1-0.008*(s0-57)/10)
    x=(np.sin(2*np.pi*fr*tt)+0.4*np.sin(2*np.pi*fr*2.01*tt)+0.15*np.sin(2*np.pi*fr*3.98*tt))*np.exp(-tt*3.2)*0.05
    add(x,.2,s0*slow if s0*slow<69 else s0)
# 8 swells and low booms at the step changes and the titles
def swell(d=2.5):
    tt=np.arange(int(d*SR))/SR; x=rng.standard_normal(len(tt)); b,a=sg.butter(2,[300/(SR/2),3000/(SR/2)],'band')
    return sg.lfilter(b,a,x)*np.sin(np.pi*tt/d)**3*0.08
def boom(d=3.5):
    tt=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*(42-12*tt/d)*tt)*np.exp(-tt*1.4)*0.33
for s0 in [10.8,23.4,33.4,44.0]: add(swell(),0,s0); add(swell(),.3,s0+.2)
for s0 in [0.3,64.6]: add(boom(),0,s0)
# reverb
ir=rng.standard_normal(int(3.4*SR))*np.exp(-np.arange(int(3.4*SR))/SR*1.8); ir/=np.abs(ir).sum()**0.5*12
Lw=sg.fftconvolve(L,ir)[:len(t)]; Rw=sg.fftconvolve(Rr,np.roll(ir,331))[:len(t)]
out=np.stack([L*0.7+Lw*0.6,Rr*0.7+Rw*0.6],1)
fi=int(1*SR); fo=int(4*SR); out[:fi]*=np.linspace(0,1,fi)[:,None]; out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.abs(out).max()*1.05
wf.write('ghost_score.wav',SR,(out*32767).astype(np.int16)); print('ok')
