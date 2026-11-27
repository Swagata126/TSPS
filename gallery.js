document.addEventListener("DOMContentLoaded", () => {
  /* Tabs */
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".panel");
  function showTab(name) {
    tabs.forEach(t => { const on = t.dataset.tab === name; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
    panels.forEach(p => p.classList.toggle("active", p.id === name));
  }
  tabs.forEach(t => t.addEventListener("click", () => { showTab(t.dataset.tab); history.replaceState(null, "", "#" + t.dataset.tab); }));
  if (location.hash === "#videos") showTab("videos");

  /* Photos: hide broken images behind a placeholder */
  document.querySelectorAll(".photo img").forEach(img =>
    img.addEventListener("error", () => img.closest(".photo").classList.add("missing")));

  /* Lightbox */
  const items = [...document.querySelectorAll(".photo")];
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector("figcaption");
  let idx = 0;
  function open(i) {
    idx = (i + items.length) % items.length;
    const el = items[idx];
    lbImg.src = el.querySelector("img").src;
    lbImg.alt = el.dataset.caption;
    lbCap.textContent = el.dataset.caption;
    lb.classList.toggle("no-img", el.classList.contains("missing"));
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  items.forEach((el, i) => el.addEventListener("click", () => open(i)));
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", () => open(idx - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => open(idx + 1));
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") open(idx - 1);
    if (e.key === "ArrowRight") open(idx + 1);
  });

  /* Videos: load player only when clicked */
  document.querySelectorAll(".video").forEach(card => {
    const thumb = card.querySelector(".thumb");
    const yt = card.dataset.youtube;
    if (yt && !yt.startsWith("YOUR_")) thumb.style.backgroundImage = `url(https://img.youtube.com/vi/${yt}/hqdefault.jpg)`;
    thumb.addEventListener("click", () => {
      let player;
      if (yt) {
        player = document.createElement("iframe");
        player.src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`;
        player.allow = "autoplay; encrypted-media; picture-in-picture";
        player.allowFullscreen = true;
        player.title = card.querySelector("h3").textContent;
      } else {
        player = document.createElement("video");
        player.src = card.dataset.file;
        player.controls = true; player.autoplay = true; player.playsInline = true;
      }
      thumb.replaceWith(player);
    });
  });
});
