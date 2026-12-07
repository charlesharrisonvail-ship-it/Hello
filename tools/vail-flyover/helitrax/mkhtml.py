s=open('../sv/ski/sv.html').read()
def R(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a,s.count(a)); s=s.replace(a,b)
R('📍 Silverton, Colorado','📍 Telluride, Colorado')
R('<div class="legend" id="legend"><div><i style="background:#e8352b"></i>Ski route</div><div><i style="background:#ffb21a"></i>Chairlift</div></div>',
  '<div class="legend" id="legend"><div><i style="background:repeating-linear-gradient(90deg,#fff 0 10px,transparent 10px 18px);box-shadow:none;filter:drop-shadow(0 0 3px rgba(0,0,0,.8))"></i>Helicopter flight</div><div><i style="background:#e8352b"></i>Ski line</div><div class="note">Ski lines are illustrative.<br>Guides choose each day\'s runs.</div></div>')
R('.legend i{','.legend .note{font:500 24px/1.3 Inter;margin-top:8px;opacity:.92}\n  .legend i{')
R('<div class="pl">Base</div>','<div class="pl">Village</div>'); R('<div class="pr">Base</div>','<div class="pr">Village</div>')
R('const D=[-3000,-4000,9288,8288], MAIN=[-16000,-18000,24000,22000];','const D=[-3500,-4500,8788,7788], MAIN=[-18000,-20000,22000,20000];')
R("const PATCH={v:[850,850,3350,3350]};","const PATCH={t:[1850,1550,4350,3050],m:[-1650,1650,850,3350]};")
R("'vtrees_sv.json','ftrees_sv.json'","'vtrees_tel.json','ftrees_tel.json'")
R("const fx=(e+3000)/10,fy=(8288-n)/10","const fx=(e+3500)/10,fy=(7788-n)/10")
R("polygonOffsetFactor:0,polygonOffsetUnits:-4","polygonOffsetFactor:-2,polygonOffsetUnits:-2")
R("fetch('sv_buildings.json')","fetch('tel_buildings.json')")
R("fetch('route_sv.json')","fetch('route_hx.json')"); R("fetch('reveal_sv.json')","fetch('reveal_hx.json')"); R("fetch('path_sv.json')","fetch('path_hx.json')")
# ski lines hug the snow so the riders' tracks read beside them; heli flights are dotted
R("ROUTE.forEach((sg,i)=>{if(sg.kind==='lift')return;tubes.push({core:tube(sg.pts,12,6,sg.kind==='bus'?0x2b8ae8:0xe8352b,1),glow:tube(sg.pts,12,13,0xffffff,0.35),w:REVEAL[i]});});",
"""ROUTE.forEach((sg,i)=>{if(sg.kind!=='ski')return;tubes.push({core:tube(sg.pts,3,3.2,0xe8352b,1),glow:tube(sg.pts,3,7,0xffffff,0.3),w:REVEAL[i]});});
const H3=p=>new THREE.Vector3(p[0],p[2],-p[1]);
function resample(pts,st){const out=[pts[0]];let carry=0;for(let k=1;k<pts.length;k++){const a=pts[k-1],b=pts[k],L=Math.hypot(b[0]-a[0],b[1]-a[1],(b[2]||0)-(a[2]||0));let s=st-carry;
  while(s<=L){const q=s/L;out.push(a.map((v,j)=>v+(b[j]-v)*q));s+=st;}carry=L-(s-st);}out.push(pts[pts.length-1]);return out;}
const DOTS=[];const dotG=new THREE.SphereGeometry(1,10,8);
ROUTE.forEach((sg,i)=>{if(sg.kind!=='heli')return;const P=resample(sg.pts,34);
  const m=new THREE.InstancedMesh(dotG,new THREE.MeshBasicMaterial({color:0xffffff}),P.length),M4=new THREE.Matrix4();
  P.forEach((p,k)=>{M4.makeScale(4.2,4.2,4.2).setPosition(H3(p));m.setMatrixAt(k,M4);});m.count=0;scene.add(m);
  const sh=new THREE.InstancedMesh(dotG,new THREE.MeshBasicMaterial({color:0x0b1a30,transparent:true,opacity:0.45,depthWrite:false}),P.length);
  P.forEach((p,k)=>{M4.makeScale(7,7,7).setPosition(H3(p));sh.setMatrixAt(k,M4);});sh.count=0;scene.add(sh);
  DOTS.push({m,sh,n:P.length,w:REVEAL[i]});});""")
