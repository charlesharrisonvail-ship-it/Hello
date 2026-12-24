import numpy as np,subprocess
from scipy.signal import butter,sosfiltfilt,sosfilt
from scipy.io import wavfile
SR=48000;D=53.4;N=int(SR*D);rng=np.random.default_rng(2);K=lambda k:.055+k*2/3
def load(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,'f4').reshape(-1,2).astype(float)
m=load('audio/m526.mp3')[:N]
# doors shut: music through a small elevator speaker; doors open: full band
sp=sosfiltfilt(butter(2,[380,3200],'band',fs=SR,output='sos'),m.mean(1))[:,None]*np.ones(2)*1.5
t=np.arange(N)/SR;OPEN=[6,16,27,38,49,63];SHUT=[12,24.3,35.3,46.3,60.3]
pts=[(0,0)]
for i,o in enumerate(OPEN):
    pts+=[(K(o)-.1,0),(K(o)+.7,1)]
    if i<5:pts+=[(K(SHUT[i])-.05,1),(K(SHUT[i])+(.03 if i==0 else .55),0)]
pts.append((D,1));g=np.interp(t,*zip(*pts))[:,None]
o=sp*(1-g)*.62+m*g*.9;k=int(1.8*SR);o[-k:]*=(np.linspace(1,0,k)**1.3)[:,None]
fx={n:load(f'audio/{n}.mp3') for n in 'whoosh impact shimmer pop tick'.split()}
for a in fx:fx[a]/=abs(fx[a]).max()
bus=np.zeros((N,2))
def put(x,s,v):
    i=int(s*SR);x=x[max(0,-i):];i=max(i,0);n=min(len(x),N-i);bus[i:i+n]+=x[:n]*v
def ding(f=1318.5):
    n=int(1.6*SR);T=np.arange(n)/SR;return (sum(a*np.sin(2*np.pi*f*r*T)*np.exp(-T*d) for r,a,d in((1,1,3.2),(2.76,.35,6),(5.4,.12,11)))*np.minimum(1,T/.002)/1.4)[:,None]*np.ones(2)
def slide(d):
    n=int(d*SR);x=sosfilt(butter(2,[90,900],'band',fs=SR,output='sos'),rng.normal(size=(n,2)),axis=0);return x/abs(x).max()*(np.sin(np.linspace(0,np.pi,n))**.6)[:,None]
pk=np.argmax(abs(fx['whoosh']).sum(1))/SR
for i,q in enumerate(OPEN):
    put(ding(1174.66),K(q)-.34,.34);put(ding(1479.98 if i else 1174.66),K(q)-.12,.30);put(slide(.85),K(q)-.1,.30)
for q in SHUT[1:]:put(slide(.7),K(q)-.1,.28);put(fx['impact'],K(q)+.55,.22)
put(fx['whoosh'],K(12)-pk,.4)
for f in(19,30,41):
    for i in range(12):put(fx['tick'],K(f)+i*.045,.34)
    put(fx['whoosh'],K(f)+.25-pk,.45);put(fx['impact'],K(f)+.45,.42);put(fx['shimmer'],K(f)+.45,.35)
def clink():
    n=int(.35*SR);T=np.arange(n)/SR;f=rng.uniform(3200,6200);p=rng.uniform(.2,.8);return((np.sin(2*np.pi*f*T)+.6*np.sin(2*np.pi*f*1.51*T))*np.exp(-T*18)*np.minimum(1,T/.001))[:,None]*[p,1-p]
for _ in range(60):put(clink(),K(30)+.25+rng.uniform(0,1.5)+.9,.05)
def slip():
    n=int(.12*SR);x=sosfilt(butter(2,[2200,9000],'band',fs=SR,output='sos'),rng.normal(size=(n,2)),axis=0);return x/abs(x).max()*(np.exp(-np.arange(n)/(n/4)))[:,None]
for _ in range(22):put(slip(),K(19)+.25+rng.uniform(0,1.1),.09)
for q in(7.4,50.5,51.5):put(fx['pop'],K(q),.4)
put(fx['pop'],K(41)+.75,.35);put(fx['pop'],K(41)+1.35,.45)
def buzz():
    n=int(.35*SR);T=np.arange(n)/SR;return(np.sign(np.sin(2*np.pi*120*T))*.5*np.exp(-T*6)*(np.sin(2*np.pi*22*T)>-.2))[:,None]*np.ones(2)
for q in(65,66):put(buzz(),K(q),.10);put(fx['impact'],K(q)+.35,.40)
put(fx['shimmer'],K(66)+.35,.4);put(fx['whoosh'],K(68)+.2-pk,.45);put(fx['tick'],K(71)+.15,.5);put(ding(1479.98),K(71)+.17,.22)
# motor hum while riding
h=np.zeros(N)
for a,b in((K(12),K(16)),(K(24.3)+.6,K(27)),(K(35.3)+.6,K(38)),(K(46.3)+.6,K(49)),(K(60.3)+.6,K(63))):h+=np.clip(np.minimum((t-a)/.25,(b-.35-t)/.3),0,1)
bus+=((np.sin(2*np.pi*58*t)+.5*np.sin(2*np.pi*116*t)+.2*np.sin(2*np.pi*174*t))*h*.10)[:,None]
o=o+bus*.62;o/=max(1,abs(o).max());wavfile.write('mix.wav',SR,(o*32767*.95).astype('i2'))
