import numpy as np,subprocess
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=48000;D=50.5;N=int(SR*D);rng=np.random.default_rng(1)
def load(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout;return np.frombuffer(r,'f4').reshape(-1,2).copy()
o=np.zeros((N,2));m=load('audio/m79.mp3')[:N];env=np.ones(len(m));k=int(2.2*SR);env[-k:]=np.linspace(1,0,k)**1.3
fx={n:load(f'audio/{n}.mp3') for n in 'whoosh impact shimmer pop tick'.split()}
for a in fx: fx[a]/=abs(fx[a]).max()
bus=np.zeros((N,2))
def put(x,t,v):
    i=int(t*SR);x=x[max(0,-i):];i=max(i,0);n=min(len(x),N-i);bus[i:i+n]+=x[:n]*v
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x,axis=0)
def crinkle(d,v=1):
    n=int(d*SR);e=np.sin(np.linspace(0,np.pi,n))**.7;x=np.zeros((n,2))
    for _ in range(int(d*170)):
        i=rng.integers(0,n-900);L=rng.integers(80,900);x[i:i+L]+=(rng.normal(size=(L,2))*np.exp(-np.arange(L)/(L/5))[:,None])*rng.random()**2
    x=bp(x,1400,9000)+.25*bp(rng.normal(size=(n,2)),2500,7000);x*=e[:,None];return x/abs(x).max()
for t,d in((2.72,.62),(3.38,.5),(3.88,.5),(38.25,.6),(38.98,.55),(39.4,.5),(39.85,.6),(7.4,.55)):put(crinkle(d),t,.30)
pk=np.argmax(np.abs(fx['whoosh']).sum(1))/SR
G=[14.21,22.87,31.53];TD=36.21
put(fx['whoosh'],4.6-pk,.4);put(fx['whoosh'],6.95-pk,.35)
for g in G: put(fx['whoosh'],g-.05-pk,.6);put(fx['impact'],g,.55);put(fx['shimmer'],g+.05,.4);put(fx['tick'],g+.12,.4)
put(fx['impact'],TD,.6);put(fx['shimmer'],40.44,.4);put(fx['impact'],40.24,.3);put(fx['pop'],.02,.25)
for t in(8.4,11.65,20.3,28.85,34.0,25.5):put(fx['pop'],t,.35)
put(fx['tick'],9.4,.4)
# paper becomes a jet: riser, hit, shimmer
put(fx['whoosh'],8.5-pk,.6);put(fx['shimmer'],8.2,.45);put(fx['impact'],8.75,.45)
for t in(15.4,19.75,24.1,28.2):put(fx['whoosh'],t+.15-pk,.38)
for i,t in enumerate(np.linspace(15.75,18.9,9)):put(fx['tick'],t,.22)
put(fx['whoosh'],25.1-pk,.3)
# jet engine: low roar + soft turbine tone, follows the jet
E=bp(rng.normal(size=(N,2)),60,420);E/=abs(E).max();T0=np.arange(N)/SR
ev=np.interp(T0,[0,7.4,8.7,9.5,11,13.6,14.3,15.5,22.3,23,24,31,31.7,33,36.2,37.5,38.6,50.5],[0,0,.34,.22,.14,.17,.36,.13,.15,.34,.12,.14,.34,.16,.26,.12,0,0])
f=np.interp(T0,[0,7.4,9,36.2,38.7,50.5],[120,220,620,600,180,180]);ph=2*np.pi*np.cumsum(f)/SR
bus+=(E*.9+(np.sin(ph)*.045+np.sin(2.01*ph)*.02)[:,None])*ev[:,None]
w=bp(rng.normal(size=(N,2)),180,900);w/=abs(w).max();tt=np.arange(N)/SR
v=np.interp(tt,[0,4,5,8,13.5,14.3,15.5,22.2,22.95,24,30.9,31.6,33.3,36.3,38.3,40.3,50.5],[.05,.05,.14,.09,.12,.24,.1,.1,.24,.1,.1,.24,.14,.1,.03,.01,0]);bus+=w*v[:,None]*.9
o[:len(m)]=m*env[:,None]*.95;o+=bus*.62;o/=max(1,abs(o).max());wavfile.write('mix.wav',SR,(o*32767*.95).astype('i2'))
