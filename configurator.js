// Ring configurator: metal × side stones × diamond shape → one photo per combination.
// Photos live in img/config/<metal>-<side>-<cut>.webp (3840 px) and -1920.webp.
// img/config/manifest.json lists the files that exist; the section stays hidden
// until all 18 are there, so the page never shows a half-built configurator.
(function () {
  const sec = document.getElementById("create");
  if (!sec) return;
  const METALS = ["yellow", "white", "rose"], SIDES = ["pave", "plain"], CUTS = ["round", "oval", "pear"];
  const NAME = { yellow: "cfgYellow", white: "cfgWhite", rose: "cfgRose", pave: "cfgPave", plain: "cfgPlain", round: "cfgRound", oval: "cfgOval", pear: "cfgPear" };
  const img = document.getElementById("cfgImg"), next = document.getElementById("cfgNext");
  const t = (k, x) => (window.I18N ? I18N.t(k, x) : k);
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("no-motion");
  const key = (m, s, c) => `${m}-${s}-${c}`;
  const src = (k) => `img/config/${k}.webp`;
  const srcset = (k) => `img/config/${k}-1920.webp 1920w, img/config/${k}.webp 3840w`;
  const val = (n) => sec.querySelector(`input[name="${n}"]:checked`).value;
  const loaded = new Map();

  function preload(k) {
    if (loaded.has(k)) return loaded.get(k);
    const i = new Image(); i.sizes = img.sizes; i.srcset = srcset(k); i.src = src(k);
    const p = i.decode().catch(() => {}); loaded.set(k, p); return p;
  }
  function alt(m, s, c) {
    const lc = (x) => (/^(en|ru)$/.test(window.I18N && I18N.lang) ? x.toLowerCase() : x);
    return t("cfgAlt", { m: lc(t(NAME[m])), s: lc(t(NAME[s])), c: lc(t(NAME[c])) });
  }

  let busy = 0;
  async function show() {
    const m = val("cfgMetal"), s = val("cfgSide"), c = val("cfgCut"), k = key(m, s, c), my = ++busy;
    await preload(k);
    if (my !== busy) return;
    img.alt = alt(m, s, c);
    if (reduce()) { img.srcset = srcset(k); img.src = src(k); }
    else {
      next.srcset = srcset(k); next.src = src(k);
      sec.classList.add("swap");
      setTimeout(() => { if (my !== busy) return; img.srcset = srcset(k); img.src = src(k); sec.classList.remove("swap"); }, 420);
    }
    // warm the neighbours: one change away on any axis
    METALS.forEach((x) => preload(key(x, s, c))); SIDES.forEach((x) => preload(key(m, x, c))); CUTS.forEach((x) => preload(key(m, s, x)));
  }

  fetch("img/config/manifest.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : []))
    .then((have) => {
      const need = METALS.flatMap((m) => SIDES.flatMap((s) => CUTS.map((c) => key(m, s, c))));
      if (!need.every((k) => have.includes(k))) return; // not ready: stay hidden
      img.sizes = next.sizes = "(max-width: 860px) 100vw, 60vw";
      sec.hidden = false;
      sec.addEventListener("change", show);
      show();
    })
    .catch(() => {});
})();
