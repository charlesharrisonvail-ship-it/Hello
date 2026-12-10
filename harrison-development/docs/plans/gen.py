# Conceptual floor plans for the HD film houses -> SVG (1920x1080)
import sys
S=12.0  # px per foot
def plan(ox,oy,title,ext,rooms,glass,doors,extras=()):
    o=[]
    X=lambda x:ox+x*S; Y=lambda y:oy+y*S
    o.append(f'<text x="{X(0)}" y="{oy-34}" class="lvl">{title}</text>')
    for ex in extras:
        (x,y,w,h,kind)=ex[:5]
        if len(ex)>5: o.append(f'<text x="{X(x+w/2)}" y="{Y(y+h/2)+5}" class="dm">{ex[5]}</text>')
        if kind=='pool': o.append(f'<rect x="{X(x)}" y="{Y(y)}" width="{w*S}" height="{h*S}" class="pool d"/>')
        elif kind=='deck': o.append(f'<rect x="{X(x)}" y="{Y(y)}" width="{w*S}" height="{h*S}" class="deck d"/>')
        elif kind=='open': o.append(f'<rect x="{X(x)}" y="{Y(y)}" width="{w*S}" height="{h*S}" class="open d"/>')
        elif kind=='stone': o.append(f'<rect x="{X(x)}" y="{Y(y)}" width="{w*S}" height="{h*S}" class="stone d"/>')
        elif kind=='stair':
            o.append(f'<rect x="{X(x)}" y="{Y(y)}" width="{w*S}" height="{h*S}" class="thin d"/>')
            n=int(w/1)
            for i in range(1,n): o.append(f'<line x1="{X(x+i)}" y1="{Y(y)}" x2="{X(x+i)}" y2="{Y(y+h)}" class="thin d"/>')
        elif kind=='island': o.append(f'<rect x="{X(x)}" y="{Y(y)}" width="{w*S}" height="{h*S}" rx="3" class="thin d"/>')
    for (x,y,w,h,name,dim) in rooms:
        o.append(f'<rect x="{X(x)}" y="{Y(y)}" width="{w*S}" height="{h*S}" class="wall d"/>')
        cx,cy=X(x+w/2),Y(y+h/2)
        if name:
            o.append(f'<text x="{cx}" y="{cy-2}" class="rm">{name}</text>')
            if dim: o.append(f'<text x="{cx}" y="{cy+17}" class="dm">{dim}</text>')
    px=[]
    for (x,y,w,h) in ext: o.append(f'<rect x="{X(x)}" y="{Y(y)}" width="{w*S}" height="{h*S}" class="ext d"/>')
    for (x1,y1,x2,y2) in glass:
        o.append(f'<line x1="{X(x1)}" y1="{Y(y1)}" x2="{X(x2)}" y2="{Y(y2)}" class="gap"/>')
        dx,dy=(0,3) if y1==y2 else (3,0)
        for k in (-1,1): o.append(f'<line x1="{X(x1)+k*dx}" y1="{Y(y1)+k*dy}" x2="{X(x2)+k*dx}" y2="{Y(y2)+k*dy}" class="gl d"/>')
    for (x,y,r,a) in doors:  # hinge at x,y, radius r ft, a: quadrant 0..3
        import math
        R=r*S; hx,hy=X(x),Y(y)
        ang=[(0,1),(1,0),(0,-1),(-1,0)]
        d1=ang[a]; d2=ang[(a+1)%4]
        p1=(hx+d1[0]*R,hy+d1[1]*R); p2=(hx+d2[0]*R,hy+d2[1]*R)
        o.append(f'<line x1="{hx}" y1="{hy}" x2="{p1[0]}" y2="{p1[1]}" class="thin d"/><path d="M{p1[0]},{p1[1]} A{R},{R} 0 0 0 {p2[0]},{p2[1]}" class="thin d"/>')
    return '\n'.join(o)

