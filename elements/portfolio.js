/**
 * ============================================================================
 * Element: Portfolio — Flagship Game Demo & Ready UE5 Codebases
 * Controlled by: IA_CONFIG.portfolioSection
 * ============================================================================
 */
window.IAElements.renderPortfolio = function (mount, config) {
  const { escapeHtml, icons } = window.IAUtils;
  const data = config.portfolioSection;

  const filtersHtml = data.filters
    .map(function (f, idx) {
      return (
        '<button type="button" class="filter-pill' +
        (idx === 0 ? " is-active" : "") +
        '" data-filter="' + escapeHtml(f.id) + '">' +
        escapeHtml(f.label) +
        "</button>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section" id="portfolio">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="filter-bar" role="tablist" aria-label="Filter portfolio work">' +
          filtersHtml +
        "</div>" +
        '<div class="portfolio-grid" id="ia-portfolio-grid"></div>' +
      "</div>" +
    "</section>";

  const gridEl = mount.querySelector("#ia-portfolio-grid");
  const filterBtns = Array.prototype.slice.call(mount.querySelectorAll(".filter-pill"));

  function draw(category) {
    const items = data.projects.filter(function (p) {
      return category === "all" || p.category === category;
    });

    gridEl.innerHTML = items
      .map(function (project) {
        const listHtml = project.highlights
          .map(function (h) {
            return "<li>" + icons.check + "<span>" + escapeHtml(h) + "</span></li>";
          })
          .join("");

        return (
          '<article class="project-card">' +
            '<div class="project-card__media">' +
              '<img src="' + escapeHtml(project.image) + '" alt="' + escapeHtml(project.imageAlt) + '" loading="lazy" />' +
              '<div class="project-card__media-overlay">' +
                '<div class="project-card__banner-top">' +
                  '<span class="badge badge--dark">' + escapeHtml(project.categoryLabel) + "</span>" +
                  '<span style="font-family:var(--font-mono);font-size:12px;color:#f5f1ea;background:rgba(25,23,20,0.65);padding:3px 9px;border-radius:999px;">' +
                    escapeHtml(project.engine) +
                  "</span>" +
                "</div>" +
                '<h3 class="project-card__title">' + escapeHtml(project.title) + "</h3>" +
              "</div>" +
            "</div>" +
            '<div class="project-card__body">' +
              '<p class="project-card__summary">' + escapeHtml(project.summary) + "</p>" +
              '<ul class="check-list">' + listHtml + "</ul>" +
              '<div class="project-card__footer">' +
                "<span>" + escapeHtml(project.status) + "</span>" +
                '<a href="#contact">Request Brief →</a>' +
              "</div>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  draw("all");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      draw(filter);
    });
  });
};

