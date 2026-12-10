# Original creepy score for the Fun Valley haunted-fun-park reel (variant of the Berthoud score): drone, light wind, theremin,
# and a wonky minor calliope waltz that drifts out of tune and winds down like a dying carousel. 70 s, 44.1 kHz stereo.
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf
SR=44100; T=70; t=np.arange(SR*T)/SR; rng=np.random.default_rng(61)
def hz(n): return 440*2**((n-69)/12)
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
w*=0.06*(0.35+0.65*(0.5+0.5*np.sin(2*np.pi*t/7+1))**2)
add(w,-.5); add(np.roll(w,9000),.5)
# 3 theremin: sine with vibrato and portamento along a minor "oooo" line
line=[(2,62,3),(5,65,2.5),(7.5,64,2),(9.5,57,3.5),(16,62,2),(18,69,3),(21,68,1.5),(22.5,65,4),
      (30,62,2.5),(32.5,61,2),(34.5,62,4),(62,65,2),(64,62,5)]
f=np.full(len(t),hz(62)); env=np.zeros(len(t))
for s,nn,d in line:
    i0,i1=int(s*SR),int(min(T,s+d)*SR); f[i0:]=hz(nn)
    e=np.ones(i1-i0); a=int(.35*SR); r=int(.6*SR); e[:a]=np.linspace(0,1,a); e[-r:]=np.linspace(1,0,r); env[i0:i1]=np.maximum(env[i0:i1],e)
f=sg.lfilter([1-0.9993],[1,-0.9993],f,zi=[f[0]*0.9993])[0]   # glide
f*=1+0.012*np.sin(2*np.pi*5.4*t)
ph=2*np.cumsum(np.pi*f/SR); th=(np.sin(ph)+0.12*np.sin(2*ph))*env*0.11
add(th,.25)
# 4 calliope waltz: reedy organ voice (odd harmonics), oom-pah-pah bass, slowly going out of tune and winding down
def organ(fr,dur,amp=0.05):
    tt=np.arange(int(dur*SR))/SR; v=1+0.006*np.sin(2*np.pi*6.2*tt)
    x=sum(a*np.sin(2*np.pi*fr*m*v*tt) for a,m in [(1,1),(.5,2),(.35,3),(.2,4),(.12,5)])
    e=np.minimum(1,tt/0.02)*np.minimum(1,(dur-tt)/0.06); return x*e*amp
wal=[(69,2),(72,1),(76,2),(75,1),(76,2),(72,1),(69,3),(64,2),(67,1),(71,2),(70,1),(71,2),(67,1),(64,3),
     (69,2),(72,1),(76,2),(77,1),(76,2),(72,1),(71,2),(68,1),(69,3)]
bass=[45,52,52,40,52,52,45,52,52,40,52,52,40,47,47,52,47,47,40,47,47,40,47,47,45,52,52,40,52,52,45,52,52,40,52,52,40,47,47,45,52,52]
for start,end in [(12.5,31.0),(38.0,58.5)]:
    t0=start; k=0; beat=0.36
    while t0<end:
        nn,b=wal[k%len(wal)]; drift=-0.25*max(0,(t0-start)/(end-start))**2   # pitch droops as it winds down
        d=b*beat; add(organ(hz(nn+drift)*(1+0.004*rng.standard_normal()),d*0.92),(.25 if k%2 else -.15),t0)
        t0+=d; k+=1; beat*=1.004 if start>30 else 1.002
    t0=start; k=0; beat=0.36
    while t0<end:
        nn=bass[k%len(bass)]; add(organ(hz(nn-0.25*max(0,(t0-start)/(end-start))**2),beat*0.8,0.035 if k%3 else 0.05),-.3,t0); t0+=beat; k+=1; beat*=1.004 if start>30 else 1.002
# 5 swells and low booms at the step changes and the title
def swell(d=2.5):
    tt=np.arange(int(d*SR))/SR; x=rng.standard_normal(len(tt)); b,a=sg.butter(2,[300/(SR/2),3000/(SR/2)],'band')
    return sg.lfilter(b,a,x)*np.sin(np.pi*tt/d)**3*0.09
def boom(d=3.5):
    tt=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*(45-12*tt/d)*tt)*np.exp(-tt*1.4)*0.35
for s in [11.3,21.7,36.3,47.0]: add(swell(),0,s); add(swell(),.3,s+.2)
for s in [0.3,64.8]: add(boom(),0,s)
# reverb: convolve with a decaying-noise impulse
ir=rng.standard_normal(int(3.2*SR))*np.exp(-np.arange(int(3.2*SR))/SR*2.0); ir/=np.abs(ir).sum()**0.5*12
Lw=sg.fftconvolve(L,ir)[:len(t)]; Rw=sg.fftconvolve(Rr,ir[::-1].copy()*0+np.roll(ir,331))[:len(t)]
out=np.stack([L*0.7+Lw*0.6,Rr*0.7+Rw*0.6],1)
fi=int(1*SR); fo=int(4*SR); out[:fi]*=np.linspace(0,1,fi)[:,None]; out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.abs(out).max()*1.05
wf.write('ghost_score.wav',SR,(out*32767).astype(np.int16)); print('ok')
