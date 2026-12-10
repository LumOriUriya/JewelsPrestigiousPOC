(function () {
  const ADMIN_EMAIL = "lumoriuriya@gmail.com";
  const sb = window.supabase.createClient(window.DB.url, window.DB.key);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ils = (n) => "₪" + Number(n).toLocaleString("he-IL");
  const CAT = { rings: "טבעות", necklaces: "שרשראות", earrings: "עגילים", bracelets: "צמידים" };
  const shopIds = Object.keys(window.SHOPS);
  let shopId = localStorage.getItem("adminShop");
  if (!shopIds.includes(shopId)) shopId = shopIds[0];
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
    if (email) { renderTabs(); load(); syncSettingsBtn(); }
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
    $("shopTabs").innerHTML = shopIds.map((id) =>
      `<button class="shop-tab${id === shopId ? " on" : ""}" data-id="${id}">${esc(window.SHOPS[id].name)}</button>`).join("");
    $("shopTitle").textContent = shop().name;
    $("viewSite").href = `./?shop=${shopId}`;
  }
  $("shopTabs").onclick = (e) => {
    const b = e.target.closest(".shop-tab");
    if (!b) return;
    shopId = b.dataset.id; localStorage.setItem("adminShop", shopId);
    renderTabs(); load(); syncSettingsBtn();
  };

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

  // ---------- site settings: logo, name, contact (shops whose site reads <schema>.settings) ----------
  // every shop on this site reads <schema>.settings; the default logo comes from brands.js
  const SETTINGS_SHOPS = shopIds;
  const DEFAULT_LOGO = Object.fromEntries(shopIds.map((id) => [id, window.SHOPS[id].logo || ""]));
  const SL = ["he", "en", "ru", "ar"];
  const settingsTable = () => sb.schema(shop().schema).from("settings");
  let sData = {}, newLogo = null;
  const syncSettingsBtn = () => ($("settingsBtn").hidden = !SETTINGS_SHOPS.includes(shopId));
  $("settingsBtn").onclick = async () => {
    $("setMsg").textContent = "טוען…"; newLogo = null; $("logoFile").value = "";
    const { data, error } = await settingsTable().select("data").eq("id", 1).maybeSingle();
    $("setMsg").textContent = error ? "טבלת ההגדרות עוד לא קיימת: צריך להריץ את supabase/settings.sql" : "";
    sData = data?.data || {};
    $("s_logo_text").value = sData.logo_text || "";
    $("s_phone").value = sData.phone || "";
    $("s_whatsapp").value = sData.whatsapp || "";
    SL.forEach((l) => ["name", "address"].forEach((k) => ($(`s_${k}_${l}`).value = sData.text?.[l]?.[k] || "")));
    const lg = sData.logo_img || DEFAULT_LOGO[shopId] || ""; $("logoPreview").src = lg; $("logoPreview").hidden = !lg;
    $("setTitle").textContent = "הגדרות אתר · " + shop().name;
    $("setDlg").showModal();
  };
  $("logoFile").onchange = (e) => {
    newLogo = e.target.files[0] || null;
    if (newLogo) { $("logoPreview").src = URL.createObjectURL(newLogo); $("logoPreview").hidden = false; }
  };
  $("logoClear").onclick = () => { newLogo = null; sData.logo_img = ""; $("logoFile").value = ""; const lg = DEFAULT_LOGO[shopId]; $("logoPreview").src = lg || ""; $("logoPreview").hidden = !lg; };
  $("setCancel").onclick = () => $("setDlg").close();
  $("setForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("setSave"); btn.disabled = true; $("setMsg").textContent = "";
    try {
      const d = { ...sData, logo_text: $("s_logo_text").value.trim(), phone: $("s_phone").value.trim(), whatsapp: $("s_whatsapp").value.replace(/\D/g, ""), text: {} };
      SL.forEach((l) => { d.text[l] = { ...(sData.text?.[l] || {}), name: $(`s_name_${l}`).value.trim(), address: $(`s_address_${l}`).value.trim() }; });
      if (newLogo) {
        const ext = (newLogo.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "");
        const path = `brand/logo-${Date.now()}.${ext}`;
        const { error } = await sb.storage.from(shop().bucket).upload(path, newLogo, { contentType: newLogo.type, upsert: false });
        if (error) throw error;
        d.logo_img = sb.storage.from(shop().bucket).getPublicUrl(path).data.publicUrl;
      }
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
