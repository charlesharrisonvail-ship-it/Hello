"""Start a new resort reel from the Purgatory scripts.
usage: python3 newreel.py <slug> <tag> <baseE> <baseN> <treeline_m> <built_below_m> <lowsnow_below_m> <workdir>
Set EPSG=26912 for Utah (UTM 12N); default 26913 (UTM 13N, Colorado). The base point (UTM metres) lands at the shared scene point (2093, 2052); the detail box, village patch,
lat/lon filters and file tags are rewritten. Route, steps, labels and texts are still edited by hand."""
import sys, os, re, shutil
from pyproj import Transformer
slug,tag,bE,bN,tl,bu,lo,work=sys.argv[1:9]
if os.path.isdir(os.path.join(work,"dl")) and os.listdir(os.path.join(work,"dl")): sys.exit(f"newreel: {work} already holds downloads from another reel; pick an unused tag/work dir")
EPSG=os.environ.get('EPSG','26913')
X0,Y0=round(float(bE))-2093,round(float(bN))-2052
src=os.path.join(os.path.dirname(os.path.abspath(__file__)),'purgatory')
dst=os.path.join(os.path.dirname(os.path.abspath(__file__)),slug)
os.makedirs(dst,exist_ok=True); os.makedirs(work,exist_ok=True)
T=Transformer.from_crs(int(EPSG),4326,always_xy=True)
def ll(e,n): return T.transform(X0+e,Y0+n)
# lifts/runs filter: the detail box; roads/buildings: the detail box too
a=ll(-3000,-4000); b=ll(9288,8288); c=ll(-3000,8288); d=ll(9288,-4000)
lo0=min(a[0],c[0]); lo1=max(b[0],d[0]); la0=min(a[1],d[1]); la1=max(b[1],c[1])
for f in os.listdir(src):
    if f.endswith(('.md',)): continue
    s=open(os.path.join(src,f)).read()
    s=s.replace('26913',EPSG).replace('UTM 13N','UTM '+('12N' if EPSG=='26912' else '13N'))
    s=s.replace('249494',str(X0)).replace('4166384',str(Y0))
    s=s.replace('_pg','_'+tag).replace('pg.html',tag+'.html').replace('pg.mp4',tag+'.mp4').replace('pg_buildings',tag+'_buildings')
    s=s.replace('scratchpad/pg','scratchpad/'+tag)
    s=s.replace('-107.875<c[0]<-107.80 and 37.60<c[1]<37.655',f'{lo0:.4f}<c[0]<{lo1:.4f} and {la0:.4f}<c[1]<{la1:.4f}')
    s=s.replace('a,b,cc,d=-107.875,37.570,-107.730,37.690',f'a,b,cc,d={lo0:.4f},{la0:.4f},{lo1:.4f},{la1:.4f}')
    s=s.replace('forest[e>3560]=0',f'forest[e>{tl}]=0').replace('(e<2880)',f'(e<{bu})').replace('low=e<3280',f'low=e<{lo}')
    nf=f.replace('_pg','_'+tag).replace('pg.html',tag+'.html')
    open(os.path.join(dst,nf),'w').write(s)
    if nf.endswith(('.py','.sh','.js','.html')): shutil.copy(os.path.join(dst,nf),os.path.join(work,nf))
shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)),'startdata.sh'),os.path.join(work,'startdata.sh'))
for sh in ('getall.sh','startdata.sh','pipeline.sh','enc.sh'):
    if os.path.exists(os.path.join(work,sh)): os.chmod(os.path.join(work,sh),0o755)
os.makedirs(os.path.join(work,'dl'),exist_ok=True); os.makedirs(os.path.join(work,'ski'),exist_ok=True)
print('origin',X0,Y0,'lonlat',round(lo0,4),round(la0,4),round(lo1,4),round(la1,4))
