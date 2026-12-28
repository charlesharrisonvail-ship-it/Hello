import numpy as np, librosa, json, wave
P='/tmp/claude-0/s/845825409084/scratchpad/'
y,sr=librosa.load(P+'mus/371.mp3',sr=22050)
t,b=librosa.beat.beat_track(y=y,sr=sr,units='time'); print('bpm',t)
r=librosa.feature.rms(y=y,hop_length=sr)[0]; print('rms/s',(r*100).astype(int).tolist())
print('beats',[round(float(x),2) for x in b[:70]])
SR=48000; rng=np.random.default_rng(3)
def save(n,x,g=.8):
    x=x/np.abs(x).max()*g
    w=wave.open(P+f'reel/public/sfx/{n}.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
T=lambda d:np.arange(int(SR*d))/SR
def bp(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4));return np.fft.irfft(X,len(x))
t=T(1.4);save('boom',np.sin(2*np.pi*(42*t+60*(1-np.exp(-t*18))/18*1.6))*np.exp(-t*3.6)+.5*bp(rng.normal(size=len(t)),60,2500)*np.exp(-t*22))
t=T(.5);save('stamp',np.sin(2*np.pi*(80*t+4*(1-np.exp(-t*30))))*np.exp(-t*14)+1.6*bp(rng.normal(size=len(t)),200,4500)*np.exp(-t*45))
t=T(.6);n=rng.normal(size=len(t));e=np.sin(np.pi*np.clip(t/.6,0,1))**2
w=sum(bp(n,300*k,700*k)*np.exp(-((t/.6-k/6)**2)/.02) for k in range(1,6));save('whoosh',w*e)
t=T(.06);save('tick',(np.sin(2*np.pi*2300*t)+.4*rng.normal(size=len(t)))*np.exp(-t*110),.5)
t=T(1.6);s=np.zeros(len(t))
for i,f in enumerate([1568,1976,2349,3136,3951]):
    o=int(i*.07*SR);u=t[:len(t)-o];s[o:]+=np.sin(2*np.pi*f*u)*np.exp(-u*4.5)
save('chime',s,.6)
t=T(.25);save('pop',np.sin(2*np.pi*(300*t+500*t*t*4))*np.exp(-t*22),.7)
t=T(.5);save('twang',sum(np.sin(2*np.pi*f*t+2*np.sin(2*np.pi*7*t))*np.exp(-t*9)/k for k,f in enumerate([196,392,588],1)),.6)
t=T(1.6);save('whump',bp(rng.normal(size=len(t)),30,420)*np.exp(-((t-.12)**2)/.004*(t<.12))*np.exp(-t*3.4)+.35*bp(rng.normal(size=len(t)),900,5000)*np.exp(-t*3)*np.clip(t*8,0,1))
t=T(3.2);save('hiss',bp(rng.normal(size=len(t)),1500,7000)*np.clip(t*3,0,1)*np.clip((3.2-t)*1.4,0,1),.35)
