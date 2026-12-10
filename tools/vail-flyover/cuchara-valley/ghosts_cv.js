// ---------- ghost resort extras: grey dead runs, ghost lodge, tombstone, snow, bedsheet ghost skiers
const sm3=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u);};
const LM=(c,o)=>new THREE.MeshLambertMaterial(o?{color:c,transparent:true,opacity:o,depthWrite:false}:{color:c});
function resample(P,st){const out=[P[0]];let carry=0;for(let k=1;k<P.length;k++){const a=P[k-1],b=P[k],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let s=st-carry;
  while(s<=L){out.push([a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L]);s+=st;}carry=L-(s-st);}out.push(P[P.length-1]);return out;}
// grey "dead" ribbons on every old run
const GR=await (await fetch('ghostruns_cv.json')).json();
const RUNMAT=new THREE.MeshBasicMaterial({color:0x50565f,transparent:true,opacity:0.55,depthWrite:false,side:THREE.DoubleSide});
const RUNCORE=new THREE.MeshBasicMaterial({color:0x2a2e35,transparent:true,opacity:0.6,depthWrite:false,side:THREE.DoubleSide});
function ribbon(P,w,lift,mat){const pos=[],idx=[];P.forEach((p,j)=>{const a=P[Math.max(0,j-1)],b=P[Math.min(P.length-1,j+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
  const tp=Math.min(1,j/4,(P.length-1-j)/4)*0.7+0.3,hw=w*tp/2;
  for(const s of [-1,1]){const e=p[0]-dy*hw*s,n=p[1]+dx*hw*s;pos.push(e,zb(e,n)+lift,-n);}
  if(j>0){const k=j*2;idx.push(k-2,k-1,k,k-1,k+1,k);}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);
  const m=new THREE.Mesh(g,mat);m.renderOrder=2;scene.add(m);return m;}
const LIVERUN=await (await fetch('liverun_cv.json')).json();
ribbon(resample(LIVERUN,6),26,1.6,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.8,depthWrite:false,side:THREE.DoubleSide}));
const RUNPATHS=GR.map(r=>{const P=resample(r.c,6);ribbon(P,r.d==='easy'?24:34,1.6,RUNMAT);ribbon(P,3,1.9,RUNCORE);return {r,P};});
// the old lodge (1949, stone and knotty pine; torn down 2005) returns as a flickering ghost
const GL=new THREE.Group();{const C=[1962,1962],z=zb(...C);
  const gm=new THREE.MeshLambertMaterial({color:0xdce8f4,emissive:0x6a8aa8,transparent:true,opacity:0.32,depthWrite:false});
  const body=new THREE.BoxGeometry(14,7,10),roof=new THREE.CylinderGeometry(0.01,15,9,4,1);
  const b=new THREE.Mesh(body,gm);b.position.y=5.5;GL.add(b);
  const r=new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-12,0),new THREE.Vector2(12,0),new THREE.Vector2(0,9)]),{depth:50,bevelEnabled:false}).translate(0,0,-25),gm);
  r.rotation.y=Math.PI/2;r.position.y=11;GL.add(r);
  const ch=new THREE.Mesh(new THREE.BoxGeometry(3,8,3),gm);ch.position.set(14,17,4);GL.add(ch);
  const em=new THREE.LineBasicMaterial({color:0xe9f6ff,transparent:true,opacity:0.8});
  for(const m of [b,r,ch]){const l=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),em);l.position.copy(m.position);l.rotation.copy(m.rotation);GL.add(l);}
  GL.scale.setScalar(0.6);GL.position.copy(v3(C[0],C[1],z-0.5));GL.rotation.y=0.6;scene.add(GL);GL.visible=false;GL.userData={gm,em};}
// a tombstone for the ski area
const TOMB=new THREE.Group();{const C=[872,1262],z=zb(...C),st=LM(0x8c929b);
  const s=new THREE.Mesh(new THREE.BoxGeometry(7,7,1.6),st);s.position.y=3.5;TOMB.add(s);
  const t=new THREE.Mesh(new THREE.CylinderGeometry(3.5,3.5,1.6,20,1,false,0,Math.PI),st);t.rotation.x=Math.PI/2;t.rotation.z=Math.PI/2;t.position.y=7;TOMB.add(t);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(7.6,0.6,2),LM(0xf3f6fa));cap.position.y=0.2;TOMB.add(cap);
  TOMB.position.copy(v3(C[0],C[1],z));TOMB.rotation.y=0.3;scene.add(TOMB);}
