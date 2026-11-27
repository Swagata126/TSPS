/* Uses FORM_ENDPOINT and CONTACT_EMAIL from script.js */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("join-form");
  const status = document.getElementById("join-status");
  const btn = form.querySelector("button[type=submit]");
  const phoneOk = v => /^\+?[0-9\s-]{10,15}$/.test(v.trim()) || "Please enter a valid number.";
  const rules = {
    name: v => v.trim().length >= 2 || "Please enter your name.",
    phone: phoneOk,
    address: v => v.trim().length >= 5 || "Please enter your address.",
    whatsapp: phoneOk,
    gender: v => v !== "" || "Please select one.",
    date_of_birth: v => (v !== "" && new Date(v) < new Date() && new Date(v).getFullYear() > 1900) || "Please enter a valid date of birth.",
    pincode: v => /^[0-9]{6}$/.test(v.trim()) || "PIN code must be 6 numbers.",
    blood_group: v => v !== "" || "Please select one."
  };
  const fields = [...form.querySelectorAll("input[name],textarea,select")].filter(el => rules[el.name]);
  const check = el => {
    const r = rules[el.name](el.value), f = el.closest(".field");
    f.classList.toggle("invalid", r !== true);
    f.querySelector(".error").textContent = r === true ? "" : r;
    return r === true;
  };
  fields.forEach(el => el.addEventListener("blur", () => check(el)));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    status.textContent = ""; status.className = "";
    if (!fields.map(check).every(Boolean)) { status.textContent = "Please fix the highlighted fields."; status.className = "fail"; return; }
    const d = Object.fromEntries(new FormData(form));
    if (d._gotcha) return;

    if (!FORM_ENDPOINT) {
      const body = `New membership request\n\nName: ${d.name}\nPhone: ${d.phone}\nAddress: ${d.address}\nWhatsApp: ${d.whatsapp}\nGender: ${d.gender}\nDate of birth: ${d.date_of_birth}\nPIN code: ${d.pincode}\nBlood group: ${d.blood_group}`;
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Membership request: " + d.name)}&body=${encodeURIComponent(body)}`;
      status.textContent = "Opening your email app…"; status.className = "ok";
      return;
    }
    btn.disabled = true; btn.textContent = "Sending…";
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      if (!res.ok) throw 0;
      form.reset(); status.textContent = "Thank you! We will contact you soon."; status.className = "ok";
    } catch { status.textContent = "Something went wrong. Please try again."; status.className = "fail"; }
    finally { btn.disabled = false; btn.textContent = "Submit"; }
  });
});
