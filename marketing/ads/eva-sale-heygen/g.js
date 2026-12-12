const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/g.html');await p.evaluate(()=>document.fonts.ready);
for(const id of ['base','hook','code','l1','l2','l3','price','end','s1','s2','s3']){await p.evaluate(id=>{document.querySelectorAll('.g').forEach(e=>e.classList.toggle('on',e.id===id))},id);await p.screenshot({path:`${__dirname}/g_${id}.png`,omitBackground:true});}
await b.close()})();
