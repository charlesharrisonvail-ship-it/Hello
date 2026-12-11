// ---------- ghost resort extras: grey dead runs, ghost lodge, tombstone, snow, bedsheet ghost skiers
const sm3=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u);};
const LM=(c,o)=>new THREE.MeshLambertMaterial(o?{color:c,transparent:true,opacity:o,depthWrite:false}:{color:c});
function resample(P,st){const out=[P[0]];let carry=0;for(let k=1;k<P.length;k++){const a=P[k-1],b=P[k],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let s=st-carry;
  while(s<=L){out.push([a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L]);s+=st;}carry=L-(s-st);}out.push(P[P.length-1]);return out;}
// grey "dead" ribbons on every old run
const GR=await (await fetch('ghostruns_hv.json')).json();
const RUNMAT=new THREE.MeshBasicMaterial({color:0x8fa6c4,transparent:true,opacity:0.42,depthWrite:false,side:THREE.DoubleSide});
const RUNCORE=new THREE.MeshBasicMaterial({color:0xc9dcf2,transparent:true,opacity:0.35,depthWrite:false,side:THREE.DoubleSide});
function ribbon(P,w,lift,mat){const pos=[],idx=[];P.forEach((p,j)=>{const a=P[Math.max(0,j-1)],b=P[Math.min(P.length-1,j+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
  const tp=Math.min(1,j/4,(P.length-1-j)/4)*0.7+0.3,hw=w*tp/2;
  for(const s of [-1,1]){const e=p[0]-dy*hw*s,n=p[1]+dx*hw*s;pos.push(e,zb(e,n)+lift,-n);}
  if(j>0){const k=j*2;idx.push(k-2,k-1,k,k-1,k+1,k);}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);
  const m=new THREE.Mesh(g,mat);m.renderOrder=2;scene.add(m);return m;}
const RUNPATHS=GR.map(r=>{const P=resample(r.c,6);ribbon(P,r.d==='easy'?24:34,1.6,RUNMAT);ribbon(P,3,1.9,RUNCORE);return {r,P};});
// the old day lodge, torn down around 2002, returns as a flickering ghost
const GL=new THREE.Group();{const C=[2125,2085],z=zb(...C);
  const gm=new THREE.MeshLambertMaterial({color:0xdce8f4,emissive:0x6a8aa8,transparent:true,opacity:0.32,depthWrite:false});
  const body=new THREE.BoxGeometry(56,12,26),roof=new THREE.CylinderGeometry(0.01,15,9,4,1);
  const b=new THREE.Mesh(body,gm);b.position.y=5.5;GL.add(b);
  const r=new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-12,0),new THREE.Vector2(12,0),new THREE.Vector2(0,9)]),{depth:50,bevelEnabled:false}).translate(0,0,-25),gm);
  r.rotation.y=Math.PI/2;r.position.y=11;GL.add(r);
  const ch=new THREE.Mesh(new THREE.BoxGeometry(3,8,3),gm);ch.position.set(14,17,4);GL.add(ch);
  const em=new THREE.LineBasicMaterial({color:0xe9f6ff,transparent:true,opacity:0.8});
  for(const m of [b,r,ch]){const l=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),em);l.position.copy(m.position);l.rotation.copy(m.rotation);GL.add(l);}
  GL.scale.setScalar(0.8);GL.position.copy(v3(C[0],C[1],z-0.5));GL.rotation.y=-0.55;scene.add(GL);GL.userData={gm,em};}
// a tombstone for the ski area
const TOMB=new THREE.Group();{const C=[2150,2030],z=zb(...C),st=LM(0x8c929b);
  const s=new THREE.Mesh(new THREE.BoxGeometry(7,7,1.6),st);s.position.y=3.5;TOMB.add(s);
  const t=new THREE.Mesh(new THREE.CylinderGeometry(3.5,3.5,1.6,20,1,false,0,Math.PI),st);t.rotation.x=Math.PI/2;t.rotation.z=Math.PI/2;t.position.y=7;TOMB.add(t);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(7.6,0.6,2),LM(0xf3f6fa));cap.position.y=0.2;TOMB.add(cap);
  TOMB.position.copy(v3(C[0],C[1],z));TOMB.rotation.y=-0.4;scene.add(TOMB);}
