/* NEXA MINE entry ad. The button starts a 10-second load, then opens the desk. */
(function () {
  const I = window.NEXA_I18N;
  const WAIT_MS = 10000;

  function bootLocale() {
    I.fillSelect();
    I.apply(I.savedLang() || I.pickBrowser() || "en");
    I.detectLocale().then((loc) => {
      if (!I.isManual()) I.apply(loc.lang || "en");
    }).catch(() => {
      if (!I.isManual()) I.apply(I.pickBrowser());
    });
  }

  function startLoad() {
    const btn = document.getElementById("adEnter");
    const panel = document.getElementById("adLoad");
    const count = document.getElementById("adCount");
    const bar = document.getElementById("adBar");
    if (!btn || !panel || btn.disabled) return;
    btn.disabled = true;
    panel.classList.add("is-on");
    panel.setAttribute("aria-hidden", "false");
    const started = Date.now();
    const tick = () => {
      const elapsed = Date.now() - started;
      const left = Math.max(0, Math.ceil((WAIT_MS - elapsed) / 1000));
      if (count) count.textContent = String(left);
      if (bar) bar.style.width = Math.min(100, (elapsed / WAIT_MS) * 100).toFixed(1) + "%";
      if (elapsed >= WAIT_MS) {
        window.location.href = "home.html";
        return;
      }
      window.setTimeout(tick, 200);
    };
    tick();
  }

  document.getElementById("adEnter").addEventListener("click", startLoad);
  bootLocale();
})();
