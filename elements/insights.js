/**
 * ============================================================================
 * Element: News & Studio Insights
 * Controlled by: IA_CONFIG.insightsSection
 * ============================================================================
 */
window.IAElements.renderInsights = function (mount, config) {
  const { escapeHtml } = window.IAUtils;
  const data = config.insightsSection;

  const articlesHtml = data.articles
    .map(function (art, idx) {
      return (
        '<article class="insight-card reveal" data-article="' + idx + '">' +
          '<div class="insight-card__meta">' +
            '<span class="badge badge--emerald">' + escapeHtml(art.tag) + "</span>" +
            "<span>" + escapeHtml(art.author) + " · " + escapeHtml(art.date) + "</span>" +
          "</div>" +
          '<h3 class="insight-card__title">' + escapeHtml(art.title) + "</h3>" +
          '<p class="insight-card__excerpt">' + escapeHtml(art.excerpt) + "</p>" +
          '<p class="insight-card__body">' + escapeHtml(art.body) + "</p>" +
          '<button type="button" class="insight-card__toggle" aria-expanded="false">Read article summary →</button>' +
        "</article>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section section--alt" id="insights">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="insights-grid">' + articlesHtml + "</div>" +
      "</div>" +
    "</section>";

  mount.querySelectorAll(".insight-card__toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const card = btn.closest(".insight-card");
      const expanded = card.classList.toggle("is-expanded");
      btn.setAttribute("aria-expanded", String(expanded));
      btn.textContent = expanded ? "Show less ↑" : "Read article summary →";
    });
  });
};