// bedsheet ghost: sheet with a wavy hem, black eyes and an "o" mouth, retro skis or a board
const SHEET=new THREE.MeshLambertMaterial({color:0xf7fbff,emissive:0xa8c4e4,transparent:true,opacity:0.9});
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
// small ghost passengers for the chairs
function riderGhost(){const g=new THREE.Group();const K=LM(0x0d0f14);
  const bm=new THREE.Mesh(new THREE.CylinderGeometry(0.9,1.3,2.4,14,1,true),SHEET);bm.position.y=1.2;g.add(bm);
  const hd=new THREE.Mesh(new THREE.SphereGeometry(0.9,14,10,0,Math.PI*2,0,Math.PI/2),SHEET);hd.position.y=2.4;g.add(hd);
  for(const z of [-0.3,0.3]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.15,8,6),K);e.scale.set(0.6,1.5,1);e.position.set(0.85,2.6,z);g.add(e);}return g;}
// the ghost crew follows the route's ski legs and leaves faint tracks
const CREW=[['cap',false],['goggles',false],['band',true]];
const SKIS=[];ROUTE.forEach((sg,i)=>{if(sg.kind!=='ski')return;
  const base=resample(sg.pts.map(([e,n])=>[e,n]),3),Ls=[0];for(let k=1;k<base.length;k++)Ls.push(Ls[k-1]+Math.hypot(base[k][0]-base[k-1][0],base[k][1]-base[k-1][1]));const TOT=Ls[Ls.length-1];
  const R=CREW.map((c,k)=>{const lam=[100,120,140][k],A=[14,18,22][k],ph=[0,2.1,4.0][k];
    const P=base.map((p,j)=>{const a=base[Math.max(0,j-3)],b=base[Math.min(base.length-1,j+3)];let dx=b[0]-a[0],dy=b[1]-a[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
      const s=Ls[j],tp=Math.min(1,s/120,(TOT-s)/120),w=A*tp*Math.sin(2*Math.PI*s/lam+ph);return [p[0]-dy*w,p[1]+dx*w,s,Math.cos(2*Math.PI*s/lam+ph)*tp];});
    const tr=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.filter((_,j)=>j%2===0||j===P.length-1).map(q=>v3(q[0],q[1],zb(q[0],q[1])+0.9))),P.length,1.6,5,false);
    const tm=new THREE.Mesh(tr,new THREE.MeshBasicMaterial({color:0xcfe9ff,transparent:true,opacity:0.5,depthWrite:false}));tm.visible=false;scene.add(tm);
    return {P,tm,segs:P.length,g:ghost(...c)};});
  SKIS.push({i,w:REVEAL[i],R,TOT});});
// more ghosts lapping the dead runs, forever
const LAPS=[[0,'cap',false,0],[1,'goggles',true,0.5],[1,'band',false,0.1],[2,'cap',false,0.75],[2,'goggles',false,0.3],[3,'band',false,0.6],[3,'cap',true,0.15]]
 .map(([ri,h,bd,off])=>{const P=RUNPATHS[ri].P,Ls=[0];for(let k=1;k<P.length;k++)Ls.push(Ls[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));return {P,Ls,TOT:Ls[Ls.length-1],g:ghost(h,bd),off};});
// light snowfall around the camera
const SN=2500,snp=new Float32Array(SN*3),SEED=[];{let rs=7;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647;};
  for(let i=0;i<SN;i++)SEED.push([rnd()*700-350,rnd()*700-350,rnd()*700-350,rnd()*6.28]);}
