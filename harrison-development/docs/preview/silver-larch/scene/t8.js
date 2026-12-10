// Pascal Modern home, landscaped in fall, for an exterior film
window.SLSETUP=()=>{window.SEASON='fall';window.CAMKEYS=[[30,2.4,30],[16,2.2,32],[3,2.3,28],[-12,3.5,22],[-12,10,40],[2,22,58]];const S=window.SL,t=THREE;
const C=[-430,90],TH=-0.83,cs=Math.cos(TH),sn=Math.sin(TH);
const O=[C[0]-(10*cs+6*sn),C[1]-(-10*sn+6*cs)];
S.clear=(S.clear||[]).concat([[C[0],C[1],34]]);{const nx=-sn*-1,nz=-cs;for(let d=50;d<=330;d+=40)S.clear.push([C[0]+(0.74)*d,C[1]-0.67*d,18+d*.22])}
const Y=S.pad(C[0],C[1],40);
const load=src=>new Promise(res=>{const s=document.createElement('script');s.src=src;s.onload=res;document.head.appendChild(s)});
return Promise.all([load('/sl/pascal.js'),load('/sl/land2.js'),fetch('/sl/hd-modern.json').then(r=>r.json())]).then(([_,_2,J])=>{
 S.buildTerrain();window.FALLGROUND(S,O,cs,sn);S.hemi.groundColor.set('#8a7a55');
 const pts=[];
 for(let i=0;i<260000&&pts.length<20000;i++){const x=S.U(-1400,1500),z=S.U(-1500,900);const m=S.forestMask(x,z);if(S.R()>m)continue;const near=Math.hypot(x-C[0],z-C[1])<900;if(!near&&S.R()>.3)continue;pts.push([x,z,S.U(1.8,3.1),S.U(0,6.28)])}
 for(let i=0;i<500;i++){const a=S.U(0,6.28),r=S.U(36,140),x=C[0]+Math.cos(a)*r,z=C[1]+Math.sin(a)*r;const lx=(x-C[0])*cs-(z-C[1])*sn,lz=(x-C[0])*sn+(z-C[1])*cs;if(lz<-8&&Math.abs(lx)<lz*-1.1)continue;if(S.R()<.6)pts.push([x,z,S.U(1.6,2.8),S.U(0,6.28)])}
 for(const [x,z,k] of[[-14,8,2.6],[-15,13,2.9],[33,14,2.7],[37,4,3],[-17,-8,2.6],[36,-11,2.9]])pts.push([O[0]+x*cs+z*sn,O[1]-x*sn+z*cs,k,S.U(0,6.28)]);
 {const keep=([wx,wz])=>{const x=(wx-O[0])*cs-(wz-O[1])*sn,z=(wx-O[0])*sn+(wz-O[1])*cs;return !(z>16&&z<260&&Math.abs(x-9)<(z-8)*.75)};for(let i=pts.length-1;i>=0;i--)if(!keep(pts[i]))pts.splice(i,1)}
 S.forest(pts,[['spruce1','spruce',(p,i)=>i%3==0],['spruce2','spruce',(p,i)=>i%3==1],['fir','spruce',(p,i)=>i%3==2]]);
 const P=S.buildPascal(J,O,Y,TH),G=P.group;
 window.L2W=(x,y,z)=>[O[0]+x*cs+z*sn,Y+y,O[1]-x*sn+z*cs];
 // ---- furnishing (local metres; ground floor top ~0.05)
 const std=o=>new t.MeshStandardMaterial(o),bx=(w,h,d)=>HouseKit.boxGeo(w,h,d);
 const add=(g,m,x,y,z,ry=0)=>{const o=new t.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=o.receiveShadow=true;G.add(o);return o};
 const fab=std({color:'#4d4a47',roughness:.95}),leather=std({color:'#3e2f27',roughness:.6}),walnut=std({color:'#4e3424',roughness:.55,map:P.floorWood.map}),rugM=std({color:'#cbbfad',roughness:1}),
  marble=std({color:'#ebe7e1',roughness:.25}),dark=std({color:'#232326',roughness:.5,metalness:.3}),linen=std({color:'#f3f0ea',roughness:.95}),pot=std({color:'#d8d2c8',roughness:.8}),leaf=std({color:'#2f4a33',roughness:.9});
 const F=.05;
 add(bx(4.6,.02,3.4),rugM,12.8,F+.01,6.4);
 // sofa facing the rear glass (+z)
 const sofa=(x,z,ry,w)=>{const g=new t.Group;g.position.set(x,F,z);g.rotation.y=ry;G.add(g);const a=(geo,m,px,py,pz)=>{const o=new t.Mesh(geo,m);o.position.set(px,py,pz);o.castShadow=o.receiveShadow=true;g.add(o)};
  a(bx(w,.42,1),fab,0,.21,0);a(bx(w,.5,.22),fab,0,.62,-.39);a(bx(.22,.62,1),fab,-w/2+.11,.31,0);a(bx(.22,.62,1),fab,w/2-.11,.31,0);for(let i=0;i<3;i++)a(bx(w/3-.12,.14,.7),fab,-w/3+i*w/3,.49,.08)};
 sofa(12.8,4.9,0,3.2);
 add(bx(1.5,.34,.8),walnut,12.8,F+.17,6.5);add(bx(.3,.08,.3),dark,12.4,F+.38,6.4);
 const chair=(x,z,ry)=>{const g=new t.Group;g.position.set(x,F,z);g.rotation.y=ry;G.add(g);const a=(geo,m,px,py,pz)=>{const o=new t.Mesh(geo,m);o.position.set(px,py,pz);o.castShadow=true;g.add(o)};
  a(bx(.85,.38,.85),leather,0,.27,0);a(bx(.85,.45,.14),leather,0,.62,-.36);for(const sx of[-.38,.38])for(const sz of[-.36,.36])a(bx(.04,.1,.04),dark,sx,.05,sz)};
 chair(11.3,7.5,2.2);chair(15,7.2,-2.2);
 // kitchen
 add(bx(3.4,.88,1.1),dark,14.8,F+.44,2.1);add(bx(3.5,.05,1.2),marble,14.8,F+.905,2.1);
 for(let i=0;i<3;i++){add(new t.CylinderGeometry(.2,.2,.05,16),leather,13.8+i*1,F+.68,2.95);add(new t.CylinderGeometry(.03,.03,.66,6),dark,13.8+i*1,F+.33,2.95)}
 add(bx(.66,2.7,2.6),walnut,17.5,F+1.35,1.5);
 // dining
 add(bx(2.6,.05,1.05),walnut,15.6,F+.75,7.6);add(bx(.1,.72,.9),dark,14.5,F+.37,7.6);add(bx(.1,.72,.9),dark,16.7,F+.37,7.6);
 for(const dx of[-.8,0,.8])for(const sd of[-1,1]){const c=add(bx(.46,.45,.46),leather,15.6+dx,F+.45,7.6+sd*.78);add(bx(.46,.42,.06),leather,15.6+dx,F+.85,7.6+sd*1.0)}
 const pend=std({color:'#fff',emissive:new t.Color('#ffd2a0'),emissiveIntensity:0});P.glowM.push(pend);
 for(const dx of[-.7,.7]){add(new t.SphereGeometry(.16,16,12),pend,15.6+dx,2.25,7.6);add(new t.CylinderGeometry(.006,.006,.9,4),dark,15.6+dx,2.75,7.6)}
 const pl=new t.PointLight('#ffc98f',0,10,1.8);pl.position.set(15.6,2.1,7.6);G.add(pl);P.lights.push(pl);
 // den: fireplace on the stone wall, reading chairs
 const fire=std({color:'#140c08',emissive:new t.Color('#ff7a2a'),emissiveIntensity:0});P.glowM.push(fire);
 add(bx(.12,.7,1.6),fire,.25,F+.75,5);add(bx(.3,.12,2.2),dark,.3,F+.06,5);
 const fl=new t.PointLight('#ff8a3c',0,7,1.8);fl.position.set(.9,.8,5);G.add(fl);P.lights.push(fl);
 chair(2.4,3.6,-2.6);chair(2.4,6.4,-.5);
 // plants
 for(const [x,z] of[[17.2,9.2],[6.7,9.2]]){add(new t.CylinderGeometry(.28,.22,.5,14),pot,x,F+.25,z);add(new t.SphereGeometry(.55,12,9),leaf,x,F+1.0,z)}
 // upstairs beds and a little life
 const UF=3.55;
 for(const x of[8,16.5]){add(bx(2.1,.32,2.2),walnut,x,UF+.16,5.4);add(bx(2,.22,2),linen,x,UF+.43,5.5);add(bx(2.1,1,.12),walnut,x,UF+.6,4.3);add(bx(1.6,.12,.5),linen,x,UF+.6,4.65)}
 window.LAND2(S,P,G);
 window.SLUPD=bt=>{const g=window.GLOW??1;P.lights.forEach(l=>l.intensity=(l.color.r>.99&&l.color.g<.6?6:4)*g);P.glowM.forEach(m=>m.emissiveIntensity=2*g);S.dusk(window.DUSK??.25)};
 window.SLUPD(1);
 S.aimSun(C[0],C[1],45);
 S.cam.near=.5;S.cam.updateProjectionMatrix();
 const c=window.CAM||[10,2,30],l=window.LOOK||[10,2.2,5];
 return S.shot(L2W(...c),L2W(...l),window.FOV||40)})};
window.SLRUN=()=>window.SLSETUP();
