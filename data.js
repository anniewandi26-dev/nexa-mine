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
    { term: "Hashrate", body: "How many guesses a miner or the whole network makes each second. Bitcoin network hashrate is shown here in EH/s, meaning quintillions of hashes per second. Your machine’s hashrate is only useful when compared with the same algorithm." },
    { term: "Difficulty", body: "A network setting that keeps block times near the target. When more hashrate joins Bitcoin, difficulty rises, and each terahash earns fewer coins. Difficulty is why a calculator must use live data, not a number from last year." },
    { term: "Block reward / subsidy", body: "New coins created in a valid block. After the April 2024 halving, Bitcoin’s subsidy is 3.125 BTC. At about 144 blocks per day, that is 450 new BTC per day, before fees." },
    { term: "Halving", body: "A scheduled cut of the Bitcoin subsidy by half, every 210,000 blocks. The next cut is at block 1,050,000. This page counts the remaining blocks from the live tip height." },
    { term: "Mempool and sat/vB", body: "The mempool is the waiting room for unconfirmed transactions. Fees are quoted in satoshis per virtual byte. When the mempool is busy, the recommended sat/vB rises, and miners may earn more fee income." },
    { term: "Pool", body: "A service that combines many miners’ work and pays out more regularly than solo mining. You trade a fee, often around 1–2%, for smoother cash flow. Pool share on this page is estimated from blocks found." },
    { term: "Solo mining", body: "You keep the whole block reward if you find a block, and you earn nothing when you do not. Odds equal your hashrate divided by network hashrate. For a desktop miner, those odds are extremely long." },
    { term: "Share", body: "A proof that your miner is working, easier than a full block. Pools count shares to estimate your contribution. Accepted shares are good; rejected or stale shares usually mean latency, bad config, or hardware errors." },
    { term: "Stratum", body: "The protocol miners use to talk to pools. The Stratum URL, port, worker name, and password must match the pool’s instructions. A typo looks like a dead miner." },
    { term: "J/TH efficiency", body: "Joules per terahash, or watts divided by terahashes. Lower is better. In 2026, air miners near 13 J/TH are competitive; machines above 20 J/TH need unusually cheap power." },
    { term: "Wall power", body: "Watts measured at the plug, including PSU losses and fans. Calculators on this page use wall power because that is what the utility bills." },
    { term: "Uptime", body: "The fraction of time the miner actually hashes. Reboots, overheating, and pool outages cut revenue. 98% uptime is a planning figure, not a guarantee." },
    { term: "Hosting", body: "A site that racks your miner, sells you power, and charges a fee or a bundled $/kWh. Read who owns the machine, who pays repairs, and what happens if the host goes dark." },
    { term: "KYC and payout threshold", body: "Some pools require identity checks. Most pools pay only after a minimum balance. A high threshold plus a high fee can trap small miners." },
    { term: "Firmware", body: "The software on the miner’s control board. Stock firmware is the safe default. Third-party firmware can change efficiency and also change warranty and safety margins." },
    { term: "ROI and payback", body: "Payback days equal machine price divided by daily net profit. If daily net is zero or negative, payback never arrives. ROI talk without electricity is marketing." }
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
    { src: "images/racks-mirabel.jpg", alt: "Rows of ASIC miners in a real mining facility aisle", caption: "Real rack aisle at the Argo Blockchain Mirabel facility, 2018. MikeBogosian, CC BY-SA 4.0." },
    { src: "images/aerial-hut8.jpg", alt: "Aerial view of a real container mining site", caption: "Real aerial view of the Hut 8 Medicine Hat mining site. Curtis Huisman, CC BY 4.0." },
    { src: "images/container-hut8.jpg", alt: "Real container mining modules with open sides and racks visible", caption: "Real Hut 8 container modules, with miner racks visible through the open side. Curtis Huisman, CC BY 4.0." },
    { src: "images/ad-hut8-box2.jpg", alt: "A gravel aisle between Bitfury BlockBox mining units", caption: "Real Bitfury BlockBox AC units at the Hut 8 Medicine Hat site. Curtis Huisman, CC BY 4.0." },
    { src: "images/antminer-s9.jpg", alt: "A real Antminer S9 running beside its power supply", caption: "Real home Antminer S9 with Bitmain power supply, duct, and wall circuit. Steve Rainwater, CC BY-SA 2.0." },
    { src: "images/bitmain-miner.jpg", alt: "A real Antminer S9 and Bitmain power supply on a glass table", caption: "Real Antminer S9 and APW power supply laid out on a table. Uijtdewilligen, CC BY-SA 4.0." },
    { src: "images/hashboard.jpg", alt: "A real Antminer hashboard with heatsinks and ASIC packages", caption: "Real Antminer S9 hashboard, model label visible. John McMaster, CC BY 4.0." },
    { src: "images/usb-miners.jpg", alt: "Small USB Bitcoin miners plugged into a powered hub", caption: "Real USB Bitcoin miners on a powered hub, with a small desk fan. Someone Not Awful, CC BY-SA 4.0." },
    { src: "images/ad-usb-rig.jpg", alt: "A USB mining rig with a D-Link hub, USB miners, and a desk fan", caption: "Real USB mining rig: D-Link hub, Block Erupters, an Antminer U2, and a desk fan. Targaryen, CC BY-SA 4.0." },
    { src: "images/ad-usb-erupter.jpg", alt: "Six USB Bitcoin miners standing in a powered hub", caption: "Real USB Erupter miners in a powered hub beside a monitor. FML, CC0." },
    { src: "images/pi-miner.jpg", alt: "A Bitmain USB miner plugged into a Raspberry Pi", caption: "Real Bitmain USB miner connected to a Raspberry Pi. Gareth Halfacree, CC BY-SA 2.0." },
    { src: "images/ad-atech-asic.jpg", alt: "USB ASIC miners with Bitcoin logos plugged into a hub under a clear fan", caption: "Real USB ASIC miners with Bitcoin logos, a clear fan, and a powered hub, photographed at ATechRes in 2013. Mirko Tobias Schäfer, CC BY 2.0." },
    { src: "images/home-rig.jpg", alt: "An open 2012 Bitcoin mining rig with a graphics card and mining boards", caption: "Real open mining rig photographed in Austria, 2012, with boards, cables, and a graphics card. Gastev, CC BY 2.0." },
    { src: "images/avalon-a10.jpg", alt: "Real Canaan Avalon air miners shown from intake and fan sides", caption: "Real Canaan AvalonMiner A10 machines, intake side and fan side. Canaan, CC BY-SA 4.0." },
    { src: "images/avalon-721.jpg", alt: "A real AvalonMiner 721 with the chassis label visible", caption: "Real AvalonMiner 721, chassis label visible. Youwei-han, CC BY-SA 4.0." },
    { src: "images/ad-avalon6.jpg", alt: "A black Avalon mining machine with a white intake grille", caption: "Real Avalon mining machine, black chassis and white intake grille. Youwei-han, CC BY-SA 4.0." },
    { src: "images/ad-avalon2.jpg", alt: "A long silver Avalon mining machine with a fan at one end", caption: "Real Avalon mining machine, single module without the controller, fan visible. ngzhang, CC BY-SA 3.0." },
    { src: "images/immersion-cell.jpg", alt: "Hashboards sitting in a real immersion cooling tank", caption: "Real BiXBiT immersion cell with hashboards inside the tank. Stealth2021, CC BY-SA 4.0." },
    { src: "images/immersion-rack.jpg", alt: "A pink immersion mining rack with modules installed", caption: "Real BiXBiT mobile immersion rack with modules installed. Stealth2021, CC BY-SA 4.0." }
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
      "bitaxe-ultra": { src: "images/usb-miners.jpg", caption: "Real USB Bitcoin miners on a powered hub, including an Antminer U3 stick. Desktop-scale hardware, not a Bitaxe board." },
      "bitaxe-gamma": { src: "images/pi-miner.jpg", caption: "Real Bitmain USB miner plugged into a Raspberry Pi. Gareth Halfacree, CC BY-SA 2.0. Desktop scale, not a Gamma board." },
      "s21": { src: "images/bitmain-miner.jpg", caption: "Real Antminer S9 and APW power supply on a table. Air-cooled Bitmain ASIC reference, not an S21." },
      "s21xp": { src: "images/antminer-s9.jpg", caption: "Real Antminer S9 with power supply, wall socket, and exhaust duct. Shows a home air-ASIC install. Not an S21 XP." },
      "s21xp-hydro": { src: "images/immersion-cell.jpg", caption: "Real BiXBiT immersion cell with hashboards inside the tank. Stealth2021, CC BY-SA 4.0. Liquid-cooling reference, not a Bitmain hydro SKU." },
      "m60s": { src: "images/racks-mirabel.jpg", caption: "Real mining rack aisle packed with machines, fans, and yellow power cables. Farm deployment reference, not an M60S close-up." },
      "m70": { src: "images/container-hut8.jpg", caption: "Real Hut 8 container mining modules at Medicine Hat, with open sides and miner racks visible. Curtis Huisman, CC BY 4.0. Not an M70 chassis photo." },
      "a1566": { src: "images/avalon-a10.jpg", caption: "Real Canaan Avalon air miners shown from the intake and fan sides, with external power supplies. Avalon family hardware, not an A1566." },
      "s19xp": { src: "images/hashboard.jpg", caption: "Real Antminer S9 hashboard with heatsinks and exposed ASIC packages. Used-board reference, not an S19 XP board." },
      "l9": { src: "images/avalon-721.jpg", caption: "Real AvalonMiner 721, labeled on the chassis. Youwei-han, CC BY-SA 4.0. Loud air-ASIC reference for a Scrypt machine, not an Antminer L9." },
      "ks5": { src: "images/bitmain-miner.jpg", caption: "Real Antminer S9 with external PSU and power cables. Same full-size air deployment pattern as a Kaspa ASIC, not a KS5 photo." },
      "al3": { src: "images/racks-mirabel.jpg", caption: "Real hosted mining aisle. Alephium miners are full-size air machines and need this kind of rack, cable, and power. Not an AL3 close-up." }
    },
    plans: {
      desk: { src: "images/usb-miners.jpg", caption: "Real desk-scale USB miners, a powered hub, and a small fan." },
      home: { src: "images/antminer-s9.jpg", caption: "Real home Antminer S9 install with PSU, duct, and wall power." },
      container: { src: "images/container-hut8.jpg", caption: "Real containerized mining modules at Hut 8 Medicine Hat, racks visible through the open side." },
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
      { src: "images/hashboard.jpg", caption: "Real board and connector edge. A clean kernel log should match what the boards can actually do." },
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
      { src: "images/racks-mirabel.jpg", caption: "A pool combines the work of many machines in aisles like this." },
      { src: "images/usb-miners.jpg", caption: "Solo mining on USB hardware is a lottery against the whole network." },
      { src: "images/pi-miner.jpg", caption: "A share is the small proof this kind of miner sends to a pool." },
      { src: "images/usb-miners.jpg", caption: "Stratum is the pool connection these USB miners must be given exactly." },
      { src: "images/bitmain-miner.jpg", caption: "J/TH compares the watts of a real miner and PSU with the terahashes it returns." },
      { src: "images/antminer-s9.jpg", caption: "Wall power is measured at the socket feeding this real Antminer and PSU." },
      { src: "images/antminer-s9.jpg", caption: "Uptime is whether a machine like this keeps hashing through the day." },
      { src: "images/container-hut8.jpg", caption: "Hosting puts your miner in a yard of containers like this Hut 8 site." },
      { src: "images/hashboard.jpg", caption: "Payout rules matter once boards like this have earned a balance." },
      { src: "images/hashboard.jpg", caption: "Firmware runs the control side of boards built like this Antminer hashboard." },
      { src: "images/bitmain-miner.jpg", caption: "ROI starts from the real machine, PSU, and electricity, not from a slogan." }
    ],
  };

  global.NEXA_DATA = {
    SNAPSHOT, MINERS, PLANS, COUNTRIES, COOLING, STEPS, GLOSSARY, CHECKS, LOGS, BACKTEST, PHOTOS, HERO_ADS
  };
})(window);
