/* ==========================================================
   site.js — language switch (English/Bengali), dark/light mode,
   puja countdown, notice board.  Runs on every page.
   EDIT THE DATES AND NOTICES IN THE "SETTINGS" PART BELOW.
   ========================================================== */

/* ---------- SETTINGS (easy to edit) ---------- */
const PUJAS = [
  // date = first day, end = last day (optional). Format: year-month-day.
  // time = optional start time in 24-hour format, e.g. "11:00". Leave date empty ("") when not decided yet.
  { en: "Saraswati Puja", bn: "সরস্বতী পুজো", date: "2027-02-11", time: "03:04" },
  { en: "Charak Puja",    bn: "চড়ক পুজো",     date: "2027-04-12", time: "11:00", end: "2027-04-15",
    days: [
      { en: "Ghat",             bn: "ঘট",             date: "2027-04-12" },
      { en: "Neel Shashthi",    bn: "নীল ষষ্ঠী",     date: "2027-04-13" },
      { en: "Charak Puja",      bn: "চড়ক পুজো",     date: "2027-04-14" },
      { en: "Pohela Boishakh",  bn: "পহেলা বৈশাখ",   date: "2027-04-15" }
    ] },
  { en: "Durga Puja",     bn: "দুর্গা পুজো",    date: "2027-10-05", end: "2027-10-10",
    days: [
      { en: "Mahalaya",                 bn: "মহালয়া",         date: "2027-09-29" },
      { en: "Maha Shashthi",            bn: "মহাষষ্ঠী",        date: "2027-10-05" },
      { en: "Maha Saptami",             bn: "মহাসপ্তমী",       date: "2027-10-06" },
      { en: "Maha Ashtami",             bn: "মহাঅষ্টমী",       date: "2027-10-07" },
      { en: "Maha Navami",              bn: "মহানবমী",         date: "2027-10-09" },
      { en: "Vijaya Dashami (Bijoya)",  bn: "বিজয়া দশমী",     date: "2027-10-10" }
    ] },
  { en: "Lakshmi Puja",    bn: "লক্ষ্মী পুজো",   date: "2027-10-14", time: "17:00" },
  { en: "Kali Puja",      bn: "কালী পুজো",     date: "2027-10-28", time: "20:47" },
  { en: "Annual Picnic",  bn: "বার্ষিক চড়ুইভাতি", date: "" }
];
const NOTICES = [
  { en: "Annual accounts report 2025–26 is now available.",
    bn: "বার্ষিক হিসাব ২০২৫–২৬ প্রকাশিত হয়েছে।",
    detail: {
      en: "Total funds ₹3,55,085 · Total expenditure ₹49,992 · Current balance ₹3,05,093 (A/C ₹2,33,877 + cash in hand ₹71,216)",
      bn: "মোট তহবিল ₹৩,৫৫,০৮৫ · মোট খরচ ₹৪৯,৯৯২ · বর্তমান ব্যালেন্স ₹৩,০৫,০৯৩ (A/C ₹২,৩৩,৮৭৭ + হাতে নগদ ₹৭১,২১৬)" },
    file: "documents/accounts-2025-26.pdf" },
  { en: "Welcome to our new website!", bn: "আমাদের নতুন ওয়েবসাইটে আপনাকে স্বাগত!" },
  { en: "Puja meeting: date and time will be announced here.", bn: "পুজোর মিটিং: তারিখ ও সময় এখানে জানানো হবে।" }
];
const SOCIAL = {
  facebook: "https://www.facebook.com/share/1F2Px8tfW1/"   // paste your Facebook page link between the quotes
};

