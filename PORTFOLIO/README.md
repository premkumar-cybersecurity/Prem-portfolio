# Prem Kumar — Unified Portfolio

A modular, well-ordered portfolio combining **Home**, **About**, **Education**, **Skills**, and **Projects** with continuous shared-backdrop scroll integrity (zero hard slide/PPT seams) and a persistent floating navbar across every section.

## Project Structure

```text
PremKumar-Portfolio/
├── index.html                  # Unified semantic HTML5 document
├── README.md                   # Documentation & setup guide
├── css/
│   ├── base.css                # Reset, shared fixed backdrop, persistent navbar & reveals
│   ├── hero.css                # Home / Hero split-curtain Light & Cloud layers
│   ├── about.css               # About section, flood-fill badges & 3D crystal prism
│   ├── education.css           # Education section, campus visual & scroll timeline
│   ├── skills.css              # Interactive 6-category technical skills showcase
│   └── projects.css            # Interactive 4-project showcase with parallax frame
├── js/
│   ├── main.js                 # Link config, persistent navbar, dominance backdrop & reveals
│   ├── hero.js                 # Curved split-curtain drag physics & mobile Light/Cloud toggle
│   ├── about.js                # 3D crystal prism tilt & pointer-origin badge fill
│   ├── education.js            # Scroll-linked timeline rail & campus image fallback
│   ├── skills.js               # Skills category switcher, CDN/local fallbacks & scoped keys
│   └── projects.js             # Project carousel, image transition & scoped keys
└── assets/
    ├── icons/tools/            # Hero marquee SVGs & offline fallbacks
    └── images/
        ├── hero/               # portrait-light.webp, tech-bg.jpg
        ├── about/              # portrait.png
        ├── education/          # nfsu-official-logo.webp, tamil-nadu-emblem.webp
        ├── skills/             # aws-logo-user.webp, wireshark-user.webp
        └── projects/           # pnr-monitor.webp, habitly-showcase.png, password-manager-showcase.png, cloud-security-lab.png
```

## Configuration

1. Open `js/main.js` and fill in your real links inside the `LINKS` object (`resume`, `github`, `linkedin`, `email`).
2. If hosting a local resume PDF, place `resume.pdf` in the root folder next to `index.html`.
3. Preview locally using VS Code Live Server (`index.html`) or any static HTTP server.