// bedsheet ghost: sheet with a wavy hem, black eyes and an "o" mouth, retro skis or a board
const SHEET=new THREE.MeshLambertMaterial({color:0xf7fbff,emissive:0x7f97b0,transparent:true,opacity:0.86});
function ghost(hat,board){const g=new THREE.Group(),b=new THREE.Group();g.add(b);const K=LM(0x0d0f14);
  const body=new THREE.CylinderGeometry(0.46,0.72,1.35,18,5,true),p=body.attributes.position;
  for(let i=0;i<p.count;i++){if(p.getY(i)<-0.6){const a=Math.atan2(p.getZ(i),p.getX(i));p.setY(i,p.getY(i)+0.09*Math.sin(a*7));}}body.computeVertexNormals();
  const bm=new THREE.Mesh(body,SHEET);bm.position.y=0.95;b.add(bm);
  const hd=new THREE.Mesh(new THREE.SphereGeometry(0.47,18,12,0,Math.PI*2,0,Math.PI/2),SHEET);hd.position.y=1.62;b.add(hd);
  for(const z of [-0.16,0.16]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.08,10,8),K);e.scale.set(0.6,1.5,1);e.position.set(0.43,1.72,z);b.add(e);}
  const mo=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.025,6,12),K);mo.rotation.y=Math.PI/2;mo.position.set(0.47,1.5,0);b.add(mo);
  for(const z of [-0.62,0.62]){const ar=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.16,0.62,8),SHEET);ar.position.set(0.15,1.25,z);ar.rotation.x=z>0?0.9:-0.9;b.add(ar);
    if(!board){const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,1.3,5),LM(0x6b4a2a));pl.position.set(0.25,0.75,z*1.25);pl.rotation.z=0.45;b.add(pl);}}
  if(hat==='cap'){const c=new THREE.Mesh(new THREE.ConeGeometry(0.4,0.7,14),LM(0xc8202a));c.position.set(-0.05,2.12,0);c.rotation.z=0.35;b.add(c);
    const pp=new THREE.Mesh(new THREE.SphereGeometry(0.13,10,8),LM(0xffffff));pp.position.set(-0.2,2.45,0);b.add(pp);
    const br=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.07,8,18),LM(0xffffff));br.rotation.x=Math.PI/2;br.position.y=1.86;b.add(br);}
  if(hat==='goggles'){const s=new THREE.Mesh(new THREE.TorusGeometry(0.47,0.05,6,20),LM(0x2d6fd8));s.rotation.x=Math.PI/2;s.position.y=1.74;b.add(s);
    const l=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.18,0.5),LM(0xffb21a));l.position.set(0.46,1.78,0);b.add(l);}
  if(hat==='band'){const s=new THREE.Mesh(new THREE.TorusGeometry(0.46,0.06,6,20),LM(0x34c26a));s.rotation.x=Math.PI/2;s.position.y=1.82;b.add(s);}
  if(board){const bd=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.07,1.7),LM(0x1f9fe0));bd.position.y=0.06;g.add(bd);b.rotation.y=Math.PI/2;}
  else for(const z of [-0.18,0.18]){const s=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.06,0.12),LM(0x8a5a2b));s.position.set(0.15,0.05,z);g.add(s);
    const tip=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.06,0.12),LM(0x8a5a2b));tip.position.set(1.36,0.14,z);tip.rotation.z=0.5;g.add(tip);}
  g.rotation.order='YXZ';g.userData.b=b;scene.add(g);return g;}
// living skiers for Lift 4: bright jacket, dark pants, white helmet
function human(col){const g=new THREE.Group(),b=new THREE.Group();g.add(b);const J=LM(col),PA=LM(0x22262e),SK=LM(0xd9a77f),HE=LM(0xf2f4f7);
  for(const z of [-0.16,0.16]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.85,0.22),PA);l.position.set(0.05,0.48,z);l.rotation.z=-0.25;b.add(l);}
  const t=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.36,0.8,12),J);t.position.set(0.1,1.25,0);t.rotation.z=-0.2;b.add(t);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.19,12,10),SK);h.position.set(0.2,1.82,0);b.add(h);
  const hm=new THREE.Mesh(new THREE.SphereGeometry(0.23,12,8,0,Math.PI*2,0,Math.PI/2),HE);hm.position.set(0.18,1.86,0);b.add(hm);
  const gg=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.1,0.34),LM(0xffb21a));gg.position.set(0.38,1.86,0);b.add(gg);
  for(const z of [-0.42,0.42]){const ar=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.1,0.6,8),J);ar.position.set(0.25,1.25,z);ar.rotation.x=z>0?0.7:-0.7;b.add(ar);
    const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,1.3,5),LM(0x333840));pl.position.set(0.3,0.75,z*1.3);pl.rotation.z=0.45;b.add(pl);}
  for(const z of [-0.18,0.18]){const s=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.06,0.12),LM(0x1f2a3a));s.position.set(0.15,0.05,z);g.add(s);}
  g.rotation.order='YXZ';g.userData.b=b;scene.add(g);return g;}
