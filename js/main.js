/* ==========================================================================
   ALONSO — Web Design & Development
   Portfolio Interactivity
   ========================================================================== */

(function () {
  "use strict";

  // ---------- Translation Dictionary ----------
  const translations = {
    en: {
      "page.title": "ALONSO | Web Design & Development",
      "page.description": "A professional and modern portfolio website for a web designer and developer — ALONSO",
      "skipLink": "Skip to main content",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "nav.contactMe": "Contact Me",
      "hero.badge": "Web Designer & Developer",
      "hero.title": 'Building <span class="highlight">Exceptional</span> Digital Experiences',
      "hero.subtitle": "Modern UI design and responsive web development with a creative technical touch, focusing on performance and user experience.",
      "hero.myWork": "My Work",
      "hero.contactMe": "Contact Me",
      "hero.projects": "Projects",
      "hero.yearsExp": "Years Exp",
      "hero.happyClients": "Happy Clients",
      "about.title": "About Me",
      "about.p1": "Hello, I'm Alonso — a web designer and developer passionate about creating elegant, user-friendly interfaces and developing high-performance web applications using the latest technologies.",
      "about.p2": "A collected portfolio of web design and development work that blends creativity with clean engineering. I care about accessible, responsive interfaces and meaningful digital experiences.",
      "about.projects": "Projects",
      "about.yearsExp": "Years Exp",
      "about.tag": "Web Design & Development",
      "about.visualTitle": "Design. Develop. Inspire.",
      "about.visualText": "I turn ideas into digital products, paying attention to every detail from user experience to the very last line of code.",
      "services.title": "Services",
      "services.subtitle": "What I offer in web design and development",
      "services.ui.title": "UI Design",
      "services.ui.text": "Modern and attractive interfaces that prioritize user experience, with a focus on visual details and usability.",
      "services.frontend.title": "Frontend Development",
      "services.frontend.text": "Fast, responsive, and robust frontend development using HTML5, CSS3, and modern JavaScript, working on all devices.",
      "services.responsive.title": "Responsive Design",
      "services.responsive.text": "Ensuring your website works perfectly on mobile phones, tablets, and desktops alike.",
      "services.perf.title": "Performance Optimization",
      "services.perf.text": "Optimizing website loading speed and page performance to ensure a smooth user experience and better search engine rankings.",
      "projects.title": "My Latest Work",
      "projects.subtitle": "A collection of projects I have designed and developed",
      "projects.filter.all": "All",
      "projects.filter.design": "Design",
      "projects.filter.development": "Development",
      "projects.filter.branding": "Branding",
      "projects.p1.title": "Analytics Dashboard",
      "projects.p1.text": "Comprehensive dashboard design to display data and analytics clearly and easily.",
      "projects.p1.tag": "UI Design",
      "projects.p1.cat": "UI Design",
      "projects.p1.link": "View Project",
      "projects.p2.title": "E-commerce Store",
      "projects.p2.text": "Full e-commerce store allowing users to browse products and complete purchases easily.",
      "projects.p2.tag": "React",
      "projects.p2.cat": "Web Development",
      "projects.p2.link": "View Project",
      "projects.p3.title": "Brand Identity",
      "projects.p3.text": "Integrated visual identity for an emerging brand including logo, colors, and marketing materials.",
      "projects.p3.tag": "Branding",
      "projects.p3.cat": "Branding",
      "projects.p3.link": "View Project",
      "projects.p4.title": "Startup Website",
      "projects.p4.text": "Responsive startup website displaying services and products in a professional and modern style.",
      "projects.p4.tag": "Next.js",
      "projects.p4.cat": "Development",
      "projects.p4.link": "View Project",
      "projects.p5.title": "Fitness Tracking App",
      "projects.p5.text": "Smartphone app helping users track their workouts and health goals.",
      "projects.p5.tag": "Mobile App",
      "projects.p5.cat": "App Design",
      "projects.p5.link": "View Project",
      "projects.p6.title": "SaaS Landing Page",
      "projects.p6.text": "High-converting landing page for a SaaS program focused on convincing visitors to sign up.",
      "projects.p6.tag": "Landing Page",
      "projects.p6.cat": "Landing Page",
      "projects.p6.link": "View Project",
      "contact.title": "Contact Me",
      "contact.subtitle": "Have an idea or a project? I'd love to hear it. Send me a message and I'll get back to you as soon as possible.",
      "contact.email": "Email",
      "contact.location": "Location",
      "contact.locationVal": "Riyadh, Saudi Arabia",
      "contact.phone": "Phone",
      "contact.formTitle": "Send a Message",
      "contact.formSubtitle": "Fill out the form below and I'll get back to you within 24 hours.",
      "contact.name": "Full Name",
      "contact.namePh": "Enter your name",
      "contact.emailLabel": "Email",
      "contact.emailPh": "example@email.com",
      "contact.subject": "Subject",
      "contact.subjectPh": "Subject of your message",
      "contact.message": "Message",
      "contact.messagePh": "Type your message here...",
      "contact.send": "Send Message",
      "footer.brandText": "Modern web design and development, focusing on aesthetics, performance, and user experience.",
      "footer.quickLinks": "Quick Links",
      "footer.contact": "Contact",
      "footer.copyright": "ALONSO. All rights reserved.",
      "footer.designed": "Designed and developed by",
      "footer.madeWith": "Made with ❤️ in Egypt",
      "form.sending": "Sending...",
      "form.success": "Your message was sent successfully, I'll get back to you soon!",
      "backToTop": "Back to top",
      "theme.dark": "Switch to dark mode",
      "theme.light": "Switch to light mode",
      "lang.toggle": "AR",
      "lang.toggleAria": "Switch language",
    },
    ar: {
      "page.title": "ALONSO | تصميم وتطوير مواقع الويب",
      "page.description": "موقع محفظة احترافي وعصري لتصميم وتطوير مواقع الويب — ALONSO",
      "skipLink": "تخطي إلى المحتوى الرئيسي",
      "nav.home": "الرئيسية",
      "nav.about": "نبذة",
      "nav.services": "الخدمات",
      "nav.projects": "المشاريع",
      "nav.contact": "تواصل",
      "nav.contactMe": "تواصل معي",
      "hero.badge": "مصمم ومطور مواقع",
      "hero.title": 'بناء <span class="highlight">تجارب رقمية</span> استثنائية',
      "hero.subtitle": "تصميم واجهات عصرية وتطوير مواقع متجاوبة بلمسة تقنية إبداعية، مع تركيز على الأداء وتجربة المستخدم.",
      "hero.myWork": "أعمالي",
      "hero.contactMe": "تواصل معي",
      "hero.projects": "مشاريع",
      "hero.yearsExp": "سنوات خبرة",
      "hero.happyClients": "عملاء سعداء",
      "about.title": "نبذة عني",
      "about.p1": "مرحباً، أنا ألونسو — مصمم ومطور مواقع شغوف بإنشاء واجهات أنيقة وسهلة الاستخدام، وتطوير تطبيقات ويب عالية الأداء بأحدث التقنيات.",
      "about.p2": "مجموعة من أعمال تصميم وتطوير المواقع التي تمزج الإبداع بالهندسة النظيفة. أهتم بواجهات سهلة الوصول ومتجاوبة وتجارب رقمية ذات معنى.",
      "about.projects": "مشاريع",
      "about.yearsExp": "سنوات خبرة",
      "about.tag": "تصميم وتطوير مواقع",
      "about.visualTitle": "صمم. طور. ألهم.",
      "about.visualText": "أحول الأفكار إلى منتجات رقمية، مع الاهتمام بكل التفاصيل من تجربة المستخدم حتى آخر سطر كود.",
      "services.title": "الخدمات",
      "services.subtitle": "ما أقدمه في تصميم وتطوير المواقع",
      "services.ui.title": "تصميم الواجهات",
      "services.ui.text": "واجهات حديثة وجذابة تعطي الأولوية لتجربة المستخدم، مع التركيز على التفاصيل البصرية وسهولة الاستخدام.",
      "services.frontend.title": "تطوير الواجهات",
      "services.frontend.text": "تطوير واجهات أمامية سريعة ومتجاوبة وقوية باستخدام HTML5 وCSS3 وJavaScript الحديثة، تعمل على جميع الأجهزة.",
      "services.responsive.title": "تصميم متجاوب",
      "services.responsive.text": "التأكد من أن موقعك يعمل بشكل مثالي على الهواتف والأجهزة اللوحية وسطح المكتب.",
      "services.perf.title": "تحسين الأداء",
      "services.perf.text": "تحسين سرعة تحميل الموقع وأداء الصفحات لضمان تجربة مستخدم سلسة وترتيب أفضل في محركات البحث.",
      "projects.title": "آخر أعمالي",
      "projects.subtitle": "مجموعة من المشاريع التي صممتها وطورتها",
      "projects.filter.all": "الكل",
      "projects.filter.design": "تصميم",
      "projects.filter.development": "تطوير",
      "projects.filter.branding": "هوية بصرية",
      "projects.p1.title": "لوحة تحليلات",
      "projects.p1.text": "تصميم لوحة تحكم شاملة لعرض البيانات والتحليلات بوضوح وسهولة.",
      "projects.p1.tag": "تصميم الواجهات",
      "projects.p1.cat": "تصميم الواجهات",
      "projects.p1.link": "عرض المشروع",
      "projects.p2.title": "متجر إلكتروني",
      "projects.p2.text": "متجر إلكتروني متكامل يسمح للمستخدمين بتصفح المنتجات وإتمام الشراء بسهولة.",
      "projects.p2.tag": "React",
      "projects.p2.cat": "تطوير مواقع",
      "projects.p2.link": "عرض المشروع",
      "projects.p3.title": "هوية بصرية",
      "projects.p3.text": "هوية بصرية متكاملة لعلامة تجارية ناشئة تشمل الشعار والألوان والمواد التسويقية.",
      "projects.p3.tag": "هوية بصرية",
      "projects.p3.cat": "هوية بصرية",
      "projects.p3.link": "عرض المشروع",
      "projects.p4.title": "موقع شركة ناشئة",
      "projects.p4.text": "موقع متجاوب لشركة ناشئة يعرض الخدمات والمنتجات بأسلوب احترافي وعصري.",
      "projects.p4.tag": "Next.js",
      "projects.p4.cat": "تطوير",
      "projects.p4.link": "عرض المشروع",
      "projects.p5.title": "تطبيق تتبع اللياقة",
      "projects.p5.text": "تطبيق هاتف ذكي يساعد المستخدمين على تتبع تمارينهم وأهدافهم الصحية.",
      "projects.p5.tag": "تطبيق جوال",
      "projects.p5.cat": "تصميم تطبيق",
      "projects.p5.link": "عرض المشروع",
      "projects.p6.title": "صفحة هبوط SaaS",
      "projects.p6.text": "صفحة هبوط عالية التحويل لبرنامج SaaS تركز على إقناع الزوار بالتسجيل.",
      "projects.p6.tag": "صفحة هبوط",
      "projects.p6.cat": "صفحة هبوط",
      "projects.p6.link": "عرض المشروع",
      "contact.title": "تواصل معي",
      "contact.subtitle": "لديك فكرة أو مشروع؟ أحب أن أسمعها. أرسل لي رسالة وسأرد عليك في أقرب وقت ممكن.",
      "contact.email": "البريد الإلكتروني",
      "contact.location": "الموقع",
      "contact.locationVal": "الرياض، المملكة العربية السعودية",
      "contact.phone": "الهاتف",
      "contact.formTitle": "إرسال رسالة",
      "contact.formSubtitle": "املأ النموذج أدناه وسأرد عليك خلال 24 ساعة.",
      "contact.name": "الاسم الكامل",
      "contact.namePh": "أدخل اسمك",
      "contact.emailLabel": "البريد الإلكتروني",
      "contact.emailPh": "example@email.com",
      "contact.subject": "الموضوع",
      "contact.subjectPh": "موضوع رسالتك",
      "contact.message": "الرسالة",
      "contact.messagePh": "اكتب رسالتك هنا...",
      "contact.send": "إرسال الرسالة",
      "footer.brandText": "تصميم وتطوير مواقع حديث، مع التركيز على الجماليات والأداء وتجربة المستخدم.",
      "footer.quickLinks": "روابط سريعة",
      "footer.contact": "تواصل",
      "footer.copyright": "ALONSO. جميع الحقوق محفوظة.",
      "footer.designed": "صمم وطور بواسطة",
      "footer.madeWith": "صُنع بـ ❤️ في مصر",
      "form.sending": "جاري الإرسال...",
      "form.success": "تم إرسال رسالتك بنجاح، سنتواصل معك قريباً!",
      "backToTop": "العودة للأعلى",
      "theme.dark": "التبديل للوضع الداكن",
      "theme.light": "التبديل للوضع الفاتح",
      "lang.toggle": "EN",
      "lang.toggleAria": "تبديل اللغة",
    },
  };

  // ---------- Elements ----------
  const header = document.querySelector("header");
  const navLinks = document.querySelectorAll(".nav-links a");
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinksContainer = document.querySelector(".nav-links");
  const themeToggle = document.querySelector(".theme-toggle");
  const backToTop = document.querySelector(".back-to-top");
  const sections = document.querySelectorAll("section[id]");
  const contactForm = document.getElementById("contact-form");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const yearEl = document.getElementById("year");
  const langToggle = document.getElementById("lang-toggle");

  // ---------- Language Switcher ----------
  function applyLanguage(lang) {
    const t = translations[lang];
    if (!t) return;
    const isAr = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    langToggle.textContent = t["lang.toggle"];
    langToggle.setAttribute("aria-label", t["lang.toggleAria"]);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = t[key];
      if (value === undefined) return;
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = value;
      } else if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        if (el.hasAttribute("placeholder")) el.placeholder = value;
      } else {
        el.textContent = value;
      }
    });

    // placeholders via data-i18n-placeholder
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = t[key];
      if (value !== undefined) el.placeholder = value;
    });

    // title tag
    document.title = t["page.title"];

    // font switching
    document.body.style.fontFamily = isAr
      ? '"Cairo", "Noto Sans Arabic", system-ui, sans-serif'
      : "";

    localStorage.setItem("alonso-lang", lang);
    // re-apply admin content overrides after language switch
    applyOverrides();
  }

  function toggleLanguage() {
    const current = localStorage.getItem("alonso-lang") || "en";
    applyLanguage(current === "en" ? "ar" : "en");
  }

  langToggle.addEventListener("click", toggleLanguage);

  // ---------- Footer year ----------
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------- Theme toggle ----------
  themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme === "light";
    document.documentElement.dataset.theme = isLight ? "dark" : "light";
    themeToggle.textContent = isLight ? "🌙" : "☀️";
    themeToggle.setAttribute(
      "aria-label",
      isLight ? translations[currentLang()]["theme.dark"] : translations[currentLang()]["theme.light"]
    );
    localStorage.setItem("alonso-theme", isLight ? "dark" : "light");
    // re-apply admin theme/background overrides after theme switch
    applyOverrides();
  });

  function currentLang() {
    return localStorage.getItem("alonso-lang") || "en";
  }

  const savedTheme = localStorage.getItem("alonso-theme");
  if (savedTheme) {
    document.documentElement.dataset.theme = savedTheme;
    themeToggle.textContent = savedTheme === "light" ? "☀️" : "🌙";
  }

  // ---------- Mobile menu ----------
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinksContainer.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", isOpen);
    mobileMenuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksContainer.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.setAttribute("aria-label", "Open menu");
    });
  });

  // ---------- Hide/show header on scroll ----------
  let lastScrollY = window.scrollY;
  window.addEventListener("scroll", () => {
    if (window.scrollY > lastScrollY && window.scrollY > 100) {
      header.classList.add("hidden");
    } else {
      header.classList.remove("hidden");
    }
    lastScrollY = window.scrollY;

    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------- Active nav link on scroll ----------
  function setActiveLink() {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 120) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", setActiveLink);
  window.addEventListener("load", setActiveLink);

  // ============================================================================
// MOTION: Staggered Reveal Animations with IntersectionObserver
// ============================================================================
function initRevealAnimations() {
  // Check reduced motion preference
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    // Instant reveal for reduced motion
    document.querySelectorAll(".reveal, .stagger-item").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.classList.add("revealed");
    });
    document.querySelectorAll(".stagger-children").forEach((el) => {
      el.classList.add("revealed");
    });
    return;
  }

  // Staggered children observer - handles .stagger-children containers
  const staggerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const container = entry.target;
          const items = container.querySelectorAll(".stagger-item");

          items.forEach((item, index) => {
            // Calculate delay with cap at max stagger
            const delay = Math.min(index * 0.08, 0.6);
            item.style.transitionDelay = `${delay}s`;

            // Force reflow to ensure transition starts
            item.offsetHeight; // eslint-disable-line no-unused-expressions
            item.classList.add("revealed");
          });

          container.classList.add("revealed");
          staggerObserver.unobserve(container);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -60px 0px",
    }
  );

  // Standard reveal observer for .reveal elements
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;

          // If element has stagger delay classes, they're already in CSS
          // Just add revealed class to trigger
          el.classList.add("revealed");

          // If it's a stagger container, also trigger children
          if (el.classList.contains("stagger-children")) {
            const items = el.querySelectorAll(".stagger-item");
            items.forEach((item, index) => {
              const delay = Math.min(index * 0.08, 0.6);
              item.style.transitionDelay = `${delay}s`;
              item.offsetHeight; // force reflow
              item.classList.add("revealed");
            });
          }

          revealObserver.unobserve(el);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -80px 0px",
    }
  );

  // Observe stagger containers first (they handle their own children)
  document.querySelectorAll(".stagger-children").forEach((el) => {
    staggerObserver.observe(el);
  });

  // Observe standard reveal elements
  document.querySelectorAll(".reveal:not(.stagger-children)").forEach((el) => {
    revealObserver.observe(el);
  });

  // Also observe reveal elements that are inside stagger containers but not the container itself
  document.querySelectorAll(".stagger-children .reveal").forEach((el) => {
    revealObserver.observe(el);
  });
}

