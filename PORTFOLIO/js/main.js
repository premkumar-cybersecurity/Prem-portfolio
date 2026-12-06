(() => {
  "use strict";

  // =========================================================================
  // PORTFOLIO EXTERNAL LINKS — Replace empty strings with your real URLs
  // =========================================================================
  const LINKS = {
    resume: "assets/resume.pdf",
    github: "https://github.com/premkumar-cybersecurity",
    linkedin: "https://www.linkedin.com/in/premkumar-cybersecurity",
    email: "mailto:prem.cybersecurity@gmail.com"
  };

  document.querySelectorAll("[data-link]").forEach(anchor => {
    const key = anchor.dataset.link;
    const url = LINKS[key];
    if (url) {
      anchor.href = url;
      if (key === "resume") {
        anchor.setAttribute("download", "Prem_Kumar_Resume.pdf");
      } else if (key !== "email") {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }
    } else {
      anchor.addEventListener("click", e => {
        e.preventDefault();
      });
      anchor.setAttribute("title", `Configure ${key} URL in js/main.js`);
    }
  });

  // =========================================================================
  // SHARED PORTFOLIO STATE (Used by scoped keyboard handlers & Contact sync)
  // =========================================================================
  const state = (window.__PORTFOLIO__ = { activeSection: "hero", links: LINKS });

  const root = document.documentElement;
  const body = document.body;
  const hero = document.getElementById("hero");
  const siteNav = document.getElementById("site-nav");
  const navMenuBtn = siteNav ? siteNav.querySelector(".menu") : null;
  const navLinks = siteNav ? Array.from(siteNav.querySelectorAll(".links a")) : [];
  const heroLinks = hero ? Array.from(hero.querySelectorAll(".hero-nav .links a")) : [];
  const sections = Array.from(document.querySelectorAll("[data-section]"));
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const smoothstep = (edge0, edge1, x) => {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  // =========================================================================
  // PERSISTENT NAVBAR CONTROLS
  // =========================================================================
  function setNavOpen(open) {
    if (!siteNav) return;
    siteNav.classList.toggle("open", open);
    if (navMenuBtn) navMenuBtn.setAttribute("aria-expanded", String(open));
  }

  if (navMenuBtn) {
    navMenuBtn.addEventListener("click", () => {
      setNavOpen(!siteNav.classList.contains("open"));
    });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.addEventListener("click", event => {
    if (siteNav && siteNav.classList.contains("open") && !siteNav.contains(event.target)) {
      setNavOpen(false);
    }
  });

  window.addEventListener("keydown", event => {
    if (event.key === "Escape") setNavOpen(false);
  });

  function setActiveNavLink(sectionId) {
    [...navLinks, ...heroLinks].forEach(link => {
      const active = link.dataset.nav === sectionId;
      link.classList.toggle("on", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  // =========================================================================
  // DOMINANCE-DRIVEN BACKDROP CROSS-FADE & HOME BOTTOM-EDGE FADE
  // =========================================================================
  let ticking = false;

  function updateScrollIntegrity() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // 1. Measure viewport dominance across all 5 sections
    let dominantId = "hero";
    let maxVisible = -1;

    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      if (visible > maxVisible) {
        maxVisible = visible;
        dominantId = sec.dataset.section || sec.id;
      }
    }

    state.activeSection = dominantId;
    body.dataset.activeSection = dominantId;
    setActiveNavLink(dominantId);

    // 2. Cross-fade shared backdrop around 50/50 dominance between Home & About
    let lightAlpha = 1;
    let heroFadeAlpha = 0;

    if (hero) {
      const heroRect = hero.getBoundingClientRect();
      const heroBottomRatio = heroRect.bottom / vh;

      // 0 while Home dominates (>= 62% of viewport), 1 once About dominates (<= 38%)
      lightAlpha = smoothstep(0.62, 0.38, heroBottomRatio);

      // Zero fade at top so Home looks identical to original; feathers via GPU opacity on scroll
      heroFadeAlpha = scrollY <= 2 ? 0 : smoothstep(2, 180, scrollY);
    }

    root.style.setProperty("--light-alpha", lightAlpha.toFixed(4));
    root.style.setProperty("--hero-fade-alpha", heroFadeAlpha.toFixed(4));

    if (themeMeta) {
      themeMeta.setAttribute("content", lightAlpha >= 0.5 ? "#f5f7fb" : "#0b1018");
    }

    // 3. Persistent Navbar handoff from Hero split-nav
    const pinned = scrollY >= 24;
    if (hero) hero.classList.toggle("nav-pinned", pinned);
    if (siteNav) {
      siteNav.classList.toggle("is-visible", pinned);
      const heroIsDark = hero && hero.dataset.heroTheme === "tech";
      siteNav.classList.toggle("is-dark", dominantId === "hero" && heroIsDark && lightAlpha < 0.5);
      if (!pinned) setNavOpen(false);
    }

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollIntegrity);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  window.addEventListener("hashchange", updateScrollIntegrity);
  window.addEventListener("load", () => {
    updateScrollIntegrity();
    window.setTimeout(updateScrollIntegrity, 60);
  });
  window.addEventListener("pageshow", updateScrollIntegrity);
  window.addEventListener("heroThemeChange", requestUpdate);
  updateScrollIntegrity();
  window.requestAnimationFrame(updateScrollIntegrity);

  // =========================================================================
  // FAST GPU-SMOOTH ANCHOR JUMPS (Prevents lag on multi-section jumps like Projects -> Home)
  // =========================================================================
  let jumpRaf = null;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.addEventListener("click", event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const hash = anchor.getAttribute("href");
    if (!hash || hash === "#") return;
    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();
    if (jumpRaf) window.cancelAnimationFrame(jumpRaf);

    const startY = window.scrollY || window.pageYOffset || 0;
    const targetY = Math.max(0, Math.round(target.getBoundingClientRect().top + startY));
    const distance = targetY - startY;

    if (Math.abs(distance) < 4 || reducedMotionQuery.matches) {
      window.scrollTo(0, targetY);
      if (history.replaceState) history.replaceState(null, "", hash);
      updateScrollIntegrity();
      return;
    }

    // Crisp duration even for 4,000px jumps so browser blur layers don't thrash
    const duration = Math.min(440, Math.max(260, Math.abs(distance) * 0.14));
    const startTime = performance.now();
    body.classList.add("is-nav-jumping");

    const step = now => {
      const elapsed = now - startTime;
      const t = clamp(elapsed / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      window.scrollTo(0, startY + distance * eased);

      if (t < 1) {
        jumpRaf = window.requestAnimationFrame(step);
      } else {
        jumpRaf = null;
        body.classList.remove("is-nav-jumping");
        if (history.replaceState) history.replaceState(null, "", hash);
        updateScrollIntegrity();
      }
    };

    jumpRaf = window.requestAnimationFrame(step);
  });

  // =========================================================================
  // GENTLE SECTION REVEAL (About, Skills, Projects)
  // =========================================================================
  const revealTargets = document.querySelectorAll(".section-reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });

    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add("is-revealed"));
  }
})();
