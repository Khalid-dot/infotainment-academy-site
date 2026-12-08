/**
 * ============================================================================
 * Infotainment Academy — Shared Elemental Utilities & Theme Applier
 * ============================================================================
 */
window.IAElements = window.IAElements || {};

window.IAUtils = (function () {
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyTheme(theme) {
    if (!theme) return;
    const root = document.documentElement;
    const map = {
      accent: "--ia-accent",
      accentBright: "--ia-accent-bright",
      accentDark: "--ia-accent-dark",
      ink: "--ia-ink",
      muted: "--ia-muted",
      surface: "--ia-surface",
      canvas: "--ia-canvas",
      line: "--ia-line",
      darkPanel: "--ia-dark-panel",
    };
    Object.keys(map).forEach(function (key) {
      if (theme[key]) {
        root.style.setProperty(map[key], theme[key]);
      }
    });
  }

  const icons = {
    studioMark:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 22 7.5 22 16.5 12 22 2 16.5 2 7.5 12 2"></polygon><line x1="12" y1="22" x2="12" y2="12"></line><polyline points="22 7.5 12 12 2 7.5"></polyline></svg>',
    gameCodeMark:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="8 6 2 12 8 18"></polyline><polyline points="16 6 22 12 16 18"></polyline><line x1="13.5" y1="4.5" x2="10.5" y2="19.5"></line></svg>',
    check:
      '<svg class="check-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 10.5 8 14.5 16 6"></polyline></svg>',
    arrowRight:
      '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="10" x2="16" y2="10"></line><polyline points="11 5 16 10 11 15"></polyline></svg>',
    external:
      '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5"></path><line x1="16" y1="4" x2="9" y2="11"></line><path d="M14 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"></path></svg>',
    menu:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg>',
  };

  return {
    escapeHtml: escapeHtml,
    applyTheme: applyTheme,
    icons: icons,
  };
})();

