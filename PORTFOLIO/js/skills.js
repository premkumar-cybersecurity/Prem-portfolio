(() => {
  "use strict";

  const section = document.getElementById("skills");
  if (!section) return;

  const iconMarkup = {
    cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 18.5h11a4 4 0 0 0 .4-8A6.2 6.2 0 0 0 6 9.4a4.6 4.6 0 0 0 .5 9.1Z"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4l-3 16"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 6v5.5c0 4.8-3.3 7.9-8 9.5-4.7-1.6-8-4.7-8-9.5V6l8-3Z"/></svg>',
    network: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="m10.8 7-4.6 8.8M13.2 7l4.6 8.8M7.3 18h9.4"/></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.7 3.8h4.6l.6 2.1 1.8 1.1 2.1-.5 2.3 4-1.5 1.6v2.1l1.5 1.6-2.3 4-2.1-.5-1.8 1.1-.6 2.1H9.7l-.6-2.1-1.8-1.1-2.1.5-2.3-4 1.5-1.6v-2.1L2.9 10.5l2.3-4 2.1.5 1.8-1.1.6-2.1Z"/><circle cx="12" cy="12" r="3"/></svg>',
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/></svg>'
  };

  section.querySelectorAll(".tab-icon").forEach(node => {
    node.innerHTML = iconMarkup[node.dataset.icon] || "";
  });

  const localSkill = file => `assets/icons/skills/${file}`;
  const simple = (slug, color) => `https://cdn.simpleicons.org/${slug}/${color}`;
  const devicon = (slug, variant = "original") =>
    `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-${variant}.svg`;
  const logo = (name, color, sources) => ({ name, color, sources });

  const categories = [
    {
      id: "cloud",
      kicker: "CLOUD & INFRASTRUCTURE",
      title: "Cloud & Infrastructure",
      description: "Currently learning cloud concepts and exploring how modern cloud and container platforms are structured and secured.",
      logos: [
        logo("AWS", "#ff9900", ["assets/images/skills/aws-logo-user.webp", "assets/icons/tools/aws.svg"]),
        logo("Azure", "#1687e8", ["assets/icons/tools/azure.svg", devicon("azure")]),
        logo("GCP", "#4285f4", ["assets/icons/tools/gcp.svg", simple("googlecloud", "4285F4"), devicon("googlecloud")]),
        logo("Docker", "#2496ed", [localSkill("docker.svg"), simple("docker", "2496ED"), devicon("docker")]),
        logo("Kubernetes", "#326ce5", ["assets/icons/tools/kubernetes.svg", simple("kubernetes", "326CE5"), devicon("kubernetes", "plain")])
      ]
    },
    {
      id: "development",
      kicker: "PROGRAMMING & DEVELOPMENT",
      title: "Programming & Development",
      description: "Building practical scripts and web tools while strengthening Python, Bash, and core programming fundamentals.",
      logos: [
        logo("Python", "#3776ab", [localSkill("python.svg"), devicon("python"), simple("python", "3776AB")]),
        logo("Bash", "#4eaa25", [localSkill("bash.svg"), devicon("bash"), simple("gnubash", "4EAA25")]),
        logo("Java", "#ed8b00", [localSkill("java.svg"), devicon("java"), simple("openjdk", "437291")]),
        logo("JavaScript", "#e6c900", [localSkill("javascript.svg"), devicon("javascript"), simple("javascript", "F7DF1E")]),
        logo("Node.js", "#5fa04e", [localSkill("nodejs.svg"), devicon("nodejs"), simple("nodedotjs", "5FA04E")])
      ]
    },
    {
      id: "security",
      kicker: "CYBERSECURITY TOOLS",
      title: "Security & Assessment",
      description: "Exploring packet inspection, reconnaissance, and security testing tools through academic labs and hands-on practice.",
      logos: [
        logo("Wireshark", "#1679a7", ["assets/images/skills/wireshark-user.webp", "assets/icons/tools/wireshark.svg"]),
        logo("Nmap", "#4e8ca6", [localSkill("nmap.png"), "https://nmap.org/images/nmap-logo-64px.svg", "https://nmap.org/images/nmap-logo-64px.png"]),
        logo("Burp Suite", "#ff6633", [localSkill("burpsuite.svg"), simple("burpsuite", "FF6633")]),
        logo("Metasploit", "#2596cd", [localSkill("metasploit.svg"), simple("metasploit", "2596CD")]),
        logo("OWASP", "#222222", [localSkill("owasp.svg"), simple("owasp", "000000")])
      ]
    },
    {
      id: "networking",
      kicker: "NETWORKING & SYSTEMS",
      title: "Networking & Systems",
      description: "Working with Linux systems and networking fundamentals to analyze traffic, host configurations, and connectivity.",
      logos: [
        logo("Linux", "#d7a900", ["assets/icons/tools/linux.svg", devicon("linux"), simple("linux", "FCC624")]),
        logo("Kali Linux", "#557c94", [localSkill("kalilinux.svg"), simple("kalilinux", "557C94")]),
        logo("Ubuntu", "#e95420", [localSkill("ubuntu.svg"), devicon("ubuntu"), simple("ubuntu", "E95420")]),
        logo("Windows", "#1687e8", [localSkill("windows.svg"), devicon("windows8"), simple("windows", "0078D4")]),
        logo("Cloudflare", "#f38020", [localSkill("cloudflare.svg"), simple("cloudflare", "F38020")])
      ]
    },
    {
      id: "automation",
      kicker: "AUTOMATION & CLOUD OPERATIONS",
      title: "Automation & Operations",
      description: "Learning infrastructure-as-code and CI/CD workflows alongside Bash scripting to automate repeatable tasks.",
      logos: [
        logo("Terraform", "#844fba", [localSkill("terraform.svg"), simple("terraform", "844FBA")]),
        logo("Ansible", "#ee0000", [localSkill("ansible.svg"), simple("ansible", "EE0000")]),
        logo("Jenkins", "#d24939", [localSkill("jenkins.svg"), simple("jenkins", "D24939")]),
        logo("GitHub Actions", "#2088ff", [localSkill("githubactions.svg"), simple("githubactions", "2088FF")]),
        logo("Bash", "#4eaa25", [localSkill("bash.svg"), devicon("bash"), simple("gnubash", "4EAA25")])
      ]
    },
    {
      id: "tools",
      kicker: "DEVELOPMENT WORKFLOW",
      title: "Tools & Workflow",
      description: "Using Git and GitHub daily for version control while exploring editor workflows and API testing tools.",
      logos: [
        logo("Git", "#f05032", [localSkill("git.svg"), devicon("git"), simple("git", "F05032")]),
        logo("GitHub", "#181717", [localSkill("github.svg"), devicon("github"), simple("github", "181717")]),
        logo("VS Code", "#007acc", [localSkill("vscode.svg"), devicon("vscode"), simple("visualstudiocode", "007ACC")]),
        logo("Postman", "#ff6c37", [localSkill("postman.svg"), simple("postman", "FF6C37")]),
        logo("GitLab", "#fc6d26", [localSkill("gitlab.svg"), simple("gitlab", "FC6D26")])
      ]
    }
  ];

  const tabs = Array.from(section.querySelectorAll(".category-tab"));
  const shell = document.getElementById("showcase-shell");
  const panel = document.getElementById("skill-panel");
  const titleEl = document.getElementById("category-title");
  const kickerEl = document.getElementById("category-kicker");
  const descriptionEl = document.getElementById("category-description");
  const grid = document.getElementById("logo-grid");
  const indexEl = document.getElementById("current-index");
  const dots = document.getElementById("progress-dots");

  let activeIndex = 0;
  let renderTimer = 0;
  const categoryTilesCache = new Array(categories.length);

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const n = parseInt(clean, 16);
    return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
  }

  function warmImageDecode(img) {
    if (typeof img.decode === "function") {
      img.decode().catch(() => {});
    }
  }

  function createLogoTile(item, index, eagerDisplay = false) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "logo-tile" + (index === 0 ? " featured" : "");
    tile.dataset.brand = item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    tile.style.setProperty("--glow", hexToRgb(item.color));
    tile.setAttribute("aria-label", `${item.name} logo`);

    const img = document.createElement("img");
    img.alt = `${item.name} logo`;
    img.decoding = eagerDisplay ? "sync" : "async";
    img.loading = "eager";
    if (!eagerDisplay) img.fetchPriority = "low";
    img.referrerPolicy = "no-referrer";

    let sourceIndex = 0;
    const tryNext = () => {
      if (sourceIndex < item.sources.length) {
        img.src = item.sources[sourceIndex++];
      } else {
        tile.classList.add("logo-unavailable");
        img.alt = `${item.name} logo unavailable`;
        img.removeAttribute("src");
        img.classList.add("logo-fallback-mark");
        img.src =
          "data:image/svg+xml;charset=utf-8," +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect x="2" y="2" width="116" height="76" rx="16" fill="#f1f4f8"/><path d="M18 40h84" stroke="#aab5c4" stroke-width="2" stroke-linecap="round"/><circle cx="60" cy="40" r="7" fill="#aab5c4"/></svg>'
          );
        img.style.display = "block";
      }
    };

    img.addEventListener("load", () => warmImageDecode(img));
    img.addEventListener("error", tryNext);
    tryNext();
    if (img.complete && img.naturalWidth > 0) {
      warmImageDecode(img);
    }

    const label = document.createElement("span");
    label.className = "logo-name";
    label.textContent = item.name;
    tile.append(img, label);

    tile.addEventListener("click", () => {
      grid.querySelectorAll(".logo-tile.touched").forEach(node => {
        if (node !== tile) node.classList.remove("touched");
      });
      tile.classList.toggle("touched");
    });

    tile.addEventListener("pointerdown", () => tile.classList.add("touched"));
    tile.addEventListener("pointerleave", () => {
      if (!tile.matches(":focus")) tile.classList.remove("touched");
    });

    return tile;
  }

  function getCategoryTiles(index, eagerDisplay = true) {
    if (!categoryTilesCache[index]) {
      categoryTilesCache[index] = categories[index].logos.map((item, i) =>
        createLogoTile(item, i, eagerDisplay)
      );
    }
    return categoryTilesCache[index];
  }

  function applyCategory(item, index, boostPriority = false) {
    kickerEl.textContent = item.kicker;
    titleEl.textContent = item.title;
    descriptionEl.textContent = item.description;
    indexEl.textContent = String(index + 1).padStart(2, "0");

    const tiles = getCategoryTiles(index, boostPriority);
    tiles.forEach(tile => {
      tile.classList.remove("touched");
      if (boostPriority) {
        const tileImg = tile.querySelector("img");
        if (tileImg) {
          tileImg.decoding = "sync";
          tileImg.fetchPriority = "high";
        }
      }
    });
    grid.replaceChildren(...tiles);

    dots.replaceChildren(
      ...categories.map((_, i) => {
        const dot = document.createElement("span");
        if (i === index) dot.className = "active";
        return dot;
      })
    );

    tabs.forEach(tab => {
      const selected = tab.dataset.category === item.id;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-pressed", String(selected));
    });
  }

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  function renderCategory(index, immediate = false) {
    activeIndex = (index + categories.length) % categories.length;
    const item = categories[activeIndex];
    window.clearTimeout(renderTimer);

    if (immediate || !finePointer.matches) {
      applyCategory(item, activeIndex, !immediate);
      panel.classList.remove("is-changing");
      return;
    }

    panel.classList.add("is-changing");
    renderTimer = window.setTimeout(() => {
      applyCategory(item, activeIndex, true);
      panel.classList.remove("is-changing");
    }, 150);
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const next = categories.findIndex(item => item.id === tab.dataset.category);
      if (next >= 0) renderCategory(next);
    });
  });

  document.getElementById("previous-category").addEventListener("click", () => renderCategory(activeIndex - 1));
  document.getElementById("next-category").addEventListener("click", () => renderCategory(activeIndex + 1));

  // Scoped keyboard navigation: only acts when #skills is active or focused
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

    const focusedInSkills = section.contains(document.activeElement);
    const focusedInAnotherSection =
      document.activeElement &&
      document.activeElement !== document.body &&
      !focusedInSkills;

    const skillsDominant = window.__PORTFOLIO__ && window.__PORTFOLIO__.activeSection === "skills";
    if (!focusedInSkills && (focusedInAnotherSection || !skillsDominant)) return;

    if (event.key === "ArrowRight") renderCategory(activeIndex + 1);
    if (event.key === "ArrowLeft") renderCategory(activeIndex - 1);
  });

  // Two-finger touchpad horizontal swipe support on the showcase shell
  if (shell) {
    let wheelCooldownUntil = 0;
    let wheelAccumX = 0;
    let wheelIdleTimer = null;

    shell.addEventListener(
      "wheel",
      event => {
        if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
        if (Math.abs(event.deltaX) > 4) event.preventDefault();

        const now = performance.now();
        if (now < wheelCooldownUntil) return;

        window.clearTimeout(wheelIdleTimer);
        wheelIdleTimer = window.setTimeout(() => {
          wheelAccumX = 0;
        }, 140);

        wheelAccumX += event.deltaX;
        if (Math.abs(wheelAccumX) >= 38) {
          const dir = wheelAccumX > 0 ? 1 : -1;
          wheelAccumX = 0;
          wheelCooldownUntil = now + 520;
          renderCategory(activeIndex + dir);
        }
      },
      { passive: false }
    );
  }

  // Subtle desktop parallax + cursor border glow spotlight on fine-pointer devices
  if (finePointer.matches && shell) {
    shell.addEventListener("pointermove", event => {
      const rect = shell.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      shell.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      shell.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      shell.style.transform = `perspective(1500px) rotateX(${(0.5 - y) * 1.25}deg) rotateY(${(x - 0.5) * 1.55}deg) translateY(-1px)`;
    });

    shell.addEventListener("pointerleave", () => {
      shell.style.setProperty("--mx", "50%");
      shell.style.setProperty("--my", "50%");
      shell.style.transform = "perspective(1500px) rotateX(0) rotateY(0) translateY(0)";
    });
  }

  renderCategory(0, true);

  // Pre-build, retain, and decode remaining category tiles once the user nears
  // the Skills section (or after initial page load settles) so startup TBT stays low
  // while tab switches on mobile swap already-decoded DOM nodes instantaneously.
  let remainingPreloaded = false;
  const preloadRemainingCategories = () => {
    if (remainingPreloaded) return;
    remainingPreloaded = true;
    for (let i = 1; i < categories.length; i++) {
      getCategoryTiles(i, false);
    }
  };

  if ("IntersectionObserver" in window) {
    const preloadObserver = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          preloadRemainingCategories();
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "1200px 0px" }
    );
    preloadObserver.observe(section);
  }

  window.addEventListener(
    "load",
    () => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(preloadRemainingCategories, { timeout: 2500 });
      } else {
        window.setTimeout(preloadRemainingCategories, 1800);
      }
    },
    { once: true }
  );
})();
