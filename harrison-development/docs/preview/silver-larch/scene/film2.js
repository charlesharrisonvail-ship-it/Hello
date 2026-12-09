// node film2.js <setup.js> <keys.json> <from> <to> <outdir>  -- spline camera path in house-local coords (window.L2W)
const {chromium}=require('playwright');const serve=require('./lib2.js');const fs=require('fs');
const [B,KEYS,A,Z,OUT]=[process.argv[2],process.argv[3],+process.argv[4],+process.argv[5],process.argv[6]];
const K=JSON.parse(fs.readFileSync(KEYS,'utf8'));fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text().slice(0,200))});
await serve(p,1920,1080);await p.goto('http://hd.local/wrap.html');await new Promise(r=>setTimeout(r,2500));
const f=p.frames().find(x=>x.url().includes('/assets/studio/'));await f.waitForFunction(()=>window.HouseKit,null,{timeout:90000});await f.evaluate(()=>HouseKit.ready);
await f.evaluate(()=>{window.SL={W:1920,Hh:1080}});
await f.addScriptTag({url:'/sl/scene.js'});await f.addScriptTag({url:'/sl/'+B});await f.evaluate(()=>window.SLSETUP());
for(let i=A;i<Z;i++){const fn=`${OUT}/${String(i).padStart(4,'0')}.jpg`;if(fs.existsSync(fn))continue;
 const d=await f.evaluate(([i,K])=>{const S=window.SL,N=K.n,u=i/(N-1),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
  const cr=(P,s)=>{const n=P.length-1,x=Math.min(n-1e-6,s*n),k=Math.floor(x),tt=x-k,p0=P[Math.max(0,k-1)],p1=P[k],p2=P[k+1],p3=P[Math.min(n,k+2)];
   return p1.map((_,j)=>.5*((2*p1[j])+(-p0[j]+p2[j])*tt+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*tt*tt+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*tt*tt*tt))};
  const c=cr(K.cam,e),l=cr(K.look,e);window.SLUPD(1);return S.shot(window.L2W(...c),window.L2W(...l),K.fov||40)},[i,K]);
 fs.writeFileSync(fn,Buffer.from(d.split(',')[1],'base64'));if(i%20==0)console.log('frame',i,new Date().toISOString())}
await b.close()})();
