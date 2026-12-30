/* NEXA MINE entry ad. The button starts a 10-second load, then opens the desk. */
(function () {
  const I = window.NEXA_I18N;
  const WAIT_MS = 10000;
  let entered = false;

  function bootLocale() {
    I.fillSelect();
    I.apply(I.savedLang() || I.pickBrowser() || "en");
    I.detectLocale().then((loc) => {
      if (!I.isManual()) I.apply(loc.lang || "en");
    }).catch(() => {
      if (!I.isManual()) I.apply(I.pickBrowser());
    });
  }

  function enterDesk() {
    if (entered) return;
    entered = true;
    if (document.getElementById("tpl-home")) {
      const next = location.pathname + location.search + "#home";
      try { history.replaceState(null, "", next); } catch (err) {}
      location.reload();
      window.setTimeout(function () {
        if (document.getElementById("adEnter")) {
          location.replace(location.pathname + "?open=1#home");
        }
      }, 800);
      return;
    }
    location.href = "home.html";
    window.setTimeout(function () {
      if (document.getElementById("adEnter")) location.replace("home.html");
    }, 800);
  }

  function startLoad() {
    const btn = document.getElementById("adEnter");
    const panel = document.getElementById("adLoad");
    const bar = document.getElementById("adBar");
    if (!btn || !panel || btn.disabled) return;
    btn.disabled = true;
    panel.classList.add("is-on");
    panel.setAttribute("aria-hidden", "false");
    const started = Date.now();
    const tick = () => {
      const elapsed = Date.now() - started;
      if (bar) bar.style.width = Math.min(100, (elapsed / WAIT_MS) * 100).toFixed(1) + "%";
      if (elapsed >= WAIT_MS) {
        enterDesk();
        return;
      }
      window.setTimeout(tick, 200);
    };
    tick();
    window.setTimeout(enterDesk, WAIT_MS);
  }

  document.getElementById("adEnter").addEventListener("click", startLoad);
  bootLocale();
})();
