{
  // snow-loaded spruce/fir: stacked branch tiers, snow on the upper face of each tier, dark needles at the rim
  const parts=[],TI=[[0.10,0.34,0.30],[0.28,0.29,0.27],[0.45,0.23,0.24],[0.61,0.17,0.21],[0.76,0.11,0.24]];
  const SNOW=new THREE.Color(0.93,0.95,0.99),NEED=new THREE.Color(0.07,0.15,0.10),BARK=new THREE.Color(0.25,0.19,0.14);
  const trunk=new THREE.CylinderGeometry(0.025,0.035,0.2,5,1,true).translate(0,0.1,0).toNonIndexed();
  {const c=new Float32Array(trunk.attributes.position.count*3);for(let i=0;i<c.length;i+=3){c[i]=BARK.r;c[i+1]=BARK.g;c[i+2]=BARK.b;}trunk.setAttribute('color',new THREE.BufferAttribute(c,3));parts.push(trunk);}
  TI.forEach(([y0,r,h],k)=>{const g=new THREE.ConeGeometry(r,h,7,3,true).translate(0,y0+h/2,0).toNonIndexed();
    g.rotateY(k*0.7);const p=g.attributes.position,c=new Float32Array(p.count*3);
    for(let i=0;i<p.count;i++){const f=(p.getY(i)-y0)/h;const s=f<0.34?0.0:f<0.67?0.55:0.94;const col=NEED.clone().lerp(SNOW,s);c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b;}
    g.setAttribute('color',new THREE.BufferAttribute(c,3));parts.push(g);});
  const geo=mergeGeometries(parts.map(g=>{for(const k of Object.keys(g.attributes)) if(!['position','normal','color'].includes(k)) g.deleteAttribute(k);g.computeVertexNormals();return g;}),false);
  const mat=new THREE.MeshLambertMaterial({vertexColors:true});
  const L=[];for(const f of TREEFILES) L.push(...await (await fetch(f)).json());
  // tiles of 600 m so only nearby forest is drawn
  const G=new Map();for(const t of L){const key=Math.floor(t[0]/600)+','+Math.floor(t[1]/600);if(!G.has(key))G.set(key,[]);G.get(key).push(t);}
  const M=new THREE.Matrix4(),q=new THREE.Quaternion(),E=new THREE.Euler(),S=new THREE.Vector3(),C=new THREE.Color();
  let rs=1;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647;};
  for(const [key,T] of G){const mesh=new THREE.InstancedMesh(geo,mat,T.length);let ce=0,cn=0;
    T.forEach(([e,nn,h],k)=>{ce+=e;cn+=nn;const z=zb(e,nn)-1.5,w=h*(0.5+0.18*rnd());
      E.set((rnd()-0.5)*0.08,rnd()*6.28,(rnd()-0.5)*0.08);q.setFromEuler(E);
      M.compose(v3(e,nn,z),q,S.set(w,h,w));mesh.setMatrixAt(k,M);
      const t=0.85+0.2*rnd();mesh.setColorAt(k,C.setRGB(t*0.96,t,t*0.97));});
    mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();scene.add(mesh);TREECH.push({m:mesh,e:ce/T.length,n:cn/T.length});}
}
