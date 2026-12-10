import math,random
random.seed(4)
W,H=2400,1500
P=[]
def a(s):P.append(s)
def blob(cx,cy,rx,ry,rot=0,n=14,j=.12,seed=0):
    r=random.Random(seed);pts=[]
    for i in range(n):
        t=2*math.pi*i/n;k=1+r.uniform(-j,j);x=rx*k*math.cos(t);y=ry*k*math.sin(t)
        c,s=math.cos(rot),math.sin(rot);pts.append((cx+x*c-y*s,cy+x*s+y*c))
    d="M%.0f,%.0f "%pts[0]
    for i in range(n):
        p0=pts[i];p1=pts[(i+1)%n];m=((p0[0]+p1[0])/2,(p0[1]+p1[1])/2)
        d+="Q%.0f,%.0f %.0f,%.0f "%(p0[0],p0[1],m[0],m[1])
    return d+"Z"
G={'estate':'#5E6B4E','low':'#748259','med':'#8C9866','town':'#A7AD74','hotel':'#B98E62','village':'#C9A46E','club':'#6F8E8C','golf':'#4F6B45','open':'#3A4636','work':'#9AA07A'}
a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs><pattern id="hat" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="10" stroke="#EEF1F3" stroke-opacity=".08" stroke-width="3"/></pattern><radialGradient id="vg" cx=".45" cy=".5" r=".75"><stop offset="0" stop-color="#1F262B"/><stop offset="1" stop-color="#11151A"/></radialGradient></defs>')
a(f'<rect width="{W}" height="{H}" fill="#0E1114"/>')
# map frame
X0,Y0,X1,Y1=60,150,1640,1440
a(f'<rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="url(#vg)" stroke="#2A323A"/>')
a(f'<clipPath id="c"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}"/></clipPath><g clip-path="url(#c)">')
# contours (mountain to the north-east)
for i in range(26):
    r=180+i*70
    a(f'<ellipse cx="1660" cy="40" rx="{r*1.25:.0f}" ry="{r*.8:.0f}" fill="none" stroke="#EEF1F3" stroke-opacity="{.05 if i%5 else .11}"/>')
for i in range(14):
    r=120+i*60
    a(f'<ellipse cx="0" cy="1500" rx="{r*1.4:.0f}" ry="{r:.0f}" fill="none" stroke="#EEF1F3" stroke-opacity="{.045 if i%5 else .09}"/>')
# forest stipple on slopes
r=random.Random(2)
for _ in range(2600):
    x=r.uniform(X0,X1);y=r.uniform(Y0,Y1)
    dn=math.hypot((x-1660)/1.25,(y-40)/.8);ds=math.hypot((x-0)/1.4,y-1500)
    if dn<560 or ds<520 or (dn<900 and r.random()<.5):
        a(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r.uniform(3,6.5):.1f}" fill="#2C3A2E" opacity=".9"/>')
# ski runs + gondola
for d in ["M1300,520 C1360,380 1420,300 1520,170","M1330,540 C1430,450 1520,360 1630,250","M1270,500 C1270,380 1310,260 1360,150"]:
    a(f'<path d="{d}" stroke="#D9DEE2" stroke-opacity=".22" stroke-width="34" fill="none" stroke-linecap="round"/>')
a('<path d="M1235,560 L1560,175" stroke="#EEF1F3" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>')
a('<circle cx="1560" cy="175" r="9" fill="#EEF1F3"/>')
# creek
creek="M60,1240 C300,1180 420,1060 560,1010 S820,930 930,820 S1120,640 1235,560"
a(f'<path d="{creek}" stroke="#5F7F8C" stroke-width="9" fill="none" opacity=".9"/>')
# golf along creek
for (cx,cy,rx,ry,rot,s) in [(330,1150,170,38,-.25,1),(560,1060,150,36,-.35,2),(760,960,160,36,-.5,3),(960,800,150,36,-.75,4),(1110,680,120,32,-.8,5),(470,1250,140,30,-.15,6)]:
    a(f'<path d="{blob(cx,cy,rx,ry,rot,12,.1,s)}" fill="{G["golf"]}" stroke="#7E9A6E" stroke-opacity=".5"/>')
