const LIFTS=[];
const sm3=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u);};
const LM=c=>new THREE.MeshLambertMaterial({color:c});
// ---- helicopter: red and white light single-engine ship, three-blade main rotor, skids
const HELI=new THREE.Group(),ROT=new THREE.Group(),TROT=new THREE.Group();
{const red=LM(0xd8262c),wht=LM(0xf4f6f8),dark=LM(0x1d2733),glass=new THREE.MeshLambertMaterial({color:0x22384f,emissive:0x0a1420});
  const body=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),red);body.scale.set(2.9,1.35,1.25);body.position.set(0.4,1.9,0);HELI.add(body);
  const belly=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),wht);belly.scale.set(2.6,0.75,1.2);belly.position.set(0.3,1.35,0);HELI.add(belly);
  const cab=new THREE.Mesh(new THREE.SphereGeometry(1,20,14,0,Math.PI*2,0,Math.PI/2),glass);cab.scale.set(1.55,1.05,1.13);cab.position.set(1.75,1.9,0);cab.rotation.z=-0.25;HELI.add(cab);
  const boom=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.42,5.6,10),red);boom.rotation.z=Math.PI/2;boom.position.set(-4.6,2.25,0);HELI.add(boom);
  const fin=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.9,0.12),red);fin.position.set(-7.2,3.0,0);fin.rotation.z=0.35;HELI.add(fin);
  const stab=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.08,2.4),wht);stab.position.set(-6.4,2.3,0);HELI.add(stab);
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,0.8,8),dark);mast.position.set(0.3,3.45,0);HELI.add(mast);
  for(let k=0;k<3;k++){const bl=new THREE.Mesh(new THREE.BoxGeometry(5.3,0.06,0.32),dark);bl.position.set(2.65,0,0);const a=new THREE.Group();a.rotation.y=k*2*Math.PI/3;a.add(bl);ROT.add(a);}
  const disc=new THREE.Mesh(new THREE.CircleGeometry(5.35,40),new THREE.MeshBasicMaterial({color:0x223040,transparent:true,opacity:0.16,depthWrite:false,side:THREE.DoubleSide}));disc.rotation.x=-Math.PI/2;ROT.add(disc);
  ROT.position.set(0.3,3.85,0);HELI.add(ROT);
  for(let k=0;k<2;k++){const bl=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.05,0.16),dark);bl.position.set(0,0,0);const a=new THREE.Group();a.rotation.z=k*Math.PI/2;a.add(bl);TROT.add(a);}
  TROT.position.set(-7.4,2.9,0.25);HELI.add(TROT);
  for(const z of [-1.05,1.05]){const sk=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,4.6,8),dark);sk.rotation.z=Math.PI/2;sk.position.set(0.5,0.1,z);HELI.add(sk);
    for(const x of [-0.6,1.6]){const st=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,1.0,6),dark);st.position.set(x,0.6,z*0.85);st.rotation.x=z>0?0.3:-0.3;HELI.add(st);}}
  HELI.rotation.order='YZX';scene.add(HELI);}
// ---- the guided group: guide in orange, two skiers, one snowboarder
function rider(jacket,pants,helmet,board){const g=new THREE.Group(),b=new THREE.Group();g.add(b);
  const J=LM(jacket),P=LM(pants),H=LM(helmet),K=LM(0x14181f);
  if(board){const bd=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.06,1.6),LM(0xffd23a));bd.position.y=0.04;g.add(bd);b.rotation.y=Math.PI/2;}
  else for(const z of [-0.16,0.16]){const s=new THREE.Mesh(new THREE.BoxGeometry(1.75,0.05,0.11),K);s.position.set(0.1,0.03,z);g.add(s);}
  const leg=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.78,0.5),P);leg.position.set(-0.05,0.45,0);leg.rotation.z=0.25;b.add(leg);
  const tor=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.7,0.56),J);tor.position.set(0.1,1.1,0);tor.rotation.z=-0.45;b.add(tor);
  const pk=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.5,0.22),J);pk.position.set(-0.22,1.15,0);pk.rotation.z=-0.45;b.add(pk);
  const hd=new THREE.Mesh(new THREE.SphereGeometry(0.2,12,10),H);hd.position.set(0.38,1.55,0);b.add(hd);
  const gg=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.09,0.3),LM(0xffa62b));gg.position.set(0.56,1.56,0);b.add(gg);
  for(const z of [-0.36,0.36]){const ar=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.55,0.16),J);ar.position.set(0.32,1.05,z);ar.rotation.z=0.9;b.add(ar);
    if(!board){const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,1.25,5),K);pl.position.set(0.25,0.62,z*1.15);pl.rotation.z=0.5;b.add(pl);}}
  g.rotation.order='YXZ';scene.add(g);return g;}
