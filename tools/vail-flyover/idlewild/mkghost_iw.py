# Turn the template into the Ski Idlewild "papers in the wind" ghost-resort scene: ski/iw.html
s=open('iw.html').read()
def R(a,b,n=1):
    global s
    c=s.count(a)
    assert c>=1, ('missing',a[:70])
    s=s.replace(a,b) if n==0 else s.replace(a,b,n)
# grey, dead sky
R("background:linear-gradient(to bottom,#1f5fae 0%,#4f8fd0 30%,#a9cdee 55%,#e6f0f9 72%)",
  "background:linear-gradient(to bottom,#0a0f28 0%,#18234a 34%,#3c4a78 60%,#9096b4 78%)")
R("#pfill{height:100%;width:0;border-radius:6px;background:#e8352b}","#pfill{height:100%;width:0;border-radius:6px;background:#9fd0ff}")
R("background:#fff;border:5px solid #e8352b}","background:#fff;border:5px solid #9fd0ff}")
R(".step b{color:#ffc23a}",""".step b{color:#9fd0ff}
  .fact{position:absolute;left:110px;right:110px;top:430px;text-align:center;color:#eaf6ff;font:italic 700 36px/1.3 Inter;opacity:0;
    background:rgba(20,24,32,.55);border:2px dashed rgba(159,208,255,.55);border-radius:24px;padding:16px 24px;text-shadow:0 2px 6px rgba(0,0,0,.7)}
  .note{font:500 22px Inter;opacity:.85;margin-top:4px}
  #vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 52%,rgba(8,10,16,.62) 100%)}
  #grain{position:absolute;inset:0;width:1080px;height:1920px;opacity:.09;mix-blend-mode:overlay;pointer-events:none}""")
R('<div id="shade"></div>','<div id="shade"></div><div id="vig"></div><canvas id="grain" width="270" height="480"></canvas>')
R('📍 Durango, Colorado','📍 Winter Park, Colorado')
R('<div><i style="background:#e8352b"></i>Ski route</div><div><i style="background:#ffb21a"></i>Chairlift</div>',
  '<div><i style="background:#9fd0ff"></i>Ghost route</div><div><i style="background:#2e3a4a"></i>Ghost lift</div><div><i style="background:#8fa6c4"></i>Dead run</div><div class="note">Lift lines and runs approximate: woods and new homes cover them now. Ghosts and papers illustrative</div>')
R('<div class="pl">Base</div>','<div class="pl">Old base</div>'); R('<div class="pr">Base</div>','<div class="pr">Old base</div>')
R('<div id="steps"></div>','<div id="steps"></div><div id="facts"></div>')
# desaturate the photo ground so it reads grey and dead
R("scene.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:await tex(tx)})));",
  "{const mt=new THREE.MeshBasicMaterial({map:await tex(tx)});mt.onBeforeCompile=DESAT;scene.add(new THREE.Mesh(geo,mt));}")
R("const L=[];","""const L=[];
const DESAT=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\\n{float lum=dot(diffuseColor.rgb,vec3(0.299,0.587,0.114));diffuseColor.rgb=mix(vec3(lum),diffuseColor.rgb,0.25)*vec3(0.33,0.35,0.46);}');};""")
R("const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:PT[k],transparent:true,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4}));",
  "const pm=new THREE.MeshBasicMaterial({map:PT[k],transparent:true,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4});pm.onBeforeCompile=DESAT;const m=new THREE.Mesh(geo,pm);")
R("NEED=new THREE.Color(0.07,0.15,0.10)","NEED=new THREE.Color(0.05,0.12,0.09)")
R("[[0.60,0.45,0.31],[0.43,0.30,0.20],[0.74,0.63,0.49],[0.36,0.25,0.17],[0.56,0.43,0.31]]","[[0.50,0.48,0.46],[0.38,0.36,0.35],[0.62,0.60,0.58],[0.32,0.30,0.29],[0.47,0.45,0.43]]")
# spectral route colours
R("tubes.push({core:tube(sg.pts,12,6,sg.kind==='bus'?0x2b8ae8:0xe8352b,1),glow:tube(sg.pts,12,13,0xffffff,0.35),w:REVEAL[i]});",
  "tubes.push({core:tube(sg.pts,12,6,sg.kind==='bus'?0xffe08a:0x9fd0ff,1),glow:tube(sg.pts,12,15,0xd8ffe8,0.3),w:REVEAL[i]});")
