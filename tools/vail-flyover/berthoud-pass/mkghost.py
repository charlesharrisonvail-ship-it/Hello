# Turn the template bp.html into the Berthoud Pass ghost-resort scene: ski/bp.html
s=open('bp.html').read()
def R(a,b,n=1):
    global s
    c=s.count(a)
    assert c>=1, ('missing',a[:70])
    s=s.replace(a,b) if n==0 else s.replace(a,b,n)
# grey, dead sky
R("background:linear-gradient(to bottom,#1f5fae 0%,#4f8fd0 30%,#a9cdee 55%,#e6f0f9 72%)",
  "background:linear-gradient(to bottom,#23272f 0%,#474d57 28%,#8a9099 52%,#c3c7cc 72%)")
R("#pfill{height:100%;width:0;border-radius:6px;background:#e8352b}","#pfill{height:100%;width:0;border-radius:6px;background:#9dffcf}")
R("background:#fff;border:5px solid #e8352b}","background:#fff;border:5px solid #9dffcf}")
R(".step b{color:#ffc23a}",""".step b{color:#9dffcf}
  .fact{position:absolute;left:110px;right:110px;top:430px;text-align:center;color:#eaf6ff;font:italic 700 36px/1.3 Inter;opacity:0;
    background:rgba(20,24,32,.55);border:2px dashed rgba(190,255,225,.55);border-radius:24px;padding:16px 24px;text-shadow:0 2px 6px rgba(0,0,0,.7)}
  .note{font:500 22px Inter;opacity:.85;margin-top:4px}
  #vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 52%,rgba(8,10,16,.62) 100%)}
  #grain{position:absolute;inset:0;width:1080px;height:1920px;opacity:.09;mix-blend-mode:overlay;pointer-events:none}""")
R('<div id="shade"></div>','<div id="shade"></div><div id="vig"></div><canvas id="grain" width="270" height="480"></canvas>')
R('📍 Durango, Colorado','📍 Berthoud Pass, Colorado')
R('<div><i style="background:#e8352b"></i>Ski route</div><div><i style="background:#ffb21a"></i>Chairlift</div>',
  '<div><i style="background:#9dffcf"></i>Ghost route</div><div><i style="background:#2e3a4a"></i>Ghost lift</div><div><i style="background:#50565f"></i>Dead run</div><div class="note">Lift lines and runs approximate, from old trail maps</div>')
R('<div class="pl">Base</div>','<div class="pl">Lodge</div>'); R('<div class="pr">Base</div>','<div class="pr">Lodge</div>')
R('<div id="steps"></div>','<div id="steps"></div><div id="facts"></div>')
# desaturate the photo ground so it reads grey and dead
R("scene.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:await tex(tx)})));",
  "{const mt=new THREE.MeshBasicMaterial({map:await tex(tx)});mt.onBeforeCompile=DESAT;scene.add(new THREE.Mesh(geo,mt));}")
R("const L=[];","""const L=[];
const DESAT=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\\n{float lum=dot(diffuseColor.rgb,vec3(0.299,0.587,0.114));diffuseColor.rgb=mix(vec3(lum),diffuseColor.rgb,0.28)*vec3(0.90,0.93,0.98);}');};""")
R("const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:PT[k],transparent:true,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4}));",
  "const pm=new THREE.MeshBasicMaterial({map:PT[k],transparent:true,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4});pm.onBeforeCompile=DESAT;const m=new THREE.Mesh(geo,pm);")
R("NEED=new THREE.Color(0.07,0.15,0.10)","NEED=new THREE.Color(0.10,0.13,0.12)")
R("[[0.60,0.45,0.31],[0.43,0.30,0.20],[0.74,0.63,0.49],[0.36,0.25,0.17],[0.56,0.43,0.31]]","[[0.50,0.48,0.46],[0.38,0.36,0.35],[0.62,0.60,0.58],[0.32,0.30,0.29],[0.47,0.45,0.43]]")
# spectral route colours
R("tubes.push({core:tube(sg.pts,12,6,sg.kind==='bus'?0x2b8ae8:0xe8352b,1),glow:tube(sg.pts,12,13,0xffffff,0.35),w:REVEAL[i]});",
  "tubes.push({core:tube(sg.pts,12,6,sg.kind==='bus'?0x9fc3ff:0x9dffcf,1),glow:tube(sg.pts,12,15,0xd8fff0,0.3),w:REVEAL[i]});")
