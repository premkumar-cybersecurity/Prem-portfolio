(() => {
  "use strict";

  const CONTACT_CONFIG = {
    formEndpoint: "https://formsubmit.co/ajax/prem.cybersecurity@gmail.com"
  };

  const section = document.getElementById("contact");
  const passStage = section ? section.querySelector(".contact-pass-stage") : null;
  const passScene = document.getElementById("pass-scene");
  const passFront = document.getElementById("pass-front");
  const passBack = document.getElementById("pass-back");
  const togglePassBtn = document.getElementById("toggle-pass-btn");
  const dockToggleLabel = document.getElementById("dock-toggle-label");
  const flipBackBtn = document.getElementById("flip-back-btn");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailLabel = document.getElementById("copy-email-label");
  const clockEl = document.getElementById("contact-ist-clock");
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const statusEl = document.getElementById("contact-form-status");
  const submitBtn = document.getElementById("contact-submit-btn");
  const toastEl = document.getElementById("contact-toast");

  if (!section || !passStage || !passScene) return;

  let isFlipped = false;
  let toastTimer = null;
  let copyTimer = null;

  function getConfiguredEmail() {
    const raw =
      window.__PORTFOLIO__ &&
      window.__PORTFOLIO__.links &&
      window.__PORTFOLIO__.links.email;
    if (!raw) return "";
    return raw.replace(/^mailto:/i, "").trim();
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // Live Guwahati IST clock in telemetry strip
  function updateIstClock() {
    if (!clockEl) return;
    try {
      const timeStr = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
      clockEl.textContent = `${timeStr} IST`;
    } catch {
      clockEl.textContent = "IST (UTC+5:30)";
    }
  }
  updateIstClock();
  window.setInterval(updateIstClock, 30000);

  // One-tap Copy Email capsule button
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const addr = getConfiguredEmail();
      if (!addr) {
        showToast("Set your email address in js/main.js first");
        return;
      }
      try {
        await navigator.clipboard.writeText(addr);
        copyEmailBtn.classList.add("is-copied");
        if (copyEmailLabel) copyEmailLabel.textContent = "Copied ✓";
        showToast(`Copied ${addr} to clipboard`);
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyEmailBtn.classList.remove("is-copied");
          if (copyEmailLabel) copyEmailLabel.textContent = "Copy Email";
        }, 2200);
      } catch {
        showToast(addr);
      }
    });
  }

  // 3D Flip State Machine (Front Executive Pass <-> Back Dispatch Sheet)
  function setFlipped(nextFlipped) {
    isFlipped = Boolean(nextFlipped);
    passStage.classList.toggle("is-flipped", isFlipped);

    if (passFront) { passFront.setAttribute("aria-hidden", String(isFlipped)); passFront.toggleAttribute("inert", isFlipped); }
    if (passBack) { passBack.setAttribute("aria-hidden", String(!isFlipped)); passBack.toggleAttribute("inert", !isFlipped); }
    if (togglePassBtn) togglePassBtn.setAttribute("aria-expanded", String(isFlipped));
    if (dockToggleLabel) {
      dockToggleLabel.textContent = isFlipped ? "Show Pass" : "Write a Message";
    }

    if (isFlipped) {
      passScene.classList.remove("is-tilting");
      passScene.style.setProperty("--rx", "0deg");
      passScene.style.setProperty("--ry", "0deg");
      window.setTimeout(() => {
        if (isFlipped && nameInput) nameInput.focus();
      }, 340);
    }
  }

  if (togglePassBtn) {
    togglePassBtn.addEventListener("click", () => setFlipped(!isFlipped));
  }
  if (flipBackBtn) {
    flipBackBtn.addEventListener("click", () => setFlipped(false));
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && isFlipped) {
      setFlipped(false);
      if (togglePassBtn) togglePassBtn.focus();
    }
  });

  // 3D cursor tilt & rim glow spotlight on fine-pointer desktops (front face only)
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (finePointer.matches) {
    let tiltRaf = 0;
    let lastEvent = null;

    passScene.addEventListener("pointermove", event => {
      if (isFlipped) return;
      lastEvent = event;
      passScene.classList.add("is-tilting");
      if (tiltRaf) return;
      tiltRaf = window.requestAnimationFrame(() => {
        tiltRaf = 0;
        if (!lastEvent || isFlipped) return;
        const r = passScene.getBoundingClientRect();
        const px = Math.max(0, Math.min(1, (lastEvent.clientX - r.left) / r.width));
        const py = Math.max(0, Math.min(1, (lastEvent.clientY - r.top) / r.height));
        passScene.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        passScene.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        passScene.style.setProperty("--ry", `${((px - 0.5) * 8).toFixed(2)}deg`);
        passScene.style.setProperty("--rx", `${((0.5 - py) * 6).toFixed(2)}deg`);
      });
    });

    passScene.addEventListener("pointerleave", () => {
      passScene.classList.remove("is-tilting");
      passScene.style.setProperty("--mx", "50%");
      passScene.style.setProperty("--my", "50%");
      passScene.style.setProperty("--rx", "0deg");
      passScene.style.setProperty("--ry", "0deg");
    });
  }

  // Dispatch Form Handling
  if (form) {
    const honeyInput = document.getElementById("contact-honey");

    form.addEventListener("submit", async event => {
      event.preventDefault();

      // Silently drop automated submissions that fill the hidden honeypot field
      if (honeyInput && honeyInput.value.trim() !== "") {
        form.reset();
        return;
      }

      const senderName = nameInput ? nameInput.value.trim() : "";
      const senderEmail = emailInput ? emailInput.value.trim() : "";
      const bodyText = messageInput ? messageInput.value.trim() : "";

      if (!senderName || !senderEmail || !bodyText) {
        showToast("Please complete your name, email, and message.");
        return;
      }

      const statusLabel = statusEl ? statusEl.querySelector("span") : null;

      if (CONTACT_CONFIG.formEndpoint) {
        const controller = typeof AbortController === "function" ? new AbortController() : null;
        const timeoutId = controller ? window.setTimeout(() => controller.abort(), 20000) : null;
        try {
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.classList.add("is-sending");
            submitBtn.innerHTML = '<span class="dispatch-spinner" aria-hidden="true"></span><span>Sending...</span>';
          }
          if (statusEl && statusLabel) {
            statusEl.classList.remove("is-sent");
            statusLabel.textContent = "Dispatching to inbox...";
          }

          const res = await fetch(CONTACT_CONFIG.formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            signal: controller ? controller.signal : undefined,
            body: JSON.stringify({
              name: senderName,
              email: senderEmail,
              message: bodyText,
              _replyto: senderEmail,
              _honey: "",
              _subject: `New Portfolio Contact from ${senderName}`,
              _captcha: "false",
              _template: "table"
            })
          });
          const data = await res.json().catch(() => ({}));
          console.log("FormSubmit response:", res.status, data);
          if (!res.ok || data.success === "false" || data.success === false) {
            const serverErr = new Error(data.message || `HTTP ${res.status}`);
            serverErr.serverMessage = data.message || "";
            throw serverErr;
          }
          if (statusEl && statusLabel) {
            statusEl.classList.add("is-sent");
            statusLabel.textContent = "Message Dispatched ✓";
          }
          if (submitBtn) {
            submitBtn.classList.remove("is-sending");
            submitBtn.classList.add("is-sent");
            submitBtn.innerHTML = '<span>Sent ✓</span>';
          }
          form.reset();
          showToast("Message sent to Prem Kumar ✓");
          window.setTimeout(() => {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.classList.remove("is-sending", "is-sent");
              submitBtn.innerHTML = '<span>Send Message</span><span aria-hidden="true">→</span>';
            }
          }, 1800);
        } catch (err) {
          console.error("Contact form error:", err);
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove("is-sending", "is-sent");
            submitBtn.innerHTML = '<span>Send Message</span><span aria-hidden="true">→</span>';
          }
          if (statusEl && statusLabel) {
            statusEl.classList.remove("is-sent");
            statusLabel.textContent = "Direct to Prem’s inbox";
          }
          const serverMsg = err && err.serverMessage ? String(err.serverMessage) : "";
          const timedOut = err && err.name === "AbortError";
          if (timedOut) {
            showToast("Taking longer than usual. Your message may already be delivered, so please check before resending.");
          } else if (/activat/i.test(serverMsg)) {
            showToast("Form needs activation — click 'Activate Form' in prem.cybersecurity@gmail.com (check Spam too).");
          } else {
            showToast("Couldn't send right now. Please email prem.cybersecurity@gmail.com directly.");
          }
        } finally {
          if (timeoutId) window.clearTimeout(timeoutId);
        }
        return;
      }

      const targetEmail = getConfiguredEmail();
      if (targetEmail) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
        const body = encodeURIComponent(`From: ${senderName} (${senderEmail})\n\n${bodyText}`);
        window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
        showToast("Opening your email client...");
      } else {
        showToast("Configure email in js/main.js or formEndpoint in js/contact.js");
      }
    });
  }
})();
