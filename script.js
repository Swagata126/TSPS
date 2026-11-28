/* Contact form setup:
   A) Paste a Formspree (or similar) endpoint into FORM_ENDPOINT to receive messages by email.
   B) Leave it empty to open the visitor's email app, addressed to CONTACT_EMAIL. */
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "you@example.com";

document.addEventListener("DOMContentLoaded", () => {
  /* Loading screen: show once per visit (3 seconds), then remember */
  const splash = document.getElementById("splash");
  if (splash) {
    setTimeout(() => splash.remove(), 3600);
    try { sessionStorage.setItem("splashSeen", "1"); } catch (e) {}
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(links.classList.toggle("open")));
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  const form = document.getElementById("contact-form");
  if (!form) return; // other pages have no form
  const status = document.getElementById("form-status");
  const btn = form.querySelector("button[type=submit]");
  const rules = {
    name: v => v.trim().length >= 2 || "Please enter your name.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Please enter a valid email.",
    message: v => v.trim().length >= 10 || "Message should be at least 10 characters."
  };
  const check = el => {
    const r = rules[el.name](el.value), f = el.closest(".field");
    f.classList.toggle("invalid", r !== true);
    f.querySelector(".error").textContent = r === true ? "" : r;
    return r === true;
  };
  const fields = [...form.querySelectorAll("input[name],textarea")].filter(e => rules[e.name]);
  fields.forEach(el => el.addEventListener("blur", () => check(el)));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    status.textContent = ""; status.className = "";
    if (!fields.map(check).every(Boolean)) { status.textContent = "Please fix the highlighted fields."; status.className = "fail"; return; }
    const data = Object.fromEntries(new FormData(form));
    if (data._gotcha) return;

    if (!FORM_ENDPOINT) {
      const s = encodeURIComponent("Message from " + data.name);
      const b = encodeURIComponent(data.message + "\n\n— " + data.name + " (" + data.email + ")");
      location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + s + "&body=" + b;
      status.textContent = "Opening your email app…"; status.className = "ok";
      return;
    }
    btn.disabled = true; btn.textContent = "Sending…";
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw 0;
      form.reset(); status.textContent = "Thank you! Your message has been sent."; status.className = "ok";
    } catch { status.textContent = "Something went wrong. Please try again or email us directly."; status.className = "fail"; }
    finally { btn.disabled = false; btn.textContent = "Send message"; }
  });
});
