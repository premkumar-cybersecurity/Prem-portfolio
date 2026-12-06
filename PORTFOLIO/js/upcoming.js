(() => {
  "use strict";

  const UPCOMING_PROJECTS = {
    "cloud-security-lab": {
      id: "cloud-security-lab",
      index: "04",
      titleMain: "Cloud Security",
      titleEm: "Lab.",
      topStatus: "LEARNING PHASE · STAGE 02 / 03",
      topStatusTone: "learning",
      metaIndex: "PROJECT 04 · CLOUD SECURITY",
      visualState: "LEARNING STAGE",
      kicker: "04 · CLOUD SECURITY · UPCOMING BUILD",
      lead:
        "A dedicated cloud defense sandbox I am preparing as I transition from completed Linux, Git, networking, and Python fundamentals into cloud security architecture.",
      caption:
        "Completed Linux, Git, networking & basic Python — currently learning cloud concepts before building out this lab.",
      image: "assets/images/projects/cloud-security-lab.webp",
      imageAlt: "Cloud Security Lab architecture and posture monitoring concept",
      stageLabel: "LEARNING JOURNEY",
      stageValue: "STAGE 02 OF 03 · LEARNING CLOUD CONCEPTS",
      segments: ["is-done", "is-current", "is-next"],
      roadmapHeading: "Learning & Lab Roadmap",
      tech: ["Linux & Git ✓", "Networking & Python ✓", "Cloud Concepts (Learning)", "AWS & IAM (Up Next)"],
      milestones: [
        {
          state: "done",
          marker: "✓",
          title: "Core Foundations Completed",
          tag: "Completed",
          desc: "Completed Linux command-line workflows, Git version control, computer networking fundamentals, and basic Python scripting."
        },
        {
          state: "current",
          marker: "02",
          title: "Currently Learning Cloud Concepts",
          tag: "Learning Now",
          desc: "Studying core cloud computing concepts, AWS infrastructure services, shared responsibility, and IAM access fundamentals."
        },
        {
          state: "next",
          marker: "03",
          title: "Cloud Security Lab Build & Docs",
          tag: "Up Next",
          desc: "Next step: applying those concepts to build hands-on IAM hardening experiments, logging checks, and documented lab notes."
        }
      ]
    },
    "password-manager": {
      id: "password-manager",
      index: "03",
      titleMain: "Password",
      titleEm: "Manager.",
      topStatus: "IN DEVELOPMENT · STAGE 02 / 03",
      topStatusTone: "dev",
      metaIndex: "PROJECT 03 · APPLICATION SECURITY",
      visualState: "IN DEVELOPMENT",
      kicker: "03 · APPLICATION SECURITY · ACTIVE BUILD",
      lead:
        "A zero-clutter local credential vault engineered in Python, combining authenticated AES encryption workflows with an isolated SQLite datastore.",
      caption:
        "Offline-first architecture prioritizing strong key derivation, clean vault isolation, and zero external cloud dependency.",
      image: "assets/images/projects/password-manager-showcase.webp",
      imageAlt: "Password Manager encrypted local credential vault interface",
      stageLabel: "ENGINEERING STAGE",
      stageValue: "STAGE 02 OF 03 · CORE HARDENING",
      segments: ["is-done", "is-current", "is-next"],
      roadmapHeading: "Engineering Milestones",
      tech: ["Python", "AES-256 Encryption", "SQLite Isolation", "Key Derivation"],
      milestones: [
        {
          state: "done",
          marker: "✓",
          title: "Vault Schema & AES Encryption Core",
          tag: "Completed",
          desc: "Designed the local SQLite database schema and encrypted record serialization pipeline for credential storage."
        },
        {
          state: "current",
          marker: "02",
          title: "Key Derivation & Vault Workflow",
          tag: "In Progress",
          desc: "Refining master-key derivation, password entropy generator utilities, and clipboard safety timers."
        },
        {
          state: "next",
          marker: "03",
          title: "Edge-Case Testing & GitHub Release",
          tag: "Up Next",
          desc: "Running local threat checks, finalizing CLI/UI ergonomics, and publishing documentation alongside source code."
        }
      ]
    }
  };

  const els = {
    topStatus: document.getElementById("up-top-status"),
    topStatusText: document.getElementById("up-top-status-text"),
    indexBadge: document.getElementById("up-index-badge"),
    visualState: document.getElementById("up-visual-state"),
    previewImg: document.getElementById("up-preview-img"),
    watermark: document.getElementById("up-watermark"),
    visualCaption: document.getElementById("up-visual-caption"),
    techPills: document.getElementById("up-tech-pills"),
    kicker: document.getElementById("up-kicker"),
    title: document.getElementById("up-project-title"),
    lead: document.getElementById("up-lead"),
    stageLabel: document.getElementById("up-stage-label"),
    stageValue: document.getElementById("up-stage-value"),
    stageSegments: document.getElementById("up-stage-segments"),
    roadmapHeading: document.getElementById("up-roadmap-heading"),
    milestones: document.getElementById("up-milestones"),
    frameScene: document.getElementById("up-frame-scene"),
    switchButtons: Array.from(document.querySelectorAll("[data-project-tab]"))
  };

  function resolveInitialProject() {
    const params = new URLSearchParams(window.location.search);
    const key = (params.get("project") || "").trim().toLowerCase();
    return UPCOMING_PROJECTS[key] ? key : "cloud-security-lab";
  }

  function renderProject(key, updateUrl) {
    const data = UPCOMING_PROJECTS[key] || UPCOMING_PROJECTS["cloud-security-lab"];

    document.title = `${data.titleMain} ${data.titleEm.replace(".", "")} — Upcoming | Prem Kumar`;

    els.topStatus.classList.toggle("is-dev", data.topStatusTone === "dev");
    els.topStatusText.textContent = data.topStatus;

    els.indexBadge.textContent = data.metaIndex;
    els.visualState.textContent = data.visualState;
    els.previewImg.src = data.image;
    els.previewImg.alt = data.imageAlt;
    els.watermark.textContent = data.index;
    els.visualCaption.textContent = data.caption;

    els.techPills.innerHTML = data.tech
      .map((item) => `<span class="up-tech-pill">${item}</span>`)
      .join("");

    els.kicker.textContent = data.kicker;
    els.title.innerHTML = `${data.titleMain} <em>${data.titleEm}</em>`;
    els.lead.textContent = data.lead;
    els.stageLabel.textContent = data.stageLabel;
    els.stageValue.textContent = data.stageValue;

    els.stageSegments.innerHTML = data.segments
      .map((cls) => `<span class="${cls}"></span>`)
      .join("");

    els.roadmapHeading.textContent = data.roadmapHeading;
    els.milestones.innerHTML = data.milestones
      .map(
        (m) => `
          <li class="up-milestone is-${m.state}">
            <span class="up-ms-marker" aria-hidden="true">${m.marker}</span>
            <div>
              <div class="up-ms-head">
                <strong class="up-ms-title">${m.title}</strong>
                <span class="up-ms-tag">${m.tag}</span>
              </div>
              <p class="up-ms-desc">${m.desc}</p>
            </div>
          </li>`
      )
      .join("");

    els.switchButtons.forEach((btn) => {
      const active = btn.dataset.projectTab === data.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("project", data.id);
      window.history.replaceState({ project: data.id }, "", url.toString());
    }
  }

  els.switchButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderProject(btn.dataset.projectTab, true);
    });
  });

  // Subtle 3D tilt strictly on desktop fine-pointer devices
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (finePointer && !reducedMotion && els.frameScene) {
    els.frameScene.addEventListener("pointermove", (event) => {
      const rect = els.frameScene.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      els.frameScene.style.transform = `rotateX(${(-ny * 4.5).toFixed(2)}deg) rotateY(${(nx * 5.5).toFixed(2)}deg)`;
    });
    els.frameScene.addEventListener("pointerleave", () => {
      els.frameScene.style.transform = "";
    });
  }

  renderProject(resolveInitialProject(), false);
})();
