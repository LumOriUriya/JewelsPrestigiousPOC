(function () {
  const ADMIN_EMAIL = "lumoriuriya@gmail.com";
  const sb = window.supabase.createClient(window.DB.url, window.DB.key);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ils = (n) => "₪" + Number(n).toLocaleString("he-IL");
  const CAT = { rings: "טבעות", necklaces: "שרשראות", earrings: "עגילים", bracelets: "צמידים" };
  // real shops (own DB schema) get a products tab; walking-tour prospects are listed together in one tab
  const shopIds = Object.keys(window.SHOPS).filter((id) => !window.SHOPS[id].prospect);
  const TOUR = "tour";
  let shopId = localStorage.getItem("adminShop");
  if (!shopIds.includes(shopId) && shopId !== TOUR) shopId = shopIds[0];
  let rows = [], editing = null, newImgFile = null;

  const shop = () => window.SHOPS[shopId];
  const table = () => sb.schema(shop().schema).from("products");

  function toast(t) {
    const el = $("toast"); el.textContent = t; el.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  // ---------- auth ----------
  async function route() {
    const { data } = await sb.auth.getSession();
    const email = data.session?.user?.email?.toLowerCase();
    if (email && email !== ADMIN_EMAIL) {
      await sb.auth.signOut();
      $("loginMsg").textContent = `${email} לא מורשה. הכניסה רק עם LumOriUriya@gmail.com.`;
      return route();
    }
    $("loginView").hidden = !!email;
    $("appView").hidden = !email;
    if (email) show();
  }
  $("googleBtn").onclick = async () => {
    $("loginMsg").textContent = "";
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: location.origin + location.pathname, queryParams: { login_hint: ADMIN_EMAIL, prompt: "select_account" } },
    });
    if (error) $("loginMsg").textContent = error.message;
  };
  $("logoutBtn").onclick = async () => { await sb.auth.signOut(); route(); };

  // ---------- shops + list ----------
  function renderTabs() {
    const tabs = shopIds.map((id) => [id, window.SHOPS[id].name]).concat([[TOUR, `עסקים לסיבוב (${(window.PROSPECTS || []).length})`]]);
    $("shopTabs").innerHTML = tabs.map(([id, name]) =>
      `<button class="shop-tab${id === shopId ? " on" : ""}" data-id="${id}" aria-pressed="${id === shopId}">${esc(name)}</button>`).join("");
  }
  function show() {
    renderTabs();
    const tour = shopId === TOUR;
    $("addBtn").hidden = tour; $("viewSite").hidden = tour;
    if (tour) { $("settingsBtn").hidden = true; renderTour(); return; }
    $("shopTitle").textContent = shop().name;
    $("viewSite").href = `./?shop=${shopId}`;
    load(); syncSettingsBtn();
  }
  $("shopTabs").onclick = (e) => {
    const b = e.target.closest(".shop-tab");
    if (!b) return;
    shopId = b.dataset.id; localStorage.setItem("adminShop", shopId);
    show();
  };

  // ---------- walking-tour prospects: each one is a demo brand of both sites ----------
  const AREA = { raanana: "רעננה · סביב סמדר (אחוזה 109)", kfarsaba: "כפר סבא · סביב חנות זהב (ויצמן 84)" };
  const SITES = [["אתר יוקרה", "https://lumoriuriya.github.io/JewelsPrestigiousPOC/"], ["אתר פשוט", "https://lumoriuriya.github.io/JewelsSimplePOC/"]];
  function renderTour() {
    const P = window.PROSPECTS || [], icons = window.PROSPECT_ICONS || {};
    $("shopTitle").textContent = "עסקים לסיבוב";
    $("countLine").textContent = `${P.length} עסקים בלי אתר, ממוינים לפי ציון · מספר הביקורות מוסתר בגוגל בלי התחברות`;
    $("list").innerHTML = Object.keys(AREA).map((area) => {
      const list = P.filter((p) => p.area === area).sort((a, b) => b.rating - a.rating || a.dist - b.dist);
      return `<h3 class="tour-area">${esc(AREA[area])}</h3><div class="tour-grid">` + list.map((p) => {
        const b = window.BRANDS[p.id], he = b.text.he;
        const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(b.mapsQuery);
        const icon = icons[p.id]
          ? `<img src="${esc(icons[p.id])}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'mono',textContent:'${esc(he.name.trim()[0])}'}))" />`
          : `<span class="mono">${esc(he.name.trim()[0])}</span>`;
        const dist = p.dist >= 1000 ? (p.dist / 1000).toFixed(1) + " ק\"מ" : p.dist + " מ'";
        return `<article class="tour-card">
          <div class="tour-icon">${icon}</div>
          <div class="tour-body">
            <h4>${esc(he.name)}</h4>
            <p class="tour-score"><b>${p.rating ? p.rating.toFixed(1) : "—"}</b> <span aria-hidden="true">★</span> · ${p.reviews ? p.reviews + " ביקורות" : "ביקורות: לא ידוע"}</p>
            <p>${esc(he.address)} · ${dist}</p>
            <p dir="ltr" class="tour-phone"><a href="tel:${p.phone.replace(/\D/g, "")}">${esc(p.phone)}</a></p>
            ${p.note ? `<p class="muted">${esc(p.note)}</p>` : ""}
            <p class="tour-links">${SITES.map(([n, u]) => `<a href="${u}?shop=${p.id}" target="_blank" rel="noopener">${n} ↗</a>`).join("")}<a href="${maps}" target="_blank" rel="noopener">גוגל מפות ↗</a></p>
          </div>
        </article>`;
      }).join("") + `</div>`;
    }).join("");
  }

  async function load() {
    $("list").innerHTML = `<p class="empty">טוען…</p>`;
    const { data, error } = await table().select("*").order("sort").order("id");
    if (error) { $("list").innerHTML = `<p class="empty">שגיאה בטעינה: ${esc(error.message)}</p>`; return; }
    rows = data;
    const live = rows.filter((r) => r.active).length;
    $("countLine").textContent = `${rows.length} תכשיטים · ${live} מוצגים באתר`;
    $("list").innerHTML = rows.length ? rows.map((r) => `
      <div class="row" data-id="${r.id}">
        <img src="${esc(r.img)}" alt="" loading="lazy" />
        <div><b>${esc(r.name)}</b><small>${esc(r.metal)}${r.stone ? " · " + esc(r.stone) : ""}</small></div>
        <span class="hide-sm muted">${CAT[r.category] || ""}</span>
        <span class="price">${ils(r.price)}</span>
        <span class="hide-sm muted">${esc(r.tag)}</span>
        <span class="pill ${r.active ? "on" : "off"}">${r.active ? "מוצג" : "מוסתר"}</span>
      </div>`).join("") : `<p class="empty">אין עדיין תכשיטים. לחצו על "תכשיט חדש".</p>`;
  }
  $("list").onclick = (e) => {
    const row = e.target.closest(".row");
    if (shopId === TOUR) return;
    if (row) openEdit(rows.find((r) => r.id === +row.dataset.id));
  };

  // ---------- edit ----------
  const F = ["name", "category", "price", "sort", "metal", "stone", "tag"];
  function openEdit(r) {
    editing = r || null; newImgFile = null;
    $("editTitle").textContent = r ? "עריכת תכשיט" : "תכשיט חדש";
    const d = r || { name: "", category: "rings", price: "", sort: (rows.at(-1)?.sort || 0) + 1, metal: "", stone: "", tag: "", active: true, img: "" };
    F.forEach((k) => ($("f_" + k).value = d[k] ?? ""));
    $("f_active").checked = d.active;
    $("imgPreview").src = d.img || "";
    $("imgFile").value = "";
    $("deleteBtn").hidden = !r;
    $("editMsg").textContent = "";
    $("editDlg").showModal();
  }
  $("addBtn").onclick = () => openEdit(null);
  $("cancelBtn").onclick = () => $("editDlg").close();
  $("imgFile").onchange = (e) => {
    newImgFile = e.target.files[0] || null;
    if (newImgFile) $("imgPreview").src = URL.createObjectURL(newImgFile);
  };

  async function uploadImage(file) {
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const path = `products/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await sb.storage.from(shop().bucket).upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    return sb.storage.from(shop().bucket).getPublicUrl(path).data.publicUrl;
  }

  $("editForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("saveBtn"); btn.disabled = true; $("editMsg").textContent = "";
    try {
      const rec = {
        name: $("f_name").value.trim(),
        category: $("f_category").value,
        price: Math.round(+$("f_price").value || 0),
        sort: Math.round(+$("f_sort").value || 0),
        metal: $("f_metal").value.trim(),
        stone: $("f_stone").value.trim(),
        tag: $("f_tag").value.trim(),
        active: $("f_active").checked,
        updated_at: new Date().toISOString(),
      };
      if (newImgFile) rec.img = await uploadImage(newImgFile);
      else if (!editing) throw new Error("צריך להעלות תמונה");
      const q = editing ? table().update(rec).eq("id", editing.id) : table().insert(rec);
      const { error } = await q;
      if (error) throw error;
      $("editDlg").close(); toast("נשמר — מופיע באתר"); load();
    } catch (err) {
      $("editMsg").textContent = err.message || String(err);
    } finally { btn.disabled = false; }
  };

  $("deleteBtn").onclick = async () => {
    if (!editing || !confirm(`למחוק את "${editing.name}"?`)) return;
    const { error } = await table().delete().eq("id", editing.id);
    if (error) { $("editMsg").textContent = error.message; return; }
    $("editDlg").close(); toast("נמחק"); load();
  };

  // ---------- site settings: name, contact (shops whose site reads <schema>.settings) ----------
  // no logo upload on purpose: the logo stays the one in brands.js
  const SETTINGS_SHOPS = shopIds;
  const SL = ["he", "en", "ru", "ar"];
  const settingsTable = () => sb.schema(shop().schema).from("settings");
  let sData = {};
  const syncSettingsBtn = () => ($("settingsBtn").hidden = !SETTINGS_SHOPS.includes(shopId));
  $("settingsBtn").onclick = async () => {
    $("setMsg").textContent = "טוען…";
    const { data, error } = await settingsTable().select("data").eq("id", 1).maybeSingle();
    $("setMsg").textContent = error ? "טבלת ההגדרות עוד לא קיימת: צריך להריץ את supabase/settings.sql" : "";
    sData = data?.data || {};
    $("s_phone").value = sData.phone || "";
    $("s_whatsapp").value = sData.whatsapp || "";
    SL.forEach((l) => ["name", "address"].forEach((k) => ($(`s_${k}_${l}`).value = sData.text?.[l]?.[k] || "")));
    $("setTitle").textContent = "הגדרות אתר · " + shop().name;
    $("setDlg").showModal();
  };
  $("setCancel").onclick = () => $("setDlg").close();
  $("setForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("setSave"); btn.disabled = true; $("setMsg").textContent = "";
    try {
      const d = { ...sData, logo_img: "", logo_text: "", phone: $("s_phone").value.trim(), whatsapp: $("s_whatsapp").value.replace(/\D/g, ""), text: {} };
      SL.forEach((l) => { d.text[l] = { ...(sData.text?.[l] || {}), name: $(`s_name_${l}`).value.trim(), address: $(`s_address_${l}`).value.trim() }; });
      const { error } = await settingsTable().upsert({ id: 1, data: d, updated_at: new Date().toISOString() });
      if (error) throw error;
      $("setDlg").close(); toast("נשמר — מופיע באתר");
    } catch (err) {
      $("setMsg").textContent = err.message || String(err);
    } finally { btn.disabled = false; }
  };

  sb.auth.onAuthStateChange(() => {});
  route();
})();
