# Berthoud Pass ghost resort: lifts and runs traced from the 1990s trail maps, NAIP cuts and USGS 3DEP terrain.
exec(open('rhead.py').read())
import json, math
def gz(e,n): return ground(e,n)
def lineto(a,b,n=60): return line(a,b,n)
def fall(e,n,stop=3350,st=8,bias=None,maxlen=2500):
    """fall line from (e,n) on 5-px smoothed DEM; bias=(dx,dy) nudges direction; stops at stop elevation or a highway"""
    p=[(e,n)];de,dn=0,0;L=0
    for k in range(800):
        ge=(ground(e+15,n)-ground(e-15,n))/30; gn=(ground(e,n+15)-ground(e,n-15))/30; G=math.hypot(ge,gn) or 1e-6
        ve,vn=-ge/G,-gn/G
        if bias: ve+=bias[0]*0.35; vn+=bias[1]*0.35
        de,dn=0.7*de+0.3*ve,0.7*dn+0.3*vn; M=math.hypot(de,dn) or 1; de/=M; dn/=M
        e+=de*st;n+=dn*st;L+=st;p.append((e,n))
        if ground(e,n)<stop or L>maxlen or (k>8 and onroad(e,n)): break
    for _ in range(4): p=[p[0]]+[((p[k-1][0]+2*p[k][0]+p[k+1][0])/4,(p[k-1][1]+2*p[k][1]+p[k+1][1])/4) for k in range(1,len(p)-1)]+[p[-1]]
    return p
def along(a,b,u): return (a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u)
LODGE=(2245,2045)
EA=(2265,2060)
# east lift: head east up the ridge to the ~12,000 ft top (the area's published 12,015 ft summit)
best=max(((ground(EA[0]+r*math.cos(math.radians(a)),EA[1]+r*math.sin(math.radians(a))),a,r) for a in range(0,20,2) for r in range(700,950,25)))
EB=(EA[0]+best[2]*math.cos(math.radians(best[1])),EA[1]+best[2]*math.sin(math.radians(best[1])))
WA=(2020,2130)
WB=max(((ground(1303+dx,2532+dy),(1303+dx,2532+dy)) for dx in range(-60,61,10) for dy in range(-60,61,10)))[1]
print('east lift',[round(x) for x in EB],round(ground(*EB)*3.28084),'ft  west lift top',WB,round(ground(*WB)*3.28084),'ft', 'base',round(ground(*EA)*3.28084),round(ground(*WA)*3.28084))
# Hell's Half Acre: north-facing runs off the east ridge, named in map order from far (east) to near the lodge
HHA=['The Fingers','The Knuckle','The Choke','North Chute','Sentinel Chute','Hanging Meadow','Hightrail Trees','Highway to Hell','Shop Chutes']
runs=[]
for k,nm in enumerate(HHA):
    if k<4: s=(EB[0]+40+(3-k)*75, EB[1]+30+(3-k)*30)
    else: s=along(EA,EB,0.95-0.075*(k-4)); s=(s[0],s[1]+45)
    runs.append(dict(n=nm,side='east',d='expert' if k<5 else 'advanced',c=fall(*s,bias=(0,0.15))))
EAST=['Powder Line','Bonanza','Stage One']
for k,nm in enumerate(EAST):
    s=along(EA,EB,0.95-0.12*k); s=(s[0],s[1]-60-35*k)
    c=via(s,(LODGE[0]+40+30*k,LODGE[1]-25-20*k))
    runs.append(dict(n=nm,side='east',d='intermediate',c=c))
# west side: fall lines from the quad top and its shoulders
for k,(ox,oy,bx,by) in enumerate([(0,0,0.6,-0.4),(80,-60,0.6,-0.3),(-60,-40,0.4,-0.6),(40,60,0.5,-0.2),(150,-150,0.5,-0.5)]):
    s=(WB[0]+ox,WB[1]+oy); c=fall(*s,stop=3400,bias=(bx,by),maxlen=1300)
    runs.append(dict(n=None,side='west',d='intermediate',c=c))
for r in runs:
    z=[ground(*p) for p in r['c']]; r['top']=round(z[0]*3.28084); r['bot']=round(z[-1]*3.28084); r['len']=round(sum(math.dist(a,b) for a,b in zip(r['c'],r['c'][1:])))
    print(r['side'],r['n'],r['top'],'->',r['bot'],r['len'],'m end',[round(x) for x in r['c'][-1]])
json.dump([dict(n=r['n'],side=r['side'],d=r['d'],c=[[round(e,1),round(n,1)] for e,n in r['c']]) for r in runs],open('ski/ghostruns_bp.json','w'))
LIFTS=[dict(n='Mines Peak lift',c=[list(EA),list(EB)]),dict(n='Frontier quad',c=[list(WA),list(WB)])]
json.dump(LIFTS,open('ski/ghostlifts_bp.json','w'))
# texture: clear the old cuts so they read in the snow
sk=json.load(open('ski_local_osm.json'))
for r in runs: sk['runs'].append({'t':'LineString','c':[[round(e,1),round(n,1)] for e,n in r['c']],'z':[None]*len(r['c']),'n':r['n'],'d':r['d'],'k':'downhill','a':['Berthoud Pass'],'st':'abandoned'})
for l in LIFTS: sk['runs'].append({'t':'LineString','c':l['c'],'z':[None,None],'n':l['n'],'d':None,'k':'downhill','a':['Berthoud Pass'],'st':'abandoned'})
json.dump(sk,open('ski_local.json','w'))
# ---- the tour route
hwh=next(r for r in runs if r['n']=='Highway to Hell')
bus=route(hwh['c'][-1],(2205,2085),climb=2,off=60,m=900,mask=onroad)
west=runs[-5]['c']
home=None
SEG=[dict(step=0,name='Mines Peak lift',kind='lift',pts=lineto(EA,EB)),
     dict(step=1,name='Highway to Hell',kind='ski',pts=hwh['c']),
     dict(step=2,name='Ghost shuttle up U.S. 40',kind='bus',pts=bus),
     dict(step=2,name='Frontier quad',kind='lift',pts=lineto(WA,WB)),
     dict(step=3,name='West Side home',kind='ski',pts=via(WB,(1700,2380),(2050,2105)))]
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    print(s['step'],f"{s['name']:28s} {Ln/1000:.2f} km {round(s['pts'][0][2]*3.28084)}->{round(s['pts'][-1][2]*3.28084)} ft")
print('total',round(tot/1609.34,1),'mi')
json.dump(SEG,open('ski/route_bp.json','w'))
# the run starts along the ridge from the lift top: join them so the marker does not jump
R=json.load(open('ski/route_bp.json'))
if R[1]['pts'][0][:2]!=R[0]['pts'][-1][:2]: R[1]['pts'].insert(0,list(R[0]['pts'][-1]))
json.dump(R,open('ski/route_bp.json','w'))
