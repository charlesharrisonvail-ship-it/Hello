/* Hero line-to-light slider: drag (or arrow keys) to compare the line drawing with the AI image. */
(function () {
  var s = document.getElementById('l2l'), h = document.getElementById('l2l-handle');
  if (!s || !h) return;
  var x = 62, drag = false, raf = 0;
  var mob = function () { return window.innerWidth <= 760; };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function set(v) {
    x = Math.max(mob() ? 0 : 30, Math.min(100, v));
    s.style.setProperty('--p', x);
    h.setAttribute('aria-valuenow', Math.round(x));
    h.setAttribute('aria-valuetext', Math.round(100 - x) + '% AI image');
  }
  function pos(e) {
    var r = s.getBoundingClientRect(), left = mob() ? r.left : r.left + r.width * 0.26, w = mob() ? r.width : r.width * 0.74;
    return (e.clientX - left) / w * 100;
  }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  s.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    if (!mob() && e.clientX < s.getBoundingClientRect().left + s.getBoundingClientRect().width * 0.26) return;
    stop(); drag = true; s.classList.add('dragging');
    try { s.setPointerCapture(e.pointerId); } catch (err) {}
    set(pos(e));
  });
  s.addEventListener('pointermove', function (e) { if (drag) set(pos(e)); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) {
    s.addEventListener(t, function () { drag = false; s.classList.remove('dragging'); });
  });
  h.addEventListener('keydown', function (e) {
    var k = e.key, st = e.shiftKey ? 10 : 2, v = null;
    if (k === 'ArrowLeft' || k === 'ArrowDown') v = x - st;
    else if (k === 'ArrowRight' || k === 'ArrowUp') v = x + st;
    else if (k === 'Home') v = 0;
    else if (k === 'End') v = 100;
    if (v !== null) { e.preventDefault(); stop(); set(v); }
  });
  var rest = function () { return mob() ? 50 : 62; };
  var off = document.documentElement.getAttribute('data-motion') === 'off';
  if (reduce || off) { set(rest()); return; }
  var from = 94, to = rest(), t0 = null;
  set(from);
  function step(t) {
    if (t0 === null) t0 = t;
    var p = Math.min(1, (t - t0) / 1800), ez = 1 - Math.pow(1 - p, 3);
    set(from + (to - from) * ez);
    raf = p < 1 ? requestAnimationFrame(step) : 0;
  }
  setTimeout(function () { if (!drag) raf = requestAnimationFrame(step); }, 600);
})();
