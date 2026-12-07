// Silver Larch subdivision: "Larch Loop", 14 homesites around a commons with a skating pond
(function(){const S=window.SL,t=THREE,K=HouseKit,H=S.H;
const C=[-430,90],RX=165,RZ=105,ROT=-.35;
const loop=[];for(let i=0;i<=72;i++){const a=i/72*Math.PI*2,x=Math.cos(a)*RX,z=Math.sin(a)*RZ;loop.push([C[0]+x*Math.cos(ROT)-z*Math.sin(ROT),C[1]+x*Math.sin(ROT)+z*Math.cos(ROT)])}
// collector road from the east roundabout, to the loop
const ent=loop[0];
const coll=S.smooth([[600,-120],[330,-60],[120,40],[-60,70],[-160,60],[ent[0]+40,ent[1]-10],ent],3);
S.coll=coll;S.loop=loop;
// lots: outside the loop, facing in
const lots=[];const NL=14;
for(let i=0;i<NL;i++){const a=(i+.5)/NL*Math.PI*2+.18;if(Math.abs(Math.sin(a/2))<.12)continue;
 const ox=Math.cos(a)*(RX+50),oz=Math.sin(a)*(RZ+50);const x=C[0]+ox*Math.cos(ROT)-oz*Math.sin(ROT),z=C[1]+ox*Math.sin(ROT)+oz*Math.cos(ROT);
 const sx=C[0]+Math.cos(a)*RX*Math.cos(ROT)-Math.sin(a)*RZ*Math.sin(ROT),sz=C[1]+Math.cos(a)*RX*Math.sin(ROT)+Math.sin(a)*RZ*Math.cos(ROT);
 lots.push({x,z,sx,sz,ry:Math.atan2(sx-x,sz-z)})}
S.lots=lots;
// clearings for pads, roads, commons
S.clear=[[C[0],C[1],215]];
lots.forEach(l=>{S.clear.push([l.x,l.z,24]);S.pad(l.x,l.z,20)});
for(const p of S.resample(loop,12))S.clear.push([p[0],p[1],9]);
for(const p of S.resample(coll,12))S.clear.push([p[0],p[1],9]);
lots.forEach(l=>{for(let f=0;f<=1;f+=.25)S.clear.push([l.x+(l.sx-l.x)*f,l.z+(l.sz-l.z)*f,6])});
S.pondC=[C[0]+10,C[1]+5];S.pad(S.pondC[0],S.pondC[1],34);
S.buildSub=()=>{
 const roads=[S.ribbon(coll,7.5,.18,S.asph),S.ribbon(loop,6.5,.18,S.asph)];
 const banks=[S.ribbon(coll,11,.1,S.bank),S.ribbon(loop,10,.1,S.bank)];
 const drives=[];
 // pond
 const pg=new t.CircleGeometry(30,64).rotateX(-Math.PI/2);const pond=new t.Mesh(pg,S.ice);pond.position.set(S.pondC[0],H(S.pondC[0],S.pondC[1])+.12,S.pondC[1]);pond.scale.set(1,1,.62);pond.rotation.y=.4;pond.receiveShadow=true;t&&S.s.add(pond);
 const st=['modern','gable','aframe'],pl=['char','timber','white'];
 const homes=lots.map((l,i)=>{K.reseed(31+i*7);const h=K.makeHouse(st[i%3],pl[(i*2+1)%3]);h.root.position.set(l.x,H(l.x,l.z),l.z);h.root.rotation.y=l.ry;h.root.scale.setScalar(1.45);
  h.root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});S.s.add(h.root);return h});
 S.homes=homes;
 return bt=>{ // build progress 0..1
  const rp=S.ss(0,.22,bt);for(const m of [...roads,...banks])m.geometry.setDrawRange(0,Math.floor(m.userData.n*rp/6)*6);
  drives.forEach(m=>m.geometry.setDrawRange(0,bt>.2?m.userData.n:0));
  homes.forEach((h,i)=>{const o=.18+i/homes.length*.5,d=S.clamp((bt-o)/.28);h.root.visible=d>0;h.pose(d);if(h.glow)h.glow(S.ss(.8,.97,bt))});S.dusk(S.ss(.72,1,bt));
 }};
})();
