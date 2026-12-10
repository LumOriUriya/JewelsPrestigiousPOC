// Shops on the walking-tour list (Google Maps, December 2026): businesses without a website near a shop we already pitched.
// Each one becomes a demo brand of this site (?shop=<id>), cloned from the base brand with its own name, address, phone and rating.
// They have no database yet (schema: null): the site shows the built-in demo catalog and skips the settings fetch.
// reviews: null = unknown (Google hides the count when browsing signed out).
window.PROSPECTS = [
  // ---- Ra'anana, around Smadar (Ahuza 109) ----
  { id: "john-b", area: "raanana", dist: 20, rating: 5.0, reviews: null, phone: "09-885-5099", logo: "JOHN B.",
    name: { he: "John B. Jewelers", en: "John B. Jewelers", ru: "John B. Jewelers", ar: "John B. Jewelers" },
    st: "ahuza", no: "111", note: "פרופיל כפול בגוגל (\"גון ב תכשיטים\", 2.0) עם אותו טלפון" },
  { id: "eran", area: "raanana", dist: 150, rating: 4.4, reviews: null, phone: "09-740-2031", logo: "ERAN",
    name: { he: "ערן תכשיטים", en: "Eran Jewelry", ru: "Эран", ar: "مجوهرات عيران" }, st: "ahuza", no: "102" },
  { id: "bi-adi", area: "raanana", dist: 20, rating: 4.3, reviews: null, phone: "09-760-4878", logo: "ADI",
    name: { he: "ב.י. עדי תכשיטים", en: "B.Y. Adi Jewelry", ru: "Ади", ar: "مجوهرات عدي" }, st: "ahuza", no: "111" },
  { id: "lev", area: "raanana", dist: 130, rating: 4.3, reviews: null, phone: "050-254-7018", logo: "LEV",
    name: { he: "תכשיטי לב", en: "Lev Jewelry", ru: "Лев", ar: "مجوهرات ليف" }, st: "ahuza", no: "102", note: "קונים תכשיטים; יש רק דף ב-easy" },
  { id: "tobi", area: "raanana", dist: 420, rating: 4.3, reviews: null, phone: "054-785-5035", logo: "TOBY SHALOM",
    name: { he: "טובי שלום, צורף", en: "Toby Shalom Silversmith", ru: "Тоби Шалом", ar: "توبي شالوم" }, st: "ahuza", no: "76", note: "צורף כסף, תיקונים וניקוי" },
  { id: "kadit", area: "raanana", dist: 150, rating: 3.8, reviews: null, phone: "09-771-7802", logo: "KADIT",
    name: { he: "כדית", en: "Kadit", ru: "Кадит", ar: "كاديت" }, st: "jabotinsky", no: "2" },
  { id: "sapir", area: "raanana", dist: 140, rating: 3.3, reviews: null, phone: "09-741-2699", logo: "SAPIR",
    name: { he: "ספיר תכשיטים", en: "Sapir Jewellers", ru: "Сапир", ar: "مجوهرات سافير" }, st: "ahuza", no: "120" },
  { id: "golan", area: "raanana", dist: 140, rating: 5.0, reviews: null, phone: "052-272-0600", logo: "GOLAN",
    name: { he: "גולן עיצוב תכשיטים", en: "Golan Jewelry Design", ru: "Голан", ar: "غولان لتصميم المجوهرات" }, st: "hankin", no: "5", note: "יש אתר site123 בסיסי: הצעת שדרוג" },
  // ---- Kfar Saba, around Hanut Zahav (Weizmann 84) ----
  { id: "rita", area: "kfarsaba", dist: 340, rating: 5.0, reviews: null, phone: "09-767-5544", logo: "RITA",
    name: { he: "תכשיטי ריטה", en: "Rita Jewelry", ru: "Рита", ar: "مجوهرات ريتا" }, st: "weizmann", no: "119" },
  { id: "sebastian", area: "kfarsaba", dist: 1100, rating: 5.0, reviews: null, phone: "052-299-5677", logo: "SEBASTIAN",
    name: { he: "סבסטיאן", en: "Sebastian", ru: "Себастьян", ar: "سيباستيان" }, st: "weizmann", no: "1", note: "יש רק דף ב-b144" },
  { id: "rosota", area: "kfarsaba", dist: 900, rating: 5.0, reviews: null, phone: "052-887-8881", logo: "ROSOTA",
    name: { he: "רוסוטה תכשיטים", en: "Rosota Jewelry", ru: "Росота", ar: "مجوهرات روسوتا" }, st: "jabotinsky", no: "57" },
  { id: "ts-gold", area: "kfarsaba", dist: 490, rating: 4.9, reviews: null, phone: "09-741-4749", logo: "T.S GOLD",
    name: { he: "T.S תכשיטי זהב", en: "T.S Gold & Diamonds", ru: "T.S Gold", ar: "T.S للذهب" }, st: "weizmann", no: "42" },
  { id: "witch", area: "kfarsaba", dist: 100, rating: 4.9, reviews: null, phone: "09-767-1164", logo: "HAMECHASHEFA",
    name: { he: "גלריית המכשפה", en: "The Witch Gallery", ru: "Галерея «Колдунья»", ar: "غاليري الساحرة" }, st: "weizmann", no: "76", note: "רשומה כגלריה לאמנות: לוודא שמוכרים תכשיטים" },
  { id: "turquoise", area: "kfarsaba", dist: 100, rating: 4.6, reviews: null, phone: "09-767-7061", logo: "TURQUOISE",
    name: { he: "טורקיז", en: "Turquoise", ru: "Бирюза", ar: "تركواز" }, st: "weizmann", no: "76" },
  { id: "rosa", area: "kfarsaba", dist: 70, rating: 4.6, reviews: null, phone: "09-765-8825", logo: "ROSA",
    name: { he: "יהלומי רוזה", en: "Rosa Diamonds", ru: "Роза", ar: "ألماس روزا" }, st: "weizmann", no: "78" },
  { id: "even-haor", area: "kfarsaba", dist: 810, rating: 4.9, reviews: null, phone: "053-220-9962", logo: "EVEN HAOR",
    name: { he: "תכשיטי אבן האור", en: "Even HaOr Jewelry", ru: "Эвен ха-Ор", ar: "مجوهرات إيفن هأور" }, st: "rambam", no: "5", note: "יש אתר site123 בסיסי: הצעת שדרוג" },
];
window.PROSPECT_ICONS = {
 "john-b": "https://lh3.googleusercontent.com/grass-cs/AABkmLcBEiX-hSSRDwc2fmdGSp8I7eGtA4ViY8APcV5E15Wc03zn9syYznsQpxvr5uvh3PJiivJkAk49lYZr06eCq7KTigUdhaID4e-M99d5dY6HqkGMNhbG_LiylQvUEN5b7aeLKkDT=w408-h408-k-no",
 "bi-adi": "https://lh3.googleusercontent.com/grass-cs/AABkmLfREjEw5j996FwgqS-HmTxUekkTowTAyqqGWnYEbN2ByyCTokKWxJzyv5yDurICiaygGlNibqIbIj09wnEFzuB5fogyCfs4BpqMrP7NY3oyErDdNnSJgJjRbQ8Uyt9KBezLTbI=w408-h544-k-no",
 "lev": "https://lh3.googleusercontent.com/grass-cs/AABkmLeLiuRIWElJMGdKi_zNmtAQBSdU-ctoGWhY5ebFdaTvnfl0zF1oGQdBlYccftoV4hnQP1YsYrgQB11SXtoBlZRnpxeY8ZZzdCYKBZa_iV-3t6C3-Zahx0QmXRHmD0ZJS7BbvSk=w408-h544-k-no",
 "kadit": "https://lh3.googleusercontent.com/grass-cs/AABkmLchFIlXMTQIUsgNJICibWnE44AJAatQTBIvMiR7C8BKM-zTm1wpoqUwenhJmVf-CxpKLxdfdH2oQkFX-Md0vM60JQhiEvkSkxp7PIN1_bi8Fhp-jjrVkfo7GL27Av3Wm-qhPWvt6g=w408-h544-k-no",
 "golan": "https://lh3.googleusercontent.com/grass-cs/AABkmLfJCT4ifrURukJssvTF8onrXmGlEGWT7HdjEQBjw2LG2RRbLC26Tvwime7fPC9INeMzdT9cCTjJqq2ygNGpHzCdZ9GJwQvJ7P55PICN_7XdzUlri-2IcwF7QMcnTOSZ60DURy4=w408-h306-k-no",
 "rosota": "https://lh3.googleusercontent.com/grass-cs/AABkmLe-yiZzTCNwDyFnWovhp_OIP3NwgqjS8le3AUHN-B8oUwSuXJ9gNVC8DD8w2A_Q8h0UESEBPyxwmMZjPDDD73ibiXLJHHQd6HSFTm6OncesXultOWPKFgVxecaGWtJJDdHSv8irTg=w408-h306-k-no",
 "ts-gold": "https://lh3.googleusercontent.com/grass-cs/AABkmLffJI-MBCpV20HXMAODnShCPnyuqUZLOnhpxwxgBEg4WwSqudyaXBxrov_lJMfBjfxuFGjAEz8LGsRorn6C81hJnl-3f6hUlXcyQsDu-lNdqLEH_-LJD7inC9ZyuyVhsmdl2Q=w427-h240-k-no",
 "turquoise": "https://lh3.googleusercontent.com/grass-cs/AABkmLcMH9CDJWqmr-a-xNFsM3ScsGgMWKgXrhWFrBSYU_vWfwCTFXT1jZKat4Yxih_dNOAf65fPQWVewC-1d4WXos83PLN8OERje81oVnXmvB8rhdhZ89cLRW2fKzOwCD_1b0tCBTuH=w426-h240-k-no",
 "rosa": "https://lh3.googleusercontent.com/grass-cs/AABkmLfzA6OTj7DWm7b87ZsYtWIVOzORd-iZatPDPaiFwUfZgupeqQXAJ-7w0FAjgUjTluraJbcuUuLyDfszTJYg0qjCLzjbUeq1jrFwziDIYEbJZUe51qE38CXs4C4YepVbVgG8TGLYmA=w408-h725-k-no",
 "even-haor": "https://lh3.googleusercontent.com/grass-cs/AABkmLdtU9FXI5PjEwzUcrfLCW593j579Lg73lh4aW17wDB8xiaCThLiBN4CI-Vtk9_7mgepUHRBu3C771V1ipRVNN8xNMGpaaFTLoOe0y0kQRIUXPtiRXFSiXlhUGp2GOaOPDqbKEAedg=w408-h544-k-no"
};

