/* Build studio: loads the studio when the visitor reaches it (or taps, on phones), sizes it, and opens it full screen. */
(function () {
  var box = document.getElementById("hbd-studio"); if (!box) return;
  var SRC = "assets/studio/index.html?v=20261207c1", root = document.documentElement, go = document.getElementById("hbd-go"), msg = document.getElementById("hbd-msg"), cover = document.getElementById("hbd-cover"), f = null, h = 0, full = false;
  function start() {
    if (f) return; cover.classList.add("hbd-busy");
    f = document.createElement("iframe"); f.title = "HD Build Studio: make your own project film"; f.src = SRC; f.allow = "fullscreen"; box.appendChild(f);
    setTimeout(function () { if (!box.classList.contains("hbd-on") && msg.textContent) msg.textContent = "Still loading. On a slow connection this can take a minute."; }, 15000);
  }
  function fill(name) { var d = document.getElementById("f-desc"); if (d && !d.value.trim()) { d.value = "I tried the HD Build Studio" + (name ? " (" + name + ")" : "") + " and would like to talk about a film for my project: "; d.dispatchEvent(new Event("input", { bubbles: true })); } }
  addEventListener("message", function (e) {
    if (!f || e.source !== f.contentWindow || e.origin !== location.origin || !e.data) return; var k = e.data.hbs, v = e.data.v;
    if (k === "h" && !full) { h = v; f.style.height = v + "px"; }
    if (k === "ready") { box.classList.add("hbd-on"); cover.classList.remove("hbd-busy"); if (msg.textContent) { msg.textContent = "The studio is ready below."; f.scrollIntoView(); } }
    if (k === "open") {
      full = !!v; if (full) box.style.height = box.offsetHeight + "px";
      f.classList.toggle("hbd-full", full); root.classList.toggle("hbd-lock", full); if (!full) box.style.height = "";
    }
    if (k === "cta") { fill(v); var c = document.getElementById("contact"); if (c) c.scrollIntoView(); }
  });
  go.addEventListener("click", function () { if (box.classList.contains("hbd-on") && f) { f.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); go.focus(); } else { msg.textContent = "Loading the studio…"; start(); } });
  // The panel follows the film: four 9.8 s segments, each built from lot to finish in its first 78-80%:
  // residences (Modern/summer/golden, Chalet/fall/day), then Silver Larch, a conceptual
  // subdivision and its base village, both winter into dusk. -1 = no choice lit for that row.
  var vid = cover.querySelector("video"), SEG = [[0, 0, 0, 0, 72], [0, 1, 0, 1, 45], [1, -1, -1, 2, 84], [2, -1, -1, 2, 86]], NS = SEG.length, last = "";
  function mark(k, i) { var el = cover.querySelector('[data-k="' + k + '"]'); if (!el) return; Array.prototype.forEach.call(el.children, function (c, n) { c.classList.toggle("on", n === i); }); }
  function sync() {
    var d = vid.duration || 39.3, t = vid.currentTime % d, n = Math.min(NS - 1, Math.floor(t / (d / NS))), u = (t - n * d / NS) / (d / NS), st = u < 0.1 ? 0 : u < 0.6 ? 1 : 2, key = n + "-" + st;
    if (key === last) return; last = key; var g = SEG[n];
    mark("scale", g[0]); mark("home", g[1]); mark("finish", g[2]); mark("season", g[3]); mark("stage", st);
    var b = cover.querySelector(".hbd-sl b"); if (b) b.style.width = g[4] + "%";
  }
  if (vid) { var tk = null; vid.addEventListener("timeupdate", sync); vid.addEventListener("play", function () { clearInterval(tk); tk = setInterval(sync, 200); }); vid.addEventListener("pause", function () { clearInterval(tk); sync(); }); sync(); }
  document.querySelectorAll("[data-hbd-cta]").forEach(function (a) { a.addEventListener("click", function () { fill(""); }); });
  var c = navigator.connection, light = matchMedia("(pointer: coarse)").matches || innerWidth < 800 || (c && c.saveData);
  // The studio opens only on request; nearby, its files are fetched ahead so it opens quickly.
  function warm() { if (!window.fetch) return; fetch(SRC).then(function (r) { return r.text(); }).then(function (t) { t.replace(/src="([^"]+\.js[^"]*)"/g, function (m, u) { var l = document.createElement("link"); l.rel = "prefetch"; l.href = "assets/studio/" + u; document.head.appendChild(l); return m; }); }).catch(function () {}); }
  if (!light && "IntersectionObserver" in window) new IntersectionObserver(function (es, o) { if (es[es.length - 1].isIntersecting) { o.disconnect(); warm(); } }, { rootMargin: "500px" }).observe(box);
})();