/* ---------- BENGALI TEXT ---------- */
const BN = {
  "nav.about": "ক্লাব পরিচিতি", "nav.activities": "কার্যক্রম", "nav.events": "অনুষ্ঠান",
  "nav.media": "মিডিয়া", "nav.committee": "কমিটি", "nav.join": "সদস্য হোন", "nav.contact": "যোগাযোগ",
  "club.name": "থুবা স্টেশন পাড়া সমিতি",
  "hero.tag": "একটি বন্ধুত্বপূর্ণ পাড়ার ক্লাব, যেখানে আমরা একসাথে উৎসব করি, খেলি এবং এগিয়ে চলি।",
  "card.club": "ক্লাবঘর", "card.clubp": "মিটিং, আড্ডা, ইনডোর গেমস ও পাড়ার সমাবেশের জন্য একটি আন্তরিক জায়গা।",
  "card.fest": "উৎসব", "card.festp": "দুর্গা পুজো, সরস্বতী পুজো ও সাংস্কৃতিক অনুষ্ঠান — পুরো পাড়া মিলে উদযাপন।",
  "card.sport": "খেলাধুলা", "card.sportp": "ছোট, বড় সবার জন্য সারা বছর ক্রিকেট, ফুটবল ও নানা খেলা।",
  "card.serv": "সেবা", "card.servp": "রক্তদান শিবির, স্বাস্থ্য শিবির ও প্রতিবেশীদের পাশে দাঁড়ানো।",
  "cd.tba": "তারিখ পরে জানানো হবে",
  "cd.title": "পরবর্তী পুজোর আর কত দিন বাকি", "cd.days": "দিন", "cd.hours": "ঘণ্টা", "cd.min": "মিনিট", "cd.sec": "সেকেন্ড",
  "notice.title": "নোটিস বোর্ড", "notice.kick": "সর্বশেষ খবর",
  "about.h": "থুবা স্টেশন পাড়া সমিতি সম্পর্কে",
  "about.p": "থুবা স্টেশন পাড়া সমিতি আমাদের পাড়ার মানুষের দ্বারা, মানুষের জন্য চালিত একটি ক্লাব। আমরা পরিবারগুলোকে একসাথে আনি, আমাদের ঐতিহ্য বাঁচিয়ে রাখি এবং পাড়াটিকে সবার জন্য আরও ভালো জায়গা করে তুলতে কাজ করি।",
  "stat.years": "বছর একসাথে", "stat.fam": "সদস্য পরিবার", "stat.events": "বছরে অনুষ্ঠান",
  "act.kick": "আমরা কী করি", "act.h": "আমাদের কার্যক্রম",
  "act.1": "সাংস্কৃতিক অনুষ্ঠান", "act.1p": "আমাদের তরুণ প্রতিভাদের গান, নাচ, নাটক ও আবৃত্তি।",
  "act.2": "জনস্বাস্থ্য", "act.2p": "রক্তদান, চক্ষু পরীক্ষা ও স্বাস্থ্য সচেতনতা শিবির।",
  "act.3": "পরিচ্ছন্ন ও সবুজ অভিযান", "act.3p": "স্বেচ্ছাসেবকদের নিয়ে গাছ লাগানো ও পাড়া পরিষ্কার।",
  "ev.kick": "ক্যালেন্ডারে দাগ দিন", "ev.h": "আসন্ন অনুষ্ঠান", "ev.0": "সরস্বতী পুজো", "ev.1": "চড়ক পুজো", "ev.2": "দুর্গা পুজো", "ev.3": "লক্ষ্মী পুজো", "ev.4": "কালী পুজো", "ev.5": "বার্ষিক চড়ুইভাতি", "ev.date": "তারিখ", "ev.tba": "ঘোষণা হবে",
  "ev.tbap": "তারিখ পরে জানানো হবে।", "ev.page": "আমাদের অনুষ্ঠান", "ev.pagep": "আমাদের পাড়ার উৎসব, খেলা ও সাংস্কৃতিক অনুষ্ঠান।",
  "join.h": "সদস্য হোন", "join.p": "আমাদের পাড়ার সবাইকে স্বাগত। আমাদের একটি বার্তা পাঠান, আমরা যোগাযোগ করব।", "join.btn": "ক্লাবে যোগ দিন",
  "join.page": "ক্লাবে যোগ দিন", "join.pagep": "ফর্মটি পূরণ করুন, আমরা আপনার সাথে যোগাযোগ করব।",
  "f.name": "নাম", "f.phone": "ফোন নম্বর", "f.address": "ঠিকানা", "f.wa": "হোয়াটসঅ্যাপ নম্বর", "f.gender": "লিঙ্গ",
  "f.dob": "জন্মতারিখ", "f.pin": "পিন কোড", "f.blood": "রক্তের গ্রুপ", "f.select": "বেছে নিন…",
  "f.male": "পুরুষ", "f.female": "মহিলা", "f.other": "অন্যান্য", "f.dk": "জানি না", "f.submit": "জমা দিন",
  "f.email": "ইমেইল", "f.msg": "বার্তা", "f.send": "বার্তা পাঠান",
  "contact.kick": "যোগাযোগ করুন", "contact.h": "আমাদের সাথে যোগাযোগ", "contact.p": "প্রশ্ন, মতামত বা স্বেচ্ছাসেবক হতে চান? আমাদের লিখুন।",
  "contact.addr": "থুবা স্টেশন পাড়া সমিতি, টাকি রোড, কলকাতা – ৭৪৩৪২৯", "contact.phone": "ফোন নম্বর পরে যোগ করা হবে",
  "map.h": "আমাদের খুঁজে নিন",
  "media.h": "মিডিয়া", "media.p": "আমাদের উৎসব, খেলাধুলা ও পাড়ার জীবনের ছবি ও ভিডিও।", "media.photos": "ছবি", "media.videos": "ভিডিও",
  "com.h": "আমাদের কমিটি", "com.p": "যাঁরা আমাদের ক্লাবকে এগিয়ে নিয়ে যান।",
  "com.acash": "সহকারী কোষাধ্যক্ষ", "com.cult": "সাংস্কৃতিক সম্পাদক", "com.asec": "সহকারী সম্পাদক", "com.game": "ক্রীড়া সম্পাদক",
  "com.exec": "কার্যনির্বাহী সদস্যবৃন্দ", "com.gwm": "সাধারণ কর্মী সদস্যবৃন্দ", "com.fexec": "মহিলা কার্যনির্বাহী সদস্যবৃন্দ", "com.adv": "উপদেষ্টা মণ্ডলী",
  "com.pres": "সভাপতি", "com.sec": "সম্পাদক", "com.tre": "কোষাধ্যক্ষ", "com.vp": "সহ-সভাপতি", "com.name": "নাম লিখুন",
  "thanks.h": "ধন্যবাদ!", "thanks.p": "আপনার আবেদন আমরা পেয়েছি। খুব শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।", "thanks.btn": "প্রথম পাতায় ফিরুন",
  "footer": "সর্বস্বত্ব সংরক্ষিত।"
};

