const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for (const [name,h,vars] of [['9x16',1920,'--h:1920px;--ew:1180px;--et:330px;--ht:150px;--lt:1170px'],['4x5',1350,'--h:1350px;--ew:900px;--et:250px;--ht:120px;--lt:770px']]) {
 const p=await b.newPage({viewport:{width:1080,height:h}}); await p.goto('file://'+__dirname+'/cover.html');
 await p.evaluate(v=>document.body.setAttribute('style',v),vars); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(500);
 await p.screenshot({path:`${process.env.OUT}/leak-ad-thumbnail-${name}.jpg`,type:'jpeg',quality:92}); await p.close(); }
await b.close()})();
