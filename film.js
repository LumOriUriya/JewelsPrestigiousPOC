/* Scroll film: a 3D-rendered 4K sequence (film/<id>/d 3840x2160, film/<id>/m 1080x1920) cut into frames and scrubbed by the scroll on a canvas.
   The stages of the film are listed beside it (Scroll Transformation): the current one is lit, one word in the gold accent.
   With motion off (or reduced motion) the film becomes a list of stages with a still frame each. */
(function () {
  "use strict";
  var H = document.documentElement, films = [], ROOT = H.getAttribute("data-root") || "";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ss = function (a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  var motionOn = function () { return H.getAttribute("data-motion") !== "off"; };
  var pad = function (i) { return String(i).padStart(3, "0"); };
  var t = function (k) { return window.I18N ? window.I18N.t(k) : k; };
  var tr = function (o) { if (!o) return ""; if (typeof o === "string") return o; return o[H.lang] || o.he || o.en || ""; };
  var el = function (tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) { if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  };

  function Film(sec) {
    var id = sec.getAttribute("data-film"), F = FILMS[id], N = F.frames;
    var stage = $(".film-stage", sec), cv = $(".film-cv", sec), cx = cv.getContext("2d");
    var panel = $(".film-panel", sec), steps = $(".film-steps", sec), cta = $(".film-cta", sec), bar = $(".film-load i", sec), intro = $(".film-intro", sec);
    var set = null, frames = [], loaded = 0, want = false, W = 0, Hh = 0, DPR = 1, pS = -1, lastIdx = -1, active = -2;
    var me = { sec: sec, tick: tick, resize: resize, render: render, wake: function () { want = true; load(); } };
    function pickSet() { return F.single || innerWidth / innerHeight >= 0.9 ? "d" : "m"; }
    function src(i) { return ROOT + "film/" + id + "/" + set + "/" + pad(i + 1) + ".webp"; }
    function load() {
      var s = pickSet();
      if (!want || s === set) return;
      set = s; frames = new Array(N); loaded = 0; lastIdx = -1;
      var order = [], seen = {};
      [16, 8, 4, 2, 1].forEach(function (st) { for (var i = 0; i < N; i += st) if (!seen[i]) { seen[i] = 1; order.push(i); } });
      var mySet = set, active_ = 0;
      (function next() {
        while (active_ < 6 && order.length) {
          (function (i) {
            var im = new Image(); active_++; im.decoding = "async";
            im.onload = function () {
              active_--; if (mySet !== set) return;
              frames[i] = im; loaded++; kick();
              if (bar) bar.style.transform = "scaleX(" + (loaded / N) + ")";
              if (loaded === N) sec.classList.add("ready");
              lastIdx = -1; next();
            };
            im.onerror = function () { active_--; next(); };
            im.src = src(i);
          })(order.shift());
        }
      })();
    }
    function resize() {
      DPR = Math.min(2, devicePixelRatio || 1); W = stage.clientWidth; Hh = stage.clientHeight;
      cv.width = Math.round(W * DPR); cv.height = Math.round(Hh * DPR); lastIdx = -1;
      load();
    }
    function nearest(i) {
      if (frames[i]) return frames[i];
      for (var d = 1; d < N; d++) { if (frames[i - d]) return frames[i - d]; if (frames[i + d]) return frames[i + d]; }
      return null;
    }
    function cover(im) {
      var iw = im.naturalWidth, ih = im.naturalHeight, s = Math.max(cv.width / iw, cv.height / ih), dw = iw * s, dh = ih * s;
      cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = "high";
      cx.drawImage(im, (cv.width - dw) / 2, (cv.height - dh) / 2, dw, dh);
    }
    function draw(p) {
      var idx = clamp(Math.round(p * (N - 1)), 0, N - 1), im = nearest(idx);
      if (!im || (idx === lastIdx && frames[idx])) return;
      lastIdx = frames[idx] ? idx : -1;
      cover(im);
    }
    function progress() {
      var r = sec.getBoundingClientRect(), span = r.height - innerHeight;
      return span > 0 ? clamp(-r.top / span, 0, 1) : 0;
    }
    function chapterAt(p) { for (var i = 0; i < F.chapters.length; i++) if (p < F.chapters[i].to || i === F.chapters.length - 1) return i; return 0; }

    function tick() {
      var r = sec.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return false;
      var p = progress();
      if (pS < 0) pS = p;
      pS += (p - pS) * 0.16;
      if (Math.abs(p - pS) < 0.0002) pS = p;
      var c = chapterAt(pS), C = F.chapters[c], u = clamp((pS - C.from) / (C.to - C.from), 0, 1);
      draw(pS);
      if (c !== active) { active = c; setChapter(); }
      var showIntro = F.intro && c === 0;
      var last = c === F.chapters.length - 1;
      var po = (showIntro ? ss(0.52, 0.66, u) : ss(0.04, 0.2, u)) * (last ? 1 : 1 - ss(0.84, 0.97, u));
      panel.style.opacity = po.toFixed(3);
      panel.style.transform = "translate3d(0," + ((1 - po) * 18).toFixed(1) + "px,0)";
      Array.prototype.forEach.call(steps.querySelectorAll("i"), function (b, k) { var Ck = F.chapters[k]; b.style.transform = "scaleX(" + clamp((pS - Ck.from) / (Ck.to - Ck.from), 0, 1).toFixed(4) + ")"; });
      if (intro) {
        var io = showIntro ? ss(0.12, 0.45, u) : 1;
        intro.style.opacity = (1 - io).toFixed(3);
        intro.style.transform = "translate3d(0," + (-io * 8).toFixed(2) + "vh,0)";
        intro.style.pointerEvents = io > 0.5 ? "none" : "";
      }
      cta.classList.toggle("on", last && u > 0.35);
      return Math.abs(p - pS) > 0.0002 || lastIdx < 0;
    }
    function setChapter() {
      var C = F.chapters[active];
      $(".fp-line", panel).textContent = tr(C.line);
      Array.prototype.forEach.call(steps.querySelectorAll("button"), function (b, k) {
        if (k === active) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      });
    }
    function jump(k) {
      var r = sec.getBoundingClientRect(), span = r.height - innerHeight, C = F.chapters[k];
      var target = scrollY + r.top + span * (C.from + (C.to - C.from) * (F.intro && k === 0 ? 0.9 : 0.45));
      scrollTo({ top: target, behavior: motionOn() ? "smooth" : "auto" });
    }
    // a stage line like "Cast in *gold*": the word between stars gets the accent colour
    function tagEl(C) {
      var txt = tr(C.tag || C.name), span = el("span", { "class": "st-t" });
      txt.split(/(\*[^*]+\*)/).forEach(function (part) {
        if (!part) return;
        if (part.charAt(0) === "*") span.appendChild(el("em", { text: part.slice(1, -1) })); else span.appendChild(document.createTextNode(part));
      });
      return span;
    }
    function render() {
      if (F.accent) sec.style.setProperty("--accent", F.accent);
      steps.innerHTML = "";
      F.chapters.forEach(function (C, k) {
        var b = el("button", { type: "button" }, [tagEl(C), el("span", { "class": "st-bar", "aria-hidden": "true" }, [el("i")])]);
        b.addEventListener("click", function () { jump(k); });
        steps.appendChild(el("li", {}, [b]));
      });
      steps.setAttribute("aria-label", tr(F.title));
      if (intro) {
        $(".kicker", intro).textContent = tr(F.kicker);
        $("h2", intro).textContent = tr(F.title);
        $(".lead", intro).textContent = tr(F.lead);
        $(".cue span", intro).textContent = tr(F.cue);
      }
      var list = $(".film-flat ol", sec); list.innerHTML = "";
      F.chapters.forEach(function (C) {
        list.appendChild(el("li", {}, [
          el("img", { src: ROOT + "film/" + id + "/d/" + pad(C.still) + ".webp", alt: "", loading: "lazy", width: "3840", height: "2160" }),
          el("h3", { text: tr(C.name) }), el("p", { text: tr(C.line) })
        ]));
      });
      var a = $("a", cta); a.href = F.cta.href; $(".fc-t", a).textContent = t(F.cta.key);
      if (intro) intro.style.backgroundImage = motionOn() ? "" : 'url("' + ROOT + 'film/' + id + '/d/' + pad(F.chapters[0].still) + '.webp")';
      active = -2; lastIdx = -1;
    }
    return me;
  }

  var running = false;
  function loop() {
    if (!motionOn()) { running = false; return; }
    var busy = false;
    films.forEach(function (f) { if (f.tick()) busy = true; });
    if (busy) requestAnimationFrame(loop); else running = false;
  }
  function kick() { if (!running && motionOn()) { running = true; requestAnimationFrame(loop); } }

  function init() {
    if (!window.FILMS) return;
    Array.prototype.forEach.call(document.querySelectorAll(".film[data-film]"), function (s) { films.push(Film(s)); });
    if (!films.length) return;
    films.forEach(function (f) { f.render(); f.resize(); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { films.forEach(function (f) { if (f.sec === e.target) { f.wake(); kick(); } }); } }); }, { rootMargin: "150% 0px 150% 0px" });
    films.forEach(function (f) { io.observe(f.sec); });
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", function () { films.forEach(function (f) { f.resize(); }); kick(); });
    addEventListener("motionchange", function () { films.forEach(function (f) { f.render(); if (motionOn()) f.wake(); }); kick(); });
    kick();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
