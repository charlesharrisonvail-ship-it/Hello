# Turn the template into the Geneva Basin "night the lodge burned" ghost-resort scene: ski/gb.html
s=open('gb.html').read()
def R(a,b,n=1):
    global s
    c=s.count(a)
    assert c>=1, ('missing',a[:70])
    s=s.replace(a,b) if n==0 else s.replace(a,b,n)
# grey, dead sky
R("background:linear-gradient(to bottom,#1f5fae 0%,#4f8fd0 30%,#a9cdee 55%,#e6f0f9 72%)",
  "background:linear-gradient(to bottom,#05050a 0%,#140d18 32%,#341618 58%,#7a3218 76%)")
R("#pfill{height:100%;width:0;border-radius:6px;background:#e8352b}","#pfill{height:100%;width:0;border-radius:6px;background:#ffb070}")
R("background:#fff;border:5px solid #e8352b}","background:#fff;border:5px solid #ffb070}")
R(".step b{color:#ffc23a}",""".step b{color:#ffb070}
  .fact{position:absolute;left:110px;right:110px;top:430px;text-align:center;color:#eaf6ff;font:italic 700 36px/1.3 Inter;opacity:0;
    background:rgba(20,24,32,.55);border:2px dashed rgba(255,180,120,.55);border-radius:24px;padding:16px 24px;text-shadow:0 2px 6px rgba(0,0,0,.7)}
  .note{font:500 22px Inter;opacity:.85;margin-top:4px}
  #vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 52%,rgba(8,10,16,.62) 100%)}
  #grain{position:absolute;inset:0;width:1080px;height:1920px;opacity:.09;mix-blend-mode:overlay;pointer-events:none}""")
R('<div id="shade"></div>','<div id="shade"></div><div id="vig"></div><canvas id="grain" width="270" height="480"></canvas>')
R('📍 Durango, Colorado','📍 Guanella Pass, Colorado')
R('<div><i style="background:#e8352b"></i>Ski route</div><div><i style="background:#ffb21a"></i>Chairlift</div>',
  '<div><i style="background:#ffb070"></i>Ghost route</div><div><i style="background:#2e3a4a"></i>Ghost lift</div><div><i style="background:#8fa6c4"></i>Dead run</div><div class="note">Lift lines and runs approximate: the old cuts have grown in. Ghosts and fire illustrative</div>')
R('<div class="pl">Base</div>','<div class="pl">Old base</div>'); R('<div class="pr">Base</div>','<div class="pr">Old base</div>')
R('<div id="steps"></div>','<div id="steps"></div><div id="facts"></div>')
# desaturate the photo ground so it reads grey and dead
R("scene.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:await tex(tx)})));",
  "{const mt=new THREE.MeshBasicMaterial({map:await tex(tx)});mt.onBeforeCompile=DESAT;scene.add(new THREE.Mesh(geo,mt));}")
R("const L=[];","""const L=[];
const DESAT=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\\n{float lum=dot(diffuseColor.rgb,vec3(0.299,0.587,0.114));diffuseColor.rgb=mix(vec3(lum),diffuseColor.rgb,0.25)*vec3(0.17,0.16,0.23);}');};""")
R("const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:PT[k],transparent:true,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4}));",
  "const pm=new THREE.MeshBasicMaterial({map:PT[k],transparent:true,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4});pm.onBeforeCompile=DESAT;const m=new THREE.Mesh(geo,pm);")
R("NEED=new THREE.Color(0.07,0.15,0.10)","NEED=new THREE.Color(0.05,0.12,0.09)")
R("[[0.60,0.45,0.31],[0.43,0.30,0.20],[0.74,0.63,0.49],[0.36,0.25,0.17],[0.56,0.43,0.31]]","[[0.50,0.48,0.46],[0.38,0.36,0.35],[0.62,0.60,0.58],[0.32,0.30,0.29],[0.47,0.45,0.43]]")
# spectral route colours
R("tubes.push({core:tube(sg.pts,12,6,sg.kind==='bus'?0x2b8ae8:0xe8352b,1),glow:tube(sg.pts,12,13,0xffffff,0.35),w:REVEAL[i]});",
  "tubes.push({core:tube(sg.pts,12,6,sg.kind==='bus'?0x9fc3ff:0xffa060,1),glow:tube(sg.pts,12,15,0xffe0c0,0.3),w:REVEAL[i]});")
