// Silver Larch base village: main street, resort hotel, gondola
(function(){const S=window.SL,t=THREE,K=HouseKit,H=S.H;
const VC=[330,-380],VY=S.raw(VC[0],VC[1]);
S.pad(VC[0],VC[1],150,VY);
S.clear=(S.clear||[]).concat([[VC[0],VC[1],95]]);{const A=[392,-448],B=[232,-300],L=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let s=0;s<330;s+=15){const f=(L+s)/L;S.clear.push([A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,28+s*.12])}}
const BAY=6,FH=3.6;
function bayTex(kind,lit,seed){return K.paint(512,(g,n)=>{const W4=n,H2=n*(2*FH)/(4*BAY);g.canvas.height=Math.round(H2);rs2=seed;
 const r2=()=>(rs2=rs2*16807%2147483647)/2147483647;
 for(let by=0;by<2;by++)for(let bx=0;bx<4;bx++){g.save();g.translate(bx*W4/4,by*H2/2);const w=W4/4,h=H2/2,on=kind==='store'||r2()<.58;
 if(kind==='store'){g.fillStyle=lit?'#000':'#4d4a47';g.fillRect(0,0,w,h);if(!lit)for(let i=0;i<10;i++){g.fillStyle=`rgba(${80+r2()*60|0},${78+r2()*50|0},${70+r2()*40|0},.5)`;g.fillRect(r2()*w,r2()*h,10+r2()*16,4+r2()*6)}
  g.fillStyle=lit?'#fff':'#2c3640';g.fillRect(w*.1,h*.18,w*.8,h*.72);g.fillStyle=lit?'#000':'#1c1f22';g.fillRect(w*.49,h*.18,w*.02,h*.72);g.fillRect(w*.1,h*.15,w*.8,h*.05);g.restore();continue}
 g.fillStyle=lit?'#000':(kind==='timber'?'#4a3a2e':'#cfc6b6');g.fillRect(0,0,w,h);
 if(!lit&&kind==='timber')for(let x=0;x<w;x+=5){g.fillStyle=`rgba(0,0,0,${.08+r2()*.12})`;g.fillRect(x,0,1,h);g.fillStyle=`rgba(255,220,180,${r2()*.08})`;g.fillRect(x+1,0,3,h)}
 g.fillStyle=lit?(on?'#fff':'#000'):'#26303a';g.fillRect(w*.22,h*.16,w*.56,h*.66);
 if(!lit){g.fillStyle='#1d1a17';g.fillRect(w*.2,h*.14,w*.6,h*.03);g.fillRect(w*.2,h*.82,w*.6,h*.04);g.fillRect(w*.495,h*.16,w*.01,h*.66);g.fillStyle='rgba(180,200,220,.18)';g.fillRect(w*.22,h*.16,w*.25,h*.3)}
 else{g.fillStyle='#000';g.fillRect(w*.495,h*.16,w*.01,h*.66)}
 g.restore()}
})}
let rs2=1;
let fseed=11;function facMat(kind){fseed+=97;const m=bayTex(kind,0,fseed),e=bayTex(kind,1,fseed);for(const x of [m,e]){x.wrapS=x.wrapT=t.RepeatWrapping;x.repeat.set(1/(4*BAY),1/(2*FH));x.colorSpace=t.SRGBColorSpace}
 const mat=new t.MeshStandardMaterial({map:m,emissiveMap:e,emissive:new t.Color('#ffb36b'),emissiveIntensity:0,roughness:.8});return mat}
const M={timber:facMat('timber'),timber2:facMat('timber'),plaster:facMat('plaster'),plaster2:facMat('plaster'),store:facMat('store'),
 snow:new t.MeshStandardMaterial({color:'#eef1f6',roughness:.8}),eave:new t.MeshStandardMaterial({color:'#1f1c1a',roughness:.7}),stone:new t.MeshStandardMaterial({color:'#5a5753',roughness:.9,map:K.TEX.stone}),
 paver:new t.MeshStandardMaterial({color:'#9b958c',roughness:.85,side:t.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),
 glass:new t.MeshStandardMaterial({color:'#9fb4c4',roughness:.1,metalness:.3,emissive:new t.Color('#ffc890'),emissiveIntensity:0}),
 steel:new t.MeshStandardMaterial({color:'#3a3f45',roughness:.5,metalness:.6}),cab:new t.MeshStandardMaterial({color:'#c8ccd0',roughness:.35,metalness:.4})};
M.sign=new t.MeshStandardMaterial({color:'#2b2723',roughness:.5,metalness:.3,emissive:new t.Color('#d9a35c'),emissiveIntensity:0});
const AWN=['#2f3b33','#5a2a28','#2a2f38','#3b3530','#2f3b33','#4a3d2c'].map(c=>new t.MeshStandardMaterial({color:c,roughness:.95,side:t.DoubleSide}));
S.VM=M;
const blds=[];
function roofGeo(w,d,rise){const sh=new t.Shape;sh.moveTo(-d/2-1.2,0);sh.lineTo(0,rise);sh.lineTo(d/2+1.2,0);sh.lineTo(-d/2-1.2,0);
 const g=new t.ExtrudeGeometry(sh,{depth:w+2.4,bevelEnabled:false});g.translate(0,0,-(w+2.4)/2);g.rotateY(Math.PI/2);return g}
function bld(x,z,w,d,fl,rot,kind,o){const grp=new t.Group;grp.position.set(x,VY,z);grp.rotation.y=rot;S.s.add(grp);
 const floors=[];for(let f=0;f<fl;f++){const k=f===0?'store':kind;const m=new t.Mesh(K.boxGeo(w,FH,d),M[f===0?'store':(k+((f+blds.length)%2?'2':''))]);m.position.y=FH*f+FH/2;m.castShadow=m.receiveShadow=true;grp.add(m);floors.push(m)}
 {const aw=[];const col=AWN[(blds.length*3)%AWN.length];const nb=Math.floor(w/BAY);for(let i=0;i<nb;i++){const bx=-w/2+(w-nb*BAY)/2+BAY*(i+.5);const a=new t.Mesh(K.boxGeo(BAY*.86,.1,2.3),col);a.position.set(bx,FH*.86,d/2+1.05);a.rotation.x=.38;a.castShadow=true;const v=new t.Mesh(K.boxGeo(BAY*.86,.38,.06),col);v.position.set(bx,FH*.86-.62,d/2+2.13);aw.push(a,v)}
  const bs=new t.Mesh(K.boxGeo(.1,1,1.15),M.sign);bs.position.set(-w/2+1.6,FH*1.25,d/2+.8);const br=new t.Mesh(K.boxGeo(.06,.06,1.5),M.eave);br.position.set(-w/2+1.6,FH*1.25+.56,d/2+.75);aw.push(bs,br);
  aw.forEach(m=>grp.add(m));floors[0].userData.extra=aw}
 const rise=d*.42,roof=new t.Mesh(roofGeo(w,d,rise),M.snow);roof.position.y=FH*fl;roof.castShadow=roof.receiveShadow=true;grp.add(roof);
 const eave=new t.Mesh(K.boxGeo(w+2.6,.45,d+2.6),M.eave);eave.position.y=FH*fl-.1;eave.castShadow=true;grp.add(eave);
 // dormers
 const dm=[];if(w>18)for(let i=-1;i<=1;i+=2){const g=new t.Mesh(roofGeo(4,5,2.2),M.snow);g.rotation.y=Math.PI/2;g.position.set(i*w/4,FH*fl+rise*.35,d/2-1);const b=new t.Mesh(K.boxGeo(4,2.6,4),M[kind]);b.position.set(i*w/4,FH*fl+rise*.35-1.1+1.3,d/2-2);grp.add(b,g);dm.push(b,g)}
 // balconies on upper floors, chimneys
 for(let f=1;f<fl;f++)for(let i=0;i<Math.floor(w/BAY);i++){if((i+f)%2)continue;const bx=-w/2+BAY*(i+.5);const sl=new t.Mesh(K.boxGeo(BAY*.7,.25,1.6),M.eave);sl.position.set(bx,FH*f,d/2+.8);const rl=new t.Mesh(K.boxGeo(BAY*.7,1,.08),M.eave);rl.position.set(bx,FH*f+.6,d/2+1.55);grp.add(sl,rl);floors[f].userData.extra=(floors[f].userData.extra||[]).concat([sl,rl])}
 const ch=new t.Mesh(K.boxGeo(1.6,rise+2.5,1.6),M.stone);ch.position.set(w*.3,FH*fl+(rise+2.5)/2,-d*.15);ch.castShadow=true;grp.add(ch);dm.push(ch);
 S.clear.push([x,z,Math.max(w,d)*.62]);
 blds.push({grp,floors,roof:[roof,eave,...dm],o})}
S.buildVillage=()=>{
 // main street: from gondola plaza (NE) down to the SW
 const A=[392,-448],B=[232,-300],ux=(B[0]-A[0]),uz=(B[1]-A[1]),L=Math.hypot(ux,uz),dx=ux/L,dz=uz/L,nx=-dz,nz=dx,rot=Math.atan2(dx,dz)+Math.PI/2;
 const street=S.ribbon([A,B],20,.22,M.paver);
 const lampM=new t.MeshStandardMaterial({color:'#2a2622',emissive:new t.Color('#ffc27a'),emissiveIntensity:0}),lamps=[];
 for(let s2=6;s2<L;s2+=16)for(const sd of [-1,1]){const x=A[0]+dx*s2+nx*7.5*sd,z=A[1]+dz*s2+nz*7.5*sd;const p=new t.Mesh(new t.CylinderGeometry(.08,.1,4,6),M.eave);p.position.set(x,VY+2,z);const b=new t.Mesh(new t.SphereGeometry(.32,10,8),lampM);b.position.set(x,VY+4.1,z);S.s.add(p,b);lamps.push(p,b)}
 S.lampM=lampM;const plaza=new t.Mesh(new t.CircleGeometry(34,48).rotateX(-Math.PI/2),M.paver);plaza.position.set(A[0]+dx*-6,VY+.24,A[1]+dz*-6);plaza.receiveShadow=true;S.s.add(plaza);
 const kinds=['timber','plaster','timber','timber','plaster','timber','plaster'];let k=0;
 for(const side of [-1,1]){let s=14;while(s<L-16){const w=S.U(20,30),d=S.U(16,20),fl=3+((k*5)%3===0?1:0),off=10+d/2+.5;
   const cx=A[0]+dx*(s+w/2)+nx*off*side,cz=A[1]+dz*(s+w/2)+nz*off*side;
   bld(cx,cz,w,d,fl,rot+(side>0?0:Math.PI),kinds[k%7],.05+ (s/L)*.45+(side>0?.04:0));k++;s+=w+S.U(4,8)}}
 // resort hotel: two wings around a court, facing the slopes
 const hx=470,hz=-330;
 for(const [a,b,w,d,f,r,k,o] of [[0,0,30,22,6,0,'timber',.3],[27,4,24,20,5,0,'plaster',.32],[-27,4,24,20,5,0,'plaster',.32],[46,24,22,20,4,1,'timber',.36],[-46,24,22,20,4,1,'timber',.36]])bld(hx+dx*a+nx*b,hz+dz*a+nz*b,w,d,f,rot+Math.PI+(r?Math.PI/2:0),k,o);
 {const hb=blds[blds.length-5],g=hb.grp,dd=22,cm=[];const can=new t.Mesh(K.boxGeo(14,.6,9),M.eave);can.position.set(0,4.6,dd/2+5);const cl=new t.Mesh(K.boxGeo(13.4,.08,8.4),M.glass);cl.position.set(0,4.28,dd/2+5);cm.push(can,cl);
  for(const [px,pz] of [[-6,dd/2+8.8],[6,dd/2+8.8],[-6,dd/2+1.6],[6,dd/2+1.6]]){const c=new t.Mesh(K.boxGeo(.7,4.3,.7),M.stone);c.position.set(px,2.15,pz);c.castShadow=true;cm.push(c)}
  const cs=new t.Mesh(K.boxGeo(14.2,.5,9.2),M.snow);cs.position.set(0,5.1,dd/2+5);cm.push(cs);cm.forEach(m=>{m.castShadow=true;g.add(m)});hb.roof.push(...cm)}
 const cafe=[],umbM=[new t.MeshStandardMaterial({color:'#e8e1d3',roughness:.9,side:t.DoubleSide}),new t.MeshStandardMaterial({color:'#2f3b33',roughness:.9,side:t.DoubleSide})];
 const table=(x,z,u)=>{const y=VY+.22;const top=new t.Mesh(new t.CylinderGeometry(.5,.5,.06,14),M.eave);top.position.set(x,y+.75,z);const leg=new t.Mesh(new t.CylinderGeometry(.04,.04,.75,5),M.steel);leg.position.set(x,y+.37,z);
  const pole=new t.Mesh(new t.CylinderGeometry(.03,.03,2.4,5),M.steel);pole.position.set(x,y+1.2,z);const um=new t.Mesh(new t.ConeGeometry(1.35,.55,8,1,true),umbM[u%2]);um.position.set(x,y+2.35,z);um.castShadow=true;
  const ch=[];for(let a=0;a<3;a++){const an=a*2.1+u;const c=new t.Mesh(K.boxGeo(.42,.45,.42),M.eave);c.position.set(x+Math.cos(an)*.85,y+.22,z+Math.sin(an)*.85);const cb=new t.Mesh(K.boxGeo(.42,.45,.06),M.eave);cb.position.set(x+Math.cos(an)*1.05,y+.67,z+Math.sin(an)*1.05);cb.rotation.y=-an+Math.PI/2;ch.push(c,cb)}
  [top,leg,pole,um,...ch].forEach(m=>{S.s.add(m);cafe.push(m)})};
 let ui=0;for(let s2=14;s2<L-10;s2+=16)for(const sd of [-1,1]){if((ui++)%3===2)continue;table(A[0]+dx*s2+nx*4.2*sd,A[1]+dz*s2+nz*4.2*sd,ui)}
 {const pc=[A[0]+dx*-6,A[1]+dz*-6];for(let i=0;i<10;i++){const an=1.2+i*.32;table(pc[0]+Math.cos(an)*24,pc[1]+Math.sin(an)*24,i)}}
 // gondola: terminal, towers, haul rope, cabins
 const G0=[A[0]+dx*-26,A[1]+dz*-26],G1=[860,-1010];const gy0=VY,gy1=S.raw(G1[0],G1[1]);
 const term=new t.Group;term.position.set(G0[0],gy0,G0[1]);term.rotation.y=Math.atan2(G1[0]-G0[0],G1[1]-G0[1]);S.s.add(term);
 const tb=new t.Mesh(K.boxGeo(16,7,26),M.glass);tb.position.y=3.5;tb.castShadow=true;const tr=new t.Mesh(roofGeo(28,18,4).rotateY(Math.PI/2),M.snow);tr.position.y=7;tr.castShadow=true;term.add(tb,tr);
 const gl=Math.hypot(G1[0]-G0[0],G1[1]-G0[1]),nT=Math.round(gl/170),towers=[];const P=f=>{const x=G0[0]+(G1[0]-G0[0])*f,z=G0[1]+(G1[1]-G0[1])*f;return [x,z]};
 const ropeY=f=>{const [x,z]=P(f);const gh=f<.02?gy0+9:f>.98?gy1+9:Math.max(H(x,z)+22,gy0+9+(gy1-gy0)*f-12*Math.sin(Math.PI*f));return gh};
 for(let i=1;i<nT;i++){const f=i/nT,[x,z]=P(f),h=ropeY(f)-H(x,z)+1.5;const tw=new t.Mesh(new t.CylinderGeometry(.6,.9,h,8),M.steel);tw.position.set(x,H(x,z)+h/2,z);tw.castShadow=true;const arm=new t.Mesh(K.boxGeo(9,.6,.8),M.steel);arm.position.set(x,H(x,z)+h,z);arm.rotation.y=term.rotation.y+Math.PI/2;S.s.add(tw,arm);towers.push(tw,arm)}
 const ropes=[];for(const sd of [-3.5,3.5]){const pts=[];for(let i=0;i<=200;i++){const f=i/200,[x,z]=P(f);const ox=Math.cos(term.rotation.y)*sd,oz=-Math.sin(term.rotation.y)*sd;pts.push(new t.Vector3(x+ox,ropeY(f),z+oz))}
  const rg=new t.TubeGeometry(new t.CatmullRomCurve3(pts),400,.08,4,false);const rm=new t.Mesh(rg,M.steel);S.s.add(rm);ropes.push([rm,pts])}
 const cabs=[];for(let i=0;i<44;i++){const c=new t.Group;const body=new t.Mesh(K.boxGeo(2.4,2.3,2.4),M.cab);body.position.y=-3.2;body.castShadow=true;const win=new t.Mesh(K.boxGeo(2.46,.9,2.46),M.glass);win.position.y=-2.9;const hang=new t.Mesh(new t.CylinderGeometry(.06,.06,2.2,4),M.steel);hang.position.y=-1;c.add(body,win,hang);S.s.add(c);cabs.push(c)}
 S.gond={term,towers,ropes,cabs,P,ropeY};
 return bt=>{
  blds.forEach(b=>{const d=S.clamp((bt-b.o)/.3),n=b.floors.length,show=d*(n+1);b.grp.visible=d>0;
   b.floors.forEach((m,i)=>{const v=S.clamp(show-i);m.visible=v>0;m.scale.y=Math.max(.001,v);m.position.y=FH*i+FH*v/2;(m.userData.extra||[]).forEach(e=>e.visible=v>=1)});b.roof.forEach(m=>{m.visible=show>n+.15})});
  const lit=S.ss(.78,.97,bt);for(const k of ['timber','timber2','plaster','plaster2','store'])M[k].emissiveIntensity=(k==='store'?1.6:1.25)*lit;M.glass.emissiveIntensity=1.2*lit;lampM.emissiveIntensity=3*lit;lamps.forEach(m=>m.visible=bt>.1);cafe.forEach(m=>m.visible=bt>.5);M.sign.emissiveIntensity=.5*lit;
  street.geometry.setDrawRange(0,bt>.03?street.userData.n:0);plaza.visible=bt>.03;
  const gv=bt>.55;term.visible=gv;towers.forEach(m=>m.visible=gv);ropes.forEach(([m])=>m.visible=bt>.62);
  const run=S.ss(.75,1,bt)*bt*40;cabs.forEach((c,i)=>{const up=i%2===0,f0=((i>>1)/22+run*.02)%1,f=up?f0:1-f0;c.visible=bt>.7;const [rm,pts]=ropes[up?0:1];const p=new t.CatmullRomCurve3(pts).getPointAt(S.clamp(f,0,.999));c.position.copy(p);c.rotation.y=term.rotation.y});
  S.dusk(S.ss(.7,1,bt));
 }};
})();