const RCOL=[0xe8352b,0x1f9fe0,0xffb21a,0x34c26a,0xc23bd4];let rci=0;
function riderLive(){const g=new THREE.Group(),c=RCOL[(rci++)%RCOL.length];
  const t=new THREE.Mesh(new THREE.CylinderGeometry(0.8,1.0,2.0,12),LM(c));t.position.y=1.2;g.add(t);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.55,12,10),LM(0xd9a77f));h.position.y=2.6;g.add(h);
  const hm=new THREE.Mesh(new THREE.SphereGeometry(0.65,12,8,0,Math.PI*2,0,Math.PI/2),LM(0xf2f4f7));hm.position.y=2.7;g.add(hm);return g;}
// small ghost passengers for the chairs
function riderGhost(){const g=new THREE.Group();const K=LM(0x0d0f14);
  const bm=new THREE.Mesh(new THREE.CylinderGeometry(0.9,1.3,2.4,14,1,true),SHEET);bm.position.y=1.2;g.add(bm);
  const hd=new THREE.Mesh(new THREE.SphereGeometry(0.9,14,10,0,Math.PI*2,0,Math.PI/2),SHEET);hd.position.y=2.4;g.add(hd);
  for(const z of [-0.3,0.3]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.15,8,6),K);e.scale.set(0.6,1.5,1);e.position.set(0.85,2.6,z);g.add(e);}return g;}
// the ghost crew follows the route's ski legs and leaves faint tracks
const CREW=[['cap',false],['goggles',false],['band',true]];
const SKIS=[];ROUTE.forEach((sg,i)=>{if(sg.kind!=='ski')return;
  const base=resample(sg.pts.map(([e,n])=>[e,n]),3),Ls=[0];for(let k=1;k<base.length;k++)Ls.push(Ls[k-1]+Math.hypot(base[k][0]-base[k-1][0],base[k][1]-base[k-1][1]));const TOT=Ls[Ls.length-1];
  const LIVE=!!sg.alive;const R=CREW.map((c,k)=>{const lam=[100,120,140][k],A=[14,18,22][k],ph=[0,2.1,4.0][k];
    const P=base.map((p,j)=>{const a=base[Math.max(0,j-3)],b=base[Math.min(base.length-1,j+3)];let dx=b[0]-a[0],dy=b[1]-a[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
      const s=Ls[j],tp=Math.min(1,s/120,(TOT-s)/120),w=A*tp*Math.sin(2*Math.PI*s/lam+ph);return [p[0]-dy*w,p[1]+dx*w,s,Math.cos(2*Math.PI*s/lam+ph)*tp];});
    const tr=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.filter((_,j)=>j%2===0||j===P.length-1).map(q=>v3(q[0],q[1],zb(q[0],q[1])+0.9))),P.length,1.6,5,false);
    const tm=new THREE.Mesh(tr,new THREE.MeshBasicMaterial({color:0xcfe9ff,transparent:true,opacity:0.5,depthWrite:false}));tm.visible=false;scene.add(tm);
    return {P,tm,segs:P.length,g:LIVE?human([0xe8352b,0x1f9fe0,0xffb21a][k]):ghost(...c)};});
  SKIS.push({i,w:REVEAL[i],R,TOT});});
// more ghosts lapping the dead upper runs, forever
const LAPS=[[0,'cap',false,0],[0,'goggles',true,0.5],[1,'band',false,0.3],[2,'cap',false,0.6],[2,'goggles',false,0.1],[3,'band',true,0.45],[5,'cap',false,0.2],[5,'goggles',false,0.7]]
 .map(([ri,h,bd,off])=>{const P=RUNPATHS[ri].P,Ls=[0];for(let k=1;k<P.length;k++)Ls.push(Ls[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));return {P,Ls,TOT:Ls[Ls.length-1],g:ghost(h,bd),off};});
// light snowfall around the camera
const SN=4000,snp=new Float32Array(SN*3),SEED=[];{let rs=7;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647;};
  for(let i=0;i<SN;i++)SEED.push([rnd()*700-350,rnd()*700-350,rnd()*700-350,rnd()*6.28]);}
