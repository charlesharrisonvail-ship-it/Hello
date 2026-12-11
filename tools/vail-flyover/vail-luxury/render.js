// usage: node render.js <from> <to> <step> <outdir> [frames,comma,list]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const [from, to, every, out] = [+process.argv[2], +process.argv[3], +(process.argv[4] || 1), process.argv[5] || 'fr'];
const list = process.argv[6] ? process.argv[6].split(',').map(Number) : null;
const root = __dirname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f, (e, d) => { if (e) { console.log('404', q.url); r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); } });
}).listen(0, async () => {
  const port = srv.address().port;
  fs.mkdirSync(path.join(root, out), { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--js-flags=--max-old-space-size=8192'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('console', m => console.log('page:', m.text())); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(`http://localhost:${port}/${process.env.SCENE || 'scene.html'}`);
  await p.waitForFunction('window.ready === true', null, { timeout: 900000, polling: 1000 });
  console.log('scene ready');
  const t0 = Date.now(); const cams = {};
  const frames = list || [...Array(Math.ceil((to - from) / every)).keys()].map(i => from + i * every);
  for (const f of frames) {
    const fp = path.join(root, out, `f${String(f).padStart(5, '0')}.jpg`);
    const cd = await p.evaluate(f => window.renderFrame(f), f);
    cams[f] = cd.vp;
    if (!(fs.existsSync(fp) && process.env.SKIP)) await p.screenshot({ path: fp, type: 'jpeg', quality: 93, timeout: 600000 });
    if (f % 30 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  fs.writeFileSync(path.join(root, out, `cams_${from}_${to}${list ? '_list' : ''}.json`), JSON.stringify(cams));
  await b.close(); srv.close();
});