R("""const OVM=[];ROUTE.forEach(sg=>{const c=sg.kind==='ski'?0xe8352b:sg.kind==='bus'?0x2b8ae8:0xffb21a;
  const curve=new THREE.CatmullRomCurve3(sg.pts.map(([e,n])=>v3(e,n,elev(e,n)+40)));
  const m=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(40,sg.pts.length*3),30,8,false),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:1}));scene.add(m);OVM.push(m);});""",
"""const OVM=[];ROUTE.forEach(sg=>{
  if(sg.kind==='heli'){const P=resample(sg.pts,150),M4=new THREE.Matrix4();const m=new THREE.InstancedMesh(dotG,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:1}),P.length);
    P.forEach((p,k)=>{M4.makeScale(26,26,26).setPosition(H3(p).add(new THREE.Vector3(0,30,0)));m.setMatrixAt(k,M4);});scene.add(m);OVM.push(m);return;}
  const curve=new THREE.CatmullRomCurve3(sg.pts.map(([e,n])=>v3(e,n,elev(e,n)+24)));
  const m=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(40,sg.pts.length*3),22,8,false),new THREE.MeshBasicMaterial({color:0xe8352b,transparent:true,opacity:1}));scene.add(m);OVM.push(m);});""")
R("function reveal(f){tubes.forEach(","function reveal(f){DOTS.forEach(({m,sh,n,w:[a,b]})=>{let u=Math.min(1,Math.max(0,(f-a)/(b-a)));u=u*u*(3-2*u);m.count=sh.count=Math.floor(u*n);});tubes.forEach(")
R("const LIFTS=ROUTE.map((sg,i)=>sg.kind==='lift'?chairlift(sg,REVEAL[i]):null).filter(Boolean);",open('heli_riders.js').read())
R("""const LB=[["Top of the chairlift · 12,070 ft", [3130, 1215], 60, [[520, 640]], 2]];""",
  """const LB=[['Telluride',[2700,2450],60,[[120,300]],1],['Mountain Village',[-300,2650],60,[[170,330]],1],
 ['Drop one · Mount Emma · 13,581 ft',[4922,6713],40,[[500,640]],2],['Drop two · Wasatch Mountain · 13,551 ft',[4158,-2703],40,[[1040,1180]],2]];""")
R("""const ST=[[335, 565, "<b>①</b> START at Silverton's base: the chairlift up to 12,070 feet"], [570, 875, "<b>②</b> Ski Tiger #3 and the trail to base"], [880, 1100, "<b>③</b> The chairlift again, back up to 12,070 feet"], [1105, 1835, "<b>④</b> Ski Dolores home to the FINISH"]];""",
  """const ST=[[335,565,"<b>①</b> START in Mountain Village, home base of Telluride Helitrax: lift off for the high peaks"],[570,895,"<b>②</b> Drop near the top of Mount Emma and ski about 2,400 vertical feet behind your guide"],[900,1125,"<b>③</b> Pickup at the bottom, then fly south to Wasatch Mountain"],[1130,1585,"<b>④</b> Drop two: about 2,400 more vertical feet of fresh tracks"],[1590,1835,"<b>⑤</b> Fly home to Mountain Village, the FINISH"]];""")
R("""const T=[[14, 140, "Silverton Mountain", "One chair into the San Juans"], [1950, 2100, "Silverton Mountain.", "Two laps to 12,070 feet, about 3.9 miles", true]];""",
  """const T=[[14,140,"Heli-Skiing Telluride","Fly to the high San Juans"],[1950,2100,"Heli-Skiing Telluride.","Two drops, about 4,800 vertical feet",true]];""")
R("['START &amp; 🏁 FINISH · Silverton Mountain Base','#1fa64a',[2093,2052]]","['START &amp; 🏁 FINISH · Mountain Village','#1fa64a',[-1100,2240]]")
R("d.style.opacity=((f<560||f>1650)&&v.z<1","d.style.opacity=((f<470||f>1760)&&v.z<1")
R("reveal(f); LIFTS.forEach(l=>l(f));","reveal(f); actors(f,p);")
R("const h=headAt(f),act=f>=345&&f<=1835;HM.visible=act;","const h=headAt(f),act=false;HM.visible=act;")
R("'Mile '+(h[2]/1609.34).toFixed(1)+' of 3.9'","'Mile '+(h[2]/1609.34).toFixed(1)+' of 18.0'")
open('ski/hx.html','w').write(s)
