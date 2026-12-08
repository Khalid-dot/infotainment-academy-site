/**
 * ============================================================================
 * Element: Why Infotainment Academy (Studio Advantage & Mission)
 * Controlled by: IA_CONFIG.whyUsSection
 * ============================================================================
 */
window.IAElements.renderWhyUs = function (mount, config) {
  const { escapeHtml, icons } = window.IAUtils;
  const data = config.whyUsSection;

  const pillarsHtml = data.pillars
    .map(function (pillar) {
      const bulletsHtml = pillar.bullets
        .map(function (b) {
          return "<li>" + icons.check + "<span>" + escapeHtml(b) + "</span></li>";
        })
        .join("");

      return (
        '<article class="why-card reveal">' +
          '<div><span class="badge badge--emerald">' + escapeHtml(pillar.audience) + "</span></div>" +
          '<h3 class="why-card__title">' + escapeHtml(pillar.title) + "</h3>" +
          '<p class="why-card__desc">' + escapeHtml(pillar.description) + "</p>" +
          '<ul class="check-list" style="margin-bottom:0;margin-top:auto;">' + bulletsHtml + "</ul>" +
        "</article>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section section--alt" id="why-us">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="why-grid">' + pillarsHtml + "</div>" +
      "</div>" +
    "</section>";
};

