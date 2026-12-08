(function () {
  "use strict";

  const TOOL_ICONS = {
    "Node.js": `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5 20.5 7.4v9.2L12 21.5l-8.5-4.9V7.4L12 2.5Z" fill="#5FA04E" fill-opacity="0.2" stroke="#68C154" stroke-width="1.8"/><path d="M9.5 14.5c0 1.1.9 1.8 2.4 1.8 1.6 0 2.6-.7 2.6-1.8 0-1-.7-1.4-2.5-1.7-1.6-.3-2.2-.7-2.2-1.5 0-1 .9-1.6 2.2-1.6 1.3 0 2.1.6 2.2 1.5" stroke="#8CE578" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    "Supabase": `<svg viewBox="0 0 24 24" fill="none"><path d="M13.5 3 5.5 13.5h6.3l-1.3 7.5 8-10.5h-6.3L13.5 3Z" fill="#3ECF8E"/></svg>`,
    "Node Cron": `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="#70D1F3" stroke-width="1.8"/><path d="M12 7.5V12l3.2 2.2" stroke="#70D1F3" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    "Email Alerts": `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke="#FFB36B" stroke-width="1.8"/><path d="m4.5 7 7.5 5.5L19.5 7" stroke="#FFB36B" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    "HTML": `<svg viewBox="0 0 24 24" fill="none"><path d="m4.5 3.5 1.4 15.2L12 20.5l6.1-1.8 1.4-15.2H4.5Z" fill="#E34F26" fill-opacity="0.22" stroke="#F06529" stroke-width="1.7"/><path d="M8.5 8h7l-.4 3.5H9.2l.3 3 2.5.8 2.5-.8.2-1.8" stroke="#FF8A65" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    "CSS": `<svg viewBox="0 0 24 24" fill="none"><path d="m4.5 3.5 1.4 15.2L12 20.5l6.1-1.8 1.4-15.2H4.5Z" fill="#264DE4" fill-opacity="0.25" stroke="#4DA3FF" stroke-width="1.7"/><path d="M8.3 8.2h7.4l-.4 3.3H9.5l5.4.1-.4 3.4-2.5.8-2.5-.8-.2-1.4" stroke="#8AC6FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    "JavaScript": `<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="#F7DF1E"/><path d="M10.5 10.5v5.1c0 1.2-.6 1.8-1.7 1.8-.8 0-1.3-.3-1.7-.9M17.2 11.4c-.4-.6-1-.9-1.8-.9-1.1 0-1.8.6-1.8 1.4 0 .9.7 1.3 1.9 1.7 1.2.4 1.9.9 1.9 2s-.9 1.8-2.3 1.8c-1.1 0-2-.4-2.5-1.2" stroke="#111827" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    "Python": `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5c-3.5 0-3.3 1.5-3.3 1.5v1.8h3.4v.8H7.2S4.5 7.3 4.5 11.1c0 3.7 2.4 3.6 2.4 3.6h1.4v-1.9s-.1-2.4 2.4-2.4h3.9s2.2 0 2.2-2.1V5.6S17.1 3.5 12 3.5Z" fill="#4B8BBE"/><path d="M12 20.5c3.5 0 3.3-1.5 3.3-1.5v-1.8h-3.4v-.8h4.9s2.7.3 2.7-3.5c0-3.7-2.4-3.6-2.4-3.6h-1.4v1.9s.1 2.4-2.4 2.4H9.4s-2.2 0-2.2 2.1v2.7s-.3 2.1 4.8 2.1Z" fill="#FFD43B"/></svg>`,
    "AES Encryption": `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#35D49A" fill-opacity="0.18" stroke="#35D49A" stroke-width="1.8"/><path d="M8.5 10.5V7.8a3.5 3.5 0 1 1 7 0v2.7" stroke="#35D49A" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.4" fill="#35D49A"/></svg>`,
    "SQLite": `<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#4DA3FF" fill-opacity="0.22" stroke="#6BB6FF" stroke-width="1.7"/><path d="M5 6.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5M5 11.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" stroke="#6BB6FF" stroke-width="1.7"/></svg>`,
    "AWS": `<svg viewBox="0 0 24 24" fill="none"><path d="M7.2 13.8c-1.8 0-3.2-1.2-3.2-2.9 0-1.5 1.1-2.7 2.6-2.9.6-2.1 2.5-3.5 4.8-3.5 2.7 0 4.9 2 5.1 4.6 1.5.3 2.5 1.5 2.5 3 0 1.6-1.3 2.9-3 2.9" stroke="#FF9900" stroke-width="1.7" stroke-linecap="round"/><path d="M5.5 17.2c4 2.4 9 2.4 13 .2" stroke="#FF9900" stroke-width="1.8" stroke-linecap="round"/><path d="m16.7 16.4 2.2.7-.6 2.1" stroke="#FF9900" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    "IAM": `<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="12" r="3.5" stroke="#70D1F3" stroke-width="1.8"/><path d="M12.5 12H20M17 12v3M19.5 12v2.2" stroke="#70D1F3" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    "Cloud Security": `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5 19 6.5v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9v-5l7-3Z" fill="#7A5CFF" fill-opacity="0.22" stroke="#9B85FF" stroke-width="1.8"/><path d="m9.5 12.2 1.8 1.8 3.4-3.6" stroke="#C5B9FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    "Monitoring": `<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 13h4l2.2-5 3.6 8.5 2.5-5.5 1.7 2h3" stroke="#35D49A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  // Replace liveUrl and githubUrl with your project links anytime
  const PROJECTS = [
    {
      id: "pnr-monitor",
      indexLabel: "01",
      title: "PNR Monitor",
      category: "AUTOMATION & FULL-STACK",
      status: "COMPLETED",
      statusTone: "done",
      description:
        "Automated railway PNR intelligence that polls saved bookings on a cron schedule and dispatches instant email alerts on status changes.",
      tech: ["Node.js", "Supabase", "Node Cron", "Email Alerts"],
      image: "assets/images/projects/pnr-monitor.webp",
      imageAlt: "PNR Monitor futuristic glass railway ticket interface",
      liveUrl: "https://pnr-monitor.vercel.app/",
      githubUrl: "https://github.com/premkumar-cybersecurity/PNR-Monitor"
    },
    {
      id: "habitly",
      indexLabel: "02",
      title: "Habitly",
      category: "PRODUCTIVITY & WEB APPLICATION",
      status: "COMPLETED",
      statusTone: "done",
      description:
        "Minimalist routine and fitness companion engineered for daily streak mastery, structured goals, and real-time cloud synchronization.",
      tech: ["HTML", "CSS", "JavaScript", "Supabase"],
      image: "assets/images/projects/habitly-showcase.webp",
      imageAlt: "Habitly tablet and mobile habit tracking dashboard showcase",
      liveUrl: "https://habitlybyprem.netlify.app",
      githubUrl: "https://github.com/prem-cybersecurity/Habitly"
    },
    {
      id: "password-manager",
      indexLabel: "03",
      title: "Password Manager",
      category: "APPLICATION SECURITY",
      status: "IN DEVELOPMENT",
      statusTone: "dev",
      description:
        "Zero-clutter local credential vault engineered in Python, pairing 256-bit AES encryption with an isolated SQLite datastore.",
      tech: ["Python", "AES Encryption", "SQLite"],
      image: "assets/images/projects/password-manager-showcase.webp",
      imageAlt: "Password Manager encrypted credential vault interface",
      liveUrl: "upcoming.html?project=password-manager",
      githubUrl: "upcoming.html?project=password-manager",
      liveLabel: "View Roadmap",
      codeLabel: "Build Status"
    },
    {
      id: "cloud-security-lab",
      indexLabel: "04",
      title: "Cloud Security Lab",
      category: "CLOUD SECURITY",
      status: "UPCOMING",
      statusTone: "upcoming",
      description:
        "Dedicated cloud defense sandbox I am preparing next — expanding from Linux, Git, networking, and Python foundations into cloud security.",
      tech: ["AWS", "IAM", "Cloud Security", "Monitoring"],
      image: "assets/images/projects/cloud-security-lab.webp",
      imageAlt: "Cloud Security Lab posture monitoring dashboard and AWS shield",
      liveUrl: "upcoming.html?project=cloud-security-lab",
      githubUrl: "upcoming.html?project=cloud-security-lab",
      liveLabel: "View Roadmap",
      codeLabel: "Learning Log"
    }
  ];

  const section = document.getElementById("projects");
  const viewport = document.getElementById("projects-viewport");
  const track = document.getElementById("projects-track");
  const prevBtn = document.getElementById("projects-prev");
  const nextBtn = document.getElementById("projects-next");
  const railFill = document.getElementById("projects-rail-fill");
  const railTabs = document.getElementById("projects-rail-tabs");
  const liveRegion = document.getElementById("projects-live");
  const toastEl = document.getElementById("projects-toast");

  const lightbox = document.getElementById("project-lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxClose = document.getElementById("lightbox-close");

  if (!section || !track || !railTabs) {
    return;
  }

  const total = PROJECTS.length;
  let activeIndex = 0;
  let lastFocusedElement = null;
  let toastTimer = null;

  const slideElements = [];
  const tabElements = [];

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    if (!toastEl) {
      return;
    }
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  function renderMarkup() {
    const slidesHtml = PROJECTS.map((project, idx) => {
      const chipsHtml = project.tech
        .map((item) => {
          const icon = TOOL_ICONS[item] || "";
          return `
            <span class="tech-chip">
              ${icon ? `<span class="tech-chip-logo" aria-hidden="true">${icon}</span>` : ""}
              <span>${escapeHtml(item)}</span>
            </span>
          `;
        })
        .join("");

      return `
        <article
          class="project-slide"
          data-index="${idx}"
          data-pos="${idx === 0 ? 0 : idx === 1 ? 1 : idx === total - 1 ? -1 : 2}"
          aria-hidden="${idx === 0 ? "false" : "true"}"
          ${idx === 0 ? "" : "inert"}
        >
          <div class="slide-surface">
            <div class="slide-media" data-inspect="${idx}">
              <img src="${escapeHtml(project.image)}" width="1400" height="788" alt="${escapeHtml(project.imageAlt)}" loading="${idx <= 1 ? "eager" : "lazy"}" decoding="async">
              <span class="media-expand-hint" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <polyline points="9 21 3 21 3 15"></polyline>
                  <line x1="21" y1="3" x2="14" y2="10"></line>
                  <line x1="3" y1="21" x2="10" y2="14"></line>
                </svg>
                Inspect View
              </span>
            </div>

            <div class="slide-panel">
              <div class="panel-top">
                <span class="status-pill" data-tone="${escapeHtml(project.statusTone)}">
                  <span class="status-dot" aria-hidden="true"></span>
                  <span>${escapeHtml(project.status)}</span>
                </span>
                <span class="slide-watermark" aria-hidden="true">${escapeHtml(project.indexLabel)}</span>
              </div>

              <div class="panel-body">
                <p class="slide-category">${escapeHtml(project.category)}</p>
                <h3 class="slide-title">${escapeHtml(project.title)}</h3>
                <p class="slide-description">${escapeHtml(project.description)}</p>
              </div>

              <div class="slide-tech" aria-label="Technologies used">
                ${chipsHtml}
              </div>

              <div class="slide-actions">
                <a
                  class="project-btn project-btn-live"
                  href="${escapeHtml(project.liveUrl)}"
                  data-link-type="live"
                  data-project-title="${escapeHtml(project.title)}"
                  ${project.liveUrl.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}
                >
                  <span>${escapeHtml(project.liveLabel || "View Live")}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7M7 7h10v10"></path>
                  </svg>
                </a>

                <a
                  class="project-btn project-btn-code"
                  href="${escapeHtml(project.githubUrl)}"
                  data-link-type="code"
                  data-project-title="${escapeHtml(project.title)}"
                  ${project.githubUrl.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"></path>
                  </svg>
                  <span>${escapeHtml(project.codeLabel || "Source Code")}</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    const tabsHtml = PROJECTS.map((project, idx) => {
      const selected = idx === 0;
      return `
        <button
          class="rail-tab"
          type="button"
          role="tab"
          data-index="${idx}"
          aria-selected="${selected ? "true" : "false"}"
        >
          <span class="rail-tab-index">${escapeHtml(project.indexLabel)}</span>
          <span>${escapeHtml(project.title)}</span>
        </button>
      `;
    }).join("");

    track.innerHTML = slidesHtml;
    railTabs.innerHTML = tabsHtml;

    track.querySelectorAll(".project-slide").forEach((el) => slideElements.push(el));
    railTabs.querySelectorAll(".rail-tab").forEach((el) => tabElements.push(el));
  }

  function computeTargetPositions(targetIndex, dir) {
    const positions = new Array(total).fill(0);
    const leftIdx = (targetIndex - 1 + total) % total;
    const rightIdx = (targetIndex + 1) % total;
    const farIdx = (targetIndex + 2) % total;

    positions[targetIndex] = 0;
    positions[leftIdx] = -1;
    positions[rightIdx] = 1;

    if (total > 3) {
      positions[farIdx] = dir >= 0 ? -2 : 2;
    }

    return positions;
  }

  function resetSlideInteractiveVars(slide) {
    slide.style.setProperty("--mx", "50%");
    slide.style.setProperty("--my", "50%");
    slide.style.setProperty("--tilt-x", "0deg");
    slide.style.setProperty("--tilt-y", "0deg");
    slide.style.setProperty("--drag-x", "0px");
  }

  function updateRail(index) {
    if (railFill) {
      railFill.style.width = `${100 / total}%`;
      railFill.style.transform = `translateX(${index * 100}%)`;
    }

    tabElements.forEach((tab, idx) => {
      tab.setAttribute("aria-selected", idx === index ? "true" : "false");
    });

    if (liveRegion) {
      const current = PROJECTS[index];
      liveRegion.textContent = `Showing project ${current.indexLabel} of 0${total}: ${current.title}, ${current.status}.`;
    }
  }

  function goToSlide(nextIndex, forcedDir) {
    const normalized = ((nextIndex % total) + total) % total;
    if (normalized === activeIndex) {
      return;
    }

    let dir = forcedDir;
    if (!dir) {
      const forward = (normalized - activeIndex + total) % total;
      const backward = (activeIndex - normalized + total) % total;
      dir = forward <= backward ? 1 : -1;
    }

    const targets = computeTargetPositions(normalized, dir);
    const snapResets = [];

    slideElements.forEach((slide, idx) => {
      const prevPos = Number(slide.dataset.pos);
      const nextPos = targets[idx];

      resetSlideInteractiveVars(slide);

      if (dir > 0 && prevPos === -2 && nextPos === 1) {
        snapResets.push({ slide, startPos: 2 });
      } else if (dir < 0 && prevPos === 2 && nextPos === -1) {
        snapResets.push({ slide, startPos: -2 });
      } else if (Math.abs(nextPos - prevPos) > 2) {
        snapResets.push({ slide, startPos: nextPos > 0 ? 2 : -2 });
      }
    });

    if (snapResets.length > 0) {
      snapResets.forEach(({ slide, startPos }) => {
        slide.classList.add("is-snap");
        slide.dataset.pos = String(startPos);
      });
      void track.offsetWidth;
      snapResets.forEach(({ slide }) => {
        slide.classList.remove("is-snap");
      });
    }

    slideElements.forEach((slide, idx) => {
      const targetPos = targets[idx];
      slide.dataset.pos = String(targetPos);
      slide.setAttribute("aria-hidden", targetPos === 0 ? "false" : "true");
      slide.toggleAttribute("inert", targetPos !== 0);
    });

    activeIndex = normalized;
    updateRail(activeIndex);
  }

  function openLightbox(index) {
    if (!lightbox || !lightboxImage || !lightboxTitle || !lightboxCategory) {
      return;
    }
    const project = PROJECTS[index];
    lastFocusedElement = document.activeElement;
    lightboxImage.src = project.image;
    lightboxImage.alt = project.imageAlt;
    lightboxTitle.textContent = project.title;
    lightboxCategory.textContent = project.category;
    lightbox.hidden = false;
    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) {
      return;
    }
    lightbox.hidden = true;
    lightboxImage.src = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function bindEvents() {
    if (prevBtn) {
      prevBtn.addEventListener("click", () => goToSlide(activeIndex - 1, -1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => goToSlide(activeIndex + 1, 1));
    }

    railTabs.addEventListener("click", (event) => {
      const btn = event.target.closest(".rail-tab");
      if (!btn) {
        return;
      }
      goToSlide(Number(btn.dataset.index));
    });

    track.addEventListener("click", (event) => {
      const actionLink = event.target.closest(".project-btn");
      if (actionLink) {
        const href = actionLink.getAttribute("href");
        if (!href || href === "#") {
          event.preventDefault();
          const label = actionLink.dataset.linkType === "live" ? "Live link" : "GitHub repo link";
          showToast(`${actionLink.dataset.projectTitle}: Add your ${label} in js/projects.js`);
        }
        return;
      }

      const slide = event.target.closest(".project-slide");
      if (!slide) {
        return;
      }
      const pos = Number(slide.dataset.pos);
      const idx = Number(slide.dataset.index);

      if (pos === -1) {
        goToSlide(idx, -1);
        return;
      }
      if (pos === 1) {
        goToSlide(idx, 1);
        return;
      }
      if (pos === 0 && event.target.closest(".slide-media")) {
        openLightbox(idx);
      }
    });

    if (viewport) {
      let dragStartX = 0;
      let dragStartY = 0;
      let dragMoved = false;
      let isDragging = false;
      let glowRaf = null;
      let pendingGlowEvent = null;

      viewport.addEventListener("pointerdown", (event) => {
        if ((event.button !== 0 && event.pointerType === "mouse") || event.target.closest(".project-btn")) {
          return;
        }
        isDragging = true;
        dragMoved = false;
        dragStartX = event.clientX;
        dragStartY = event.clientY;
        viewport.classList.add("is-dragging");
      });

      viewport.addEventListener("pointermove", (event) => {
        if (isDragging) {
          const dx = event.clientX - dragStartX;
          const dy = event.clientY - dragStartY;
          if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
            dragMoved = true;
            const activeSlide = slideElements[activeIndex];
            if (activeSlide) {
              activeSlide.classList.add("is-interactive-drag");
              const clamped = Math.max(-140, Math.min(140, dx * 0.45));
              activeSlide.style.setProperty("--drag-x", `${clamped}px`);
            }
          }
          return;
        }

        pendingGlowEvent = event;
        if (!glowRaf) {
          glowRaf = requestAnimationFrame(() => {
            glowRaf = null;
            const e = pendingGlowEvent;
            if (!e) {
              return;
            }
            const activeSlide = slideElements[activeIndex];
            if (activeSlide) {
              const rect = activeSlide.getBoundingClientRect();
              const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
              const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
              activeSlide.style.setProperty("--mx", `${xPct.toFixed(1)}%`);
              activeSlide.style.setProperty("--my", `${yPct.toFixed(1)}%`);

              if (
                e.clientX >= rect.left &&
                e.clientX <= rect.right &&
                e.clientY >= rect.top &&
                e.clientY <= rect.bottom
              ) {
                const tiltY = ((xPct - 50) / 50) * 2.2;
                const tiltX = ((50 - yPct) / 50) * 1.8;
                activeSlide.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
                activeSlide.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
              } else {
                activeSlide.style.setProperty("--tilt-x", "0deg");
                activeSlide.style.setProperty("--tilt-y", "0deg");
              }
            }
          });
        }
      });

      // Two-finger touchpad horizontal swipe support (single-finger hover only updates glow/tilt)
      let wheelCooldownUntil = 0;
      let wheelAccumX = 0;
      let wheelIdleTimer = null;

      viewport.addEventListener(
        "wheel",
        (event) => {
          if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) {
            return;
          }

          if (Math.abs(event.deltaX) > 4) {
            event.preventDefault();
          }

          const now = performance.now();
          if (now < wheelCooldownUntil) {
            return;
          }

          clearTimeout(wheelIdleTimer);
          wheelIdleTimer = setTimeout(() => {
            wheelAccumX = 0;
          }, 140);

          wheelAccumX += event.deltaX;
          if (Math.abs(wheelAccumX) >= 38) {
            const dir = wheelAccumX > 0 ? 1 : -1;
            wheelAccumX = 0;
            wheelCooldownUntil = now + 620;
            goToSlide(activeIndex + dir, dir);
          }
        },
        { passive: false }
      );

      const endDrag = (event) => {
        if (!isDragging) {
          return;
        }
        isDragging = false;
        viewport.classList.remove("is-dragging");

        const activeSlide = slideElements[activeIndex];
        if (activeSlide) {
          activeSlide.classList.remove("is-interactive-drag");
          activeSlide.style.setProperty("--drag-x", "0px");
        }

        if (dragMoved && event) {
          const deltaX = event.clientX - dragStartX;
          const deltaY = event.clientY - dragStartY;
          if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
            goToSlide(deltaX < 0 ? activeIndex + 1 : activeIndex - 1, deltaX < 0 ? 1 : -1);
          }
        }
      };

      viewport.addEventListener("pointerup", endDrag);
      viewport.addEventListener("pointercancel", () => endDrag(null));
      viewport.addEventListener("pointerleave", () => {
        const activeSlide = slideElements[activeIndex];
        if (activeSlide) {
          resetSlideInteractiveVars(activeSlide);
        }
      });
    }

    if (lightbox) {
      lightbox.addEventListener("click", (event) => {
        if (event.target.hasAttribute("data-close-lightbox") || event.target.closest("#lightbox-close")) {
          closeLightbox();
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (lightbox && !lightbox.hidden) {
        if (event.key === "Escape") {
          closeLightbox();
        }
        return;
      }

      const activeSection = window.__PORTFOLIO__ && window.__PORTFOLIO__.activeSection;
      const activeEl = document.activeElement;
      const inProjects = activeSection === "projects" || (activeEl && section.contains(activeEl));

      if (!inProjects) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToSlide(activeIndex - 1, -1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goToSlide(activeIndex + 1, 1);
      }
    });
  }

  renderMarkup();
  updateRail(activeIndex);
  bindEvents();
})();
