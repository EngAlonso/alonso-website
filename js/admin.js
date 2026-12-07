(function () {
  "use strict";
  const STORAGE_CONTENT = "alonso-content-overrides";
  const STORAGE_THEME = "alonso-theme-overrides";
  const STORAGE_BG = "alonso-bg-overrides";
  const STORAGE_SUBMISSIONS = "alonso-submissions";

  // navigation
  const navBtns = document.querySelectorAll(".admin-nav-btn");
  const views = document.querySelectorAll(".admin-view");
  const titleEl = document.getElementById("admin-title");
  navBtns.forEach((b) => {
    b.addEventListener("click", () => {
      navBtns.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      views.forEach((v) => v.classList.remove("active"));
      document.getElementById("view-" + b.dataset.view).classList.add("active");
      titleEl.textContent = b.textContent;
      if (b.dataset.view === "submissions") renderSubmissions();
      if (b.dataset.view === "content") renderContent();
    });
  });

  // language toggle (syncs with main site)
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

      // Navigation
      "nav.generalBranding": "عام والعلامة التجارية",
      "nav.themeColors": "الثيم والألوان",
      "nav.backgrounds": "الخلفيات",
      "nav.contentEditor": "محرر المحتوى",
      "nav.projectsManager": "مدير المشاريع",
      "nav.submissions": "الطلبات",
      "nav.backupImport": "نسخ احتياطي واستيراد",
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

      // Projects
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

    // nav buttons
    document.querySelectorAll(".admin-nav-btn").forEach((b) => {
      const key = b.dataset.view;
      if (t[key]) b.textContent = t[key];
    });
    // view title
    const activeBtn = document.querySelector(".admin-nav-btn.active");
    if (activeBtn) document.getElementById("admin-title").textContent = activeBtn.textContent;
    // view site link
    const back = document.querySelector(".admin-back");
    if (back) back.textContent = t.viewSite;
    // save button
    const saveBtn = document.getElementById("save-all");
    if (saveBtn) saveBtn.textContent = t.save;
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

  // init
  applyAdminLanguage(currentLang());

  // theme inputs
  document.querySelectorAll("[data-var]").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      document.documentElement.style.setProperty(inp.dataset.var, inp.value);
    });
  });

  // content editor
  function getContent() { try { return JSON.parse(localStorage.getItem(STORAGE_CONTENT) || "{}"); } catch { return {}; } }
  function setContent(o) { localStorage.setItem(STORAGE_CONTENT, JSON.stringify(o)); }

  function renderContent() {
    const data = getContent();
    const container = document.getElementById("content-editor");
    container.innerHTML = "";
    Object.keys(data).forEach((k) => {
      const item = document.createElement("div");
      item.className = "admin-item";
      item.innerHTML = `<input value="${escapeAttr(k)}" data-key readonly /><textarea data-val>${escapeHtml(data[k])}</textarea>`;
      const ta = item.querySelector("textarea");
      ta.addEventListener("input", () => { const d = getContent(); d[k] = ta.value; setContent(d); updateStats(); });
      container.appendChild(item);
    });
  }

  document.getElementById("add-content").addEventListener("click", () => {
    const k = document.getElementById("new-key").value.trim();
    const v = document.getElementById("new-val").value.trim();
    if (!k) return;
    const d = getContent(); d[k] = v; setContent(d);
    document.getElementById("new-key").value = "";
    document.getElementById("new-val").value = "";
    renderContent(); updateStats();
  });

  // backgrounds
  function getBg() { try { return JSON.parse(localStorage.getItem(STORAGE_BG) || "{}"); } catch { return {}; } }
  function setBg(o) { localStorage.setItem(STORAGE_BG, JSON.stringify(o)); }
  document.getElementById("footer-bg").addEventListener("input", (e) => { const o = getBg(); o.footer = e.target.value; setBg(o); });
  document.getElementById("body-bg").addEventListener("input", (e) => { const o = getBg(); o.body = e.target.value; setBg(o); });

  // submissions
  function getSubmissions() { try { return JSON.parse(localStorage.getItem(STORAGE_SUBMISSIONS) || "[]"); } catch { return []; } }
  function renderSubmissions() {
    const list = getSubmissions();
    const container = document.getElementById("submissions-list");
    container.innerHTML = "";
    list.slice().reverse().forEach((s, i) => {
      const item = document.createElement("div");
      item.className = "admin-item";
      item.innerHTML = `<strong>${escapeHtml(s.name || "")}</strong> <span style="color:var(--text-muted)">${escapeHtml(s.email || "")}</span><div>${escapeHtml(s.subject || "")}</div><p>${escapeHtml(s.message || "")}</p><small style="color:var(--text-muted)">${new Date(s.date).toLocaleString()}</small>`;
      container.appendChild(item);
    });
    updateStats();
  }
  document.getElementById("clear-submissions").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_SUBMISSIONS);
    renderSubmissions();
  });

  // save all
  document.getElementById("save-all").addEventListener("click", () => {
    // theme
    const themeOverrides = {};
    document.querySelectorAll("[data-var]").forEach((inp) => {
      if (inp.value) themeOverrides[inp.dataset.var] = inp.value;
    });
    localStorage.setItem(STORAGE_THEME, JSON.stringify(themeOverrides));
    alert("Changes saved.");
  });

  function updateStats() {
    document.getElementById("stat-submissions").textContent = getSubmissions().length;
    document.getElementById("stat-unread").textContent = getSubmissions().length;
    document.getElementById("stat-edits").textContent = Object.keys(getContent()).length;
  }

  function escapeHtml(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function escapeAttr(s) { return String(s).replace(/"/g,"&quot;"); }

  // load saved values
  (function load() {
    const theme = JSON.parse(localStorage.getItem(STORAGE_THEME) || "{}");
    Object.keys(theme).forEach((k) => {
      const inp = document.querySelector(`[data-var="${k}"]`);
      if (inp) { inp.value = theme[k]; document.documentElement.style.setProperty(k, theme[k]); }
    });
    const bg = getBg();
    if (bg.footer) document.getElementById("footer-bg").value = bg.footer;
    if (bg.body) document.getElementById("body-bg").value = bg.body;
    updateStats();
    renderContent();
  })();
})();
