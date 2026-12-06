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
      "title": "Admin Panel"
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
      "title": "لوحة التحكم"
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