/* ---------- LANGUAGE ---------- */
const getLang = () => { try { return localStorage.getItem("lang") || "en"; } catch (e) { return "en"; } };
function applyLang(lang) {
  document.documentElement.lang = lang === "bn" ? "bn" : "en";
  document.documentElement.classList.toggle("is-bn", lang === "bn");
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (!el.dataset.en) el.dataset.en = el.innerHTML;
    el.innerHTML = lang === "bn" && BN[el.dataset.i18n] ? BN[el.dataset.i18n] : el.dataset.en;
  });
  const btn = document.getElementById("lang-btn");
  if (btn) btn.textContent = lang === "bn" ? "English" : "বাংলা";
  renderNotices(lang); renderCountdownNames(lang); renderEvents(lang);
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

/* ---------- THEME ---------- */
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  const b = document.getElementById("theme-btn");
  if (b) { b.textContent = t === "dark" ? "☀️" : "🌙"; b.setAttribute("aria-label", t === "dark" ? "Light mode" : "Dark mode"); }
  try { localStorage.setItem("theme", t); } catch (e) {}
}

/* ---------- NOTICES ---------- */
function renderNotices(lang) {
  const box = document.getElementById("notice-list");
  if (!box) return;
  const bn = lang === "bn";
  box.innerHTML = NOTICES.map(n => {
    const detail = n.detail ? `<small class="detail">${bn ? n.detail.bn : n.detail.en}</small>` : "";
    const dl = n.file ? `<a class="dl" href="${n.file}" download>⬇ ${bn ? "ডাউনলোড করুন (PDF)" : "Download PDF"}</a>` : "";
    return `<li><span>📌 ${bn ? n.bn : n.en}</span>${detail}${dl}</li>`;
  }).join("");
}


