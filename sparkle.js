// Twinkling four-point star glints drawn on a canvas.
// Usage: data-sparkle="<count>" on a container. Optional data-focus="x,y" (0..1)
// and data-mfocus for mobile, to cluster glints around a point, e.g. a diamond.
// Stops (and clears) while <html data-motion="off">.
// Dark mode: white glints, additive blending. Light mode: gold glints, normal blending.
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isLight = () => document.documentElement.dataset.mode === "light";

  function star(ctx, x, y, r, a, rot, light) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.6);
    if (light) {
      g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.2, "rgba(236,206,140,1)"); g.addColorStop(1, "rgba(176,141,87,0)");
      ctx.shadowColor = "rgba(176,141,87,.6)"; ctx.shadowBlur = r;
    } else {
      g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.25, "rgba(255,246,220,.85)"); g.addColorStop(1, "rgba(255,240,200,0)");
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.moveTo(0, 0); ctx.quadraticCurveTo(r * .12, r * .12, r * 1.6, 0); ctx.quadraticCurveTo(r * .12, -r * .12, 0, 0);
    }
    ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r * .28, 0, 7); ctx.fill();
    ctx.restore();
  }

  function init(host) {
    const c = document.createElement("canvas"); c.className = "sparkles";
    host.insertBefore(c, host.querySelector(".hero-inner, .reviews-inner") || null);
    const ctx = c.getContext("2d");
    const count = reduce ? 6 : +host.dataset.sparkle || 40;
    let W, H, focus, parts = [];
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = host.clientWidth; H = host.clientHeight;
      c.width = W * dpr; c.height = H * dpr; c.style.width = W + "px"; c.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const f = (innerWidth <= 1000 && host.dataset.mfocus) || host.dataset.focus || "";
      focus = f ? f.split(",").map(Number) : null;
    }
    function spawn(p, first) {
      const near = focus && Math.random() < .7;
      p.x = near ? (focus[0] + (Math.random() - .5) * .16) * W : Math.random() * W;
      p.y = near ? (focus[1] + (Math.random() - .5) * .2) * H : Math.random() * H;
      p.r = near ? 4 + Math.random() * 11 : 1.5 + Math.random() * 5;
      p.life = 0; p.dur = 70 + Math.random() * 120; p.rot = Math.random() * .8; p.vr = (Math.random() - .5) * .02;
      p.delay = first ? Math.random() * 160 : Math.random() * 40;
      return p;
    }
    function reset() { size(); parts.forEach((p) => spawn(p, true)); }
    size();
    for (let i = 0; i < count; i++) parts.push(spawn({}, true));
    addEventListener("resize", reset);
    addEventListener("themechange", reset);
    let visible = true, stopped = false;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(host);
    (function loop() {
      requestAnimationFrame(loop);
      if (!visible) return;
      if (document.documentElement.dataset.motion === "off") { if (!stopped) { ctx.clearRect(0, 0, W, H); stopped = true; } return; } // the site's motion button
      stopped = false;
      const light = host.dataset.tone ? host.dataset.tone === "light" : isLight(); // data-tone fixes it per section
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = light ? "source-over" : "lighter";
      for (const p of parts) {
        if (p.delay > 0) { p.delay--; continue; }
        p.life++; p.rot += p.vr;
        const t = p.life / p.dur, a = Math.sin(Math.PI * t) ** 2;
        star(ctx, p.x, p.y, p.r * (.6 + .4 * a), a * .95, p.rot, light);
        if (p.life >= p.dur) spawn(p);
      }
    })();
  }
  document.querySelectorAll("[data-sparkle]").forEach(init);
})();
