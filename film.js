/* The atelier film: five short photographic clips (film/<id>/d 1600x900, film/<id>/m 720x900 phone crop, 12 fps webp frames),
   scrubbed by the scroll on a canvas. Each clip plays across its share of the section and cross-fades into the next one,
   with a big serif title, an italic line, a "01 / 05" counter and a stage index on the edge.
   Motion off (button or reduced motion): five stills with their words instead. */
(function () {
  "use strict";
  var H = document.documentElement, ROOT = H.getAttribute("data-root") || "";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var sm = function (t) { return t * t * (3 - 2 * t); };
  var motionOn = function () { return H.getAttribute("data-motion") !== "off"; };
  var tr = function (o) { if (!o) return ""; if (typeof o === "string") return o; return o[H.lang] || o.he || o.en || ""; };
  var pad2 = function (i) { return String(i).padStart(2, "0"); };
  var pad3 = function (i) { return String(i).padStart(3, "0"); };
  var XF0 = 0.22, BG = "#E9E0D2";

  function Film(sec) {
    var id = sec.getAttribute("data-film"), F = FILMS[id], N = F.clips, NF = F.frames, D = (NF - 1) / F.fps;
    var stage = $(".film-stage", sec), cv = $(".film-cv", sec), cx = cv.getContext("2d");
    var chs = $(".film-chs", sec), dotsOl = $(".film-dots", sec), hint = $(".film-hint", sec), bar = $(".film-load i", sec);
    var set = null, img = [], loaded = 0, want = false, W = 0, Hh = 0, DPR = 1, hdrH = 0, mob = false, rtl = false;
    var pS = -1, scrolled = false, t0 = performance.now(), chEls = [], dots = [], visible = false;
    var me = { sec: sec, tick: tick, resize: resize, render: render, wake: function () { want = true; load(); } };

    function pickSet() { return innerWidth / innerHeight < 0.85 ? "m" : "d"; } // same breakpoint as maison.css (max-aspect-ratio: 85/100): tablets in portrait get the stacked phone layout
    function src(k, i) { return ROOT + "film/" + id + "/" + set + "/" + (k + 1) + "_" + pad3(i + 1) + ".webp"; }
    function load() {
      var s = pickSet();
      if (!want || s === set) return;
      set = s; loaded = 0; img = [];
      for (var k = 0; k < N; k++) img.push(new Array(NF));
      // progressive: one frame a second of every clip first, then finer passes; inside a pass the clip nearest the scroll comes first
      var passes = [], seen = {}, total = 0;
      [24, 12, 6, 3, 1].forEach(function (st) {
        var pass = [];
        for (var k = 0; k < N; k++) {
          var lst = [];
          for (var i = 0; i < NF; i += st) if (!seen[k * 1000 + i]) { seen[k * 1000 + i] = 1; lst.push(i); }
          if (st === 24 && !seen[k * 1000 + NF - 1]) { seen[k * 1000 + NF - 1] = 1; lst.push(NF - 1); }
          pass.push(lst); total += lst.length;
        }
        passes.push(pass);
      });
      var mySet = set, active = 0;
      function pick() {
        while (passes.length) {
          var pass = passes[0], c = clamp(Math.floor(Math.max(0, pS) * N), 0, N - 1);
          for (var d = 0; d < N; d++) {
            var ks = d === 0 ? [c] : [c + d, c - d];
            for (var j = 0; j < ks.length; j++) { var kk = ks[j]; if (kk >= 0 && kk < N && pass[kk].length) return [kk, pass[kk].shift()]; }
          }
          passes.shift();
        }
        return null;
      }
      (function next() {
        var ki;
        while (active < 6 && (ki = pick())) {
          (function (ki) {
            var im = new Image(); active++; im.decoding = "async";
            im.onload = function () {
              active--; if (mySet !== set) return;
              img[ki[0]][ki[1]] = im; loaded++;
              if (bar) bar.style.transform = "scaleX(" + (loaded / total) + ")";
              if (loaded === total) sec.classList.add("ready");
              kick(); next();
            };
            im.onerror = function () { active--; next(); };
            im.src = src(ki[0], ki[1]);
          })(ki);
        }
      })();
    }
    function resize() {
      DPR = Math.min(2, devicePixelRatio || 1); W = stage.clientWidth; Hh = stage.clientHeight;
      cv.width = Math.round(W * DPR); cv.height = Math.round(Hh * DPR);
      mob = pickSet() === "m"; rtl = H.dir === "rtl";
      var h = $(".hdr"); hdrH = h ? h.offsetHeight : 64;
      sec.style.setProperty("--u", (mob ? 1 : Math.min(W / 1440, Hh / 810)) + "px");
      load(); kick();
    }
    function near(k, i) {
      var a = img[k]; if (!a) return null;
      if (a[i]) return a[i];
      for (var d = 1; d < NF; d++) { if (a[i - d]) return a[i - d]; if (a[i + d]) return a[i + d]; }
      return null;
    }
    // desktop: cover the stage, keep the jewel at fx when the sides are cropped; mirrored in RTL so the words get the free side
    // phone: the clip spans the width at the top, fading into the ivory where the words begin
    function place(im, k) {
      var iw = im.naturalWidth, ih = im.naturalHeight;
      if (mob) {
        var dw = W, dh = ih * W / iw, y = clamp(Hh - 300 - dh, hdrH - 0.15 * dh, hdrH + 20);
        return { x: 0, y: y, w: dw, h: dh, flip: false };
      }
      var s = Math.max(W / iw, Hh / ih), w = iw * s, h2 = ih * s, fx = F.fx[k] || 0.62;
      var x = w - W > 1 ? clamp(W * 0.62 - fx * w, W - w, 0) : (W - w) / 2;
      return { x: x, y: (Hh - h2) / 2, w: w, h: h2, flip: rtl };
    }
    function drawImg(im, k, al) {
      var p = place(im, k);
      cx.globalAlpha = al;
      if (p.flip) { cx.save(); cx.translate(W, 0); cx.scale(-1, 1); cx.drawImage(im, p.x, p.y, p.w, p.h); cx.restore(); }
      else cx.drawImage(im, p.x, p.y, p.w, p.h);
      cx.globalAlpha = 1;
      return p;
    }
    function drawChapter(k, tsec, al) {
      if (al <= 0) return null;
      var f = clamp(tsec * F.fps, 0, NF - 1), i = Math.floor(f), fr = f - i;
      var a = near(k, i); if (!a) return null;
      var p = drawImg(a, k, al);
      if (fr > 0.01 && i + 1 < NF && img[k][i + 1] && img[k][i]) drawImg(img[k][i + 1], k, al * fr);
      return p;
    }
    function fades(p) {
      if (!mob || !p) return;
      var top = p.y, bot = p.y + p.h, g;
      g = cx.createLinearGradient(0, top, 0, top + 46); g.addColorStop(0, "rgba(233,224,210,1)"); g.addColorStop(1, "rgba(233,224,210,0)");
      cx.fillStyle = g; cx.fillRect(0, top, W, 46);
      g = cx.createLinearGradient(0, bot - 110, 0, bot); g.addColorStop(0, "rgba(233,224,210,0)"); g.addColorStop(1, "rgba(233,224,210,1)");
      cx.fillStyle = g; cx.fillRect(0, bot - 110, W, 111);
    }
    function progress() {
      var r = sec.getBoundingClientRect(), span = r.height - innerHeight;
      return span > 0 ? clamp(-r.top / span, 0, 1) : 0;
    }
    function vis(el, o, y) {
      el.style.opacity = o.toFixed(3); el.style.visibility = o <= 0.001 ? "hidden" : "visible";
      el.style.transform = mob ? "translateY(" + y.toFixed(1) + "px)" : "translateY(calc(-50% + " + y.toFixed(1) + "px))";
    }
    function tick(now) {
      var r = sec.getBoundingClientRect();
      visible = !(r.bottom < -50 || r.top > innerHeight + 50);
      // the site header turns light while it sits over the ivory film, and dark again after it
      var hdr = $(".hdr"), dr = $("#drawer");
      var hh = hdr ? hdr.offsetHeight : hdrH; // live height: the utility row collapses once the header turns solid
      if (hdr) hdr.classList.toggle("on-ivory", r.top <= hh + 1 && r.bottom > hh && !(dr && dr.classList.contains("open")));
      if (!visible) return false;
      var p = progress();
      if (pS < 0) pS = p;
      pS += (p - pS) * 0.14;
      if (Math.abs(p - pS) < 0.0002) pS = p;
      if (pS > 0.002) scrolled = true;
      var pos = pS * N, k = Math.min(N - 1, Math.floor(pos)), local = pos - k;
      // cross-fade length per transition; F.xfFrames shortens one (e.g. ch4 -> ch5, two rings in different places would ghost)
      var XF = F.xfFrames && F.xfFrames[k] ? Math.min(XF0, F.xfFrames[k] / NF) : XF0;
      cx.setTransform(DPR, 0, 0, DPR, 0, 0);
      cx.fillStyle = BG; cx.fillRect(0, 0, W, Hh);
      var play = clamp(local / (1 - XF * 0.5), 0, 1), tk = play * D, idle = false;
      if (k === 0 && !scrolled && pS === 0) { idle = true; var T = ((now - t0) / 1000) % D; tk = T < D * 0.5 ? T : D - T; tk *= 0.6; }
      var pl = drawChapter(k, tk, 1);
      var xf = k < N - 1 ? sm(clamp((local - (1 - XF)) / XF, 0, 1)) : 0;
      var pn = xf > 0 ? drawChapter(k + 1, 0, xf) : null;
      fades(pl || pn);
      chEls.forEach(function (el, i) {
        var o = 0, y = 0;
        if (i === k) { o = k === N - 1 ? 1 : 1 - sm(clamp((local - (1 - XF * 1.2)) / (XF * 0.6), 0, 1)); y = -30 * (1 - o); }
        if (i === k + 1 && xf > 0) { o = sm(clamp((xf - 0.5) / 0.5, 0, 1)); y = 30 * (1 - o); }
        if (i === 0 && k === 0 && local < 0.02) { o = 1; y = 0; }
        vis(el, o, y);
      });
      var cur = xf > 0.5 ? k + 1 : k;
      dots.forEach(function (d, i) { if (i === cur) d.setAttribute("aria-current", "step"); else d.removeAttribute("aria-current"); });
      if (hint) hint.style.opacity = pS > 0.02 ? 0 : 1;
      return idle || Math.abs(p - pS) > 0.0002 || loaded < N * NF;
    }
    function jump(k) {
      var r = sec.getBoundingClientRect(), span = r.height - innerHeight;
      var target = scrollY + r.top + span * ((k + (k ? 0.08 : 0.01)) / N);
      if (window.__lenis) window.__lenis.scrollTo(target); else scrollTo({ top: target, behavior: motionOn() ? "smooth" : "auto" });
    }
    function render() {
      chs.innerHTML = ""; dotsOl.innerHTML = ""; chEls = []; dots = [];
      var nn = pad2(N);
      F.chapters.forEach(function (C, k) {
        var d = document.createElement("div"); d.className = "fch";
        d.innerHTML = '<p class="fch-no">' + pad2(k + 1) + " / " + nn + '</p><p class="fch-h"></p><p class="fch-p"></p>';
        $(".fch-h", d).innerHTML = tr(C.h); // trusted, from data.js (line breaks only)
        $(".fch-p", d).textContent = tr(C.p);
        chs.appendChild(d); chEls.push(d);
        var li = document.createElement("li"), b = document.createElement("button");
        b.type = "button"; b.textContent = pad2(k + 1);
        b.setAttribute("aria-label", pad2(k + 1) + " · " + tr(C.h).replace(/<br>/g, " "));
        b.addEventListener("click", function () { jump(k); });
        li.appendChild(b); dotsOl.appendChild(li); dots.push(b);
      });
      dotsOl.setAttribute("aria-label", tr(F.title));
      if (hint) hint.textContent = tr(F.hint);
      $(".film-flat h2", sec).textContent = tr(F.title);
      var list = $(".film-flat ol", sec); list.innerHTML = "";
      F.chapters.forEach(function (C, k) {
        var li = document.createElement("li"), im = document.createElement("img"), h3 = document.createElement("h3"), p = document.createElement("p");
        im.src = ROOT + "film/" + id + "/d/" + (k + 1) + "_" + pad3(C.still) + ".webp"; im.alt = ""; im.loading = "lazy"; im.width = 1600; im.height = 900;
        h3.textContent = tr(C.h).replace(/<br>/g, " "); p.textContent = tr(C.p);
        li.appendChild(im); li.appendChild(h3); li.appendChild(p); list.appendChild(li);
      });
    }
    return me;
  }

  var films = [], running = false;
  function loop(now) {
    if (!motionOn()) { running = false; return; }
    var busy = false;
    films.forEach(function (f) { if (f.tick(now)) busy = true; });
    if (busy) requestAnimationFrame(loop); else running = false;
  }
  function kick() { if (!running && motionOn()) { running = true; requestAnimationFrame(loop); } }

  function init() {
    if (!window.FILMS) return;
    Array.prototype.forEach.call(document.querySelectorAll(".film[data-film]"), function (s) { if (FILMS[s.getAttribute("data-film")]) films.push(Film(s)); });
    if (!films.length) return;
    films.forEach(function (f) { f.render(); f.resize(); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) films.forEach(function (f) { if (f.sec === e.target) { f.wake(); kick(); } }); }); }, { rootMargin: "200% 0px 200% 0px" });
    films.forEach(function (f) { io.observe(f.sec); });
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", function () { films.forEach(function (f) { f.resize(); }); kick(); });
    addEventListener("motionchange", function () {
      if (!motionOn()) { var h = $(".hdr"); if (h) h.classList.remove("on-ivory"); } films.forEach(function (f) { if (motionOn()) { f.wake(); f.resize(); } }); kick(); });
    kick();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
