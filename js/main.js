/* ==========================================================================
   ALONSO — Main Application Logic
   - i18n (AR/EN) with localStorage persistence
   - Dark/Light theme toggle with localStorage persistence
   - Mobile menu (RTL/LTR aware)
   - Projects rendering from #projects-data + admin overrides
   - Contact form with localStorage submissions
   - Staggered reveal animations (IntersectionObserver)
   - Hover micro-interactions (luxury tech feel)
   - Admin localStorage sync (content, theme, background overrides)
   - Respects prefers-reduced-motion: reduce
   ========================================================================== */

(function () {
  "use strict";

  // ========================================================================
  // I18N Dictionary (matches inline script in index.html)
  // ========================================================================
  const I18N = {
    ar: {
      'nav.home': 'الرئيسية',
      'nav.about': 'من نحن',
      'nav.services': 'الخدمات',
      'nav.projects': 'الأعمال',
      'nav.how': 'كيف نبدأ',
      'nav.contact': 'اتصل بنا',
      'nav.cta.primary': 'ابدأ مشروعك',
      'hero.badge': '— وكالة تصميم وهندسة برمجيات',
      'hero.title': 'ALONSO',
      'hero.subtitle': 'نحن في ALONSO — فريق تصميم وهندسة برمجيات نبني مواقع سريعة، متاجر إلكترونية، وأنظمة إدارة مخصصة لأصحاب الأعمال في مصر والخليج. لا قوالب جاهزة، ولا أكواد معقدة. فقط أنظمة تعمل.',
      'hero.cta.primary': 'ابدأ مشروعك',
      'hero.cta.secondary': 'شاهد أعمالنا',
      'stats.projects': '3',
      'stats.projectsLabel': 'نظام يعمل بالفعل',
      'why.title': 'ليه تختار ALONSO',
      'why.subtitle': 'مش بنبيع قوالب جاهزة متكررة. كل موقع أو سيستم بنبنيه بيتفصل على مقاس شغلك بالظبط.',
      'why.item1.title': 'تسليم سريع ومنجز',
      'why.item1.text': 'بننفذ اللي محتاجه فعلاً من غير لف ودوران أو تأخير، عشان تبدأ شغل وتستفيد في أسرع وقت.',
      'why.item2.title': 'سيستم متفصل على مقاسك 100%',
      'why.item2.text': 'مفيش قوالب جاهزة. بنبني السيستم على طريقة شغلك الحقيقية: حسابات، موظفين، مخازن، أو فواتير — أونلاين أو أوفلاين.',
      'why.item3.title': 'دعم وتطوير معاك خطوة بخطوة',
      'why.item3.text': 'السيستم ملكك بالكامل بعد التسليم، وبنفضل معاك نطور ونعدل فيه كل ما شغلك يكبر.',
      'services.title': 'خدماتنا',
      'services.subtitle': 'سواء محتاج موقع سريع لشركتك، متجر إلكتروني، أو سيستم إدارة متفصل على مقاس شغلك — بنبنيهولك من الصفر.',
      'services.web.title': 'مواقع ومتاجر إلكترونية',
      'services.web.text': 'مواقع سريعة وشكلها احترافي على الموبايل والكمبيوتر، من موقع تعريفي لشركتك لحد متجر متكامل بالدفع والشحن.',
      'services.web.link': 'اطلب موقعك دلوقتي ←',
      'services.systems.title': 'سيستم إدارة متفصل لشغلك',
      'services.systems.text': 'برامج إدارة على مقاس شغلك بالظبط: حسابات، مخازن، موظفين، رواتب، وفواتير — كل حاجة منظمة وسهلة الاستخدام.',
      'services.systems.link': 'اطلب سيستمك دلوقتي ←',
      'services.hybrid.title': 'أنظمة أونلاين وأوفلاين',
      'services.hybrid.text': 'سيستم يشتغل معاك من أي مكان على السحابة، أو يشتغل جوه المحل والمخزن حتى لو النت فصل من غير ما شغلك يقف.',
      'services.hybrid.link': 'احجز استشارة مجانية ←',
      'projects.title': 'أعمالنا الحقيقية',
      'projects.subtitle': 'نماذج من أنظمة ومواقع شغالة فعلاً على أرض الواقع — كل مشروع اتبنى على مقاس صاحبه.',
      'projects.note': 'يمكنك إضافة وتعديل المشاريع لاحقاً من لوحة التحكم — البيانات معدة للإدارة الديناميكية.',
      'how.title': 'كيف نبدأ',
      'how.subtitle': 'أربع خطوات فقط بينك وبين نظامك الرقمي الجديد.',
      'how.step1.title': 'نحكي عن مشكلتك',
      'how.step1.text': 'تحدثنا عن الفوضى التي تواجهها في مشروعك، وسنحدد الحل المناسب معًا.',
      'how.step2.title': 'نقترح لك النظام',
      'how.step2.text': 'نحدد نطاق العمل، المدة الزمنية، والتكلفة بدقة قبل بدء أي تطوير.',
      'how.step3.title': 'نبنيه ونطلقه معًا',
      'how.step3.text': 'نطور النظام بواجهة عصرية ولوحة تحكم سهلة، ثم ننشره لك لتبدأ باستخدامه.',
      'how.step4.title': 'تسليم وتشغيل',
      'how.step4.text': 'السيستم ملكك بالكامل من أول يوم، وبنفضل معاك لأي دعم أو تطوير تحتاجه مع توسع شغلك.',
      'contact.title': 'مستعد تبدأ مشروعك',
      'contact.subtitle': 'حدثني عن مشروعك وسأرد عليك في أقرب وقت.',
      'contact.name': 'الاسم',
      'contact.namePlaceholder': 'اسمك الكامل',
      'contact.email': 'البريد الإلكتروني',
      'contact.emailPlaceholder': 'example@company.com',
      'contact.business': 'نوع نشاطك التجاري',
      'contact.businessPlaceholder': 'مثل: متجر إلكتروني، شركة ناشئة، مكتب محاسبة',
      'contact.message': 'الرسالة',
      'contact.messagePlaceholder': 'حدثني عن مشروعك وأهدافك...',
      'contact.submit': 'إرسال الرسالة',
      'footer.tagline': 'فريق تصميم وهندسة برمجيات نبني أنظمة مخصصة لأصحاب الأعمال.',
      'footer.copy': '© 2026 ALONSO. All rights reserved.',
      'footer.identity.desc': 'فريق تصميم وهندسة برمجيات نبني أنظمة مخصصة، مواقع سريعة، ومتاجر إلكترونية لأصحاب الأعمال في مصر والخليج.',
      'footer.social.github': 'GitHub',
      'footer.social.linkedin': 'LinkedIn',
      'footer.social.behance': 'Behance',
      'footer.social.dribbble': 'Dribbble',
      'footer.quickLinks.title': 'روابط سريعة',
      'footer.services.title': 'الخدمات والأنظمة',
      'footer.services.web': 'مواقع ومتاجر إلكترونية',
      'footer.services.systems': 'أنظمة إدارة مخصصة',
      'footer.services.hybrid': 'أنظمة سحابية وغير متصلة',
      'footer.services.consultation': 'استشارة تقنية مجانية',
      'footer.contact.title': 'اتصال مباشر',
      'footer.contact.location': 'الموقع',
      'footer.contact.locationValue': 'القاهرة، مصر',
      'footer.contact.email': 'البريد الإلكتروني',
      'footer.contact.phone': 'الهاتف',
      'footer.contact.hours': 'ساعات العمل',
      'footer.contact.hoursValue': 'السبت – الخميس، ٩ ص – ٥ م',
      'footer.copyright': '© 2026 ALONSO. جميع الحقوق محفوظة.',
      'footer.madeWith': 'صُنع بـ ❤️ في مصر',
      'footer.credits.developer': 'تم التطوير والتصميم بواسطة ',
      'footer.credits.copyright': '© 2026 Alonso. جميع الحقوق محفوظة.',
      'backToTop.label': 'العودة لأعلى',
      'backToTop.title': 'العودة لأعلى',
      'project.type': 'نظام مخصص',
      'project.visit': 'زيارة الموقع →',
      'form.sending': 'جاري الإرسال...',
      'form.success': 'تم إرسال رسالتك بنجاح، سنتواصل معك قريباً!',
      'theme.dark': 'التبديل للوضع الداكن',
      'theme.light': 'التبديل للوضع الفاتح',
      'lang.toggle': 'EN',
      'lang.toggleAria': 'تبديل اللغة',
      'system.stage1.title': 'تصميم واجهة تشد العميل',
      'system.stage1.text': 'واجهة سريعة ومريحة على الموبايل والكمبيوتر تخلي زوارك يثقوا في شغلك من أول ثانية.',
      'system.stage2.title': 'بنية برمجية نظيفة وسرعة صاروخية',
      'system.stage2.text': 'كود مكتوب باحترافية من الصفر من غير قوالب تقيلة، بيفتح في أجزاء من الثانية ويشيل أي ضغط شغل.',
      'system.stage3.title': 'حماية وتشفير كامل لبياناتك',
      'system.stage3.text': 'تأمين ضد الاختراق، صلاحيات محددة لكل موظف، ونسخ احتياطي يحفظ بيانات شركتك وعملاءك بأمان تام.',
      'system.stage4.title': 'لوحة تحكم كاملة ملكك 100%',
      'system.stage4.text': 'بتتحكم في كل تفصيلة بنفسك بسهولة، أونلاين أو أوفلاين، والنظام بيتجمع قدامك جاهز للانطلاق.',
    },
    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.projects': 'Projects',
      'nav.how': 'How it works',
      'nav.contact': 'Contact',
      'nav.cta.primary': 'Start your project',
      'hero.badge': '— Design & Engineering Agency',
      'hero.title': 'ALONSO',
      'hero.subtitle': 'We are ALONSO — a design and software engineering team building fast websites, online stores, and custom management systems for business owners in Egypt and the Gulf. No ready-made templates. No bloated code. Just systems that work.',
      'hero.cta.primary': 'Start your project',
      'hero.cta.secondary': 'View our work',
      'stats.projects': '3',
      'stats.projectsLabel': 'systems live today',
      'why.title': 'Why ALONSO',
      'why.subtitle': 'We do not sell cookie-cutter templates. Every site and system we build is designed around your actual workflow.',
      'why.item1.title': 'Fast delivery',
      'why.item1.text': 'We build exactly what you need — nothing more, nothing less — quickly and without bureaucratic delays.',
      'why.item2.title': '100% custom systems',
      'why.item2.text': 'No ready-made templates. Every system is designed specifically for your operations: accounting, staff, inventory, invoicing — online or offline.',
      'why.item3.title': 'Ongoing support',
      'why.item3.text': 'You own the system after launch, and we keep modifying and developing it as your needs change.',
      'services.title': 'Our services',
      'services.subtitle': 'From business card sites to custom administrative and accounting systems, we cover your entire digital transformation.',
      'services.web.title': 'Websites & Online Stores',
      'services.web.text': 'Sites that load fast and look sharp on every device. From a simple business card site to a full online store with payments and shipping.',
      'services.web.link': 'Request your site now →',
      'services.systems.title': 'Custom Management Systems',
      'services.systems.text': 'Tailored software for your operations: accounting, HR, payroll, inventory, invoicing — online or offline, built around how you actually work.',
      'services.systems.link': 'Request your system now →',
      'services.hybrid.title': 'Online & Offline Systems',
      'services.hybrid.text': 'Systems that run in the browser and on the shop floor. Whether you need a cloud system or an offline setup for your store, we build it to fit your space.',
      'services.hybrid.link': 'Request your system now →',
      'projects.title': 'Our real work',
      'projects.subtitle': 'Three live systems, published and available for review. Each one was built specifically for its client.',
      'projects.note': 'You can add and edit projects later from the admin panel — data is prepared for dynamic management.',
      'how.title': 'How we start',
      'how.subtitle': 'Four steps between you and your new digital system.',
      'how.step1.title': 'We talk about your problem',
      'how.step1.text': 'Tell us about the chaos you face in your business, and we will identify the right solution together.',
      'how.step2.title': 'We propose the system',
      'how.step2.text': 'We define the scope, timeline, and cost precisely before any development begins.',
      'how.step3.title': 'We build and launch together',
      'how.step3.text': 'We develop the system with a modern interface and easy control panel, then publish it for you to start using.',
      'how.step4.title': 'You own it, we support you',
      'how.step4.text': 'The system is entirely yours, and we keep developing and supporting it as your needs change.',
      'contact.title': 'Ready to start?',
      'contact.subtitle': 'Tell me about your project and I will get back to you soon.',
      'contact.name': 'Name',
      'contact.namePlaceholder': 'Your full name',
      'contact.email': 'Email',
      'contact.emailPlaceholder': 'example@company.com',
      'contact.business': 'Your business type',
      'contact.businessPlaceholder': 'e.g. online store, startup, accounting office',
      'contact.message': 'Message',
      'contact.messagePlaceholder': 'Tell me about your project and goals...',
      'contact.submit': 'Send message',
      'footer.tagline': 'A design and software engineering team building custom systems for business owners.',
      'footer.copy': '© 2026 ALONSO. All rights reserved.',
      'footer.identity.desc': 'A design and software engineering team building custom systems, fast websites, and online stores for business owners in Egypt and the Gulf.',
      'footer.social.github': 'GitHub',
      'footer.social.linkedin': 'LinkedIn',
      'footer.social.behance': 'Behance',
      'footer.social.dribbble': 'Dribbble',
      'footer.quickLinks.title': 'Quick Links',
      'footer.services.title': 'Services & Systems',
      'footer.services.web': 'Websites & Online Stores',
      'footer.services.systems': 'Custom Management Systems',
      'footer.services.hybrid': 'Online & Offline Systems',
      'footer.services.consultation': 'Free Technical Consultation',
      'footer.contact.title': 'Direct Contact',
      'footer.contact.location': 'Location',
      'footer.contact.locationValue': 'Cairo, Egypt',
      'footer.contact.email': 'Email',
      'footer.contact.phone': 'Phone',
      'footer.contact.hours': 'Working Hours',
      'footer.contact.hoursValue': 'Sat – Thu, 9 AM – 5 PM',
      'footer.copyright': '© 2026 ALONSO. All rights reserved.',
      'footer.madeWith': 'Made with ❤️ in Egypt',
      'footer.credits.developer': 'Developed & Designed by ',
      'footer.credits.copyright': '© 2026 Alonso. All rights reserved.',
      'project.type': 'Custom System',
      'project.visit': 'Visit site →',
      'form.sending': 'Sending...',
      'form.success': 'Your message has been sent. We will get back to you soon.',
      'theme.dark': 'Switch to dark mode',
      'theme.light': 'Switch to light mode',
      'lang.toggle': 'AR',
      'lang.toggleAria': 'Switch language',
      'system.stage1.title': 'Design & interface that win the client',
      'system.stage1.text': 'A fast, comfortable interface on mobile and desktop that makes your visitors trust your work from the first second.',
      'system.stage2.title': 'Clean code architecture and rocket speed',
      'system.stage2.text': 'Professional code written from scratch with no heavy templates — opens in fractions of a second and removes any workload pressure.',
      'system.stage3.title': 'Full protection and encryption for your data',
      'system.stage3.text': 'Protection against hacking, specific permissions for each employee, and backups that keep your company and customer data completely secure.',
      'system.stage4.title': 'Full control panel, 100% yours',
      'system.stage4.text': 'You control every detail yourself easily, online or offline, and the system is assembled before you ready to launch.',
      'arch.eyebrow': 'System architecture from the inside',
      'arch.heading': 'Not just an interface.. a complete system',
      'arch.s1.title': 'Client-winning design & interface',
      'arch.s1.desc': 'A fast, comfortable interface on mobile and desktop that makes your visitors trust your work from the first second.',
      'arch.s2.title': 'Clean code architecture and rocket speed',
      'arch.s2.desc': 'Professional code written from scratch with no heavy templates — opens in fractions of a second and removes any workload pressure.',
      'arch.s3.title': 'Full protection and encryption for your data',
      'arch.s3.desc': 'Protection against hacking, specific permissions for each employee, and backups that keep your company and customer data completely secure.',
      'arch.s4.title': 'Full control panel, 100% yours',
      'arch.s4.desc': 'You control every detail yourself easily, online or offline, and the system is assembled before you ready to launch.',
      'dive.eyebrow': 'A live example from our work',
      'dive.heading': 'Not just an accounting system — we build any digital dream you envision',
      'dive.s1.title': 'A modern interface for any field',
      'dive.s1.desc': 'Whether a landing page, e-commerce store, booking platform, or full management system — we design an interface that captivates your client and simplifies their work.',
      'dive.s2.title': 'Code tailored to your idea',
      'dive.s2.desc': 'No ready-made templates; we build every feature and database from scratch to suit the nature of your work, whatever the field.',
      'dive.s3.title': 'Global-standard protection and encryption',
      'dive.s3.desc': 'Full security for your data and your clients\' data, smart permissions per user, and automatic backups.',
      'dive.s4.title': 'Full ownership and flexible operation',
      'dive.s4.desc': 'The website or system is 100% yours after delivery, running online or offline, and developable as your project grows.',
    },
  };

  // ========================================================================
  // State
  // ========================================================================
  let state = {
    lang: 'ar',
    theme: 'dark',
  };

  // ========================================================================
  // Helpers
  // ========================================================================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function setAttr(el, key, val) {
    if (!el) return;
    if (key === 'textContent') el.textContent = val;
    else if (key === 'placeholder') el.placeholder = val;
    else el.setAttribute(key, val);
  }

  // ========================================================================
  // Admin Overrides: Read & Apply
  // ========================================================================
  function getContentOverrides() {
    try { return JSON.parse(localStorage.getItem('alonso-content-overrides') || '{}'); } catch { return {}; }
  }
  function getThemeOverrides() {
    try { return JSON.parse(localStorage.getItem('alonso-theme-overrides') || '{}'); } catch { return {}; }
  }
  function getBgOverrides() {
    try { return JSON.parse(localStorage.getItem('alonso-bg-overrides') || '{}'); } catch { return {}; }
  }
  function getProjectsOverrides() {
    try { return JSON.parse(localStorage.getItem('alonso-projects') || 'null'); } catch { return null; }
  }

  function applyOverrides() {
    // Content overrides (text)
    const content = getContentOverrides();
    Object.keys(content).forEach((key) => {
      // Support bilingual overrides: prefer key_<lang>, fall back to key
      const lang = (state && state.lang) || 'ar';
      const val = content[key + '_' + lang] || content[key];
      if (val === undefined) return;
      $$(`[data-i18n="${key}"]`).forEach((el) => {
        if (el.hasAttribute('data-i18n-html')) el.innerHTML = val;
        else el.textContent = val;
      });
      // Also update placeholders
      const pval = content[key + '_' + lang] || content[key];
      if (pval !== undefined) {
        $$(`[data-i18n-placeholder="${key}"]`).forEach((el) => {
          el.placeholder = pval;
        });
      }
    });

    // Theme CSS variable overrides
    const theme = getThemeOverrides();
    Object.keys(theme).forEach((key) => {
      document.documentElement.style.setProperty(key, theme[key]);
    });

    // Background image overrides
    const bg = getBgOverrides();
    if (bg.footer) {
      const footer = $('footer');
      if (footer) footer.style.backgroundImage = `url('${bg.footer}')`;
    }
    if (bg.body) {
      document.body.style.backgroundImage = `url('${bg.body}')`;
    }
    if (bg.header) {
      const header = $('#header');
      if (header) header.style.backgroundImage = `url('${bg.header}')`;
    }
    if (bg.hero) {
      const hero = $('#home');
      if (hero) hero.style.backgroundImage = `url('${bg.hero}')`;
    }

    renderFooterSocials();
    renderNavSocials();
    bindContactInfo();
  }

  // ===== Per-platform Social URLs =====
  const STORAGE_SOCIAL_URLS = "alonso-social-urls";
  function getSocialUrls() {
    try { return JSON.parse(localStorage.getItem(STORAGE_SOCIAL_URLS) || '{}'); } catch { return {}; }
  }

  const SOCIAL_PLATFORMS = ["instagram", "whatsapp", "linkedin", "github", "facebook", "twitter", "tiktok", "youtube", "behance", "telegram"];

  // Official 20x20 SVG icons (fill=currentColor so they inherit link color)
  const SOCIAL_ICONS = {
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="12.5" x2="17.51" y2="12.5"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.05 4.754c-6.657-2.96-13.709-.335-17.21 5.336C.048 13.335 4.08 22.33 9.106 23.45c4.613 1.01 9.635-2.418 10.944-7.77 1.292-5.238-3.076-11.268-10-10.926zm-2.41 11.09c-1.617 2.946-4.807 4.424-8.03 4.424-1.794 0-3.27-.46-4.172-1.293-.993-.92-1.6-2.167-1.886-3.42-.19-.876-.07-1.795.4-2.604.493-.85 1.195-1.58 2.124-2.017l-.001-.001c.24-.114.492-.212.748-.293a6 6 0 0 1 .806-.215c.567-.118 1.158-.172 1.77-.164.487.007.994.056 1.507.17.674.15 1.275.372 1.747.702.618.432.99 1.012 1.098 1.65.155.913.09 1.849-.215 2.746z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-4.75 0-2.08-1.06-4-3-5.48-.91-.36-1.82-.88-2.02-1.76-.2-.91-1.04-1.62-2.12-1.62-1.28 0-2.67.67-3.64 1.48-.15-.42-.49-.76-.89-.89-1.48-.82-3.59-.74-5.62 0-.41.13-.75.47-.89.89-.98.81-2.36 1.48-3.64 1.48-1.08 0-1.93-.71-2.12-1.62A2 2 0 0 1 3 11.75c0-1.65 3.3-4.4 6.44-4.75a3.37 3.37 0 0 0-.94 2.61v3.87m-9.89 5.14c-.01-.16-.02-.31-.02-.47 0-.88.42-1.58 1.08-2.12.12-.13.25-.26.39-.38.07-.02.15-.05.22-.07.26-.09.52-.16.79-.21.58-.1 1.16-.17 1.73-.2 1.02-.05 2.05-.07 3.08-.05 1.03-.02 2.07.02 3.09.05.57.03 1.15.11 1.73.2.27.05.52.12.79.21.07.02.15.05.22.07.14.13.27.26.39.38.67.54 1.08 1.24 1.08 2.12 0 .16-.01.31-.02.47"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2" ry="2"/><path d="M16 24a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4H4a4 4 0 0 0-4 4v12a4 4 0 0 0 4 4z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 0 4.5A2.78 2.78 0 0 0 3.4 19.5a22.6 22.6 0 0 0 8.6 0 2.78 2.78 0 0 0 1.94 2 29 29 0 0 0 4.6 0c1.88 0 3.75-.28 5.45-.75a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 0-4.5 29 29 0 0 0 0-4.5z"/><polygon points="10 15 16 12 10 9 10 15"/></svg>`,
    behance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2h-6c-2 0-3.2.6-3.9 1.5-.9 1.1-1.1 2.7-.7 4.2l.2.8c.4 1.4 1.1 2.8 2.3 3.8 1.1.9 2.6 1.1 4.1.8 1.5-.2 2.8-1 3.7-2.2l.4-.6c.5-.9.5-1.9.1-2.9-.6-1.4-1.7-2.2-3.2-2.6M17 14h-6c-2 0-3.2.6-3.9 1.5-.9 1.1-1.1 2.7-.7 4.2l.2.8c.4 1.4 1.1 2.8 2.3 3.8 1.1 .9 2.6 1.1 4.1.8 1.5-.2 2.8-1 3.7-2.2l.4-.6c.5-.9.5-1.9.1-2.9-.6-1.4-1.7-2.2-3.2-2.6"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.29 16.544l3.38-.572a1 1 0 0 1 1.48.516l1.78 3.162a.5.5 0 0 0 .93.0l3.99-4.873a1 1 0 0 1 1.5-.046l4.68 2.288a1 1 0 0 1 .5 1.84l-3.38 5.84a1 1 0 0 1-1.49-.542l-1.28-2.22a.5.5 0 0 0-.93 0l-2.01 2.45a1 1 0 0 1-1.5.046l-4.68-2.288a1 1 0 0 1-.5-1.84z"/></svg>`,
  };

  function normalizeWhatsAppUrl(url) {
    const trimmed = (url || '').trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    // bare number -> wa.me link
    const digits = trimmed.replace(/\D/g, '');
    return digits ? 'https://wa.me/' + digits : trimmed;
  }

  function renderFooterSocials() {
    const urls = getSocialUrls();
    const container = $('#footer-social-dynamic');
    if (!container) return;
    container.innerHTML = '';
    SOCIAL_PLATFORMS.forEach((platform) => {
      const url = (urls[platform] || '').trim();
      if (!url) return;
      const link = document.createElement('a');
      const href = platform === 'whatsapp' ? normalizeWhatsAppUrl(url) : url;
      if (!href) return;
      link.href = href;
      link.className = 'footer-social-link';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', platform);
      link.innerHTML = '<span class="social-icon" aria-hidden="true">' + (SOCIAL_ICONS[platform] || '') + '</span>';
      container.appendChild(link);
    });
  }

  // ===== Nav drawer social strip (mirrors footer's conditional social links) =====
  function renderNavSocials() {
    const urls = getSocialUrls();
    const container = $('#nav-social');
    if (!container) return;
    container.innerHTML = '';
    SOCIAL_PLATFORMS.forEach((platform) => {
      const url = (urls[platform] || '').trim();
      if (!url) return;
      const link = document.createElement('a');
      const href = platform === 'whatsapp' ? normalizeWhatsAppUrl(url) : url;
      if (!href) return;
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', platform);
      link.innerHTML = '<span class="social-icon" aria-hidden="true">' + (SOCIAL_ICONS[platform] || '') + '</span>';
      container.appendChild(link);
    });
  }

  function bindContactInfo() {
    const content = getContentOverrides();
    const lang = (state && state.lang) || 'ar';
    const suffix = '_' + lang;
    const setIf = (id, key, fallback) => {
      const el = $(id);
      if (!el) return;
      const val = content[key + suffix] || content[key] || fallback || '';
      if (val) el.textContent = val;
    };
    setIf('#footer-location-value', 'contact.locationVal');
    setIf('#footer-email-value', 'contact.email');
    setIf('#footer-phone-value', 'contact.phone');
    setIf('#footer-hours-value', 'contact.hours');

    // Contact section WhatsApp button
    const whatsappUrl = normalizeWhatsAppUrl(getSocialUrls().whatsapp);
    const btn = $('#contact-whatsapp-btn');
    if (btn && whatsappUrl) btn.href = whatsappUrl;
  }

  // ========================================================================
  // Language
  // ========================================================================
  function applyLang(lang) {
    state.lang = lang;
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.body.dir = dir;

    const t = I18N[lang];

    // Translate [data-i18n] while preserving structural child elements
    // (e.g. <span class="nav-index"> and <span class="nav-icon"> inside nav links).
    function setTextPreserveChildren(el, val) {
      Array.from(el.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) el.removeChild(node);
      });
      el.appendChild(document.createTextNode(val));
    }

    // Translate [data-i18n]
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t[key];
      if (val !== undefined) {
        if (el.hasAttribute('data-i18n-html')) el.innerHTML = val;
        else setTextPreserveChildren(el, val);
      }
    });

    // Translate [data-i18n-placeholder]
    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t[key];
      if (val !== undefined) el.placeholder = val;
    });

    // Translate ARIA attributes [data-i18n-aria="key.attr"]
    $$('[data-i18n-aria]').forEach((el) => {
      const raw = el.getAttribute('data-i18n-aria');
      const [key, attr] = raw.split('.');
      const val = t[key];
      if (val !== undefined) {
        if (attr === 'aria-label') el.setAttribute('aria-label', val);
        if (attr === 'title') el.setAttribute('title', val);
      }
    });

    // Lang toggle label
    const langLabel = $('#langToggle .lang-label');
    if (langLabel) langLabel.textContent = lang === 'ar' ? 'EN' : 'AR';
    const langBtn = $('#langToggle');
    if (langBtn) {
      langBtn.setAttribute('aria-label', t['lang.toggleAria']);
      langBtn.title = t['lang.toggleAria'];
    }

    // Theme toggle icon text (depends on language)
    updateThemeIcon();

    // Re-render projects (language-dependent titles/descriptions)
    renderProjects();

    // Re-apply admin content overrides after language switch
    applyOverrides();

    // Persist
    localStorage.setItem('alonso-lang', lang);

    // Dispatch custom event for other tabs/components (avoid re-entrancy)
    if (!window.__alonsoLangApplying) {
      window.__alonsoLangApplying = true;
      window.dispatchEvent(new CustomEvent('alonso-lang-change', { detail: { lang } }));
      window.__alonsoLangApplying = false;
    }
  }

  function toggleLanguage() {
    applyLang(state.lang === 'ar' ? 'en' : 'ar');
  }

  // ========================================================================
  // Theme
  // ========================================================================
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('alonso-theme', theme);
    updateThemeIcon();

    // Re-apply admin theme overrides after theme switch
    applyOverrides();
  }

  function updateThemeIcon() {
    const icon = $('#themeToggle .theme-icon');
    const t = I18N[state.lang];
    if (!icon) return;
    if (state.theme === 'dark') {
      icon.textContent = '☀️';
      icon.title = t['theme.light'];
    } else {
      icon.textContent = '🌙';
      icon.title = t['theme.dark'];
    }
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  // ========================================================================
  // Mobile Menu
  // ========================================================================
  function initMobileMenu() {
    const btn = $('#mobileMenu');
    const nav = $('#nav');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('nav-open');
    });

    // Primary CTA inside the drawer: scroll to contact + close menu
    const cta = $('#nav-cta');
    if (cta) {
      cta.addEventListener('click', (e) => {
        e.preventDefault();
        const target = $('#contact');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('nav-open');
      });
    }

    // Close on link click
    $$('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('nav-open');
      });
    });

    // Close when tapping outside the menu
    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('nav-open')) return;
      if (btn.contains(e.target) || nav.contains(e.target)) return;
      btn.setAttribute('aria-expanded', 'false');
      nav.classList.remove('nav-open');
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('nav-open')) {
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('nav-open');
        btn.focus();
      }
    });
  }

  // ========================================================================
  // Projects Rendering
  // ========================================================================
  function renderProjects() {
    const grid = $('#projectsGrid');
    if (!grid) return;

    // Check for admin projects override first
    const adminProjects = getProjectsOverrides();
    let data = adminProjects;

    if (!data) {
      // Fall back to initial data in HTML
      const dataEl = document.getElementById('projects-data');
      if (dataEl) {
        try {
          data = JSON.parse(dataEl.textContent);
        } catch {
          data = [];
        }
      } else {
        data = [];
      }
    }

    const lang = state.lang;
    const t = I18N[lang];

    grid.innerHTML = data.map((p) => {
      const title = lang === 'ar' ? p.titleAR : p.titleEN;
      const desc = lang === 'ar' ? p.descAR : p.descEN;
      const category = lang === 'ar' ? (p.categoryAR || t['project.type']) : (p.categoryEN || t['project.type']);
      const preview = p.preview || `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1280' height='800'%3E%3Crect width='100%25' height='100%25' fill='%23161b20'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%234b5563' font-family='sans-serif' font-size='24'%3ENo preview available%3C/text%3E%3C/svg%3E`;
      const coverUrl = p.cover || preview;
      return `
      <article class="project-card">
        <div class="project-card-inner">
          <div class="project-browser-frame">
            <div class="project-browser-bar">
              <span class="browser-dot"></span>
              <span class="browser-dot"></span>
              <span class="browser-dot"></span>
              <span class="browser-url" aria-hidden="true">${(() => { try { return new URL(p.url).hostname; } catch { return p.url || ''; } })()}</span>
            </div>
            <a href="${p.url}" target="_blank" rel="noopener" class="project-preview-link">
              <img class="project-preview-img" src="${coverUrl}" alt="${title}" loading="lazy" decoding="async" />
              <span class="project-preview-overlay"></span>
            </a>
          </div>
          <div class="project-meta">
            <span class="project-tag" data-i18n="project.type">${category}</span>
            <a href="${p.url}" target="_blank" rel="noopener" class="project-link-btn" data-i18n="project.visit">${t['project.visit']}</a>
          </div>
          <h3 class="project-title">${title}</h3>
          <p class="project-desc">${desc}</p>
          <div class="project-tags">
            ${p.tags.map((tag) => `<span class="project-tag-small">${tag}</span>`).join('')}
          </div>
        </div>
      </article>
    `;
    }).join('');
  }

  // ========================================================================
  // Contact Form
  // ========================================================================
  function initContactForm() {
    const form = $('#contactForm');
    const msg = $('#formMsg');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      const t = I18N[state.lang];

      // Show sending state
      msg.textContent = t['form.sending'];
      msg.style.color = 'var(--text-muted)';
      submitBtn.disabled = true;
      submitBtn.textContent = t['form.sending'];

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      data.date = Date.now();

      // Store submission in localStorage (admin panel reads this)
      try {
        const list = JSON.parse(localStorage.getItem('alonso-submissions') || '[]');
        list.push(data);
        localStorage.setItem('alonso-submissions', JSON.stringify(list));
      } catch {}

      // Simulate server response
      setTimeout(() => {
        msg.textContent = t['form.success'];
        msg.style.color = 'var(--accent)';
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        form.reset();
        setTimeout(() => { msg.textContent = ''; }, 5000);
      }, 1500);
    });
  }

  // ========================================================================
  // Header Scroll Effect
  // ========================================================================
  function initHeaderScroll() {
    const header = $('#header');
    if (!header) return;

    let lastScroll = 0;
    let rafScheduled = false;
    const onScroll = () => {
      if (rafScheduled) return;
      rafScheduled = true;
      requestAnimationFrame(() => {
        const sc = window.scrollY;
        if (sc > 40) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
        lastScroll = sc;
        rafScheduled = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ========================================================================
  // Motion: Staggered Reveal Animations
  // ========================================================================
  function initRevealAnimations() {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Elements to reveal
    const revealElements = $$('.reveal, .stagger-children, .why-item, .bento-card, .project-card, .step, .hero-content, .hero-visual, .section-header, .contact-info, .contact-form');

    if (prefersReducedMotion) {
      // Instant reveal for reduced motion
      revealElements.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.classList.add('revealed');
      });
      return;
    }

    // Staggered children observer - handles .stagger-children containers
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const container = entry.target;
            const items = container.querySelectorAll('.stagger-item, .why-item, .bento-card, .project-card, .step');

            items.forEach((item, index) => {
              item.classList.add('revealed');
            });

            container.classList.add('revealed');
            staggerObserver.unobserve(container);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    // Standard reveal observer for individual elements
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('revealed');
            revealObserver.unobserve(el);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    // Observe stagger containers first
    $$('.stagger-children, .why-grid, .bento-grid, .projects-grid, .steps-grid, .hero-inner, .contact-wrapper').forEach((el) => {
      staggerObserver.observe(el);
    });

    // Observe individual reveal elements not inside stagger containers
    $$('.reveal:not(.stagger-children), .hero-content, .hero-visual, .section-header, .contact-info, .contact-form').forEach((el) => {
      // Check if already inside a stagger container
      const inStagger = el.closest('.stagger-children, .why-grid, .bento-grid, .projects-grid, .steps-grid, .hero-inner, .contact-wrapper');
      if (!inStagger || inStagger === el) {
        revealObserver.observe(el);
      }
    });

    // Add initial hidden state via CSS classes (handled by CSS .reveal { opacity: 0; transform: translateY(28px); })
    // The .revealed class triggers the transition to opacity: 1, transform: none

    // Safety fallback: reveal any section still hidden once it's well within
    // view, so fast scrolling never leaves content ghosted.
    setTimeout(() => {
      revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) el.classList.add('revealed');
      });
    }, 1500);
  }

  // ========================================================================
  // Motion: Hover Micro-interactions
  // ========================================================================
  function initHoverInteractions() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Button hover: subtle scale + glow
    $$('.btn').forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-2px)';
        btn.style.boxShadow = '0 8px 24px rgba(42, 182, 115, 0.25)';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.boxShadow = '';
      });
      btn.addEventListener('mousedown', () => {
        btn.style.transform = 'translateY(0) scale(0.98)';
      });
      btn.addEventListener('mouseup', () => {
        btn.style.transform = 'translateY(-2px)';
      });
    });

    // Card hover: enhanced lift (CSS handles transform, we add subtle glow)
    $$('.why-item, .bento-card, .project-card').forEach((card) => {
      card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(42, 182, 115, 0.3)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.boxShadow = '';
      });
    });

    // Nav link hover: already handled by CSS ::after animation
    // But we can add a subtle color transition enhancement
    $$('.nav-link').forEach((link) => {
      link.addEventListener('mouseenter', () => {
        link.style.transition = 'color 180ms ease-out';
      });
    });

    // Theme/Lang toggle buttons: rotate icon on hover
    $$('#themeToggle, #langToggle').forEach((btn) => {
      const icon = btn.querySelector('.theme-icon, .lang-label');
      if (!icon) return;
      btn.addEventListener('mouseenter', () => {
        icon.style.transform = 'rotate(15deg) scale(1.1)';
        icon.style.transition = 'transform 180ms ease-out';
      });
      btn.addEventListener('mouseleave', () => {
        icon.style.transform = '';
      });
    });

    // Stat counters: animate on hover
    $$('.stat-value').forEach((stat) => {
      stat.addEventListener('mouseenter', () => {
        stat.style.transform = 'scale(1.05)';
        stat.style.transition = 'transform 180ms ease-out';
      });
      stat.addEventListener('mouseleave', () => {
        stat.style.transform = '';
      });
    });

    // Bento link arrow slide
    $$('.bento-link').forEach((link) => {
      const arrow = link.querySelector('.arrow');
      if (!arrow) return;
      link.addEventListener('mouseenter', () => {
        arrow.style.transform = 'translateX(6px)';
      });
      link.addEventListener('mouseleave', () => {
        arrow.style.transform = '';
      });
    });
  }

  // ========================================================================
  // Parallax Hero (subtle, reduced-motion aware)
  // ========================================================================
  function initParallaxHero() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const heroVisual = $('.hero-visual');
    const heroLogo = $('.hero-logo-3d');
    const heroSection = document.getElementById('home');
    if (!heroVisual || !heroLogo || !heroSection) return;

    // Cache hero height once (avoids layout read per scroll frame)
    const heroHeight = heroSection.offsetHeight;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const sc = window.scrollY;
        if (sc < heroHeight) {
          const progress = sc / heroHeight;
          // Subtle parallax: logo drifts slower than scroll (outer wrapper
          // only — the mouse tilt lives on the inner card)
          heroLogo.style.transform = `translateY(${progress * 30}px)`;
        }
        ticking = false;
      });
    }, { passive: true });
  }


  // ========================================================================
  // Hero Glow Mouse Tracking
  // ========================================================================
  function initHeroGlowTracking() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const heroGlow = $('#heroGlow');
    const heroGrid = $('#heroGrid');
    const heroSection = $('#home');
    if (!heroGlow || !heroSection) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    // Smooth interpolation animation loop — on-demand: only runs while the
    // glow is actually moving, self-stops when converged (no continuous rAF).
    let rafScheduled = false;
    function animateGlow() {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      heroGlow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;

      const dx = Math.abs(targetX - currentX);
      const dy = Math.abs(targetY - currentY);
      rafScheduled = false;
      if (dx < 0.2 && dy < 0.2) {
        rafId = null;
        return; // idle — stop the loop
      }
      rafId = requestAnimationFrame(animateGlow);
    }
    function startGlowLoop() {
      if (rafId || rafScheduled) return;
      rafScheduled = true;
      rafId = requestAnimationFrame(animateGlow);
    }

    // Track mouse on hero section
    heroSection.addEventListener('pointermove', (e) => {
      if (document.visibilityState !== 'visible') return;
      const rect = heroSection.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      startGlowLoop();
    }, { passive: true });

    // Reset when mouse leaves
    heroSection.addEventListener('pointerleave', () => {
      targetX = heroSection.offsetWidth / 2;
      targetY = heroSection.offsetHeight / 2;
      startGlowLoop();
    }, { passive: true });

    // Initialize at center
    targetX = heroSection.offsetWidth / 2;
    targetY = heroSection.offsetHeight / 2;
    currentX = targetX;
    currentY = targetY;

    // Also track on the grid canvas if present
    if (heroGrid) {
      heroGrid.addEventListener('pointermove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
        startGlowLoop();
      }, { passive: true });
    }

    // Pause when the tab is hidden, resume when visible
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible' && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
        rafScheduled = false;
      } else if (document.visibilityState === 'visible') {
        startGlowLoop();
      }
    });

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  // ========================================================================
  // Card Spotlight Effect (--mouse-x/--mouse-y CSS vars)
  // ========================================================================
  function initCardSpotlight() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // All cards that should have the spotlight effect
    const cards = $$('.bento-card, .project-card, .step, .why-item');

    cards.forEach((card) => {
      const updateSpotlight = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      };

      const resetSpotlight = () => {
        card.style.setProperty('--mouse-x', `${card.offsetWidth / 2}px`);
        card.style.setProperty('--mouse-y', `${card.offsetHeight / 2}px`);
      };

      card.addEventListener('pointermove', updateSpotlight, { passive: true });
      card.addEventListener('pointerleave', resetSpotlight, { passive: true });

      // Initialize at center
      resetSpotlight();
    });
  }

  // ========================================================================
  // Generic 3D Mouse Tilt for [data-tilt] elements
  // ========================================================================
  function initTiltCards() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    $$('[data-tilt]').forEach((el) => {
      const stage = el.querySelector('.why-item-3d-stage, .bento-card-3d-stage, .step-3d-stage');
      if (!stage) return;

      let rafId = null;
      let rafScheduled = false;
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      const maxTilt = 6;

      function animate() {
        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;
        const rotateX = currentY * -1;
        const rotateY = currentX;
        stage.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        const dx = Math.abs(targetX - currentX);
        const dy = Math.abs(targetY - currentY);
        rafScheduled = false;
        if (dx < 0.05 && dy < 0.05) {
          rafId = null;
          return; // converged — stop looping
        }
        rafId = requestAnimationFrame(animate);
      }
      function startTiltLoop() {
        if (rafId || rafScheduled) return;
        rafScheduled = true;
        rafId = requestAnimationFrame(animate);
      }

      el.addEventListener('pointermove', (e) => {
        if (document.visibilityState !== 'visible') return;
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        targetX = ((e.clientX - centerX) / (rect.width / 2)) * maxTilt;
        targetY = ((e.clientY - centerY) / (rect.height / 2)) * maxTilt;
        startTiltLoop();
      }, { passive: true });

      el.addEventListener('pointerleave', () => {
        targetX = 0;
        targetY = 0;
        startTiltLoop();
      }, { passive: true });

      currentX = 0;
      currentY = 0;
      targetX = 0;
      targetY = 0;

      // Pause/resume with tab visibility
      window.addEventListener('visibilitychange', () => {
        if (document.visibilityState !== 'visible' && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
          rafScheduled = false;
        } else if (document.visibilityState === 'visible') {
          startTiltLoop();
        }
      });

      window.addEventListener('beforeunload', () => {
        if (rafId) cancelAnimationFrame(rafId);
      });
    });
  }

  // ========================================================================
  // Scroll Progress Bar
  // ========================================================================
  function initScrollProgress() {
    const progressBar = $('.scroll-progress');
    if (!progressBar) return;

    // rAF-throttled: at most one update per frame, never on every scroll event
    let rafScheduled = false;
    const updateProgress = () => {
      if (rafScheduled) return;
      rafScheduled = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? scrollTop / docHeight : 0;
        progressBar.style.transform = `scaleX(${progress})`;
        rafScheduled = false;
      });
    };

    // Use passive listener for performance
    window.addEventListener('scroll', updateProgress, { passive: true });

    // Initial call
    updateProgress();
  }

  // ========================================================================
  // Back to Top Button (emerald glass badge + live scroll-progress ring)
  // ========================================================================
  function initBackToTop() {
    const btn = $('#backToTop');
    const wrap = $('#backToTopWrap');
    const ring = $('#scrollProgressRing');
    if (!btn || !wrap || !ring) return;

    const progressCircle = ring.querySelector('circle.progress');

    // rAF-throttled: at most one update per frame, never on every scroll event
    let rafScheduled = false;
    const update = () => {
      if (rafScheduled) return;
      rafScheduled = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? scrollTop / docHeight : 0;

        // Show/hide badge once past the threshold
        btn.classList.toggle('visible', scrollTop > 300);

        // Animate the scroll-progress ring (#2ECC8A emerald)
        if (progressCircle && ring) {
          const radius = 28;
          const circumference = 2 * Math.PI * radius;
          const offset = circumference * (1 - progress);
          progressCircle.style.strokeDashoffset = offset;
          ring.style.opacity = progress > 0.02 ? 1 : 0;
        }

        rafScheduled = false;
      });
    };

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // ========================================================================
  // Scroll-Driven 3D System Breakdown Showcase
  // ========================================================================
  function initScrollDrivenSystem() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const track = $('.scroll-track');
    const viewport = $('.stage-viewport');
    const scene = $('.scene-3d');
    const layers = $$('.layer');
    const calloutCards = $$('.callout-card');
    const calloutsContainer = $('.callouts');
    const progressCurrent = $('#sysProgressCurrent');
    if (!track || !viewport || !scene || !layers.length || !calloutCards.length || !progressCurrent) return;

    const STAGE_COUNT = 4;

    // Precompute base and exploded 3D transforms per layer
    const layerBase = [
      'translate3d(-60px, -40px, 60px) rotateX(-2deg) rotateY(2deg) scale(0.95)',
      'translate3d(40px, -20px, 30px) rotateX(2deg) rotateY(-2deg) scale(0.97)',
      'translate3d(-20px, 40px, 0) rotateX(-1deg) rotateY(1deg) scale(1)',
      'translate3d(20px, 60px, -30px) rotateX(1deg) rotateY(-1deg) scale(0.96)',
    ];
    const layerExploded = [
      'translate3d(-120px, -140px, 140px) rotateX(-12deg) rotateY(12deg) scale(0.85)',
      'translate3d(140px, -100px, 90px) rotateX(12deg) rotateY(-12deg) scale(0.88)',
      'translate3d(-80px, 140px, 60px) rotateX(-8deg) rotateY(8deg) scale(0.9)',
      'translate3d(80px, 160px, -90px) rotateX(8deg) rotateY(-8deg) scale(0.86)',
    ];

    // Respect prefers-reduced-motion: render layers statically, no 3D animation
    if (prefersReducedMotion) {
      layers.forEach((layer, i) => {
        layer.style.transform = layerBase[i];
      });
      scene.style.transform = 'none';
      progressCurrent.textContent = '01';
      callouts.forEach((card, i) => {
        card.classList.toggle('visible', i === 0);
        card.classList.toggle('active', i === 0);
      });
      return;
    }

    let ticking = false;

    function update() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const trackTop = track.getBoundingClientRect().top + scrollTop;
        const trackBottom = trackTop + track.offsetHeight;

        // Progress within the scroll track (0..1)
        const progress = (scrollTop - trackTop) / (track.offsetHeight - window.innerHeight);
        const clamped = Math.max(0, Math.min(1, progress));

        // Determine active stage (0-based) by quarters
        const stageIndex = Math.min(STAGE_COUNT - 1, Math.floor(clamped * STAGE_COUNT));
        const stageProgress = (clamped * STAGE_COUNT) - stageIndex; // 0..1 within stage

        // Update progress indicator
        progressCurrent.textContent = String(stageIndex + 1).padStart(2, '0');

        // Update callouts: only the active stage card is visible
        const hasActive = calloutCards.some((card, i) => {
          const isActive = i === stageIndex;
          card.classList.toggle('active', isActive);
          card.classList.toggle('visible', isActive);
          return isActive;
        });
        calloutsContainer.classList.toggle('visible', hasActive);

        // 3D layer animation: layers separate ("explode") toward the end of each stage,
        // then reassemble at the very end (stage 4 complete)
        const fullyAssembled = clamped >= 0.98;
        layers.forEach((layer, i) => {
          let transform;
          if (fullyAssembled) {
            // Reassemble: back to base positions
            transform = layerBase[i];
          } else if (stageIndex === i) {
            // Current stage layer: explode toward its exploded position
            const t = stageProgress;
            transform = interpolateTransform(layerBase[i], layerExploded[i], t);
          } else {
            transform = layerBase[i];
          }
          layer.style.transform = transform;
        });

        // Reassemble the whole scene slightly at the very end
        if (fullyAssembled) {
          scene.style.transform = 'rotateX(0) rotateY(0) scale(1)';
        } else {
          const sceneTilt = Math.sin(clamped * Math.PI) * 12;
          scene.style.transform = `rotateX(${sceneTilt}deg) rotateY(${sceneTilt * 0.8}deg) scale(${1 - clamped * 0.03})`;
        }

        ticking = false;
      });
    }

    function interpolateTransform(a, b, t) {
      // Simple lerp on translate/rotate/scale components of translate3d/rotateX/rotateY/scale
      const parse = (s) => {
        const m = {};
        (s.match(/translate3d\(([^)]*)\)|rotateX\(([^)]*)\)|rotateY\(([^)]*)\)|scale\(([^)]*)\)/g) || []).forEach((tok) => {
          if (tok.startsWith('translate3d(')) {
            const [x, y, z] = tok.slice(12, -1).split(',').map(Number);
            m.t = [x, y, z];
          } else if (tok.startsWith('rotateX(')) {
            m.rx = parseFloat(tok.slice(8, -1));
          } else if (tok.startsWith('rotateY(')) {
            m.ry = parseFloat(tok.slice(8, -1));
          } else if (tok.startsWith('scale(')) {
            m.s = parseFloat(tok.slice(6, -1));
          }
        });
        return m;
      };
      const A = parse(a);
      const B = parse(b);
      const lerp = (a, b, t) => a + (b - a) * t;
      const tx = lerp((A.t ?? [0, 0, 0])[0], (B.t ?? [0, 0, 0])[0], t);
      const ty = lerp((A.t ?? [0, 0, 0])[1], (B.t ?? [0, 0, 0])[1], t);
      const tz = lerp((A.t ?? [0, 0, 0])[2], (B.t ?? [0, 0, 0])[2], t);
      const rx = lerp(A.rx || 0, B.rx || 0, t);
      const ry = lerp(A.ry || 0, B.ry || 0, t);
      const sc = lerp(A.s || 1, B.s || 1, t);
      return `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${sc.toFixed(3)})`;
    }

    window.addEventListener('scroll', update, { passive: true });
    update();

    // Pause/resume with tab visibility
    window.addEventListener('visibilitychange', () => {
      ticking = false;
    });
  }

  // ========================================================================
  // Initialize All
  // ========================================================================
  function init() {
    // Load saved theme
    const savedTheme = localStorage.getItem('alonso-theme');
    if (savedTheme) state.theme = savedTheme;

    // Load saved language (default is 'ar' from HTML)
    const savedLang = localStorage.getItem('alonso-lang');
    if (savedLang) state.lang = savedLang;

    // Apply theme first (before first paint ideally, but we're in DOMContentLoaded)
    applyTheme(state.theme);

    // Apply language
    applyLang(state.lang);

    // Apply admin overrides (content, theme vars, backgrounds)
    applyOverrides();

    // Initialize components
    initMobileMenu();
    initContactForm();
    initHeaderScroll();
    initBackToTop();
    initRevealAnimations();
    initHoverInteractions();
    initParallaxHero();
    initHeroGlowTracking();
    initCardSpotlight();
    initTiltCards();
    initScrollDrivenSystem();
    initScrollProgress();
    initDiveShowcase();

    // Event listeners for toggles
    const langBtn = $('#langToggle');
    const themeBtn = $('#themeToggle');

    if (langBtn) langBtn.addEventListener('click', toggleLanguage);
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // ========================================================================
    // Cross-tab / Admin Panel Sync
    // ========================================================================

    // Listen for storage events from other tabs (admin panel)
    window.addEventListener('storage', (e) => {
      if (e.key === 'alonso-lang' && e.newValue) {
        applyLang(e.newValue);
      }
      if (e.key === 'alonso-theme' && e.newValue) {
        applyTheme(e.newValue);
      }
      if (e.key === 'alonso-content-overrides' || e.key === 'alonso-theme-overrides' || e.key === 'alonso-bg-overrides' || e.key === 'alonso-projects' || e.key === 'alonso-social-urls') {
        applyOverrides();
        if (e.key === 'alonso-projects' || e.key === 'alonso-content-overrides') {
          renderProjects();
        }
      }
    });

    // Listen for custom events from admin panel (same window)
    window.addEventListener('alonso-lang-change', (e) => {
      if (e.detail?.lang) applyLang(e.detail.lang);
    });

    window.addEventListener('alonso-content-change', () => {
      applyOverrides();
      renderProjects();
    });

    // Re-init reveal animations on language change (content may change)
    window.addEventListener('alonso-lang-change', initRevealAnimations);
  }

  // ========================================================================
  // Arch Scrollytelling Showcase
  // ========================================================================
  function initArchShowcase() {
    const section = document.getElementById('system');
    const stack = document.getElementById('archStack');
    if (!section || !stack) return;
    const layers = Array.from(stack.querySelectorAll('.arch-layer'));
    const cards = Array.from(section.querySelectorAll('.arch-card'));
    const counter = document.getElementById('archCounter');
    const barFill = document.getElementById('archBarFill');
    let active = false, ticking = false;

    const update = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const spread = Math.sin(progress * Math.PI) * 58;
      const rotZ = -26 + progress * 18;
      stack.style.transform = `rotateX(50deg) rotateZ(${rotZ.toFixed(1)}deg)`;
      const stage = Math.min(3, Math.floor(progress * 3.99));
      layers.forEach((layer, idx) => {
        const zOffset = (3 - idx) * (10 + spread);
        layer.style.transform = `translate3d(0, 0, ${zOffset.toFixed(1)}px)`;
        layer.classList.toggle('is-highlighted', idx === stage);
      });
      cards.forEach((card, idx) => card.classList.toggle('is-active', idx === stage));
      if (counter) counter.textContent = `0${stage + 1} / 04`;
      if (barFill) barFill.style.width = `${(stage + 1) * 25}%`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
  }

  // ========================================================================
  // X-Ray Scrollytelling Showcase (System-to-Code Dive)
  // ========================================================
  function initDiveShowcase() {
    const section = document.getElementById('system');
    if (!section) return;
    const sticky = section.querySelector('.dive-sticky');
    const zoom = document.getElementById('erpZoom');
    const info = section.querySelector('.dive-info');
    const bar = section.querySelector('.dive-progress');
    const cards = Array.from(section.querySelectorAll('.dive-card'));
    const panels = Array.from(section.querySelectorAll('.erp-layer-panel'));
    const counter = document.getElementById('diveCounter');
    const barFill = document.getElementById('diveBarFill');
    if (!sticky) return;

    // Phase boundaries as fractions of the section's scroll range:
    // P1: 0–25%, P2: 25–50%, P3: 50–75%, P4: 75–100%
    const PHASES = [0.25, 0.50, 0.75, 1.00];
    // Desktop gets a deep dive too (1 → 1.65); mobile goes further (1 → 1.9)
    // where the viewport is smaller.
    const ZOOM_MAX = window.matchMedia('(min-width: 769px)').matches ? 1.65 : 1.9;
    // Focal point (% of the dashboard) each stage zooms toward, so the dive
    // drifts across real details: interface → code → security → control.
    const FOCALS = [
      { x: 50, y: 40 },
      { x: 62, y: 32 },
      { x: 44, y: 52 },
      { x: 50, y: 60 },
    ];

    let ticking = false;
    let lastStageIdx = -1;

    function update() {
      ticking = false;

      const headerHeight = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--header-height') || '80'
      );

      const sectionTopAbs = section.getBoundingClientRect().top + window.scrollY;
      const stickyStart = sectionTopAbs - headerHeight;
      // Pinned range: the sticky stage is pinned for (section height - sticky height)
      const stickyHeight = sticky.offsetHeight || (window.innerHeight - headerHeight);
      const scrollRange = section.offsetHeight - stickyHeight;

      const progress = scrollRange > 0
        ? Math.min(1, Math.max(0, (window.scrollY - stickyStart) / scrollRange))
        : 0;

      // 1) Background zoom: 1 → ZOOM_MAX, GPU-composited scale, with the
      // focal point drifting per stage so each phase dives into a different detail
      if (zoom) {
        const scale = 1 + (ZOOM_MAX - 1) * progress;
        const fPos = progress * (FOCALS.length - 1);
        const fIdx = Math.min(FOCALS.length - 2, Math.floor(fPos));
        const fT = fPos - fIdx;
        const fx = FOCALS[fIdx].x + (FOCALS[fIdx + 1].x - FOCALS[fIdx].x) * fT;
        const fy = FOCALS[fIdx].y + (FOCALS[fIdx + 1].y - FOCALS[fIdx].y) * fT;
        zoom.style.transformOrigin = `${fx.toFixed(2)}% ${fy.toFixed(2)}%`;
        zoom.style.transform = `scale(${scale.toFixed(4)})`;
      }

      // 2) Active stage (cards + overlay panel + progress indicator)
      const stageIdx = Math.max(0, Math.min(3, PHASES.findIndex((b, i) => progress <= b && (i === 0 || progress > PHASES[i - 1]))));

      // Only update DOM classes when stage actually changes — avoids redundant class ops on every scroll tick
      if (stageIdx !== lastStageIdx) {
        cards.forEach((card, idx) => card.classList.toggle('is-active', idx === stageIdx));
        panels.forEach((panel, idx) => panel.classList.toggle('is-active', idx === stageIdx));

        // Sidebar "active" shifts through the nav per stage for depth
        const sidebarLinks = section.querySelectorAll('.erp-sidebar a');
        sidebarLinks.forEach((link, idx) => {
          link.classList.toggle('active', idx === stageIdx % sidebarLinks.length);
        });
        lastStageIdx = stageIdx;
      }

      // 3) Compact progress indicator (absolute inside the sticky viewport),
      // fading out at the very end of the section so it never lingers below it
      if (counter) counter.textContent = `0${stageIdx + 1} / 04`;
      if (barFill) barFill.style.width = `${(progress * 100).toFixed(1)}%`;
      if (bar) bar.classList.toggle('is-hidden', progress >= 0.96);
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    // Recompute on resize (sticky height changes with viewport height)
    const onResize = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    // IntersectionObserver-gated: only run the rAF loop when the section is visible
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (!entry) return;
      if (entry.isIntersecting) {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });
        update();
      } else {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
      }
    }, { threshold: 0 });

    observer.observe(section);
    update();
  }

  // ========================================================================
  // Boot
  // ========================================================================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();