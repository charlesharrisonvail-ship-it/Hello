// node still.js <build-script> <out.jpg> [W H]  -- loads studio, scene.js, then the build script which must set window.SLRUN() -> dataURL
const {chromium}=require('playwright');const serve=require('./lib2.js');const fs=require('fs');
const [B,OUT,W,H]=[process.argv[2],process.argv[3],+(process.argv[4]||1920),+(process.argv[5]||1080)];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H}});p.on('console',m=>{if(['error','warning'].includes(m.type())||m.text().startsWith('SL'))console.log(m.type(),m.text().slice(0,300))});
await serve(p,W,H);await p.goto('http://hd.local/wrap.html');await new Promise(r=>setTimeout(r,2500));
const f=p.frames().find(x=>x.url().includes('/assets/studio/'));await f.waitForFunction(()=>window.HouseKit,null,{timeout:90000});await f.evaluate(()=>HouseKit.ready);
await f.evaluate(([W,H])=>{window.SL={W,Hh:H}},[W,H]);
await f.evaluate(e=>{if(e.BT)window.BT=+e.BT;if(e.CAM)window.CAM=JSON.parse(e.CAM);if(e.LOOK)window.LOOK=JSON.parse(e.LOOK)},{BT:process.env.BT,CAM:process.env.CAM,LOOK:process.env.LOOK});await f.addScriptTag({url:'/sl/scene.js'});await f.addScriptTag({url:'/sl/'+B});
const t0=Date.now();const d=await f.evaluate(()=>window.SLRUN());console.log('render ms',Date.now()-t0);
fs.writeFileSync(OUT,Buffer.from(d.split(',')[1],'base64'));await b.close()})();
