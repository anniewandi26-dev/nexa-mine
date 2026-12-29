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
        '<div class="safari-chrome" aria-hidden="true">' +
          '<span class="safari-dot"></span><span class="safari-dot"></span><span class="safari-dot"></span>' +
          '<span class="safari-brand">NEXA MINE</span>' +
        "</div>" +
        '<div class="safari-shots">' +
          '<figure><img src="images/hero-farm.jpg" alt="" /><figcaption data-i18n="safariShotHall">Mining hall</figcaption></figure>' +
          '<figure><img src="images/avalon-821.jpg" alt="" /><figcaption data-i18n="safariShotMiner">Air miner</figcaption></figure>' +
          '<figure><img src="images/hashboard.jpg" alt="" /><figcaption data-i18n="safariShotBoard">Hashboard</figcaption></figure>' +
        "</div>" +
        '<div class="safari-body">' +
          '<p class="safari-kicker" data-i18n="heroKicker">On-chain first · hardware second · electricity always</p>' +
          '<h2 id="safariTitle" data-i18n="safariTitle">Open this page in Safari</h2>' +
          '<p data-i18n="safariLead">Opening this page in Safari makes the desk easier to use and shows the fuller color view.</p>' +
          '<p data-i18n="safariNote">After this page is opened in Safari, the site runs normally.</p>' +
          '<ul class="safari-mine">' +
            '<li data-i18n="safariMineNet">Read network hashrate, difficulty, and the next halving before pricing a machine.</li>' +
            '<li data-i18n="safariMinePower">Electricity price decides whether a miner is a business or a heater.</li>' +
            '<li data-i18n="safariMineRisk">The photos are real mines and machines. Mining can lose money.</li>' +
          "</ul>" +
          '<p class="safari-help" data-i18n="safariHelp">If Safari does not open by itself, use the button below. This window does not close on its own.</p>' +
          '<button class="btn" id="safariOpen" type="button" data-i18n="safariOpen">Open in Safari</button>' +
        "</div>" +
      "</div>";
    document.body.appendChild(gate);
    gate.querySelector("#safariOpen").addEventListener("click", openSafari);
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