// Initialize on DOM ready
initRevealAnimations();

// Re-init on language change (content may change)
window.addEventListener("alonso-lang-change", initRevealAnimations);

  // ---------- Animated counters ----------
  const statNumbers = document.querySelectorAll(".number[data-target]");
  let counted = false;

  function animateCounters() {
    if (counted) return;
    const aboutSection = document.getElementById("about");
    const rect = aboutSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
      counted = true;
      statNumbers.forEach((el) => {
        const target = +el.getAttribute("data-target");
        const duration = 1600;
        const start = performance.now();

        function count(now) {
          const progress = (now - start) / duration;
          if (progress < 1) {
            const value = Math.floor(progress * target);
            el.textContent = value;
            requestAnimationFrame(count);
          } else {
            el.textContent = target + (target >= 1000 ? "+" : "");
          }
        }
        requestAnimationFrame(count);
      });
    }
  }

  window.addEventListener("scroll", animateCounters);
  window.addEventListener("load", animateCounters);

  // ---------- Project filter ----------
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const show = filter === "all" || category === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });

  // ---------- Admin overrides: content ----------
  function getContentOverrides() { try { return JSON.parse(localStorage.getItem("alonso-content-overrides") || "{}"); } catch { return {}; } }
  function getThemeOverrides() { try { return JSON.parse(localStorage.getItem("alonso-theme-overrides") || "{}"); } catch { return {}; } }
  function getBgOverrides() { try { return JSON.parse(localStorage.getItem("alonso-bg-overrides") || "{}"); } catch { return {}; } }

  function applyOverrides() {
    const content = getContentOverrides();
    Object.keys(content).forEach((k) => {
      // find elements with data-i18n == k
      document.querySelectorAll(`[data-i18n="${k}"]`).forEach((el) => {
        if (el.hasAttribute("data-i18n-html")) el.innerHTML = content[k];
        else el.textContent = content[k];
      });
    });
    const theme = getThemeOverrides();
    Object.keys(theme).forEach((k) => document.documentElement.style.setProperty(k, theme[k]));
    const bg = getBgOverrides();
    if (bg.footer) {
      const f = document.querySelector("footer");
      if (f) f.style.backgroundImage = `url('${bg.footer}')`;
    }
    if (bg.body) document.body.style.backgroundImage = `url('${bg.body}')`;
  }
  applyOverrides();

  // ---------- Contact form ----------
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const status = contactForm.querySelector(".form-status");
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      const lang = currentLang();
      status.textContent = translations[lang]["form.sending"];
      status.className = "form-status";
      submitBtn.disabled = true;
      submitBtn.textContent = translations[lang]["form.sending"];

      const data = {
        name: contactForm.name.value,
        email: contactForm.email.value,
        subject: contactForm.subject.value,
        message: contactForm.message.value,
        date: Date.now(),
      };
      try {
        const list = JSON.parse(localStorage.getItem("alonso-submissions") || "[]");
        list.push(data);
        localStorage.setItem("alonso-submissions", JSON.stringify(list));
      } catch {}

      setTimeout(() => {
        status.textContent = translations[lang]["form.success"];
        status.className = "form-status success";
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        contactForm.reset();
      }, 1500);
    });
  }

  // listen for language changes from admin panel (other tab)
  window.addEventListener("storage", (e) => {
    if (e.key === "alonso-lang" && e.newValue) {
      applyLanguage(e.newValue);
    }
  });
  // listen for language changes from admin panel (same window)
  window.addEventListener("alonso-lang-change", (e) => {
    if (e.detail?.lang) applyLanguage(e.detail.lang);
  });

  // ---------- Init language ----------
  applyLanguage(currentLang());
  applyOverrides();
})();
