/* The atelier: five photographic clips of a ring being made (used with permission, see CREDITS.md), each in its own section
   as a plain looping video (video/atelier/<k>-d.mp4 1600x900, <k>-m.mp4 720x900 phone crop), with its "01 / 05" number,
   big serif title and italic line beside it, the section colour of its stage, and a stage index on the edge.
   Videos load one screen ahead, play while on screen and pause off screen. Motion off: the stills, nothing plays. */
(function () {
  "use strict";
  var H = document.documentElement, ROOT = H.getAttribute("data-root") || "";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var motionOn = function () { return H.getAttribute("data-motion") !== "off"; };
  var tr = function (o) { if (!o) return ""; if (typeof o === "string") return o; return o[H.lang] || o.he || o.en || ""; };
  var pad2 = function (i) { return String(i).padStart(2, "0"); };
  var rgb = function (h) { h = h.replace("#", ""); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join(" "); };
  var SVGNS = "http://www.w3.org/2000/svg", PHONE = matchMedia("(max-aspect-ratio: 85/100)"), DIM = { d: [1600, 900], m: [720, 900] }, ROW = matchMedia("(max-width: 900px), (max-aspect-ratio: 85/100)");

  function Atelier(sec) {
    var id = sec.getAttribute("data-film"), F = FILMS[id], N = F.clips, CO = F.callouts || null;
    var TONES = (F.tones || ["#E9E0D2"]).map(rgb);
    var chs = $(".film-chs", sec), dotsOl = $(".film-dots", sec), secs = [], vids = [], dots = [], co = null, set = "";
    var near = {}, seen = {};

    function render() {
      chs.innerHTML = ""; dotsOl.innerHTML = ""; secs = []; vids = []; dots = [];
      $(".film-title", sec).textContent = tr(F.title);
      F.chapters.forEach(function (C, k) {
        var s = document.createElement("article"); s.className = "fsec"; s.id = "atelier-" + (k + 1);
        s.style.setProperty("--t", TONES[Math.min(k, TONES.length - 1)]);
        s.setAttribute("aria-labelledby", "fch-h" + (k + 1));
        s.innerHTML = '<div class="fsec-media"><video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" disablepictureinpicture></video>' +
          '<div class="film-veil" aria-hidden="true"></div></div>' +
          '<div class="fch"><p class="fch-no">' + pad2(k + 1) + " / " + pad2(N) + '</p><h3 class="fch-h" id="fch-h' + (k + 1) + '"></h3><p class="fch-p"></p></div>';
        $(".fch-h", s).innerHTML = tr(C.h); // trusted, from data.js (line breaks only)
        $(".fch-p", s).textContent = tr(C.p);
        if (k === 0 && F.hint) { var h = document.createElement("p"); h.className = "film-hint"; h.setAttribute("aria-hidden", "true"); h.textContent = tr(F.hint); s.appendChild(h); }
        var v = $("video", s); v.muted = true; v.defaultMuted = true; v._k = k;
        chs.appendChild(s); secs.push(s); vids.push(v);
        var li = document.createElement("li"), b = document.createElement("button");
        b.type = "button"; b.textContent = pad2(k + 1);
        b.setAttribute("aria-label", pad2(k + 1) + " · " + tr(C.h).replace(/<br>/g, " "));
        b.addEventListener("click", function () { jump(k); });
        li.appendChild(b); dotsOl.appendChild(li); dots.push(b);
      });
      dotsOl.setAttribute("aria-label", tr(F.title));
      if (CO) buildCallouts(secs[CO.hold]);
    }
    // the clip for this screen shape; the poster is the clip's first frame (motion on) or the stage's still (motion off)
    function sources() {
      var s = PHONE.matches ? "m" : "d", changed = s !== set; set = s;
      vids.forEach(function (v, k) {
        var src = ROOT + "video/atelier/" + (k + 1) + "-" + s + ".mp4?v=1";
        v.poster = ROOT + "video/atelier/" + (k + 1) + "-" + s + (motionOn() ? "" : "-still") + ".jpg?v=1";
        if (changed || v.getAttribute("src") !== src) { v.setAttribute("src", src); v.preload = near[k] ? "auto" : "none"; if (near[k]) v.load(); }
      });
    }
    function play(v) {
      if (!motionOn() || !seen[v._k]) return;
      if (v.readyState < 3) { if (!v._wait) { v._wait = 1; v.addEventListener("canplay", function () { v._wait = 0; play(v); }, { once: true }); if (v.preload !== "auto") { v.preload = "auto"; v.load(); } } return; } // start once it can run: no stall
      if (v.paused) v.play().catch(function () {});
    }
    // desktop: cover the section, keep the jewel at fx when the sides are cropped (same framing as the old film)
    function place() {
      var W = sec.clientWidth;
      secs.forEach(function (s, k) {
        if (set === "m") { s.style.removeProperty("--ox"); return; }
        var Hh = s.clientHeight, iw = DIM.d[0], ih = DIM.d[1], sc = Math.max(W / iw, Hh / ih), w = iw * sc, fx = F.fx[k] || 0.62;
        var x = w - W > 1 ? clamp(W * 0.62 - fx * w, W - w, 0) : (W - w) / 2;
        s.style.setProperty("--ox", (w - W > 1 ? (x / (W - w)) * 100 : 50).toFixed(2) + "%");
      });
      if (co) callouts();
    }
    function buildCallouts(s) {
      var media = $(".fsec-media", s);
      co = { wrap: document.createElement("div"), svg: document.createElementNS(SVGNS, "svg"), els: [], s: s };
      co.wrap.className = "film-co"; co.wrap.setAttribute("aria-hidden", "true"); co.wrap.appendChild(co.svg); media.appendChild(co.wrap);
      co.els = CO.items.map(function (it) {
        var line = document.createElementNS(SVGNS, "polyline"), dot = document.createElementNS(SVGNS, "circle"), lab = document.createElement("span");
        dot.setAttribute("r", "3"); co.svg.appendChild(line); co.svg.appendChild(dot);
        lab.className = "fco"; lab.innerHTML = tr(it.t); co.wrap.appendChild(lab); // trusted, from data.js (<bdi> only)
        return { it: it, line: line, dot: dot, lab: lab };
      });
    }
    // the leader lines follow the photo's framing: photo pixels -> section pixels
    function callouts() {
      var media = $(".fsec-media", co.s), W = media.clientWidth, Hh = media.clientHeight, mob = set === "m", rtl = H.dir === "rtl";
      var iw = DIM[set][0], ih = DIM[set][1], sc, x0, y0;
      if (mob) { sc = W / iw; x0 = 0; y0 = (Hh - ih * sc) / 2; }
      else { sc = Math.max(W / iw, Hh / ih); var w = iw * sc, fx = F.fx[CO.hold] || 0.62; x0 = w - W > 1 ? clamp(W * 0.62 - fx * w, W - w, 0) : (W - w) / 2; y0 = (Hh - ih * sc) / 2; }
      co.svg.setAttribute("viewBox", "0 0 " + W + " " + Hh);
      co.els.forEach(function (c) {
        var a = mob ? c.it.m : c.it.d, pts = [], len = 0, j;
        for (j = 0; j < 6; j += 2) { var x = x0 + a[j] * sc; if (rtl && !mob) x = W - x; pts.push([x, y0 + a[j + 1] * sc]); }
        var out = pts[2][0] > pts[0][0], lw = c.lab.offsetWidth + 14, edge = mob ? 8 : 100; // keep the label on screen, clear of the stage index
        if (out && pts[2][0] + lw > W - edge) pts[2][0] = Math.max(pts[1][0] + 8, W - edge - lw);
        if (!out && pts[2][0] - lw < edge) pts[2][0] = Math.min(pts[1][0] - 8, edge + lw);
        for (j = 1; j < 3; j++) len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
        c.line.setAttribute("points", pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "));
        c.line.style.strokeDasharray = len.toFixed(1); c.line.style.strokeDashoffset = len.toFixed(1);
        c.dot.setAttribute("cx", pts[0][0].toFixed(1)); c.dot.setAttribute("cy", pts[0][1].toFixed(1));
        c.lab.style.left = pts[2][0].toFixed(1) + "px"; c.lab.style.top = pts[2][1].toFixed(1) + "px";
        c.lab.style.transform = "translate(" + (out ? "6px" : "calc(-100% - 6px)") + ",-50%)";
      });
    }
    function jump(k) {
      var el = secs[k];
      if (window.__lenis) window.__lenis.scrollTo(el); else el.scrollIntoView({ behavior: motionOn() ? "smooth" : "auto" });
    }
    // chrome: the header turns to the stage colour over the atelier; the index shows while it is on screen
    var hdr = $(".hdr"), dr = $("#drawer"), ticking = false;
    function chrome() {
      ticking = false;
      var r = sec.getBoundingClientRect(), vh = innerHeight, hh = hdr ? hdr.offsetHeight : 64, cur = 0;
      if (hdr) hdr.classList.toggle("on-ivory", motionOn() && r.top <= hh + 1 && r.bottom > hh && !(dr && dr.classList.contains("open")));
      sec.classList.toggle("on", r.top < vh * 0.5 && r.bottom > (ROW.matches ? vh - 8 : vh * 0.5)); // the bottom-row index leaves before the next section's content reaches it
      for (var k = 0; k < secs.length; k++) { if (secs[k].getBoundingClientRect().top <= hh + 1) cur = k; }
      H.style.setProperty("--ftone", TONES[Math.min(cur, TONES.length - 1)]);
      var mid = 0;
      for (k = 0; k < secs.length; k++) { if (secs[k].getBoundingClientRect().top <= vh * 0.5) mid = k; }
      dots.forEach(function (d, i) { if (i === mid) d.setAttribute("aria-current", "step"); else d.removeAttribute("aria-current"); });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(chrome); } }

    render(); sources(); place(); chrome();
    // one screen ahead: start downloading; on screen: play; off screen: pause
    var ahead = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var v = e.target; if (!e.isIntersecting || near[v._k] || !motionOn()) return; near[v._k] = true; if (v.preload !== "auto") { v.preload = "auto"; v.load(); } });
    }, { rootMargin: "100% 0px" });
    var onScreen = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var v = e.target; seen[v._k] = e.isIntersecting; if (e.isIntersecting) play(v); else if (!v.paused) v.pause(); });
    }, { threshold: 0.01 });
    var reveal = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); } });
    }, { threshold: 0.3 });
    vids.forEach(function (v) { ahead.observe(v); onScreen.observe(v); });
    secs.forEach(function (s) { reveal.observe(s); });
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", function () { sources(); place(); onScroll(); });
    addEventListener("motionchange", function () {
      sources();
      vids.forEach(function (v) { if (motionOn()) play(v); else v.pause(); });
      if (!motionOn() && hdr) hdr.classList.remove("on-ivory"); onScroll();
    });
    window.FILM = { videos: function () { return vids.map(function (v) { return { src: v.currentSrc, paused: v.paused, t: +v.currentTime.toFixed(2), pre: v.preload }; }); } }; // read-only test hook
  }

  function init() {
    if (!window.FILMS) return;
    Array.prototype.forEach.call(document.querySelectorAll(".film[data-film]"), function (s) { if (FILMS[s.getAttribute("data-film")]) Atelier(s); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
