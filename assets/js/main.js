/* ==========================================================================
   Ameen Bardien Portfolio — Interactivity (Theme Toggle, Filters, Lightbox, Copy)
   ========================================================================== */

(function () {
  const root = document.documentElement;

  /* 1. Theme Toggle (Default: Sleek Dark Hardware) */
  const savedTheme = localStorage.getItem("ab_portfolio_theme");
  if (savedTheme === "light") {
    root.setAttribute("data-theme", "light");
  }

  const themeBtn = document.getElementById("themeToggle");
  function syncThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute("data-theme") === "light";
    themeBtn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeBtn.setAttribute("title", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeBtn.innerHTML = isLight
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  }
  syncThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight = root.getAttribute("data-theme") === "light";
      if (isLight) {
        root.removeAttribute("data-theme");
        localStorage.setItem("ab_portfolio_theme", "dark");
      } else {
        root.setAttribute("data-theme", "light");
        localStorage.setItem("ab_portfolio_theme", "light");
      }
      syncThemeIcon();
    });
  }

  /* 2. Mobile Navigation Drawer */
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 3. Project Category Filtering (Home Page) */
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const projectCards = document.querySelectorAll(".project-card[data-tags]");
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        projectCards.forEach((card) => {
          const tags = (card.getAttribute("data-tags") || "").split(/\s+/);
          if (target === "all" || tags.includes(target)) {
            card.classList.remove("hidden-by-filter");
          } else {
            card.classList.add("hidden-by-filter");
          }
        });
      });
    });
  }

  /* 4. Copy Email to Clipboard */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email");
      const labelEl = btn.querySelector("[data-copy-label]") || btn;
      const original = labelEl.textContent;
      try {
        await navigator.clipboard.writeText(email);
        labelEl.textContent = "Copied!";
        setTimeout(() => {
          labelEl.textContent = original;
        }, 1800);
      } catch {
        window.location.href = "mailto:" + email;
      }
    });
  });

  /* 5. Click-to-Zoom Figure Lightbox (Project Pages) */
  const stages = document.querySelectorAll(".figure-stage");
  if (stages.length) {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Expanded figure viewer");
    lb.innerHTML = `
      <button class="lightbox-close" aria-label="Close expanded figure">&times;</button>
      <div class="lightbox-inner">
        <div class="lightbox-frame"><img src="" alt="" /></div>
        <div class="lightbox-caption"></div>
      </div>
    `;
    document.body.appendChild(lb);

    const lbImg = lb.querySelector("img");
    const lbFrame = lb.querySelector(".lightbox-frame");
    const lbCaption = lb.querySelector(".lightbox-caption");
    const lbClose = lb.querySelector(".lightbox-close");
    let lastTrigger = null;

    function closeLightbox() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    stages.forEach((stage) => {
      stage.addEventListener("click", () => {
        const img = stage.querySelector("img");
        if (!img) return;
        lastTrigger = stage;
        const fig = stage.closest("figure");
        const cap = fig ? fig.querySelector("figcaption") : null;
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbCaption.textContent = cap ? cap.textContent.trim() : img.alt;
        if (stage.classList.contains("light-mat")) {
          lbFrame.classList.remove("dark-frame");
        } else {
          lbFrame.classList.add("dark-frame");
        }
        lb.classList.add("open");
        document.body.style.overflow = "hidden";
        lbClose.focus();
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lb.classList.contains("open")) {
        closeLightbox();
      }
    });
  }
})();
