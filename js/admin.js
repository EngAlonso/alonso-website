(function () {
  "use strict";
  const STORAGE_CONTENT = "alonso-content-overrides";
  const STORAGE_THEME = "alonso-theme-overrides";
  const STORAGE_BG = "alonso-bg-overrides";
  const STORAGE_SUBMISSIONS = "alonso-submissions";

  // ===== Default Content (from main.js translations) =====
  const DEFAULT_CONTENT = {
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
      "hero.badge": "— Design & Engineering Agency",
      "hero.title": "ALONSO",
      "hero.subtitle": "We are ALONSO — a design and software engineering team building fast websites, online stores, and custom management systems for business owners in Egypt and the Gulf. No ready-made templates. No bloated code. Just systems that work.",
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

      // System Showcase
      "system.title": "System Showcase Title",
      "system.subtitle": "System Showcase Subtitle",
      "system.feature1": "System Feature 1",
      "system.feature2": "System Feature 2",
      "system.feature3": "System Feature 3",

      // Why ALONSO
      "why.title": "Why ALONSO Title",
      "why.subtitle": "Why ALONSO Subtitle",
      "why.item1": "Why ALONSO Item 1",
      "why.item2": "Why ALONSO Item 2",
      "why.item3": "Why ALONSO Item 3",

      // How It Works
      "how.title": "How It Works Title",
      "how.subtitle": "How It Works Subtitle",
      "how.step1": "Step 1",
      "how.step2": "Step 2",
      "how.step3": "Step 3",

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
      "hero.badge": "— وكالة تصميم وهندسة برمجيات",
      "hero.title": "ALONSO",
      "hero.subtitle": "نحن ألونسو — فريق تصميم وهندسة برمجيات يبني مواقع ويب سريعة ومتاجر إلكترونية وأنظمة إدارة مخصصة لأصحاب الأعمال في مصر والخليج. لا قوالب جاهزة. لا كود باهظ. فقط أنظمة تعمل.",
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
    }
  };

  // ===== Auto-save & Toast System =====
  let saveTimeout = null;
  let hasUnsavedChanges = false;
  let isSaving = false;
  let contentActiveSection = null;

  function showToast(message, type = "success", duration = 3000) {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.setAttribute("role", "alert");
    toast.setAttribute("aria-live", "polite");

    const icons = {
      success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
      error: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
      warning: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
    };

    toast.innerHTML = `${icons[type] || icons.success}<span>${message}</span>`;
    container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => toast.classList.add("show"));

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // ===== Confirmation Modal (replaces confirm()) =====
  let confirmResolve = null;
  function showConfirm(message) {
    return new Promise((resolve) => {
      confirmResolve = resolve;
      const modal = document.getElementById("confirm-modal");
      const msgEl = document.getElementById("confirm-message");
      const okBtn = document.getElementById("confirm-ok");
      const cancelBtn = document.getElementById("confirm-cancel");
      if (!modal || !msgEl || !okBtn || !cancelBtn) {
        resolve(false);
        return;
      }
      msgEl.textContent = message;
      modal.classList.add("open");

      const cleanup = () => {
        modal.classList.remove("open");
        okBtn.removeEventListener("click", onOk);
        cancelBtn.removeEventListener("click", onCancel);
        modal.querySelector(".modal-backdrop").removeEventListener("click", onCancel);
      };
      const onOk = () => { cleanup(); resolve(true); };
      const onCancel = () => { cleanup(); resolve(false); };
      okBtn.addEventListener("click", onOk, { once: true });
      cancelBtn.addEventListener("click", onCancel, { once: true });
      modal.querySelector(".modal-backdrop").addEventListener("click", onCancel, { once: true });
    });
  }

  // ===== Helper Functions =====
  function escapeHtml(text) {
    if (text === null || text === undefined) return "";
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return String(text).replace(/[&<>"']/g, m => map[m]);
  }

  function escapeAttr(text) {
    if (text === null || text === undefined) return "";
    return String(text).replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function getBg() {
    try { return JSON.parse(localStorage.getItem(STORAGE_BG) || "{}"); } catch { return {}; }
  }
  function setBg(o) { localStorage.setItem(STORAGE_BG, JSON.stringify(o)); }

  function updateStats() {
    const data = getContent();
    const totalKeys = Object.keys(data).length;
    const enKeys = Object.keys(data).filter(k => k.endsWith("_en")).length;
    const arKeys = Object.keys(data).filter(k => k.endsWith("_ar")).length;
    const statEdits = document.querySelector(".admin-card-label:nth-of-type(3)");
    if (statEdits) statEdits.textContent = `${enKeys} EN / ${arKeys} AR (${totalKeys} total)`;
  }

  function markUnsaved() {
    hasUnsavedChanges = true;
    const statusEl = document.getElementById("save-status");
    if (statusEl) {
      statusEl.textContent = "Unsaved changes";
      statusEl.className = "save-status unsaved";
    }
  }

  function markSaving() {
    isSaving = true;
    const statusEl = document.getElementById("save-status");
    const saveBtn = document.getElementById("save-all");
    if (statusEl) {
      statusEl.textContent = "Saving...";
      statusEl.className = "save-status saving";
    }
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.innerHTML = `<svg class="spinner" width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="31.4 31.4" stroke-linecap="round"></circle></svg> Saving...`;
    }
  }

  function markSaved() {
    hasUnsavedChanges = false;
    isSaving = false;
    const statusEl = document.getElementById("save-status");
    const saveBtn = document.getElementById("save-all");
    if (statusEl) {
      statusEl.textContent = "All changes saved";
      statusEl.className = "save-status saved";
    }
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg> Save All`;
    }
  }

  function debouncedSave() {
    if (saveTimeout) clearTimeout(saveTimeout);
    markUnsaved();
    saveTimeout = setTimeout(() => {
      saveAll();
    }, 1500);
  }

  function saveAll() {
    if (isSaving) return;
    markSaving();

    // theme
    const themeOverrides = {};
    document.querySelectorAll("[data-var]").forEach((inp) => {
      if (inp.value) themeOverrides[inp.dataset.var] = inp.value;
    });
    localStorage.setItem(STORAGE_THEME, JSON.stringify(themeOverrides));

    // social media URLs
    saveSocialUrls();

    // Notify main site of changes
    window.dispatchEvent(new CustomEvent("alonso-content-change"));
    window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_THEME, newValue: JSON.stringify(themeOverrides) }));

    setTimeout(() => {
      markSaved();
      showToast("Changes saved successfully", "success");
    }, 300);
  }

  // ===== Navigation =====
  const navBtns = document.querySelectorAll(".admin-nav-btn");
  const views = document.querySelectorAll(".admin-view");
  const titleEl = document.getElementById("admin-page-title");
  navBtns.forEach((b) => {
    b.addEventListener("click", () => {
      navBtns.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      views.forEach((v) => v.classList.remove("active"));
      document.getElementById("view-" + b.dataset.view).classList.add("active");
      titleEl.textContent = b.textContent;
      if (b.dataset.view === "submissions") renderSubmissions();
      if (b.dataset.view === "content") {
        // Set default active section if not already set
        if (!contentActiveSection) {
          contentActiveSection = "hero";
          document.querySelectorAll(".content-tab-btn").forEach((btn) => {
            btn.classList.remove("active");
            btn.setAttribute("aria-selected", "false");
          });
          const heroTab = document.querySelector('.content-tab-btn[data-section="hero"]');
          if (heroTab) {
            heroTab.classList.add("active");
            heroTab.setAttribute("aria-selected", "true");
          }
        }
        renderContent();
      }
      if (b.dataset.view === "projects") renderProjects();
      if (b.dataset.view === "backgrounds") renderSectionBackgrounds();
      if (b.dataset.view === "settings") renderStorageInfo();
      if (b.dataset.view === "overview") renderOverview();
      // Initialize reveal animations for the new view
      setTimeout(initAdminRevealAnimations, 0);
    });
  });

  // ===== Sticky Topbar: Sidebar Toggle =====
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const adminSidebar = document.querySelector(".admin-sidebar");
  if (sidebarToggle && adminSidebar) {
    sidebarToggle.addEventListener("click", () => {
      adminSidebar.classList.toggle("open");
    });

    // Close sidebar when clicking backdrop
    adminSidebar.addEventListener("click", (e) => {
      if (e.target === adminSidebar) {
        adminSidebar.classList.remove("open");
      }
    });
  }

  // ===== Preview Site Button =====
  const previewBtn = document.getElementById("preview-site-btn");
  if (previewBtn) {
    previewBtn.addEventListener("click", () => {
      window.open("index.html", "_blank");
    });
  }

  // ===== Save All Button =====
  document.getElementById("save-all").addEventListener("click", saveAll);

  // ===== Language Toggle =====
  const langBtn = document.getElementById("admin-lang");
  function currentLang() { return localStorage.getItem("alonso-lang") || "en"; }
  function setLangBtn() { langBtn.textContent = currentLang() === "ar" ? "EN" : "AR"; }

  const adminTranslations = {
    en: {
      "overview": "Overview", "content": "Content", "theme": "Colors & Theme",
      "backgrounds": "Backgrounds", "submissions": "Submissions",
      "viewSite": "← View Site", "save": "Save Changes",
      "statSubmissions": "Total Submissions", "statUnread": "Unread", "statEdits": "Saved Edits",
      "hint": "Use the sidebar to manage site content, colors, backgrounds, and view form submissions.",
      "contentHint": "Edit text keys. Changes apply to the main site after Save.",
      "add": "Add", "clearAll": "Clear All", "footerBg": "Footer background image URL",
      "bodyBg": "Body background image URL (optional)", "bgHint": "Leave empty to use default.",
      "themeHint": "Colors are saved to the site theme on Save.",
      "title": "Admin Panel",
      "nav.overview": "Overview",
      "overview.title": "Overview",
      "overview.subtitle": "Quick status and storage info",
      "overview.activeProjects": "Active Projects",
      "overview.contactSubmissions": "Contact Submissions",
      "overview.activeSocialLinks": "Active Social Links",
      "overview.storageUsage": "Storage Usage",
      "overview.noProjects": "No projects yet",
      "overview.noSubmissions": "No submissions yet",
      "overview.noSocialLinks": "No social links yet",

      // Navigation
      "nav.generalBranding": "General & Branding",
      "nav.themeColors": "Theme & Colors",
      "nav.backgrounds": "Backgrounds",
      "nav.contentEditor": "Content Editor",
      "nav.projectsManager": "Projects Manager",
      "nav.submissions": "Submissions",
      "nav.backupImport": "Backup & Import",
      "nav.viewSite": "← View Site",

      // Branding
      "branding.siteIdentity": "Site Identity",
      "branding.siteTitle": "Website Title",
      "branding.favicon": "Favicon URL",
      "branding.logo": "Logo (URL or upload)",
      "branding.upload": "Upload",
      "branding.footerText": "Footer Text",
      "branding.socialLinks": "Social Media & Contact Links",
      "branding.socialHint": "Add, edit, reorder, or toggle visibility of your social/contact links.",
      "branding.type": "Type",
      "branding.social.whatsapp": "WhatsApp",
      "branding.social.linkedin": "LinkedIn",
      "branding.social.github": "GitHub",
      "branding.social.behance": "Behance",
      "branding.social.email": "Email",
      "branding.social.phone": "Phone",
      "branding.social.twitter": "Twitter/X",
      "branding.social.instagram": "Instagram",
      "branding.social.custom": "Custom",
      "branding.socialUrlsTitle": "Social Media &amp; Contact URLs",
      "branding.socialUrlsHint": "Enter your profile links. Leave a field empty to hide that icon in the footer.",
      "branding.social.instagramUrl": "Instagram",
      "branding.social.whatsappUrl": "WhatsApp",
      "branding.social.linkedinUrl": "LinkedIn",
      "branding.social.githubUrl": "GitHub",
      "branding.social.facebookUrl": "Facebook",
      "branding.social.twitterUrl": "X (Twitter)",
      "branding.social.tiktokUrl": "TikTok",
      "branding.social.youtubeUrl": "YouTube",
      "branding.social.behanceUrl": "Behance",
      "branding.social.telegramUrl": "Telegram",
      "branding.contactInfo": "Contact Details",
      "branding.contactInfoHint": "Phone, email, location, and working hours shown in the footer.",
      "branding.social.location": "Location",
      "branding.social.hours": "Working Hours",
      "branding.labelEN": "Label (EN)",
      "branding.labelAR": "Label (AR)",
      "branding.url": "URL",
      "branding.icon": "Icon",
      "branding.visible": "Visible",
      "branding.add": "Add Link",

      // Theme
      "theme.colorPalette": "Color Palette",
      "theme.colorHint": "Live color pickers mapped to CSS variables. Changes preview instantly.",
      "theme.primaryColor": "Primary Color",
      "theme.primaryDark": "Primary Dark",
      "theme.background": "Background",
      "theme.surface": "Surface / Card",
      "theme.text": "Text Color",
      "theme.textMuted": "Muted Text",
      "theme.border": "Border",
      "theme.shadow": "Shadow",
      "theme.resetDefault": "Reset to Default Theme",
      "theme.applyPreview": "Apply Preview",
      "theme.lightModeColors": "Light Mode Overrides",
      "theme.lightHint": "Optional: Customize light mode colors separately.",
      "theme.lightBg": "Light Background",
      "theme.lightText": "Light Text",
      "theme.lightTextMuted": "Light Muted Text",
      "theme.lightCard": "Light Surface",
      "theme.lightBorder": "Light Border",
      "theme.lightShadow": "Light Shadow",
      "theme.typography": "Typography & Spacing",
      "theme.fontFamily": "Font Family",
      "theme.borderRadius": "Border Radius (px)",
      "theme.transitionSpeed": "Transition Speed (s)",

      // Backgrounds
      "bg.sectionManager": "Section Backgrounds Manager",
      "bg.sectionHint": "Configure background for each section: color, gradient, image, and overlay opacity.",
      "bg.globalBackgrounds": "Global Backgrounds",
      "bg.bodyImage": "Body Background Image",
      "bg.footerImage": "Footer Background Image",
      "bg.size": "Size",
      "bg.size.cover": "Cover",
      "bg.size.contain": "Contain",
      "bg.size.auto": "Auto",
      "bg.size.stretch": "Stretch (100% 100%)",

      // Content
      "content.bilingualEditor": "Bilingual Content Editor (EN / AR)",
      "content.editorHint": "Edit all text content side-by-side in English and Arabic. Toggle section visibility.",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "footer.quickLinks": "Quick Links",
      "branding.navLinks": "Navigation",

      // Content Section Keys - Hero
      "hero.badge": "Hero Badge",
      "hero.title": "Hero Title",
      "hero.subtitle": "Hero Subtitle",
      "hero.myWork": "Hero CTA Primary",
      "hero.contactMe": "Hero CTA Secondary",
      "hero.projects": "Hero Stat: Projects",
      "hero.yearsExp": "Hero Stat: Years Exp",
      "hero.happyClients": "Hero Stat: Happy Clients",

      // Content Section Keys - About
      "about.title": "About Title",
      "about.p1": "About Paragraph 1",
      "about.p2": "About Paragraph 2",
      "about.projects": "About Stat: Projects",
      "about.yearsExp": "About Stat: Years Exp",
      "about.tag": "About Visual Tag",
      "about.visualTitle": "About Visual Title",
      "about.visualText": "About Visual Text",

      // Content Section Keys - Services
      "services.title": "Services Title",
      "services.subtitle": "Services Subtitle",
      "services.ui.title": "Service: UI Design Title",
      "services.ui.text": "Service: UI Design Text",
      "services.frontend.title": "Service: Frontend Title",
      "services.frontend.text": "Service: Frontend Text",
      "services.responsive.title": "Service: Responsive Title",
      "services.responsive.text": "Service: Responsive Text",
      "services.perf.title": "Service: Performance Title",
      "services.perf.text": "Service: Performance Text",

      // Content Section Keys - Projects
      "projects.title": "Projects Title",
      "projects.subtitle": "Projects Subtitle",
      "projects.filter.all": "Projects Filter: All",
      "projects.filter.design": "Projects Filter: Design",
      "projects.filter.development": "Projects Filter: Development",
      "projects.filter.branding": "Projects Filter: Branding",
      "projects.p1.title": "Project 1 Title",
      "projects.p1.text": "Project 1 Text",
      "projects.p1.tag": "Project 1 Tag",
      "projects.p1.cat": "Project 1 Category",
      "projects.p1.link": "Project 1 Link",
      "projects.p2.title": "Project 2 Title",
      "projects.p2.text": "Project 2 Text",
      "projects.p2.tag": "Project 2 Tag",
      "projects.p2.cat": "Project 2 Category",
      "projects.p2.link": "Project 2 Link",
      "projects.p3.title": "Project 3 Title",
      "projects.p3.text": "Project 3 Text",
      "projects.p3.tag": "Project 3 Tag",
      "projects.p3.cat": "Project 3 Category",
      "projects.p3.link": "Project 3 Link",
      "projects.p4.title": "Project 4 Title",
      "projects.p4.text": "Project 4 Text",
      "projects.p4.tag": "Project 4 Tag",
      "projects.p4.cat": "Project 4 Category",
      "projects.p4.link": "Project 4 Link",
      "projects.p5.title": "Project 5 Title",
      "projects.p5.text": "Project 5 Text",
      "projects.p5.tag": "Project 5 Tag",
      "projects.p5.cat": "Project 5 Category",
      "projects.p5.link": "Project 5 Link",
      "projects.p6.title": "Project 6 Title",
      "projects.p6.text": "Project 6 Text",
      "projects.p6.tag": "Project 6 Tag",
      "projects.p6.cat": "Project 6 Category",
      "projects.p6.link": "Project 6 Link",

      // Content Section Keys - Contact
      "contact.title": "Contact Title",
      "contact.subtitle": "Contact Subtitle",
      "contact.email": "Contact Email Label",
      "contact.location": "Contact Location Label",
      "contact.locationVal": "Contact Location Value",
      "contact.phone": "Contact Phone Label",
      "contact.formTitle": "Contact Form Title",
      "contact.formSubtitle": "Contact Form Subtitle",
      "contact.name": "Contact Form: Name Label",
      "contact.namePh": "Contact Form: Name Placeholder",
      "contact.emailLabel": "Contact Form: Email Label",
      "contact.emailPh": "Contact Form: Email Placeholder",
      "contact.subject": "Contact Form: Subject Label",
      "contact.subjectPh": "Contact Form: Subject Placeholder",
      "contact.message": "Contact Form: Message Label",
      "contact.messagePh": "Contact Form: Message Placeholder",
      "contact.send": "Contact Form: Send Button",

      // Content Section Keys - Footer
      "footer.brandText": "Footer Brand Text",
      "footer.quickLinks": "Footer Quick Links Title",
      "footer.contact": "Footer Contact Title",
      "footer.copyright": "Footer Copyright",
      "footer.designed": "Footer Designed By",
      "footer.madeWith": "Footer Made With",

      // Content Section Keys - Navigation
      "nav.home": "Nav: Home",
      "nav.about": "Nav: About",
      "nav.services": "Nav: Services",
      "nav.projects": "Nav: Projects",
      "nav.contact": "Nav: Contact",
      "nav.contactMe": "Nav: Contact Me",

      // Studio: Live Preview & JSON Inspector
      "nav.livePreview": "Live Preview",
      "nav.jsonInspector": "JSON Inspector",
      "preview.title": "Live Preview",
      "preview.refresh": "Refresh",
      "preview.desktop": "Desktop",
      "preview.mobile": "Mobile (375px)",
      "inspector.title": "JSON State Inspector",
      "inspector.copy": "Copy",
      "inspector.validate": "Validate",
      "inspector.save": "Save",

      // Projects
      "projects.manager": "Projects / Portfolio Manager",
      "projects.addNew": "Add New Project",
      "projects.managerHint": "Full CRUD: Add, edit, delete, reorder. Supports cover image, gallery images, demo/repo URLs, featured toggle.",
      "projects.titleEN": "Title (EN)",
      "projects.titleAR": "Title (AR)",
      "projects.category": "Category",
      "projects.filter.design": "Design",
      "projects.filter.development": "Development",
      "projects.filter.branding": "Branding",
      "branding.social.custom": "Custom",
      "projects.tags": "Tags (comma separated)",
      "projects.descEN": "Description (EN)",
      "projects.descAR": "Description (AR)",
      "projects.images": "Images",
      "projects.coverImage": "Cover Image (URL or upload)",
      "projects.galleryImages": "Gallery Images (multiple URLs or upload)",
      "projects.demoURL": "Live Demo URL",
      "projects.repoURL": "GitHub / Repo URL",
      "projects.featured": "Featured Project",
      "projects.saveProject": "Save Project",
      "projects.uploadMultiple": "Upload Multiple",

      // Submissions
      "submissions.title": "Form Submissions",
      "submissions.clearAll": "Clear All",

      // Settings
      "settings.backupTitle": "Backup & Restore",
      "settings.backupHint": "Export all site configuration as JSON, or import a previous backup to restore everything.",
      "settings.exportConfig": "Export Configuration",
      "settings.exportDesc": "Download a complete JSON backup of all settings: branding, theme, backgrounds, content, projects, and social links.",
      "settings.exportBtn": "Export Config (JSON)",
      "settings.importConfig": "Import Configuration",
      "settings.importDesc": "Upload a previously exported JSON file to restore all settings. This will overwrite current configuration.",
      "settings.importBtn": "Import Config (JSON)",
      "settings.defaultsTitle": "Reset to Defaults",
      "settings.defaultsHint": "Danger zone: Reset specific sections or the entire site to factory defaults.",
      "settings.resetBranding": "Reset Branding",
      "settings.resetTheme": "Reset Theme",
      "settings.resetContent": "Reset Content",
      "settings.resetProjects": "Reset Projects",
      "settings.resetBackgrounds": "Reset Backgrounds",
      "settings.resetAll": "Reset Everything",
      "settings.storageInfo": "Storage Info",

      // Common
      "common.save": "Save Changes",
      "common.cancel": "Cancel"
    },
    ar: {
      "overview": "نظرة عامة", "content": "المحتوى", "theme": "الألوان والثيم",
      "backgrounds": "الخلفيات", "submissions": "الطلبات",
      "viewSite": "← عرض الموقع", "save": "حفظ التغييرات",
      "statSubmissions": "إجمالي الطلبات", "statUnread": "غير مقروء", "statEdits": "تعديلات محفوظة",
      "hint": "استخدم القائمة الجانبية لإدارة محتوى الموقع والألوان والخلفيات وعرض طلبات النموذج.",
      "contentHint": "عدّل مفاتيح النصوص. التغييرات تُطبق على الموقع الرئيسي بعد الحفظ.",
      "add": "إضافة", "clearAll": "مسح الكل", "footerBg": "رابط صورة خلفية التذييل",
      "bodyBg": "رابط صورة خلفية الجسم (اختياري)", "bgHint": "اتركه فارغاً لاستخدام الافتراضي.",
      "themeHint": "الألوان تُحفظ في ثيم الموقع عند الحفظ.",
      "title": "لوحة التحكم",
      "nav.overview": "نظرة عامة",
      "overview.title": "نظرة عامة",
      "overview.subtitle": "حالة سريعة ومعلومات التخزين",
      "overview.activeProjects": "المشاريع النشطة",
      "overview.contactSubmissions": "طلبات التواصل",
      "overview.activeSocialLinks": "روابط التواصل النشطة",
      "overview.storageUsage": "استخدام التخزين",
      "overview.noProjects": "لا توجد مشاريع",
      "overview.noSubmissions": "لا توجد طلبات",
      "overview.noSocialLinks": "لا توجد روابط تواصل",

      // Navigation
      "nav.generalBranding": "الهوية والتواصل",
      "nav.themeColors": "الألوان والخلفيات",
      "nav.backgrounds": "الخلفيات",
      "nav.contentEditor": "المحتوى والأقسام",
      "nav.projectsManager": "إدارة المشاريع",
      "nav.submissions": "الرسائل الواردة",
      "nav.backupImport": "النسخ الاحتياطي",
      "nav.viewSite": "← عرض الموقع",

      // Branding
      "branding.siteIdentity": "هوية الموقع",
      "branding.siteTitle": "عنوان الموقع",
      "branding.favicon": "رابط الفافيكون",
      "branding.logo": "الشعار (رابط أو رفع)",
      "branding.upload": "رفع",
      "branding.footerText": "نص التذييل",
      "branding.socialLinks": "روابط التواصل الاجتماعي",
      "branding.socialHint": "أضف، عدّل، رتّب، أو أخفِ روابط التواصل.",
      "branding.type": "النوع",
      "branding.social.whatsapp": "واتساب",
      "branding.social.linkedin": "لينكد إن",
      "branding.social.github": "جيت هب",
      "branding.social.behance": "بيهانس",
      "branding.social.email": "بريد إلكتروني",
      "branding.social.phone": "هاتف",
      "branding.social.twitter": "تويتر/إكس",
      "branding.social.instagram": "انستغرام",
      "branding.social.custom": "مخصص",
      "branding.socialUrlsTitle": "روابط وسائل التواصل وجهات الاتصال",
      "branding.socialUrlsHint": "أدخل روابط ملفاتك الشخصية. اترك الحقل فارغاً لإخفاء هذه الصفحة من التذييل.",
      "branding.social.instagramUrl": "انستغرام",
      "branding.social.whatsappUrl": "واتساب",
      "branding.social.linkedinUrl": "لينكد إن",
      "branding.social.githubUrl": "جيت هب",
      "branding.social.facebookUrl": "فيسبوك",
      "branding.social.twitterUrl": "إكس (تويتر)",
      "branding.social.tiktokUrl": "تيك توك",
      "branding.social.youtubeUrl": "يوتيوب",
      "branding.social.behanceUrl": "بيهانس",
      "branding.social.telegramUrl": "تيليغرام",
      "branding.contactInfo": "بيانات التواصل",
      "branding.contactInfoHint": "الهاتف، البريد الإلكتروني، الموقع، وساعات العمل المعروضة في التذييل.",
      "branding.social.location": "الموقع",
      "branding.social.hours": "ساعات العمل",
      "branding.labelEN": "العنوان (EN)",
      "branding.labelAR": "العنوان (AR)",
      "branding.url": "الرابط",
      "branding.icon": "أيقونة",
      "branding.visible": "مرئي",
      "branding.add": "إضافة رابط",

      // Theme
      "theme.colorPalette": "لوحة الألوان",
      "theme.colorHint": "منتقيات ألوان مباشرة مرتبطة بمتغيرات CSS. التغييرات تظهر فوراً.",
      "theme.primaryColor": "اللون الأساسي",
      "theme.primaryDark": "اللون الأساسي الداكن",
      "theme.background": "الخلفية",
      "theme.surface": "السطح / البطاقة",
      "theme.text": "لون النص",
      "theme.textMuted": "نص باهت",
      "theme.border": "الحدود",
      "theme.shadow": "الظل",
      "theme.resetDefault": "إعادة للثيم الافتراضي",
      "theme.applyPreview": "تطبيق المعاينة",
      "theme.lightModeColors": "ألوان الوضع الفاتح",
      "theme.lightHint": "اختياري: تخصيص ألوان الوضع الفاتح بشكل منفصل.",
      "theme.lightBg": "خلفية فاتحة",
      "theme.lightText": "نص فاتح",
      "theme.lightTextMuted": "نص باهت فاتح",
      "theme.lightCard": "سطح فاتح",
      "theme.lightBorder": "حدود فاتحة",
      "theme.lightShadow": "ظل فاتح",
      "theme.typography": "الطباعة والمسافات",
      "theme.fontFamily": "عائلة الخط",
      "theme.borderRadius": "نصف قطر الحدود (بكسل)",
      "theme.transitionSpeed": "سرعة الانتقال (ثانية)",

      // Backgrounds
      "bg.sectionManager": "مدير خلفيات الأقسام",
      "bg.sectionHint": "ضبط خلفية كل قسم: لون، تدرج، صورة، وشفافية التراكب.",
      "bg.globalBackgrounds": "الخلفيات العامة",
      "bg.bodyImage": "صورة خلفية الجسم",
      "bg.footerImage": "صورة خلفية التذييل",
      "bg.size": "الحجم",
      "bg.size.cover": "تغطية",
      "bg.size.contain": "احتواء",
      "bg.size.auto": "تلقائي",
      "bg.size.stretch": "تمديد (100% 100%)",

      // Content
      "content.bilingualEditor": "محرر المحتوى ثنائي اللغة (EN / AR)",
      "content.editorHint": "عدّل كل النصوص جنباً إلى جنب بالإنجليزية والعربية. تبديل ظهور الأقسام.",
      "nav.home": "الرئيسية",
      "nav.about": "نبذة",
      "nav.services": "الخدمات",
      "nav.projects": "المشاريع",
      "nav.contact": "تواصل",
      "footer.quickLinks": "روابط سريعة",
      "branding.navLinks": "روابط التنقل",

      // Content Section Keys - Hero
      "hero.badge": "شارة البطل",
      "hero.title": "عنوان البطل",
      "hero.subtitle": "نص البطل الفرعي",
      "hero.myWork": "زر البطل الأساسي",
      "hero.contactMe": "زر البطل الثانوي",
      "hero.projects": "إحصائية البطل: المشاريع",
      "hero.yearsExp": "إحصائية البطل: سنوات الخبرة",
      "hero.happyClients": "إحصائية البطل: العملاء السعداء",

      // Content Section Keys - System Showcase
      "system.title": "عنوان نموذج النظام",
      "system.subtitle": "نص نموذج النظام الفرعي",
      "system.feature1": "ميزة النظام 1",
      "system.feature2": "ميزة النظام 2",
      "system.feature3": "ميزة النظام 3",

      // Content Section Keys - Why ALONSO
      "why.title": "عنوان section ليه تختارنا",
      "why.subtitle": "نص ليه تختارنا الفرعي",
      "why.item1": "عنصر ليه تختارنا 1",
      "why.item2": "عنصر ليه تختارنا 2",
      "why.item3": "عنصر ليه تختارنا 3",

      // Content Section Keys - About
      "about.title": "عنوان نبذة عني",
      "about.p1": "فقرة نبذة 1",
      "about.p2": "فقرة نبذة 2",
      "about.projects": "إحصائية نبذة: المشاريع",
      "about.yearsExp": "إحصائية نبذة: سنوات الخبرة",
      "about.tag": "وسم المرئي",
      "about.visualTitle": "عنوان المرئي",
      "about.visualText": "نص المرئي",

      // Content Section Keys - Services
      "services.title": "عنوان الخدمات",
      "services.subtitle": "نص الخدمات الفرعي",
      "services.ui.title": "خدمة: عنوان تصميم الواجهات",
      "services.ui.text": "خدمة: نص تصميم الواجهات",
      "services.frontend.title": "خدمة: عنوان تطوير الواجهات",
      "services.frontend.text": "خدمة: نص تطوير الواجهات",
      "services.responsive.title": "خدمة: عنوان التصميم المتجاوب",
      "services.responsive.text": "خدمة: نص التصميم المتجاوب",
      "services.perf.title": "خدمة: عنوان تحسين الأداء",
      "services.perf.text": "خدمة: نص تحسين الأداء",

      // Content Section Keys - Projects
      "projects.title": "عنوان المشاريع",
      "projects.subtitle": "نص المشاريع الفرعي",
      "projects.filter.all": "فلتر المشاريع: الكل",
      "projects.filter.design": "فلتر المشاريع: تصميم",
      "projects.filter.development": "فلتر المشاريع: تطوير",
      "projects.filter.branding": "فلتر المشاريع: هوية بصرية",
      "projects.p1.title": "مشروع 1: العنوان",
      "projects.p1.text": "مشروع 1: النص",
      "projects.p1.tag": "مشروع 1: الوسم",
      "projects.p1.cat": "مشروع 1: التصنيف",
      "projects.p1.link": "مشروع 1: الرابط",
      "projects.p2.title": "مشروع 2: العنوان",
      "projects.p2.text": "مشروع 2: النص",
      "projects.p2.tag": "مشروع 2: الوسم",
      "projects.p2.cat": "مشروع 2: التصنيف",
      "projects.p2.link": "مشروع 2: الرابط",
      "projects.p3.title": "مشروع 3: العنوان",
      "projects.p3.text": "مشروع 3: النص",
      "projects.p3.tag": "مشروع 3: الوسم",
      "projects.p3.cat": "مشروع 3: التصنيف",
      "projects.p3.link": "مشروع 3: الرابط",
      "projects.p4.title": "مشروع 4: العنوان",
      "projects.p4.text": "مشروع 4: النص",
      "projects.p4.tag": "مشروع 4: الوسم",
      "projects.p4.cat": "مشروع 4: التصنيف",
      "projects.p4.link": "مشروع 4: الرابط",
      "projects.p5.title": "مشروع 5: العنوان",
      "projects.p5.text": "مشروع 5: النص",
      "projects.p5.tag": "مشروع 5: الوسم",
      "projects.p5.cat": "مشروع 5: التصنيف",
      "projects.p5.link": "مشروع 5: الرابط",
      "projects.p6.title": "مشروع 6: العنوان",
      "projects.p6.text": "مشروع 6: النص",
      "projects.p6.tag": "مشروع 6: الوسم",
      "projects.p6.cat": "مشروع 6: التصنيف",
      "projects.p6.link": "مشروع 6: الرابط",

      // Content Section Keys - How It Works
      "how.title": "عنوان كيف نبدأ",
      "how.subtitle": "نص كيف نبدأ الفرعي",
      "how.step1": "خطوة كيف نبدأ 1",
      "how.step2": "خطوة كيف نبدأ 2",
      "how.step3": "خطوة كيف نبدأ 3",

      // Content Section Keys - Contact
      "contact.title": "عنوان التواصل",
      "contact.subtitle": "نص التواصل الفرعي",
      "contact.email": "التواصل: البريد الإلكتروني",
      "contact.location": "التواصل: الموقع",
      "contact.locationVal": "التواصل: قيمة الموقع",
      "contact.phone": "التواصل: الهاتف",
      "contact.formTitle": "عنوان نموذج التواصل",
      "contact.formSubtitle": "نص نموذج التواصل الفرعي",
      "contact.name": "النموذج: الاسم",
      "contact.namePh": "النموذج: اسم المقترح",
      "contact.emailLabel": "النموذج: البريد",
      "contact.emailPh": "النموذج: بريد مقترح",
      "contact.subject": "النموذج: الموضوع",
      "contact.subjectPh": "النموذج: موضوع مقترح",
      "contact.message": "النموذج: الرسالة",
      "contact.messagePh": "النموذج: رسالة مقترحة",
      "contact.send": "النموذج: زر الإرسال",

      // Content Section Keys - Footer
      "footer.brandText": "نص العلامة التجارية في التذييل",
      "footer.quickLinks": "التذييل: روابط سريعة",
      "footer.contact": "التذييل: تواصل",
      "footer.copyright": "التذييل: حقوق النشر",
      "footer.designed": "التذييل: صمم بواسطة",
      "footer.madeWith": "التذييل: صنع بـ",

      // Content Section Keys - Navigation
      "nav.home": "تنقل: الرئيسية",
      "nav.about": "تنقل: نبذة",
      "nav.services": "تنقل: الخدمات",
      "nav.projects": "تنقل: المشاريع",
      "nav.contact": "تنقل: تواصل",
      "nav.contactMe": "تنقل: تواصل معي",

      // Projects
      "nav.livePreview": "المعاينة المباشرة",
      "nav.jsonInspector": "مفتش الحالة JSON",
      "preview.title": "المعاينة المباشرة",
      "preview.refresh": "تحديث",
      "preview.desktop": "سطح المكتب",
      "preview.mobile": "الجوال (375 بكسل)",
      "inspector.title": "مفتش حالة JSON",
      "inspector.copy": "نسخ",
      "inspector.validate": "تحقق",
      "inspector.save": "حفظ",

      "projects.manager": "مدير المشاريع / المعرض",
      "projects.addNew": "إضافة مشروع جديد",
      "projects.managerHint": "إدارة كاملة: إضافة، تعديل، حذف، ترتيب. يدعم صورة الغلاف، معرض الصور، روابط العرض/المستودع، ووضع مميز.",
      "projects.titleEN": "العنوان (EN)",
      "projects.titleAR": "العنوان (AR)",
      "projects.category": "التصنيف",
      "projects.filter.design": "تصميم",
      "projects.filter.development": "تطوير",
      "projects.filter.branding": "هوية بصرية",
      "branding.social.custom": "مخصص",
      "projects.tags": "الوسوم (مفصولة بفواصل)",
      "projects.descEN": "الوصف (EN)",
      "projects.descAR": "الوصف (AR)",
      "projects.images": "الصور",
      "projects.coverImage": "صورة الغلاف (رابط أو رفع)",
      "projects.galleryImages": "صور المعرض (روابط متعددة أو رفع)",
      "projects.demoURL": "رابط العرض المباشر",
      "projects.repoURL": "رابط المستودع / جيت هب",
      "projects.featured": "مشروع مميز",
      "projects.saveProject": "حفظ المشروع",
      "projects.uploadMultiple": "رفع متعدد",

      // Submissions
      "submissions.title": "طلبات النموذج",
      "submissions.clearAll": "مسح الكل",

      // Settings
      "settings.backupTitle": "نسخ احتياطي واستعادة",
      "settings.backupHint": "تصدير كل إعدادات الموقع كـ JSON، أو استيراد نسخة احتياطية سابقة لاستعادة كل شيء.",
      "settings.exportConfig": "تصدير الإعدادات",
      "settings.exportDesc": "تحميل نسخة احتياطية JSON كاملة لكل الإعدادات: العلامة التجارية، الثيم، الخلفيات، المحتوى، المشاريع، وروابط التواصل.",
      "settings.exportBtn": "تصدير الإعدادات (JSON)",
      "settings.importConfig": "استيراد الإعدادات",
      "settings.importDesc": "رفع ملف JSON مُصدَّر سابقاً لاستعادة جميع الإعدادات. سيحل محل التكوين الحالي.",
      "settings.importBtn": "استيراد الإعدادات (JSON)",
      "settings.defaultsTitle": "إعادة للافتراضيات",
      "settings.defaultsHint": "منطقة خطر: إعادة أقسام محددة أو الموقع بالكامل لإعدادات المصنع.",
      "settings.resetBranding": "إعادة العلامة التجارية",
      "settings.resetTheme": "إعادة الثيم",
      "settings.resetContent": "إعادة المحتوى",
      "settings.resetProjects": "إعادة المشاريع",
      "settings.resetBackgrounds": "إعادة الخلفيات",
      "settings.resetAll": "إعادة كل شيء",
      "settings.storageInfo": "معلومات التخزين",

      // Common
      "common.save": "حفظ التغييرات",
      "common.cancel": "إلغاء"
    }
  };

  function applyAdminLanguage(lang) {
    const t = adminTranslations[lang] || adminTranslations.en;
    const isAr = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.body.style.fontFamily = isAr ? '"Cairo", "Noto Sans Arabic", system-ui, sans-serif' : "";
    document.title = t.title;

    // Translate all [data-i18n] elements comprehensively
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) {
        // Preserve inner HTML if the element contains an SVG/icon plus text span
        const textSpan = el.querySelector("span:not([data-i18n])");
        if (textSpan) {
          textSpan.textContent = t[key];
        } else {
          el.textContent = t[key];
        }
      }
    });

    // nav buttons (preserve SVG icons - text lives in inner span, translated via data-i18n above)
    document.querySelectorAll(".admin-nav-btn").forEach((b) => {
      const span = b.querySelector("span[data-i18n]");
      const key = span ? span.getAttribute("data-i18n") : null;
      if (span && key && t[key]) span.textContent = t[key];
    });
    // view title
    const activeBtn = document.querySelector(".admin-nav-btn.active");
    const activeSpan = activeBtn ? activeBtn.querySelector("span[data-i18n]") : null;
    const titleEl = document.getElementById("admin-page-title");
    if (activeSpan && titleEl) titleEl.textContent = activeSpan.textContent;
    else if (activeBtn && titleEl) titleEl.textContent = activeBtn.textContent;
    // view site link
    const back = document.querySelector(".admin-back");
    if (back) back.textContent = t.viewSite;
    // save button
    const saveBtn = document.getElementById("save-all");
    if (saveBtn) saveBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg> ${t.save}`;
    // stat labels
    const labels = document.querySelectorAll(".admin-card-label");
    const statKeys = [t.statSubmissions, t.statUnread, t.statEdits];
    labels.forEach((l, i) => { if (statKeys[i]) l.textContent = statKeys[i]; });
    // hints
    const hints = document.querySelectorAll(".admin-hint");
    if (hints[0]) hints[0].textContent = t.hint;
    if (hints[1]) hints[1].textContent = t.contentHint;
    if (hints[2]) hints[2].textContent = t.themeHint;
    if (hints[3]) hints[3].textContent = t.bgHint;
    // add button
    const addBtn = document.getElementById("add-content");
    if (addBtn) addBtn.textContent = t.add;
    // clear submissions
    const clearBtn = document.getElementById("clear-submissions");
    if (clearBtn) clearBtn.textContent = t.clearAll;
    // background labels
    document.querySelectorAll("label").forEach((lbl) => {
      const inp = lbl.querySelector("input");
      if (!inp) return;
      if (inp.id === "footer-bg") lbl.childNodes[0].textContent = t.footerBg + " ";
      if (inp.id === "body-bg") lbl.childNodes[0].textContent = t.bodyBg + " ";
    });

    setLangBtn();
  }

  langBtn.addEventListener("click", () => {
    const next = currentLang() === "ar" ? "en" : "ar";
    localStorage.setItem("alonso-lang", next);
    applyAdminLanguage(next);
    // notify other tabs (storage event)
    window.dispatchEvent(new StorageEvent("storage", { key: "alonso-lang", newValue: next }));
    // notify same window (custom event)
    window.dispatchEvent(new CustomEvent("alonso-lang-change", { detail: { lang: next } }));
  });

  // ===== Dark Mode Toggle =====
  const adminThemeToggle = document.getElementById("theme-toggle-admin");
  if (adminThemeToggle) {
    const savedAdminTheme = localStorage.getItem("alonso-admin-theme");
    if (savedAdminTheme) {
      document.documentElement.dataset.theme = savedAdminTheme;
      adminThemeToggle.textContent = savedAdminTheme === "light" ? "☀️" : "🌙";
    }

    adminThemeToggle.addEventListener("click", () => {
      const isLight = document.documentElement.dataset.theme === "light";
      document.documentElement.dataset.theme = isLight ? "dark" : "light";
      adminThemeToggle.textContent = isLight ? "🌙" : "☀️";
      localStorage.setItem("alonso-admin-theme", isLight ? "dark" : "light");
    });
  }

  // Re-init reveal animations on language change (content may change)
  window.addEventListener("alonso-lang-change", initAdminRevealAnimations);

  // init
  applyAdminLanguage(currentLang());
  initAdminRevealAnimations();

  // ===== Theme Inputs (Live Preview) =====
  document.querySelectorAll("[data-var]").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      document.documentElement.style.setProperty(inp.dataset.var, inp.value);
      const valSpan = document.getElementById(inp.id + "-val");
      if (valSpan) valSpan.textContent = inp.value;
      debouncedSave();
    });
  });

  // ===== Content Editor - Bilingual Fields =====
  function getContent() { try { return JSON.parse(localStorage.getItem(STORAGE_CONTENT) || "{}"); } catch { return {}; } }
  function setContent(o) { localStorage.setItem(STORAGE_CONTENT, JSON.stringify(o)); }

  // Define all editable content keys with their section groupings
  const CONTENT_SECTIONS = {
    hero: {
      label: { en: "Hero Section", ar: "القسم الرئيسي" },
      keys: [
        "hero.badge", "hero.title", "hero.subtitle", "hero.myWork", "hero.contactMe",
        "hero.projects", "hero.yearsExp", "hero.happyClients"
      ]
    },
    system: {
      label: { en: "System Showcase", ar: "نموذج النظام" },
      keys: [
        "system.title", "system.subtitle", "system.feature1", "system.feature2", "system.feature3"
      ]
    },
    why: {
      label: { en: "Why ALONSO", ar: "ليه تختارنا" },
      keys: [
        "why.title", "why.subtitle", "why.item1", "why.item2", "why.item3"
      ]
    },
    services: {
      label: { en: "Services Section", ar: "خدماتنا" },
      keys: [
        "services.title", "services.subtitle",
        "services.ui.title", "services.ui.text",
        "services.frontend.title", "services.frontend.text",
        "services.responsive.title", "services.responsive.text",
        "services.perf.title", "services.perf.text"
      ]
    },
    projects: {
      label: { en: "Projects Section", ar: "أعمالنا" },
      keys: [
        "projects.title", "projects.subtitle",
        "projects.filter.all", "projects.filter.design", "projects.filter.development", "projects.filter.branding",
        "projects.p1.title", "projects.p1.text", "projects.p1.tag", "projects.p1.cat", "projects.p1.link",
        "projects.p2.title", "projects.p2.text", "projects.p2.tag", "projects.p2.cat", "projects.p2.link",
        "projects.p3.title", "projects.p3.text", "projects.p3.tag", "projects.p3.cat", "projects.p3.link",
        "projects.p4.title", "projects.p4.text", "projects.p4.tag", "projects.p4.cat", "projects.p4.link",
        "projects.p5.title", "projects.p5.text", "projects.p5.tag", "projects.p5.cat", "projects.p5.link",
        "projects.p6.title", "projects.p6.text", "projects.p6.tag", "projects.p6.cat", "projects.p6.link"
      ]
    },
    how: {
      label: { en: "How It Works", ar: "كيف نبدأ" },
      keys: [
        "how.title", "how.subtitle", "how.step1", "how.step2", "how.step3"
      ]
    },
    contact: {
      label: { en: "Contact Section", ar: "تواصل معنا" },
      keys: [
        "contact.title", "contact.subtitle",
        "contact.email", "contact.location", "contact.locationVal", "contact.phone",
        "contact.formTitle", "contact.formSubtitle",
        "contact.name", "contact.namePh",
        "contact.emailLabel", "contact.emailPh",
        "contact.subject", "contact.subjectPh",
        "contact.message", "contact.messagePh",
        "contact.send"
      ]
    },
    footer: {
      label: { en: "Footer Section", ar: "التذييل" },
      keys: [
        "footer.brandText", "footer.quickLinks", "footer.contact",
        "footer.copyright", "footer.designed", "footer.madeWith"
      ]
    }
  };

  function renderContent() {
    const data = getContent();
    const container = document.getElementById("content-editor-container");
    const t = adminTranslations[currentLang()];
    const isAr = currentLang() === "ar";
    const lang = currentLang();
    container.innerHTML = "";

    Object.entries(CONTENT_SECTIONS).forEach(([sectionId, section]) => {
      // If a content tab is active, only render that section
      if (contentActiveSection && contentActiveSection !== sectionId) return;

      const sectionLabel = section.label[isAr ? "ar" : "en"];

      // Section header
      const sectionHeader = document.createElement("div");
      sectionHeader.className = "content-section-header";
      sectionHeader.innerHTML = `<h3 style="font-size:1rem;font-weight:700;margin:24px 0 16px;padding-bottom:12px;border-bottom:1px solid var(--admin-border);color:var(--admin-text)">${sectionLabel}</h3>`;
      container.appendChild(sectionHeader);

      section.keys.forEach((key) => {
        const item = document.createElement("div");
        item.className = "bilingual-field";
        item.dataset.key = key;

        const labelText = t[key] || key;
        // Use stored value if exists, otherwise use default
        const enValue = data[key + "_en"] || data[key] || DEFAULT_CONTENT.en[key] || "";
        const arValue = data[key + "_ar"] || DEFAULT_CONTENT.ar[key] || "";
        const defaultEn = DEFAULT_CONTENT.en[key] || "";
        const defaultAr = DEFAULT_CONTENT.ar[key] || "";

        // Determine field type - textarea for longer text
        const isLongText = key.includes("subtitle") || key.includes("p1") || key.includes("p2") ||
                          key.includes("visualText") || key.includes(".text") || key.includes("brandText") ||
                          key.includes("formSubtitle") || key.includes("message") || key.includes("subtitle");

        // Helper to create field HTML with placeholder, default hint, and restore button
        const createField = (value, defaultVal, keySuffix, dir = "") => {
          const hasOverride = data[key + keySuffix] !== undefined || data[key] !== undefined;
          const placeholder = escapeAttr(defaultVal);
          const displayValue = escapeHtml(value);
          // Don't double-escape: defaultVal may contain HTML tags that should render as literal text in hint
          const hintText = isAr
            ? `النص الافتراضي: "${defaultVal}"`
            : `Default: "${defaultVal}"`;
          const restoreLabel = isAr ? "استعادة الافتراضي" : "Restore default";

          return `
            <div class="form-field-wrapper">
              ${isLongText
                ? `<textarea data-key="${escapeAttr(key + keySuffix)}" placeholder="${placeholder}" dir="${dir}">${displayValue}</textarea>`
                : `<input type="text" data-key="${escapeAttr(key + keySuffix)}" value="${displayValue}" placeholder="${placeholder}" dir="${dir}" />`
              }
              <div class="field-hint-row">
                <span class="field-hint">${escapeHtml(hintText)}</span>
                <button type="button" class="btn btn-icon restore-default-btn" data-key="${escapeAttr(key + keySuffix)}" data-default="${escapeAttr(defaultVal)}" aria-label="${escapeAttr(restoreLabel)}" title="${escapeAttr(restoreLabel)}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                </button>
              </div>
            </div>
          `;
        };

        item.innerHTML = `
          <div class="form-field">
            <label>
              <span>${escapeHtml(labelText)}</span>
              <span class="lang-badge en">EN</span>
            </label>
            ${createField(enValue, defaultEn, "_en")}
          </div>
          <div class="form-field">
            <label>
              <span>${escapeHtml(labelText)}</span>
              <span class="lang-badge ar">AR</span>
            </label>
            ${createField(arValue, defaultAr, "_ar", "rtl")}
          </div>
        `;

        // Add input listeners for auto-save
        item.querySelectorAll("input, textarea").forEach((input) => {
          input.addEventListener("input", () => {
            const d = getContent();
            d[input.dataset.key] = input.value;
            setContent(d);
            updateStats();
            debouncedSave();
          });
        });

        // Add restore default button listeners
        item.querySelectorAll(".restore-default-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const keyToRestore = btn.dataset.key;
            const defaultValue = btn.dataset.default;
            const input = item.querySelector(`[data-key="${keyToRestore}"]`);
            if (input) {
              input.value = defaultValue;
              input.dispatchEvent(new Event("input", { bubbles: true }));
              showToast(isAr ? "تم استعادة القيمة الافتراضية" : "Default value restored", "success");
            }
          });
        });

        container.appendChild(item);
      });
    });

    // Wire content tab buttons to filter sections
    document.querySelectorAll(".content-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".content-tab-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        contentActiveSection = btn.dataset.section;
        renderContent();
      });
    });
  }

  // ===== Social Links =====
  const STORAGE_SOCIAL = "alonso-social-links";
  function getSocial() { try { return JSON.parse(localStorage.getItem(STORAGE_SOCIAL) || "[]"); } catch { return []; } }
  function setSocial(o) { localStorage.setItem(STORAGE_SOCIAL, JSON.stringify(o)); }

  // ===== Per-platform Social URLs =====
  const STORAGE_SOCIAL_URLS = "alonso-social-urls";
  const SOCIAL_PLATFORMS = ["instagram", "whatsapp", "linkedin", "github", "facebook", "twitter", "tiktok", "youtube", "behance", "telegram"];
  function getSocialUrls() {
    try { return JSON.parse(localStorage.getItem(STORAGE_SOCIAL_URLS) || "{}"); } catch { return {}; }
  }
  function setSocialUrls(o) { localStorage.setItem(STORAGE_SOCIAL_URLS, JSON.stringify(o)); }

  function renderSocialLinks() {
    const list = getSocial();
    const container = document.getElementById("social-links-list");
    const t = adminTranslations[currentLang()];
    container.innerHTML = "";
    list.forEach((item, idx) => {
      const el = document.createElement("div");
      el.className = "admin-item social-link-item stagger-item";
      el.dataset.index = idx;
      const typeLabels = {
        whatsapp: t["branding.social.whatsapp"],
        linkedin: t["branding.social.linkedin"],
        github: t["branding.social.github"],
        behance: t["branding.social.behance"],
        email: t["branding.social.email"],
        phone: t["branding.social.phone"],
        twitter: t["branding.social.twitter"],
        instagram: t["branding.social.instagram"],
        custom: t["branding.social.custom"]
      };
      el.innerHTML = `
        <div class="item-main">
          <span class="item-type">${escapeHtml(typeLabels[item.type] || item.type)}</span>
          <strong>${escapeHtml(item.label_en || item.label_ar || "")}</strong>
          <span class="item-url">${escapeHtml(item.url || "")}</span>
          ${item.icon ? `<span class="item-icon">${escapeHtml(item.icon)}</span>` : ""}
        </div>
        <div class="item-actions">
          <label class="toggle-label">
            <input type="checkbox" ${item.visible !== false ? "checked" : ""} data-action="toggle-visibility" data-index="${idx}" />
            <span class="toggle-slider"></span>
            <span>${t["branding.visible"]}</span>
          </label>
          <button class="btn btn-sm btn-outline" data-action="edit-social" data-index="${idx}">${t["branding.add"].replace("Add", "Edit").replace("إضافة", "تعديل")}</button>
          <button class="btn btn-sm btn-outline danger-btn" data-action="delete-social" data-index="${idx}">${t["common.cancel"].replace("Cancel", "Delete").replace("إلغاء", "حذف")}</button>
        </div>
      `;
      container.appendChild(el);
    });
    attachSocialActions();
  }

  function attachSocialActions() {
    document.querySelectorAll("[data-action='toggle-visibility']").forEach(btn => {
      btn.addEventListener("change", (e) => {
        const idx = parseInt(e.target.dataset.index);
        const list = getSocial();
        list[idx].visible = e.target.checked;
        setSocial(list);
        debouncedSave();
        renderSocialLinks();
      });
    });
    document.querySelectorAll("[data-action='edit-social']").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const idx = parseInt(e.target.dataset.index);
        openSocialModal(idx);
      });
    });
    document.querySelectorAll("[data-action='delete-social']").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const idx = parseInt(e.target.dataset.index);
        const list = getSocial();
        list.splice(idx, 1);
        setSocial(list);
        debouncedSave();
        renderSocialLinks();
      });
    });
  }

  function openSocialModal(editIndex = -1) {
    const list = getSocial();
    const item = editIndex >= 0 ? list[editIndex] : {};
    const t = adminTranslations[currentLang()];
    const isEdit = editIndex >= 0;

    document.getElementById("social-type").value = item.type || "whatsapp";
    document.getElementById("social-label-en").value = item.label_en || "";
    document.getElementById("social-label-ar").value = item.label_ar || "";
    document.getElementById("social-url").value = item.url || "";
    document.getElementById("social-icon").value = item.icon || "";
    document.getElementById("social-visible").checked = item.visible !== false;

    const form = document.querySelector("#add-social").closest(".form-grid");
    form.dataset.editIndex = editIndex;

    const addBtn = document.getElementById("add-social");
    addBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> ${isEdit ? (currentLang() === "ar" ? "تحديث" : "Update") : (currentLang() === "ar" ? "إضافة" : "Add")} Link`;
  }

  document.getElementById("add-social").addEventListener("click", () => {
    const form = document.querySelector("#add-social").closest(".form-grid");
    const editIndex = parseInt(form.dataset.editIndex || "-1");
    const list = getSocial();

    const newItem = {
      type: document.getElementById("social-type").value,
      label_en: document.getElementById("social-label-en").value,
      label_ar: document.getElementById("social-label-ar").value,
      url: document.getElementById("social-url").value,
      icon: document.getElementById("social-icon").value,
      visible: document.getElementById("social-visible").checked
    };

    if (editIndex >= 0) {
      list[editIndex] = newItem;
    } else {
      list.push(newItem);
    }
    setSocial(list);
    debouncedSave();
    renderSocialLinks();

    // Reset form
    document.getElementById("social-type").value = "whatsapp";
    document.getElementById("social-label-en").value = "";
    document.getElementById("social-label-ar").value = "";
    document.getElementById("social-url").value = "";
    document.getElementById("social-icon").value = "";
    document.getElementById("social-visible").checked = true;
    form.dataset.editIndex = "-1";
    document.getElementById("add-social").innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> ${currentLang() === "ar" ? "إضافة" : "Add"} Link`;
    showToast(currentLang() === "ar" ? "تم حفظ الرابط" : "Link saved", "success");
  });

  // ===== Section Backgrounds =====
  const STORAGE_SECTION_BG = "alonso-section-bg";
  function getSectionBg() { try { return JSON.parse(localStorage.getItem(STORAGE_SECTION_BG) || "{}"); } catch { return {}; } }
  function setSectionBg(o) { localStorage.setItem(STORAGE_SECTION_BG, JSON.stringify(o)); }

  const SECTIONS = [
    { id: "hero", name: { en: "Hero", ar: "الرئيسية" } },
    { id: "system", name: { en: "System Showcase", ar: "نموذج النظام" } },
    { id: "why", name: { en: "Why ALONSO", ar: "ليه تختارنا" } },
    { id: "services", name: { en: "Services", ar: "خدماتنا" } },
    { id: "projects", name: { en: "Projects", ar: "أعمالنا" } },
    { id: "how", name: { en: "How It Works", ar: "كيف نبدأ" } },
    { id: "contact", name: { en: "Contact", ar: "تواصل معنا" } },
    { id: "footer", name: { en: "Footer", ar: "التذييل" } }
  ];

  function renderSectionBackgrounds() {
    const data = getSectionBg();
    const container = document.getElementById("section-bg-list");
    const t = adminTranslations[currentLang()];
    const isAr = currentLang() === "ar";
    container.innerHTML = "";

    SECTIONS.forEach(section => {
      const bg = data[section.id] || { type: "color", color: "", gradient: "", image: "", overlay: 0 };
      const item = document.createElement("div");
      item.className = "admin-item section-bg-item stagger-item";
      item.dataset.section = section.id;

      item.innerHTML = `
        <div class="section-bg-header">
          <h4>${escapeHtml(section.name[isAr ? "ar" : "en"])}</h4>
        </div>
        <div class="form-grid form-grid-2 section-bg-fields">
          <div class="form-field">
            <label data-i18n="bg.type">Type</label>
            <select data-field="type" data-section="${section.id}">
              <option value="color" ${bg.type === "color" ? "selected" : ""} data-i18n="bg.type.color">Solid Color</option>
              <option value="gradient" ${bg.type === "gradient" ? "selected" : ""} data-i18n="bg.type.gradient">Gradient</option>
              <option value="image" ${bg.type === "image" ? "selected" : ""} data-i18n="bg.type.image">Image</option>
            </select>
          </div>
          <div class="form-field" data-show-for="color">
            <label data-i18n="bg.color">Color</label>
            <input type="color" data-field="color" data-section="${section.id}" value="${escapeAttr(bg.color || "#2ECC8A")}" />
          </div>
          <div class="form-field" data-show-for="gradient">
            <label data-i18n="bg.gradient">Gradient (CSS)</label>
            <input type="text" data-field="gradient" data-section="${section.id}" placeholder="linear-gradient(135deg, #667eea 0%, #764ba2 100%)" value="${escapeAttr(bg.gradient || "")}" />
          </div>
          <div class="form-field form-field-full" data-show-for="image">
            <label data-i18n="bg.image">Image URL</label>
            <div class="file-upload-wrapper">
              <input type="text" data-field="image" data-section="${section.id}" placeholder="URL or upload" value="${escapeAttr(bg.image || "")}" />
              <input type="file" accept="image/*" class="file-input" data-field="image-file" data-section="${section.id}" aria-label="Upload background image" />
              <button type="button" class="btn btn-outline btn-sm upload-btn" data-i18n="branding.upload">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                <span>Upload</span>
              </button>
            </div>
          </div>
          <div class="form-field" data-show-for="image">
            <label data-i18n="bg.overlay">Overlay Opacity (0-1)</label>
            <input type="number" data-field="overlay" data-section="${section.id}" min="0" max="1" step="0.1" value="${bg.overlay !== undefined ? bg.overlay : 0}" />
          </div>
        </div>
        <div class="field-preview" id="preview-${section.id}" aria-hidden="true"></div>
      `;
      container.appendChild(item);
    });

    // Attach listeners
    container.querySelectorAll("select[data-field='type'], input[data-field], textarea[data-field]").forEach(el => {
      el.addEventListener("input", (e) => {
        const section = e.target.dataset.section;
        const field = e.target.dataset.field;
        const data = getSectionBg();
        if (!data[section]) data[section] = { type: "color", color: "", gradient: "", image: "", overlay: 0 };
        if (field === "overlay") {
          data[section][field] = parseFloat(e.target.value) || 0;
        } else {
          data[section][field] = e.target.value;
        }
        setSectionBg(data);
        debouncedSave();
        updateSectionPreview(section);
      });
    });

    // File upload handlers
    container.querySelectorAll("input[type='file'][data-field='image-file']").forEach(input => {
      input.addEventListener("change", (e) => {
        const file = e.target.files[0];
        const section = e.target.dataset.section;
        if (file) {
          const reader = new FileReader();
          reader.onload = (evt) => {
            const data = getSectionBg();
            if (!data[section]) data[section] = { type: "color", color: "", gradient: "", image: "", overlay: 0 };
            data[section].image = evt.target.result;
            data[section].type = "image";
            setSectionBg(data);
            debouncedSave();
            // Update the text input
            const textInput = container.querySelector(`input[data-field='image'][data-section='${section}']`);
            if (textInput) textInput.value = evt.target.result;
            // Update type select
            const typeSelect = container.querySelector(`select[data-field='type'][data-section='${section}']`);
            if (typeSelect) typeSelect.value = "image";
            updateSectionPreview(section);
            showToast(currentLang() === "ar" ? "تم رفع الصورة" : "Image uploaded", "success");
          };
          reader.readAsDataURL(file);
        }
      });
    });

    // Initial preview
    SECTIONS.forEach(s => updateSectionPreview(s.id));
  }

  function updateSectionPreview(sectionId) {
    const data = getSectionBg();
    const bg = data[sectionId];
    const preview = document.getElementById(`preview-${sectionId}`);
    if (!preview || !bg) return;

    let style = "";
    if (bg.type === "color" && bg.color) {
      style = `background-color: ${bg.color};`;
    } else if (bg.type === "gradient" && bg.gradient) {
      style = `background: ${bg.gradient};`;
    } else if (bg.type === "image" && bg.image) {
      style = `background-image: url(${bg.image}); background-size: cover; background-position: center;`;
      if (bg.overlay > 0) {
        style += ` background-blend-mode: overlay; background-color: rgba(0,0,0,${bg.overlay});`;
      }
    }
    preview.style.cssText = style + " width: 100%; height: 60px; border-radius: var(--admin-radius); border: 1px solid var(--admin-border);";
  }

  // ===== Projects CRUD =====
  const STORAGE_PROJECTS = "alonso-projects";
  function getProjects() { try { return JSON.parse(localStorage.getItem(STORAGE_PROJECTS) || "[]"); } catch { return []; } }
  function setProjects(o) { localStorage.setItem(STORAGE_PROJECTS, JSON.stringify(o)); }

  function renderProjects() {
    const list = getProjects();
    const container = document.getElementById("projects-list");
    const t = adminTranslations[currentLang()];
    container.innerHTML = "";

    list.forEach((project, idx) => {
      const item = document.createElement("div");
      item.className = "admin-item project-item stagger-item";
      item.dataset.index = idx;
      item.innerHTML = `
        <div class="item-main">
          ${project.cover ? `<img src="${escapeAttr(project.cover)}" alt="" class="project-thumb" />` : ""}
          <div class="project-info">
            <strong>${escapeHtml(project.titleEN || project.titleAR || "")}</strong>
            <span class="project-category">${escapeHtml(project.categoryAR || project.categoryEN || "")}</span>
            <span class="project-tags">${(project.tags || []).map(t => escapeHtml(t)).join(", ")}</span>
          </div>
          <div class="project-meta">
            ${project.featured ? `<span class="badge badge-featured">${t["projects.featured"]}</span>` : ""}
            ${project.visible !== false ? `<span class="badge badge-visible">${t["branding.visible"]}</span>` : `<span class="badge badge-hidden">${currentLang() === "ar" ? "مخفي" : "Hidden"}</span>`}
          </div>
        </div>
        <div class="item-actions">
          <button class="btn btn-sm btn-outline" data-action="edit-project" data-index="${idx}">${currentLang() === "ar" ? "تعديل" : "Edit"}</button>
          <button class="btn btn-sm btn-outline danger-btn" data-action="delete-project" data-index="${idx}">${currentLang() === "ar" ? "حذف" : "Delete"}</button>
        </div>
      `;
      container.appendChild(item);
    });

    attachProjectActions();
  }

  function attachProjectActions() {
    document.querySelectorAll("[data-action='edit-project']").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const idx = parseInt(e.target.dataset.index);
        openProjectModal(idx);
      });
    });
    document.querySelectorAll("[data-action='delete-project']").forEach(btn => {
      btn.addEventListener("click", async (e) => {
        const idx = parseInt(e.target.dataset.index);
        if (await showConfirm(currentLang() === "ar" ? "هل أنت متأكد من حذف هذا المشروع؟" : "Are you sure you want to delete this project?")) {
          const list = getProjects();
          list.splice(idx, 1);
          setProjects(list);
          debouncedSave();
          renderProjects();
        }
      });
    });
  }

  function openProjectModal(editIndex = -1) {
    const list = getProjects();
    const project = editIndex >= 0 ? list[editIndex] : {};
    const t = adminTranslations[currentLang()];
    const isEdit = editIndex >= 0;

    document.getElementById("project-id").value = "";
    document.getElementById("project-order").value = "";
    document.getElementById("project-title-en").value = project.titleEN || "";
    document.getElementById("project-title-ar").value = project.titleAR || "";
    document.getElementById("project-category").value = project.categoryAR || project.categoryEN || "design";
    document.getElementById("project-tags").value = (project.tags || []).join(", ");
    document.getElementById("project-desc-en").value = project.descEN || "";
    document.getElementById("project-desc-ar").value = project.descAR || "";
    document.getElementById("project-cover").value = project.cover || "";
    document.getElementById("project-gallery").value = (project.gallery || []).join("\n");
    document.getElementById("project-demo-url").value = project.url || "";
    document.getElementById("project-repo-url").value = project.url || "";
    document.getElementById("project-featured").checked = project.featured || false;
    document.getElementById("project-visible").checked = project.visible !== false;

    updateProjectPreviews(project.cover || "", project.gallery || []);

    document.getElementById("project-modal").classList.add("active");
    document.getElementById("modal-title").textContent = isEdit ? t["projects.addNew"].replace("Add", "Edit").replace("إضافة", "تعديل") : t["projects.addNew"];
    document.querySelector("#project-form button[type='submit']").dataset.editIndex = editIndex;
  }

  function closeProjectModal() {
    document.getElementById("project-modal").classList.remove("active");
    document.getElementById("project-form").reset();
    document.getElementById("project-cover-preview").innerHTML = "";
    document.getElementById("project-gallery-previews").innerHTML = "";
  }

  document.querySelector("#project-modal .modal-close").addEventListener("click", closeProjectModal);
  document.querySelector("#project-modal .modal-cancel").addEventListener("click", closeProjectModal);
  document.querySelector("#project-modal .modal-backdrop").addEventListener("click", closeProjectModal);

  document.getElementById("project-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const editIndex = parseInt(e.target.querySelector("button[type='submit']").dataset.editIndex || "-1");
    const list = getProjects();

    const tags = document.getElementById("project-tags").value.split(",").map(t => t.trim()).filter(Boolean);
    const gallery = document.getElementById("project-gallery").value.split("\n").map(u => u.trim()).filter(Boolean);

    const project = {
      id: editIndex >= 0 ? list[editIndex].id : Date.now().toString(),
      titleAR: document.getElementById("project-title-ar").value,
      titleEN: document.getElementById("project-title-en").value,
      categoryAR: document.getElementById("project-category").value,
      categoryEN: document.getElementById("project-category").value,
      tags,
      descAR: document.getElementById("project-desc-ar").value,
      descEN: document.getElementById("project-desc-en").value,
      cover: document.getElementById("project-cover").value,
      url: document.getElementById("project-demo-url").value || document.getElementById("project-repo-url").value,
      featured: document.getElementById("project-featured").checked,
      visible: document.getElementById("project-visible").checked,
      order: editIndex >= 0 ? list[editIndex].order : list.length
    };

    if (editIndex >= 0) {
      list[editIndex] = project;
    } else {
      list.push(project);
    }
    setProjects(list);
    debouncedSave();
    renderProjects();
    closeProjectModal();
    showToast(currentLang() === "ar" ? "تم حفظ المشروع" : "Project saved", "success");
  });

  document.getElementById("add-project").addEventListener("click", () => openProjectModal(-1));

  // Project file uploads
  function setupProjectUploads() {
    const coverInput = document.getElementById("project-cover-file");
    const coverUrlInput = document.getElementById("project-cover");
    const coverPreview = document.getElementById("project-cover-preview");
    const coverUploadBtn = document.getElementById("project-cover-upload-btn");

    coverUploadBtn.addEventListener("click", () => coverInput.click());
    coverInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        compressImage(file, 900, 560, 0.75).then(dataUrl => {
          coverUrlInput.value = dataUrl;
          coverPreview.innerHTML = `<img src="${dataUrl}" alt="Cover preview" style="max-width:100px;max-height:100px;border-radius:4px;" />`;
        });
      }
    });
    coverUrlInput.addEventListener("input", () => {
      if (coverUrlInput.value) {
        coverPreview.innerHTML = `<img src="${coverUrlInput.value}" alt="Cover preview" style="max-width:100px;max-height:100px;border-radius:4px;" />`;
      } else {
        coverPreview.innerHTML = "";
      }
    });

    /**
     * Compress/resize an image file to a data URL to keep localStorage payloads small.
     * @param {File} file
     * @param {number} maxWidth
     * @param {number} maxHeight
     * @param {number} quality 0-1
     */
    function compressImage(file, maxWidth, maxHeight, quality) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;
          if (width > maxWidth) { height = Math.round(height * maxWidth / width); width = maxWidth; }
          if (height > maxHeight) { width = Math.round(width * maxHeight / height); height = maxHeight; }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          URL.revokeObjectURL(url);
          try { resolve(canvas.toDataURL("image/jpeg", quality)); } catch (e) { reject(e); }
        };
        img.onerror = reject;
        img.src = url;
      });
    }

    const galleryInput = document.getElementById("project-gallery-files");
    const galleryTextarea = document.getElementById("project-gallery");
    const galleryPreview = document.getElementById("project-gallery-previews");
    const galleryUploadBtn = document.getElementById("project-gallery-upload-btn");

    galleryUploadBtn.addEventListener("click", () => galleryInput.click());
    galleryInput.addEventListener("change", (e) => {
      Array.from(e.target.files).forEach(async file => {
        const dataUrl = await compressImage(file, 900, 560, 0.75);
        const current = galleryTextarea.value;
        galleryTextarea.value = (current ? current + "\n" : "") + dataUrl;
        updateProjectPreviews(document.getElementById("project-cover").value, galleryTextarea.value.split("\n").filter(Boolean));
      });
    });
    galleryTextarea.addEventListener("input", () => {
      updateProjectPreviews(document.getElementById("project-cover").value, galleryTextarea.value.split("\n").filter(Boolean));
    });
  }

  function updateProjectPreviews(cover, gallery) {
    const coverPreview = document.getElementById("project-cover-preview");
    const galleryPreview = document.getElementById("project-gallery-previews");
    if (cover) {
      coverPreview.innerHTML = `<img src="${cover}" alt="Cover preview" style="max-width:100px;max-height:100px;border-radius:4px;" />`;
    } else {
      coverPreview.innerHTML = "";
    }
    galleryPreview.innerHTML = "";
    gallery.forEach(url => {
      if (url) {
        const img = document.createElement("img");
        img.src = url;
        img.alt = "Gallery preview";
        img.style.cssText = "max-width:80px;max-height:80px;border-radius:4px;margin:4px;";
        galleryPreview.appendChild(img);
      }
    });
  }

  setupProjectUploads();

  // ===== Branding Fields =====
  const STORAGE_BRANDING = "alonso-branding";
  function getBranding() { try { return JSON.parse(localStorage.getItem(STORAGE_BRANDING) || "{}"); } catch { return {}; } }
  function setBranding(o) { localStorage.setItem(STORAGE_BRANDING, JSON.stringify(o)); }

  function loadBranding() {
    const b = getBranding();
    document.getElementById("site-title").value = b.site_title || "";
    document.getElementById("site-favicon").value = b.favicon || "";
    document.getElementById("site-logo").value = b.logo || "";
    document.getElementById("footer-text").value = b.footer_text || "";
    updateBrandingPreviews();
  }

  function loadSocialUrls() {
    const urls = getSocialUrls();
    SOCIAL_PLATFORMS.forEach((platform) => {
      const inp = document.getElementById("social-" + platform);
      if (inp) inp.value = urls[platform] || "";
    });
  }

  function saveSocialUrls() {
    const urls = {};
    SOCIAL_PLATFORMS.forEach((platform) => {
      const inp = document.getElementById("social-" + platform);
      if (inp) urls[platform] = inp.value.trim();
    });
    setSocialUrls(urls);
  }

  function updateBrandingPreviews() {
    const faviconPreview = document.getElementById("favicon-preview");
    const logoPreview = document.getElementById("logo-preview");
    const faviconVal = document.getElementById("site-favicon").value;
    const logoVal = document.getElementById("site-logo").value;
    if (faviconVal) faviconPreview.innerHTML = `<img src="${faviconVal}" alt="Favicon" style="width:32px;height:32px;border-radius:4px;" />`;
    if (logoVal) logoPreview.innerHTML = `<img src="${logoVal}" alt="Logo" style="max-width:150px;max-height:60px;border-radius:4px;" />`;
  }

  ["site-title", "site-favicon", "site-logo", "footer-text"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => {
      const b = getBranding();
      b[id.replace("site-", "").replace("footer-", "footer_")] = document.getElementById(id).value;
      setBranding(b);
      updateBrandingPreviews();
      debouncedSave();
    });
  });

  // Social media URL fields
  SOCIAL_PLATFORMS.forEach((platform) => {
    const inp = document.getElementById("social-" + platform);
    if (inp) {
      inp.addEventListener("input", () => {
        debouncedSave();
      });
    }
  });

  // Logo upload
  document.getElementById("logo-upload-btn").addEventListener("click", () => {
    document.getElementById("site-logo-file").click();
  });
  document.getElementById("site-logo-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        document.getElementById("site-logo").value = evt.target.result;
        updateBrandingPreviews();
        const b = getBranding();
        b.logo = evt.target.result;
        setBranding(b);
        debouncedSave();
        showToast(currentLang() === "ar" ? "تم رفع الشعار" : "Logo uploaded", "success");
      };
      reader.readAsDataURL(file);
    }
  });

  // Body & Footer background uploads
  document.getElementById("body-bg-upload-btn").addEventListener("click", () => document.getElementById("body-bg-file").click());
  document.getElementById("body-bg-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        document.getElementById("body-bg-image").value = evt.target.result;
        document.getElementById("body-bg-preview").innerHTML = `<img src="${evt.target.result}" alt="Body BG" style="max-width:150px;max-height:80px;border-radius:4px;" />`;
        const bg = getBg();
        bg.body = evt.target.result;
        setBg(bg);
        debouncedSave();
        showToast(currentLang() === "ar" ? "تم رفع خلفية الجسم" : "Body background uploaded", "success");
      };
      reader.readAsDataURL(file);
    }
  });
  document.getElementById("body-bg-image").addEventListener("input", () => {
    const val = document.getElementById("body-bg-image").value;
    document.getElementById("body-bg-preview").innerHTML = val ? `<img src="${val}" alt="Body BG" style="max-width:150px;max-height:80px;border-radius:4px;" />` : "";
  });

  document.getElementById("footer-bg-upload-btn").addEventListener("click", () => document.getElementById("footer-bg-file").click());
  document.getElementById("footer-bg-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        document.getElementById("footer-bg-image").value = evt.target.result;
        document.getElementById("footer-bg-preview").innerHTML = `<img src="${evt.target.result}" alt="Footer BG" style="max-width:150px;max-height:80px;border-radius:4px;" />`;
        const bg = getBg();
        bg.footer = evt.target.result;
        setBg(bg);
        debouncedSave();
        showToast(currentLang() === "ar" ? "تم رفع خلفية التذييل" : "Footer background uploaded", "success");
      };
      reader.readAsDataURL(file);
    }
  });
  document.getElementById("footer-bg-image").addEventListener("input", () => {
    const val = document.getElementById("footer-bg-image").value;
    document.getElementById("footer-bg-preview").innerHTML = val ? `<img src="${val}" alt="Footer BG" style="max-width:150px;max-height:80px;border-radius:4px;" />` : "";
  });

  // Background size selects
  document.getElementById("body-bg-size").addEventListener("change", (e) => {
    const bg = getBg();
    bg.body_size = e.target.value;
    setBg(bg);
    debouncedSave();
  });
  document.getElementById("footer-bg-size").addEventListener("change", (e) => {
    const bg = getBg();
    bg.footer_size = e.target.value;
    setBg(bg);
    debouncedSave();
  });

  // Load background sizes
  (function loadBgSizes() {
    const bg = getBg();
    if (bg.body_size) document.getElementById("body-bg-size").value = bg.body_size;
    if (bg.footer_size) document.getElementById("footer-bg-size").value = bg.footer_size;
  })();

  // ===== Theme Typography =====
  ["font-family", "border-radius", "transition-speed"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => {
      const val = document.getElementById(id).value;
      document.documentElement.style.setProperty("--" + id, val + (id === "transition-speed" ? "s" : id === "border-radius" ? "px" : ""));
      debouncedSave();
    });
  });

  // Load typography
  (function loadTypography() {
    const theme = JSON.parse(localStorage.getItem(STORAGE_THEME) || "{}");
    if (theme["--font-family"]) document.getElementById("font-family").value = theme["--font-family"];
    if (theme["--border-radius"]) document.getElementById("border-radius").value = theme["--border-radius"].replace("px", "");
    if (theme["--transition-speed"]) document.getElementById("transition-speed").value = theme["--transition-speed"].replace("s", "");
  })();

  // Reset theme
  document.getElementById("reset-theme").addEventListener("click", async () => {
    if (await showConfirm(currentLang() === "ar" ? "إعادة الثيم للافتراضي؟" : "Reset theme to defaults?")) {
      localStorage.removeItem(STORAGE_THEME);
      location.reload();
    }
  });

  // Apply theme preview
  document.getElementById("apply-theme").addEventListener("click", () => {
    saveAll();
    showToast(currentLang() === "ar" ? "تم تطبيق المعاينة" : "Preview applied", "success");
  });

  // ===== Export / Import =====
  document.getElementById("export-config-btn").addEventListener("click", () => {
    const config = {
      branding: getBranding(),
      theme: JSON.parse(localStorage.getItem(STORAGE_THEME) || "{}"),
      backgrounds: getBg(),
      sectionBackgrounds: getSectionBg(),
      content: getContent(),
      projects: getProjects(),
      social: getSocial(),
      socialUrls: getSocialUrls(),
      submissions: getSubmissions()
    };
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `alonso-config-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(currentLang() === "ar" ? "تم تصدير الإعدادات" : "Configuration exported", "success");
  });

  document.getElementById("import-config-btn").addEventListener("click", () => {
    document.getElementById("import-config-file").click();
  });
  document.getElementById("import-config-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const config = JSON.parse(evt.target.result);
        if (config.branding) setBranding(config.branding);
        if (config.theme) localStorage.setItem(STORAGE_THEME, JSON.stringify(config.theme));
        if (config.backgrounds) setBg(config.backgrounds);
        if (config.sectionBackgrounds) setSectionBg(config.sectionBackgrounds);
        if (config.content) setContent(config.content);
        if (config.projects) setProjects(config.projects);
        if (config.social) setSocial(config.social);
        if (config.socialUrls) setSocialUrls(config.socialUrls);
        if (config.submissions) localStorage.setItem(STORAGE_SUBMISSIONS, JSON.stringify(config.submissions));
        showToast(currentLang() === "ar" ? "تم استيراد الإعدادات بنجاح" : "Configuration imported successfully", "success");
        setTimeout(() => location.reload(), 500);
      } catch (err) {
        showToast(currentLang() === "ar" ? "ملف غير صالح" : "Invalid file", "error");
      }
    };
    reader.readAsText(file);
  });

  // ===== Reset Functions =====
  async function resetSection(key, storageKey, message) {
    if (await showConfirm(currentLang() === "ar" ? `إعادة ${message} للافتراضي؟` : `Reset ${message} to defaults?`)) {
      localStorage.removeItem(storageKey);
      location.reload();
    }
  }

  document.getElementById("reset-branding").addEventListener("click", () => resetSection("branding", STORAGE_BRANDING, currentLang() === "ar" ? "العلامة التجارية" : "Branding"));
  document.getElementById("reset-theme-settings").addEventListener("click", () => resetSection("theme", STORAGE_THEME, currentLang() === "ar" ? "الثيم" : "Theme"));
  document.getElementById("reset-content").addEventListener("click", () => resetSection("content", STORAGE_CONTENT, currentLang() === "ar" ? "المحتوى" : "Content"));
  document.getElementById("reset-projects").addEventListener("click", () => resetSection("projects", STORAGE_PROJECTS, currentLang() === "ar" ? "المشاريع" : "Projects"));
  document.getElementById("reset-backgrounds").addEventListener("click", () => resetSection("backgrounds", STORAGE_BG, currentLang() === "ar" ? "الخلفيات" : "Backgrounds"));
  document.getElementById("reset-all").addEventListener("click", async () => {
    if (await showConfirm(currentLang() === "ar" ? "تحذير: سيؤدي هذا إلى إعادة تعيين كل شيء. هل أنت متأكد؟" : "Warning: This will reset EVERYTHING. Are you sure?")) {
      [STORAGE_BRANDING, STORAGE_THEME, STORAGE_CONTENT, STORAGE_BG, STORAGE_SECTION_BG, STORAGE_PROJECTS, STORAGE_SOCIAL, STORAGE_SUBMISSIONS, STORAGE_SOCIAL_URLS].forEach(k => localStorage.removeItem(k));
      location.reload();
    }
  });

  const clearSubBtn = document.getElementById("clear-submissions");
  if (clearSubBtn) {
    clearSubBtn.addEventListener("click", async () => {
      const list = getSubmissions();
      if (list.length === 0) return;
      if (await showConfirm(currentLang() === "ar" ? "هل أنت متأكد من حذف جميع الطلبات؟" : "Are you sure you want to clear all submissions?")) {
        setSubmissions([]);
        debouncedSave();
        renderSubmissions();
      }
    });
  }
  function getSubmissions() { try { return JSON.parse(localStorage.getItem(STORAGE_SUBMISSIONS) || "[]"); } catch { return []; } }
  function setSubmissions(o) { localStorage.setItem(STORAGE_SUBMISSIONS, JSON.stringify(o)); }

  function renderSubmissions() {
    const list = getSubmissions();
    const container = document.getElementById("submissions-list");
    const t = adminTranslations[currentLang()];
    container.innerHTML = "";

    if (list.length === 0) {
      container.innerHTML = `<div class="admin-empty" style="text-align:center;padding:48px 24px;color:var(--admin-text-muted)">${currentLang() === "ar" ? "لا توجد طلبات حتى الآن" : "No submissions yet"}</div>`;
      return;
    }

    list.slice().reverse().forEach((submission, idx) => {
      const item = document.createElement("div");
      item.className = "admin-item submission-item stagger-item";
      item.dataset.index = idx;
      const date = new Date(submission.date).toLocaleString(currentLang() === "ar" ? "ar-SA" : "en-US");
      item.innerHTML = `
        <div class="item-main submission-main">
          <div class="submission-header">
            <strong>${escapeHtml(submission.name || "")}</strong>
            <span class="submission-date">${date}</span>
          </div>
          <div class="submission-meta">
            <span>${escapeHtml(submission.email || "")}</span>
            <span>${escapeHtml(submission.subject || "")}</span>
          </div>
          <p class="submission-message">${escapeHtml(submission.message || "")}</p>
        </div>
        <div class="item-actions">
          <button class="btn btn-sm btn-outline danger-btn" data-action="delete-submission" data-index="${idx}">${currentLang() === "ar" ? "حذف" : "Delete"}</button>
        </div>
      `;
      container.appendChild(item);
    });

    attachSubmissionActions();
  }

  function attachSubmissionActions() {
    document.querySelectorAll("[data-action='delete-submission']").forEach(btn => {
      btn.addEventListener("click", async (e) => {
        const idx = parseInt(e.target.dataset.index);
        const list = getSubmissions();
        // Reverse index since we display reversed
        const actualIdx = list.length - 1 - idx;
        if (await showConfirm(currentLang() === "ar" ? "هل أنت متأكد من حذف هذا الطلب؟" : "Are you sure you want to delete this submission?")) {
          list.splice(actualIdx, 1);
          setSubmissions(list);
          debouncedSave();
          renderSubmissions();
        }
      });
    });
  }

  // ===== Admin Reveal Animations =====
  function initAdminRevealAnimations() {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      // Instant reveal for reduced motion
      document.querySelectorAll(".stagger-children, .stagger-item").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.classList.add("is-visible");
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
              // Calculate delay with cap at max stagger using CSS custom properties
              const staggerBase = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--stagger-base")) || 0.06;
              const staggerMax = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--stagger-max")) || 0.4;
              const delay = Math.min(index * staggerBase, staggerMax);
              item.style.transitionDelay = `${delay}s`;

              // Force reflow to ensure transition starts
              item.offsetHeight;
              item.classList.add("is-visible");
            });

            container.classList.add("is-visible");
            staggerObserver.unobserve(container);
          }
        });
      },
      {
        rootMargin: "0px 0px -50px 0px",
        threshold: 0.1,
      }
    );

    // Observe all stagger containers
    document.querySelectorAll(".stagger-children").forEach((container) => {
      // Reset any previous state
      container.classList.remove("is-visible");
      container.querySelectorAll(".stagger-item").forEach((item) => {
        item.classList.remove("is-visible");
        item.style.transitionDelay = "";
      });
      staggerObserver.observe(container);
    });
  }

  // ===== Storage Info =====
  function renderStorageInfo() {
    const container = document.getElementById("settings-storage-info");
    const keys = [
      { key: STORAGE_BRANDING, label: currentLang() === "ar" ? "العلامة التجارية" : "Branding" },
      { key: STORAGE_THEME, label: currentLang() === "ar" ? "الثيم" : "Theme" },
      { key: STORAGE_CONTENT, label: currentLang() === "ar" ? "المحتوى" : "Content" },
      { key: STORAGE_BG, label: currentLang() === "ar" ? "الخلفيات" : "Backgrounds" },
      { key: STORAGE_SECTION_BG, label: currentLang() === "ar" ? "خلفيات الأقسام" : "Section Backgrounds" },
      { key: STORAGE_PROJECTS, label: currentLang() === "ar" ? "المشاريع" : "Projects" },
      { key: STORAGE_SOCIAL, label: currentLang() === "ar" ? "روابط التواصل" : "Social Links" },
      { key: STORAGE_SUBMISSIONS, label: currentLang() === "ar" ? "الطلبات" : "Submissions" }
    ];
    container.innerHTML = "";
    let totalSize = 0;
    keys.forEach(({ key, label }) => {
      const val = localStorage.getItem(key) || "";
      const size = new Blob([val]).size;
      totalSize += size;
      const item = document.createElement("div");
      item.className = "storage-item";
      item.innerHTML = `<span>${escapeHtml(label)}</span><strong>${formatBytes(size)}</strong>`;
      container.appendChild(item);
    });
    const total = document.createElement("div");
    total.className = "storage-item storage-total";
    total.innerHTML = `<span>${currentLang() === "ar" ? "إجمالي" : "Total"}</span><strong>${formatBytes(totalSize)}</strong>`;
    container.appendChild(total);
  }

  function formatBytes(bytes) {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  }

  // ===== Overview View =====
  function renderOverview() {
    const t = adminTranslations[currentLang()];
    const kpiGrid = document.getElementById("kpi-grid");
    const storageInfo = document.getElementById("overview-storage-info");
    if (!kpiGrid || !storageInfo) return;

    const projects = getProjects();
    const submissions = getSubmissions();
    const socialUrls = getSocialUrls();
    const activeSocial = Object.values(socialUrls).filter(v => v && v.trim() !== "").length;

    const allKeys = [
      STORAGE_BRANDING,
      STORAGE_THEME,
      STORAGE_CONTENT,
      STORAGE_BG,
      STORAGE_SECTION_BG,
      STORAGE_PROJECTS,
      STORAGE_SOCIAL,
      STORAGE_SOCIAL_URLS,
      STORAGE_SUBMISSIONS
    ];
    let totalBytes = 0;
    allKeys.forEach((k) => {
      const val = localStorage.getItem(k) || "";
      totalBytes += new Blob([val]).size;
    });

    const kpis = [
      { value: projects.length, label: t["overview.activeProjects"] },
      { value: submissions.length, label: t["overview.contactSubmissions"] },
      { value: activeSocial, label: t["overview.activeSocialLinks"] },
      { value: formatBytes(totalBytes) + " / 5 MB", label: t["overview.storageUsage"] }
    ];

    kpiGrid.innerHTML = kpis.map((k, i) => `
      <div class="kpi-card${i === 3 ? " kpi-card-storage" : ""}">
        <div class="kpi-label">${escapeHtml(k.label)}</div>
        <div class="kpi-value">${i === 3 ? "<span dir=\"ltr\">" + k.value + "</span>" : escapeHtml(k.value)}</div>
        ${i === 3 ? `
          <div class="storage-bar"><div class="storage-fill" id="overview-storage-fill" style="width:45%"></div></div>
        ` : ""}
      </div>
    `).join("");

    storageInfo.innerHTML = "";
    const keys = [
      { key: STORAGE_BRANDING, label: currentLang() === "ar" ? "العلامة التجارية" : "Branding" },
      { key: STORAGE_THEME, label: currentLang() === "ar" ? "الثيم" : "Theme" },
      { key: STORAGE_CONTENT, label: currentLang() === "ar" ? "المحتوى" : "Content" },
      { key: STORAGE_BG, label: currentLang() === "ar" ? "الخلفيات" : "Backgrounds" },
      { key: STORAGE_SECTION_BG, label: currentLang() === "ar" ? "خلفيات الأقسام" : "Section Backgrounds" },
      { key: STORAGE_PROJECTS, label: currentLang() === "ar" ? "المشاريع" : "Projects" },
      { key: STORAGE_SOCIAL, label: currentLang() === "ar" ? "روابط التواصل" : "Social Links" },
      { key: STORAGE_SUBMISSIONS, label: currentLang() === "ar" ? "الطلبات" : "Submissions" }
    ];
    let totalSize = 0;
    keys.forEach(({ key, label }) => {
      const val = localStorage.getItem(key) || "";
      const size = new Blob([val]).size;
      totalSize += size;
      const item = document.createElement("div");
      item.className = "storage-item";
      item.innerHTML = `<span>${escapeHtml(label)}</span><strong>${formatBytes(size)}</strong>`;
      storageInfo.appendChild(item);
    });
    const total = document.createElement("div");
    total.className = "storage-item storage-total";
    total.innerHTML = `<span>${currentLang() === "ar" ? "إجمالي" : "Total"}</span><strong>${formatBytes(totalSize)}</strong>`;
    storageInfo.appendChild(total);
  }

  // ===== Light mode color inputs =====
  // Default hex values so pickers never render #000000; mirrors CSS design tokens.
  const COLOR_DEFAULTS = {
    "--admin-accent": "#2ECC8A",
    "--admin-accent-dark": "#19825A",
    "--admin-bg": "#09130F",
    "--admin-card-bg": "#0E1C16",
    "--admin-text": "#F2F2ED",
    "--admin-text-muted": "#b7c0c6",
    "--admin-border": "#2ECC8A",
    "--shadow-color": "#09130F",
    "--admin-bg-light": "#F3F7F5",
    "--admin-text-light": "#1A1A1A",
    "--admin-text-muted-light": "#555",
    "--admin-card-bg-light": "#FFFFFF",
    "--admin-border-light": "#2ECC8A",
    "--shadow-color-light": "#09130F"
  };

  document.querySelectorAll("[data-var-light]").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const theme = JSON.parse(localStorage.getItem(STORAGE_THEME) || "{}");
      theme[e.target.dataset.varLight + "-light"] = e.target.value;
      localStorage.setItem(STORAGE_THEME, JSON.stringify(theme));
      const valSpan = document.getElementById(e.target.id + "-val");
      if (valSpan) valSpan.textContent = e.target.value;
      debouncedSave();
    });
  });

  // Load light mode values
  (function loadLightMode() {
    const theme = JSON.parse(localStorage.getItem(STORAGE_THEME) || "{}");
    Object.keys(theme).forEach(k => {
      if (k.endsWith("-light")) {
        const inp = document.querySelector(`[data-var-light="${k.replace("-light", "")}"]`);
        if (inp) inp.value = theme[k];
      }
    });
    // Populate defaults so every swatch shows its real theme color (never #000000).
    document.querySelectorAll("[data-var-light]").forEach(inp => {
      const key = inp.dataset.varLight + "-light";
      if (inp.value === "#000000") inp.value = COLOR_DEFAULTS[key] || "#000000";
      const valSpan = document.getElementById(inp.id + "-val");
      if (valSpan) valSpan.textContent = inp.value;
    });
  })();

  // ===== Load Saved Values =====
  (function load() {
    const theme = JSON.parse(localStorage.getItem(STORAGE_THEME) || "{}");
    Object.keys(theme).forEach((k) => {
      const inp = document.querySelector(`[data-var="${k}"]`);
      if (inp) { inp.value = theme[k]; document.documentElement.style.setProperty(k, theme[k]); }
    });
    // Populate defaults so every swatch shows its real theme color (never #000000).
    document.querySelectorAll("[data-var]").forEach(inp => {
      if (inp.value === "#000000") inp.value = COLOR_DEFAULTS[inp.dataset.var] || "#000000";
      const valSpan = document.getElementById(inp.id + "-val");
      if (valSpan) valSpan.textContent = inp.value;
    });
    const bg = getBg();
    if (bg.footer) document.getElementById("footer-bg-image").value = bg.footer;
    if (bg.body) document.getElementById("body-bg-image").value = bg.body;
    loadBranding();
    loadSocialUrls();
    renderSocialLinks();
    renderSectionBackgrounds();
    renderProjects();
    renderOverview();
    updateStats();
    renderContent();
  })();

// ===== Studio Dashboard: Command Palette =====
(function initCommandPalette() {
  const modal = document.getElementById("cmd-modal");
  const backdrop = document.getElementById("cmd-backdrop");
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");

  let commands = [];
  let activeIndex = -1;

  function buildCommands() {
    commands = [
      { id: "jump-overview", label: { en: "Overview", ar: "نظرة عامة" }, view: "overview" },
      { id: "jump-branding", label: { en: "General & Branding", ar: "الهوية والتواصل" }, view: "branding" },
      { id: "jump-content", label: { en: "Content Editor", ar: "المحتوى والأقسام" }, view: "content" },
      { id: "jump-projects", label: { en: "Projects Manager", ar: "إدارة المشاريع" }, view: "projects" },
      { id: "jump-submissions", label: { en: "Submissions", ar: "الطلبات" }, view: "submissions" },
      { id: "jump-theme", label: { en: "Theme & Backgrounds", ar: "الألوان والخلفيات" }, view: "theme" },
      { id: "jump-settings", label: { en: "Backup & Reset", ar: "النسخ الاحتياطي" }, view: "settings" },
      { id: "jump-preview", label: { en: "Live Preview", ar: "المعاينة المباشرة" }, view: "preview" },
      { id: "jump-inspector", label: { en: "JSON Inspector", ar: "مفتش الحالة JSON" }, view: "inspector" },
      { id: "add-project", label: { en: "Add New Project", ar: "إضافة مشروع جديد" }, action: "addProject" },
      { id: "toggle-dark", label: { en: "Toggle Dark/Light Mode", ar: "تبديل الوضع الداكن/الفاتح" }, action: "toggleDark" },
      { id: "switch-lang", label: { en: "Switch Language AR/EN", ar: "تبديل اللغة EN/AR" }, action: "switchLang" },
      { id: "export-json", label: { en: "Export JSON Backup", ar: "تصدير نسخة احتياطية JSON" }, action: "exportJson" },
    ];
  }

  function t(label) {
    const lang = currentLang();
    return label[lang === "ar" ? "ar" : "en"] || label.en;
  }

  function renderCommands(filter = "") {
    const f = filter.toLowerCase();
    list.innerHTML = "";
    const filtered = commands.filter((c) => {
      if (!f) return true;
      return t(c.label).toLowerCase().includes(f) || c.id.toLowerCase().includes(f);
    });
    filtered.forEach((c, i) => {
      const li = document.createElement("li");
      li.className = "cmd-item" + (i === activeIndex ? " active" : "");
      li.role = "option";
      li.textContent = t(c.label);
      li.dataset.id = c.id;
      li.addEventListener("click", () => executeCommand(c));
      list.appendChild(li);
    });
  }

  function setActive(index) {
    activeIndex = index;
    document.querySelectorAll(".cmd-item").forEach((li, i) => {
      li.classList.toggle("active", i === activeIndex);
    });
  }

  function executeCommand(c) {
    closePalette();
    if (c.view) {
      const btn = document.querySelector('.admin-nav-btn[data-view="' + c.view + '"]');
      if (btn) btn.click();
    }
    if (c.action === "addProject") {
      const btn = document.getElementById("add-content");
      if (btn) btn.click();
    }
    if (c.action === "toggleDark") {
      const tg = document.getElementById("theme-toggle-admin");
      if (tg) tg.click();
    }
    if (c.action === "switchLang") {
      const lg = document.getElementById("admin-lang");
      if (lg) lg.click();
    }
    if (c.action === "exportJson") {
      const btn = document.getElementById("export-config-btn") || document.getElementById("exportBtn");
      if (btn) btn.click();
    }
  }

  function openPalette() {
    buildCommands();
    activeIndex = 0;
    renderCommands();
    modal.style.display = "flex";
    input.value = "";
    input.focus();
    setActive(0);
  }

  function closePalette() {
    modal.style.display = "none";
    input.value = "";
    activeIndex = -1;
    renderCommands();
  }

  input.addEventListener("input", () => {
    activeIndex = 0;
    renderCommands(input.value);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); closePalette(); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(Math.min(activeIndex + 1, document.querySelectorAll(".cmd-item").length - 1)); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive(Math.max(activeIndex - 1, 0)); return; }
    if (e.key === "Enter") { e.preventDefault(); const sel = document.querySelectorAll(".cmd-item")[activeIndex]; if (sel) { const cmd = commands.find((c) => c.id === sel.dataset.id); if (cmd) executeCommand(cmd); } return; }
  });

  backdrop.addEventListener("click", closePalette);

  document.getElementById("cmd-trigger")?.addEventListener("click", () => {
    if (modal.style.display === "flex") closePalette(); else openPalette();
  });

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.style.display === "flex") closePalette(); else openPalette();
    }
  });

  window.openCommandPalette = openPalette;
})();

// ===== Studio Dashboard: Live Preview =====
(function initLivePreview() {
  const iframe = document.getElementById("live-preview-iframe");
  const wrap = document.getElementById("preview-frame-wrap");
  const refreshBtn = document.getElementById("refresh-preview");
  const viewportBtns = document.querySelectorAll(".viewport-btn");

  if (!iframe) return;

  function setViewport(mode) {
    viewportBtns.forEach((b) => {
      const active = b.dataset.viewport === mode;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active);
    });
    if (mode === "mobile") {
      wrap.style.maxWidth = "375px";
      iframe.style.width = "375px";
    } else {
      wrap.style.maxWidth = "1280px";
      iframe.style.width = "100%";
    }
  }

  viewportBtns.forEach((b) => {
    b.addEventListener("click", () => setViewport(b.dataset.viewport));
  });

  refreshBtn.addEventListener("click", () => {
    iframe.src = "index.html?v=" + Date.now();
  });

  // Auto-refresh on content save
  window.addEventListener("alonso-content-change", () => {
    iframe.src = "index.html?v=" + Date.now();
  });
})();

// ===== Studio Dashboard: JSON State Inspector =====
(function initJsonInspector() {
  const select = document.getElementById("inspector-key");
  const editor = document.getElementById("inspector-editor");
  const copyBtn = document.getElementById("inspector-copy");
  const validateBtn = document.getElementById("inspector-validate");
  const saveBtn = document.getElementById("inspector-save");
  const status = document.getElementById("inspector-status");

  if (!select || !editor) return;

  const STORAGE_KEYS = {
    "alonso-content-overrides": STORAGE_CONTENT,
    "alonso-theme-overrides": STORAGE_THEME,
    "alonso-bg-overrides": STORAGE_BG,
    "alonso-submissions": STORAGE_SUBMISSIONS,
    "alonso-projects": STORAGE_PROJECTS,
    "alonso-social-urls": STORAGE_SOCIAL_URLS,
  };

  function setStatus(msg, ok) {
    status.textContent = msg;
    status.className = "inspector-status " + (ok ? "ok" : "err");
  }

  function loadKey() {
    const key = select.value;
    const lsKey = STORAGE_KEYS[key] || key;
    const val = localStorage.getItem(lsKey) || "";
    editor.value = val;
    try {
      JSON.parse(val || "{}");
      setStatus("Valid JSON", true);
    } catch {
      setStatus("Empty or invalid JSON", false);
    }
  }

  select.addEventListener("change", loadKey);

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(editor.value).then(() => {
      setStatus("Copied to clipboard", true);
    });
  });

  validateBtn.addEventListener("click", () => {
    try {
      JSON.parse(editor.value || "{}");
      setStatus("Valid JSON", true);
    } catch (e) {
      setStatus("Invalid JSON: " + e.message, false);
    }
  });

  saveBtn.addEventListener("click", () => {
    const key = select.value;
    const lsKey = STORAGE_KEYS[key] || key;
    try {
      JSON.parse(editor.value || "{}");
      localStorage.setItem(lsKey, editor.value);
      setStatus("Saved to localStorage", true);
      window.dispatchEvent(new CustomEvent("alonso-content-change"));
    } catch (e) {
      setStatus("Cannot save invalid JSON", false);
    }
  });

  // Initial load
  loadKey();
})();

// ===== Studio Dashboard: Developer Status Bar =====
(function initDevStatusBar() {
  const themeLabel = document.getElementById("dev-theme-label");
  const langLabel = document.getElementById("dev-lang-label");
  const fill = document.getElementById("dev-storage-fill");
  const text = document.getElementById("dev-storage-text");

  function update() {
    const theme = document.documentElement.dataset.theme || "dark";
    const lang = currentLang();
    if (themeLabel) themeLabel.textContent = "Theme: " + (theme === "light" ? "Light" : "Dark");
    if (langLabel) langLabel.textContent = "Lang: " + lang.toUpperCase();

    const keys = [
      STORAGE_CONTENT, STORAGE_THEME, STORAGE_BG, STORAGE_SUBMISSIONS,
      STORAGE_PROJECTS, STORAGE_SOCIAL_URLS,
    ];
    let totalBytes = 0;
    const quota = 5 * 1024 * 1024; // 5 MB
    keys.forEach((k) => {
      const v = localStorage.getItem(k) || "";
      totalBytes += new Blob([v]).size;
    });
    const pct = Math.min(100, Math.round((totalBytes / quota) * 100));
    if (fill) fill.style.width = pct + "%";
    if (text) text.innerHTML = "<span class=\"dev-storage-text-ltr\">" + formatBytes(totalBytes) + " / 5 MB</span>";
    fill.setAttribute("aria-valuenow", pct);
  }

  update();
  window.addEventListener("storage", update);
  window.addEventListener("alonso-content-change", update);
  window.addEventListener("alonso-lang-change", update);
  document.getElementById("theme-toggle-admin")?.addEventListener("click", update);
  document.getElementById("admin-lang")?.addEventListener("click", update);
})();

// Spinner animation CSS injected dynamically

// Spinner animation CSS injected dynamically
const style = document.createElement("style");
style.textContent = `
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .spinner { animation: spin 1s linear infinite; }
`;
document.head.appendChild(style);
})();