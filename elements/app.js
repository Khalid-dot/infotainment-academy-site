/**
 * ============================================================================
 * Infotainment Academy — Application Orchestrator
 * Boots the parent company single-page scrollable website from IA_CONFIG.
 * ============================================================================
 */
(function () {
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initScrollSpy() {
    const navLinks = Array.prototype.slice.call(
      document.querySelectorAll(".navbar__link[href^='#']")
    );
    const pairs = navLinks
      .map(function (link) {
        const id = link.getAttribute("href").slice(1);
        const section = document.getElementById(id);
        return section ? { link: link, section: section } : null;
      })
      .filter(Boolean);

    if (!pairs.length) return;

    function onScroll() {
      const pos = window.scrollY + 130;
      let active = null;
      pairs.forEach(function (pair) {
        if (pair.section.offsetTop <= pos) {
          active = pair;
        }
      });
      pairs.forEach(function (pair) {
        pair.link.classList.toggle("is-active", pair === active);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function boot() {
    const config = window.IA_CONFIG;
    const elements = window.IAElements;
    const utils = window.IAUtils;

    if (!config || !elements || !utils) return;

    utils.applyTheme(config.theme);
    document.title = config.brand.name + " — " + config.brand.tagline;

    const mounts = [
      ["el-navbar", elements.renderNavbar],
      ["el-hero", elements.renderHero],
      ["el-ways-to-work", elements.renderWaysToWork],
      ["el-services", elements.renderServices],
      ["el-process", elements.renderProcess],
      ["el-portfolio", elements.renderPortfolio],
      ["el-why-us", elements.renderWhyUs],
      ["el-flagship-product", elements.renderFlagshipProduct],
      ["el-insights", elements.renderInsights],
      ["el-faq", elements.renderFaq],
      ["el-contact", elements.renderContact],
      ["el-cta", elements.renderCta],
      ["el-footer", elements.renderFooter],
    ];

    mounts.forEach(function (entry) {
      const container = document.getElementById(entry[0]);
      const renderer = entry[1];
      if (container && typeof renderer === "function") {
        renderer(container, config);
      }
    });

    initScrollReveal();
    initScrollSpy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

