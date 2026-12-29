/* NEXA MINE · live data engine, calculators, simulators, and page rendering */
(function () {
  const D = window.NEXA_DATA;
  const I = window.NEXA_I18N;
  const TIMEOUT = 8000;
  const HALVING = 1050000;
  const HOUR_MS = 60 * 60 * 1000;
  const TWO32 = 4294967296;
  const FLEET = 8;
  const AI_LINES = ["opsAiTemp", "opsAiReject", "opsAiFan", "opsAiShare"];

  const state = {
    live: false,
    sources: { hashrate: false, height: false, pools: false, price: false, fees: false },
    tipTime: null,
    blocks: [],
    adjustment: null,
    mempool: null,
    chainLive: false,
    chainStale: false,
    chainUpdatedAt: null,
    height: D.SNAPSHOT.height,
    hashrateHs: D.SNAPSHOT.hashrateHs,
    difficulty: D.SNAPSHOT.difficulty,
    hashrates: D.SNAPSHOT.hashrates.slice(),
    pools: D.SNAPSHOT.pools.slice(),
    poolBlocks: D.SNAPSHOT.poolBlocks,
    prices: Object.assign({}, D.SNAPSHOT.prices),
    fees: Object.assign({}, D.SNAPSHOT.fees),
    kas: Object.assign({}, D.SNAPSHOT.kas),
    ltc: Object.assign({}, D.SNAPSHOT.ltc),
    doge: Object.assign({}, D.SNAPSHOT.doge),
    alph: Object.assign({}, D.SNAPSHOT.alph),
    avgRewardBtc: D.SNAPSHOT.avgRewardBtc || 3.125,
    avgFeeBtc: D.SNAPSHOT.avgFeeBtc || 0,
    updatedAt: null,
    nextRefreshAt: null,
    stale: false,
    currency: "USD",
    country: "",
    kwh: 0.07,
    filter: "all",
    diy: [],
    simTimer: null,
    simTick: null,
    simUnit: "TH/s",
    simAlgo: "sha256",
    simCooling: "air",
    simShares: 0,
    simRejects: 0,
    simStale: 0,
    simHw: 0,
    simCoins: 0,
    simBlocks: 0,
    simTemp: 26,
    simFan: 0,
    simLiveHs: 0,
    simKwhUsed: 0,
    simStartedAt: 0,
    simShareDiff: 0,
    simNonce: "--------",
    simHist: [],
    simAi: 0,
    simAccess: "",
    simBooted: false
  };

  const $ = (id) => document.getElementById(id);
  const t = (k) => I.t(k);

  function withTimeout(promise, ms) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("timeout")), ms);
      promise.then((v) => { clearTimeout(timer); resolve(v); }, (e) => { clearTimeout(timer); reject(e); });
    });
  }

  async function fetchJson(url) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
    try {
      const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchText(url) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
    try {
      const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return (await res.text()).trim();
    } finally {
      clearTimeout(timer);
    }
  }

  function eh(hs) { return hs / 1e18; }
  function diffT(d) { return d / 1e12; }
  function money(usd, digits) {
    const v = Number(usd) || 0;
    const d = digits == null ? (Math.abs(v) >= 100 ? 0 : 2) : digits;
    try {
      return new Intl.NumberFormat(document.documentElement.lang || "en", {
        style: "currency", currency: "USD", maximumFractionDigits: d
      }).format(v);
    } catch (e) {
      return "USD " + v.toFixed(d);
    }
  }
  function num(n, d) {
    return new Intl.NumberFormat(document.documentElement.lang || "en", {
      maximumFractionDigits: d == null ? 2 : d
    }).format(n);
  }

  function toHs(value, unit) {
    const v = Number(value) || 0;
    if (unit === "GH" || unit === "GH/s") return v * 1e9;
    if (unit === "PH" || unit === "PH/s") return v * 1e15;
    return v * 1e12;
  }

  function blockRewardBtc() {
    return state.avgRewardBtc || 3.125;
  }

  function btcPerDay(hashHs) {
    const diff = state.difficulty;
    if (!diff || !hashHs) return 0;
    return (hashHs * 86400) / (diff * TWO32) * blockRewardBtc();
  }

  function minerHashHs(miner) {
    if (!miner) return 0;
    if (String(miner.unit).indexOf("GH") === 0) return miner.hashrate * 1e9;
    if (String(miner.unit).indexOf("PH") === 0) return miner.hashrate * 1e15;
    return miner.hashrate * 1e12;
  }

  function coinRevenueUsd(miner) {
    const up = 1;
    if (miner.algo === "sha256") {
      const hs = miner.unit.indexOf("GH") === 0 ? miner.hashrate * 1e9 : miner.hashrate * 1e12;
      return btcPerDay(hs) * state.prices.bitcoin * up;
    }
    if (miner.algo === "scrypt") {
      const hs = miner.hashrate * 1e9;
      const ltc = (hs / state.ltc.hashrateHs) * state.ltc.reward * state.ltc.blocksPerDay;
      const doge = (hs / state.doge.hashrateHs) * state.doge.reward * state.doge.blocksPerDay;
      return ltc * state.prices.litecoin + doge * state.prices.dogecoin;
    }
    if (miner.algo === "kheavyhash") {
      const minerTHs = miner.hashrate;
      const net = state.kas.hashrateTHs;
      const dailyKas = (minerTHs / net) * state.kas.blockReward * state.kas.blocksPerSec * 86400;
      return dailyKas * state.prices.kaspa;
    }
    if (miner.algo === "blake3") {
      return alphDailyUsd(miner);
    }
    return 0;
  }

  function minerPnl(miner, kwh) {
    const gross = coinRevenueUsd(miner);
    const power = (miner.powerW / 1000) * 24 * kwh;
    const net = gross * 0.98 - power;
    const payback = net > 0 ? miner.priceUsd / net : Infinity;
    return { gross, power, net, payback };
  }

  function calcRevenue(coin, hashHs, hashRaw, unit) {
    if (coin === "btc") return btcPerDay(hashHs) * state.prices.bitcoin;
    if (coin === "ltc") {
      const hs = hashHs;
      const ltc = (hs / state.ltc.hashrateHs) * state.ltc.reward * state.ltc.blocksPerDay;
      const doge = (hs / state.doge.hashrateHs) * state.doge.reward * state.doge.blocksPerDay;
      return ltc * state.prices.litecoin + doge * state.prices.dogecoin;
    }
    if (coin === "kas") {
      const th = unit.indexOf("GH") === 0 ? hashRaw / 1000 : unit.indexOf("PH") === 0 ? hashRaw * 1000 : hashRaw;
      return (th / state.kas.hashrateTHs) * state.kas.blockReward * state.kas.blocksPerSec * 86400 * state.prices.kaspa;
    }
    if (coin === "alph") {
      return (hashHs / state.alph.hashrateHs) * state.alph.dailyIssuance * state.prices.alephium;
    }
    return 0;
  }

  async function fetchLiveBlockchainData() {
    const jobs = {
      hashrate: fetchJson("https://mempool.space/api/v1/mining/hashrate/1m"),
      height: fetchText("https://mempool.space/api/blocks/tip/height"),
      pools: fetchJson("https://mempool.space/api/v1/mining/pools/1w"),
      price: fetchJson("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,litecoin,dogecoin,kaspa,alephium&vs_currencies=usd"),
      fees: fetchJson("https://mempool.space/api/v1/fees/recommended"),
      kasHash: fetchJson("https://api.kaspa.org/info/hashrate"),
      kasReward: fetchJson("https://api.kaspa.org/info/blockreward"),
      ltc: fetchJson("https://api.blockchair.com/litecoin/stats"),
      doge: fetchJson("https://api.blockchair.com/dogecoin/stats"),
      alph: fetchJson("https://backend.mainnet.alephium.org/infos/supply"),
      alphHash: fetchJson("https://node.mainnet.alephium.org/infos/current-hashrate"),
      reward: fetchJson("https://mempool.space/api/v1/mining/reward-stats/144")
    };

    const keys = Object.keys(jobs);
    const settled = await Promise.allSettled(keys.map((k) => withTimeout(jobs[k], TIMEOUT + 200)));
    const got = {};
    keys.forEach((k, i) => { got[k] = settled[i].status === "fulfilled" ? settled[i].value : null; });

    if (got.hashrate && got.hashrate.currentHashrate) {
      state.hashrateHs = Number(got.hashrate.currentHashrate);
      state.difficulty = Number(got.hashrate.currentDifficulty) || state.difficulty;
      if (Array.isArray(got.hashrate.hashrates) && got.hashrate.hashrates.length) {
        state.hashrates = got.hashrate.hashrates;
      }
      state.sources.hashrate = true;
    }
    if (got.height && /^\d+$/.test(got.height)) {
      state.height = Number(got.height);
      state.sources.height = true;
    }
    if (got.pools && Array.isArray(got.pools.pools)) {
      state.pools = got.pools.pools.map((p) => ({ name: p.name, blockCount: p.blockCount }));
      state.poolBlocks = got.pools.blockCount || state.pools.reduce((s, p) => s + p.blockCount, 0);
      state.sources.pools = true;
    }
    if (got.price && got.price.bitcoin && got.price.bitcoin.usd) {
      state.prices = {
        bitcoin: got.price.bitcoin.usd,
        litecoin: got.price.litecoin ? got.price.litecoin.usd : state.prices.litecoin,
        dogecoin: got.price.dogecoin ? got.price.dogecoin.usd : state.prices.dogecoin,
        kaspa: got.price.kaspa ? got.price.kaspa.usd : state.prices.kaspa,
        alephium: got.price.alephium ? got.price.alephium.usd : state.prices.alephium
      };
      state.sources.price = true;
    }
    if (got.fees && got.fees.fastestFee != null) {
      state.fees = got.fees;
      state.sources.fees = true;
    }
    if (got.kasHash && got.kasHash.hashrate) state.kas.hashrateTHs = Number(got.kasHash.hashrate);
    if (got.kasReward && got.kasReward.blockreward) state.kas.blockReward = Number(got.kasReward.blockreward);
    if (got.ltc && got.ltc.data) {
      state.ltc.hashrateHs = Number(got.ltc.data.hashrate_24h) || state.ltc.hashrateHs;
      state.ltc.difficulty = Number(got.ltc.data.difficulty) || state.ltc.difficulty;
    }
    if (got.doge && got.doge.data) {
      state.doge.hashrateHs = Number(got.doge.data.hashrate_24h) || state.doge.hashrateHs;
    }
    if (Array.isArray(got.alph) && got.alph.length >= 2) {
      const a = Number(got.alph[0].total);
      const b = Number(got.alph[1].total);
      if (a > b) state.alph.dailyIssuance = (a - b) / 1e18;
    }
    if (got.alphHash && got.alphHash.hashrate) {
      const raw = String(got.alphHash.hashrate);
      const n = parseFloat(raw);
      if (n > 0) state.alph.hashrateHs = /MH\/s/i.test(raw) ? n * 1e6 : n;
    }
    if (got.reward && got.reward.totalReward && got.reward.endBlock && got.reward.startBlock) {
      const blocks = Number(got.reward.endBlock) - Number(got.reward.startBlock) + 1;
      if (blocks > 0) {
        state.avgRewardBtc = Number(got.reward.totalReward) / blocks / 1e8;
        state.avgFeeBtc = Number(got.reward.totalFee || 0) / blocks / 1e8;
      }
    }
    const coreLive = !!(got.hashrate && got.hashrate.currentHashrate && got.height && /^\d+$/.test(got.height) && got.price && got.price.bitcoin);
    if (coreLive) {
      state.live = true;
      state.stale = false;
      state.updatedAt = Date.now();
      state.sources.hashrate = true;
      state.sources.height = true;
      state.sources.price = true;
    } else if (state.updatedAt) {
      state.stale = true;
    } else {
      state.live = false;
      state.stale = false;
    }
    state.nextRefreshAt = Date.now() + HOUR_MS;
    setLivePill();
    renderAll();
    return state.live;
  }

  function setLivePill() {
    const pill = $("livePill");
    const label = $("liveLabel");
    if (!pill || !label) return;
    pill.classList.toggle("is-live", state.live);
    pill.classList.toggle("is-snap", !state.live);
    label.textContent = state.stale ? t("liveStale") : state.live ? t("liveOn") : t("liveSnap");
  }

  function clockText(ms) {
    if (!ms) return "—";
    return new Date(ms).toLocaleString(document.documentElement.lang || "en", { hour12: false });
  }

  function renderSyncBar() {
    const bar = $("syncBar");
    if (!bar) return;
    const nextMin = state.nextRefreshAt ? Math.max(0, Math.round((state.nextRefreshAt - Date.now()) / 60000)) : 60;
    const source = state.live ? (state.stale ? t("syncStale") : t("syncLive")) : t("syncSnap");
    bar.innerHTML = `<span>${source}</span><span>${t("lastSync")}: ${clockText(state.updatedAt || Date.parse(D.SNAPSHOT.capturedAt))}</span><span>${t("nextSync")}: ${nextMin} ${t("minutes")}</span><span>${t("refreshHour")}</span>`;
  }

  function metric(label, value, sub) {
    return `<div class="metric"><div class="label">${label}</div><div class="value">${value}</div><div class="sub">${sub || ""}</div></div>`;
  }

  function renderTicker() {
    if (!$("ticker")) { renderSyncBar(); return; }
    const remain = Math.max(0, HALVING - state.height);
    const days = remain * 10 / 1440;
    $("ticker").innerHTML = [
      metric(t("mHash"), num(eh(state.hashrateHs), 2) + " EH/s", state.sources.hashrate ? "mempool.space" : "snapshot"),
      metric(t("mDiff"), num(diffT(state.difficulty), 2) + " T", state.sources.hashrate ? "live" : "snapshot"),
      metric(t("mHeight"), num(state.height, 0), "tip"),
      metric(t("mBlocks"), num(remain, 0), t("mHalve") + " @ " + num(HALVING, 0)),
      metric(t("mDays"), num(days, 1), t("days")),
      metric(t("mIssue"), num(blockRewardBtc() * 144, 2) + " BTC", "3.125 + " + num(state.avgFeeBtc, 4) + " fee")
    ].join("");
    renderSyncBar();
  }

  function renderFees() {
    if (!$("feeBar")) return;
    const f = state.fees;
    $("feeBar").innerHTML = [
      ["feeFast", f.fastestFee],
      ["feeHalf", f.halfHourFee],
      ["feeHour", f.hourFee],
      ["dailyIssue", num(blockRewardBtc() * 144, 2) + " BTC / day"]
    ].map((row, i) => `<div class="fee-item"><span>${i < 3 ? t(row[0]) : t("dailyIssue")}</span><b>${i < 3 ? row[1] + " sat/vB" : row[1]}</b></div>`).join("");
  }

  function renderChart() {
    if (!$("hashChart")) return;
    const pts = state.hashrates.map((p) => eh(Number(p.avgHashrate)));
    if (!pts.length) return;
    const w = 720, h = 240, pad = 28;
    const min = Math.min.apply(null, pts) * 0.98;
    const max = Math.max.apply(null, pts) * 1.02;
    const x = (i) => pad + (i * (w - pad * 2)) / Math.max(1, pts.length - 1);
    const y = (v) => h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
    const d = pts.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
    const area = d + ` L ${x(pts.length - 1).toFixed(1)} ${h - pad} L ${x(0).toFixed(1)} ${h - pad} Z`;
    $("hashChart").innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="hashrate chart">
      <rect x="0" y="0" width="${w}" height="${h}" fill="#0b1015"></rect>
      <path d="${area}" fill="rgba(212,168,92,0.16)"></path>
      <path d="${d}" fill="none" stroke="#d4a85c" stroke-width="2.4"></path>
      <text x="${pad}" y="18" fill="#9aa6b2" font-size="12">${num(max, 0)} EH/s</text>
      <text x="${pad}" y="${h - 8}" fill="#9aa6b2" font-size="12">${num(min, 0)} EH/s · ${pts.length}d</text>
    </svg>`;
  }

  function renderPools() {
    if (!$("poolList")) return;
    const total = state.poolBlocks || state.pools.reduce((s, p) => s + p.blockCount, 0) || 1;
    $("poolList").innerHTML = state.pools.slice(0, 10).map((p) => {
      const pct = (p.blockCount / total) * 100;
      return `<div class="pool-row"><span>${p.name}</span><div class="bar"><i style="width:${pct.toFixed(1)}%"></i></div><span>${num(pct, 1)}%</span><span>${p.blockCount} ${t("blocks")}</span></div>`;
    }).join("");
  }

  function renderPrices() {
    if (!$("pricePills")) return;
    const rows = [
      ["BTC", state.prices.bitcoin],
      ["LTC", state.prices.litecoin],
      ["DOGE", state.prices.dogecoin],
      ["KAS", state.prices.kaspa],
      ["ALPH", state.prices.alephium]
    ];
    $("pricePills").innerHTML = rows.map((r) => `<span>${r[0]} ${money(r[1], r[1] < 1 ? 4 : 2)}</span>`).join("");
  }

  function visibleMiners() {
    return D.MINERS.filter((m) => {
      if (state.filter === "all") return true;
      if (state.filter === "desktop") return m.category === "desktop";
      if (state.filter === "air") return m.category === "air";
      if (state.filter === "hydro") return m.category === "hydro";
      if (state.filter === "scrypt") return m.algo === "scrypt";
      if (state.filter === "kas") return m.algo === "kheavyhash";
      if (state.filter === "alph") return m.algo === "blake3";
      return true;
    });
  }

  function renderFilters() {
    if (!$("hwFilters")) return;
    const items = [
      ["all", "filterAll"], ["desktop", "filterDesk"], ["air", "filterAir"], ["hydro", "filterHydro"],
      ["scrypt", "filterScrypt"], ["kas", "filterKas"], ["alph", "filterAlph"]
    ];
    $("hwFilters").innerHTML = items.map((it) => `<button class="chip${state.filter === it[0] ? " is-on" : ""}" data-filter="${it[0]}" type="button">${t(it[1])}</button>`).join("");
  }

  function photoTag(src, alt, caption, tall) {
    return `<figure><img class="photo${tall ? " tall" : ""}" src="${src}" alt="${alt || ""}" loading="lazy" /><figcaption class="caption">${caption || ""}</figcaption></figure>`;
  }

  function renderMiners() {
    if (!$("minerGrid")) return;
    const kwh = ($("calcKwh") && Number($("calcKwh").value)) || state.kwh;
    $("minerGrid").innerHTML = visibleMiners().map((m) => {
      const pnl = minerPnl(m, kwh);
      const power = (m.powerW / 1000) * 24 * kwh;
      const net = pnl.gross * 0.98 - power;
      const pic = D.PHOTOS.miners[m.id];
      return `<article class="card miner-card">
        ${pic ? photoTag(pic.src, m.name, pic.caption) : ""}
        <div class="meta">${m.brand} · ${m.coins} · ${m.efficiency}</div>
        <h3>${m.name}</h3>
        <div class="spec-row">
          <div><span class="meta">${t("hashLabel")}</span><b>${m.hashrate} ${m.unit}</b></div>
          <div><span class="meta">${t("powerLabel")}</span><b>${num(m.powerW, 0)} W</b></div>
          <div><span class="meta">${t("indicative")}</span><b>${money(m.priceUsd, 0)}</b></div>
        </div>
        <div class="pnl ${net >= 0 ? "pos" : "neg"}">${t("dayNet")}: ${money(net, 2)} · ${t("dayPower")}: ${money(power, 2)}</div>
        <button class="btn small" type="button" data-review="${m.id}">${t("reviewBtn")}</button>
      </article>`;
    }).join("");
  }

  function alphDailyUsd(miner) {
    const minerHs = miner.hashrate * 1e12;
    const share = minerHs / state.alph.hashrateHs;
    return share * state.alph.dailyIssuance * state.prices.alephium;
  }

  function openReview(id) {
    const m = D.MINERS.find((x) => x.id === id);
    if (!m) return;
    const kwh = ($("calcKwh") && Number($("calcKwh").value)) || 0.07;
    const gross = m.algo === "blake3" ? alphDailyUsd(m) : coinRevenueUsd(m);
    const power = (m.powerW / 1000) * 24 * kwh;
    const net = gross * 0.98 - power;
    const pay = net > 0 ? (m.priceUsd / net).toFixed(0) + " " + t("days") : t("never");
    const r = m.review;
    const pic = D.PHOTOS.miners[m.id];
    $("drawerBody").innerHTML = `
      <h2>${m.name}</h2>
      ${pic ? photoTag(pic.src, m.name, pic.caption, true) : ""}
      ${m.category === "desktop"
        ? photoTag("images/usb-miners.jpg", "Real USB Bitcoin miners", "Real USB Bitcoin miners on a hub. Desktop reference photo, not this exact board.")
        : photoTag("images/hashboard.jpg", "Real Antminer hashboard", "Real Antminer S9 hashboard with heatsinks and ASIC packages. John McMaster, CC BY 4.0. Inspection reference, not this exact model's board.")}
      <p class="meta">${m.brand} · ${m.hashrate} ${m.unit} · ${m.powerW} W · ${m.efficiency} · ${m.noiseDb} dB · ${m.voltage}</p>
      <div class="review-block"><h3>${t("powerReq")}</h3><p>${r.power}</p></div>
      <div class="review-block"><h3>${t("chips")}</h3><p>${r.chips}</p></div>
      <div class="review-block"><h3>${t("deploy")}</h3><p>${r.deploy}</p></div>
      <div class="review-block"><h3>${t("prosCons")}</h3>
        <div class="proscons">
          <div><b>${t("pros")}</b><ul>${r.pros.map((x) => `<li>${x}</li>`).join("")}</ul></div>
          <div><b>${t("cons")}</b><ul>${r.cons.map((x) => `<li>${x}</li>`).join("")}</ul></div>
        </div>
      </div>
      <div class="review-block"><h3>${t("livePnl")}</h3>
        <p>${t("dayGross")}: ${money(gross, 2)} · ${t("dayPower")}: ${money(power, 2)} · ${t("dayNet")}: ${money(net, 2)} · ${t("payback")}: ${pay}</p>
        <p class="note">${t("calcNote")}</p>
      </div>
      <div class="review-block"><h3>${t("summary")}</h3><p>${r.summary}</p></div>`;
    $("drawer").classList.add("is-open");
    $("drawerBack").classList.add("is-open");
    $("drawer").setAttribute("aria-hidden", "false");
  }

  function closeReview() {
    if (!$("drawer") || !$("drawerBack")) return;
    $("drawer").classList.remove("is-open");
    $("drawerBack").classList.remove("is-open");
    $("drawer").setAttribute("aria-hidden", "true");
  }

  function renderPlans() {
    if (!$("planGrid")) return;
    $("planGrid").innerHTML = D.PLANS.map((p) => `<article class="card plan">
      ${D.PHOTOS.plans[p.id] ? photoTag(D.PHOTOS.plans[p.id].src, p.title, D.PHOTOS.plans[p.id].caption) : ""}
      <div class="meta">${p.budget}</div>
      <h3>${p.title}</h3>
      <p class="rich">${p.lead}</p>
      <p><b>${t("powerPlan")}</b> — ${p.power}</p>
      <p><b>${t("netPlan")}</b> — ${p.network}</p>
      <p><b>${t("coolPlan")}</b> — ${p.cooling}</p>
      <p><b>${t("costPlan")}</b> — ${p.costs}</p>
    </article>`).join("");
  }

  function diyTotals() {
    const kwh = Number($("diyKwh").value) || 0.07;
    let capex = 0, watts = 0, gross = 0;
    const lines = state.diy.map((row) => {
      const m = D.MINERS.find((x) => x.id === row.id);
      const g = (m.algo === "blake3" ? alphDailyUsd(m) : coinRevenueUsd(m)) * row.qty;
      capex += m.priceUsd * row.qty;
      watts += m.powerW * row.qty;
      gross += g;
      return { m, qty: row.qty, g };
    });
    const monthlyPower = (watts / 1000) * 24 * 30 * kwh;
    const monthlyNet = gross * 0.98 * 30 - monthlyPower;
    return { lines, capex, watts, monthlyPower, monthlyNet, kwh };
  }

  function renderDiy() {
    if (!$("diyLines")) return;
    if ($("diyMiner") && !$("diyMiner").options.length) {
      $("diyMiner").innerHTML = D.MINERS.map((m) => `<option value="${m.id}">${m.name}</option>`).join("");
    }
    const tot = diyTotals();
    $("diyLines").innerHTML = tot.lines.map((row, i) => `<div class="diy-line"><span>${row.qty} × ${row.m.name}</span><span>${money(row.m.priceUsd * row.qty, 0)}</span><button class="btn ghost small" data-diy-del="${i}" type="button">${t("remove")}</button></div>`).join("") || `<p class="meta">${t("emptyDiy")}</p>`;
    $("diyStats").innerHTML = [
      metric(t("capex"), money(tot.capex, 0), tot.lines.length + " lines"),
      metric(t("monthlyPower"), money(tot.monthlyPower, 0), num(tot.watts / 1000, 2) + " kW"),
      metric(t("monthlyNet"), money(tot.monthlyNet, 0), t("model30")),
      metric(t("dayGross"), money(tot.lines.reduce((s, r) => s + r.g, 0), 2), t("beforePower"))
    ].join("");
    $("diyPreview").textContent = buildExport(tot);
  }

  function buildExport(tot) {
    const rows = tot.lines.map((r) => `- ${r.qty} × ${r.m.name} | ${r.m.hashrate} ${r.m.unit} | ${r.m.powerW * r.qty} W | ${money(r.m.priceUsd * r.qty, 0)}`).join("\n");
    return [
      t("exportHead"),
      "Generated: " + new Date().toISOString(),
      "BTC " + state.prices.bitcoin + " USD · source " + (state.live ? "LIVE" : "SNAPSHOT"),
      "Electricity: $" + tot.kwh + "/kWh",
      "",
      rows || "(empty)",
      "",
      "Capex: " + money(tot.capex, 0),
      "Monthly power: " + money(tot.monthlyPower, 0),
      "Estimated monthly net: " + money(tot.monthlyNet, 0),
      "",
      t("calcNote")
    ].join("\n");
  }

  function currentCalc() {
    const coin = $("calcCoin").value;
    const hashRaw = Number($("calcHash").value) || 0;
    const unit = $("calcUnit").value;
    const hashHs = toHs(hashRaw, unit);
    const power = Number($("calcPower").value) || 0;
    const price = Number($("calcPrice").value) || 0;
    const kwh = Number($("calcKwh").value) || 0;
    const fee = Number($("calcFee").value) || 0;
    const uptime = (Number($("calcUptime").value) || 100) / 100;
    let gross = calcRevenue(coin, hashHs, hashRaw, unit) || 0;
    gross *= uptime;
    const afterFee = gross * (1 - fee / 100);
    const powerCost = (power / 1000) * 24 * kwh * uptime;
    const net = afterFee - powerCost;
    const payback = net > 0 ? price / net : Infinity;
    return { coin, hashRaw, unit, power, price, kwh, fee, uptime, gross, afterFee, powerCost, net, payback };
  }

  function renderCalc() {
    if (!$("calcCoin")) return;
    const c = currentCalc();
    if ($("calcOut")) $("calcOut").innerHTML = [
      metric(t("dayGross"), money(c.afterFee, 2), t("afterPool")),
      metric(t("dayPower"), money(c.powerCost, 2), c.kwh + " $/kWh"),
      metric(t("dayNet"), money(c.net, 2), c.net >= 0 ? t("modelProfit") : t("modelLoss")),
      metric(t("payback"), Number.isFinite(c.payback) ? num(c.payback, 0) + " " + t("days") : t("never"), money(c.price, 0))
    ].join("");
    const rates = [];
    for (let x = 0.02; x <= 0.1201; x += 0.01) rates.push(Number(x.toFixed(2)));
    if ($("sensTable")) $("sensTable").innerHTML = `<thead><tr><th>${t("sensKwh")}</th><th class="num">${t("sensGross")}</th><th class="num">${t("sensCost")}</th><th class="num">${t("sensNet")}</th><th class="num">${t("sensDays")}</th></tr></thead><tbody>` +
      rates.map((k) => {
        const powerCost = (c.power / 1000) * 24 * k * c.uptime;
        const net = c.afterFee - powerCost;
        const days = net > 0 ? c.price / net : Infinity;
        return `<tr><td>$${k.toFixed(2)}/kWh</td><td class="num">${money(c.afterFee, 2)}</td><td class="num">${money(powerCost, 2)}</td><td class="num">${money(net, 2)}</td><td class="num">${Number.isFinite(days) ? num(days, 0) : t("never")}</td></tr>`;
      }).join("") + "</tbody>";
  }

  function renderBacktest() {
    if (!$("backtest")) return;
    const b = D.BACKTEST;
    $("backtest").innerHTML = ["bull", "bear"].map((k) => `<article class="scenario">
      <h3>${t(k)}</h3>
      <p><b>${t("minePath")}</b> — ${b[k].mine}</p>
      <p><b>${t("spotPath")}</b> — ${b[k].spot}</p>
    </article>`).join("");
  }

  function renderInfra() {
    if ($("countryPhotos")) $("countryPhotos").innerHTML = D.COUNTRIES.map((c, i) => {
      const pic = D.PHOTOS.countries[i];
      return photoTag(pic.src, c.name, pic.caption);
    }).join("");
    if ($("countryTable")) $("countryTable").innerHTML = `<thead><tr><th>${t("country")}</th><th>${t("powerPrice")}</th><th>${t("climate")}</th><th>${t("policy")}</th><th>${t("infraScore")}</th></tr></thead><tbody>` +
      D.COUNTRIES.map((c) => `<tr><td>${c.name}</td><td>${c.power}</td><td>${c.climate}</td><td>${c.policy}</td><td>${c.infra}</td></tr>`).join("") + "</tbody>";
    if ($("coolGrid")) $("coolGrid").innerHTML = D.COOLING.map((c, i) => `<article class="card panel">${photoTag(D.PHOTOS.cooling[i].src, c.title, D.PHOTOS.cooling[i].caption)}<h3>${c.title}</h3><p class="rich">${c.body}</p><div class="diagram">${c.diagram}</div></article>`).join("");
  }

  function renderAcademy() {
    if ($("stepList")) $("stepList").innerHTML = D.STEPS.map((s, i) => `<article class="card step"><div class="step-no">${s.n}</div><div>${photoTag(D.PHOTOS.steps[i].src, s.title, D.PHOTOS.steps[i].caption)}<h3>${s.title}</h3><p class="rich">${s.body}</p></div></article>`).join("");
    if ($("glossList")) $("glossList").innerHTML = D.GLOSSARY.map((g, i) => {
      const paras = [g.body].concat(g.detail || []);
      return `<article class="term" data-term="${i}">${photoTag(D.PHOTOS.glossary[i].src, g.term, D.PHOTOS.glossary[i].caption)}<h3>${g.term}</h3>${paras.map((p) => `<p>${p}</p>`).join("")}</article>`;
    }).join("");
    if ($("checkList")) $("checkList").innerHTML = D.CHECKS.map((c, i) => `<article class="check-item"><span class="tag ${c.tag}">${c.tag === "good" ? t("keepTag") : t("rejectTag")}</span>${photoTag(D.PHOTOS.checks[i].src, c.title, D.PHOTOS.checks[i].caption)}<div><b>${c.title}</b><p class="rich">${c.body}</p></div></article>`).join("");
    if ($("logTable")) $("logTable").innerHTML = `<thead><tr><th>${t("logCode")}</th><th>${t("meaning")}</th><th>${t("action")}</th></tr></thead><tbody>` +
      D.LOGS.map((l) => `<tr><td><code>${l.code}</code></td><td>${l.meaning}</td><td>${l.action}</td></tr>`).join("") + "</tbody>";
  }

  function renderSolo() {
    if (!$("soloUnit") || !$("soloOut")) return;
    const unit = $("soloUnit").value;
    const hs = toHs($("soloHash").value, unit);
    const pBlock = hs / state.hashrateHs;
    const pDay = 1 - Math.pow(1 - pBlock, 144);
    const oneIn = pDay > 0 ? 1 / pDay : Infinity;
    const waitDays = pBlock > 0 ? 1 / (pBlock * 144) : Infinity;
    const bitaxeExample = 700e9 / state.hashrateHs;
    $("soloOut").innerHTML = `
      <div>${t("soloBlock")}: ${pBlock.toExponential(3)} · ${t("soloOneIn")} ${num(1 / pBlock, 0)}</div>
      <div>${t("soloDay")}: ${pDay.toExponential(3)} · ${t("soloOneIn")} ${num(oneIn, 0)}</div>
      <div>${t("soloWait")}: ${num(waitDays / 365, 1)} years</div>
      <div>Reference: a 700 GH/s Bitaxe faces about 1 / ${num(1 / bitaxeExample, 0)} odds on a single block at today’s network hashrate. Daily odds are higher because the network finds about 144 blocks, but they remain lottery-scale.</div>`;
  }

  function drawSolo() {
    if (!$("soloOut")) return;
    renderSolo();
    const unit = $("soloUnit").value;
    const hs = toHs($("soloHash").value, unit);
    const pDay = 1 - Math.pow(1 - hs / state.hashrateHs, 144);
    const hit = Math.random() < pDay;
    $("soloOut").innerHTML += `<p><b>${hit ? t("soloHit") : t("soloMiss")}</b></p>`;
  }

  function simLog(line) {
    const stamp = new Date().toLocaleTimeString();
    $("simLog").textContent = (stamp + "  " + line + "\n" + $("simLog").textContent).slice(0, 2400);
  }

  function selectedSimMiner() {
    return D.MINERS.find((m) => m.id === $("simMiner").value) || D.MINERS[2];
  }

  function fillSimMiner() {
    const sel = $("simMiner");
    if (!sel) return;
    if (sel.options.length) return;
    sel.innerHTML = D.MINERS.map((m) => `<option value="${m.id}">${m.name}</option>`).join("");
    sel.value = "s21";
    applySimMiner();
  }

  function applySimMiner() {
    const m = selectedSimMiner();
    state.simUnit = m.unit;
    state.simAlgo = m.algo;
    state.simCooling = m.cooling;
    $("simHash").value = m.hashrate;
    $("simPower").value = m.powerW;
  }

  function simUnitHs() {
    const raw = Number($("simHash").value) || 0;
    return state.simUnit.indexOf("GH") === 0 ? raw * 1e9 : raw * 1e12;
  }

  function simNameplateHs() {
    return simUnitHs() * FLEET;
  }

  function fleetHashText(hs) {
    const unitHs = state.simUnit.indexOf("GH") === 0 ? 1e9 : 1e12;
    return num((hs || 0) / unitHs, 2) + " " + state.simUnit;
  }

  function makeNonce() {
    return Math.floor(Math.random() * 0x100000000).toString(16).padStart(8, "0");
  }

  function renderOps() {
    const desk = $("opsDesk");
    if (!desk) return;
    const running = !!state.simTimer;
    desk.classList.toggle("is-idle", !running);
    const miner = $("simMiner") && $("simMiner").value ? selectedSimMiner() : null;
    const unitPower = Number($("simPower") && $("simPower").value) || 0;
    const ambient = Number($("simAmbient") && $("simAmbient").value) || 26;
    const fleetHs = running ? state.simLiveHs : 0;
    if ($("opsLiveText")) $("opsLiveText").textContent = running ? t("opsLive") : t("opsIdle");
    if ($("opsStatus")) $("opsStatus").textContent = running ? t(AI_LINES[state.simAi % AI_LINES.length]) : t("opsIdleStatus");
    if ($("opsAccess")) $("opsAccess").textContent = state.simAccess || "NX-LOCAL";
    if ($("opsTrack")) $("opsTrack").textContent = miner ? (miner.coins + " · " + miner.algo) : t("opsTrackVal");
    if ($("opsHardware")) $("opsHardware").textContent = miner ? miner.name : "—";
    if ($("opsLoad")) $("opsLoad").textContent = num((unitPower * FLEET) / 1000, 1) + " kW";
    if ($("opsHash")) $("opsHash").textContent = num(fleetHs / (state.simUnit.indexOf("GH") === 0 ? 1e9 : 1e12), 2);
    if ($("opsHashUnit")) $("opsHashUnit").textContent = state.simUnit;
    if ($("opsNonce")) $("opsNonce").textContent = "NONCE " + state.simNonce;
    if ($("opsShares")) $("opsShares").textContent = String(state.simShares);
    if ($("opsRejects")) $("opsRejects").textContent = String(state.simRejects);
    if ($("opsIntake")) $("opsIntake").textContent = num(ambient + (running ? 1.8 : 0), 1) + " °C";
    if ($("opsPower")) $("opsPower").textContent = num(running ? (unitPower * FLEET) / 1000 : 0, 1) + " kW";
    if ($("opsFleetCount")) $("opsFleetCount").textContent = (running ? FLEET : 0) + " / " + FLEET + " " + t("opsOnline");
    const grid = $("rigGrid");
    if (grid) {
      const unit = state.simUnit.indexOf("GH") === 0 ? 1e9 : 1e12;
      const nameplate = simUnitHs() || 1;
      grid.innerHTML = Array.from({ length: FLEET }, (_, i) => {
        const wobble = running ? 0.97 + ((i * 17) % 7) / 100 : 0;
        const hs = running ? (state.simLiveHs / FLEET) * wobble : 0;
        const pct = Math.max(0, Math.min(100, (hs / nameplate) * 100));
        const ring = Math.max(8, Math.min(100, state.simTemp));
        return `<div class="rig${running ? "" : " off"}"><span class="dot"></span><span class="ring" style="--p:${ring}%"></span><b>RIG-0${i + 1}</b><div class="bar"><i style="width:${pct}%"></i></div></div>`;
      }).join("");
    }
    const svg = $("opsSpark");
    if (svg) {
      const pts = state.simHist.length ? state.simHist : [0, 0];
      const max = Math.max.apply(null, pts.concat([1]));
      const min = Math.min.apply(null, pts);
      const span = Math.max(max - min, max * 0.04, 1);
      const d = pts.map((v, i) => {
        const x = (i / Math.max(1, pts.length - 1)) * 320;
        const y = 64 - ((v - min) / span) * 52;
        return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      }).join(" ");
      svg.innerHTML = `<path d="${d}" fill="none" stroke="#3ee0a0" stroke-width="2"></path>`;
    }
  }

  function simCoinPerShare(shareDiff) {
    const fee = Math.min(10, Math.max(0, Number($("simFee").value) || 0)) / 100;
    if (state.simAlgo === "sha256" && state.difficulty) {
      const gross = (shareDiff / state.difficulty) * blockRewardBtc();
      return $("simMode").value === "solo" ? 0 : gross * (1 - fee);
    }
    const hs = state.simLiveHs || simNameplateHs();
    const miner = { algo: state.simAlgo, hashrate: Number($("simHash").value) || 0, unit: state.simUnit, powerW: Number($("simPower").value) || 0 };
    const daily = state.simAlgo === "blake3" ? alphDailyUsd(Object.assign({}, selectedSimMiner(), miner)) / (state.prices.alephium || 1)
      : state.simAlgo === "sha256" ? btcPerDay(hs)
      : calcRevenue(state.simAlgo === "scrypt" ? "ltc" : state.simAlgo === "kheavyhash" ? "kas" : "btc", hs, miner.hashrate, state.simUnit.indexOf("GH") === 0 ? "GH/s" : "TH/s") / ((state.simAlgo === "scrypt" ? state.prices.litecoin : state.prices.kaspa) || 1);
    const mean = shareDiff * TWO32 / Math.max(hs, 1);
    const coins = daily / 86400 * mean;
    return $("simMode").value === "solo" ? 0 : coins * (1 - fee);
  }

  function renderSimStats() {
    const runtime = state.simStartedAt ? (Date.now() - state.simStartedAt) / 1000 : 0;
    const kwh = Number($("simKwh").value) || state.kwh;
    const powerCost = state.simKwhUsed * kwh;
    const price = state.simAlgo === "scrypt" ? state.prices.litecoin : state.simAlgo === "kheavyhash" ? state.prices.kaspa : state.simAlgo === "blake3" ? state.prices.alephium : state.prices.bitcoin;
    const grossUsd = state.simCoins * price;
    const unit = state.simAlgo === "scrypt" ? "LTC" : state.simAlgo === "kheavyhash" ? "KAS" : state.simAlgo === "blake3" ? "ALPH" : "BTC";
    $("simStats").innerHTML = [
      metric(t("simHrNow"), num((state.simLiveHs || 0) / (state.simUnit.indexOf("GH") === 0 ? 1e9 : 1e12), 2) + " " + state.simUnit, state.simTimer ? t("simRunning") : t("simStopped")),
      metric(t("simTemp"), num(state.simTemp, 1) + " °C", t("simAmbient") + " " + (Number($("simAmbient").value) || 26) + " °C"),
      metric(t("simFan"), num(state.simFan, 0) + "%", Math.round(1800 + state.simFan * 42) + " RPM"),
      metric(t("simPowerNow"), num((Number($("simPower").value) || 0) * (state.simTimer ? 1 : 0), 0) + " W", num(state.simKwhUsed, 4) + " kWh"),
      metric(t("simShares"), String(state.simShares), "diff " + num(state.simShareDiff, 0)),
      metric(t("simRejects"), String(state.simRejects), t("simStale") + " " + state.simStale + " · HW " + state.simHw),
      metric(t("simEarn"), state.simCoins.toFixed(8) + " " + unit, money(grossUsd, 4)),
      metric(t("simNet"), money(grossUsd - powerCost, 4), t("dayPower") + " " + money(powerCost, 4)),
      metric(t("simRuntime"), num(runtime, 0) + " s", $("simMode").value === "solo" ? t("simSolo") : t("simPool"))
    ].join("");
    const tempBar = $("simTempBar");
    const fanBar = $("simFanBar");
    if (tempBar) tempBar.style.width = Math.max(0, Math.min(100, (state.simTemp / 105) * 100)) + "%";
    if (fanBar) fanBar.style.width = Math.max(0, Math.min(100, state.simFan)) + "%";
    renderOps();
  }

  function scheduleShare() {
    if (!state.simTimer) return;
    const hs = Math.max(state.simLiveHs, 1);
    const meanMs = (state.simShareDiff * TWO32 / hs) * 1000;
    const wait = Math.max(250, -Math.log(1 - Math.random()) * meanMs);
    state.simTimer = setTimeout(() => {
      resolveShare();
      scheduleShare();
    }, wait);
  }

  function resolveShare() {
    const latency = Number($("simLatency").value) || 80;
    const staleChance = Math.min(0.18, Math.max(0.002, (latency - 40) / 4000));
    const hwChance = state.simTemp > 92 ? 0.08 : state.simTemp > 85 ? 0.02 : 0.003;
    if (Math.random() < hwChance) {
      state.simHw += 1;
      simLog("HW ERR  nonce range retry  chip temp " + num(state.simTemp, 1) + " C");
      renderSimStats();
      return;
    }
    if (Math.random() < staleChance) {
      state.simStale += 1;
      state.simRejects += 1;
      simLog(t("opsShareBad") + "  " + fleetHashText(state.simLiveHs) + "  " + makeNonce());
      renderSimStats();
      return;
    }
    state.simShares += 1;
    if ($("simMode").value === "solo" && state.simAlgo === "sha256") {
      const pBlock = state.simShareDiff / state.difficulty;
      if (Math.random() < pBlock) {
        state.simBlocks += 1;
        state.simCoins += blockRewardBtc();
        state.simNonce = makeNonce();
        simLog(t("opsBlock") + "  " + fleetHashText(state.simLiveHs) + "  " + state.simNonce);
      } else {
        state.simNonce = makeNonce();
        simLog(t("opsShareOk") + "  " + fleetHashText(state.simLiveHs) + "  " + state.simNonce);
      }
    } else {
      const credit = simCoinPerShare(state.simShareDiff);
      state.simCoins += credit;
      state.simNonce = makeNonce();
      simLog(t("opsShareOk") + "  " + fleetHashText(state.simLiveHs) + "  " + state.simNonce);
    }
    renderSimStats();
  }

  function tickSim() {
    if (!state.simTick) return;
    const ambient = Number($("simAmbient").value) || 26;
    const power = Number($("simPower").value) || 0;
    const heat = state.simCooling === "hydro" ? 5.5 : 11;
    const target = ambient + (power / 1000) * heat;
    state.simTemp += (target - state.simTemp) * 0.12;
    state.simFan = Math.max(30, Math.min(100, 34 + (state.simTemp - ambient) * 1.15));
    const throttle = state.simTemp > 95 ? 0.82 : state.simTemp > 88 ? 0.93 : 1;
    const jitter = 0.985 + Math.random() * 0.02;
    state.simLiveHs = simNameplateHs() * throttle * jitter;
    state.simKwhUsed += ((power * FLEET) / 1000) / 3600;
    state.simHist.push(state.simLiveHs);
    if (state.simHist.length > 42) state.simHist.shift();
    if (Math.floor(Date.now() / 4000) !== state.simAi) state.simAi = Math.floor(Date.now() / 4000);
    renderSimStats();
  }

  function startSim() {
    stopSim();
    $("simLog").textContent = "";
    state.simShares = 0;
    state.simRejects = 0;
    state.simStale = 0;
    state.simHw = 0;
    state.simCoins = 0;
    state.simBlocks = 0;
    state.simKwhUsed = 0;
    state.simTemp = Number($("simAmbient").value) || 26;
    state.simFan = 30;
    state.simLiveHs = simNameplateHs();
    state.simHist = [state.simLiveHs];
    state.simNonce = makeNonce();
    if (!state.simAccess) {
      const now = new Date();
      state.simAccess = "NX-" + now.getFullYear() + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0") + "-" + makeNonce().slice(0, 4).toUpperCase();
    }
    state.simStartedAt = Date.now();
    const targetSec = 7;
    state.simShareDiff = Math.max(1, targetSec * Math.max(state.simLiveHs, 1) / TWO32);
    state.simTick = setInterval(tickSim, 1000);
    state.simTimer = true;
    simLog(t("opsBoot"));
    simLog("NET     height " + state.height + "  diff " + num(diffT(state.difficulty), 2) + " T");
    tickSim();
    scheduleShare();
  }

  function stopSim() {
    const wasRunning = !!(state.simTimer || state.simTick);
    if (state.simTimer && state.simTimer !== true) clearTimeout(state.simTimer);
    if (state.simTick) clearInterval(state.simTick);
    state.simTimer = null;
    state.simTick = null;
    if (wasRunning && $("simLog")) simLog(t("opsStop"));
    state.simLiveHs = 0;
    if ($("simStats")) renderSimStats();
  }

  function showHeroAd(index) {
    const slides = D.HERO_ADS || [];
    if (!slides.length || !$("heroAdImg")) return;
    const slide = slides[index % slides.length];
    const img = $("heroAdImg");
    img.src = slide.src;
    img.alt = slide.alt;
    $("heroAdCaption").textContent = slide.caption;
    $("heroAdCount").textContent = (index % slides.length + 1) + " / " + slides.length;
    const next = slides[(index + 1) % slides.length];
    if (next) {
      const preload = new Image();
      preload.src = next.src;
    }
  }

  function startHeroAds() {
    const slides = D.HERO_ADS || [];
    if (slides.length < 2 || !$("heroAdImg")) return;
    let index = 0;
    const fadeMs = 280;
    showHeroAd(0);
    setInterval(() => {
      if (document.hidden) return;
      const img = $("heroAdImg");
      img.classList.add("is-fading");
      setTimeout(() => {
        index = (index + 1) % slides.length;
        showHeroAd(index);
        img.classList.remove("is-fading");
      }, fadeMs);
    }, 3000);
  }

  function hashpriceUsdPerPhDay() {
    if (!state.hashrateHs || !state.prices.bitcoin) return 0;
    const networkPh = state.hashrateHs / 1e15;
    if (!networkPh) return 0;
    return (btcPerDay(state.hashrateHs) / networkPh) * state.prices.bitcoin;
  }

  function satsPerThDay() {
    if (!state.hashrateHs) return 0;
    return btcPerDay(state.hashrateHs) / (state.hashrateHs / 1e12) * 1e8;
  }

  function ageText(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    if (h) return h + " h " + (m % 60) + " min " + (s % 60) + " s";
    if (m) return m + " min " + (s % 60) + " s";
    return s + " s";
  }

  function renderChainAge() {
    const age = $("chainAge");
    if (!age) return;
    if (!state.tipTime) {
      age.textContent = "—";
      return;
    }
    age.textContent = ageText((Date.now() / 1000) - state.tipTime);
  }

  function renderChain() {
    if (!$("chainDesk")) return;
    const live = $("chainLiveText");
    if (live) live.textContent = state.chainLive ? (state.chainStale ? t("chainStale") : t("chainLive")) : t("chainWaiting");
    renderChainAge();
    const tip = state.blocks[0];
    if ($("chainTipNote")) {
      $("chainTipNote").textContent = tip
        ? t("chainTip") + " " + num(tip.height, 0) + " · " + new Date(tip.timestamp * 1000).toLocaleString(document.documentElement.lang || "en", { hour12: false })
        : "";
    }
    if ($("chainTicker")) {
      const hp = hashpriceUsdPerPhDay();
      $("chainTicker").innerHTML = [
        metric(t("mHeight"), num(state.height, 0), tip ? "mempool.space" : "—"),
        metric(t("mHash"), num(eh(state.hashrateHs), 2) + " EH/s", state.sources.hashrate ? "live" : "snapshot"),
        metric(t("chainHashprice"), hp ? money(hp, 2) : "—", "USD / PH / day"),
        metric(t("chainSats"), state.hashrateHs ? num(satsPerThDay(), 0) : "—", "sat / TH / day")
      ].join("");
    }
    const adj = state.adjustment;
    if ($("adjBody")) {
      $("adjBody").innerHTML = adj ? [
        "<p>" + t("adjProgress") + ": <b>" + num(adj.progressPercent, 1) + "%</b></p>",
        "<p>" + t("adjChange") + ": <b>" + (adj.difficultyChange >= 0 ? "+" : "") + num(adj.difficultyChange, 2) + "%</b></p>",
        "<p>" + t("adjRemain") + ": <b>" + num(adj.remainingBlocks, 0) + "</b></p>",
        "<p>" + t("adjEta") + ": <b>" + (adj.estimatedRetargetDate ? new Date(adj.estimatedRetargetDate).toLocaleString(document.documentElement.lang || "en", { hour12: false }) : "—") + "</b></p>",
        "<p>" + t("adjPrev") + ": <b>" + (adj.previousRetarget >= 0 ? "+" : "") + num(adj.previousRetarget, 2) + "%</b></p>",
        "<p>" + t("adjPace") + ": <b>" + num((adj.adjustedTimeAvg || adj.timeAvg || 0) / 60000, 2) + " min</b></p>"
      ].join("") : "<p>" + t("chainUnavailable") + "</p>";
    }
    const pool = state.mempool;
    if ($("mempoolBody")) {
      $("mempoolBody").innerHTML = pool ? [
        "<p>" + t("mempoolCount") + ": <b>" + num(pool.count, 0) + "</b></p>",
        "<p>" + t("mempoolSize") + ": <b>" + num(pool.vsize / 1e6, 2) + " MB</b></p>",
        "<p>" + t("mempoolFees") + ": <b>" + num(pool.total_fee / 1e8, 4) + " BTC</b></p>",
        "<p>" + t("feeFast") + ": <b>" + state.fees.fastestFee + " sat/vB</b></p>"
      ].join("") : "<p>" + t("chainUnavailable") + "</p>";
    }
    if ($("blockTable")) {
      if (!state.blocks.length) {
        $("blockTable").innerHTML = "<tbody><tr><td>" + t("chainUnavailable") + "</td></tr></tbody>";
      } else {
        $("blockTable").innerHTML = "<thead><tr><th>" + t("blockHeight") + "</th><th>" + t("blockTime") + "</th><th>" + t("blockPool") + "</th><th>" + t("blockTx") + "</th><th>" + t("blockFees") + "</th><th>" + t("blockReward") + "</th></tr></thead><tbody>" +
          state.blocks.slice(0, 8).map((b) => {
            const extra = b.extras || {};
            const poolName = extra.pool && extra.pool.name ? String(extra.pool.name).replace(/[&<>"]/g, "") : "—";
            const fees = extra.totalFees != null ? num(extra.totalFees / 1e8, 4) + " BTC" : "—";
            const reward = extra.reward != null ? num(extra.reward / 1e8, 4) + " BTC" : "—";
            const when = b.timestamp ? new Date(b.timestamp * 1000).toLocaleString(document.documentElement.lang || "en", { hour12: false }) : "—";
            return "<tr><td><a href=\"https://mempool.space/block/" + b.height + "\" target=\"_blank\" rel=\"noopener\">" + num(b.height, 0) + "</a></td><td>" + when + "</td><td>" + poolName + "</td><td>" + (b.tx_count != null ? num(b.tx_count, 0) : "—") + "</td><td>" + fees + "</td><td>" + reward + "</td></tr>";
          }).join("") + "</tbody>";
      }
    }
  }

  function renderEconomics() {
    if (!$("econTable")) return;
    const hp = hashpriceUsdPerPhDay();
    if ($("hashpriceTicker")) {
      $("hashpriceTicker").innerHTML = [
        metric(t("chainHashprice"), hp ? money(hp, 2) : "—", "USD / PH / day"),
        metric(t("chainSats"), state.hashrateHs ? num(satsPerThDay(), 0) : "—", "sat / TH / day"),
        metric("BTC", money(state.prices.bitcoin, 2), state.sources.price ? "CoinGecko" : "snapshot"),
        metric(t("mDiff"), num(diffT(state.difficulty), 2) + " T", state.sources.hashrate ? "live" : "snapshot")
      ].join("");
    }
    $("econTable").innerHTML = "<thead><tr><th>" + t("econMachine") + "</th><th>" + t("econGross") + "</th><th>" + t("econKwh") + "</th><th>" + t("econBreak") + "</th><th>" + t("econNet") + "</th></tr></thead><tbody>" +
      D.MINERS.map((m) => {
        const gross = coinRevenueUsd(m);
        const kwhDay = (m.powerW / 1000) * 24;
        const breakEven = kwhDay > 0 ? (gross * 0.98) / kwhDay : 0;
        const net = minerPnl(m, 0.07).net;
        return "<tr><td>" + m.name + "</td><td>" + money(gross, 2) + "</td><td>" + num(kwhDay, 2) + "</td><td>" + money(breakEven, 3) + "/kWh</td><td class=\"" + (net >= 0 ? "pos" : "neg") + "\">" + money(net, 2) + "</td></tr>";
      }).join("") + "</tbody>";
  }

  async function fetchChainWatch() {
    const jobs = {
      blocks: fetchJson("https://mempool.space/api/v1/blocks"),
      adjustment: fetchJson("https://mempool.space/api/v1/difficulty-adjustment"),
      mempool: fetchJson("https://mempool.space/api/mempool")
    };
    const keys = Object.keys(jobs);
    const settled = await Promise.allSettled(keys.map((k) => withTimeout(jobs[k], TIMEOUT + 4000)));
    const got = {};
    keys.forEach((k, i) => { got[k] = settled[i].status === "fulfilled" ? settled[i].value : null; });
    let ok = false;
    if (Array.isArray(got.blocks) && got.blocks.length && got.blocks[0].height) {
      state.blocks = got.blocks;
      state.height = Number(got.blocks[0].height) || state.height;
      state.tipTime = Number(got.blocks[0].timestamp) || state.tipTime;
      if (got.blocks[0].difficulty) state.difficulty = Number(got.blocks[0].difficulty) || state.difficulty;
      ok = true;
    }
    if (got.adjustment && got.adjustment.remainingBlocks != null) {
      state.adjustment = got.adjustment;
      ok = true;
    }
    if (got.mempool && got.mempool.count != null) {
      state.mempool = got.mempool;
      ok = true;
    }
    if (ok) {
      state.chainLive = true;
      state.chainStale = false;
      state.chainUpdatedAt = Date.now();
    } else if (state.chainUpdatedAt) {
      state.chainStale = true;
    }
    renderChain();
    renderEconomics();
    return ok;
  }

  function renderToday() {
    if (!$("todayDesk")) return;
    const kwh = 0.07;
    let best = null;
    D.MINERS.forEach((m) => {
      const net = minerPnl(m, kwh).net;
      if (!best || net > best.net) best = { miner: m, net: net };
    });
    const ref = D.MINERS.find((m) => m.id === "s21xp") || D.MINERS[0];
    const gross = coinRevenueUsd(ref);
    const kwhDay = (ref.powerW / 1000) * 24;
    const breakEven = kwhDay > 0 ? (gross * 0.98) / kwhDay : 0;
    $("todayDesk").innerHTML = [
      metric(t("chainHashprice"), hashpriceUsdPerPhDay() ? money(hashpriceUsdPerPhDay(), 2) : "—", "USD / PH / day"),
      metric(t("todayBest"), best ? best.miner.name : "—", best ? money(best.net, 2) : ""),
      metric(t("todayBreak"), breakEven ? money(breakEven, 3) + "/kWh" : "—", t("todayMachine") + " · " + ref.name)
    ].join("");
  }

  function markNav() {
    const file = (location.pathname.split("/").pop() || "home.html").toLowerCase();
    document.querySelectorAll(".nav a, .subnav a").forEach((a) => {
      const href = (a.getAttribute("href") || "").split("#")[0].toLowerCase();
      if (href === file || ((file === "" || file === "index.html") && href === "home.html")) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function renderAll() {
    renderTicker();
    renderFees();
    renderChart();
    renderPools();
    renderPrices();
    renderChain();
    renderEconomics();
    renderToday();
    renderFilters();
    renderMiners();
    renderPlans();
    renderDiy();
    renderCalc();
    renderBacktest();
    renderInfra();
    renderAcademy();
    renderSolo();
    renderSyncBar();
    setLivePill();
    markNav();
  }

  function bind() {
    if ($("hwFilters")) $("hwFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.filter = btn.getAttribute("data-filter");
      renderFilters();
      renderMiners();
    });
    if ($("minerGrid")) $("minerGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-review]");
      if (btn) openReview(btn.getAttribute("data-review"));
    });
    if ($("drawerClose")) $("drawerClose").addEventListener("click", closeReview);
    if ($("drawerBack")) $("drawerBack").addEventListener("click", closeReview);
    if ($("calcRun")) $("calcRun").addEventListener("click", () => { state.kwh = Number($("calcKwh").value) || 0.07; renderCalc(); renderMiners(); });
    ["calcCoin", "calcHash", "calcUnit", "calcPower", "calcPrice", "calcKwh", "calcFee", "calcUptime"].forEach((id) => {
      if ($(id)) $(id).addEventListener("change", () => { renderCalc(); renderMiners(); });
    });
    if ($("diyAdd")) $("diyAdd").addEventListener("click", () => {
      const id = $("diyMiner").value;
      const qty = Math.max(1, Number($("diyQty").value) || 1);
      const found = state.diy.find((r) => r.id === id);
      if (found) found.qty += qty; else state.diy.push({ id, qty });
      renderDiy();
    });
    if ($("diyLines")) $("diyLines").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-diy-del]");
      if (!btn) return;
      state.diy.splice(Number(btn.getAttribute("data-diy-del")), 1);
      renderDiy();
    });
    if ($("diyKwh")) $("diyKwh").addEventListener("change", renderDiy);
    if ($("diyExport")) $("diyExport").addEventListener("click", async () => {
      const text = buildExport(diyTotals());
      try { await navigator.clipboard.writeText(text); alert(t("copied")); }
      catch (e) { if ($("diyPreview")) $("diyPreview").textContent = text; }
    });
    if ($("soloCalc")) $("soloCalc").addEventListener("click", renderSolo);
    if ($("soloDraw")) $("soloDraw").addEventListener("click", drawSolo);
    if ($("glossList")) $("glossList").addEventListener("click", (e) => {
      const term = e.target.closest(".term");
      if (term) term.classList.toggle("is-open");
    });
    document.addEventListener("nexa:lang", () => renderAll());
  }

  async function boot() {
    I.fillSelect();
    I.apply(I.savedLang() || I.pickBrowser() || "en");
    bind();
    startHeroAds();
    renderAll();
    if ($("liveLabel")) $("liveLabel").textContent = t("liveSync");
    const localePromise = I.detectLocale().then((loc) => {
      state.country = loc.country || "";
      state.currency = "USD";
      if (!I.isManual()) I.apply(loc.lang || "en");
    }).catch(() => {
      if (!I.isManual()) I.apply(I.pickBrowser());
    });
    await fetchLiveBlockchainData();
    await fetchChainWatch();
    await localePromise;
    renderAll();
    setInterval(() => { fetchLiveBlockchainData(); }, HOUR_MS);
    setInterval(() => { fetchChainWatch(); }, 60000);
    setInterval(renderChainAge, 1000);
    setInterval(renderSyncBar, 30000);
  }

  window.fetchLiveBlockchainData = fetchLiveBlockchainData;
  boot();
})();
