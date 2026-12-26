# Lofty thumbnail scene (1280x720) built from ski/af.html
s=open('ski/af.html').read()
def R(a,b):
    global s
    assert a in s,a[:60]; s=s.replace(a,b)
R("html,body{margin:0;width:1080px;height:1920px;","html,body{margin:0;width:1280px;height:720px;")
R("</style>","""#steps,#legend,#brand,#prog,#runs,#titles,#pins,.pin{display:none!important}
 .lbl{font:800 26px Inter!important}.stem .st{height:10px!important}
 .ov{position:absolute;left:48px;top:40px;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.85)}
 .ov h1{margin:0;font:900 76px/1 Inter;letter-spacing:-1px}.ov h2{margin:12px 0 0;font:italic 700 34px Inter}
 .tag{position:absolute;left:48px;bottom:34px;background:rgba(20,24,32,.72);color:#fff;font:700 21px Inter;padding:10px 20px;border-radius:40px;border:2px solid rgba(255,255,255,.35)}
 .badge{position:absolute;right:48px;bottom:34px;background:#e8352b;color:#fff;font:800 28px Inter;padding:12px 24px;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.4)}</style>""")
R('<div id="shade"></div>','<div id="shade"></div><div class="ov"><h1>Angel Fire, New Mexico</h1><h2>New Mexico Top 5 · #2: Chile Express and the Southwest Flyer</h2></div><div class="tag">Charles Harrison - Mountain Area Leader Epique Colorado</div><div class="badge">▶ Up to 10,682 feet · 7.1 miles</div>')
R("renderer.setSize(1080,1920);","renderer.setSize(1280,720);")
R("new THREE.PerspectiveCamera(50,1080/1920,10,150000)","new THREE.PerspectiveCamera(40,1280/720,10,150000)")
R("window.ready=true;","""window.thumb=(P,T,F,SHOW)=>{cam.position.set(P[0],P[2],-P[1]);cam.lookAt(new THREE.Vector3(T[0],T[2],-T[1]));cam.updateMatrixWorld();
  TREECH.forEach(c=>{const o=Math.min(1,Math.max(0,(3200-Math.hypot(c.e-cam.position.x,c.n+cam.position.z,cam.position.y-elev(c.e,c.n)))/1200));c.m.visible=o>0.01;c.m.material.opacity=o;});
  reveal(99999);LIFTS.forEach(l=>l(F));OVM.forEach(m=>{m.visible=true;m.material.opacity=1;});HM.visible=false;renderer.render(scene,cam);
  LB.forEach(([t,c,hh],i)=>{const v=v3(c[0],c[1],elev(c[0],c[1])+hh).project(cam);
    lels[i].style.left=((v.x+1)/2*1280)+'px';lels[i].style.top=((1-v.y)/2*720)+'px';lels[i].style.opacity=(v.z<1&&(SHOW||[]).includes(t))?1:0;});};
window.ready=true;""")
open('ski/thumb_af.html','w').write(s); print('ok')
