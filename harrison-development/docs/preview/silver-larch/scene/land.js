// Landscaping around the Pascal Modern (house-local metres; garden side is +z, terrace slab z 10.2-14.5)
window.LAND=(S,P,G)=>{const t=THREE,K=HouseKit;let rs=11;const R=()=>(rs=rs*16807%2147483647)/2147483647,U=(a,b)=>a+(b-a)*R();
 const std=o=>new t.MeshStandardMaterial(o),bx=(w,h,d)=>K.boxGeo(w,h,d);
 const add=(g,m,x,y,z,ry=0,cast=true)=>{const o=new t.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=cast;o.receiveShadow=true;G.add(o);return o};
 const stoneT=K.TEX.stone;
 const flag=std({color:'#7d7a76',roughness:.85,map:K.TEX.grit}),wallS=std({color:'#8a8784',roughness:.95,map:K.TEX.grit}),cap=std({color:'#5f5a55',roughness:.7}),
  snow=std({color:'#f4f6fa',roughness:.8}),rock=std({color:'#86817b',roughness:.95,flatShading:true}),bark=std({color:'#e4e0d6',roughness:.8}),
  barkD=std({color:'#3b3631',roughness:.9}),twig=std({color:'#8a7f72',roughness:.9}),dark=std({color:'#232326',roughness:.5,metalness:.3}),
  pave=std({color:'#5b5d60',roughness:.75,map:K.TEX.grit}),cedar=std({color:'#5a3d2a',roughness:.6,map:K.TEX.wood}),cush=std({color:'#d9d2c6',roughness:.95});
 const glow=std({color:'#fff',emissive:new t.Color('#ffcf98'),emissiveIntensity:0});P.glowM.push(glow);
 const fireM=std({color:'#1a0d07',emissive:new t.Color('#ff7a2a'),emissiveIntensity:0});P.glowM.push(fireM);
 const water=std({color:'#3f7f93',roughness:.08,metalness:.1,emissive:new t.Color('#2a8fb0'),emissiveIntensity:0});P.glowM.push(water);
 const light=(x,y,z,c,d)=>{const l=new t.PointLight(c,0,d,1.8);l.position.set(x,y,z);G.add(l);P.lights.push(l);return l};
 // ---- flagstone path from the terrace steps out to the lower garden
 const path=[[9,14.6],[9.2,17],[8.4,20],[7.2,23],[7.6,26],[9,29.5],[10.5,33]];
 const pts=[];for(let i=0;i<path.length-1;i++){const a=path[i],b=path[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/.95);for(let k=0;k<n;k++)pts.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,Math.atan2(b[0]-a[0],b[1]-a[1])])}
 pts.forEach(([x,z,r])=>add(bx(U(1.2,1.5),.08,U(.6,.75)),flag,x+U(-.12,.12),.04,z,r+U(-.15,.15)));
 // ---- curved dry-stack walls (two terraces) with a gap for the path, snow on the caps
 const arc=(cx,cz,rad,a0,a1,h,skip)=>{const n=Math.ceil((a1-a0)*rad/1.1);for(let k=0;k<n;k++){const a=a0+(a1-a0)*(k+.5)/n,x=cx+Math.cos(a)*rad,z=cz+Math.sin(a)*rad;if(skip(x,z))continue;const ry=-a+Math.PI/2;
  add(bx(1.16,h,.55),wallS,x,h/2,z,ry);add(bx(1.2,.07,.62),cap,x,h+.035,z,ry);add(bx(1.18,.05,.58),snow,x,h+.095,z,ry)}};
 arc(9,6,17.5,.2,Math.PI-.2,.75,(x,z)=>Math.abs(x-8.6)<1.4);
 arc(9,6,24,.35,Math.PI-.35,.55,(x,z)=>Math.abs(x-7.6)<1.4);
 // ---- boulders, snow-capped
 const boulder=(x,z,s)=>{const g=new t.DodecahedronGeometry(s,0);const m=add(g,rock,x,s*.35,z,U(0,6));m.scale.set(U(1,1.5),U(.55,.8),U(.9,1.3));
  const c=add(new t.SphereGeometry(s*.8,9,6,0,6.283,0,1.1),snow,x,s*.35+s*.42*m.scale.y,z);c.scale.set(m.scale.x*.9,.35,m.scale.z*.9)};
 for(const [x,z,s] of[[-3.5,17],[-1.8,18.6,.6],[22,16.5],[23.6,15,.55],[13.5,24.5,.5],[4.2,27],[16,31],[-6,25],[26,23,.7],[1,33,.6],[19.5,27.5,.5],[-8,10],[27,9,.6],[24.5,-4,.8],[-6.5,-5]])boulder(x,z,s||U(.7,1.1));
 // ---- aspen groves: bare winter trunks, a few branches
 const aspen=(x,z,h)=>{const r=h*.018;add(new t.CylinderGeometry(r*.6,r,h,7),bark,x,h/2,z,U(0,6));
  for(let k=0;k<7;k++){const y=h*U(.55,.95),l=h*U(.12,.26),a=U(0,6.28),b=new t.Mesh(new t.CylinderGeometry(.015,.04,l,4),twig);b.castShadow=true;
   b.position.set(x+Math.cos(a)*l*.35,y+l*.4,z+Math.sin(a)*l*.35);b.rotation.set(Math.sin(a)*.75,0,-Math.cos(a)*.75);G.add(b)}};
 const grove=(cx,cz,n,rad)=>{for(let k=0;k<n;k++){const a=U(0,6.28),d=Math.sqrt(R())*rad;aspen(cx+Math.cos(a)*d,cz+Math.sin(a)*d,U(7,11.5))}};
 grove(-9.5,11,8,2.6);grove(28.5,11,7,2.4);grove(-9,1,6,2.6);grove(30,-2,6,2.6);
 // ---- motor court and drive on the east end
 add(bx(9,.06,11),pave,26,.03,4,0,false);
 for(const z of[-1.3,9.3])add(bx(9,.05,.4),snow,26,.07,z,0,false);
 // ---- terrace living: hot tub, loungers, fire pit below the walls
 add(bx(2.4,.55,2.4),cedar,15.8,.3,12.4);add(bx(2.1,.08,2.1),water,15.8,.56,12.4,0,false);light(15.8,.9,12.4,'#7fd6ff',4);
 for(const x of[3.2,5])(()=>{add(bx(.75,.28,1.9),cedar,x,.19,12.5);add(bx(.7,.12,1.3),cush,x,.38,12.8);const b=add(bx(.7,.12,.7),cush,x,.6,11.85);b.rotation.x=-.9})();
 const FP=[4.6,21.2];add(new t.CylinderGeometry(1,1.05,.45,20),wallS,FP[0],.22,FP[1]);add(new t.CylinderGeometry(.78,.78,.05,20),fireM,FP[0],.46,FP[1],0,false);
 light(FP[0],1.1,FP[1],'#ff8a3c',9);
 for(const a of[.5,2.6]){const x=FP[0]+Math.cos(a)*2.1,z=FP[1]+Math.sin(a)*2.1;add(bx(2,.42,.5),cedar,x,.21,z,-a+Math.PI/2)}
 // ---- path lights
 for(const [x,z] of[[10.1,17],[7.6,21.5],[8.5,25.5],[10.4,29.5],[8.1,16.2],[6.3,24]]){add(bx(.12,.55,.12),dark,x,.28,z);add(bx(.13,.08,.13),glow,x,.6,z,0,false)}
 light(9.2,.7,19,'#ffcf98',5);light(8,.7,27,'#ffcf98',5);
 // uplights on the groves
 light(-9.5,.4,11,'#ffe2bf',9);light(28.5,.4,11,'#ffe2bf',9);
};
