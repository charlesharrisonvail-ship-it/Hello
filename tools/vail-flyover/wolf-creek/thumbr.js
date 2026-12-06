// usage: node render.js <from> <to> <stepEvery> <outdir>
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const out=process.argv[3]||'tk4';
const root = __dirname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.f32': 'application/octet-stream' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f, (e, d) => { if (e) { console.log('404', q.url); r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); } });
}).listen(0, async () => {
  const port = srv.address().port;
  fs.mkdirSync(path.join(root, out), { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('console', m => console.log('page:', m.text())); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(`http://localhost:${port}/${process.env.SCENE||'scene.html'}`);
  await p.waitForFunction('window.ready === true', null, { timeout: 900000 });
  const views=JSON.parse(process.argv[2]);
  for (const [i,[P,T]] of views.entries()){ await p.evaluate(([P,T])=>window.thumb(P,T),[P,T]); await p.waitForTimeout(1000);
    await p.screenshot({ path: path.join(root, out, `thumb_${i}.jpg`), type:'jpeg', quality:94, timeout:600000 }); console.log('shot',i); }
  await b.close(); srv.close();
});