R("const c=sg.kind==='ski'?0xe8352b:sg.kind==='bus'?0x2b8ae8:0xffb21a;","const c=sg.kind==='ski'?0x9dffcf:sg.kind==='bus'?0x9fc3ff:0x2e3a4a;")
R("new THREE.MeshBasicMaterial({color:0xe8352b,transparent:true,opacity:0.55,depthWrite:false})","new THREE.MeshBasicMaterial({color:0x9dffcf,transparent:true,opacity:0.55,depthWrite:false})")
# ghost lifts: translucent grey towers, pale ropes, bedsheet ghosts riding the chairs
R("const steel=new THREE.MeshLambertMaterial({color:0x4d5562}),gold=new THREE.MeshLambertMaterial({color:0xffb21a}),",
  "const GH=(c,o)=>new THREE.MeshLambertMaterial({color:c,emissive:0x40566e,transparent:true,opacity:o,depthWrite:false});const steel=new THREE.MeshLambertMaterial({color:0x59616d}),gold=GH(0xdfe8f2,0.92),")
R("roof=new THREE.MeshLambertMaterial({color:0xf4f7fb}),wall=new THREE.MeshLambertMaterial({color:0x7a5a3e}),rope=new THREE.MeshBasicMaterial({color:0xffb21a});",
  "roof=GH(0xf4f7fb,0.5),wall=GH(0x5a606a,0.7),rope=new THREE.MeshBasicMaterial({color:0x55657a,transparent:true,opacity:0.75});")
R("c.rotation.y=-Math.atan2(uy,ux);grp.add(c);chairs.push({c,side,s0});}",
  "c.scale.setScalar(1.8);if((s0/60|0)%2===0){const rg=riderGhost();rg.scale.setScalar(1.3);rg.position.set(0,-7.4,0);if(side<0)rg.rotation.y=Math.PI;c.add(rg);}c.rotation.y=-Math.atan2(uy,ux);grp.add(c);chairs.push({c,side,s0});}")
R("const dim=(f>565&&f<885)||(f>1085&&f<1895);rope.color.set(dim?0x9aa1ad:0xffb21a);","const dim=false;")
R("for(const side of [-1,1]) for(let s0=0;s0<LEN;s0+=(GON?90:60)){","for(const side of [-1,1]) for(let s0=0;s0<LEN;s0+=(GON?90:60)){if(LEN<100)break;")
R("scene.add(new THREE.HemisphereLight(0xeef4ff,0x8088a0,2.0));","scene.add(new THREE.HemisphereLight(0xe8eef6,0x7a8090,2.2));")
R("new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,1.6,5,false),rope","new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,0.9,5,false),rope")
R("const sun=new THREE.DirectionalLight(0xfff2e0,1.6);","const sun=new THREE.DirectionalLight(0xe6ecf4,1.1);")
R("scene.fog=new THREE.Fog(0xdde9f5,14000,40000);","scene.fog=new THREE.Fog(0xb4bac3,5000,24000);")
# ghost extras go in after the route and lifts exist
R("const LIFTS=ROUTE.map(","const GHOST_HERE=1;\n"+open('ghosts.js').read()+"\nconst LIFTS=ROUTE.map(")
# labels
R("const LB=[['Top of Village Express · 10,469 ft',[694, 721],60,[[520,640]],2],['Top of Hermosa Park Express · 10,548 ft',[24, 993],60,[[1095,1175]],2]];",
 """const LB=[['R.I.P. Berthoud Pass Ski Area · 1937–2001',[2230,1930],12,[[240,330],[1846,1940]],2],
 ['Top of the ghost Mines Peak lift · about 12,000 ft',[3115,2060],40,[[540,628]],2],
 ["Hell's Half Acre",[2850,2380],80,[[660,800]],2],
 ['U.S. 40 · Berthoud Pass road',[2300,2330],30,[[960,1120]],2],
 ['Top of the ghost Frontier quad · about 11,950 ft',[1243,2562],40,[[1380,1470]],2],
 ['Ghost of the 1949 lodge',[2245,2045],30,[[1760,1838]],2]];""")
