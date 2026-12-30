/* NEXA MINE Safari gate. Real Safari skips this notice.
   Other browsers try Safari first, then keep a dialog that cannot close itself. */
(function () {
  const I = window.NEXA_I18N;

  function isSafari() {
    const ua = navigator.userAgent || "";
    if (/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|Chrome|Chromium|Edg\/|EdgA|Firefox|Android|MicroMessenger|QQ\/|Weibo|UCBrowser|FBAV|FBAN|Instagram|Line\/|Twitter|GSA\/|DuckDuckGo|YaBrowser|SamsungBrowser|MQQBrowser/i.test(ua)) {
      return false;
    }
    return /AppleWebKit/i.test(ua) && /Safari/i.test(ua) && /Version\//i.test(ua);
  }

  function isIOS() {
    const ua = navigator.userAgent || "";
    return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  function safariAddress() {
    const proto = location.protocol === "http:" ? "http" : "https";
    return "x-safari-" + proto + "://" + location.host + location.pathname + location.search + location.hash;
  }

  function openSafari() {
    if (!isIOS()) return;
    window.location.href = safariAddress();
  }

  function fillGateLang(gate) {
    const sel = gate.querySelector("#safariLangSelect");
    if (!sel || !I || !I.LANGS) return;
    sel.innerHTML = I.LANGS.map((lang) => '<option value="' + lang.code + '">' + lang.native + "</option>").join("");
    sel.value = I.current();
    sel.addEventListener("change", () => {
      const pageSel = document.getElementById("langSelect");
      if (pageSel) {
        pageSel.value = sel.value;
        pageSel.dispatchEvent(new Event("change"));
      } else if (I.apply) {
        I.apply(sel.value);
      }
    });
  }

  function mount() {
    if (document.getElementById("safariGate")) return document.getElementById("safariGate");
    const gate = document.createElement("div");
    gate.id = "safariGate";
    gate.className = "safari-gate";
    gate.hidden = true;
    gate.setAttribute("aria-hidden", "true");
    gate.innerHTML =
      '<img class="safari-gate-bg" src="images/racks-mirabel.jpg" alt="" />' +
      '<div class="safari-gate-shade"></div>' +
      '<div class="safari-frame" role="dialog" aria-modal="true" aria-labelledby="safariTitle">' +
        '<div class="safari-head">' +
          '<div class="safari-brand-row">' +
            '<span class="safari-mark">NX</span>' +
            '<span class="safari-brand-text"><strong>NEXA MINE</strong><em>SAFARI</em></span>' +
          "</div>" +
          '<select id="safariLangSelect" class="safari-lang" aria-label="Language"></select>' +
        "</div>" +
        '<h2 id="safariTitle" data-i18n="safariTitle">Open this page in Safari</h2>' +
        '<p data-i18n="safariLead">Opening this page in Safari makes the desk easier to use and shows the fuller color view.</p>' +
        '<p data-i18n="safariNote">After this page is opened in Safari, the site runs normally.</p>' +
        '<button class="safari-open" id="safariOpen" type="button" data-i18n="safariOpen">Open in Safari</button>' +
      "</div>";
    document.body.appendChild(gate);
    gate.querySelector("#safariOpen").addEventListener("click", openSafari);
    fillGateLang(gate);
    return gate;
  }

  function lockPage(on) {
    document.documentElement.classList.toggle("safari-lock", on);
    document.body.classList.toggle("safari-lock", on);
  }

  function showGate() {
    const gate = mount();
    gate.hidden = false;
    gate.classList.add("is-on");
    gate.setAttribute("aria-hidden", "false");
    lockPage(true);
    if (I && I.apply) I.apply(I.current());
    const btn = document.getElementById("safariOpen");
    if (btn) btn.focus();
  }

  function hideGate() {
    const gate = document.getElementById("safariGate");
    if (!gate) return;
    gate.classList.remove("is-on");
    gate.hidden = true;
    gate.setAttribute("aria-hidden", "true");
    lockPage(false);
  }

  document.addEventListener("nexa:lang", () => {
    const sel = document.getElementById("safariLangSelect");
    if (sel && I) sel.value = I.current();
  });

  document.addEventListener("keydown", (event) => {
    const gate = document.getElementById("safariGate");
    if (!gate || gate.hidden) return;
    if (event.key === "Escape" || event.key === "Esc") {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  if (isSafari()) {
    hideGate();
    return;
  }

  showGate();
  openSafari();
})();
