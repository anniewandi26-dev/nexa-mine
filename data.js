/* NEXA MINE · encyclopedia data + dated on-chain fallback snapshot
   Snapshot captured 2026-12-29 from public APIs. Live fetches overwrite these values. */
(function (global) {
  const SNAPSHOT = {
    capturedAt: "2026-12-29T00:55:00+08:00",
    sourceNote: "mempool.space + CoinGecko + Kaspa API + Blockchair + Alephium supply, captured 29 Dec 2026 00:55 +08",
    height: 982030,
    hashrateHs: 889609427742795600000,
    difficulty: 126670117964737.3,
    avgRewardBtc: 3.136506837,
    avgFeeBtc: 0.011506837,
    hashrates: [
      { timestamp: 1795910400, avgHashrate: 950897078907293700000 },
      { timestamp: 1795996800, avgHashrate: 943109993810744800000 },
      { timestamp: 1796083200, avgHashrate: 903720816120955800000 },
      { timestamp: 1796169600, avgHashrate: 1.012636045453716e21 },
      { timestamp: 1796256000, avgHashrate: 1.056328995667913e21 },
      { timestamp: 1796342400, avgHashrate: 970377035345803500000 },
      { timestamp: 1796428800, avgHashrate: 938268358005923500000 },
      { timestamp: 1796515200, avgHashrate: 998621616212120800000 },
      { timestamp: 1796601600, avgHashrate: 1.018836072125377e21 },
      { timestamp: 1796688000, avgHashrate: 925434485033632100000 },
      { timestamp: 1796774400, avgHashrate: 994221568576378400000 },
      { timestamp: 1796860800, avgHashrate: 937213469725588500000 },
      { timestamp: 1796947200, avgHashrate: 986309466082502800000 },
      { timestamp: 1797033600, avgHashrate: 828318156621756500000 },
      { timestamp: 1797120000, avgHashrate: 1.054590663776743e21 },
      { timestamp: 1797206400, avgHashrate: 1.124858978944562e21 },
      { timestamp: 1797292800, avgHashrate: 980129516645712500000 },
      { timestamp: 1797379200, avgHashrate: 910131893652331300000 },
      { timestamp: 1797465600, avgHashrate: 952902472539687000000 },
      { timestamp: 1797552000, avgHashrate: 848610991262889300000 },
      { timestamp: 1797638400, avgHashrate: 788956237051363900000 },
      { timestamp: 1797724800, avgHashrate: 893294855432794100000 },
      { timestamp: 1797811200, avgHashrate: 907187318015676100000 },
      { timestamp: 1797897600, avgHashrate: 790042941052858400000 },
      { timestamp: 1797984000, avgHashrate: 890544283228956500000 },
      { timestamp: 1798070400, avgHashrate: 785174388578171700000 },
      { timestamp: 1798156800, avgHashrate: 833725343261401200000 },
      { timestamp: 1798243200, avgHashrate: 853023493674657800000 },
      { timestamp: 1798329600, avgHashrate: 952336556918108700000 },
      { timestamp: 1798416000, avgHashrate: 961467900735516300000 }
    ],
    pools: [
      { name: "Foundry USA", blockCount: 246 },
      { name: "AntPool", blockCount: 192 },
      { name: "F2Pool", blockCount: 160 },
      { name: "SpiderPool", blockCount: 93 },
      { name: "ViaBTC", blockCount: 79 },
      { name: "MARA Pool", blockCount: 47 },
      { name: "Luxor", blockCount: 41 },
      { name: "SECPOOL", blockCount: 36 },
      { name: "OCEAN", blockCount: 21 },
      { name: "Braiins Pool", blockCount: 15 },
      { name: "Unknown", blockCount: 5 },
      { name: "WhitePool", blockCount: 3 },
      { name: "CloverPool", blockCount: 2 },
      { name: "Poolin", blockCount: 2 }
    ],
    poolBlocks: 942,
    prices: { bitcoin: 48478, litecoin: 39.73, dogecoin: 0.04710054, kaspa: 0.02260998, alephium: 0.02592487 },
    fees: { fastestFee: 2, halfHourFee: 1, hourFee: 1, economyFee: 1, minimumFee: 1 },
    subsidyBtc: 3.125,
    blocksPerDay: 144,
    dailyIssuanceBtc: 450,
    halvingHeight: 1050000,
    kas: { hashrateTHs: 254113.36, blockReward: 1.8354048, blocksPerSec: 10 },
    ltc: { hashrateHs: 2227062321368447, difficulty: 76223668.07088809, reward: 6.25, blocksPerDay: 576 },
    doge: { hashrateHs: 2107311046354326, reward: 10000, blocksPerDay: 1440 },
    alph: { dailyIssuance: 23585.42, hashrateHs: 4668826534e6, note: "Supply delta from backend.mainnet.alephium.org; hashrate from node.mainnet.alephium.org, 29 Dec 2026" },
    fx: {
      USD: 1, EUR: 0.934731, GBP: 0.782006, CNY: 6.685703, JPY: 161.920312, KRW: 1333.804212,
      TWD: 33.04747, HKD: 7.838242, AED: 3.6725, SAR: 3.75, RUB: 82.017339, INR: 92.997585,
      BRL: 5.648619, TRY: 51.650732, IDR: 18438.856165, MYR: 4.159219, THB: 34.003827,
      VND: 25920.443186, PLN: 4.136778, SEK: 10.496325, NOK: 9.954334, DKK: 6.983568,
      CZK: 22.856829, HUF: 341.675913, RON: 4.998266, UAH: 44.89187, ILS: 3.291817,
      PKR: 276.637937, BDT: 125.192794, PHP: 64.118744, ZAR: 17.74423, NGN: 1395.698493,
      KZT: 456.20175, CHF: 0.86279, CAD: 1.434428, AUD: 1.536095, SGD: 1.299353, MXN: 19.861326
    }
  };

  const MINERS = [
    {
      id: "bitaxe-ultra",
      name: "Bitaxe Ultra / 700 GH/s class",
      brand: "Open-source / Bitaxe",
      algo: "sha256",
      coins: "BTC",
      category: "desktop",
      hashrate: 0.7,
      unit: "TH/s",
      powerW: 15,
      priceUsd: 80,
      noiseDb: 40,
      cooling: "air",
      voltage: "5V USB-C or 12V barrel, depending on the board revision",
      efficiency: "21.4 J/TH",
      review: {
        power: "A 700 GH/s Bitaxe-class board is a USB-or-brick device, not an industrial ASIC. Budget about 12–18 W at the wall. A quality 5 V / 4 A USB-C supply or the vendor’s 12 V brick is enough. Do not daisy-chain cheap phone chargers: voltage sag shows up as falling frequency and rising hardware errors. No C19 cable, no 20 A breaker, and no 240 V service is required. A surge-protected strip on a normal household circuit is the correct electrical plan.",
        chips: "These boards usually carry a single BM1366, BM1368, or similar Bitmain hash ASIC lifted from a full-size miner generation, plus an ESP32-class controller that speaks Stratum over Wi-Fi. There is one hash domain, not three hashboards. Cooling is a small heatsink and a 40–60 mm fan. The open-source firmware lets you watch chip temperature, frequency, and ASIC voltage in a browser, which is the whole point of the design: it is a teaching instrument that also hashes.",
        deploy: "This belongs on a desk, a shelf, or a quiet office. It is the right first machine if you want to learn pool URLs, worker names, and wallet addresses without turning a room into a wind tunnel. It is the wrong machine if your goal is to pay a power bill. Treat the daily coins as dust and the education as the product.",
        pros: ["Near-silent next to any full ASIC", "Runs on ordinary household power", "Open firmware and a large repair community", "Excellent for learning solo vs pool mining"],
        cons: ["Expected BTC per day is tiny", "Wi-Fi drops create stale shares", "Clone boards vary wildly in quality", "Solo odds at today’s difficulty are lottery-scale"],
        summary: "Buy it to learn and to hold a lottery ticket. Do not buy it as an income machine."
      }
    },
    {
      id: "bitaxe-gamma",
      name: "Bitaxe Gamma 601",
      brand: "Bitaxe / Lucky Miner class",
      algo: "sha256",
      coins: "BTC",
      category: "desktop",
      hashrate: 1.2,
      unit: "TH/s",
      powerW: 18,
      priceUsd: 79,
      noiseDb: 42,
      cooling: "air",
      voltage: "12V DC brick, typically 5.5×2.5 mm",
      efficiency: "15.0 J/TH",
      review: {
        power: "Gamma-class boards use a BM1370-generation chip and usually want a dedicated 12 V supply in the 5–8 A range. Wall draw is about 15–25 W depending on the tune. Still no industrial plug. Keep the brick off carpet and give the heatsink 5 cm of air. If you undervolt for silence, re-check stability after 30 minutes, not after 30 seconds.",
        chips: "One high-efficiency SHA-256 ASIC, a copper or aluminum heatsink, and a small fan. Compared with older Bitaxe boards, Gamma trades a little more heat for a large jump in hashes per watt. The controller is still a microcontroller, so the web UI can lag if the Wi-Fi is crowded. Ethernet HATs exist on some community builds and are worth it if the miner sits far from the router.",
        deploy: "Best as a 24/7 desk companion or a gift for someone who wants to see real shares land. Several units can sit on a shelf. They still do not replace a space heater in winter in any meaningful revenue sense, but they do add a few watts of heat without the 75 dB scream of an S21.",
        pros: ["About 1.2 TH/s in a palm-sized chassis", "Efficiency is respectable for a hobby board", "Low purchase price", "Firmware is inspectable"],
        cons: ["Still a rounding error versus network hashrate", "Stock fans can rattle after months of dust", "12 V bricks fail more often than the hash chip", "Resale depends on the next hobby generation"],
        summary: "The cleanest way to run a real Bitcoin miner at home without electrical work."
      }
    },
    {
      id: "s21",
      name: "Antminer S21",
      brand: "Bitmain",
      algo: "sha256",
      coins: "BTC",
      category: "air",
      hashrate: 200,
      unit: "TH/s",
      powerW: 3500,
      priceUsd: 1165,
      noiseDb: 75,
      cooling: "air",
      voltage: "220–277 V AC",
      efficiency: "17.5 J/TH",
      review: {
        power: "Plan a dedicated 220–240 V circuit. A 3,500 W load at 230 V is about 15.2 A, so a 20 A breaker is the usual minimum and 30 A is more comfortable if the cable run is long. Use a C19/C20 industrial cord rated for the current, not a reused PC kettle lead. Confirm the PSU nameplate: many S21 units ship with an APW12-class supply that will not start correctly on 110–120 V. Ask a licensed electrician before you land this on a residential panel.",
        chips: "Three hashboards, each packed with Bitmain SHA-256 ASICs from the S21 generation, sit in a steel tunnel with two high-speed fans. Air enters the cold aisle, crosses the boards, and leaves hot. The control board runs a Linux image, talks Ethernet, and exposes a web UI for pools, frequency, and fan mode. Efficiency around 17.5 J/TH is mid-pack in 2026: better than S19-era iron, behind S21 XP and S23-class machines.",
        deploy: "This is a garage, basement, or hosted-rack machine. A living room is a noise and heat problem, not a mining plan. If you must keep it at home, budget a silencer box, a dedicated exhaust path, and a neighbor conversation. Hosting is cleaner once shipping, deposit, and the host’s $/kWh are written down.",
        pros: ["Widely available parts and firmware notes", "Hashrate is enough to feel pool payouts", "Street price is far below flagship XP units", "Standard 200–277 V farm compatibility"],
        cons: ["75 dB is industrial, not domestic", "At $0.10/kWh the margin is thin", "Dust and intake filters become a weekly job", "Efficiency trails the newest 13 J/TH class"],
        summary: "A practical used-to-new bridge machine if power is cheap and noise can leave the house."
      }
    },
    {
      id: "s21xp",
      name: "Antminer S21 XP",
      brand: "Bitmain",
      algo: "sha256",
      coins: "BTC",
      category: "air",
      hashrate: 270,
      unit: "TH/s",
      powerW: 3645,
      priceUsd: 3409,
      noiseDb: 76,
      cooling: "air",
      voltage: "220–277 V AC",
      efficiency: "13.5 J/TH",
      review: {
        power: "Same electrical family as the S21, with a slightly higher wall draw near 3,645 W. At 230 V that is about 15.8 A continuous. Use a 20 A minimum breaker, a C19/C20 cord, and a circuit that is not shared with a dryer or a kitchen range. Hydro and immersion cousins of this generation draw more; do not copy their breaker math onto the air-cooled XP. Measure voltage under load: a sagging 208 V circuit will throttle or reboot the PSU.",
        chips: "The XP generation is built around Bitmain’s newer high-efficiency SHA-256 ASICs, widely described as a 3 nm-class BM1370 family in reseller literature. Three dense hashboards and a tuned dual-fan tunnel are what let 270 TH/s fit in a chassis that still looks like a classic Antminer. The practical meaning of 13.5 J/TH is simple: each terahash wastes less heat, so the same shed can hold more profitable machines before the exhaust fans give up.",
        deploy: "Flagship air-cooled iron for serious home-outbuilding or commercial air farms. It still needs 240 V and a plan for 76 dB. It is a poor apartment machine and a strong hosted machine when the contract power price is at or below about $0.07/kWh.",
        pros: ["High hashrate in a familiar air chassis", "13.5 J/TH stays competitive in 2026", "Strong secondary market and spare-part flow", "Live calculators on this page usually show it ahead of older 18 J/TH units"],
        cons: ["Purchase price is several times an S21", "Still loud and hot", "Bitmain warranty windows are shorter than some MicroBT offers", "A difficulty spike can stretch payback quickly"],
        summary: "The default modern air-cooled Bitcoin miner when efficiency matters more than sticker price."
      }
    },
    {
      id: "s21xp-hydro",
      name: "Antminer S21 XP Hydro",
      brand: "Bitmain",
      algo: "sha256",
      coins: "BTC",
      category: "hydro",
      hashrate: 473,
      unit: "TH/s",
      powerW: 5676,
      priceUsd: 5676,
      noiseDb: 50,
      cooling: "hydro",
      voltage: "380–415 V three-phase preferred; confirm PSU",
      efficiency: "12.0 J/TH",
      review: {
        power: "This is facility equipment. Wall draw is about 5.7 kW, and many hydro SKUs expect three-phase 380–415 V plus a dry cooler loop. Do not improvise a garden-hose conversion. You need a closed water circuit, leak detection, compatible fittings, and an electrician who has landed hydro miners before. A single unit can erase the spare capacity of a small commercial panel.",
        chips: "Hydro hashboards replace screaming fans with cold plates. Heat leaves through coolant, so the chassis can sit near 50 dB while pushing 473 TH/s at about 12 J/TH. The silicon is the same efficiency race as the air XP, packaged for a plant that already owns pumps and heat rejection. If the loop temperature drifts, hashboards throttle or fault long before a casual operator notices.",
        deploy: "Container farms, hydro halls, and institutions. Not a basement project. The machine is quieter than air units, but the plant around it is not a weekend DIY unless you already run liquid cooling.",
        pros: ["Very high hashrate per rack unit", "12 J/TH class efficiency", "Lower chassis noise than air flagships", "Fits professional heat-reuse designs"],
        cons: ["Needs water infrastructure", "High capex per unit", "A leak can destroy boards", "Resale depends on the next site having hydro"],
        summary: "Buy only if the building already speaks water, three-phase power, and 24/7 operations."
      }
    },
    {
      id: "m60s",
      name: "Whatsminer M60S",
      brand: "MicroBT",
      algo: "sha256",
      coins: "BTC",
      category: "air",
      hashrate: 186,
      unit: "TH/s",
      powerW: 3441,
      priceUsd: 1674,
      noiseDb: 75,
      cooling: "air",
      voltage: "220–277 V AC, wider input on some PSUs",
      efficiency: "18.5 J/TH",
      review: {
        power: "About 3,441 W. Treat it like any 3.4 kW air ASIC: dedicated 220–240 V, C19/C20, 20 A minimum, clean earth. MicroBT supplies are picky about input quality. A long extension cord is how people cook connectors. If the site only has 120 V, stop and redesign the electrical plan rather than hunting for a magic adapter.",
        chips: "Three hashboards, MicroBT ASICs in the M60 generation, dual fans, and the Whatsminer tool ecosystem. Efficiency near 18.5 J/TH is behind the S21 XP, which is why the M60S usually wins on price and warranty length rather than on joules. Firmware and the Whatsminer client are familiar to repair shops; that matters when a board drops a domain at 2 a.m.",
        deploy: "A value air miner for hosted racks or a detached workshop. Same noise class as Bitmain air units. Good when the purchase discount pays for the extra watts.",
        pros: ["Often cheaper per unit than XP-class Bitmain", "Longer published warranty on many batches", "Repair knowledge is widespread", "Acceptable if power is inexpensive"],
        cons: ["18.5 J/TH loses to 13.5 J/TH when electricity is dear", "Still 75 dB", "Needs the same 240 V discipline as any farm ASIC", "Margin compresses quickly above $0.08/kWh"],
        summary: "A pragmatic air miner when the invoice is kind and the power contract is not expensive."
      }
    },
    {
      id: "m70",
      name: "Whatsminer M70",
      brand: "MicroBT",
      algo: "sha256",
      coins: "BTC",
      category: "air",
      hashrate: 214,
      unit: "TH/s",
      powerW: 3140,
      priceUsd: 2399,
      noiseDb: 75,
      cooling: "air",
      voltage: "220–277 V AC",
      efficiency: "14.7 J/TH",
      review: {
        power: "About 3,140 W, a little kinder than the M60S despite more hashrate. Same 220–240 V, C19/C20, and dedicated-breaker rules. The lower wattage helps a panel that is already tight, but it does not make the machine apartment-safe. Heat still has to leave the room at roughly 3 kW continuous.",
        chips: "M70-generation MicroBT boards push efficiency into the mid-14 J/TH band. Layout is still the familiar three-board tunnel. The gain versus M60S is mostly silicon and binning, not a new form factor. Keep intake filters clean: a 14.7 J/TH machine that overheats will give the efficiency back as throttling.",
        deploy: "A strong middle path between cheap older air units and expensive XP flagships. Suitable for hosting and for serious outbuildings with engineered exhaust.",
        pros: ["Better J/TH than M60S", "Lower wall draw than many 200 TH/s peers", "Modern firmware support", "Good hosted-fleet candidate"],
        cons: ["Still industrial noise", "Parts pipeline is thinner than Antminer in some regions", "Needs honest 240 V power", "Price moves with BTC"],
        summary: "Choose the M70 when you want MicroBT service habits and better efficiency than the M60S."
      }
    },
    {
      id: "a1566",
      name: "Avalon A1566",
      brand: "Canaan",
      algo: "sha256",
      coins: "BTC",
      category: "air",
      hashrate: 185,
      unit: "TH/s",
      powerW: 3420,
      priceUsd: 1945,
      noiseDb: 75,
      cooling: "air",
      voltage: "220–240 V AC",
      efficiency: "18.5 J/TH",
      review: {
        power: "About 3,420 W on 220–240 V. Same industrial cord and breaker conversation as every other full-size air miner. Canaan PSUs are common in repair shops, but confirm the exact inlet before you buy a pallet of used cords. Undersized plugs discolor first, then fail.",
        chips: "Avalon A15-family boards use Canaan ASICs and the Avalon controller stack. Hashrate near 185 TH/s and efficiency near 18.5 J/TH put this machine in the value tier, not the flagship tier. The chassis is a standard loud air tunnel. Documentation is decent; community firmware is thinner than Antminer’s, so pick a host or repair shop that already knows Avalon.",
        deploy: "Budget air fleet, especially where Canaan support is local. Fine in a container. Poor in a bedroom. Used units need a full hashboard scan because older Avalon boards can hide weak domains that only appear when hot.",
        pros: ["Often the lowest entry price among current air ASICs", "185 TH/s is still meaningful pool hashrate", "Simple spare PSU swaps", "Good teaching machine for farm ops"],
        cons: ["Efficiency lags XP-class miners", "Resale can be softer in Bitmain-heavy markets", "Noise and heat match the category", "Needs a shop that stocks Avalon parts"],
        summary: "A cost-first air miner. Run the electricity table before you celebrate the low sticker."
      }
    },
    {
      id: "s19xp",
      name: "Antminer S19 XP (used market)",
      brand: "Bitmain",
      algo: "sha256",
      coins: "BTC",
      category: "air",
      hashrate: 141,
      unit: "TH/s",
      powerW: 3010,
      priceUsd: 423,
      noiseDb: 75,
      cooling: "air",
      voltage: "200–240 V AC",
      efficiency: "21.3 J/TH",
      review: {
        power: "About 3,010 W. Older does not mean gentle: this is still a 3 kW appliance on 200–240 V with a C19/C20 cord. Used PSUs are a common failure point. Budget a spare supply and inspect the inlet for heat tint. A 16 A circuit is too tight once voltage sags.",
        chips: "S19 XP boards use the previous high-efficiency Bitmain generation, around 141 TH/s and roughly 21 J/TH. That was excellent in 2022–2023 and is merely acceptable now. Three hashboards, dual fans, and a huge installed base mean parts are everywhere. The risk is not the design; it is the life the specific unit already lived.",
        deploy: "Only interesting when the purchase price is low and power is cheap, or when you are learning repair. At $0.10/kWh many used XP units lose money on today’s difficulty. Hosting contracts written for new iron may refuse old efficiency.",
        pros: ["Low capital outlay", "Parts and tutorials are abundant", "Good machine to practice firmware and board swaps", "Can still clear a profit on very cheap power"],
        cons: ["21 J/TH is heavy in 2026", "Used units may hide missing chips or repaired boards", "Payback can vanish after one difficulty jump", "Some hosts charge a premium or refuse old fleets"],
        summary: "A used-market tool, not a default buy. Inspect like a detective and model $0.08–$0.12 power."
      }
    },
    {
      id: "l9",
      name: "Antminer L9 16 GH/s",
      brand: "Bitmain",
      algo: "scrypt",
      coins: "LTC+DOGE",
      category: "scrypt",
      hashrate: 16,
      unit: "GH/s",
      powerW: 3360,
      priceUsd: 2650,
      noiseDb: 75,
      cooling: "air",
      voltage: "220–277 V AC",
      efficiency: "210 J/GH",
      review: {
        power: "About 3,360 W, same farm electrical class as a Bitcoin air miner. Do not let the different algorithm fool you into using a weaker circuit. Scrypt ASICs dump similar heat. Dedicated 220–240 V, C19/C20, and exhaust sized for 3.4 kW.",
        chips: "L9 is a Scrypt machine. It merge-mines Litecoin and Dogecoin: one hash stream earns both coins because Dogecoin accepts the same proof of work. Hashrate is quoted in GH/s, not TH/s. Never compare 16 GH/s Scrypt with 200 TH/s SHA-256; the units describe different puzzles. Three boards and dual fans again, tuned for Scrypt silicon.",
        deploy: "For operators who want LTC and DOGE exposure rather than pure BTC. Hosting is available but less universal than SHA-256. Home use has the same noise problem as any 75 dB ASIC.",
        pros: ["Earns two coins from one power bill", "L9 is the current mainstream Scrypt workhorse", "Useful diversification away from a pure BTC fleet", "Pool support is mature"],
        cons: ["LTC and DOGE prices can fall together", "Still loud and power-hungry", "Resale follows Scrypt cycles, which are sharp", "Profit depends on two markets, not one"],
        summary: "The standard modern Scrypt box. Model both LTC and DOGE, and do not ignore the wattage."
      }
    },
    {
      id: "ks5",
      name: "IceRiver KS5",
      brand: "IceRiver",
      algo: "kheavyhash",
      coins: "KAS",
      category: "kas",
      hashrate: 20,
      unit: "TH/s",
      powerW: 3200,
      priceUsd: 1100,
      noiseDb: 75,
      cooling: "air",
      voltage: "200–240 V AC",
      efficiency: "160 J/TH",
      review: {
        power: "About 3,200 W on 200–240 V. Four fans on many KS5 revisions make the chassis a little different from a two-fan Antminer, but the breaker math is the same family. Confirm the exact inlet and whether the cord is included. Kaspa machines are often sold without the cable you expect.",
        chips: "KS5 hashes kHeavyHash for Kaspa, quoted around 20 TH/s. Kaspa’s network is measured in hundreds of PH/s in late 2026, and the block reward steps down every month. That emission schedule is as important as the sticker price. The machine is a full-size air ASIC, not a hobby board.",
        deploy: "Kaspa-focused farms and people who already understand monthly reward cuts. Home deployment still needs a silencer or a shed. Check that your host actually accepts kHeavyHash iron; many BTC hosts do not.",
        pros: ["Lower purchase price than flagship BTC ASICs", "Kaspa’s fast blocks make pool variance feel different", "Hardware is widely listed", "Useful if you already follow KAS markets"],
        cons: ["Monthly reward cuts reduce coins per day", "KAS price is more volatile than BTC", "Hosting options are narrower", "3.2 kW is still a real heat load"],
        summary: "A Kaspa specialist. Read the emission calendar before you read the hashrate."
      }
    },
    {
      id: "al3",
      name: "IceRiver AL3",
      brand: "IceRiver",
      algo: "blake3",
      coins: "ALPH",
      category: "alph",
      hashrate: 15,
      unit: "TH/s",
      powerW: 3500,
      priceUsd: 1510,
      noiseDb: 75,
      cooling: "air",
      voltage: "200–250 V AC",
      efficiency: "233 J/TH",
      review: {
        power: "About 3,500 W on 200–250 V. The chassis is long on some revisions, so rack depth matters. Cord often not included. Same 20 A-class dedicated circuit advice as other 3.5 kW air miners. Alephium’s smaller market does not make the electricity smaller.",
        chips: "AL3 is a Blake3 Alephium miner rated near 15 TH/s. Blake3 hashrate cannot be compared with SHA-256 terahashes. Revenue depends on ALPH price, daily emission, and network hashrate. Because the coin is smaller, liquidity and pool choice deserve more homework than a BTC purchase.",
        deploy: "Specialist farms and hobbyists who already hold or follow ALPH. Not a first miner. Shipping, firmware, and resale are thinner than the Bitcoin market.",
        pros: ["Direct ALPH exposure through work, not only spot buys", "Published 15 TH/s class hardware", "Air-cooled and farm-shaped", "Can be interesting if you already understand the coin"],
        cons: ["Smaller market and thinner resale", "3.5 kW for a volatile coin", "Fewer hosts and repair shops", "Price quotes vary widely between sellers"],
        summary: "A specialist Blake3 miner. Treat liquidity and power cost as first-class risks."
      }
    }
  ];

  const PLANS = [
    {
      id: "desk",
      budget: "$150–$1,200",
      title: "Geek desktop bench",
      lead: "One or more open-source SHA-256 boards, a clean USB or 12 V supply, and a notebook for pool settings. The goal is literacy, not a second salary.",
      power: "No panel upgrade. Use a surge protector, keep bricks ventilated, and avoid cheap multi-plug towers. Measure wall watts with a simple meter so you learn the difference between chip power and wall power.",
      network: "Prefer Ethernet if the board supports it. If you stay on Wi-Fi, put the miner on a 2.4 GHz SSID with a stable password and reserve a DHCP address. Write down the pool URL, worker name, and payout address before the first share.",
      cooling: "A desk fan is optional. Dust the heatsink monthly. Do not enclose the board in a drawer. Noise is usually a soft whir, so the real limit is cable clutter, not decibels.",
      costs: "Hardware $79–$400 per board, power often under $3 per month per board at $0.10/kWh, pool fee 0–2%. Expected coin income is cents to a few dollars, depending on the board and BTC price. The honest ROI line is educational, not financial."
    },
    {
      id: "home",
      budget: "$3,500–$7,000",
      title: "Home quiet-room or silencer build",
      lead: "One modern air ASIC in a detached garage, basement, or engineered silencer box. This is the first plan that can produce meaningful coins and meaningful complaints.",
      power: "Hire an electrician. Land a dedicated 220–240 V circuit, typically 20–30 A, with a proper breaker, earth, and C19/C20 receptacle. Label the circuit. Do not share it with laundry. Confirm the miner PSU will not start on 120 V.",
      network: "Run Cat6 to the miner. Use a small wired router or a reserved LAN port. Disable Wi-Fi on the miner if Ethernet is up. Keep the admin password off the default sticker value and off the public internet.",
      cooling: "Move 3–3.7 kW of heat outdoors. Intake from a cool side, exhaust through a duct or a window kit, and never recycle hot air into the intake. A silencer box uses lined ducts, baffles, and slower larger fans to cut the scream; it does not cancel the heat. Budget filters and a temperature alarm.",
      costs: "Miner $1,600–$4,200, electrical $400–$1,500, silencer and ducting $200–$800, monthly power often $180–$280 at $0.07–$0.10/kWh for one 3.5 kW unit. If the live calculator shows a thin or negative net, stop. Quiet hardware that loses money is still a loss."
    },
    {
      id: "container",
      budget: "$50,000–$150,000",
      title: "Commercial air container",
      lead: "A 20- or 40-foot container, or a small hall, with a row of modern air ASICs, hot-aisle discipline, and a hosting-grade network.",
      power: "This is a service upgrade, not a plug. Expect three-phase distribution, PDUs, metered circuits, and a utility conversation. Size transformers and breakers for continuous load, not nameplate hope. Include surge protection and a written lock-out procedure.",
      network: "Dual WAN if the site is remote, a managed switch, VLANs for miners versus cameras, and out-of-band access. Pool stratum endpoints should be reachable without heroic DNS. Log worker uptime; a dark container is an expensive heater.",
      cooling: "Containers live or die by airflow. Cold aisle in, hot aisle out, blanking panels, and exhaust fans sized for the full kilowatt load. In hot climates, intake evaporative cooling or shade is cheaper than watching hashboards throttle every afternoon.",
      costs: "Example: 20 × S21 XP at about $4,200 is $84,000 hardware, plus container, PDU, fans, freight, and deposit. Power at 20 × 3.645 kW is about 72.9 kW continuous, or roughly 52,500 kWh per month. At $0.06/kWh that is about $3,150 monthly electricity before repairs and staff. Model this with the live calculator before signing a lease."
    },
    {
      id: "hydro",
      budget: "$500,000+",
      title: "Institutional hydro or immersion hall",
      lead: "Hydro racks or immersion tanks, dry coolers or towers, three-phase power, and an operations team. This is infrastructure with a mining payload.",
      power: "Utility interconnect, protection relays, metering, and often a dedicated transformer. Hydro SKUs can exceed 5.5 kW each. Design for N+1 pumps and a documented water-quality range. Insurance and fire review are part of the budget, not an afterthought.",
      network: "Redundant fiber, monitored PDUs, DCIM-style dashboards, and spare control boards on site. Institutional sites treat a 15-minute outage as an incident, not a shrug.",
      cooling: "Closed-loop hydro or single/two-phase immersion moves heat into a plant loop. Chassis noise falls, but pumps, dry coolers, and water treatment become the new maintenance list. Heat reuse for buildings or greenhouses is possible where regulation and distance allow.",
      costs: "Hardware can dominate, but cooling plant, electrical rooms, and commissioning often surprise first-time builders. A 100-unit hydro hall is a seven-figure project once freight, fluid, and spare boards are counted. Run sensitivity tables at $0.04, $0.06, and $0.08/kWh, then add downtime. Institutions survive on process, not on a screenshot of today’s BTC price."
    }
  ];

  const COUNTRIES = [
    { name: "United States · Texas", power: "Industrial often about $0.04–$0.07/kWh; demand response can pay flexible sites", climate: "Hot summers; plan intake cooling and dust", policy: "Generally open to industrial mining; local noise and grid rules still apply", infra: "Mature transmission in many counties, strong hosting market" },
    { name: "Ethiopia", power: "Hydro-linked industrial tariffs have been cited near $0.03–$0.05/kWh", climate: "Mild to warm highlands; site altitude and grid stability vary", policy: "Policy has shifted; verify current licensing before shipping iron", infra: "Power can be attractive; logistics, FX, and uptime need local partners" },
    { name: "United Arab Emirates", power: "Industrial bands often about $0.06–$0.10/kWh depending on emirate and contract", climate: "Extreme heat; cooling opex is the hidden miner", policy: "Business-friendly free zones exist; follow local licensing and customs", infra: "Strong ports and data-center skills; energy is reliable but not the world’s cheapest" },
    { name: "Russia", power: "Some regions offer low industrial power; contracts and payment rails vary", climate: "Cold winters help air cooling; remote sites add logistics cost", policy: "Rules and banking access change; sanctions and compliance screening are mandatory", infra: "Large energy system; professional operators exist, newcomers face legal homework" },
    { name: "Kazakhstan", power: "Historically cheap coal and industrial power; tariffs and availability have tightened", climate: "Cold winters, dusty sites, long repair distances", policy: "Licensing and grid rules became stricter after earlier boom years", infra: "Experienced mining regions exist; due diligence on the actual feeder is essential" },
    { name: "Paraguay", power: "Itaipu-linked hydro can be inexpensive versus global averages", climate: "Warm and humid; corrosion and cooling both matter", policy: "Mining has been politically visible; confirm current taxes and permits", infra: "Hydro story is real; last-mile substations and contracts decide the project" },
    { name: "Iceland", power: "Renewable power is reliable; spare cheap capacity is limited and competed for", climate: "Cold air is a gift for exhaust; shipping and wages are not cheap", policy: "Energy-intensive industry is regulated; new mining load is not automatic", infra: "Excellent grid quality; expansion depends on allocation, not only on the weather" },
    { name: "Malaysia", power: "Industrial power often about $0.06–$0.11/kWh depending on state and scheme", climate: "Hot and humid year-round; filters and corrosion control are weekly work", policy: "Enforcement against illegal tapping has been public; stay fully licensed", infra: "Good ports and technicians in industrial zones; humidity is the engineering tax" }
  ];

  const COOLING = [
    {
      title: "Traditional air cooling",
      body: "Stock ASICs pull room air across hashboards with two or four high-speed fans. It is simple, cheap, and loud. Success depends on cold intake, unrestricted exhaust, and filters. Recirculating hot air is the most common home-farm failure: chips throttle, fans scream harder, and efficiency collapses.",
      diagram: "[cold aisle] -> |ASIC fans| -> [hot exhaust]\nkeep intake < 30 C    never loop exhaust back"
    },
    {
      title: "Closed-loop hydro",
      body: "Cold plates sit on hashboards. Coolant carries heat to a dry cooler or facility loop. Chassis fans shrink or disappear, so the miner itself is quieter. The plant still needs pumps, leak sensors, and water chemistry. Hydro is a building system that happens to include hashboards.",
      diagram: "ASIC cold plate -> pump -> dry cooler -> return\nleak tray + flow alarm are mandatory"
    },
    {
      title: "Single-phase immersion",
      body: "Miners sit in dielectric oil. Heat leaves the boards into the fluid, then into a heat exchanger. Fans on the miner are removed or slowed. You gain density and dust immunity, and you accept fluid cost, tank maintenance, and a stricter fire and handling plan.",
      diagram: "hashboards in oil bath -> heat exchanger -> facility loop\nno stock screaming fans on the chassis"
    },
    {
      title: "Two-phase immersion",
      body: "A specialty fluid boils on the hot chips and condenses on a coil. Heat transfer is excellent and the plant is more complex and expensive. This is institutional engineering, not a weekend conversion. Fluid handling and containment dominate the design review.",
      diagram: "chip heat -> fluid boils -> condenser coil -> liquid returns\nsealed tank + trained operators"
    },
    {
      title: "Home silencer box",
      body: "A silencer box does not make an ASIC quiet by magic. Lined ducts, 90-degree baffles, and slower larger fans trade pressure drop for fewer decibels. The box must still pass the full heat load. If the intake filter clogs, the miner cooks in a very expensive wooden oven. Add a thermometer you can see from the doorway.",
      diagram: "room air -> lined intake maze -> ASIC -> lined exhaust maze -> outdoors\nmeasure dB and chip temp, not just the wood finish"
    }
  ];

  const STEPS = [
    { n: "01", title: "Measure the electrical load", body: "Add miner watts, fan watts, and a 20% spare. Convert watts to amps at your real voltage. A 3,645 W miner on 230 V is about 15.8 A continuous. If the panel, cable, or breaker cannot carry that all day, the project stops here. Photograph the panel and talk to an electrician before you pay a miner invoice." },
    { n: "02", title: "Choose and compare machines", body: "Compare joules per terahash, wall watts, noise, voltage, and street price. Put the live coin price and your real $/kWh into the calculator. A cheaper inefficient miner can lose to a dearer efficient one within months. Match the algorithm to the coin you actually want to mine." },
    { n: "03", title: "Inspect and avoid scams", body: "Buy from sellers who show serial numbers, a live hash test, and a return path. Refuse deals that need gift cards, private chat only, or a price far below the street. For used iron, demand kernel logs, fan photos, and a video of the web UI hashing at the advertised rate." },
    { n: "04", title: "Create pool and wallet details", body: "Open an account at a pool you have researched, or prepare a solo endpoint if you accept lottery odds. Create a wallet whose seed phrase stays offline. Copy the payout address twice. A wrong character sends coins to nowhere. Never paste a seed into a miner, a pool chat, or a support form." },
    { n: "05", title: "Find the miner IP and set Stratum", body: "Connect Ethernet, find the miner on the router client list, and open the local web UI. Change the default password. Enter the pool Stratum URL, worker name, and worker password exactly as the pool documents. Save, reboot, and wait for accepted shares. One accepted share is worth more than a pretty dashboard with zero shares." },
    { n: "06", title: "Tune temperature and fans", body: "Watch chip and board temperatures for a full heat cycle, not five minutes. Keep intake air cool and filters clean. Aggressive undervolts can save watts and also create hardware errors. Change one setting at a time and write it down. If ERROR_TEMP_TOO_HIGH appears, fix airflow before you raise fan limits." },
    { n: "07", title: "Monitor daily and withdraw", body: "Check hashrate, rejected shares, and pool balance every day at first. Set a withdraw threshold that is worth the network fee. Keep a simple sheet: date, coins, price, power kWh, and notes. A miner that silently drops a hashboard can burn electricity for a week before anyone notices." },
    { n: "08", title: "Keep tax and compliance records", body: "Mining rewards may be income when received, and a later sale may be a separate gain or loss. Rules differ by country. Keep invoices, electricity bills, pool exports, and wallet addresses. If the site is commercial, check zoning, noise, fire, and business registration. Good records are cheaper than a rushed reconstruction later." }
  ];

  const GLOSSARY = [
    {
      term: "Hashrate",
      body: "Hashrate is how many hash guesses a miner, or the whole network, makes each second. It measures work rate. It does not, by itself, say how many coins that work will earn.",
      detail: [
        "Bitcoin mining repeats SHA-256 guesses until one result meets the current target. A home ASIC is usually quoted in TH/s, trillions of hashes per second. The network total on this page is shown in EH/s, quintillions of hashes per second. Those two numbers belong on the same scale only after you convert units: 1 EH/s is 1,000,000 TH/s.",
        "Network hashrate is an estimate. Nobody can meter every machine. Explorers infer it from difficulty and from how fast blocks have actually arrived. A quiet hour with lucky fast blocks can make the estimate jump; a slow hour can make it dip. The dashboard here uses the public estimate, and falls back to a dated snapshot if the live feed is unavailable.",
        "Compare hashrate only inside one algorithm. A SHA-256 Bitcoin miner cannot be ranked against a Scrypt Litecoin miner, a kHeavyHash Kaspa miner, or a Blake3 Alephium miner by the raw hash number. Nameplate hashrate is also not the same as a day’s pool result. Heat, a missing chip, or a bad tune can leave the sticker number and the accepted work far apart."
      ]
    },
    {
      term: "Difficulty",
      body: "Difficulty is the network setting that keeps Bitcoin blocks near one every 10 minutes. When more hashrate joins, difficulty rises, and each terahash earns a smaller slice of the daily coins.",
      detail: [
        "A valid block must hash below a target. Difficulty is a human-scale way to describe how small that target is. Higher difficulty means a miner must make more guesses, on average, before a block appears. The protocol checks the last 2,016 blocks and retargets. At the 10-minute goal, that window is about two weeks. If those blocks arrived early, difficulty rises. If they arrived late, difficulty falls.",
        "Difficulty and hashrate move together, but they are not the same reading. Hashrate is the estimated speed of the network. Difficulty is the rule the next blocks must satisfy. After a large fleet comes online, blocks arrive faster until the next retarget. Then difficulty catches up, and the block pace returns toward 10 minutes.",
        "This is why a mining calculator cannot keep last year’s difficulty. The same machine, at the same coin price and the same power bill, earns fewer coins after difficulty climbs. The live difficulty on this page is the figure the ROI tools should use. A dated snapshot is only the fallback when the public API cannot be reached."
      ]
    },
    {
      term: "Block reward / subsidy",
      body: "The block reward is what the winning miner or pool can collect from a valid block: the newly issued subsidy, plus the fees from transactions packed into that block.",
      detail: [
        "The subsidy is new bitcoin created by the protocol. After the April 2024 halving, at block 840,000, the subsidy became 3.125 BTC. Bitcoin aims for about 144 blocks a day, so the subsidy alone is about 450 new BTC per day. That 450 figure does not include fees. Fees move with how busy the mempool is, so the total reward on a given day is not a fixed number.",
        "The subsidy is written into the block’s coinbase transaction. It is not paid by a company, and it is not split across every miner who was hashing that day. The miner or pool whose block the network accepts receives it, subject to the usual confirmation wait. A pool then divides that income among participants according to its own payout rules.",
        "For a planning sheet, separate the two parts. Subsidy is set by the halving schedule and changes only at a halving. Fee income is variable and can be a thin extra or a more visible share when many transactions are waiting. This page’s live subsidy line uses the current block height and the recent average reward, so a fee spike is visible instead of being hidden inside a round 3.125."
      ]
    },
    {
      term: "Halving",
      body: "A halving cuts the Bitcoin subsidy in half every 210,000 blocks. The electricity bill does not halve with it. The next cut is at block 1,050,000.",
      detail: [
        "The subsidy started at 50 BTC and has already stepped through 25, 12.5, 6.25, and 3.125. Each step is locked to block height, not to a calendar date. Because some days produce more than 144 blocks and some produce fewer, the calendar day of the next halving is an estimate. This page subtracts the live tip height from 1,050,000 and converts the remaining blocks with the recent block pace.",
        "A halving changes miner income immediately in coin terms. A machine that earned a certain number of satoshis per day from subsidy earns about half that subsidy after the cut, until difficulty, price, and fees move. Power draw stays the same. Operators with inefficient machines or expensive electricity usually feel the cut first, because their margin was already thin.",
        "Halving is not a promise that price will rise by a set amount. It only changes the rate of new supply. Whether mining still pays depends on coin price, difficulty, fees, machine efficiency, uptime, and the local power price. Use the remaining-block count on the dashboard as a schedule, then re-run the calculator with live difficulty rather than with a hoped-for price."
      ]
    },
    {
      term: "Mempool and sat/vB",
      body: "The mempool is the waiting room for transactions that nodes have seen and blocks have not yet confirmed. Fees are quoted in satoshis per virtual byte, written sat/vB.",
      detail: [
        "One bitcoin is 100,000,000 satoshis. A transaction fee is not a flat coin amount chosen by the miner. The sender offers a fee, and the useful comparison is that fee divided by the transaction’s virtual size. Virtual size comes from the transaction’s weight, so a SegWit transaction can be cheaper to confirm than an older transaction of similar purpose. Miners and pools generally prefer the transactions that pay more sat/vB, because block space is limited.",
        "When many transactions are waiting, the mempool grows and the fee rate needed for prompt confirmation rises. When the queue clears, recommended rates fall. The fee bar on this page shows public recommended rates for different waiting targets. Those rates are for people sending bitcoin. They also hint at miner fee income: a congested mempool can lift the fee part of the block reward.",
        "A miner does not earn the sender’s sat/vB directly on each share. Shares only measure contributed work. Fee income arrives later, inside blocks the miner or pool actually finds, and then follows the pool’s payout method. A quiet mempool means subsidy does almost all of the paying. A busy mempool can add more, but it can also change within hours, so it should not be treated as a stable salary."
      ]
    },
    {
      term: "Pool",
      body: "A pool combines work from many miners and pays out more regularly than solo mining. You give up a fee, and you follow that pool’s payout rules, in exchange for a steadier record of earnings.",
      detail: [
        "Finding a Bitcoin block is rare for any single machine. A pool lets each miner submit shares, which are easier proofs of work than a full block. The pool watches accepted shares, and when any participant finds a real block, the pool distributes the reward under its published method. Common methods include pay-per-share styles, which smooth income and price the pool’s risk into the fee, and PPLNS-style methods, which pay from recent shares around blocks the pool actually found.",
        "Pool fees are often around 1–2%, but the live number, the payout coin, the minimum payout, and whether transaction fees are shared are all pool-specific. Read the current terms before pointing a machine at a URL. Also check the payout threshold. A small miner can earn a balance that sits unpaid until it crosses that minimum, and a later payout can itself cost a network fee.",
        "The pool-share chart on this page is an estimate from blocks found, not from a private hashrate report. Unknown blocks stay visible so a missing tag is not silently dropped. A pool can also go offline, change its Stratum address, or delay payouts. Keep a backup pool in the miner, and do not treat coins left on the pool as coins already in your own wallet."
      ]
    },
    {
      term: "Solo mining",
      body: "Solo mining means you keep the whole block reward if your own node finds a valid block, and you earn nothing from that work if it does not. There is no pool to smooth the wait.",
      detail: [
        "The chance that your hashrate finds the next block is your hashrate divided by the network hashrate. A desktop miner is a tiny fraction of the live network total on the dashboard, so the expected wait is measured in very long stretches of time, not in days. Expected wait is not a schedule. A solo miner can find a block early by luck, or can hash for longer than the average and still find nothing.",
        "While waiting, the machine still draws wall power. A solo plan therefore has a power bill even in weeks with zero income. The block reward, if it arrives, includes the subsidy and the fees in that block, and the finder must run software that can build and submit a valid block. Pointing a miner at a solo endpoint is not the same setup as pointing it at a pool.",
        "The solo panel on this page calculates those odds from the hashrate you enter and the live network hashrate. The simulated day is a coin-flip against those odds. A miss is the normal result for small hardware. Solo mining is a lottery against the whole network. It is not a quieter version of pool mining, and it should not be budgeted as if a daily payout will arrive."
      ]
    },
    {
      term: "Share",
      body: "A share is a proof that a miner did real hashing work, at a difficulty far easier than a full Bitcoin block. Pools count accepted shares to estimate each miner’s contribution.",
      detail: [
        "Network difficulty decides whether a hash is a block. Share difficulty is chosen by the pool, or by the solo setup, so a miner can submit proof often enough to measure. A fast ASIC may submit many shares a minute. A small USB miner submits fewer. The pool raises or lowers share difficulty so the stream stays usable. Share difficulty is not the Bitcoin difficulty shown on the dashboard.",
        "An accepted share means the pool received a valid proof and credited it. A rejected share means the proof failed the pool’s check. A stale share means the proof arrived too late for the job it belonged to, often because of latency, a slow link, or a miner that kept working on an old job. A few stale or rejected shares can happen. A rising reject rate usually points to network delay, a wrong configuration, overheating, or unstable hardware.",
        "Shares are not coins. They are the accounting unit behind an estimated balance. The coins appear only according to the pool’s payout rules, after the pool finds blocks or after a pay-per-share credit is booked. On a miner’s status page, compare accepted shares with hashrate and with reject rate. Hashrate without accepted shares means the machine is guessing, but the pool is not counting the work."
      ]
    },
    {
      term: "Stratum",
      body: "Stratum is the protocol a miner uses to receive work from a pool and to submit shares back. The URL, port, worker name, and password have to match the pool’s instructions exactly.",
      detail: [
        "A typical setup has a primary pool and one or two backups. The miner connects, receives a job, hashes it, and submits shares. If the primary connection fails, firmware can move to the backup. Some pools also publish a TLS Stratum port. Use the scheme, host, and port the pool lists. A web address copied from a browser bar is often the wrong string for the miner’s pool field.",
        "The worker name identifies the account and the machine, commonly in the form account.worker or wallet.worker, depending on the pool. The password field is often a simple placeholder, but some pools use it for options. A single wrong character can leave the miner hashing with no accepted shares. On the status page that looks like a dead pool, even though the fans are loud and the chips are hot.",
        "After saving Stratum settings, confirm three things: the miner shows the intended pool as alive, accepted shares are increasing, and the worker name matches the account you can open on the pool website. If shares do not appear, check Ethernet, DNS, firewall rules, and the backup pool before changing frequency or opening the chassis. A Stratum typo is a configuration fault, not a failed hashboard."
      ]
    },
    {
      term: "J/TH efficiency",
      body: "J/TH means joules per terahash. Because one watt is one joule per second, it is the same comparison as wall watts divided by terahashes per second. Lower is better.",
      detail: [
        "Efficiency answers a different question from hashrate. Hashrate says how much work the machine does. J/TH says how much energy that work costs. A 200 TH/s miner at 3,500 W and a 200 TH/s miner at 2,600 W produce similar guesses, but the second machine leaves more margin after the power bill. Heat follows the wasted energy, so a worse J/TH figure also means more cooling load for the same hashrate.",
        "On this site’s hardware list, current air machines sit in a wide band: older units above 20 J/TH, mid-generation machines around the high teens, and newer air flagships nearer 13 to 14 J/TH. Some hydro units are quoted nearer 12 J/TH. Those nameplate figures assume the maker’s stated power and hashrate. A dusty filter, a hot room, or a tired PSU can push wall efficiency worse than the sticker.",
        "Efficiency only becomes a buying decision together with the power price. A cheaper, less efficient miner can still win where electricity is unusually cheap. The same miner can lose money where electricity is expensive, even if the sticker hashrate looks large. Compare J/TH inside the same algorithm, and recalculate with wall watts and the local kWh price rather than with the brochure alone."
      ]
    },
    {
      term: "Wall power",
      body: "Wall power is the wattage measured at the plug. It includes the miner, the fans, and the losses inside the power supply. The utility bill follows this number, not the chip-only figure.",
      detail: [
        "A spec sheet sometimes quotes power at the hashboards or at an ideal output. The socket sees more than that. The PSU converts AC to the voltage the boards need, and some energy leaves as heat in that conversion. Fans add their own draw. If a calculator uses the lower brochure wattage, daily profit looks better than the meter will show. The calculators on this page are meant to use wall power for that reason.",
        "Measure under load if you can, with the miner hashing at the tune you will actually run. Idle watts, a quiet fan mode, and a full-speed tune are different numbers. Voltage matters too. Many full-size ASICs expect a 200–240 V circuit. Running them on an undersized line causes sag, heat at the plug, and unstable hashing. A browned inlet is a warning, not a cosmetic mark.",
        "Daily energy cost is wall kilowatts times 24, times uptime, times the price per kWh. A 3,200 W wall draw is 3.2 kW, or 76.8 kWh in a full day before downtime. At 0.08 USD per kWh that day costs 6.14 USD in power. Change only the power price and the same machine can move from a thin profit to a loss. That is why this desk stress-tests several electricity prices instead of one hopeful rate."
      ]
    },
    {
      term: "Uptime",
      body: "Uptime is the share of time the miner is actually hashing and getting credit for that work. Reboots, heat trips, network gaps, and pool outages all cut it. A planning figure is not a guarantee.",
      detail: [
        "A machine can be powered and still fail to earn. It may be rebooting, throttling on temperature, waiting on a dead pool connection, or hashing while shares are rejected. Useful uptime is closer to accepted-work time than to the hours the fans were spinning. Logs and the pool’s worker page are the record. A single screenshot of a high hashrate does not prove the week.",
        "This site uses 98% uptime as a planning figure in several net estimates: about 98 hours of credited work in every 100. That leaves room for ordinary restarts and short outages. It is not a promise. A hot garage, a weak circuit, or an unattended firmware loop can land far below 98%. Hosted sites may also curtail machines when power is expensive or the grid is tight, and that downtime belongs in the same percentage.",
        "Revenue and power both scale with uptime, but not always in the same way. If the miner is fully off, both expected coins and the main power draw fall. If the miner is on and failing to submit accepted shares, the power bill continues and the income does not. When you read a payback estimate, check which uptime it assumed. A sheet built on 100% uptime is an upper bound, not a forecast."
      ]
    },
    {
      term: "Hosting",
      body: "Hosting means a site racks your miner, supplies power and cooling, and charges a fee or a bundled price per kWh. The contract decides who owns the machine and who carries the failures.",
      detail: [
        "A hosting quote can look cheaper than home power and still be the wrong deal. Read whether the rate includes cooling, repairs, network, and curtailment, or only raw electricity. Ask how downtime is credited, how quickly a failed fan or board is handled, and whether the host can move or unplug the machine. Get the miner’s serial into the contract so the unit in the rack is the unit you paid for.",
        "Ownership and exit terms matter as much as the kWh price. Confirm that you can retrieve the machine, that remote hands can change the pool, and that unpaid invoices cannot quietly become a claim on the hardware. Insurance, import rules, and who pays for a dead PSU differ by site. A yard of containers can hash well and still be a poor host if you cannot audit the worker or recover the miner.",
        "Hosting also changes the noise and heat problem rather than deleting the cost. The machine still draws its wall power, and the host’s margin is inside the rate you pay. Compare a hosting offer with the home or self-built plan on the same wall watts, uptime, and pool fee. The plans on this page separate desk, home, container, and hydro setups because the power path and the failure path are different in each one."
      ]
    },
    {
      term: "KYC and payout threshold",
      body: "Some pools require identity checks before they pay. Most pools also hold earnings until the balance reaches a minimum. A high threshold, a high fee, and a paid withdrawal can trap a small miner.",
      detail: [
        "KYC means the pool asks for identity documents before withdrawals, or sometimes before the account can mine at all. Rules differ by pool and by country, and they can change. If you cannot or will not complete the check, that pool is not available to you, even if its fee looks attractive. Read the current policy on the pool’s own site before you buy hardware that depends on that payout path.",
        "A payout threshold is the minimum balance required before the pool sends coins. Below that line, the miner may be working while the wallet stays empty. The eventual payout can also deduct a network fee, and some pools pay only on a schedule. For a desktop miner, a high threshold can mean weeks of waiting. For a large hosted fleet, the same threshold is minor. Match the pool to the size of the machine.",
        "Coins sitting on a pool are a balance the pool controls until withdrawal. That is useful for mining, and it is also custody risk. Check whether the pool pays to the address you control, how failed payouts are handled, and whether a dormant balance expires. The glossary point is practical: fee, KYC, threshold, and custody together decide whether small daily earnings ever become spendable coins."
      ]
    },
    {
      term: "Firmware",
      body: "Firmware is the software on the miner’s control board. It runs the fans, watches temperatures, talks Stratum, and sets how hard the hashboards work. Stock firmware is the safe default.",
      detail: [
        "From the web interface, firmware is where pool settings, worker names, frequency, and fan mode live. It also writes the kernel log: chips found, boards missing, temperature trips, and share results. A healthy machine is one whose firmware view, fan behavior, and pool shares agree. If the interface is unreachable, confirm power and network before assuming the hashboards are dead.",
        "Third-party firmware can change efficiency, noise, and tuning range. It can also add a developer fee, narrow the safety margin, or void a seller’s warranty. A used miner that arrives locked to an unknown build is harder to trust, because you may not control the pool or the admin password. Prefer a unit you can reset, update from the maker’s published image, and point at your own pool.",
        "Do not treat a hashrate gain as free. A more aggressive tune raises wall power and heat, and it can shorten board life if cooling is already weak. Change one setting at a time, watch chip temperature and reject rate, and keep the previous working profile. Firmware is part of the machine’s safety system. It is not only a speed switch."
      ]
    },
    {
      term: "ROI and payback",
      body: "Simple payback is the machine price divided by daily net profit. If daily net is zero or negative, that payback never arrives. A return figure that ignores electricity is not a mining result.",
      detail: [
        "Daily net starts from expected coin revenue at the current price, difficulty, and your hashrate. Subtract the pool fee, then subtract power: wall kilowatts times 24 times uptime times the kWh price. The calculators on this page follow that order and use live inputs when the APIs answer. Hardware price should include the PSU, shipping, tax, and any hosting deposit you cannot recover. Leaving those out shortens payback on paper only.",
        "Payback days are not the same as profit. After the purchase price is recovered, the machine may already be less competitive, because newer J/TH hardware has arrived and difficulty may have risen. Boards can fail. A fair comparison also sets mining beside simply buying the coin: the spot buyer pays no daily power bill, while the miner pays power every day and hopes the accumulated coins plus any leftover hardware value justify that bill.",
        "Read payback together with the power-price stress test. A machine that pays back quickly at 0.04 USD/kWh can fail at 0.10 USD/kWh. Also rerun the sheet after a difficulty rise and after a price drop. If the result only works in one optimistic combination, it is a scenario, not a plan. ROI language that quotes hashrate and coin price, and skips the meter, is marketing."
      ]
    }
  ];

  const CHECKS = [
    { tag: "good", title: "Serial and invoice match", body: "The chassis serial, PSU serial, and seller invoice should agree. A missing serial plate is a reason to pause, not a cute mystery." },
    { tag: "bad", title: "Price far below the street", body: "A flagship miner at half the market price is usually locked firmware, stolen goods, a dead board, or a payment scam. Walk away." },
    { tag: "good", title: "Live hash video", body: "Ask for a video of the web UI showing the advertised hashrate for at least 15 minutes, with chip temperatures visible." },
    { tag: "bad", title: "One hashboard missing or repaired with unknown chips", body: "Three boards should report full chip counts. A board with missing ASICs will never hit the sticker hashrate." },
    { tag: "good", title: "Clean kernel log", body: "A healthy log shows boards found, chips detected, and accepted shares. Ask for the log file, not a cropped screenshot." },
    { tag: "bad", title: "ERROR_TEMP_TOO_HIGH in recent logs", body: "Chronic over-temperature means cooked paste, failed fans, or a miner that lived in a hot box. Budget a tear-down or refuse the unit." },
    { tag: "good", title: "Fans spin evenly and quietly for their class", body: "Air ASICs are loud, but grinding, clicking, or a dead fan is a reject. Replacement fans are cheap; ignored fan faults are not." },
    { tag: "bad", title: "PSU inlet browned or melted", body: "Heat tint on the C19 inlet means the cord or receptacle ran too hot. That is an electrical hazard, not a cosmetic issue." },
    { tag: "good", title: "Boards free of corrosion and burned smell", body: "White residue, rust, or a burnt odor points to humidity, a leak, or a short. Immersion leftovers need a specialist, not a hopeful rinse." },
    { tag: "bad", title: "Seller refuses pool change or password reset", body: "If you cannot take ownership of the admin account and point the miner at your pool, you do not control the machine." }
  ];

  const LOGS = [
    { code: "ERROR_TEMP_TOO_HIGH", meaning: "A chip, board, or inlet sensor crossed the safety limit.", action: "Power down, clean filters, confirm both fans, check ambient intake, then restart. Do not raise the limit to hide the fault." },
    { code: "CHAIN_0_MISSING_CHIPS", meaning: "Hashboard 0 did not detect the expected ASIC count.", action: "Reseat the board and ribbon cables after power-off. If chips stay missing, the board needs repair or replacement." },
    { code: "CHAIN_1_PIC_FAIL", meaning: "The board controller on chain 1 failed to answer.", action: "Check the control cable and board power. A repeated PIC fail is usually hardware, not a pool setting." },
    { code: "FAN_SPEED_ERROR", meaning: "A fan is missing, jammed, or reporting impossible RPM.", action: "Stop the miner. A full-size ASIC without both fans will overheat quickly. Replace the fan before hashing again." },
    { code: "POWER_VOLTAGE_ERROR", meaning: "Input voltage is outside the PSU window.", action: "Measure the receptacle under load. Fix the circuit. Do not keep rebooting a miner on a sagging line." },
    { code: "POOL_CONN_FAIL", meaning: "The miner cannot reach the Stratum server.", action: "Check Ethernet, DNS, firewall, URL, and port. Try the pool’s backup endpoint." },
    { code: "EEPROM_READ_FAIL", meaning: "Board identity or calibration data could not be read.", action: "Reseat the board. If it persists, the board EEPROM or cable is damaged." },
    { code: "HASHRATE_LOW", meaning: "Reported hashrate stays well below the tune.", action: "Look for missing chips, high temperature, or a bad power profile. Compare each chain, not only the total." }
  ];

  const BACKTEST = {
    bull: {
      title: "Bull-market sketch",
      mine: "A miner who spent $5,000 on efficient iron and held the coins kept a growing BTC stack while difficulty also rose. In a strong bull tape, the held coins can outrun the original hardware bill, but only if the machines stayed online and power stayed affordable. The hardware itself usually loses resale value as newer joules-per-terahash arrive.",
      spot: "A person who spent the same $5,000 on spot BTC owned coins immediately, with no fans, no hosting deposit, and no board failures. In a bull market that simplicity often wins on convenience. The trade-off is that the buyer never accumulated extra coins from work, and a sharp drawdown hits the whole stack at once."
    },
    bear: {
      title: "Bear-market sketch",
      mine: "In a long bear market, coin prices fall and inefficient miners shut off. A $5,000 mining plan can become a power bill with a shrinking coin reward. Operators with cheap electricity and efficient machines survive longer; operators with $0.12/kWh and old iron often capitulate and sell hardware into a weak used market.",
      spot: "A $5,000 spot buy also falls with the market, but it does not keep paying electricity. The holder can wait without a daily operating cost. That is the quiet advantage of spot in a bear tape: the loss is mark-to-market, not mark-to-market plus a power invoice. Mining only wins the bear comparison if the operator’s all-in cost per coin stays below the market price and the coins are held through the recovery."
    }
  };

  const HERO_ADS = [
    { src: "images/hero-farm.jpg", alt: "A real Bitcoin mining hall with racks of machines and green status lights", caption: "Real Bitcoin mining hall with racks and green status lights. Marko Ahtisaari, CC BY 2.0." },
    { src: "images/genesis-scrypt.jpg", alt: "Rows of Zeus Scrypt miners on blue shelves in an Iceland mining farm", caption: "Real Genesis Mining farm in Iceland, mainly Zeus Scrypt miners. Marco Krohn, CC BY-SA 4.0." },
    { src: "images/aerial-hut8-2.jpg", alt: "Top-down aerial view of rows of blue-roofed mining modules", caption: "Real top-down aerial view of Hut 8 mining modules in Medicine Hat. Curtis Huisman, CC BY 4.0." },
    { src: "images/hut8-box1.jpg", alt: "An open Bitfury BlockBox mining module with racks visible inside", caption: "Real Bitfury BlockBox AC at Hut 8 Medicine Hat, racks visible inside. Curtis Huisman, CC BY 4.0." },
    { src: "images/container-hut8.jpg", alt: "Real container mining modules with open sides and racks visible", caption: "Real Hut 8 container modules, with miner racks visible through the open side. Curtis Huisman, CC BY 4.0." },
    { src: "images/ad-hut8-box2.jpg", alt: "A gravel aisle between Bitfury BlockBox mining units", caption: "Real Bitfury BlockBox AC units at the Hut 8 Medicine Hat site. Curtis Huisman, CC BY 4.0." },
    { src: "images/pdu-rack.jpg", alt: "A datacenter rack with power distribution units and red and blue network cables", caption: "Real datacenter rack with A/B power distribution and cabling. Schleifenbauer, CC BY-SA 4.0. Power reference, not a mining hall." },
    { src: "images/racks-mirabel.jpg", alt: "Rows of ASIC miners in a real mining facility aisle", caption: "Real rack aisle at the Argo Blockchain Mirabel facility, 2018. MikeBogosian, CC BY-SA 4.0." },
    { src: "images/antminer-s9.jpg", alt: "A real Antminer S9 running beside its power supply", caption: "Real home Antminer S9 with Bitmain power supply, duct, and wall circuit. Steve Rainwater, CC BY-SA 2.0." },
    { src: "images/bitmain-miner.jpg", alt: "A real Antminer S9 and Bitmain power supply on a glass table", caption: "Real Antminer S9 and APW power supply laid out on a table. Uijtdewilligen, CC BY-SA 4.0." },
    { src: "images/hashboard.jpg", alt: "A real Antminer hashboard with heatsinks and ASIC packages", caption: "Real Antminer S9 hashboard, model label visible. John McMaster, CC BY 4.0." },
    { src: "images/usb-miners.jpg", alt: "Small USB Bitcoin miners plugged into a powered hub", caption: "Real USB Bitcoin miners on a powered hub, with a small desk fan. Someone Not Awful, CC BY-SA 4.0." },
    { src: "images/pi-miner.jpg", alt: "A Bitmain USB miner plugged into a Raspberry Pi", caption: "Real Bitmain USB miner connected to a Raspberry Pi. Gareth Halfacree, CC BY-SA 2.0." },
    { src: "images/avalon-821.jpg", alt: "A silver AvalonMiner 821 on a white background", caption: "Real Canaan AvalonMiner 821. Lily Han, CC BY-SA 4.0." },
    { src: "images/avalon-a10.jpg", alt: "Real Canaan Avalon air miners shown from intake and fan sides", caption: "Real Canaan AvalonMiner A10 machines, intake side and fan side. Canaan, CC BY-SA 4.0." },
    { src: "images/avalon-721.jpg", alt: "A real AvalonMiner 721 with the chassis label visible", caption: "Real AvalonMiner 721, chassis label visible. Youwei-han, CC BY-SA 4.0." },
    { src: "images/immersion-cell.jpg", alt: "Hashboards sitting in a real immersion cooling tank", caption: "Real BiXBiT immersion cell with hashboards inside the tank. Stealth2021, CC BY-SA 4.0." },
    { src: "images/immersion-rack.jpg", alt: "A pink immersion mining rack with modules installed", caption: "Real BiXBiT mobile immersion rack with modules installed. Stealth2021, CC BY-SA 4.0." },
    { src: "images/aerial-hut8.jpg", alt: "Aerial view of a real container mining site", caption: "Real aerial view of the Hut 8 Medicine Hat mining site. Curtis Huisman, CC BY 4.0." },
    { src: "images/ad-usb-rig.jpg", alt: "A USB mining rig with a D-Link hub, USB miners, and a desk fan", caption: "Real USB mining rig: D-Link hub, Block Erupters, an Antminer U2, and a desk fan. Targaryen, CC BY-SA 4.0." }
  ];

  const PHOTOS = {
    hero: {
      src: "images/hero-farm.jpg",
      alt: "A real Bitcoin mining hall with racks of machines and green status lights",
      caption: "Real photograph of a Bitcoin mining farm. Marko Ahtisaari, CC BY 2.0, via Wikimedia Commons."
    },
    dashboard: {
      src: "images/racks-mirabel.jpg",
      alt: "Rows of ASIC miners in a real mining facility aisle",
      caption: "Argo Blockchain Mirabel mining facility, 2018. MikeBogosian, CC BY-SA 4.0."
    },
    sim: {
      src: "images/antminer-s9.jpg",
      alt: "A real Antminer S9 running beside its power supply",
      caption: "A working Antminer S9 on a home shelf, with its Bitmain power supply and exhaust duct. Steve Rainwater, CC BY-SA 2.0. This is real hardware, not a 2026 calculator SKU."
    },
    solo: {
      src: "images/usb-miners.jpg",
      alt: "Small USB Bitcoin miners plugged into a powered hub",
      caption: "Real USB Bitcoin miners on a desk hub. Someone Not Awful, CC BY-SA 4.0. Desktop solo mining looks like this scale of hardware."
    },
    calculator: {
      src: "images/bitmain-miner.jpg",
      alt: "A real Antminer S9 with its Bitmain power supply and cables",
      caption: "Real Antminer S9 and Bitmain APW power supply. Uijtdewilligen, CC BY-SA 4.0. Calculator results depend on wall watts and power price."
    },
    academy: {
      src: "images/hashboard.jpg",
      alt: "A real Antminer hashboard with heatsinks and exposed ASIC packages",
      caption: "Real Antminer hashboard, model label S9. John McMaster, CC BY 4.0. Used-miner inspection starts with boards like this."
    },
    miners: {
      "bitaxe-ultra": { src: "images/usb-miners.jpg", caption: "Real USB Bitcoin miners on a powered hub, including an Antminer U3 stick. Someone Not Awful, CC BY-SA 4.0. Desktop-scale hardware, not a Bitaxe board." },
      "bitaxe-gamma": { src: "images/pi-miner.jpg", caption: "Real Bitmain USB miner plugged into a Raspberry Pi. Gareth Halfacree, CC BY-SA 2.0. Desktop scale, not a Gamma board." },
      "s21": { src: "images/bitmain-miner.jpg", caption: "Real Antminer S9 and APW power supply on a table. Uijtdewilligen, CC BY-SA 4.0. Air-cooled Bitmain ASIC reference, not an S21." },
      "s21xp": { src: "images/antminer-s9.jpg", caption: "Real Antminer S9 with power supply, wall socket, and exhaust duct. Steve Rainwater, CC BY-SA 2.0. Home air-ASIC install, not an S21 XP." },
      "s21xp-hydro": { src: "images/immersion-cell.jpg", caption: "Real BiXBiT immersion cell with hashboards inside the tank. Stealth2021, CC BY-SA 4.0. Liquid-cooling reference, not a Bitmain hydro SKU." },
      "m60s": { src: "images/racks-mirabel.jpg", caption: "Real mining rack aisle packed with machines, fans, and yellow power cables. MikeBogosian, CC BY-SA 4.0. Farm deployment reference, not an M60S close-up." },
      "m70": { src: "images/hut8-box1.jpg", caption: "Real Bitfury BlockBox AC at Hut 8 Medicine Hat, with miner racks visible inside the open module. Curtis Huisman, CC BY 4.0. Hosted-air reference, not an M70 chassis." },
      "a1566": { src: "images/avalon-821.jpg", caption: "Real Canaan AvalonMiner 821. Lily Han, CC BY-SA 4.0. Avalon air-miner family hardware, not an A1566." },
      "s19xp": { src: "images/hashboard.jpg", caption: "Real Antminer S9 hashboard with heatsinks and exposed ASIC packages. John McMaster, CC BY 4.0. Used-board reference, not an S19 XP board." },
      "l9": { src: "images/genesis-scrypt.jpg", caption: "Real Genesis Mining farm in Iceland, mainly Zeus Scrypt miners. Marco Krohn, CC BY-SA 4.0. Scrypt fleet reference, not an Antminer L9." },
      "ks5": { src: "images/pdu-rack.jpg", caption: "Real datacenter rack with A/B power distribution and network cabling. Schleifenbauer, CC BY-SA 4.0. Power reference for a full-size Kaspa ASIC, not a KS5 photo." },
      "al3": { src: "images/container-hut8.jpg", caption: "Real Hut 8 container modules with miner racks visible through the open side. Curtis Huisman, CC BY 4.0. Hosted air deployment, not an AL3 close-up." }
    },
    plans: {
      desk: { src: "images/usb-miners.jpg", caption: "Real desk-scale USB miners, a powered hub, and a small fan." },
      home: { src: "images/antminer-s9.jpg", caption: "Real home Antminer S9 install with PSU, duct, and wall power." },
      container: { src: "images/hut8-box1.jpg", caption: "Real Bitfury BlockBox AC at Hut 8 Medicine Hat, racks visible inside the open module. Curtis Huisman, CC BY 4.0." },
      hydro: { src: "images/immersion-cell.jpg", caption: "Real BiXBiT liquid-cooled mining cell. Reference for immersion/hydro plants, not a Bitmain hydro rack." }
    },
    countries: [
      { src: "images/texas-wind.jpg", caption: "United States · Texas. Real wind turbines and an older farm windmill on cropland. Energy reference, not a mine site." },
      { src: "images/ethiopia-gerd.jpg", caption: "Ethiopia. Real hydroelectric dam and reservoir. Power-source reference, not a mining farm." },
      { src: "images/uae-solar.jpg", caption: "United Arab Emirates. Sunset view of the Al Maktoum Solar Park grounds in Dubai. The frame shows the park site; panel strings are not the close subject." },
      { src: "images/russia-dam.jpg", caption: "Russia. Real concrete hydroelectric dam and powerhouse on a river." },
      { src: "images/kazakhstan-plant.jpg", caption: "Kazakhstan. Real thermal power station with a tall stack. Industrial power reference." },
      { src: "images/paraguay-itaipu.jpg", caption: "Paraguay. Real Itaipu spillway and reservoir, shared hydro with Brazil." },
      { src: "images/iceland-geo.jpg", caption: "Iceland. Real geothermal plant with steam and surface pipelines." },
      { src: "images/malaysia-bakun.jpg", caption: "Malaysia. Real Bakun Dam spillway and rock cut in Sarawak." }
    ],
    cooling: [
      { src: "images/antminer-s9.jpg", caption: "Real Antminer S9 using stock fans and a duct. This is air cooling: the machine moves room air and dumps heat outside." },
      { src: "images/immersion-rack.jpg", caption: "Real BiXBiT mobile immersion rack. Liquid-cooling hardware reference for a hydro chapter; this photo is immersion, not a cold-plate hydro ASIC." },
      { src: "images/immersion-cell.jpg", caption: "Real hashboards sitting in a BiXBiT immersion tank, still fitted with heatsinks." },
      { src: "images/immersion-rack.jpg", caption: "Real immersion rack. Two-phase plants also put boards in fluid, but they add a sealed condenser loop that this photo does not show." },
      { src: "images/antminer-s9.jpg", caption: "Real home Antminer already exhausting through a duct. A silencer box wraps lined turns around this kind of air machine." }
    ],
    steps: [
      { src: "images/antminer-s9.jpg", caption: "Real Antminer S9 drawing power from a wall circuit beside its PSU." },
      { src: "images/bitmain-miner.jpg", caption: "Real Antminer S9 chassis and APW power supply laid out for comparison." },
      { src: "images/hashboard.jpg", caption: "Real Antminer hashboard a buyer should open, count, and photograph." },
      { src: "images/pi-miner.jpg", caption: "Real USB miner on a Raspberry Pi, the scale of machine used to learn pool and wallet setup." },
      { src: "images/usb-miners.jpg", caption: "Real USB miners connected and ready to hash once Stratum is set." },
      { src: "images/racks-mirabel.jpg", caption: "Real rack aisle where temperature and fan noise become a daily operations problem." },
      { src: "images/hero-farm.jpg", caption: "Real mining hall. Daily monitoring matters once machines fill a room like this." },
      { src: "images/aerial-hut8.jpg", caption: "Real Hut 8 Medicine Hat site from above. Commercial sites also need permits, power contracts, and records." }
    ],
    checks: [
      { src: "images/antminer-s9.jpg", caption: "Real Antminer chassis and PSU, the parts whose serial plates should match the invoice." },
      { src: "images/bitmain-miner.jpg", caption: "Real Antminer S9 and power supply. A flagship price far below this class of hardware is a warning." },
      { src: "images/racks-mirabel.jpg", caption: "Real hashing machines in racks. A live hash video should show the web UI, not only a pretty aisle." },
      { src: "images/hashboard.jpg", caption: "Real hashboard. Missing heatsinks or a short chip count show up here." },
      { src: "images/pdu-rack.jpg", caption: "Real rack power and cabling. Schleifenbauer, CC BY-SA 4.0. A clean log should match boards that are actually powered and hashing." },
      { src: "images/antminer-s9.jpg", caption: "Real miner with visible fans. Chronic heat faults start at fans, paste, and intake air." },
      { src: "images/avalon-a10.jpg", caption: "Real air-miner fans on the exhaust face. Grinding or a dead fan is a reject." },
      { src: "images/bitmain-miner.jpg", caption: "Real PSU and power cables. A browned inlet is an electrical hazard." },
      { src: "images/hashboard.jpg", caption: "Real board surface. Corrosion, residue, or a burnt smell is a reject." },
      { src: "images/pi-miner.jpg", caption: "Real miner you must be able to reset and point at your own pool." }
    ],
    glossary: [
      { src: "images/racks-mirabel.jpg", caption: "Hashrate is the work these real racked machines produce together." },
      { src: "images/hero-farm.jpg", caption: "Difficulty rises when halls like this add more machines." },
      { src: "images/aerial-hut8.jpg", caption: "Block rewards are paid to the miners running sites like this Hut 8 yard." },
      { src: "images/container-hut8.jpg", caption: "A halving cuts the new-coin subsidy for every container on a site like this." },
      { src: "images/hashboard.jpg", caption: "Fees are earned by the same hashboards that find blocks." },
      { src: "images/genesis-scrypt.jpg", caption: "A pool combines the work of many machines. This real Iceland farm is mainly Zeus Scrypt miners. Marco Krohn, CC BY-SA 4.0." },
      { src: "images/usb-miners.jpg", caption: "Solo mining on USB hardware is a lottery against the whole network." },
      { src: "images/pi-miner.jpg", caption: "A share is the small proof this kind of miner sends to a pool." },
      { src: "images/usb-miners.jpg", caption: "Stratum is the pool connection these USB miners must be given exactly." },
      { src: "images/bitmain-miner.jpg", caption: "J/TH compares the watts of a real miner and PSU with the terahashes it returns." },
      { src: "images/antminer-s9.jpg", caption: "Wall power is measured at the socket feeding this real Antminer and PSU." },
      { src: "images/antminer-s9.jpg", caption: "Uptime is whether a machine like this keeps hashing through the day." },
      { src: "images/hut8-box1.jpg", caption: "Hosting puts your miner in a module like this Hut 8 BlockBox. Curtis Huisman, CC BY 4.0." },
      { src: "images/hashboard.jpg", caption: "Payout rules matter once boards like this have earned a balance." },
      { src: "images/hashboard.jpg", caption: "Firmware runs the control side of boards built like this Antminer hashboard." },
      { src: "images/bitmain-miner.jpg", caption: "ROI starts from the real machine, PSU, and electricity, not from a slogan." }
    ],
  };

  global.NEXA_DATA = {
    SNAPSHOT, MINERS, PLANS, COUNTRIES, COOLING, STEPS, GLOSSARY, CHECKS, LOGS, BACKTEST, PHOTOS, HERO_ADS
  };
})(window);