const SNG=new THREE.BufferGeometry();SNG.setAttribute('position',new THREE.BufferAttribute(snp,3));
const SNOW=new THREE.Points(SNG,new THREE.PointsMaterial({color:0xffffff,size:0.5,transparent:true,opacity:0.9,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(0.5,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c);})()}));SNOW.frustumCulled=false;scene.add(SNOW);
const lerpC=(a,b,u)=>{const A=new THREE.Color(a),B=new THREE.Color(b);return '#'+A.lerp(B,u).getHexString();};
const SKYG=['#23272f','#474d57','#8a9099','#c3c7cc'],SKYL=['#1f5fae','#4f8fd0','#a9cdee','#e6f0f9'];
function actors(f,cp){
  {const u=sm3((f-1125)/120);SATU.value=0.28+0.72*u;
   document.body.style.background=`linear-gradient(to bottom,${lerpC(SKYG[0],SKYL[0],u)} 0%,${lerpC(SKYG[1],SKYL[1],u)} 28%,${lerpC(SKYG[2],SKYL[2],u)} 52%,${lerpC(SKYG[3],SKYL[3],u)} 72%)`;
   document.documentElement.style.background=document.body.style.background;
   scene.fog.color.set(lerpC('#b4bac3','#dde9f5',u));scene.fog.near=5000+9000*u;scene.fog.far=24000+16000*u;
   sun.intensity=1.1+0.5*u;sun.color.set(lerpC('#e6ecf4','#fff2e0',u));document.getElementById('vig').style.opacity=1-0.6*u;}
  // flicker the ghost lodge
  const fl=0.5+0.5*Math.sin(f*0.21)*Math.sin(f*0.057+1.3);GL.userData.gm.opacity=0.16+0.26*fl;GL.userData.em.opacity=0.35+0.55*fl;GL.position.y=zb(1962,1962)-0.5+Math.sin(f*0.05)*1.2;
  const sc=d=>Math.min(16,Math.max(1,d*0.02));
  for(const S of SKIS){const [a,b]=S.w;
    S.R.forEach((r,k)=>{const on=f>=a-2&&f<=b+60;r.g.visible=on;r.tm.visible=on;if(!on)return;
      const u=sm3((f-a-k*11)/(b-a)),s=u*S.TOT;let j=0;while(j<r.P.length-2&&r.P[j+1][2]<s)j++;
      const q=Math.min(1,Math.max(0,(s-r.P[j][2])/Math.max(1e-6,r.P[j+1][2]-r.P[j][2]))),A=r.P[j],B=r.P[j+1];
      let e=A[0]+(B[0]-A[0])*q,n=A[1]+(B[1]-A[1])*q;const st=(u<=0||u>=1);
      if(st){const P0=u<=0?r.P[0]:r.P[r.P.length-1],P1=u<=0?r.P[8]:r.P[r.P.length-9];const dx=P1[0]-P0[0],dy=P1[1]-P0[1],L=Math.hypot(dx,dy)||1;
        e=P0[0]+(-dy/L)*(k-1)*9;n=P0[1]+(dx/L)*(k-1)*9;}
      const C=r.P[Math.min(r.P.length-1,j+4)],D0=r.P[Math.max(0,j-2)];const th=Math.atan2(C[1]-D0[1],C[0]-D0[0]);
      r.g.position.copy(v3(e,n,zb(e,n)+0.3+(st?0.25*Math.sin(f*0.15+k):0)));r.g.rotation.set(st?0:-0.5*A[3],th,0.12*Math.sin(f*0.2+k));r.g.userData.b.rotation.x=st?0.12*Math.sin(f*0.1+k):0;
      r.g.scale.setScalar(sc(cp.distanceTo(r.g.position)));
      r.tm.geometry.setDrawRange(0,Math.floor(Math.min(1,Math.max(0,u))*r.segs)*5*6);});}
  for(const G of LAPS){const s=((f*1.4/G.TOT+G.off)%1)*G.TOT;let j=0;while(j<G.Ls.length-2&&G.Ls[j+1]<s)j++;
    const q=(s-G.Ls[j])/Math.max(1e-6,G.Ls[j+1]-G.Ls[j]),A=G.P[j],B=G.P[j+1],w=10*Math.sin(s/18),th=Math.atan2(B[1]-A[1],B[0]-A[0]);
    const e=A[0]+(B[0]-A[0])*q-Math.sin(th)*w,n=A[1]+(B[1]-A[1])*q+Math.cos(th)*w;
    G.g.position.copy(v3(e,n,zb(e,n)+0.3));G.g.rotation.set(-0.5*Math.cos(s/18),th,0);
    const d=cp.distanceTo(G.g.position);G.g.visible=d<2600&&f>330;G.g.scale.setScalar(sc(d));}
  const pa=SNG.attributes.position;for(let i=0;i<SN;i++){const [x,y,z,ph]=SEED[i];
    const yy=((y-f*1.1+Math.sin(f*0.05+ph)*6)%700+1050)%700-350;pa.setXYZ(i,cp.x+((x+f*1.2+Math.sin(f*0.07+ph)*6-cp.x)%700+1050)%700-350,cp.y+yy,cp.z+((z-cp.z)%700+1050)%700-350);}
  pa.needsUpdate=true;
}
