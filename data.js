window.BUILD = "20261222v"; // bump with version.json on every deploy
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

// The atelier (atelier.js): five short photographic clips of a ring being made, on warm ivory (used with permission, see CREDITS.md).
// One plain looping video per stage: video/atelier/<clip>-d.mp4 (1600x900) and <clip>-m.mp4 (720x900 phone crop); posters <clip>-<d|m>.jpg, stills <clip>-<d|m>-still.jpg.
window.FILMS = {
  ring: { clips: 5, frames: 121, fps: 24, fx: [0.62, 0.62, 0.6, 0.62, 0.62], xfFrames: { 3: 6 }, // ch4 -> ch5: a 6-frame cut, no double exposure
    // page chrome per stage (canvas field, text-side gradient, header, stage index): smoke, fire amber, molten amber, settling sand, cream.
    // Only the chrome changes, never the photo; the ink #1a1612 stays AA on every tone.
    tones: ["#C4BCB2", "#ECCDA0", "#E7C08C", "#E6DAC8", "#F2EADE"],
    // leader-line callouts on the last hold: [anchor x,y, elbow x,y, end x,y] in photo pixels (d = 1600x900, m = 720x900 phone crop)
    callouts: { hold: 4, from: 0.6, to: 0.93, items: [
      { d: [1128, 242, 1214, 150, 1330, 150], m: [498, 246, 440, 168, 318, 168],
        t: { he: "יהלום 2.1 קראט", en: "2.1 ct diamond", ru: "Бриллиант 2,1 карата", ar: "ماسة 2.1 قيراط" } },
      { d: [1176, 262, 1262, 318, 1360, 318], m: [438, 282, 384, 318, 262, 318],
        t: { he: "ארבע שיניים", en: "Four claws", ru: "Четыре крапана", ar: "أربعة مخالب" } },
      { d: [1243, 540, 1300, 640, 1392, 640], m: [356, 560, 300, 626, 196, 626],
        t: { he: "זהב <bdi>18K</bdi>", en: "18K gold", ru: "Золото 18K", ar: "ذهب <bdi>18K</bdi>" } }
    ] },
    title: { he: "ככה נולדת טבעת", en: "How a ring is born", ru: "Как рождается кольцо", ar: "هكذا يُولد الخاتم" },
    hint: { he: "גללו", en: "Scroll", ru: "Листайте", ar: "مرّروا" },
    chapters: [
      { still: 60,
        h: { he: "קודם<br>האבן.", en: "The stone<br>comes first.", ru: "Сначала<br>камень.", ar: "الحجر<br>أولًا." },
        p: { he: "הכול מתחיל ביהלום אחד, שמסובבים מול האור עד שהוא הנכון.", en: "It starts with one diamond, turned in the light until it is the one.", ru: "Всё начинается с одного бриллианта: его поворачивают к свету, пока не найдут тот самый.", ar: "كل شيء يبدأ بماسة واحدة، نقلّبها في الضوء حتى نجد الماسة المناسبة." } },
      { still: 80,
        h: { he: "זהב<br>אל האש.", en: "Gold<br>to the fire.", ru: "Золото<br>в огонь.", ar: "الذهب<br>إلى النار." },
        p: { he: "גרגרי זהב טהור מתחממים לאט, עד שהם זורמים כמו דבש.", en: "Grains of pure gold, warmed slowly until they run like honey.", ru: "Зёрна чистого золота нагревают медленно, пока они не потекут, как мёд.", ar: "حبيبات من الذهب الخالص تُسخَّن ببطء حتى تسيل كالعسل." } },
      { still: 80,
        h: { he: "יציקה<br>אחת.", en: "One<br>pour.", ru: "Одна<br>заливка.", ar: "صبّة<br>واحدة." },
        p: { he: "הזהב הנוזל ממלא תבנית שנוצרה לטבעת הזאת בלבד.", en: "The molten gold fills a mould made for this ring alone.", ru: "Расплавленное золото заполняет форму, созданную только для этого кольца.", ar: "الذهب المنصهر يملأ قالبًا صُنع لهذا الخاتم وحده." } },
      { still: 116,
        h: { he: "אל המים<br>הקרים.", en: "Into<br>cold water.", ru: "В холодную<br>воду.", ar: "إلى الماء<br>البارد." },
        p: { he: "נשיפה של אדים, והלהט נרגע לזהב.", en: "A breath of steam, and the glow settles into gold.", ru: "Облачко пара, и жар успокаивается в золоте.", ar: "نفحة بخار، ويهدأ التوهّج ليصير ذهبًا." } },
      { still: 121,
        h: { he: "ארבע שיניים,<br>יהלום אחד.", en: "Four claws,<br>one diamond.", ru: "Четыре крапана,<br>один бриллиант.", ar: "أربعة مخالب،<br>ماسة واحدة." },
        p: { he: "האבן משובצת. הטבעת שלכם.", en: "The stone is set. The ring is yours.", ru: "Камень закреплён. Кольцо ваше.", ar: "رُصّعت الماسة. الخاتم لكم." } }
    ] }
};
