// Molten gold lookbook: its wording in the site's four languages, applied before the effect measures the page.
// Chapter titles are drawn into the canvas letter by letter only for left-to-right scripts (en, ru);
// in Hebrew and Arabic they stay plain HTML headings (class chapter__title--plain).
(function () {
  var T = {
    he: {
      title: "זהב מותך · MAISON", skip: "דלג לתוכן", langLabel: "שפה", mode: "מצב בהיר / כהה", motion: "תנועה", back: "לאתר הראשי", backHome: "חזרה לאתר הראשי",
      menuLabel: "קולקציית הזהב", mGold: "זהב", mDiamonds: "יהלומים", mBridal: "כלה", mVisit: "בוטיק",
      heroName: "זהב<br />מותך", heroAbout: "קולקציית החורף,<br />יצוקה ומלוטשת ביד", heroFrom: "מ-₪890", toCollection: "לקולקציה",
      heroAlt: "זוג בבוטיק תכשיטים, האישה עונדת עגילי יהלום", statementLabel: "הסיפור",
      statement: "כל תכשיט בקולקציה מתחיל כזהב נוזלי בכור ההיתוך, בחום של אלף מעלות. הצורף יוצק אותו לתבנית, מקרר, משייף ומלטש שעות ארוכות, עד שהמתכת מחזירה את האור כמו מים. מה שנשאר זה הניצוץ: חם, כבד ונעים על העור.",
      f1t: "זהב", f1d: "14K, 18K ו-21K", f2t: "יהלומים", f2d: "טבעיים, עם תעודה", f3t: "עבודה", f3d: "בעבודת יד, בסדנה",
      c1: "זהב", c1s: "יצוק, קלוע, מלוטש", cap1: "שרשראות חבל קלועות, זהב 21K", cap2: "צמיד קשיח מפוסל", cap3: "התצוגה בבוטיק",
      a1: "שרשראות זהב קלועות על בובת תצוגה", a2: "צמיד זהב רחב על מעמד", a3: "ויטרינת תכשיטי זהב בבוטיק",
      c2: "יהלומים", c2s: "נבחרים אחד אחד", n1t: "חיתוך", n1d: "טיפה, עגול, אמרלד ופרח", n2t: "שיבוץ", n2d: "זהב לבן 18K, בעבודת יד", n3t: "תעודה", n3d: "לכל יהלום מעל 0.30 קראט",
      cap4: "טבעת טיפה, 1.0 קראט", cap5: "טבעת פרח יהלומים, 2.10 קראט", a4: "טבעת יהלום בחיתוך טיפה על אבן כהה", a5: "טבעת יהלומים בצורת פרח",
      c3: "כלה", c3s: "לאירוסין ולחתונה", p1: "סט טבעות נישואין", p2: "טבעות זהב אדום", book: "לתיאום פגישה",
      a6: "טבעת אירוסין וטבעת נישואין", a7: "שתי טבעות זהב אדום על משטח מבריק",
      endText: "ייעוץ אישי בבוטיק, בתיאום מראש", endCta: "לתיאום פגישה בבוטיק", a11y: "הצהרת נגישות", credit: "אפקט התפריט: Codrops (MIT)"
    },
    en: {
      title: "Molten Gold · MAISON", skip: "Skip to content", langLabel: "Language", mode: "Light / dark mode", motion: "Motion", back: "Main site", backHome: "Back to the main site",
      menuLabel: "The gold collection", mGold: "Gold", mDiamonds: "Diamonds", mBridal: "Bridal", mVisit: "Boutique",
      heroName: "Molten<br />Gold", heroAbout: "The winter collection,<br />cast and polished by hand", heroFrom: "From ₪890", toCollection: "Collection",
      heroAlt: "A couple in a jewelry boutique, she wears diamond earrings", statementLabel: "The story",
      statement: "Every piece in the collection begins as liquid gold in the crucible, at a thousand degrees. The goldsmith pours it into a mould, cools it, files and polishes for hours, until the metal returns the light like water. What remains is the glow: warm, weighty and soft on the skin.",
      f1t: "Gold", f1d: "14K, 18K and 21K", f2t: "Diamonds", f2d: "Natural, certified", f3t: "Craft", f3d: "Handmade in the workshop",
      c1: "Gold", c1s: "Cast, braided, polished", cap1: "Braided rope chains, 21K gold", cap2: "Sculpted cuff bracelet", cap3: "The boutique display",
      a1: "Braided gold chains on a display bust", a2: "A wide gold cuff on a stand", a3: "A showcase of gold jewelry in the boutique",
      c2: "Diamonds", c2s: "Chosen one by one", n1t: "Cut", n1d: "Pear, round, emerald and flower", n2t: "Setting", n2d: "18K white gold, by hand", n3t: "Certificate", n3d: "For every diamond above 0.30 ct",
      cap4: "Pear ring, 1.0 ct", cap5: "Diamond flower ring, 2.10 ct", a4: "A pear-cut diamond ring on dark stone", a5: "A flower-shaped diamond ring",
      c3: "Bridal", c3s: "For engagement and wedding", p1: "Wedding ring set", p2: "Rose gold rings", book: "Book a visit",
      a6: "An engagement ring and a wedding band", a7: "Two rose gold rings on a glossy surface",
      endText: "Personal consultation at the boutique, by appointment", endCta: "Book a boutique visit", a11y: "Accessibility statement", credit: "Menu effect: Codrops (MIT)"
    },
    ru: {
      title: "Расплавленное золото · MAISON", skip: "Перейти к содержанию", langLabel: "Язык", mode: "Светлая / тёмная тема", motion: "Анимация", back: "Главный сайт", backHome: "Вернуться на главный сайт",
      menuLabel: "Золотая коллекция", mGold: "Золото", mDiamonds: "Бриллианты", mBridal: "Свадьба", mVisit: "Бутик",
      heroName: "Жидкое<br />золото", heroAbout: "Зимняя коллекция,<br />отлита и отполирована вручную", heroFrom: "От ₪890", toCollection: "Коллекция",
      heroAlt: "Пара в ювелирном бутике, на ней серьги с бриллиантами", statementLabel: "История",
      statement: "Каждое украшение коллекции начинается с жидкого золота в тигле, при тысяче градусов. Ювелир заливает его в форму, остужает, опиливает и часами полирует, пока металл не начинает отражать свет, как вода. Остаётся сияние: тёплое, весомое и приятное к коже.",
      f1t: "Золото", f1d: "14K, 18K и 21K", f2t: "Бриллианты", f2d: "Натуральные, с сертификатом", f3t: "Работа", f3d: "Ручная работа в мастерской",
      c1: "Золото", c1s: "Литьё, плетение, полировка", cap1: "Плетёные цепи, золото 21K", cap2: "Скульптурный браслет", cap3: "Витрина бутика",
      a1: "Плетёные золотые цепи на манекене", a2: "Широкий золотой браслет на подставке", a3: "Витрина золотых украшений в бутике",
      c2: "Бриллианты", c2s: "Отобраны по одному", n1t: "Огранка", n1d: "Груша, круг, изумруд и цветок", n2t: "Закрепка", n2d: "Белое золото 18K, вручную", n3t: "Сертификат", n3d: "Для каждого камня от 0,30 карата",
      cap4: "Кольцо «капля», 1,0 карата", cap5: "Кольцо-цветок, 2,10 карата", a4: "Кольцо с бриллиантом грушевидной огранки", a5: "Кольцо с бриллиантами в форме цветка",
      c3: "Свадьба", c3s: "Для помолвки и свадьбы", p1: "Набор обручальных колец", p2: "Кольца из розового золота", book: "Записаться",
      a6: "Помолвочное и обручальное кольцо", a7: "Два кольца из розового золота",
      endText: "Личная консультация в бутике, по записи", endCta: "Записаться в бутик", a11y: "Заявление о доступности", credit: "Эффект меню: Codrops (MIT)"
    },
    ar: {
      title: "ذهب مصهور · MAISON", skip: "انتقل إلى المحتوى", langLabel: "اللغة", mode: "الوضع الفاتح / الداكن", motion: "الحركة", back: "الموقع الرئيسي", backHome: "العودة إلى الموقع الرئيسي",
      menuLabel: "مجموعة الذهب", mGold: "ذهب", mDiamonds: "ألماس", mBridal: "عرائس", mVisit: "البوتيك",
      heroName: "ذهب<br />مصهور", heroAbout: "مجموعة الشتاء،<br />مصبوبة ومصقولة يدويًا", heroFrom: "ابتداءً من ₪890", toCollection: "المجموعة",
      heroAlt: "زوجان في بوتيك مجوهرات، وهي ترتدي أقراطًا من الألماس", statementLabel: "القصة",
      statement: "تبدأ كل قطعة في المجموعة ذهبًا سائلًا في البوتقة، بحرارة ألف درجة. يصبّه الصائغ في القالب، ثم يبرّده ويبرده ويصقله لساعات طويلة، حتى يعكس المعدن الضوء كالماء. وما يبقى هو البريق: دافئ، ثقيل، وناعم على البشرة.",
      f1t: "ذهب", f1d: "14K و18K و21K", f2t: "ألماس", f2d: "طبيعي، مع شهادة", f3t: "الصنعة", f3d: "عمل يدوي في الورشة",
      c1: "ذهب", c1s: "مصبوب، مجدول، مصقول", cap1: "سلاسل مجدولة، ذهب 21K", cap2: "سوار صلب منحوت", cap3: "واجهة البوتيك",
      a1: "سلاسل ذهبية مجدولة على مجسّم عرض", a2: "سوار ذهبي عريض على حامل", a3: "واجهة مجوهرات ذهبية في البوتيك",
      c2: "ألماس", c2s: "مختار حبة حبة", n1t: "القطع", n1d: "إجاصي، دائري، زمردي وزهرة", n2t: "الترصيع", n2d: "ذهب أبيض 18K، يدويًا", n3t: "شهادة", n3d: "لكل ماسة فوق 0.30 قيراط",
      cap4: "خاتم إجاصي، 1.0 قيراط", cap5: "خاتم زهرة ألماس، 2.10 قيراط", a4: "خاتم ألماس إجاصي القطع على حجر داكن", a5: "خاتم ألماس على شكل زهرة",
      c3: "عرائس", c3s: "للخطوبة والزفاف", p1: "طقم خواتم زواج", p2: "خواتم من الذهب الوردي", book: "حجز موعد",
      a6: "خاتم خطوبة وخاتم زواج", a7: "خاتمان من الذهب الوردي على سطح لامع",
      endText: "استشارة شخصية في البوتيك، بموعد مسبق", endCta: "احجز زيارة للبوتيك", a11y: "بيان إمكانية الوصول", credit: "تأثير القائمة: Codrops (MIT)"
    }
  };
  var h = document.documentElement, t = T[h.lang] || T.en;
  document.title = t.title;
  document.querySelectorAll("[data-k]").forEach(function (el) { if (t[el.dataset.k] != null) el.textContent = t[el.dataset.k]; });
  document.querySelectorAll("[data-kh]").forEach(function (el) { if (t[el.dataset.kh] != null) el.innerHTML = t[el.dataset.kh]; });
  document.querySelectorAll("[data-ka]").forEach(function (el) {
    var p = el.dataset.ka.split(":"); if (t[p[1]] != null) el.setAttribute(p[0], t[p[1]]);
  });
  if (h.dir === "rtl") document.querySelectorAll(".chapter__title").forEach(function (el) {
    el.classList.remove("chapter__title"); el.classList.add("chapter__title--plain");
  });

  var sel = document.getElementById("langSel");
  sel.value = h.lang;
  sel.onchange = function () { try { localStorage.setItem("siteLang", sel.value); } catch (e) {} location.reload(); };
  document.getElementById("modeBtn").onclick = function () {
    try { localStorage.setItem("luxMode", h.dataset.mode === "dark" ? "light" : "dark"); } catch (e) {}
    location.reload(); // the canvas reads the ground colour once, at start
  };
  var mb = document.getElementById("motionBtn");
  mb.setAttribute("aria-pressed", h.dataset.motion === "on" ? "true" : "false");
  mb.onclick = function () {
    try { localStorage.setItem("siteMotion", h.dataset.motion === "on" ? "off" : "on"); } catch (e) {}
    location.reload();
  };
})();
