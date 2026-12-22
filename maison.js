(function () {
  const B = window.BRAND, I = window.I18N, t = I.t, L = I.lang;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ils = (n) => "₪" + Number(n).toLocaleString(L === "ar" ? "en-US" : L);
  const asset = (p) => p; // all paths are relative to the site root
  const root = document.documentElement;
  const CATS = ["rings", "necklaces", "earrings", "bracelets"];
  const SB_HEAD = { apikey: window.DB.key, Authorization: `Bearer ${window.DB.key}`, "Accept-Profile": B.schema };

  // ---------- brand settings from the admin panel (cached, refreshed from the DB) ----------
  function mergeSettings(s) {
    if (!s) return;
    if (s.logo_img) B.logo.img = s.logo_img;
    if (s.logo_text) B.logo.text = s.logo_text;
    if (s.phone) B.phone = s.phone;
    if (s.whatsapp !== undefined && s.whatsapp !== null) B.whatsapp = String(s.whatsapp).replace(/\D/g, "");
    for (const [lg, o] of Object.entries(s.text || {})) {
      B.text[lg] = B.text[lg] || {};
      // placeholder addresses ("1 Example St.") from old settings never override the clean defaults
      for (const [k, v] of Object.entries(o || {})) if (v && !(/^(address|street|availVal|heroSub)$/.test(k) && window.isPlaceholder(v))) B.text[lg][k] = v;
    }
  }
  try { mergeSettings(JSON.parse(localStorage.getItem(`brand:${B.id}`) || "null")); } catch (e) {}

  // ---------- language picker ----------
  $("langSel").innerHTML = I.langs.map((l) => `<option value="${l}" lang="${l}"${l === L ? " selected" : ""}>${I.native[l]}</option>`).join("");
  $("langSel").onchange = (e) => I.set(e.target.value);

  // ---------- contact ----------
  const WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg>';
  const PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>';
  // no WhatsApp and no real phone (empty or a placeholder like 03-000-0000): every phone button, link and number is hidden
  const phone = () => window.realPhone(B.phone);
  const telHref = () => "tel:" + phone().replace(/\D/g, "");
  const contact = (text) => B.whatsapp
    ? { href: `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(text)}`, label: t("ctaWa"), icon: WA, wa: true }
    : phone() ? { href: telHref(), label: t("ctaCall"), icon: PHONE, wa: false }
    : { href: "#boutique", label: t("toBook"), icon: "", wa: false, none: true };
  const NEWTAB = () => `<span class="sr-only"> ${esc(t("newTab"))}</span>`;
  function setLink(el, c, html) {
    el.href = c.href; el.innerHTML = html + (c.wa ? NEWTAB() : "");
    if (c.wa) { el.target = "_blank"; el.rel = "noopener"; } else el.removeAttribute("target");
  }

  // ---------- brand: logo, images, text, contact ----------
  function renderBrand() {
    I.apply();
    document.title = `${t("name")} · ${t("city")}`;
    const lg = $("logo");
    // the accessible name starts with the visible logo text (WCAG 2.5.3)
    lg.setAttribute("aria-label", !B.logo.img && B.logo.text && !t("name").toLowerCase().includes(B.logo.text.toLowerCase()) ? `${B.logo.text} · ${t("name")}` : t("name"));
    lg.innerHTML = B.logo.img ? `<img src="${esc(B.logo.img)}" alt="" />` : `<span>${esc(B.logo.text)}</span>`;
    lg.classList.toggle("has-img", !!B.logo.img);
    $("ftrLogo").innerHTML = B.logo.img ? `<img src="${esc(B.logo.img)}" alt="" />` : esc(B.logo.text);
    $("hours").tBodies[0].innerHTML = B.hours.map(([d, h]) => `<tr><th scope="row">${esc(t(d))}</th><td dir="ltr">${esc(h || t("closed"))}</td></tr>`).join("");
    $("hours").hidden = !B.hours.length;
    $("ftrHours").textContent = B.hours.slice(0, 2).map(([d, h]) => `${t(d)} ${h}`).join(" · ");
    $("ftrPhone").textContent = phone(); $("ftrPhone").href = telHref(); $("ftrPhone").dir = "ltr"; $("ftrPhone").hidden = !phone();
    // no street on record: the boutique kicker keeps only "appointments recommended"
    if (window.isPlaceholder(t("street"))) document.querySelectorAll('[data-th="boutiqueKicker"]').forEach((k) => (k.innerHTML = k.innerHTML.replace(/^[\s·]+/, "")));
    const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(B.mapsQuery);
    $("navLink").href = maps;
    $("rating").innerHTML = B.rating ? `<b>${B.rating.value.toFixed(1)}</b><span class="st" aria-hidden="true">★★★★★</span><a href="${maps}" target="_blank" rel="noopener">${esc(B.rating.count ? t("reviewsN", { n: B.rating.count }) : t("reviews"))}${NEWTAB()}</a>` : "";
    const general = contact(t("waGeneral"));
    setLink($("callLink"), general, esc(B.whatsapp ? t("bookWa") : t("bookCall")));
    $("callLink").hidden = !!general.none; // inside the boutique section itself: nothing to call, the map link stays
    setLink($("bespokeCta"), contact(t("waBespoke")), esc(t("bespokeCta")));
    setLink($("fab"), general, general.icon);
    $("fab").hidden = !!general.none;
    setLink($("utilCall"), general, $("utilCall").querySelector("svg").outerHTML + `<span>${esc(t("contactUs"))}</span>`);
    setLink($("ftrCta"), general, esc(B.whatsapp ? t("ftrWa") : general.none ? t("toBook") : t("ftrCall")));
    $("fab").classList.toggle("wa", general.wa);
    // internal pages keep the chosen shop
    document.querySelectorAll('a[href^="accessibility.html"]').forEach((a) => (a.href = "accessibility.html?shop=" + encodeURIComponent(B.id)));
  }
  $("giftsImg").src = asset(B.images.gifts); $("bespokeImg").src = asset(B.images.bespoke); $("boutiqueImg").src = asset(B.images.boutique);
  document.querySelectorAll("[data-img]").forEach((im) => (im.src = asset(B.images.mosaic[+im.dataset.img])));
  renderBrand();

  // ---------- hero headline: split into words that fill one by word, once, after the fonts are in ----------
  let heroFilled = false;
  function heroWords() {
    const h = $("heroTitle");
    if (!h || h.querySelector(".hw")) return;
    let i = 0;
    h.innerHTML = h.textContent.split(/(\s+)/).map((w) => (/^\s*$/.test(w) ? w : `<span class="hw" style="--i:${i++}">${esc(w)}</span>`)).join("");
  }
  heroWords();

  // ---------- fonts: the header and hero words show once the web fonts are in (or after 1 s), so nothing shifts ----------
  void document.body.offsetHeight; // lay out now so the font requests start before fonts.ready is read
  Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1000))]).then(() => {
    root.classList.remove("fl");
    if (!heroFilled && root.dataset.motion !== "off") { heroFilled = true; heroWords(); $("heroTitle").classList.add("fill"); }
  });

  // ---------- mode ----------
  $("modeBtn").onclick = () => {
    const m = root.dataset.mode === "dark" ? "light" : "dark";
    root.dataset.mode = m; localStorage.setItem("luxTheme", m);
    dispatchEvent(new Event("themechange"));
  };

  // ---------- motion: one control stops the film, the dust, the sparkles and the rotating bar ----------
  const motionOn = () => root.dataset.motion !== "off";
  function setMotion(on, save) {
    root.dataset.motion = on ? "on" : "off";
    if (save) localStorage.setItem("siteMotion", root.dataset.motion);
    $("vctl").classList.toggle("paused", !on);
    $("vctl").setAttribute("aria-pressed", String(!on));
    $("vctl").setAttribute("aria-label", t(on ? "motionOff" : "motionOn"));
    if (on) playVid(); else vid.pause();
    dispatchEvent(new Event("motionchange"));
  }

  // ---------- announcement rotator: pauses on hover/focus and when motion is off; hidden slides are inert ----------
  const ann = [...$("announce").children];
  let ai = 0, annHold = false;
  const showAnn = (d) => {
    ann[ai].classList.remove("on"); ann[ai].inert = true;
    ai = (ai + d + ann.length) % ann.length;
    ann[ai].classList.add("on"); ann[ai].inert = false;
  };
  ann.forEach((a, i) => (a.inert = i !== ai));
  setInterval(() => { if (motionOn() && !annHold) showAnn(1); }, 4600);
  const promo = document.querySelector(".promo");
  promo.addEventListener("mouseenter", () => (annHold = true)); promo.addEventListener("mouseleave", () => (annHold = false));
  promo.addEventListener("focusin", () => (annHold = true)); promo.addEventListener("focusout", () => (annHold = false));
  $("promoNext").onclick = () => showAnn(1);
  $("promoPrev").onclick = () => showAnn(-1);

  // ---------- header + drawer ----------
  const hdr = $("hdr");
  const onScroll = () => hdr.classList.toggle("solid", scrollY > innerHeight * 0.85 || $("drawer").classList.contains("open"));
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("burger").onclick = () => {
    const open = $("drawer").classList.toggle("open");
    $("burger").classList.toggle("open", open); $("burger").setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : ""; onScroll();
    if (open) $("drawer").querySelector("a").focus();
  };
  $("drawer").onclick = (e) => { if (e.target.closest("a")) $("burger").click(); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("drawer").classList.contains("open")) { $("burger").click(); $("burger").focus(); } });

  // ---------- hero: film (mobile gets a vertical crop), or a still image when the brand has no film ----------
  let vid = $("heroVideo");
  const mobile = matchMedia("(max-width: 760px)").matches;
  const HOTSPOTS = (B.video && B.video.hotspots) || [];
  if (!(B.video && B.video.desktop)) {
    const hi = B.heroImage || {}, im = document.createElement("img");
    im.className = "hero-video"; im.alt = ""; im.src = (mobile && hi.mobile) || hi.desktop || "";
    const pos = (mobile && hi.mpos) || hi.pos; if (pos) im.style.objectPosition = pos;
    vid.replaceWith(im);
    vid = { src: "", currentTime: 0, play: () => Promise.resolve(), pause() {}, load() {}, addEventListener() {}, getAttribute: () => "still", removeAttribute() {} };
    B.video = { desktop: "", mobile: "", poster: "", posterMobile: "", hotspots: [] };
  }
  if (!HOTSPOTS.length) $("hint").hidden = true;
  const SRC = mobile ? B.video.mobile : B.video.desktop;
  vid.poster = mobile ? B.video.posterMobile : B.video.poster;
  let fails = 0;
  vid.addEventListener("error", () => {
    if (++fails > 3) { vid.removeAttribute("src"); vid.load(); return; }
    const tm = vid.currentTime || 0; vid.src = SRC; vid.currentTime = tm; if (motionOn()) vid.play().catch(() => {});
  });
  function playVid() {
    if (!vid.getAttribute("src")) { fails = 0; vid.src = SRC; }
    if (vid.readyState !== undefined && vid.readyState < 3) { if (!vid._wait) { vid._wait = 1; vid.addEventListener("canplay", () => { vid._wait = 0; if (motionOn()) playVid(); }, { once: true }); } return; } // start once it can run: no stall
    vid.play().catch(() => {});
  }
  $("vctl").onclick = () => setMotion(!motionOn(), true);
  setMotion(motionOn(), false);

  // ---------- account button ----------
  (function account() {
    const a = $("acct");
    a.addEventListener("click", () => localStorage.setItem("adminShop", B.id));
    try {
      const ref = new URL(window.DB.url).hostname.split(".")[0];
      const s = JSON.parse(localStorage.getItem(`sb-${ref}-auth-token`) || "null");
      if ((s?.user?.email || "").toLowerCase() === "lumoriuriya@gmail.com") {
        a.classList.add("on"); $("acctLabel").textContent = t("manage"); a.setAttribute("aria-label", t("manage")); a.title = s.user.email;
        const pic = s.user.user_metadata?.avatar_url;
        if (pic) a.querySelector("svg").outerHTML = `<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer" />`;
      }
    } catch (e) {}
  })();

  // ---------- categories ----------
  // four large tiles (engagement lives in the worlds mosaic below), numbered like chapters
  $("cats").innerHTML = CATS.map((c, i) => `
    <a class="cat reveal" href="#collection" data-cat="${c}">
      <div class="cat-media"><img src="${asset(B.images.cats[c])}" alt="" loading="lazy" /></div>
      <span class="cat-no" aria-hidden="true">0${i + 1}</span>
      <span class="cat-name">${esc(t(c))}</span>
    </a>`).join("");

  // ---------- products (catalog is in Hebrew; translations by id from brand.js) ----------
  const tr = (p) => {
    const x = L !== "he" && B.products?.[L]?.[p.id];
    return x ? { ...p, name: x[0] || p.name, metal: x[1] || p.metal, stone: x[2] || p.stone, tag: p.tag ? x[3] || p.tag : "", he: false } : { ...p, he: L !== "he" };
  };
  let products = (window.PRODUCTS || []).map(tr);
  let cat = "all";
  const heAttr = (p) => (p.he ? ' lang="he" dir="rtl"' : "");
  const card = (p) => `
    <article class="card reveal" data-id="${p.id}">
      <div class="card-media">${p.tag ? `<span class="badge"${heAttr(p)}>${esc(p.tag)}</span>` : ""}<img src="${esc(asset(p.img))}" alt="" loading="lazy" />${p.stone ? `<span class="card-peek" aria-hidden="true"${heAttr(p)}>${esc(p.stone)}</span>` : ""}</div>
      <div class="card-info"><div><h3><button class="card-link" type="button"${heAttr(p)}>${esc(p.name)}</button></h3><span class="mat"${heAttr(p)}>${esc(p.metal)}</span></div><span class="price"><bdi dir="ltr">${ils(p.price)}</bdi></span></div>
    </article>`;
  function renderRail() {
    const picks = products.filter((p) => p.tag).concat(products.filter((p) => !p.tag)).slice(0, 8);
    $("rail").innerHTML = picks.map(card).join("");
  }
  function renderGrid() {
    $("tabs").innerHTML = ["all", ...CATS].map((id) => `<button class="tab${id === cat ? " on" : ""}" type="button" data-id="${id}" aria-pressed="${id === cat}">${esc(t(id))}</button>`).join("");
    const list = products.filter((p) => cat === "all" || p.cat === cat);
    $("grid").innerHTML = list.map(card).join("");
    $("grid").classList.toggle("editorial", list.length >= 5); // one large piece + four, then rows of four
    observe();
  }
  function setCat(c) { cat = c === "all" || CATS.includes(c) ? c : "all"; renderGrid(); }
  $("tabs").onclick = (e) => { const b = e.target.closest(".tab"); if (b) { setCat(b.dataset.id); $("tabs").querySelector(`[data-id="${cat}"]`).focus(); } };
  document.addEventListener("click", (e) => { const a = e.target.closest("[data-cat]"); if (a) setCat(a.dataset.cat); });

  // rail arrows: "next" moves toward the reading direction's end
  const step = () => ($("rail").querySelector(".card")?.offsetWidth || 300) + 10;
  const dirSign = I.rtl ? -1 : 1;
  $("nextBtn").onclick = () => $("rail").scrollBy({ left: dirSign * step() * 2, behavior: "smooth" });
  $("prevBtn").onclick = () => $("rail").scrollBy({ left: -dirSign * step() * 2, behavior: "smooth" });

  async function load() {
    if (B.schema) try { // demo brands without a database keep the built-in catalog
      const r = await fetch(`${window.DB.url}/rest/v1/products?select=*&active=eq.true&order=sort.asc,id.asc`, { headers: SB_HEAD });
      if (!r.ok) throw new Error(r.status);
      const rows = await r.json();
      if (rows.length) products = rows.map((x) => tr({ id: x.id, name: x.name, cat: x.category, metal: x.metal, stone: x.stone, price: x.price, tag: x.tag || "", img: x.img }));
    } catch (e) { console.warn("catalog: using built-in demo data", e); }
    renderRail(); renderGrid(); labelHotspots();
  }
  async function loadSettings() {
    if (!B.schema) return;
    try {
      const r = await fetch(`${window.DB.url}/rest/v1/settings?select=data&id=eq.1`, { headers: SB_HEAD });
      if (!r.ok) return; // no settings table yet: keep brand.js defaults
      const row = (await r.json())[0];
      if (!row) return;
      localStorage.setItem(`brand:${B.id}`, JSON.stringify(row.data || {}));
      mergeSettings(row.data); renderBrand(); heroWords();
    } catch (e) {}
  }

  // ---------- product dialog ----------
  const pd = $("pd");
  function openProduct(p) {
    $("pdImg").src = asset(p.img); $("pdImg").alt = p.name;
    $("pdCat").textContent = t("catK_" + p.cat);
    $("pdName").textContent = p.name; p.he ? $("pdName").setAttribute("lang", "he") : $("pdName").removeAttribute("lang");
    $("pdPrice").innerHTML = `<bdi dir="ltr">${ils(p.price)}</bdi>`; // the price stays one LTR run inside he/ar text
    $("pdSpecs").innerHTML = [[t("pdCategory"), t(p.cat)], [t("pdMetal"), p.metal], p.stone && [t("pdStones"), p.stone], [t("pdCert"), t("pdCertVal")], [t("pdAvail"), t("availVal")]]
      .filter(Boolean).map(([k, v]) => `<li><span>${esc(k)}</span><span>${esc(v)}</span></li>`).join("");
    const ct = contact(t("waProduct", { p: p.name, price: ils(p.price) }));
    setLink($("pdCta"), ct, ct.icon + esc(ct.label));
    $("pdCta").onclick = ct.none ? () => pd.close() : null; // no phone: the CTA closes the dialog and goes to the boutique
    pd.showModal();
  }
  const byId = (id) => products.find((x) => String(x.id) === String(id));
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    const p = c && byId(c.dataset.id);
    if (p) openProduct(p);
  });
  $("pdX").onclick = () => pd.close();
  pd.addEventListener("click", (e) => { if (e.target === pd) pd.close(); });

  // ---------- reveal ----------
  const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.12 });
  function observe() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 0.09 + "s"; io.observe(el); });
  }

  // ---------- hero hotspots (from brand.js), labelled from the live catalog ----------
  $("spots").innerHTML = HOTSPOTS.map((h, i) =>
    `<button class="hotspot" type="button" id="hs${i}" data-pid="${h.pid}"><span class="hs-label" aria-hidden="true"><b></b><small></small></span></button>`).join("");
  function labelHotspots() {
    document.querySelectorAll(".hotspot").forEach((h) => {
      const p = byId(h.dataset.pid);
      if (!p) return;
      h.querySelector("b").textContent = p.name;
      h.querySelector("small").innerHTML = `${esc(p.metal)} · <bdi dir="ltr">${ils(p.price)}</bdi> · ${esc(t("discover"))}`;
      h.setAttribute("aria-label", t("hotspot", { p: p.name }));
    });
  }

  // ---------- interactive hero: depth on pointer, gold dust that answers touch, jewelry hotspots ----------
  function HERO_FX() {
    const hero = $("hero"), stage = $("stage"), cv = $("dust"), ctx = cv.getContext("2d"), glow = $("glow"), copy = document.querySelector(".hero-copy");
    const spots = HOTSPOTS.map((h, i) => ({ el: $("hs" + i), track: mobile ? h.mobile : h.desktop, pid: h.pid, x: 0, y: 0 }));
    const at = (k, tm) => {
      for (let i = 1; i < k.length; i++) if (tm <= k[i][0]) {
        const a = k[i - 1], b = k[i], f = (tm - a[0]) / (b[0] - a[0] || 1), e = f * f * (3 - 2 * f);
        return [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e];
      }
      const l = k[k.length - 1]; return [l[1], l[2]];
    };
    let W = 0, H = 0, dpr = 1;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);

    // 60% fewer glints than before (was 55/110): the stone is the light source
    const N = innerWidth < 700 ? 22 : 44, dust = [], bursts = [];
    const rnd = (a, b) => a + Math.random() * (b - a);
    for (let i = 0; i < N; i++) dust.push({ x: rnd(0, W), y: rnd(0, H), r: rnd(.5, 2), vy: rnd(.12, .45), ph: rnd(0, 6.28), sp: rnd(.004, .012), ox: 0, oy: 0, hot: 0 });

    const P = { x: W / 2, y: H / 2, in: false, tx: 0, ty: 0 };
    const setP = (cx, cy) => { const r = hero.getBoundingClientRect(); P.x = cx - r.left; P.y = cy - r.top; P.in = P.y >= 0 && P.y <= r.height; };
    hero.addEventListener("pointermove", (e) => setP(e.clientX, e.clientY));
    hero.addEventListener("pointerleave", () => { P.in = false; });
    addEventListener("deviceorientation", (e) => { if (e.gamma == null) return; P.x = W / 2 + Math.max(-1, Math.min(1, e.gamma / 25)) * W / 2; P.y = H / 2 + Math.max(-1, Math.min(1, (e.beta - 45) / 25)) * H / 2; });

    function burst(x, y, n = 26, big = 1) {
      if (!motionOn()) return;
      for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(.8, 4.2) * big; bursts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .6, life: 1, r: rnd(1, 3.2) * big, star: Math.random() < .45 }); }
      bursts.push({ ring: true, x, y, life: 1, R: 6 });
    }
    hero.addEventListener("click", (e) => { if (e.target.closest("a,button")) return; setP(e.clientX, e.clientY); burst(P.x, P.y); });
    spots.forEach((s) => s.el.addEventListener("click", (e) => {
      e.stopPropagation();
      burst(s.x, s.y, 40, 1.3);
      const p = byId(s.pid);
      if (p) setTimeout(() => { vid.pause(); openProduct(p); }, motionOn() ? 420 : 0);
    }));
    pd.addEventListener("close", () => { if (motionOn()) vid.play().catch(() => {}); });

    function star(x, y, r, a) {
      ctx.globalAlpha = a; ctx.beginPath();
      ctx.moveTo(x, y - r * 3); ctx.quadraticCurveTo(x, y, x + r * 3, y); ctx.quadraticCurveTo(x, y, x, y + r * 3); ctx.quadraticCurveTo(x, y, x - r * 3, y); ctx.quadraticCurveTo(x, y, x, y - r * 3);
      ctx.fill();
    }
    let visible = true;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(hero);

    function placeSpots() {
      if (!spots.length) return;
      const vw = vid.videoWidth || 1280, vh = vid.videoHeight || 720, sr = stage.getBoundingClientRect(), hr = hero.getBoundingClientRect();
      const sc = Math.max(sr.width / vw, sr.height / vh), rw = vw * sc, rh = vh * sc;
      const px = parseFloat(getComputedStyle(vid).objectPosition) / 100 || .5;
      const ox = sr.left - hr.left + (sr.width - rw) * px, oy = sr.top - hr.top + (sr.height - rh) * .5;
      const tm = vid.currentTime || 0;
      spots.forEach((s) => {
        const [fx, fy] = at(s.track, tm);
        s.x = ox + fx * rw; s.y = oy + fy * rh;
        s.el.style.transform = `translate3d(${s.x}px,${s.y}px,0)`;
      });
    }
    addEventListener("motionchange", () => { if (!motionOn()) { ctx.clearRect(0, 0, W, H); bursts.length = 0; stage.style.transform = copy.style.transform = ""; requestAnimationFrame(placeSpots); } });
    addEventListener("resize", () => { if (!motionOn()) placeSpots(); });
    vid.addEventListener("loadedmetadata", placeSpots);

    function frame() {
      requestAnimationFrame(frame);
      if (!visible || !motionOn()) return;
      const nx = P.x / W - .5, ny = P.y / H - .5;
      P.tx += (-nx * 34 - P.tx) * .06; P.ty += (-ny * 22 - P.ty) * .06;
      stage.style.transform = `translate3d(${P.tx}px,${P.ty}px,0)`;
      copy.style.transform = `translate3d(${-P.tx * .35}px,${-P.ty * .35}px,0)`;
      glow.style.transform = `translate3d(${P.x}px,${P.y}px,0)`;
      placeSpots();
      spots.forEach((s) => {
        const near = P.in && Math.hypot(P.x - s.x, P.y - s.y) < 90;
        s.el.classList.toggle("near", near);
        if (near && Math.random() < .25) bursts.push({ x: s.x + rnd(-14, 14), y: s.y + rnd(-14, 14), vx: rnd(-.6, .6), vy: rnd(-1.2, -.2), life: 1, r: rnd(1, 2.4), star: true });
      });

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#FFE7B8";
      for (const d of dust) {
        d.ph += d.sp; d.y += d.vy; d.x += Math.sin(d.ph) * .25;
        if (d.y > H + 10) { d.y = -10; d.x = rnd(0, W); }
        const dx = d.x + d.ox - P.x, dy = d.y + d.oy - P.y, dist = Math.hypot(dx, dy);
        if (P.in && dist < 150) { const f = (150 - dist) / 150; d.ox += dx / (dist || 1) * f * 2.2; d.oy += dy / (dist || 1) * f * 2.2; d.hot = Math.min(1, d.hot + f * .2); }
        d.ox *= .94; d.oy *= .94; d.hot *= .96;
        const a = .25 + .35 * (.5 + .5 * Math.sin(d.ph * 3)) + d.hot * .6;
        if (d.hot > .35) star(d.x + d.ox, d.y + d.oy, d.r * (1 + d.hot), Math.min(1, a));
        else { ctx.globalAlpha = Math.min(1, a); ctx.beginPath(); ctx.arc(d.x + d.ox, d.y + d.oy, d.r, 0, 6.28); ctx.fill(); }
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        if (b.ring) {
          b.R += (90 - b.R) * .08; b.life -= .025;
          ctx.globalAlpha = Math.max(0, b.life) * .7; ctx.strokeStyle = "#FFE7B8"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(b.x, b.y, Math.max(.1, b.R), 0, 6.28); ctx.stroke();
        } else {
          b.x += b.vx; b.y += b.vy; b.vx *= .96; b.vy = b.vy * .96 + .03; b.life -= .018;
          if (b.star) star(b.x, b.y, Math.max(0, b.r * b.life) + .3, Math.max(0, b.life));
          else { ctx.globalAlpha = Math.max(0, b.life); ctx.beginPath(); ctx.arc(b.x, b.y, Math.max(.1, b.r * b.life), 0, 6.28); ctx.fill(); }
        }
        if (b.life <= 0) bursts.splice(i, 1);
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
    if (!motionOn()) requestAnimationFrame(placeSpots);
  }

  renderRail(); renderGrid(); labelHotspots(); HERO_FX();
  load(); loadSettings();
})();

// a newer deploy (version.json) reloads the page once, so nobody keeps seeing a cached build
(function () {
  if (!window.BUILD || !window.fetch) return;
  fetch("version.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
    if (!v || !v.build || v.build <= window.BUILD) return;
    var k = "build:" + location.pathname;
    try { if (sessionStorage.getItem(k) === v.build) return; sessionStorage.setItem(k, v.build); } catch (e) { return; }
    location.reload();
  }).catch(function () {});
})();
