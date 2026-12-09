window.SLSETUP=()=>{const S=window.SL,t=THREE;
[[[[1120,-1330],[900,-1000],[700,-760],[480,-520],[400,-470]],42],[[[1150,-1350],[1250,-1000],[1050,-700],[820,-560],[520,-470]],36],[[[1100,-1340],[820,-1180],[560,-900],[430,-680],[340,-520]],34],[[[860,-1010],[700,-900],[600,-700],[470,-560]],30]].forEach(r=>S.runs.push(r));
const s=document.createElement('script');return new Promise(res=>{s.src='/sl/vil.js';s.onload=()=>{
S.buildTerrain();
const pts=[];
for(let i=0;i<260000&&pts.length<22000;i++){const x=S.U(-900,1600),z=S.U(-1600,700);
 const m=S.forestMask(x,z);if(S.R()>m)continue;
 const near=Math.hypot(x-330,z+380)<900;if(!near&&S.R()>.3)continue;
 pts.push([x,z,S.U(1.8,3.1),S.U(0,6.28)])}
for(let i=0;i<900;i++){const x=S.U(130,620),z=S.U(-620,-150);if(Math.hypot(x-330,z+380)<70)continue;if(S.clear.some(([cx,cz,cr])=>cr<60&&Math.hypot(x-cx,z-cz)<cr))continue;{const A=[392,-448],B=[232,-300];if(S.polyDist(x,z,[A,B])<16)continue}if(S.R()<.45)pts.push([x,z,S.U(1.4,2.6),S.U(0,6.28)])}
S.forest(pts,[['spruce1','spruce',(p,i)=>i%3==0],['spruce2','spruce',(p,i)=>i%3==1],['fir','spruce',(p,i)=>i%3==2]]);
const upd=S.buildVillage();window.SLUPD=upd;upd(+(window.BT??1));
S.aimSun(330,-380,500);
const c=window.CAM||[40,90,-60],l=window.LOOK||[360,40,-420],y0=S.H(330,-380);
res(S.shot([c[0],y0+c[1],c[2]],[l[0],y0+l[1],l[2]],34))};document.head.appendChild(s)})};

window.SLRUN=()=>window.SLSETUP();
