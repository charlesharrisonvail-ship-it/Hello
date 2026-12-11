# Lofty thumbnail scene (1280x720) built from ski/hv.html
s=open('ski/hv.html').read()
def R(a,b):
    global s
    assert a in s,a[:60]; s=s.replace(a,b)
R("html,body{margin:0;width:1080px;height:1920px;","html,body{margin:0;width:1280px;height:720px;")
R("#grain{position:absolute;inset:0;width:1080px;height:1920px;","#grain{position:absolute;inset:0;width:1280px;height:720px;")
R("</style>","""#steps,#facts,#legend,#brand,#prog,#runs,#titles,#pins,.pin{display:none!important}
 .lbl{font:800 30px Inter!important}.lbl:after{height:40px!important}
 .ov{position:absolute;left:48px;top:40px;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.85)}
 .ov h1{margin:0;font:900 70px/1 Inter;letter-spacing:-1px}.ov h1 span{color:#7dffb0}.ov h2{margin:12px 0 0;font:italic 700 34px Inter}
 .tag{position:absolute;left:48px;bottom:34px;background:rgba(20,24,32,.72);color:#fff;font:700 24px Inter;padding:11px 22px;border-radius:40px;border:2px solid rgba(125,255,176,.5)}
 .badge{position:absolute;right:48px;bottom:34px;background:#2b3038;color:#7dffb0;font:800 28px Inter;padding:12px 24px;border-radius:14px;border:2px dashed #7dffb0;box-shadow:0 4px 14px rgba(0,0,0,.4)}</style>""")
R('<div id="shade"></div>','<div id="shade"></div><div class="ov"><h1>Ghost Resort: <span>Hidden Valley</span></h1><h2>Northern lights over the old T-bars, Trail Ridge Road.</h2></div><div class="tag">Charles Harrison - Mountain Area Leader Epique Colorado</div><div class="badge">👻 1955 to 1991</div>')
R("renderer.setSize(1080,1920);","renderer.setSize(1280,720);")
R("new THREE.PerspectiveCamera(50,1080/1920,10,150000)","new THREE.PerspectiveCamera(40,1280/720,10,150000)")
R("const sc=d=>Math.min(16,Math.max(1,d*0.02));","const sc=d=>Math.min(16,Math.max(1,d*0.02))*(window.GS||1);")
R("window.ready=true;","""window.GS=2.0;window.thumb=(P,T,F,SHOW)=>{cam.position.set(P[0],P[2],-P[1]);cam.lookAt(new THREE.Vector3(T[0],T[2],-T[1]));cam.updateMatrixWorld();
  TREECH.forEach(c=>{const o=Math.min(1,Math.max(0,(3200-Math.hypot(c.e-cam.position.x,c.n+cam.position.z,cam.position.y-elev(c.e,c.n)))/1200));c.m.visible=o>0.01;c.m.material.opacity=o;});
  reveal(99999);LIFTS.forEach(l=>l(F));actors(F,cam.position);OVM.forEach(m=>{m.visible=false;});HM.visible=false;renderer.render(scene,cam);
  {const gc=document.getElementById('grain'),gx=gc.getContext('2d'),im=gx.createImageData(270,480);let rs=99;for(let i=0;i<im.data.length;i+=4){rs=(rs*16807)%2147483647;const v=rs&255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}gx.putImageData(im,0,0);}
  LB.forEach(([t,c,hh],i)=>{const v=v3(c[0],c[1],elev(c[0],c[1])+hh).project(cam);
    lels[i].style.left=((v.x+1)/2*1280)+'px';lels[i].style.top=((1-v.y)/2*720)+'px';lels[i].style.opacity=(v.z<1&&(SHOW||[]).includes(t))?1:0;});};
window.ready=true;""")
open('ski/thumb_hv.html','w').write(s); print('ok')
s=open('ski/thumb_hv.html').read()
a="E.g.scale.setScalar(Math.min(12,Math.max(1,d*0.014)));"; assert a in s
s=s.replace(a,"E.g.scale.setScalar(Math.min(12,Math.max(1,d*0.014))*(window.ES||1));").replace("window.GS=2.0;","window.GS=0.9;window.ES=1.9;")
open('ski/thumb_hv.html','w').write(s); print('elk ok')
