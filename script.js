/* ==========================================================
   CONFIG — set up your contact form delivery here
   Option A (recommended): create a free form at https://formspree.io
           and paste its endpoint, e.g. "https://formspree.io/f/abcdwxyz"
   Option B: leave FORM_ENDPOINT empty to open the visitor's email
           app with the message pre-filled (uses CONTACT_EMAIL).
   ========================================================== */
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "you@example.com";

document.addEventListener("DOMContentLoaded", () => {
  /* Footer year */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* Mobile navigation */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  const closeMenu = () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));

  /* Highlight active nav link on scroll */
  const navAnchors = [...links.querySelectorAll("a:not(.btn)")];
  const sections = navAnchors.map(a => document.querySelector(a.getAttribute("href")));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navAnchors.forEach(a =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => s && spy.observe(s));

  /* Scroll reveal */
  const reveal = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));

  /* Portfolio filter */
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".card");
  filters.forEach(btn => btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    cards.forEach(c => c.classList.toggle("hide", f !== "all" && c.dataset.category !== f));
  }));

  /* Contact form */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitBtn = form.querySelector("button[type=submit]");

  const validators = {
    name: v => v.trim().length >= 2 || "Please enter your name.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Please enter a valid email.",
    message: v => v.trim().length >= 10 || "Message should be at least 10 characters."
  };

  function validateField(input) {
    const result = validators[input.name](input.value);
    const field = input.closest(".field");
    field.classList.toggle("invalid", result !== true);
    field.querySelector(".error").textContent = result === true ? "" : result;
    return result === true;
  }

  form.querySelectorAll("input[name], textarea").forEach(el => {
    if (validators[el.name]) {
      el.addEventListener("blur", () => validateField(el));
      el.addEventListener("input", () => el.closest(".field").classList.contains("invalid") && validateField(el));
    }
  });

  const setStatus = (msg, type) => { status.textContent = msg; status.className = type || ""; };

  form.addEventListener("submit", async e => {
    e.preventDefault();
    setStatus("");
    const fields = [...form.querySelectorAll("input[name], textarea")].filter(el => validators[el.name]);
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) { setStatus("Please fix the highlighted fields.", "fail"); return; }

    const data = Object.fromEntries(new FormData(form));
    if (data._gotcha) return; // honeypot: silently drop bots

    // Option B: mailto fallback
    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(`Website message from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setStatus("Opening your email app to send the message…", "ok");
      return;
    }

    // Option A: send to form service
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("Thanks! Your message has been sent. 🎉", "ok");
    } catch (err) {
      setStatus("Something went wrong. Please try again or email me directly.", "fail");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send message";
    }
  });
});
