// Fall landscaping around the Pascal Modern (house-local metres; garden side +z, terrace slab z 10.2-14.5, x 0-18)
window.LAND2=(S,P,G)=>{const t=THREE,K=HouseKit;let rs=23;const R=()=>(rs=rs*16807%2147483647)/2147483647,U=(a,b)=>a+(b-a)*R(),pick=a=>a[Math.floor(R()*a.length)];
 const std=o=>new t.MeshStandardMaterial(o),bx=(w,h,d)=>K.boxGeo(w,h,d);
 const add=(g,m,x,y,z,ry=0,cast=true)=>{const o=new t.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=cast;o.receiveShadow=true;G.add(o);return o};
 const O3=new t.Object3D;
 const lumpy=(det,amp)=>{const g=new t.SphereGeometry(1,det*8,det*6),p=g.attributes.position,v=new t.Vector3;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=1+amp*(Math.sin(v.x*5.1+v.y*3.7)*Math.cos(v.z*4.3-v.y*2.9));v.multiplyScalar(n);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
 const CAMP=(window.CAMKEYS||[]);const nearCam=(x,z,r)=>{for(let i=0;i<CAMP.length-1;i++){const a=CAMP[i],b=CAMP[i+1];for(let k=0;k<=10;k++){const px=a[0]+(b[0]-a[0])*k/10,pz=a[2]+(b[2]-a[2])*k/10;if(Math.hypot(x-px,z-pz)<r)return true}}return false};
 const inst=(geo,mat,L,cast=true)=>{if(!L.length)return;const m=new t.InstancedMesh(geo,mat,L.length);L.forEach((p,i)=>{O3.position.set(p[0],p[1],p[2]);O3.rotation.set(p[6]||0,p[4]||0,p[7]||0);const s=p[3];Array.isArray(s)?O3.scale.set(...s):O3.scale.set(s,s,s);O3.updateMatrix();m.setMatrixAt(i,O3.matrix);m.setColorAt(i,new t.Color(p[5]||'#fff'))});
  m.castShadow=cast;m.receiveShadow=true;G.add(m);return m};
 const W=std({color:'#fff',roughness:.85}),Wf=std({color:'#fff',roughness:.9,flatShading:true});
 const wallS=std({color:'#8f8b86',roughness:.95,map:K.TEX.grit}),cap=std({color:'#6a6661',roughness:.8}),mulch=std({color:'#3a2a1e',roughness:1}),
  gravel=std({color:'#b3a891',roughness:1,map:K.TEX.grit}),pave=std({color:'#6b6b6a',roughness:.75,map:K.TEX.grit}),cedar=std({color:'#5a3d2a',roughness:.6,map:K.TEX.wood}),
  cush=std({color:'#d9d2c6',roughness:.95}),dark=std({color:'#232326',roughness:.5,metalness:.3}),bark=std({color:'#e6e2d8',roughness:.8});
 const glow=std({color:'#fff',emissive:new t.Color('#ffcf98'),emissiveIntensity:0});P.glowM.push(glow);
 const fireM=std({color:'#1a0d07',emissive:new t.Color('#ff7a2a'),emissiveIntensity:0});P.glowM.push(fireM);
 const water=std({color:'#3f7f93',roughness:.08,metalness:.1,emissive:new t.Color('#2a8fb0'),emissiveIntensity:0});P.glowM.push(water);
 const light=(x,y,z,c,d)=>{const l=new t.PointLight(c,0,d,1.8);l.position.set(x,y,z);G.add(l);P.lights.push(l);return l};
 const CX=9,CZ=6,R1=17.5,R2=24,gap=(x,o)=>Math.abs(x-o)<1.5;
 // ---- flagstone path, sitting proud of the lawn
 const path=[[9,14.6],[9.2,17],[8.4,20],[7.2,23],[7.6,26],[9,29.5],[10.5,33.5]],FL=[];
 for(let i=0;i<path.length-1;i++){const a=path[i],b=path[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/.95);for(let k=0;k<n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n;
  FL.push([x+U(-.1,.1),.07,z,[U(1.2,1.5),1,U(.62,.78)],Math.atan2(b[0]-a[0],b[1]-a[1])+U(-.15,.15),pick(['#77746f','#6c6a66','#807c76','#716c65'])])}}
 inst(bx(1,.14,1),Wf,FL);
 // ---- two curved dry-stack walls with a gap for the path
 const WL=[],CL=[];
 const arc=(rad,a0,a1,h,o)=>{const n=Math.ceil((a1-a0)*rad/1.1);for(let k=0;k<n;k++){const a=a0+(a1-a0)*(k+.5)/n,x=CX+Math.cos(a)*rad,z=CZ+Math.sin(a)*rad;if(gap(x,o))continue;const ry=-a+Math.PI/2;
  add(bx(1.16,h,.55),wallS,x,h/2,z,ry);CL.push([x,h+.04,z,[1.22,1,.64],ry,pick(['#6a6661','#5f5b57','#726d67'])])}};
 arc(R1,.2,Math.PI-.2,.75,8.6);arc(R2,.35,Math.PI-.35,.55,7.6);inst(bx(1,.08,1),W,CL);
 // ---- planting: beds at the foot of each wall, foundation beds, meadow
 const SH=[],GR=[],FLW=[],MU=[];
 const shrubC=['#2f4a2a','#3b5a2c','#4a6230','#55603a','#2c4030','#5c6b3a','#3f5530','#2f4a2a','#4a5a36','#7a3a28','#a8822e','#8c5a2c'],grassC=['#bfa978','#b39560','#a88a58','#c8b88a'],flowC=['#6a5590','#c9a43a','#e4ded2','#8a4a5a','#b88a3a'];
 const bed=(x,z)=>{const r=R();if(r<.58)SH.push([x,U(.22,.32),z,[U(.4,.7),U(.35,.55),U(.4,.7)],U(0,6),pick(shrubC)]);
  else if(r<.78){const h=U(.7,1.15),gc=pick(grassC);for(let k=0;k<9;k++)GR.push([x+U(-.15,.15),h/2,z+U(-.15,.15),[.05,h*U(.8,1.1),.05],U(0,6),gc,U(-.3,.3),U(-.3,.3)])}
  else for(let k=0;k<7;k++)FLW.push([x+U(-.35,.35),U(.3,.5),z+U(-.35,.35),U(.06,.1),0,pick(flowC)])};
 for(const [rad,o,w] of[[R1-1.1,8.6,1.7],[R2-1,7.6,1.5],[R2+1.1,7.6,1.4]]){const a0=.18,a1=Math.PI-.18,n=Math.ceil((a1-a0)*rad/.42);
  for(let k=0;k<n;k++){const a=a0+(a1-a0)*k/n,x=CX+Math.cos(a)*rad,z=CZ+Math.sin(a)*rad;if(gap(x,o)||z<9)continue;MU.push([x,.02,z,[.5,1,w],-a+Math.PI/2,'#3a2a1e']);
   for(let j=0;j<2;j++){const d=U(-w*.4,w*.4);bed(x+Math.cos(a)*d+U(-.15,.15),z+Math.sin(a)*d+U(-.15,.15))}}}
 // foundation beds: along the terrace edge, both ends of the house
 for(let x=0.4;x<18;x+=.42){if(gap(x,9))continue;MU.push([x,.02,15.4,[.46,1,1.6],0,'#3a2a1e']);for(let j=0;j<2;j++)bed(x+U(-.15,.15),15.4+U(-.6,.6))}
 for(let z=-1.5;z<14;z+=.42){MU.push([-2.2,.02,z,[1.8,1,.46],0,'#3a2a1e']);bed(-2.2+U(-.6,.6),z);MU.push([19.6,.02,z+1,[1.6,1,.46],0,'#3a2a1e']);if(z<9)bed(19.6+U(-.5,.5),z+1)}
 inst(bx(1,.04,1),mulch,MU,false);
 // native meadow outside the outer wall: grasses, rabbitbrush, sage
 for(let i=0;i<1100;i++){const a=U(-.3,Math.PI+.3),d=U(R2+2.5,46),x=CX+Math.cos(a)*d,z=CZ+Math.sin(a)*d;if(Math.abs(x-10)<1.2&&z>28||nearCam(x,z,7))continue;const r=R();
  if(r<.55){const h=U(.55,.95),gc=pick(['#bfa978','#b39a62','#c8b88a','#a08a5a']);for(let k=0;k<6;k++)GR.push([x+U(-.15,.15),h/2,z+U(-.15,.15),[.05,h*U(.8,1.1),.05],U(0,6),gc,U(-.35,.35),U(-.35,.35)])}
  else if(r<.8)SH.push([x,.25,z,[U(.35,.6),U(.3,.45),U(.35,.6)],U(0,6),pick(['#b8962e','#a88a30','#c2a040'])]);
  else SH.push([x,.24,z,[U(.35,.6),U(.28,.42),U(.35,.6)],U(0,6),pick(['#8d9478','#7f8a6e','#9aa088'])])}
 inst(lumpy(2,.12),W,SH);inst(new t.ConeGeometry(1,1,5),W,GR);inst(new t.SphereGeometry(1,6,4),W,FLW,false);
 // ---- boulders, nestled into the beds
 const BO=[];for(const [x,z,s] of[[-3.5,17.5,1],[-1.8,19,.6],[22,16.5,.9],[23.6,15,.55],[13.5,24.8,.55],[4.2,27.2,.8],[16,31,.9],[-6,26,.9],[26,23,.7],[1,33,.6],[19.5,28.2,.5],[27.5,8,.6],[24.5,-4,.8],[-6.5,-5,.8],[12,16.2,.45],[4.8,16.1,.5]])
  BO.push([x,s*.3,z,[s*U(1,1.5),s*U(.55,.8),s*U(.9,1.3)],U(0,6),pick(['#8a857f','#7e7973','#948f88'])]);
 inst(new t.DodecahedronGeometry(1,0),Wf,BO);
 // ---- aspen groves in fall gold
 const TR=[],CA=[];const gold=['#d8a93a','#cf9a2c','#e2bb4e','#c4902a','#b5a03c','#a89a3e','#d9b048'];
 const aspen=(x,z,h)=>{if(nearCam(x,z,7))return;TR.push([x,h/2,z,[h*.012,h,h*.012],U(0,6),'#e6e2d8']);const cr=h*U(.12,.16),cy=h*.74,tc=pick(gold);
  for(let k=0;k<85;k++){const a=U(0,6.28),d=Math.sqrt(R())*cr,y=cy+U(-h*.24,h*.26)*(1-d/cr*.6);CA.push([x+Math.cos(a)*d,y,z+Math.sin(a)*d,U(.5,1)*h*.034,U(0,6),R()<.7?tc:pick(gold)])}};
 const grove=(cx,cz,n,rad)=>{for(let k=0;k<n;k++){const a=U(0,6.28),d=Math.sqrt(R())*rad;aspen(cx+Math.cos(a)*d,cz+Math.sin(a)*d,U(7.5,12))}};
 grove(-9.5,11,9,2.8);grove(-9,1,7,2.6);grove(28.5,11,8,2.6);grove(30,-2,7,2.6);grove(-22,34,6,2.4);grove(30,38,5,2);
 for(let x=24;x<44;x+=4.5)aspen(x+U(-.4,.4),-3.6+U(-.3,.3),U(7,10));
 inst(new t.CylinderGeometry(.6,1,1,7),bark,TR);inst(lumpy(1,.18),W,CA);
 // ---- motor court on the east end
 add(bx(9,.08,11),pave,26,.04,4,0,false);
 // ---- terrace living: hot tub, loungers; fire pit on gravel below the walls
 add(bx(2.4,.55,2.4),cedar,15.8,.3,12.4);add(bx(2.1,.08,2.1),water,15.8,.56,12.4,0,false);light(15.8,.9,12.4,'#7fd6ff',4);
 for(const x of[3.2,5]){add(bx(.75,.28,1.9),cedar,x,.19,12.5);add(bx(.7,.12,1.3),cush,x,.38,12.8);const b=add(bx(.7,.12,.7),cush,x,.6,11.85);b.rotation.x=-.9}
 const FP=[4.4,21.4];add(new t.CylinderGeometry(3.3,3.3,.05,32),gravel,FP[0],.03,FP[1],0,false);
 add(new t.CylinderGeometry(1,1.05,.45,20),wallS,FP[0],.23,FP[1]);add(new t.CylinderGeometry(.78,.78,.05,20),fireM,FP[0],.47,FP[1],0,false);light(FP[0],1.1,FP[1],'#ff8a3c',9);
 for(const a of[.5,2.6]){const x=FP[0]+Math.cos(a)*2.1,z=FP[1]+Math.sin(a)*2.1;add(bx(2,.42,.5),cedar,x,.21,z,-a+Math.PI/2)}
 // ---- path lights and grove uplights
 for(const [x,z] of[[10.1,17],[7.6,21.5],[8.5,25.5],[10.4,29.5],[8.1,16.2],[6.3,24]]){add(bx(.12,.55,.12),dark,x,.28,z);add(bx(.13,.08,.13),glow,x,.6,z,0,false)}
 light(9.2,.7,19,'#ffcf98',5);light(8,.7,27,'#ffcf98',5);light(-9.5,.5,11,'#ffe2bf',10);light(28.5,.5,11,'#ffe2bf',10);
};
// Fall ground: lawn inside the walls, golden meadow, darker forest floor, a dusting on the high peaks
window.FALLGROUND=(S,O,cs,sn)=>{const tg=S.terr.geometry,p=tg.attributes.position,nm=tg.attributes.normal,col=tg.attributes.color,ss=S.ss,f=S.fbm;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=p.getY(i),ny=nm.getY(i);
  const lx=(x-O[0])*cs-(z-O[1])*sn,lz=(x-O[0])*sn+(z-O[1])*cs,d=Math.hypot(lx-9,lz-6);
  const n=f(x*.05,z*.05,3),n2=f(x*.012+3,z*.012,3);
  let c=[.55,.50,.30].map((v,k)=>v*(1-n2)+[.38,.43,.25][k]*n2).map(v=>v*(.88+.24*n));
  const fm=S.forestMask(x,z);c=c.map((v,k)=>v*(1-fm*.8)+[.19,.21,.14][k]*fm*.8);
  const rock=ss(.80,.62,ny)*(.6+.4*f(x*.02,z*.02,3));c=c.map((v,k)=>v*(1-rock)+[.42,.40,.38][k]*rock);
  const sw=ss(640,780,h+60*f(x*.01,z*.01,2));c=c.map(v=>v*(1-sw)+.94*sw);
  const lawn=1-ss(R2l,R2l+1.2,d);c=c.map((v,k)=>v*(1-lawn)+[.24,.40,.14][k]*(.9+.16*n)*lawn);
  col.setXYZ(i,c[0],c[1],c[2])}
 col.needsUpdate=true};
var R2l=23.6;
