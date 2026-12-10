// Silver Larch: a fictional HD concept town in winter. Runs inside the studio iframe (THREE + HouseKit).
(function(){
const t=THREE,K=HouseKit;
let rs=7;const R=()=>(rs=rs*16807%2147483647)/2147483647,U=(a,b)=>a+(b-a)*R();
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
// ---------- value noise ----------
function hsh(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function vn(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);
 return (hsh(i,j)*(1-u)+hsh(i+1,j)*u)*(1-v)+(hsh(i,j+1)*(1-u)+hsh(i+1,j+1)*u)*v}
function fbm(x,y,o=5){let a=0,w=.5,f=1;for(let k=0;k<o;k++){a+=w*vn(x*f,y*f);w*=.5;f*=2.03}return a}
// ---------- layout (metres; x east, z south) ----------
const SL=window.SL=Object.assign({},window.SL||{});
const SUM=[1150,-1350];                 // summit
const VIL=[330,-360];                   // base village centre
const creek=[[-1600,700],[-900,520],[-450,320],[-120,140],[150,-60],[330,-180],[520,-260]];
SL.creek=creek;
function segDist(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz,q=clamp(((px-a[0])*dx+(pz-a[1])*dz)/l);const x=a[0]+q*dx,z=a[1]+q*dz;return [Math.hypot(px-x,pz-z),q]}
function polyDist(px,pz,P){let m=1e9;for(let i=0;i<P.length-1;i++){const d=segDist(px,pz,P[i],P[i+1])[0];if(d<m)m=d}return m}
const pads=[];SL.pads=pads; // [x,z,r,y]
function ridged(x,z,o=5){let a=0,w=.5,f=1;for(let k=0;k<o;k++){let n=1-Math.abs(2*vn(x*f,z*f)-1);a+=w*n*n;w*=.5;f*=2.07}return a}
function raw(x,z){
 const dS=Math.hypot((x-SUM[0])*.8,(z-SUM[1]));
 const base=1;let m=900*Math.exp(-Math.pow(dS/1300,1.35));
 const rg=ridged(x*.0011+4.2,z*.0011+1.3,5);
 m*= .62+.55*rg;
 m+=40*(fbm(x*.006,z*.006,4)-.5)*ss(150,700,m);
 const sw=Math.hypot(x+1500,z-1600);m+=300*Math.exp(-Math.pow(sw/1000,1.5))*(.6+.8*ridged(x*.0015,z*.0015+3,4));
 const nw=Math.hypot(x+1500,z+1300);m+=420*Math.exp(-Math.pow(nw/1050,1.5))*(.6+.8*ridged(x*.0014+7,z*.0014,4));
 m+=6*(fbm(x*.006+1,z*.006+2,3)-.5);
 const dc=polyDist(x,z,creek);m-=3.2*Math.exp(-(dc*dc)/(2*9*9));
 return m}
function H(x,z){let h=raw(x,z);for(const [px,pz,r,py] of pads){const d=Math.hypot(x-px,z-pz);if(d<r*1.8){const w=1-ss(r,r*1.8,d);h=h*(1-w)+py*w}}return h}
const runs=[];SL.runs=runs;
function forestMask(x,z){const h=raw(x,z);let f=fbm(x*.0035+5,z*.0035+2,4);
 let m=ss(.36,.5,f)*(1-ss(720,860,h+40*fbm(x*.01,z*.01,2)));
 m=Math.max(m,ss(60,160,h)*(1-ss(720,860,h))*ss(.3,.42,f));
 for(const [P,w] of runs){const d=polyDist(x,z,P);m*=ss(w*.5,w*.5+6,d)}
 const dc=polyDist(x,z,creek);m*=ss(10,22,dc);
 for(const [px,pz,rr] of SL.clear||[]){m*=ss(rr,rr+20,Math.hypot(x-px,z-pz))}
 return m}
SL.forestMask=forestMask;
SL.H=H;SL.raw=raw;
SL.pad=(x,z,r,y)=>{const p=[x,z,r,y??raw(x,z)];pads.push(p);return p[3]};
SL.R=R;SL.U=U;SL.ss=ss;SL.clamp=clamp;SL.fbm=fbm;SL.polyDist=polyDist;SL.VIL=VIL;SL.SUM=SUM;
// ---------- scene ----------
const W=innerWidth,Hh=innerHeight;
const r=new t.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(SL.W||1920,SL.Hh||1080);
r.shadowMap.enabled=true;r.shadowMap.type=t.PCFSoftShadowMap;r.outputColorSpace=t.SRGBColorSpace;r.toneMapping=t.ACESFilmicToneMapping;r.toneMappingExposure=1.0;
const s=new t.Scene();SL.r=r;SL.s=s;
// sky
s.fog=new t.Fog('#d7c3c4',1400,7500);
const skyG=new t.SphereGeometry(8000,48,24),sc=[],sp=skyG.attributes.position;
const stops=[[-.2,'#e9c6b4'],[0,'#f3cfa8'],[.04,'#efc2a6'],[.12,'#c9a6b4'],[.28,'#8f8fb4'],[.55,'#4d5f8c'],[1,'#2c3b63']].map(([v,c])=>[v,new t.Color(c)]);
for(let i=0;i<sp.count;i++){const y=sp.getY(i)/8000;let c=stops[0][1].clone();for(let k=1;k<stops.length;k++){if(y>=stops[k-1][0]){const f=clamp((y-stops[k-1][0])/(stops[k][0]-stops[k-1][0]));c=stops[k-1][1].clone().lerp(stops[k][1],f)}}sc.push(c.r,c.g,c.b)}
skyG.setAttribute('color',new t.Float32BufferAttribute(sc,3));
const skyM=new t.Mesh(skyG,new t.MeshBasicMaterial({vertexColors:true,side:t.BackSide,fog:false,depthWrite:false}));skyM.renderOrder=-1;s.add(skyM);SL.sky=skyM;
const hemi=new t.HemisphereLight('#b9c8ef','#e9e0db',.85);s.add(hemi);
const sun=new t.DirectionalLight('#ffc89a',3.0);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0004;sun.shadow.normalBias=.6;s.add(sun);s.add(sun.target);
SL.sun=sun;SL.hemi=hemi;
SL.dusk=f=>{sun.intensity=3.0*(1-.6*f);hemi.intensity=.85*(1-.3*f);r.toneMappingExposure=1-.1*f;sun.color.set('#ffc89a').lerp(new t.Color('#ff9a6a'),f)};
SL.aimSun=(cx,cz,span)=>{sun.position.set(cx-900,H(cx,cz)+420,cz+520);sun.target.position.set(cx,H(cx,cz),cz);const c=sun.shadow.camera;c.left=-span;c.right=span;c.top=span;c.bottom=-span;c.near=10;c.far=3000;c.updateProjectionMatrix()};
// ---------- terrain ----------
const N=720,SZ=6000;
const tg=new t.PlaneGeometry(SZ,SZ,N,N).rotateX(-Math.PI/2);
SL.buildTerrain=()=>{
 const p=tg.attributes.position,col=new Float32Array(p.count*3);
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,H(x,z))}
 tg.computeVertexNormals();const nm=tg.attributes.normal;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),ny=nm.getY(i);
  const rock=ss(.80,.62,ny)*(.6+.4*fbm(x*.02,z*.02,3)),n=fbm(x*.05,z*.05,3);
  let c=[.93+.04*n,.95+.03*n,1];c=c.map((v,k)=>v*(1-rock)+[.36,.34,.33][k]*rock);
  const fm=forestMask(x,z),fn=fbm(x*.08,z*.08,2);c=c.map((v,k)=>v*(1-fm*.62)+[.30,.36,.34][k]*fm*.62*(.8+.4*fn));
  const dc=polyDist(x,z,creek);const wet=Math.exp(-(dc*dc)/(2*4*4));c=c.map((v,k)=>v*(1-wet*.8)+[.22,.27,.30][k]*wet*.8);
  col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2]}
 tg.setAttribute('color',new t.BufferAttribute(col,3));p.needsUpdate=true};
