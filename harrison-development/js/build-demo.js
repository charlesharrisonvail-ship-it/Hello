/* House build demo: swaps between finished, watermarked films. Nothing here renders or exports. */
(function () {
  var box = document.getElementById("build-demo"); if (!box) return;
  var $ = function (id) { return document.getElementById(id); }, v = $("hbd-v"), play = $("hbd-play"), seek = $("hbd-seek"), end = $("hbd-end"), err = $("hbd-err"), blue = $("hbd-blue");
  var DIR = "assets/build-demo/", pick = { home: "gable", season: "summer" }, isBlue = false, started = false, wanted = false, drag = false;
  var NAMES = { gable: "glass gable", modern: "modern", aframe: "A-frame" };
  var still = function () { return matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("motion-paused"); };
  var file = function () { return DIR + (isBlue ? "blueprint" : pick.home + "-" + pick.season); };
  function go() { wanted = true; started = true; end.hidden = true; err.textContent = ""; if (!v.getAttribute("src")) v.src = file() + ".mp4"; if (v.ended) v.currentTime = 0; var p = v.play(); if (p) p.catch(function () {}); }
  function load(run) { v.pause(); end.hidden = true; seek.value = 0; v.poster = file() + ".jpg"; v.removeAttribute("src"); v.load(); v.setAttribute("aria-label", isBlue ? "Sample film: blueprint lines rise into a finished home" : "Sample film: a " + NAMES[pick.home] + " home is built on an empty lot in " + pick.season + ", then landscaped"); if (run) go(); }
  function marks() { box.querySelectorAll("[data-hbd]").forEach(function (g) { g.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(!isBlue && pick[g.dataset.hbd] === b.value)); }); }); blue.setAttribute("aria-pressed", String(isBlue)); }
  box.querySelectorAll("[data-hbd]").forEach(function (g) { g.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; pick[g.dataset.hbd] = b.value; isBlue = false; marks(); load(true); }); });
  blue.addEventListener("click", function () { isBlue = !isBlue; marks(); load(true); });
  play.addEventListener("click", function () { if (v.paused) go(); else { wanted = false; v.pause(); } });
  $("hbd-again").addEventListener("click", function () { go(); play.focus(); });
  ["play", "pause", "ended"].forEach(function (n) { v.addEventListener(n, function () { play.textContent = v.paused ? "Play" : "Pause"; }); });
  v.addEventListener("ended", function () { wanted = false; end.hidden = false; });
  v.addEventListener("error", function () { if (v.getAttribute("src")) err.textContent = "This film did not load. Please try again."; });
  v.addEventListener("timeupdate", function () { if (!drag && v.duration) seek.value = v.currentTime / v.duration * 1000; });
  seek.addEventListener("input", function () { drag = true; wanted = false; v.pause(); end.hidden = true; if (!v.getAttribute("src")) v.src = file() + ".mp4"; var set = function () { if (v.duration) v.currentTime = Math.min(v.duration - .05, seek.value / 1000 * v.duration); }; if (v.duration) set(); else v.addEventListener("loadedmetadata", set, { once: true }); });
  seek.addEventListener("change", function () { drag = false; });
  box.querySelector(".hbd-screen").addEventListener("contextmenu", function (e) { e.preventDefault(); });
  /* start once when first seen; pause when scrolled away */
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) { if ((!started && !still()) || wanted) go(); } else if (!v.paused) v.pause(); }, { threshold: .45 }).observe(v);
  /* carry the visitor's choice into the contact form, without replacing anything they typed */
  box.querySelectorAll("[data-hbd-cta]").forEach(function (a) { a.addEventListener("click", function () { wanted = false; v.pause(); var d = document.getElementById("f-desc"); if (d && !d.value.trim()) { d.value = "I watched the " + (isBlue ? "blueprint" : NAMES[pick.home] + " home (" + pick.season + ")") + " sample and would like to talk about a film for my project: "; d.dispatchEvent(new Event("input", { bubbles: true })); } }); });
})();
