/* Smooth wheel scrolling for the whole page (Lenis, MIT), like the atelier reference.
   Off when motion is off (the motion button or the device's reduce-motion setting); touch keeps the native scroll.
   In-page links (#...) glide to their target under the fixed header and then take focus. */
(function () {
  "use strict";
  var H = document.documentElement, lenis = null, raf = 0;
  var motionOn = function () { return H.getAttribute("data-motion") !== "off"; };
  function frame(t) { if (!lenis) return; lenis.raf(t); raf = requestAnimationFrame(frame); }
  function start() {
    if (lenis || !window.Lenis || !motionOn()) return;
    lenis = new Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true, syncTouch: false });
    window.__lenis = lenis;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (!lenis) return;
    cancelAnimationFrame(raf); lenis.destroy(); lenis = null; window.__lenis = null;
  }
  function hdrH() { var h = document.querySelector(".hdr-row"); return h ? h.offsetHeight : 0; }

  document.addEventListener("click", function (e) {
    if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = decodeURIComponent(a.getAttribute("href").slice(1));
    var el = id ? document.getElementById(id) : null;
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { offset: id === "main" ? 0 : -hdrH(), onComplete: function () {
      if (!el.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    } });
    if (history.pushState) history.pushState(null, "", "#" + id);
  });

  // a modal dialog or the open menu: let it scroll on its own, the page stays put
  function sync() {
    if (!lenis) return;
    var busy = document.querySelector("dialog[open]") || (document.getElementById("drawer") || { classList: { contains: function () { return false; } } }).classList.contains("open");
    if (busy) lenis.stop(); else lenis.start();
  }
  new MutationObserver(sync).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["open", "class"] });

  addEventListener("motionchange", function () { if (motionOn()) start(); else stop(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
