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

  const NOTHING_PHRASES = [
    "Still nothing.",
    "Wow, impressive nothing.",
    "You're doing great (by doing nothing).",
    "Still nothing. Perfect.",
    "That’s peak inactivity.",
    "Achievement unlocked: none.",
    "Nothing happened. Nailed it.",
  ];
  let phraseIndex = 0;

  let busy = false;
  btn?.addEventListener("click", () => {
    if (busy) return;
    busy = true;
    const message = NOTHING_PHRASES[phraseIndex % NOTHING_PHRASES.length];
    phraseIndex += 1;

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
        result.textContent = message;
        result.hidden = false;
        requestAnimationFrame(() => result.classList.add("is-visible"));
      }
      busy = false;
    }, delay);
  });

  /* Un solo dialog per Free / Premium / Elite */
  const planPopup = document.getElementById("plan-popup");
  const planMsg = document.getElementById("plan-popup-msg");
  const planClose = document.getElementById("plan-popup-close");
  let planReturnFocus = null;

  function openPlanPopup(message, dismissLabel, returnFocusEl) {
    if (!planMsg || !planClose || !planPopup) return;
    planMsg.textContent = message;
    planClose.textContent = dismissLabel;
    planReturnFocus = returnFocusEl ?? null;
    planPopup.showModal();
    window.requestAnimationFrame(() => planClose.focus());
  }

  function closePlanPopup() {
    if (!planPopup?.open) return;
    planPopup.close();
  }

  planPopup?.addEventListener("click", (e) => {
    if (e.target === planPopup) closePlanPopup();
  });

  planPopup?.addEventListener("close", () => {
    planReturnFocus?.focus({ preventScroll: true });
    planReturnFocus = null;
  });

  const btnGoPremium = document.getElementById("btn-go-premium");
  const btnStartFree = document.getElementById("btn-start-free");
  const btnJoinElite = document.getElementById("btn-join-elite");

  const FREE_MESSAGES = [
    "You already had nothing. Now it’s official paperwork.",
    "Welcome aboard. Your account has 0 new features—and we’re proud of that.",
    "Free trial started: infinite nothing, no credit card, no point.",
    "Success! We saved your preferences. They were empty anyway.",
    "You’re in. Statistically identical to not signing up.",
  ];
  const FREE_DISMISS = [
    "Makes sense",
    "I’ll take it",
    "Obviously",
    "Neat",
    "Fair enough",
  ];
  let freeMsgI = 0;
  let freeDismissI = 0;

  const ELITE_MESSAGES = [
    "Welcome to the elite. We also do nothing—just with more confidence.",
    "You’ve unlocked peak nothingness. Your aura is now billing hourly.",
    "VIP access granted: the same void, but you can nod knowingly.",
    "The inner circle is a donut. You made it to the hole.",
    "Your resume just gained a bullet point that means absolutely nothing.",
    "Elite status confirmed. Moral superiority is non-contractual but implied.",
  ];
  const ELITE_DISMISS = [
    "I knew it",
    "Obviously",
    "Thank me",
    "Peak",
    "As expected",
  ];
  let eliteMsgI = 0;
  let eliteDismissI = 0;

  btnStartFree?.addEventListener("click", () => {
    openPlanPopup(
      FREE_MESSAGES[freeMsgI++ % FREE_MESSAGES.length],
      FREE_DISMISS[freeDismissI++ % FREE_DISMISS.length],
      btnStartFree
    );
  });

  btnGoPremium?.addEventListener("click", () => {
    openPlanPopup(
      "Congratulations, you upgraded nothing.",
      "Thanks, I guess",
      btnGoPremium
    );
  });

  btnJoinElite?.addEventListener("click", () => {
    openPlanPopup(
      ELITE_MESSAGES[eliteMsgI++ % ELITE_MESSAGES.length],
      ELITE_DISMISS[eliteDismissI++ % ELITE_DISMISS.length],
      btnJoinElite
    );
  });
})();