const SNG=new THREE.BufferGeometry();SNG.setAttribute('position',new THREE.BufferAttribute(snp,3));
const SNOW=new THREE.Points(SNG,new THREE.PointsMaterial({color:0xd9d2cc,size:0.5,transparent:true,opacity:0.8,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(0.5,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c);})()}));SNOW.frustumCulled=false;scene.add(SNOW);
let actors=function(f,cp){
  // flicker the ghost lodge
  const fl=0.5+0.5*Math.sin(f*0.21)*Math.sin(f*0.057+1.3);GL.userData.gm.opacity=0.16+0.26*fl;GL.userData.em.opacity=0.35+0.55*fl;GL.position.y=zb(2125,2085)-0.5+Math.sin(f*0.05)*1.2;
  const sc=d=>Math.min(16,Math.max(1,d*0.02));
  for(const S of SKIS){const [a,b]=S.w;
    S.R.forEach((r,k)=>{const on=f>=a-2&&f<=b+60;r.g.visible=on;r.tm.visible=on;if(!on)return;
      const u=sm3((f-a-k*11)/(b-a)),s=u*S.TOT;let j=0;while(j<r.P.length-2&&r.P[j+1][2]<s)j++;
      const q=Math.min(1,Math.max(0,(s-r.P[j][2])/Math.max(1e-6,r.P[j+1][2]-r.P[j][2]))),A=r.P[j],B=r.P[j+1];
      let e=A[0]+(B[0]-A[0])*q,n=A[1]+(B[1]-A[1])*q;const st=(u<=0||u>=1);
      if(st){const P0=u<=0?r.P[0]:r.P[r.P.length-1],P1=u<=0?r.P[8]:r.P[r.P.length-9];const dx=P1[0]-P0[0],dy=P1[1]-P0[1],L=Math.hypot(dx,dy)||1;
        e=P0[0]+(-dy/L)*(k-1)*9;n=P0[1]+(dx/L)*(k-1)*9;}
      const C=r.P[Math.min(r.P.length-1,j+4)],D0=r.P[Math.max(0,j-2)];const th=Math.atan2(C[1]-D0[1],C[0]-D0[0]);
      r.g.position.copy(v3(e,n,zb(e,n)+0.3+(st?0.25*Math.sin(f*0.15+k):0)));r.g.rotation.set(st?0:-0.5*A[3],th,0);r.g.userData.b.rotation.x=st?0.12*Math.sin(f*0.1+k):0;
      r.g.scale.setScalar(sc(cp.distanceTo(r.g.position)));
      r.tm.geometry.setDrawRange(0,Math.floor(Math.min(1,Math.max(0,u))*r.segs)*5*6);});}
  for(const G of LAPS){const s=((f*1.4/G.TOT+G.off)%1)*G.TOT;let j=0;while(j<G.Ls.length-2&&G.Ls[j+1]<s)j++;
    const q=(s-G.Ls[j])/Math.max(1e-6,G.Ls[j+1]-G.Ls[j]),A=G.P[j],B=G.P[j+1],w=10*Math.sin(s/18),th=Math.atan2(B[1]-A[1],B[0]-A[0]);
    const e=A[0]+(B[0]-A[0])*q-Math.sin(th)*w,n=A[1]+(B[1]-A[1])*q+Math.cos(th)*w;
    G.g.position.copy(v3(e,n,zb(e,n)+0.3));G.g.rotation.set(-0.5*Math.cos(s/18),th,0);
    const d=cp.distanceTo(G.g.position);G.g.visible=d<2600&&f>330;G.g.scale.setScalar(sc(d));}
  const pa=SNG.attributes.position;for(let i=0;i<SN;i++){const [x,y,z,ph]=SEED[i];
    const yy=((y-f*1.6)%700+1050)%700-350;pa.setXYZ(i,cp.x+((x+Math.sin(f*0.03+ph)*8+f*4.5-cp.x)%700+1050)%700-350,cp.y+yy,cp.z+((z-cp.z)%700+1050)%700-350);}
  pa.needsUpdate=true;
};



// ---------- Hidden Valley: northern lights over the park, a ghost elk herd on the ridge, the ghost ski shuttle on Trail Ridge Road
const BBS=[];function BB(o){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial(o));BBS.push(m);return m;}
const glowTex=(r,g2,b)=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,`rgba(${r},${g2},${b},1)`);gr.addColorStop(0.25,`rgba(${r},${g2},${b},.55)`);gr.addColorStop(1,`rgba(${r},${g2},${b},0)`);x.fillStyle=gr;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);};
// stars
const STN=1600,stp=new Float32Array(STN*3);{let rs=23;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647;};
  for(let i=0;i<STN;i++){const a=rnd()*6.283,el=Math.asin(0.03+rnd()*0.97),R=60000;stp[i*3]=Math.cos(a)*Math.cos(el)*R;stp[i*3+1]=Math.sin(el)*R;stp[i*3+2]=Math.sin(a)*Math.cos(el)*R;}}
