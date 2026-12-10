/* Build studio: loads the studio when the visitor reaches it (or taps, on phones), sizes it, and opens it full screen. */
(function () {
  var box = document.getElementById("hbd-studio"); if (!box) return;
  var root = document.documentElement, go = document.getElementById("hbd-go"), msg = document.getElementById("hbd-msg"), cover = document.getElementById("hbd-cover"), f = null, h = 0, full = false;
  function start() {
    if (f) return; cover.classList.add("hbd-busy");
    f = document.createElement("iframe"); f.title = "HD Build Studio: make your own project film"; f.src = "assets/studio/index.html?v=20261209fp"; f.allow = "fullscreen"; f.tabIndex = -1; box.appendChild(f);
    setTimeout(function () { if (!box.classList.contains("hbd-on") && msg.textContent) msg.textContent = "Still loading. On a slow connection this can take a minute."; }, 15000);
  }
  function fill(name) { var d = document.getElementById("f-desc"); if (d && !d.value.trim()) { d.value = "I tried the HD Build Studio" + (name ? " (" + name + ")" : "") + " and would like to talk about a film for my project: "; d.dispatchEvent(new Event("input", { bubbles: true })); } }
  addEventListener("message", function (e) {
    if (!f || e.source !== f.contentWindow || e.origin !== location.origin || !e.data) return; var k = e.data.hbs, v = e.data.v;
    if (k === "h" && !full) { h = v; f.style.height = v + "px"; }
    if (k === "ready") { f.removeAttribute("tabindex"); box.classList.add("hbd-on"); cover.classList.remove("hbd-busy"); if (msg.textContent) { msg.textContent = "The studio is ready below."; f.scrollIntoView(); } }
    if (k === "open") {
      full = !!v; if (full) box.style.height = box.offsetHeight + "px";
      f.classList.toggle("hbd-full", full); root.classList.toggle("hbd-lock", full); if (!full) box.style.height = "";
    }
    if (k === "cta") { fill(v); var c = document.getElementById("contact"); if (c) c.scrollIntoView(); }
  });
  go.addEventListener("click", function () { if (box.classList.contains("hbd-on") && f) { f.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); go.focus(); } else { msg.textContent = "Loading the studio…"; start(); } });
  // The panel follows the film (SW = share of the running time; SEG[n][5] = fixed stage; stages Plan, Lot,
  // Frame, Finish): each house opens on its floor plan drawing itself (2026-12-09), the Modern built
  // lot to finish in summer, the landscaped Modern in fall (dark cedar), then the Chalet built in fall
  // (camera right to left) and a drone rise out over the valley.
  var vid = cover.querySelector("video"), SEG = [[0, 0, 0, 0, 72, 0], [0, 0, 0, 0, 72], [0, 0, 1, 1, 70, 3], [0, 1, 0, 1, 45, 0], [0, 1, 0, 1, 45], [0, 1, 0, 1, 45, 3]], SW = [0.0533, 0.1967, 0.4098, 0.041, 0.1967, 0.1025], NS = SEG.length, last = "";
  function mark(k, i) { var el = cover.querySelector('[data-k="' + k + '"]'); if (!el) return; Array.prototype.forEach.call(el.children, function (c, n) { c.classList.toggle("on", n === i); }); }
  function sync() {
    var d = vid.duration || 48.8, t = vid.currentTime % d, a = 0, n = 0; while (n < NS - 1 && t >= a + SW[n] * d) { a += SW[n] * d; n++; } var u = (t - a) / (SW[n] * d), st = SEG[n][5] != null ? SEG[n][5] : u < 0.15 ? 1 : u < 0.42 ? 2 : 3, key = n + "-" + st;
    if (key === last) return; last = key; var g = SEG[n];
    mark("scale", g[0]); mark("home", g[1]); mark("finish", g[2]); mark("season", g[3]); mark("stage", st);
    var b = cover.querySelector(".hbd-sl b"); if (b) b.style.width = g[4] + "%";
  }
  if (vid) { var tk = null; vid.addEventListener("timeupdate", sync); vid.addEventListener("play", function () { clearInterval(tk); tk = setInterval(sync, 200); }); vid.addEventListener("pause", function () { clearInterval(tk); sync(); }); sync(); }
  document.querySelectorAll("[data-hbd-cta]").forEach(function (a) { a.addEventListener("click", function () { fill(""); }); });
  var c = navigator.connection, light = matchMedia("(pointer: coarse)").matches || innerWidth < 800 || (c && c.saveData);
  if (!light && "IntersectionObserver" in window) new IntersectionObserver(function (es, o) { if (es[es.length - 1].isIntersecting) { o.disconnect(); start(); } }, { rootMargin: "0px" }).observe(box.parentElement.querySelector(".hbd-plans") || box);
})();
