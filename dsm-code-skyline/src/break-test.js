// Worst-case checks for the code map. Serve this folder on :8765, then: node src/break-test.js [outdir]
const {chromium}=require('playwright');const out=process.argv[2]||'.';
const Q=['ADHD','OCD','depression','phobias','“opioid withdrawal”','F43.1','PTSD','Tourette’s','post traumatic','F32.a','  F43.10  ','f4310','alzheimers','sedative hypnotic withdrawal delirium','F','<b>x</b>','"opioid"'];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const errs=[];
const go=async(w,h,opt={})=>{const p=await b.newPage({viewport:{width:w,height:h},...opt});p.on('pageerror',e=>errs.push(`${w}px: ${e.message}`));return p};
let p=await go(1280,900);await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
for(const q of Q){await p.fill('#q',q);await p.waitForTimeout(150);console.log(JSON.stringify(q).padEnd(42),'|',(await p.textContent('#hits')).slice(0,90))}
for(const h of ['%E0%A4%A','F99999','f43.10','<img src=x onerror=alert(1)>']){p=await go(1280,900);await p.goto('http://localhost:8765/#'+h);await p.waitForTimeout(1500);console.log('hash',h.padEnd(30),'|',(await p.textContent('#card')).slice(0,60))}
// longest ICD title in the card, at 320px and at 200% text
for(const [w,h,z] of [[320,640,1],[390,844,1],[1280,900,2]]){p=await go(w,h);await p.goto('http://localhost:8765/#F13.959');await p.waitForTimeout(1500);if(z>1){await p.addStyleTag({content:'html{font-size:200%}body{font-size:32px}'});await p.waitForTimeout(800)}
const ov=await p.evaluate(()=>({docW:document.documentElement.scrollWidth,winW:innerWidth,card:document.getElementById('card').getBoundingClientRect().height|0,stage:document.getElementById('stage').clientHeight}));console.log(`card ${w}px z${z}`,ov);await p.screenshot({path:`${out}/card-${w}-z${z}.png`});
await p.fill('#q','withdrawal delirium');await p.waitForTimeout(300);await p.locator('#all').scrollIntoViewIfNeeded();await p.screenshot({path:`${out}/list-${w}-z${z}.png`});}
p=await go(1280,900);await p.goto('http://localhost:8765/#F43.10');await p.waitForTimeout(1200);await p.fill('#q','ptsd');await p.click('#reset');await p.waitForTimeout(200);console.log('reset clears hash:',await p.evaluate(()=>location.hash==='')&&(await p.inputValue('#q'))==='');
await p.goto('http://localhost:8765/#F43.10');await p.waitForTimeout(1200);await p.focus('canvas');await p.keyboard.press('Home');await p.waitForTimeout(200);console.log('Home resets:',await p.evaluate(()=>location.hash===''));
await p.click('#spinb');console.log('pause label:',await p.getAttribute('#spinb','aria-label'));
p=await go(1280,900,{colorScheme:'dark'});await p.goto('http://localhost:8765/#F43.10');await p.waitForTimeout(1500);await p.screenshot({path:`${out}/dark.png`});
console.log('errors',errs);await b.close()})();
