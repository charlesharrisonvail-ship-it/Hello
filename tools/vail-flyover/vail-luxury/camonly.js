// node camonly.js out.json : every frame's view-projection matrix, no rendering
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); } });
}).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--js-flags=--max-old-space-size=8192'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(`http://localhost:${srv.address().port}/scene.html`);
  await p.waitForFunction('window.ready === true', null, { timeout: 900000, polling: 1000 });
  const cams = await p.evaluate(() => { const o = {}; for (let f = 0; f < 2100; f++) o[f] = window.camOnly(f); return o; });
  fs.writeFileSync(process.argv[2], JSON.stringify(cams)); console.log('cams', Object.keys(cams).length);
  await b.close(); srv.close();
});
