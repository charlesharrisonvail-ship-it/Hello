import numpy as np,subprocess
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=48000;D=40.5;N=int(SR*D);rng=np.random.default_rng(1)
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
for t,d in((2.72,.62),(3.38,.5),(3.88,.5),(27.6,.55),(28.05,.5),(28.5,.6)):put(crinkle(d),t,.30)
pk=np.argmax(np.abs(fx['whoosh']).sum(1))/SR
G=[10.22,14.88,20.2];TD=24.87
put(fx['whoosh'],4.6-pk,.4);put(fx['whoosh'],6.95-pk,.35)
for g in G: put(fx['whoosh'],g-.05-pk,.6);put(fx['impact'],g,.55);put(fx['shimmer'],g+.05,.4);put(fx['tick'],g+.12,.4)
put(fx['impact'],TD,.6);put(fx['shimmer'],29.1,.4);put(fx['impact'],28.9,.3);put(fx['pop'],.02,.25)
for t in(7.85,12.1,16.85,22.7):put(fx['pop'],t,.35)
w=bp(rng.normal(size=(N,2)),180,900);w/=abs(w).max();tt=np.arange(N)/SR
v=np.interp(tt,[0,4,5,8,9.6,10.3,11.5,14,14.9,16,19.3,20.3,22,25,27,29,40.5],[.05,.05,.14,.09,.12,.24,.1,.1,.24,.1,.1,.24,.14,.1,.03,.01,0]);bus+=w*v[:,None]*.9
o[:len(m)]=m*env[:,None]*.95;o+=bus*.62;o/=max(1,abs(o).max());wavfile.write('mix.wav',SR,(o*32767*.95).astype('i2'))
