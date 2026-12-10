# Original creepy score for the Ski Broadmoor night ghost reel (variant of the Berthoud score: new key, new lullaby, owls): drone, wind, theremin, music box, swells. 70 s, 44.1 kHz stereo.
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR=44100; T=70; t=np.arange(SR*T)/SR; rng=np.random.default_rng(19)
def hz(n): return 440*2**((n+2-69)/12)
L=np.zeros_like(t); Rr=np.zeros_like(t)
def add(x,pan=0.0,at=0):
    i=int(at*SR); x=x[:len(t)-i]; L[i:i+len(x)]+=x*np.sqrt(0.5*(1-pan)); Rr[i:i+len(x)]+=x*np.sqrt(0.5*(1+pan))
# 1 drone: D1 + A1 with slow beating, breathing volume
dr=sum(a*np.sin(2*np.pi*f*t+p) for a,f,p in [(1,hz(26),0),(.8,hz(26)*1.004,1),(.6,hz(33),2),(.5,hz(33)*0.997,.5),(.25,hz(38),1.3)])
dr*=0.16*(0.7+0.3*np.sin(2*np.pi*t/9.0))
add(dr,-.1); add(dr,.1)
# 2 wind: noise through a slowly sweeping band-pass
n=rng.standard_normal(len(t)); w=np.zeros_like(t); B=SR//4
for k in range(0,len(t),B):
    c=700+380*np.sin(k/SR/6.5)+150*np.sin(k/SR/2.3); b,a=sg.butter(2,[c*0.7/(SR/2),c*1.3/(SR/2)],'band')
    w[k:k+B]=sg.lfilter(b,a,n[k:k+B])
w*=0.06*(0.5+0.5*np.sin(2*np.pi*t/11+1))**2
add(w,-.5); add(np.roll(w,9000),.5)
# 3 theremin: sine with vibrato and portamento along a minor "oooo" line
line=[(2,62,3),(5,65,2.5),(7.5,64,2),(9.5,57,3.5),(16,62,2),(18,69,3),(21,68,1.5),(22.5,65,4),
      (30,62,2.5),(32.5,61,2),(34.5,62,4),(42,65,2),(44,64,2),(46,60,2),(48,57,5),
      (55,62,2),(57,65,2),(59,69,3),(62,68,2),(64,62,5)]
f=np.full(len(t),hz(62)); env=np.zeros(len(t))
for s,nn,d in line:
    i0,i1=int(s*SR),int(min(T,s+d)*SR); f[i0:]=hz(nn)
    e=np.ones(i1-i0); a=int(.35*SR); r=int(.6*SR); e[:a]=np.linspace(0,1,a); e[-r:]=np.linspace(1,0,r); env[i0:i1]=np.maximum(env[i0:i1],e)
f=sg.lfilter([1-0.9993],[1,-0.9993],f,zi=[f[0]*0.9993])[0]   # glide
f*=1+0.012*np.sin(2*np.pi*5.4*t)
ph=2*np.cumsum(np.pi*f/SR); th=(np.sin(ph)+0.12*np.sin(2*ph))*env*0.11
add(th,.25)
# 4 music box: detuned bell plucks, a slow minor lullaby that comes and goes
def bell(fr,dur=2.6):
    tt=np.arange(int(dur*SR))/SR
    return sum(a*np.sin(2*np.pi*fr*m*tt)*np.exp(-tt*dk) for a,m,dk in [(1,1,2.2),(.45,2.76,4),(.25,5.4,7),(.15,8.9,10)])*0.05
mel=[69,74,77,76,0,74,72,74,69,0,0,70,74,77,79,77,76,74,0,73,74,76,73,69,0,0]
for rep,start in enumerate([13.0,38.0,54.0]):
    for k,nn in enumerate(mel):
        if nn and start+k*0.62<T-2: add(bell(hz(nn)*(1+0.003*np.sin(k))),(-.4 if k%2 else .3),start+k*0.62+0.02*rng.standard_normal())
# 5 swells and low booms at the step changes and the title
def swell(d=2.5):
    tt=np.arange(int(d*SR))/SR; x=rng.standard_normal(len(tt)); b,a=sg.butter(2,[300/(SR/2),3000/(SR/2)],'band')
    return sg.lfilter(b,a,x)*np.sin(np.pi*tt/d)**3*0.09
def boom(d=3.5):
    tt=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*(45-12*tt/d)*tt)*np.exp(-tt*1.4)*0.35
for s in [10.6,19.0,27.0,35.0,43.3]: add(swell(),0,s); add(swell(),.3,s+.2)
for s in [0.3,64.8]: add(boom(),0,s)
# 6 owls: soft two-note hoots out in the dark
def hoot(f0=392,d=0.42):
    tt=np.arange(int(d*SR))/SR; e=np.minimum(1,tt/0.06)*np.exp(-np.maximum(0,tt-0.12)*7)
    return np.sin(2*np.pi*f0*(1-0.06*tt/d)*tt)*e*0.05
for s0,p in [(5.5,-.7),(24.0,.7),(49.5,-.6),(60.5,.6)]:
    add(hoot(),p,s0); add(hoot(370,0.6),p,s0+0.55)
# reverb: convolve with a decaying-noise impulse
ir=rng.standard_normal(int(3.2*SR))*np.exp(-np.arange(int(3.2*SR))/SR*2.0); ir/=np.abs(ir).sum()**0.5*12
Lw=sg.fftconvolve(L,ir)[:len(t)]; Rw=sg.fftconvolve(Rr,ir[::-1].copy()*0+np.roll(ir,331))[:len(t)]
out=np.stack([L*0.7+Lw*0.6,Rr*0.7+Rw*0.6],1)
fi=int(1*SR); fo=int(4*SR); out[:fi]*=np.linspace(0,1,fi)[:,None]; out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.abs(out).max()*1.05
wf.write('ghost_score.wav',SR,(out*32767).astype(np.int16)); print('ok')