# parcels: (key,cx,cy,rx,ry,rot,label,detail)
parcels=[('estate',300,520,230,150,.2,'A','Estate homesites'),('estate',640,330,190,120,-.1,'B','Estate homesites'),
 ('low',260,880,170,110,.1,'C','Mountain homes'),('low',640,700,190,110,-.25,'D','Mountain homes'),
 ('med',930,540,150,90,-.5,'E','Cabins and duplexes'),('town',1080,1040,170,90,-.4,'F','Townhomes'),
 ('work',1320,1220,170,90,-.2,'G','Attainable housing'),('low',820,1220,190,95,-.15,'H','Mountain homes')]
for k,cx,cy,rx,ry,rot,L,dsc in parcels:
    a(f'<path d="{blob(cx,cy,rx,ry,rot,16,.13,ord(L))}" fill="{G[k]}" fill-opacity=".85" stroke="#EEF1F3" stroke-opacity=".35" stroke-width="1.5"/>')
    a(f'<path d="{blob(cx,cy,rx,ry,rot,16,.13,ord(L))}" fill="url(#hat)"/>')
# hotel + village + club
a(f'<path d="{blob(1180,640,95,70,-.6,12,.08,9)}" fill="{G["hotel"]}" stroke="#EEF1F3" stroke-opacity=".5"/>')
a(f'<path d="{blob(1300,820,150,85,-.6,12,.08,11)}" fill="{G["village"]}" stroke="#EEF1F3" stroke-opacity=".5"/>')
a(f'<path d="{blob(500,1000,55,40,0,10,.05,13)}" fill="{G["club"]}" stroke="#EEF1F3" stroke-opacity=".5"/>')
# village main street blocks
for i in range(6):
    t=i/5;x=1205+t*190;y=880-t*125
    a(f'<rect x="{x-20:.0f}" y="{y-14:.0f}" width="40" height="22" fill="#EEF1F3" fill-opacity=".55" transform="rotate(-33 {x:.0f} {y:.0f})"/>')
a('<rect x="1150" y="600" width="70" height="34" fill="#EEF1F3" fill-opacity=".6" transform="rotate(-36 1185 617)"/>')
# roads: collector loop with roundabouts
road="M60,700 C220,690 330,720 460,760 S700,820 820,760 S1000,640 1090,700 S1220,900 1180,1000 S1000,1150 900,1110 S650,980 560,900 S470,780 460,760"
a(f'<path d="{road}" stroke="#0E1114" stroke-width="16" fill="none" stroke-linecap="round"/><path d="{road}" stroke="#D3D7DA" stroke-width="10" fill="none" stroke-linecap="round"/>')
spur="M1090,700 C1150,720 1200,740 1240,770 M820,760 C760,600 700,470 650,420 M460,760 C380,640 320,600 300,560 M1180,1000 C1260,1100 1300,1160 1320,1200 M900,1110 C880,1170 850,1200 830,1220 M60,1340 C400,1330 700,1300 900,1110"
a(f'<path d="{spur}" stroke="#0E1114" stroke-width="11" fill="none" stroke-linecap="round"/><path d="{spur}" stroke="#D3D7DA" stroke-width="6" fill="none" stroke-linecap="round"/>')
for (x,y) in [(460,760),(820,760),(1090,700),(1180,1000),(900,1110)]:
    a(f'<circle cx="{x}" cy="{y}" r="17" fill="#D3D7DA" stroke="#0E1114" stroke-width="3"/><circle cx="{x}" cy="{y}" r="7" fill="#5E6B4E"/>')
# trail
a('<path d="M120,600 C300,640 420,980 620,1100 S980,1000 1100,1150 S1400,1060 1520,980 M700,600 C820,640 1000,620 1120,600" stroke="#DFC79A" stroke-width="3" stroke-dasharray="10 8" fill="none" opacity=".85"/>')
a('</g>')
# labels
def lab(x,y,t,sz=22,w=500,o=1,anchor="middle"):
    a(f'<text x="{x}" y="{y}" fill="#EEF1F3" fill-opacity="{o}" font-family="Space Grotesk,Inter,sans-serif" font-size="{sz}" font-weight="{w}" text-anchor="{anchor}" letter-spacing="-.2">{t}</text>')
for k,cx,cy,rx,ry,rot,L,dsc in parcels:
    lab(cx,cy-4,L,34,400);lab(cx,cy+24,dsc,16,400,.85)
