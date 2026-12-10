const { chromium } = require('playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const frames=process.argv.slice(2).map(Number);const root=__dirname;
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){console.log('404',q.url);r.writeHead(404);r.end();}else{r.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream'});r.end(d);}});}).listen(0,async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('page:',m.text()));
  const t0=Date.now();await p.goto(`http://localhost:${srv.address().port}/ski/vl.html`);await p.waitForFunction('window.ready===true',null,{timeout:900000});console.log('loaded',(Date.now()-t0)/1000);
  fs.mkdirSync(path.join(root,'test'),{recursive:true});
  for(const f of frames){const t=Date.now();await p.evaluate(f=>window.renderFrame(f),f);await p.screenshot({path:`${root}/test/t${f}.jpg`,type:'jpeg',quality:85,timeout:240000});console.log('frame',f,(Date.now()-t)/1000);}
  await b.close();srv.close();});
