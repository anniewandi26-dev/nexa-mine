/* NEXA MINE · 36-language engine. Opening language follows IP country.
   Manual selection works for the current visit. IP addresses are never displayed or stored. */
(function (global) {
  const LANGS = [
    { code: "en", native: "English", dir: "ltr" },
    { code: "zh", native: "简体中文", dir: "ltr" },
    { code: "zh-TW", native: "繁體中文", dir: "ltr" },
    { code: "ja", native: "日本語", dir: "ltr" },
    { code: "ko", native: "한국어", dir: "ltr" },
    { code: "es", native: "Español", dir: "ltr" },
    { code: "fr", native: "Français", dir: "ltr" },
    { code: "de", native: "Deutsch", dir: "ltr" },
    { code: "it", native: "Italiano", dir: "ltr" },
    { code: "pt", native: "Português", dir: "ltr" },
    { code: "ru", native: "Русский", dir: "ltr" },
    { code: "ar", native: "العربية", dir: "rtl" },
    { code: "he", native: "עברית", dir: "rtl" },
    { code: "fa", native: "فارسی", dir: "rtl" },
    { code: "hi", native: "हिन्दी", dir: "ltr" },
    { code: "bn", native: "বাংলা", dir: "ltr" },
    { code: "id", native: "Bahasa Indonesia", dir: "ltr" },
    { code: "ms", native: "Bahasa Melayu", dir: "ltr" },
    { code: "th", native: "ไทย", dir: "ltr" },
    { code: "vi", native: "Tiếng Việt", dir: "ltr" },
    { code: "tr", native: "Türkçe", dir: "ltr" },
    { code: "pl", native: "Polski", dir: "ltr" },
    { code: "nl", native: "Nederlands", dir: "ltr" },
    { code: "sv", native: "Svenska", dir: "ltr" },
    { code: "uk", native: "Українська", dir: "ltr" },
    { code: "cs", native: "Čeština", dir: "ltr" },
    { code: "ro", native: "Română", dir: "ltr" },
    { code: "hu", native: "Magyar", dir: "ltr" },
    { code: "el", native: "Ελληνικά", dir: "ltr" },
    { code: "da", native: "Dansk", dir: "ltr" },
    { code: "fi", native: "Suomi", dir: "ltr" },
    { code: "no", native: "Norsk", dir: "ltr" },
    { code: "bg", native: "Български", dir: "ltr" },
    { code: "tl", native: "Filipino", dir: "ltr" },
    { code: "sw", native: "Kiswahili", dir: "ltr" },
    { code: "ur", native: "اردو", dir: "rtl" }
  ];

  const COUNTRY_LANG = {
    US:"en", GB:"en", AU:"en", NZ:"en", IE:"en", CA:"en", SG:"en", PH:"tl", ZA:"en", NG:"en", KE:"sw",
    GH:"en", UG:"sw", TZ:"sw", ZW:"en", ZM:"en", MW:"en", BW:"en", NA:"en", SL:"en", LR:"en", GM:"en",
    JM:"en", TT:"en", BB:"en", BS:"en", BZ:"en", GY:"en", AG:"en", DM:"en", GD:"en", KN:"en", LC:"en", VC:"en",
    PG:"en", FJ:"en", SB:"en", VU:"en", WS:"en", TO:"en", KI:"en", NR:"en", TV:"en", PW:"en", FM:"en", MH:"en",
    MT:"en", GI:"en", IM:"en", JE:"en", GG:"en", KY:"en", BM:"en", VG:"en", AI:"en", MS:"en", TC:"en", FK:"en",
    GU:"en", AS:"en", MP:"en", VI:"en", PR:"es",
    CN:"zh", TW:"zh-TW", HK:"zh-TW", MO:"zh-TW", JP:"ja", KR:"ko", KP:"ko",
    ES:"es", MX:"es", AR:"es", CO:"es", CL:"es", PE:"es", VE:"es", EC:"es", UY:"es", BO:"es", PY:"es", CR:"es", PA:"es", GT:"es", DO:"es", CU:"es",
    HN:"es", SV:"es", NI:"es", GQ:"es", AD:"es",
    FR:"fr", BE:"nl", CH:"de", LU:"fr", MC:"fr", CI:"fr", SN:"fr", ML:"fr", BF:"fr", NE:"fr", TG:"fr", BJ:"fr",
    GA:"fr", CG:"fr", CD:"fr", CM:"fr", MG:"fr", HT:"fr", GN:"fr", TD:"fr", CF:"fr", DJ:"fr", KM:"fr", BI:"fr", RW:"fr",
    GF:"fr", GP:"fr", MQ:"fr", RE:"fr", YT:"fr", NC:"fr", PF:"fr", WF:"fr", PM:"fr", BL:"fr", MF:"fr",
    DE:"de", AT:"de", LI:"de",
    IT:"it", SM:"it", VA:"it", PT:"pt", BR:"pt", AO:"pt", MZ:"pt", CV:"pt", GW:"pt", ST:"pt", TL:"pt",
    RU:"ru", BY:"ru", KZ:"ru", KG:"ru",
    SA:"ar", AE:"ar", EG:"ar", QA:"ar", KW:"ar", BH:"ar", OM:"ar", JO:"ar", IQ:"ar", MA:"ar", DZ:"ar", TN:"ar", LY:"ar", LB:"ar", YE:"ar", SY:"ar", SD:"ar", MR:"ar", PS:"ar", EH:"ar",
    IL:"he", IR:"fa", AF:"fa",
    IN:"hi", BD:"bn", ID:"id", MY:"ms", BN:"ms", TH:"th", VN:"vi", TR:"tr", PL:"pl", NL:"nl", SR:"nl", AW:"nl", CW:"nl", SX:"nl",
    SE:"sv", AX:"sv", UA:"uk",
    CZ:"cs", SK:"cs", RO:"ro", MD:"ro", HU:"hu", GR:"el", CY:"el", DK:"da", FO:"da", GL:"da", FI:"fi", NO:"no", BG:"bg",
    PK:"ur"
  };

  const COUNTRY_CCY = {
    US:"USD", EC:"USD", PA:"USD", SV:"USD", ZW:"USD",
    GB:"GBP", AU:"AUD", NZ:"NZD", CA:"CAD", SG:"SGD", HK:"HKD", JP:"JPY", KR:"KRW", CN:"CNY", TW:"TWD",
    CH:"CHF", LI:"CHF", SE:"SEK", NO:"NOK", DK:"DKK", PL:"PLN", CZ:"CZK", HU:"HUF", RO:"RON", BG:"BGN",
    TR:"TRY", RU:"RUB", UA:"UAH", KZ:"KZT", IN:"INR", BD:"BDT", PK:"PKR", ID:"IDR", MY:"MYR", TH:"THB",
    VN:"VND", PH:"PHP", AE:"AED", SA:"SAR", QA:"QAR", KW:"KWD", BH:"BHD", OM:"OMR", IL:"ILS", IR:"IRR",
    EG:"EGP", ZA:"ZAR", NG:"NGN", KE:"KES", BR:"BRL", MX:"MXN", AR:"ARS", CL:"CLP", CO:"COP", PE:"PEN",
    IS:"ISK", MYR:"MYR"
  };
  ["AT","BE","CY","EE","FI","FR","DE","GR","IE","IT","LV","LT","LU","MT","NL","PT","SK","SI","ES","HR"].forEach((c) => { COUNTRY_CCY[c] = "EUR"; });

  const en = {
    skip: "Skip to content",
    brandTag: "Global mining intelligence desk",
    navHome: "Home", navDash: "Network", navHw: "Hardware", navPlans: "Plans", navCalc: "Calculator", navInfra: "Sites", navAcademy: "Academy",
    navChain: "Chain watch", navEcon: "Hashprice", navSolo: "Solo odds", navDiy: "DIY sheet", navPower: "Power stress", navBack: "Backtest", navSites: "Jurisdictions", navCool: "Cooling", navGuide: "8-step guide", navGloss: "Glossary", navInspect: "Used-miner check",
    dirTitle: "Topic directory", dirLead: "Each subject now has its own page. Open one desk at a time instead of scrolling the whole site.",
    todayTitle: "Today’s desk", todayLead: "Three live readings from the same public price and difficulty model used by the calculators. These are planning figures, not a wallet balance.",
    todayBest: "Best net at $0.07", todayBreak: "S21 XP break-even power", todayMachine: "Reference machine",
    pathTitle: "Three honest starting points", pathLead: "Most visitors need a path before they need a catalog. Pick the one that matches the building, the noise limit, and the power bill.",
    pathHome: "Home or desk", pathHomeBody: "A quiet board can teach pool setup. A full air ASIC needs a garage, a dedicated circuit, and a plan for heat.",
    pathHost: "Hosted hall", pathHostBody: "Containers and racks move noise and electrical work off the house. The contract power price still decides the result.",
    pathWait: "Wait and measure", pathWaitBody: "If today’s break-even power is below your real electricity price, the useful move is to keep the meter reading and skip the invoice.",
    pathOpen: "Open this path",
    adKicker: "NEXA MINE desk",
    adTitle: "Look at the mine before you price a machine.",
    adLead: "Real mining halls, live network figures, and electricity math. This desk does not mine on your computer, and mining can lose money.",
    adEnter: "Enter the desk",
    adLoading: "Opening the desk",
    adWait: "The page opens after 10 seconds.",
    adPhoto: "Real Bitcoin mining hall with racks and green status lights. Marko Ahtisaari, CC BY 2.0.",
    safariTitle: "Open this page in Safari",
    safariLead: "Opening this page in Safari makes the desk easier to use and shows the fuller color view.",
    safariNote: "After this page is opened in Safari, the site runs normally.",
    safariHidden: "This notice stays hidden while Safari is in use.",
    safariHelp: "If Safari does not open by itself, use the button below. This window does not close on its own.",
    safariOpen: "Open in Safari",
    safariShotHall: "Mining hall",
    safariShotMiner: "Air miner",
    safariShotBoard: "Hashboard",
    safariMineNet: "Read network hashrate, difficulty, and the next halving before pricing a machine.",
    safariMinePower: "Electricity price decides whether a miner is a business or a heater.",
    safariMineRisk: "The photos are real mines and machines. Mining can lose money.",
    langLabel: "Language",
    heroKicker: "On-chain first · hardware second · electricity always",
    heroTitle: "See the network, price the machine, then decide if mining still makes sense.",
    heroLead: "NEXA MINE pulls live Bitcoin hashrate, difficulty, block height, pool share, and multi-coin prices from public APIs. Every calculator on this desk uses those numbers, and falls back to a dated real snapshot if the network is slow or rate-limited.",
    ctaCalc: "Open ROI calculator", ctaAcademy: "Read the 8-step farm guide",
    dashTitle: "Hashrate panorama",
    dashLead: "A working desk for the Bitcoin network: current hashrate, difficulty, next halving, recommended on-chain fees, and the daily subsidy of 450 BTC after the April 2024 halving.",
    chartTitle: "30-day network hashrate",
    chartLegend: "Daily average hashrate from mempool.space, plotted in EH/s. A rising line means more machines came online or existing fleets were upgraded.",
    poolTitle: "Pool share · last 7 days",
    poolLegend: "Share is estimated from blocks found, not from a private hashrate report. Unknown blocks are kept visible so the picture stays honest.",
    priceTitle: "Live coin prices used by every calculator",
    priceNote: "Coin prices come from CoinGecko’s public simple-price endpoint and are shown in US dollars. Your IP address is never stored or displayed.",
    chainKicker: "Live chain watch",
    chainTitle: "Bitcoin chain desk",
    chainLead: "This desk reads public Bitcoin data. The age clock moves every second. Height, blocks, difficulty adjustment, and the mempool refresh from mempool.space about once a minute. Nothing here is mined on your computer.",
    chainWaiting: "Waiting for the public chain feed",
    chainLive: "Public chain feed connected",
    chainStale: "Chain feed paused · showing the last good read",
    chainAge: "Time since the tip block",
    chainTip: "Tip block",
    chainHashprice: "Hashprice",
    chainSats: "Sats per TH per day",
    adjTitle: "Difficulty adjustment",
    adjProgress: "Epoch progress",
    adjChange: "Estimated change",
    adjRemain: "Blocks remaining",
    adjEta: "Estimated retarget",
    adjPrev: "Previous adjustment",
    adjPace: "Average block time",
    mempoolTitle: "Mempool now",
    mempoolCount: "Waiting transactions",
    mempoolSize: "Mempool size",
    mempoolFees: "Fees waiting",
    blocksTitle: "Latest confirmed blocks",
    blocksLegend: "Pool names, transaction counts, fees, and rewards come from the public block record. A dash means that field was not in the feed.",
    blockHeight: "Height",
    blockTime: "Time",
    blockPool: "Pool",
    blockTx: "Tx",
    blockFees: "Fees",
    blockReward: "Reward",
    econTitle: "Hashprice and break-even electricity",
    econLead: "Hashprice is the live USD income of one petahash for one day, before power. The table then prices each listed machine from today’s network data and shows the electricity price where that machine’s daily net reaches zero.",
    econNote: "These rows are calculations, not wallet balances. Revenue uses the same live price and difficulty model as the hardware cards, including the 98% planning factor. Power assumes the machine runs the full day. Scrypt rows include both Litecoin and Dogecoin, matching the rest of this desk. Indicative machine prices are not used in the break-even column.",
    econMachine: "Machine",
    econGross: "Daily gross",
    econKwh: "kWh / day",
    econBreak: "Break-even power",
    econNet: "Net at $0.07",
    chainUnavailable: "This public feed did not answer. No placeholder number is shown.",
    simTitle: "AI mining console",
    simLead: "After this console starts, the page script drives the room view: rig motion, hashrate jitter, and share rolls. This is an operations display, not a revenue dashboard.",
    opsKicker: "AI duty desk", opsLive: "AI watch running", opsIdle: "AI watch stopped", opsDuty: "AI duty",
    opsIdleStatus: "Console stopped. Start it to watch the simulated fleet.",
    opsAiTemp: "Watching reject rate and board temperature...",
    opsAiReject: "Checking stale shares against pool latency...",
    opsAiFan: "Balancing fan duty against intake air...",
    opsAiShare: "Rolling the next local share...",
    opsAccess: "Session id", opsTrack: "Track", opsTrackVal: "Local SHA-256 fleet",
    opsHardware: "Hardware", opsLoad: "Applied load",
    opsNote: "The picture is advanced by the page script. It does not use your computer to mine, and it is not a wallet balance.",
    opsHash: "Realtime hashrate", opsIntake: "Intake", opsPower: "Power draw", opsFleet: "Online fleet", opsOnline: "online",
    opsLog: "AI mining log", opsSettings: "Console settings",
    opsShareOk: "share valid", opsShareBad: "share rejected", opsBlock: "block found",
    opsBoot: "AI watch started. Local simulation only.", opsStop: "AI watch stopped.",
    simHash: "Nameplate hashrate", simPower: "Wall power (W)", simStart: "Start miner", simStop: "Stop",
    simMiner: "Machine", simMode: "Mode", simPool: "Pool · expected share credit", simSolo: "Solo · block lottery",
    simAmbient: "Intake air (°C)", simLatency: "Pool latency (ms)", simTemp: "Chip temp", simFan: "Fan duty",
    simHrNow: "Live hashrate", simPowerNow: "Wall draw", simNet: "Session net", simRuntime: "Runtime",
    simStale: "Stale", simRunning: "hashing", simStopped: "stopped",
    simNote: "Share timing follows the real formula: expected seconds per share = share difficulty × 2^32 / hashrate. The console picks a share difficulty that lands near one share every few seconds so the log stays readable. No stratum connection is opened.",
    lastSync: "Last sync", nextSync: "Next refresh", refreshHour: "Live figures refresh every hour", minutes: "min",
    syncLive: "LIVE FEED", syncStale: "LAST GOOD LIVE FEED", syncSnap: "DATED SNAPSHOT", liveStale: "LIVE · STALE",
    soloTitle: "Solo block lottery",
    soloLead: "Solo mining is a lottery whose odds are set by today’s real network difficulty. A desktop Bitaxe can still win, but the waiting time is measured in centuries, not evenings.",
    soloHash: "Solo hashrate", soloUnit: "Unit", soloCalc: "Calculate real odds", soloDraw: "Draw one simulated day",
    hwTitle: "Hardware and pricing library",
    hwLead: "Twelve working machines, from a 17-watt desktop lottery miner to hydro and immersion flagships. Open any card for power, chip layout, deployment, pros and cons, and a live daily P&L.",
    hwPriceNote: "Hardware figures are indicative USD desk quotes from public listings checked on 29 Dec 2026. They are not a live checkout price. Seller, condition, shipping, and tax change the invoice. Daily net and daily power are calculated from live coin price, live difficulty, each machine’s watts, and the default $0.07/kWh electricity assumption.",
    planTitle: "Mining plans and hosting",
    planLead: "Four budget bands, each with power work, networking, exhaust, noise control, and a realistic operating-cost sheet. The DIY bill of materials is on its own page.",
    diyTitle: "Dream farm DIY sheet",
    diyLead: "Add machines, set your electricity price, and export a professional configuration list with monthly power cost and estimated monthly net.",
    diyMiner: "Machine", diyQty: "Quantity", diyAdd: "Add to sheet", diyExport: "Export configuration",
    calcTitle: "ROI calculator · finance desk",
    calcLead: "Enter hashrate, power, machine price, pool fee, and electricity. The desk uses live coin prices and live Bitcoin difficulty, then stress-tests the same machine from $0.02 to $0.12 per kWh.",
    calcCoin: "Coin / algorithm", calcHash: "Hashrate", calcUnit: "Hashrate unit", calcPower: "Power (W)", calcPrice: "Machine price (USD)",
    calcKwh: "Electricity ($/kWh)", calcFee: "Pool fee (%)", calcUptime: "Uptime (%)", calcRun: "Recalculate", calcResult: "Today’s estimate",
    calcNote: "These figures assume today’s price and difficulty stay flat. They are an operations model, not a promise of income. Difficulty usually rises when price rises.",
    sensTitle: "Electricity sensitivity stress table",
    sensLead: "The same machine, the same coin price, eleven power prices. Read down the net column: this is usually the number that decides whether a miner is a business or a heater.",
    backTitle: "Historical backtest · mine and hold vs buy spot",
    backLead: "A $5,000 mining path and a $5,000 spot-buy path behave differently in bull and bear markets. Mining adds hardware decay, electricity, and difficulty risk. Spot adds price risk with no operating cost. Neither path is free money.",
    infraTitle: "Sites, energy, and cooling",
    infraLead: "Eight mining jurisdictions compared on industrial power, climate, policy, and infrastructure, then a practical cooling chapter from air to immersion and home silencer boxes.",
    acadTitle: "Academy and field encyclopedia",
    acadLead: "Eight steps from a load calculation to tax records, sixteen glossary terms you can open, and a ten-point used-miner inspection list with real kernel log errors.",
    glossTitle: "Sixteen core mining terms",
    checkTitle: "Used-miner inspection · 10-point red/black list",
    logTitle: "Kernel log error decoder",
    footerDisc: "NEXA MINE is an educational intelligence desk. Mining can lose money. Electricity contracts, import rules, noise bylaws, and tax treatment differ by country. Nothing here is financial, legal, or electrical advice. Verify every quote, breaker size, and pool address before you spend money.",
    footerSrc: "Live sources: mempool.space mining and fee APIs, CoinGecko public prices, optional Kaspa/Litecoin/Dogecoin/Alephium public stats, and a dated on-chain snapshot for fallback. Every amount on this page is shown in US dollars. IP lookup is used only to choose the opening language. The address itself is never shown or stored. You can change the language at any time.",
    photoNote: "Photographs are real, freely licensed images from Wikimedia Commons. Captions say what each photo actually shows. Older machines are used as visual references when a current SKU has no reusable photo.",
    close: "Close",
    liveOn: "LIVE ON-CHAIN API", liveSnap: "SNAPSHOT FALLBACK", liveSync: "SYNCING",
    mHash: "Network hashrate", mDiff: "Difficulty", mHeight: "Block height", mHalve: "Next halving", mBlocks: "Blocks remaining", mDays: "Est. days", mIssue: "Daily subsidy",
    feeFast: "Fastest fee", feeHalf: "30-min fee", feeHour: "1-hour fee", feeEcon: "Economy fee", dailyIssue: "Daily issuance",
    blocks: "blocks", share: "share", viewReview: "Open deep review", indicative: "Indicative USD",
    hashLabel: "Hashrate", powerLabel: "Power", prosCons: "4 · Pros & cons", keepTag: "KEEP", rejectTag: "REJECT",
    afterPool: "after pool fee", modelProfit: "profitable on this model", modelLoss: "loss on this model",
    beforePower: "before power", model30: "30-day model",
    dayGross: "Daily gross", dayPower: "Daily power", dayNet: "Daily net", payback: "Payback", never: "No payback",
    filterAll: "All", filterDesk: "Desktop", filterAir: "Air SHA-256", filterHydro: "Hydro", filterScrypt: "Scrypt", filterKas: "Kaspa", filterAlph: "Alephium",
    powerReq: "1 · Hardware specs and power", chips: "2 · Chips and internal layout", deploy: "3 · Real deployment advice", pros: "Pros", cons: "Cons", livePnl: "5 · Live daily P&L", summary: "Desk verdict",
    remove: "Remove", monthlyPower: "Monthly power", monthlyNet: "Monthly net", capex: "Hardware capex",
    exportHead: "NEXA MINE dream-farm configuration",
    sensKwh: "Power price", sensGross: "Gross / day", sensCost: "Power / day", sensNet: "Net / day", sensDays: "Payback days",
    country: "Country / region", powerPrice: "Industrial power", climate: "Climate", policy: "Policy", infraScore: "Infrastructure",
    bull: "Bull market", bear: "Bear market", minePath: "Mine and hold $5,000", spotPath: "Buy spot $5,000",
    logCode: "Log code", meaning: "What it means", action: "What to do",
    simShares: "Accepted shares", simRejects: "Rejected", simEarn: "Simulated coins", simIdle: "Cabin idle. Start it to watch shares arrive.",
    soloBlock: "Odds per block", soloDay: "Chance in one day", soloOneIn: "About 1 in", soloWait: "Expected wait",
    soloHit: "Simulated day: a block landed. On the real network this would be extraordinary luck.",
    soloMiss: "Simulated day: no block. This is the normal solo outcome.",
    copied: "Configuration copied to the clipboard.", days: "days", emptyDiy: "Add at least one machine to build a sheet.",
    powerPlan: "Power work", netPlan: "Network", coolPlan: "Cooling and noise", costPlan: "Operating costs",
    reviewBtn: "View deep review and teardown"
  };

  function pack(map) {
    const out = {};
    Object.keys(en).forEach((k) => { out[k] = map[k] || en[k]; });
    return out;
  }

  const STRINGS = {
    en,
    zh: pack({
      skip: "跳到正文", brandTag: "全球挖矿情报台",
      navHome: "首页", navDash: "网络全景", navHw: "设备库", navPlans: "方案托管", navCalc: "收益计算", navInfra: "矿场", navAcademy: "学院",
      navChain: "链上观察", navEcon: "算力收益", navSolo: "独立挖矿", navDiy: "自建清单", navPower: "电价压力", navBack: "历史回测", navSites: "矿区电力", navCool: "散热", navGuide: "八步指南", navGloss: "术语", navInspect: "验机",
      dirTitle: "主题目录", dirLead: "每个主题单独成页。一次只打开一个工作台，不用在一整页里往下翻。",
      todayTitle: "今日结论", todayLead: "三个读数来自计算器用的同一套公开币价和难度。这是规划数字，不是钱包余额。",
      todayBest: "电价 0.07 美元时净收益最高", todayBreak: "S21 XP 回本电价", todayMachine: "对照机型",
      pathTitle: "三个老实的起点", pathLead: "多数人先要一条路，再要目录。按房子、噪音和电费选。",
      pathHome: "家用或桌面", pathHomeBody: "安静的小板可以学矿池设置。完整风冷矿机需要车库、独立电路和排热方案。",
      pathHost: "托管机房", pathHostBody: "集装箱和机架把噪音与电力工程移出住宅。合同电价仍然决定结果。",
      pathWait: "先测量再决定", pathWaitBody: "如果今天的回本电价低于你的真实电价，先留下电表读数，比先付机器款更有用。",
      pathOpen: "打开这条路",
      adKicker: "NEXA MINE 工作台",
      adTitle: "先看矿场，再给机器定价。",
      adLead: "真实矿场照片、实时网络数字和电费测算。这个工作台不会用你的电脑挖矿，挖矿也可能亏钱。",
      adEnter: "进入页面",
      adLoading: "正在进入工作台",
      adWait: "10 秒后打开页面。",
      adPhoto: "真实比特币矿场，机架亮着绿色状态灯。Marko Ahtisaari，CC BY 2.0。",
      safariTitle: "请用 Safari 打开此页面",
      safariLead: "使用 Safari 浏览器打开此页面，可以更有效地操作，并获得更丰富的彩色观感。",
      safariNote: "此页面在 Safari 浏览器中打开后，网站即可正常运行。",
      safariHidden: "此提示在检测到 Safari 时保持隐藏。",
      safariHelp: "如果没有自动打开 Safari，请点下方按钮。这个窗口不会自行关闭。",
      safariOpen: "使用Safari浏览器打开",
      safariShotHall: "矿场机房",
      safariShotMiner: "风冷矿机",
      safariShotBoard: "算力板",
      safariMineNet: "先看全网算力、难度和下次减半，再给矿机定价。",
      safariMinePower: "电价决定一台矿机是生意，还是一台取暖器。",
      safariMineRisk: "照片是真实矿场和机器。挖矿可能亏钱。",
      langLabel: "语言",
      heroKicker: "先看链上，再看机器，电费永远第一",
      heroTitle: "先看懂全网，再给矿机定价，最后判断挖矿是否还划算。",
      heroLead: "NEXA MINE 从公开接口拉取比特币实时算力、难度、区块高度、矿池占比和多币种价格。本站所有计算器都使用这些数字；若网络缓慢或接口限流，会平滑回退到带日期的真实快照。",
      ctaCalc: "打开收益计算器", ctaAcademy: "阅读八步建场指南",
      dashTitle: "算力全景",
      dashLead: "比特币网络工作台：当前算力、难度、下次减半、推荐链上手续费，以及 2024 年 4 月减半后每天 450 BTC 的补贴产量。",
      chartTitle: "近 30 天全网算力",
      chartLegend: "数据来自 mempool.space 的日均算力，单位 EH/s。曲线上升通常表示更多矿机上线，或旧机器被更高效的机型替换。",
      poolTitle: "矿池占比 · 近 7 天",
      poolLegend: "占比按出块数量估算，不是矿池自己报的算力。未知出块也会显示，避免画面被粉饰。",
      priceTitle: "所有计算器共用的实时币价",
      priceNote: "币价来自 CoinGecko 公开报价，页面一律以美元显示。不会显示或存储你的 IP。",
      simTitle: "AI 自动挖矿台",
      simLead: "进入本台后，页面脚本会自动推进机房画面：机组转动、算力波动、份额滚动。这是运维显示，不是收益看板。",
      opsKicker: "AI 挖矿台", opsLive: "AI 自动挖矿中", opsIdle: "AI 值守已停止", opsDuty: "AI 值守",
      opsIdleStatus: "控制台已停止。启动后可查看模拟机队。",
      opsAiTemp: "正在盯拒绝率与板卡温度...",
      opsAiReject: "正在核对过期份额与矿池延迟...",
      opsAiFan: "正在按进风温度调节风扇...",
      opsAiShare: "正在滚动下一次本地份额...",
      opsAccess: "接入编号", opsTrack: "轨道", opsTrackVal: "本地 SHA-256 机队",
      opsHardware: "硬件", opsLoad: "申请负荷",
      opsNote: "画面由页面脚本自动推进，不会调用你的电脑去挖矿，也不是收益钱包余额。",
      opsHash: "实时算力", opsIntake: "进风", opsPower: "示意功耗", opsFleet: "在运机组", opsOnline: "在线",
      opsLog: "AI 挖矿日志", opsSettings: "控制台设置",
      opsShareOk: "份额有效", opsShareBad: "份额拒绝", opsBlock: "发现区块",
      opsBoot: "AI 值守已启动，仅为本地模拟。", opsStop: "AI 值守已停止。",
      simHash: "标称算力", simPower: "墙电功耗 (W)", simStart: "启动机", simStop: "停止",
      simMiner: "设备", simMode: "模式", simPool: "矿池 · 按份额记账", simSolo: "独立 · 爆块抽奖",
      simAmbient: "进风温度 (°C)", simLatency: "矿池延迟 (ms)", simTemp: "芯片温度", simFan: "风扇负载",
      simHrNow: "实时算力", simPowerNow: "当前功耗", simNet: "本轮净利", simRuntime: "运行时间",
      simStale: "过期", simRunning: "正在哈希", simStopped: "已停止",
      simNote: "份额间隔按真实公式计算：期望秒数 = 份额难度 × 2^32 / 算力。控制台会选一个大约几秒出一个份额的难度，方便阅读日志。不会打开任何矿池连接。",
      lastSync: "上次同步", nextSync: "下次刷新", refreshHour: "实时数据每小时自动更新", minutes: "分钟",
      syncLive: "实时数据", syncStale: "沿用上次成功的实时数据", syncSnap: "带日期的快照", liveStale: "实时 · 本轮未刷新",
      soloTitle: "Solo 独立爆块抽奖",
      soloLead: "独立挖矿是一场由今日真实难度决定赔率的抽奖。桌面 Bitaxe 仍有机会爆块，但等待时间通常按世纪计，而不是按晚上计。",
      soloHash: "独立算力", soloUnit: "单位", soloCalc: "计算真实概率", soloDraw: "模拟抽取一天",
      hwTitle: "设备与报价库",
      hwLead: "十二款在用设备，从十几瓦的桌面彩票矿机到液冷旗舰。打开任意卡片，可看供电、芯片布局、部署建议、优缺点和实时日收益。",
      hwPriceNote: "设备价格是 2026 年 12 月 29 日核对过的公开挂牌美元参考价，不是实时结账价。卖家、成色、运费和税费会改变最终账单。日净利和日电费按实时币价、实时难度、机器功耗，以及默认每度 0.07 美元电价计算。",
      planTitle: "挖矿方案与托管",
      planLead: "四档预算，每档都写清电力改造、网络、排风降噪和真实运营成本。自建配置单在单独一页。",
      diyTitle: "我的梦幻矿场 DIY 配置单",
      diyLead: "加入矿机、设定电价，导出包含设备明细、预估月电费和预估月净利的专业清单。",
      diyMiner: "设备", diyQty: "数量", diyAdd: "加入清单", diyExport: "导出配置单",
      calcTitle: "收益与回本计算器 · 金融台",
      calcLead: "输入算力、功耗、机器价格、矿池费和电价。计算台使用实时币价和实时比特币难度，并给出 0.02 到 0.12 美元/度的电费压力表。",
      calcCoin: "币种 / 算法", calcHash: "算力", calcUnit: "算力单位", calcPower: "功耗 (W)", calcPrice: "机器价格 (美元)",
      calcKwh: "电价 ($/kWh)", calcFee: "矿池费 (%)", calcUptime: "在线率 (%)", calcRun: "重新计算", calcResult: "今日估算",
      calcNote: "这些数字假设今日价格和难度暂时不变。它们是运营模型，不是收益承诺。价格上涨时，难度通常也会上升。",
      sensTitle: "电费敏感度压力测试表",
      sensLead: "同一台机器、同一币价、十一档电价。请顺着净利一列往下看：它通常决定矿机是生意还是电暖器。",
      backTitle: "历史回测 · 挖矿持币 vs 直接买币",
      backLead: "同样 5000 美元，买矿机挖矿并持币，和直接现货买币，在牛市和熊市里路径不同。挖矿多了硬件折旧、电费和难度风险；现货只有价格风险，没有运营成本。两条路都不是稳赚。",
      infraTitle: "矿场、能源与散热",
      infraLead: "对比八个矿业司法辖区的工业电价、气候、政策与基建，再讲解从风冷、液冷到家庭隔音箱的散热工程。",
      acadTitle: "新手学院与实操百科",
      acadLead: "从电力负荷测算到税务记录的八个步骤、十六条可展开术语，以及带真实内核报错的二手矿机十项验机清单。",
      glossTitle: "十六个核心矿业术语",
      checkTitle: "二手矿机验机 · 十项红黑榜",
      logTitle: "内核日志报错解读",
      footerDisc: "NEXA MINE 是教育向情报台。挖矿可能亏钱。电价合同、进口规则、噪音条例和税务处理因国家而异。本页不构成投资、法律或电气建议。花钱前请核实报价、空开规格和矿池地址。",
      footerSrc: "实时来源：mempool.space 挖矿与手续费接口、CoinGecko 公开价格、可选的 Kaspa/莱特币/狗狗币/Alephium 公开统计，以及带日期的链上快照兜底。本页所有金额都以美元显示。IP 查询只用于决定打开时的语言，地址本身不会显示或存储。你可以随时手动改语言。",
      photoNote: "页面照片均为 Wikimedia Commons 上可合法复用的真实摄影。图注写明照片实际拍到的内容。若某款现售机型没有可复用实拍，会用同类型真实设备照片作参考，并在图注中说明。",
      close: "关闭",
      liveOn: "LIVE ON-CHAIN API", liveSnap: "快照容灾", liveSync: "同步中",
      mHash: "全网算力", mDiff: "当前难度", mHeight: "区块高度", mHalve: "下次减半", mBlocks: "剩余区块", mDays: "预计天数", mIssue: "每日补贴",
      feeFast: "最快确认费", feeHalf: "半小时费", feeHour: "一小时费", feeEcon: "经济档", dailyIssue: "每日产出",
      blocks: "块", share: "占比", viewReview: "查看深度测评", indicative: "美元参考价",
      hashLabel: "算力", powerLabel: "功耗", prosCons: "4 · 优点与缺点", keepTag: "保留", rejectTag: "淘汰",
      afterPool: "扣除矿池费后", modelProfit: "按此模型可盈利", modelLoss: "按此模型亏损",
      beforePower: "未扣电费", model30: "30 天模型",
      dayGross: "日毛利", dayPower: "日电费", dayNet: "日净利", payback: "回本", never: "无法回本",
      filterAll: "全部", filterDesk: "桌面", filterAir: "风冷 SHA-256", filterHydro: "液冷", filterScrypt: "Scrypt", filterKas: "Kaspa", filterAlph: "Alephium",
      powerReq: "1 · 硬件规格与供电", chips: "2 · 芯片与内部结构", deploy: "3 · 真实部署建议", pros: "优点", cons: "缺点", livePnl: "5 · 实时日收益", summary: "台面结论",
      remove: "移除", monthlyPower: "月电费", monthlyNet: "月净利", capex: "设备投入",
      exportHead: "NEXA MINE 梦幻矿场配置单",
      sensKwh: "电价", sensGross: "日毛利", sensCost: "日电费", sensNet: "日净利", sensDays: "回本天数",
      country: "国家 / 地区", powerPrice: "工业电价", climate: "气候", policy: "政策", infraScore: "基建",
      bull: "牛市", bear: "熊市", minePath: "投入 5000 美元挖矿并持币", spotPath: "直接现货买入 5000 美元",
      logCode: "日志代码", meaning: "含义", action: "处理建议",
      simShares: "接受份额", simRejects: "拒绝", simEarn: "模拟币量", simIdle: "矿机待机。启动后按真实份额间隔出日志。",
      soloBlock: "单块概率", soloDay: "一天内中奖概率", soloOneIn: "大约相当于", soloWait: "期望等待",
      soloHit: "模拟日：爆出一块。放到真实网络上，这属于极端运气。",
      soloMiss: "模拟日：没有爆块。这是独立挖矿的常态。",
      copied: "配置单已复制到剪贴板。", days: "天", emptyDiy: "请至少加入一台设备。",
      powerPlan: "电力改造", netPlan: "网络", coolPlan: "散热与降噪", costPlan: "运营成本",
      reviewBtn: "查看深度测评与拆解"
    }),
    "zh-TW": pack({
      skip: "跳到正文", brandTag: "全球挖礦情報台",
      navHome: "首頁", navDash: "網路全景", navHw: "設備庫", navPlans: "方案託管", navCalc: "收益計算", navInfra: "礦場", navAcademy: "學院",
      navChain: "鏈上觀察", navEcon: "算力收益", navSolo: "獨立挖礦", navDiy: "自建清單", navPower: "電價壓力", navBack: "歷史回測", navSites: "礦區電力", navCool: "散熱", navGuide: "八步指南", navGloss: "術語", navInspect: "驗機",
      dirTitle: "主題目錄", dirLead: "每個主題單獨成頁。一次只打開一個工作台，不用在一整頁裡往下翻。",
      todayTitle: "今日結論", todayLead: "三個讀數來自計算器用的同一套公開幣價和難度。這是規劃數字，不是錢包餘額。",
      todayBest: "電價 0.07 美元時淨收益最高", todayBreak: "S21 XP 回本電價", todayMachine: "對照機型",
      pathTitle: "三個老實的起點", pathLead: "多數人先要一條路，再要目錄。按房子、噪音和電費選。",
      pathHome: "家用或桌面", pathHomeBody: "安靜的小板可以學礦池設定。完整風冷礦機需要車庫、獨立電路和排熱方案。",
      pathHost: "託管機房", pathHostBody: "貨櫃和機架把噪音與電力工程移出住宅。合約電價仍然決定結果。",
      pathWait: "先測量再決定", pathWaitBody: "如果今天的回本電價低於你的真實電價，先留下電表讀數，比先付機器款更有用。",
      pathOpen: "打開這條路",
      adKicker: "NEXA MINE 工作台",
      adTitle: "先看礦場，再給機器定價。",
      adLead: "真實礦場照片、即時網路數字和電費測算。這個工作台不會用你的電腦挖礦，挖礦也可能虧錢。",
      adEnter: "進入頁面",
      adLoading: "正在進入工作台",
      adWait: "10 秒後打開頁面。",
      adPhoto: "真實比特幣礦場，機架亮著綠色狀態燈。Marko Ahtisaari，CC BY 2.0。",
      safariTitle: "請用 Safari 打開此頁面",
      safariLead: "使用 Safari 瀏覽器打開此頁面，可以更有效地操作，並獲得更豐富的彩色觀感。",
      safariNote: "此頁面在 Safari 瀏覽器中打開後，網站即可正常運行。",
      safariHidden: "此提示在偵測到 Safari 時保持隱藏。",
      safariHelp: "如果沒有自動打開 Safari，請點下方按鈕。這個視窗不會自行關閉。",
      safariOpen: "使用Safari瀏覽器打開",
      safariShotHall: "礦場機房",
      safariShotMiner: "風冷礦機",
      safariShotBoard: "算力板",
      safariMineNet: "先看全網算力、難度和下次減半，再給礦機定價。",
      safariMinePower: "電價決定一台礦機是生意，還是一台取暖器。",
      safariMineRisk: "照片是真實礦場和機器。挖礦可能虧錢。",
      langLabel: "語言",
      heroKicker: "先看鏈上，再看機器，電費永遠第一",
      heroTitle: "先看懂全網，再給礦機定價，最後判斷挖礦是否還划算。",
      heroLead: "NEXA MINE 從公開介面拉取比特幣即時算力、難度、區塊高度、礦池占比與多幣種價格。本站所有計算器都使用這些數字；若網路緩慢或介面限流，會平滑回退到帶日期的真實快照。",
      ctaCalc: "打開收益計算器", ctaAcademy: "閱讀八步建場指南",
      dashTitle: "算力全景", dashLead: "比特幣網路工作台：當前算力、難度、下次減半、建議鏈上手續費，以及 2024 年 4 月減半後每天 450 BTC 的補貼產量。",
      chartTitle: "近 30 天全網算力", chartLegend: "資料來自 mempool.space 的日均算力，單位 EH/s。曲線上升通常表示更多礦機上線。",
      simTitle: "虛擬礦機控制台",
      simLead: "這台控制台不會挖出真幣，也不會連接礦池。它在本地模擬機器：標稱算力、牆電功耗、晶片溫度、風扇轉速、份額難度、過期份額和硬體錯誤。礦池記帳使用今天的即時難度、區塊獎勵和幣價。獨立模式保留真實抽獎賠率。",
      simHash: "標稱算力", simPower: "牆電功耗 (W)", simStart: "啟動機", simStop: "停止",
      simMiner: "設備", simMode: "模式", simPool: "礦池 · 按份額記帳", simSolo: "獨立 · 爆塊抽獎",
      simAmbient: "進風溫度 (°C)", simLatency: "礦池延遲 (ms)", simTemp: "晶片溫度", simFan: "風扇負載",
      simHrNow: "即時算力", simPowerNow: "目前功耗", simNet: "本輪淨利", simRuntime: "運行時間",
      simStale: "過期", simRunning: "正在雜湊", simStopped: "已停止",
      simNote: "份額間隔按真實公式計算：期望秒數 = 份額難度 × 2^32 / 算力。控制台會選一個大約幾秒出一個份額的難度。不會打開任何礦池連接。",
      lastSync: "上次同步", nextSync: "下次刷新", refreshHour: "即時資料每小時自動更新", minutes: "分鐘",
      syncLive: "即時資料", syncStale: "沿用上次成功的即時資料", syncSnap: "帶日期的快照", liveStale: "即時 · 本輪未刷新",
      poolTitle: "礦池占比 · 近 7 天", poolLegend: "占比按出塊數量估算。未知出塊也會顯示，避免畫面被粉飾。",
      priceTitle: "所有計算器共用的即時幣價", priceNote: "價格來自 CoinGecko 公開報價。本幣換算使用公開匯率，且不會顯示或儲存你的 IP。",
      simTitle: "模擬挖礦體驗艙", simLead: "這裡不會挖出真幣。它讓你感受算力、拒絕份額與礦池運氣，再對照今天的真實全網數據。",
      simHash: "你的算力 (TH/s)", simPower: "牆電功耗 (W)", simStart: "啟動體驗艙", simStop: "停止",
      soloTitle: "Solo 獨立爆塊抽獎", soloLead: "獨立挖礦是一場由今日真實難度決定賠率的抽獎。桌面 Bitaxe 仍可能爆塊，但等待時間通常以世紀計。",
      soloHash: "獨立算力", soloUnit: "單位", soloCalc: "計算真實機率", soloDraw: "模擬抽取一天",
      hwTitle: "設備與報價庫", hwLead: "十二款在用設備。打開任意卡片，可看供電、晶片布局、部署建議、優缺點與即時日收益。",
      planTitle: "挖礦方案與託管", planLead: "四檔預算，每檔都寫清電力改造、網路、排風降噪與真實營運成本。",
      diyTitle: "夢幻礦場 DIY 配置單", diyLead: "加入礦機、設定電價，匯出含設備明細、預估月電費與預估月淨利的清單。",
      diyMiner: "設備", diyQty: "數量", diyAdd: "加入清單", diyExport: "匯出配置單",
      calcTitle: "收益與回本計算器", calcLead: "輸入算力、功耗、價格、礦池費與電價。計算台使用即時幣價與難度，並給出電費壓力表。",
      calcCoin: "幣種 / 算法", calcHash: "算力", calcUnit: "算力單位", calcPower: "功耗 (W)", calcPrice: "機器價格 (美元)",
      calcKwh: "電價 ($/kWh)", calcFee: "礦池費 (%)", calcUptime: "在線率 (%)", calcRun: "重新計算", calcResult: "今日估算",
      calcNote: "這些數字假設今日價格與難度暫時不變，是營運模型，不是收益承諾。",
      sensTitle: "電費敏感度壓力測試表", sensLead: "同一台機器、同一幣價、十一檔電價。淨利欄通常決定礦機是生意還是電暖器。",
      backTitle: "歷史回測 · 挖礦持幣 vs 直接買幣", backLead: "同樣 5000 美元，兩條路在牛市與熊市的風險不同。挖礦多了硬體折舊、電費與難度風險。",
      infraTitle: "礦場、能源與散熱", infraLead: "對比八個礦業地區的工業電價、氣候、政策與基建，並講解散熱工程。",
      acadTitle: "新手學院與實操百科", acadLead: "八步驟建場指南、十六條術語，以及二手礦機十項驗機清單。",
      glossTitle: "十六個核心礦業術語", checkTitle: "二手礦機驗機 · 十項紅黑榜", logTitle: "內核日誌報錯解讀",
      footerDisc: "NEXA MINE 是教育向情報台。挖礦可能虧錢。本頁不構成投資、法律或電氣建議。",
      footerSrc: "即時來源包含 mempool.space、CoinGecko 與帶日期的鏈上快照。IP 只用於建議語言與貨幣，不會顯示或儲存。",
      photoNote: "頁面照片均為 Wikimedia Commons 上可合法重用的真實攝影。圖注寫明照片實際拍到的內容。若某款現售機型沒有可重用實拍，會用同類型真實設備照片作參考，並在圖注中說明。",
      close: "關閉", liveSnap: "快照容災", liveSync: "同步中",
      mHash: "全網算力", mDiff: "當前難度", mHeight: "區塊高度", mHalve: "下次減半", mBlocks: "剩餘區塊", mDays: "預計天數", mIssue: "每日補貼",
      feeFast: "最快確認費", feeHalf: "半小時費", feeHour: "一小時費", feeEcon: "經濟檔", dailyIssue: "每日產出",
      blocks: "塊", share: "占比", viewReview: "查看深度測評", indicative: "參考報價",
      dayGross: "日毛利", dayPower: "日電費", dayNet: "日淨利", payback: "回本", never: "無法回本",
      filterAll: "全部", filterDesk: "桌面", filterAir: "風冷 SHA-256", filterHydro: "液冷",
      powerReq: "1 · 硬體規格與供電", chips: "2 · 晶片與內部結構", deploy: "3 · 真實部署建議", pros: "優點", cons: "缺點", livePnl: "5 · 即時日收益", summary: "台面結論",
      remove: "移除", monthlyPower: "月電費", monthlyNet: "月淨利", capex: "設備投入",
      exportHead: "NEXA MINE 夢幻礦場配置單",
      sensKwh: "電價", sensGross: "日毛利", sensCost: "日電費", sensNet: "日淨利", sensDays: "回本天數",
      country: "國家 / 地區", powerPrice: "工業電價", climate: "氣候", policy: "政策", infraScore: "基建",
      bull: "牛市", bear: "熊市", minePath: "投入 5000 美元挖礦並持幣", spotPath: "直接現貨買入 5000 美元",
      logCode: "日誌代碼", meaning: "含義", action: "處理建議",
      simShares: "接受份額", simRejects: "拒絕", simEarn: "模擬幣量", simIdle: "體驗艙待機。",
      soloBlock: "單塊機率", soloDay: "一天內中獎機率", soloOneIn: "大約相當於", soloWait: "期望等待",
      soloHit: "模擬日：爆出一塊。放到真實網路上，這屬於極端運氣。", soloMiss: "模擬日：沒有爆塊。這是獨立挖礦的常態。",
      copied: "配置單已複製到剪貼簿。", days: "天", emptyDiy: "請至少加入一台設備。",
      powerPlan: "電力改造", netPlan: "網路", coolPlan: "散熱與降噪", costPlan: "營運成本",
      reviewBtn: "查看深度測評與拆解"
    })
  };

  const MORE = {
    ja: ["ダッシュボード","機材","プラン","計算機","設備","アカデミー","ネットワークを見て、機械に値段を付け、採掘がまだ合理的か判断する。","リアルタイム算力","難易度","ブロック高","半減期","ライブ料金","詳細レビューを開く","日次粗利","日次電力","日次純利","回収","電力感応度","用語集","閉じる"],
    ko: ["대시보드","장비","플랜","계산기","인프라","아카데미","네트워크를 보고 기계 가격을 매긴 뒤, 채굴이 아직 맞는지 판단하세요.","실시간 해시레이트","난이도","블록 높이","반감기","실시간 수수료","심층 리뷰 열기","일 매출","일 전기료","일 순이익","회수","전기 민감도","용어집","닫기"],
    es: ["Panel","Hardware","Planes","Calculadora","Infraestructura","Academia","Mira la red, pon precio a la máquina y decide si minar aún tiene sentido.","Hashrate de red","Dificultad","Altura de bloque","Próximo halving","Comisiones en vivo","Abrir reseña profunda","Bruto diario","Energía diaria","Neto diario","Retorno","Sensibilidad eléctrica","Glosario","Cerrar"],
    fr: ["Tableau","Matériel","Offres","Calculateur","Infrastructure","Académie","Lisez le réseau, chiffrez la machine, puis décidez si miner a encore un sens.","Hashrate réseau","Difficulté","Hauteur de bloc","Prochain halving","Frais en direct","Ouvrir l’analyse","Brut quotidien","Électricité","Net quotidien","Retour","Sensibilité électrique","Glossaire","Fermer"],
    de: ["Übersicht","Hardware","Pläne","Rechner","Infrastruktur","Akademie","Netz lesen, Maschine bepreisen, dann entscheiden, ob Mining noch Sinn ergibt.","Netzwerk-Hashrate","Schwierigkeit","Blockhöhe","Nächstes Halving","Live-Gebühren","Tiefenbericht öffnen","Tagesbrutto","Tagesstrom","Tagesnetto","Amortisation","Stromsensitivität","Glossar","Schließen"],
    it: ["Cruscotto","Hardware","Piani","Calcolatore","Infrastruttura","Accademia","Guarda la rete, dai un prezzo alla macchina e decidi se minare ha ancora senso.","Hashrate di rete","Difficoltà","Altezza blocco","Prossimo halving","Commissioni live","Apri recensione","Lordo giornaliero","Energia giornaliera","Netto giornaliero","Rientro","Sensibilità elettrica","Glossario","Chiudi"],
    pt: ["Painel","Hardware","Planos","Calculadora","Infraestrutura","Academia","Veja a rede, precifique a máquina e decida se minerar ainda faz sentido.","Hashrate da rede","Dificuldade","Altura do bloco","Próximo halving","Taxas ao vivo","Abrir análise","Bruto diário","Energia diária","Líquido diário","Payback","Sensibilidade elétrica","Glossário","Fechar"],
    ru: ["Панель","Оборудование","Планы","Калькулятор","Инфраструктура","Академия","Сначала сеть, потом цена машины, затем решение — имеет ли майнинг ещё смысл.","Хешрейт сети","Сложность","Высота блока","Следующий халвинг","Комиссии","Открыть разбор","Валовая за день","Электричество","Чистая за день","Окупаемость","Чувствительность к тарифу","Глоссарий","Закрыть"],
    ar: ["لوحة","الأجهزة","الخطط","الحاسبة","البنية","الأكاديمية","انظر إلى الشبكة، سعّر الجهاز، ثم قرر إن كان التعدين ما يزال منطقيًا.","معدل الشبكة","الصعوبة","ارتفاع الكتلة","التنصيف القادم","الرسوم الحية","افتح المراجعة","الإجمالي اليومي","الكهرباء اليومية","الصافي اليومي","الاسترداد","حساسية الكهرباء","المعجم","إغلاق"],
    he: ["לוח","חומרה","תוכניות","מחשבון","תשתית","אקדמיה","ראו את הרשת, תמחרו את המכונה, ואז החליטו אם כרייה עדיין הגיונית.","קצב רשת","קושי","גובה בלוק","חצייה הבאה","עמלות חיות","פתחו סקירה","ברוטו יומי","חשמל יומי","נטו יומי","החזר","רגישות לחשמל","מילון","סגור"],
    fa: ["داشبورد","سخت‌افزار","طرح‌ها","ماشین‌حساب","زیرساخت","آکادمی","شبکه را ببینید، برای دستگاه قیمت بگذارید، بعد تصمیم بگیرید استخراج هنوز معنا دارد یا نه.","هش‌ریت شبکه","سختی","ارتفاع بلوک","هاوینگ بعدی","کارمزد زنده","بررسی عمیق","ناخالص روزانه","برق روزانه","خالص روزانه","بازگشت","حساسیت برق","واژه‌نامه","بستن"],
    hi: ["डैशबोर्ड","हार्डवेयर","योजनाएँ","कैलकुलेटर","इंफ्रा","अकादमी","पहले नेटवर्क देखें, मशीन की कीमत लगाएँ, फिर तय करें कि माइनिंग अभी भी समझदारी है या नहीं।","नेटवर्क हैशरेट","कठिनाई","ब्लॉक ऊँचाई","अगला हाविंग","लाइव शुल्क","गहरी समीक्षा","दैनिक सकल","दैनिक बिजली","दैनिक शुद्ध","वापसी","बिजली संवेदनशीलता","शब्दावली","बंद"],
    bn: ["ড্যাশবোর্ড","হার্ডওয়্যার","পরিকল্পনা","ক্যালকুলেটর","অবকাঠামো","একাডেমি","আগে নেটওয়ার্ক দেখুন, মেশিনের দাম দিন, তারপর ঠিক করুন মাইনিং এখনও যুক্তিসঙ্গত কিনা।","নেটওয়ার্ক হ্যাশরেট","ডিফিকাল্টি","ব্লক উচ্চতা","পরবর্তী হাভিং","লাইভ ফি","গভীর রিভিউ","দৈনিক গ্রস","দৈনিক বিদ্যুৎ","দৈনিক নিট","পেব্যাক","বিদ্যুৎ সংবেদনশীলতা","শব্দকোষ","বন্ধ"],
    id: ["Dasbor","Perangkat","Paket","Kalkulator","Infrastruktur","Akademi","Lihat jaringan, beri harga mesin, lalu putuskan apakah menambang masih masuk akal.","Hashrate jaringan","Kesulitan","Tinggi blok","Halving berikutnya","Biaya langsung","Buka ulasan dalam","Kotor harian","Listrik harian","Bersih harian","Balik modal","Sensitivitas listrik","Glosarium","Tutup"],
    ms: ["Papan","Perkakasan","Pelan","Kalkulator","Infrastruktur","Akademi","Lihat rangkaian, letak harga mesin, kemudian putuskan sama ada melombong masih masuk akal.","Hashrate rangkaian","Kesukaran","Ketinggian blok","Halving seterusnya","Yuran langsung","Buka ulasan mendalam","Kasar harian","Elektrik harian","Bersih harian","Pulang modal","Kepekaan elektrik","Glosari","Tutup"],
    th: ["แดชบอร์ด","ฮาร์ดแวร์","แผน","เครื่องคิด","โครงสร้าง","สถาบัน","ดูเครือข่าย ตั้งราคาเครื่อง แล้วค่อยตัดสินว่าการขุดยังคุ้มหรือไม่","แฮชเรตรวม","ความยาก","ความสูงบล็อก","ฮาล์ฟวิ่งถัดไป","ค่าธรรมเนียมสด","เปิดรีวิวเชิงลึก","รายได้รวมต่อวัน","ค่าไฟต่อวัน","กำไรสุทธิต่อวัน","คืนทุน","ความไวต่อค่าไฟ","อภิธาน","ปิด"],
    vi: ["Bảng","Phần cứng","Gói","Máy tính","Hạ tầng","Học viện","Xem mạng, định giá máy, rồi quyết định đào coin còn hợp lý hay không.","Hashrate mạng","Độ khó","Chiều cao khối","Halving tới","Phí trực tiếp","Mở đánh giá sâu","Doanh thu ngày","Điện ngày","Lãi ròng ngày","Hoàn vốn","Độ nhạy điện","Thuật ngữ","Đóng"],
    tr: ["Panel","Donanım","Planlar","Hesap","Altyapı","Akademi","Önce ağı görün, makineye fiyat biçin, sonra madenciliğin hâlâ mantıklı olup olmadığına karar verin.","Ağ hashrate","Zorluk","Blok yüksekliği","Sonraki yarılanma","Canlı ücretler","Derin incelemeyi aç","Günlük brüt","Günlük elektrik","Günlük net","Geri dönüş","Elektrik hassasiyeti","Sözlük","Kapat"],
    pl: ["Pulpit","Sprzęt","Plany","Kalkulator","Infrastruktura","Akademia","Najpierw sieć, potem cena maszyny, na końcu decyzja, czy kopanie nadal ma sens.","Hashrate sieci","Trudność","Wysokość bloku","Następne halving","Opłaty na żywo","Otwórz recenzję","Brutto dziennie","Prąd dziennie","Netto dziennie","Zwrot","Wrażliwość na prąd","Słownik","Zamknij"],
    nl: ["Dashboard","Hardware","Plannen","Rekenaar","Infra","Academie","Bekijk het netwerk, prijs de machine en beslis of minen nog zin heeft.","Netwerkhashrate","Moeilijkheid","Blokhoogte","Volgende halving","Live fees","Open diepe review","Bruto per dag","Stroom per dag","Netto per dag","Terugverdientijd","Stroomgevoeligheid","Woordenlijst","Sluiten"],
    sv: ["Panel","Hårdvara","Planer","Kalkyl","Infra","Akademi","Se nätverket, prissätt maskinen och avgör om mining fortfarande är rimligt.","Nätverkshashrate","Svårighet","Blockhöjd","Nästa halvering","Liveavgifter","Öppna djup recension","Brutto per dag","El per dag","Netto per dag","Återbetalning","Elkänslighet","Ordlista","Stäng"],
    uk: ["Панель","Обладнання","Плани","Калькулятор","Інфраструктура","Академія","Спочатку мережа, потім ціна машини, тоді рішення — чи майнінг ще має сенс.","Хешрейт мережі","Складність","Висота блоку","Наступний халвінг","Комісії","Відкрити розбір","Валова за день","Електрика","Чиста за день","Окупність","Чутливість до тарифу","Глосарій","Закрити"],
    cs: ["Přehled","Hardware","Plány","Kalkulačka","Infrastruktura","Akademie","Nejdřív síť, pak cena stroje, potom rozhodnutí, zda má těžba ještě smysl.","Hashrate sítě","Obtížnost","Výška bloku","Další půlení","Živé poplatky","Otevřít recenzi","Denní hrubý","Denní elektřina","Denní čistý","Návratnost","Citlivost na elektřinu","Slovník","Zavřít"],
    ro: ["Panou","Hardware","Planuri","Calculator","Infrastructură","Academie","Vezi rețeaua, pune preț pe mașină, apoi decide dacă minat încă are sens.","Hashrate rețea","Dificultate","Înălțime bloc","Următorul halving","Taxe live","Deschide recenzia","Brut zilnic","Curent zilnic","Net zilnic","Recuperare","Sensibilitate la curent","Glosar","Închide"],
    hu: ["Irányítópult","Hardver","Tervek","Kalkulátor","Infrastruktúra","Akadémia","Nézd a hálózatot, árazd a gépet, aztán döntsd el, van-e még értelme a bányászatnak.","Hálózati hashráta","Nehézség","Blokkmagasság","Következő felezés","Élő díjak","Mély értékelés","Napi bruttó","Napi áram","Napi nettó","Megtérülés","Áramérzékenység","Szójegyzék","Bezárás"],
    el: ["Πίνακας","Υλικό","Πλάνα","Υπολογιστής","Υποδομή","Ακαδημία","Δείτε το δίκτυο, τιμολογήστε το μηχάνημα και αποφασίστε αν η εξόρυξη έχει ακόμα νόημα.","Hashrate δικτύου","Δυσκολία","Ύψος μπλοκ","Επόμενο halving","Ζωντανά τέλη","Άνοιγμα αξιολόγησης","Ημερήσιο μικτό","Ημερήσιο ρεύμα","Ημερήσιο καθαρό","Απόσβεση","Ευαισθησία ρεύματος","Γλωσσάρι","Κλείσιμο"],
    da: ["Panel","Hardware","Planer","Beregner","Infra","Akademi","Se netværket, sæt pris på maskinen, og beslut om mining stadig giver mening.","Netværkshashrate","Sværhedsgrad","Blokhøjde","Næste halvering","Livegebyrer","Åbn dyb anmeldelse","Dagligt brutto","Daglig strøm","Dagligt netto","Tilbagebetaling","Strømfølsomhed","Ordliste","Luk"],
    fi: ["Kojelauta","Laitteisto","Suunnitelmat","Laskuri","Infra","Akatemia","Katso verkko, hinnoittele kone ja päätä, onko louhinta vielä järkevää.","Verkon hashrate","Vaikeus","Lohkokorkeus","Seuraava puolitus","Live-maksut","Avaa syvä arvio","Päivän brutto","Päivän sähkö","Päivän netto","Takaisinmaksu","Sähköherkkyys","Sanasto","Sulje"],
    no: ["Panel","Maskinvare","Planer","Kalkulator","Infra","Akademi","Se nettverket, pris maskinen og avgjør om mining fortsatt gir mening.","Nettverkshashrate","Vanskelighet","Blokkhøyde","Neste halvering","Livegebyrer","Åpne dyp omtale","Daglig brutto","Daglig strøm","Daglig netto","Tilbakebetaling","Strømfølsomhet","Ordliste","Lukk"],
    bg: ["Табло","Хардуер","Планове","Калкулатор","Инфраструктура","Академия","Първо мрежата, после цената на машината, накрая решението дали копаенето още има смисъл.","Хешрейт на мрежата","Трудност","Височина на блока","Следващ халвинг","Такси на живо","Отвори преглед","Дневен бруто","Дневен ток","Дневен нето","Изплащане","Чувствителност към тока","Речник","Затвори"],
    tl: ["Dashboard","Hardware","Mga plano","Calculator","Imprastruktura","Akademya","Tingnan ang network, presyuhan ang makina, saka magpasya kung sulit pa ang pagmimina.","Hashrate ng network","Hirap","Taas ng block","Susunod na halving","Live na bayarin","Buksan ang malalim na review","Arawang gross","Arawang kuryente","Arawang net","Payback","Sensitivity sa kuryente","Talasalitaan","Isara"],
    sw: ["Dashibodi","Vifaa","Mipango","Kikokotoo","Miundombinu","Chuo","Angalia mtandao, weka bei ya mashine, kisha amua kama uchimbaji bado una maana.","Hashrate ya mtandao","Ugumu","Urefu wa block","Halving ijayo","Ada hai","Fungua ukaguzi","Mapato ya siku","Umeme wa siku","Faida halisi","Kurudisha gharama","Unyeti wa umeme","Kamusi","Funga"],
    ur: ["ڈیش بورڈ","ہارڈویئر","منصوبے","کیلکولیٹر","انفرا","اکیڈمی","پہلے نیٹ ورک دیکھیں، مشین کی قیمت لگائیں، پھر فیصلہ کریں کہ کان کنی اب بھی مناسب ہے یا نہیں۔","نیٹ ورک ہیش ریٹ","مشکل","بلاک اونچائی","اگلا ہلونگ","لائیو فیس","تفصیلی جائزہ","روزانہ مجموعی","روزانہ بجلی","روزانہ خالص","واپسی","بجلی حساسیت","فرہنگ","بند"]
  };

  const UI = {
    ja: { heroLead: "NEXA MINE は公開APIからビットコインのハッシュレート、難易度、ブロック高、プール比率、複数通貨の価格を取得します。計算はすべてその数字を使い、通信が遅いときは日付付きの実スナップショットへ戻します。", dashLead: "ビットコイン網の作業台です。現在の算力、難易度、次の半減期、推奨手数料、そして2024年4月以降の1日450 BTC補助を示します。", hwLead: "卓上の抽選機から液冷機まで12機種。カードを開くと電源、チップ配置、設置、長所短所、当日の損益が見られます。", calcLead: "算力、電力、価格、プール手数料、電気代を入れると、ライブ価格と難易度で日次損益を出し、0.02から0.12ドル/kWhまで感応度を示します。", acadLead: "負荷計算から税務記録までの8手順、16の用語、中古機の10項目点検とカーネルログの読み方です。", ctaCalc: "損益計算機を開く", ctaAcademy: "8手順ガイドを読む", calcRun: "再計算", diyAdd: "表に追加", diyExport: "構成を書き出す", liveSnap: "スナップショット退避", footerDisc: "NEXA MINE は教育用の情報台です。採掘は損をすることがあります。電気契約、輸入、騒音、税は国ごとに違います。投資・法律・電気工事の助言ではありません。", simStart: "キャビン開始", soloCalc: "本当の確率を計算", never: "回収なし", days: "日" },
    ko: { heroLead: "NEXA MINE은 공개 API에서 비트코인 해시레이트, 난이도, 블록 높이, 풀 비중, 여러 코인 가격을 가져옵니다. 모든 계산기가 이 숫자를 쓰며, 네트워크가 느리거나 제한되면 날짜가 찍힌 실제 스냅샷으로 돌아갑니다.", dashLead: "비트코인 네트워크 작업대입니다. 현재 해시레이트, 난이도, 다음 반감기, 권장 수수료, 2024년 4월 이후 하루 450 BTC 보조금을 보여 줍니다.", hwLead: "탁상용 복권 채굴기부터 수랭 플래그십까지 12대. 카드를 열면 전원, 칩 배치, 설치, 장단점, 실시간 일일 손익을 볼 수 있습니다.", calcLead: "해시레이트, 전력, 가격, 풀 수수료, 전기요금을 넣으면 실시간 가격과 난이도로 일일 손익을 계산하고 0.02~0.12달러/kWh 민감도를 보여 줍니다.", acadLead: "부하 계산부터 세금 기록까지 8단계, 용어 16개, 중고 장비 10항목 점검과 커널 로그 해설입니다.", ctaCalc: "수익 계산기 열기", ctaAcademy: "8단계 가이드 읽기", calcRun: "다시 계산", diyAdd: "목록에 추가", diyExport: "구성 내보내기", liveSnap: "스냅샷 대체", footerDisc: "NEXA MINE은 교육용 정보 데스크입니다. 채굴은 손실이 날 수 있습니다. 전기 계약, 수입, 소음, 세금은 나라마다 다릅니다. 투자·법률·전기 조언이 아닙니다.", simStart: "캐빈 시작", soloCalc: "실제 확률 계산", never: "회수 불가", days: "일" },
    es: { heroLead: "NEXA MINE toma hashrate, dificultad, altura, cuota de pools y precios de APIs públicas. Cada calculadora usa esas cifras y, si la red falla, vuelve a una instantánea real con fecha.", dashLead: "Mesa de trabajo de Bitcoin: hashrate, dificultad, próximo halving, comisiones recomendadas y el subsidio diario de 450 BTC tras abril de 2024.", hwLead: "Doce máquinas, desde un minero de escritorio hasta equipos hidro. Abra una ficha para ver energía, chips, despliegue, pros, contras y el resultado diario.", calcLead: "Introduzca hashrate, potencia, precio, comisión y electricidad. El escritorio usa precios y dificultad en vivo y prueba de 0,02 a 0,12 USD/kWh.", acadLead: "Ocho pasos desde la carga eléctrica hasta los impuestos, dieciséis términos y una lista de diez puntos para máquinas usadas.", ctaCalc: "Abrir calculadora", ctaAcademy: "Leer la guía de 8 pasos", calcRun: "Recalcular", diyAdd: "Añadir a la hoja", diyExport: "Exportar configuración", liveSnap: "Instantánea de respaldo", footerDisc: "NEXA MINE es un escritorio educativo. Minar puede perder dinero. Contratos eléctricos, aduanas, ruido e impuestos cambian por país. No es consejo financiero, legal ni eléctrico.", simStart: "Iniciar cabina", soloCalc: "Calcular probabilidad real", never: "Sin retorno", days: "días" },
    fr: { heroLead: "NEXA MINE lit le hashrate, la difficulté, la hauteur, la part des pools et les prix via des API publiques. Chaque calculateur utilise ces chiffres et revient à un instantané daté si le réseau est lent.", dashLead: "Bureau Bitcoin : hashrate, difficulté, prochain halving, frais recommandés et subvention quotidienne de 450 BTC depuis avril 2024.", hwLead: "Douze machines, du mineur de bureau aux modèles hydro. Ouvrez une fiche pour l’alimentation, les puces, le déploiement, les pour et contre, et le résultat du jour.", calcLead: "Saisissez hashrate, puissance, prix, frais et électricité. Le bureau utilise prix et difficulté en direct, puis teste de 0,02 à 0,12 USD/kWh.", acadLead: "Huit étapes du calcul de charge aux archives fiscales, seize termes, et une liste en dix points pour le matériel d’occasion.", ctaCalc: "Ouvrir le calculateur", ctaAcademy: "Lire le guide en 8 étapes", calcRun: "Recalculer", diyAdd: "Ajouter à la fiche", diyExport: "Exporter la configuration", liveSnap: "Instantané de secours", footerDisc: "NEXA MINE est un bureau éducatif. Miner peut perdre de l’argent. Contrats d’électricité, douane, bruit et fiscalité varient selon le pays. Ceci n’est pas un conseil financier, juridique ou électrique.", simStart: "Démarrer la cabine", soloCalc: "Calculer les vraies chances", never: "Pas de retour", days: "jours" },
    de: { heroLead: "NEXA MINE holt Hashrate, Schwierigkeit, Blockhöhe, Poolanteile und Preise aus öffentlichen APIs. Jeder Rechner nutzt diese Zahlen und fällt bei langsamer Leitung auf einen datierten echten Snapshot zurück.", dashLead: "Arbeitstisch für Bitcoin: aktuelle Hashrate, Schwierigkeit, nächstes Halving, empfohlene Gebühren und die tägliche Subvention von 450 BTC seit April 2024.", hwLead: "Zwölf Geräte, vom Desktop-Lotterieminer bis zur Hydro-Maschine. Eine Karte öffnen zeigt Strom, Chips, Einsatz, Vor- und Nachteile und die Tagesrechnung.", calcLead: "Hashrate, Leistung, Preis, Poolgebühr und Strom eintragen. Der Tisch nutzt Live-Preise und Live-Schwierigkeit und prüft 0,02 bis 0,12 USD/kWh.", acadLead: "Acht Schritte von der Lastberechnung bis zu Steuerunterlagen, sechzehn Begriffe und eine Zehn-Punkte-Prüfung für Gebrauchtgeräte.", ctaCalc: "ROI-Rechner öffnen", ctaAcademy: "8-Schritte-Leitfaden lesen", calcRun: "Neu berechnen", diyAdd: "Zur Liste hinzufügen", diyExport: "Konfiguration exportieren", liveSnap: "Snapshot-Fallback", footerDisc: "NEXA MINE ist ein Bildungs-Informationsplatz. Mining kann Geld verlieren. Stromverträge, Import, Lärm und Steuern unterscheiden sich je Land. Keine Finanz-, Rechts- oder Elektroberatung.", simStart: "Kabine starten", soloCalc: "Echte Chance berechnen", never: "Keine Amortisation", days: "Tage" },
    it: { heroLead: "NEXA MINE legge hashrate, difficoltà, altezza, quota dei pool e prezzi da API pubbliche. Ogni calcolatore usa quei numeri e, se la rete è lenta, torna a uno snapshot reale datato.", dashLead: "Banco Bitcoin: hashrate, difficoltà, prossimo halving, commissioni consigliate e sussidio giornaliero di 450 BTC dopo aprile 2024.", hwLead: "Dodici macchine, dal miner da scrivania ai modelli hydro. Apri una scheda per alimentazione, chip, installazione, pro, contro e conto del giorno.", calcLead: "Inserisci hashrate, potenza, prezzo, commissione ed elettricità. Il banco usa prezzi e difficoltà live e prova da 0,02 a 0,12 USD/kWh.", acadLead: "Otto passi dal carico elettrico ai registri fiscali, sedici termini e una lista in dieci punti per l’usato.", ctaCalc: "Apri il calcolatore", ctaAcademy: "Leggi la guida in 8 passi", calcRun: "Ricalcola", diyAdd: "Aggiungi alla scheda", diyExport: "Esporta configurazione", liveSnap: "Snapshot di riserva", footerDisc: "NEXA MINE è un banco educativo. Il mining può perdere denaro. Contratti elettrici, dogana, rumore e tasse cambiano per paese. Non è consulenza finanziaria, legale o elettrica.", simStart: "Avvia cabina", soloCalc: "Calcola le probabilità reali", never: "Nessun rientro", days: "giorni" },
    pt: { heroLead: "A NEXA MINE lê hashrate, dificuldade, altura, fatia dos pools e preços em APIs públicas. Cada calculadora usa esses números e, se a rede falhar, volta a um instantâneo real datado.", dashLead: "Mesa do Bitcoin: hashrate, dificuldade, próximo halving, taxas recomendadas e o subsídio diário de 450 BTC após abril de 2024.", hwLead: "Doze máquinas, do minerador de mesa aos modelos hidro. Abra um cartão para ver energia, chips, instalação, prós, contras e o resultado do dia.", calcLead: "Informe hashrate, potência, preço, taxa e eletricidade. A mesa usa preço e dificuldade ao vivo e testa de 0,02 a 0,12 USD/kWh.", acadLead: "Oito passos da carga elétrica aos registros fiscais, dezesseis termos e uma lista de dez pontos para máquinas usadas.", ctaCalc: "Abrir calculadora", ctaAcademy: "Ler o guia de 8 passos", calcRun: "Recalcular", diyAdd: "Adicionar à folha", diyExport: "Exportar configuração", liveSnap: "Instantâneo de reserva", footerDisc: "A NEXA MINE é uma mesa educativa. Minerar pode perder dinheiro. Contratos de energia, alfândega, ruído e impostos mudam por país. Isto não é aconselhamento financeiro, jurídico ou elétrico.", simStart: "Iniciar cabine", soloCalc: "Calcular chance real", never: "Sem retorno", days: "dias" },
    ru: { heroLead: "NEXA MINE берёт хешрейт, сложность, высоту, доли пулов и цены из публичных API. Все калькуляторы используют эти числа и при сбое сети возвращаются к датированному реальному снимку.", dashLead: "Рабочий стол Bitcoin: текущий хешрейт, сложность, следующий халвинг, рекомендуемые комиссии и ежедневная субсидия 450 BTC после апреля 2024.", hwLead: "Двенадцать машин — от настольного лотерейного майнера до гидрофлагманов. Откройте карточку, чтобы увидеть питание, чипы, размещение, плюсы, минусы и дневной результат.", calcLead: "Введите хешрейт, мощность, цену, комиссию пула и тариф. Стол использует живые цены и сложность и проверяет диапазон 0,02–0,12 USD/кВт·ч.", acadLead: "Восемь шагов от расчёта нагрузки до налоговых записей, шестнадцать терминов и десять пунктов проверки б/у машины.", ctaCalc: "Открыть калькулятор", ctaAcademy: "Читать гид из 8 шагов", calcRun: "Пересчитать", diyAdd: "Добавить в лист", diyExport: "Экспорт конфигурации", liveSnap: "Резервный снимок", footerDisc: "NEXA MINE — учебный информационный стол. Майнинг может приносить убыток. Договоры на электричество, импорт, шум и налоги зависят от страны. Это не финансовый, юридический или электротехнический совет.", simStart: "Запустить кабину", soloCalc: "Посчитать реальные шансы", never: "Нет окупаемости", days: "дней" },
    ar: { heroLead: "تجلب NEXA MINE معدل التجزئة والصعوبة وارتفاع الكتلة وحصة المجمعات والأسعار من واجهات عامة. تستخدم كل حاسبة هذه الأرقام، وتعود إلى لقطة حقيقية مؤرخة إذا ضعفت الشبكة.", dashLead: "مكتب شبكة بتكوين: معدل التجزئة الحالي، الصعوبة، التنصيف القادم، الرسوم الموصى بها، ودعم يومي قدره 450 BTC بعد أبريل 2024.", hwLead: "اثنتا عشرة آلة، من جهاز مكتبي إلى وحدات التبريد المائي. افتح البطاقة لترى الطاقة والشرائح والنشر والإيجابيات والسلبيات ونتيجة اليوم.", calcLead: "أدخل معدل التجزئة والطاقة والسعر ورسوم المجمع والكهرباء. يستخدم المكتب الأسعار والصعوبة الحية ثم يختبر من 0.02 إلى 0.12 دولار لكل كيلوواط ساعة.", acadLead: "ثماني خطوات من حساب الحمل إلى السجلات الضريبية، وستة عشر مصطلحًا، وقائمة فحص من عشر نقاط للأجهزة المستعملة.", ctaCalc: "افتح حاسبة العائد", ctaAcademy: "اقرأ دليل الخطوات الثماني", calcRun: "أعد الحساب", diyAdd: "أضف إلى الكشف", diyExport: "صدّر التكوين", liveSnap: "لقطة احتياطية", footerDisc: "NEXA MINE مكتب تعليمي. التعدين قد يخسر المال. عقود الكهرباء والاستيراد والضوضاء والضرائب تختلف حسب البلد. هذا ليس نصيحة مالية أو قانونية أو كهربائية.", simStart: "ابدأ المقصورة", soloCalc: "احسب الاحتمال الحقيقي", never: "لا استرداد", days: "أيام" },
    he: { heroLead: "NEXA MINE מושכת קצב גיבוב, קושי, גובה בלוק, נתח מאגרים ומחירים מממשקים ציבוריים. כל מחשבון משתמש במספרים האלה, ואם הרשת איטית חוזרים לתמונת מצב אמיתית עם תאריך.", dashLead: "שולחן עבודה של ביטקוין: קצב רשת, קושי, החצייה הבאה, עמלות מומלצות וסבסוד יומי של 450 BTC מאז אפריל 2024.", hwLead: "שתים־עשרה מכונות, ממכרה שולחני ועד קירור מים. פתחו כרטיס כדי לראות חשמל, שבבים, הצבה, יתרונות, חסרונות ותוצאה יומית.", calcLead: "הזינו קצב, הספק, מחיר, עמלת מאגר וחשמל. השולחן משתמש במחיר ובקושי חיים ובודק בין 0.02 ל־0.12 דולר לקוט״ש.", acadLead: "שמונה צעדים מחישוב עומס ועד רישומי מס, שישה־עשר מונחים ורשימת עשר נקודות למכונה משומשת.", ctaCalc: "פתחו מחשבון תשואה", ctaAcademy: "קראו את מדריך 8 השלבים", calcRun: "חשבו מחדש", diyAdd: "הוסיפו לגיליון", diyExport: "ייצוא תצורה", liveSnap: "גיבוי תמונת מצב", footerDisc: "NEXA MINE הוא שולחן חינוכי. כרייה עלולה להפסיד כסף. חוזי חשמל, יבוא, רעש ומס משתנים לפי מדינה. זה אינו ייעוץ פיננסי, משפטי או חשמלי.", simStart: "הפעילו תא", soloCalc: "חשבו סיכוי אמיתי", never: "אין החזר", days: "ימים" },
    fa: { heroLead: "NEXA MINE نرخ هش، سختی، ارتفاع بلوک، سهم استخرها و قیمت‌ها را از رابط‌های عمومی می‌گیرد. همه ماشین‌حساب‌ها از همین عددها استفاده می‌کنند و اگر شبکه کند باشد به تصویر واقعی تاریخ‌دار برمی‌گردند.", dashLead: "میز کار بیت‌کوین: هش‌ریت فعلی، سختی، هاوینگ بعدی، کارمزد پیشنهادی و یارانه روزانه ۴۵۰ بیت‌کوین پس از آوریل ۲۰۲۴.", hwLead: "دوازده دستگاه، از ماینر رومیزی تا مدل‌های آب‌خنک. کارت را باز کنید تا برق، تراشه، استقرار، مزایا، معایب و سود روزانه را ببینید.", calcLead: "هش‌ریت، توان، قیمت، کارمزد استخر و برق را وارد کنید. میز از قیمت و سختی زنده استفاده می‌کند و بازه ۰٫۰۲ تا ۰٫۱۲ دلار بر کیلووات‌ساعت را می‌آزماید.", acadLead: "هشت گام از محاسبه بار تا پرونده مالیاتی، شانزده اصطلاح، و فهرست ده‌نقطه‌ای برای دستگاه کارکرده.", ctaCalc: "ماشین‌حساب بازده را باز کنید", ctaAcademy: "راهنمای ۸ گام را بخوانید", calcRun: "دوباره حساب کن", diyAdd: "به برگه اضافه کن", diyExport: "خروجی پیکربندی", liveSnap: "پشتیبان تصویر", footerDisc: "NEXA MINE یک میز آموزشی است. استخراج ممکن است زیان بدهد. قرارداد برق، واردات، صدا و مالیات در هر کشور فرق دارد. این توصیه مالی، حقوقی یا برقی نیست.", simStart: "شروع کابین", soloCalc: "احتمال واقعی را حساب کن", never: "بدون بازگشت", days: "روز" },
    hi: { heroLead: "NEXA MINE सार्वजनिक API से बिटकॉइन हैशरेट, कठिनाई, ब्लॉक ऊँचाई, पूल हिस्सा और कीमतें लेता है। हर कैलकुलेटर इन्हीं अंकों का उपयोग करता है, और नेटवर्क धीमा हो तो दिनांकित वास्तविक स्नैपशॉट पर लौटता है।", dashLead: "बिटकॉइन नेटवर्क डेस्क: वर्तमान हैशरेट, कठिनाई, अगला हाविंग, सुझाई गई फीस, और अप्रैल 2024 के बाद रोज़ 450 BTC सब्सिडी।", hwLead: "डेस्कटॉप लॉटरी मशीन से हाइड्रो फ्लैगशिप तक बारह मशीनें। कार्ड खोलकर बिजली, चिप, तैनाती, फायदे-नुकसान और आज का हिसाब देखें।", calcLead: "हैशरेट, पावर, कीमत, पूल फीस और बिजली डालें। डेस्क लाइव कीमत और कठिनाई से हिसाब लगाता है और 0.02 से 0.12 डॉलर/kWh तक जाँचता है।", acadLead: "लोड गणना से कर रिकॉर्ड तक आठ कदम, सोलह शब्द, और पुरानी मशीन की दस-बिंदु जाँच।", ctaCalc: "ROI कैलकुलेटर खोलें", ctaAcademy: "8-कदम गाइड पढ़ें", calcRun: "फिर गणना करें", diyAdd: "शीट में जोड़ें", diyExport: "कॉन्फ़िगरेशन निर्यात", liveSnap: "स्नैपशॉट बैकअप", footerDisc: "NEXA MINE एक शैक्षिक डेस्क है। माइनिंग में नुकसान हो सकता है। बिजली अनुबंध, आयात, शोर और कर देश के अनुसार बदलते हैं। यह वित्तीय, कानूनी या विद्युत सलाह नहीं है।", simStart: "केबिन शुरू करें", soloCalc: "असली संभावना निकालें", never: "वापसी नहीं", days: "दिन" },
    bn: { heroLead: "NEXA MINE পাবলিক API থেকে বিটকয়েন হ্যাশরেট, ডিফিকাল্টি, ব্লক উচ্চতা, পুলের অংশ ও দাম নেয়। সব ক্যালকুলেটর এই সংখ্যা ব্যবহার করে, নেটওয়ার্ক ধীর হলে তারিখসহ আসল স্ন্যাপশটে ফিরে যায়।", dashLead: "বিটকয়েন নেটওয়ার্ক ডেস্ক: বর্তমান হ্যাশরেট, ডিফিকাল্টি, পরবর্তী হাভিং, প্রস্তাবিত ফি, এবং এপ্রিল ২০২৪-এর পর দৈনিক ৪৫০ BTC ভর্তুকি।", hwLead: "ডেস্কটপ লটারি মেশিন থেকে হাইড্রো ফ্ল্যাগশিপ পর্যন্ত বারোটি মেশিন। কার্ড খুলে বিদ্যুৎ, চিপ, স্থাপন, সুবিধা-অসুবিধা ও দৈনিক হিসাব দেখুন।", calcLead: "হ্যাশরেট, পাওয়ার, দাম, পুল ফি ও বিদ্যুৎ দিন। ডেস্ক লাইভ দাম ও ডিফিকাল্টি ব্যবহার করে এবং ০.০২ থেকে ০.১২ ডলার/kWh পরীক্ষা করে।", acadLead: "লোড হিসাব থেকে করের রেকর্ড পর্যন্ত আট ধাপ, ষোলোটি শব্দ, এবং পুরোনো মেশিনের দশ দফা পরীক্ষা।", ctaCalc: "ROI ক্যালকুলেটর খুলুন", ctaAcademy: "৮ ধাপের গাইড পড়ুন", calcRun: "আবার হিসাব", diyAdd: "তালিকায় যোগ", diyExport: "কনফিগারেশন রপ্তানি", liveSnap: "স্ন্যাপশট ব্যাকআপ", footerDisc: "NEXA MINE একটি শিক্ষামূলক ডেস্ক। মাইনিংয়ে লোকসান হতে পারে। বিদ্যুৎ চুক্তি, আমদানি, শব্দ ও কর দেশভেদে আলাদা। এটি আর্থিক, আইনি বা বৈদ্যুতিক পরামর্শ নয়।", simStart: "কেবিন চালু", soloCalc: "আসল সম্ভাবনা হিসাব", never: "ফেরত নেই", days: "দিন" },
    id: { heroLead: "NEXA MINE mengambil hashrate, kesulitan, tinggi blok, porsi pool, dan harga dari API publik. Setiap kalkulator memakai angka itu, dan kembali ke snapshot nyata bertanggal jika jaringan lambat.", dashLead: "Meja jaringan Bitcoin: hashrate, kesulitan, halving berikutnya, biaya yang disarankan, dan subsidi harian 450 BTC setelah April 2024.", hwLead: "Dua belas mesin, dari penambang lotere meja hingga unit hidro. Buka kartu untuk melihat daya, chip, pemasangan, plus-minus, dan hasil harian.", calcLead: "Masukkan hashrate, daya, harga, biaya pool, dan listrik. Meja memakai harga serta kesulitan langsung dan menguji 0,02 hingga 0,12 USD/kWh.", acadLead: "Delapan langkah dari hitungan beban hingga catatan pajak, enam belas istilah, dan daftar sepuluh poin untuk mesin bekas.", ctaCalc: "Buka kalkulator ROI", ctaAcademy: "Baca panduan 8 langkah", calcRun: "Hitung ulang", diyAdd: "Tambah ke lembar", diyExport: "Ekspor konfigurasi", liveSnap: "Cadangan snapshot", footerDisc: "NEXA MINE adalah meja edukasi. Menambang bisa merugi. Kontrak listrik, impor, kebisingan, dan pajak berbeda tiap negara. Ini bukan nasihat keuangan, hukum, atau kelistrikan.", simStart: "Mulai kabin", soloCalc: "Hitung peluang nyata", never: "Tidak balik modal", days: "hari" },
    ms: { heroLead: "NEXA MINE mengambil hashrate, kesukaran, ketinggian blok, bahagian pool dan harga daripada API awam. Setiap kalkulator menggunakan nombor itu, dan kembali kepada snapshot sebenar bertarikh jika rangkaian perlahan.", dashLead: "Meja rangkaian Bitcoin: hashrate, kesukaran, halving seterusnya, yuran disyorkan, dan subsidi harian 450 BTC selepas April 2024.", hwLead: "Dua belas mesin, daripada pelombong loteri meja hingga unit hidro. Buka kad untuk melihat kuasa, cip, pemasangan, kebaikan, keburukan dan hasil harian.", calcLead: "Masukkan hashrate, kuasa, harga, yuran pool dan elektrik. Meja menggunakan harga serta kesukaran langsung dan menguji 0.02 hingga 0.12 USD/kWh.", acadLead: "Lapan langkah daripada kiraan beban hingga rekod cukai, enam belas istilah, dan senarai sepuluh perkara untuk mesin terpakai.", ctaCalc: "Buka kalkulator ROI", ctaAcademy: "Baca panduan 8 langkah", calcRun: "Kira semula", diyAdd: "Tambah ke helaian", diyExport: "Eksport konfigurasi", liveSnap: "Sandaran snapshot", footerDisc: "NEXA MINE ialah meja pendidikan. Melombong boleh rugi. Kontrak elektrik, import, bunyi dan cukai berbeza mengikut negara. Ini bukan nasihat kewangan, undang-undang atau elektrik.", simStart: "Mula pelombong", soloCalc: "Kira peluang sebenar", never: "Tiada pulangan", days: "hari", chartTitle: "Hashrate rangkaian 30 hari", poolTitle: "Bahagian pool · 7 hari", mHash: "Hashrate rangkaian", mDiff: "Kesukaran", mHeight: "Ketinggian blok", mHalve: "Halving seterusnya", mBlocks: "Baki blok", mDays: "Anggaran hari", mIssue: "Subsidi harian", feeFast: "Yuran terpantas", feeHalf: "Yuran 30 minit", feeHour: "Yuran 1 jam", dailyIssue: "Terbitan harian", blocks: "blok", lastSync: "Segerak terakhir", nextSync: "Muat semula seterusnya", refreshHour: "Data langsung dikemas kini setiap jam", minutes: "min", syncLive: "SUAPAN LANGSUNG", simTitle: "Konsol pelombong maya", simStart: "Mula pelombong" },
    th: { heroLead: "NEXA MINE ดึงแฮชเรต ความยาก ความสูงบล็อก ส่วนแบ่งพูล และราคาจาก API สาธารณะ เครื่องคิดทุกตัวใช้ตัวเลขนี้ และจะกลับไปใช้สแนปช็อตจริงที่มีวันที่หากเครือข่ายช้า", dashLead: "โต๊ะทำงานเครือข่ายบิตคอยน์: แฮชเรต ความยาก ฮาล์ฟวิ่งถัดไป ค่าธรรมเนียมแนะนำ และเงินอุดหนุนวันละ 450 BTC หลังเมษายน 2024", hwLead: "สิบสองเครื่อง ตั้งแต่เครื่องจับสลากตั้งโต๊ะถึงรุ่นระบายความร้อนด้วยน้ำ เปิดการ์ดเพื่อดูไฟ ชิป การติดตั้ง ข้อดีข้อเสีย และผลรายวัน", calcLead: "ใส่แฮชเรต กำลัง ราคา ค่าพูล และค่าไฟ โต๊ะใช้ราคาและความยากแบบสด แล้วทดสอบ 0.02 ถึง 0.12 ดอลลาร์ต่อหน่วย", acadLead: "แปดขั้นจากการคำนวณโหลดถึงบันทึกภาษี ศัพท์สิบหกคำ และรายการตรวจเครื่องมือสองสิบข้อ", ctaCalc: "เปิดเครื่องคิดผลตอบแทน", ctaAcademy: "อ่านคู่มือ 8 ขั้น", calcRun: "คำนวณใหม่", diyAdd: "เพิ่มในใบรายการ", diyExport: "ส่งออกการตั้งค่า", liveSnap: "สแนปช็อตสำรอง", footerDisc: "NEXA MINE เป็นโต๊ะให้ความรู้ การขุดอาจขาดทุน สัญญาไฟ การนำเข้า เสียง และภาษีต่างกันตามประเทศ นี่ไม่ใช่คำแนะนำการเงิน กฎหมาย หรือไฟฟ้า", simStart: "เริ่มห้องจำลอง", soloCalc: "คำนวณโอกาสจริง", never: "คืนทุนไม่ได้", days: "วัน" },
    vi: { heroLead: "NEXA MINE lấy hashrate, độ khó, chiều cao khối, tỷ lệ pool và giá từ API công khai. Mọi máy tính dùng các số đó, và quay về ảnh chụp thật có ngày nếu mạng chậm.", dashLead: "Bàn mạng Bitcoin: hashrate, độ khó, halving tới, phí đề xuất, và trợ cấp 450 BTC mỗi ngày sau tháng 4 năm 2024.", hwLead: "Mười hai máy, từ máy xổ số để bàn đến máy làm mát nước. Mở thẻ để xem điện, chip, triển khai, ưu nhược và kết quả trong ngày.", calcLead: "Nhập hashrate, công suất, giá, phí pool và tiền điện. Bàn dùng giá và độ khó trực tiếp, rồi thử từ 0,02 đến 0,12 USD/kWh.", acadLead: "Tám bước từ tính tải điện đến hồ sơ thuế, mười sáu thuật ngữ, và danh sách mười điểm kiểm máy cũ.", ctaCalc: "Mở máy tính hoàn vốn", ctaAcademy: "Đọc hướng dẫn 8 bước", calcRun: "Tính lại", diyAdd: "Thêm vào phiếu", diyExport: "Xuất cấu hình", liveSnap: "Ảnh chụp dự phòng", footerDisc: "NEXA MINE là bàn giáo dục. Đào coin có thể lỗ. Hợp đồng điện, nhập khẩu, tiếng ồn và thuế khác nhau theo quốc gia. Đây không phải lời khuyên tài chính, pháp lý hay điện.", simStart: "Bắt đầu cabin", soloCalc: "Tính xác suất thật", never: "Không hoàn vốn", days: "ngày" },
    tr: { heroLead: "NEXA MINE herkese açık API’lerden hashrate, zorluk, blok yüksekliği, havuz payı ve fiyatları alır. Her hesaplayıcı bu sayıları kullanır; ağ yavaşsa tarihli gerçek bir anlık görüntüye döner.", dashLead: "Bitcoin ağı masası: güncel hashrate, zorluk, sonraki yarılanma, önerilen ücretler ve Nisan 2024’ten sonra günde 450 BTC sübvansiyon.", hwLead: "Masaüstü piyango makinesinden hidro modellere on iki cihaz. Kartı açınca güç, çip, kurulum, artı eksi ve günlük sonuç görünür.", calcLead: "Hashrate, güç, fiyat, havuz ücreti ve elektriği girin. Masa canlı fiyat ve zorluğu kullanır, 0,02 ile 0,12 USD/kWh arasını dener.", acadLead: "Yük hesabından vergi kaydına sekiz adım, on altı terim ve ikinci el için on maddelik kontrol.", ctaCalc: "Getiri hesaplayıcıyı aç", ctaAcademy: "8 adımlık rehberi oku", calcRun: "Yeniden hesapla", diyAdd: "Listeye ekle", diyExport: "Yapılandırmayı dışa aktar", liveSnap: "Anlık görüntü yedeği", footerDisc: "NEXA MINE eğitim amaçlı bir masadır. Madencilik zarar edebilir. Elektrik sözleşmesi, ithalat, gürültü ve vergi ülkeye göre değişir. Bu finansal, hukuki veya elektrik tavsiyesi değildir.", simStart: "Kabini başlat", soloCalc: "Gerçek olasılığı hesapla", never: "Geri dönüş yok", days: "gün" },
    pl: { heroLead: "NEXA MINE pobiera hashrate, trudność, wysokość bloku, udział pul i ceny z publicznych API. Każdy kalkulator używa tych liczb, a przy wolnej sieci wraca do datowanego prawdziwego zrzutu.", dashLead: "Pulpit sieci Bitcoin: hashrate, trudność, następne halving, zalecane opłaty i dzienna subwencja 450 BTC po kwietniu 2024.", hwLead: "Dwanaście maszyn, od biurkowego losu po jednostki hydro. Otwórz kartę, aby zobaczyć zasilanie, układy, wdrożenie, plusy, minusy i wynik dnia.", calcLead: "Wpisz hashrate, moc, cenę, opłatę puli i prąd. Pulpit używa żywych cen i trudności oraz sprawdza zakres 0,02–0,12 USD/kWh.", acadLead: "Osiem kroków od obliczenia obciążenia do zapisów podatkowych, szesnaście pojęć i dziesięciopunktowa kontrola sprzętu używanego.", ctaCalc: "Otwórz kalkulator ROI", ctaAcademy: "Czytaj przewodnik 8 kroków", calcRun: "Przelicz", diyAdd: "Dodaj do arkusza", diyExport: "Eksportuj konfigurację", liveSnap: "Zapasowy zrzut", footerDisc: "NEXA MINE to pulpit edukacyjny. Kopanie może przynieść stratę. Umowy na prąd, import, hałas i podatki zależą od kraju. To nie jest porada finansowa, prawna ani elektryczna.", simStart: "Uruchom kabinę", soloCalc: "Policz prawdziwą szansę", never: "Brak zwrotu", days: "dni" },
    nl: { heroLead: "NEXA MINE haalt hashrate, moeilijkheid, blokhoogte, poolaandeel en prijzen uit openbare API’s. Elke rekenaar gebruikt die cijfers en valt bij een trage lijn terug op een gedateerde echte snapshot.", dashLead: "Bitcoin-werktafel: hashrate, moeilijkheid, volgende halving, aanbevolen fees en de dagelijkse subsidie van 450 BTC na april 2024.", hwLead: "Twaalf machines, van een bureauloterij tot hydro-vlaggenschepen. Open een kaart voor stroom, chips, plaatsing, plus- en minpunten en het dagresultaat.", calcLead: "Vul hashrate, vermogen, prijs, poolfee en stroom in. De tafel gebruikt live prijzen en moeilijkheid en test 0,02 tot 0,12 USD/kWh.", acadLead: "Acht stappen van lastberekening tot belastingdossiers, zestien termen en een tiendelige check voor gebruikte machines.", ctaCalc: "Open de ROI-rekenaar", ctaAcademy: "Lees de gids in 8 stappen", calcRun: "Opnieuw berekenen", diyAdd: "Toevoegen aan blad", diyExport: "Configuratie exporteren", liveSnap: "Snapshot-reserve", footerDisc: "NEXA MINE is een educatieve tafel. Minen kan geld kosten. Stroomcontracten, import, geluid en belasting verschillen per land. Dit is geen financieel, juridisch of elektrisch advies.", simStart: "Cabine starten", soloCalc: "Echte kans berekenen", never: "Geen terugverdientijd", days: "dagen" },
    sv: { heroLead: "NEXA MINE hämtar hashrate, svårighet, blockhöjd, poolandel och priser från öppna API:er. Varje kalkyl använder de talen och faller tillbaka på en daterad riktig ögonblicksbild om nätet är långsamt.", dashLead: "Bitcoin-skrivbord: hashrate, svårighet, nästa halvering, rekommenderade avgifter och det dagliga stödet på 450 BTC efter april 2024.", hwLead: "Tolv maskiner, från skrivbordslotteri till hydroflaggskepp. Öppna ett kort för el, chip, placering, för- och nackdelar och dagens resultat.", calcLead: "Ange hashrate, effekt, pris, poolavgift och el. Bordet använder livepris och svårighet och testar 0,02 till 0,12 USD/kWh.", acadLead: "Åtta steg från lastberäkning till skatteregister, sexton termer och en tiopunktskontroll för begagnade maskiner.", ctaCalc: "Öppna ROI-kalkylen", ctaAcademy: "Läs guiden i 8 steg", calcRun: "Räkna om", diyAdd: "Lägg till i bladet", diyExport: "Exportera konfiguration", liveSnap: "Ögonblicksbild som reserv", footerDisc: "NEXA MINE är ett utbildande skrivbord. Mining kan förlora pengar. Elavtal, import, buller och skatt skiljer sig mellan länder. Detta är inte finansiell, juridisk eller elektrisk rådgivning.", simStart: "Starta kabinen", soloCalc: "Beräkna verklig chans", never: "Ingen återbetalning", days: "dagar" },
    uk: { heroLead: "NEXA MINE бере хешрейт, складність, висоту блоку, частки пулів і ціни з публічних API. Усі калькулятори використовують ці числа і при збої мережі повертаються до датованого реального знімка.", dashLead: "Робочий стіл Bitcoin: поточний хешрейт, складність, наступний халвінг, рекомендовані комісії та щоденна субсидія 450 BTC після квітня 2024.", hwLead: "Дванадцять машин — від настільного лотерейного майнера до гідрофлагманів. Відкрийте картку, щоб побачити живлення, чипи, розміщення, плюси, мінуси й денний результат.", calcLead: "Введіть хешрейт, потужність, ціну, комісію пулу і тариф. Стіл використовує живі ціни та складність і перевіряє 0,02–0,12 USD/кВт·год.", acadLead: "Вісім кроків від розрахунку навантаження до податкових записів, шістнадцять термінів і десять пунктів перевірки вживаної машини.", ctaCalc: "Відкрити калькулятор", ctaAcademy: "Читати гід із 8 кроків", calcRun: "Перерахувати", diyAdd: "Додати до аркуша", diyExport: "Експорт конфігурації", liveSnap: "Резервний знімок", footerDisc: "NEXA MINE — навчальний інформаційний стіл. Майнінг може бути збитковим. Договори на електрику, імпорт, шум і податки залежать від країни. Це не фінансова, юридична чи електротехнічна порада.", simStart: "Запустити кабіну", soloCalc: "Порахувати реальні шанси", never: "Немає окупності", days: "днів" },
    cs: { heroLead: "NEXA MINE bere hashrate, obtížnost, výšku bloku, podíl poolů a ceny z veřejných API. Každá kalkulačka používá tato čísla a při pomalé síti se vrací k datovanému skutečnému snímku.", dashLead: "Pracovní stůl Bitcoinu: hashrate, obtížnost, další půlení, doporučené poplatky a denní subvence 450 BTC po dubnu 2024.", hwLead: "Dvanáct strojů, od stolní loterie po hydro vlajkové lodě. Otevřete kartu a uvidíte napájení, čipy, nasazení, klady, zápory a denní výsledek.", calcLead: "Zadejte hashrate, příkon, cenu, poplatek poolu a elektřinu. Stůl používá živé ceny a obtížnost a zkouší 0,02 až 0,12 USD/kWh.", acadLead: "Osm kroků od výpočtu zátěže po daňové záznamy, šestnáct pojmů a desetibodová kontrola použitého stroje.", ctaCalc: "Otevřít kalkulačku ROI", ctaAcademy: "Číst průvodce 8 kroky", calcRun: "Přepočítat", diyAdd: "Přidat na list", diyExport: "Exportovat konfiguraci", liveSnap: "Záložní snímek", footerDisc: "NEXA MINE je vzdělávací stůl. Těžba může prodělat. Smlouvy na elektřinu, dovoz, hluk a daně se liší podle země. Toto není finanční, právní ani elektrotechnická rada.", simStart: "Spustit kabinu", soloCalc: "Spočítat skutečnou šanci", never: "Bez návratnosti", days: "dní" },
    ro: { heroLead: "NEXA MINE citește hashrate, dificultate, înălțimea blocului, cota pool-urilor și prețurile din API-uri publice. Fiecare calculator folosește aceste cifre și, dacă rețeaua e lentă, revine la un instantaneu real datat.", dashLead: "Biroul rețelei Bitcoin: hashrate, dificultate, următorul halving, taxe recomandate și subvenția zilnică de 450 BTC după aprilie 2024.", hwLead: "Douăsprezece mașini, de la minerul de birou până la modelele hidro. Deschide un card pentru alimentare, cipuri, instalare, plusuri, minusuri și rezultatul zilei.", calcLead: "Introdu hashrate, putere, preț, comision și electricitate. Biroul folosește prețuri și dificultate live și testează între 0,02 și 0,12 USD/kWh.", acadLead: "Opt pași de la calculul sarcinii la evidența fiscală, șaisprezece termeni și o listă de zece puncte pentru echipamente second-hand.", ctaCalc: "Deschide calculatorul ROI", ctaAcademy: "Citește ghidul în 8 pași", calcRun: "Recalculează", diyAdd: "Adaugă pe foaie", diyExport: "Exportă configurația", liveSnap: "Instantaneu de rezervă", footerDisc: "NEXA MINE este un birou educațional. Minatul poate pierde bani. Contractele de curent, importul, zgomotul și taxele diferă pe țări. Nu este sfat financiar, juridic sau electric.", simStart: "Pornește cabina", soloCalc: "Calculează șansa reală", never: "Fără recuperare", days: "zile" },
    hu: { heroLead: "A NEXA MINE nyilvános API-kból olvassa a hashrátát, a nehézséget, a blokkmagasságot, a poolarányt és az árakat. Minden kalkulátor ezeket a számokat használja, lassú hálózatnál pedig dátumozott valódi pillanatképre vált.", dashLead: "Bitcoin-munkaasztal: hashráta, nehézség, következő felezés, ajánlott díjak, és a 2024. április utáni napi 450 BTC támogatás.", hwLead: "Tizenkét gép, az asztali sorsjegytől a hidro zászlóshajókig. Nyisd meg a kártyát az áramhoz, chipekhez, telepítéshez, előnyökhöz, hátrányokhoz és a napi eredményhez.", calcLead: "Add meg a hashrátát, teljesítményt, árat, pool díjat és áramot. Az asztal élő árat és nehézséget használ, és 0,02–0,12 USD/kWh között tesztel.", acadLead: "Nyolc lépés a terhelésszámítástól az adóiratokig, tizenhat fogalom, és tízpontos ellenőrzés használt gépekhez.", ctaCalc: "ROI-kalkulátor megnyitása", ctaAcademy: "8 lépéses útmutató", calcRun: "Újraszámolás", diyAdd: "Hozzáadás a laphoz", diyExport: "Konfiguráció exportálása", liveSnap: "Pillanatkép-tartalék", footerDisc: "A NEXA MINE oktatási munkaasztal. A bányászat veszteséges lehet. Az áramszerződés, import, zaj és adó országonként változik. Ez nem pénzügyi, jogi vagy villamos tanács.", simStart: "Kabin indítása", soloCalc: "Valódi esély számítása", never: "Nincs megtérülés", days: "nap" },
    el: { heroLead: "Το NEXA MINE διαβάζει hashrate, δυσκολία, ύψος μπλοκ, μερίδιο pools και τιμές από δημόσια API. Κάθε υπολογιστής χρησιμοποιεί αυτούς τους αριθμούς και, αν το δίκτυο είναι αργό, επιστρέφει σε πραγματικό στιγμιότυπο με ημερομηνία.", dashLead: "Γραφείο δικτύου Bitcoin: hashrate, δυσκολία, επόμενο halving, προτεινόμενα τέλη και ημερήσια επιδότηση 450 BTC μετά τον Απρίλιο 2024.", hwLead: "Δώδεκα μηχανές, από επιτραπέζιο λαχείο έως υδρόψυκτα μοντέλα. Ανοίξτε κάρτα για ρεύμα, τσιπ, εγκατάσταση, υπέρ, κατά και ημερήσιο αποτέλεσμα.", calcLead: "Βάλτε hashrate, ισχύ, τιμή, προμήθεια pool και ρεύμα. Το γραφείο χρησιμοποιεί ζωντανές τιμές και δυσκολία και δοκιμάζει 0,02 έως 0,12 USD/kWh.", acadLead: "Οκτώ βήματα από τον υπολογισμό φορτίου έως τα φορολογικά αρχεία, δεκαέξι όροι και λίστα δέκα σημείων για μεταχειρισμένα μηχανήματα.", ctaCalc: "Άνοιγμα υπολογιστή απόδοσης", ctaAcademy: "Διαβάστε τον οδηγό 8 βημάτων", calcRun: "Επανυπολογισμός", diyAdd: "Προσθήκη στο φύλλο", diyExport: "Εξαγωγή ρύθμισης", liveSnap: "Εφεδρικό στιγμιότυπο", footerDisc: "Το NEXA MINE είναι εκπαιδευτικό γραφείο. Η εξόρυξη μπορεί να χάσει χρήματα. Συμβόλαια ρεύματος, εισαγωγές, θόρυβος και φόροι διαφέρουν ανά χώρα. Δεν είναι οικονομική, νομική ή ηλεκτρολογική συμβουλή.", simStart: "Έναρξη καμπίνας", soloCalc: "Υπολογισμός πραγματικής πιθανότητας", never: "Χωρίς απόσβεση", days: "ημέρες" },
    da: { heroLead: "NEXA MINE henter hashrate, sværhedsgrad, blokhøjde, poolandel og priser fra offentlige API’er. Hver beregner bruger de tal og falder tilbage til et dateret ægte øjebliksbillede, hvis nettet er langsomt.", dashLead: "Bitcoin-arbejdsbord: hashrate, sværhedsgrad, næste halvering, anbefalede gebyrer og det daglige tilskud på 450 BTC efter april 2024.", hwLead: "Tolv maskiner, fra skrivebordslotteri til hydroflagskibe. Åbn et kort for strøm, chips, placering, fordele, ulemper og dagens resultat.", calcLead: "Indtast hashrate, effekt, pris, poolgebyr og strøm. Bordet bruger livepris og sværhedsgrad og tester 0,02 til 0,12 USD/kWh.", acadLead: "Otte trin fra lastberegning til skatteregnskab, seksten begreber og en tipunktskontrol af brugte maskiner.", ctaCalc: "Åbn ROI-beregneren", ctaAcademy: "Læs guiden i 8 trin", calcRun: "Beregn igen", diyAdd: "Tilføj til arket", diyExport: "Eksporter konfiguration", liveSnap: "Øjebliksbillede som reserve", footerDisc: "NEXA MINE er et undervisningsbord. Mining kan tabe penge. Elaftaler, import, støj og skat varierer efter land. Dette er ikke finansiel, juridisk eller elektrisk rådgivning.", simStart: "Start kabinen", soloCalc: "Beregn reel chance", never: "Ingen tilbagebetaling", days: "dage" },
    fi: { heroLead: "NEXA MINE hakee hashraten, vaikeuden, lohkokorkeuden, pooliosuuden ja hinnat julkisista rajapinnoista. Jokainen laskuri käyttää näitä lukuja ja palaa päivättyyn todelliseen tilannekuvaan, jos verkko on hidas.", dashLead: "Bitcoin-työpöytä: hashrate, vaikeus, seuraava puolitus, suositellut maksut ja päivittäinen 450 BTC:n tuki huhtikuun 2024 jälkeen.", hwLead: "Kaksitoista konetta pöytälottoarpojasta vesijäähdytteisiin lippulaivoihin. Avaa kortti nähdäksesi sähkön, sirut, sijoituksen, plussat, miinukset ja päivän tuloksen.", calcLead: "Syötä hashrate, teho, hinta, poolimaksu ja sähkö. Pöytä käyttää live-hintaa ja vaikeutta ja testaa 0,02–0,12 USD/kWh.", acadLead: "Kahdeksan askelta kuormalaskennasta verokirjanpitoon, kuusitoista termiä ja kymmenen kohdan tarkistus käytetylle koneelle.", ctaCalc: "Avaa ROI-laskuri", ctaAcademy: "Lue 8 askeleen opas", calcRun: "Laske uudelleen", diyAdd: "Lisää listaan", diyExport: "Vie kokoonpano", liveSnap: "Tilannekuva varalla", footerDisc: "NEXA MINE on opetuksellinen työpöytä. Louhinta voi tuottaa tappiota. Sähkösopimukset, tuonti, melu ja verotus vaihtelevat maittain. Tämä ei ole sijoitus-, laki- tai sähköneuvontaa.", simStart: "Käynnistä kabiini", soloCalc: "Laske todellinen mahdollisuus", never: "Ei takaisinmaksua", days: "päivää" },
    no: { heroLead: "NEXA MINE henter hashrate, vanskelighet, blokkhøyde, poolandel og priser fra offentlige API-er. Hver kalkulator bruker disse tallene og faller tilbake til et datert ekte øyeblikksbilde hvis nettet er tregt.", dashLead: "Bitcoin-arbeidsbord: hashrate, vanskelighet, neste halvering, anbefalte gebyrer og det daglige tilskuddet på 450 BTC etter april 2024.", hwLead: "Tolv maskiner, fra skrivebordslotteri til hydroflaggskip. Åpne et kort for strøm, brikker, plassering, fordeler, ulemper og dagens resultat.", calcLead: "Skriv inn hashrate, effekt, pris, poolgebyr og strøm. Bordet bruker livepris og vanskelighet og tester 0,02 til 0,12 USD/kWh.", acadLead: "Åtte steg fra lastberegning til skatteregnskap, seksten begreper og en tipunktskontroll av brukte maskiner.", ctaCalc: "Åpne ROI-kalkulatoren", ctaAcademy: "Les guiden på 8 steg", calcRun: "Beregn på nytt", diyAdd: "Legg til i arket", diyExport: "Eksporter konfigurasjon", liveSnap: "Øyeblikksbilde som reserve", footerDisc: "NEXA MINE er et undervisningsbord. Mining kan tape penger. Strømavtaler, import, støy og skatt varierer etter land. Dette er ikke finansiell, juridisk eller elektrisk rådgivning.", simStart: "Start kabinen", soloCalc: "Beregn reell sjanse", never: "Ingen tilbakebetaling", days: "dager" },
    bg: { heroLead: "NEXA MINE взема хешрейт, трудност, височина на блока, дял на пуловете и цени от публични API. Всеки калкулатор ползва тези числа и при бавна мрежа се връща към датирана реална снимка.", dashLead: "Работен плот на Bitcoin: хешрейт, трудност, следващ халвинг, препоръчани такси и дневна субсидия от 450 BTC след април 2024.", hwLead: "Дванадесет машини — от настолен лотариен копач до хидро флагмани. Отворете карта за захранване, чипове, монтаж, плюсове, минуси и дневния резултат.", calcLead: "Въведете хешрейт, мощност, цена, такса на пула и ток. Плотът ползва живи цени и трудност и проверява от 0,02 до 0,12 USD/kWh.", acadLead: "Осем стъпки от изчислението на товара до данъчните записи, шестнадесет термина и десет точки за проверка на употребявана машина.", ctaCalc: "Отвори калкулатора", ctaAcademy: "Прочети водача от 8 стъпки", calcRun: "Преизчисли", diyAdd: "Добави към листа", diyExport: "Експорт на конфигурацията", liveSnap: "Резервна снимка", footerDisc: "NEXA MINE е образователен плот. Копаенето може да губи пари. Договорите за ток, вносът, шумът и данъците се различават по държави. Това не е финансов, правен или електротехнически съвет.", simStart: "Стартирай кабината", soloCalc: "Изчисли реалния шанс", never: "Няма изплащане", days: "дни" },
    tl: { heroLead: "Kinukuha ng NEXA MINE ang hashrate, hirap, taas ng block, bahagi ng pool, at presyo mula sa pampublikong API. Ginagamit ng bawat calculator ang mga numerong iyon, at bumabalik sa may petsang tunay na snapshot kung mabagal ang network.", dashLead: "Mesa ng Bitcoin network: kasalukuyang hashrate, hirap, susunod na halving, inirerekomendang bayarin, at arawang subsidy na 450 BTC pagkatapos ng Abril 2024.", hwLead: "Labindalawang makina, mula sa desktop lottery hanggang hydro. Buksan ang card para makita ang kuryente, chip, pagkakabit, bentahe, disbentahe, at arawang resulta.", calcLead: "Ilagay ang hashrate, lakas, presyo, bayad sa pool, at kuryente. Gumagamit ang mesa ng live na presyo at hirap, at sinusubok ang 0.02 hanggang 0.12 USD/kWh.", acadLead: "Walong hakbang mula sa load calculation hanggang tax records, labing-anim na termino, at sampung puntong inspeksyon para sa gamit na makina.", ctaCalc: "Buksan ang ROI calculator", ctaAcademy: "Basahin ang 8-hakbang na gabay", calcRun: "Kuwentahin ulit", diyAdd: "Idagdag sa sheet", diyExport: "I-export ang configuration", liveSnap: "Snapshot backup", footerDisc: "Ang NEXA MINE ay pang-edukasyong mesa. Maaaring malugi ang pagmimina. Magkaiba ang kontrata ng kuryente, import, ingay, at buwis ayon sa bansa. Hindi ito payong pinansyal, legal, o elektrikal.", simStart: "Simulan ang cabin", soloCalc: "Kuwentahin ang tunay na tsansa", never: "Walang payback", days: "araw" },
    sw: { heroLead: "NEXA MINE inachukua hashrate, ugumu, urefu wa block, sehemu ya pool na bei kutoka API za umma. Kila kikokotoo kinatumia namba hizo, na hurudi kwenye snapshot halisi yenye tarehe ikiwa mtandao ni wa polepole.", dashLead: "Dawati la mtandao wa Bitcoin: hashrate, ugumu, halving ijayo, ada zinazopendekezwa, na ruzuku ya kila siku ya BTC 450 baada ya Aprili 2024.", hwLead: "Mashine kumi na mbili, kutoka bahati ya mezani hadi hydro. Fungua kadi kuona umeme, chip, usakinishaji, faida, hasara na matokeo ya siku.", calcLead: "Weka hashrate, nguvu, bei, ada ya pool na umeme. Dawati linatumia bei na ugumu wa moja kwa moja na kupima 0.02 hadi 0.12 USD/kWh.", acadLead: "Hatua nane kutoka hesabu ya mzigo hadi kumbukumbu za kodi, istilahi kumi na sita, na orodha ya pointi kumi kwa mashine iliyotumika.", ctaCalc: "Fungua kikokotoo cha ROI", ctaAcademy: "Soma mwongozo wa hatua 8", calcRun: "Kokotoa tena", diyAdd: "Ongeza kwenye karatasi", diyExport: "Hamisha usanidi", liveSnap: "Nakala ya snapshot", footerDisc: "NEXA MINE ni dawati la elimu. Uchimbaji unaweza kupata hasara. Mikataba ya umeme, uagizaji, kelele na kodi hutofautiana kwa nchi. Hii si ushauri wa kifedha, kisheria au umeme.", simStart: "Anza kibanda", soloCalc: "Kokotoa nafasi halisi", never: "Hakuna marejesho", days: "siku" },
    ur: { heroLead: "NEXA MINE عوامی API سے بٹ کوائن ہیش ریٹ، مشکل، بلاک اونچائی، پول حصہ اور قیمتیں لیتا ہے۔ ہر کیلکولیٹر یہی اعداد استعمال کرتا ہے، اور نیٹ ورک سست ہو تو تاریخ والی حقیقی جھلک پر لوٹتا ہے۔", dashLead: "بٹ کوائن نیٹ ورک ڈیسک: موجودہ ہیش ریٹ، مشکل، اگلا ہلونگ، تجویز کردہ فیس، اور اپریل 2024 کے بعد روزانہ 450 BTC سبسڈی۔", hwLead: "ڈیسک ٹاپ لاٹری مشین سے ہائیڈرو فلیگ شپ تک بارہ مشینیں۔ کارڈ کھول کر بجلی، چپ، تنصیب، فائدے نقصان اور روزانہ حساب دیکھیں۔", calcLead: "ہیش ریٹ، طاقت، قیمت، پول فیس اور بجلی درج کریں۔ ڈیسک لائیو قیمت اور مشکل استعمال کرتا ہے اور 0.02 سے 0.12 ڈالر فی kWh آزماتا ہے۔", acadLead: "لوڈ حساب سے ٹیکس ریکارڈ تک آٹھ قدم، سولہ اصطلاحات، اور پرانی مشین کی دس نکاتی جانچ۔", ctaCalc: "ROI کیلکولیٹر کھولیں", ctaAcademy: "8 قدم گائیڈ پڑھیں", calcRun: "دوبارہ حساب", diyAdd: "فہرست میں شامل کریں", diyExport: "ترتیب برآمد کریں", liveSnap: "سنیپ شاٹ بیک اپ", footerDisc: "NEXA MINE ایک تعلیمی ڈیسک ہے۔ کان کنی میں نقصان ہو سکتا ہے۔ بجلی معاہدہ، درآمد، شور اور ٹیکس ملک کے حساب سے بدلتے ہیں۔ یہ مالی، قانونی یا برقی مشورہ نہیں۔", simStart: "کیبن شروع کریں", soloCalc: "اصل امکان نکالیں", never: "واپسی نہیں", days: "دن" }
  };

  Object.keys(MORE).forEach((code) => {
    const a = MORE[code];
    STRINGS[code] = pack(Object.assign({
      navDash: a[0], navHw: a[1], navPlans: a[2], navCalc: a[3], navInfra: a[4], navAcademy: a[5],
      heroTitle: a[6], mHash: a[7], mDiff: a[8], mHeight: a[9], mHalve: a[10],
      priceTitle: a[11], viewReview: a[12], reviewBtn: a[12],
      dayGross: a[13], dayPower: a[14], dayNet: a[15], payback: a[16],
      sensTitle: a[17], glossTitle: a[18], close: a[19],
      dashTitle: a[0], calcTitle: a[3], hwTitle: a[1], planTitle: a[2], infraTitle: a[4], acadTitle: a[5]
    }, UI[code] || {}));
  });

  if (global.NEXA_PACKS) {
    Object.keys(global.NEXA_PACKS).forEach((code) => {
      if (!code || code === "en" || !LANGS.some((l) => l.code === code)) return;
      STRINGS[code] = pack(Object.assign({}, STRINGS[code] || {}, global.NEXA_PACKS[code]));
    });
  }

  let current = "en";
  let manualLang = false;

  function t(key) {
    return (STRINGS[current] && STRINGS[current][key]) || en[key] || key;
  }

  function apply(lang) {
    const meta = LANGS.find((l) => l.code === lang) || LANGS[0];
    current = meta.code;
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    const sel = document.getElementById("langSelect");
    if (sel) sel.value = meta.code;
    document.dispatchEvent(new CustomEvent("nexa:lang", { detail: { lang: meta.code } }));
  }

  function pageFile() {
    return (location.pathname.split("/").pop() || "").toLowerCase();
  }

  function isEntryPage() {
    const file = pageFile();
    return file === "" || file === "index.html";
  }

  function clearManualOnOpen() {
    if (!isEntryPage()) return;
    manualLang = false;
    try { sessionStorage.removeItem("nexa-lang"); } catch (e) {}
  }

  function fillSelect() {
    const sel = document.getElementById("langSelect");
    if (!sel) return;
    sel.innerHTML = LANGS.map((l) => `<option value="${l.code}">${l.native}</option>`).join("");
    clearManualOnOpen();
    const saved = readSavedLang();
    if (saved) {
      manualLang = true;
      sel.value = saved;
    }
    sel.addEventListener("change", () => {
      manualLang = true;
      try { sessionStorage.setItem("nexa-lang", sel.value); } catch (e) {}
      apply(sel.value);
    });
  }

  function readSavedLang() {
    try {
      const saved = sessionStorage.getItem("nexa-lang");
      return LANGS.some((l) => l.code === saved) ? saved : "";
    } catch (e) {
      return "";
    }
  }

  async function fetchJson(url, ms) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error("bad status");
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function normalizeLang(raw) {
    const value = String(raw || "").replace("_", "-").trim();
    if (!value) return "";
    const lower = value.toLowerCase();
    if (lower.startsWith("zh-tw") || lower.startsWith("zh-hk") || lower.startsWith("zh-mo") || lower === "zh-hant") return "zh-TW";
    if (lower.startsWith("zh")) return "zh";
    if (lower.startsWith("nb") || lower.startsWith("nn")) return "no";
    if (lower.startsWith("fil") || lower.startsWith("tl")) return "tl";
    const exact = LANGS.find((l) => l.code.toLowerCase() === lower);
    if (exact) return exact.code;
    const short = lower.slice(0, 2);
    const hit = LANGS.find((l) => l.code === short);
    return hit ? hit.code : "";
  }

  function pickBrowser() {
    return normalizeLang(navigator.language || "en") || "en";
  }

  function pickLang(country, ipLang, browserLang) {
    if (country && COUNTRY_LANG[country]) return COUNTRY_LANG[country];
    const fromIp = normalizeLang(ipLang);
    if (fromIp) return fromIp;
    return normalizeLang(browserLang) || "en";
  }

  async function detectLocale() {
    let country = "";
    let ipLang = "";
    try {
      const a = await fetchJson("https://ipapi.co/json/", 4000);
      country = a && a.country_code ? String(a.country_code).toUpperCase() : "";
      ipLang = a && a.languages ? String(a.languages).split(",")[0] : "";
    } catch (e1) {
      try {
        const b = await fetchJson("https://ipwho.is/", 4000);
        country = b && b.country_code ? String(b.country_code).toUpperCase() : "";
      } catch (e2) {
        country = "";
      }
    }
    const lang = pickLang(country, ipLang, navigator.language || "en");
    return { country, lang };
  }

  global.NEXA_I18N = { LANGS, STRINGS, t, apply, fillSelect, detectLocale, pickBrowser, isManual: () => manualLang, savedLang: readSavedLang, current: () => current };
})(window);
