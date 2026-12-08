/**
 * ============================================================================
 * Element: Our Services (4 Core Unreal Studio Pillars)
 * Controlled by: IA_CONFIG.servicesSection
 * ============================================================================
 */
window.IAElements.renderServices = function (mount, config) {
  const { escapeHtml } = window.IAUtils;
  const data = config.servicesSection;

  const cardsHtml = data.items
    .map(function (svc) {
      const pointsHtml = svc.points
        .map(function (p) {
          return "<li><span>" + escapeHtml(p) + "</span></li>";
        })
        .join("");

      return (
        '<article class="service-card reveal">' +
          '<div class="service-card__top">' +
            '<span class="badge badge--emerald">' + escapeHtml(svc.tag) + "</span>" +
            '<span class="service-card__num">' + escapeHtml(svc.code) + "</span>" +
          "</div>" +
          '<h3 class="service-card__title">' + escapeHtml(svc.name) + "</h3>" +
          '<p class="service-card__desc">' + escapeHtml(svc.description) + "</p>" +
          '<ul class="service-card__points">' + pointsHtml + "</ul>" +
        "</article>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section" id="services">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="services-grid">' + cardsHtml + "</div>" +
        '<p class="services-note reveal">' + escapeHtml(data.note) + "</p>" +
      "</div>" +
    "</section>";
};

