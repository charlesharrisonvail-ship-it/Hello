import numpy as np,wave
R=44100;D=19.4;n=int(R*D);o=np.zeros(n);rg=np.random.default_rng(4)
def add(t,s,v=1):
    i=int(t*R)
    if i<0 or i>=n:return
    e=min(n,i+len(s));o[i:e]+=s[:e-i]*v
T=lambda d:np.arange(int(d*R))/R
def lp(x,k):return np.convolve(x,np.ones(k)/k,'same')
def kick():t=T(.3);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*13)
def snare():t=T(.2);return rg.normal(size=len(t))*np.exp(-t*24)*.5+np.sin(2*np.pi*190*t)*np.exp(-t*28)*.6
def hat(d=60):t=T(.07);x=rg.normal(size=len(t));return (x-lp(x,7))*np.exp(-t*d)*.5
def bass(f,d):
    t=T(d);x=sum(np.sin(2*np.pi*f*k*t)/k*np.exp(-t*(2.5+k*2.2)) for k in range(1,7));return x*np.minimum(1,t*300)*np.minimum(1,(d-t)*60)
def clav(fs,d=.16):
    t=T(d);return sum(np.sin(2*np.pi*f*k*t)/k*np.exp(-t*(9+k*3)) for f in fs for k in (1,2,3,4,5))*.25*np.minimum(1,(d-t)*80)
def organ(fs,d):
    t=T(d);v=1+.004*np.sin(2*np.pi*6*t);return sum(np.sin(2*np.pi*f*k*t*1+.25*np.sin(2*np.pi*6*t))*a for f in fs for k,a in((1,1),(2,.6),(3,.35)))*.2*np.minimum(1,t*12)*np.minimum(1,(d-t)*5)
def crunch():
    s=np.zeros(int(.34*R))
    for q in range(16):
        i=int(rg.uniform(0,.2)*R);t=T(.035);x=rg.normal(size=len(t));x=x-lp(x,5);e=x*np.exp(-t*110);s[i:i+len(e)]+=e*rg.uniform(.4,1)
    t=T(.12);s[:len(t)]+=np.sin(2*np.pi*(150*t-400*t*t))*np.exp(-t*30)*1.3;return s
def slam():t=T(.45);return np.sin(2*np.pi*(40*t+6*(1-np.exp(-t*20))))*np.exp(-t*8)+lp(rg.normal(size=len(t)),9)*np.exp(-t*22)
def whoosh(d=.35):t=T(d);return lp(rg.normal(size=len(t)),14)*np.sin(np.pi*t/d)**2*1.6
def scr():t=T(.2);x=rg.normal(size=len(t));return (x-lp(x,4))*(.5+.5*np.sin(2*np.pi*26*t))*np.sin(np.pi*t/.2)*.25
b=60/108;s16=b/4
root={0:82.41,1:110.0,2:98.0,3:110.0}
ch={0:[329.6,392,493.9,587.3],1:[329.6,392,440,554.4],2:[293.7,392,493.9,587.3],3:[329.6,392,440,554.4]}
riff=[(0,1,1.6),(3,1,.8),(6,1.5,.8),(7,1.782,.8),(10,1,1.4),(12,1.189,.9),(14,1.335,.9)]
t0=7.4-b*4*4
for bar in range(-1,9):
    for st in range(16):
        t=t0+(bar*16+st)*s16+(.018 if st%2 else 0)
        if t<1.75 or t>16.85 or 14.0<t<14.28:continue
        full=t>=7.39;m=bar%4
        if st in((0,6,10) if full else (0,10)):add(t,kick(),.85)
        if st in(4,12):add(t,snare(),.5 if full else .3)
        add(t,hat(22 if st==14 and full else 65),.34 if st%4==2 else .2)
        for a,k,l in riff:
            if a==st:add(t,bass(root[m]*k/1,l*s16*1.6),.5)
        if full and st in(2,5,9,13):add(t,clav(ch[m]),.42)
        if full and st==0:add(t,organ(ch[m],b*3.9),.2)
for t in(.1,.35,.62,.9):add(t,crunch(),.55)
for t in(.05,.27):add(t,slam(),.75)
add(1.5,whoosh(),.8)
for i in range(7):add(1.95+i*.3,scr(),.7)
for t in(4.3,5.05,5.8):add(t-.38,whoosh(),.9);add(t,crunch(),1.3);add(t+.02,slam(),.55);add(t+.18,crunch(),.6)
add(6.25,slam(),.8);add(6.75,whoosh(.4),1)
for t in(7.45,8.4,9.35,10.3,11.45):add(t,scr(),.8);add(t,slam(),.35)
for i,t in enumerate((11.8,12.13,12.46)):add(t,clav([[523],[659],[1046.5]][i],.25),.6)
add(12.95,slam(),1);add(13.32,slam(),.5);add(14.0,whoosh(.4),1);add(14.7,scr(),.9);add(15.1,scr(),.9)
add(16.5,whoosh(.4),1.2);add(16.9,crunch(),1.7);add(16.9,slam(),.9)
for t in(17.1,17.32,17.54):add(t,crunch(),.7)
add(17.85,slam(),.9);add(17.85,organ([164.8,329.6,415.3,587.3,784],1.45),.5);add(17.85,snare(),.5);add(17.85,bass(82.41,1.2),.7)
o=np.tanh(o*.85);o/=abs(o).max()/.9
w=wave.open('snd.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((o*32767).astype('<i2').tobytes())