lab(1290,640,'Resort hotel',17,500,1,'start');lab(1500,930,'Base village',19);lab(1500,952,'retail, dining, residences above',14,400,.7)
lab(500,1062,'Clubhouse',15);lab(1590,200,'Summit',15,400,.7,'end');lab(1440,330,'Gondola',15,400,.75)
lab(330,1100,'Silver Larch Creek',15,400,.7)
# title block
a('<rect x="1680" y="150" width="660" height="1290" fill="#14181C" stroke="#2A323A"/>')
lab(60,80,'SILVER LARCH',54,300,1,'start');lab(60,122,'Mountain village and residential master plan  ·  Conceptual',22,300,.75,'start')
lab(2340,80,'HARRISON DEVELOPMENT',22,400,.9,'end');lab(2340,112,'Illustrative concept, not a real project',16,300,.6,'end')
y=215;lab(1720,y,'LAND USE',18,500,.7,'start');y+=26
rows=[('estate','Estate homesites','A, B','118 ac','42 homes'),('low','Mountain homes','C, D, H','164 ac','196 homes'),
 ('med','Cabins and duplexes','E','38 ac','84 homes'),('town','Townhomes','F','26 ac','96 homes'),('work','Attainable housing','G','22 ac','110 homes'),
 ('hotel','Resort hotel','','9 ac','140 keys'),('village','Base village','','16 ac','60,000 sf retail'),('club','Clubhouse and fitness','','4 ac',''),
 ('golf','Golf and creek corridor','','132 ac','9 holes'),('open','Forest and open space','','201 ac','')]
for k,n,p,ac,u in rows:
    y+=40;a(f'<rect x="1720" y="{y-20}" width="30" height="22" fill="{G[k]}" stroke="#EEF1F3" stroke-opacity=".3"/>')
    lab(1766,y-3,n,18,400,1,'start');lab(1766,y+16,p and ("Parcel "+p) or "",13,300,.55,'start');lab(2140,y-3,ac,17,300,.8,'end');lab(2310,y-3,u,17,300,.8,'end')
y+=44;a(f'<line x1="1720" y1="{y}" x2="2310" y2="{y}" stroke="#2A323A"/>');y+=34
lab(1720,y,'Total',19,500,1,'start');lab(2140,y,'730 ac',18,400,1,'end');lab(2310,y,'528 homes',18,400,1,'end')
y+=70;lab(1720,y,'LEGEND',18,500,.7,'start')
for (sw,t) in [('road','Collector road and roundabouts'),('trail','Soft-surface trail loop'),('creek','Silver Larch Creek'),('gond','Gondola to the summit'),('run','Ski runs')]:
    y+=40
    if sw=='road':a(f'<line x1="1722" y1="{y-6}" x2="1752" y2="{y-6}" stroke="#D3D7DA" stroke-width="8"/>')
    if sw=='trail':a(f'<line x1="1722" y1="{y-6}" x2="1752" y2="{y-6}" stroke="#DFC79A" stroke-width="3" stroke-dasharray="7 5"/>')
    if sw=='creek':a(f'<line x1="1722" y1="{y-6}" x2="1752" y2="{y-6}" stroke="#5F7F8C" stroke-width="7"/>')
    if sw=='gond':a(f'<line x1="1722" y1="{y-6}" x2="1752" y2="{y-6}" stroke="#EEF1F3" stroke-width="3" stroke-dasharray="2 6"/>')
    if sw=='run':a(f'<line x1="1722" y1="{y-6}" x2="1752" y2="{y-6}" stroke="#D9DEE2" stroke-opacity=".3" stroke-width="14"/>')
    lab(1770,y,t,17,400,.9,'start')
y+=80
for t in ['Every home within a five-minute walk of a trail.','Cars stay on the loop; the village is on foot.','Golf and creek corridor doubles as open space.']:
    lab(1720,y,t,16,300,.75,'start');y+=28
# north arrow + scale
a('<g transform="translate(1580,1370)"><path d="M0,-34 L12,6 L0,-2 L-12,6 Z" fill="#EEF1F3"/></g>');lab(1580,1400,'N',14,500,.8)
a('<rect x="100" y="1395" width="120" height="6" fill="#EEF1F3"/><rect x="220" y="1395" width="120" height="6" fill="none" stroke="#EEF1F3"/>');lab(100,1385,'0',13,300,.7,'start');lab(340,1385,"2,000 ft",13,300,.7,'end')
a('</svg>')
open('plan.svg','w').write("\n".join(P))