const tm=new t.MeshStandardMaterial({vertexColors:true,roughness:.9,metalness:0});
tm.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
 G.fragmentShader=G.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;\nfloat h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}\nfloat n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}')
 .replace('#include <color_fragment>','#include <color_fragment>\nfloat sn=n2(vW.xz*.35)*.5+n2(vW.xz*1.3)*.3+n2(vW.xz*5.)*.2;diffuseColor.rgb*=.94+.09*sn;')};
const terr=new t.Mesh(tg,tm);terr.receiveShadow=true;s.add(terr);SL.terr=terr;
// ---------- forest (studio photo-trees) ----------
const fg=new t.Group;s.add(fg);
SL.forest=(pts,kinds)=>{ // pts: [x,z,scale,rot]
 K.flora(fg,(x,z)=>H(x,z));
 const F=window.__FL;F.oe.children.forEach(c=>{c.visible=false});
 const out=[];
 for(const [name,look,filter] of kinds){const L=pts.filter(filter);const e=F.H(name,L.length,{look,cast:true,sway:0,bias:.45,tall:i=>.9+.24*(i*53%100/100)});e.list=L;F.de(e,1);F.Me(e,window.SEASON||'winter');out.push(e)}
 return out};
// ---------- camera / render ----------
const cam=new t.PerspectiveCamera(32,(SL.W||1920)/(SL.Hh||1080),2,9000);SL.cam=cam;
SL.shot=(pos,look,fov=32)=>{cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(...pos);cam.lookAt(...look);if(SL.sky)SL.sky.position.copy(cam.position);r.render(s,cam);return r.domElement.toDataURL('image/jpeg',.93)};

// ---------- roads ----------
SL.resample=(P,step=3)=>{const out=[];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/step));for(let k=0;k<n;k++){const f=k/n;out.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}}out.push(P[P.length-1]);return out};
SL.smooth=(P,it=3)=>{let Q=P;for(let k=0;k<it;k++){const o=[Q[0]];for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(Q[Q.length-1]);Q=o}return Q};
SL.ribbon=(P,w,lift,mat,closed)=>{const Q=SL.resample(P,2.5),pos=[],uv=[],idx=[];let acc=0;
 for(let i=0;i<Q.length;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
  if(i)acc+=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);
  for(const sd of [-1,1]){const x=Q[i][0]-dz*w/2*sd,z=Q[i][1]+dx*w/2*sd;pos.push(x,H(x,z)+lift,z);uv.push(sd>0?1:0,acc/w)}
  if(i){const k=i*2;idx.push(k-2,k,k-1,k-1,k,k+1)}}
 const g=new t.BufferGeometry;g.setAttribute('position',new t.Float32BufferAttribute(pos,3));g.setAttribute('uv',new t.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new t.Mesh(g,mat);m.receiveShadow=true;m.userData.len=acc;m.userData.n=idx.length;s.add(m);return m};
SL.asph=new t.MeshStandardMaterial({side:t.DoubleSide,color:'#5d6166',roughness:.6,metalness:0,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
SL.bank=new t.MeshStandardMaterial({side:t.DoubleSide,color:'#f4f6fb',roughness:.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
SL.ice=new t.MeshStandardMaterial({color:'#b9cfdc',roughness:.12,metalness:.1,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
})();
