import type { Locale } from "@/i18n/provider";

export const products = [
  {
    slug: "fmart",
    category: "solutions",
    logo: "fmart-logo.webp",
    hideContact: true,
    website: null,
    fa: {
      name: "اف مارت",
      intro:
        "فیوچر‌مارت (Fmart) با رویکرد توسعه بازارگاه‌های تخصصی و مدل‌های پلتفرمی مبتنی بر توکنایز دارایی، زمینه تعامل ساختاریافته میان عرضه‌کنندگان و متقاضیان محصولات و خدمات مالی را فراهم می‌سازد.",
      heading: "درباره اف مارت",
      about:
        "این راهکار با تمرکز بر تجمیع ظرفیت‌های ارائه‌دهندگان خدمات، تسهیل دسترسی به فرصت‌های مالی و توسعه همکاری میان مشتریان و کسب‌وکارها، بستری برای گسترش کانال‌های توزیع و شکل‌گیری مدل‌های نوین ارائه خدمات مالی ایجاد می‌کند. توسعه کانال های دسترسی، افزایش شفافیت، کاهش هزینه‌های تعامل، توسعه فرصت‌های تجاری و بهره‌برداری از ظرفیت هم‌افزایی میان بازیگران زیست‌بوم مالی از اهداف اصلی توسعه این راهکار است.",
    },
    en: {
      name: "Fmart",
      intro:
        "Fmart brings specialist marketplaces and financial services together.",
      heading: "About Fmart",
      about:
        "Businesses can offer financing alongside products and connect their sales channels with financial institutions.",
    },
  },
  {
    slug: "pet-card",
    category: "digital",
    logo: "pet-card-logo.svg",
    website: null,
    fa: {
      name: "پت کارت",
      intro:
        "پت‌کارت پلتفرم تخصصی مبتنی بر مفهوم بانکداری و خدمات مالی سبک زندگی است که با تمرکز بر نیازهای مالی و غیرمالی فعالان محیط زیست، صاحبان و دوستداران حیوانات خانگی طراحی شده است.",
      heading: "درباره پت کارت",
      about:
        "این پلتفرم با هدف یکپارچه‌سازی خدمات پرداخت، وفادارسازی، مدیریت هزینه‌ها و دسترسی به محصولات و خدمات تخصصی مرتبط با نگهداری، سلامت و مراقبت از حیوانات، زمینه شکل‌گیری زیست‌بومی میان کاربران، مراکز درمانی، ارائه‌دهندگان خدمات، فروشندگان و شرکای مالی را فراهم می‌سازد. پت‌کارت با رویکرد توسعه خدمات مالی تعبیه‌شده در یک بازار تخصصی، ظرفیت ایجاد جریان‌های درآمدی متنوع، افزایش تعامل کاربران و توسعه همکاری‌های بانکی و تجاری را دنبال می‌کند.",
    },
    en: {
      name: "Pet Card",
      intro: "Pet Card combines financial services with everyday pet care.",
      heading: "About Pet Card",
      about:
        "The platform connects pet owners with specialist providers and offers banking and retail partners a way to serve this community.",
    },
  },
  {
    slug: "iran-card",
    category: "payments",
    logo: "iran-card-logo.svg",
    website: "https://iranian.cards/",
    websiteLabel: { fa: "آدرس سایت", en: "Website" },
    fa: {
      name: "ایران‌کارت",
      intro:
        "پلتفرم یکپارچه در حوزه پرداخت، وفادارسازی مشتریان و ارائه خدمات ارزش‌افزوده مالی و غیرمالی است که با ایجاد ارتباط میان شبکه بانکی، پذیرندگان تجاری و مشتریان، زمینه شکل‌گیری تعاملات مستمر را فراهم می‌سازد.",
      heading: "درباره ایران‌کارت",
      about:
        "این پلتفرم با بهره‌گیری از سازوکارهای بازگشت وجه (Cashback)، سطح‌بندی مشتریان، ارائه مزایای متناسب با رفتار مالی و دسترسی به شبکه گسترده پذیرندگان، به افزایش ارزش اقتصادی در تعاملات مشتریان کمک می‌کند. ایران‌کارت در نهادهای مالی و بانک‌ها ابزاری به منظور جذب و ماندگاری منابع، کاهش بهای تمام‌شده تجهیز منابع و توسعه روابط بلندمدت با مشتریان و برای کسب‌وکارها بستری برای توسعه فروش و افزایش وفاداری مشتریان و کارکنان محسوب می‌شود.",
    },
    en: {
      name: "Iran Card",
      intro:
        "Iran Card combines payments, loyalty programs and customer benefits.",
      heading: "About Iran Card",
      about:
        "Merchants can offer cashback and tailored rewards, while organizations can provide benefits for customers and employees.",
    },
  },
  {
    slug: "block",
    category: "solutions",
    logo: "block-logo.svg",
    website: "https://block.ir/",
    websiteLabel: { fa: "آدرس سایت", en: "Website" },
    fa: {
      name: "بلوک",
      intro:
        "مولدسازی، تأمین مالی و خروج از بنگاه‌داری بر بستر زیرساخت بانکی بلاکچینی دارایی‌های بزرگ کشور،",
      heading: "درباره بلوک",
      about:
        "از املاک مازاد بانک‌ها تا پروژه‌های زیرساختی، سرمایه‌های عظیمی هستند که به دلیل اندازه بزرگ و روش‌های سنتی فروش، راکد مانده‌اند.\nما با تقسیم این دارایی‌ها به سهم‌های کوچک دیجیتال (توکن)، آن‌ها را به تراکنش‌های روزمره، نقدشونده و ۲۴ ساعته تبدیل می‌کنیم؛ چرخه‌ای کامل از ارزش‌گذاری و انتشار تا بازار ثانویه، خدمات بانکی و بازخرید.",
    },
    en: {
      name: "Block",
      intro:
        "Block uses blockchain-based banking infrastructure to finance and unlock the value of large assets.",
      heading: "About Block",
      about:
        "It divides assets such as surplus bank properties and infrastructure projects into digital tokens. The platform supports valuation, issuance, trading and repurchase.",
    },
  },
  {
    slug: "hamrah-card",
    category: "digital",
    logo: "hamrah-card-logo.svg",
    website: "https://hamrahcard.ir/",
    fa: {
      name: "همراه‌کارت",
      intro:
        "همراه‌کارت به‌عنوان یکی از بزرگترین پلتفرم‌های خدمات مالی و پرداخت دیجیتال کشور، با هدف تسهیل دسترسی کاربران به خدمات مالی روزمره و ایجاد تجربه‌ای یکپارچه از تعاملات بانکی و پرداخت توسعه یافته است.",
      heading: "درباره همراه‌کارت",
      about:
        "این پلتفرم با ارائه مجموعه‌ای از خدمات انتقال وجه، پرداخت قبوض، خرید شارژ و بسته‌های اینترنتی و سایر خدمات مالی و ارزش‌افزوده، بستری برای پاسخ‌گویی به نیازهای متنوع کاربران فراهم می‌سازد. گستردگی جامعه کاربران و ظرفیت توسعه خدمات مکمل، همراه‌کارت را به بستری برای توزیع محصولات مالی، توسعه همکاری با بانک‌ها و ارائه‌دهندگان خدمات و شکل‌گیری مدل‌های جدید کسب‌وکار در زیست‌بوم مالی دیجیتال تبدیل کرده است.",
    },
    en: {
      name: "Hamrah Card",
      intro:
        "Hamrah Card brings everyday banking and digital payments into one app.",
      heading: "About Hamrah Card",
      about:
        "Customers can transfer funds, pay bills and buy airtime and data. Banks and other providers can also distribute financial services through the platform.",
    },
  },
  {
    slug: "ghesta",
    category: "credit",
    logo: "ghesta.svg",
    website: "https://ghesta.ir/",
    fa: {
      name: "قسطا",
      intro:
        "قسطا یکی از کسب‌وکارهای فعال و معتبر در حوزه فناوری‌های اعتباری (لندتک) در کشور است که با هدف تسهیل دسترسی افراد به اعتبار خرید و افزایش قدرت خرید مصرف‌کنندگان فعالیت می‌کند.",
      heading: "درباره قسطا",
      about:
        "این پلتفرم با ارائه خدمات خرید اعتباری و اقساطی و بهره‌گیری از ابزارهایی نظیر قسطاکارت، امکان تأمین مالی خرید کالا و خدمات را فراهم می‌سازد و ضمن تسهیل دسترسی مشتریان به منابع اعتباری، زمینه توسعه فروش و افزایش گردش مالی کسب‌وکارها را ایجاد می‌کند.",
    },
    en: {
      name: "Ghesta",
      intro: "Ghesta helps consumers access credit for purchases.",
      heading: "About Ghesta",
      about:
        "Customers can finance goods and services through installment plans and Ghesta Card. Merchants can offer customers more ways to pay.",
    },
  },
  {
    slug: "lendo",
    category: "credit",
    logo: "lendo-logo.svg",
    website: "https://lendo.ir/",
    fa: {
      name: "لندو",
      intro:
        "لندو، به‌عنوان قدیمی‌ترین لندتک ایرانی با بیش از یک دهه فعالیت، با هدف تسهیل دسترسی به خدمات مالی، امکان دریافت آنلاین وام و تسهیلات را برای کاربران فراهم می‌کند",
      heading: "درباره لندو",
      about:
        "این پلتفرم با بهره‌گیری از فناوری‌های نوین، اعتبارسنجی هوشمند و ارائه خدمات تخصصی مشاوره اعتباری، فرایند دریافت تسهیلات را ساده‌تر و سریع‌تر کرده است. لندو با توسعه راهکارهای دیجیتال، در تلاش است دسترسی به خدمات اعتباری را برای افراد در سراسر کشور آسان‌تر کند. هدف لندو، ایجاد تجربه‌ای سریع، شفاف و آسان در مسیر دریافت وام و تسهیلات آنلاین است.",
    },
    en: {
      name: "Lendo",
      intro: "Lendo offers online financing for consumer purchases.",
      heading: "About Lendo",
      about:
        "Its digital lending process helps customers apply for loans and manage installment purchases online.",
    },
  },
  {
    slug: "timcheh",
    category: "digital",
    logo: "timcheh-logo.svg",
    website: "https://timcheh.com/",
    fa: {
      name: "تیمچه",
      intro:
        "تیمچه یک فروشگاه اینترنتی جامع است که با ارائه محصولات متنوع از لوازم الکترونیکی تا پوشاک، تجربه خرید آنلاین را آسان و مطمئن می‌کند",
      heading: "درباره تیمچه",
      about:
        "یکی از مزایای رقابتی تیمچه، ارسال سریع و رایگان برای سفارشات بالای یک مبلغ معین است که باعث صرفه‌جویی در هزینه‌ها برای مشتریان می‌شود. همچنین، پشتیبانی 24/7 این فروشگاه باعث شده که کاربران هر زمان که نیاز داشته باشند، به کمک دسترسی داشته باشند. تضمین بازگشت وجه در صورت نارضایتی و تخفیف‌های دوره‌ای جذاب نیز از دیگر عوامل جذب مشتریان به این فروشگاه است. تیمچه با ارائه قیمت‌های رقابتی و خدمات مشتری محور، خود را به یکی از برترین فروشگاه‌های اینترنتی در بازار تبدیل کرده است.\nتیمچه همچنین با داشتن یک سیستم جستجوی پیشرفته، به کاربران کمک می‌کند تا به‌راحتی و در کوتاه‌ترین زمان ممکن محصول مورد نظر خود را پیدا کنند. این فروشگاه با ارائه تخفیف‌های منظم و پیشنهادات ویژه، تجربه خریدی اقتصادی‌تر را برای مشتریان فراهم می‌سازد. امکان پیگیری آسان سفارشات و مشاهده وضعیت آن‌ها به‌صورت آنلاین نیز از دیگر مزایای تیمچه است. همچنین، تنوع بالا در دسته‌بندی محصولات به کاربران اجازه می‌دهد تا انتخاب‌های گسترده‌ای داشته باشند. تیمچه با طراحی رابط کاربری ساده و مدرن، خرید آنلاین را برای همه سنین لذت‌بخش و بدون دردسر کرده است.",
    },
    en: {
      name: "Timcheh",
      intro:
        "Timcheh is an online marketplace for a wide range of consumer goods.",
      heading: "About Timcheh",
      about:
        "Product search, delivery options and online ordering help customers compare products and complete purchases.",
    },
  },
  {
    slug: "vandar",
    category: "digital",
    logo: "vandar-logo.svg",
    website: "https://vandar.io/",
    fa: {
      name: "وندار",
      intro:
        "پلتفرم تخصصی در حوزه فناوری‌های مالی و زیرساخت‌های پرداخت است که با ارائه راهکارهای یکپارچه دریافت، انتقال و مدیریت وجوه، نیازهای مالی و عملیاتی کسب‌وکارهای دیجیتال و سازمان‌ها را پوشش می‌دهد",
      heading: "درباره وندار",
      about:
        "پلتفرم تخصصی در حوزه فناوری‌های مالی و زیرساخت‌های پرداخت است که با ارائه راهکارهای یکپارچه دریافت، انتقال و مدیریت وجوه، نیازهای مالی و عملیاتی کسب‌وکارهای دیجیتال و سازمان‌ها را پوشش می‌دهد",
    },
    en: {
      name: "Vandar",
      intro:
        "Vandar provides payment infrastructure for businesses and organizations.",
      heading: "About Vandar",
      about:
        "Its financial tools help businesses collect payments, manage funds and automate transactions.",
    },
  },
  {
    slug: "wealth-management",
    category: "solutions",
    logo: "wealth-management-logo.svg",
    website: null,
    hideContact: true,
    fa: {
      name: "مدیریت ثروت فردا",
      intro:
        "مدیریت ثروت فردا با رویکرد یکپارچه‌سازی خدمات مالی و سرمایه‌گذاری، بستری دیجیتال برای مدیریت، حفظ و توسعه دارایی‌های مالی مشتریان فراهم می‌سازد.",
      heading: "درباره مدیریت ثروت فردا",
      about:
        "این راهکار با ایجاد پیوند میان خدمات بانکی، بازار سرمایه و ابزارهای نوین سرمایه‌گذاری، زمینه دسترسی کاربران به فرصت‌های متنوع سرمایه‌گذاری، مدیریت سبد دارایی‌ها، پایش عملکرد مالی و تخصیص هدفمند منابع متناسب با اهداف مالی و سطح ریسک‌پذیری آنان را فراهم می‌کند.",
    },
    en: {
      name: "Farda Wealth Management",
      intro: "Farda brings financial and investment services together.",
      heading: "About Farda Wealth Management",
      about:
        "Customers can explore investment options based on their financial goals and risk tolerance.",
    },
  },
  {
    slug: "baghdasht",
    category: "digital",
    logo: "baghdasht-logo.svg",
    website: "https://bugdasht.ir/",
    fa: {
      name: "باگدشت",
      intro:
        "باگدشت پلتفرمی تخصصی در حوزه امنیت سایبری و مدیریت آسیب‌پذیری‌های سامانه‌های اطلاعاتی است که با بهره‌گیری از ظرفیت متخصصان امنیت و سازوکارهای کشف غیرمخرب آسیب‌پذیری (Bug Bounty)، امکان شناسایی، ارزیابی و مدیریت تهدیدهای امنیتی را برای سازمان‌ها فراهم می‌سازد.",
      heading: "درباره باگدشت",
      about:
        "این مجموعه با تمرکز بر ارزیابی امنیتی مستمر، کاهش ریسک‌های سایبری و پیشگیری از رخدادهای امنیتی، به ارتقای تاب‌آوری دیجیتال و حفاظت از دارایی‌های اطلاعاتی بانک‌ها، نهادهای مالی و کسب‌وکارها کمک می‌کند.",
    },
    en: {
      name: "Bugdasht",
      intro:
        "Bugdasht helps organizations manage cybersecurity vulnerabilities.",
      heading: "About Bugdasht",
      about:
        "It connects businesses with security researchers to identify, report and address risks in their digital services.",
    },
  },
  {
    slug: "uniti",
    category: "payments",
    logo: "uniti-logo.svg",
    hideContact: true,
    website: null,
    fa: {
      name: "یونیتی",
      intro:
        "راهکاری در حوزه توسعه خدمات ارزش‌افزوده بر بستر ابزارهای پرداخت الکترونیک است که با رویکرد ارائه خدمات فراتر از کارکرد سنتی ابزارهای پرداخت، زمینه ارائه خدمات متنوع مالی، تجاری و سازمانی را در نقاط تعامل با مشتریان فراهم می‌سازد.",
      heading: "درباره یونیتی",
      about:
        "این راهکار با هدف ایجاد هم‌افزایی میان شبکه پذیرندگان، ارائه‌دهندگان خدمات و مشتریان نهایی، به افزایش ارزش اقتصادی شبکه پرداخت، توسعه فرصت‌های درآمدی برای سازمان ها و پذیرندگان و همچنین ارتقای تجربه مشتریان کمک می‌کند.",
    },
    en: {
      name: "Uniti",
      intro: "Uniti adds customer services to payment transactions.",
      heading: "About Uniti",
      about:
        "Businesses can use payment channels to offer benefits and maintain contact with customers.",
    },
  },
  {
    slug: "ai",
    hideContact: true,
    category: "digital",
    logo: "ai-logo.svg",
    website: null,
    fa: {
      name: "هوش مصنوعی",
      intro:
        "راهکارهای هوش مصنوعی ارتباط فردا با هدف بهره‌برداری از داده‌های بومی سازمانی و فناوری‌های هوشمند در ارتقای کیفیت خدمات، بهینه‌سازی فرایندهای عملیاتی و پشتیبانی در سازمان‌ها توسعه می‌یابند.",
      heading: "درباره هوش مصنوعی",
      about:
        "این حوزه با بهره‌گیری از فناوری‌های یادگیری ماشین، تحلیل پیشرفته داده، مدل‌های زبانی بزرگ (LLM)، هوش مصنوعی مولد و عامل‌های هوشمند (AI Agents)، ظرفیت طراحی خدمات شخصی‌سازی‌شده، خودکارسازی فرایندهای پیچیده، تحلیل رفتار مشتریان و توسعه سامانه‌های پشتیبانی را فراهم می‌سازد.",
    },
    en: {
      name: "Artificial Intelligence",
      intro: "Ertebat Farda develops AI tools for banking and enterprise data.",
      heading: "About Artificial Intelligence",
      about:
        "Machine learning and advanced analytics support decision making, customer service and operational processes.",
    },
  },
  {
    slug: "open-banking",
    websiteLabel: { fa: "ورود به سایت فینوتک" },
    category: "digital",
    logo: "open-banking-logo.svg",
    website: "https://finnotech.ir/",
    fa: {
      name: "بانکداری باز (Open Banking)",
      intro:
        "راهکار بانکداری باز ارتباط فردا، از طریق پلتفرم تخصصی فینوتک، بستر استاندارد و مبتنی بر رابط‌های برنامه‌نویسی کاربردی (API) برای تبادل داده و ارائه خدمات میان بانک‌ها، نهادهای تامین کننده با سازمان‌ها و کسب‌وکارهای دیجیتال را فراهم می‌سازد.",
      heading: "درباره بانکداری باز (Open Banking)",
      about:
        "این زیرساخت با تسهیل دسترسی به خدمات بانکی، هویتی و اطلاعاتی و فراهم‌سازی امکان یکپارچه‌سازی آن‌ها با سامانه‌های سازمانی، زمینه توسعه خدمات مالی تعبیه‌شده (Embedded Finance) و مدل‌های نوین ارائه خدمات مالی را ایجاد می‌کند.",
    },
    en: {
      name: "Open Banking",
      intro: "Finnotech connects digital businesses with banking services.",
      heading: "About Open Banking",
      about:
        "Banking APIs help developers integrate financial services into their own products and applications.",
    },
  },
  {
    slug: "bank-cards",
    category: "payments",
    logo: "bank-cards-logo.svg",
    hideContact: true,
    website: null,
    fa: {
      name: "کارت‌های بانکی",
      intro:
        "ارتباط فردا با بهره‌گیری از زیرساخت‌های بانکی و پرداخت الکترونیک، مجموعه‌ای از خدمات صدور، توزیع، شخصی‌سازی و مدیریت چرخه عمر کارت‌های بانکی شامل بن‌کارت، کارت هدیه و کارت‌های سازمانی را ارائه می‌نماید.",
      heading: "درباره کارت‌های بانکی",
      about:
        "این خدمات با قابلیت تعریف سازوکارهای اختصاصی شارژ، تخصیص منابع، مدیریت مصارف و گزارش‌گیری، امکان مدیریت هدفمند پرداخت‌های رفاهی، انگیزشی و غیرمستقیم سازمان‌ها را فراهم ساخته و زمینه جذب منابع بانکی و توسعه تعاملات مالی با مشتریان سازمانی را ایجاد می‌کند.",
    },
    en: {
      name: "Bank Cards",
      intro:
        "Ertebat Farda offers card services for organizations and their customers.",
      heading: "About Bank Cards",
      about:
        "Banking and payment infrastructure supports the issuance and management of cards tailored to organizational needs.",
    },
  },
  {
    slug: "alm",
    hideContact: true,
    category: "solutions",
    logo: "alm-logo.svg",
    website: null,
    fa: {
      name: "مدیریت دارایی‌ها و بدهی‌ها (ALM)",
      intro:
        "راهکار مدیریت دارایی‌ها و بدهی‌ها (Asset and Liability Management) ارتباط فردا، ابزاری تخصصی برای پشتیبانی از تصمیم‌گیری بانک‌ها و مؤسسات مالی در زمینه مدیریت ساختار ترازنامه، ترکیب منابع و مصارف و کنترل ریسک‌های مالی است.",
      heading: "درباره مدیریت دارایی‌ها و بدهی‌ها (ALM)",
      about:
        "این راهکار با بهره‌گیری از داده‌های مالی و بانکی، مدل‌های تحلیلی و سناریوهای پیش‌بینی، زمینه تحلیل شکاف سررسید، مدیریت ریسک نقدینگی، ارزیابی حساسیت نسبت به تغییرات نرخ سود و بررسی بهای تمام‌شده تجهیز منابع را فراهم می‌سازد. بهینه‌سازی تخصیص منابع، مدیریت حاشیه سود، ارتقای تاب‌آوری مالی و ایجاد توازن میان نقدینگی، سودآوری و ریسک، از اهداف اصلی توسعه این راهکار محسوب می‌شوند.",
    },
    en: {
      name: "Asset and Liability Management (ALM)",
      intro:
        "ALM helps financial institutions manage assets, liabilities and financial risks.",
      heading: "About Asset and Liability Management (ALM)",
      about:
        "The system supports analysis of cash flows and liquidity to guide financial planning and risk management.",
    },
  },
  {
    slug: "future-intelligence",
    hideContact: true,
    category: "solutions",
    logo: "future-intelligence-logo.svg",
    website: null,
    fa: {
      name: "مدیریت ارزش طول عمر مشتری",
      intro:
        "راهکار مدیریت ارزش طول عمر مشتری (Customer Lifetime Value) ارتباط فردا، بستری تحلیلی و داده‌محور برای شناخت، اندازه‌گیری و مدیریت ارزش اقتصادی مشتریان در طول دوره ارتباط آنان با سازمان است.",
      heading: "درباره مدیریت مدیریت ارزش طول عمر مشتری (Future Intelligence)",
      about:
        "این راهکار با عبور از شاخص‌های متداول ارزیابی مشتریان نظیر مانده سپرده، گردش حساب، حجم تسهیلات و تعداد تراکنش‌ها، مؤلفه‌هایی همچون درآمدهای مستقیم و غیرمستقیم، هزینه تجهیز منابع، هزینه ارائه خدمات، ریسک اعتباری، احتمال ماندگاری و ظرفیت توسعه تعاملات آتی را در چارچوب تحلیل سودآوری مشتری مورد توجه قرار می‌دهد. بهره‌گیری از این رویکرد، سازمان‌ها را در بخش‌بندی اقتصادی مشتریان، تخصیص بهینه منابع، طراحی خدمات و مشوق‌های هدفمند، مدیریت هزینه‌های جذب و نگهداشت مشتری و توسعه سودآوری پایدار توانمند می‌سازد.",
    },
    en: {
      name: "Customer Lifetime Value",
      intro:
        "Future Intelligence helps organizations understand the value of customer relationships over time.",
      heading: "About Customer Lifetime Value",
      about:
        "Customer analysis supports segmentation, retention and decisions about how to allocate resources.",
    },
  },
  {
    slug: "neobank",
    category: "digital",
    logo: "neobank-logo.svg",
    hideContact: true,
    website: null,
    fa: {
      name: "نئوبانک",
      intro:
        "راهکار جامع بانکداری دیجیتال ارتباط فردا، بستری یکپارچه، توسعه‌پذیر و قابل سفارشی‌سازی با هدف ارائه خدمات بانکی و مالی به‌صورت غیرحضوری است.",
      heading: "درباره نئوبانک",
      about:
        "این راهکار با پوشش فرایندهای احراز هویت دیجیتال، افتتاح حساب، مدیریت حساب‌ها و کارت‌های بانکی، انتقال وجه، خدمات اعتباری و تسهیلات، بانکداری شرکتی و خدمات ارزش‌افزوده مالی، امکان راه‌اندازی بانک دیجیتال اختصاصی را برای بانک‌ها و مؤسسات مالی فراهم می‌سازد. کاهش هزینه‌های عملیاتی، توسعه کانال‌های ارائه خدمات، بهبود تجربه مشتریان و ایجاد جریان‌های درآمدی جدید از مهم‌ترین مزایای این راهکار محسوب می‌شوند.",
    },
    en: {
      name: "Neobank",
      intro:
        "Ertebat Farda provides a digital platform for remote banking services.",
      heading: "About Neobank",
      about:
        "Banks can connect service channels and deliver financial products through a unified digital experience.",
    },
  },
  {
    slug: "chogan",
    category: "digital",
    logo: "chogan-logo.webp",
    website: null,
    fa: {
      name: "چوگان",
      intro:
        "شرکت اندیشه‌پرداز چوگان از کسب‌وکارهای تخصصی اکوسیستم ارتباط فردا در حوزه فناوری‌های بازار سرمایه است که در زمینه طراحی و توسعه نرم‌افزارها و راهکارهای تخصصی موردنیاز فعالان و نهادهای مالی بازار سرمایه فعالیت می‌کند.",
      heading: "درباره چوگان",
      about:
        ". این شرکت با تمرکز بر دیجیتالی‌سازی فرایندهای مالی، افزایش بهره‌وری عملیاتی و توسعه زیرساخت‌های نرم‌افزاری، زمینه ارتقای کیفیت و کارآمدی خدمات در بازار سرمایه را فراهم می‌سازد.",
    },
    en: {
      name: "Chogan",
      intro: "Chogan develops technology for capital markets.",
      heading: "About Chogan",
      about:
        "Its systems support financial institutions and the delivery of digital investment services.",
    },
  },
  {
    slug: "noavaran-amin",
    category: "solutions",
    logo: "noavaran-amin-logo.svg",
    website: "https://www.nadpco.com/",
    websiteLabel: { fa: "آدرس سایت", en: "Website" },
    fa: {
      name: "نوآوران امین",
      intro:
        "شرکت پردازش اطلاعات مالی نوآوران امین، مجموعه‌ای تخصصی در حوزه گردآوری، پردازش، تحلیل و ارائه اطلاعات مالی و سرمایه‌گذاری است.",
      heading: "درباره نوآوران امین",
      about:
        "با برخورداری از مجوزهای تخصصی بازار سرمایه، خدمات متنوعی را در زمینه تحلیل بنیادی، پردازش اطلاعات مالی و مشاوره سرمایه‌گذاری ارائه می‌نماید. راهکارهای این شرکت با فراهم‌سازی دسترسی ساختاریافته به داده‌ها و تحلیل‌های مالی، به ارتقای کیفیت تصمیم‌گیری سرمایه‌گذاران، مدیران دارایی و نهادهای مالی کمک می‌کنند.",
    },
    en: {
      name: "Noavaran Amin",
      intro:
        "Noavaran Amin specializes in financial information and investment data.",
      heading: "About Noavaran Amin",
      about:
        "It processes market information and provides analytical tools for investors and financial institutions.",
    },
  },
  {
    slug: "paydar",
    category: "payments",
    logo: "paydar-logo.svg",
    hideContact: true,
    website: null,
    fa: {
      name: "پی دار",
      intro:
        "راهکار تخصصی ارتباط فردا در حوزه بانکداری و خدمات مالی کسب‌وکارهای کوچک و متوسط (SMB) است که با هدف پاسخ‌گویی به نیازهای مالی، بانکی و عملیاتی این بخش از اقتصاد طراحی شده است.",
      heading: "درباره پی دار",
      about:
        "این راهکار با رویکرد یکپارچه‌سازی خدمات بانکی، مدیریت جریان نقدینگی، دریافت و پرداخت وجوه، مدیریت مالی کسب‌وکار و تسهیل دسترسی به خدمات اعتباری و تأمین مالی، زمینه ارتقای بهره‌وری و توسعه ظرفیت اقتصادی بنگاه‌های کوچک و متوسط را فراهم می‌سازد.",
    },
    en: {
      name: "Paydar",
      intro: "Paydar brings banking and financial services to businesses.",
      heading: "About Paydar",
      about:
        "It helps small and medium-sized businesses manage everyday payments and banking needs.",
    },
  },
  {
    slug: "atm",
    category: "payments",
    logo: "atm-logo.svg",
    hideContact: true,
    website: null,
    fa: {
      name: "ماشین‌های بانکی",
      intro:
        "خدمات ماشین‌های بانکی ارتباط فردا شامل تأمین، استقرار، راه‌اندازی، نگهداری و پشتیبانی تجهیزات بانکداری خودکار نظیر دستگاه‌های خودپرداز نقدی(ATM)، خودپرداز غیرنقدی (Cashless)، خوددریافت و سایر تجهیزات بانکی است.",
      heading: "درباره ماشین‌های بانکی",
      about:
        "این خدمات با هدف توسعه دسترسی مشتریان به خدمات بانکی، کاهش وابستگی به شعب فیزیکی، بهینه‌سازی هزینه‌های عملیاتی و افزایش کیفیت و تداوم ارائه خدمات بانکی طراحی شده‌اند.",
    },
    en: {
      name: "Banking Machines",
      intro:
        "Ertebat Farda supplies, installs and maintains banking equipment.",
      heading: "About Banking Machines",
      about:
        "Services cover ATMs and other self-service equipment to keep banking services available.",
    },
  },
  {
    slug: "pos",
    category: "payments",
    logo: "pos-logo.svg",
    hideContact: true,
    website: null,
    fa: {
      name: "پایانه‌های فروش (POS)",
      intro:
        "ارتباط فردا با ارائه خدمات تأمین، استقرار، مدیریت و پشتیبانی پایانه‌های فروشگاهی، امکان پذیرش پرداخت‌های الکترونیکی را به صورت چند خدمت دهندگی (Multi PSP) برای طیف گسترده‌ای از کسب‌وکارها و سازمان‌ها فراهم می‌سازد.",
      heading: "پایانه‌های فروش (POS)",
      about:
        "این خدمات علاوه بر تسهیل فرایند پرداخت و تسویه وجوه، بستری برای توسعه خدمات ارزش‌افزوده نظیر باشگاه مشتریان، فروش اعتباری، تحلیل رفتار خرید، یکپارچه‌سازی با سامانه‌های فروش و مدیریت هوشمند جریان‌های مالی پذیرندگان ایجاد می‌کنند.",
    },
    en: {
      name: "Point of Sale (POS)",
      intro: "Ertebat Farda supplies and supports point-of-sale terminals.",
      heading: "About Point of Sale (POS)",
      about:
        "Merchants can accept electronic payments, manage settlements and track transactions.",
    },
  },
  {
    slug: "ipg",
    category: "payments",
    logo: "ipg-logo.svg",
    hideContact: true,
    website: null,
    fa: {
      name: "درگاه پرداخت اینترنتی (IPG)",
      intro:
        "خدمات درگاه پرداخت اینترنتی ارتباط فردا، بستری امن و یکپارچه برای پذیرش پرداخت‌های آنلاین در وب‌سایت‌ها، اپلیکیشن‌ها، فروشگاه‌های اینترنتی و سامانه‌های سازمانی است.",
      heading: "درگاه پرداخت اینترنتی (IPG)",
      about:
        "این خدمت با قابلیت اتصال به سامانه‌های مالی و عملیاتی کسب‌وکارها، مدیریت تراکنش‌ها، گزارش‌گیری، مغایرت‌گیری و پیگیری وضعیت تسویه وجوه، ضمن تسهیل فرایند دریافت منابع مالی، زمینه بهبود تجربه پرداخت مشتریان و توسعه تجارت الکترونیک را فراهم می‌سازد.",
    },
    en: {
      name: "Internet Payment Gateway (IPG)",
      intro:
        "Ertebat Farda connects websites and enterprise systems to online payments.",
      heading: "About Internet Payment Gateway (IPG)",
      about:
        "Businesses can accept payments and manage transactions through an integrated gateway.",
    },
  },
  {
    slug: "otaghak",
    category: "digital",
    logo: "otaghak-logo.svg",
    website: "https://otaghak.com/",
    fa: {
      name: "اتاقک",
      intro:
        "اتاقک از پلتفرم‌های فعال در حوزه گردشگری دیجیتال است که با ایجاد بستر آنلاین برای عرضه، جست‌وجو و رزرو انواع اقامتگاه‌های گردشگری، ارتباط مستقیم میان میزبانان و مسافران را تسهیل می‌کند.",
      heading: "اتاقک",
      about:
        "این پلتفرم با دیجیتالی‌سازی فرایند رزرو، پرداخت و مدیریت ارتباط با مشتریان، ضمن افزایش سهولت،امنیت، شفافیت و بهبود تجربه سفر، زمینه بهره‌برداری اقتصادی از ظرفیت‌های اقامتی و توسعه کسب‌وکارهای محلی در صنعت گردشگری کشور را فراهم می‌سازد.",
    },
    en: {
      name: "Otaghak",
      intro:
        "Otaghak connects travelers with hosts through a digital accommodation marketplace.",
      heading: "About Otaghak",
      about:
        "The platform handles bookings, payments and communication between guests and hosts.",
    },
  },
];

export function productHref(locale: Locale, productSlug: string) {
  const product = products.find(({ slug }) => slug === productSlug);
  if (!product) throw new Error(`Unknown product: ${productSlug}`);
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${locale === "en" ? "/en" : ""}/products/${product.category}/${product.slug}/`;
}
