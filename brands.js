// Brands this site can show. Everything brand-specific lives here; the rest of the code is generic.
// Pick one with ?shop=<id> (default: the first). The admin panel ("הגדרות אתר") stores overrides in
// <schema>.settings, which win over these defaults at load time: logo, business name, phone, WhatsApp, address.
window.BRANDS = {
  smadar: {
    id: "smadar",
    schema: "smadar",          // Supabase schema: products + settings
    bucket: "smadar",          // storage bucket for product photos and the logo
    langs: ["he", "en", "ru", "ar"],
    logo: { img: "img/logo-smadar.png", text: "SMADAR" }, // admin upload wins; text is used only when there is no image
    phone: "09-741-9198",
    whatsapp: "",              // international format, e.g. 972501234567; empty = phone call
    mapsQuery: "סמדר תכשיטים אחוזה 109 רעננה",
    rating: { value: 4.5, count: 42 },
    hours: [["sunThu", "9:30–19:30"], ["fri", "9:30–14:00"], ["sat", ""]],
    a11yChecked: "2026-12-10", // date of the last accessibility check (shown in the statement)

    video: {
      desktop: "video/smadar-hero.mp4", mobile: "video/smadar-hero-mobile.mp4",
      poster: "video/smadar-hero-poster.jpg", posterMobile: "video/smadar-hero-poster-mobile.jpg",
      // where the featured jewel sits in the film: [second, x, y] as fractions of the frame
      hotspots: [{
        pid: 1,
        desktop: [[0,.643,.534],[1,.639,.533],[2,.638,.535],[3,.64,.539],[4,.645,.545],[5,.651,.549],[6,.655,.551],[7,.656,.548],[8,.653,.543],[9,.648,.538],[10,.643,.534]],
        mobile: [[0,.5,.449],[1,.492,.448],[2,.487,.448],[3,.486,.449],[4,.491,.451],[5,.5,.453],[6,.509,.454],[7,.514,.454],[8,.513,.453],[9,.508,.451],[10,.5,.449]],
      }],
    },
    images: {
      cats: { rings: "img/ring3.jpg", necklaces: "img/neck1.jpg", earrings: "img/ear1.jpg", bracelets: "img/brace1.jpg", bridal: "img/ring1.jpg" },
      gifts: "img/neck2.jpg", bespoke: "img/dark4.jpg", boutique: "img/store1.jpg",
      mosaic: ["img/neck1.jpg", "img/ear1.jpg", "img/ring1.jpg", "img/brace1.jpg", "img/ring2.jpg"],
    },

    // brand wording per language; anything here overrides the generic strings in i18n.js
    text: {
      he: {
        name: "סמדר תכשיטים", short: "סמדר", address: "אחוזה 109, רעננה", street: "אחוזה 109", city: "רעננה",
        heroTitle: "הניצוץ שנשאר איתך", heroSub: "קולקציית החורף · <b>בבוטיק באחוזה 109, רעננה</b>",
        boutiqueTitle: "הבוטיק ברעננה", availVal: "בבוטיק, אחוזה 109",
        giftsAlt: "שרשרת זהב עם מטבע", bespokeAlt: "טבעת יהלומים בעבודת יד", boutiqueAlt: "תצוגת תכשיטים בבוטיק",
        a11yContact: "צוות הבוטיק",
      },
      en: {
        name: "Smadar Jewelry", short: "Smadar", address: "109 Ahuza St., Ra'anana", street: "109 Ahuza St.", city: "Ra'anana",
        heroTitle: "The sparkle that stays with you", heroSub: "The Winter Collection · <b>At our boutique, 109 Ahuza St., Ra'anana</b>",
        boutiqueTitle: "The Ra'anana Boutique", availVal: "At the boutique, 109 Ahuza St.",
        giftsAlt: "Gold chain with a coin pendant", bespokeAlt: "Handmade diamond ring", boutiqueAlt: "Jewelry display at the boutique",
        a11yContact: "The boutique team",
      },
      ru: {
        name: "Smadar Jewelry", short: "Смадар", address: "ул. Ахуза 109, Раанана", street: "ул. Ахуза 109", city: "Раанана",
        heroTitle: "Сияние, которое остаётся с вами", heroSub: "Зимняя коллекция · <b>В бутике на ул. Ахуза 109, Раанана</b>",
        boutiqueTitle: "Бутик в Раанане", availVal: "В бутике, ул. Ахуза 109",
        giftsAlt: "Золотая цепочка с монетой", bespokeAlt: "Кольцо с бриллиантами ручной работы", boutiqueAlt: "Витрина украшений в бутике",
        a11yContact: "Команда бутика",
      },
      ar: {
        name: "مجوهرات سمدار", short: "سمدار", address: "شارع أحوزا 109، رعنانا", street: "شارع أحوزا 109", city: "رعنانا",
        heroTitle: "البريق الذي يبقى معك", heroSub: "مجموعة الشتاء · <b>في البوتيك، شارع أحوزا 109، رعنانا</b>",
        boutiqueTitle: "البوتيك في رعنانا", availVal: "في البوتيك، شارع أحوزا 109",
        giftsAlt: "سلسلة ذهبية مع قلادة عملة", bespokeAlt: "خاتم ألماس مصنوع يدويًا", boutiqueAlt: "عرض المجوهرات في البوتيك",
        a11yContact: "فريق البوتيك",
      },
    },
      products: window.PRODUCT_TR,
    },
  "hanut-zahav": {
    id: "hanut-zahav",
    schema: "hanut_zahav",
    bucket: "hanut-zahav",
    langs: ["he", "en", "ru", "ar"],
    logo: { img: "img/logo-hanut-zahav.png", text: "HANUT ZAHAV" },
    phone: "09-766-2535",
    whatsapp: "",
    mapsQuery: "חנות זהב ויצמן 84 כפר סבא",
    rating: { value: 4.7, count: 150 },
    hours: [["sunThu", "9:30–19:30"], ["fri", "9:30–14:00"], ["sat", ""]],
    a11yChecked: "2026-12-10",

    // no film yet: a still hero (the interactive dust, depth and tap sparks still work)
    heroImage: { desktop: "img/zahav-hero.jpg", mobile: "img/zahav-hero.jpg", pos: "54% 32%", mpos: "34% 40%" },
    video: null,
    images: {
      cats: { rings: "img/ring2.jpg", necklaces: "img/neck3.jpg", earrings: "img/ear2.jpg", bracelets: "img/brace1.jpg", bridal: "img/ring1.jpg" },
      gifts: "img/neck1.jpg", bespoke: "img/dark1.jpg", boutique: "img/store1.jpg",
      mosaic: ["img/neck2.jpg", "img/ear1.jpg", "img/ring5.jpg", "img/brace1.jpg", "img/dark2.jpg"],
    },
    text: {
      he: {
        name: "חנות זהב", short: "חנות זהב", address: "ויצמן 84, כפר סבא", street: "ויצמן 84", city: "כפר סבא",
        heroTitle: "זהב אמיתי, לרגעים שנשארים", heroSub: "טבעות, יהלומים וזהב · <b>ברחוב ויצמן 84, כפר סבא</b>",
        boutiqueTitle: "החנות בכפר סבא", availVal: "בחנות, ויצמן 84", boutique: "החנות", navTo: "ניווט לחנות",
        promo1: "ייעוץ אישי בחנות, בתיאום מראש", book: "פגישה בחנות", loved: "האהובים של החנות",
        worlds: "העולם של חנות זהב",
        giftsAlt: "שרשראות זהב עדינות עם תליון", bespokeAlt: "טבעת סוליטר יהלום", boutiqueAlt: "תצוגת תכשיטי זהב בחנות",
        a11yContact: "צוות החנות",
        giftsText: "תכשיט שילווה אותה שנים, עטוף באריזת מתנה של החנות.",
        perk1s: "ייעוץ אישי בחנות",
        ftrJoin: "נשמח לראות אותך בחנות",
        pdNote: "אפשר לשמור את התכשיט ולבוא למדוד בחנות.",
        waGeneral: "שלום {name}, אשמח לתאם פגישה בחנות",
        a11yPlaceH: "נגישות החנות",
        a11yPlace: "לפרטים על הגעה ונגישות בחנות ב{address}, התקשרו אלינו ונשמח לעזור.",
        a11yLimits: "תכשיטים חדשים שנוספים לקטלוג עשויים להופיע בעברית בלבד עד לתרגומם.",
        a11yDone: ["ניווט מלא במקלדת, עם סימון פוקוס ברור וקישור \"דלג לתוכן\".", "התאמה לקוראי מסך: כותרות מסודרות, תיאורי תמונות ותוויות לכל הכפתורים.", "ניגודיות צבעים לפי התקן, ותצוגה תקינה בהגדלה של עד 200%.", "כפתור אחד שעוצר את כל התנועה באתר: הניצוצות, האנימציות וההודעות המתחלפות. האתר מכבד גם את הגדרת \"הפחתת תנועה\" של מכשירכם.", "האתר זמין בעברית, אנגלית, רוסית וערבית, לפי שפת הדפדפן או לפי בחירה.", "התאמה מלאה לנייד."],
      },
      en: {
        name: "Hanut Zahav", short: "Hanut Zahav", address: "84 Weizmann St., Kfar Saba", street: "84 Weizmann St.", city: "Kfar Saba",
        heroTitle: "Real gold, for the moments that stay", heroSub: "Rings, diamonds and gold · <b>84 Weizmann St., Kfar Saba</b>",
        boutiqueTitle: "Our Kfar Saba store", availVal: "In store, 84 Weizmann St.", boutique: "The Store", navTo: "Directions",
        promo1: "Personal consultation in store, by appointment", book: "Store appointment", loved: "Store favorites",
        worlds: "The world of Hanut Zahav",
        giftsAlt: "Delicate gold chains with a pendant", bespokeAlt: "Diamond solitaire ring", boutiqueAlt: "Gold jewelry display in the store",
        a11yContact: "The store team",
        giftsText: "A piece she will wear for years, wrapped in our store's gift box.",
        perk1s: "Personal advice in store",
        ftrJoin: "We would love to see you in store",
        pdNote: "We can hold this piece for you to try on in store.",
        waGeneral: "Hello {name}, I would like to book an appointment at the store",
        a11yPlaceH: "Store accessibility",
        a11yPlace: "For details on getting to and accessing our store at {address}, call us and we will be glad to help.",
        a11yLimits: "New pieces added to the catalog may appear in Hebrew only until they are translated.",
        a11yDone: ["Full keyboard navigation, with a clear focus indicator and a \"Skip to content\" link.", "Screen reader support: structured headings, image descriptions and labels on every button.", "Color contrast that meets the standard, and a layout that works at up to 200% zoom.", "One button that stops all motion on the site: the sparkles, the animations and the rotating announcements. The site also respects your device's \"reduce motion\" setting.", "The site is available in Hebrew, English, Russian and Arabic, by browser language or by choice.", "Fully adapted to mobile devices."],
      },
      ru: {
        name: "Hanut Zahav", short: "Ханут Захав", address: "ул. Вейцман 84, Кфар-Саба", street: "ул. Вейцман 84", city: "Кфар-Саба",
        heroTitle: "Настоящее золото для моментов, которые остаются", heroSub: "Кольца, бриллианты и золото · <b>ул. Вейцман 84, Кфар-Саба</b>",
        boutiqueTitle: "Наш магазин в Кфар-Сабе", availVal: "В магазине, ул. Вейцман 84", boutique: "Магазин", navTo: "Как добраться",
        promo1: "Личная консультация в магазине, по записи", book: "Встреча в магазине", loved: "Любимое в магазине",
        worlds: "Мир Ханут Захав",
        giftsAlt: "Тонкие золотые цепочки с подвеской", bespokeAlt: "Кольцо-солитер с бриллиантом", boutiqueAlt: "Витрина золотых украшений в магазине",
        a11yContact: "Команда магазина",
        giftsText: "Украшение, которое она будет носить годами, в подарочной упаковке магазина.",
        perk1s: "Консультация в магазине",
        ftrJoin: "Будем рады видеть вас в магазине",
        pdNote: "Мы можем отложить это украшение для примерки в магазине.",
        waGeneral: "Здравствуйте, {name}! Хочу записаться на встречу в магазине",
        a11yPlaceH: "Доступность магазина",
        a11yPlace: "Чтобы узнать, как добраться до магазина по адресу {address} и об условиях доступа, позвоните нам — мы с радостью поможем.",
        a11yLimits: "Новые украшения в каталоге могут отображаться только на иврите до их перевода.",
        a11yDone: ["Полная навигация с клавиатуры, хорошо заметный фокус и ссылка «Перейти к содержанию».", "Поддержка экранных дикторов: структурированные заголовки, описания изображений и подписи у всех кнопок.", "Контрастность по стандарту, корректное отображение при увеличении до 200%.", "Одна кнопка останавливает всё движение на сайте: блёстки, анимацию и сменяющиеся объявления. Сайт учитывает настройку «уменьшить движение» вашего устройства.", "Сайт доступен на иврите, английском, русском и арабском — по языку браузера или по выбору.", "Полная адаптация для мобильных устройств."],
      },
      ar: {
        name: "حانوت زهاف", short: "حانوت زهاف", address: "شارع وايزمان 84، كفار سابا", street: "شارع وايزمان 84", city: "كفار سابا",
        heroTitle: "ذهب حقيقي للّحظات التي تبقى", heroSub: "خواتم وألماس وذهب · <b>شارع وايزمان 84، كفار سابا</b>",
        boutiqueTitle: "متجرنا في كفار سابا", availVal: "في المتجر، شارع وايزمان 84", boutique: "المتجر", navTo: "الاتجاهات إلى المتجر",
        promo1: "استشارة شخصية في المتجر، بموعد مسبق", book: "موعد في المتجر", loved: "المفضلة في المتجر",
        worlds: "عالم حانوت زهاف",
        giftsAlt: "سلاسل ذهبية رقيقة مع قلادة", bespokeAlt: "خاتم سوليتير ألماس", boutiqueAlt: "عرض مجوهرات ذهبية في المتجر",
        a11yContact: "فريق المتجر",
        giftsText: "قطعة سترافقها لسنوات، مغلفة بعلبة هدايا المتجر.",
        perk1s: "استشارة شخصية في المتجر",
        ftrJoin: "يسعدنا رؤيتكم في المتجر",
        pdNote: "يمكننا حجز القطعة لكم لتجربتها في المتجر.",
        waGeneral: "مرحبًا {name}، أود حجز موعد في المتجر",
        a11yPlaceH: "إتاحة المتجر",
        a11yPlace: "لمعرفة تفاصيل الوصول إلى المتجر في {address} وإمكانية الدخول، اتصلوا بنا ويسعدنا المساعدة.",
        a11yLimits: "قد تظهر القطع الجديدة في الكتالوج بالعبرية فقط إلى حين ترجمتها.",
        a11yDone: ["تنقل كامل بلوحة المفاتيح، مع إبراز واضح للتركيز ورابط \"انتقل إلى المحتوى\".", "دعم قارئات الشاشة: عناوين منظمة، وصف للصور وتسميات لكل الأزرار.", "تباين ألوان وفق المعيار، وعرض سليم عند التكبير حتى 200%.", "زر واحد يوقف كل الحركة في الموقع: البريق والرسوم المتحركة والإعلانات المتغيرة. ويحترم الموقع إعداد \"تقليل الحركة\" في جهازكم.", "الموقع متوفر بالعبرية والإنجليزية والروسية والعربية، حسب لغة المتصفح أو حسب الاختيار.", "ملاءمة كاملة للهواتف المحمولة."],
      },
    },
    products: window.PRODUCT_TR,
  },
};
(function () {
  const ids = Object.keys(window.BRANDS), q = new URLSearchParams(location.search).get("shop");
  window.BRAND = window.BRANDS[ids.includes(q) ? q : ids[0]];
  // the admin panel lists every brand as a shop tab
  window.SHOPS = Object.fromEntries(ids.map((id) => [id, { name: window.BRANDS[id].text.he.name, schema: window.BRANDS[id].schema, bucket: window.BRANDS[id].bucket, logo: window.BRANDS[id].logo.img }]));
})();