const CREW=[[0xff7a1a,0x20242c,0xf2f2f2,false],[0x2f8cff,0x1a1f29,0x111111,false],[0xffe14a,0x2a2f3a,0xd23a3a,false],[0x8e44d8,0x2b3340,0xf2f2f2,true]];
const SKIS=[];ROUTE.forEach((sg,i)=>{if(sg.kind!=='ski')return;
  const base=resample(sg.pts.map(([e,n])=>[e,n]),3),Ls=[0];for(let k=1;k<base.length;k++)Ls.push(Ls[k-1]+Math.hypot(base[k][0]-base[k-1][0],base[k][1]-base[k-1][1]));const TOT=Ls[Ls.length-1];
  const R=CREW.map((c,k)=>{const lam=[110,95,120,140][k],A=[16,20,18,24][k],ph=[0,1.9,3.6,5.0][k];
    const P=base.map((p,j)=>{const a=base[Math.max(0,j-3)],b=base[Math.min(base.length-1,j+3)];let dx=b[0]-a[0],dy=b[1]-a[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
      const s=Ls[j],tp=Math.min(1,s/120,(TOT-s)/120),w=A*tp*Math.sin(2*Math.PI*s/lam+ph);return [p[0]-dy*w,p[1]+dx*w,s,Math.cos(2*Math.PI*s/lam+ph)*tp];});
    const tr=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.filter((_,j)=>j%2===0||j===P.length-1).map(q=>v3(q[0],q[1],zb(q[0],q[1])+0.9))),P.length,1.7,5,false);
    const tm=new THREE.Mesh(tr,new THREE.MeshBasicMaterial({color:0x4a5a78,transparent:true,opacity:0.55,depthWrite:false}));tm.visible=false;scene.add(tm);
    return {P,tm,segs:P.length,g:rider(...c)};});
  // the next heli leg tells us when the group climbs back aboard
  const nxt=REVEAL.findIndex((w,j)=>j>i&&ROUTE[j].kind==='heli');SKIS.push({i,w:REVEAL[i],until:nxt>=0?REVEAL[nxt][0]:1e9,R,TOT});});
function heliPose(f){ // returns [pos Vector3, heading, flying 0..1]
  let last=null;
  for(let i=0;i<ROUTE.length;i++){const sg=ROUTE[i],[a,b]=REVEAL[i];
    if(sg.kind==='heli'){const P=sg.pts;
      if(f>=a&&f<=b){const u=sm3((f-a)/(b-a)),k=u*(P.length-1),j=Math.min(P.length-2,Math.floor(k)),q=k-j;
        const p=P[j].map((v,x)=>v+(P[j+1][x]-v)*q),d0=P[Math.max(0,j-2)],d1=P[Math.min(P.length-1,j+3)];
        return [H3(p),Math.atan2(d1[1]-d0[1],d1[0]-d0[0]),Math.min(1,u/0.08,(1-u)/0.08)];}
      if(f<a) return last||[H3(P[0]),Math.atan2(P[5][1]-P[0][1],P[5][0]-P[0][0]),0];
      const e=P.length-1;last=[H3(P[e]),Math.atan2(P[e][1]-P[e-5][1],P[e][0]-P[e-5][0]),0];}
    else{const P=sg.pts,top=P[0],bot=P[P.length-1],h0=a+12,h1=a+80;
      if(f<a) return last;
      const hd=Math.atan2(bot[1]-top[1],bot[0]-top[0]);
      if(f<h0) return [H3([top[0],top[1],top[2]+1.5]),last?last[1]:hd,0.3];
      if(f<=h1){const u=sm3((f-h0)/(h1-h0));const p=[top[0]+(bot[0]-top[0])*u,top[1]+(bot[1]-top[1])*u,top[2]+(bot[2]-top[2])*u+Math.sin(Math.PI*u)*160];
        return [H3(p),hd,Math.min(1,u/0.15,(1-u)/0.15)];}
      last=[H3([bot[0]+40,bot[1]+25,bot[2]+1.5]),hd+0.6,0];
      // land beside the pickup spot, not on the line
      last[0].y=zb(bot[0]+40,bot[1]+25)+1.5;}}
  return last;}
function actors(f,cam){
  const [hp,hd,fly]=heliPose(f);HELI.position.copy(hp);if(fly<0.05){HELI.position.y=Math.max(hp.y,zb(hp.x,-hp.z)+0.3);}
  HELI.rotation.set(0,hd,-0.16*fly);ROT.rotation.y=f*0.62;TROT.rotation.y=f*1.4;
  HELI.scale.setScalar(Math.max(1,cam.distanceTo(hp)*0.0034));
  for(const S of SKIS){const [a,b]=S.w;
    S.R.forEach((r,k)=>{const on=f>=a-2&&f<S.until;r.g.visible=on;r.tm.visible=on;if(!on)return;
      const u=sm3((f-a-k*11)/(b-a)),s=u*S.TOT;let j=0;while(j<r.P.length-2&&r.P[j+1][2]<s)j++;
      const q=Math.min(1,Math.max(0,(s-r.P[j][2])/Math.max(1e-6,r.P[j+1][2]-r.P[j][2]))),A=r.P[j],B=r.P[j+1];
      // waiting riders stand in a row at the landing zone and at the pickup
      let e=A[0]+(B[0]-A[0])*q,n=A[1]+(B[1]-A[1])*q;const st=(u<=0||u>=1);
      if(st){const P0=u<=0?r.P[0]:r.P[r.P.length-1],P1=u<=0?r.P[8]:r.P[r.P.length-9];const dx=P1[0]-P0[0],dy=P1[1]-P0[1],L=Math.hypot(dx,dy)||1;
        e=P0[0]+(-dy/L)*(k-1.5)*9;n=P0[1]+(dx/L)*(k-1.5)*9;}
      const C=r.P[Math.min(r.P.length-1,j+4)],D0=r.P[Math.max(0,j-2)];const th=Math.atan2(C[1]-D0[1],C[0]-D0[0]);
      r.g.position.copy(v3(e,n,zb(e,n)+0.3));r.g.rotation.set(st?0:-0.55*A[3],th,0);
      r.g.scale.setScalar(Math.max(1,cam.distanceTo(r.g.position)*0.0068));
      r.tm.geometry.setDrawRange(0,Math.floor(Math.min(1,Math.max(0,u))*r.segs)*5*6);});}
}