def svg(name,subtitle,area,left,right):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
<style>
text{{font-family:Inter,Helvetica,Arial,sans-serif;fill:#E8ECEF}}
.ttl{{font-family:"Space Grotesk",Inter,sans-serif;font-size:44px;font-weight:600;letter-spacing:.5px}}
.sub{{font-size:20px;letter-spacing:4px;fill:#9BA6AE}}
.lvl{{font-size:18px;letter-spacing:4px;fill:#C9D0D5;font-weight:600}}
.rm{{font-size:15px;text-anchor:middle;letter-spacing:1.5px;font-weight:600}}
.dm{{font-size:13px;text-anchor:middle;fill:#9BA6AE}}
.ft{{font-size:15px;fill:#9BA6AE;letter-spacing:1px}}
.wall{{fill:none;stroke:#E8ECEF;stroke-width:2.2}}
.ext{{fill:none;stroke:#F4F1EA;stroke-width:7}}
.gap{{stroke:#0E1114;stroke-width:9}}
.gl{{stroke:#9FD3F0;stroke-width:1.6}}
.thin{{fill:none;stroke:#C9D0D5;stroke-width:1.3}}
.pool{{fill:rgba(110,180,220,.18);stroke:#9FD3F0;stroke-width:1.6}}
.deck{{fill:none;stroke:#B9A27E;stroke-width:1.4;stroke-dasharray:7 5}}
.open{{fill:none;stroke:#C9D0D5;stroke-width:1.2;stroke-dasharray:4 4}}
.stone{{fill:#6E6A63;stroke:#E8ECEF;stroke-width:2}}
</style>
<rect width="1920" height="1080" fill="#0E1114"/>
<g id="art">
<text x="96" y="118" class="ttl">{name}</text>
<text x="98" y="156" class="sub">{subtitle}</text>
{left}
{right}
<text x="96" y="1010" class="ft">{area}</text>
<g transform="translate(1660,990)"><line x1="0" y1="0" x2="{10*S}" y2="0" stroke="#C9D0D5" stroke-width="2"/><line x1="0" y1="-6" x2="0" y2="6" stroke="#C9D0D5" stroke-width="2"/><line x1="{10*S}" y1="-6" x2="{10*S}" y2="6" stroke="#C9D0D5" stroke-width="2"/><text x="{10*S/2}" y="26" class="dm">10 ft</text></g>
<g transform="translate(1820,980)"><path d="M0,-34 L9,0 L0,-8 L-9,0 Z" fill="#E8ECEF"/><text x="0" y="22" class="dm">N</text></g>
</g>
</svg>'''

# ---------------- THE MODERN ----------------
mm_rooms=[(0,0,22,26,'GARAGE',"22' × 26'"),(22,0,4,26,'',''),(26,0,10,8,'MUD','') ,(36,0,10,8,'',''),(46,0,10,8,'PANTRY',''),(56,0,10,8,'POWDER',''),
          (26,8,18,20,'LIVING',"18' × 20'"),(44,8,10,20,'DINING',"10' × 20'"),(54,8,12,20,'KITCHEN',"12' × 20'")]
mm_ext=[(0,0,26,26),(26,0,40,28)]
mm_glass=[(28,28,64,28),(66,10,66,26),(26,20,26,27)]
mm_doors=[(30,8,3,3),(58,8,2.6,3)]
mm_x=[(22,4,4,14,'stone'),(37,0.5,8,7,'stair'),(56,21,8,3,'island'),(32,35,30,11,'pool','POOL'),(26,28,40,5,'deck','TERRACE')]
um_rooms=[(22,0,14,8,'BATH',''),(22,8,14,18,'BEDROOM',"14' × 18'"),(36,0,10,8,'',''),(46,0,6,8,'BATH',''),(36,8,16,18,'DEN',"16' × 18'"),
          (52,0,10,8,'CLOSET',''),(62,0,12,8,'BATH',''),(52,8,22,18,'PRIMARY SUITE',"22' × 18'")]
um_ext=[(22,0,52,26)]
um_glass=[(24,26,34,26),(38,26,50,26),(54,26,72,26),(74,10,74,24)]
um_doors=[(26,8,2.8,3),(48,8,2.6,3),(64,8,2.8,3)]
um_x=[(0,0,22,26,'deck','DECK'),(37,0.5,8,7,'stair'),(18,4,4,14,'stone')]

def place(rooms,ext,glass,doors,x,ox,oy,title):
    return plan(ox,oy,title,ext,rooms,glass,doors,x)
L=place(mm_rooms,mm_ext,mm_glass,mm_doors,mm_x,96,330,'MAIN LEVEL')
R=place(um_rooms,um_ext,um_glass,um_doors,um_x,980,330,'UPPER LEVEL')
open(sys.argv[1]+'/modern.svg','w').write(svg('The Modern','CONCEPTUAL FLOOR PLAN · NOT FOR CONSTRUCTION','About 2,470 sq ft heated  ·  2 bedrooms + den  ·  2-car garage  ·  pool terrace',L,R))

# ---------------- THE CHALET ----------------
# main gable 36 wide x 40 deep (front = bottom), garage right
cm_rooms=[(0,0,12,8,'MUD',''),(12,0,8,8,'POWDER',''),(20,0,4,8,'',''),(24,0,12,8,'',''),(0,8,36,14,'KITCHEN · DINING',"36' × 14'"),(0,22,36,18,'GREAT ROOM',"36' × 18' · vaulted"),(36,14,26,26,'GARAGE',"26' × 26'")]
cm_ext=[(0,0,36,40),(36,14,26,26)]
cm_glass=[(3,40,33,40),(36,24,36,38),(0,24,0,30)]
cm_doors=[(14,8,2.6,3),(4,8,3,3)]
cm_x=[(-5,26,5,10,'stone'),(24.5,0.5,11,7,'stair'),(11,17.5,14,3,'island'),(0,40,36,7,'deck','COVERED PORCH')]
cu_rooms=[(0,0,12,8,'BATH',''),(12,0,6,8,'CL',''),(18,0,6,8,'BATH',''),(24,0,12,8,'',''),(0,8,21,16,'PRIMARY SUITE',"21' × 16'"),(21,8,15,16,'BEDROOM',"15' × 16'"),(0,24,36,6,'LOFT',"36' × 6'")]
cu_ext=[(0,0,36,40)]
cu_glass=[(3,40,33,40),(36,10,36,22)]
cu_doors=[(9,8,2.8,3),(22,8,2.6,3)]
cu_x=[(24.5,0.5,11,7,'stair'),(0,30,36,10,'open','OPEN TO GREAT ROOM'),(0,40,36,6,'deck','BALCONY'),(36,14,26,26,'deck','ROOF DECK'),(-5,26,5,10,'stone')]
L=place(cm_rooms,cm_ext,cm_glass,cm_doors,cm_x,170,280,'MAIN LEVEL')
R=place(cu_rooms,cu_ext,cu_glass,cu_doors,cu_x,1060,280,'UPPER LEVEL')
open(sys.argv[1]+'/chalet.svg','w').write(svg('The Chalet','CONCEPTUAL FLOOR PLAN · NOT FOR CONSTRUCTION','About 2,520 sq ft heated  ·  2 bedrooms + loft  ·  2-car garage  ·  front balcony and roof deck',L,R))