(function () {
  const CITY = {
    raanana: { he: "רעננה", en: "Ra'anana", ru: "Раанана", ar: "رعنانا" },
    kfarsaba: { he: "כפר סבא", en: "Kfar Saba", ru: "Кфар-Саба", ar: "كفار سابا" },
  };
  const STREET = {
    ahuza: { he: "אחוזה", en: "Ahuza", ru: "Ахуза", ar: "أحوزا" },
    weizmann: { he: "ויצמן", en: "Weizmann", ru: "Вейцман", ar: "وايزمان" },
    jabotinsky: { he: "ז'בוטינסקי", en: "Jabotinsky", ru: "Жаботинского", ar: "جابوتنسكي" },
    hankin: { he: "חנקין", en: "Hankin", ru: "Ханкин", ar: "حنكين" },
    rambam: { he: "רמב\"ם", en: "Rambam", ru: "Рамбам", ar: "رمبام" },
  };
  const street = (l, s, n) => l === "he" ? `${s.he} ${n}` : l === "en" ? `${n} ${s.en} St.` : l === "ru" ? `ул. ${s.ru} ${n}` : `شارع ${s.ar} ${n}`;
  const addr = (l, st, c) => st + (l === "ar" ? "، " : ", ") + c;
  // neutral "about" text: no claims we have not checked with the business
  const ABOUT = {
    he: "{name} היא חנות תכשיטים ברחוב {st} ב{city}. בואו לראות את המבחר, למדוד ולהתייעץ, עם שירות אישי בחנות.",
    en: "{name} is a jewelry store on {st} Street in {city}. Come to see the collection, try pieces on and get personal advice in store.",
    ru: "{name} — ювелирный магазин на улице {st} в городе {city}. Приходите посмотреть ассортимент, примерить и получить личную консультацию.",
    ar: "{name} متجر مجوهرات في شارع {st} في {city}. تعالوا لمشاهدة التشكيلة وتجربة القطع والحصول على استشارة شخصية في المتجر.",
  };
  const BASE = window.BRANDS["hanut-zahav"];
  const BASE_ST = STREET.weizmann;

  function rewrite(v, pairs) {
    if (typeof v === "string") return pairs.reduce((s, [a, b]) => (a ? s.split(a).join(b) : s), v);
    if (Array.isArray(v)) return v.map((x) => rewrite(x, pairs));
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, rewrite(x, pairs)]));
    return v;
  }

  for (const p of window.PROSPECTS) {
    const b = JSON.parse(JSON.stringify({ ...BASE, products: null }));
    const text = {};
    for (const l of Object.keys(BASE.text)) {
      const o = BASE.text[l], c = CITY[p.area][l], s = STREET[p.st], st = street(l, s, p.no), name = p.name[l] || p.name.en;
      const pairs = [[o.address, addr(l, st, c)], [o.street, st], [o.name, name], [o.short, name], [o.city, c], [BASE_ST[l], s[l]]];
      text[l] = rewrite(o, pairs);
      Object.assign(text[l], { name, short: name, street: st, city: c, address: addr(l, st, c) });
      if ("about" in o) text[l].about = ABOUT[l].replace("{name}", name).replace("{st}", s[l]).replace("{city}", c);
    }
    Object.assign(b, {
      id: p.id, schema: null, bucket: null, prospect: true,
      logo: { img: "", text: p.logo },
      phone: p.phone, whatsapp: "",
      mapsQuery: `${p.name.he} ${street("he", STREET[p.st], p.no)} ${CITY[p.area].he}`,
      rating: p.rating ? { value: p.rating, count: p.reviews } : null,
      hours: [],
      text, products: BASE.products,
    });
    window.BRANDS[p.id] = b;
  }

  // pick the brand for this page (?shop=<id>, default: the first) and list the shops for the admin panel
  const ids = Object.keys(window.BRANDS), q = new URLSearchParams(location.search).get("shop");
  window.BRAND = window.BRANDS[ids.includes(q) ? q : ids[0]];
  window.SHOPS = Object.fromEntries(ids.map((id) => [id, { name: window.BRANDS[id].text.he.name, schema: window.BRANDS[id].schema, bucket: window.BRANDS[id].bucket, logo: window.BRANDS[id].logo.img, prospect: !!window.BRANDS[id].prospect }]));
})();