R("const ST=[[335,565,'<b>①</b> START at Purgatory Village: Purgatory Village Express up to 10,469 feet'],[570,875,'<b>②</b> Ski Nirvana and Peace down the back side to Hermosa Park'],\n [880,1100,'<b>③</b> Hermosa Park Express up to 10,548 feet'],[1105,1835,\"<b>④</b> Ski Silvertip, Sa's Psyche and Demon home to the FINISH\"]];",
 """const ST=[[335,605,'<b>①</b> START at the old lodge site: ride the ghost of the Mines Peak triple to about 12,000 feet'],[612,885,"<b>②</b> Ski Highway to Hell down Hell's Half Acre to U.S. 40"],
 [892,1455,'<b>③</b> Hitch the ghost shuttle up U.S. 40, then ride the ghost Frontier quad'],[1462,1835,'<b>④</b> Ski the West Side home to the FINISH at the old lodge site']];
const FACT=[[380,560,'Opened 1937 with a rope tow, one of the first ski areas in Colorado'],[640,860,'1947: the double chair opened here. Ghosts ride free.'],
 [930,1110,'1987 lift ticket: $15. The ghosts still pay 1987 prices.'],[1130,1300,'653 inches of snow fell here in 1983'],
 [1320,1450,'The real chairs retired out of state: Mines Peak to Ohio, Frontier to Massachusetts'],
 [1500,1660,'First Colorado ski area to allow snowboarding. The ghost boarders remember.'],[1680,1830,'Lodge built 1949, torn down 2005. Lifts quiet since 2001.']];
const fbox=document.getElementById('facts');const fels=FACT.map(([a,b,h])=>{const d=document.createElement('div');d.className='fact';d.textContent='👻 '+h;fbox.appendChild(d);return d;});""")
R("const T=[[14,140,'Purgatory','Front side, back side and home'],[1950,2100,'Purgatory.','Village Express and Hermosa Park, about 5.9 miles',true]];",
  "const T=[[14,140,'Ghost Resort: Berthoud Pass','Lifts quiet since 2001. The ghosts still ski.'],[1950,2100,'Berthoud Pass.','One of Colorado\\'s first ski areas, 1937–2001. About 3.4 miles',true]];")
R("RUNS.push({el,p:[e,nn],o:0,w:(nm.length*17+50)});","el.style.color='#e3ebf3';RUNS.push({el,p:[e,nn],o:0,w:(nm.length*17+50)});")
R("const PINS=[['START &amp; 🏁 FINISH · Purgatory Village','#1fa64a',[2093,2052]]]","const PINS=[['START &amp; 🏁 FINISH · Old lodge site','#3a8f6a',[2235,2050]]]")
R("pm.textContent='Mile '+(h[2]/1609.34).toFixed(1)+' of 5.9';","pm.textContent='Mile '+(h[2]/1609.34).toFixed(1)+' of '+(CUM[CUM.length-1]/1609.34).toFixed(1);")
R("cam.updateMatrixWorld(); renderer.render(scene,cam);","actors(f,p); cam.updateMatrixWorld(); renderer.render(scene,cam);")
R("ST.forEach(([a,b],i)=>{let o=0;if(f>=a&&f<=b)o=Math.min(1,(f-a)/14,(b-f)/14);sels[i].style.opacity=o;});",
  """ST.forEach(([a,b],i)=>{let o=0;if(f>=a&&f<=b)o=Math.min(1,(f-a)/14,(b-f)/14);sels[i].style.opacity=o;});
  FACT.forEach(([a,b],i)=>{let o=0;if(f>=a&&f<=b)o=Math.min(1,(f-a)/14,(b-f)/14);fels[i].style.opacity=o;fels[i].style.transform=`translateY(${(1-o)*16}px)`;});
  {const gc=document.getElementById('grain'),gx=gc.getContext('2d'),im=gx.createImageData(270,480);let rs=(F*7919+13)%2147483647||1;
   for(let i=0;i<im.data.length;i+=4){rs=(rs*16807)%2147483647;const v=rs&255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}gx.putImageData(im,0,0);}""")
R("const PATCH={v:[850,850,3350,3350]};","const PATCH={v:[850,850,3350,3350]};")
R("lels[i].style.opacity=v.z<1?o:0;","lels[i].style.opacity=(v.z<1&&(1-v.y)/2*1920>600)?o:0;")
open('ski/bp.html','w').write(s)
print('ok',len(s))
