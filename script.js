(function () {
  "use strict";

  const btn = document.getElementById("btn-nothing");
  const label = btn?.querySelector(".btn__label");
  const loader = btn?.querySelector(".btn__loader");
  const result = document.getElementById("cta-result");
  const timeEl = document.getElementById("time-wasted");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Tempo “perso” sulla pagina */
  const start = performance.now();
  function formatDuration(ms) {
    const s = Math.floor(ms / 1000);
    if (s < 60) return s + "s";
    const m = Math.floor(s / 60);
    const rs = s % 60;
    if (m < 60) return m + "m " + rs + "s";
    const h = Math.floor(m / 60);
    const rm = m % 60;
    return h + "h " + rm + "m";
  }

  function tickTime() {
    if (timeEl) {
      timeEl.textContent = formatDuration(performance.now() - start);
    }
  }
  tickTime();
  setInterval(tickTime, 100);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");

  if (reduceMotion) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    reveals.forEach((el) => io.observe(el));
  }

  let busy = false;
  btn?.addEventListener("click", () => {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    btn.setAttribute("aria-busy", "true");
    if (label) label.hidden = true;
    if (loader) loader.hidden = false;
    if (result) {
      result.hidden = true;
      result.textContent = "";
      result.classList.remove("is-visible");
    }

    const delay = 1800 + Math.random() * 700;
    window.setTimeout(() => {
      if (loader) loader.hidden = true;
      if (label) label.hidden = false;
      btn.disabled = false;
      btn.setAttribute("aria-busy", "false");
      if (result) {
        result.textContent = "Still nothing. Perfect.";
        result.hidden = false;
        requestAnimationFrame(() => result.classList.add("is-visible"));
      }
      busy = false;
    }, delay);
  });
})();
