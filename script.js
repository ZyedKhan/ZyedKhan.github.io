// Tell the stylesheet that JavaScript is running
document.documentElement.classList.add("js");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 1. Scroll reveal and number counters ---------- */
const revealItems = document.querySelectorAll(".reveal");

function animateCounter(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  if (prefersReducedMotion || !target) {
    el.textContent = target + suffix;
    return;
  }
  const duration = 1200;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  // Very old browsers: just show everything
  revealItems.forEach((item) => item.classList.add("visible"));
}

/* ---------- 2. Copy email (address is never written in the HTML) ---------- */
const emailParts = ["zaid.khan2592", "gmail.com"];
const copyButton = document.getElementById("copyEmail");
const copyStatus = document.getElementById("copyStatus");

copyButton.addEventListener("click", async () => {
  const address = emailParts[0] + "@" + emailParts[1];
  try {
    await navigator.clipboard.writeText(address);
    copyStatus.textContent = "Copied to clipboard!";
  } catch (error) {
    // Fallback if the browser blocks clipboard access
    window.prompt("Copy this email address:", address);
    copyStatus.textContent = "";
  }
  setTimeout(() => { copyStatus.textContent = ""; }, 3000);
});

/* ---------- 3. Resume request form ---------- */
// Step 8 will fill this in. Leave it empty for now.
const FORM_ENDPOINT = "";

const form = document.getElementById("resumeForm");
const formStatus = document.getElementById("formStatus");

if (form) form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const data = new FormData(form);

  // Spam trap: bots fill the hidden field, people never see it
  if (data.get("botcheck")) return;

  const name = (data.get("name") || "").trim();
  const email = (data.get("email") || "").trim();
  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !looksLikeEmail) {
    formStatus.textContent = "Please enter your name and a valid email address.";
    return;
  }

  if (!FORM_ENDPOINT) {
    formStatus.textContent = "The form isn't connected yet (this is a preview).";
    return;
  }

  formStatus.textContent = "Sending...";
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    if (response.ok) {
      form.reset();
      formStatus.textContent = "Thank you! I'll get back to you soon.";
    } else {
      formStatus.textContent = "Something went wrong. Please try LinkedIn instead.";
    }
  } catch (error) {
    formStatus.textContent = "Network problem. Please try again in a moment.";
  }
});

/* ---------- 4. Pipeline stages ---------- */
const stages = document.querySelectorAll(".stage");
const stageInfo = document.getElementById("stageInfo");

stages.forEach((stage) => {
  stage.addEventListener("click", () => {
    stages.forEach((s) => s.classList.remove("active"));
    stage.classList.add("active");
    stageInfo.textContent = stage.dataset.info;
  });
});