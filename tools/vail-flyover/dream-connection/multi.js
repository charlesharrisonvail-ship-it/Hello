const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname; const FR=JSON.parse(process.argv[2]), out=process.argv[3];
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg'}[path.extname(f)]||'application/octet-stream'});r.end(d);}});}).listen(0,async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto(`http://localhost:${srv.address().port}/${process.env.SCENE}`);await p.waitForFunction('window.ready===true',null,{timeout:1500000});
  for(const f of FR){await p.evaluate(f=>window.renderFrame(f),f);await p.screenshot({path:`${out}/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:90,timeout:300000});console.log('shot',f);}
  await b.close();srv.close();});
