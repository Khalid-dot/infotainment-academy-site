/**
 * ============================================================================
 * Element: Final CTA Banner
 * Controlled by: IA_CONFIG.cta
 * ============================================================================
 */
window.IAElements.renderCta = function (mount, config) {
  const { escapeHtml, icons } = window.IAUtils;
  const cta = config.cta;

  mount.innerHTML =
    '<section class="section" id="get-started" style="padding-top:24px;">' +
      '<div class="container">' +
        '<div class="cta-band reveal">' +
          '<h2 class="cta-band__title">' + escapeHtml(cta.title) + "</h2>" +
          '<p class="cta-band__sub">' + escapeHtml(cta.subtitle) + "</p>" +
          '<div class="cta-band__actions">' +
            '<a class="btn btn--accent" href="' + escapeHtml(cta.primaryHref) + '">' +
              "<span>" + escapeHtml(cta.primaryLabel) + "</span>" +
              icons.arrowRight +
            "</a>" +
            '<a class="btn btn--ghost-light" href="' + escapeHtml(cta.secondaryHref) + '"' +
              (cta.secondaryNewWindow ? ' target="_blank" rel="noopener noreferrer"' : "") +
            ">" +
              icons.gameCodeMark +
              "<span>" + escapeHtml(cta.secondaryLabel) + "</span>" +
              (cta.secondaryNewWindow ? icons.external : "") +
            "</a>" +
          "</div>" +
        "</div>" +
      "</div>" +
    "</section>";
};

