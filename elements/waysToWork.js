/**
 * ============================================================================
 * Element: Ways to Build (3 Tracks: Paid Pilot, Co-Dev Team, & GameCode DIY)
 * Controlled by: IA_CONFIG.waysToWork
 * ============================================================================
 */
window.IAElements.renderWaysToWork = function (mount, config) {
  const { escapeHtml, icons } = window.IAUtils;
  const data = config.waysToWork;

  const cardsHtml = data.tracks
    .map(function (track) {
      const bulletsHtml = track.bullets
        .map(function (b) {
          return "<li>" + icons.check + "<span>" + escapeHtml(b) + "</span></li>";
        })
        .join("");

      const btnClass =
        track.variant === "accent"
          ? "btn--accent"
          : track.variant === "primary"
          ? "btn--primary"
          : "btn--secondary";
      const badgeClass = track.featured ? "badge--dark" : "badge--emerald";
      const targetAttr = track.newWindow ? ' target="_blank" rel="noopener noreferrer"' : "";
      const trailingIcon = track.newWindow ? icons.external : icons.arrowRight;

      return (
        '<article class="track-card reveal' + (track.featured ? " track-card--featured" : "") + '">' +
          '<div><span class="badge ' + badgeClass + '">' + escapeHtml(track.badge) + "</span></div>" +
          '<h3 class="track-card__title">' + escapeHtml(track.name) + "</h3>" +
          '<p class="track-card__desc">' + escapeHtml(track.description) + "</p>" +
          '<ul class="check-list">' + bulletsHtml + "</ul>" +
          '<div class="track-card__footer">' +
            '<a class="btn ' + btnClass + ' btn--full" href="' + escapeHtml(track.ctaHref) + '"' + targetAttr + ">" +
              "<span>" + escapeHtml(track.ctaLabel) + "</span>" +
              trailingIcon +
            "</a>" +
          "</div>" +
        "</article>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section section--alt" id="ways-to-build">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="tracks-grid">' + cardsHtml + "</div>" +
      "</div>" +
    "</section>";
};
