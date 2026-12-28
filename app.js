/* NEXA MINE · live data engine, calculators, simulators, and page rendering */
(function () {
  const D = window.NEXA_DATA;
  const I = window.NEXA_I18N;
  const TIMEOUT = 4000;
  const HALVING = 1050000;

  const state = {
    live: false,
    sources: { hashrate: false, height: false, pools: false, price: false, fees: false },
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
    fx: Object.assign({}, D.SNAPSHOT.fx),
    currency: "USD",
    country: "",
    kwh: 0.07,
    filter: "all",
    diy: [],
    simTimer: null,
    simShares: 0,
    simRejects: 0,
    simCoins: 0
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
  function fxRate() { return state.fx[state.currency] || 1; }
  function money(usd, digits) {
    const v = usd * fxRate();
    const d = digits == null ? (Math.abs(v) >= 100 ? 0 : 2) : digits;
    try {
      return new Intl.NumberFormat(document.documentElement.lang || "en", {
        style: "currency", currency: state.currency, maximumFractionDigits: d
      }).format(v);
    } catch (e) {
      return state.currency + " " + v.toFixed(d);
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

  function btcPerDay(hashHs) {
    const diff = state.difficulty;
    if (!diff || !hashHs) return 0;
    return (hashHs * 86400) / (diff * Math.pow(2, 32)) * 3.125;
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
      fx: fetchJson("https://open.er-api.com/v6/latest/USD")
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
    if (got.fx && got.fx.rates) state.fx = Object.assign({}, state.fx, got.fx.rates);

    const coreLive = state.sources.hashrate && state.sources.height && state.sources.price;
    state.live = coreLive;
    setLivePill();
    renderAll();
    return state.live;
  }

  function setLivePill() {
    const pill = $("livePill");
    const label = $("liveLabel");
    pill.classList.toggle("is-live", state.live);
    pill.classList.toggle("is-snap", !state.live);
    label.textContent = state.live ? t("liveOn") : t("liveSnap");
  }

  function metric(label, value, sub) {
    return `<div class="metric"><div class="label">${label}</div><div class="value">${value}</div><div class="sub">${sub || ""}</div></div>`;
  }

  function renderTicker() {
    const remain = Math.max(0, HALVING - state.height);
    const days = remain * 10 / 1440;
    $("ticker").innerHTML = [
      metric(t("mHash"), num(eh(state.hashrateHs), 2) + " EH/s", state.sources.hashrate ? "mempool.space" : "snapshot"),
      metric(t("mDiff"), num(diffT(state.difficulty), 2) + " T", state.sources.hashrate ? "live" : "snapshot"),
      metric(t("mHeight"), num(state.height, 0), "tip"),
      metric(t("mBlocks"), num(remain, 0), t("mHalve") + " @ " + num(HALVING, 0)),
      metric(t("mDays"), num(days, 1), t("days")),
      metric(t("mIssue"), "450 BTC", "3.125 × 144")
    ].join("");
  }

  function renderFees() {
    const f = state.fees;
    $("feeBar").innerHTML = [
      ["feeFast", f.fastestFee],
      ["feeHalf", f.halfHourFee],
      ["feeHour", f.hourFee],
      ["dailyIssue", "450 BTC / day"]
    ].map((row, i) => `<div class="fee-item"><span>${i < 3 ? t(row[0]) : t("dailyIssue")}</span><b>${i < 3 ? row[1] + " sat/vB" : row[1]}</b></div>`).join("");
  }

  function renderChart() {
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
    const total = state.poolBlocks || state.pools.reduce((s, p) => s + p.blockCount, 0) || 1;
    $("poolList").innerHTML = state.pools.slice(0, 10).map((p) => {
      const pct = (p.blockCount / total) * 100;
      return `<div class="pool-row"><span>${p.name}</span><div class="bar"><i style="width:${pct.toFixed(1)}%"></i></div><span>${num(pct, 1)}%</span><span>${p.blockCount} ${t("blocks")}</span></div>`;
    }).join("");
  }

  function renderPrices() {
    const rows = [
      ["BTC", state.prices.bitcoin],
      ["LTC", state.prices.litecoin],
      ["DOGE", state.prices.dogecoin],
      ["KAS", state.prices.kaspa],
      ["ALPH", state.prices.alephium]
    ];
    $("pricePills").innerHTML = rows.map((r) => `<span>${r[0]} ${money(r[1], r[1] < 1 ? 4 : 2)}</span>`).join("");
    $("currencyChip").textContent = state.currency + (state.country ? " · " + state.country : "");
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
    const items = [
      ["all", "filterAll"], ["desktop", "filterDesk"], ["air", "filterAir"], ["hydro", "filterHydro"],
      ["scrypt", "filterScrypt"], ["kas", "filterKas"], ["alph", "filterAlph"]
    ];
    $("hwFilters").innerHTML = items.map((it) => `<button class="chip${state.filter === it[0] ? " is-on" : ""}" data-filter="${it[0]}" type="button">${t(it[1])}</button>`).join("");
  }

  function renderMiners() {
    const kwh = Number($("calcKwh").value) || state.kwh;
    $("minerGrid").innerHTML = visibleMiners().map((m) => {
      const pnl = minerPnl(m, kwh);
      const power = (m.powerW / 1000) * 24 * kwh;
      const net = pnl.gross * 0.98 - power;
      return `<article class="card miner-card">
        <div class="meta">${m.brand} · ${m.coins} · ${m.efficiency}</div>
        <h3>${m.name}</h3>
        <div class="spec-row">
          <div><span class="meta">Hashrate</span><b>${m.hashrate} ${m.unit}</b></div>
          <div><span class="meta">Power</span><b>${num(m.powerW, 0)} W</b></div>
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
    const kwh = Number($("calcKwh").value) || 0.07;
    const gross = m.algo === "blake3" ? alphDailyUsd(m) : coinRevenueUsd(m);
    const power = (m.powerW / 1000) * 24 * kwh;
    const net = gross * 0.98 - power;
    const pay = net > 0 ? (m.priceUsd / net).toFixed(0) + " " + t("days") : t("never");
    const r = m.review;
    $("drawerBody").innerHTML = `
      <h2>${m.name}</h2>
      <p class="meta">${m.brand} · ${m.hashrate} ${m.unit} · ${m.powerW} W · ${m.efficiency} · ${m.noiseDb} dB · ${m.voltage}</p>
      <div class="review-block"><h3>${t("powerReq")}</h3><p>${r.power}</p></div>
      <div class="review-block"><h3>${t("chips")}</h3><p>${r.chips}</p></div>
      <div class="review-block"><h3>${t("deploy")}</h3><p>${r.deploy}</p></div>
      <div class="review-block"><h3>4 · Pros & cons</h3>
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
    $("drawer").classList.remove("is-open");
    $("drawerBack").classList.remove("is-open");
    $("drawer").setAttribute("aria-hidden", "true");
  }

  function renderPlans() {
    $("planGrid").innerHTML = D.PLANS.map((p) => `<article class="card plan">
      <div class="meta">${p.budget}</div>
      <h3>${p.title}</h3>
      <p class="rich">${p.lead}</p>
      <p><b>${t("powerPlan")}</b> — ${p.power}</p>
      <p><b>${t("netPlan")}</b> — ${p.network}</p>
      <p><b>${t("coolPlan")}</b> — ${p.cooling}</p>
      <p><b>${t("costPlan")}</b> — ${p.costs}</p>
    </article>`).join("");
    $("diyMiner").innerHTML = D.MINERS.map((m) => `<option value="${m.id}">${m.name}</option>`).join("");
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
    const tot = diyTotals();
    $("diyLines").innerHTML = tot.lines.map((row, i) => `<div class="diy-line"><span>${row.qty} × ${row.m.name}</span><span>${money(row.m.priceUsd * row.qty, 0)}</span><button class="btn ghost small" data-diy-del="${i}" type="button">${t("remove")}</button></div>`).join("") || `<p class="meta">${t("emptyDiy")}</p>`;
    $("diyStats").innerHTML = [
      metric(t("capex"), money(tot.capex, 0), tot.lines.length + " lines"),
      metric(t("monthlyPower"), money(tot.monthlyPower, 0), num(tot.watts / 1000, 2) + " kW"),
      metric(t("monthlyNet"), money(tot.monthlyNet, 0), "30d model"),
      metric(t("dayGross"), money(tot.lines.reduce((s, r) => s + r.g, 0), 2), "before power")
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
    const c = currentCalc();
    $("calcOut").innerHTML = [
      metric(t("dayGross"), money(c.afterFee, 2), "after pool fee"),
      metric(t("dayPower"), money(c.powerCost, 2), c.kwh + " $/kWh"),
      metric(t("dayNet"), money(c.net, 2), c.net >= 0 ? "profitable on this model" : "loss on this model"),
      metric(t("payback"), Number.isFinite(c.payback) ? num(c.payback, 0) + " " + t("days") : t("never"), money(c.price, 0))
    ].join("");
    const rates = [];
    for (let x = 0.02; x <= 0.1201; x += 0.01) rates.push(Number(x.toFixed(2)));
    $("sensTable").innerHTML = `<thead><tr><th>${t("sensKwh")}</th><th class="num">${t("sensGross")}</th><th class="num">${t("sensCost")}</th><th class="num">${t("sensNet")}</th><th class="num">${t("sensDays")}</th></tr></thead><tbody>` +
      rates.map((k) => {
        const powerCost = (c.power / 1000) * 24 * k * c.uptime;
        const net = c.afterFee - powerCost;
        const days = net > 0 ? c.price / net : Infinity;
        return `<tr><td>$${k.toFixed(2)}/kWh</td><td class="num">${money(c.afterFee, 2)}</td><td class="num">${money(powerCost, 2)}</td><td class="num">${money(net, 2)}</td><td class="num">${Number.isFinite(days) ? num(days, 0) : t("never")}</td></tr>`;
      }).join("") + "</tbody>";
  }

  function renderBacktest() {
    const b = D.BACKTEST;
    $("backtest").innerHTML = ["bull", "bear"].map((k) => `<article class="scenario">
      <h3>${t(k)}</h3>
      <p><b>${t("minePath")}</b> — ${b[k].mine}</p>
      <p><b>${t("spotPath")}</b> — ${b[k].spot}</p>
    </article>`).join("");
  }

  function renderInfra() {
    $("countryTable").innerHTML = `<thead><tr><th>${t("country")}</th><th>${t("powerPrice")}</th><th>${t("climate")}</th><th>${t("policy")}</th><th>${t("infraScore")}</th></tr></thead><tbody>` +
      D.COUNTRIES.map((c) => `<tr><td>${c.name}</td><td>${c.power}</td><td>${c.climate}</td><td>${c.policy}</td><td>${c.infra}</td></tr>`).join("") + "</tbody>";
    $("coolGrid").innerHTML = D.COOLING.map((c) => `<article class="card panel"><h3>${c.title}</h3><p class="rich">${c.body}</p><div class="diagram">${c.diagram}</div></article>`).join("");
  }

  function renderAcademy() {
    $("stepList").innerHTML = D.STEPS.map((s) => `<article class="card step"><div class="step-no">${s.n}</div><div><h3>${s.title}</h3><p class="rich">${s.body}</p></div></article>`).join("");
    $("glossList").innerHTML = D.GLOSSARY.map((g, i) => `<article class="term" data-term="${i}"><h3>${g.term}</h3><p>${g.body}</p></article>`).join("");
    $("checkList").innerHTML = D.CHECKS.map((c) => `<article class="check-item"><span class="tag ${c.tag}">${c.tag === "good" ? "KEEP" : "REJECT"}</span><div><b>${c.title}</b><p class="rich">${c.body}</p></div></article>`).join("");
    $("logTable").innerHTML = `<thead><tr><th>${t("logCode")}</th><th>${t("meaning")}</th><th>${t("action")}</th></tr></thead><tbody>` +
      D.LOGS.map((l) => `<tr><td><code>${l.code}</code></td><td>${l.meaning}</td><td>${l.action}</td></tr>`).join("") + "</tbody>";
  }

  function renderSolo() {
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
    renderSolo();
    const unit = $("soloUnit").value;
    const hs = toHs($("soloHash").value, unit);
    const pDay = 1 - Math.pow(1 - hs / state.hashrateHs, 144);
    const hit = Math.random() < pDay;
    $("soloOut").innerHTML += `<p><b>${hit ? t("soloHit") : t("soloMiss")}</b></p>`;
  }

  function renderSimStats() {
    $("simStats").innerHTML = [
      metric(t("simShares"), String(state.simShares), ""),
      metric(t("simRejects"), String(state.simRejects), ""),
      metric(t("simEarn"), state.simCoins.toFixed(8) + " BTC", "simulated")
    ].join("");
  }

  function startSim() {
    stopSim();
    $("simLog").textContent = "";
    state.simShares = 0; state.simRejects = 0; state.simCoins = 0;
    const hash = Number($("simHash").value) || 1;
    state.simTimer = setInterval(() => {
      const reject = Math.random() < 0.04;
      if (reject) state.simRejects += 1;
      else {
        state.simShares += 1;
        state.simCoins += btcPerDay(hash * 1e12) / 86400 * 2.2;
      }
      const line = new Date().toLocaleTimeString() + (reject ? "  REJECT  stale share" : "  ACCEPT share  diff=" + num(diffT(state.difficulty), 1) + "T");
      $("simLog").textContent = (line + "\n" + $("simLog").textContent).slice(0, 1800);
      renderSimStats();
    }, 900);
  }
  function stopSim() {
    if (state.simTimer) clearInterval(state.simTimer);
    state.simTimer = null;
  }

  function renderAll() {
    renderTicker();
    renderFees();
    renderChart();
    renderPools();
    renderPrices();
    renderFilters();
    renderMiners();
    renderPlans();
    renderDiy();
    renderCalc();
    renderBacktest();
    renderInfra();
    renderAcademy();
    renderSolo();
    renderSimStats();
    setLivePill();
  }

  function bind() {
    $("hwFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.filter = btn.getAttribute("data-filter");
      renderFilters();
      renderMiners();
    });
    $("minerGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-review]");
      if (btn) openReview(btn.getAttribute("data-review"));
    });
    $("drawerClose").addEventListener("click", closeReview);
    $("drawerBack").addEventListener("click", closeReview);
    $("calcRun").addEventListener("click", () => { state.kwh = Number($("calcKwh").value) || 0.07; renderCalc(); renderMiners(); });
    ["calcCoin", "calcHash", "calcUnit", "calcPower", "calcPrice", "calcKwh", "calcFee", "calcUptime"].forEach((id) => {
      $(id).addEventListener("change", () => { renderCalc(); renderMiners(); });
    });
    $("diyAdd").addEventListener("click", () => {
      const id = $("diyMiner").value;
      const qty = Math.max(1, Number($("diyQty").value) || 1);
      const found = state.diy.find((r) => r.id === id);
      if (found) found.qty += qty; else state.diy.push({ id, qty });
      renderDiy();
    });
    $("diyLines").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-diy-del]");
      if (!btn) return;
      state.diy.splice(Number(btn.getAttribute("data-diy-del")), 1);
      renderDiy();
    });
    $("diyKwh").addEventListener("change", renderDiy);
    $("diyExport").addEventListener("click", async () => {
      const text = buildExport(diyTotals());
      try { await navigator.clipboard.writeText(text); alert(t("copied")); }
      catch (e) { $("diyPreview").textContent = text; }
    });
    $("soloCalc").addEventListener("click", renderSolo);
    $("soloDraw").addEventListener("click", drawSolo);
    $("simStart").addEventListener("click", startSim);
    $("simStop").addEventListener("click", stopSim);
    $("glossList").addEventListener("click", (e) => {
      const term = e.target.closest(".term");
      if (term) term.classList.toggle("is-open");
    });
    document.addEventListener("nexa:lang", () => renderAll());
    $("simLog").textContent = t("simIdle");
  }

  async function boot() {
    I.fillSelect();
    I.apply("en");
    bind();
    renderAll();
    $("liveLabel").textContent = t("liveSync");
    const localePromise = I.detectLocale().then((loc) => {
      state.country = loc.country || "";
      state.currency = loc.currency || "USD";
      I.apply(loc.lang || "en");
    }).catch(() => {});
    await fetchLiveBlockchainData();
    await localePromise;
    renderAll();
  }

  window.fetchLiveBlockchainData = fetchLiveBlockchainData;
  boot();
})();
