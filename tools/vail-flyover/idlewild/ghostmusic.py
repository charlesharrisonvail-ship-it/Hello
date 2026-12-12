# Original creepy score for the Ski Idlewild ghost reel: low G drone, soft wind, rustling paper and a far-off
# typewriter (the old records left in the lodge), the chair's cable creaking, a metal clang when the tower-1 story
# comes up, and an out-of-tune lodge piano waltz at the end. 70 s, 44.1 kHz stereo.
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR=44100; T=70; t=np.arange(SR*T)/SR; rng=np.random.default_rng(61)
def hz(n): return 440*2**((n-69)/12)
L=np.zeros_like(t); Rr=np.zeros_like(t)
def add(x,pan=0.0,at=0):
    i=int(at*SR); x=x[:len(t)-i]; L[i:i+len(x)]+=x*np.sqrt(0.5*(1-pan)); Rr[i:i+len(x)]+=x*np.sqrt(0.5*(1+pan))
def bp(x,lo,hi): b,a=sg.butter(2,[lo/(SR/2),hi/(SR/2)],'band'); return sg.lfilter(b,a,x)
# 1 drone: G1 + D2 + a sour A-flat, slow beating
dr=sum(a*np.sin(2*np.pi*f*t+p) for a,f,p in [(1,hz(31),0),(.8,hz(31)*1.004,1),(.55,hz(38),2),(.4,hz(38)*0.997,.5),(.2,hz(44),1.3)])
dr*=0.15*(0.72+0.28*np.sin(2*np.pi*t/8.5))
add(dr,-.1); add(dr,.1)
# 2 soft wind
n=rng.standard_normal(len(t)); w=np.zeros_like(t); B=SR//4
for k in range(0,len(t),B):
    c=600+300*np.sin(k/SR/6.0)+120*np.sin(k/SR/2.1); w[k:k+B]=bp(n[k:k+B],c*0.7,c*1.3)
w*=0.04*(0.5+0.5*np.sin(2*np.pi*t/9+1))**2
add(w,-.5); add(np.roll(w,9000),.5)
# 3 paper: rustling bursts, flutters of high filtered noise
pp=np.zeros_like(t); k=0
while k<len(t)-SR:
    k+=int(rng.exponential(0.7)*SR)+1; d=int(rng.uniform(0.15,0.6)*SR)
    if k+d>=len(t): break
    x=rng.standard_normal(d)*(np.abs(np.sin(np.linspace(0,rng.uniform(6,18),d)))**3)*np.hanning(d); pp[k:k+d]+=x*rng.uniform(0.3,1)
pp=bp(pp,2500,9000)*0.05*np.clip((t-9)/3,0,1)
add(pp,-.6); add(np.roll(pp,3333),.6)
# 4 typewriter: sparse irregular clacks and a carriage-return bell, far away
ty=np.zeros_like(t)
for s0 in np.arange(14,52,0.01):
    if rng.random()<0.035 and ((s0%9)<4.5):
        i=int(s0*SR); d=int(0.025*SR); ty[i:i+d]+=rng.standard_normal(d)*np.exp(-np.arange(d)/d*8)*rng.uniform(.5,1)
ty=bp(ty,900,5000)*0.1
for s0 in [19.6,28.7,37.8,46.9]:
    tt=np.arange(int(1.2*SR))/SR; ty[int(s0*SR):int(s0*SR)+len(tt)]+=np.sin(2*np.pi*2350*tt)*np.exp(-tt*4)*0.03
add(ty,.55)
# 5 the cable: creaks and squeals that glide, while riding the chair (11-25 s) and the platter (40-47 s)
def creak(d=1.6):
    tt=np.arange(int(d*SR))/SR; f=np.interp(tt,[0,d*0.4,d],[rng.uniform(300,500),rng.uniform(700,1100),rng.uniform(250,400)])
    p=2*np.pi*np.cumsum(f)/SR; am=(0.6+0.4*np.sign(np.sin(2*np.pi*rng.uniform(18,32)*tt)))
    return (np.sin(p)+0.4*np.sin(3*p))*am*np.sin(np.pi*tt/d)**2*0.03
