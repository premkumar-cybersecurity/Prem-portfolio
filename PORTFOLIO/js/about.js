(() => {
  "use strict";

  const section = document.querySelector(".about");
  if (!section || section.dataset.ready) return;
  section.dataset.ready = "1";

  const stage = section.querySelector(".stage");
  const tilt = section.querySelector(".tilt");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Crystal box 3D tilt: animates only while moving
  const goal = { x: 0, y: 0 };
  const pos = { x: 0, y: 0 };
  let raf = 0;

  function frame() {
    pos.x += (goal.x - pos.x) * 0.09;
    pos.y += (goal.y - pos.y) * 0.09;
    const done = Math.abs(goal.x - pos.x) + Math.abs(goal.y - pos.y) < 0.002;

    tilt.style.setProperty("--rx", (-pos.y * 7).toFixed(2) + "deg");
    tilt.style.setProperty("--ry", (pos.x * 9).toFixed(2) + "deg");
    tilt.style.setProperty("--spin", (20 + pos.x * 70).toFixed(1) + "deg");
    tilt.style.setProperty("--gx", (50 + pos.x * 45).toFixed(1) + "%");
    tilt.style.setProperty("--gy", (30 + pos.y * 40).toFixed(1) + "%");
    stage.style.setProperty("--px", (pos.x * -7).toFixed(1) + "px");

    raf = done ? 0 : window.requestAnimationFrame(frame);
  }

  function move(x, y) {
    goal.x = x;
    goal.y = y;
    if (!raf && !calm.matches) raf = window.requestAnimationFrame(frame);
  }

  const clamp = v => Math.max(-1, Math.min(1, v));

  section.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = stage.getBoundingClientRect();
    if (!r.width || !r.height) return;
    move(
      clamp((e.clientX - r.left - r.width / 2) / (r.width / 2)),
      clamp((e.clientY - r.top - r.height / 2) / (r.height / 2))
    );
  });

  section.addEventListener("pointerleave", () => move(0, 0));

  // Interest badges: radial flood fill from cursor/touch origin
  const badges = Array.from(section.querySelectorAll(".badges li"));
  let activeTouchTimer = 0;

  const clearLitBadges = except => {
    badges.forEach(item => {
      if (item !== except) item.classList.remove("lit");
    });
  };

  badges.forEach(badge => {
    const origin = e => {
      const r = badge.getBoundingClientRect();
      badge.style.setProperty("--mx", e.clientX - r.left + "px");
      badge.style.setProperty("--my", e.clientY - r.top + "px");
    };
    const on = e => {
      window.clearTimeout(activeTouchTimer);
      clearLitBadges(badge);
      origin(e);
      badge.classList.add("lit");
    };

    badge.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse") on(e);
    });

    badge.addEventListener("pointerleave", e => {
      if (e.pointerType !== "mouse") return;
      origin(e);
      badge.classList.remove("lit");
    });

    badge.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse") return;
      on(e);
      activeTouchTimer = window.setTimeout(() => badge.classList.remove("lit"), 1400);
    });
  });

  document.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse") return;
    if (!e.target.closest(".about .badges li")) {
      window.clearTimeout(activeTouchTimer);
      clearLitBadges();
    }
  });
})();
