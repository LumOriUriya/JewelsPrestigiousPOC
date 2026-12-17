// "LumOU DB" (Supabase). The anon key is public by design; writes are blocked by RLS
// except for LumOriUriya@gmail.com.
window.DB = {
  url: "https://hjlxuihsfsmnypzvrpwr.supabase.co",
  key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhqbHh1aWhzZnNtbnlwenZycHdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTUwMjMsImV4cCI6MjExMTg5MTAyM30.Y1mDdNGX3MtqXDED7kO2zLrP9juIHU2zxB2YaG1a4V4",
};

// Demo catalog (same for both shops in the POC; each shop will get its own photos).
// Photos: product-only (no people). Sources and licences per image in CREDITS.md. Placeholders until the shop's own shots.
window.PRODUCTS = [
  { id: 1, name: "טבעת טיפה", cat: "rings", img: "img/dark2.jpg", metal: "זהב לבן 18K", stone: "יהלום בחיתוך טיפה, 1.0 קראט", price: 18900, tag: "אירוסין" },
  { id: 2, name: "טבעת סוליטר הילה", cat: "rings", img: "img/dark1.jpg", metal: "זהב לבן 14K", stone: "יהלום מרכזי 0.50 קראט", price: 9800, tag: "רב מכר" },
  { id: 3, name: "טבעת פרח יהלומים", cat: "rings", img: "img/dark4.jpg", metal: "זהב לבן 18K", stone: "יהלומים 2.10 קראט", price: 24500, tag: "פריט יחיד" },
  { id: 4, name: "טבעת אמרלד קבושון", cat: "rings", img: "img/ring1.jpg", metal: "פלטינה", stone: "אמרלד קולומביאני 5.42 קראט, יהלומי טריליון", price: 68000, tag: "מהדורה מוגבלת" },
  { id: 6, name: "טבעת קוקטייל ספירים", cat: "rings", img: "img/ring3.jpg", metal: "זהב לבן 18K", stone: "אמרלד מרכזי, ספירים כחולים ויהלומים", price: 54000, tag: "תכשיט עילית" },
  { id: 7, name: "קולייה אקוומרין", cat: "necklaces", img: "img/neck2.jpg", metal: "זהב לבן 18K", stone: "אקוומרינים, ספירים ויהלומים", price: 46000 },
  { id: 9, name: "שרשרת חבל קלועה", cat: "necklaces", img: "img/neck3.jpg", metal: "זהב צהוב 21K", stone: "", price: 7900 },
  { id: 10, name: "סט אקוומרין: קולייה ועגילים", cat: "earrings", img: "img/ear1.jpg", metal: "זהב לבן 18K", stone: "אקוומרינים, ספירים ויהלומים", price: 78000, tag: "סט" },
  { id: 12, name: "צמיד קשיח מפוסל", cat: "bracelets", img: "img/brace1.jpg", metal: "זהב צהוב 21K", stone: "", price: 9600, tag: "חדש" },
];

// Translations of the demo catalog, by product id: [name, metal, stones, tag]. The catalog itself is edited in Hebrew in the admin.
window.PRODUCT_TR = {
  en: {
    1: ["Teardrop Ring", "18K white gold", "Pear-cut diamond, 1.0 ct", "Engagement"],
    2: ["Halo Solitaire Ring", "14K white gold", "Center diamond 0.50 ct", "Bestseller"],
    3: ["Diamond Flower Ring", "18K white gold", "Diamonds 2.10 ct", "One of a kind"],
    4: ["Cabochon Emerald Ring", "Platinum", "Colombian emerald 5.42 ct, trillion diamonds", "Limited edition"],
    6: ["Sapphire Cocktail Ring", "18K white gold", "Center emerald, blue sapphires and diamonds", "High jewelry"],
    7: ["Aquamarine Necklace", "18K white gold", "Aquamarines, sapphires and diamonds", ""],
    9: ["Braided Rope Chain", "21K yellow gold", "", ""],
    10: ["Aquamarine Parure: Necklace and Earrings", "18K white gold", "Aquamarines, sapphires and diamonds", "Set"],
    12: ["Sculpted Cuff", "21K yellow gold", "", "New"],
  },
  ru: {
    1: ["Кольцо «Капля»", "Белое золото 18K", "Бриллиант огранки «груша», 1,0 карат", "Помолвка"],
    2: ["Кольцо-солитер «Ореол»", "Белое золото 14K", "Центральный бриллиант 0,50 карат", "Хит продаж"],
    3: ["Кольцо «Бриллиантовый цветок»", "Белое золото 18K", "Бриллианты 2,10 карат", "Единственный экземпляр"],
    4: ["Кольцо с изумрудом-кабошоном", "Платина", "Колумбийский изумруд 5,42 карат, бриллианты огранки триллион", "Лимитированная серия"],
    6: ["Коктейльное кольцо с сапфирами", "Белое золото 18K", "Центральный изумруд, синие сапфиры и бриллианты", "Высокое ювелирное искусство"],
    7: ["Колье с аквамаринами", "Белое золото 18K", "Аквамарины, сапфиры и бриллианты", ""],
    9: ["Плетёная цепь «Верёвка»", "Жёлтое золото 21K", "", ""],
    10: ["Гарнитур с аквамаринами: колье и серьги", "Белое золото 18K", "Аквамарины, сапфиры и бриллианты", "Гарнитур"],
    12: ["Скульптурный жёсткий браслет", "Жёлтое золото 21K", "", "Новинка"],
  },
  ar: {
    1: ["خاتم القطرة", "ذهب أبيض 18 قيراط", "ألماسة بقطع الكمثرى، 1.0 قيراط", "خطوبة"],
    2: ["خاتم سوليتير هالة", "ذهب أبيض 14 قيراط", "ألماسة مركزية 0.50 قيراط", "الأكثر مبيعًا"],
    3: ["خاتم زهرة الألماس", "ذهب أبيض 18 قيراط", "ألماس 2.10 قيراط", "قطعة فريدة"],
    4: ["خاتم زمرد كابوشون", "بلاتين", "زمرد كولومبي 5.42 قيراط، ألماس بقطع تريليون", "إصدار محدود"],
    6: ["خاتم كوكتيل بالياقوت الأزرق", "ذهب أبيض 18 قيراط", "زمرد مركزي، ياقوت أزرق وألماس", "مجوهرات راقية"],
    7: ["عقد الأكوامارين", "ذهب أبيض 18 قيراط", "أكوامارين وياقوت أزرق وألماس", ""],
    9: ["سلسلة حبل مجدولة", "ذهب أصفر 21 قيراط", "", ""],
    10: ["طقم الأكوامارين: عقد وأقراط", "ذهب أبيض 18 قيراط", "أكوامارين وياقوت أزرق وألماس", "طقم"],
    12: ["سوار صلب منحوت", "ذهب أصفر 21 قيراط", "", "جديد"],
  },
};

