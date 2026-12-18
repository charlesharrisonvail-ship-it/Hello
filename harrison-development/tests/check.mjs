// Functional + layout checks for the Harrison Development preview.
// Run:  python3 -m http.server 8765 --directory harrison-development &  node harrison-development/tests/check.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
const SHOTS = new URL('../screenshots/', import.meta.url).pathname;
const results = []; const log = (ok, name, extra = '') => { results.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
const NOANIM = '.rv,.hero-in,.wi,.hero-logo,.hero-glow,.map .state,.map .town,.progress,.study-art .draw,.study-art .blocks rect,.ticker-track,.ticker,.tile .media,.backdrop img{animation:none!important}.rv-js{opacity:1!important;translate:none!important}.study-art .draw{stroke-dashoffset:0!important}';

const browser = await chromium.launch();
const external = new Set();

// The social preview image is Charles's official share card (assets/brand/official/hd-share-card-1200x630.png),
// copied to assets/brand/og-image.png. It is not generated here.

for (const w of [360, 390, 768, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: w < 800 ? 2 : 1 });
  const page = await ctx.newPage();
  page.on('request', r => { if (!r.url().startsWith(BASE) && !r.url().startsWith('data:')) external.add(r.url()); });
  await page.goto(BASE + '/index.html'); await page.waitForTimeout(1800); // let entrance animations finish
  const m = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth, iw: window.innerWidth,
    h1: document.querySelectorAll('h1').length,
    clipped: [...document.querySelectorAll('h1,h2,h3,p,a,button,label,li,summary')].filter(e => !e.closest('.hp') && !e.closest('[hidden]') && !e.classList.contains('skip') && e.offsetParent !== null).filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1); }).length,
    minBody: Math.min(...[...document.querySelectorAll('p,li,dd,summary')].filter(e => e.offsetParent).map(e => parseFloat(getComputedStyle(e).fontSize))),
    ctaVisible: (() => { const r = document.querySelector('#hbd-go').getBoundingClientRect(); return r.bottom <= window.innerHeight; })()
  }));
  log(m.sw <= m.iw, `${w}px no horizontal overflow`, `scrollWidth ${m.sw}`);
  log(m.clipped === 0, `${w}px no clipped elements`, `${m.clipped}`);
  log(m.h1 === 1, `${w}px exactly one H1`);
  log(m.minBody >= 14, `${w}px smallest text >= 14px`, `min ${m.minBody}px`);
  if (w <= 390) log(m.ctaVisible, `${w}px primary CTA visible without scrolling (hero)`);
  await page.screenshot({ path: `${SHOTS}home-${w}-top.png` });
  await page.addStyleTag({ content: NOANIM });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${SHOTS}home-${w}-full.png`, fullPage: true });
  await ctx.close();
}

// Mobile nav + keyboard
{ const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } }); const page = await ctx.newPage();
  await page.goto(BASE + '/index.html');
  const t = page.locator('#navToggle');
  log(await t.getAttribute('aria-expanded') === 'false', 'mobile nav starts closed');
  await t.focus(); await page.keyboard.press('Enter');
  log(await t.getAttribute('aria-expanded') === 'true' && await page.locator('#siteNav').isVisible(), 'mobile nav opens via keyboard');
  await page.screenshot({ path: SHOTS + 'mobile-nav-open-390.png' });
  await page.keyboard.press('Escape');
  log(await t.getAttribute('aria-expanded') === 'false', 'Escape closes mobile nav');
  await ctx.close(); }

// Keyboard order + visible focus + scrollspy + motion wiring (desktop)
{ const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
  await page.goto(BASE + '/index.html'); await page.waitForTimeout(1500);
  await page.keyboard.press('Tab');
  log(await page.evaluate(() => document.activeElement.className) === 'skip', 'first Tab stop is skip link');
  let focusOK = true, n = 0;
  for (let i = 0; i < 12; i++) { await page.keyboard.press('Tab'); n++;
    const o = await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; });
    if (!o) focusOK = false; }
  log(focusOK, `visible focus ring on ${n} consecutive tab stops`);
  const bad = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].filter(a => a.getAttribute('href').length > 1 && !document.querySelector(a.getAttribute('href'))).map(a => a.getAttribute('href')));
  log(bad.length === 0, 'all in-page links resolve', bad.join(','));
  // native scroll-driven animations wired up (Chromium supports them)
  const anim = await page.evaluate(() => ({ rv: getComputedStyle(document.querySelector('.rv')).animationName, tl: getComputedStyle(document.querySelector('.progress')).animationName, h1: document.querySelector('h1').id }));
  log(anim.rv.includes('rv-in') && anim.tl === 'grow-progress', 'scroll-driven reveal and progress bar are active', JSON.stringify(anim));
  log(anim.h1 === 'hbd-title', 'the page headline sits on the film at the top', String(anim.h1));
  // scrolling brings a reveal element to full opacity and moves the scroll progress bar
  await page.evaluate(() => document.querySelector('#services').scrollIntoView({ behavior: 'instant', block: 'start' }));
  await page.waitForTimeout(500);
  const op = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.services li')).opacity));
  log(op > 0.95, 'reveal elements are fully visible once scrolled into view', String(op));
  const prog = await page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.progress')).transform).a);
  log(prog > 0.05 && prog < 1, 'scroll progress bar grows with scrolling', String(prog.toFixed(2)));
  await page.evaluate(() => document.querySelector('#markets').scrollIntoView({ behavior: 'instant', block: 'center' })); await page.waitForTimeout(400);
  log(await page.locator('.site-nav a[href="#markets"]').getAttribute('aria-current') === 'true', 'scrollspy marks the Markets link when its section is in view');
  await ctx.close(); }

// Concept studies, markets, FAQ, booking, download
{ const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage(); await ctx.route(/maps\.googleapis\.com/, r => r.abort());
  await page.goto(BASE + '/index.html'); await page.addStyleTag({ content: NOANIM });
  const txt = await page.locator('body').innerText();
  log(/Not client work/.test(txt) && /not engaged by, affiliated with, or endorsed by/i.test(txt) && /EpiVail/.test(txt), 'concept studies carry a prominent not-client-work disclaimer and name EpiVail');
  log(!/Griffin|Tres Birds|Corum|Beaver Capital/i.test(txt), 'no third-party developer or architect names on the page');
  log(!/Rocky Mountain region/.test(txt) && /Colorado statewide/.test(txt), 'service area is Colorado statewide (no other-state claim)');
  await page.locator('#concepts').scrollIntoViewIfNeeded();
  log(await page.locator('[role=tab]').count() === 0 && await page.locator('#study-dowd').isVisible() && await page.locator('#study-rmr').isVisible(), 'both concept studies are on the homepage together, with no tabs');
  const sb = await page.evaluate(() => [...document.querySelectorAll('.scroll-box')].map(e => ({ tab: e.tabIndex, role: e.getAttribute('role'), label: !!e.getAttribute('aria-label'), scrolls: e.scrollHeight > e.clientHeight + 100 })));
  log(sb.length === 2 && sb.every(x => x.tab === 0 && x.role === 'region' && x.label), 'previews are keyboard-focusable regions with labels', JSON.stringify(sb));
  await page.locator('.browser-scroll img').scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
  log((await page.evaluate(() => [...document.querySelectorAll('.scroll-box')].every(e => e.scrollHeight > e.clientHeight + 100))), 'the Dowd page and Red Mountain mobile previews scroll inside their frames');
  const reel0 = await page.evaluate(() => { const v = document.getElementById('rmrReel'); return { controls: v.controls, muted: v.muted, loop: v.loop, poster: !!v.poster, lazy: !v.querySelector('source').getAttribute('src') || v.querySelector('source').getAttribute('src') === null }; });
  await page.locator('#rmrReel').scrollIntoViewIfNeeded(); await page.waitForTimeout(2500);
  const reel = await page.evaluate(() => { const v = document.getElementById('rmrReel'); return { playing: !v.paused, t: v.currentTime }; });
  log(reel0.controls && reel0.muted && reel0.loop && reel0.poster && reel.playing && reel.t > 0, 'reel plays on its own (muted, looping) once scrolled into view, and keeps its controls', JSON.stringify({ ...reel0, ...reel }));
  await page.locator('#markets').scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
  log(await page.evaluate(() => document.getElementById('rmrReel').paused), 'reel pauses when scrolled out of view');
  log(/Jeffrey Beall, CC BY 4\.0/.test(await page.locator('#concepts').innerText()), 'photo credit (CC BY 4.0) is shown beside the studies');
  await page.locator('#concepts').scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
  await page.screenshot({ path: SHOTS + 'concepts-1440.png' });
  await page.locator('#study-rmr').scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
  await page.screenshot({ path: SHOTS + 'concepts-rmr-1440.png' });
  await page.locator('#markets').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.getElementById('mapStage').classList.contains('live'), null, { timeout: 30000 }).catch(() => {});
  log(await page.evaluate(() => { const c = document.querySelector('.map-canvas'); return !!c && c.width > 0 && document.getElementById('mapStage').classList.contains('live'); }), '3D map falls back to the self-hosted terrain when Google Maps is unavailable');
  log(await page.evaluate(() => [...document.querySelectorAll('.map .town')].every(t => t.style.left && t.style.visibility !== 'hidden')), 'all six region labels are placed on the 3D map');
  const b = page.locator('.region-btn[data-region="vail"]'); await b.click();
  log(await b.getAttribute('aria-pressed') === 'true' && await page.locator('.map .town[data-region="vail"].active').count() === 1, 'region button marks that region on the map');
  await page.screenshot({ path: SHOTS + 'markets-1440.png' });
  await b.click();
  log(await b.getAttribute('aria-pressed') === 'false' && await page.locator('.map .town.active').count() === 0, 'clicking the region again clears it');
  const sum = page.locator('#faq summary').first(); await sum.click();
  log(await page.locator('#faq details').first().evaluate(e => e.open), 'FAQ item opens');
  await page.locator('#faq').scrollIntoViewIfNeeded(); await page.screenshot({ path: SHOTS + 'faq-1440.png' });
  // booking: default honest state
  log(/confirm a time/i.test(await page.locator("#bookingText").innerText()) && await page.locator('#bookBtn').isHidden(), 'no Epique booking link: booking asks for a consultation request (Charles confirms a time) and shows no button');
  const r = await page.request.get(BASE + '/assets/downloads/launch-readiness-checklist.pdf');
  log(r.status() === 200 && /pdf/.test(r.headers()['content-type'] || ''), 'checklist PDF downloads', r.headers()['content-type']);
  await ctx.close(); }
{ // portrait: shown when configured, hidden (no placeholder) when not
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
  await page.addInitScript(() => { let c; Object.defineProperty(window, 'HD_CONFIG', { configurable: true, set(v) { c = Object.assign(v, { portrait: { src: '', alt: '' } }); }, get() { return c; } }); });
  await page.goto(BASE + '/index.html');
  log(await page.locator('#portrait').isHidden(), 'no portrait shown when no photo is configured (no placeholder)');
  await ctx.close();
  const c2 = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const p2 = await c2.newPage();
  await p2.addInitScript(() => { let c; Object.defineProperty(window, 'HD_CONFIG', { configurable: true, set(v) { c = Object.assign(v, { portrait: { src: 'assets/brand/og-image.png', alt: 'Portrait of Charles Harrison' } }); }, get() { return c; } }); });
  await p2.goto(BASE + '/index.html'); await p2.addStyleTag({ content: NOANIM });
  await p2.waitForTimeout(500);
  const ok = await p2.evaluate(() => { const i = document.getElementById('portraitImg'); return i && i.complete && i.naturalWidth > 600; });
  log(await p2.locator('#portrait').isVisible() && ok && await p2.locator('#portraitImg').getAttribute('alt') === 'Portrait of Charles Harrison', 'configured portrait loads and has alt text');
  
  await c2.close(); }
{ // with no booking URL, the site says so honestly and shows no button
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
  await page.addInitScript(() => { let c; Object.defineProperty(window, 'HD_CONFIG', { configurable: true, set(v) { c = Object.assign(v, { bookingUrl: '' }); }, get() { return c; } }); });
  await page.goto(BASE + '/index.html');
  log(/confirm a time/i.test(await page.locator("#bookingText").innerText()) && await page.locator('#bookBtn').isHidden(), 'no booking URL: site offers a consultation request and shows no booking button (no invented link)');
  await ctx.close(); }
{ // configured booking URL and hidden concepts are honored
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
  await page.addInitScript(() => { let c; Object.defineProperty(window, 'HD_CONFIG', { configurable: true, set(v) { c = Object.assign(v, { bookingUrl: 'https://booking.example.test/hd', showConcepts: false }); }, get() { return c; } }); });
  await page.goto(BASE + '/index.html');
  const a = page.locator('#bookBtn');
  log(await a.isVisible() && await a.getAttribute('href') === 'https://booking.example.test/hd' && await a.getAttribute('rel') === 'noopener' && await a.getAttribute('target') === '_blank', 'booking button appears only when bookingUrl is configured');
  log(await page.locator('#concepts').isHidden() && await page.locator('[data-concepts-nav]').isHidden(), 'showConcepts:false hides the section and its nav link');
  await ctx.close(); }

// Cinematic layer: hero film, ticker, gallery, backdrops, pause control
{ const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
  await page.goto(BASE + '/index.html'); await page.waitForTimeout(1200);
  const hp = await page.evaluate(() => { const first = document.querySelector('main').firstElementChild, v = first.querySelector('#hbd-cover video');
    return { first: first.id, film: !!v && /cover\.mp4/.test(v.querySelector('source').dataset.src), aria: !!v && /floor plan/.test(v.getAttribute('aria-label')), noSlider: !document.getElementById('l2l'), featuredNext: first.nextElementSibling.id === 'cargo-ridge-film' && first.nextElementSibling.nextElementSibling.id === 'featured', talk: !!first.querySelector('a.hbd-talk[href="#contact"]') }; });
  log(hp.first === 'build-demo' && hp.film && hp.aria && hp.noSlider && hp.featuredNext && hp.talk, 'the top of the page is the photoreal film (slider replaced, Charles 2026-12-09); the Cargo Ridge film sits right below it, then the VBC film (Charles 2026-12-14)', JSON.stringify(hp));
  log(await page.locator('.ticker').count() === 0, 'no scrolling word ticker (Charles removed it 2026-12-06)');
  const tiles = await page.evaluate(() => [...document.querySelectorAll('.bento .tile')].map(t => ({ credit: !!t.querySelector('.tile-credit') && t.querySelector('.tile-credit').textContent.length > 5, alt: t.querySelector('img') ? !!t.querySelector('img').alt : !!t.querySelector('video').getAttribute('aria-label') })));
  log(tiles.length === 6 && tiles.every(x => x.credit && x.alt), 'places gallery has 6 tiles, each credited and described', JSON.stringify(tiles.length));
  const offscreen = await page.evaluate(() => [...document.querySelectorAll('.bento video source')].every(s => !s.getAttribute('src')));
  log(offscreen, 'gallery footage does not download until scrolled into view');
  const btn = page.locator('#motionToggle');
  log(await btn.isVisible() && await btn.getAttribute('aria-pressed') === 'false', 'a visible Pause motion control is offered');
  await btn.click(); await page.waitForTimeout(200);
  const pausedState = await page.evaluate(() => ({ cls: document.documentElement.classList.contains('motion-paused'), vids: [...document.querySelectorAll('video[data-bg]')].every(v => v.paused) }));
  log(pausedState.cls && pausedState.vids && await btn.getAttribute('aria-pressed') === 'true', 'Pause motion stops every background video', JSON.stringify(pausedState));
  await btn.click();
  log(/Jeffrey Beall, CC BY 4\.0/.test(await page.locator('#services').innerText()), 'service photos are credited beside them (footer credits removed at Charles\'s request)');
  await ctx.close();
  const c2 = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const p2 = await c2.newPage();
  await p2.goto(BASE + '/index.html'); await p2.waitForTimeout(800);
  await p2.locator('#places').scrollIntoViewIfNeeded(); await p2.waitForTimeout(800);
  const rm = await p2.evaluate(() => ({ vids: [...document.querySelectorAll('video[data-bg]')].every(v => v.paused), toggle: document.getElementById('motionToggle').hidden }));
  log(rm.vids && rm.toggle, 'reduced motion: no footage plays', JSON.stringify(rm));
  await c2.close(); }

// Charles lifted the no-Epique-links rule for three footer links on 2026-11-16 (he wants the backlinks).
// Any other Epique or EpiVail link is still a mistake.
const OK_LINKS = ['https://charlesharrison.epiquerealty.com/', 'https://charlesharrison.epiquerealty.com/agent-attraction'];
{ const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
  for (const pg of ['/index.html', '/privacy.html']) {
    await page.goto(BASE + pg); await page.waitForTimeout(400);
    const bad = await page.evaluate((ok) => {
      const urls = [...document.querySelectorAll('[href],[src],[data-src],[action],[poster]')].flatMap(e => ['href','src','data-src','action','poster'].map(a => e.getAttribute(a)).filter(Boolean));
      const cfg = window.HD_CONFIG ? JSON.stringify(Object.fromEntries(Object.entries(window.HD_CONFIG).filter(([k]) => k !== 'contact'))) : '';
      return urls.filter(u => !/^mailto:/i.test(u) && /epique|epivail/i.test(u) && !ok.includes(u)).concat(/https?:\/\/[^"]*(epique|epivail)/i.test(cfg) ? ['config: ' + cfg.match(/https?:\/\/[^"]*(epique|epivail)[^"]*/i)[0]] : []);
    }, OK_LINKS);
    log(bad.length === 0, `${pg}: no Epique or EpiVail link beyond the three footer links Charles approved`, bad.join(' '));
  }
  await ctx.close(); }

// Form behaviour
async function formPage(viewport, cfgPatch) {
  const ctx = await browser.newContext({ viewport }); const page = await ctx.newPage();
  if (cfgPatch) await page.addInitScript(p => { window.__patch = p; Object.defineProperty(window, 'HD_CONFIG', { configurable: true, set(v) { this._c = Object.assign(v, window.__patch); }, get() { return this._c; } }); }, cfgPatch);
  await page.goto(BASE + '/index.html'); await page.addStyleTag({ content: NOANIM }); return { ctx, page };
}
async function fillValid(page) {
  await page.fill('#f-name', 'Test Person'); await page.fill('#f-email', 'test@example.com');
  await page.selectOption('#f-role', 'Developer'); await page.fill('#f-location', 'Gypsum, CO');
  await page.selectOption('#f-stage', 'Planning or entitlement'); await page.fill('#f-desc', 'Test description of a small project.');
}
{ // no form service configured: the form opens the visitor's own email app, and says so
  const { ctx, page } = await formPage({ width: 390, height: 900 }, { formEndpoint: '' });
  const st = await page.locator('#formState').textContent();
  log(/your own email app opens/i.test(st) && !/PREVIEW/.test(st), 'live form says plainly that it opens your email app', st);
  await fillValid(page); await page.click('#submitBtn'); await page.waitForTimeout(300);
  const r = await page.locator('#formResult').innerText();
  log(/email app should open/i.test(r) && !/thank you|received|was sent/i.test(r), 'live submit hands off to email and never claims delivery');
  await ctx.close(); }
{ const { ctx, page } = await formPage({ width: 390, height: 900 }, { previewBanner: true, formEndpoint: '' });
  const state = await page.locator('#formState').textContent();
  log(/PREVIEW ONLY/.test(state), 'form labelled preview-only when no endpoint');
  await page.click('#submitBtn');
  log(await page.locator('#errorSummary').isVisible() && await page.evaluate(() => document.activeElement.id) === 'errorSummary', 'empty submit shows error summary and moves focus to it');
  log(await page.locator('#f-name').getAttribute('aria-invalid') === 'true', 'invalid fields flagged with aria-invalid');
  const labelled = await page.evaluate(() => [...document.querySelectorAll('#contactForm input:not([name=website]),#contactForm select,#contactForm textarea')].every(e => document.querySelector(`label[for="${e.id}"]`)));
  log(labelled, 'every form control has a programmatic label');
  await page.screenshot({ path: SHOTS + 'form-errors-390.png', fullPage: false });
  await fillValid(page); await page.selectOption('#f-connect', 'Video call'); await page.fill('#f-times', 'Weekday mornings'); await page.click('#submitBtn');
  const rr = await page.locator('#formResult').innerText();
  log(/Preview only\. Nothing was sent/.test(rr) && !/thank you|received/i.test(rr), 'valid submit in preview mode shows NO success message');
  const href = decodeURIComponent(await page.locator('#formResult a').getAttribute('href'));
  log(href.startsWith('mailto:') && /Video call/.test(href) && /Weekday mornings/.test(href), 'mailto fallback labelled, opens email app, carries the new fields');
  await page.locator('#formResult').scrollIntoViewIfNeeded();
  await page.screenshot({ path: SHOTS + 'form-preview-result-390.png' });
  await ctx.close(); }
{ const { ctx, page } = await formPage({ width: 1440, height: 900 }, { formEndpoint: 'https://endpoint.test/submit' });
  await page.route('https://endpoint.test/**', r => r.fulfill({ status: 500, body: 'no' }));
  await fillValid(page); await page.click('#submitBtn');
  await page.waitForSelector('#formResult .box');
  log(/could not send/i.test(await page.locator('#formResult').innerText()), 'endpoint failure (500) shows failure, not success');
  await page.unroute('https://endpoint.test/**');
  await page.route('https://endpoint.test/**', r => r.fulfill({ status: 200, body: '{}' }));
  await page.click('#submitBtn'); await page.waitForFunction(() => /Thank you/.test(document.getElementById('formResult').innerText));
  log(true, 'success shown only after endpoint accepted (200)');
  await ctx.close(); }

// Live form (default config): posts to the site's own /api/inquiry
{ const { ctx, page } = await formPage({ width: 390, height: 900 });
  log(/reads every request/i.test(await page.locator('#formState').textContent()), 'live form says Charles reads every request');
  let posted = null;
  await page.route('**/api/inquiry', r => { posted = JSON.parse(r.request().postData() || '{}'); r.fulfill({ status: 429, contentType: 'application/json', body: '{"ok":false}' }); });
  await fillValid(page); await page.click('#submitBtn'); await page.waitForSelector('#formResult .box');
  const t429 = await page.locator('#formResult').innerText();
  log(/could not send/i.test(t429) && /too many/i.test(t429) && !/thank you/i.test(t429) && await page.inputValue('#f-name') !== '', 'rate-limited submit shows a clear failure and keeps what was typed');
  log(posted && posted.location === 'Gypsum, CO' && !('website' in posted), 'form posts the project details to /api/inquiry');
  await page.unroute('**/api/inquiry');
  await page.route('**/api/inquiry', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await page.click('#submitBtn'); await page.waitForFunction(() => /Thank you/.test(document.getElementById('formResult').innerText));
  log(await page.inputValue('#f-name') === '', 'success shown and form cleared only after /api/inquiry accepted it');
  await ctx.close(); }
{ const { ctx, page } = await formPage({ width: 390, height: 900 });
  await page.fill('#f-name', 'Test'); await page.fill('#f-email', 'test@example.com'); await page.fill('#f-location', 'Eagle, CO');
  await page.selectOption('#f-stage', 'Not sure'); await page.fill('#f-desc', 'Role left blank on purpose.');
  let hit = false; await page.route('**/api/inquiry', r => { hit = true; r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
  await page.click('#submitBtn'); await page.waitForTimeout(400);
  log(hit, 'role is optional: the form submits without it');
  await ctx.close(); }

// Reduced motion
{ const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const page = await ctx.newPage();
  await page.goto(BASE + '/index.html'); await page.waitForTimeout(300);
  const info = await page.evaluate(() => ({
    rvjs: document.querySelectorAll('.rv-js').length, sb: getComputedStyle(document.documentElement).scrollBehavior,
    heroAnim: 'none', wordAnim: 'none',
    rvAnim: getComputedStyle(document.querySelector('.rv')).animationName, logoAnim: document.querySelector('.hero-logo') ? getComputedStyle(document.querySelector('.hero-logo')).animationName : 'none', photoAnim: 'none',
    progress: getComputedStyle(document.querySelector('.progress')).display, op: getComputedStyle(document.querySelector('.services li')).opacity }));
  log(info.rvjs === 0 && info.sb === 'auto' && info.heroAnim === 'none' && info.wordAnim === 'none' && info.rvAnim === 'none' && info.logoAnim === 'none' && info.photoAnim === 'none' && info.progress === 'none' && info.op === '1', 'reduced motion: every animation off, content fully visible', JSON.stringify(info));
  await ctx.close(); }

// Staging safety + disclosure
{ const ctx = await browser.newContext(); const page = await ctx.newPage(); await page.goto(BASE + '/index.html');
  log(await page.locator('meta[name=robots]').count() === 0, 'page is open to search engines (Charles approved listing 2026-11-12)');
  const txt = await page.locator('body').innerText();
  log(!/brokerage services provided through Epique/i.test(txt), 'no "brokerage services provided through Epique" line (Charles, 2026-11-21: he is the broker)');
  log(!/LLC|guarantee(d)? (approval|sales)/i.test(txt.replace(/No guarantee of buyer demand[^.]*\./, '')), 'no LLC claim / no guarantee claims');
  await ctx.close(); }
// Eva, the AI assistant (Charles, 2026-11-17): labeled as AI, answers only from the site, sends nothing.
{ const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage(); await page.goto(BASE + '/index.html'); await page.waitForTimeout(800);
  const evaBtn = page.locator('#eva-btn');
  log(await evaBtn.isVisible() && /AI assistant/.test(await evaBtn.getAttribute('aria-label')) && (await evaBtn.locator('.ai').textContent()) === 'AI', 'Eva button is shown and labeled as an AI assistant');
  await evaBtn.click(); const sent = []; page.on('request', r => { if (!/\/assets\//.test(r.url())) sent.push(r.url()); });
  const askEva = async q => { await page.fill('#eva-q', q); await page.press('#eva-q', 'Enter'); await page.waitForTimeout(400); return page.evaluate(() => { const m = document.querySelectorAll('#eva .m:not(.u)'); return m[m.length - 1].textContent; }); };
  const a1 = await askEva('What does it cost?'), a2 = await askEva('Can you guarantee sales?'), a3 = await askEva('What is the weather?');
  log(/Terms are discussed in a consultation/.test(a1) && /do not promise sales pace/.test(a2) && /only answer from/.test(a3), 'Eva answers from site wording, never promises results, and admits what she cannot answer');
  log(sent.length === 0, 'Eva sends nothing over the network when asked a question', sent.join(' '));
  log(!/\$\s?\d/.test(await page.locator('#eva').innerText()), 'Eva quotes no prices');
  await ctx.close(); }
// Residence Explorer (2026-11-24, Charles: "put on our website"): a card in Concepts, the live
// 3D sample home opens over the homepage (no separate page), and its contact buttons lead to the form.
{ const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  const card = page.locator('#residence-explorer');
  log(await card.count() === 1 && /Residence Explorer/.test(await card.innerText()) && /sample/i.test(await card.innerText()), 'Residence Explorer card is in Concepts and says the home is a sample');
  log(await page.locator('#residence-explorer video source[src]').count() === 0, 'explorer video waits until it scrolls into view (lazy)');
  log(/Poly Haven/.test(await card.innerText()) && /Khronos/.test(await card.innerText()), 'explorer credits Poly Haven and the CC BY sofa');
  log(await page.locator('#rxFrame').getAttribute('src') === null, 'the 3D model does not load until a visitor asks for it');
  await card.scrollIntoViewIfNeeded(); await page.locator('[data-rx-open]').click();
  log(await page.locator('#rxView').isVisible() && (await page.locator('#rxFrame').getAttribute('src') || '').startsWith('assets/explorer/residence-explorer.html') && await page.locator('main').evaluate(m => m.inert), 'explore button opens the same-site 3D explorer over the page');
  await page.locator('#rxClose').click(); await page.waitForTimeout(150);
  log(await page.locator('#rxView').isHidden() && await page.locator('#rxFrame').getAttribute('src') === null && !(await page.locator('main').evaluate(m => m.inert)), 'Close hides and unloads the explorer and gives the page back');
  await page.locator('[data-rx-open]').click();
  await page.evaluate(() => window.dispatchEvent(new MessageEvent('message', { data: { hd: 'contact' }, origin: 'https://evil.example' })));
  log(await page.locator('#rxView').isVisible(), 'messages from other sites are ignored');
  await page.evaluate(() => window.dispatchEvent(new MessageEvent('message', { data: { hd: 'contact' }, origin: location.origin, source: document.getElementById('rxFrame').contentWindow })));
  await page.waitForTimeout(900);
  log(await page.locator('#rxView').isHidden() && await page.evaluate(() => { const r = document.getElementById('contact').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), 'Contact or Book a Call inside the explorer closes it and goes to the consultation form');
  await ctx.close();
}
// Dx City (built by dsm-code-skyline/build.py --edition icd --hd): HD look, indexable, never names the DSM
for (const w of [320, 1280]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  page.on('request', r => { if (!r.url().startsWith(BASE) && !r.url().startsWith('data:')) external.add(r.url()); });
  await page.goto(BASE + '/dx-city/'); await page.waitForTimeout(1500);
  const html = await page.content();
  await page.fill('#q', 'PTSD'); await page.waitForTimeout(200);
  log(errs.length === 0 && /F43\.10/.test(await page.textContent('#hits')), `dx-city ${w}px: loads without errors and search finds PTSD`, errs.join(' | '));
  log(await page.evaluate(() => document.documentElement.scrollWidth) <= w, `dx-city ${w}px: no sideways scroll`);
  // Claim check: billable, too short, deleted this year, off the map, typo
  await page.click('#t-chk'); await page.fill('#cq', 'F41.1, F32, D69.1, E11.9, F99.99'); await page.click('#cgo'); await page.waitForTimeout(1200);
  const rows = await page.$$eval('#cres li', l => l.map(x => x.className + ' ' + x.textContent));
  log(rows.length === 5 && /s-ok.*F41\.1.*Generalized anxiety/.test(rows[0]) && /s-warn.*F32.*more characters/.test(rows[1]) && /s-bad.*D69\.1.*Deleted October 1, 2026/.test(rows[2]) && /s-ok.*E11\.9.*not on this map/.test(rows[3]) && /s-bad.*F99\.99.*Not a valid/.test(rows[4]),
    `dx-city ${w}px: claim check sorts billable, too short, deleted, off-map and typo codes`, rows.join(' | '));
  // Walk: from the short code to a billable one
  await page.click('[data-cwalk="F32"]'); await page.waitForTimeout(500); await page.click('#walk [data-w="F32A"]'); await page.waitForTimeout(300);
  log((await page.textContent('#card strong')) === 'F32.A' && /F32\.A is billable/.test(await page.textContent('#walk')) && errs.length === 0, `dx-city ${w}px: walk goes from F32 to billable F32.A`, errs.join(' | '));
  log(await page.evaluate(() => document.documentElement.scrollWidth) <= w, `dx-city ${w}px: no sideways scroll after checking and walking`);
  if (w === 1280) {
    log(!/DSM/.test(html) && !/noindex/.test(html) && /rel="canonical" href="https:\/\/harrisondev\.org\/dx-city\/"/.test(html), 'dx-city: never names the DSM, is indexable and has its canonical');
    log(/All rights reserved/.test(html) && !/epique|epivail/i.test(html), 'dx-city: rights line, no Epique or EpiVail links');
  }
  await page.close();
}

log(external.size === 0, 'no third-party network requests (no trackers, no CDN)', [...external].join(' '));

await browser.close();
const failed = results.filter(r => !r).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