/* ---------- EVENTS LIST (built from PUJAS above) ---------- */
const fmtDate = (d, lang, o) => new Date(d + "T00:00:00+05:30")
  .toLocaleDateString(lang === "bn" ? "bn-IN" : "en-IN", Object.assign({ timeZone: "Asia/Kolkata" }, o));
function renderEvents(lang) {
  const html = PUJAS.map(p => {
    const name = lang === "bn" ? p.bn : p.en;
    if (!p.date) {
      return `<article class="event"><time><span>${lang === "bn" ? "তারিখ" : "Date"}</span><br><b>${lang === "bn" ? "ঘোষণা হবে" : "TBA"}</b></time>
        <div class="ev-body"><h3>${name}</h3><p>${lang === "bn" ? "তারিখ পরে জানানো হবে।" : "Date to be announced."}</p></div></article>`;
    }
    const month = fmtDate(p.date, lang, { month: "short" });
    const day = fmtDate(p.date, lang, { day: "numeric" }) + (p.end ? "–" + fmtDate(p.end, lang, { day: "numeric" }) : "");
    const full = p.end
      ? fmtDate(p.date, lang, { weekday: "long", day: "numeric", month: "long" }) + " – " + fmtDate(p.end, lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" })
      : fmtDate(p.date, lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const when = p.time ? " · " + new Date("2000-01-01T" + p.time + ":00").toLocaleTimeString(lang === "bn" ? "bn-IN" : "en-IN", { hour: "numeric", minute: "2-digit", hour12: true }) : "";
    const note = p.days ? `<details class="days"><summary>${lang === "bn" ? "সব তারিখ দেখুন" : "Show all dates"}</summary><ul>` +
      p.days.map(d => `<li><span>${lang === "bn" ? d.bn : d.en}</span><b>${fmtDate(d.date, lang, { weekday: "short", day: "numeric", month: "short" })}</b></li>`).join("") +
      `</ul></details>` : "";
    const cd = `<div class="cd-time" data-target="${p.date}T${p.time || "00:00"}:00+05:30">
        <div><b class="d">0</b><span>${lang === "bn" ? "দিন" : "days"}</span></div>
        <div><b class="h">0</b><span>${lang === "bn" ? "ঘণ্টা" : "hours"}</span></div>
        <div><b class="m">0</b><span>${lang === "bn" ? "মিনিট" : "min"}</span></div>
        <div><b class="s">0</b><span>${lang === "bn" ? "সেকেন্ড" : "sec"}</span></div></div>`;
    return `<article class="event"><time><span>${month}</span><br><b>${day}</b></time><div class="ev-body"><h3>${name}</h3><p>${full}${when}</p>${note}</div>${cd}</article>`;
  }).join("");
  document.querySelectorAll(".events").forEach(el => el.innerHTML = html);
}

/* ---------- COUNTDOWN ---------- */
function renderCountdownNames(lang) {}
function buildCountdown() {
  const tick = () => {
    const now = Date.now();
    document.querySelectorAll(".cd-time[data-target]").forEach(el => {
      const target = new Date(el.dataset.target).getTime();
      let diff = Math.max(0, target - now);
      const d = Math.floor(diff / 864e5); diff %= 864e5;
      const h = Math.floor(diff / 36e5); diff %= 36e5;
      const m = Math.floor(diff / 6e4), s = Math.floor((diff % 6e4) / 1e3);
      el.querySelector(".d").textContent = d; el.querySelector(".h").textContent = h;
      el.querySelector(".m").textContent = m; el.querySelector(".s").textContent = s;
    });
  };
  tick(); setInterval(tick, 1000);
}

/* ---------- START ---------- */
document.addEventListener("DOMContentLoaded", () => {
  buildCountdown();
  applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  applyLang(getLang());
  document.getElementById("lang-btn")?.addEventListener("click", () => applyLang(getLang() === "bn" ? "en" : "bn"));
  document.getElementById("theme-btn")?.addEventListener("click", () =>
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
  const links = { facebook: ".soc-fb" };
  Object.entries(links).forEach(([k, sel]) => document.querySelectorAll(sel).forEach(a => {
    a.href = SOCIAL[k];
    if (SOCIAL[k] !== "#") { a.target = "_blank"; a.rel = "noopener"; }
  }));
});
