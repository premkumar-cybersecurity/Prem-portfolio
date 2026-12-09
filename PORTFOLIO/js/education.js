(() => {
  "use strict";

  const section = document.querySelector(".education-section");
  const entries = Array.from(document.querySelectorAll(".education-entry"));
  const progress = document.querySelector(".timeline-progress");
  if (!section || !entries.length) return;

  // Campus image graceful fallback without inline HTML handlers
  const campusImg = section.querySelector(".campus-image");
  if (campusImg) {
    const markUnavailable = () => {
      if (campusImg.parentElement) campusImg.parentElement.classList.add("image-unavailable");
    };
    campusImg.addEventListener("error", markUnavailable);
    if (campusImg.complete && campusImg.naturalWidth === 0) markUnavailable();
  }

  // Reveal cards as they enter the viewport
  const reveals = section.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((items, observer) => {
      items.forEach(item => {
        if (item.isIntersecting) {
          item.target.classList.add("is-visible");
          observer.unobserve(item.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -3% 0px" });

    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("is-visible"));
  }

  // Select the card whose centre is closest to a fixed reading line for stable 1 -> 2 -> 3 progression
  let activeIndex = -1;
  let ticking = false;

  function setActive(index) {
    index = Math.max(0, Math.min(entries.length - 1, index));
    if (index === activeIndex) return;
    activeIndex = index;

    entries.forEach((entry, i) => {
      const active = i === activeIndex;
      entry.classList.toggle("is-active", active);
      entry.classList.toggle("current", active);
      const node = entry.querySelector(".timeline-node");
      if (node) {
        if (active) node.setAttribute("aria-current", "step");
        else node.removeAttribute("aria-current");
      }
    });
  }

  function update() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    const focusY = Math.min(vh * 0.48, vh - 100);
    let closest = 0;
    let smallestDistance = Infinity;

    // Batch all DOM geometry reads before any writes to avoid forced reflows
    const entryCards = entries.map(entry => entry.querySelector(".education-card") || entry);
    const cardRects = entryCards.map(card => card.getBoundingClientRect());
    const entryRects = progress ? [entries[0].getBoundingClientRect(), entries[entries.length - 1].getBoundingClientRect()] : null;
    const sectionRect = section.getBoundingClientRect();

    cardRects.forEach((rect, index) => {
      const centre = rect.top + rect.height / 2;
      const distance = Math.abs(centre - focusY);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closest = index;
      }
    });

    // Activate final stop once bottom of section passes viewport while scrolling downwards
    const sectionEndReached = sectionRect.bottom <= vh + 4 && sectionRect.top < 0;
    if (sectionEndReached) closest = entries.length - 1;

    setActive(closest);

    if (progress) {
      let ratio = 1;
      if (!sectionEndReached && entryRects) {
        const first = entryRects[0];
        const last = entryRects[1];
        const start = first.top + first.height / 2;
        const end = last.top + last.height / 2;
        const span = Math.max(1, start - end);
        const moved = Math.min(span, Math.max(0, start - focusY));
        ratio = moved / span;
      }
      progress.style.transform = `scaleY(${ratio.toFixed(4)})`;
    }

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  setActive(0);
  update();
})();
