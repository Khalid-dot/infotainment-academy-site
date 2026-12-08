/**
 * ============================================================================
 * Element: Contact & Project Brief Form
 * Controlled by: IA_CONFIG.contactSection
 * ============================================================================
 */
window.IAElements.renderContact = function (mount, config) {
  const { escapeHtml, icons } = window.IAUtils;
  const data = config.contactSection;

  const optionsHtml = data.engagementOptions
    .map(function (opt) {
      return '<option value="' + escapeHtml(opt) + '">' + escapeHtml(opt) + "</option>";
    })
    .join("");

  mount.innerHTML =
    '<section class="section section--alt" id="contact">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="contact-grid">' +
          '<aside class="contact-info reveal">' +
            '<span class="badge badge--emerald">' + escapeHtml(data.responsePromise) + "</span>" +
            '<h3 style="margin:14px 0 8px;font-size:22px;letter-spacing:-0.02em;">Direct Studio Contact</h3>' +
            '<p style="margin:0;color:var(--ia-muted);font-size:14.5px;">Speak directly with our Unreal Engine production leads—no sales handoffs or middle layers.</p>' +
            '<div class="contact-info__list">' +
              "<div>" +
                '<span class="contact-meta-label">Email</span>' +
                '<a class="contact-meta-value" href="mailto:' + escapeHtml(data.email) + '">' + escapeHtml(data.email) + "</a>" +
              "</div>" +
              "<div>" +
                '<span class="contact-meta-label">Studio Location</span>' +
                '<span class="contact-meta-value">' + escapeHtml(data.location) + "</span>" +
              "</div>" +
              "<div>" +
                '<span class="contact-meta-label">Typical Start</span>' +
                '<span class="contact-meta-value">4–6 Week Fixed-Scope Paid Pilot</span>' +
              "</div>" +
            "</div>" +
          "</aside>" +

          '<form class="contact-form reveal" id="ia-contact-form" novalidate>' +
            '<div class="form-field">' +
              '<label for="ia-name">Your name</label>' +
              '<input id="ia-name" name="name" type="text" required placeholder="Alex Rivera" />' +
            "</div>" +
            '<div class="form-field">' +
              '<label for="ia-email">Work email</label>' +
              '<input id="ia-email" name="email" type="email" required placeholder="alex@studio.com" />' +
            "</div>" +
            '<div class="form-field">' +
              '<label for="ia-phone">Phone (optional)</label>' +
              '<input id="ia-phone" name="phone" type="tel" placeholder="+1 / +44 / +92" />' +
            "</div>" +
            '<div class="form-field">' +
              '<label for="ia-start">How would you like to start?</label>' +
              '<select id="ia-start" name="engagement">' + optionsHtml + "</select>" +
            "</div>" +
            '<div class="form-field form-field--full">' +
              '<label for="ia-subject">Subject</label>' +
              '<input id="ia-subject" name="subject" type="text" required placeholder="UE5 gameplay pilot / co-dev inquiry" />' +
            "</div>" +
            '<div class="form-field form-field--full">' +
              '<label for="ia-message">Project brief &amp; timeline</label>' +
              '<textarea id="ia-message" name="message" rows="4" required placeholder="Tell us about your game, engine version, and target milestone..."></textarea>' +
            "</div>" +
            '<div class="form-status" id="ia-form-status" role="status" aria-live="polite"></div>' +
            '<div class="form-field--full">' +
              '<button type="submit" class="btn btn--accent">' +
                "<span>Send Project Brief</span>" +
                icons.arrowRight +
              "</button>" +
            "</div>" +
          "</form>" +
        "</div>" +
      "</div>" +
    "</section>";

  const form = mount.querySelector("#ia-contact-form");
  const statusEl = mount.querySelector("#ia-form-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const nameVal = (form.querySelector("#ia-name").value || "").trim();
    const emailVal = (form.querySelector("#ia-email").value || "").trim();
    const subjectVal = (form.querySelector("#ia-subject").value || "").trim();
    const messageVal = (form.querySelector("#ia-message").value || "").trim();

    if (!nameVal || !emailVal || !subjectVal || !messageVal) {
      statusEl.textContent = "Please complete your name, email, subject, and brief before sending.";
      statusEl.classList.add("is-visible");
      return;
    }

    statusEl.textContent =
      "Thanks, " +
      nameVal +
      "! Your inquiry has been prepared for " +
      data.email +
      ". We typically reply within one business day.";
    statusEl.classList.add("is-visible");
    form.reset();
  });
};

