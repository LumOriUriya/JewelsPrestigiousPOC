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
    phone: "03-000-0000",
    whatsapp: "",              // international format, e.g. 972501234567; empty = phone call
    mapsQuery: "תל אביב",
    rating: null,
    hours: [["sunThu", "9:30–19:30"], ["fri", "9:30–14:00"], ["sat", ""]],
    a11yChecked: "2026-12-10", // date of the last accessibility check (shown in the statement)

    video: {
      desktop: "video/hero.mp4", mobile: "video/hero-mobile.mp4",
      poster: "video/hero-poster.jpg", posterMobile: "video/hero-poster-mobile.jpg",
      // where the featured jewel sits in the film: [second, x, y] as fractions of the frame
      hotspots: [{
        pid: 1,
        desktop: [[0,.643,.534],[1,.639,.533],[2,.638,.535],[3,.64,.539],[4,.645,.545],[5,.651,.549],[6,.655,.551],[7,.656,.548],[8,.653,.543],[9,.648,.538],[10,.643,.534]],
        mobile: [[0,.5,.449],[1,.492,.448],[2,.487,.448],[3,.486,.449],[4,.491,.451],[5,.5,.453],[6,.509,.454],[7,.514,.454],[8,.513,.453],[9,.508,.451],[10,.5,.449]],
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
        name: "בית תכשיטים", short: "בית תכשיטים", address: "רחוב הדוגמה 1, תל אביב", street: "רחוב הדוגמה 1", city: "תל אביב",
        heroTitle: "הניצוץ שנשאר איתך", heroSub: "קולקציית החורף · <b>בבוטיק ברחוב הדוגמה 1, תל אביב</b>",
        boutiqueTitle: "הבוטיק בתל אביב", availVal: "בבוטיק, רחוב הדוגמה 1",
        giftsAlt: "שרשראות זהב קלועות על מעמד תצוגה כהה", bespokeAlt: "טבעת יהלומים בעבודת יד", boutiqueAlt: "תצוגת תכשיטים בבוטיק",
        a11yContact: "צוות הבוטיק",
      },
      en: {
        name: "Maison Jewelry", short: "Maison", address: "1 Example St., Tel Aviv", street: "1 Example St.", city: "Tel Aviv",
        heroTitle: "The sparkle that stays with you", heroSub: "The Winter Collection · <b>At our boutique, 1 Example St., Tel Aviv</b>",
        boutiqueTitle: "The Tel Aviv Boutique", availVal: "At the boutique, 1 Example St.",
        giftsAlt: "Braided gold chains on a dark display stand", bespokeAlt: "Handmade diamond ring", boutiqueAlt: "Jewelry display at the boutique",
        a11yContact: "The boutique team",
      },
      ru: {
        name: "Maison Jewelry", short: "Maison", address: "ул. Примерная 1, Тель-Авив", street: "ул. Примерная 1", city: "Тель-Авив",
        heroTitle: "Сияние, которое остаётся с вами", heroSub: "Зимняя коллекция · <b>В бутике на ул. Примерная 1, Тель-Авив</b>",
        boutiqueTitle: "Бутик в Тель-Авиве", availVal: "В бутике, ул. Примерная 1",
        giftsAlt: "Плетёные золотые цепи на тёмной подставке", bespokeAlt: "Кольцо с бриллиантами ручной работы", boutiqueAlt: "Витрина украшений в бутике",
        a11yContact: "Команда бутика",
      },
      ar: {
        name: "دار المجوهرات", short: "دار المجوهرات", address: "شارع المثال 1، تل أبيب", street: "شارع المثال 1", city: "تل أبيب",
        heroTitle: "البريق الذي يبقى معك", heroSub: "مجموعة الشتاء · <b>في البوتيك، شارع المثال 1، تل أبيب</b>",
        boutiqueTitle: "البوتيك في تل أبيب", availVal: "في البوتيك، شارع المثال 1",
        giftsAlt: "سلاسل ذهبية مجدولة على حامل عرض داكن", bespokeAlt: "خاتم ألماس مصنوع يدويًا", boutiqueAlt: "عرض المجوهرات في البوتيك",
        a11yContact: "فريق البوتيك",
      },
    },
    products: window.PRODUCT_TR,
  },
};
(function () {
  const ids = Object.keys(window.BRANDS), q = new URLSearchParams(location.search).get("shop");
  window.BRAND = window.BRANDS[ids.includes(q) ? q : ids[0]];
  // the admin panel lists every brand as a tab
  window.SHOPS = Object.fromEntries(ids.map((id) => [id, { name: window.BRANDS[id].text.he.name, schema: window.BRANDS[id].schema, bucket: window.BRANDS[id].bucket, logo: window.BRANDS[id].logo.img }]));
})();
