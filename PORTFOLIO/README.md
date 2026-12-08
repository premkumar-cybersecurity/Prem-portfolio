# Prem Kumar — Cloud & Cyber Security Portfolio

Live Portfolio: **https://premkumar-cybersecurity.vercel.app/**

A modular, responsive portfolio combining **Home**, **About**, **Education**, **Skills**, **Projects**, and **Contact** with continuous shared-backdrop transitions, a persistent floating navbar, interactive 3D hardware-inspired cards, and dedicated `upcoming.html` and `404.html` pages.

## Project Structure

```text
PremKumar-Portfolio/
├── index.html                  # Primary single-page portfolio & SEO / Open Graph / Schema.org metadata
├── favicon.ico                 # Multi-size 48x48 / 32x32 / 16x16 root Platinum Noir PR favicon
├── upcoming.html               # Upcoming project roadmap stage (Cloud Security Lab & Password Manager)
├── 404.html                    # Custom optical-lens 404 fallback page
├── robots.txt                  # Search crawler rules & sitemap reference
├── sitemap.xml                 # XML sitemap for https://premkumar-cybersecurity.vercel.app/
├── vercel.json                 # Production HTTP security headers for Vercel deployment
├── README.md                   # Documentation & deployment guide
├── css/
│   ├── base.css                # Reset, shared fixed backdrop, persistent navbar & scroll reveals
│   ├── hero.css                # Home / Hero split-curtain Light & Cloud layers
│   ├── about.css               # About section, flood-fill badges & 3D crystal prism
│   ├── education.css           # Education section, campus visual & scroll-linked timeline
│   ├── skills.css              # Interactive 6-category technical skillset showcase
│   ├── projects.css            # Optical split-slide project carousel & lightbox
│   ├── contact.css             # 3D flip access pass & Web3Forms direct dispatch form
│   ├── upcoming.css            # Styles for upcoming.html roadmap & milestone viewer
│   └── not-found.css           # Styles for 404.html optical lens page
├── js/
│   ├── main.js                 # Link config, persistent navbar, dominance backdrop & scroll reveals
│   ├── hero.js                 # Curved split-curtain drag physics & mobile Light/Cloud toggle
│   ├── about.js                # 3D crystal prism tilt & pointer-origin badge fill
│   ├── education.js            # Scroll-linked timeline rail & campus image fallback
│   ├── skills.js               # Skills category switcher, CDN/local fallbacks & scoped keys
│   ├── projects.js             # Project carousel, two-finger swipe, lightbox & upcoming routing
│   ├── contact.js              # 3D card tilt, flip pass controls, copy email & Web3Forms AJAX
│   ├── upcoming.js             # Dynamic project switcher & roadmap milestones for upcoming.html
│   └── not-found.js            # Interactive optical lens tilt for 404.html
└── assets/
    ├── resume.pdf              # Downloadable resume PDF linked via js/main.js
    ├── portfolio-preview-v3.png   # 1200x630 Open Graph / Twitter social sharing banner
    ├── favicon-pr.png          # 192x192 Platinum Noir PR Googlebot-Favicon icon
    ├── favicon-48x48.png       # 48x48 Google Search multiple-of-48 icon
    ├── favicon-32x32.png       # 32x32 crisp tab icon
    ├── favicon-16x16.png       # 16x16 crisp tab icon
    ├── favicon.png             # 192x192 legacy fallback icon
    ├── apple-touch-icon.png    # 180x180 iOS / home-screen icon
    ├── icons/
    │   ├── tools/              # Hero marquee SVGs & offline fallbacks
    │   └── skills/             # Bundled local SVGs for instant Skills grid loading
    └── images/
        ├── hero/               # portrait-light.webp, tech-bg.jpg
        ├── about/              # portrait.webp
        ├── education/          # nfsu-campus.webp, nfsu-official-logo.webp, tamil-nadu-emblem.webp
        ├── skills/             # aws-logo-user.webp, wireshark-user.webp
        ├── projects/           # pnr-monitor.webp, habitly-showcase.webp, password-manager-showcase.webp, cloud-security-lab.webp
        └── contact/            # cloud-shield-crest.webp
```

## Configuration & Deployment Notes

1. **External Links & Resume**: Update social/email/resume URLs inside `LINKS` in [js/main.js](js/main.js). Your downloadable PDF lives at [assets/resume.pdf](assets/resume.pdf).
2. **Contact Form (Web3Forms)**: [js/contact.js](js/contact.js) submits directly via AJAX JSON to `api.web3forms.com/submit` using your configured `accessKey`. Restrict your key to `https://premkumar-cybersecurity.vercel.app/` in the Web3Forms dashboard.
3. **Static Hosting (Vercel)**: `index.html`, `upcoming.html`, `404.html`, `robots.txt`, and `sitemap.xml` are static-ready with zero build steps required.
