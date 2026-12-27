(() => {
  "use strict";
  const config = window.PORTFOLIO_CONFIG || {};
  const $ = (selector) => document.querySelector(selector);

  // Mobile navigation
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  document.querySelectorAll(".nav-link, .nav-cta").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Typing animation
  const typed = $("#typedText");
  const words = ["web experiences", "responsive websites", "useful digital products"];
  let wordIndex = 0, charIndex = 0, deleting = false;
  function typeLoop() {
    const word = words[wordIndex];
    typed.textContent = word.slice(0, charIndex);
    if (!deleting && charIndex < word.length) { charIndex++; setTimeout(typeLoop, 75); }
    else if (!deleting) { deleting = true; setTimeout(typeLoop, 1300); }
    else if (charIndex > 0) { charIndex--; setTimeout(typeLoop, 35); }
    else { deleting = false; wordIndex = (wordIndex + 1) % words.length; setTimeout(typeLoop, 300); }
  }
  if (typed) typeLoop();

  // Scroll progress and active navigation
  const progress = $("#scrollProgress");
  const sections = [...document.querySelectorAll("main section[id]")];
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    }), { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }

  // Configure profile links safely
  const validUrl = value => typeof value === "string" && /^https:\/\/(www\.)?(github\.com|linkedin\.com)\//i.test(value) && !value.includes("YOUR_");
  [["githubHero", config.github], ["githubContact", config.github], ["linkedinHero", config.linkedin], ["linkedinContact", config.linkedin]].forEach(([id, url]) => {
    const el = document.getElementById(id);
    if (el && validUrl(url)) el.href = url;
    else if (el) { el.addEventListener("click", e => { e.preventDefault(); showToast("Add your profile link in js/config.js first."); }); }
  });
  const emailReady = typeof config.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email) && !config.email.includes("YOUR_EMAIL");
  const emailLink = $("#emailLink"), emailText = $("#emailText");
  if (emailReady) { emailLink.href = `mailto:${config.email}`; emailText.textContent = config.email; }
  else emailLink.addEventListener("click", e => { e.preventDefault(); showToast("Add your email address in js/config.js first."); });

  // Contact form: FormSubmit sends messages to the configured email after one-time verification.
  const form = $("#contactForm"), status = $("#formStatus");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (!emailReady) { status.textContent = "Please add your real email address in js/config.js before using the contact form."; status.className = "form-status error"; return; }
    const submit = form.querySelector("button[type=submit]");
    const original = submit.innerHTML;
    submit.disabled = true; submit.textContent = "Sending...";
    status.textContent = "Sending your message..."; status.className = "form-status";
    const data = new FormData(form);
    data.append("_subject", `Portfolio enquiry: ${data.get("subject")}`);
    data.append("_captcha", "false");
    data.append("_template", "table");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(config.email)}`, { method: "POST", body: data, headers: { "Accept": "application/json" } });
      const result = await response.json();
      if (!response.ok || result.success === "false") throw new Error(result.message || "Message could not be sent.");
      status.textContent = "Message sent! If this is your first submission, check your inbox and verify FormSubmit's activation email.";
      status.className = "form-status success"; form.reset();
    } catch (error) {
      status.textContent = "Unable to send right now. Please email me directly using the email link.";
      status.className = "form-status error";
    } finally { submit.disabled = false; submit.innerHTML = original; }
  });

  // Footer year
  $("#year").textContent = new Date().getFullYear();

  // Small toast messages
  let toastTimer;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }
})();