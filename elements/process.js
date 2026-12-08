/**
 * ============================================================================
 * Element: Impact Metrics & 4-Step Studio Process
 * Controlled by: IA_CONFIG.processSection
 * ============================================================================
 */
window.IAElements.renderProcess = function (mount, config) {
  const { escapeHtml } = window.IAUtils;
  const data = config.processSection;

  const statsHtml = data.stats
    .map(function (s) {
      return (
        '<div class="metric-card reveal">' +
          '<div class="metric-card__value">' + escapeHtml(s.value) + "</div>" +
          '<div class="metric-card__label">' + escapeHtml(s.label) + "</div>" +
          '<div class="metric-card__detail">' + escapeHtml(s.detail) + "</div>" +
        "</div>"
      );
    })
    .join("");

  const stepsHtml = data.steps
    .map(function (step) {
      return (
        '<article class="process-step reveal">' +
          '<div class="process-step__head">' +
            '<span class="process-step__num">' + escapeHtml(step.number) + "</span>" +
            '<span class="badge">' + escapeHtml(step.tag) + "</span>" +
          "</div>" +
          '<h3 class="process-step__title">' + escapeHtml(step.title) + "</h3>" +
          '<p class="process-step__summary">' + escapeHtml(step.summary) + "</p>" +
        "</article>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section section--alt" id="process">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="metrics-strip">' + statsHtml + "</div>" +
        '<div class="process-grid">' + stepsHtml + "</div>" +
      "</div>" +
    "</section>";
};