R("const c=sg.kind==='ski'?0xe8352b:sg.kind==='bus'?0x2b8ae8:0xffb21a;","const c=sg.kind==='ski'?0x9fd0ff:sg.kind==='bus'?0xffe08a:0x2e3a4a;")
R("new THREE.MeshBasicMaterial({color:0xe8352b,transparent:true,opacity:0.55,depthWrite:false})","new THREE.MeshBasicMaterial({color:0x9fd0ff,transparent:true,opacity:0.55,depthWrite:false})")
# ghost lifts: translucent grey towers, pale ropes, bedsheet ghosts riding the chairs
R("const steel=new THREE.MeshLambertMaterial({color:0x4d5562}),gold=new THREE.MeshLambertMaterial({color:0xffb21a}),",
  "const GH=(c,o)=>new THREE.MeshLambertMaterial({color:c,emissive:0x40566e,transparent:true,opacity:o,depthWrite:false});const steel=new THREE.MeshLambertMaterial({color:0x59616d}),gold=GH(0x3f78d8,0.92),")
R("roof=new THREE.MeshLambertMaterial({color:0xf4f7fb}),wall=new THREE.MeshLambertMaterial({color:0x7a5a3e}),rope=new THREE.MeshBasicMaterial({color:0xffb21a});",
  "roof=GH(0xf4f7fb,0.5),wall=GH(0x5a606a,0.7),rope=new THREE.MeshBasicMaterial({color:0x55657a,transparent:true,opacity:0.75});")
R("c.rotation.y=-Math.atan2(uy,ux);grp.add(c);chairs.push({c,side,s0});}",
  "c.scale.setScalar(1.8);if((s0/60|0)%2===0){const rg=riderGhost();rg.scale.setScalar(1.3);rg.position.set(0,-7.4,0);if(side<0)rg.rotation.y=Math.PI;c.add(rg);}c.rotation.y=-Math.atan2(uy,ux);grp.add(c);chairs.push({c,side,s0});}")
R("const dim=(f>565&&f<885)||(f>1085&&f<1895);rope.color.set(dim?0x9aa1ad:0xffb21a);","const dim=false;")
R("for(const side of [-1,1]) for(let s0=0;s0<LEN;s0+=(GON?90:60)){","for(const side of [-1,1]) for(let s0=0;s0<LEN;s0+=(GON?90:60)){if(LEN<100)break;")
R("if(!/T-Bar/.test(sg.name))","if(!/T-Bar|Platter/.test(sg.name))")
R("scene.add(new THREE.HemisphereLight(0xeef4ff,0x8088a0,2.0));","scene.add(new THREE.HemisphereLight(0xa8b4dc,0x1a1c28,0.8));")
R("new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,1.6,5,false),rope","new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,0.9,5,false),rope")
R("const sun=new THREE.DirectionalLight(0xfff2e0,1.6);","const sun=new THREE.DirectionalLight(0xc8d4ff,0.5);")
R("scene.fog=new THREE.Fog(0xdde9f5,14000,40000);","scene.fog=new THREE.Fog(0x4a5478,1800,12000);")
# ghost extras go in after the route and lifts exist
R("const LIFTS=ROUTE.map((sg,i)=>sg.kind==='lift'?","const GHOST_HERE=1;\n"+open('ghosts_iw.js').read()+"\nconst LIFTS=ROUTE.map((sg,i)=>sg.kind==='lift'&&!sg.dup?")
# labels
R("const LB=[['Top of Village Express · 10,469 ft',[694, 721],60,[[520,640]],2],['Top of Hermosa Park Express · 10,548 ft',[24, 993],60,[[1095,1175]],2]];",
 """const LB=[['R.I.P. Ski Idlewild · 1961 to 1986',[2093,2052],12,[[1745,1812]],2],
 ['Tower 1: its sheave train fell, March 1986',[2276,2072],20,[[452,532]],2],
 ['Top of the double chair · about 9,100 ft',[2831,2108],20,[[700,775]],2]];""")
