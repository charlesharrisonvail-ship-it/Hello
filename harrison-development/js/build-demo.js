/* Build studio: loads the studio when the visitor reaches it (or taps, on phones), sizes it, and opens it full screen. */
(function () {
  var box = document.getElementById("hbd-studio"); if (!box) return;
  var root = document.documentElement, go = document.getElementById("hbd-go"), msg = document.getElementById("hbd-msg"), cover = document.getElementById("hbd-cover"), f = null, h = 0, full = false;
  function start() {
    if (f) return; cover.classList.add("hbd-busy"); msg.textContent = "Loading the studio…";
    f = document.createElement("iframe"); f.title = "Build studio: make your own house film"; f.src = "assets/studio/index.html?v=20261205a"; f.allow = "fullscreen"; box.appendChild(f);
    setTimeout(function () { if (!box.classList.contains("hbd-on")) msg.textContent = "Still loading. On a slow connection this can take a minute."; }, 15000);
  }
  function fill(name) { var d = document.getElementById("f-desc"); if (d && !d.value.trim()) { d.value = "I tried the build studio" + (name ? " (" + name + ")" : "") + " and would like to talk about a film for my project: "; d.dispatchEvent(new Event("input", { bubbles: true })); } }
  addEventListener("message", function (e) {
    if (!f || e.source !== f.contentWindow || e.origin !== location.origin || !e.data) return; var k = e.data.hbs, v = e.data.v;
    if (k === "h" && !full) { h = v; f.style.height = v + "px"; }
    if (k === "ready") box.classList.add("hbd-on");
    if (k === "open") {
      full = !!v; if (full) box.style.height = box.offsetHeight + "px";
      f.classList.toggle("hbd-full", full); root.classList.toggle("hbd-lock", full); if (!full) box.style.height = "";
    }
    if (k === "cta") { fill(v); var c = document.getElementById("contact"); if (c) c.scrollIntoView(); }
  });
  go.addEventListener("click", start);
  document.querySelectorAll("[data-hbd-cta]").forEach(function (a) { a.addEventListener("click", function () { fill(""); }); });
  var c = navigator.connection, light = matchMedia("(pointer: coarse)").matches || innerWidth < 800 || (c && c.saveData);
  if (!light && "IntersectionObserver" in window) new IntersectionObserver(function (es, o) { if (es[es.length - 1].isIntersecting) { o.disconnect(); start(); } }, { rootMargin: "500px" }).observe(box);
})();
