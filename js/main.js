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
      'hero.badge': '— وكالة تصميم وهندسة برمجيات',
      'hero.title': 'ALONSO',
      'hero.subtitle': 'نحن في ALONSO — فريق تصميم وهندسة برمجيات نبني مواقع سريعة، متاجر إلكترونية، وأنظمة إدارة مخصصة لأصحاب الأعمال في مصر والخليج. لا قوالب جاهزة، ولا أكواد معقدة. فقط أنظمة تعمل.',
      'hero.cta.primary': 'ابدأ مشروعك',
      'hero.cta.secondary': 'شاهد أعمالنا',
      'stats.projects': '3',
      'stats.projectsLabel': 'نظام يعمل بالفعل',
      'hero.logo.caption': 'ALONSO </>',
      'why.title': 'لماذا ALONSO',
      'why.subtitle': 'لا نبيع قوالب جاهزة مكررة. كل موقع أو نظام نبنيه مصمم حسب سير العمل الفعلي لعميلك.',
      'why.item1.title': 'سرعة التسليم',
      'why.item1.text': 'نبني ما تحتاجه فعلاً — لا أكثر ولا أقل — في وقت قياسي وبدون تباطؤ بيروقراطي.',
      'why.item2.title': 'أنظمة مخصصة 100%',
      'why.item2.text': 'لا قوالب جاهزة. كل نظام يُصمم خصيصاً لعملياتك: محاسبة، موظفين، مخزون، فواتير — سحابي أو غير متصل.',
      'why.item3.title': 'دعم وتطوير مستمر',
      'why.item3.text': 'تملك النظام بعد الإطلاق، ونواصل تعديله وتطويره حسب متطلباتك المتغيرة.',
      'services.title': 'خدماتنا',
      'services.subtitle': 'من المواقع التعريفية إلى الأنظمة الإدارية والمحاسبية المخصصة، نغطي احتياجات تحولك الرقمي بالكامل.',
      'services.web.title': 'مواقع ومتاجر إلكترونية',
      'services.web.text': 'مواقع تُحمل بسرعة وتظهر بأناقة على كل جهاز. من موقع تعريف بسيط إلى متجر إلكتروني كامل مع الدفع والشحن.',
      'services.web.link': 'اطلب موقعك الآن →',
      'services.systems.title': 'أنظمة إدارة مخصصة',
      'services.systems.text': 'برمجيات مصممة لعملياتك: محاسبة، موارد بشرية، رواتب، مخزون، فواتير — بنظام سحابي أو غير متصل، حسب كيفية عملك الفعلية.',
      'services.systems.link': 'اطلب نظامك الآن →',
      'services.hybrid.title': 'أنظمة سحابية وغير متصلة',
      'services.hybrid.text': 'أنظمة تعمل في المتصفح وفي أرض المتجر. سواء احتجت نظاماً سحابياً أو إعداداً غير متصل لمتجرك، نبنيه ليناسب مساحتك.',
      'services.hybrid.link': 'اطلب نظامك الآن →',
      'projects.title': 'أعمالنا الحقيقية',
      'projects.subtitle': 'ثلاثة أنظمة تعمل بالفعل، منشورة ومتاحة للإطلاع. كل نظام بُني خصيصاً لاحتياجات عميله.',
      'projects.note': 'يمكنك إضافة وتعديل المشاريع لاحقاً من لوحة التحكم — البيانات معدة للإدارة الديناميكية.',
      'how.title': 'كيف نبدأ',
      'how.subtitle': 'أربع خطوات فقط بينك وبين نظامك الرقمي الجديد.',
      'how.step1.title': 'نحكي عن مشكلتك',
      'how.step1.text': 'تحدثنا عن الفوضى التي تواجهها في مشروعك، وسنحدد الحل المناسب معًا.',
      'how.step2.title': 'نقترح لك النظام',
      'how.step2.text': 'نحدد نطاق العمل، المدة الزمنية، والتكلفة بدقة قبل بدء أي تطوير.',
      'how.step3.title': 'نبنيه ونطلقه معًا',
      'how.step3.text': 'نطور النظام بواجهة عصرية ولوحة تحكم سهلة، ثم ننشره لك لتبدأ باستخدامه.',
      'how.step4.title': 'تملكه وندعمك',
      'how.step4.text': 'النظام ملكك تمامًا، ونواصل تطويره ودعمه حسب متطلباتك المتغيرة.',
      'contact.title': 'مستعد للبدء؟',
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
    },
    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.projects': 'Projects',
      'nav.how': 'How it works',
      'nav.contact': 'Contact',
      'hero.badge': '— Design & Engineering Agency',
      'hero.title': 'ALONSO',
      'hero.subtitle': 'We are ALONSO — a design and software engineering team building fast websites, online stores, and custom management systems for business owners in Egypt and the Gulf. No ready-made templates. No bloated code. Just systems that work.',
      'hero.cta.primary': 'Start your project',
      'hero.cta.secondary': 'View our work',
      'stats.projects': '3',
      'stats.projectsLabel': 'systems live today',
      'hero.logo.caption': 'ALONSO </>',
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
      $$(`[data-i18n="${key}"]`).forEach((el) => {
        if (el.hasAttribute('data-i18n-html')) el.innerHTML = content[key];
        else el.textContent = content[key];
      });
      // Also update placeholders
      $$(`[data-i18n-placeholder="${key}"]`).forEach((el) => {
        el.placeholder = content[key];
      });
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

    // Translate [data-i18n]
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t[key];
      if (val !== undefined) {
        if (el.hasAttribute('data-i18n-html')) el.innerHTML = val;
        else el.textContent = val;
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

    // Close on link click
    $$('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('nav-open');
      });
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

    grid.innerHTML = data.map((p) => `
      <article class="project-card">
        <div class="project-card-inner">
          <div class="project-meta">
            <span class="project-tag" data-i18n="project.type">${t['project.type']}</span>
            <a href="${p.url}" target="_blank" rel="noopener" class="project-link-btn" data-i18n="project.visit">${t['project.visit']}</a>
          </div>
          <h3 class="project-title">${lang === 'ar' ? p.titleAR : p.titleEN}</h3>
          <p class="project-desc">${lang === 'ar' ? p.descAR : p.descEN}</p>
          <div class="project-tags">
            ${p.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join('')}
          </div>
          <a href="${p.url}" target="_blank" rel="noopener" class="project-cover">
            <span class="project-cover-overlay"></span>
          </a>
        </div>
      </article>
    `).join('');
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
        threshold: 0.01,
        rootMargin: '0px 0px 150px 0px',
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
        threshold: 0.01,
        rootMargin: '0px 0px 150px 0px',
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

    // Add initial hidden state via CSS classes (handled by CSS .reveal { opacity: 0.25; transform: translateY(8px); })
    // The .revealed class triggers the transition to opacity: 1, transform: none

    // Safety fallback: never leave a section ghosted — reveal everything
    // after 1.5s regardless of observer state (fast checked-out scrolling).
    setTimeout(() => {
      revealElements.forEach((el) => el.classList.add('revealed'));
      $$('.stagger-children').forEach((el) => el.classList.add('revealed'));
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
  // Hero Logo Card Tilt (GPU transform, lerped rAF; targets the inner card
  // because the outer wrapper owns the scroll-parallax translateY)
  // ========================================================================
  function initHeroCardTilt() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const card = $('#heroLogoCard');
    const heroVisual = $('.hero-visual');
    if (!card || !heroVisual) return;

    const MAX_TILT = 10;
    let rafId = null;
    let targetX = 0, targetY = 0;   // rotateX / rotateY targets
    let currentX = 0, currentY = 0; // lerped values
    let shineX = 50, shineY = 35;   // --hero-shine-x / -y (%)

    function apply() {
      card.style.transform = `perspective(900px) rotateX(${currentX.toFixed(3)}deg) rotateY(${currentY.toFixed(3)}deg)`;
      card.style.setProperty('--hero-shine-x', `${shineX.toFixed(2)}%`);
      card.style.setProperty('--hero-shine-y', `${shineY.toFixed(2)}%`);
    }

    function loop() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      const settled =
        Math.abs(targetX - currentX) < 0.01 && Math.abs(targetY - currentY) < 0.01;
      if (settled) {
        currentX = targetX;
        currentY = targetY;
        apply();
        rafId = null;
        return;
      }
      apply();
      rafId = requestAnimationFrame(loop);
    }

    function kick() {
      if (rafId === null) rafId = requestAnimationFrame(loop);
    }

    heroVisual.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = (event.clientX - rect.left) / rect.width;  // 0..1
      const py = (event.clientY - rect.top) / rect.height;  // 0..1
      targetY = (px - 0.5) * 2 * MAX_TILT;
      targetX = -(py - 0.5) * 2 * MAX_TILT;
      shineX = px * 100;
      shineY = py * 100;
      kick();
    }, { passive: true });

    heroVisual.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      shineX = 50;
      shineY = 35;
      kick();
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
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
  // Back to Top Button
  // ========================================================================
  function initBackToTop() {
    const btn = $('#backToTop');
    if (!btn) return;

    let rafScheduled = false;
    const toggle = () => {
      if (rafScheduled) return;
      rafScheduled = true;
      requestAnimationFrame(() => {
        btn.classList.toggle('visible', window.scrollY > 300);
        rafScheduled = false;
      });
    };

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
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
    initHeroCardTilt();
    initHeroGlowTracking();
    initCardSpotlight();
    initTiltCards();
    initScrollProgress();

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
      if (e.key === 'alonso-content-overrides' || e.key === 'alonso-theme-overrides' || e.key === 'alonso-bg-overrides' || e.key === 'alonso-projects') {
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
  // Boot
  // ========================================================================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();