R("const ST=[[335,565,'<b>①</b> START at Purgatory Village: Purgatory Village Express up to 10,469 feet'],[570,875,'<b>②</b> Ski Nirvana and Peace down the back side to Hermosa Park'],\n [880,1100,'<b>③</b> Hermosa Park Express up to 10,548 feet'],[1105,1835,\"<b>④</b> Ski Silvertip, Sa's Psyche and Demon home to the FINISH\"]];",
 """const ST=[[335,760,'<b>①</b> START at the old base: ride the blue double chair to about 9,100 feet'],[770,1180,'<b>②</b> Ski Gandy Dancer down the south side'],
 [1190,1420,'<b>③</b> Ride the 1967 platter lift to the north runs'],[1430,1835,'<b>④</b> Ski Arrow home to the FINISH']];
const FACT=[[345,445,'Ski Idlewild ran from 1961 to 1986 in Hideaway Park, today’s downtown Winter Park.'],[540,700,'A blue Pomagalski double chair with shields, 1961. 400 feet of vertical, four trails.'],
 [800,940,'Generations learned to ski here. A day ticket cost $4 in 1967.'],[955,1100,'1984: adults $11, kids $8. No snowmaking. Open 9 to 4.'],
 [1210,1400,'March 1986: the sheave train on tower 1 failed and fell. Four riders were evacuated. No one was hurt.'],[1450,1580,'It couldn’t pay the $550 state inspection fee, and it never reopened.'],
 [1585,1670,'For years the lodge sat boarded up, old papers strewn across the floors.'],[1680,1740,'The lodge came down in 2008 to make way for new homes.']];
const fbox=document.getElementById('facts');const fels=FACT.map(([a,b,h])=>{const d=document.createElement('div');d.className='fact';d.textContent='👻 '+h;fbox.appendChild(d);return d;});""")
R("const T=[[14,140,'Purgatory','Front side, back side and home'],[1950,2100,'Purgatory.','Village Express and Hermosa Park, about 5.9 miles',true]];",
  "const T=[[14,140,'Ghost Resort:<br>Ski Idlewild','Downtown Winter Park. 1961 to 1986.'],[1950,2100,'Ski Idlewild.','The blue chair, the platter and the papers in the wind. About 1.6 miles',true]];")
R("RUNS.push({el,p:[e,nn],o:0,w:(nm.length*17+50)});","el.style.color='#e3ebf3';RUNS.push({el,p:[e,nn],o:0,w:(nm.length*17+50)});")
R("const PINS=[['START &amp; 🏁 FINISH · Purgatory Village','#1fa64a',[2093,2052]]]","const PINS=[['START &amp; 🏁 FINISH · Old base','#3f78d8',[2080,2010]]]")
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
R("if(!/T-Bar|Platter/.test(sg.name))","if(/T-Bar|Platter/.test(sg.name)) for(const side of [-1,1]) for(let s0=0;s0<LEN;s0+=40){const c=new THREE.Group();const pole=new THREE.Mesh(new THREE.BoxGeometry(0.4,6,0.4),steel);pole.position.y=-3;c.add(pole);const bar=new THREE.Mesh(/Platter/.test(sg.name)?new THREE.CylinderGeometry(0.9,0.9,0.25,14):new THREE.BoxGeometry(0.5,0.5,3.4),gold);bar.position.y=-6;c.add(bar);if(side>0&&(s0/40|0)%2===0){const g=riderGhost();g.position.set(0,-9.3,0);c.add(g);}c.rotation.y=-Math.atan2(uy,ux);grp.add(c);chairs.push({c:c,side,s0});}\n  else if(!/Platter/.test(sg.name))")
R("const back=new THREE.Mesh(new THREE.BoxGeometry(1.2,3.5,7),gold);back.position.set(-2.4,-6.5,0);c.add(back);","const back=new THREE.Mesh(new THREE.BoxGeometry(1.2,3.5,7),gold);back.position.set(-2.4,-6.5,0);c.add(back);const shd=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,7.2,14,1,true,Math.PI*0.5,Math.PI*0.8),GH(0xbfdcff,0.3));shd.rotation.x=Math.PI/2;shd.position.set(-0.6,-6.4,0);c.add(shd);")
R("HM.scale.setScalar(Math.max(10,p.distanceTo(HM.position)*0.011));","HM.scale.setScalar(Math.max(3.5,p.distanceTo(HM.position)*0.006));")
R("t.obj=grp.children.slice(-2);});","t.obj=grp.children.slice(-2);});(window.TW=window.TW||[]).push(T.map(t=>at(t.s)));")
open('ski/iw.html','w').write(s)

print('ok',len(s))
