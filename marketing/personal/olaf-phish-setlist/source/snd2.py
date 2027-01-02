import numpy as np,wave
R=44100;D=54.65;n=int(R*D);o=np.zeros(n);rg=np.random.default_rng(4)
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

import subprocess
T1=22;OFF=T1+5-1.55;T3=14.2+OFF;T4=T3+10;END=T4+5
music=o.copy()
def groove(lo,hi,vol,full):
    global o
    keep=o;o=np.zeros(n);anchor=7.4+OFF
    for bar in range(-16,14):
        for st in range(16):
            t=anchor+(bar*16+st)*s16+(.018 if st%2 else 0)
            if t<lo or t>=hi:continue
            m=bar%4
            if st in((0,6,10) if full else (0,10)):add(t,kick(),.85)
            if st in(4,12):add(t,snare(),.5 if full else .3)
            add(t,hat(22 if st==14 and full else 65),.34 if st%4==2 else .2)
            for a,k,l in riff:
                if a==st:add(t,bass(root[m]*k,l*s16*1.6),.5)
            if full and st in(2,5,9,13):add(t,clav(ch[m]),.42)
            if full and st==0:add(t,organ(ch[m],b*3.9),.2)
    o=keep+o*vol
groove(13.25,19.3,.3,True)          # under Olaf's "But set TWO?"
groove(T1,T1+5,.9,True)             # couch tour
groove(T1+5,7.35+OFF,.85,False)     # set 1
groove(7.4+OFF,T3,1,True)           # set 2
groove(T3+.25,T3+7.3,1,True)        # encore
groove(T4,END-1.3,.9,True)          # full board
add(.2,slam(),.5);add(2.6,whoosh(),.5)
add(T1-.2,whoosh(.4),1.1);add(T1+.12,slam(),.5);add(T1+.3,slam(),.9)
for t in(1.25,2.9):add(T1+t-.05,whoosh(.25),.8)
add(T1+4.9,whoosh(),.8)
for i in range(7):add(OFF+1.95+i*.3,scr(),.7)
for t in(4.3,5.05,5.8):add(OFF+t-.38,whoosh(),.9);add(OFF+t,crunch(),1.3);add(OFF+t+.02,slam(),.55);add(OFF+t+.18,crunch(),.6)
add(OFF+6.25,slam(),.8);add(OFF+6.75,whoosh(.4),1)
for t in(7.45,8.4,9.35,10.3,11.45):add(OFF+t,scr(),.8);add(OFF+t,slam(),.35)
for i,t in enumerate((11.8,12.13,12.46)):add(OFF+t,clav([[523],[659],[1046.5]][i],.25),.6)
add(OFF+12.95,slam(),1);add(OFF+13.32,slam(),.5);add(OFF+14,whoosh(.4),1)
for i in range(3):add(T3+.8+i*.55,scr(),.9)
add(T3+5.1,whoosh(.45),1);E=T3+7.35
add(E-.4,whoosh(.4),1.2);add(E,crunch(),1.7);add(E,slam(),.9)
for t in(.2,.42,.64):add(E+t,crunch(),.7)
add(E+.95,slam(),.9);add(E+.95,clav([329.6,415.3,587.3,784],.5),1)
add(T4-.2,whoosh(.35),1);add(T4,slam(),.8);add(T4+.95,slam(),.7)
Z=END-1.3;add(Z,organ([164.8,329.6,415.3,587.3,784],1.28),.5);add(Z,bass(82.41,1.2),.7);add(Z,kick(),.9);add(Z,snare(),.4)
o=np.tanh(o*.8)*.62
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','couch/olaf.mp4','-ac','1','-ar',str(R),'-af','loudnorm=I=-15:TP=-1.5','-f','f32le','-'],capture_output=True).stdout,np.float32)[:int(T1*R)]
v=v.copy();f=int(.15*R);v[-f:]*=np.linspace(1,0,f);o[:len(v)]+=v*.95
o/=max(1,abs(o).max()/.95)
w=wave.open('card/snd2.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((o*32767).astype('<i2').tobytes())
