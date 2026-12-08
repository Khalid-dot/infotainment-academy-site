/**
 * ============================================================================
 * Element: Hero Section + Editorial Studio Photograph Frame
 * Controlled by: IA_CONFIG.hero
 * ============================================================================
 */
window.IAElements.renderHero = function (mount, config) {
  const { escapeHtml, icons } = window.IAUtils;
  const hero = config.hero;
  const visual = hero.visual;

  const specsHtml = hero.highlights
    .map(function (item) {
      return (
        "<div>" +
          '<span class="hero__spec-label">' + escapeHtml(item.label) + "</span>" +
          '<span class="hero__spec-value">' + escapeHtml(item.value) + "</span>" +
        "</div>"
      );
    })
    .join("");

  const metricsHtml = visual.overlayMetrics
    .map(function (m) {
      return (
        '<div class="studio-visual__metric">' +
          '<div class="studio-visual__val">' + escapeHtml(m.value) + "</div>" +
          '<div class="studio-visual__lbl">' + escapeHtml(m.label) + "</div>" +
        "</div>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="hero" id="hero">' +
      '<div class="container hero__grid">' +
        "<div>" +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(hero.eyebrow) + "</div>" +
          '<h1 class="hero__title">' +
            escapeHtml(hero.headlineTop) +
            '<span class="hero__title-accent"><span id="ia-typed-phrase">' +
              escapeHtml(hero.typedPhrases[0]) +
            '</span><span class="typed-cursor" aria-hidden="true"></span></span>' +
          "</h1>" +
          '<p class="hero__subtitle">' + escapeHtml(hero.subheadline) + "</p>" +
          '<div class="hero__actions">' +
            '<a class="btn btn--accent" href="' + escapeHtml(hero.primaryCta.href) + '">' +
              "<span>" + escapeHtml(hero.primaryCta.label) + "</span>" +
              icons.arrowRight +
            "</a>" +
            '<a class="btn btn--secondary" href="' + escapeHtml(hero.secondaryCta.href) + '">' +
              "<span>" + escapeHtml(hero.secondaryCta.label) + "</span>" +
            "</a>" +
          "</div>" +
          '<div class="hero__specs">' + specsHtml + "</div>" +
        "</div>" +

        '<figure class="studio-visual" style="margin:0;">' +
          '<div class="studio-visual__media">' +
            '<img src="' + escapeHtml(visual.image) + '" alt="' + escapeHtml(visual.alt) + '" />' +
            '<figcaption class="studio-visual__caption">' +
              '<span class="studio-visual__tag">' + escapeHtml(visual.captionTag) + "</span>" +
              '<div class="studio-visual__title">' + escapeHtml(visual.captionTitle) + "</div>" +
            "</figcaption>" +
          "</div>" +
          '<div class="studio-visual__bar">' + metricsHtml + "</div>" +
        "</figure>" +
      "</div>" +
    "</section>";

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typedEl = mount.querySelector("#ia-typed-phrase");
  const phrases = hero.typedPhrases;

  if (!prefersReduced && phrases.length > 1 && typedEl) {
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = false;

    function tick() {
      const phrase = phrases[phraseIdx];
      if (!deleting) {
        if (charIdx < phrase.length) {
          charIdx += 1;
          typedEl.textContent = phrase.slice(0, charIdx);
          setTimeout(tick, 44);
        } else {
          deleting = true;
          setTimeout(tick, 2400);
        }
      } else {
        if (charIdx > 0) {
          charIdx -= 1;
          typedEl.textContent = phrase.slice(0, charIdx);
          setTimeout(tick, 24);
        } else {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tick, 320);
        }
      }
    }

    setTimeout(tick, 2600);
  }
};
