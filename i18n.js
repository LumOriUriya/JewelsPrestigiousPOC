// Generic site wording in four languages + language selection.
// Language: ?lang= → the visitor's saved choice → the browser's languages → English.
// Brand wording (BRAND.text[lang]) overrides these. {name} {short} {address} {street} {city} {phone} {year} are filled in.
(function () {
  const STR = {
    he: {
      skip: "דלג לתוכן", menu: "תפריט", modeBtn: "מצב בהיר / כהה", langLabel: "שפה", signin: "כניסה", manage: "ניהול", adminLogin: "כניסת מנהל",
      mainNav: "ניווט ראשי", promoPrev: "ההודעה הקודמת", promoNext: "ההודעה הבאה", promos: "הודעות",
      promo1: "ייעוץ אישי בבוטיק, בתיאום מראש", promo1a: "לתיאום",
      promo2: "אריזת מתנה מהודרת לכל תכשיט", promo2a: "לרעיונות למתנה",
      promo3: "ניקוי וליטוש חינם, לכל החיים", promo3a: "לשירותים",
      book: "פגישה בבוטיק", contactUs: "צרו קשר",
      gifts: "מתנות", rings: "טבעות", necklaces: "שרשראות", earrings: "עגילים", bracelets: "צמידים",
      bridalShort: "אירוסין", bridal: "אירוסין ונישואין", bespoke: "עיצוב אישי", boutique: "הבוטיק",
      toSelection: "לתכשיטים הנבחרים", toBook: "לתיאום פגישה",
      motionOff: "עצירת תנועה ואנימציות", motionOn: "הפעלת תנועה ואנימציות", hint: "געו בתכשיט", discover: "לגלות", hotspot: "{p}, מהסרטון: לפרטים",
      byCat: "לפי קטגוריה", allJewelry: "לכל התכשיטים",
      giftsTitle: "מתנות לרגעים גדולים", giftsText: "תכשיט חתימה שילווה אותה שנים, עטוף באריזת מתנה של הבוטיק.",
      loved: "האהובים של הבוטיק", railLabel: "גלילת התכשיטים", prev: "הקודם", next: "הבא",
      worlds: "עולמות של {short}", worldsAside: "מהיומיומי ועד היהלום של החיים: תכשיטים שמספרים מי את.",
      allGifts: "כל המתנות", everyday: "יומיומי", engRings: "טבעות אירוסין", wedRings: "טבעות נישואין", gold21: "זהב 21K", diamonds: "יהלומים",
      bespokeKicker: "תכשיט אחד בעולם. <b>שלך.</b>",
      bespokeText: "מרעיון, סקיצה או תכשיט משפחתי ועד יצירה שאין לה העתק. פגישת היכרות, בחירת אבן עם תעודה, הדמיה לפני ייצור, ו־3–4 שבועות של עבודת יד בסדנה.",
      bespokeCta: "לתיאום פגישת עיצוב",
      cfgTitle: "הטבעת שלך, בשלושה צעדים", cfgLead: "בחרו מתכת, שורת אבנים וצורת יהלום. כך היא תיראה כשתצא מהסדנה.", cfgStep1: "מתכת", cfgStep2: "שורת אבנים", cfgStep3: "צורת היהלום", cfgYellow: "זהב צהוב", cfgWhite: "זהב לבן", cfgRose: "זהב אדום", cfgPave: "עם אבנים בצד", cfgPlain: "בלי אבנים בצד", cfgRound: "עגול", cfgOval: "אובלי", cfgPear: "טיפה", cfgCta: "לתיאום פגישה על הטבעת הזאת", cfgAlt: "טבעת אירוסין: {m}, {s}, יהלום {c}",
      collection: "הקולקציה", all: "הכל", vat: "המחירים כוללים מע״מ.",
      perk1: "פגישה פרטית", perk1s: "ייעוץ אישי בבוטיק", perk2: "תעודה לכל יהלום", perk2s: "חיתוך, צבע, ניקיון, משקל",
      perk3: "אריזת מתנה", perk3s: "מהודרת, לכל תכשיט", perk4: "התאמת מידה", perk4s: "הגדלה והקטנה בסדנה", perk5: "ניקוי וליטוש", perk5s: "חינם, לכל החיים",
      boutiqueKicker: "{street} · <b>מומלץ לתאם מראש</b>",
      boutiqueText: "בואו לראות, למדוד ולהתייעץ. כשאתם מתאמים מראש, אנחנו מכינים עבורכם את התכשיטים שתרצו לראות.",
      hoursCap: "שעות פתיחה", navTo: "ניווט לבוטיק", bookWa: "תיאום פגישה בוואטסאפ", bookCall: "לתיאום פגישה · {phone}", reviews: "ביקורות בגוגל", reviewsN: "{n}+ ביקורות בגוגל",
      ftrJoin: "נשמח לראות אותך בבוטיק", ftrJoinText: "ייעוץ אישי, מדידה ועיצוב, בתיאום מראש.", ftrWa: "תיאום בוואטסאפ", ftrCall: "להתקשר · {phone}",
      ftrCollections: "קולקציות", ftrServices: "שירותים", sizing: "התאמת מידה", polish: "ניקוי וליטוש", giftwrap: "אריזת מתנה",
      legal: "© {year} {name} · אתר הדגמה · עיצוב ופיתוח Lumou · תמונות: Pexels", a11yLink: "הצהרת נגישות",
      fab: "יצירת קשר", close: "סגירה", pdCategory: "קטגוריה", pdMetal: "מתכת", pdStones: "אבנים", pdCert: "תעודה", pdCertVal: "כלולה", pdAvail: "זמינות",
      pdNote: "אפשר לשמור את התכשיט ולבוא למדוד בבוטיק.", ctaWa: "לפרטים בוואטסאפ", ctaCall: "לפרטים: {phone}", newTab: "(נפתח בחלון חדש)",
      waGeneral: "שלום {name}, אשמח לתאם פגישה בבוטיק", waBespoke: "שלום {name}, אשמח לתאם פגישת עיצוב אישי", waProduct: "שלום, ראיתי באתר את \"{p}\" ({price}) ואשמח לפרטים",
      sunThu: "א׳–ה׳", fri: "ו׳", sat: "ש׳", closed: "סגור",
      catK_rings: "RINGS", catK_necklaces: "NECKLACES", catK_earrings: "EARRINGS", catK_bracelets: "BRACELETS",
      // accessibility statement
      a11yTitle: "הצהרת נגישות", a11yUpdated: "עודכן לאחרונה: {date}", back: "חזרה לאתר",
      a11yIntro: "{name} רואה חשיבות רבה במתן שירות שווה לכל הלקוחות, ופועלת להנגשת האתר לפי חוק שוויון זכויות לאנשים עם מוגבלות, התשנ״ח-1998, ותקנות נגישות השירות, התשע״ג-2013.",
      a11yLevelH: "רמת הנגישות", a11yLevel: "האתר הותאם לדרישות התקן הישראלי ת״י 5568 (המבוסס על הנחיות WCAG 2.0) ברמה AA, ונבדק גם מול WCAG 2.1 AA.",
      a11yDoneH: "מה הונגש באתר",
      a11yDone: ["ניווט מלא במקלדת, עם סימון פוקוס ברור וקישור \"דלג לתוכן\".", "התאמה לקוראי מסך: כותרות מסודרות, תיאורי תמונות ותוויות לכל הכפתורים.", "ניגודיות צבעים לפי התקן, ותצוגה תקינה בהגדלה של עד 200%.", "כפתור אחד שעוצר את כל התנועה באתר: הסרטון, האנימציות וההודעות המתחלפות. האתר מכבד גם את הגדרת \"הפחתת תנועה\" של מכשירכם.", "האתר זמין בעברית, אנגלית, רוסית וערבית, לפי שפת הדפדפן או לפי בחירה.", "התאמה מלאה לנייד."],
      a11yLimitsH: "מגבלות ידועות", a11yLimits: "סרטון הרקע אינו כולל דיבור או מידע, ולכן אין לו כתוביות. תכשיטים חדשים שנוספים לקטלוג עשויים להופיע בעברית בלבד עד לתרגומם.",
      a11yPlaceH: "נגישות הבוטיק", a11yPlace: "לפרטים על הגעה ונגישות בבוטיק ב{address}, פנו אלינו ונשמח לעזור.",
      a11yContactH: "פנייה בנושא נגישות", a11yContactText: "נתקלתם בקושי? נשמח לעזור ולתקן. איש קשר לנגישות: {contact}, טלפון: {phone}. אנו משיבים לפניות בתוך 5 ימי עסקים.", a11yContactNoPhone: "נתקלתם בקושי? נשמח לעזור ולתקן. איש קשר לנגישות: {contact}, בבוטיק או בפנייה דרך האתר. אנו משיבים לפניות בתוך 5 ימי עסקים.",
    },
    en: {
      skip: "Skip to content", menu: "Menu", modeBtn: "Light / dark mode", langLabel: "Language", signin: "Sign in", manage: "Manage", adminLogin: "Admin sign-in",
      mainNav: "Main navigation", promoPrev: "Previous message", promoNext: "Next message", promos: "Announcements",
      promo1: "Personal consultation at the boutique, by appointment", promo1a: "Book",
      promo2: "Elegant gift wrapping with every piece", promo2a: "Gift ideas",
      promo3: "Complimentary cleaning and polishing, for life", promo3a: "Our services",
      book: "Boutique appointment", contactUs: "Contact us",
      gifts: "Gifts", rings: "Rings", necklaces: "Necklaces", earrings: "Earrings", bracelets: "Bracelets",
      bridalShort: "Engagement", bridal: "Engagement & Wedding", bespoke: "Bespoke", boutique: "The Boutique",
      toSelection: "Discover the selection", toBook: "Book an appointment",
      motionOff: "Pause motion and animations", motionOn: "Play motion and animations", hint: "Touch the jewel", discover: "Discover", hotspot: "{p}, from the film: details",
      byCat: "Shop by category", allJewelry: "All jewelry",
      giftsTitle: "Gifts for great moments", giftsText: "A signature piece she will wear for years, wrapped in our boutique gift box.",
      loved: "Boutique favorites", railLabel: "Scrollable list of pieces", prev: "Previous", next: "Next",
      worlds: "The world of {short}", worldsAside: "From everyday pieces to the diamond of a lifetime: jewelry that tells who you are.",
      allGifts: "All gifts", everyday: "Everyday", engRings: "Engagement rings", wedRings: "Wedding bands", gold21: "21K gold", diamonds: "Diamonds",
      bespokeKicker: "One piece in the world. <b>Yours.</b>",
      bespokeText: "From an idea, a sketch or a family heirloom to a piece with no copy. A first meeting, a certified stone of your choice, a rendering before production, and 3–4 weeks of handwork in our workshop.",
      bespokeCta: "Book a design meeting",
      cfgTitle: "Your ring, in three steps", cfgLead: "Choose the metal, the stone band and the diamond shape. This is how it leaves the workshop.", cfgStep1: "Metal", cfgStep2: "Stone band", cfgStep3: "Diamond shape", cfgYellow: "Yellow gold", cfgWhite: "White gold", cfgRose: "Rose gold", cfgPave: "With side stones", cfgPlain: "Plain band", cfgRound: "Round", cfgOval: "Oval", cfgPear: "Pear", cfgCta: "Book a meeting about this ring", cfgAlt: "Engagement ring: {m}, {s}, {c} diamond",
      collection: "The Collection", all: "All", vat: "Prices include VAT.",
      perk1: "Private appointment", perk1s: "Personal advice at the boutique", perk2: "Certified diamonds", perk2s: "Cut, color, clarity, carat",
      perk3: "Gift wrapping", perk3s: "Elegant, with every piece", perk4: "Resizing", perk4s: "In our own workshop", perk5: "Cleaning & polishing", perk5s: "Complimentary, for life",
      boutiqueKicker: "{street} · <b>Appointments recommended</b>",
      boutiqueText: "Come to see, try on and get advice. When you book ahead, we prepare the pieces you would like to see.",
      hoursCap: "Opening hours", navTo: "Directions", bookWa: "Book on WhatsApp", bookCall: "Book · {phone}", reviews: "Google reviews", reviewsN: "{n}+ Google reviews",
      ftrJoin: "We would love to see you at the boutique", ftrJoinText: "Personal advice, fitting and design, by appointment.", ftrWa: "Book on WhatsApp", ftrCall: "Call · {phone}",
      ftrCollections: "Collections", ftrServices: "Services", sizing: "Resizing", polish: "Cleaning & polishing", giftwrap: "Gift wrapping",
      legal: "© {year} {name} · Demo site · Design & development: Lumou · Photos: Pexels", a11yLink: "Accessibility statement",
      fab: "Contact us", close: "Close", pdCategory: "Category", pdMetal: "Metal", pdStones: "Stones", pdCert: "Certificate", pdCertVal: "Included", pdAvail: "Availability",
      pdNote: "We can hold this piece for you to try on at the boutique.", ctaWa: "Ask on WhatsApp", ctaCall: "Details: {phone}", newTab: "(opens in a new window)",
      waGeneral: "Hello {name}, I would like to book an appointment at the boutique", waBespoke: "Hello {name}, I would like to book a bespoke design meeting", waProduct: "Hello, I saw \"{p}\" ({price}) on your website and would like more details",
      sunThu: "Sun–Thu", fri: "Fri", sat: "Sat", closed: "Closed",
      catK_rings: "RINGS", catK_necklaces: "NECKLACES", catK_earrings: "EARRINGS", catK_bracelets: "BRACELETS",
      a11yTitle: "Accessibility statement", a11yUpdated: "Last updated: {date}", back: "Back to the site",
      a11yIntro: "{name} is committed to equal service for every customer and makes this website accessible under the Israeli Equal Rights for Persons with Disabilities Law, 1998, and the Service Accessibility Regulations, 2013.",
      a11yLevelH: "Accessibility level", a11yLevel: "The site meets Israeli Standard SI 5568 (based on WCAG 2.0) at level AA, and was also checked against WCAG 2.1 AA.",
      a11yDoneH: "What we made accessible",
      a11yDone: ["Full keyboard navigation, with a clear focus indicator and a \"Skip to content\" link.", "Screen reader support: structured headings, image descriptions and labels on every button.", "Color contrast that meets the standard, and a layout that works at up to 200% zoom.", "One button that stops all motion on the site: the film, the animations and the rotating announcements. The site also respects your device's \"reduce motion\" setting.", "The site is available in Hebrew, English, Russian and Arabic, by browser language or by choice.", "Fully adapted to mobile devices."],
      a11yLimitsH: "Known limitations", a11yLimits: "The background film has no speech or information, so it has no captions. New pieces added to the catalog may appear in Hebrew only until they are translated.",
      a11yPlaceH: "Boutique accessibility", a11yPlace: "For details on getting to and accessing our boutique in {address}, contact us and we will be glad to help.",
      a11yContactH: "Accessibility contact", a11yContactText: "Having difficulty? We will gladly help and fix it. Accessibility contact: {contact}, phone: {phone}. We reply within 5 business days.", a11yContactNoPhone: "Having difficulty? We will gladly help and fix it. Accessibility contact: {contact}, at the boutique or through this website. We reply within 5 business days.",
    },
    ru: {
      skip: "Перейти к содержанию", menu: "Меню", modeBtn: "Светлая / тёмная тема", langLabel: "Язык", signin: "Вход", manage: "Управление", adminLogin: "Вход для администратора",
      mainNav: "Главное меню", promoPrev: "Предыдущее сообщение", promoNext: "Следующее сообщение", promos: "Объявления",
      promo1: "Личная консультация в бутике, по записи", promo1a: "Записаться",
      promo2: "Изысканная подарочная упаковка для каждого украшения", promo2a: "Идеи подарков",
      promo3: "Бесплатная чистка и полировка, пожизненно", promo3a: "Наши услуги",
      book: "Встреча в бутике", contactUs: "Связаться",
      gifts: "Подарки", rings: "Кольца", necklaces: "Цепочки", earrings: "Серьги", bracelets: "Браслеты",
      bridalShort: "Помолвка", bridal: "Помолвка и свадьба", bespoke: "На заказ", boutique: "Бутик",
      toSelection: "Избранные украшения", toBook: "Записаться на встречу",
      motionOff: "Остановить движение и анимацию", motionOn: "Включить движение и анимацию", hint: "Коснитесь украшения", discover: "Подробнее", hotspot: "{p}, из видео: подробнее",
      byCat: "По категориям", allJewelry: "Все украшения",
      giftsTitle: "Подарки для особых моментов", giftsText: "Украшение, которое она будет носить годами, в фирменной подарочной упаковке бутика.",
      loved: "Любимое в бутике", railLabel: "Прокручиваемый список украшений", prev: "Назад", next: "Вперёд",
      worlds: "Мир {short}", worldsAside: "От украшений на каждый день до бриллианта всей жизни: украшения, которые рассказывают о вас.",
      allGifts: "Все подарки", everyday: "На каждый день", engRings: "Помолвочные кольца", wedRings: "Обручальные кольца", gold21: "Золото 21K", diamonds: "Бриллианты",
      bespokeKicker: "Единственное в мире. <b>Ваше.</b>",
      bespokeText: "От идеи, эскиза или семейной реликвии до украшения без копий. Знакомство, выбор камня с сертификатом, визуализация до производства и 3–4 недели ручной работы в мастерской.",
      bespokeCta: "Записаться на встречу по дизайну",
      cfgTitle: "Ваше кольцо за три шага", cfgLead: "Выберите металл, дорожку камней и форму бриллианта. Таким оно выйдет из мастерской.", cfgStep1: "Металл", cfgStep2: "Дорожка камней", cfgStep3: "Форма бриллианта", cfgYellow: "Жёлтое золото", cfgWhite: "Белое золото", cfgRose: "Розовое золото", cfgPave: "С боковыми камнями", cfgPlain: "Гладкая шинка", cfgRound: "Круглый", cfgOval: "Овал", cfgPear: "Груша", cfgCta: "Записаться на встречу об этом кольце", cfgAlt: "Помолвочное кольцо: {m}, {s}, бриллиант «{c}»",
      collection: "Коллекция", all: "Все", vat: "Цены указаны с НДС.",
      perk1: "Личная встреча", perk1s: "Консультация в бутике", perk2: "Сертификат на каждый бриллиант", perk2s: "Огранка, цвет, чистота, вес",
      perk3: "Подарочная упаковка", perk3s: "Изысканная, для каждого украшения", perk4: "Подгонка размера", perk4s: "Увеличение и уменьшение в мастерской", perk5: "Чистка и полировка", perk5s: "Бесплатно, пожизненно",
      boutiqueKicker: "{street} · <b>Рекомендуем записаться заранее</b>",
      boutiqueText: "Приходите посмотреть, примерить и посоветоваться. Если вы запишетесь заранее, мы подготовим украшения, которые вы хотите увидеть.",
      hoursCap: "Часы работы", navTo: "Как добраться", bookWa: "Записаться в WhatsApp", bookCall: "Запись · {phone}", reviews: "Отзывы в Google", reviewsN: "{n}+ отзывов в Google",
      ftrJoin: "Будем рады видеть вас в бутике", ftrJoinText: "Консультация, примерка и дизайн, по записи.", ftrWa: "Запись в WhatsApp", ftrCall: "Позвонить · {phone}",
      ftrCollections: "Коллекции", ftrServices: "Услуги", sizing: "Подгонка размера", polish: "Чистка и полировка", giftwrap: "Подарочная упаковка",
      legal: "© {year} {name} · Демонстрационный сайт · Дизайн и разработка: Lumou · Фото: Pexels", a11yLink: "Заявление о доступности",
      fab: "Связаться", close: "Закрыть", pdCategory: "Категория", pdMetal: "Металл", pdStones: "Камни", pdCert: "Сертификат", pdCertVal: "Прилагается", pdAvail: "Наличие",
      pdNote: "Мы можем отложить это украшение для примерки в бутике.", ctaWa: "Узнать в WhatsApp", ctaCall: "Подробнее: {phone}", newTab: "(откроется в новом окне)",
      waGeneral: "Здравствуйте, {name}! Хочу записаться на встречу в бутике", waBespoke: "Здравствуйте, {name}! Хочу записаться на встречу по индивидуальному дизайну", waProduct: "Здравствуйте! Я увидел(а) на сайте «{p}» ({price}) и хочу узнать подробнее",
      sunThu: "Вс–Чт", fri: "Пт", sat: "Сб", closed: "Закрыто",
      catK_rings: "КОЛЬЦА", catK_necklaces: "ЦЕПОЧКИ", catK_earrings: "СЕРЬГИ", catK_bracelets: "БРАСЛЕТЫ",
      a11yTitle: "Заявление о доступности", a11yUpdated: "Последнее обновление: {date}", back: "Вернуться на сайт",
      a11yIntro: "{name} стремится обслуживать всех клиентов на равных и делает сайт доступным в соответствии с израильским Законом о равных правах людей с ограниченными возможностями (1998) и Правилами доступности услуг (2013).",
      a11yLevelH: "Уровень доступности", a11yLevel: "Сайт соответствует израильскому стандарту SI 5568 (на основе WCAG 2.0) на уровне AA и также проверен по WCAG 2.1 AA.",
      a11yDoneH: "Что сделано",
      a11yDone: ["Полная навигация с клавиатуры, хорошо заметный фокус и ссылка «Перейти к содержанию».", "Поддержка экранных дикторов: структурированные заголовки, описания изображений и подписи у всех кнопок.", "Контрастность по стандарту, корректное отображение при увеличении до 200%.", "Одна кнопка останавливает всё движение на сайте: видео, анимацию и сменяющиеся объявления. Сайт учитывает настройку «уменьшить движение» вашего устройства.", "Сайт доступен на иврите, английском, русском и арабском — по языку браузера или по выбору.", "Полная адаптация для мобильных устройств."],
      a11yLimitsH: "Известные ограничения", a11yLimits: "Фоновое видео не содержит речи или информации, поэтому субтитров нет. Новые украшения в каталоге могут отображаться только на иврите до их перевода.",
      a11yPlaceH: "Доступность бутика", a11yPlace: "Чтобы узнать, как добраться до бутика ({address}) и об условиях доступа, свяжитесь с нами — мы с радостью поможем.",
      a11yContactH: "Обращения по доступности", a11yContactText: "Столкнулись с трудностью? Мы поможем и исправим. Контакт по доступности: {contact}, телефон: {phone}. Отвечаем в течение 5 рабочих дней.", a11yContactNoPhone: "Столкнулись с трудностью? Мы поможем и исправим. Контакт по доступности: {contact}, в бутике или через сайт. Отвечаем в течение 5 рабочих дней.",
    },
    ar: {
      skip: "انتقل إلى المحتوى", menu: "القائمة", modeBtn: "الوضع الفاتح / الداكن", langLabel: "اللغة", signin: "دخول", manage: "إدارة", adminLogin: "دخول المدير",
      mainNav: "القائمة الرئيسية", promoPrev: "الرسالة السابقة", promoNext: "الرسالة التالية", promos: "إعلانات",
      promo1: "استشارة شخصية في البوتيك، بموعد مسبق", promo1a: "لحجز موعد",
      promo2: "تغليف هدايا أنيق لكل قطعة", promo2a: "أفكار للهدايا",
      promo3: "تنظيف وتلميع مجاني مدى الحياة", promo3a: "خدماتنا",
      book: "موعد في البوتيك", contactUs: "اتصلوا بنا",
      gifts: "هدايا", rings: "خواتم", necklaces: "سلاسل", earrings: "أقراط", bracelets: "أساور",
      bridalShort: "خطوبة", bridal: "خطوبة وزفاف", bespoke: "تصميم خاص", boutique: "البوتيك",
      toSelection: "المجوهرات المختارة", toBook: "حجز موعد",
      motionOff: "إيقاف الحركة والرسوم المتحركة", motionOn: "تشغيل الحركة والرسوم المتحركة", hint: "المسوا القطعة", discover: "اكتشفوا", hotspot: "{p}، من الفيديو: التفاصيل",
      byCat: "حسب الفئة", allJewelry: "كل المجوهرات",
      giftsTitle: "هدايا للحظات الكبيرة", giftsText: "قطعة مميزة سترافقها لسنوات، مغلفة بعلبة هدايا البوتيك.",
      loved: "المفضلة في البوتيك", railLabel: "قائمة القطع القابلة للتمرير", prev: "السابق", next: "التالي",
      worlds: "عالم {short}", worldsAside: "من القطع اليومية حتى ألماسة العمر: مجوهرات تحكي من أنتِ.",
      allGifts: "كل الهدايا", everyday: "يومي", engRings: "خواتم خطوبة", wedRings: "خواتم زفاف", gold21: "ذهب 21 قيراط", diamonds: "ألماس",
      bespokeKicker: "قطعة واحدة في العالم. <b>لكِ.</b>",
      bespokeText: "من فكرة أو رسم أو قطعة عائلية إلى إبداع لا نسخة له. لقاء تعارف، اختيار حجر مع شهادة، تصور قبل التصنيع، و3–4 أسابيع من العمل اليدوي في الورشة.",
      bespokeCta: "حجز موعد تصميم",
      cfgTitle: "خاتمك في ثلاث خطوات", cfgLead: "اختاروا المعدن وصف الأحجار وشكل الألماسة. هكذا سيخرج من الورشة.", cfgStep1: "المعدن", cfgStep2: "صف الأحجار", cfgStep3: "شكل الألماسة", cfgYellow: "ذهب أصفر", cfgWhite: "ذهب أبيض", cfgRose: "ذهب وردي", cfgPave: "مع أحجار جانبية", cfgPlain: "حلقة ملساء", cfgRound: "دائري", cfgOval: "بيضاوي", cfgPear: "كمثرى", cfgCta: "حجز موعد بخصوص هذا الخاتم", cfgAlt: "خاتم خطوبة: {m}، {s}، ألماسة {c}",
      collection: "المجموعة", all: "الكل", vat: "الأسعار تشمل ضريبة القيمة المضافة.",
      perk1: "لقاء خاص", perk1s: "استشارة شخصية في البوتيك", perk2: "شهادة لكل ألماسة", perk2s: "القطع، اللون، النقاء، الوزن",
      perk3: "تغليف هدايا", perk3s: "أنيق، لكل قطعة", perk4: "تعديل المقاس", perk4s: "تكبير وتصغير في الورشة", perk5: "تنظيف وتلميع", perk5s: "مجانًا، مدى الحياة",
      boutiqueKicker: "{street} · <b>يُفضَّل تحديد موعد مسبقًا</b>",
      boutiqueText: "تعالوا لتشاهدوا وتجرّبوا وتستشيروا. عندما تحجزون موعدًا مسبقًا، نجهّز لكم القطع التي ترغبون برؤيتها.",
      hoursCap: "ساعات العمل", navTo: "الاتجاهات إلى البوتيك", bookWa: "حجز موعد عبر واتساب", bookCall: "لحجز موعد · {phone}", reviews: "تقييمات Google", reviewsN: "+{n} تقييم على Google",
      ftrJoin: "يسعدنا رؤيتكم في البوتيك", ftrJoinText: "استشارة شخصية، قياس وتصميم، بموعد مسبق.", ftrWa: "حجز عبر واتساب", ftrCall: "اتصال · {phone}",
      ftrCollections: "المجموعات", ftrServices: "الخدمات", sizing: "تعديل المقاس", polish: "تنظيف وتلميع", giftwrap: "تغليف هدايا",
      legal: "© {year} {name} · موقع تجريبي · تصميم وتطوير Lumou · الصور: Pexels", a11yLink: "بيان إمكانية الوصول",
      fab: "اتصلوا بنا", close: "إغلاق", pdCategory: "الفئة", pdMetal: "المعدن", pdStones: "الأحجار", pdCert: "شهادة", pdCertVal: "مرفقة", pdAvail: "التوفر",
      pdNote: "يمكننا حجز القطعة لكم لتجربتها في البوتيك.", ctaWa: "للتفاصيل عبر واتساب", ctaCall: "للتفاصيل: {phone}", newTab: "(يفتح في نافذة جديدة)",
      waGeneral: "مرحبًا {name}، أود حجز موعد في البوتيك", waBespoke: "مرحبًا {name}، أود حجز موعد لتصميم خاص", waProduct: "مرحبًا، رأيت \"{p}\" ({price}) في الموقع وأود معرفة التفاصيل",
      sunThu: "الأحد–الخميس", fri: "الجمعة", sat: "السبت", closed: "مغلق",
      catK_rings: "خواتم", catK_necklaces: "سلاسل", catK_earrings: "أقراط", catK_bracelets: "أساور",
      a11yTitle: "بيان إمكانية الوصول", a11yUpdated: "آخر تحديث: {date}", back: "العودة إلى الموقع",
      a11yIntro: "تحرص {name} على تقديم خدمة متساوية لجميع الزبائن، وتعمل على إتاحة الموقع وفقًا لقانون المساواة في الحقوق للأشخاص ذوي الإعاقة (1998) وأنظمة إتاحة الخدمات (2013).",
      a11yLevelH: "مستوى الإتاحة", a11yLevel: "الموقع مطابق للمعيار الإسرائيلي SI 5568 (المبني على إرشادات WCAG 2.0) بمستوى AA، وتم فحصه أيضًا وفق WCAG 2.1 AA.",
      a11yDoneH: "ما تمت إتاحته",
      a11yDone: ["تنقل كامل بلوحة المفاتيح، مع إبراز واضح للتركيز ورابط \"انتقل إلى المحتوى\".", "دعم قارئات الشاشة: عناوين منظمة، وصف للصور وتسميات لكل الأزرار.", "تباين ألوان وفق المعيار، وعرض سليم عند التكبير حتى 200%.", "زر واحد يوقف كل الحركة في الموقع: الفيديو والرسوم المتحركة والإعلانات المتغيرة. ويحترم الموقع إعداد \"تقليل الحركة\" في جهازكم.", "الموقع متوفر بالعبرية والإنجليزية والروسية والعربية، حسب لغة المتصفح أو حسب الاختيار.", "ملاءمة كاملة للهواتف المحمولة."],
      a11yLimitsH: "قيود معروفة", a11yLimits: "فيديو الخلفية لا يتضمن كلامًا أو معلومات، لذلك لا توجد له ترجمة نصية. قد تظهر القطع الجديدة في الكتالوج بالعبرية فقط إلى حين ترجمتها.",
      a11yPlaceH: "إتاحة البوتيك", a11yPlace: "لمعرفة تفاصيل الوصول إلى البوتيك في {address} وإمكانية الدخول، تواصلوا معنا ويسعدنا المساعدة.",
      a11yContactH: "التواصل بشأن الإتاحة", a11yContactText: "واجهتم صعوبة؟ يسعدنا المساعدة والتصحيح. المسؤول عن الإتاحة: {contact}، هاتف: {phone}. نرد على الطلبات خلال 5 أيام عمل.", a11yContactNoPhone: "واجهتم صعوبة؟ يسعدنا المساعدة والتصحيح. المسؤول عن الإتاحة: {contact}، في البوتيك أو عبر الموقع. نرد على الطلبات خلال 5 أيام عمل.",
    },
  };

  const B = window.BRAND, LANGS = B.langs;
  const lang = document.documentElement.lang; // set by the inline script in <head>
  const LRI = "⁦", PDI = "⁩"; // keep phone numbers left-to-right inside RTL text

  function vars(extra) {
    const bt = B.text[lang] || B.text.he;
    return Object.assign({ name: bt.name, short: bt.short, address: bt.address, street: bt.street, city: bt.city,
      phone: LRI + B.phone + PDI, year: new Date().getFullYear(), contact: bt.a11yContact }, extra);
  }
  function t(key, extra) {
    const v = (B.text[lang] || {})[key] ?? STR[lang]?.[key] ?? STR.he[key] ?? key;
    if (Array.isArray(v)) return v;
    const all = vars(extra);
    return String(v).replace(/\{(\w+)\}/g, (m, k) => (k in all ? all[k] : m));
  }
  // data-t="key" → textContent, data-th="key" → innerHTML (trusted strings only), data-ta="attr:key;attr:key"
  function apply(root = document) {
    root.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
    root.querySelectorAll("[data-th]").forEach((el) => (el.innerHTML = t(el.dataset.th)));
    root.querySelectorAll("[data-ta]").forEach((el) => el.dataset.ta.split(";").forEach((p) => {
      const [a, k] = p.split(":"); el.setAttribute(a, t(k));
    }));
  }
  function set(l) {
    if (!LANGS.includes(l)) return;
    localStorage.setItem("siteLang", l);
    const u = new URL(location.href); u.searchParams.set("lang", l); location.replace(u);
  }
  const NATIVE = { he: "עברית", en: "English", ru: "Русский", ar: "العربية" };
  window.I18N = { lang, t, apply, set, langs: LANGS, native: NATIVE, rtl: lang === "he" || lang === "ar" };
})();
