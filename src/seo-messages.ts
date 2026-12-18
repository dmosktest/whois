import type { Locale } from "./site-config";

export type SeoFaq = { q: string; a: string };

export type SeoCopy = {
  title: string;
  description: string;
  heading: string;
  leadHtml: string;
  benefitsTitle: string;
  benefits: string[];
  howTitle: string;
  howSteps: string[];
  strongTitle: string;
  strongLead: string;
  strongTips: string[];
  usesTitle: string;
  uses: string[];
  faqTitle: string;
  faq: SeoFaq[];
  appName: string;
  tipsLabel: string;
};

export const SEO_COPY: Record<Locale, SeoCopy> = {
  ar: {
    "title": "whois — استعلام WHOIS / RDAP عبر الإنترنت للنطاقات وعناوين IP",
    "description": "استعلام WHOIS وRDAP عبر الإنترنت: المسجّل وتواريخ الإنشاء والانتهاء والحالات وخوادم الأسماء والشبكة لنطاق أو IP. ملخص مع الاستجابة الخام للسجل. روابط نتيجة قابلة للمشاركة وتنزيل JSON وواجهة API عامة.",
    "heading": "WHOIS / RDAP عبر الإنترنت",
    "leadHtml": "أدخل نطاقًا أو عنوان IP — واحصل على المسجّل والتواريخ والحالات وخوادم الأسماء والشبكة من السجل.",
    "benefitsTitle": "لماذا whois",
    "benefits": [
      "حقل واحد للنطاق أو عنوان IP — يُكتشف النوع تلقائيًا",
      "RDAP أولًا، ثم الرجوع إلى whois (المنفذ 43) عند تعذّره",
      "ملخص واضح: المسجّل أو الشبكة والتواريخ والحالات وخوادم الأسماء والمؤسسة",
      "JSON الخام لـ RDAP أو نص whois بنقرة واحدة مع زر نسخ. شارك رابط النتيجة أو نزّل JSON أو استدعِ الواجهة العامة."
    ],
    "howTitle": "طريقة الاستخدام",
    "howSteps": [
      "اكتب نطاقًا أو رابطًا أو عنوان IP (يُقبل CIDR أيضًا).",
      "اضغط «تحقّق» أو Enter.",
      "اقرأ بطاقة الملخص والشارات: بيانات مخفية أو رجوع إلى whois أو بيانات جزئية.",
      "افتح «الاستجابة الخام» لنسخ مخرجات السجل الأصلية، أو اتبع «عرض DNS» للسجلات. ثم انسخ رابط النتيجة أو نزّل JSON."
    ],
    "strongTitle": "نصائح عملية",
    "strongLead": "يعرض whois بيانات التسجيل وليس سجلات DNS.",
    "strongTips": [
      "الحقول المخفية أمر طبيعي: تخفي السجلات البيانات الشخصية والخدمة لا تحاول استرجاعها.",
      "يُختزل النطاق الفرعي إلى النطاق القابل للتسجيل؛ وفي أسماء مثل user.github.io يكون الهدف github.io.",
      "لا يتم الاستعلام عن عناوين IP الخاصة والمحجوزة."
    ],
    "usesTitle": "حالات الاستخدام",
    "uses": [
      "فحص المسجّل وتاريخ الانتهاء قبل التجديد أو النقل",
      "معرفة خوادم الأسماء التي فُوّض إليها النطاق",
      "معرفة مالك الشبكة ونطاقها لعنوان IP"
    ],
    "faqTitle": "الأسئلة الشائعة",
    "faq": [
      {
        "q": "ما الفرق بين RDAP وWHOIS؟",
        "a": "RDAP بروتوكول JSON حديث عبر HTTPS؛ WHOIS بروتوكول نصي أقدم على المنفذ 43. نجرب RDAP أولاً ونلجأ إلى WHOIS عند الحاجة فقط. إذا جاءت البيانات من WHOIS تظهر في الملخص شارة «الرجوع إلى whois»."
      },
      {
        "q": "لماذا تُخفى بعض الحقول؟",
        "a": "تخفي السجلات البيانات الشخصية (الخصوصية وGDPR). شارة «مخفي» توضّح ذلك ولا نُكمِل الحقول من مصادر أخرى."
      },
      {
        "q": "هل هذا مثل استعلام DNS؟",
        "a": "لا. WHOIS وRDAP يصفان التسجيل والتفويض. لسجلات A وMX وTXT استخدم رابط «عرض DNS» إلى nslook."
      },
      {
        "q": "كيف تُعرض التواريخ؟",
        "a": "بأرقام فقط: اليوم والشهر والسنة والوقت، في المنطقة الزمنية للمتصفح. إذا كان الانتهاء خلال ≤ 30 يوماً أو قد مضى، تُبرز بطاقة التواريخ بالأحمر."
      },
      {
        "q": "كيف يُعرض المسجّل وخوادم الأسماء؟",
        "a": "اسم المسجّل يبقى نصاً؛ وللمسجّل المعروف يظهر رابط الموقع تحت الاسم. خوادم الأسماء في بطاقة واحدة: كل اسم مضيف في خلية خاصة، النقر ينسخه، ولموفّر DNS المعروف يظهر رابط بوابة التفويض أسفل البطاقة. المجهولون بلا رابط."
      },
      {
        "q": "هل توجد واجهة API عامة؟",
        "a": "نعم. GET /api/v1/lookup?q=example.com أو POST {\"query\":\"example.com\"}. الحد: طلب كل ثانيتين و30 في الساعة. بعد نجاح الاستعلام يصبح عنوان الصفحة /{lang}/{query}. مهلة الاستعلام: 5 ثوانٍ."
      }
    ],
    "appName": "whois",
    "tipsLabel": "تنبيهات"
  },
  bn: {
    "title": "whois — ডোমেইন ও IP-এর জন্য অনলাইন WHOIS / RDAP",
    "description": "অনলাইন WHOIS ও RDAP: ডোমেইন বা IP-এর রেজিস্ট্রার, তৈরি ও মেয়াদের তারিখ, স্ট্যাটাস, নেমসার্ভার ও নেটওয়ার্ক। সারাংশসহ রেজিস্ট্রির র’ উত্তর। শেয়ারযোগ্য ফলাফল লিংক, JSON ডাউনলোড ও পাবলিক API।",
    "heading": "অনলাইন WHOIS / RDAP",
    "leadHtml": "ডোমেইন বা IP লিখুন — রেজিস্ট্রি থেকে রেজিস্ট্রার, তারিখ, স্ট্যাটাস, নেমসার্ভার ও নেটওয়ার্ক জানুন।",
    "benefitsTitle": "কেন whois",
    "benefits": [
      "ডোমেইন বা IP-র জন্য একটিই ঘর — ধরন নিজে থেকেই শনাক্ত হয়",
      "আগে RDAP, না পেলে whois (পোর্ট ৪৩) ফলব্যাক",
      "স্পষ্ট সারাংশ: রেজিস্ট্রার বা নেটওয়ার্ক, তারিখ, স্ট্যাটাস, নেমসার্ভার, প্রতিষ্ঠান",
      "র’ RDAP JSON বা whois টেক্সট এক ক্লিকে, কপি বোতামসহ. ফলাফলের লিংক শেয়ার করুন, JSON ডাউনলোড করুন, বা পাবলিক API ডাকুন।"
    ],
    "howTitle": "কীভাবে ব্যবহার করবেন",
    "howSteps": [
      "ডোমেইন, URL বা IP ঠিকানা লিখুন (CIDR-ও চলবে)।",
      "«যাচাই করুন» চাপুন বা Enter দিন।",
      "সারাংশ কার্ড ও ব্যাজ দেখুন: লুকানো তথ্য, whois ফলব্যাক, আংশিক তথ্য।",
      "রেজিস্ট্রির মূল আউটপুট কপি করতে «র’ উত্তর» খুলুন, বা রেকর্ডের জন্য «DNS দেখুন» লিংকে যান। তারপর ফলাফলের লিংক কপি করুন বা JSON ডাউনলোড করুন।"
    ],
    "strongTitle": "বাস্তব পরামর্শ",
    "strongLead": "whois নিবন্ধনের তথ্য দেখায়, DNS রেকর্ড নয়।",
    "strongTips": [
      "লুকানো ক্ষেত্র স্বাভাবিক: রেজিস্ট্রি ব্যক্তিগত তথ্য লুকায় এবং সেবা তা ফিরিয়ে আনার চেষ্টা করে না।",
      "সাবডোমেইনকে নিবন্ধনযোগ্য ডোমেইনে নামানো হয়; user.github.io-র মতো নামে লক্ষ্য হয় github.io।",
      "ব্যক্তিগত ও সংরক্ষিত IP ঠিকানা অনুসন্ধান করা হয় না।"
    ],
    "usesTitle": "সাধারণ ব্যবহার",
    "uses": [
      "নবায়ন বা স্থানান্তরের আগে রেজিস্ট্রার ও মেয়াদ যাচাই",
      "ডোমেইন কোন নেমসার্ভারে ডেলিগেট করা তা দেখা",
      "IP ঠিকানার নেটওয়ার্ক মালিক ও পরিসর খুঁজে বের করা"
    ],
    "faqTitle": "প্রশ্নোত্তর",
    "faq": [
      {
        "q": "RDAP ও WHOIS-এর পার্থক্য কী?",
        "a": "RDAP আধুনিক JSON প্রোটোকল (HTTPS); WHOIS পোর্ট 43-এর পুরোনো টেক্সট প্রোটোকল। আগে RDAP চেষ্টা হয়, প্রয়োজনে WHOIS। ডেটা WHOIS থেকে এলে সারাংশে «whois ফলব্যাক» ব্যাজ দেখায়।"
      },
      {
        "q": "কিছু ক্ষেত্র কেন লুকানো?",
        "a": "রেজিস্ট্রি ব্যক্তিগত তথ্য লুকায় (গোপনীয়তা, GDPR)। «লুকানো» ব্যাজ দেখায়; অন্য উৎস থেকে ভরা হয় না।"
      },
      {
        "q": "এটা কি DNS লুকআপের মতো?",
        "a": "না। WHOIS/RDAP নিবন্ধন ও ডেলিগেশন বলে। A/MX/TXT-এর জন্য nslook-এ «DNS দেখুন» ব্যবহার করুন।"
      },
      {
        "q": "তারিখ কীভাবে দেখানো হয়?",
        "a": "শুধু সংখ্যায়: দিন, মাস, বছর ও সময়, ব্রাউজারের সময় অঞ্চলে। মেয়াদ ≤ ৩০ দিন বা শেষ হলে তারিখ কার্ড লাল হয়।"
      },
      {
        "q": "রেজিস্ট্রার ও নেমসার্ভার কীভাবে দেখানো হয়?",
        "a": "রেজিস্ট্রারের নাম সাধারণ লেখা থাকে; পরিচিত রেজিস্ট্রারের সাইটের লিঙ্ক নামের নিচে। নেমসার্ভার এক কার্ডে: প্রতিটি হোস্টনেম আলাদা ঘরে, ক্লিক কপি করে, পরিচিত DNS প্রদানকারীর ডেলিগেশন পোর্টালের লিঙ্ক কার্ডের নিচে। অজানাদের লিঙ্ক নেই।"
      },
      {
        "q": "পাবলিক API আছে?",
        "a": "হ্যাঁ। GET /api/v1/lookup?q=example.com অথবা POST {\"query\":\"example.com\"}। সীমা: ২ সেকেন্ডে ১টি ও ঘণ্টায় ৩০টি। সফল lookup-এর পর পাতার ঠিকানা হয় /{lang}/{query}। lookup টাইমআউট: ৫ সেকেন্ড।"
      }
    ],
    "appName": "whois",
    "tipsLabel": "মনে রাখুন"
  },
  bg: {
    "title": "whois — онлайн WHOIS / RDAP за домейни и IP",
    "description": "Онлайн WHOIS и RDAP: регистратор, дати на създаване и изтичане, статуси, NS и мрежа за домейн или IP. Обобщение и суров отговор на регистъра. Споделяеми връзки към резултата, изтегляне на JSON и публичен API.",
    "heading": "WHOIS / RDAP онлайн",
    "leadHtml": "Въведете домейн или IP — получете регистратор, дати, статуси, NS и мрежа от регистъра.",
    "benefitsTitle": "Защо whois",
    "benefits": [
      "Едно поле за домейн или IP адрес — типът се разпознава автоматично",
      "Първо RDAP, а при недостъпност — резервен whois (порт 43)",
      "Ясно обобщение: регистратор или мрежа, дати, статуси, NS, организация",
      "Суров RDAP JSON или whois текст с един клик и бутон за копиране. Споделете връзката към резултата, изтеглете JSON или извикайте публичния API."
    ],
    "howTitle": "Как се използва",
    "howSteps": [
      "Въведете домейн, URL или IP адрес (приема се и CIDR).",
      "Натиснете «Провери» или Enter.",
      "Прегледайте картата с обобщение и значките: скрити данни, резервен whois, непълни данни.",
      "Отворете «Суров отговор», за да копирате оригиналния изход на регистъра, или последвайте «виж DNS» за записите. После копирайте връзката към резултата или изтеглете JSON."
    ],
    "strongTitle": "Практични съвети",
    "strongLead": "whois показва регистрационни данни, а не DNS записи.",
    "strongTips": [
      "Скритите полета са нормални: регистрите пазят личните данни, а услугата не се опитва да ги възстановява.",
      "Поддомейнът се свежда до регистрируемия домейн; за имена като user.github.io целта е github.io.",
      "Частни и резервирани IP адреси не се проверяват."
    ],
    "usesTitle": "Типични случаи",
    "uses": [
      "Проверка на регистратора и датата на изтичане преди подновяване или трансфер",
      "Преглед към кои сървъри за имена е делегиран домейнът",
      "Намиране на собственика и диапазона на мрежата за IP адрес"
    ],
    "faqTitle": "ЧЗВ",
    "faq": [
      {
        "q": "С какво RDAP се различава от WHOIS?",
        "a": "RDAP е съвременен JSON протокол през HTTPS; WHOIS е текстов протокол на порт 43. Първо пробваме RDAP и преминаваме към WHOIS само при нужда. Ако данните са от WHOIS, в обобщението се показва значката „Резервен whois“."
      },
      {
        "q": "Защо някои полета са скрити?",
        "a": "Регистрите заличават лични данни (поверителност, GDPR). Значката „Скрито“ го отбелязва; не попълваме от други източници."
      },
      {
        "q": "Това същото ли е като DNS lookup?",
        "a": "Не. WHOIS и RDAP описват регистрация и делегиране. За A, MX, TXT използвайте „виж DNS“ към nslook."
      },
      {
        "q": "Как се показват датите?",
        "a": "Само с цифри: ден, месец, година и час, в часовата зона на браузъра. Ако изтичането е ≤ 30 дни или е минало, картата с дати е в червено."
      },
      {
        "q": "Как се показват регистраторът и сървърите за имена?",
        "a": "Името на регистратора остава текст; за известен регистратор връзката към сайта е под името. Сървърите за имена са в един блок: всеки hostname е в своя клетка, кликване го копира, а за известен DNS доставчик връзката към портала за делегиране е в дъното на блока. Неизвестните са без връзка."
      },
      {
        "q": "Има ли публичен API?",
        "a": "Да. GET /api/v1/lookup?q=example.com или POST {\"query\":\"example.com\"}. Лимит: 1 заявка / 2 с и 30 / час. След успешна проверка адресът става /{lang}/{query}. Таймаут на lookup: 5 секунди."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Имайте предвид"
  },
  zh: {
    "title": "whois — 域名与 IP 的在线 WHOIS / RDAP 查询",
    "description": "在线 WHOIS 与 RDAP：注册商、按数字与浏览器时区显示的注册/更新日期、域名服务器、状态与网络。重点卡片、知名服务商链接，以及原始注册局响应。 可分享结果链接、下载 JSON，以及公开 API。",
    "heading": "在线 WHOIS / RDAP",
    "leadHtml": "输入域名或 IP — 从注册局获取注册商、日期、状态、域名服务器和网络信息。",
    "benefitsTitle": "为什么选择 whois",
    "benefits": [
      "一个输入框即可查询域名或 IP — 自动识别类型",
      "优先使用 RDAP，不可用时回退到 whois（43 端口）",
      "清晰摘要：注册商、注册/更新/到期日期、域名服务器——知名服务商带链接",
      "原始 RDAP JSON 或 whois 文本一键查看，可复制. 可分享结果链接、下载 JSON，或调用公开 API。"
    ],
    "howTitle": "使用方法",
    "howSteps": [
      "输入域名、URL 或 IP 地址（也支持 CIDR）。",
      "点击「查询」或按 Enter。",
      "查看三张重点卡片（注册商、日期、域名服务器）、徽章及其余摘要字段。",
      "打开「原始响应」可复制注册局原始输出，或通过「查看 DNS」链接查看记录。 然后复制结果链接或下载 JSON。"
    ],
    "strongTitle": "实用提示",
    "strongLead": "whois 显示的是注册数据，而不是 DNS 记录。",
    "strongTips": [
      "字段被隐藏是正常的：注册局会遮盖个人数据，本服务不会尝试还原。",
      "子域会归约为可注册域名；例如 user.github.io 的查询目标是 github.io。IDN 会转为 punycode。",
      "不查询私有与保留 IP。服务器不保存查询——仅有短暂内存缓存。最近查询留在本浏览器中。"
    ],
    "usesTitle": "典型用途",
    "uses": [
      "续费或转移前检查注册商和到期日期",
      "查看域名委派到哪些域名服务器",
      "查找 IP 地址所属网络的持有者和地址范围"
    ],
    "faqTitle": "常见问题",
    "faq": [
      {
        "q": "RDAP 和 WHOIS 有什么区别？",
        "a": "RDAP 是基于 HTTPS 的现代 JSON 协议；WHOIS 是 43 端口上的旧式文本协议。本服务优先 RDAP，仅在必要时回退到 WHOIS。若数据来自 WHOIS，摘要会显示「whois 回退」徽章。"
      },
      {
        "q": "为什么部分字段被隐藏？",
        "a": "注册局会按隐私/GDPR 遮盖个人数据。「已隐藏」徽章会标明这一点，不会从其他来源补全。"
      },
      {
        "q": "这和 DNS 查询是一回事吗？",
        "a": "不是。WHOIS/RDAP 描述注册与委派。A、MX、TXT 等请用「查看 DNS」跳到 nslook。"
      },
      {
        "q": "日期如何显示？",
        "a": "仅用数字显示日、月、年和时间，并按浏览器时区。若到期日在 30 天内或已过期，日期卡片会标红并提示。"
      },
      {
        "q": "注册商和域名服务器如何显示？",
        "a": "注册商名称保持纯文本；已知注册商会在名称下方显示官网链接。域名服务器在同一张卡片中：每个主机名单独一格，点击复制；已知 DNS 服务商会在卡片底部显示委派门户链接。未知项不带链接。"
      },
      {
        "q": "有公开 API 吗？",
        "a": "有。GET /api/v1/lookup?q=example.com 或 POST {\"query\":\"example.com\"}。限额：每 2 秒 1 次、每小时 30 次。查询成功后页面地址变为 /{lang}/{query}。 查询超时：5 秒。"
      }
    ],
    "appName": "whois",
    "tipsLabel": "请注意"
  },
  hr: {
    "title": "whois — WHOIS / RDAP na mreži za domene i IP",
    "description": "WHOIS i RDAP na mreži: registrar, datumi stvaranja i isteka, statusi, poslužitelji imena i mreža za domenu ili IP. Sažetak i sirovi odgovor registra. Dijeljive poveznice rezultata, preuzimanje JSON-a i javni API.",
    "heading": "WHOIS / RDAP na mreži",
    "leadHtml": "Unesite domenu ili IP — dobijte registrara, datume, statuse, poslužitelje imena i mrežu iz registra.",
    "benefitsTitle": "Zašto whois",
    "benefits": [
      "Jedno polje za domenu ili IP adresu — vrsta se prepoznaje automatski",
      "Prvo RDAP, a ako nije dostupan — rezervni whois (port 43)",
      "Jasan sažetak: registrar ili mreža, datumi, statusi, poslužitelji imena, organizacija",
      "Sirovi RDAP JSON ili whois tekst jednim klikom, uz gumb za kopiranje. Podijelite URL rezultata, preuzmite JSON ili pozovite javni API."
    ],
    "howTitle": "Kako koristiti",
    "howSteps": [
      "Upišite domenu, URL ili IP adresu (CIDR je također prihvaćen).",
      "Pritisnite «Provjeri» ili Enter.",
      "Pročitajte karticu sažetka i oznake: skriveni podaci, whois rezerva, djelomični podaci.",
      "Otvorite «Sirovi odgovor» za kopiranje izvornog ispisa registra ili slijedite «pogledaj DNS» za zapise. Zatim kopirajte poveznicu rezultata ili preuzmite JSON."
    ],
    "strongTitle": "Praktični savjeti",
    "strongLead": "whois prikazuje podatke o registraciji, a ne DNS zapise.",
    "strongTips": [
      "Skrivena polja su uobičajena: registri skrivaju osobne podatke, a usluga ih ne pokušava rekonstruirati.",
      "Poddomena se svodi na registrabilnu domenu; za nazive poput user.github.io cilj je github.io.",
      "Privatne i rezervirane IP adrese se ne provjeravaju."
    ],
    "usesTitle": "Tipične primjene",
    "uses": [
      "Provjera registrara i datuma isteka prije obnove ili prijenosa",
      "Pregled na koje je poslužitelje imena domena delegirana",
      "Pronalazak vlasnika i raspona mreže za IP adresu"
    ],
    "faqTitle": "Česta pitanja",
    "faq": [
      {
        "q": "Po čemu se RDAP razlikuje od WHOIS-a?",
        "a": "RDAP je moderni JSON protokol preko HTTPS-a; WHOIS stariji tekstualni na portu 43. Prvo se pokušava RDAP, WHOIS samo po potrebi. Ako podaci dolaze iz WHOIS-a, u sažetku se prikazuje značka «Whois rezerva»."
      },
      {
        "q": "Zašto su neka polja skrivena?",
        "a": "Registri skrivaju osobne podatke (privatnost, GDPR). Značka «Skriveno» to označava; ništa se ne nadopunjuje iz drugih izvora."
      },
      {
        "q": "Je li ovo isto što i DNS lookup?",
        "a": "Ne. WHOIS i RDAP opisuju registraciju i delegaciju. Za A, MX, TXT koristite «pogledaj DNS» prema nslook."
      },
      {
        "q": "Kako se prikazuju datumi?",
        "a": "Samo brojkama: dan, mjesec, godina i vrijeme, u vremenskoj zoni preglednika. Ako istekne za ≤ 30 dana ili je već istekao, kartica datuma je crvena."
      },
      {
        "q": "Kako se prikazuju registrar i poslužitelji imena?",
        "a": "Ime registrara ostaje tekst; za poznatog registrara poveznica na stranicu stoji ispod imena. Poslužitelji imena su u jednom bloku: svaki hostname ima svoju ćeliju, klik ga kopira, a za poznatog DNS pružatelja poveznica na portal delegacije stoji na dnu bloka. Nepoznati su bez poveznice."
      },
      {
        "q": "Postoji li javni API?",
        "a": "Da. GET /api/v1/lookup?q=example.com ili POST {\"query\":\"example.com\"}. Limit: 1 zahtjev / 2 s i 30 / sat. Nakon uspješnog upita URL postaje /{lang}/{query}. Timeout lookupa: 5 sekundi."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Imajte na umu"
  },
  cs: {
    "title": "whois — online WHOIS / RDAP pro domény a IP",
    "description": "Online WHOIS a RDAP: registrátor, data vytvoření a expirace, stavy, jmenné servery a síť pro doménu nebo IP. Souhrn a surová odpověď registru. Sdílitelné odkazy na výsledek, stažení JSON a veřejné API.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Zadejte doménu nebo IP — získejte registrátora, data, stavy, jmenné servery a síť z registru.",
    "benefitsTitle": "Proč whois",
    "benefits": [
      "Jedno pole pro doménu nebo IP adresu — typ se pozná automaticky",
      "Nejdřív RDAP, při nedostupnosti záložní whois (port 43)",
      "Přehledný souhrn: registrátor nebo síť, data, stavy, jmenné servery, organizace",
      "Surový RDAP JSON nebo text whois jedním kliknutím, s tlačítkem kopírovat. Sdílejte URL výsledku, stáhněte JSON nebo zavolejte veřejné API."
    ],
    "howTitle": "Jak používat",
    "howSteps": [
      "Zadejte doménu, URL nebo IP adresu (CIDR je také v pořádku).",
      "Stiskněte «Zkontrolovat» nebo Enter.",
      "Přečtěte si kartu souhrnu a štítky: skrytá data, záloha whois, částečná data.",
      "Otevřete «Surová odpověď» pro zkopírování původního výstupu registru, nebo přejděte přes «zobrazit DNS» k záznamům. Poté zkopírujte odkaz na výsledek nebo stáhněte JSON."
    ],
    "strongTitle": "Praktické tipy",
    "strongLead": "whois ukazuje registrační údaje, ne DNS záznamy.",
    "strongTips": [
      "Skrytá pole jsou běžná: registry chrání osobní údaje a služba je nezkouší obnovit.",
      "Subdoména se zkrátí na registrovatelnou doménu; u jmen jako user.github.io je cílem github.io.",
      "Soukromé a rezervované IP adresy se nezjišťují."
    ],
    "usesTitle": "Typické použití",
    "uses": [
      "Kontrola registrátora a data expirace před prodloužením nebo transferem",
      "Zjištění, na které jmenné servery je doména delegována",
      "Nalezení vlastníka a rozsahu sítě pro IP adresu"
    ],
    "faqTitle": "Časté dotazy",
    "faq": [
      {
        "q": "Čím se RDAP liší od WHOIS?",
        "a": "RDAP je moderní JSON protokol přes HTTPS; WHOIS starší textový na portu 43. Nejdřív zkoušíme RDAP, WHOIS jen když je potřeba. Pokud data pocházejí z WHOIS, ve shrnutí se zobrazí odznak «Záloha whois»."
      },
      {
        "q": "Proč jsou některá pole skrytá?",
        "a": "Registry skrývají osobní údaje (soukromí, GDPR). Odznak «Skryto» to značí; z jiných zdrojů nic nedoplňujeme."
      },
      {
        "q": "Je to totéž co DNS lookup?",
        "a": "Ne. WHOIS a RDAP popisují registraci a delegaci. Pro A, MX, TXT použijte «zobrazit DNS» na nslook."
      },
      {
        "q": "Jak se zobrazují data?",
        "a": "Jen číslicemi: den, měsíc, rok a čas, v časovém pásmu prohlížeče. Pokud vypršení nastane do ≤ 30 dnů nebo už uplynulo, karta dat je červená."
      },
      {
        "q": "Jak se zobrazují registrátor a servery jmen?",
        "a": "Jméno registrátora zůstává textem; u známého registrátora je odkaz na web pod jménem. Servery jmen jsou v jednom bloku: každý hostname má vlastní buňku, klik ho zkopíruje a u známého DNS poskytovatele je odkaz na delegační portál dole v bloku. Neznámí jsou bez odkazu."
      },
      {
        "q": "Je k dispozici veřejné API?",
        "a": "Ano. GET /api/v1/lookup?q=example.com nebo POST {\"query\":\"example.com\"}. Limit: 1 požadavek / 2 s a 30 / hodinu. Po úspěšném lookupu je URL /{lang}/{query}. Timeout lookupu: 5 sekund."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Mějte na paměti"
  },
  nl: {
    "title": "whois — online WHOIS / RDAP voor domeinen en IP's",
    "description": "Online WHOIS en RDAP: registrar, aanmaak- en vervaldatum, statussen, nameservers en netwerk voor een domein of IP. Samenvatting plus het ruwe antwoord van het register. Deelbare resultaatlinks, JSON-download en een openbare API.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Voer een domein of IP in — krijg registrar, data, statussen, nameservers en netwerk uit het register.",
    "benefitsTitle": "Waarom whois",
    "benefits": [
      "Eén veld voor een domein of IP-adres — het type wordt automatisch herkend",
      "Eerst RDAP, met whois (poort 43) als terugval wanneer RDAP niet beschikbaar is",
      "Duidelijke samenvatting: registrar of netwerk, data, statussen, nameservers, organisatie",
      "Ruwe RDAP-JSON of whois-tekst met één klik, met kopieerknop. Deel de resultaat-URL, download JSON of roep de openbare API aan."
    ],
    "howTitle": "Zo gebruik je het",
    "howSteps": [
      "Typ een domein, URL of IP-adres (CIDR kan ook).",
      "Klik op «Controleren» of druk op Enter.",
      "Lees de samenvattingskaart en de badges: afgeschermde gegevens, whois-terugval, gedeeltelijke gegevens.",
      "Open «Ruw antwoord» om de originele registeruitvoer te kopiëren, of volg «DNS bekijken» voor records. Kopieer daarna de resultaatlink of download JSON."
    ],
    "strongTitle": "Praktische tips",
    "strongLead": "whois toont registratiegegevens, geen DNS-records.",
    "strongTips": [
      "Afgeschermde velden zijn normaal: registers verbergen persoonsgegevens en de dienst probeert ze niet te herstellen.",
      "Een subdomein wordt teruggebracht tot het registreerbare domein; bij namen als user.github.io is het doel github.io.",
      "Privé- en gereserveerde IP-adressen worden niet opgezocht."
    ],
    "usesTitle": "Typisch gebruik",
    "uses": [
      "Registrar en vervaldatum controleren vóór verlenging of transfer",
      "Zien naar welke nameservers een domein is gedelegeerd",
      "De netwerkeigenaar en het bereik van een IP-adres vinden"
    ],
    "faqTitle": "Veelgestelde vragen",
    "faq": [
      {
        "q": "Wat is het verschil tussen RDAP en WHOIS?",
        "a": "RDAP is het moderne JSON-protocol via HTTPS; WHOIS het oudere tekstprotocol op poort 43. Eerst RDAP, WHOIS alleen indien nodig. Komen de gegevens uit WHOIS, dan toont het overzicht de badge «Whois-terugval»."
      },
      {
        "q": "Waarom zijn sommige velden verborgen?",
        "a": "Registers redigeren persoonsgegevens (privacy, GDPR). De badge «Verborgen» markeert dat; we vullen niets aan uit andere bronnen."
      },
      {
        "q": "Is dit hetzelfde als een DNS-lookup?",
        "a": "Nee. WHOIS en RDAP beschrijven registratie en delegatie. Voor A, MX, TXT gebruikt u «DNS bekijken» naar nslook."
      },
      {
        "q": "Hoe worden datums getoond?",
        "a": "Alleen cijfers: dag, maand, jaar en tijd, in de tijdzone van de browser. Bij verloop binnen ≤ 30 dagen of al verstreken wordt de datumkaart rood."
      },
      {
        "q": "Hoe worden registrar en nameservers getoond?",
        "a": "De registrarnaam blijft tekst; bij een bekende registrar staat de sitelink onder de naam. Nameservers staan in één kaart: elke hostname zit in een eigen cel, een klik kopieert hem, en bij een bekende DNS-provider staat de link naar het delegatieportaal onderaan de kaart. Onbekenden blijven zonder link."
      },
      {
        "q": "Is er een openbare API?",
        "a": "Ja. GET /api/v1/lookup?q=example.com of POST {\"query\":\"example.com\"}. Limiet: 1 verzoek / 2 s en 30 / uur. Na een geslaagde lookup wordt de URL /{lang}/{query}. Lookup-time-out: 5 seconden."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Goed om te weten"
  },
  en: {
    "title": "whois — online WHOIS / RDAP lookup for domains and IPs",
    "description": "Online WHOIS and RDAP: registrar, numeric registration and update dates in the browser time zone, nameservers, statuses and network. Highlight cards, links to known providers, plus the raw registry response. Shareable result links, JSON download and a public API.",
    "heading": "Online WHOIS / RDAP",
    "leadHtml": "Enter a domain or IP — get the registrar, dates, statuses, nameservers and network from the registry.",
    "benefitsTitle": "Why whois",
    "benefits": [
      "One field for a domain or an IP address — the type is detected automatically",
      "RDAP first, with a whois (port 43) fallback when RDAP is unavailable",
      "A clear summary: registrar, registration/update/expiry dates, nameservers — with links for well-known providers",
      "Raw RDAP JSON or whois text is one click away, with a copy button. Share the result URL, download JSON, or call the public API."
    ],
    "howTitle": "How to use",
    "howSteps": [
      "Type a domain, a URL or an IP address (CIDR is accepted too).",
      "Press Check or Enter.",
      "Read the three highlight cards (registrar, dates, nameservers), badges and the rest of the summary.",
      "Open «Raw response» to copy the original registry output, or follow «view DNS» for records. Then copy the result link or download JSON."
    ],
    "strongTitle": "Practical tips",
    "strongLead": "whois shows registration data, not DNS records.",
    "strongTips": [
      "Redacted fields are normal: registries hide personal data and the service does not try to recover it.",
      "A subdomain is reduced to the registrable domain; for names like user.github.io the lookup target is github.io. IDN names are converted to punycode.",
      "Private and reserved IP addresses are not looked up. The server does not store queries — only a short in-memory cache. Recent lookups stay in this browser."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Checking the registrar and expiry date before a renewal or transfer",
      "Seeing which nameservers a domain is delegated to",
      "Finding the network owner and range for an IP address"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is the difference between RDAP and WHOIS?",
        "a": "RDAP is the modern JSON protocol over HTTPS; WHOIS is the older text protocol on port 43. This service tries RDAP first and falls back to WHOIS only when needed (for example when there is no RDAP bootstrap entry or the RDAP server fails). If WHOIS is used, the summary shows the «Whois fallback» badge."
      },
      {
        "q": "Why are some fields hidden?",
        "a": "Registries redact personal data (privacy, GDPR). The «Redacted» badge marks it, and nothing is filled in from other sources."
      },
      {
        "q": "Is this the same as a DNS lookup?",
        "a": "No. WHOIS and RDAP describe registration and delegation. For A, MX, TXT and other records use the «view DNS» link to nslook."
      },
      {
        "q": "How are dates shown?",
        "a": "Numeric date and time only (day, month, year), in your browser time zone. If expiry is within 30 days or already past, the dates card is highlighted in red with a warning."
      },
      {
        "q": "How are the registrar and nameservers shown?",
        "a": "The registrar name stays plain text; for a well-known registrar a site link is shown below the name. Nameservers share one card: each hostname is its own cell, a click copies it, and for a known DNS provider the delegation portal link sits at the bottom of the card. Unknown providers stay without a link."
      },
      {
        "q": "Is there a public API?",
        "a": "Yes. GET /api/v1/lookup?q=example.com or POST {\"query\":\"example.com\"}. Limits: 1 request / 2 s and 30 / hour. After a successful lookup the page URL becomes /{lang}/{query}. Lookup timeout: 5 seconds."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Keep in mind"
  },
  et: {
    "title": "whois — WHOIS / RDAP veebis domeenidele ja IP-dele",
    "description": "WHOIS ja RDAP veebis: registripidaja, loomise ja aegumise kuupäevad, olekud, nimeserverid ja võrk domeeni või IP kohta. Kokkuvõte ja registri toorvastus. Jagatavad tulemuse lingid, JSON-i allalaadimine ja avalik API.",
    "heading": "WHOIS / RDAP veebis",
    "leadHtml": "Sisestage domeen või IP — saate registripidaja, kuupäevad, olekud, nimeserverid ja võrgu registrist.",
    "benefitsTitle": "Miks whois",
    "benefits": [
      "Üks väli domeenile või IP-aadressile — tüüp tuvastatakse automaatselt",
      "Kõigepealt RDAP, selle puudumisel varuvariandina whois (port 43)",
      "Selge kokkuvõte: registripidaja või võrk, kuupäevad, olekud, nimeserverid, organisatsioon",
      "Toor-RDAP JSON või whoisi tekst ühe klõpsuga, koos kopeerimisnupuga. Jagage tulemuse URL-i, laadige JSON alla või kutsuge avalikku API-t."
    ],
    "howTitle": "Kasutamine",
    "howSteps": [
      "Sisestage domeen, URL või IP-aadress (CIDR sobib samuti).",
      "Vajutage «Kontrolli» või Enter.",
      "Lugege kokkuvõtte kaarti ja märke: peidetud andmed, whois varuvariant, osalised andmed.",
      "Avage «Toorvastus», et kopeerida registri algne väljund, või minge lingi «vaata DNS-i» kaudu kirjete juurde. Seejärel kopeerige tulemuse link või laadige JSON alla."
    ],
    "strongTitle": "Praktilised nõuanded",
    "strongLead": "whois näitab registreerimisandmeid, mitte DNS-kirjeid.",
    "strongTips": [
      "Peidetud väljad on normaalsed: registrid varjavad isikuandmeid ja teenus ei püüa neid taastada.",
      "Alamdomeen taandatakse registreeritavale domeenile; nimede puhul nagu user.github.io on sihtmärk github.io.",
      "Privaatseid ja reserveeritud IP-aadresse ei päritagi."
    ],
    "usesTitle": "Tüüpilised kasutused",
    "uses": [
      "Registripidaja ja aegumiskuupäeva kontroll enne pikendamist või üleviimist",
      "Vaatamine, millistele nimeserveritele domeen on delegeeritud",
      "IP-aadressi võrgu omaniku ja vahemiku leidmine"
    ],
    "faqTitle": "KKK",
    "faq": [
      {
        "q": "Mille poolest RDAP erineb WHOIS-ist?",
        "a": "RDAP on kaasaegne JSON-protokoll üle HTTPS; WHOIS vanem tekstiprotokoll pordil 43. Esimesena proovitakse RDAP-i, WHOIS vaid vajadusel. Kui andmed tulevad WHOIS-ist, kuvatakse kokkuvõttes märgis «Whois varuvariant»."
      },
      {
        "q": "Miks on osa välju peidetud?",
        "a": "Registrid peidavad isikuandmeid (privaatsus, GDPR). Märgis «Peidetud» näitab seda; teistest allikatest ei täideta."
      },
      {
        "q": "Kas see on sama mis DNS-otsing?",
        "a": "Ei. WHOIS ja RDAP kirjeldavad registreerimist ja delegeerimist. A, MX, TXT jaoks kasutage nslooki linki «vaata DNS»."
      },
      {
        "q": "Kuidas kuupäevi näidatakse?",
        "a": "Ainult numbritega: päev, kuu, aasta ja kellaaeg brauseri ajavööndis. Kui aegumiseni on ≤ 30 päeva või on juba möödas, on kuupäevakaart punane."
      },
      {
        "q": "Kuidas kuvatakse registripidaja ja nimeserverid?",
        "a": "Registripidaja nimi jääb tekstiks; tuntud registripidaja saidi link on nime all. Nimeserverid on ühes kaardis: iga hostinimi on oma lahtris, klõps kopeerib selle ning tuntud DNS-pakkuja delegeerimisportaali link on kaardi all. Tundmatutel linki pole."
      },
      {
        "q": "Kas on avalik API?",
        "a": "Jah. GET /api/v1/lookup?q=example.com või POST {\"query\":\"example.com\"}. Piirang: 1 päring / 2 s ja 30 / tunnis. Pärast edukat päringut on URL /{lang}/{query}. Päringu ajalimiit: 5 sekundit."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Pidage meeles"
  },
  fi: {
    "title": "whois — WHOIS / RDAP verkossa verkkotunnuksille ja IP-osoitteille",
    "description": "WHOIS ja RDAP verkossa: rekisterinpitäjä, luonti- ja erääntymispäivät, tilat, nimipalvelimet ja verkko verkkotunnukselle tai IP:lle. Yhteenveto ja rekisterin raakavastaus. Jaettavat tuloslinkit, JSON-lataus ja julkinen API.",
    "heading": "WHOIS / RDAP verkossa",
    "leadHtml": "Syötä verkkotunnus tai IP — saat rekisterinpitäjän, päivämäärät, tilat, nimipalvelimet ja verkon rekisteristä.",
    "benefitsTitle": "Miksi whois",
    "benefits": [
      "Yksi kenttä verkkotunnukselle tai IP-osoitteelle — tyyppi tunnistetaan automaattisesti",
      "Ensin RDAP, ja jos se ei ole käytettävissä, varavaihtoehtona whois (portti 43)",
      "Selkeä yhteenveto: rekisterinpitäjä tai verkko, päivämäärät, tilat, nimipalvelimet, organisaatio",
      "Raaka RDAP JSON tai whois-teksti yhdellä napsautuksella, kopiointipainikkeella. Jaa tuloksen URL, lataa JSON tai kutsu julkista API:a."
    ],
    "howTitle": "Käyttö",
    "howSteps": [
      "Kirjoita verkkotunnus, URL tai IP-osoite (myös CIDR kelpaa).",
      "Paina «Tarkista» tai Enter.",
      "Lue yhteenvetokortti ja merkit: piilotetut tiedot, whois-varavaihtoehto, osittaiset tiedot.",
      "Avaa «Raakavastaus» kopioidaksesi rekisterin alkuperäisen tulosteen tai siirry linkillä «näytä DNS» tietueisiin. Kopioi sitten tuloslinkki tai lataa JSON."
    ],
    "strongTitle": "Käytännön vinkkejä",
    "strongLead": "whois näyttää rekisteröintitiedot, ei DNS-tietueita.",
    "strongTips": [
      "Piilotetut kentät ovat normaaleja: rekisterit suojaavat henkilötietoja, eikä palvelu yritä palauttaa niitä.",
      "Aliverkkotunnus palautetaan rekisteröitävään verkkotunnukseen; nimillä kuten user.github.io kohde on github.io.",
      "Yksityisiä ja varattuja IP-osoitteita ei haeta."
    ],
    "usesTitle": "Tyypilliset käyttötavat",
    "uses": [
      "Rekisterinpitäjän ja erääntymispäivän tarkistus ennen uusintaa tai siirtoa",
      "Näkeminen, mille nimipalvelimille verkkotunnus on delegoitu",
      "IP-osoitteen verkon omistajan ja alueen selvittäminen"
    ],
    "faqTitle": "UKK",
    "faq": [
      {
        "q": "Miten RDAP eroaa WHOISista?",
        "a": "RDAP on moderni JSON-protokolla HTTPS:n yli; WHOIS vanhempi tekstiprotokolla portissa 43. Ensin RDAP, WHOIS vain tarvittaessa. Jos tiedot tulevat WHOISista, yhteenvedossa näkyy «Whois-varavaihtoehto»-merkki."
      },
      {
        "q": "Miksi osa kentistä on piilotettu?",
        "a": "Rekisterit peittävät henkilötietoja (yksityisyys, GDPR). «Piilotettu»-merkki kertoo siitä; muista lähteistä ei täydennetä."
      },
      {
        "q": "Onko tämä sama kuin DNS-haku?",
        "a": "Ei. WHOIS ja RDAP kuvaavat rekisteröintiä ja delegointia. A-, MX- ja TXT-tietueisiin käytä «näytä DNS» -linkkiä nslookiin."
      },
      {
        "q": "Miten päivämäärät näytetään?",
        "a": "Vain numeroina: päivä, kuukausi, vuosi ja kellonaika selaimen aikavyöhykkeellä. Jos erääntymiseen on ≤ 30 päivää tai se on mennyt, päivämääräkortti on punainen."
      },
      {
        "q": "Miten rekisteröijä ja nimipalvelimet näytetään?",
        "a": "Rekisteröijän nimi jää tekstiksi; tunnetulla rekisteröijällä sivuston linkki on nimen alla. Nimipalvelimet ovat yhdessä kortissa: jokainen isäntänimi on omassa solussaan, napsautus kopioi sen, ja tunnetulla DNS-tarjoajalla delegointiportaalin linkki on kortin alareunassa. Tuntemattomilla ei ole linkkiä."
      },
      {
        "q": "Onko julkinen API?",
        "a": "Kyllä. GET /api/v1/lookup?q=example.com tai POST {\"query\":\"example.com\"}. Raja: 1 pyyntö / 2 s ja 30 / tunti. Onnistuneen haun jälkeen osoite on /{lang}/{query}. Haun aikakatkaisu: 5 sekuntia."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Huomaa"
  },
  fr: {
    "title": "whois — WHOIS / RDAP en ligne pour domaines et IP",
    "description": "WHOIS et RDAP en ligne : registraire, dates d’enregistrement et de mise à jour en chiffres dans le fuseau du navigateur, serveurs de noms, statuts et réseau. Cartes mises en avant, liens vers des fournisseurs connus et réponse brute. Liens de résultat partageables, téléchargement JSON et API publique.",
    "heading": "WHOIS / RDAP en ligne",
    "leadHtml": "Saisissez un domaine ou une IP — obtenez le registrar, les dates, les statuts, les serveurs de noms et le réseau depuis le registre.",
    "benefitsTitle": "Pourquoi whois",
    "benefits": [
      "Un seul champ pour un domaine ou une adresse IP — le type est détecté automatiquement",
      "RDAP d'abord, avec repli sur whois (port 43) si RDAP est indisponible",
      "Résumé clair : registraire, dates d’enregistrement/mise à jour/expiration, serveurs de noms — avec liens pour les fournisseurs connus",
      "JSON RDAP brut ou texte whois en un clic, avec copie. Partagez l’URL du résultat, téléchargez le JSON ou appelez l’API publique."
    ],
    "howTitle": "Mode d'emploi",
    "howSteps": [
      "Saisissez un domaine, une URL ou une adresse IP (le CIDR est accepté).",
      "Cliquez sur « Vérifier » ou appuyez sur Entrée.",
      "Lisez les trois cartes (registraire, dates, serveurs de noms), les badges et le reste du résumé.",
      "Ouvrez « Réponse brute » pour copier la sortie d'origine du registre, ou suivez « voir le DNS » pour les enregistrements. Ensuite, copiez le lien du résultat ou téléchargez le JSON."
    ],
    "strongTitle": "Conseils pratiques",
    "strongLead": "whois affiche des données d'enregistrement, pas des enregistrements DNS.",
    "strongTips": [
      "Les champs masqués sont normaux : les registres cachent les données personnelles ; le service ne les reconstruit pas.",
      "Un sous-domaine est ramené au domaine enregistrable ; pour user.github.io la cible est github.io. Les IDN passent en punycode.",
      "Les IP privées et réservées ne sont pas interrogeables. Le serveur ne stocke pas les requêtes — seulement un court cache mémoire. Les recherches récentes restent dans ce navigateur."
    ],
    "usesTitle": "Usages typiques",
    "uses": [
      "Vérifier le registrar et la date d'expiration avant un renouvellement ou un transfert",
      "Voir vers quels serveurs de noms un domaine est délégué",
      "Trouver le propriétaire et la plage réseau d'une adresse IP"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "Quelle différence entre RDAP et WHOIS ?",
        "a": "RDAP est le protocole JSON moderne en HTTPS ; WHOIS le protocole texte sur le port 43. Le service essaie RDAP d’abord et bascule vers WHOIS seulement si nécessaire. Si les données viennent de WHOIS, le résumé affiche le badge « Repli whois »."
      },
      {
        "q": "Pourquoi certains champs sont-ils masqués ?",
        "a": "Les registres masquent les données personnelles (vie privée, RGPD). Le badge « Masqué » le signale ; rien n’est complété ailleurs."
      },
      {
        "q": "Est-ce la même chose qu’un lookup DNS ?",
        "a": "Non. WHOIS et RDAP décrivent l’enregistrement et la délégation. Pour A, MX, TXT, suivez « voir DNS » vers nslook."
      },
      {
        "q": "Comment les dates sont-elles affichées ?",
        "a": "Uniquement en chiffres : jour, mois, année et heure, dans le fuseau du navigateur. Si l’expiration est dans ≤ 30 jours ou déjà passée, la carte dates passe en rouge."
      },
      {
        "q": "Comment le registraire et les serveurs de noms sont-ils affichés ?",
        "a": "Le nom du registraire reste du texte ; pour un registraire connu, le lien du site est sous le nom. Les serveurs de noms sont dans un seul bloc : chaque nom d’hôte a sa propre cellule, un clic le copie, et pour un fournisseur DNS connu le lien du portail de délégation est en bas du bloc. Les inconnus restent sans lien."
      },
      {
        "q": "Y a-t-il une API publique ?",
        "a": "Oui. GET /api/v1/lookup?q=example.com ou POST {\"query\":\"example.com\"}. Limite : 1 requête / 2 s et 30 / heure. Après une recherche réussie, l’URL devient /{lang}/{query}. Délai de lookup : 5 secondes."
      }
    ],
    "appName": "whois",
    "tipsLabel": "À garder en tête"
  },
  de: {
    "title": "whois — Online-WHOIS / RDAP für Domains und IPs",
    "description": "Online-WHOIS und RDAP: Registrar, Registrierungs- und Aktualisierungsdaten als Zahlen in der Browser-Zeitzone, Nameserver, Status und Netz. Hervorgehobene Karten, Links zu bekannten Anbietern und die Rohantwort der Registry. Teilbare Ergebnislinks, JSON-Download und eine öffentliche API.",
    "heading": "Online-WHOIS / RDAP",
    "leadHtml": "Domain oder IP eingeben — Registrar, Daten, Status, Nameserver und Netz aus dem Register erhalten.",
    "benefitsTitle": "Warum whois",
    "benefits": [
      "Ein Feld für Domain oder IP-Adresse — der Typ wird automatisch erkannt",
      "Zuerst RDAP, bei Nichtverfügbarkeit Fallback auf whois (Port 43)",
      "Klare Zusammenfassung: Registrar, Registrierungs-/Aktualisierungs-/Ablaufdaten, Nameserver — mit Links zu bekannten Anbietern",
      "Rohes RDAP-JSON oder Whois-Text mit einem Klick, inklusive Kopieren. Ergebnis-URL teilen, JSON herunterladen oder die öffentliche API aufrufen."
    ],
    "howTitle": "So geht's",
    "howSteps": [
      "Domain, URL oder IP-Adresse eingeben (CIDR ist ebenfalls möglich).",
      "Auf «Prüfen» klicken oder Enter drücken.",
      "Lesen Sie die drei Hervorhebungskarten (Registrar, Daten, Nameserver), Badges und den Rest der Zusammenfassung.",
      "Unter «Rohantwort» die Originalausgabe des Registers kopieren oder über «DNS ansehen» zu den Records wechseln. Danach den Ergebnislink kopieren oder JSON herunterladen."
    ],
    "strongTitle": "Praktische Tipps",
    "strongLead": "whois zeigt Registrierungsdaten, keine DNS-Records.",
    "strongTips": [
      "Redigierte Felder sind normal: Registries verbergen personenbezogene Daten; der Dienst stellt sie nicht wieder her.",
      "Eine Subdomain wird auf die registrierbare Domain reduziert; bei Namen wie user.github.io ist github.io das Ziel. IDN werden zu Punycode.",
      "Private und reservierte IPs werden nicht abgefragt. Der Server speichert keine Anfragen — nur ein kurzer Speicher-Cache. Letzte Abfragen bleiben in diesem Browser."
    ],
    "usesTitle": "Typische Einsatzfälle",
    "uses": [
      "Registrar und Ablaufdatum vor Verlängerung oder Transfer prüfen",
      "Sehen, an welche Nameserver eine Domain delegiert ist",
      "Netzinhaber und Bereich einer IP-Adresse finden"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "Was unterscheidet RDAP von WHOIS?",
        "a": "RDAP ist das moderne JSON-Protokoll über HTTPS; WHOIS das ältere Textprotokoll auf Port 43. Der Dienst versucht zuerst RDAP und weicht nur bei Bedarf auf WHOIS aus. Kommen die Daten aus WHOIS, erscheint in der Übersicht das Badge «Whois-Fallback»."
      },
      {
        "q": "Warum sind manche Felder ausgeblendet?",
        "a": "Registries redigieren personenbezogene Daten (Datenschutz, GDPR). Das Badge «Redacted» kennzeichnet das; nichts wird aus anderen Quellen ergänzt."
      },
      {
        "q": "Ist das dasselbe wie ein DNS-Lookup?",
        "a": "Nein. WHOIS und RDAP beschreiben Registrierung und Delegation. Für A, MX, TXT nutzen Sie den Link «DNS ansehen» zu nslook."
      },
      {
        "q": "Wie werden Daten angezeigt?",
        "a": "Nur Ziffern: Tag, Monat, Jahr und Uhrzeit in der Zeitzone Ihres Browsers. Liegt der Ablauf in ≤ 30 Tagen oder ist er vorbei, wird die Datenkarte rot hervorgehoben."
      },
      {
        "q": "Wie werden Registrar und Nameserver angezeigt?",
        "a": "Der Registrar-Name bleibt Text; bei einem bekannten Registrar steht der Website-Link unter dem Namen. Nameserver stehen in einer Karte: jeder Hostname sitzt in einer eigenen Zelle, ein Klick kopiert ihn, bei einem bekannten DNS-Anbieter steht der Link zum Delegationsportal unten auf der Karte. Unbekannte bleiben ohne Link."
      },
      {
        "q": "Gibt es eine öffentliche API?",
        "a": "Ja. GET /api/v1/lookup?q=example.com oder POST {\"query\":\"example.com\"}. Limit: 1 Anfrage / 2 s und 30 / Stunde. Nach einer erfolgreichen Abfrage wird die URL zu /{lang}/{query}. Lookup-Timeout: 5 Sekunden."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Gut zu wissen"
  },
  el: {
    "title": "whois — WHOIS / RDAP online για domains και IP",
    "description": "WHOIS και RDAP online: καταχωρητής, ημερομηνίες δημιουργίας και λήξης, καταστάσεις, διακομιστές ονομάτων και δίκτυο για domain ή IP. Σύνοψη και ακατέργαστη απάντηση του μητρώου. Κοινοποιήσιμοι σύνδεσμοι αποτελέσματος, λήψη JSON και δημόσιο API.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Εισαγάγετε domain ή IP — λάβετε καταχωρητή, ημερομηνίες, καταστάσεις, διακομιστές ονομάτων και δίκτυο από το μητρώο.",
    "benefitsTitle": "Γιατί whois",
    "benefits": [
      "Ένα πεδίο για domain ή διεύθυνση IP — ο τύπος αναγνωρίζεται αυτόματα",
      "Πρώτα RDAP και, αν δεν είναι διαθέσιμο, εφεδρικό whois (θύρα 43)",
      "Σαφής σύνοψη: καταχωρητής ή δίκτυο, ημερομηνίες, καταστάσεις, διακομιστές ονομάτων, οργανισμός",
      "Ακατέργαστο RDAP JSON ή κείμενο whois με ένα κλικ, με κουμπί αντιγραφής. Κοινοποιήστε το URL του αποτελέσματος, κατεβάστε JSON ή καλέστε το δημόσιο API."
    ],
    "howTitle": "Πώς να το χρησιμοποιήσετε",
    "howSteps": [
      "Πληκτρολογήστε domain, URL ή διεύθυνση IP (δεκτό και το CIDR).",
      "Πατήστε «Έλεγχος» ή Enter.",
      "Διαβάστε την κάρτα σύνοψης και τα σήματα: αποκρυμμένα δεδομένα, εφεδρικό whois, μερικά δεδομένα.",
      "Ανοίξτε «Ακατέργαστη απάντηση» για να αντιγράψετε την αρχική έξοδο του μητρώου ή ακολουθήστε το «προβολή DNS» για τις εγγραφές. Μετά αντιγράψτε τον σύνδεσμο αποτελέσματος ή κατεβάστε JSON."
    ],
    "strongTitle": "Πρακτικές συμβουλές",
    "strongLead": "Το whois δείχνει στοιχεία εγγραφής, όχι εγγραφές DNS.",
    "strongTips": [
      "Τα κρυμμένα πεδία είναι φυσιολογικά: τα μητρώα κρύβουν προσωπικά δεδομένα και η υπηρεσία δεν προσπαθεί να τα ανακτήσει.",
      "Ένας υποτομέας ανάγεται στο καταχωρήσιμο domain· για ονόματα όπως user.github.io ο στόχος είναι το github.io.",
      "Οι ιδιωτικές και δεσμευμένες διευθύνσεις IP δεν αναζητούνται."
    ],
    "usesTitle": "Τυπικές χρήσεις",
    "uses": [
      "Έλεγχος καταχωρητή και ημερομηνίας λήξης πριν από ανανέωση ή μεταφορά",
      "Προβολή των διακομιστών ονομάτων στους οποίους έχει ανατεθεί ένα domain",
      "Εύρεση κατόχου και εύρους δικτύου για μια διεύθυνση IP"
    ],
    "faqTitle": "Συχνές ερωτήσεις",
    "faq": [
      {
        "q": "Ποια η διαφορά του RDAP από το WHOIS;",
        "a": "Το RDAP είναι σύγχρονο πρωτόκολλο JSON μέσω HTTPS· το WHOIS παλαιότερο κειμενικό στη θύρα 43. Δοκιμάζουμε πρώτα RDAP και WHOIS μόνο όταν χρειάζεται. Αν τα δεδομένα προέρχονται από WHOIS, στη σύνοψη εμφανίζεται το σήμα «Εφεδρικό whois»."
      },
      {
        "q": "Γιατί κρύβονται ορισμένα πεδία;",
        "a": "Τα μητρώα αποκρύπτουν προσωπικά δεδομένα (απόρρητο, GDPR). Το σήμα «Απόκρυψη» το δείχνει· δεν συμπληρώνουμε από άλλες πηγές."
      },
      {
        "q": "Είναι το ίδιο με DNS lookup;",
        "a": "Όχι. WHOIS και RDAP περιγράφουν καταχώριση και ανάθεση. Για A, MX, TXT χρησιμοποιήστε «προβολή DNS» στο nslook."
      },
      {
        "q": "Πώς εμφανίζονται οι ημερομηνίες;",
        "a": "Μόνο με αριθμούς: ημέρα, μήνας, έτος και ώρα, στη ζώνη ώρας του προγράμματος περιήγησης. Αν η λήξη είναι σε ≤ 30 ημέρες ή πέρασε, η κάρτα ημερομηνιών γίνεται κόκκινη."
      },
      {
        "q": "Πώς εμφανίζονται ο καταχωρητής και οι διακομιστές ονομάτων;",
        "a": "Το όνομα του καταχωρητή μένει κείμενο· για γνωστό καταχωρητή ο σύνδεσμος του ιστότοπου είναι κάτω από το όνομα. Οι διακομιστές ονομάτων είναι σε μία κάρτα: κάθε hostname έχει δικό του κελί, το κλικ το αντιγράφει και για γνωστό πάροχο DNS ο σύνδεσμος της πύλης ανάθεσης είναι στο κάτω μέρος της κάρτας. Οι άγνωστοι μένουν χωρίς σύνδεσμο."
      },
      {
        "q": "Υπάρχει δημόσιο API;",
        "a": "Ναι. GET /api/v1/lookup?q=example.com ή POST {\"query\":\"example.com\"}. Όριο: 1 αίτημα / 2 δ και 30 / ώρα. Μετά από επιτυχές lookup η διεύθυνση γίνεται /{lang}/{query}. Χρονικό όριο lookup: 5 δευτερόλεπτα."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Να θυμάστε"
  },
  he: {
    "title": "whois — WHOIS / RDAP אונליין לדומיינים ולכתובות IP",
    "description": "WHOIS ו-RDAP אונליין: רשם, תאריכי יצירה ופקיעה, סטטוסים, שרתי שמות ורשת עבור דומיין או IP. סיכום יחד עם התשובה הגולמית של ה-registry. קישורי תוצאה לשיתוף, הורדת JSON ו-API ציבורי.",
    "heading": "WHOIS / RDAP אונליין",
    "leadHtml": "הזינו דומיין או IP — קבלו מ-registry את הרשם, התאריכים, הסטטוסים, שרתי השמות והרשת.",
    "benefitsTitle": "למה whois",
    "benefits": [
      "שדה אחד לדומיין או לכתובת IP — הסוג מזוהה אוטומטית",
      "קודם RDAP, ואם אינו זמין — גיבוי ב-whois (פורט 43)",
      "סיכום ברור: רשם או רשת, תאריכים, סטטוסים, שרתי שמות, ארגון",
      "JSON גולמי של RDAP או טקסט whois בלחיצה אחת, עם כפתור העתקה. שתפו את כתובת התוצאה, הורידו JSON או קראו ל-API הציבורי."
    ],
    "howTitle": "איך משתמשים",
    "howSteps": [
      "הקלידו דומיין, כתובת URL או כתובת IP (גם CIDR מתקבל).",
      "לחצו על «בדוק» או Enter.",
      "קראו את כרטיס הסיכום ואת התגיות: נתונים מוסתרים, גיבוי whois, נתונים חלקיים.",
      "פתחו «תשובה גולמית» כדי להעתיק את הפלט המקורי של ה-registry, או עברו דרך «הצג DNS» לרשומות. אחר כך העתיקו את קישור התוצאה או הורידו JSON."
    ],
    "strongTitle": "טיפים מעשיים",
    "strongLead": "whois מציג נתוני רישום ולא רשומות DNS.",
    "strongTips": [
      "שדות מוסתרים הם דבר רגיל: רשומות registry מסתירות מידע אישי והשירות לא מנסה לשחזר אותו.",
      "תת-דומיין מצטמצם לדומיין הניתן לרישום; בשמות כמו user.github.io היעד הוא github.io.",
      "כתובות IP פרטיות ושמורות אינן נבדקות."
    ],
    "usesTitle": "שימושים אופייניים",
    "uses": [
      "בדיקת הרשם ותאריך הפקיעה לפני חידוש או העברה",
      "בדיקה לאילו שרתי שמות הדומיין מואצל",
      "איתור בעל הרשת והטווח של כתובת IP"
    ],
    "faqTitle": "שאלות נפוצות",
    "faq": [
      {
        "q": "מה ההבדל בין RDAP ל-WHOIS?",
        "a": "RDAP הוא פרוטוקול JSON מודרני מעל HTTPS; WHOIS הוא פרוטוקול טקסט ישן בפורט 43. קודם RDAP, ו-WHOIS רק כשצריך. אם הנתונים מגיעים מ-WHOIS, בסיכום מופיע התג «גיבוי whois»."
      },
      {
        "q": "למה חלק מהשדות מוסתרים?",
        "a": "הרישומים מסתירים נתונים אישיים (פרטיות, GDPR). התג «מוסתר» מסמן זאת; לא משלימים ממקורות אחרים."
      },
      {
        "q": "האם זה כמו שאילתת DNS?",
        "a": "לא. WHOIS ו-RDAP מתארים רישום והאצלה. ל-A, MX, TXT השתמשו ב«הצג DNS» אל nslook."
      },
      {
        "q": "איך מוצגות התאריכים?",
        "a": "בספרות בלבד: יום, חודש, שנה ושעה, באזור הזמן של הדפדפן. אם הפקיעה תוך ≤ 30 יום או שכבר עברה, כרטיס התאריכים באדום."
      },
      {
        "q": "איך מוצגים הרשם ושרתי השמות?",
        "a": "שם הרשם נשאר טקסט; לרשם ידוע קישור האתר מופיע מתחת לשם. שרתי השמות בכרטיס אחד: כל שם מארח בתא משלו, לחיצה מעתיקה אותו, ולספק DNS ידוע קישור פורטל ההאצלה בתחתית הכרטיס. לא ידועים בלי קישור."
      },
      {
        "q": "יש API ציבורי?",
        "a": "כן. GET /api/v1/lookup?q=example.com או POST {\"query\":\"example.com\"}. מגבלה: בקשה ל-2 שנ׳ ו-30 לשעה. אחרי בדיקה מוצלחת כתובת הדף היא /{lang}/{query}. פסק זמן ל-lookup: 5 שניות."
      }
    ],
    "appName": "whois",
    "tipsLabel": "כדאי לזכור"
  },
  hi: {
    "title": "whois — डोमेन और IP के लिए ऑनलाइन WHOIS / RDAP",
    "description": "ऑनलाइन WHOIS और RDAP: डोमेन या IP के रजिस्ट्रार, निर्माण व समाप्ति तिथियाँ, स्टेटस, नेमसर्वर और नेटवर्क। सारांश के साथ रजिस्ट्री का रॉ उत्तर। साझा करने योग्य परिणाम लिंक, JSON डाउनलोड और सार्वजनिक API।",
    "heading": "ऑनलाइन WHOIS / RDAP",
    "leadHtml": "डोमेन या IP दर्ज करें — रजिस्ट्री से रजिस्ट्रार, तारीखें, स्टेटस, नेमसर्वर और नेटवर्क पाएँ।",
    "benefitsTitle": "whois क्यों",
    "benefits": [
      "डोमेन या IP पते के लिए एक ही फ़ील्ड — प्रकार अपने आप पहचाना जाता है",
      "पहले RDAP, उपलब्ध न होने पर whois (पोर्ट 43) फ़ॉलबैक",
      "स्पष्ट सारांश: रजिस्ट्रार या नेटवर्क, तारीखें, स्टेटस, नेमसर्वर, संगठन",
      "रॉ RDAP JSON या whois टेक्स्ट एक क्लिक में, कॉपी बटन के साथ. परिणाम URL साझा करें, JSON डाउनलोड करें, या सार्वजनिक API कॉल करें।"
    ],
    "howTitle": "कैसे उपयोग करें",
    "howSteps": [
      "डोमेन, URL या IP पता लिखें (CIDR भी चलेगा)।",
      "«जाँचें» दबाएँ या Enter करें।",
      "सारांश कार्ड और बैज पढ़ें: छिपा डेटा, whois फ़ॉलबैक, आंशिक डेटा।",
      "रजिस्ट्री का मूल आउटपुट कॉपी करने के लिए «रॉ उत्तर» खोलें, या रिकॉर्ड के लिए «DNS देखें» लिंक पर जाएँ। फिर परिणाम लिंक कॉपी करें या JSON डाउनलोड करें।"
    ],
    "strongTitle": "व्यावहारिक सुझाव",
    "strongLead": "whois पंजीकरण डेटा दिखाता है, DNS रिकॉर्ड नहीं।",
    "strongTips": [
      "छिपे फ़ील्ड सामान्य हैं: रजिस्ट्रियाँ व्यक्तिगत डेटा छिपाती हैं और सेवा उन्हें वापस लाने की कोशिश नहीं करती।",
      "सबडोमेन को पंजीकरण-योग्य डोमेन तक घटाया जाता है; user.github.io जैसे नामों में लक्ष्य github.io होता है।",
      "निजी और आरक्षित IP पते नहीं खोजे जाते।"
    ],
    "usesTitle": "आम उपयोग",
    "uses": [
      "नवीनीकरण या ट्रांसफ़र से पहले रजिस्ट्रार और समाप्ति तिथि जाँचना",
      "देखना कि डोमेन किन नेमसर्वर को सौंपा गया है",
      "IP पते के नेटवर्क का मालिक और रेंज ढूँढना"
    ],
    "faqTitle": "अक्सर पूछे जाने वाले प्रश्न",
    "faq": [
      {
        "q": "RDAP और WHOIS में क्या अंतर है?",
        "a": "RDAP आधुनिक JSON प्रोटोकॉल (HTTPS) है; WHOIS पोर्ट 43 पर पुराना टेक्स्ट प्रोटोकॉल। पहले RDAP, जरूरत पर WHOIS। अगर डेटा WHOIS से आया हो तो सारांश में «whois फ़ॉलबैक» बैज दिखता है।"
      },
      {
        "q": "कुछ फ़ील्ड क्यों छिपी हैं?",
        "a": "रजिस्ट्री निजी डेटा छिपाती है (गोपनीयता, GDPR)। «छिपा» बैज इसे दर्शाता है; अन्य स्रोतों से नहीं भरा जाता।"
      },
      {
        "q": "क्या यह DNS लुकअप जैसा है?",
        "a": "नहीं। WHOIS/RDAP पंजीकरण और डेलिगेशन बताते हैं। A, MX, TXT के लिए nslook पर «DNS देखें» उपयोग करें।"
      },
      {
        "q": "तिथियाँ कैसे दिखती हैं?",
        "a": "केवल अंकों में: दिन, महीना, वर्ष और समय, ब्राउज़र समय क्षेत्र में। समाप्ति ≤ 30 दिन में हो या बीत चुकी हो तो तिथि कार्ड लाल होता है।"
      },
      {
        "q": "रजिस्ट्रार और नेमसर्वर कैसे दिखते हैं?",
        "a": "रजिस्ट्रार का नाम सादा पाठ रहता है; ज्ञात रजिस्ट्रार की साइट का लिंक नाम के नीचे होता है। नेमसर्वर एक कार्ड में हैं: हर hostname अपनी कोठरी में है, क्लिक उसे कॉपी करता है, और ज्ञात DNS प्रदाता के डेलिगेशन पोर्टल का लिंक कार्ड के नीचे होता है। अज्ञात बिना लिंक रहते हैं।"
      },
      {
        "q": "क्या सार्वजनिक API है?",
        "a": "हाँ। GET /api/v1/lookup?q=example.com या POST {\"query\":\"example.com\"}। सीमा: 2 सेकंड में 1 और घंटे में 30। सफल lookup के बाद पृष्ठ URL /{lang}/{query} हो जाता है। lookup टाइमआउट: 5 सेकंड।"
      }
    ],
    "appName": "whois",
    "tipsLabel": "ध्यान रखें"
  },
  hu: {
    "title": "whois — online WHOIS / RDAP domainekhez és IP-khez",
    "description": "Online WHOIS és RDAP: regisztrátor, létrehozási és lejárati dátum, állapotok, névszerverek és hálózat domainhez vagy IP-hez. Összegzés és a nyilvántartás nyers válasza. Megosztható eredménylinkek, JSON-letöltés és nyilvános API.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Adjon meg domaint vagy IP-t — a nyilvántartásból megkapja a regisztrátort, dátumokat, állapotokat, névszervereket és hálózatot.",
    "benefitsTitle": "Miért whois",
    "benefits": [
      "Egyetlen mező domainhez vagy IP-címhez — a típust automatikusan felismeri",
      "Először RDAP, ha nem elérhető, tartalékként whois (43-as port)",
      "Áttekinthető összegzés: regisztrátor vagy hálózat, dátumok, állapotok, névszerverek, szervezet",
      "Nyers RDAP JSON vagy whois szöveg egy kattintással, másoló gombbal. Ossza meg az eredmény URL-jét, töltse le a JSON-t, vagy hívja a nyilvános API-t."
    ],
    "howTitle": "Használat",
    "howSteps": [
      "Írjon be domaint, URL-t vagy IP-címet (a CIDR is megfelel).",
      "Nyomja meg az «Ellenőrzés» gombot vagy az Entert.",
      "Olvassa el az összegző kártyát és a jelvényeket: elrejtett adatok, whois tartalék, részleges adatok.",
      "A «Nyers válasz» megnyitásával másolhatja a nyilvántartás eredeti kimenetét, a «DNS megtekintése» linken pedig a rekordokat érheti el. Ezután másolja az eredménylinket, vagy töltse le a JSON-t."
    ],
    "strongTitle": "Gyakorlati tippek",
    "strongLead": "A whois regisztrációs adatokat mutat, nem DNS-rekordokat.",
    "strongTips": [
      "Az elrejtett mezők normálisak: a nyilvántartások védik a személyes adatokat, a szolgáltatás nem próbálja visszaállítani őket.",
      "Az aldomain a regisztrálható domainre redukálódik; user.github.io típusú neveknél a cél a github.io.",
      "A privát és fenntartott IP-címeket nem kérdezzük le."
    ],
    "usesTitle": "Tipikus felhasználások",
    "uses": [
      "Regisztrátor és lejárati dátum ellenőrzése megújítás vagy átvitel előtt",
      "Megnézni, mely névszerverekre delegált egy domain",
      "IP-cím hálózati tulajdonosának és tartományának megkeresése"
    ],
    "faqTitle": "GYIK",
    "faq": [
      {
        "q": "Miben különbözik az RDAP a WHOIS-tól?",
        "a": "Az RDAP modern JSON protokoll HTTPS-en; a WHOIS régebbi szöveges a 43-as porton. Először RDAP, WHOIS csak szükség esetén. Ha az adatok WHOIS-ból jönnek, az összefoglalóban megjelenik a «Whois tartalék» jelvény."
      },
      {
        "q": "Miért vannak egyes mezők elrejtve?",
        "a": "A regiszterek elrejtik a személyes adatokat (adatvédelem, GDPR). A «Rejtett» jelvény jelzi; máshonnan nem töltjük ki."
      },
      {
        "q": "Ugyanaz, mint a DNS-lekérdezés?",
        "a": "Nem. A WHOIS és az RDAP a regisztrációt és a delegálást írja le. A, MX, TXT esetén az nslook «DNS megtekintése» linkjét használd."
      },
      {
        "q": "Hogyan jelennek meg a dátumok?",
        "a": "Csak számokkal: nap, hónap, év és idő, a böngésző időzónájában. Ha a lejárat ≤ 30 napon belül van vagy már elmúlt, a dátumkártya piros."
      },
      {
        "q": "Hogyan jelenik meg a regisztrátor és a névszerverek?",
        "a": "A regisztrátor neve szöveg marad; ismert regisztrátornál a webhely linkje a név alatt van. A névszerverek egy kártyán vannak: minden hostname a saját cellájában van, a kattintás kimásolja, ismert DNS-szolgáltatónál a delegálási portál linkje a kártya alján van. Az ismeretlenek link nélkül maradnak."
      },
      {
        "q": "Van nyilvános API?",
        "a": "Igen. GET /api/v1/lookup?q=example.com vagy POST {\"query\":\"example.com\"}. Korlát: 1 kérés / 2 mp és 30 / óra. Sikeres lookup után az URL /{lang}/{query}. Lookup időtúllépés: 5 másodperc."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Jó tudni"
  },
  id: {
    "title": "whois — WHOIS / RDAP online untuk domain dan IP",
    "description": "WHOIS dan RDAP online: registrar, tanggal dibuat dan kedaluwarsa, status, nameserver, dan jaringan untuk domain atau IP. Ringkasan beserta respons mentah registri. Tautan hasil yang bisa dibagikan, unduhan JSON, dan API publik.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Masukkan domain atau IP — dapatkan registrar, tanggal, status, nameserver, dan jaringan dari registri.",
    "benefitsTitle": "Mengapa whois",
    "benefits": [
      "Satu kolom untuk domain atau alamat IP — jenisnya dikenali otomatis",
      "RDAP lebih dulu, dengan cadangan whois (port 43) jika RDAP tidak tersedia",
      "Ringkasan jelas: registrar atau jaringan, tanggal, status, nameserver, organisasi",
      "JSON RDAP atau teks whois mentah dengan satu klik, lengkap dengan tombol salin. Bagikan URL hasil, unduh JSON, atau panggil API publik."
    ],
    "howTitle": "Cara menggunakan",
    "howSteps": [
      "Ketik domain, URL, atau alamat IP (CIDR juga diterima).",
      "Tekan «Periksa» atau Enter.",
      "Baca kartu ringkasan dan lencana: data disembunyikan, cadangan whois, data sebagian.",
      "Buka «Respons mentah» untuk menyalin keluaran asli registri, atau ikuti «lihat DNS» untuk melihat rekaman. Lalu salin tautan hasil atau unduh JSON."
    ],
    "strongTitle": "Tips praktis",
    "strongLead": "whois menampilkan data registrasi, bukan rekaman DNS.",
    "strongTips": [
      "Kolom yang disembunyikan itu normal: registri melindungi data pribadi dan layanan tidak mencoba memulihkannya.",
      "Subdomain dipangkas ke domain yang dapat didaftarkan; untuk nama seperti user.github.io targetnya github.io.",
      "Alamat IP privat dan khusus tidak dicari."
    ],
    "usesTitle": "Penggunaan umum",
    "uses": [
      "Memeriksa registrar dan tanggal kedaluwarsa sebelum perpanjangan atau transfer",
      "Melihat nameserver tempat domain didelegasikan",
      "Menemukan pemilik dan rentang jaringan untuk sebuah alamat IP"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "Apa beda RDAP dan WHOIS?",
        "a": "RDAP adalah protokol JSON modern lewat HTTPS; WHOIS protokol teks lama di port 43. Coba RDAP dulu, WHOIS hanya jika perlu. Jika data berasal dari WHOIS, ringkasan menampilkan lencana «Cadangan whois»."
      },
      {
        "q": "Mengapa sebagian bidang disembunyikan?",
        "a": "Registri menyembunyikan data pribadi (privasi, GDPR). Lencana «Disembunyikan» menandainya; tidak diisi dari sumber lain."
      },
      {
        "q": "Apakah sama dengan lookup DNS?",
        "a": "Tidak. WHOIS dan RDAP menjelaskan registrasi dan delegasi. Untuk A, MX, TXT gunakan «lihat DNS» ke nslook."
      },
      {
        "q": "Bagaimana tanggal ditampilkan?",
        "a": "Hanya angka: hari, bulan, tahun, dan waktu, di zona waktu peramban. Jika kedaluwarsa dalam ≤ 30 hari atau sudah lewat, kartu tanggal berwarna merah."
      },
      {
        "q": "Bagaimana registrar dan nameserver ditampilkan?",
        "a": "Nama registrar tetap teks; untuk registrar yang dikenal, tautan situs ada di bawah nama. Nameserver ada di satu kartu: setiap hostname di sel sendiri, klik menyalinnya, dan untuk penyedia DNS yang dikenal tautan portal delegasi ada di bawah kartu. Yang tidak dikenal tanpa tautan."
      },
      {
        "q": "Apakah ada API publik?",
        "a": "Ya. GET /api/v1/lookup?q=example.com atau POST {\"query\":\"example.com\"}. Batas: 1 permintaan / 2 dtk dan 30 / jam. Setelah lookup berhasil URL menjadi /{lang}/{query}. Batas waktu lookup: 5 detik."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Perlu diingat"
  },
  it: {
    "title": "whois — WHOIS / RDAP online per domini e IP",
    "description": "WHOIS e RDAP online: registrar, date di creazione e scadenza, stati, nameserver e rete di un dominio o IP. Riepilogo e risposta grezza del registro. Link al risultato condivisibili, download JSON e API pubblica.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Inserisci un dominio o un IP — ottieni registrar, date, stati, nameserver e rete dal registro.",
    "benefitsTitle": "Perché whois",
    "benefits": [
      "Un solo campo per dominio o indirizzo IP — il tipo viene riconosciuto in automatico",
      "Prima RDAP, con ripiego su whois (porta 43) se RDAP non è disponibile",
      "Riepilogo chiaro: registrar o rete, date, stati, nameserver, organizzazione",
      "JSON RDAP o testo whois grezzo con un clic, con pulsante di copia. Condividi l’URL del risultato, scarica JSON o chiama l’API pubblica."
    ],
    "howTitle": "Come si usa",
    "howSteps": [
      "Scrivi un dominio, un URL o un indirizzo IP (è accettato anche il CIDR).",
      "Premi «Verifica» o Invio.",
      "Leggi la scheda di riepilogo e i badge: dati oscurati, ripiego whois, dati parziali.",
      "Apri «Risposta grezza» per copiare l'output originale del registro, oppure segui «vedi DNS» per i record. Poi copia il link del risultato o scarica JSON."
    ],
    "strongTitle": "Consigli pratici",
    "strongLead": "whois mostra i dati di registrazione, non i record DNS.",
    "strongTips": [
      "I campi oscurati sono normali: i registri nascondono i dati personali e il servizio non cerca di ricostruirli.",
      "Un sottodominio viene ridotto al dominio registrabile; per nomi come user.github.io l'obiettivo è github.io.",
      "Gli indirizzi IP privati e riservati non vengono interrogati."
    ],
    "usesTitle": "Usi tipici",
    "uses": [
      "Verificare registrar e scadenza prima di un rinnovo o di un trasferimento",
      "Vedere a quali nameserver è delegato un dominio",
      "Trovare titolare e intervallo di rete di un indirizzo IP"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "Che differenza c'è tra RDAP e WHOIS?",
        "a": "RDAP è il protocollo JSON moderno su HTTPS; WHOIS quello testuale sulla porta 43. Prima RDAP, WHOIS solo se serve. Se i dati arrivano da WHOIS, nel riepilogo compare il badge «Ripiego whois»."
      },
      {
        "q": "Perché alcuni campi sono nascosti?",
        "a": "I registri oscurano i dati personali (privacy, GDPR). Il badge «Nascosto» lo segnala; non compiliamo da altre fonti."
      },
      {
        "q": "È la stessa cosa di una lookup DNS?",
        "a": "No. WHOIS e RDAP descrivono registrazione e delega. Per A, MX, TXT usa «vedi DNS» verso nslook."
      },
      {
        "q": "Come vengono mostrate le date?",
        "a": "Solo cifre: giorno, mese, anno e ora, nel fuso del browser. Se la scadenza è entro ≤ 30 giorni o è passata, la scheda date è in rosso."
      },
      {
        "q": "Come sono mostrati registrar e nameserver?",
        "a": "Il nome del registrar resta testo; per un registrar noto il link al sito è sotto il nome. I nameserver sono in un’unica scheda: ogni hostname ha la sua cella, un clic lo copia e, per un provider DNS noto, il link al portale di delega è in fondo alla scheda. Gli sconosciuti restano senza link."
      },
      {
        "q": "C’è un’API pubblica?",
        "a": "Sì. GET /api/v1/lookup?q=example.com oppure POST {\"query\":\"example.com\"}. Limite: 1 richiesta / 2 s e 30 / ora. Dopo un lookup riuscito l’URL diventa /{lang}/{query}. Timeout del lookup: 5 secondi."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Da tenere presente"
  },
  ja: {
    "title": "whois — ドメインと IP のオンライン WHOIS / RDAP 検索",
    "description": "オンライン WHOIS / RDAP 検索：ドメインまたは IP のレジストラ、作成日と有効期限、ステータス、ネームサーバー、ネットワークを確認できます。概要とレジストリの生の応答を表示します。 結果リンクの共有、JSON のダウンロード、公開 API。",
    "heading": "オンライン WHOIS / RDAP",
    "leadHtml": "ドメインまたは IP を入力すると、レジストリからレジストラ、日付、ステータス、ネームサーバー、ネットワークを取得できます。",
    "benefitsTitle": "whois を使う理由",
    "benefits": [
      "ドメインでも IP アドレスでも入力欄は 1 つ。種類は自動判定されます",
      "まず RDAP を使い、利用できない場合は whois（ポート 43）にフォールバック",
      "分かりやすい概要：レジストラまたはネットワーク、日付、ステータス、ネームサーバー、組織",
      "生の RDAP JSON や whois テキストをワンクリックで表示・コピー. 結果 URL の共有、JSON のダウンロード、公開 API の呼び出しができます。"
    ],
    "howTitle": "使い方",
    "howSteps": [
      "ドメイン、URL、または IP アドレスを入力します（CIDR も可）。",
      "「確認」を押すか Enter キーを押します。",
      "概要カードとバッジ（非公開データ、whois へのフォールバック、一部のデータ）を確認します。",
      "「生の応答」を開くとレジストリの元の出力をコピーでき、「DNS を見る」からレコードを確認できます。 そのあと結果リンクをコピーするか JSON をダウンロードします。"
    ],
    "strongTitle": "実用的なヒント",
    "strongLead": "whois が示すのは登録情報であり、DNS レコードではありません。",
    "strongTips": [
      "非公開フィールドは正常です。レジストリは個人情報を隠しており、本サービスはそれを復元しようとしません。",
      "サブドメインは登録可能なドメインに集約されます。user.github.io のような名前では対象は github.io です。",
      "プライベートおよび予約済みの IP アドレスは検索しません。"
    ],
    "usesTitle": "主な用途",
    "uses": [
      "更新や移管の前にレジストラと有効期限を確認する",
      "ドメインがどのネームサーバーに委任されているかを確認する",
      "IP アドレスのネットワーク所有者と範囲を調べる"
    ],
    "faqTitle": "よくある質問",
    "faq": [
      {
        "q": "RDAP と WHOIS の違いは何ですか？",
        "a": "RDAP は HTTPS 上の現代的な JSON プロトコル、WHOIS はポート 43 の古いテキスト方式です。まず RDAP を試し、必要なときだけ WHOIS に切り替えます。データが WHOIS からの場合、概要に「whois へのフォールバック」バッジが出ます。"
      },
      {
        "q": "一部の項目が隠されるのはなぜですか？",
        "a": "レジストリは個人データを秘匿します（プライバシー、GDPR）。「非表示」バッジで示し、他ソースから補完しません。"
      },
      {
        "q": "DNS ルックアップと同じですか？",
        "a": "いいえ。WHOIS/RDAP は登録と委任を示します。A/MX/TXT は nslook の「DNS を見る」を使ってください。"
      },
      {
        "q": "日付はどう表示されますか？",
        "a": "数字のみで日・月・年と時刻を、ブラウザのタイムゾーンで表示します。期限まで ≤ 30 日、または既に過ぎている場合は日付カードが赤くなります。"
      },
      {
        "q": "レジストラとネームサーバーはどう表示されますか？",
        "a": "レジストラ名はテキストのままです。既知のレジストラでは公式サイトへのリンクを名前の下に出します。ネームサーバーは1枚のカードにまとまり、各ホスト名はそれぞれのセルに入ります。クリックするとホスト名をコピーし、既知の DNS 提供者では委任ポータルへのリンクをカードの下に出します。未知のものはリンクなしです。"
      },
      {
        "q": "公開 API はありますか？",
        "a": "あります。GET /api/v1/lookup?q=example.com または POST {\"query\":\"example.com\"}。制限は 2 秒に 1 回、1 時間に 30 回です。成功するとページ URL は /{lang}/{query} になります。 検索タイムアウトは 5 秒です。"
      }
    ],
    "appName": "whois",
    "tipsLabel": "ご注意"
  },
  jv: {
    "title": "whois — WHOIS / RDAP online kanggo domain lan IP",
    "description": "WHOIS lan RDAP online: registrar, tanggal digawe lan kadaluwarsa, status, nameserver, lan jaringan kanggo domain utawa IP. Ringkesan sarta wangsulan mentah registri. Tautan asil sing bisa dienggo bareng, undhuhan JSON, lan API publik.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Lebokna domain utawa IP — entuk registrar, tanggal, status, nameserver, lan jaringan saka registri.",
    "benefitsTitle": "Kenapa whois",
    "benefits": [
      "Siji kolom kanggo domain utawa alamat IP — jenise dikenali otomatis",
      "RDAP dhisik, lan cadangan whois (port 43) yen RDAP ora kasedhiya",
      "Ringkesan cetha: registrar utawa jaringan, tanggal, status, nameserver, organisasi",
      "JSON RDAP utawa teks whois mentah mung klik siji, lan ana tombol salin. Enggo bareng URL asil, undhuh JSON, utawa celuk API publik."
    ],
    "howTitle": "Cara nggunakake",
    "howSteps": [
      "Tulis domain, URL, utawa alamat IP (CIDR uga ditampa).",
      "Pencet «Priksa» utawa Enter.",
      "Waca kertu ringkesan lan lencana: data didhelikake, cadangan whois, data sebagian.",
      "Bukak «Wangsulan mentah» kanggo nyalin kaluaran asli registri, utawa tututi «deleng DNS» kanggo rekaman. Banjur salin tautan asil utawa undhuh JSON."
    ],
    "strongTitle": "Tips praktis",
    "strongLead": "whois nuduhake data registrasi, dudu rekaman DNS.",
    "strongTips": [
      "Kolom sing didhelikake iku normal: registri nglindhungi data pribadi lan layanan ora nyoba mbalekake.",
      "Subdomain dipangkas dadi domain sing bisa didaftar; kanggo jeneng kaya user.github.io targete github.io.",
      "Alamat IP pribadi lan cadangan ora ditelusuri."
    ],
    "usesTitle": "Panggunaan umum",
    "uses": [
      "Mriksa registrar lan tanggal kadaluwarsa sadurunge nganyari utawa transfer",
      "Ndeleng nameserver endi sing nampa delegasi domain",
      "Nemokake pemilik lan rentang jaringan kanggo alamat IP"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "Apa bedane RDAP lan WHOIS?",
        "a": "RDAP protokol JSON modern liwat HTTPS; WHOIS protokol teks lawas ing port 43. Nyoba RDAP dhisik, WHOIS mung yen perlu. Yen data saka WHOIS, ringkesan nampilake lencana «Cadangan whois»."
      },
      {
        "q": "Kok sawetara lapangan didhelikake?",
        "a": "Registri ndhelikake data pribadi (privasi, GDPR). Lencana «Didhelikake» nuduhake; ora diisi saka sumber liya."
      },
      {
        "q": "Apa padha karo lookup DNS?",
        "a": "Ora. WHOIS lan RDAP njlentrehake registrasi lan delegasi. Kanggo A, MX, TXT gunakake «deleng DNS» menyang nslook."
      },
      {
        "q": "Kepriye tanggal ditampilake?",
        "a": "Mung angka: dina, sasi, taun, lan wektu, ing zona wektu browser. Yen kadaluwarsa ≤ 30 dina utawa wis liwat, kertu tanggal abang."
      },
      {
        "q": "Kepiye registrar lan nameserver ditampilake?",
        "a": "Jeneng registrar tetep teks; kanggo registrar dikenal pranala situs ana ing ngisor jeneng. Nameserver ana ing siji kertu: saben hostname ing sel dhewe, klik nyalin, lan kanggo panyedhiya DNS dikenal pranala portal delegasi ana ing ngisor kertu. Sing ora dikenal tanpa pranala."
      },
      {
        "q": "Apa ana API publik?",
        "a": "Ana. GET /api/v1/lookup?q=example.com utawa POST {\"query\":\"example.com\"}. Wates: 1 panjaluk / 2 dtk lan 30 / jam. Sawise lookup kasil URL dadi /{lang}/{query}. Wates wektu lookup: 5 detik."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Elinga"
  },
  ko: {
    "title": "whois — 도메인과 IP를 위한 온라인 WHOIS / RDAP 조회",
    "description": "온라인 WHOIS 및 RDAP 조회: 도메인 또는 IP의 등록 대행자, 생성·만료 날짜, 상태, 네임서버, 네트워크. 요약과 레지스트리 원본 응답을 제공합니다. 공유 가능한 결과 링크, JSON 다운로드, 공개 API.",
    "heading": "온라인 WHOIS / RDAP",
    "leadHtml": "도메인 또는 IP를 입력하면 레지스트리에서 등록 대행자, 날짜, 상태, 네임서버, 네트워크를 확인할 수 있습니다.",
    "benefitsTitle": "whois를 쓰는 이유",
    "benefits": [
      "도메인이든 IP 주소든 입력창은 하나 — 유형은 자동으로 감지됩니다",
      "RDAP를 먼저 사용하고, 불가하면 whois(포트 43)로 대체",
      "명확한 요약: 등록 대행자 또는 네트워크, 날짜, 상태, 네임서버, 조직",
      "원본 RDAP JSON 또는 whois 텍스트를 한 번 클릭으로 열고 복사. 결과 URL을 공유하거나 JSON을 받거나 공개 API를 호출할 수 있습니다."
    ],
    "howTitle": "사용 방법",
    "howSteps": [
      "도메인, URL 또는 IP 주소를 입력하세요(CIDR도 가능).",
      "«확인»을 누르거나 Enter를 누르세요.",
      "요약 카드와 배지(비공개 데이터, whois 대체 조회, 일부 데이터)를 확인하세요.",
      "«원본 응답»을 열어 레지스트리의 원래 출력을 복사하거나 «DNS 보기»로 레코드를 확인하세요. 그런 다음 결과 링크를 복사하거나 JSON을 다운로드하세요."
    ],
    "strongTitle": "실용 팁",
    "strongLead": "whois는 등록 데이터를 보여 주며 DNS 레코드를 보여 주지 않습니다.",
    "strongTips": [
      "비공개 필드는 정상입니다. 레지스트리는 개인 정보를 숨기며 서비스는 이를 복원하려 하지 않습니다.",
      "서브도메인은 등록 가능한 도메인으로 줄여서 조회합니다. user.github.io 같은 이름은 github.io가 대상입니다.",
      "사설 및 예약 IP 주소는 조회하지 않습니다."
    ],
    "usesTitle": "주요 용도",
    "uses": [
      "갱신이나 이전 전에 등록 대행자와 만료일 확인",
      "도메인이 어떤 네임서버로 위임되었는지 확인",
      "IP 주소의 네트워크 소유자와 범위 찾기"
    ],
    "faqTitle": "자주 묻는 질문",
    "faq": [
      {
        "q": "RDAP와 WHOIS는 무엇이 다른가요?",
        "a": "RDAP는 HTTPS 위의 최신 JSON 프로토콜이고, WHOIS는 43번 포트의 오래된 텍스트 프로토콜입니다. 먼저 RDAP를 시도하고 필요할 때만 WHOIS로 전환합니다. 데이터가 WHOIS에서 오면 요약에 «whois 대체 조회» 배지가 표시됩니다."
      },
      {
        "q": "일부 필드가 숨겨지는 이유는?",
        "a": "레지스트리는 개인 데이터를 가립니다(개인정보, GDPR). «숨김» 배지가 표시하며 다른 출처로 채우지 않습니다."
      },
      {
        "q": "DNS 조회와 같은가요?",
        "a": "아닙니다. WHOIS/RDAP는 등록과 위임을 설명합니다. A/MX/TXT는 nslook의 «DNS 보기»를 사용하세요."
      },
      {
        "q": "날짜는 어떻게 표시되나요?",
        "a": "숫자만: 일, 월, 연도와 시각을 브라우저 시간대로 표시합니다. 만료가 ≤ 30일 이내이거나 이미 지났으면 날짜 카드가 빨간색으로 강조됩니다."
      },
      {
        "q": "등록기관과 네임서버는 어떻게 표시되나요?",
        "a": "등록기관 이름은 일반 텍스트로 둡니다. 알려진 등록기관은 이름 아래에 사이트 링크를 보여 줍니다. 네임서버는 한 카드에 모입니다. 각 호스트 이름은 자기 칸에 있고, 클릭하면 복사되며, 알려진 DNS 제공자는 카드 아래에 위임 포털 링크를 보여 줍니다. 모르는 항목은 링크가 없습니다."
      },
      {
        "q": "공개 API가 있나요?",
        "a": "있습니다. GET /api/v1/lookup?q=example.com 또는 POST {\"query\":\"example.com\"}. 한도는 2초에 1회, 시간당 30회입니다. 조회가 성공하면 페이지 URL이 /{lang}/{query}가 됩니다. 조회 제한 시간: 5초."
      }
    ],
    "appName": "whois",
    "tipsLabel": "참고 사항"
  },
  mr: {
    "title": "whois — डोमेन आणि IP साठी ऑनलाइन WHOIS / RDAP",
    "description": "ऑनलाइन WHOIS आणि RDAP: डोमेन किंवा IP चा रजिस्ट्रार, निर्मिती व मुदतीच्या तारखा, स्थिती, नेमसर्व्हर आणि नेटवर्क. सारांशासह रजिस्ट्रीचे रॉ उत्तर. शेअर करता येणारे निकाल दुवे, JSON डाउनलोड आणि सार्वजनिक API.",
    "heading": "ऑनलाइन WHOIS / RDAP",
    "leadHtml": "डोमेन किंवा IP टाका — रजिस्ट्रीमधून रजिस्ट्रार, तारखा, स्थिती, नेमसर्व्हर आणि नेटवर्क मिळवा.",
    "benefitsTitle": "whois का",
    "benefits": [
      "डोमेन किंवा IP पत्त्यासाठी एकच फील्ड — प्रकार आपोआप ओळखला जातो",
      "आधी RDAP, उपलब्ध नसल्यास whois (पोर्ट 43) पर्याय",
      "स्पष्ट सारांश: रजिस्ट्रार किंवा नेटवर्क, तारखा, स्थिती, नेमसर्व्हर, संस्था",
      "रॉ RDAP JSON किंवा whois मजकूर एका क्लिकवर, कॉपी बटणासह. निकालाचा URL शेअर करा, JSON डाउनलोड करा, किंवा सार्वजनिक API कॉल करा."
    ],
    "howTitle": "कसे वापरावे",
    "howSteps": [
      "डोमेन, URL किंवा IP पत्ता टाइप करा (CIDR देखील चालेल).",
      "«तपासा» दाबा किंवा Enter दाबा.",
      "सारांश कार्ड आणि बॅज वाचा: लपवलेला डेटा, whois पर्याय, अंशतः डेटा.",
      "रजिस्ट्रीचे मूळ आउटपुट कॉपी करण्यासाठी «रॉ उत्तर» उघडा, किंवा रेकॉर्डसाठी «DNS पहा» दुव्यावर जा. नंतर निकालाचा दुवा कॉपी करा किंवा JSON डाउनलोड करा."
    ],
    "strongTitle": "व्यावहारिक सूचना",
    "strongLead": "whois नोंदणीचा डेटा दाखवते, DNS रेकॉर्ड नाही.",
    "strongTips": [
      "लपवलेली फील्ड सामान्य आहेत: रजिस्ट्री वैयक्तिक डेटा लपवतात आणि सेवा तो परत मिळवण्याचा प्रयत्न करत नाही.",
      "सबडोमेन नोंदणीयोग्य डोमेनपर्यंत कमी केले जाते; user.github.io सारख्या नावांसाठी लक्ष्य github.io असते.",
      "खाजगी आणि राखीव IP पत्ते शोधले जात नाहीत."
    ],
    "usesTitle": "सामान्य वापर",
    "uses": [
      "नूतनीकरण किंवा हस्तांतरणापूर्वी रजिस्ट्रार आणि मुदत तपासणे",
      "डोमेन कोणत्या नेमसर्व्हरकडे सोपवले आहे ते पाहणे",
      "IP पत्त्याचा नेटवर्क मालक आणि श्रेणी शोधणे"
    ],
    "faqTitle": "वारंवार विचारले जाणारे प्रश्न",
    "faq": [
      {
        "q": "RDAP आणि WHOIS मध्ये काय फरक आहे?",
        "a": "RDAP हा HTTPS वरील आधुनिक JSON प्रोटोकॉल आहे; WHOIS पोर्ट 43 वरील जुना मजकूर प्रोटोकॉल. आधी RDAP, गरज असल्यास WHOIS. डेटा WHOIS मधून आला असल्यास सारांशात «whois पर्याय» बॅज दिसतो."
      },
      {
        "q": "काही फील्ड का लपवले जातात?",
        "a": "रजिस्ट्री वैयक्तिक डेटा लपवते (गोपनीयता, GDPR). «लपवले» बॅज दाखवतो; इतर स्रोतांतून भरले जात नाही."
      },
      {
        "q": "हे DNS लुकअपसारखे आहे का?",
        "a": "नाही. WHOIS/RDAP नोंदणी व डेलिगेशन सांगतात. A, MX, TXT साठी nslook वर «DNS पहा» वापरा."
      },
      {
        "q": "तारखा कशा दाखवल्या जातात?",
        "a": "फक्त अंकांत: दिवस, महिना, वर्ष आणि वेळ, ब्राउझर वेळ क्षेत्रात. मुदत ≤ ३० दिवसांत किंवा संपली असेल तर तारीख कार्ड लाल होते."
      },
      {
        "q": "रजिस्ट्रार आणि नेमसर्व्हर कसे दाखवले जातात?",
        "a": "रजिस्ट्रारचे नाव साधा मजकूर राहते; ओळखीच्या रजिस्ट्रारची साइट लिंक नावाखाली असते. नेमसर्व्हर एका कार्डमध्ये आहेत: प्रत्येक hostname स्वतःच्या कप्प्यात आहे, क्लिक तो कॉपी करतो, आणि ओळखीच्या DNS पुरवठादाराच्या डेलिगेशन पोर्टलची लिंक कार्डाच्या तळाशी असते. अज्ञात लिंकशिवाय राहतात."
      },
      {
        "q": "सार्वजनिक API आहे का?",
        "a": "होय. GET /api/v1/lookup?q=example.com किंवा POST {\"query\":\"example.com\"}. मर्यादा: २ सेकंदात १ आणि तासात ३०. यशस्वी lookup नंतर पृष्ठ URL /{lang}/{query} होते. lookup टाइमआउट: ५ सेकंद."
      }
    ],
    "appName": "whois",
    "tipsLabel": "लक्षात ठेवा"
  },
  no: {
    "title": "whois — WHOIS / RDAP på nett for domener og IP-er",
    "description": "WHOIS og RDAP på nett: registrar, opprettelses- og utløpsdato, statuser, navneservere og nettverk for et domene eller en IP. Sammendrag og registerets råsvar. Delbare resultatlenker, JSON-nedlasting og et offentlig API.",
    "heading": "WHOIS / RDAP på nett",
    "leadHtml": "Skriv inn et domene eller en IP — få registrar, datoer, statuser, navneservere og nettverk fra registeret.",
    "benefitsTitle": "Hvorfor whois",
    "benefits": [
      "Ett felt for domene eller IP-adresse — typen gjenkjennes automatisk",
      "RDAP først, med whois (port 43) som reserve når RDAP ikke er tilgjengelig",
      "Tydelig sammendrag: registrar eller nettverk, datoer, statuser, navneservere, organisasjon",
      "Rå RDAP-JSON eller whois-tekst med ett klikk, med kopieringsknapp. Del resultat-URL-en, last ned JSON eller kall det offentlige API-et."
    ],
    "howTitle": "Slik bruker du det",
    "howSteps": [
      "Skriv et domene, en URL eller en IP-adresse (CIDR fungerer også).",
      "Trykk «Sjekk» eller Enter.",
      "Les sammendragskortet og merkene: skjulte data, whois-reserve, delvise data.",
      "Åpne «Råsvar» for å kopiere registerets opprinnelige utdata, eller følg «se DNS» for records. Kopier deretter resultatlenken eller last ned JSON."
    ],
    "strongTitle": "Praktiske tips",
    "strongLead": "whois viser registreringsdata, ikke DNS-records.",
    "strongTips": [
      "Skjulte felt er normalt: registre skjuler personopplysninger, og tjenesten forsøker ikke å gjenopprette dem.",
      "Et underdomene reduseres til det registrerbare domenet; for navn som user.github.io er målet github.io.",
      "Private og reserverte IP-adresser slås ikke opp."
    ],
    "usesTitle": "Typisk bruk",
    "uses": [
      "Sjekke registrar og utløpsdato før fornyelse eller flytting",
      "Se hvilke navneservere et domene er delegert til",
      "Finne nettverkseier og adresseområde for en IP-adresse"
    ],
    "faqTitle": "Vanlige spørsmål",
    "faq": [
      {
        "q": "Hva er forskjellen på RDAP og WHOIS?",
        "a": "RDAP er den moderne JSON-protokollen over HTTPS; WHOIS den eldre tekstprotokollen på port 43. Først RDAP, WHOIS bare ved behov. Hvis dataene kommer fra WHOIS, vises merket «Whois-reserve» i sammendraget."
      },
      {
        "q": "Hvorfor er noen felt skjult?",
        "a": "Registrene skjuler personopplysninger (personvern, GDPR). Merket «Skjult» viser det; vi fyller ikke inn fra andre kilder."
      },
      {
        "q": "Er dette det samme som DNS-oppslag?",
        "a": "Nei. WHOIS og RDAP beskriver registrering og delegering. For A, MX, TXT bruk «se DNS» til nslook."
      },
      {
        "q": "Hvordan vises datoer?",
        "a": "Bare tall: dag, måned, år og klokkeslett, i nettleserens tidssone. Hvis utløp er innen ≤ 30 dager eller allerede passert, blir datokortet rødt."
      },
      {
        "q": "Hvordan vises registrar og navnetjenere?",
        "a": "Registrarnavnet forblir tekst; for en kjent registrar står nettstedslenken under navnet. Navnetjenerne står i ett kort: hvert vertsnavn har sin egen celle, et klikk kopierer det, og for en kjent DNS-leverandør står lenken til delegeringsportalen nederst på kortet. Ukjente blir uten lenke."
      },
      {
        "q": "Finnes det et offentlig API?",
        "a": "Ja. GET /api/v1/lookup?q=example.com eller POST {\"query\":\"example.com\"}. Grense: 1 forespørsel / 2 s og 30 / time. Etter vellykket oppslag blir URL-en /{lang}/{query}. Tidsavbrudd for lookup: 5 sekunder."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Husk"
  },
  fa: {
    "title": "whois — WHOIS / RDAP آنلاین برای دامنه‌ها و IPها",
    "description": "WHOIS و RDAP آنلاین: رجیستراگر، تاریخ ایجاد و انقضا، وضعیت‌ها، نام‌سرورها و شبکه برای دامنه یا IP. خلاصه به‌همراه پاسخ خام رجیستری. پیوندهای نتیجه قابل اشتراک، دانلود JSON و API عمومی.",
    "heading": "WHOIS / RDAP آنلاین",
    "leadHtml": "دامنه یا IP را وارد کنید — رجیستراگر، تاریخ‌ها، وضعیت‌ها، نام‌سرورها و شبکه را از رجیستری بگیرید.",
    "benefitsTitle": "چرا whois",
    "benefits": [
      "یک فیلد برای دامنه یا نشانی IP — نوع به‌طور خودکار تشخیص داده می‌شود",
      "اول RDAP، و در صورت در دسترس نبودن، جایگزین whois (پورت ۴۳)",
      "خلاصه روشن: رجیستراگر یا شبکه، تاریخ‌ها، وضعیت‌ها، نام‌سرورها، سازمان",
      "JSON خام RDAP یا متن whois با یک کلیک، همراه با دکمه کپی. نشانی نتیجه را به اشتراک بگذارید، JSON را دانلود کنید یا API عمومی را صدا بزنید."
    ],
    "howTitle": "روش استفاده",
    "howSteps": [
      "یک دامنه، URL یا نشانی IP بنویسید (CIDR هم پذیرفته می‌شود).",
      "«بررسی» را بزنید یا Enter بزنید.",
      "کارت خلاصه و نشان‌ها را بخوانید: داده پنهان، جایگزین whois، داده ناقص.",
      "«پاسخ خام» را باز کنید تا خروجی اصلی رجیستری را کپی کنید، یا برای رکوردها «دیدن DNS» را دنبال کنید. سپس پیوند نتیجه را کپی کنید یا JSON را دانلود کنید."
    ],
    "strongTitle": "نکات کاربردی",
    "strongLead": "whois داده‌های ثبت را نشان می‌دهد، نه رکوردهای DNS.",
    "strongTips": [
      "فیلدهای پنهان عادی هستند: رجیستری‌ها داده‌های شخصی را پنهان می‌کنند و سرویس تلاشی برای بازیابی آن‌ها نمی‌کند.",
      "زیردامنه به دامنه قابل ثبت تقلیل می‌یابد؛ برای نام‌هایی مثل user.github.io هدف github.io است.",
      "نشانی‌های IP خصوصی و رزروشده بررسی نمی‌شوند."
    ],
    "usesTitle": "کاربردهای رایج",
    "uses": [
      "بررسی رجیستراگر و تاریخ انقضا پیش از تمدید یا انتقال",
      "دیدن اینکه دامنه به کدام نام‌سرورها واگذار شده است",
      "یافتن مالک و بازه شبکه برای یک نشانی IP"
    ],
    "faqTitle": "پرسش‌های متداول",
    "faq": [
      {
        "q": "RDAP با WHOIS چه فرقی دارد؟",
        "a": "RDAP پروتکل JSON مدرن روی HTTPS است؛ WHOIS پروتکل متنی قدیمی روی پورت ۴۳. اول RDAP، و WHOIS فقط در صورت نیاز. اگر داده‌ها از WHOIS آمده باشند، در خلاصه نشان «جایگزین whois» دیده می‌شود."
      },
      {
        "q": "چرا بعضی فیلدها پنهان‌اند؟",
        "a": "ثبت‌ها دادهٔ شخصی را پنهان می‌کنند (حریم خصوصی، GDPR). نشان «پنهان» آن را مشخص می‌کند؛ از منبع دیگر پر نمی‌شود."
      },
      {
        "q": "آیا مثل جستجوی DNS است؟",
        "a": "خیر. WHOIS و RDAP ثبت و تفویض را توصیف می‌کنند. برای A، MX، TXT از «مشاهده DNS» به nslook استفاده کنید."
      },
      {
        "q": "تاریخ‌ها چگونه نمایش داده می‌شوند؟",
        "a": "فقط با رقم: روز، ماه، سال و ساعت، در منطقهٔ زمانی مرورگر. اگر انقضا در ≤ ۳۰ روز باشد یا گذشته باشد، کارت تاریخ‌ها قرمز می‌شود."
      },
      {
        "q": "ثبت‌کننده و کارگزارهای نام چگونه نمایش داده می‌شوند؟",
        "a": "نام ثبت‌کننده متن می‌ماند؛ برای ثبت‌کنندهٔ شناخته‌شده پیوند سایت زیر نام است. کارگزاران نام در یک کارت هستند: هر نام میزبان در خانهٔ خودش است، کلیک آن را کپی می‌کند و برای ارائه‌دهندهٔ DNS شناخته‌شده پیوند درگاه تفویض پایین کارت است. ناشناخته‌ها بدون پیوند می‌مانند."
      },
      {
        "q": "آیا API عمومی هست؟",
        "a": "بله. GET /api/v1/lookup?q=example.com یا POST {\"query\":\"example.com\"}. سقف: ۱ درخواست در ۲ ثانیه و ۳۰ در ساعت. پس از lookup موفق نشانی صفحه /{lang}/{query} می‌شود. مهلت lookup: ۵ ثانیه."
      }
    ],
    "appName": "whois",
    "tipsLabel": "به یاد داشته باشید"
  },
  pl: {
    "title": "whois — WHOIS / RDAP online dla domen i IP",
    "description": "WHOIS i RDAP online: rejestrator, daty utworzenia i wygaśnięcia, statusy, serwery nazw i sieć dla domeny lub IP. Podsumowanie oraz surowa odpowiedź rejestru. Linki do wyniku do udostępniania, pobieranie JSON i publiczne API.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Wpisz domenę lub IP — otrzymasz rejestratora, daty, statusy, serwery nazw i sieć z rejestru.",
    "benefitsTitle": "Dlaczego whois",
    "benefits": [
      "Jedno pole dla domeny lub adresu IP — typ jest rozpoznawany automatycznie",
      "Najpierw RDAP, a gdy jest niedostępny — zapasowy whois (port 43)",
      "Przejrzyste podsumowanie: rejestrator lub sieć, daty, statusy, serwery nazw, organizacja",
      "Surowy JSON RDAP lub tekst whois jednym kliknięciem, z przyciskiem kopiowania. Udostępnij URL wyniku, pobierz JSON albo wywołaj publiczne API."
    ],
    "howTitle": "Jak korzystać",
    "howSteps": [
      "Wpisz domenę, adres URL lub adres IP (CIDR też jest akceptowany).",
      "Naciśnij «Sprawdź» lub Enter.",
      "Przeczytaj kartę podsumowania i oznaczenia: ukryte dane, zapasowy whois, dane częściowe.",
      "Otwórz «Surowa odpowiedź», aby skopiować oryginalne dane rejestru, lub przejdź przez «zobacz DNS» do rekordów. Potem skopiuj link do wyniku albo pobierz JSON."
    ],
    "strongTitle": "Praktyczne wskazówki",
    "strongLead": "whois pokazuje dane rejestracyjne, a nie rekordy DNS.",
    "strongTips": [
      "Ukryte pola są normalne: rejestry chronią dane osobowe, a usługa nie próbuje ich odtwarzać.",
      "Poddomena jest sprowadzana do domeny rejestrowalnej; dla nazw takich jak user.github.io celem jest github.io.",
      "Prywatne i zarezerwowane adresy IP nie są sprawdzane."
    ],
    "usesTitle": "Typowe zastosowania",
    "uses": [
      "Sprawdzenie rejestratora i daty wygaśnięcia przed odnowieniem lub transferem",
      "Podgląd serwerów nazw, na które deleguje domena",
      "Znalezienie właściciela i zakresu sieci dla adresu IP"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "Czym RDAP różni się od WHOIS?",
        "a": "RDAP to nowoczesny protokół JSON przez HTTPS; WHOIS starszy tekstowy na porcie 43. Najpierw RDAP, WHOIS tylko gdy trzeba. Jeśli dane pochodzą z WHOIS, w podsumowaniu pojawia się odznaka «Zapasowy whois»."
      },
      {
        "q": "Dlaczego część pól jest ukryta?",
        "a": "Rejestry ukrywają dane osobowe (prywatność, GDPR). Odznaka «Ukryte» to oznacza; nie uzupełniamy z innych źródeł."
      },
      {
        "q": "Czy to to samo co lookup DNS?",
        "a": "Nie. WHOIS i RDAP opisują rejestrację i delegację. Dla A, MX, TXT użyj «zobacz DNS» do nslook."
      },
      {
        "q": "Jak pokazywane są daty?",
        "a": "Tylko cyframi: dzień, miesiąc, rok i godzina, w strefie czasowej przeglądarki. Jeśli wygaśnięcie jest w ≤ 30 dni lub już minęło, karta dat jest czerwona."
      },
      {
        "q": "Jak pokazywani są rejestrator i serwery nazw?",
        "a": "Nazwa rejestratora zostaje tekstem; dla znanego rejestratora link do strony jest pod nazwą. Serwery nazw są w jednym bloku: każdy hostname ma własną komórkę, kliknięcie go kopiuje, a dla znanego dostawcy DNS link do portalu delegacji jest na dole bloku. Nieznani zostają bez linku."
      },
      {
        "q": "Czy jest publiczne API?",
        "a": "Tak. GET /api/v1/lookup?q=example.com albo POST {\"query\":\"example.com\"}. Limit: 1 żądanie / 2 s i 30 / godzinę. Po udanym lookupie adres strony to /{lang}/{query}. Limit czasu lookup: 5 sekund."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Warto pamiętać"
  },
  pt: {
    "title": "whois — WHOIS / RDAP online para domínios e IPs",
    "description": "WHOIS e RDAP online: registrador, datas de criação e expiração, estados, servidores de nomes e rede de um domínio ou IP. Resumo e resposta bruta do registro. Ligações de resultado partilháveis, download JSON e API pública.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Digite um domínio ou IP — veja registrador, datas, estados, servidores de nomes e rede no registro.",
    "benefitsTitle": "Por que whois",
    "benefits": [
      "Um campo para domínio ou endereço IP — o tipo é detectado automaticamente",
      "Primeiro RDAP, com alternativa em whois (porta 43) quando o RDAP está indisponível",
      "Resumo claro: registrador ou rede, datas, estados, servidores de nomes, organização",
      "JSON RDAP ou texto whois bruto com um clique, com botão de copiar. Partilhe o URL do resultado, descarregue JSON ou chame a API pública."
    ],
    "howTitle": "Como usar",
    "howSteps": [
      "Digite um domínio, uma URL ou um endereço IP (CIDR também é aceito).",
      "Clique em «Verificar» ou pressione Enter.",
      "Leia o cartão de resumo e os selos: dados ocultos, alternativa whois, dados parciais.",
      "Abra «Resposta bruta» para copiar a saída original do registro, ou siga «ver DNS» para os registros. Depois copie a ligação do resultado ou descarregue JSON."
    ],
    "strongTitle": "Dicas práticas",
    "strongLead": "O whois mostra dados de registro, não registros DNS.",
    "strongTips": [
      "Campos ocultos são normais: os registros escondem dados pessoais e o serviço não tenta recuperá-los.",
      "Um subdomínio é reduzido ao domínio registrável; para nomes como user.github.io o alvo é github.io.",
      "Endereços IP privados e reservados não são consultados."
    ],
    "usesTitle": "Usos típicos",
    "uses": [
      "Verificar registrador e data de expiração antes de renovar ou transferir",
      "Ver para quais servidores de nomes um domínio está delegado",
      "Encontrar o dono e a faixa de rede de um endereço IP"
    ],
    "faqTitle": "Perguntas frequentes",
    "faq": [
      {
        "q": "Qual a diferença entre RDAP e WHOIS?",
        "a": "RDAP é o protocolo JSON moderno sobre HTTPS; WHOIS o de texto na porta 43. Tentamos RDAP primeiro e só usamos WHOIS se necessário. Se os dados vierem do WHOIS, o resumo mostra o distintivo «Alternativa whois»."
      },
      {
        "q": "Por que alguns campos estão ocultos?",
        "a": "Os registos ocultam dados pessoais (privacidade, GDPR). O distintivo «Oculto» assinala; não preenchemos de outras fontes."
      },
      {
        "q": "É o mesmo que uma consulta DNS?",
        "a": "Não. WHOIS e RDAP descrevem o registo e a delegação. Para A, MX, TXT use «ver DNS» para o nslook."
      },
      {
        "q": "Como são mostradas as datas?",
        "a": "Só números: dia, mês, ano e hora, no fuso do navegador. Se a expiração for em ≤ 30 dias ou já passou, o cartão de datas fica vermelho."
      },
      {
        "q": "Como são mostrados o registrador e os servidores de nomes?",
        "a": "O nome do registrador fica texto; para um registrador conhecido o link do site fica abaixo do nome. Os servidores de nomes ficam num só cartão: cada hostname tem a sua célula, um clique copia-o e, para um fornecedor DNS conhecido, o link do portal de delegação fica no fundo do cartão. Desconhecidos ficam sem link."
      },
      {
        "q": "Existe uma API pública?",
        "a": "Sim. GET /api/v1/lookup?q=example.com ou POST {\"query\":\"example.com\"}. Limite: 1 pedido / 2 s e 30 / hora. Após uma consulta bem-sucedida o URL passa a /{lang}/{query}. Tempo limite do lookup: 5 segundos."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Lembre-se"
  },
  pa: {
    "title": "whois — ਡੋਮੇਨ ਅਤੇ IP ਲਈ ਆਨਲਾਈਨ WHOIS / RDAP",
    "description": "ਆਨਲਾਈਨ WHOIS ਅਤੇ RDAP: ਡੋਮੇਨ ਜਾਂ IP ਦਾ ਰਜਿਸਟਰਾਰ, ਬਣਾਉਣ ਤੇ ਮਿਆਦ ਦੀਆਂ ਤਾਰੀਖਾਂ, ਸਥਿਤੀਆਂ, ਨੇਮਸਰਵਰ ਅਤੇ ਨੈੱਟਵਰਕ। ਸਾਰ ਦੇ ਨਾਲ ਰਜਿਸਟਰੀ ਦਾ ਕੱਚਾ ਜਵਾਬ। ਸਾਂਝੇ ਕੀਤੇ ਜਾ ਸਕਣ ਵਾਲੇ ਨਤੀਜਾ ਲਿੰਕ, JSON ਡਾਊਨਲੋਡ ਅਤੇ ਜਨਤਕ API।",
    "heading": "ਆਨਲਾਈਨ WHOIS / RDAP",
    "leadHtml": "ਡੋਮੇਨ ਜਾਂ IP ਦਰਜ ਕਰੋ — ਰਜਿਸਟਰੀ ਤੋਂ ਰਜਿਸਟਰਾਰ, ਤਾਰੀਖਾਂ, ਸਥਿਤੀਆਂ, ਨੇਮਸਰਵਰ ਅਤੇ ਨੈੱਟਵਰਕ ਪ੍ਰਾਪਤ ਕਰੋ।",
    "benefitsTitle": "whois ਕਿਉਂ",
    "benefits": [
      "ਡੋਮੇਨ ਜਾਂ IP ਪਤੇ ਲਈ ਇੱਕ ਹੀ ਖੇਤਰ — ਕਿਸਮ ਆਪਣੇ-ਆਪ ਪਛਾਣੀ ਜਾਂਦੀ ਹੈ",
      "ਪਹਿਲਾਂ RDAP, ਉਪਲਬਧ ਨਾ ਹੋਣ 'ਤੇ whois (ਪੋਰਟ 43) ਬਦਲ",
      "ਸਪੱਸ਼ਟ ਸਾਰ: ਰਜਿਸਟਰਾਰ ਜਾਂ ਨੈੱਟਵਰਕ, ਤਾਰੀਖਾਂ, ਸਥਿਤੀਆਂ, ਨੇਮਸਰਵਰ, ਸੰਸਥਾ",
      "ਕੱਚਾ RDAP JSON ਜਾਂ whois ਟੈਕਸਟ ਇੱਕ ਕਲਿੱਕ ਨਾਲ, ਕਾਪੀ ਬਟਨ ਸਮੇਤ. ਨਤੀਜਾ URL ਸਾਂਝਾ ਕਰੋ, JSON ਡਾਊਨਲੋਡ ਕਰੋ, ਜਾਂ ਜਨਤਕ API ਕਾਲ ਕਰੋ।"
    ],
    "howTitle": "ਕਿਵੇਂ ਵਰਤਣਾ ਹੈ",
    "howSteps": [
      "ਡੋਮੇਨ, URL ਜਾਂ IP ਪਤਾ ਲਿਖੋ (CIDR ਵੀ ਚੱਲੇਗਾ)।",
      "«ਜਾਂਚੋ» ਦਬਾਓ ਜਾਂ Enter ਦਬਾਓ।",
      "ਸਾਰ ਕਾਰਡ ਅਤੇ ਬੈਜ ਪੜ੍ਹੋ: ਛੁਪਿਆ ਡੇਟਾ, whois ਬਦਲ, ਅੰਸ਼ਕ ਡੇਟਾ।",
      "ਰਜਿਸਟਰੀ ਦਾ ਅਸਲ ਆਉਟਪੁੱਟ ਕਾਪੀ ਕਰਨ ਲਈ «ਕੱਚਾ ਜਵਾਬ» ਖੋਲ੍ਹੋ, ਜਾਂ ਰਿਕਾਰਡਾਂ ਲਈ «DNS ਵੇਖੋ» ਲਿੰਕ 'ਤੇ ਜਾਓ। ਫਿਰ ਨਤੀਜਾ ਲਿੰਕ ਕਾਪੀ ਕਰੋ ਜਾਂ JSON ਡਾਊਨਲੋਡ ਕਰੋ।"
    ],
    "strongTitle": "ਵਿਹਾਰਕ ਸੁਝਾਅ",
    "strongLead": "whois ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਡੇਟਾ ਦਿਖਾਉਂਦਾ ਹੈ, DNS ਰਿਕਾਰਡ ਨਹੀਂ।",
    "strongTips": [
      "ਛੁਪੇ ਖੇਤਰ ਆਮ ਹਨ: ਰਜਿਸਟਰੀਆਂ ਨਿੱਜੀ ਡੇਟਾ ਛੁਪਾਉਂਦੀਆਂ ਹਨ ਅਤੇ ਸੇਵਾ ਉਨ੍ਹਾਂ ਨੂੰ ਮੁੜ ਹਾਸਲ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਨਹੀਂ ਕਰਦੀ।",
      "ਸਬਡੋਮੇਨ ਨੂੰ ਰਜਿਸਟਰ ਹੋਣ ਯੋਗ ਡੋਮੇਨ ਤੱਕ ਘਟਾਇਆ ਜਾਂਦਾ ਹੈ; user.github.io ਵਰਗੇ ਨਾਵਾਂ ਲਈ ਟੀਚਾ github.io ਹੈ।",
      "ਨਿੱਜੀ ਅਤੇ ਰਾਖਵੇਂ IP ਪਤੇ ਨਹੀਂ ਖੋਜੇ ਜਾਂਦੇ।"
    ],
    "usesTitle": "ਆਮ ਵਰਤੋਂ",
    "uses": [
      "ਨਵਿਆਉਣ ਜਾਂ ਟ੍ਰਾਂਸਫਰ ਤੋਂ ਪਹਿਲਾਂ ਰਜਿਸਟਰਾਰ ਅਤੇ ਮਿਆਦ ਜਾਂਚਣਾ",
      "ਵੇਖਣਾ ਕਿ ਡੋਮੇਨ ਕਿਹੜੇ ਨੇਮਸਰਵਰਾਂ ਨੂੰ ਸੌਂਪਿਆ ਗਿਆ ਹੈ",
      "IP ਪਤੇ ਦਾ ਨੈੱਟਵਰਕ ਮਾਲਕ ਅਤੇ ਰੇਂਜ ਲੱਭਣਾ"
    ],
    "faqTitle": "ਅਕਸਰ ਪੁੱਛੇ ਜਾਂਦੇ ਸਵਾਲ",
    "faq": [
      {
        "q": "RDAP ਅਤੇ WHOIS ਵਿੱਚ ਕੀ ਫ਼ਰਕ ਹੈ?",
        "a": "RDAP ਆਧੁਨਿਕ JSON ਪ੍ਰੋਟੋਕਾਲ (HTTPS) ਹੈ; WHOIS ਪੋਰਟ 43 ’ਤੇ ਪੁਰਾਣਾ ਟੈਕਸਟ ਪ੍ਰੋਟੋਕਾਲ। ਪਹਿਲਾਂ RDAP, ਲੋੜ ’ਤੇ WHOIS। ਜੇ ਡਾਟਾ WHOIS ਤੋਂ ਆਇਆ ਹੋਵੇ ਤਾਂ ਸਾਰ ਵਿੱਚ «whois ਬਦਲ» ਬੈਜ ਦਿਸਦਾ ਹੈ।"
      },
      {
        "q": "ਕੁਝ ਖੇਤਰ ਕਿਉਂ ਲੁਕਾਏ ਹਨ?",
        "a": "ਰਜਿਸਟਰੀ ਨਿੱਜੀ ਡਾਟਾ ਲੁਕਾਉਂਦੀ ਹੈ (ਪਰਾਈਵੇਸੀ, GDPR)। «ਲੁਕਾਇਆ» ਬੈਜ ਦੱਸਦਾ ਹੈ; ਹੋਰ ਸਰੋਤਾਂ ਤੋਂ ਨਹੀਂ ਭਰਿਆ ਜਾਂਦਾ।"
      },
      {
        "q": "ਕੀ ਇਹ DNS ਲੁੱਕਅੱਪ ਵਾਂਗ ਹੈ?",
        "a": "ਨਹੀਂ। WHOIS/RDAP ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਡੈਲੀਗੇਸ਼ਨ ਦੱਸਦੇ ਹਨ। A, MX, TXT ਲਈ nslook ’ਤੇ «DNS ਵੇਖੋ» ਵਰਤੋ।"
      },
      {
        "q": "ਤਾਰੀਖਾਂ ਕਿਵੇਂ ਵਿਖਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ?",
        "a": "ਸਿਰਫ਼ ਅੰਕਾਂ ਵਿੱਚ: ਦਿਨ, ਮਹੀਨਾ, ਸਾਲ ਅਤੇ ਸਮਾਂ, ਬ੍ਰਾਊਜ਼ਰ ਟਾਈਮਜ਼ੋਨ ਵਿੱਚ। ਮਿਆਦ ≤ 30 ਦਿਨਾਂ ਵਿੱਚ ਹੋਵੇ ਜਾਂ ਬੀਤ ਚੁੱਕੀ ਹੋਵੇ ਤਾਂ ਤਾਰੀਖ ਕਾਰਡ ਲਾਲ ਹੁੰਦਾ ਹੈ।"
      },
      {
        "q": "ਰਜਿਸਟ੍ਰਾਰ ਅਤੇ ਨੇਮਸਰਵਰ ਕਿਵੇਂ ਵਿਖਾਏ ਜਾਂਦੇ ਹਨ?",
        "a": "ਰਜਿਸਟ੍ਰਾਰ ਦਾ ਨਾਂ ਸਾਦਾ ਟੈਕਸਟ ਰਹਿੰਦਾ ਹੈ; ਜਾਣੇ-ਪਛਾਣੇ ਰਜਿਸਟ੍ਰਾਰ ਦੀ ਸਾਈਟ ਦਾ ਲਿੰਕ ਨਾਂ ਹੇਠਾਂ ਹੁੰਦਾ ਹੈ। ਨੇਮਸਰਵਰ ਇੱਕ ਕਾਰਡ ਵਿੱਚ ਹਨ: ਹਰ hostname ਆਪਣੇ ਖਾਨੇ ਵਿੱਚ ਹੈ, ਕਲਿੱਕ ਉਸਨੂੰ ਕਾਪੀ ਕਰਦਾ ਹੈ, ਅਤੇ ਜਾਣੇ-ਪਛਾਣੇ DNS ਪ੍ਰਦਾਤਾ ਦੇ ਡੈਲੀਗੇਸ਼ਨ ਪੋਰਟਲ ਦਾ ਲਿੰਕ ਕਾਰਡ ਦੇ ਹੇਠਾਂ ਹੁੰਦਾ ਹੈ। ਅਣਜਾਣ ਬਿਨਾਂ ਲਿੰਕ ਰਹਿੰਦੇ ਹਨ।"
      },
      {
        "q": "ਕੀ ਜਨਤਕ API ਹੈ?",
        "a": "ਹਾਂ। GET /api/v1/lookup?q=example.com ਜਾਂ POST {\"query\":\"example.com\"}। ਸੀਮਾ: 2 ਸਕਿੰਟ ਵਿੱਚ 1 ਅਤੇ ਘੰਟੇ ਵਿੱਚ 30। ਸਫਲ lookup ਤੋਂ ਬਾਅਦ ਪੰਨਾ URL /{lang}/{query} ਹੋ ਜਾਂਦਾ ਹੈ। lookup ਟਾਈਮਆਉਟ: 5 ਸਕਿੰਟ।"
      }
    ],
    "appName": "whois",
    "tipsLabel": "ਧਿਆਨ ਰੱਖੋ"
  },
  ro: {
    "title": "whois — WHOIS / RDAP online pentru domenii și IP-uri",
    "description": "WHOIS și RDAP online: registrator, date de creare și expirare, stări, servere de nume și rețea pentru un domeniu sau o IP. Rezumat și răspunsul brut al registrului. Linkuri de rezultat partajabile, descărcare JSON și API public.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Introduceți un domeniu sau o IP — aflați registratorul, datele, stările, serverele de nume și rețeaua din registru.",
    "benefitsTitle": "De ce whois",
    "benefits": [
      "Un singur câmp pentru domeniu sau adresă IP — tipul este detectat automat",
      "Mai întâi RDAP, cu rezervă whois (portul 43) când RDAP nu este disponibil",
      "Rezumat clar: registrator sau rețea, date, stări, servere de nume, organizație",
      "JSON RDAP sau text whois brut cu un clic, cu buton de copiere. Partajați URL-ul rezultatului, descărcați JSON sau apelați API-ul public."
    ],
    "howTitle": "Cum se folosește",
    "howSteps": [
      "Scrieți un domeniu, un URL sau o adresă IP (CIDR este acceptat).",
      "Apăsați «Verifică» sau Enter.",
      "Citiți cardul de rezumat și insignele: date ascunse, rezervă whois, date parțiale.",
      "Deschideți «Răspuns brut» pentru a copia ieșirea originală a registrului sau urmați «vezi DNS» pentru înregistrări. Apoi copiați linkul rezultatului sau descărcați JSON."
    ],
    "strongTitle": "Sfaturi practice",
    "strongLead": "whois arată date de înregistrare, nu înregistrări DNS.",
    "strongTips": [
      "Câmpurile ascunse sunt normale: registrele ascund datele personale, iar serviciul nu încearcă să le recupereze.",
      "Un subdomeniu este redus la domeniul înregistrabil; pentru nume precum user.github.io ținta este github.io.",
      "Adresele IP private și rezervate nu sunt căutate."
    ],
    "usesTitle": "Utilizări tipice",
    "uses": [
      "Verificarea registratorului și a datei de expirare înainte de reînnoire sau transfer",
      "Vizualizarea serverelor de nume către care este delegat un domeniu",
      "Aflarea proprietarului și a intervalului de rețea pentru o adresă IP"
    ],
    "faqTitle": "Întrebări frecvente",
    "faq": [
      {
        "q": "Prin ce diferă RDAP de WHOIS?",
        "a": "RDAP este protocolul JSON modern pe HTTPS; WHOIS cel text pe portul 43. Întâi RDAP, WHOIS doar dacă e nevoie. Dacă datele vin din WHOIS, rezumatul arată insigna «Rezervă whois»."
      },
      {
        "q": "De ce sunt ascunse unele câmpuri?",
        "a": "Registrele ascund date personale (confidențialitate, GDPR). Insigna «Ascuns» marchează; nu completăm din alte surse."
      },
      {
        "q": "Este același lucru cu un lookup DNS?",
        "a": "Nu. WHOIS și RDAP descriu înregistrarea și delegarea. Pentru A, MX, TXT folosiți «vezi DNS» către nslook."
      },
      {
        "q": "Cum sunt afișate datele?",
        "a": "Doar cifre: zi, lună, an și oră, în fusul browserului. Dacă expirarea e în ≤ 30 de zile sau a trecut, cardul de date e roșu."
      },
      {
        "q": "Cum sunt afișați registrarul și serverele de nume?",
        "a": "Numele registrarului rămâne text; pentru un registrar cunoscut linkul site-ului e sub nume. Serverele de nume sunt într-un singur bloc: fiecare hostname are propria celulă, un clic îl copiază, iar pentru un furnizor DNS cunoscut linkul portalului de delegare e jos în bloc. Necunoscuții rămân fără link."
      },
      {
        "q": "Există un API public?",
        "a": "Da. GET /api/v1/lookup?q=example.com sau POST {\"query\":\"example.com\"}. Limită: 1 cerere / 2 s și 30 / oră. După un lookup reușit URL-ul devine /{lang}/{query}. Timeout lookup: 5 secunde."
      }
    ],
    "appName": "whois",
    "tipsLabel": "De reținut"
  },
  ru: {
    "title": "whois — онлайн WHOIS / RDAP для доменов и IP",
    "description": "Онлайн WHOIS и RDAP: регистратор, даты регистрации и обновления цифрами во времени браузера, NS, статусы и сеть. Акцентные карточки, ссылки на известных провайдеров и сырой ответ реестра. Ссылки на результат, скачивание JSON и публичный API.",
    "heading": "Онлайн WHOIS / RDAP",
    "leadHtml": "Введите домен или IP — получите регистратора, даты, статусы, NS и сеть из реестра.",
    "benefitsTitle": "Зачем whois",
    "benefits": [
      "Одно поле для домена или IP — тип определяется автоматически",
      "Сначала RDAP, а если он недоступен — запасной whois (порт 43)",
      "Понятная сводка: регистратор, даты регистрации/обновления/истечения, серверы имён — со ссылками на известных провайдеров",
      "Сырой RDAP JSON или текст whois — в один клик, с кнопкой копирования. Можно поделиться ссылкой на результат, скачать JSON или вызвать публичный API."
    ],
    "howTitle": "Как пользоваться",
    "howSteps": [
      "Введите домен, URL или IP-адрес (CIDR тоже подойдёт).",
      "Нажмите «Проверить» или Enter.",
      "Посмотрите три блока сводки (регистратор, даты, серверы имён), бейджи и остальные поля.",
      "Откройте «Сырой ответ», чтобы скопировать исходный вывод реестра, или перейдите по ссылке «посмотреть DNS». Затем скопируйте ссылку на результат или скачайте JSON."
    ],
    "strongTitle": "Практические советы",
    "strongLead": "whois показывает регистрационные данные, а не DNS-записи.",
    "strongTips": [
      "Скрытые поля — норма: реестры прячут персональные данные, а сервис не пытается их восстановить.",
      "Поддомен приводится к регистрируемому домену; для имён вроде user.github.io целью будет github.io. IDN переводятся в punycode.",
      "Частные и зарезервированные IP не проверяются. На сервере запросы не хранятся — только короткий кэш в памяти. Недавние проверки остаются в этом браузере."
    ],
    "usesTitle": "Типичные сценарии",
    "uses": [
      "Проверка регистратора и даты окончания перед продлением или переносом",
      "Выяснить, на какие серверы имён делегирован домен",
      "Найти владельца сети и диапазон для IP-адреса"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "Чем RDAP отличается от WHOIS?",
        "a": "RDAP — современный протокол с JSON поверх HTTPS, WHOIS — текстовый протокол на порту 43. Сервис сначала пробует RDAP и переходит на WHOIS только при необходимости (нет записи в bootstrap, сбой или таймаут RDAP). Если данные взяты из WHOIS, в сводке появляется бейдж «Fallback на whois»."
      },
      {
        "q": "Почему часть полей скрыта?",
        "a": "Реестры скрывают персональные данные (приватность, GDPR). Бейдж «Скрыто» это отмечает, а из других источников ничего не подставляется."
      },
      {
        "q": "Это то же, что DNS-lookup?",
        "a": "Нет. WHOIS и RDAP описывают регистрацию и делегирование. Для A, MX, TXT и других записей откройте ссылку «посмотреть DNS» на nslook."
      },
      {
        "q": "Как показываются даты?",
        "a": "Только цифрами: день, месяц, год и время, в часовом поясе браузера. Если до истечения ≤ 30 дней или срок уже прошёл, блок дат подсвечивается красным с предупреждением."
      },
      {
        "q": "Как показаны регистратор и серверы имён?",
        "a": "Имя регистратора — обычный текст; для известного регистратора ссылка на сайт стоит ниже имени. Серверы имён в одном блоке: каждый hostname в своей ячейке, клик копирует его, для известного DNS-провайдера ссылка на портал делегирования стоит внизу блока. Неизвестные — без ссылки."
      },
      {
        "q": "Есть ли публичный API?",
        "a": "Да. GET /api/v1/lookup?q=example.com или POST {\"query\":\"example.com\"}. Лимит: 1 запрос / 2 с и 30 / час. После успешной проверки адрес страницы становится /{lang}/{query}. Таймаут lookup: 5 секунд."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Имейте в виду"
  },
  es: {
    "title": "whois — WHOIS / RDAP en línea para dominios e IP",
    "description": "WHOIS y RDAP en línea: registrador, fechas de registro y actualización en cifras y la zona del navegador, servidores de nombres, estados y red. Tarjetas destacadas, enlaces a proveedores conocidos y respuesta en bruto. Enlaces al resultado, descarga JSON y API pública.",
    "heading": "WHOIS / RDAP en línea",
    "leadHtml": "Introduzca un dominio o IP — obtenga registrador, fechas, estados, servidores de nombres y red del registro.",
    "benefitsTitle": "Por qué whois",
    "benefits": [
      "Un solo campo para dominio o dirección IP — el tipo se detecta solo",
      "Primero RDAP y, si no está disponible, respaldo en whois (puerto 43)",
      "Resumen claro: registrador, fechas de registro/actualización/caducidad, servidores de nombres — con enlaces a proveedores conocidos",
      "JSON RDAP o texto whois en bruto a un clic, con copia. Comparta la URL del resultado, descargue JSON o use la API pública."
    ],
    "howTitle": "Cómo usarlo",
    "howSteps": [
      "Escriba un dominio, una URL o una dirección IP (también se admite CIDR).",
      "Pulse «Comprobar» o Enter.",
      "Revise las tres tarjetas (registrador, fechas, servidores de nombres), las insignias y el resto del resumen.",
      "Abra «Respuesta sin procesar» para copiar la salida original del registro, o siga «ver DNS» para los registros. Luego copie el enlace del resultado o descargue JSON."
    ],
    "strongTitle": "Consejos prácticos",
    "strongLead": "whois muestra datos de registro, no registros DNS.",
    "strongTips": [
      "Los campos ocultos son normales: los registros ocultan datos personales; el servicio no los recupera.",
      "Un subdominio se reduce al dominio registrable; para user.github.io el destino es github.io. Los IDN pasan a punycode.",
      "Las IP privadas y reservadas no se consultan. El servidor no guarda las consultas: solo una caché breve en memoria. Las consultas recientes permanecen en este navegador."
    ],
    "usesTitle": "Usos típicos",
    "uses": [
      "Comprobar registrador y fecha de caducidad antes de renovar o transferir",
      "Ver a qué servidores de nombres está delegado un dominio",
      "Encontrar el titular y el rango de red de una IP"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "¿Qué diferencia hay entre RDAP y WHOIS?",
        "a": "RDAP es el protocolo JSON moderno sobre HTTPS; WHOIS el de texto en el puerto 43. El servicio prueba RDAP primero y solo usa WHOIS si hace falta. Si los datos vienen de WHOIS, el resumen muestra la insignia «Respaldo whois»."
      },
      {
        "q": "¿Por qué algunos campos están ocultos?",
        "a": "Los registros ocultan datos personales (privacidad, GDPR). La insignia «Oculto» lo marca; no se rellena desde otras fuentes."
      },
      {
        "q": "¿Es lo mismo que una consulta DNS?",
        "a": "No. WHOIS y RDAP describen el registro y la delegación. Para A, MX, TXT use «ver DNS» hacia nslook."
      },
      {
        "q": "¿Cómo se muestran las fechas?",
        "a": "Solo cifras: día, mes, año y hora, en la zona horaria del navegador. Si la caducidad es en ≤ 30 días o ya pasó, la tarjeta de fechas se marca en rojo."
      },
      {
        "q": "¿Cómo se muestran el registrador y los servidores de nombres?",
        "a": "El nombre del registrador queda como texto; si el registrador es conocido, el enlace al sitio va debajo del nombre. Los servidores de nombres van en un solo bloque: cada hostname está en su propia celda, un clic lo copia y, si el proveedor DNS es conocido, el enlace al portal de delegación va al final del bloque. Los desconocidos quedan sin enlace."
      },
      {
        "q": "¿Hay una API pública?",
        "a": "Sí. GET /api/v1/lookup?q=example.com o POST {\"query\":\"example.com\"}. Límite: 1 solicitud / 2 s y 30 / hora. Tras una consulta correcta la URL pasa a /{lang}/{query}. Tiempo máximo de lookup: 5 segundos."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Tenga en cuenta"
  },
  sv: {
    "title": "whois — WHOIS / RDAP online för domäner och IP",
    "description": "WHOIS och RDAP online: registrar, skapande- och utgångsdatum, statusar, namnservrar och nätverk för en domän eller IP. Sammanfattning och registrets råsvar. Delbara resultatlänkar, JSON-nedladdning och ett publikt API.",
    "heading": "WHOIS / RDAP online",
    "leadHtml": "Ange en domän eller IP — få registrar, datum, statusar, namnservrar och nätverk från registret.",
    "benefitsTitle": "Varför whois",
    "benefits": [
      "Ett fält för domän eller IP-adress — typen känns igen automatiskt",
      "Först RDAP, med whois (port 43) som reserv när RDAP inte är tillgängligt",
      "Tydlig sammanfattning: registrar eller nätverk, datum, statusar, namnservrar, organisation",
      "Rå RDAP-JSON eller whois-text med ett klick, med kopieringsknapp. Dela resultat-URL:en, ladda ner JSON eller anropa det publika API:et."
    ],
    "howTitle": "Så använder du det",
    "howSteps": [
      "Skriv en domän, en URL eller en IP-adress (CIDR fungerar också).",
      "Tryck på «Kontrollera» eller Enter.",
      "Läs sammanfattningskortet och märkena: dolda data, whois-reserv, delvis data.",
      "Öppna «Råsvar» för att kopiera registrets originalutdata, eller följ «visa DNS» för records. Kopiera sedan resultatlänken eller ladda ner JSON."
    ],
    "strongTitle": "Praktiska tips",
    "strongLead": "whois visar registreringsdata, inte DNS-records.",
    "strongTips": [
      "Dolda fält är normalt: register döljer personuppgifter och tjänsten försöker inte återskapa dem.",
      "En underdomän kortas till den registrerbara domänen; för namn som user.github.io är målet github.io.",
      "Privata och reserverade IP-adresser slås inte upp."
    ],
    "usesTitle": "Vanliga användningar",
    "uses": [
      "Kontrollera registrar och utgångsdatum före förnyelse eller flytt",
      "Se vilka namnservrar en domän är delegerad till",
      "Hitta nätverksägare och adressintervall för en IP-adress"
    ],
    "faqTitle": "Vanliga frågor",
    "faq": [
      {
        "q": "Vad skiljer RDAP från WHOIS?",
        "a": "RDAP är det moderna JSON-protokollet över HTTPS; WHOIS det äldre textprotokollet på port 43. Först RDAP, WHOIS bara vid behov. Om uppgifterna kommer från WHOIS visas märket «Whois-reserv» i sammanfattningen."
      },
      {
        "q": "Varför är vissa fält dolda?",
        "a": "Registren döljer personuppgifter (integritet, GDPR). Märket «Dolt» visar det; vi fyller inte i från andra källor."
      },
      {
        "q": "Är detta samma sak som DNS-uppslag?",
        "a": "Nej. WHOIS och RDAP beskriver registrering och delegering. För A, MX, TXT använd «visa DNS» till nslook."
      },
      {
        "q": "Hur visas datum?",
        "a": "Bara siffror: dag, månad, år och klockslag, i webbläsarens tidszon. Om utgången är inom ≤ 30 dagar eller redan passerat blir datumkortet rött."
      },
      {
        "q": "Hur visas registrar och namnservrar?",
        "a": "Registrarnamnet förblir text; för en känd registrar står webbplatslänken under namnet. Namnservrarna står i ett kort: varje värdnamn har en egen cell, ett klick kopierar det, och för en känd DNS-leverantör står länken till delegeringsportalen längst ner på kortet. Okända blir utan länk."
      },
      {
        "q": "Finns det ett publikt API?",
        "a": "Ja. GET /api/v1/lookup?q=example.com eller POST {\"query\":\"example.com\"}. Gräns: 1 begäran / 2 s och 30 / timme. Efter lyckad lookup blir URL:en /{lang}/{query}. Tidsgräns för lookup: 5 sekunder."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Bra att veta"
  },
  ta: {
    "title": "whois — டொமைன்கள் மற்றும் IP க்கான ஆன்லைன் WHOIS / RDAP",
    "description": "ஆன்லைன் WHOIS மற்றும் RDAP: டொமைன் அல்லது IP இன் பதிவாளர், உருவாக்கம் மற்றும் காலாவதி தேதிகள், நிலைகள், பெயர்சர்வர்கள், நெட்வொர்க். சுருக்கத்துடன் பதிவகத்தின் மூல பதில். பகிரக்கூடிய முடிவு இணைப்புகள், JSON பதிவிறக்கம் மற்றும் பொது API.",
    "heading": "ஆன்லைன் WHOIS / RDAP",
    "leadHtml": "டொமைன் அல்லது IP ஐ உள்ளிடவும் — பதிவகத்திலிருந்து பதிவாளர், தேதிகள், நிலைகள், பெயர்சர்வர்கள், நெட்வொர்க் பெறுங்கள்.",
    "benefitsTitle": "ஏன் whois",
    "benefits": [
      "டொமைன் அல்லது IP முகவரிக்கு ஒரே புலம் — வகை தானாக கண்டறியப்படும்",
      "முதலில் RDAP, கிடைக்கவில்லை எனில் whois (போர்ட் 43) மாற்று",
      "தெளிவான சுருக்கம்: பதிவாளர் அல்லது நெட்வொர்க், தேதிகள், நிலைகள், பெயர்சர்வர்கள், அமைப்பு",
      "மூல RDAP JSON அல்லது whois உரை ஒரே கிளிக்கில், நகலெடுக்கும் பொத்தானுடன். முடிவு URL-ஐப் பகிரவும், JSON-ஐப் பதிவிறக்கவும் அல்லது பொது API-ஐ அழைக்கவும்."
    ],
    "howTitle": "பயன்படுத்துவது எப்படி",
    "howSteps": [
      "டொமைன், URL அல்லது IP முகவரியை உள்ளிடவும் (CIDR யும் ஏற்கப்படும்).",
      "«சரிபார்» ஐ அழுத்தவும் அல்லது Enter அழுத்தவும்.",
      "சுருக்க அட்டை மற்றும் பேட்ஜ்களைப் படியுங்கள்: மறைக்கப்பட்ட தரவு, whois மாற்று, பகுதி தரவு.",
      "பதிவகத்தின் அசல் வெளியீட்டை நகலெடுக்க «மூல பதில்» ஐத் திறக்கவும், அல்லது பதிவுகளுக்கு «DNS ஐப் பார்» இணைப்பைப் பின்பற்றவும். பிறகு முடிவு இணைப்பை நகலெடுக்கவும் அல்லது JSON-ஐப் பதிவிறக்கவும்."
    ],
    "strongTitle": "நடைமுறை குறிப்புகள்",
    "strongLead": "whois பதிவு தரவைக் காட்டும், DNS பதிவுகளை அல்ல.",
    "strongTips": [
      "மறைக்கப்பட்ட புலங்கள் இயல்பானவை: பதிவகங்கள் தனிப்பட்ட தரவை மறைக்கும்; சேவை அவற்றை மீட்க முயலாது.",
      "துணைடொமைன் பதிவு செய்யக்கூடிய டொமைனாகச் சுருக்கப்படும்; user.github.io போன்ற பெயர்களுக்கு இலக்கு github.io.",
      "தனிப்பட்ட மற்றும் ஒதுக்கப்பட்ட IP முகவரிகள் தேடப்படாது."
    ],
    "usesTitle": "பொதுவான பயன்பாடுகள்",
    "uses": [
      "புதுப்பித்தல் அல்லது மாற்றத்திற்கு முன் பதிவாளர் மற்றும் காலாவதி தேதியை சரிபார்த்தல்",
      "டொமைன் எந்த பெயர்சர்வர்களுக்கு ஒப்படைக்கப்பட்டது என்பதைப் பார்த்தல்",
      "IP முகவரியின் நெட்வொர்க் உரிமையாளர் மற்றும் வரம்பைக் கண்டறிதல்"
    ],
    "faqTitle": "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    "faq": [
      {
        "q": "RDAP க்கும் WHOIS க்கும் என்ன வேறுபாடு?",
        "a": "RDAP என்பது HTTPS மீதான நவீன JSON நெறிமுறை; WHOIS போர்ட் 43 இல் உள்ள பழைய உரை நெறிமுறை. முதலில் RDAP, தேவைப்பட்டால் WHOIS. தரவு WHOIS இலிருந்து வந்தால் சுருக்கத்தில் «whois மாற்று» பேட்ஜ் காட்டப்படும்."
      },
      {
        "q": "சில புலங்கள் ஏன் மறைக்கப்படுகின்றன?",
        "a": "பதிவேடுகள் தனிப்பட்ட தரவை மறைக்கின்றன (தனியுரிமை, GDPR). «மறைக்கப்பட்டது» பேட்ஜ் காட்டுகிறது; பிற மூலங்களில் இருந்து நிரப்பப்படாது."
      },
      {
        "q": "இது DNS தேடலைப் போன்றதா?",
        "a": "இல்லை. WHOIS/RDAP பதிவு மற்றும் ஒப்படைப்பை விவரிக்கும். A, MX, TXT க்கு nslook இல் «DNS காண்» பயன்படுத்தவும்."
      },
      {
        "q": "தேதிகள் எப்படி காட்டப்படுகின்றன?",
        "a": "எண்களால் மட்டும்: நாள், மாதம், ஆண்டு மற்றும் நேரம், உலாவி நேர மண்டலத்தில். காலாவதி ≤ 30 நாட்களில் இருந்தால் அல்லது கடந்துவிட்டால் தேதி அட்டை சிவப்பாகும்."
      },
      {
        "q": "பதிவாளரும் பெயர் சேவையகங்களும் எப்படி காட்டப்படுகின்றன?",
        "a": "பதிவாளர் பெயர் உரையாகவே இருக்கும்; அறியப்பட்ட பதிவாளருக்கு தள இணைப்பு பெயருக்குக் கீழே இருக்கும். பெயர் சேவையகங்கள் ஒரு அட்டையில்: ஒவ்வொரு hostname-உம் தனி கலத்தில் இருக்கும், கிளிக் அதை நகலெடுக்கும், அறியப்பட்ட DNS வழங்குநருக்கு ஒப்படைப்பு போர்டல் இணைப்பு அட்டையின் கீழே இருக்கும். அறியாதவற்றுக்கு இணைப்பு இல்லை."
      },
      {
        "q": "பொது API உள்ளதா?",
        "a": "ஆம். GET /api/v1/lookup?q=example.com அல்லது POST {\"query\":\"example.com\"}. வரம்பு: 2 வினாடியில் 1, மணிக்கு 30. வெற்றிகரமான lookup-க்குப் பிறகு பக்க URL /{lang}/{query} ஆகும். lookup காலக்கெடு: 5 வினாடிகள்."
      }
    ],
    "appName": "whois",
    "tipsLabel": "நினைவில் கொள்ளுங்கள்"
  },
  te: {
    "title": "whois — డొమైన్లు మరియు IPల కోసం ఆన్‌లైన్ WHOIS / RDAP",
    "description": "ఆన్‌లైన్ WHOIS మరియు RDAP: డొమైన్ లేదా IP యొక్క రిజిస్ట్రార్, సృష్టి మరియు గడువు తేదీలు, స్థితులు, నేమ్‌సర్వర్లు, నెట్‌వర్క్. సారాంశంతో పాటు రిజిస్ట్రీ ముడి సమాధానం. షేర్ చేయదగిన ఫలిత లింక్‌లు, JSON డౌన్‌లోడ్ మరియు పబ్లిక్ API.",
    "heading": "ఆన్‌లైన్ WHOIS / RDAP",
    "leadHtml": "డొమైన్ లేదా IP నమోదు చేయండి — రిజిస్ట్రీ నుండి రిజిస్ట్రార్, తేదీలు, స్థితులు, నేమ్‌సర్వర్లు, నెట్‌వర్క్ పొందండి.",
    "benefitsTitle": "whois ఎందుకు",
    "benefits": [
      "డొమైన్ లేదా IP చిరునామాకు ఒకే ఫీల్డ్ — రకం ఆటోమేటిక్‌గా గుర్తించబడుతుంది",
      "ముందుగా RDAP, అందుబాటులో లేకపోతే whois (పోర్ట్ 43) ప్రత్యామ్నాయం",
      "స్పష్టమైన సారాంశం: రిజిస్ట్రార్ లేదా నెట్‌వర్క్, తేదీలు, స్థితులు, నేమ్‌సర్వర్లు, సంస్థ",
      "ముడి RDAP JSON లేదా whois టెక్స్ట్ ఒక్క క్లిక్‌తో, కాపీ బటన్‌తో. ఫలిత URLను షేర్ చేయండి, JSON డౌన్‌లోడ్ చేయండి, లేదా పబ్లిక్ APIని కాల్ చేయండి."
    ],
    "howTitle": "ఎలా ఉపయోగించాలి",
    "howSteps": [
      "డొమైన్, URL లేదా IP చిరునామా టైప్ చేయండి (CIDR కూడా చెల్లుతుంది).",
      "«తనిఖీ చేయి» నొక్కండి లేదా Enter నొక్కండి.",
      "సారాంశ కార్డ్ మరియు బ్యాడ్జ్‌లు చదవండి: దాచిన డేటా, whois ప్రత్యామ్నాయం, పాక్షిక డేటా.",
      "రిజిస్ట్రీ అసలు అవుట్‌పుట్ కాపీ చేయడానికి «ముడి సమాధానం» తెరవండి, లేదా రికార్డుల కోసం «DNS చూడండి» లింక్‌కు వెళ్లండి. తర్వాత ఫలిత లింక్‌ను కాపీ చేయండి లేదా JSONను డౌన్‌లోడ్ చేయండి."
    ],
    "strongTitle": "ఆచరణాత్మక చిట్కాలు",
    "strongLead": "whois నమోదు డేటాను చూపుతుంది, DNS రికార్డులను కాదు.",
    "strongTips": [
      "దాచిన ఫీల్డ్‌లు సాధారణమే: రిజిస్ట్రీలు వ్యక్తిగత డేటాను దాచిపెడతాయి, సేవ వాటిని తిరిగి పొందడానికి ప్రయత్నించదు.",
      "సబ్‌డొమైన్‌ను నమోదు చేయదగిన డొమైన్‌కు కుదిస్తారు; user.github.io వంటి పేర్లకు లక్ష్యం github.io.",
      "ప్రైవేట్ మరియు రిజర్వ్ చేసిన IP చిరునామాలను శోధించము."
    ],
    "usesTitle": "సాధారణ వినియోగాలు",
    "uses": [
      "పునరుద్ధరణ లేదా బదిలీకి ముందు రిజిస్ట్రార్ మరియు గడువు తేదీ తనిఖీ",
      "డొమైన్ ఏ నేమ్‌సర్వర్లకు అప్పగించబడిందో చూడటం",
      "IP చిరునామా నెట్‌వర్క్ యజమాని మరియు పరిధిని కనుగొనడం"
    ],
    "faqTitle": "తరచు అడిగే ప్రశ్నలు",
    "faq": [
      {
        "q": "RDAP మరియు WHOIS మధ్య తేడా ఏమిటి?",
        "a": "RDAP అనేది HTTPSపై ఆధునిక JSON ప్రోటోకాల్; WHOIS పోర్ట్ 43పై పాత టెక్స్ట్ ప్రోటోకాల్. ముందు RDAP, అవసరమైతే WHOIS. డేటా WHOIS నుంచి వస్తే సారాంశంలో «whois ప్రత్యామ్నాయం» బ్యాడ్జ్ కనిపిస్తుంది."
      },
      {
        "q": "కొన్ని ఫీల్డ్‌లు ఎందుకు దాచబడతాయి?",
        "a": "రిజిస్ట్రీలు వ్యక్తిగత డేటాను దాస్తాయి (గోప్యత, GDPR). «దాచబడింది» బ్యాడ్జ్ చూపిస్తుంది; ఇతర వనరుల నుంచి నింపబడదు."
      },
      {
        "q": "ఇది DNS లుకప్ లాంటిదేనా?",
        "a": "కాదు. WHOIS/RDAP నమోదు మరియు డెలిగేషన్‌ను వివరిస్తాయి. A, MX, TXT కోసం nslookలో «DNS చూడండి» వాడండి."
      },
      {
        "q": "తేదీలు ఎలా చూపబడతాయి?",
        "a": "అంకెలతో మాత్రమే: రోజు, నెల, సంవత్సరం మరియు సమయం, బ్రౌజర్ టైమ్‌జోన్‌లో. గడువు ≤ 30 రోజుల్లో ఉంటే లేదా దాటిపోతే తేదీ కార్డు ఎరుపు అవుతుంది."
      },
      {
        "q": "రిజిస్ట్రార్ మరియు నేమ్‌సర్వర్లు ఎలా చూపబడతాయి?",
        "a": "రిజిస్ట్రార్ పేరు సాధారణ టెక్స్ట్‌గా ఉంటుంది; తెలిసిన రిజిస్ట్రార్‌కు సైట్ లింక్ పేరు కింద ఉంటుంది. నేమ్‌సర్వర్లు ఒక కార్డులో ఉంటాయి: ప్రతి hostname తన సెల్‌లో ఉంటుంది, క్లిక్ దాన్ని కాపీ చేస్తుంది, తెలిసిన DNS ప్రొవైడర్‌కు డెలిగేషన్ పోర్టల్ లింక్ కార్డు కింద ఉంటుంది. తెలియనివి లింక్ లేకుండా ఉంటాయి."
      },
      {
        "q": "పబ్లిక్ API ఉందా?",
        "a": "అవును. GET /api/v1/lookup?q=example.com లేదా POST {\"query\":\"example.com\"}. పరిమితి: 2 సెకన్లకు 1 మరియు గంటకు 30. విజయవంతమైన lookup తర్వాత పేజీ URL /{lang}/{query} అవుతుంది. lookup గడువు: 5 సెకన్లు."
      }
    ],
    "appName": "whois",
    "tipsLabel": "గుర్తుంచుకోండి"
  },
  tr: {
    "title": "whois — alan adları ve IP'ler için çevrimiçi WHOIS / RDAP",
    "description": "Çevrimiçi WHOIS ve RDAP: bir alan adı veya IP için kayıt kuruluşu, oluşturma ve bitiş tarihleri, durumlar, ad sunucuları ve ağ. Özet ve sicilin ham yanıtı. Paylaşılabilir sonuç bağlantıları, JSON indirme ve genel API.",
    "heading": "Çevrimiçi WHOIS / RDAP",
    "leadHtml": "Alan adı veya IP girin — kayıt kuruluşunu, tarihleri, durumları, ad sunucularını ve ağı sicilden alın.",
    "benefitsTitle": "Neden whois",
    "benefits": [
      "Alan adı veya IP adresi için tek alan — tür otomatik algılanır",
      "Önce RDAP, kullanılamazsa whois (43. port) yedeği",
      "Net özet: kayıt kuruluşu veya ağ, tarihler, durumlar, ad sunucuları, kuruluş",
      "Ham RDAP JSON veya whois metni tek tıkla, kopyala düğmesiyle. Sonuç URL’sini paylaşın, JSON indirin veya genel API’yi çağırın."
    ],
    "howTitle": "Nasıl kullanılır",
    "howSteps": [
      "Bir alan adı, URL veya IP adresi yazın (CIDR de kabul edilir).",
      "«Kontrol et»e basın veya Enter'a basın.",
      "Özet kartını ve rozetleri okuyun: gizlenen veri, whois yedeği, kısmi veri.",
      "Sicilin özgün çıktısını kopyalamak için «Ham yanıt»ı açın veya kayıtlar için «DNS'i gör» bağlantısını izleyin. Ardından sonuç bağlantısını kopyalayın veya JSON indirin."
    ],
    "strongTitle": "Pratik ipuçları",
    "strongLead": "whois kayıt verilerini gösterir, DNS kayıtlarını değil.",
    "strongTips": [
      "Gizlenen alanlar normaldir: siciller kişisel verileri saklar, hizmet bunları geri getirmeye çalışmaz.",
      "Alt alan adı kaydedilebilir alan adına indirgenir; user.github.io gibi adlarda hedef github.io olur.",
      "Özel ve ayrılmış IP adresleri sorgulanmaz."
    ],
    "usesTitle": "Tipik kullanımlar",
    "uses": [
      "Yenileme veya transfer öncesi kayıt kuruluşunu ve bitiş tarihini kontrol etmek",
      "Bir alan adının hangi ad sunucularına devredildiğini görmek",
      "Bir IP adresinin ağ sahibini ve aralığını bulmak"
    ],
    "faqTitle": "SSS",
    "faq": [
      {
        "q": "RDAP ile WHOIS arasındaki fark nedir?",
        "a": "RDAP, HTTPS üzerinden modern JSON protokolüdür; WHOIS 43. porttaki eski metin protokolüdür. Önce RDAP, gerekirse WHOIS. Veriler WHOIS’ten geldiyse özette «whois yedeği» rozeti görünür."
      },
      {
        "q": "Bazı alanlar neden gizli?",
        "a": "Siciller kişisel verileri gizler (gizlilik, GDPR). «Gizli» rozeti bunu gösterir; başka kaynaklardan doldurulmaz."
      },
      {
        "q": "Bu bir DNS sorgusuyla aynı mı?",
        "a": "Hayır. WHOIS ve RDAP kayıt ve yetkilendirmeyi anlatır. A, MX, TXT için nslook’taki «DNS’e bak» bağlantısını kullanın."
      },
      {
        "q": "Tarihler nasıl gösterilir?",
        "a": "Yalnızca rakamlarla: gün, ay, yıl ve saat, tarayıcı saat diliminde. Süre ≤ 30 gün içindeyse veya geçmişse tarih kartı kırmızı olur."
      },
      {
        "q": "Kayıt şirketi ve ad sunucuları nasıl gösterilir?",
        "a": "Kayıt şirketi adı metin kalır; bilinen kayıt şirketinde site bağlantısı adın altındadır. Ad sunucuları tek kartta: her hostname kendi hücresinde durur, tıklama onu kopyalar, bilinen DNS sağlayıcısında yetkilendirme portalı bağlantısı kartın altındadır. Bilinmeyenlerde bağlantı yoktur."
      },
      {
        "q": "Herkese açık API var mı?",
        "a": "Evet. GET /api/v1/lookup?q=example.com veya POST {\"query\":\"example.com\"}. Sınır: 2 sn’de 1 ve saatte 30. Başarılı lookup sonrası sayfa URL’si /{lang}/{query} olur. Lookup zaman aşımı: 5 saniye."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Unutmayın"
  },
  uk: {
    "title": "whois — онлайн WHOIS / RDAP для доменів та IP",
    "description": "Онлайн WHOIS і RDAP: реєстратор, дати реєстрації та оновлення цифрами в часі браузера, NS, статуси й мережа. Акцентні картки, посилання на відомих провайдерів і сира відповідь реєстру. Посилання на результат, завантаження JSON і публічний API.",
    "heading": "Онлайн WHOIS / RDAP",
    "leadHtml": "Введіть домен або IP — отримайте реєстратора, дати, статуси, NS і мережу з реєстру.",
    "benefitsTitle": "Навіщо whois",
    "benefits": [
      "Одне поле для домену або IP — тип визначається автоматично",
      "Спочатку RDAP, а якщо він недоступний — запасний whois (порт 43)",
      "Зрозуміле зведення: реєстратор, дати реєстрації/оновлення/закінчення, сервери імен — з посиланнями на відомих провайдерів",
      "Сирий RDAP JSON або текст whois — в один клік, з кнопкою копіювання. Можна поділитися посиланням на результат, завантажити JSON або викликати публічний API."
    ],
    "howTitle": "Як користуватися",
    "howSteps": [
      "Введіть домен, URL або IP-адресу (CIDR також підійде).",
      "Натисніть «Перевірити» або Enter.",
      "Перегляньте три блоки зведення (реєстратор, дати, сервери імен), бейджі та інші поля.",
      "Відкрийте «Сира відповідь», щоб скопіювати вихідний вивід реєстру, або перейдіть за посиланням «переглянути DNS». Потім скопіюйте посилання на результат або завантажте JSON."
    ],
    "strongTitle": "Практичні поради",
    "strongLead": "whois показує реєстраційні дані, а не DNS-записи.",
    "strongTips": [
      "Приховані поля — норма: реєстри ховають персональні дані, сервіс не намагається їх відновити.",
      "Піддомен зводиться до реєстрованого домену; для імен на кшталт user.github.io ціллю буде github.io. IDN перетворюються на punycode.",
      "Приватні й зарезервовані IP не перевіряються. На сервері запити не зберігаються — лише короткий кеш у пам’яті. Нещодавні перевірки лишаються в цьому браузері."
    ],
    "usesTitle": "Типові сценарії",
    "uses": [
      "Перевірка реєстратора й дати закінчення перед продовженням або перенесенням",
      "З'ясувати, на які сервери імен делеговано домен",
      "Знайти власника мережі та діапазон для IP-адреси"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "Чим RDAP відрізняється від WHOIS?",
        "a": "RDAP — сучасний протокол з JSON через HTTPS, WHOIS — текстовий протокол на порту 43. Сервіс спочатку пробує RDAP і переходить на WHOIS лише за потреби. Якщо дані взято з WHOIS, у зведенні з’являється бейдж «Fallback на whois»."
      },
      {
        "q": "Чому частина полів прихована?",
        "a": "Реєстри ховають персональні дані (приватність, GDPR). Бейдж «Приховано» це позначає, з інших джерел нічого не підставляється."
      },
      {
        "q": "Це те саме, що DNS-lookup?",
        "a": "Ні. WHOIS і RDAP описують реєстрацію та делегування. Для A, MX, TXT відкрийте «подивитися DNS» на nslook."
      },
      {
        "q": "Як показуються дати?",
        "a": "Лише цифрами: день, місяць, рік і час, у часовому поясі браузера. Якщо до закінчення ≤ 30 днів або строк минув, блок дат підсвічується червоним."
      },
      {
        "q": "Як показано реєстратора і сервери імен?",
        "a": "Ім’я реєстратора — звичайний текст; для відомого реєстратора посилання на сайт стоїть під ім’ям. Сервери імен — в одному блоці: кожен hostname у своїй комірці, клік копіює його, для відомого DNS-провайдера посилання на портал делегування стоїть внизу блоку. Невідомі — без посилання."
      },
      {
        "q": "Чи є публічний API?",
        "a": "Так. GET /api/v1/lookup?q=example.com або POST {\"query\":\"example.com\"}. Ліміт: 1 запит / 2 с і 30 / годину. Після успішної перевірки адреса сторінки стає /{lang}/{query}. Таймаут lookup: 5 секунд."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Майте на увазі"
  },
  vi: {
    "title": "whois — tra cứu WHOIS / RDAP trực tuyến cho tên miền và IP",
    "description": "Tra cứu WHOIS và RDAP trực tuyến: nhà đăng ký, ngày tạo và ngày hết hạn, trạng thái, máy chủ tên và mạng của tên miền hoặc IP. Có tóm tắt kèm phản hồi thô của cơ quan đăng ký. Liên kết kết quả có thể chia sẻ, tải JSON và API công khai.",
    "heading": "WHOIS / RDAP trực tuyến",
    "leadHtml": "Nhập tên miền hoặc IP — nhận nhà đăng ký, ngày tháng, trạng thái, máy chủ tên và mạng từ cơ quan đăng ký.",
    "benefitsTitle": "Vì sao chọn whois",
    "benefits": [
      "Một ô cho tên miền hoặc địa chỉ IP — tự động nhận diện loại",
      "Ưu tiên RDAP, dự phòng whois (cổng 43) khi RDAP không khả dụng",
      "Tóm tắt rõ ràng: nhà đăng ký hoặc mạng, ngày tháng, trạng thái, máy chủ tên, tổ chức",
      "JSON RDAP hoặc văn bản whois thô chỉ một cú nhấp, kèm nút sao chép. Chia sẻ URL kết quả, tải JSON hoặc gọi API công khai."
    ],
    "howTitle": "Cách sử dụng",
    "howSteps": [
      "Nhập tên miền, URL hoặc địa chỉ IP (CIDR cũng được chấp nhận).",
      "Nhấn «Kiểm tra» hoặc Enter.",
      "Đọc thẻ tóm tắt và các huy hiệu: dữ liệu bị ẩn, dự phòng whois, dữ liệu một phần.",
      "Mở «Phản hồi thô» để sao chép kết quả gốc của cơ quan đăng ký, hoặc theo liên kết «xem DNS» để xem bản ghi. Sau đó sao chép liên kết kết quả hoặc tải JSON."
    ],
    "strongTitle": "Mẹo thực tế",
    "strongLead": "whois hiển thị dữ liệu đăng ký, không phải bản ghi DNS.",
    "strongTips": [
      "Trường bị ẩn là bình thường: cơ quan đăng ký che dữ liệu cá nhân và dịch vụ không cố khôi phục chúng.",
      "Tên miền con được rút gọn về tên miền có thể đăng ký; với tên như user.github.io, đích tra cứu là github.io.",
      "Địa chỉ IP riêng và dành riêng không được tra cứu."
    ],
    "usesTitle": "Trường hợp sử dụng",
    "uses": [
      "Kiểm tra nhà đăng ký và ngày hết hạn trước khi gia hạn hoặc chuyển nhượng",
      "Xem tên miền được ủy quyền cho những máy chủ tên nào",
      "Tìm chủ sở hữu và dải mạng của một địa chỉ IP"
    ],
    "faqTitle": "Câu hỏi thường gặp",
    "faq": [
      {
        "q": "RDAP khác WHOIS thế nào?",
        "a": "RDAP là giao thức JSON hiện đại qua HTTPS; WHOIS là giao thức văn bản cũ trên cổng 43. Thử RDAP trước, WHOIS chỉ khi cần. Nếu dữ liệu lấy từ WHOIS, phần tóm tắt hiện huy hiệu «Dự phòng whois»."
      },
      {
        "q": "Vì sao một số trường bị ẩn?",
        "a": "Sổ đăng ký ẩn dữ liệu cá nhân (quyền riêng tư, GDPR). Huy hiệu «Đã ẩn» đánh dấu; không điền từ nguồn khác."
      },
      {
        "q": "Có giống tra cứu DNS không?",
        "a": "Không. WHOIS và RDAP mô tả đăng ký và ủy quyền. Với A, MX, TXT hãy dùng «xem DNS» tới nslook."
      },
      {
        "q": "Ngày tháng được hiển thị thế nào?",
        "a": "Chỉ bằng số: ngày, tháng, năm và giờ, theo múi giờ trình duyệt. Nếu hết hạn trong ≤ 30 ngày hoặc đã qua, thẻ ngày sẽ đỏ."
      },
      {
        "q": "Nhà đăng ký và máy chủ tên được hiển thị thế nào?",
        "a": "Tên nhà đăng ký vẫn là chữ; với nhà đăng ký đã biết, liên kết trang nằm dưới tên. Máy chủ tên nằm trong một thẻ: mỗi hostname ở ô riêng, nhấp sẽ sao chép, và với nhà cung cấp DNS đã biết liên kết cổng ủy quyền nằm dưới thẻ. Chưa biết thì không có liên kết."
      },
      {
        "q": "Có API công khai không?",
        "a": "Có. GET /api/v1/lookup?q=example.com hoặc POST {\"query\":\"example.com\"}. Giới hạn: 1 yêu cầu / 2 giây và 30 / giờ. Sau lookup thành công URL trang thành /{lang}/{query}. Thời gian chờ lookup: 5 giây."
      }
    ],
    "appName": "whois",
    "tipsLabel": "Lưu ý"
  },
  tlh: {
    "title": "whois — domain 'ej IP WHOIS / RDAP rurbogh",
    "description": "WHOIS 'ej RDAP rurbogh: domain pagh IP registrar, chenmoH 'ej qaS jaj, Dotlh, nameserver, ret. wa' Hol 'ej registry jaw pagh. Quv lookup, JSON qeng, 'ej API.",
    "heading": "WHOIS / RDAP rurbogh",
    "leadHtml": "Domain pagh IP yIghItlh — registry vo' registrar, jaj, Dotlh, nameserver, 'ej ret yIlaj.",
    "benefitsTitle": "'ar whois",
    "benefits": [
      "wa' Daq domain pagh IP SeH — Segh 'oH nujlu'",
      "RDAP wa'DIch, 'ej RDAP Doq vaj whois (port 43)",
      "wa' Hol Sovbe'lu': registrar pagh ret, jaj, Dotlh, nameserver, ngeH",
      "jaw RDAP JSON pagh whois ghItlh wa' mu'ghom, bangta' pat. lookup URL yIngu', JSON yIqeng, pagh API yIlo'."
    ],
    "howTitle": "chay' lo'",
    "howSteps": [
      "domain, URL pagh IP SeH yIghItlh (CIDR lo'laH).",
      "«yIpoj» yIpIq pagh Enter yIpIq.",
      "wa' Hol qutlh 'ej baj yIlaj: So'lu' De', whois ghaH latlh, mach De'.",
      "«jaw pagh» yIpoSmoH registry mIw ghItlh bangta' 'e' vIneH, pagh «DNS yIlaj» yIchaj record vIneH. ghIq lookup URL bangta' pagh JSON yIqeng."
    ],
    "strongTitle": "mIw QeD",
    "strongLead": "whois poSmoH De' 'oH, DNS record 'e' 'oH.",
    "strongTips": [
      "So'lu' DuHmey 'oH motlh: registry ghot De' So', 'ej tlhIngan Hol 'oH DuH vItlhap 'e' vIchenmoHbe'.",
      "subdomain registrable domain Daq mach; user.github.io rur pongmey Daq github.io 'oH.",
      "ghot IP 'ej SoHmey IP tlhejlaHbe'."
    ],
    "usesTitle": "motlh lo'",
    "uses": [
      "registrar 'ej qaS jaj yIpoj chu'moH pagh yIchaj nuq",
      "domain nuq nameserver Daq ngeH yIlaj",
      "IP SeH ret Heghbogh 'ej Dung yIlaj"
    ],
    "faqTitle": "Qap tlhaw",
    "faq": [
      {
        "q": "RDAP 'ej WHOIS bIngDaq nuq?",
        "a": "RDAP chu' JSON HTTPS; WHOIS ngIq ghItlh port 43. wa'DIch RDAP, vaj WHOIS neH. WHOIS vo' De' chagh DI «whois ghaH latlh» Degh."
      },
      {
        "q": "qatlh 'op Dochmey So'",
        "a": "ngupwI' nuv De' So' (privacy, GDPR). «So'» Degh 'oH; latlh Dochvo' not."
      },
      {
        "q": "DNS lookup rur'a'?",
        "a": "ghobe'. WHOIS/RDAP ngup 'ej De' nob. A/MX/TXT vaD nslook «DNS legh»."
      },
      {
        "q": "jajmey chay' leghlu'?",
        "a": "mI' neH: jaj, jar, DIS, poH. browser poH. jaj < 30 jaj jeqbogh pagh ghuS chIS jaj Degh."
      },
      {
        "q": "ngupwI' 'ej NS chay' leghlu'?",
        "a": "ngupwI pong ghItlh; Sovbogh ngupwI DIvI De pong bIng. NS wa DIvI ngoq: Hoch hostname ngoq, cli qon, Sovbogh DNS De nob DIvI bIng. Sovbebogh De Hutlh."
      },
      {
        "q": "API tu'lu''a'?",
        "a": "HIja'. GET /api/v1/lookup?q=example.com pagh POST {\"query\":\"example.com\"}. meH: wa' / 2 lup, 30 / rep. lookup ta'chugh URL /{lang}/{query} moj. lookup poH: 5 lup."
      }
    ],
    "appName": "whois",
    "tipsLabel": "yIQoy"
  },
};
