(() => {
  "use strict";

  const hero = document.getElementById("hero");
  if (!hero) return;

  const hint = document.getElementById("hint");
  const knob = hero.querySelector(".knob");
  const light = hero.querySelector(".light");
  const tech = hero.querySelector(".tech");
  const paths = hero.querySelectorAll(".curve path");
  const small = window.matchMedia("(max-width: 860px)");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  let target = small.matches ? 100 : 100;
  let cur = 100;
  let drag = false;
  let touched = false;
  let raf = 0;
  let my = 0.62;
  let ty = 0.62;
  let vel = 0;
  let visible = true;
  let heroW = hero.clientWidth;
  let heroH = hero.clientHeight;
  let lastClipPos = null;

  function syncHeroSize() {
    heroW = hero.clientWidth;
    heroH = hero.clientHeight;
  }

  // Draws the curved boundary: a soft bulge following the cursor plus a subtle wave
  function shape(t) {
    const W = heroW;
    const H = heroH;
    if (!W || !H) return;

    if (small.matches) {
      if (lastClipPos !== cur) {
        tech.style.clipPath = `inset(0 0 0 ${cur}%)`;
        lastClipPos = cur;
      }
      return;
    }

    const base = (cur / 100) * W;
    const fade = Math.min(1, Math.min(cur, 100 - cur) / 10);
    const bulge = (54 + Math.max(-70, Math.min(70, vel * 22))) * fade;
    const wave = calm.matches ? 0 : 13 * fade;

    const x = y =>
      base -
      bulge * Math.exp(-(((y / H - my) / 0.17) ** 2)) +
      Math.sin((y / H) * 5.4 + t / 1100) * wave +
      Math.sin((y / H) * 9.5 - t / 1500) * wave * 0.4;

    let d = "";
    for (let i = 0; i <= 60; i++) {
      const y = (H * i) / 60;
      d += (i ? "L" : "M") + x(y).toFixed(1) + " " + y.toFixed(1);
    }

    tech.style.clipPath = `path("${d}L${W + 90} ${H}L${W + 90} 0Z")`;
    lastClipPos = null;

    paths.forEach(p => {
      p.setAttribute("d", d);
      p.style.opacity = fade ? "" : "0";
    });

    hero.style.setProperty("--kx", Math.max(36, Math.min(W - 36, x(my * H))) + "px");
    hero.style.setProperty("--ky", my * H + "px");
  }

  function paint() {
    knob.setAttribute("aria-valuenow", String(Math.round(cur)));

    // Keyboard and screen readers only reach the side that is mostly visible
    const showLight = target >= 50;
    hero.dataset.heroTheme = showLight ? "light" : "tech";
    window.dispatchEvent(new CustomEvent("heroThemeChange"));

    [[light, showLight], [tech, !showLight]].forEach(([layer, on]) => {
      layer.setAttribute("aria-hidden", String(!on));
      layer.querySelectorAll("a, button").forEach(el => {
        el.tabIndex = on ? 0 : -1;
      });
    });

    hero.querySelectorAll(".toggle button").forEach(btn => {
      btn.setAttribute("aria-pressed", String((+btn.dataset.pos === 100) === showLight));
    });
  }

  function step(t) {
    const quick = calm.matches || small.matches;
    const prev = cur;
    cur += (target - cur) * (quick ? 1 : drag ? 0.2 : 0.075);
    if (Math.abs(target - cur) < 0.05) cur = target;
    vel += (cur - prev - vel) * 0.15;
    my += (ty - my) * (quick ? 1 : 0.08);

    shape(t);

    if (Math.round(cur) !== +knob.getAttribute("aria-valuenow")) {
      knob.setAttribute("aria-valuenow", String(Math.round(cur)));
    }

    raf = visible && !quick ? window.requestAnimationFrame(step) : 0;
  }

  function wake() {
    if (!raf) raf = window.requestAnimationFrame(step);
  }

  function go(v) {
    target = Math.min(100, Math.max(0, v));
    paint();
    wake();
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    }).observe(hero);
  }

  window.addEventListener("resize", () => {
    syncHeroSize();
    wake();
  });

  function markUsed() {
    touched = true;
    if (hint) hint.style.opacity = "0";
  }

  const fromY = e => {
    const r = hero.getBoundingClientRect();
    ty = Math.min(0.84, Math.max(0.28, (e.clientY - r.top) / r.height));
  };

  const fromPointer = e => {
    const r = hero.getBoundingClientRect();
    fromY(e);
    go(((e.clientX - r.left) / r.width) * 100);
  };

  hero.addEventListener("pointerdown", e => {
    if (small.matches || e.button !== 0 || e.target.closest("a, button, nav")) return;
    drag = true;
    markUsed();
    hero.setPointerCapture(e.pointerId);
    fromPointer(e);
  });

  hero.addEventListener("pointermove", e => {
    if (drag) fromPointer(e);
    else if (e.pointerType === "mouse") fromY(e);
  });

  ["pointerup", "pointercancel", "lostpointercapture"].forEach(evt => {
    hero.addEventListener(evt, () => {
      drag = false;
    });
  });

  knob.addEventListener("keydown", e => {
    const map = { ArrowLeft: target - 5, ArrowRight: target + 5, Home: 0, End: 100 };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    e.stopPropagation();
    markUsed();
    go(next);
  });

  hero.querySelectorAll(".toggle button").forEach(btn => {
    btn.addEventListener("click", () => {
      markUsed();
      go(+btn.dataset.pos);
    });
  });

  // Hero mobile menu toggle
  function toggleMenu(open) {
    hero.classList.toggle("open", open);
    hero.querySelectorAll(".menu").forEach(btn => {
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  hero.querySelectorAll(".menu").forEach(btn => {
    btn.addEventListener("click", () => toggleMenu(!hero.classList.contains("open")));
  });

  hero.querySelectorAll(".hero-nav .links a").forEach(link => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  window.addEventListener("keydown", e => {
    if (e.key === "Escape") toggleMenu(false);
  });

  function applyLayout() {
    toggleMenu(false);
    go(small.matches ? 100 : 55);
  }

  small.addEventListener("change", () => {
    syncHeroSize();
    applyLayout();
  });
  paint();
  if (small.matches) {
    shape(0);
  } else {
    wake();
    window.setTimeout(() => {
      if (!touched && !small.matches) applyLayout();
    }, 700);
  }
})();
