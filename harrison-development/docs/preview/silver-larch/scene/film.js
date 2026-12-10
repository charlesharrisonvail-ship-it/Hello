// node film.js <setup.js> <keys.json> <from> <to> <outdir>
const {chromium}=require('playwright');const serve=require('./lib2.js');const fs=require('fs');
const [B,KEYS,A,Z,OUT]=[process.argv[2],process.argv[3],+process.argv[4],+process.argv[5],process.argv[6]];
const K=JSON.parse(fs.readFileSync(KEYS,'utf8'));fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text().slice(0,200))});
await serve(p,1920,1080);await p.goto('http://hd.local/wrap.html');await new Promise(r=>setTimeout(r,2500));
const f=p.frames().find(x=>x.url().includes('/assets/studio/'));await f.waitForFunction(()=>window.HouseKit,null,{timeout:90000});await f.evaluate(()=>HouseKit.ready);
await f.evaluate(()=>{window.SL={W:1920,Hh:1080};window.BT=0});
await f.addScriptTag({url:'/sl/scene.js'});await f.addScriptTag({url:'/sl/'+B});await f.evaluate(()=>window.SLSETUP());
for(let i=A;i<Z;i++){const fn=`${OUT}/${String(i).padStart(4,'0')}.jpg`;if(fs.existsSync(fn))continue;
 const d=await f.evaluate(([i,K])=>{const S=window.SL,N=K.n,u=i/(N-1),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,L=(a,b)=>a.map((v,k)=>v+(b[k]-v)*e);
  const bt=Math.min(1,i/(N*K.done));window.SLUPD(bt);const c=L(K.c0,K.c1),l=L(K.l0,K.l1),y0=S.H(K.ref[0],K.ref[1]);
  return S.shot([c[0],y0+c[1],c[2]],[l[0],y0+l[1],l[2]],K.fov||34)},[i,K]);
 fs.writeFileSync(fn,Buffer.from(d.split(',')[1],'base64'));if(i%20==0)console.log('frame',i,new Date().toISOString())}
await b.close()})();
