/**
 * ============================================================================
 * Element: Child Product Spotlight (GameCode Bridge)
 * Controlled by: IA_CONFIG.productSpotlight
 * Note: Intentionally keeps pricing, comparison, and deep technical details
 *       on the dedicated GameCode product website.
 * ============================================================================
 */
window.IAElements.renderFlagshipProduct = function (mount, config) {
  const { escapeHtml, icons } = window.IAUtils;
  const data = config.productSpotlight;

  const listHtml = data.highlights
    .map(function (item) {
      return "<li><span>" + escapeHtml(item) + "</span></li>";
    })
    .join("");

  mount.innerHTML =
    '<section class="section" id="product">' +
      '<div class="container">' +
        '<div class="product-bridge reveal">' +
          "<div>" +
            '<span class="badge badge--dark">' + escapeHtml(data.eyebrow) + "</span>" +
            '<h2 class="product-bridge__title">' + escapeHtml(data.headline) + "</h2>" +
            '<p class="product-bridge__desc">' + escapeHtml(data.description) + "</p>" +
            '<ul class="product-bridge__list">' + listHtml + "</ul>" +
          "</div>" +
          '<div class="product-bridge__card">' +
            '<span class="badge badge--dark" style="align-self:flex-start;">' + escapeHtml(data.badge) + "</span>" +
            '<div class="product-bridge__mark">' +
              '<span class="product-bridge__icon">' + icons.gameCodeMark + "</span>" +
              "<span>" + escapeHtml(data.name) + "</span>" +
            "</div>" +
            '<p style="margin:0;font-size:14px;color:#9eb3ab;line-height:1.6;">Explore full multi-agent capabilities, Claude comparison, documentation, and licensing on the dedicated GameCode website.</p>' +
            '<a class="btn btn--accent btn--full" href="' + escapeHtml(data.ctaHref) + '"' +
              (data.newWindow ? ' target="_blank" rel="noopener noreferrer"' : "") +
            ">" +
              "<span>" + escapeHtml(data.ctaLabel) + "</span>" +
              (data.newWindow ? icons.external : icons.arrowRight) +
            "</a>" +
          "</div>" +
        "</div>" +
      "</div>" +
    "</section>";
};

