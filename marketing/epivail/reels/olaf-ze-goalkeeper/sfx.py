# Synthesized stadium sounds for the Ze Goalkeeper reel (no samples, no licence needed)
import numpy as np, wave, sys
SR=48000; rng=np.random.default_rng(7); P=sys.argv[1]+'/'
T=lambda d:np.arange(int(SR*d))/SR
def save(n,x,g=.8):
    x=x/np.abs(x).max()*g; w=wave.open(P+n+'.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
def bp(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4),len(x))
def crowd(d,n,lo=150,hi=420,bright=1.):   # many detuned voices with vowel formants, plus breath noise
    t=T(d); out=np.zeros(len(t))
    for _ in range(n):
        f=rng.uniform(lo,hi); wob=1+.03*np.sin(2*np.pi*rng.uniform(.3,5)*t+rng.uniform(0,6))
        ph=2*np.pi*np.cumsum(f*wob)/SR; am=np.clip(.55+.6*np.sin(2*np.pi*rng.uniform(.2,1.4)*t+rng.uniform(0,6)),0,None)
        out+=am*sum(np.sin(k*ph)/k**.7*np.exp(-((k*f-rng.choice([650,800,1050]))/520)**2) for k in range(1,9))
    return out/np.abs(out).max()+.55*bright*(lambda z:z/np.abs(z).max())(bp(rng.normal(size=len(t)),500,2600))
save('murmur',crowd(8,40,110,260,1.3),.4)
t=T(3.6);save('roar',crowd(3.6,70,190,520)*np.clip(t*5,0,1)*np.exp(-np.clip(t-1.1,0,None)*1.25),.85)
t=T(1.3);save('gasp',bp(crowd(1.3,40,240,480),300,1800)*np.sin(np.pi*np.clip(t/1.3,0,1))**1.4,.6)
def whistle(d): t=T(d); return np.sin(2*np.pi*(2850*t)+1.1*np.sin(2*np.pi*38*t))*(.65+.35*np.sin(2*np.pi*38*t))*np.clip(t*60,0,1)*np.clip((d-t)*40,0,1)+.12*bp(rng.normal(size=len(t)),2000,6000)
save('whistle',np.concatenate([whistle(.16),np.zeros(int(.07*SR)),whistle(.5)]),.5)
t=T(1.5);hits=np.zeros(len(t)+SR);x=0.
while x<1.42:
    u=T(.16);h=(bp(rng.normal(size=len(u)),900,7000)*np.exp(-u*48)+.7*np.sin(2*np.pi*190*u)*np.exp(-u*35))*(.25+.75*x/1.42);i=int(x*SR);hits[i:i+len(u)]+=h;x+=.055
save('roll',hits[:len(t)],.7)
u=T(.5);save('boink',np.sin(2*np.pi*(240*u+30*np.sin(2*np.pi*11*u)*np.exp(-u*5)+160*u*u))*np.exp(-u*9),.75)
B=.5;n=32;o=np.zeros(int(SR*(n*B+1)))   # marching drum bed, 120 BPM
def add(at,x,g): i=int(at*SR);o[i:i+len(x)]+=g*x
k=T(.35);kick=np.sin(2*np.pi*(52*k+5*(1-np.exp(-k*30))))*np.exp(-k*11);s=T(.14);sn=lambda:bp(rng.normal(size=len(s)),1100,8000)*np.exp(-s*34)*3
for b in range(n):
    if b%4 in(0,1): add(b*B,kick,1)
    if b%4==0: add(b*B+.25,kick,.7)
    if b%4==2: add(b*B,sn(),1); add(b*B,kick,.5)
    for q,g in((0,.25),(.125,.12),(.25,.3),(.375,.16)): add(b*B+q,sn(),g)
save('drums',o,.7)
