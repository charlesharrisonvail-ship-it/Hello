window.SLSETUP=()=>{window.BT=window.BT??+(window.name||1);const S=window.SL,t=THREE;
[[[[1120,-1330],[900,-1000],[700,-760],[480,-520],[380,-420]],42],[[[1150,-1350],[1250,-1000],[1050,-700],[820,-560],[560,-430]],36],[[[1100,-1340],[820,-1180],[560,-900],[420,-640],[330,-460]],34]].forEach(r=>S.runs.push(r));
const s=document.createElement('script');return new Promise(res=>{s.src='/sl/sub.js';s.onload=()=>{
S.buildTerrain();
const pts=[];
for(let i=0;i<260000&&pts.length<22000;i++){const x=S.U(-1400,1500),z=S.U(-1500,900);
 const m=S.forestMask(x,z);if(S.R()>m)continue;
 const near=Math.hypot(x+430,z-90)<900;if(!near&&S.R()>.3)continue;
 pts.push([x,z,S.U(1.8,3.1),S.U(0,6.28)])}
// groves behind each home, clumps on the commons
S.lots.forEach((l,i)=>{const bx=(l.x-l.sx),bz=(l.z-l.sz),bl=Math.hypot(bx,bz);for(let k=0;k<16;k++){const sd=S.U(-1,1),dd=S.U(14,40),x=l.x+bx/bl*dd+(-bz/bl)*sd*26,z=l.z+bz/bl*dd+(bx/bl)*sd*26;pts.push([x,z,S.U(1.5,2.6),S.U(0,6.28)])}
 for(let k=0;k<3;k++){const sd=k?(k==1?1:-1):0;if(!sd)continue;const x=l.x+(-bz/bl)*sd*24,z=l.z+(bx/bl)*sd*24;pts.push([x,z,S.U(1.4,2.2),S.U(0,6.28)])}});
for(const [cx,cz,n] of [[-520,60,9],[-370,140,7],[-470,150,6],[-330,40,6],[-560,120,5],[-300,100,4],[-450,20,5]])for(let k=0;k<n;k++)pts.push([cx+S.U(-14,14),cz+S.U(-10,10),S.U(1.4,2.4),S.U(0,6.28)]);
S.forest(pts,[['spruce1','spruce',(p,i)=>i%3==0],['spruce2','spruce',(p,i)=>i%3==1],['fir','spruce',(p,i)=>i%3==2]]);
const upd=S.buildSub();window.SLUPD=upd;upd(+(window.BT??1));
S.aimSun(-430,90,520);
const c=window.CAM||[-80,170,360],l=window.LOOK||[-430,0,90];console.log('SL hC',S.H(-430,90).toFixed(1),'hCam',S.H(c[0],c[2]).toFixed(1));res(S.shot([c[0],S.H(-430,90)+c[1],c[2]],[l[0],S.H(-430,90)+l[1],l[2]],34))};document.head.appendChild(s)})};

window.SLRUN=()=>window.SLSETUP();
