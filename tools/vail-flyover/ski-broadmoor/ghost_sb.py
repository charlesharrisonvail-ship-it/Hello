# Ski Broadmoor ghost resort: the two chutes traced from USDA NAIP (still visible on Cheyenne Mountain), USGS 3DEP terrain.
exec(open('rhead.py').read())
import json, math
T=(1632,1685); B0=(2336,2246)          # top of the chutes (7,066 ft) and the old base, now houses (6,573 ft)
d=math.dist(T,B0); ux,uy=(B0[0]-T[0])/d,(B0[1]-T[1])/d; px,py=-uy,ux
def P(s,o): return (T[0]+ux*s+px*o,T[1]+uy*s+py*o)
def run(o0,o1,s0=0,s1=None,wig=0,ph=0):
    s1=s1 or d; out=[]
    for k in range(61):
        u=k/60; s=s0+(s1-s0)*u; o=o0+(o1-o0)*u+wig*math.sin(u*math.pi*3+ph)*math.sin(u*math.pi)
        out.append(P(s,o))
    return out
LIFT=[P(0,-32),P(d,-32)]
runs=[dict(n='Main',d='intermediate',c=run(0,0,wig=6)),
      dict(n='North',d='intermediate',c=run(40,8,0,d,wig=8,ph=1)),
      dict(n='Ski School',d='easy',c=run(-5,-12,620,d,wig=4))]
for r in runs:
    z=[ground(*p) for p in r['c']]; print(r['n'],round(z[0]*3.28084),'->',round(z[-1]*3.28084),'ft',round(sum(math.dist(a,b) for a,b in zip(r['c'],r['c'][1:]))),'m')
json.dump([dict(n=r['n'],side='main',d=r['d'],c=[[round(e,1),round(n,1)] for e,n in r['c']]) for r in runs],open('ski/ghostruns_sb.json','w'))
json.dump([dict(n='Riblet double',c=[list(map(round,LIFT[0])),list(map(round,LIFT[1]))])],open('ski/ghostlifts_sb.json','w'))
sk=json.load(open('ski_local_osm.json'))
for r in runs: sk['runs'].append({'t':'LineString','c':[[round(e,1),round(n,1)] for e,n in r['c']],'z':[None]*len(r['c']),'n':r['n'],'d':r['d'],'k':'downhill','a':['Ski Broadmoor'],'st':'abandoned'})
json.dump(sk,open('ski_local.json','w'))
HOTEL=(1818,4852)
def arc(a,b,n=80):
    return [(a[0]+(b[0]-a[0])*k/n+60*math.sin(math.pi*k/n),a[1]+(b[1]-a[1])*k/n) for k in range(n+1)]
up=[LIFT[1],LIFT[0]]
SEG=[dict(step=0,name='Riblet double',kind='lift',pts=line(up[0],up[1])),
     dict(step=1,name='Main',kind='ski',pts=[LIFT[0]]+runs[0]['c']+[B0]),
     dict(step=2,name='Riblet double',kind='lift',dup=True,pts=line(up[0],up[1])),
     dict(step=3,name='North',kind='ski',pts=[LIFT[0]]+runs[1]['c']+[B0]),
     dict(step=4,name='Float down to The Broadmoor',kind='bus',pts=arc(B0,HOTEL))]
# lift runs base -> top
for s in SEG:
    if s['kind']=='lift': s['pts']=line(LIFT[1],LIFT[0])
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    print(s['step'],f"{s['name']:28s} {Ln/1000:.2f} km {round(s['pts'][0][2]*3.28084)}->{round(s['pts'][-1][2]*3.28084)} ft")
print('total',round(tot/1609.34,1),'mi')
json.dump(SEG,open('ski/route_sb.json','w'))
