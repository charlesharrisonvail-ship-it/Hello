const {chromium}=require('playwright'),fs=require('fs');const FPS=30,N=Math.round(19.4*FPS),J=4;const pick=process.argv[2]?process.argv[2].split(',').map(Number):null;
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});fs.mkdirSync('fr',{recursive:true});
await Promise.all([...Array(pick?1:J).keys()].map(async j=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/scene.html');await p.evaluate(()=>window.ready);
const list=pick||[...Array(N).keys()].filter(i=>i%J==j).map(i=>i/FPS);
for(const t of list){const d=await p.evaluate(t=>{draw(t);return c.toDataURL('image/jpeg',.94)},t);fs.writeFileSync(pick?`fr/p${String(t).padStart(5,'0')}.jpg`:`fr/${String(Math.round(t*FPS)).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}}));await b.close()})()