R("const c=sg.kind==='ski'?0xe8352b:sg.kind==='bus'?0x2b8ae8:0xffb21a;","const c=sg.kind==='ski'?0xffa060:sg.kind==='bus'?0x9fc3ff:0x2e3a4a;")
R("new THREE.MeshBasicMaterial({color:0xe8352b,transparent:true,opacity:0.55,depthWrite:false})","new THREE.MeshBasicMaterial({color:0xffa060,transparent:true,opacity:0.55,depthWrite:false})")
# ghost lifts: translucent grey towers, pale ropes, bedsheet ghosts riding the chairs
R("const steel=new THREE.MeshLambertMaterial({color:0x4d5562}),gold=new THREE.MeshLambertMaterial({color:0xffb21a}),",
  "const GH=(c,o)=>new THREE.MeshLambertMaterial({color:c,emissive:0x40566e,transparent:true,opacity:o,depthWrite:false});const steel=new THREE.MeshLambertMaterial({color:0x59616d}),gold=GH(0xdfe8f2,0.92),")
R("roof=new THREE.MeshLambertMaterial({color:0xf4f7fb}),wall=new THREE.MeshLambertMaterial({color:0x7a5a3e}),rope=new THREE.MeshBasicMaterial({color:0xffb21a});",
  "roof=GH(0xf4f7fb,0.5),wall=GH(0x5a606a,0.7),rope=new THREE.MeshBasicMaterial({color:0x55657a,transparent:true,opacity:0.75});")
R("c.rotation.y=-Math.atan2(uy,ux);grp.add(c);chairs.push({c,side,s0});}",
  "c.scale.setScalar(1.8);if((s0/60|0)%2===0){const rg=riderGhost();rg.scale.setScalar(1.3);rg.position.set(0,-7.4,0);if(side<0)rg.rotation.y=Math.PI;c.add(rg);}c.rotation.y=-Math.atan2(uy,ux);grp.add(c);chairs.push({c,side,s0});}")
R("const dim=(f>565&&f<885)||(f>1085&&f<1895);rope.color.set(dim?0x9aa1ad:0xffb21a);","const dim=false;")
R("for(const side of [-1,1]) for(let s0=0;s0<LEN;s0+=(GON?90:60)){","for(const side of [-1,1]) for(let s0=0;s0<LEN;s0+=(GON?90:60)){if(LEN<100)break;")
R("if(!/T-Bar/.test(sg.name))","if(!/T-Bar|Platter/.test(sg.name))")
R("scene.add(new THREE.HemisphereLight(0xeef4ff,0x8088a0,2.0));","scene.add(new THREE.HemisphereLight(0x8a92b4,0x140e10,0.6));")
R("new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,1.6,5,false),rope","new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,0.9,5,false),rope")
R("const sun=new THREE.DirectionalLight(0xfff2e0,1.6);","const sun=new THREE.DirectionalLight(0xa8b8ff,0.45);")
R("scene.fog=new THREE.Fog(0xdde9f5,14000,40000);","scene.fog=new THREE.Fog(0x1e1418,3500,18000);")
# ghost extras go in after the route and lifts exist
R("const LIFTS=ROUTE.map((sg,i)=>sg.kind==='lift'?","const GHOST_HERE=1;\n"+open('ghosts_gb.js').read()+"\nconst LIFTS=ROUTE.map((sg,i)=>sg.kind==='lift'&&!sg.dup?")
# labels
R("const LB=[['Top of Village Express · 10,469 ft',[694, 721],60,[[520,640]],2],['Top of Hermosa Park Express · 10,548 ft',[24, 993],60,[[1095,1175]],2]];",
 """const LB=[['R.I.P. Geneva Basin · 1963 to 1984',[2060,1977],12,[[1745,1812]],2],
 ['Phoenix triple, 1985: never got its chairs',[1593,1737],30,[[430,560]],2],
 ['Summit · about 11,750 ft',[1354,1525],30,[[600,660]],2],
 ['Top of Sundance · about 11,640 ft',[1430,1391],30,[[1370,1435]],2]];""")
