/* ==========================================================================
   ALONSO — Web Design & Development
   Portfolio Interactivity
   ========================================================================== */

(function () {
  "use strict";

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
  langToggle.addEventListener("click", () => {
    const isRTL = document.documentElement.dir === "rtl";
    document.documentElement.dir = isRTL ? "ltr" : "rtl";
    document.documentElement.lang = isRTL ? "en" : "ar";
    langToggle.textContent = isRTL ? "AR" : "EN";

    // In a real app, this would require a full translation dictionary.
    // For now, this just switches the layout direction.
    // You'll need to manually translate the text content or use a library.
    alert("Layout switched to " + (isRTL ? "LTR" : "RTL") + ". Note: Text content needs manual translation.");
  });

  // ---------- Footer year ----------
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------- Theme toggle ----------
  themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme === "light";
    document.documentElement.dataset.theme = isLight ? "dark" : "light";
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
    localStorage.setItem("alonso-theme", isLight ? "dark" : "light");
  });

  const savedTheme = localStorage.getItem("alonso-theme");
  if (savedTheme) {
    document.documentElement.dataset.theme = savedTheme;
    themeToggle.setAttribute(
      "aria-label",
      savedTheme === "light" ? "Switch to dark mode" : "Switch to light mode"
    );
  }

  // ---------- Mobile menu ----------
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinksContainer.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", isOpen);
    mobileMenuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close mobile menu when a link is clicked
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

    // Back to top button visibility
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  // Back to top click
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

  // ---------- Reveal-on-scroll animation ----------
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -80px 0px",
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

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

  // ---------- Contact form ----------
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const status = contactForm.querySelector(".form-status");
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      status.textContent = "جاري الإرسال...";
      status.className = "form-status";
      submitBtn.disabled = true;
      submitBtn.textContent = "جاري الإرسال...";

      // Simulate sending (replace with a real endpoint)
      setTimeout(() => {
        status.textContent = "تم إرسال رسالتك بنجاح، سنتواصل معك قريباً!";
        status.className = "form-status success";
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        contactForm.reset();
      }, 1500);
    });
  }
})();
