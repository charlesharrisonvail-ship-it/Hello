/* Hero line-to-light slider: drag (or arrow keys) to compare the plan with the finished home. */
(function () {
  var s = document.getElementById('l2l'), h = document.getElementById('l2l-handle');
  if (!s || !h) return;
  var x = 56, drag = false, raf = 0;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rest = function () { return window.innerWidth < 900 ? 50 : 56; };
  function set(v) {
    x = Math.max(0, Math.min(100, v));
    s.style.setProperty('--x', x + '%');
    h.setAttribute('aria-valuenow', Math.round(x));
    h.setAttribute('aria-valuetext', Math.round(100 - x) + '% finished home');
  }
  function pos(e) { var r = s.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  s.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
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
  // One gentle reveal on load: the finished home draws in from the right, then rests.
  var paused = document.documentElement.classList.contains('motion-paused');
  if (reduce || paused) { set(rest()); return; }
  var from = 92, to = rest(), t0 = null;
  set(from);
  function step(t) {
    if (t0 === null) t0 = t;
    var p = Math.min(1, (t - t0) / 1800), e = 1 - Math.pow(1 - p, 3);
    set(from + (to - from) * e);
    raf = p < 1 ? requestAnimationFrame(step) : 0;
  }
  setTimeout(function () { if (!drag) raf = requestAnimationFrame(step); }, 600);
})();
