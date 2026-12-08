/**
 * ============================================================================
 * Element: Sticky Navigation Bar + Mobile Drawer
 * Controlled by: IA_CONFIG.brand & IA_CONFIG.navigation
 * ============================================================================
 */
window.IAElements.renderNavbar = function (mount, config) {
  const { escapeHtml, icons } = window.IAUtils;
  const nav = config.navigation;
  const brand = config.brand;

  const desktopLinks = nav.links
    .map(function (item) {
      return (
        '<li><a class="navbar__link" href="' + escapeHtml(item.href) + '">' +
        escapeHtml(item.label) +
        "</a></li>"
      );
    })
    .join("");

  const mobileLinks = nav.links
    .map(function (item) {
      return (
        '<li><a href="' + escapeHtml(item.href) + '" class="mobile-nav-link">' +
        escapeHtml(item.label) +
        "</a></li>"
      );
    })
    .join("");

  mount.innerHTML =
    '<header class="navbar" id="ia-top-navbar">' +
      '<div class="container navbar__inner">' +
        '<a class="brand-mark" href="#hero" aria-label="' + escapeHtml(brand.name) + ' home">' +
          '<span class="brand-mark__icon">' + icons.studioMark + "</span>" +
          "<span>" + escapeHtml(brand.name) + "</span>" +
        "</a>" +
        '<nav aria-label="Primary navigation">' +
          '<ul class="navbar__links">' + desktopLinks + "</ul>" +
        "</nav>" +
        '<div class="navbar__actions">' +
          '<a class="btn btn--secondary btn--sm" href="' + escapeHtml(nav.secondaryAction.href) + '"' +
            (nav.secondaryAction.newWindow ? ' target="_blank" rel="noopener noreferrer"' : "") +
          ">" +
            icons.gameCodeMark +
            "<span>" + escapeHtml(nav.secondaryAction.label) + "</span>" +
            (nav.secondaryAction.newWindow ? icons.external : "") +
          "</a>" +
          '<a class="btn btn--primary btn--sm" href="' + escapeHtml(nav.primaryAction.href) + '">' +
            "<span>" + escapeHtml(nav.primaryAction.label) + "</span>" +
            icons.arrowRight +
          "</a>" +
          '<button class="navbar__toggle" type="button" id="ia-mobile-toggle" aria-expanded="false" aria-controls="ia-mobile-drawer" aria-label="Toggle navigation menu">' +
            icons.menu +
          "</button>" +
        "</div>" +
      "</div>" +
    "</header>" +
    '<div class="mobile-drawer" id="ia-mobile-drawer" aria-hidden="true">' +
      '<ul class="mobile-drawer__list">' + mobileLinks + "</ul>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
        '<a class="btn btn--secondary btn--sm" href="' + escapeHtml(nav.secondaryAction.href) + '"' +
          (nav.secondaryAction.newWindow ? ' target="_blank" rel="noopener noreferrer"' : "") +
        ">" +
          icons.gameCodeMark + "<span>" + escapeHtml(nav.secondaryAction.label) + "</span>" +
        "</a>" +
        '<a class="btn btn--primary btn--sm mobile-nav-link" href="' + escapeHtml(nav.primaryAction.href) + '">' +
          escapeHtml(nav.primaryAction.label) +
        "</a>" +
      "</div>" +
    "</div>";

  const toggleBtn = mount.querySelector("#ia-mobile-toggle");
  const drawer = mount.querySelector("#ia-mobile-drawer");
  const headerEl = mount.querySelector("#ia-top-navbar");

  function setDrawer(open) {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggleBtn.setAttribute("aria-expanded", String(open));
  }

  toggleBtn.addEventListener("click", function () {
    setDrawer(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll(".mobile-nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      setDrawer(false);
    });
  });

  window.addEventListener(
    "scroll",
    function () {
      headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true }
  );
};

