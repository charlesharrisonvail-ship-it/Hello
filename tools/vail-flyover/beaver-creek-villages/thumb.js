const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname; const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.f32':'application/octet-stream'};
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)){f=path.join(root,'ski',decodeURIComponent(q.url.split('?')[0]));}
  if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(0,async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1280,height:720}});
  await p.goto(`http://localhost:${srv.address().port}/ski/thumb.html`);await p.waitForFunction('window.ready===true',{timeout:600000});
  const views=JSON.parse(process.argv[2]);
  for(const [i,[P,T]] of views.entries()){await p.evaluate(([P,T])=>window.thumb(P,T),[P,T]);await p.waitForTimeout(300);
    await p.screenshot({path:`thumb_${i}.jpg`,type:'jpeg',quality:94});}
  await b.close();srv.close();});
