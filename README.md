# Infotainment Academy — Parent Company Website

The single-page parent company website for **Infotainment Academy** (Unreal Engine 5 PC game development studio in Lahore, Pakistan), styled after the clean, studio-grade architecture of CodeBuddy and paired with its child product website **GameCode** (`../Game Code/index.html`).

## Elemental Architecture

```text
Infotainment Academy/
├── index.html                   # Semantic single-page shell
├── config/
│   └── site.config.js           # ⭐ SINGLE MASTER CONTROL FILE (controls every element)
├── styles/
│   ├── tokens.css               # Design tokens (palette, fonts, spacing, radii)
│   ├── base.css                 # Reset, buttons, badges & layout primitives
│   ├── sections.css             # All section layouts & responsive breakpoints
│   └── animations.css           # Subtle typewriter cursor & scroll-reveal motion
└── elements/                    # 1 self-contained file per UI section
    ├── utils.js                 # Escaping, SVG marks & dynamic theme applier
    ├── navbar.js                # Sticky taskbar + scrollspy + mobile drawer
    ├── hero.js                  # Hero + studio production snapshot
    ├── waysToWork.js            # Paid Pilot vs Dedicated Co-Development tracks
    ├── services.js              # Gameplay Engineering, Co-Dev, Tech Art & QA
    ├── process.js               # Studio metrics + 4-step workflow
    ├── portfolio.js             # Filterable Shogun UE5 demo & ready codebases
    ├── whyUs.js                 # For Studios / For Craft / For Producers pillars
    ├── flagshipProduct.js       # Clean spotlight bridge to GameCode child product
    ├── insights.js              # Expandable studio news & articles
    ├── faq.js                   # Accessible FAQ accordion
    ├── contact.js               # Interactive project brief form
    ├── cta.js                   # Final conversion banner
    ├── footer.js                # Multi-column footer
    └── app.js                   # Orchestrator & scrollspy boot
```

## Editing

- **Change any text, services, portfolio item, insight, FAQ, contact info, or colors:** Edit `config/site.config.js`.
- **Cross-site link:** Points directly to `../Game Code/index.html` (and GameCode links back to `../Infotainment Academy/index.html`).

