/**
 * ============================================================================
 * Element: Site Footer
 * Controlled by: IA_CONFIG.footer & IA_CONFIG.brand
 * ============================================================================
 */
window.IAElements.renderFooter = function (mount, config) {
  const { escapeHtml, icons } = window.IAUtils;
  const brand = config.brand;
  const footer = config.footer;

  const colsHtml = footer.columns
    .map(function (col) {
      const linksHtml = col.links
        .map(function (link) {
          const targetAttr = link.newWindow ? ' target="_blank" rel="noopener noreferrer"' : "";
          return (
            '<li><a href="' + escapeHtml(link.href) + '"' + targetAttr + ">" +
            escapeHtml(link.label) +
            "</a></li>"
          );
        })
        .join("");

      return (
        "<div>" +
          '<h4 class="footer-col__title">' + escapeHtml(col.title) + "</h4>" +
          '<ul class="footer-col__list">' + linksHtml + "</ul>" +
        "</div>"
      );
    })
    .join("");

  const socialsHtml = footer.socials
    .map(function (s) {
      return (
        '<a href="' + escapeHtml(s.href) + '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(s.label) +
        "</a>"
      );
    })
    .join("");

  mount.innerHTML =
    '<footer class="site-footer">' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          "<div>" +
            '<a class="brand-mark" href="#hero">' +
              '<span class="brand-mark__icon">' + icons.studioMark + "</span>" +
              "<span>" + escapeHtml(brand.name) + "</span>" +
            "</a>" +
            '<p class="footer-quote">' + escapeHtml(footer.statement) + "</p>" +
            '<a class="badge badge--emerald" href="' + escapeHtml(brand.childProductUrl) + '" target="_blank" rel="noopener noreferrer">' +
              icons.gameCodeMark +
              "<span>Flagship Product: " + escapeHtml(brand.childProductName) + " ↗</span>" +
            "</a>" +
          "</div>" +
          colsHtml +
        "</div>" +
        '<div class="footer-bottom">' +
          "<span>" + escapeHtml(brand.copyright) + "</span>" +
          '<div class="footer-socials">' + socialsHtml + "</div>" +
        "</div>" +
      "</div>" +
    "</footer>";
};

