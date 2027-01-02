import type { Dictionary } from "./types";

const strong = "font-semibold";

const ar: Dictionary = {
  locale: "ar",
  dir: "rtl",
  path: "/ar",
  meta: {
    title: "مصطفى الموصل | مهندس برمجيات Full-Stack أول",
    description:
      "مصطفى الموصل (Mustafa Elmoussel) مهندس برمجيات Full-Stack أول، بخبرة تزيد على 6 سنوات في تطوير مواقع وتطبيقات التقنية المالية والتجارة الإلكترونية باستخدام Next.js وReact Native وNode.js.",
    siteName: "مصطفى الموصل",
    jobTitle: "مهندس برمجيات Full-Stack أول",
    ogLocale: "ar_EG",
    ogImage: "/og-ar.png",
    ogImageAlt: "مصطفى الموصل، مهندس برمجيات Full-Stack أول",
  },
  otherLanguage: { locale: "en", path: "/", short: "EN", label: "English" },
  companies: {
    Ebra: "إبراء",
    Barakah: "بركة",
    FinFlx: "FinFlx",
    Sonbol: "سنبل",
    WinFi: "WinFi",
    Valoro: "Valoro",
  },
  nav: {
    label: "القائمة الرئيسية",
    sections: {
      Home: "الرئيسية",
      About: "نبذة",
      Projects: "المشاريع",
      Skills: "المهارات",
      Experience: "الخبرات",
      Contact: "تواصل",
    },
  },
  intro: {
    headline: [
      "مرحبًا، أنا مصطفى الموصل.\nمهندس برمجيات ",
      { text: "Full-Stack", className: "whitespace-nowrap" },
      "\n",
      {
        text: "أستمتع ببناء المواقع والتطبيقات",
        className: "mt-5 block text-xl font-medium leading-normal sm:text-2xl",
      },
    ],
    portraitAlt: "صورة مصطفى الموصل",
    contact: "تواصل معي",
    downloadCv: "السيرة الذاتية",
  },
  about: {
    heading: "نبذة عني",
    story: [
      "بعد تخرجي بشهادة في ",
      { text: "المحاسبة وإدارة الأعمال", className: strong },
      "، قررت أن أتبع شغفي بالبرمجة، فالتحقت بمعسكر تدريبي وتعلمت ",
      { text: "تطوير الويب المتكامل (Full-Stack)", className: strong },
      ". أكثر ما أحبه في البرمجة هو حل المشكلات، وتلك اللحظة التي أصل فيها أخيرًا إلى الحل. أعمل أساسًا بتقنيات ",
      {
        text: "TypeScript وNext.js وReact Native وNode.js",
        className: strong,
      },
      ". لدي خبرة تزيد على 6 سنوات في بناء منتجات التقنية المالية والتجارة الإلكترونية على الويب والجوال والواجهات الخلفية، وأعمل حاليًا على بناء ",
      { text: "منصة لتحصيل الديون بالذكاء الاصطناعي", className: strong },
      ". وأسعى دائمًا إلى تعلم تقنيات جديدة.",
      "\n\nبعيدًا عن البرمجة، أستمتع بألعاب الفيديو 🎮 ومشاهدة الأفلام 📺 ومتابعة مباريات كرة القدم ⚽ ولعبها أيضًا 💪. وأحب كذلك ",
      { text: "قراءة الكتب الجديدة 📚", className: strong },
      ".",
    ],
  },
  projects: {
    heading: "مشاريعي",
    screenshotAlt: "لقطة شاشة من {title}",
    items: {
      Ebra: {
        type: "تقنية مالية",
        description:
          "منصة لتحصيل الديون بالذكاء الاصطناعي، تتيح تسويات مخفضة وخطط تقسيط.",
      },
      Barakah: {
        type: "تقنية الأغذية",
        description:
          "تطبيق للحد من هدر الطعام، يبيع الوجبات الفائضة من أكثر من 5,000 مطعم ومقهى بخصومات تصل إلى 70%.",
      },
      FinFlx: {
        type: "تقنية مالية",
        description:
          "إدارة مكافآت نهاية الخدمة للشركات في الإمارات، مع تطبيق جوال لادخار الموظفين واستثماراتهم.",
      },
      Sonbol: {
        type: "تجارة إلكترونية",
        description:
          "تطبيق لتسوق أزياء النساء والأطفال في السعودية، بأكثر من 50 ألف عملية تنزيل.",
      },
      WinFi: {
        type: "شبكات",
        description: "منصة لإدارة شبكات الواي فاي.",
      },
    },
  },
  skills: {
    heading: "مهاراتي",
    groups: {
      Languages: "اللغات",
      Web: "الويب",
      Mobile: "تطبيقات الجوال",
      Backend: "الواجهات الخلفية",
      "Payments & identity": "المدفوعات والهوية",
      "AI & automation": "الذكاء الاصطناعي والتشغيل الآلي",
      Infrastructure: "البنية التحتية",
    },
    courses: "دورات تدريبية",
    thisWebsite: "هذا الموقع",
  },
  experience: {
    heading: "خبراتي",
    items: {
      Ebra: {
        title: "مهندس برمجيات Full-Stack أول",
        location: "إبراء",
        date: "نوفمبر 2025 – حتى الآن",
        description: [
          "بناء مزايا متكاملة لمنصة تحصيل ديون بالذكاء الاصطناعي باستخدام Next.js وtRPC وExpress وDrizzle وAlloyDB.",
          "تطوير نظام ينفّذ عمليات التحصيل تلقائيًا وفق قواعد محددة، ولوحات معلومات لقياس إنتاجية فرق التحصيل.",
          "دمج وكلاء صوتيين بالذكاء الاصطناعي للتواصل مع المدينين تلقائيًا.",
          "تتبع أعطال Kubernetes وسجلاته للخدمات المبنية بـ Docker على AWS وGCP.",
        ],
      },
      Barakah: {
        title: "مهندس برمجيات أول",
        location: "بركة، السعودية",
        date: "سبتمبر 2024 – نوفمبر 2025",
        description: [
          "قيادة تطوير تطبيق تجارة إلكترونية يستخدمه أكثر من مليوني شخص باستخدام React Native وExpo.",
          "بناء شاشة رئيسية ديناميكية بالكامل تُحمَّل على دفعات، بأكثر من 15 نوعًا من الأقسام.",
          "استخدام Sentry لاكتشاف الأعطال وإصلاحها حتى بلغت نسبة الجلسات الخالية من الأعطال 99%، وإضافة تحليلات Mixpanel.",
        ],
      },
      FinFlx: {
        title: "مهندس واجهات أمامية وتطبيقات جوال",
        location: "FinFlx (YC W22)، دبي",
        date: "أكتوبر 2022 – سبتمبر 2024",
        description: [
          "قيادة تطوير تطبيقات الويب والجوال باستخدام Next.js وReact وReact Native.",
          "بناء تطبيق React Native من الصفر حتى الإطلاق، يدير فيه الموظفون مكافآت نهاية الخدمة ويفتحون حسابات ادخار واستثمار.",
          "إعداد الاختبارات والنشر التلقائي على App Store وGoogle Play عبر CI/CD، مع تحديثات CodePush من خلال App Center.",
          "صيانة لوحة تحكم Next.js التي تستخدمها الشركات لإدارة مكافآت الموظفين ومهام الموارد البشرية الأخرى.",
        ],
      },
      Sonbol: {
        title: "مطور تطبيقات جوال",
        location: "شركة دار سنبل المحدودة",
        date: "يوليو 2022 – مايو 2023 (عقد)",
        description: [
          "بناء الإصدار الثاني من تطبيق سنبل لتجارة الأزياء (أكثر من 50 ألف عملية تنزيل) باستخدام React Native وTypeScript وReact Query وGraphQL.",
          "تطوير ودمج مزايا رئيسية مثل الخرائط وApple Pay والدفع بالبطاقات وتابي وتمارا، مما زاد مبيعات الجوال بنسبة 35%.",
          "إطلاق التطبيق على App Store وGoogle Play.",
        ],
      },
      WinFi: {
        title: "مطور واجهات أمامية",
        location: "WinFi، القاهرة",
        date: "يناير 2022 – يونيو 2022 (دوام جزئي)",
        description: [
          "بناء تطبيق ويب باستخدام React وTypeScript وReact Query.",
          "اختبار سهولة الاستخدام وإمكانية الوصول في النماذج الأولية الموجهة للعملاء قبل الإطلاق.",
        ],
      },
      Valoro: {
        title: "مطور واجهات أمامية وتطبيقات جوال",
        location: "Valoro، القاهرة",
        date: "نوفمبر 2020 – أكتوبر 2022",
        description: [
          "تسليم عدة مشاريع للعملاء على الويب وiOS وAndroid باستخدام React وNext.js وReact Native وTypeScript.",
          "تطبيق Imam للتعليم الإلكتروني: بناء تطبيق React Native يربط المعلمين بالطلاب، مع محادثات وصوتيات ومجموعات ومدفوعات واشتراكات.",
          "منصة Freelance Tool للوظائف المبنية على البلوك تشين: بناء تطبيق العميل من الفكرة حتى الإطلاق باستخدام React وTypeScript وFirebase وPusher وWeb3.js.",
        ],
      },
    },
  },
  contact: {
    heading: "تواصل معي",
    lead: "اتصل بي، أو راسلني بالبريد الإلكتروني، أو أرسل رسالة عبر النموذج.",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    callMe: "اتصل بي",
    emailMe: "راسلني",
    copyPhone: "نسخ رقم الهاتف",
    copyEmail: "نسخ البريد الإلكتروني",
    copied: "تم النسخ",
    copyFailed: "تعذر النسخ. يرجى النسخ يدويًا:",
    yourEmail: "بريدك الإلكتروني",
    yourMessage: "رسالتك",
    send: "إرسال الرسالة",
    sentTitle: "تم إرسال رسالتك بنجاح",
    sentBody: "شكرًا على رسالتك. سأرد عليك قريبًا.",
    sendAnother: "إرسال رسالة أخرى",
    offline: "لم تُرسل رسالتك. تحقق من اتصالك بالإنترنت وحاول مرة أخرى.",
    errors: {
      invalidEmail: "البريد الإلكتروني غير صالح",
      invalidMessage: "الرسالة غير صالحة",
      sendFailed: "لم تُرسل رسالتك. حاول مرة أخرى، أو راسلني بالبريد مباشرة.",
    },
  },
  footer: {
    rights: "© 2026 مصطفى الموصل. جميع الحقوق محفوظة.",
    nameNote:
      "مصطفى الموصل (Mustafa Elmoussel)، ويُكتب أيضًا Mostafa Elmosel.",
    aboutLabel: "عن هذا الموقع:",
    about:
      "بُني باستخدام React وNext.js (App Router وServer Actions) وTypeScript وTailwind CSS وFramer Motion وReact Email وResend، ومستضاف على Vercel.",
  },
  darkTheme: "المظهر الداكن",
};

export default ar;
