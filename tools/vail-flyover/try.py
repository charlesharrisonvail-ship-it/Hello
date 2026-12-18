import sys,os
tag=os.path.basename(os.getcwd())
src=open(f'route_{tag}.py').read(); cut=src.index('SEG=') ; cut=src.rfind('\n',0,src.index('\n',0,cut) if False else cut)
exec(src[:src.index('# ROUTE')] if '# ROUTE' in src else src.split('\nTB=')[0].split('\nLB=tuple')[0])
def rep(nm,P):
    P=[(e,n,ground(e,n)) for e,n in P]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(P,P[1:]))
    off=sum(not onrun(p[0],p[1]) for p in P)
    mx=0;lo=P[0][2]
    for p in P: lo=min(lo,p[2]); mx=max(mx,p[2]-lo)
    cnt={}
    for p in P:
        best=None
        for n,v in RGL.items():
            for c in v:
                d=min(math.dist(p[:2],q) for q in c[::2])
                if d<25 and (best is None or d<best[1]): best=(n,d)
        if best: cnt[best[0]]=cnt.get(best[0],0)+1
    print(nm[:90],f'{Ln/1000:.2f}km {P[0][2]:.0f}->{P[-1][2]:.0f} rise {mx:.0f} off {off}/{len(P)}',sorted(cnt.items(),key=lambda x:-x[1])[:7])
    return P
T=lambda n:tuple(L[n][-1]); B=lambda n:tuple(L[n][0])
if sys.argv[1]=='lifts':
    for n,c in sorted(L.items()): a,b=c[0],c[-1]; print(f'{n:22s} ({a[0]:.0f},{a[1]:.0f}) {ground(*a):.0f} -> ({b[0]:.0f},{b[1]:.0f}) {ground(*b):.0f}m {ground(*b)*3.2808:.0f}ft')
elif sys.argv[1]=='runs':
    for n,v in sorted(RGL.items()): c=max(v,key=len); print(n,[(int(c[0][0]),int(c[0][1]),int(ground(*c[0]))),(int(c[-1][0]),int(c[-1][1]),int(ground(*c[-1])))])
else:
    for spec in eval(sys.argv[1]): rep(str(spec),chain(*spec))
