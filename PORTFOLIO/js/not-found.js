(() => {
  "use strict";

  const lens = document.getElementById("nf-lens");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!lens || !finePointer.matches || reducedMotion.matches) {
    return;
  }

  let rafId = 0;
  let lastEvent = null;

  document.addEventListener("pointermove", event => {
    lastEvent = event;
    lens.classList.add("is-tilting");
    if (rafId) return;

    rafId = window.requestAnimationFrame(() => {
      rafId = 0;
      if (!lastEvent) return;
      const rect = lens.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (lastEvent.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (lastEvent.clientY - rect.top) / rect.height));
      const vx = Math.max(-1, Math.min(1, (lastEvent.clientX - window.innerWidth / 2) / (window.innerWidth / 2)));
      const vy = Math.max(-1, Math.min(1, (lastEvent.clientY - window.innerHeight / 2) / (window.innerHeight / 2)));

      lens.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      lens.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      lens.style.setProperty("--ry", `${(vx * 5).toFixed(2)}deg`);
      lens.style.setProperty("--rx", `${(-vy * 4).toFixed(2)}deg`);
    });
  });

  document.addEventListener("pointerleave", () => {
    lens.classList.remove("is-tilting");
    lens.style.setProperty("--mx", "50%");
    lens.style.setProperty("--my", "50%");
    lens.style.setProperty("--rx", "0deg");
    lens.style.setProperty("--ry", "0deg");
  });
})();