R("const ST=[[335,565,'<b>①</b> START at Purgatory Village: Purgatory Village Express up to 10,469 feet'],[570,875,'<b>②</b> Ski Nirvana and Peace down the back side to Hermosa Park'],\n [880,1100,'<b>③</b> Hermosa Park Express up to 10,548 feet'],[1105,1835,\"<b>④</b> Ski Silvertip, Sa's Psyche and Demon home to the FINISH\"]];",
 """const ST=[[335,640,'<b>①</b> START at the old base: ride the ghost Duck Creek chair to the summit'],[650,1080,'<b>②</b> Ski the long run down to the Sundance chair'],
 [1090,1400,'<b>③</b> Ride Sundance back up: the 1974 double that replaced a T-bar'],[1410,1835,'<b>④</b> Ski home to the FINISH, where the lodge burned in 1993']];
const FACT=[[380,500,'Geneva Basin opened in 1963 as Indianhead, high on Guanella Pass.'],[515,632,'Summit 11,750 feet. 1,250 feet of vertical. About 300 inches of snow a year.'],
 [690,860,'1965: foreclosure. Roy Romer, later Colorado’s governor, was one of the buyers at auction.'],[880,1060,'Its mascot was a St. Bernard named Heidi.'],
 [1130,1250,'1984: an empty chair fell from the Duck Creek cable. The state tramway board shut it down.'],[1265,1390,'1985: new owners began the Phoenix triple. It never got its drive or its chairs.'],
 [1450,1600,'Creditors stripped it all, from the snowcats to the dining room chairs.'],[1615,1720,'November 1993: two days after voters said no to reopening, the Forest Service burned the lodge.'],
 [1735,1830,'It’s National Forest land today. Hike it, and listen.']];
const fbox=document.getElementById('facts');const fels=FACT.map(([a,b,h])=>{const d=document.createElement('div');d.className='fact';d.textContent='👻 '+h;fbox.appendChild(d);return d;});""")
R("const T=[[14,140,'Purgatory','Front side, back side and home'],[1950,2100,'Purgatory.','Village Express and Hermosa Park, about 5.9 miles',true]];",
  "const T=[[14,140,'Ghost Resort: Geneva Basin','Guanella Pass, 11,750 feet. 1963 to 1984.'],[1950,2100,'Geneva Basin.','Duck Creek, Sundance and the Phoenix that never rose. About 2.5 miles',true]];")
R("RUNS.push({el,p:[e,nn],o:0,w:(nm.length*17+50)});","el.style.color='#e3ebf3';RUNS.push({el,p:[e,nn],o:0,w:(nm.length*17+50)});")
R("const PINS=[['START &amp; 🏁 FINISH · Purgatory Village','#1fa64a',[2093,2052]]]","const PINS=[['START &amp; 🏁 FINISH · Old base','#b8582a',[2080,2010]]]")
R("pm.textContent='Mile '+(h[2]/1609.34).toFixed(1)+' of 5.9';","pm.textContent='Mile '+(h[2]/1609.34).toFixed(1)+' of '+(CUM[CUM.length-1]/1609.34).toFixed(1);")
R("d.style.opacity=(v.z<1&&","d.style.opacity=((f<335||f>1850||(1-v.y)/2*1920>840)&&v.z<1&&")
R("cam.updateMatrixWorld(); renderer.render(scene,cam);","actors(f,p); cam.updateMatrixWorld(); renderer.render(scene,cam);")
R("ST.forEach(([a,b],i)=>{let o=0;if(f>=a&&f<=b)o=Math.min(1,(f-a)/14,(b-f)/14);sels[i].style.opacity=o;});",
  """ST.forEach(([a,b],i)=>{let o=0;if(f>=a&&f<=b)o=Math.min(1,(f-a)/14,(b-f)/14);sels[i].style.opacity=o;});
  FACT.forEach(([a,b],i)=>{let o=0;if(f>=a&&f<=b)o=Math.min(1,(f-a)/14,(b-f)/14);fels[i].style.opacity=o;fels[i].style.transform=`translateY(${(1-o)*16}px)`;});
  {const gc=document.getElementById('grain'),gx=gc.getContext('2d'),im=gx.createImageData(270,480);let rs=(F*7919+13)%2147483647||1;
   for(let i=0;i<im.data.length;i+=4){rs=(rs*16807)%2147483647;const v=rs&255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}gx.putImageData(im,0,0);}""")
R("const PATCH={v:[850,850,3350,3350]};","const PATCH={v:[850,850,3350,3350]};")
R("lels[i].style.opacity=v.z<1?o:0;","lels[i].style.opacity=(v.z<1&&(1-v.y)/2*1920>600)?o:0;")
open('ski/gb.html','w').write(s)
print('ok',len(s))