const STG=new THREE.BufferGeometry();STG.setAttribute('position',new THREE.BufferAttribute(stp,3));
const STARS=new THREE.Points(STG,new THREE.PointsMaterial({color:0xdfe8ff,size:2.2,sizeAttenuation:false,transparent:true,opacity:0.85,depthWrite:false,fog:false}));STARS.frustumCulled=false;STARS.renderOrder=-3;scene.add(STARS);
// aurora curtains: rings of folded ribbon in the sky, strongest to the north
const AUR=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');let rs=91;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647;};
  for(let i=0;i<1024;i++){const s=Math.pow(rnd(),1.6)*0.8+0.2*Math.sin(i*0.05)**2;
    const gr=x.createLinearGradient(0,256,0,0);gr.addColorStop(0,'rgba(80,255,150,0)');gr.addColorStop(0.18,`rgba(90,255,160,${s*0.85})`);gr.addColorStop(0.26,`rgba(110,255,170,${s})`);gr.addColorStop(0.35,`rgba(60,230,140,${s*0.75})`);
    gr.addColorStop(0.7,`rgba(150,90,220,${s*0.35})`);gr.addColorStop(1,'rgba(190,80,200,0)');x.fillStyle=gr;x.fillRect(i,0,1,256);}
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;return t;})();
const CURT=[[30000,2500,13000,0,1.0],[34000,5000,17000,2.1,0.7],[27000,1800,9000,4.2,0.55]].map(([R,h0,h1,ph,str])=>{
  const N=240,pos=new Float32Array((N+1)*6),uv=new Float32Array((N+1)*4),idx=[];
  for(let k=0;k<=N;k++){uv.set([k/N*6,0,k/N*6,1],k*4);if(k<N){const a=k*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(idx);
  const t=AUR.clone();t.needsUpdate=true;t.wrapS=THREE.RepeatWrapping;
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:str,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=-2;scene.add(m);
  return {m,g,N,R,h0,h1,ph,str,t};});
function aurora(f,cp){for(const C of CURT){const p=C.g.attributes.position;
  for(let k=0;k<=C.N;k++){const a=-2.4+k/C.N*4.8,r=C.R*(1+0.09*Math.sin(3*a+C.ph+f*0.006)+0.05*Math.sin(7*a-f*0.011+C.ph)),
     e=cp.x+Math.sin(a)*r,nz=cp.z-Math.cos(a)*r,ww=Math.cos(a*0.55)**2,b=cp.y+C.h0*(1+0.25*Math.sin(5*a+f*0.01)),tp=cp.y+C.h0+(C.h1-C.h0)*(0.6+0.4*ww);
     p.setXYZ(k*2,e,b,nz);p.setXYZ(k*2+1,e,tp,nz);}
  p.needsUpdate=true;C.t.offset.x=f*0.0009+C.ph;C.m.material.opacity=C.str*(0.75+0.25*Math.sin(f*0.02+C.ph));}}
// a green aurora wash on the snow
// lower T-bar out of the base, a ghost like the upper one
const LOWT=chairlift({name:'Lower T-Bar',pts:[[2041,2008],[562,1642]]},[0,1]);
// ghost elk herd crossing the ridge at the top of the upper T-bar
const ELKM=new THREE.MeshLambertMaterial({color:0xe6f3ff,emissive:0x5a8fb0,transparent:true,opacity:0.78,depthWrite:false});
function elk(bull){const g=new THREE.Group(),legs=[];
  const body=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),ELKM);body.scale.set(1.25,0.62,0.5);body.position.y=1.55;g.add(body);
  const rump=new THREE.Mesh(new THREE.SphereGeometry(0.55,12,8),new THREE.MeshLambertMaterial({color:0xfff4e0,emissive:0x8a7a60,transparent:true,opacity:0.8,depthWrite:false}));rump.position.set(-1.15,1.6,0);g.add(rump);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.4,1.1,10),ELKM);neck.position.set(1.15,2.15,0);neck.rotation.z=-0.75;g.add(neck);
  const head=new THREE.Mesh(new THREE.BoxGeometry(0.85,0.36,0.32),ELKM);head.position.set(1.75,2.55,0);head.rotation.z=-0.35;g.add(head);
  for(const [lx,lz] of [[0.8,0.25],[0.8,-0.25],[-0.85,0.25],[-0.85,-0.25]]){const L=new THREE.Group();L.position.set(lx,1.25,lz);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.06,1.25,6),ELKM);m.position.y=-0.62;L.add(m);g.add(L);legs.push(L);}
  if(bull) for(const z of [-1,1]){const A=new THREE.Group();A.position.set(1.55,2.8,0.12*z);A.rotation.x=-0.35*z;
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.07,1.5,6),ELKM);beam.position.set(-0.3,0.7,0);beam.rotation.z=0.45;A.add(beam);
    for(let t=0;t<4;t++){const ti=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.04,0.5,5),ELKM);ti.position.set(-0.05-t*0.17,0.35+t*0.3,0);ti.rotation.z=-0.7;A.add(ti);}g.add(A);}
  g.rotation.order='YXZ';g.userData.legs=legs;scene.add(g);return g;}
