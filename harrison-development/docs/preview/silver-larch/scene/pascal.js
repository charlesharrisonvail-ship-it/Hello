// Build a Pascal scene-graph export (nodes/materials) as three.js meshes. S.buildPascal(json,[ox,oz],y0,rotY) -> {group,lights}
(function(){const S=window.SL,t=THREE,K=HouseKit;
const box=(w,h,d)=>K.boxGeo(w,h,d);
function texd(base,col,rep){const m=base.clone();m.needsUpdate=true;m.wrapS=m.wrapT=t.RepeatWrapping;m.repeat.set(rep,rep);m.colorSpace=t.SRGBColorSpace;return m}
S.buildPascal=(J,O,y0,rot)=>{const N=J.nodes,G=new t.Group;G.position.set(O[0],y0,O[1]);G.rotation.y=rot||0;S.s.add(G);
 const lights=[],glowM=[];
 // ---- materials
 const MC={};
 const std=(o)=>new t.MeshStandardMaterial(o);
 const lib={
  'library:siding-woodsiding005':()=>std({color:'#6b4b36',roughness:.8,map:texd(K.TEX.wood,0,.5)}),
  'library:flooring-granite002a':()=>std({color:'#8f8b86',roughness:.85,map:texd(K.TEX.stone,0,.35)})};
 function M(ref,fb){if(!ref)return fb;if(MC[ref])return MC[ref];let m;
  if(lib[ref])m=lib[ref]();else{const id=ref.replace('scene:','');const e=J.materials[id];if(!e)return fb;const p=e.material.properties||{},tx=(e.material.texture||{});
   const o={color:p.color||'#ccc',roughness:p.roughness??.9,metalness:p.metalness??0};
   const u=JSON.stringify(tx);if(/rock|stone/.test(u)){o.map=texd(K.TEX.stone,0,.35);if((p.color||'#fff').toLowerCase()==='#ffffff')o.color='#97938d'}else if(/plank|wood/.test(u))o.map=texd(K.TEX.wood,0,.5);
   m=std(o)}
  MC[ref]=m;return m}
 const white=std({color:'#ece7df',roughness:.92}),floorWood=std({color:'#6e5846',roughness:.55,map:texd(K.TEX.wood,0,.8)});
 const ceilM=std({color:'#f1ede6',roughness:.95,side:t.DoubleSide});const glass=std({color:'#8fa6b0',roughness:.05,metalness:.2,transparent:true,opacity:.18,depthWrite:false,side:t.DoubleSide});
 const frame=std({color:'#1c1c1e',roughness:.5,metalness:.4});
 // ---- levels: stacked by index
 const lv=Object.values(N).filter(n=>n.type==='level').sort((a,b)=>a.level-b.level);const LB={};let acc=0;for(const l of lv){LB[l.id]=acc;acc+=l.height}
 const base=n=>{let p=n;while(p&&p.type!=='level')p=N[p.parentId];return p?LB[p.id]:0};
 // centroid of each level's zones (interior side test)
 const cen={};for(const l of lv){const zs=Object.values(N).filter(n=>n.type==='zone'&&n.parentId===l.id);let x=0,z=0,c=0;zs.forEach(zn=>zn.polygon.forEach(p=>{x+=p[0];z+=p[1];c++}));cen[l.id]=c?[x/c,z/c]:null}
 const add=(geo,mat,x,y,z,ry=0,cast=true)=>{const m=new t.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=cast;m.receiveShadow=true;G.add(m);return m};
 // ---- walls with openings
 for(const w of Object.values(N).filter(n=>n.type==='wall')){
  const yb=base(w),[ax,az]=w.start,[bx,bz]=w.end,L=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/L,dz=(bz-az)/L,ang=Math.atan2(-dz,dx),T=w.thickness||.2,Hh=w.height||3;
  let nx=-dz,nz=dx;const c=cen[w.parentId]||[0,0];const mx=(ax+bx)/2,mz=(az+bz)/2;const inside=((c[0]-mx)*nx+(c[1]-mz)*nz)>0; // +n side interior?
  const ops=(w.children||[]).map(id=>N[id]).filter(o=>o&&(o.type==='window'||o.type==='door'));
  const P=(u,v)=>[ax+dx*u,yb+v,az+dz*u];
  const piece=(u0,u1,v0,v1,matI,matE)=>{if(u1-u0<.01||v1-v0<.01)return;const g=box(u1-u0,v1-v0,T);
   // box faces: +x,-x,+y,-y,+z(local normal side),-z ; local +z maps to world normal n rotated: we orient with rotation ang, so local +z = (-dz?) compute
   const mats=[matE,matE,matE,matE,matE,matE];const pz=inside?0:1;mats[inside?4:5]=matI; // local +z == world n when rotY=ang
   const [x,y,z]=P((u0+u1)/2,(v0+v1)/2);add(g,mats,x,y,z,ang)};
  if(w.wallType==='curtain'||(w.curtainWall&&w.slots&&w.slots['curtain-frame'])){
   const fr=M(w.slots['curtain-frame'],frame);
   const gp=new t.Mesh(new t.PlaneGeometry(L,Hh),glass);const [x,y,z]=P(L/2,Hh/2);gp.position.set(x,y,z);gp.rotation.y=ang;gp.renderOrder=2;G.add(gp);
   const ncol=Math.max(1,Math.round(L/2));const doorU=ops.map(o=>[o.position[0]-o.width/2,o.position[0]+o.width/2]);
   for(let i=0;i<=ncol;i++){const u=L*i/ncol;if(doorU.some(([a,b])=>u>a+.05&&u<b-.05))continue;const [x2,y2,z2]=P(u,Hh/2);add(box(.07,Hh,.14),fr,x2,y2,z2,ang)}
   for(const v of [0.03,Hh-.04]){const [x2,y2,z2]=P(L/2,v);add(box(L,.08,.14),fr,x2,y2,z2,ang)}
   {const v=Hh*.5+.4;const segs=[[0,L]];doorU.forEach(([a,b])=>{const s=segs.pop();segs.push([s[0],a],[b,s[1]])});segs.forEach(([a,b])=>{if(b-a>.1){const [x2,y2,z2]=P((a+b)/2,v);add(box(b-a,.05,.1),fr,x2,y2,z2,ang)}})}
  }else{
   const mI=M(w.slots&&w.slots.a,white),mE=M(w.slots&&w.slots.b,white);
   const cuts=ops.map(o=>{const u=o.position[0],h=o.height,cy=o.position[1];return [u-o.width/2,u+o.width/2,cy-h/2,cy+h/2]}).sort((a,b)=>a[0]-b[0]);
   let u=0;for(const [u0,u1,v0,v1] of cuts){piece(u,u0,0,Hh,mI,mE);piece(u0,u1,0,Math.max(0,v0),mI,mE);piece(u0,u1,v1,Hh,mI,mE);u=u1}piece(u,L,0,Hh,mI,mE)}
  // openings
  for(const o of ops){const u=o.position[0],W=o.width,h=o.height,cy=o.position[1],fm=M(o.slots&&o.slots.frame,frame);
   const fpc=(uu,vv,ww,hh,dd=.1)=>{const [x,y,z]=P(uu,vv);add(box(ww,hh,dd),fm,x,y,z,ang)};
   const ft=.06;fpc(u,cy-h/2+ft/2,W,ft);fpc(u,cy+h/2-ft/2,W,ft);fpc(u-W/2+ft/2,cy,ft,h);fpc(u+W/2-ft/2,cy,ft,h);
   if(o.type==='window'||o.doorType==='sliding'){const gp=new t.Mesh(new t.PlaneGeometry(W-ft*2,h-ft*2),glass);const [x,y,z]=P(u,cy);gp.position.set(x,y,z);gp.rotation.y=ang;gp.renderOrder=2;G.add(gp);
    const nl=o.doorType==='sliding'?(o.leafCount||2):Math.max(1,Math.round(W/2.2));for(let i=1;i<nl;i++)fpc(u-W/2+W*i/nl,cy,.05,h,.08)}
   else{const pm=M(o.slots&&o.slots.panel,o.doorCategory==='interior'?white:frame);const [x,y,z]=P(u,cy);const d=add(box(W-ft*2,h-ft*2,.05),pm,x,y,z,ang);
    if(o.name==='Pivot entry door'){d.material=std({color:'#3a2a20',roughness:.6,map:texd(K.TEX.wood,0,.6)});const [x2,y2,z2]=P(u+W*.3,cy);add(box(.04,1.4,.16),frame,x2,y2,z2,ang)}
    else if(o.doorCategory==='interior'){d.visible=false}}}
 }
 // ---- slabs / floors / ceilings
 const ext=(poly,th,mat,y)=>{const sh=new t.Shape(poly.map(([x,z])=>new t.Vector2(x,-z)));const g=new t.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false});g.rotateX(-Math.PI/2);
  const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i),uv.getY(i));const m=new t.Mesh(g,mat);m.position.y=y;m.castShadow=m.receiveShadow=true;G.add(m);return m};
 let slabK=0;for(const s of Object.values(N).filter(n=>n.type==='slab')){const yb=base(s),top=yb+(s.elevation||0)+(slabK++)*.008,th=s.thickness||.2;const sl=s.slots||{};
  const side=M(sl.side||sl.edge,white),surf=sl.surface?M(sl.surface,floorWood):floorWood;
  const m=ext(s.polygon,th,[surf,side],top-th);if(yb>0&&!sl.surface&&s.name==='Floor plate')m.material=[floorWood,side];}
 for(const c of Object.values(N).filter(n=>n.type==='ceiling')){const yb=base(c),hh=Math.max(...Object.values(N).filter(w=>w.type==='wall'&&w.parentId===c.parentId).map(w=>w.height||3));
  const sh=new t.Shape(c.polygon.map(([x,z])=>new t.Vector2(x,-z)));const g=new t.ShapeGeometry(sh);g.rotateX(-Math.PI/2);const m=new t.Mesh(g,ceilM);m.position.y=yb+hh-.01;m.receiveShadow=true;G.add(m);
  // cut holes for floor openings are ignored except the stair (draw nothing over it)
 }
 // stair opening: knock a hole by overlaying nothing; instead skip ceiling over stair by drawing ceiling pieces later (kept simple)
 // ---- roof
 for(const r of Object.values(N).filter(n=>n.type==='roof')){const yb=base(r);for(const sid of r.children||[]){const g=N[sid];if(!g||g.type!=='roof-segment')continue;
  const W=(g.width||17)+g.overhang*2,D=g.depth+g.overhang*2,th=Math.max(.25,g.deckThickness||.1);
  add(box(W,th,D),[M(r.wallMaterialPreset,frame),M(r.wallMaterialPreset,frame),M(r.topMaterialPreset,frame),white,M(r.wallMaterialPreset,frame),M(r.wallMaterialPreset,frame)],r.position[0],yb+th/2,r.position[2]);
  add(box(W-.1,.18,D-.1),std({color:window.SEASON==='fall'?'#4b4946':'#f2f4f8',roughness:.85}),r.position[0],yb+th+.09,r.position[2]);
  add(box(W+.04,.32,D+.04),M(r.wallMaterialPreset,frame),r.position[0],yb+th/2-.05,r.position[2]).scale.set(1,1,1)}}
 // ---- stair
 for(const s of Object.values(N).filter(n=>n.type==='stair')){const yb=base(s),sg=N[(s.children||[])[0]]||{};const n=s.stepCount||16,len=sg.length||5,hh=sg.height||3.5,Wd=s.width||1.1;const tm=floorWood;
  for(let i=0;i<n;i++){const y=yb+hh*(i+1)/n,z=s.position[2]+len*(i+.5)/n;add(box(Wd,.06,len/n+.02),tm,s.position[0],y-.03,z)}
  const str=add(box(.06,.06,Math.hypot(len,hh)),frame,s.position[0]+Wd/2+.02,yb+hh/2+.9,s.position[2]+len/2);str.rotation.x=-Math.atan2(hh,len);
  const gp=new t.Mesh(new t.PlaneGeometry(Math.hypot(len,hh),.9),glass);gp.position.set(s.position[0]+Wd/2+.02,yb+hh/2+.45,s.position[2]+len/2);gp.rotation.set(-Math.atan2(hh,len),Math.PI/2,0,'YXZ');G.add(gp)}
 // ---- fences (glass railings)
 for(const f of Object.values(N).filter(n=>n.type==='fence')){const yb=base(f),[ax,az]=f.start,[bx,bz]=f.end,L=Math.hypot(bx-ax,bz-az),ang=Math.atan2(-(bz-az),bx-ax),h=f.height||1;
  add(box(L,.05,.08),frame,(ax+bx)/2,yb+h,(az+bz)/2,ang);const gp=new t.Mesh(new t.PlaneGeometry(L,h-.1),glass);gp.position.set((ax+bx)/2,yb+h/2,(az+bz)/2);gp.rotation.y=ang;G.add(gp)}
 // ---- columns (stone chimney)
 for(const c of Object.values(N).filter(n=>n.type==='column')){const yb=base(c),w=c.width||1,h=c.height||3;add(box(w,h,w),M(c.slots&&c.slots.shaft,white),c.position[0],yb+h/2,c.position[2]);add(box(w+.15,.12,w+.15),M(c.slots&&c.slots.shaft,white),c.position[0],yb+h+.06,c.position[2])}
 // ---- items: bands and ceiling lights
 for(const it of Object.values(N).filter(n=>n.type==='item')){const yb=base(it),d=it.asset.dimensions;
  if(it.asset.category==='light'){const lb=it.parentId&&N[it.parentId]&&N[it.parentId].type==='ceiling'?(Math.max(...Object.values(N).filter(w=>w.type==='wall'&&w.parentId===N[it.parentId].parentId).map(w=>w.height||3))):3;
   const y=base(N[it.parentId]||it)+lb-.05;const gm=std({color:'#fff',emissive:new t.Color('#ffd9a8'),emissiveIntensity:0});glowM.push(gm);add(new t.CylinderGeometry(.09,.09,.03,16),gm,it.position[0],y,it.position[2],0,false);
   const pl=new t.PointLight('#ffcf9a',0,14,1.6);pl.position.set(it.position[0],y-.3,it.position[2]);G.add(pl);lights.push(pl)}
  else if(it.asset.category==='trim'&&d[0]>3&&d[2]>3){const mm=M(Object.values(it.slots||{})[0],frame),y=yb+it.position[1]+d[1]/2,[cx,,cz]=it.position,e=.14;
   add(box(d[0],d[1],e),mm,cx,y,cz-d[2]/2+e/2);add(box(d[0],d[1],e),mm,cx,y,cz+d[2]/2-e/2);add(box(e,d[1],d[2]),mm,cx-d[0]/2+e/2,y,cz);add(box(e,d[1],d[2]),mm,cx+d[0]/2-e/2,y,cz)}
  else{add(box(d[0],d[1],d[2]),M(Object.values(it.slots||{})[0],frame),it.position[0],yb+it.position[1]+d[1]/2,it.position[2])}}
 G.updateMatrixWorld(true);
 return {group:G,lights,glowM,glass,white,frame,floorWood,M,base,LB}};
})();
