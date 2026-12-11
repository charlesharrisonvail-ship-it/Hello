# Original creepy score for the Geneva Basin "night the lodge burned" ghost reel: low C drone, wind, fire crackle, a theremin line that tries to rise and falls back, funeral bell, swells. 70 s, 44.1 kHz stereo.
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR=44100; T=70; t=np.arange(SR*T)/SR; rng=np.random.default_rng(23)
def hz(n): return 440*2**((n+2-69)/12)
L=np.zeros_like(t); Rr=np.zeros_like(t)
def add(x,pan=0.0,at=0):
    i=int(at*SR); x=x[:len(t)-i]; L[i:i+len(x)]+=x*np.sqrt(0.5*(1-pan)); Rr[i:i+len(x)]+=x*np.sqrt(0.5*(1+pan))
# 1 drone: D1 + A1 with slow beating, breathing volume
dr=sum(a*np.sin(2*np.pi*f*t+p) for a,f,p in [(1,hz(24),0),(.8,hz(24)*1.005,1),(.6,hz(31),2),(.5,hz(31)*0.996,.5),(.3,hz(27),1.3)])
dr*=0.16*(0.7+0.3*np.sin(2*np.pi*t/9.0))
add(dr,-.1); add(dr,.1)
# 2 wind: noise through a slowly sweeping band-pass
n=rng.standard_normal(len(t)); w=np.zeros_like(t); B=SR//4
for k in range(0,len(t),B):
    c=700+380*np.sin(k/SR/6.5)+150*np.sin(k/SR/2.3); b,a=sg.butter(2,[c*0.7/(SR/2),c*1.3/(SR/2)],'band')
    w[k:k+B]=sg.lfilter(b,a,n[k:k+B])
w*=0.06*(0.5+0.5*np.sin(2*np.pi*t/11+1))**2
add(w,-.5); add(np.roll(w,9000),.5)
# 3 fire: crackle clicks and a low roar that swells near the burned lodge (start and end)
fire_env=0.35+0.65*np.clip(1-np.abs(t-6)/9,0,1)+0.65*np.clip(1-np.abs(t-62)/10,0,1)
n2=rng.standard_normal(len(t)); b,a=sg.butter(2,[60/(SR/2),400/(SR/2)],'band'); roar=sg.lfilter(b,a,n2)*0.05*fire_env
add(roar,-.2); add(np.roll(roar,5000),.2)
cr=np.zeros_like(t); k=0
while k<len(t):
    k+=int(rng.exponential(0.09)*SR)+1
    if k>=len(t)-400: break
    L0=rng.integers(40,300); cr[k:k+L0]+=rng.standard_normal(L0)*np.exp(-np.arange(L0)/L0*5)*rng.uniform(0.2,1)
b,a=sg.butter(2,[1500/(SR/2),9000/(SR/2)],'band'); cr=sg.lfilter(b,a,cr)*0.06*fire_env
add(cr,-.4); add(np.roll(cr,1777),.4)
# 4 theremin: the phoenix line climbs, then falls back every time
line=[(2.5,60,2.5),(5,63,2),(7,67,2),(9,72,1.2),(10.2,66,3.5),
      (16,60,2),(18,63,2),(20,68,1.5),(21.5,74,1),(22.5,67,4),
      (30,63,2),(32,67,2),(34,70,1.5),(35.5,75,1),(36.5,66,1.5),(38,62,4),
      (45,60,2),(47,63,2),(49,67,1.5),(50.5,72,1.2),(51.7,63,2),(53.7,55,5),
      (60,60,2),(62,63,2),(64,59,5)]
f=np.full(len(t),hz(60)); env=np.zeros(len(t))
for s0,nn,d in line:
    i0,i1=int(s0*SR),int(min(T,s0+d)*SR); f[i0:]=hz(nn)
    e=np.ones(i1-i0); a_=int(.3*SR); r=int(.6*SR); e[:a_]=np.linspace(0,1,a_); e[-r:]=np.linspace(1,0,r); env[i0:i1]=np.maximum(env[i0:i1],e)
f=sg.lfilter([1-0.9993],[1,-0.9993],f,zi=[f[0]*0.9993])[0]
f*=1+0.014*np.sin(2*np.pi*5.1*t)
ph=2*np.cumsum(np.pi*f/SR); th=(np.sin(ph)+0.15*np.sin(2*ph))*env*0.11
add(th,.25)
# 5 funeral bell: a low, inharmonic toll every few seconds in the middle
def toll(fr,dur=6):
    tt=np.arange(int(dur*SR))/SR
    return sum(a*np.sin(2*np.pi*fr*m*tt)*np.exp(-tt*dk) for a,m,dk in [(1,1,0.7),(.6,2.0,1.1),(.5,2.4,1.5),(.35,3.0,2),(.25,4.2,3),(.15,5.4,4)])*0.07
for s0 in [12.5,20.5,28.5,36.5,44.5,52.5]: add(toll(hz(48)),-.15,s0)
# 6 swells and low booms at the step changes and the title
def swell(d=2.5):
    tt=np.arange(int(d*SR))/SR; x=rng.standard_normal(len(tt)); b,a=sg.butter(2,[300/(SR/2),3000/(SR/2)],'band')
    return sg.lfilter(b,a,x)*np.sin(np.pi*tt/d)**3*0.09
def boom(d=3.5):
    tt=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*(42-12*tt/d)*tt)*np.exp(-tt*1.4)*0.35
for s0 in [10.4,20.9,35.6,46.5]: add(swell(),0,s0); add(swell(),.3,s0+.2)
for s0 in [0.3,64.8]: add(boom(),0,s0)
# reverb: convolve with a decaying-noise impulse
ir=rng.standard_normal(int(3.2*SR))*np.exp(-np.arange(int(3.2*SR))/SR*2.0); ir/=np.abs(ir).sum()**0.5*12
Lw=sg.fftconvolve(L,ir)[:len(t)]; Rw=sg.fftconvolve(Rr,ir[::-1].copy()*0+np.roll(ir,331))[:len(t)]
out=np.stack([L*0.7+Lw*0.6,Rr*0.7+Rw*0.6],1)
fi=int(1*SR); fo=int(4*SR); out[:fi]*=np.linspace(0,1,fi)[:,None]; out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.abs(out).max()*1.05
wf.write('ghost_score.wav',SR,(out*32767).astype(np.int16)); print('ok')