const HERD=[];{let rs=57;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647;};
  for(let k=0;k<16;k++)HERD.push({g:elk(k%5===0),dx:rnd()*160-80,dy:rnd()*120-60,ph:rnd()*6.28,sp:0.85+rnd()*0.3});}
const H0=[-260,1180],H1=[420,820];
// ghost ski shuttle on Trail Ridge Road: a 1960s school-bus shape, glowing windows, headlights
const BUS=new THREE.Group();{const gm=new THREE.MeshLambertMaterial({color:0xf2d27a,emissive:0x7a6a30,transparent:true,opacity:0.6,depthWrite:false});
  const b=new THREE.Mesh(new THREE.BoxGeometry(11,3,2.6),gm);b.position.y=2.2;BUS.add(b);
  const hood=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.6,2.4),gm);hood.position.set(6.3,1.5,0);BUS.add(hood);
  const wm=new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:0.9});
  for(let i=0;i<7;i++)for(const z of [-1.32,1.32]){const w=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.9,0.05),wm);w.position.set(-4.4+i*1.45,2.9,z);BUS.add(w);}
  const em=new THREE.LineBasicMaterial({color:0xfff6d0,transparent:true,opacity:0.8});
  for(const m of [b,hood]){const l=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),em);l.position.copy(m.position);BUS.add(l);}
  for(const z of [-0.8,0.8]){const h=new THREE.Mesh(new THREE.SphereGeometry(0.3,8,6),new THREE.MeshBasicMaterial({color:0xffffe0}));h.position.set(7.25,1.4,z);BUS.add(h);}
  BUS.rotation.order='YXZ';scene.add(BUS);}
const HL=BB({map:glowTex(255,240,190),transparent:true,depthWrite:false,fog:false});scene.add(HL);
const _actors0=actors;
actors=function(f,cp){_actors0(f,cp);aurora(f,cp);STARS.position.copy(cp);LOWT(f);
  const sc=d=>Math.min(16,Math.max(1,d*0.02));
  // herd: drifts across the ridge from the Divide side, heads bobbing, legs walking
  const hu=((f*0.00045)%1);
  for(const E of HERD){const u=hu,e=H0[0]+(H1[0]-H0[0])*u+E.dx+Math.sin(f*0.01+E.ph)*6,n=H0[1]+(H1[1]-H0[1])*u+E.dy;
    E.g.position.copy(v3(e,n,zb(e,n)+0.1));E.g.rotation.y=Math.atan2(H1[1]-H0[1],H1[0]-H0[0]);const d=cp.distanceTo(E.g.position);
    E.g.visible=d<3000&&f>300;E.g.scale.setScalar(Math.min(12,Math.max(1,d*0.014)));
    E.g.userData.legs.forEach((L,i)=>L.rotation.z=0.4*Math.sin(f*0.25*E.sp+E.ph+(i%2?Math.PI:0)+(i>1?Math.PI/2:0)));}
  // bus rides the shuttle leg with the route head, parked at the top afterwards
  {const [a,b]=REVEAL[0];const on=f>=a-10&&f<=b+260;BUS.visible=on;HL.visible=on;
   if(on){const ff=Math.min(Math.max(f,a),b),h=headAt(ff),h2=headAt(Math.min(b,ff+4)),h0=headAt(Math.max(a,ff-4));
     const th=Math.atan2(h2[1]-h0[1],h2[0]-h0[0]);BUS.position.copy(v3(h[0],h[1],zb(h[0],h[1])+0.2));BUS.rotation.y=th;
     const d=cp.distanceTo(BUS.position),s=Math.min(9,Math.max(1,d*0.012));BUS.scale.setScalar(s);
     const fx=Math.cos(th)*7.4*s,fy=Math.sin(th)*7.4*s;HL.position.copy(v3(h[0]+fx,h[1]+fy,zb(h[0],h[1])+1.6*s));HL.scale.setScalar(Math.max(20,d*0.06));
     BUS.children.forEach(c=>{if(c.material&&c.material.opacity!==undefined&&c.geometry.type==='BoxGeometry'&&c.material.color.getHex()===0xfff0b0)c.material.opacity=0.6+0.35*Math.sin(f*0.3)**2;});}}
  for(const b of BBS)b.quaternion.copy(cam.quaternion);};