for s0 in [12.2,15.8,19.1,22.4,40.3,43.6]: add(creak(),rng.uniform(-.4,.4),s0)
# 6 the sheave train falls: a metallic clang and a thud, when the tower-1 story is told (about 40.4 s)
def clang(d=4.0):
    tt=np.arange(int(d*SR))/SR
    return sum(a*np.sin(2*np.pi*f*tt)*np.exp(-tt*dk) for a,f,dk in [(1,312,1.6),(.7,527,2.2),(.6,811,3),(.45,1243,4),(.3,1777,5)])*0.09
add(clang(),-.2,40.4); tt=np.arange(int(1.2*SR))/SR; add(np.sin(2*np.pi*(60-25*tt)*tt)*np.exp(-tt*4)*0.4,0,40.55)
# 7 low bell tolls
def toll(fr,dur=6):
    tt=np.arange(int(dur*SR))/SR
    return sum(a*np.sin(2*np.pi*fr*m*tt)*np.exp(-tt*dk) for a,m,dk in [(1,1,0.7),(.6,2.0,1.1),(.5,2.4,1.5),(.35,3.0,2),(.25,4.2,3)])*0.055
for s0 in [26.0,34.0,48.5]: add(toll(hz(43)),-.15,s0)
# 8 the lodge piano: a slow minor waltz, out of tune, notes doubled slightly sharp (55-68 s)
def pnote(m,d=2.2,v=0.05):
    tt=np.arange(int(d*SR))/SR; f=hz(m)
    x=sum(a*np.sin(2*np.pi*f*h*det*tt)*np.exp(-tt*(1.4+h*0.6)) for a,h,det in [(1,1,1),(1,1,1.006),(.45,2,1),(.25,3,1.003),(.12,4,1)])
    return x*v*np.minimum(1,tt/0.004)
waltz=[(55.0,[55,62,67]),(55.0,[79]),(56.2,[74]),(56.8,[75]),(57.4,[74]),(58.6,[53,60,65]),(58.6,[77]),(59.8,[72]),(60.4,[74]),(61.0,[72]),
       (62.2,[51,58,63]),(62.2,[75]),(63.4,[70]),(64.0,[67]),(64.6,[66]),(65.8,[55,62,67]),(65.8,[67])]
for s0,ms in waltz:
    for m in ms: add(pnote(m,2.6,0.045 if m<65 else 0.055),.15 if m>65 else -.15,s0)
# 9 swells and booms
def swell(d=2.5):
    tt=np.arange(int(d*SR))/SR; return bp(rng.standard_normal(len(tt)),300,3000)*np.sin(np.pi*tt/d)**3*0.08
def boom(d=3.5):
    tt=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*(42-12*tt/d)*tt)*np.exp(-tt*1.4)*0.33
for s0 in [10.8,25.2,38.9,46.8]: add(swell(),0,s0); add(swell(),.3,s0+.2)
for s0 in [0.3,64.6]: add(boom(),0,s0)
ir=rng.standard_normal(int(3.0*SR))*np.exp(-np.arange(int(3.0*SR))/SR*2.0); ir/=np.abs(ir).sum()**0.5*12
Lw=sg.fftconvolve(L,ir)[:len(t)]; Rw=sg.fftconvolve(Rr,np.roll(ir,331))[:len(t)]
out=np.stack([L*0.7+Lw*0.6,Rr*0.7+Rw*0.6],1)
fi=int(1*SR); fo=int(4*SR); out[:fi]*=np.linspace(0,1,fi)[:,None]; out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.abs(out).max()*1.05
wf.write('ghost_score.wav',SR,(out*32767).astype(np.int16)); print('ok')
