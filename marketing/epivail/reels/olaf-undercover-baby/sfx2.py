# Synthesized music beds for "Undercover Baby" and "I Quit" (no samples, no licence needed)
import numpy as np, wave, sys
SR=48000; rng=np.random.default_rng(3); P=sys.argv[1]+'/'
T=lambda d:np.arange(int(SR*d))/SR
def save(n,x,g=.8):
    x=x/np.abs(x).max()*g; w=wave.open(P+n+'.wav','wb'); w.setparams((1,2,SR,0,'NONE','')); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.42,b=.5):
    n=int(SR/hz(m)); buf=rng.uniform(-1,1,n); o=np.zeros(int(SR*d))
    for i in range(0,len(o),n):
        k=min(n,len(o)-i); o[i:i+k]=buf[:k]; buf=(b*buf+(1-b)*np.roll(buf,1))*.985
    return o*np.exp(-T(d)*5)*np.clip((d-T(d))*60,0,1)
def brass(m,d):
    t=T(d); f=hz(m); e=np.clip(t*28,0,1)*np.clip((d-t)*18,0,1); v=f*t+.004*f*np.sin(2*np.pi*5.5*t)/5.5*np.clip(t*2-.4,0,1)
    return sum(np.sin(2*np.pi*k*v)/k*np.exp(-k/(1.5+4*e.mean())) for k in range(1,10))*e
def noise(d,k): t=T(d); z=rng.normal(size=len(t)); return np.diff(z,prepend=0)*np.exp(-t*k)
def kick(d=.3): t=T(d); return np.sin(2*np.pi*(50*t+4*(1-np.exp(-t*32))))*np.exp(-t*12)
def seq(total,ev):
    o=np.zeros(int(SR*total)+SR)
    for at,x,g in ev: i=int(at*SR); o[i:i+len(x)]+=g*x[:max(0,len(o)-i)]
    return o[:int(SR*total)]
# sneaky pizzicato tiptoe, 112 bpm swing
b=60/112; line=[45,None,52,None,51,None,50,48, 45,None,52,57,56,None,52,None]; ev=[]
for s in range(0,64):
    at=(s//2)*b+(s%2)*b*.64; m=line[s%16]
    if m: ev+=[(at,pluck(m,.5),.9),(at,pluck(m+12,.3),.35)]
    if s%2==0: ev.append((at,noise(.05,90),.05 if s%4 else .09))
save('sneak',seq(18,[e for e in ev if e[0]<17.4]),.6)
# self-important march, 104 bpm
b=60/104; mel=[(0,57,1),(1,57,.5),(1.5,57,.5),(2,62,1.5),(3.5,60,.5),(4,58,1),(5,57,1),(6,55,1.8)]; ev=[]
for bar in range(0,3):
    for at,m,d in mel:
        for k,g in((0,.5),(-12,.5),(7,.18)): ev.append(((bar*8+at)*b,brass(m+k,d*b*.92),g))
    for q in range(8): ev.append(((bar*8+q)*b,kick(),1.1 if q%2==0 else .5)); ev.append(((bar*8+q)*b+b/2,noise(.09,45),.16)); ev.append(((bar*8+q)*b+b*.75,noise(.07,55),.1))
save('march',seq(13,[e for e in ev if e[0]<12.2]),.7)
# joyful gallop home, major key
b=60/168; ev=[]; mel=[62,66,69,74,73,74,76,78,79,78,76,74,73,76,74,74]
for q in range(24):
    at=q*b; ev+=[(at,kick(.2),1),(at+b*.5,noise(.06,60),.2),(at+b*.75,noise(.06,60),.26)]
    m=mel[q%16]; ev+=[(at,brass(m,b*.85),.55),(at,brass(m-12,b*.85),.45),(at,brass([50,55,57,50][q//4%4],b*.8),.5)]
ev+=[(24*b,brass(m,1.5),g) for m,g in((62,.5),(66,.5),(69,.5),(74,.6),(50,.6))]+[(24*b,kick(.3),1)]
save('gallop',seq(24*b+1.6,ev),.75)
t=T(.7); z=np.cumsum(rng.normal(size=len(t))); z-=np.convolve(z,np.ones(400)/400,'same')
save('scratch',z*np.sin(np.pi*np.clip(t/.35,0,1))*np.abs(np.sin(2*np.pi*7*t)),.7)
t=T(.08); save('click',noise(.08,120)+.6*np.sin(2*np.pi*1900*t)*np.exp(-t*140),.8)
t=T(3); sz=rng.normal(size=len(t)); pops=(rng.random(len(t))<.0009)*rng.uniform(1,6,len(t)); save('sizzle',(np.diff(sz,prepend=0)*.5+np.convolve(pops,np.exp(-np.arange(300)/50),'same')*rng.normal(size=len(t)))*np.clip(t*2,0,1)*np.clip((3-t)*1.2,0,1),.5)
