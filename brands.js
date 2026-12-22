// The site's demo brand. Everything brand-specific lives here; the rest of the code is generic.
// No real shop's name, logo, address, phone or rating may appear on this site: the brand is a neutral demo.
// The admin panel ("הגדרות אתר") can override the name, address, phone and WhatsApp from <schema>.settings.
window.BRANDS = {
  maison: {
    id: "maison",
    schema: "smadar",          // Supabase schema (technical name only, never shown): products + settings
    bucket: "smadar",          // storage bucket for product photos and the logo
    langs: ["he", "en", "ru", "ar"],
    logo: { img: "", text: "MAISON" }, // admin upload wins; text is used only when there is no image
    phone: "",                 // empty = every phone button, link and number is hidden; the admin panel sets the real one
    whatsapp: "",              // international format, e.g. 972501234567; empty = phone call
    mapsQuery: "תל אביב",
    rating: null,
    hours: [["sunThu", "9:30–19:30"], ["fri", "9:30–14:00"], ["sat", ""]],
    a11yChecked: "2026-12-10", // date of the last accessibility check (shown in the statement)

    video: {
      desktop: "video/hero.mp4?v=3", mobile: "video/hero-mobile.mp4?v=3",
      poster: "video/hero-poster.jpg?v=2", posterMobile: "video/hero-poster-mobile.jpg?v=2",
      // where the featured jewel sits in the film: [second, x, y] as fractions of the frame
      hotspots: [{
        pid: 1,
        desktop: [[0,.620,.535],[1,.623,.532],[2,.633,.523],[3,.647,.510],[4,.662,.496],[5,.676,.483],[6,.686,.473],[7,.690,.470],[8,.687,.473],[9,.677,.482],[10,.664,.494],[11,.648,.509],[12,.634,.522],[13,.624,.531],[14,.620,.535]],
        mobile: [[0,.490,.495],[1,.481,.495],[2,.456,.496],[3,.421,.497],[4,.381,.498],[5,.345,.499],[6,.320,.500],[7,.310,.500],[8,.318,.500],[9,.342,.499],[10,.378,.498],[11,.417,.497],[12,.454,.496],[13,.480,.495],[14,.490,.495]],
      }],
    },
    images: {
      cats: { rings: "img/ring1.jpg", necklaces: "img/neck2.jpg", earrings: "img/ear1.jpg", bracelets: "img/brace1.jpg", bridal: "img/dark2.jpg" },
      gifts: "img/neck3.jpg", bespoke: "img/dark4.jpg", boutique: "img/store1.jpg",
      mosaic: ["img/ring3.jpg", "img/ear1.jpg", "img/dark2.jpg", "img/brace1.jpg", "img/dark1.jpg"],
    },

    // brand wording per language; anything here overrides the generic strings in i18n.js
    text: {
      he: {
        name: "בית תכשיטים", short: "בית תכשיטים", address: "תל אביב", street: "", city: "תל אביב",
        heroTitle: "הניצוץ שנשאר איתך", heroSub: "קולקציית החורף · <b>בבוטיק בתל אביב</b>",
        boutiqueTitle: "הבוטיק בתל אביב", availVal: "בבוטיק בתל אביב",
        giftsAlt: "שרשראות זהב קלועות על מעמד תצוגה כהה", bespokeAlt: "טבעת יהלומים בעבודת יד", boutiqueAlt: "תצוגת תכשיטים בבוטיק",
        a11yContact: "צוות הבוטיק",
      },
      en: {
        name: "Maison Jewelry", short: "Maison", address: "Tel Aviv", street: "", city: "Tel Aviv",
        heroTitle: "The sparkle that stays with you", heroSub: "The Winter Collection · <b>At our Tel Aviv boutique</b>",
        boutiqueTitle: "The Tel Aviv Boutique", availVal: "At the Tel Aviv boutique",
        giftsAlt: "Braided gold chains on a dark display stand", bespokeAlt: "Handmade diamond ring", boutiqueAlt: "Jewelry display at the boutique",
        a11yContact: "The boutique team",
      },
      ru: {
        name: "Maison Jewelry", short: "Maison", address: "Тель-Авив", street: "", city: "Тель-Авив",
        heroTitle: "Сияние, которое остаётся с вами", heroSub: "Зимняя коллекция · <b>В нашем бутике в Тель-Авиве</b>",
        boutiqueTitle: "Бутик в Тель-Авиве", availVal: "В бутике в Тель-Авиве",
        giftsAlt: "Плетёные золотые цепи на тёмной подставке", bespokeAlt: "Кольцо с бриллиантами ручной работы", boutiqueAlt: "Витрина украшений в бутике",
        a11yContact: "Команда бутика",
      },
      ar: {
        name: "دار المجوهرات", short: "دار المجوهرات", address: "تل أبيب", street: "", city: "تل أبيب",
        heroTitle: "البريق الذي يبقى معك", heroSub: "مجموعة الشتاء · <b>في البوتيك في تل أبيب</b>",
        boutiqueTitle: "البوتيك في تل أبيب", availVal: "في البوتيك في تل أبيب",
        giftsAlt: "سلاسل ذهبية مجدولة على حامل عرض داكن", bespokeAlt: "خاتم ألماس مصنوع يدويًا", boutiqueAlt: "عرض المجوهرات في البوتيك",
        a11yContact: "فريق البوتيك",
      },
    },
    products: window.PRODUCT_TR,
  },
};
// Placeholder contact data never shows: a phone like 03-000-0000 or a "1 Example St." address counts as empty.
window.isPlaceholder = (v) => !String(v || "").trim() || /000-?0000|הדוגמה|example|примерн|المثال/i.test(String(v));
window.realPhone = (p) => (window.isPlaceholder(p) || String(p).replace(/\D/g, "").length < 7 ? "" : String(p).trim());
(function () {
  const ids = Object.keys(window.BRANDS), q = new URLSearchParams(location.search).get("shop");
  window.BRAND = window.BRANDS[ids.includes(q) ? q : ids[0]];
  // the admin panel lists every brand as a tab
  window.SHOPS = Object.fromEntries(ids.map((id) => [id, { name: window.BRANDS[id].text.he.name, schema: window.BRANDS[id].schema, bucket: window.BRANDS[id].bucket, logo: window.BRANDS[id].logo.img }]));
})();
