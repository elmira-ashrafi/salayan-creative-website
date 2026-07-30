// Internationalization utilities for RTL support
export const languages = {
  en: {
    code: 'en',
    name: 'English',
    dir: 'ltr',
    flag: '🇺🇸'
  },
  ar: {
    code: 'ar',
    name: 'العربية',
    dir: 'rtl',
    flag: '🇸🇦'
  },
  fa: {
    code: 'fa',
    name: 'فارسی',
    dir: 'rtl',
    flag: '🇮🇷'
  }
};

export const translations = {
  en: {
    // Navigation
    nav: {
      services: 'Services',
      portfolio: 'Portfolio',
      about: 'About',
      contact: 'Contact',
      blogs: 'Blogs'
    },
    // Home page content
    home: {
      title: 'Salayan',
      role: 'Creative Agency',
      disciplines: [
        'App Development',
        'Web Design', 
        'Graphic Design',
        'Branding',
        'Digital Marketing',
        'Market Entry'
      ],
      projects: {
        webDesign: {
          title: 'Web Design & Development',
          description: 'Creating stunning, responsive websites that captivate your audience and drive business growth. From concept to deployment, we build digital experiences that matter.',
          buttonText: 'View portfolio'
        },
        graphicDesign: {
          title: 'Graphic Design & Branding',
          description: 'Crafting visual identities that tell your brand story. From logos to complete brand systems, packaging, and marketing materials.',
          buttonText: 'View portfolio'
        },
        digitalMarketing: {
          title: 'Digital Marketing & Market Entry',
          description: 'Strategic digital marketing solutions to help your business enter and dominate your market. From 0 to 100, we\'ve got you covered.',
          buttonText: 'View portfolio'
        }
      },
      about: {
        title: 'About Salayan',
        description1: 'Salayan is a full-service creative agency dedicated to bringing your brand vision to life. We specialize in web design, graphic design, branding, and digital marketing solutions that help businesses make a powerful impact in their markets.',
        description2: 'From concept to launch, we provide comprehensive 0-100 market entry solutions. Our team combines creative excellence with strategic thinking to deliver designs that not only look stunning but drive real business results. Whether you need a complete brand identity, a responsive website, or eye-catching marketing materials, we\'re here to transform your ideas into reality.',
        description3: 'Ready to elevate your brand? Let\'s discuss how we can help you stand out in today\'s competitive marketplace.',
        button: 'Send me a message',
        tag: 'About us'
      }
    },
    // Common
    common: {
      scrollToProjects: 'Scroll to projects',
      skipToContent: 'Skip to main content'
    },
    // Contact page
    contact: {
      title: "Let's work together",
      email: 'Your email',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending...',
      success: {
        title: 'Message Sent',
        message: "Thank you for your inquiry! We'll get back to you within 24 hours.",
        backToHome: 'Back to homepage'
      },
      errors: {
        email: 'Please enter a valid email address.',
        message: 'Please enter a message.',
        emailLength: 'Email address must be shorter than 512 characters.',
        messageLength: 'Message must be shorter than 4096 characters.',
        sendFailed: 'Failed to send message. Please try again later or contact us directly.'
      }
    },
    // Portfolio page
    portfolio: {
      title: 'Our Portfolio',
      description: 'Explore our diverse collection of creative work spanning graphic design, branding, packaging, and digital marketing.',
      backToCategories: 'Back to categories',
      items: 'items',
      closeLightbox: 'Close lightbox',
      categories: {
        packaging: 'Packaging Design',
        logo: 'Logo Design',
        businessCards: 'Business Cards',
        brochures: 'Brochures & Flyers',
        booklets: 'Booklets & Magazines',
        certificates: 'Certificates',
        billboards: 'Billboards',
        idCards: 'ID Cards',
        stationary: 'Stationary Sets',
        education: 'Education',
        travel: 'Travel & Tour',
        product: 'Product',
        food: 'Food',
        health: 'Health'
      }
    },
    // Articles page
    articles: {
      title: 'Latest articles',
      readArticle: 'Read article',
      readMore: 'Read more',
      featured: 'Featured',
      comingSoon: 'Coming soon...',
      timecode: '00:00:00:00'
    },
    // Language names
    language: {
      en: 'English',
      ar: 'العربية',
      fa: 'فارسی'
    }
  },
  ar: {
    // Navigation
    nav: {
      services: 'الخدمات',
      portfolio: 'الأعمال',
      about: 'من نحن',
      contact: 'اتصل بنا',
      blogs: 'المدونة'
    },
    // Home page content
    home: {
      title: 'سالایان',
      role: 'وكالة إبداعية',
      disciplines: [
        'تطوير التطبيقات',
        'تصميم المواقع',
        'التصميم الجرافيكي',
        'الهوية التجارية',
        'التسويق الرقمي',
        'الدخول للسوق'
      ],
      projects: {
        webDesign: {
          title: 'تصميم وتطوير المواقع',
          description: 'نقوم بإنشاء مواقع ويب مذهلة ومتجاوبة تجذب جمهورك وتدفع نمو أعمالك. من المفهوم إلى النشر، نبني تجارب رقمية مهمة.',
          buttonText: 'عرض الأعمال'
        },
        graphicDesign: {
          title: 'التصميم الجرافيكي والهوية التجارية',
          description: 'صياغة هويات بصرية تحكي قصة علامتك التجارية. من الشعارات إلى أنظمة العلامة التجارية الكاملة والتغليف والمواد التسويقية.',
          buttonText: 'عرض الأعمال'
        },
        digitalMarketing: {
          title: 'التسويق الرقمي والدخول للسوق',
          description: 'حلول التسويق الرقمي الاستراتيجية لمساعدة أعمالك على دخول السوق والهيمنة عليه. من 0 إلى 100، نحن نغطي احتياجاتك.',
          buttonText: 'عرض الأعمال'
        }
      },
      about: {
        title: 'حول صلايان',
        description1: 'صلايان هي وكالة إبداعية شاملة مكرسة لتحويل رؤية علامتك التجارية إلى واقع. نحن متخصصون في تصميم المواقع، التصميم الجرافيكي، الهوية التجارية، وحلول التسويق الرقمي التي تساعد الشركات على إحداث تأثير قوي في أسواقها.',
        description2: 'من المفهوم إلى الإطلاق، نقدم حلول شاملة لدخول السوق من 0 إلى 100. يجمع فريقنا بين التميز الإبداعي والتفكير الاستراتيجي لتقديم تصاميم لا تبدو مذهلة فحسب، بل تحقق نتائج أعمال حقيقية. سواء كنت تحتاج إلى هوية تجارية كاملة، موقع ويب متجاوب، أو مواد تسويقية جذابة، نحن هنا لتحويل أفكارك إلى واقع.',
        description3: 'مستعد لرفع علامتك التجارية؟ دعنا نناقش كيف يمكننا مساعدتك في التميز في السوق التنافسي اليوم.',
        button: 'أرسل لي رسالة',
        tag: 'من نحن'
      }
    },
    // Common
    common: {
      scrollToProjects: 'انتقل إلى المشاريع',
      skipToContent: 'انتقل إلى المحتوى الرئيسي'
    },
    // Contact page
    contact: {
      title: 'دعنا نعمل معاً',
      email: 'بريدك الإلكتروني',
      message: 'الرسالة',
      send: 'إرسال الرسالة',
      sending: 'جاري الإرسال...',
      success: {
        title: 'تم إرسال الرسالة',
        message: 'شكراً لاستفسارك! سنعود إليك خلال 24 ساعة.',
        backToHome: 'العودة إلى الصفحة الرئيسية'
      },
      errors: {
        email: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
        message: 'يرجى إدخال رسالة.',
        emailLength: 'عنوان البريد الإلكتروني يجب أن يكون أقصر من 512 حرف.',
        messageLength: 'الرسالة يجب أن تكون أقصر من 4096 حرف.',
        sendFailed: 'فشل في إرسال الرسالة. يرجى المحاولة مرة أخرى لاحقاً أو الاتصال بنا مباشرة.'
      }
    },
    // Portfolio page
    portfolio: {
      title: 'أعمالنا',
      description: 'استكشف مجموعتنا المتنوعة من الأعمال الإبداعية التي تشمل التصميم الجرافيكي والعلامات التجارية والتعبئة والتغليف والتسويق الرقمي.',
      backToCategories: 'العودة إلى الفئات',
      items: 'عناصر',
      closeLightbox: 'إغلاق المعرض',
      categories: {
        packaging: 'تصميم التعبئة والتغليف',
        logo: 'تصميم الشعارات',
        businessCards: 'بطاقات العمل',
        brochures: 'الكتيبات والنشرات',
        booklets: 'الكتيبات والمجلات',
        certificates: 'الشهادات',
        billboards: 'اللافتات',
        idCards: 'بطاقات الهوية',
        stationary: 'مجموعات القرطاسية',
        education: 'التعليم',
        travel: 'السفر والسياحة',
        product: 'المنتجات',
        food: 'الطعام',
        health: 'الصحة'
      }
    },
    // Articles page
    articles: {
      title: 'أحدث المقالات',
      readArticle: 'قراءة المقال',
      readMore: 'اقرأ المزيد',
      featured: 'مميز',
      comingSoon: 'قريباً...',
      timecode: '00:00:00:00'
    },
    // Language names
    language: {
      en: 'الإنجليزية',
      ar: 'العربية',
      fa: 'الفارسية'
    }
  },
  fa: {
    // Navigation
    nav: {
      services: 'خدمات',
      portfolio: 'نمونه کارها',
      about: 'درباره ما',
      contact: 'تماس با ما',
      blogs: 'بلاگ'
    },
    // Home page content
    home: {
      title: 'صلایان',
      role: 'آژانس خلاق',
      disciplines: [
        'توسعه اپلیکیشن',
        'طراحی وب',
        'طراحی گرافیک',
        'برندینگ',
        'بازاریابی دیجیتال',
        'ورود به بازار'
      ],
      projects: {
        webDesign: {
          title: 'طراحی و توسعه وب',
          description: 'ایجاد وب‌سایت‌های خیره‌کننده و واکنش‌گرا که مخاطبان شما را مجذوب کرده و رشد کسب‌وکار را تقویت می‌کند. از مفهوم تا استقرار، ما تجربیات دیجیتال مهم می‌سازیم.',
          buttonText: 'مشاهده نمونه کارها'
        },
        graphicDesign: {
          title: 'طراحی گرافیک و برندینگ',
          description: 'ایجاد هویت‌های بصری که داستان برند شما را روایت می‌کند. از لوگوها تا سیستم‌های کامل برند، بسته‌بندی و مواد بازاریابی.',
          buttonText: 'مشاهده نمونه کارها'
        },
        digitalMarketing: {
          title: 'بازاریابی دیجیتال و ورود به بازار',
          description: 'راه‌حل‌های بازاریابی دیجیتال استراتژیک برای کمک به کسب‌وکار شما در ورود و تسلط بر بازار. از 0 تا 100، ما شما را پوشش می‌دهیم.',
          buttonText: 'مشاهده نمونه کارها'
        }
      },
      about: {
        title: 'درباره صلایان',
        description1: 'صلایان یک آژانس خلاق تمام‌خدمات است که به تحقق بخشیدن به چشم‌انداز برند شما اختصاص دارد. ما در طراحی وب، طراحی گرافیک، برندینگ و راه‌حل‌های بازاریابی دیجیتال تخصص داریم که به کسب‌وکارها کمک می‌کند تا تأثیر قدرتمندی در بازارهای خود داشته باشند.',
        description2: 'از مفهوم تا راه‌اندازی، ما راه‌حل‌های جامع ورود به بازار 0 تا 100 ارائه می‌دهیم. تیم ما تعالی خلاقانه را با تفکر استراتژیک ترکیب می‌کند تا طراحی‌هایی ارائه دهد که نه تنها خیره‌کننده به نظر می‌رسند، بلکه نتایج تجاری واقعی به همراه دارند. چه به هویت برند کامل، وب‌سایت واکنش‌گرا یا مواد بازاریابی جذاب نیاز داشته باشید، ما اینجا هستیم تا ایده‌های شما را به واقعیت تبدیل کنیم.',
        description3: 'آماده ارتقای برند خود هستید؟ بیایید در مورد اینکه چگونه می‌توانیم به شما کمک کنیم تا در بازار رقابتی امروز برجسته شوید، صحبت کنیم.',
        button: 'پیام بفرستید',
        tag: 'درباره ما'
      }
    },
    // Common
    common: {
      scrollToProjects: 'برو به پروژه‌ها',
      skipToContent: 'برو به محتوای اصلی'
    },
    // Contact page
    contact: {
      title: 'بیایید با هم کار کنیم',
      email: 'ایمیل شما',
      message: 'پیام',
      send: 'ارسال پیام',
      sending: 'در حال ارسال...',
      success: {
        title: 'پیام ارسال شد',
        message: 'از استعلام شما متشکریم! ظرف 24 ساعت به شما پاسخ خواهیم داد.',
        backToHome: 'بازگشت به صفحه اصلی'
      },
      errors: {
        email: 'لطفاً یک آدرس ایمیل معتبر وارد کنید.',
        message: 'لطفاً یک پیام وارد کنید.',
        emailLength: 'آدرس ایمیل باید کمتر از 512 کاراکتر باشد.',
        messageLength: 'پیام باید کمتر از 4096 کاراکتر باشد.',
        sendFailed: 'ارسال پیام با شکست مواجه شد. لطفاً بعداً دوباره تلاش کنید یا مستقیماً با ما تماس بگیرید.'
      }
    },
    // Portfolio page
    portfolio: {
      title: 'نمونه کارهای ما',
      description: 'مجموعه متنوع کارهای خلاقانه ما را که شامل طراحی گرافیک، برندینگ، بسته‌بندی و بازاریابی دیجیتال است، کاوش کنید.',
      backToCategories: 'بازگشت به دسته‌بندی‌ها',
      items: 'آیتم',
      closeLightbox: 'بستن گالری',
      categories: {
        packaging: 'طراحی بسته‌بندی',
        logo: 'طراحی لوگو',
        businessCards: 'کارت ویزیت',
        brochures: 'بروشور و تراکت',
        booklets: 'کتابچه و مجله',
        certificates: 'گواهی‌نامه',
        billboards: 'بیلبورد',
        idCards: 'کارت شناسایی',
        stationary: 'مجموعه لوازم التحریر',
        education: 'آموزش',
        travel: 'سفر و گردشگری',
        product: 'محصول',
        food: 'غذا',
        health: 'سلامت'
      }
    },
    // Articles page
    articles: {
      title: 'آخرین مقالات',
      readArticle: 'خواندن مقاله',
      readMore: 'بیشتر بخوانید',
      featured: 'ویژه',
      comingSoon: 'به زودی...',
      timecode: '00:00:00:00'
    },
    // Language names
    language: {
      en: 'انگلیسی',
      ar: 'عربی',
      fa: 'فارسی'
    }
  }
};

export function getCurrentLanguage() {
  if (typeof window === 'undefined') return 'en';
  return localStorage.getItem('language') || 'en';
}

export function setCurrentLanguage(language) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('language', language);
}

export function getTranslation(key, language = getCurrentLanguage()) {
  const keys = key.split('.');
  let translation = translations[language];
  
  for (const k of keys) {
    translation = translation?.[k];
  }
  
  return translation || translations.en[key] || key;
}

export function isRTL(language = getCurrentLanguage()) {
  return languages[language]?.dir === 'rtl';
}