// Scroll film (film.js): a 3D-rendered ring, from raw gold to the set diamond. Frames in film/ring/d (3840x2160) and film/ring/m (1080x1920).
window.FILMS = {
  ring: { accent: "#E9C987", frames: 240, intro: true,
    kicker: { he: "האטלייה", en: "The atelier", ru: "Ателье", ar: "الورشة" },
    title: { he: "ככה נולדת טבעת", en: "How a ring is born", ru: "Как рождается кольцо", ar: "هكذا يُولد الخاتم" },
    lead: { he: "מגרגרי זהב גולמי ועד היהלום. גללו למטה וצפו.", en: "From raw gold to the diamond. Scroll down and watch.", ru: "От золотого самородка до бриллианта. Листайте вниз и смотрите.", ar: "من الذهب الخام إلى الماسة. مرّروا للأسفل وشاهدوا." },
    cue: { he: "גללו למטה", en: "Scroll down", ru: "Листайте вниз", ar: "مرّروا للأسفل" },
    chapters: [
      { from: 0, to: 0.2, still: 22,
        tag: { he: "נולדת *מעפר*", en: "Born from *ore*", ru: "Рождена из *руды*", ar: "وُلدت من *الخام*" },
        name: { he: "זהב גולמי", en: "Raw gold", ru: "Самородное золото", ar: "ذهب خام" },
        line: { he: "חמישה גרגרי זהב גולמי על קטיפה שחורה. ככה זה מתחיל.", en: "Five nuggets of raw gold on black velvet. This is where it starts.", ru: "Пять самородков золота на чёрном бархате. Так всё начинается.", ar: "خمس قطع من الذهب الخام على مخمل أسود. هكذا تبدأ الحكاية." } },
      { from: 0.2, to: 0.4, still: 72,
        tag: { he: "נשפכת *באש*", en: "Poured in *fire*", ru: "Разлита в *огне*", ar: "سُكبت في *النار*" },
        name: { he: "היתוך", en: "The melt", ru: "Плавка", ar: "الصهر" },
        line: { he: "הזהב ניתך ונשפך לתבנית הטבעת, לוהט ומאיר.", en: "The gold melts and pours into the ring mould, glowing hot.", ru: "Золото плавится и льётся в форму кольца, раскалённое и светящееся.", ar: "يذوب الذهب ويُسكب في قالب الخاتم، متوهّجًا بالحرارة." } },
      { from: 0.4, to: 0.6, still: 125,
        tag: { he: "נוצקת *בזהב*", en: "Cast in *gold*", ru: "Отлита в *золоте*", ar: "صُبّت في *الذهب*" },
        name: { he: "היציקה", en: "The cast", ru: "Отливка", ar: "الصبّ" },
        line: { he: "הטבעת מתקררת, יוצאת מהתבנית ונעמדת לראשונה.", en: "The ring cools, leaves the mould and stands up for the first time.", ru: "Кольцо остывает, выходит из формы и впервые встаёт.", ar: "يبرد الخاتم، يخرج من القالب ويقف للمرة الأولى." } },
      { from: 0.6, to: 0.8, still: 172,
        tag: { he: "מלוטשת *ביד*", en: "Polished by *hand*", ru: "Отполирована *вручную*", ar: "صُقلت *باليد*" },
        name: { he: "הליטוש", en: "The polish", ru: "Полировка", ar: "الصقل" },
        line: { he: "משטח מט הופך למראה. כל פס אור עובר על הזהב ביד.", en: "A matte surface turns into a mirror. Every line of light is worked into the gold by hand.", ru: "Матовая поверхность становится зеркалом. Каждый блик наносится на золото вручную.", ar: "يتحوّل السطح المطفأ إلى مرآة. كل خطّ ضوء يُصقل في الذهب باليد." } },
      { from: 0.8, to: 1, still: 236,
        tag: { he: "משובצת *באור*", en: "Set with *light*", ru: "Оправлена *светом*", ar: "رُصّعت *بالنور*" },
        name: { he: "השיבוץ", en: "The setting", ru: "Оправа", ar: "الترصيع" },
        line: { he: "ארבע שיניים מחזיקות יהלום אחד. הטבעת מוכנה.", en: "Four prongs hold one diamond. The ring is ready.", ru: "Четыре крапана держат один бриллиант. Кольцо готово.", ar: "أربعة أسنان تمسك ماسة واحدة. الخاتم جاهز." } }
    ],
    cta: { href: "#boutique", key: "toBook" } }
};
