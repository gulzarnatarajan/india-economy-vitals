/* ==========================================================================
   India Vitals — data
   One object per exhibit. Shapes:
     series  { labels:[], series:[{name,data}], unit, dp }
     points  { points:[{x,y,r,label,group}], xName, yName }
     rows    { head:[], rows:[[]] , align:[] }     ("num" marks a right-aligned cell)
     stages  { stages:[{label, value, unit, note}] }
   Nothing here is computed at runtime: what you see is what the source said.
   Add a new exhibit by adding a key here, then a card in cards.js.
   ========================================================================== */

const D = {};

/* ---------------------------------------------------------------- 01 BASE */

D.pyramid = {
  labels: ['Share of population', 'Share of discretionary spend'],
  series: [
    { name: 'India1 · consuming class', data: [10, 66] },
    { name: 'India2 · aspirant class', data: [23, 31] },
    { name: 'India3 · subsistence base', data: [67, 3] }
  ], unit: '%', dp: 0
};

D.markers = {
  labels: ['Income tax actually paid', 'Outbound foreign trips / yr', 'Indians who flew (any)',
    'Credit cards (users)', 'Income-tax returns filed', 'Households with a car', 'Passport holders',
    'Households with an AC', 'TV + fridge + washing machine', 'Online shoppers (transacting)',
    'Smartphone users', 'Internet users'],
  series: [{ name: 'Penetration', data: [2.5, 2, 4, 4.6, 6.7, 8, 9.5, 13, 16, 21, 52, 65] }],
  // 0 = aspirational discretionary (rust), 1 = transitional (ochre), 2 = cheap utility (context)
  band: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2],
  unit: '%', dp: 1
};

D.tiers = {
  head: ['Tier', 'Country analogue', 'People', 'Households', 'Per-capita (PPP)', 'Discretionary spend'],
  align: ['', '', 'num', 'num', 'num', 'num'],
  rows: [
    ['India1 — consuming', 'Mexico', '~140M (10%)', '~30M', '~$15,000', '~66%'],
    ['India2 — aspirant', 'Indonesia', '~300M (23%)', '~70M', '~$3,000', '~31%'],
    ['India3 — subsistence', 'Sub-Saharan Africa', '~1,000M (67%)', '~205M', '~$1,000', '~3%']
  ]
};

D.middleClass = {
  head: ['Definition', 'Size', 'What it really measures'],
  align: ['', 'num', ''],
  rows: [
    ['Income-tax payers (Govt., 2012)', '~29M', 'Formal-sector salaried + compliant self-employed'],
    ['McKinsey "Bird of Gold" (2007)', '~50M', 'Household disposable income ₹2L–10L'],
    ['Blume "India1" / Bijapurkar (2024)', '~140M', 'Households with real discretionary spend'],
    ['PRICE Report (2021)', '~432M', 'Household income ₹5L–30L (~$17–100/day)'],
    ['PRICE projection (2031)', '~715M', 'Same band, projected to 47% of population'],
    ['Krishnan & Hatekar (2016)', '~600M', '$2–10/day per capita — generous floor']
  ]
};

D.asymmetry = {
  labels: ['Population', 'Consumption', 'Income', 'Household surplus'],
  series: [{ name: 'Share of India-wide total', data: [19, 31, 35, 47] }],
  baseline: 19, baselineName: 'Population baseline (19%)',
  unit: '%', dp: 0
};

D.tierSavings = {
  labels: ['Big Six', 'Boomtowns', 'Breakout', 'Frontier'],
  series: [{ name: 'Average household savings', data: [9.7, 4.5, 3.0, 2.8] }],
  ordinal: 'teal', unit: '₹L', dp: 1
};

D.tierOver = {
  labels: ['Big Six', 'Boomtowns', 'Breakout', 'Frontier'],
  series: [{ name: 'Financially overstretched households', data: [6.0, 10.7, 13.3, 15.0] }],
  ordinal: 'ochre', unit: '%', dp: 1
};

D.priceTiers = {
  head: ['Tier', 'Avg income ₹/yr', 'Avg savings ₹/yr', 'Saves % of income', 'Overstretched HH'],
  align: ['', 'num', 'num', 'num', 'num'],
  rows: [
    ['Big Six (Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad)', '23.2 L', '9.7 L', '41.7%', '6.0%'],
    ['Boomtowns (2.5–10M pop.)', '16.7 L', '4.5 L', '26.9%', '10.7%'],
    ['Breakout (1–2.5M pop.)', '14.2 L', '3.0 L', '21.4%', '13.3%'],
    ['Frontier (<1M pop.)', '11.9 L', '2.8 L', '23.9%', '15.0%']
  ]
};

D.priceFilter = {
  labels: ['PRICE headline (2031)|"middle income", ₹6–36L household income',
    'PRICE mid-tier only|Boomtown households and above',
    'Real surplus filter|household savings ₹4L+ a year',
    'Blume "Rule of 30" anchor|independent bottom-up model, 2024'],
  series: [{ name: 'People', data: [715, 320, 145, 140] }],
  ordinal: 'rust', unit: 'M', dp: 0
};

D.demand = {
  head: ['Indicator', 'Value', 'Reading'],
  align: ['', 'num', ''],
  rows: [
    ['Private final consumption / GDP', '~61.5%', 'High and rising — but shallow in absolute terms'],
    ['Household net financial savings / GDP', '5.3%', '50-year low (FY23), from ~7.9% in FY16'],
    ['Household debt / GDP', '~42%', '+640 bps since 2021; ~55% is "lifestyle" borrowing'],
    ['Passenger-vehicle sales growth, FY25', '+2%', 'vs GDP +6.5%; SUVs now ~65% of the market'],
    ['Households >₹12L able to buy a ₹10L+ car', '~12%', 'Even the "affluent" tier is thin (Maruti chairman)'],
    ['Total consumer app spend, 2024', '~$1bn', 'On 24.3bn downloads and 1.13tn hours']
  ]
};

/* ------------------------------------------------------- 02 THE COST WEDGE */

D.costTable = {
  head: ['Parameter', 'India', 'China', 'Vietnam', 'Rich-world', 'Verdict'],
  align: ['', 'num', 'num', 'num', 'num', ''],
  rows: [
    ['Corporate tax (effective)', '25.2% · 17.2%ᵐ', '25%', '20%', 'OECD ~24%', 'ok|Advantage'],
    ['Labour cost', 'low', 'higher', 'similar', '—', 'ok|Advantage'],
    ['Standard GST / VAT', '18%', '13%', '8–10%', 'EU ~21%', 'part|Comparable'],
    ['Industrial power ($/kWh, headline)', '~0.09–0.11', '~0.06–0.08ᵉ', '~0.08', 'DE ~0.20', 'weak|Cost drag'],
    ['Logistics (% of GDP)', '~8%', '~14%', '—', 'US 8.8%', 'part|Contested'],
    ['Cost of capital (credit/GDP; rate)', '55% · ~9.1%', '182% · 3.5%', '~130% · 8.0%', 'world 148%', 'weak|Cost drag'],
    ['Tax on a large car / SUV', '40%', '—', '—', 'varies', 'weak|Cost drag'],
    ['Fuel — petrol ($/litre)', '~1.01', '~0.92', '~0.72', 'US ~0.80', 'weak|Cost drag'],
    ['Industrial land ($/m², purchase)', '~95–760', '~40–80ᵈ', '~135–200ˡ', '—', 'weak|Cost drag'],
    ['Urban land (wealth in real estate)', '77%', '62%', '—', 'US 44%', 'weak|Cost drag']
  ],
  foot: 'ᵐ new manufacturing. ᵉ effective rate paid by large industrial users, materially below the headline tariff via subsidies. ᵈ heavily discounted by local governments to attract industry. ˡ 50-year lease, not freehold.'
};

D.capitalRates = {
  labels: ['Bank lending|median', 'AAA bond|~5 year', 'A-/BBB bond|mid-cap', 'MSME|loan'],
  series: [
    { name: 'India', data: [9.1, 7.8, 11.0, 12.0] },
    { name: 'Vietnam', data: [8.0, 6.0, 9.0, 11.0] },
    { name: 'United States', data: [8.3, 5.6, 7.5, 10.5] },
    { name: 'China', data: [3.5, 2.7, 4.5, 5.5] }
  ], unit: '%', dp: 1
};

D.realRates = {
  head: ['Borrower / instrument', 'India', 'China', 'US', 'Vietnam', 'Reading'],
  align: ['', 'num', 'num', 'num', 'num', ''],
  rows: [
    ['Bank lending rate (median, outstanding)', '~9.1%', '~3.5%', '~8.3%', '~8.0%', 'India 5.6 pts above China'],
    ['AAA corporate bond (~5-yr)', '~7.5–8.0%', '~2.7%', '~5.6%', '~6.0%', 'Best-rated paper still dear'],
    ['A-/BBB corporate bond (mid-cap)', '~10.5–13%', '~4.5%', '~6.5–8.5%', '~8–10%', 'Mid-corporate spread huge'],
    ['MSME loan rate', '~11–13%', '~5–6%', '~9–11%', '~10–12%', 'Smallest firms pay the most'],
    ['Inflation (CPI, latest)', '~4.1%', '~0.4%', '~2.7%', '~3.5%', 'To strip out for "real"'],
    ['Real lending rate (ex-inflation)', '~5.0%', '~3.1%', '~5.6%', '~4.5%', 'Real gap vs China is the binding one'],
    ['Real MSME rate (ex-inflation)', '~7–9%', '~4.6–5.6%', '~6.3–8.3%', '~6.5–8.5%', "India's small firms face a brutal hurdle"]
  ]
};

D.power = {
  labels: ['China|eff. large', 'US', 'Vietnam', 'Karnataka', 'Maharashtra', 'Gujarat', 'Tamil Nadu'],
  series: [{ name: 'Industrial tariff', data: [5.6, 6.6, 6.8, 7.55, 8.32, 8.98, 9.04] }],
  india: [false, false, false, true, true, true, true],
  unit: '₹/kWh', dp: 2
};

D.indLand = {
  labels: ['China tier-2', 'China Shanghai', 'Vietnam North', 'Vietnam South',
    'Tamil Nadu (SIDCO)', 'Karnataka (KIADB)', 'Maharashtra (MIDC)'],
  ranges: [[40, 80], [80, 120], [130, 145], [175, 200], [95, 295], [45, 295], [190, 760]],
  india: [false, false, false, false, true, true, true],
  unit: '$/m²', dp: 0
};

D.fuel = {
  labels: ['Vietnam', 'United States', 'China', 'India', 'Germany'],
  series: [{ name: 'Retail petrol', data: [0.72, 0.80, 0.92, 1.01, 1.85] }],
  india: [false, false, false, true, false],
  unit: '$/litre', dp: 2
};

D.savingsMix = {
  labels: ['India', 'China', 'United States'],
  series: [
    { name: 'Physical (real estate + gold)', data: [71, 40, 25] },
    { name: 'Financial assets', data: [29, 60, 75] }
  ], unit: '%', dp: 0
};

D.capitalPipe = {
  head: ['Indicator', 'India', 'China', 'Vietnam', 'US', 'Reading'],
  align: ['', 'num', 'num', 'num', 'num', ''],
  rows: [
    ['Gross domestic saving (% of GDP)', '~30%', '~43%', '~30%', '~18%', 'India saves plenty'],
    ['Household saving share of total', '~60–73%', '~40%', '—', 'small', 'Indian saving is household saving'],
    ['Household financial-asset allocation', '~29%', '~60%', '~50%', '~75%', 'Rest goes to real estate and gold'],
    ['Net household financial savings (% of GDP)', '5.3%', '~12–15%', '—', '~4%', 'FY24 — 50-year low'],
    ['Mutual fund AUM (% of GDP)', '~18%', '~23%', '—', '~125%', 'Channel for retail capital'],
    ['Bank deposits (% of GDP)', '~75%', '~210%', '~140%', '~80%', "China's deposits are 3× India's"],
    ['Bank credit to private sector (% of GDP)', '~55%', '~182%', '~130%', '~190%', 'What banks can actually lend'],
    ['Corporate bond market (% of GDP)', '~3%', '~14%', '~10%', '~64%', 'No deep alternative source']
  ]
};

D.perCapita = {
  labels: ['Bangladesh', 'India', 'Vietnam', 'Indonesia', 'Mexico', 'China'],
  series: [{ name: 'GDP per capita, PPP', data: [8487, 11000, 14415, 15900, 23400, 25000] }],
  india: [false, true, false, false, false, false],
  unit: '$', dp: 0
};

/* -------------------------------------------------------------- 03 EXPORTS */

D.labourExport = {
  labels: ['India 2013', 'India 2022', 'Bangladesh 2022', 'Vietnam 2022'],
  series: [{ name: 'Share of world apparel, textile, leather and footwear exports', data: [4.5, 3.5, 5.1, 5.9] }],
  india: [true, true, false, false],
  unit: '%', dp: 1
};

D.sectorExports = {
  labels: ['Electronics', 'Apparel', 'Footwear'],
  series: [
    { name: 'India', data: [30, 16, 3] },
    { name: 'Vietnam', data: [130, 44, 27] },
    { name: 'Bangladesh', data: [null, 38, null] },
    { name: 'China', data: [900, 165, 50] }
  ], unit: '$bn', dp: 0, log: true
};

D.disability = {
  labels: ['Semi­conductors|vs ASEAN', 'Electronics|vs China / Vietnam',
    'Apparel|vs Bangladesh / Vietnam', 'Footwear|vs Vietnam / Indonesia'],
  ranges: [[8, 9], [10, 20], [10, 15], [15, 20]],
  unit: '%', dp: 0
};

D.externalScore = {
  head: ['Indicator', 'Value', 'Reading'],
  align: ['', 'num', ''],
  rows: [
    ['Share of world merchandise exports', '1.8%', '$443bn, rank 18th — vs China ~14%'],
    ['Merchandise exports, FY25', '$437bn', 'Essentially flat; goods deficit ~$284bn'],
    ['Services exports, FY25', '~$387bn', 'Booming; ~$189bn surplus offsets most of the goods gap'],
    ['Average applied tariff', '~11–14%', 'Highest of any major economy; inverted duties raise input costs'],
    ['New US tariff on Indian goods (2025)', '~50%', 'vs China 30%, Vietnam 20% — a fresh external blow'],
    ['Trade openness (trade / GDP)', '~45%', 'Broadly flat-to-down over the past decade despite fast growth']
  ]
};

/* ------------------------------------------- 04 INVESTMENT AND DYNAMISM */

D.invest = {
  labels: ['’04', '’05', '’06', '’07', '’08', '’09', '’10', '’11', '’12', '’13', '’14',
    '’15', '’16', '’17', '’18', '’19', '’20', '’21', '’22', '’23', '’24'],
  series: [
    { name: 'Total GFCF', data: [32.2, 34.3, 35.0, 35.8, 34.3, 34.3, 34.4, 34.3, 33.4, 31.3, 30.1, 30.1, 28.2, 28.5, 30.3, 28.8, 27.3, 30.6, 31.6, 30.8, 30.8] },
    { name: 'Private corporate', data: [11, 13, 15, 16, 14, 13, 13, 12, 11.5, 11, 11.5, 11.5, 11, 11.5, 11.5, 11, 11, 11.5, 12, 12, 12] }
  ],
  ref: 30, refName: '~30% "healthy" threshold',
  unit: '% of GDP', dp: 1
};

D.firmsDid = {
  head: ['Indicator', 'Then', 'Now', 'Implication'],
  align: ['', 'num', 'num', ''],
  rows: [
    ['Total GFCF / GDP', '35.8% (FY08)', '~30–31%', 'Investment cycle never fully recovered'],
    ['Capacity utilisation above the ~75% trigger', '10 of 53 quarters', '—', 'Little spare-capacity pressure to invest'],
    ['Financial assets on BSE-500 balance sheets', '~15% (2015)', '~25% (2025)', 'Cash diverted to markets, not plant'],
    ['Interest-coverage ratio (3,000+ firms)', '2.6 (H1 FY21)', '6.0 (H1 FY26)', 'Deleveraged and cash-rich — yet not building'],
    ['New private capex plans, Q1 FY25', '20-year low', '—', '"Animal spirits" not translating into capex']
  ]
};

D.proxies = {
  labels: ['02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15',
    '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26e'],
  series: [
    { name: 'Real GDP', data: [4.0, 5.5, 4.0, 8.0, 7.1, 9.3, 9.3, 7.7, 3.1, 7.9, 8.5, 5.2, 5.5, 6.4, 7.4, 8.0, 8.3, 6.8, 4.0, -5.8, 9.1, 7.2, 8.2, 6.5, 7.6] },
    { name: 'Cement (capex proxy)', data: [8.7, 8.4, 6.2, 10.1, 9.0, 10.3, 8.8, 7.7, 12.7, 4.5, 6.7, 7.1, 3.1, 5.6, 4.6, 6.3, 12.9, 13.3, -0.9, -10.8, 20.8, 8.9, 9.1, 6.3, 8.9] },
    { name: 'Two-wheelers (consumer proxy)', data: [15.4, 10.2, 11.6, 14.8, 10.9, 11.1, 4.9, 2.6, 25.8, 26.0, 14.2, 2.9, 7.3, 8.1, 3.0, 6.9, 14.8, 4.9, -17.8, -13.2, -10.9, 16.9, 13.3, -8.7, 9.1] },
    { name: 'Diesel (HSD)', data: [3.5, 4.4, 5.7, 5.4, 3.8, 7.6, 9.6, 7.4, 6.6, 7.8, 6.2, 3.8, 0.6, 3.1, 7.4, 6.6, 6.6, 3.6, -11.3, -9.5, 5.4, 12.1, 4.2, 2.0, 3.2] }
  ], unit: '%', dp: 1
};

D.proxyCagr = {
  head: ['Metric', 'FY01→FY26 (25 yrs)', 'FY11→FY26 (15 yrs)', 'FY15→FY26 (11 yrs)'],
  align: ['', 'num', 'num', 'num'],
  rows: [
    ['Real GDP', '~6.3%', '~6.1%', '~6.0%'],
    ['Finished steel consumption', '~7.2%', '~6.7%', '~8.2%'],
    ['Cement production', '~7.4%', '~6.6%', '~6.9%'],
    ['Refrigerator sales', '~7.0%', '~5.1%', '~4.7%'],
    ['Electricity consumption', '~5.7%', '~5.4%', '~5.1%'],
    ['Two-wheeler sales', '~6.8%', '~2.8%', '~1.0%'],
    ['Diesel (HSD) consumption', '~4.1%', '~2.8%', '~2.5%']
  ]
};

D.profitSales = {
  labels: ['Net sales FY19→23', 'Net profit FY19→23', 'Profits 2024', 'Jobs 2024'],
  series: [{ name: 'Growth', data: [52, 187, 22.3, 1.5] }],
  pair: [1, 0, 0, 1], // 0 = profit (rust), 1 = sales/jobs (teal)
  unit: '%', dp: 1
};

D.surplus = {
  head: ['Indicator', 'Value', 'Note'],
  align: ['', 'num', ''],
  rows: [
    ['Corporate profit / GDP, FY24', '4.8%', '15-year high, up from ~2.1%; grew >3× nominal GDP'],
    ['Net profit growth, FY19→FY23', '+187%', '…on net-sales growth of just +52%'],
    ['2024: profits vs employment', '+22.3% / +1.5%', 'Employee-cost share fell 17% → 13%'],
    ['Top-10 IT firms: payout vs R&D', '75% paid out', '$114bn decade profit; R&D/sales under 1%']
  ]
};

D.rnd = {
  labels: ['India', 'China', 'Germany', 'US', 'South Korea', 'Israel'],
  series: [{ name: 'Gross expenditure on R&D', data: [0.64, 2.43, 3.1, 3.48, 4.91, 5.71] }],
  india: [true, false, false, false, false, false],
  ref: 1.5, refName: 'World average ~1.5%',
  unit: '% of GDP', dp: 2
};

D.rndScore = {
  head: ['Indicator', 'India', 'Comparison'],
  align: ['', 'num', ''],
  rows: [
    ['Gross R&D / GDP', '0.64%', 'China 2.43 · US 3.48 · Korea 4.91'],
    ['Business share of R&D funding', '~36–41%', 'US / China / Korea ~75–79%'],
    ['Total industrial R&D spend', '~$7bn', 'US $625bn · China $335bn'],
    ['Top-10 non-financials: % of profit on R&D', '~2%', 'Peers 29–55%'],
    ['Firms in global top-2,500 R&D investors', '23', '25 single firms each outspend all of India'],
    ['Researchers per million people', '262', 'Korea ~8,700']
  ]
};

D.flywheel = {
  xName: 'Exports of goods and services (% of GDP)',
  yName: 'R&D (% of GDP)',
  points: [
    { x: 44, y: 4.9, r: 16, label: 'S. Korea', group: 0 },
    { x: 28, y: 5.7, r: 13, label: 'Israel', group: 0 },
    { x: 60, y: 3.8, r: 15, label: 'Taiwan', group: 0 },
    { x: 47, y: 3.1, r: 14, label: 'Germany', group: 0 },
    { x: 22, y: 3.3, r: 13, label: 'Japan', group: 0 },
    { x: 20, y: 2.4, r: 15, label: 'China', group: 0 },
    { x: 11, y: 3.5, r: 15, label: 'USA', group: 1 },
    { x: 90, y: 0.4, r: 8, label: 'Vietnam', group: 1 },
    { x: 22, y: 0.64, r: 8, label: 'India', group: 2 }
  ],
  groups: ['Export-driven, high R&D', 'Instructive outlier', 'India']
};

D.indChinaKorea = {
  head: ['Dimension', 'India', 'China', 'South Korea'],
  align: ['', 'num', 'num', 'num'],
  rows: [
    ['Domestic market', 'Large but thin (~140M consuming)', 'Large and deepening', 'Small (~52M)'],
    ['Model', 'Domestic + services + protection', 'Home + export + state-led', 'Export-led and forced'],
    ['Exports (% of GDP)', '~22%*', '~20%', '~44%'],
    ['World merchandise-export share', '1.8%', '~14%', '~3%'],
    ['Manufacturing (% of GDP)', '~13–17%', '~26%', '~25%'],
    ['GERD (% of GDP)', '0.64%', '2.4%', '4.9%'],
    ['Business share of R&D', '~36–41%', '~77%', '~79%'],
    ['Competitive pressure on firms', 'Low', 'High', 'High']
  ],
  foot: '*services-heavy.'
};

D.concentration = {
  labels: ['Share of profits', 'Share of free cash flow'],
  series: [
    { name: 'Decade to 2012', data: [40, 23] },
    { name: 'Decade to 2022', data: [80, 51] }
  ], unit: '%', dp: 0
};

D.duopolies = {
  head: ['Sector', 'Top-2/3 share'],
  align: ['', 'num'],
  rows: [
    ['Passenger cars (Maruti + Hyundai)', '~60%'],
    ['Telecom (Jio + Airtel)', '>⅔'],
    ['Domestic aviation (IndiGo + Tata)', '>80%'],
    ['Smartphones (top 4 brands)', '~70%'],
    ['Food delivery (Zomato + Swiggy)', '~100%']
  ]
};

D.inequality = {
  labels: ['1922', '1939', '1955', '1970', '1982', '1990', '2000', '2010', '2014', '2020', '2023'],
  series: [{ name: 'Top 1% share of national income', data: [13, 20.7, 14, 9, 6.2, 11, 15, 20, 21.7, 22, 22.6] }],
  unit: '%', dp: 1
};

D.incomeDist = {
  head: ['Group', 'Income share', 'Wealth share'],
  align: ['', 'num', 'num'],
  rows: [['Top 1%', '22.6%', '40.1%'], ['Top 10%', '~57–60%', '~65%'], ['Bottom 50%', '~13–15%', '~6%']]
};

D.foundations = {
  head: ['Indicator', 'Value', 'Reading'],
  align: ['', 'num', ''],
  rows: [
    ['Grade 5 children who can read a Grade 2 text', '~50%', 'Near-universal enrolment; foundational learning crisis (ASER 2024)'],
    ['Grade 5 children who can do basic division', '~45%', 'Largely stagnant for two decades'],
    ['Average annual hours worked', '~2,383', "Among the world's longest — yet productivity is flat or falling"],
    ['Industries with falling labour productivity since 2019', '9 of 27', 'The problem is productivity, not effort (RBI KLEMS)'],
    ['Manufacturing share of GDP', '~13–17%', 'Stuck for decades; structural transformation stalled'],
    ['Central tax-to-GDP', '~10–11.5%', 'Narrow fiscal space for the state'],
    ['Manufacturing employers struggling to hire', '75–80%', '10–20% skills gap; graduates jobless more often than the illiterate'],
    ['Gig-work growth (vs factory jobs)', '~13%/yr', '~₹15–18k/month; may be displacing more-productive jobs']
  ]
};

/* ------------------------------------------------------ 05 LABOUR MARKET */

D.lattice = {
  head: ['Enforceability ↓ / Earnings →', 'T1 >₹1L', 'T2 ₹50k–1L', 'T3 ₹25–50k', 'T4 ₹15–25k', 'T5 ₹10–15k', 'T6 <₹10k'],
  align: ['', 'num', 'num', 'num', 'num', 'num', 'num'],
  rows: [
    ['A · Protected employee — contract >1 yr + social security + paid leave', '2.1', '9.2', '17.8', '13.7', '5.5', '2.6'],
    ['B · Direct, unprotected — regular salaried, no written contract', '0.1', '1.7', '7.6', '20.5', '29.6', '28.4'],
    ['C · Intermediated — contract labour via a contractor or staffing firm', '—', '—', '0.3', '1.3', '2.6', '2.4'],
    ['D · Platform "partner" — no employer in law', '—', '—', '0.4', '3.6', '4.8', '3.2'],
    ['E · Casual daily wage — 100% no contract', '—', '—', '—', '12.4', '37.3', '70.7'],
    ['F · Self-employed — own-account, employer, unpaid family helper', '0.7', '2.4', '14.5', '31.2', '45.0', '244.4']
  ],
  foot: 'Millions of workers. Totals reconcile to PLFS 2025 employment of 616 million (persons 15+, usual status, principal plus subsidiary). Cell values within a row are estimated; row totals are published.'
};

D.quantiles = {
  labels: ['P10', 'P25', 'P50 (median)', 'P75', 'P90'],
  series: [{ name: 'All regular salaried', data: [7000, 10000, 15000, 25800, 48000] }],
  ref: 22699, refName: 'Mean (₹22,699)',
  unit: '₹/month', dp: 0
};

D.earnLadder = {
  head: ['Quantile', 'Monthly earnings', 'What it means'],
  align: ['', 'num', ''],
  rows: [
    ['P10', '₹7,000', 'A tenth of regular salaried workers earn less than this'],
    ['P25', '₹10,000', 'Below most state minimum wages for skilled work'],
    ['P50 — median', '₹15,000', 'Mean is ₹22,699: a 1.51× skew'],
    ['P75', '₹25,800', '≈ the top 10% of all Indian earners'],
    ['P90', '₹48,000', '14.5 million workers above this'],
    ['Top-1% threshold, all earners', '₹75,000', 'Urban ₹90,000 · rural ₹50,000 (2023-24)']
  ]
};

/* The decile-by-decile series is NOT published. What is published is the mean
   for each status, the count of deciles with positive growth, and the single
   worst decile. Those are the figures plotted. */
D.decileGrowth = {
  labels: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10'],
  series: [
    { name: 'Casual labour', data: [3.49, 2.60, 1.87, 1.61, 1.21, 1.38, 1.90, 1.10, 0.51, 1.75] },
    { name: 'Regular wage / salaried', data: [0.47, 0.09, -1.09, -0.62, 0.77, -1.20, -2.15, -0.41, -0.44, -0.76] },
    { name: 'Self-employed', data: [-7.13, -7.26, -4.31, -2.54, -0.28, -0.01, -0.96, -1.10, -1.21, -0.87] }
  ],
  zero: true, unit: '% a year, real', dp: 2,
  foot: 'D1 is the lowest-earning tenth within each status. Deflated using CPI-Combined annual averages (2012 = 100).'
};

D.thresholds = {
  labels: ['Top 1% threshold|₹50,000 → ₹75,000', 'Median / bottom-50%|₹8,500 → ₹12,000',
    'Top 10% threshold|₹25,000 → ₹32,000', 'Bottom 10% threshold|₹3,200 → ₹3,900'],
  series: [{ name: 'Real change a year', data: [1.66, 0.58, -1.13, -1.98] }],
  zero: true, unit: '%', dp: 2,
  foot: 'Thresholds, not means: the earnings level that marks the boundary of each group, deflated to real terms.'
};

D.payLadder = {
  labels: ['CEO, Nifty-200 median|EY, 2025', 'CEO, Deloitte survey|2025',
    'Junior management increment|Aon, 2026', 'All-corporate increment|Aon, 2026',
    'Middle management increment|Aon, 2026', 'Senior management increment|Aon, 2026',
    'Regular salaried stock mean|PLFS, 2024 → 25', 'ASI factory wages per worker|FY20 → FY24, a year',
    'Median IT fresher CTC|10-year CAGR', 'TCS entry trainee CTC|2007 → 2026, a year',
    'Casual labour, male|PLFS, 2024 → 25'],
  series: [{ name: 'Nominal growth', data: [13.5, 13.0, 9.5, 9.0, 8.9, 8.4, 5.8, 5.4, 3.8, 0.3, -0.2] }],
  zero: true, unit: '%', dp: 1,
  foot: 'All nominal. CPI inflation over the comparable period was about 5–6% a year, so everything below roughly the sixth bar is a real-terms fall.'
};

D.payReconcile = {
  head: ['Measurement basis', 'What it measures', 'Nominal', 'Real'],
  align: ['', '', 'num', 'num'],
  rows: [
    ['Incumbent increment (Aon, ~1,400 firms)', 'Raise given to people already inside the firm', '+9.0%', '+4.6%'],
    ['Stock mean (PLFS, all 145.4M salaried)', 'Mean of the whole stock, entrants included', '+5.8%', '+1.4%'],
    ['Entry wage (TCS trainee, since 2007)', 'The price of getting in', '+0.32%/yr', '−5.7%/yr'],
    ['Factory wages per worker (ASI, FY20→FY24)', 'Registered-factory wage bill per worker', '+5.42%/yr', '−0.50%/yr']
  ],
  foot: 'Δ(stock mean) = Δ(incumbent pay) − composition drag − entry-wage drag. All three are correct; they measure different things.'
};

D.firmSize = {
  labels: ['Fewer than 6', '6 to 9', '10 to 19', '20 and above', 'Not known'],
  series: [{ name: 'Share of non-farm workers', data: [66.4, 10.7, 6.1, 15.7, 1.2] }],
  unit: '%', dp: 1,
  foot: 'Most protective labour statute binds at 10 or 20 workers. On these shares roughly three-quarters of non-farm workers are in enterprises below the first of those thresholds.'
};

D.decadeDecomp = {
  labels: ['Self-employment', 'Regular salaried — unprotected', 'Regular salaried — protected', 'Casual labour'],
  series: [{ name: 'Net additions 2017-18 → 2023-24', data: [127.7, 8.6, 22.7, 9.1] }],
  unit: 'million', dp: 1
};

D.channels = {
  labels: ['Self-employment (all)', 'Construction', 'Protected formal jobs', 'Platform / gig work',
    'Retail', 'Public-sector salaried', 'Organised mfg — contract', 'IT/BPM direct',
    'Organised mfg — direct', 'Electronics mfg (claimed)'],
  series: [{ name: 'Decade addition', data: [127.7, 25.0, 22.7, 12.0, 7.0, 6.4, 3.0, 2.4, 2.4, 2.0] }],
  ordinal: 'rust', unit: 'million', dp: 1,
  foot: 'Channels overlap and must not be added: construction sits largely inside self-employment and casual labour, and the organised-manufacturing lines are subsets of each other.'
};

D.supply = {
  labels: ['Protected jobs|created a year', 'Graduates|entering a year', 'Net labour-force|growth a year'],
  series: [{ name: 'Per year', data: [3.8, 5.0, 7.5] }],
  unit: 'million a year', dp: 1
};

D.lqiVsPay = {
  labels: ['2017-18', '2018-19', '2019-20', '2020-21', '2021-22', '2022-23', '2023-24', '2024', '2025'],
  series: [
    { name: 'Job quality (LQI-R)', data: [100.0, 100.1, 100.9, 107.3, 108.6, 112.5, 112.9, 113.5, 114.1] },
    { name: 'Real monthly earnings', data: [100.0, 101.3, 101.3, 99.9, 99.3, 97.4, 96.9, 92.9, 96.2] }
  ],
  ref: 100, refName: '2017-18 = 100',
  unit: 'index', dp: 1,
  foot: 'Both indexed to 2017-18 = 100, so a single scale serves both. The 2024 and 2025 readings fall after the PLFS sampling redesign.'
};

/* Only the published LQI scores. MoSPI never crosses conditions of employment
   with occupation or industry, so scores for other groups are not available. */
D.lqiGroups = {
  labels: ['Clerical support|workers', 'Tech­nicians and|assoc. pro­fessionals', 'Pro­fessionals',
    'Plant and machine|operators', 'Managers', 'Service and|sales workers',
    'Craft and|related trades', 'Elementary|occu­pations', 'Skilled agri­cultural,|forestry, fishery'],
  series: [{ name: 'Labour Quality Index, 2025', data: [45.52, 37.47, 35.09, 23.13, 21.17, 16.57, 11.23, 10.27, 0.55] }],
  ordinal: 'teal', unit: '0–100', dp: 2,
  foot: 'The index combines written contract, social security and paid leave. Clerical work scores highest not because it pays most, but because it is the most likely to come with all three.'
};

D.scissors = {
  labels: ['1991', '1993', '1995', '1997', '1999', '2001', '2003', '2005', '2007', '2009',
    '2011', '2013', '2015', '2017', '2019', '2020', '2021', '2022', '2023'],
  series: [
    { name: 'Wage share of net value added', data: [26.2, 25.0, 23.8, 22.5, 21.5, 20.8, 20.2, 19.5, 18.0, 18.8, 18.2, 17.8, 17.2, 17.5, 17.8, 17.2, 16.0, 16.5, 16.8] },
    { name: 'Profit share (operating surplus)', data: [22.0, 28.0, 33.5, 38.5, 43.0, 46.0, 48.5, 52.0, 55.0, 50.5, 49.0, 47.5, 48.0, 49.5, 48.5, 50.5, 54.0, 52.5, 51.8] }
  ], unit: '%', dp: 1,
  foot: 'Registered manufacturing. The two shares do not sum to 100% because of intermediate deductions — taxes, interest and other charges. The crossover is around 1992.'
};

D.profitGdp = {
  labels: ['FY18', 'FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'],
  series: [
    { name: 'Nifty-500', data: [2.3, 2.1, 2.0, 2.6, 3.5, 4.0, 4.8, 4.7, 5.2] },
    { name: 'All listed companies', data: [null, null, null, null, null, null, 5.2, 5.1, 5.7] }
  ],
  ref: 3.7, refName: 'Long-period average, 3.7%',
  unit: '%', dp: 1,
  foot: 'The all-listed series is published only from FY24; earlier years are left blank rather than interpolated.'
};

D.profWage = {
  labels: ['Net sales', 'Employee expenses', 'Profit after tax'],
  series: [
    { name: 'FY21', data: [-3.3, 4.6, 112.2] },
    { name: 'FY24', data: [6.0, 13.0, 31.7] }
  ],
  zero: true, unit: '%', dp: 1,
  foot: 'Year-on-year growth across about 4,000 listed companies. In FY21 sales fell while profit after tax more than doubled.'
};

D.netIncShare = {
  labels: ['Information technology', 'Non-IT services', 'Manufacturing'],
  series: [
    { name: "Labour's share of net corporate income", data: [69.5, 32.0, 27.6] },
    { name: "Capital's share", data: [30.5, 68.0, 72.4] }
  ], unit: '%', dp: 1
};

D.agriShare = {
  labels: ['2011-12', '2017-18', '2019-20', '2022-23', '2023-24', '2024', '2025'],
  series: [{ name: "Agriculture's share of employment", data: [48.9, 44.1, 45.6, 45.8, 46.1, 44.8, 43.0] }],
  unit: '%', dp: 1,
  foot: 'The share fell to 2017-18, then rose for five years — labour moving back into agriculture, not out of it. 2024 and 2025 are calendar years after the sampling redesign, so the series crosses a methodological break.'
};

D.contractShare = {
  labels: ['1999-00', '2013-14', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24'],
  series: [{ name: 'Contract workers as a share of total workers', data: [20, 34, 38, 39, 40, 41, 42] }],
  unit: '%', dp: 0,
  foot: 'Registered factories. The ratio has risen in every year reported since FY20 and is the highest since the series begins.'
};

D.itSplit = {
  labels: ['FY15', 'FY17', 'FY19', 'FY21', 'FY23', 'FY24', 'FY25', 'FY26'],
  series: [
    { name: 'Revenue', data: [100.0, 105.5, 121.2, 132.9, 167.8, 173.9, 193.8, 215.8] },
    { name: 'Headcount', data: [100.0, 110.3, 118.3, 127.7, 159.4, 162.0, 166.3, 170.0] }
  ], unit: 'index, FY15 = 100', dp: 1,
  foot: 'Indexed so one scale serves both. Underlying levels: revenue $146bn → $315bn, headcount 3.50m → 5.95m.'
};

D.fresher = {
  labels: ['TCS trainee|2007', 'TCS trainee|2026', 'Mass campus track|2026', 'Infosys DSE|track',
    'Infosys SP-L1', 'Infosys SP-L2', 'Infosys SP-L3'],
  series: [{ name: 'Entry package', data: [3.16, 3.36, 4.5, 7.0, 11.0, 16.0, 21.0] }],
  unit: '₹ lakh p.a.', dp: 2,
  foot: 'The mass track has been nominally almost static for nineteen years. The specialist tracks above it are real but narrow — a few thousand hires a year against campus intakes in the tens of thousands.'
};

D.gig = {
  labels: ['Gross monthly pay', 'Net of own costs', 'Employer social security', 'Paid-leave value'],
  series: [
    { name: 'Platform "partner"', data: [26500, 21000, 0, 0] },
    { name: 'Protected employee', data: [26500, 26500, 3180, 2208] }
  ], unit: '₹/month', dp: 0
};

D.corpFinancial = {
  labels: ['Share of total assets', 'Share of revenues'],
  series: [
    { name: '2015', data: [15, 25] },
    { name: '2025', data: [24, 36] }
  ], unit: '%', dp: 0,
  foot: 'BSE 500 companies. Published endpoints. In FY25 financial investments stood at ₹43 lakh crore against capex of ₹11 lakh crore — nearly four times.'
};

/* ------------------------------------------------------- 06 RISK CAPITAL */

D.savingsFunnel = {
  labels: ['Gross savings|all forms', 'Financial savings|flow, net of physical',
    'Household securities|the risk-capital pool', 'Public markets|listed equity and funds',
    'Private markets|the business-formation pool'],
  series: [{ name: 'Share of GDP', data: [31, 12, 10, 9.5, 0.5] }],
  ordinal: 'teal', unit: '%', dp: 1,
  foot: 'Each stage is a share of GDP, not of the stage above. Physical assets absorb about 13 percentage points of gross savings; deposits take 54% of financial assets.'
};

D.finAssets = {
  labels: ['India', 'North America'],
  series: [
    { name: 'Deposits', data: [54, 12] },
    { name: 'Securities', data: [13, 59] },
    { name: 'Insurance and pensions', data: [33, 29] }
  ], unit: '%', dp: 0,
  foot: 'The two regions the source gives in full. India is close to the inverse of North America.'
};

D.riskCapitalGdp = {
  labels: ['India', 'United States'],
  series: [
    { name: 'Public markets', data: [9.5, 190] },
    { name: 'Private markets', data: [0.5, 17] }
  ], unit: '% of GDP', dp: 1, log: true,
  foot: "India and the United States are the two countries for which the source gives a public/private split. India's household securities pool is ~10% of GDP against ~207% in the US."
};

D.privateSources = {
  labels: ['Individuals, HNIs and family offices', 'Government funds of funds',
    'Corporates and others', 'Insurers', 'EPFO and NPS'],
  series: [{ name: 'Domestic private risk capital, FY26', data: [126, 24.3, 29.7, 1.0, 0] }],
  ordinal: 'rust', unit: '₹ thousand crore', shortUnit: '₹k cr', dp: 1
};

D.whoControls = {
  head: ['Sector', 'Foreign share', 'Control', 'The referee'],
  align: ['', 'num', '', ''],
  rows: [
    ['Leading hospital platforms', '~75–80%', 'Foreign-controlled', 'None'],
    ['Formal schooling platforms', '~75%', 'Foreign-controlled', 'None'],
    ['Diagnostics', 'Minority', 'Domestic listed champions', 'Low capital intensity'],
    ['Banks', '~40–44% owned', 'Domestically controlled', 'RBI 74% cap + fit-and-proper']
  ],
  foot: 'The distributional problem is foreign control in the absence of a referee, not foreign capital as such.'
};

/* The map of saving and capital. It is a map, not an exhibit: it carries no
   figure of its own, only the figures its own exhibits publish, and it says
   plainly where the dashboard has nothing yet. Every branch that is populated
   links to the exhibit that populates it, so the structure and the evidence
   are never two different documents. */
D.savingTree = {
  groups: [
    {
      head: 'Saving — where it comes from',
      sub: 'The national accounts recognise four saving sectors and one external source. The domestic figures are read live from MoSPI on its current 2022-23 base, for 2024-25.',
      roots: [
        { n: 'Domestic saving', card: 'saving/@saving-sector-now', v: '34.7% of GDP, 2024-25',
          kids: [
            { n: 'Households, including unincorporated business', card: 'saving/@saving-sector', v: '21.5% of GDP',
              kids: [
                { n: 'In financial assets', card: 'saving/@hh-financial', v: '₹34.31 lakh crore gross, 2023-24' },
                { n: 'Net of what households borrow', card: 'saving/@hh-financial', v: '₹15.52 lakh crore' },
                { n: 'What the financial half is held in', card: 'saving/@fin-assets', v: 'deposits 54%', est: true },
                { n: 'In physical assets — housing and gold', card: 'saving/@savings-mix', v: '71% of household saving', est: true }
              ] },
            { n: 'Private corporate', card: 'saving/@saving-sector', v: '10.2% of GDP' },
            { n: 'Public corporate', card: 'saving/@saving-sector', v: '3.3% of GDP' },
            { n: 'General government', card: 'saving/@saving-sector', v: '−0.3% of GDP' }
          ] },
        { n: 'Foreign saving',
          kids: [
            { n: 'Foreign direct investment, net', card: 'saving/@fdi-flows', v: '$6.9bn, 2025-26' },
            { n: 'Foreign portfolio investment, net', card: 'saving/@fpi-flows', v: '−$19.7bn equity, 2025-26' }
          ] }
      ]
    },
    {
      head: 'Capital — how saving reaches someone who uses it',
      sub: 'The same pool, cut four ways. A rupee of saving has an instrument, a market, an intermediary and a tenor, and the four cuts are not alternatives to one another.',
      roots: [
        { n: 'By instrument',
          kids: [
            { n: 'Debt — corporate bonds, mostly privately placed', card: 'capital/@primary-mix', v: '₹9.0 lakh crore, 2025-26' },
            { n: 'Equity — all primary-market routes', card: 'capital/@primary-mix', v: '₹4.5 lakh crore, 2025-26' }
          ] },
        { n: 'By market',
          kids: [
            { n: 'Public — what firms raised in the markets', card: 'capital/@ipo-split' },
            { n: 'Public — what the listed market is worth', card: 'capital/@market-value', v: '₹412 lakh crore' },
            { n: 'Private — registered private funds', card: 'capital/@aif-stock', v: '₹7.50 lakh crore invested' }
          ] },
        { n: 'By intermediary',
          kids: [
            { n: 'Banks', gap: 'No exhibit yet' },
            { n: 'Private funds — venture, private equity, private credit', card: 'capital/@aif-stock' },
            { n: 'Who supplies the private money', card: 'capital/@private-sources' }
          ] },
        { n: 'By tenor',
          kids: [
            { n: 'Short', gap: 'No exhibit yet' },
            { n: 'Long', gap: 'No exhibit yet' }
          ] },
        { n: 'Risk capital',
          kids: [
            { n: 'Public equity — new money for the firm', card: 'capital/@ipo-split', v: '₹0.81 lakh crore, Apr–Oct 2026' },
            { n: 'Private equity and private credit — Category II', card: 'capital/@aif-stock', v: '₹13.91 lakh crore committed' },
            { n: 'Venture capital — registered in India', card: 'capital/@aif-trend', v: '₹0.73 lakh crore committed' },
            { n: 'Venture capital raised from abroad', gap: 'Not in any Indian return' }
          ] }
      ]
    }
  ],
  foot: 'A branch marked <b>no exhibit yet</b> is a gap in this dashboard, not a gap in the statistics: in most cases the figures exist and have not been read in. <b>Not in any Indian return</b> is the other kind — a quantity no official source measures. Figures marked <i>est.</i> come from compiled industry estimates rather than from an official series, and the exhibit they link to says so.'
};

/* --------------------------------------------- 06b SAVING AND RISK CAPITAL
   Official figures — SEBI on private funds and the primary market, the RBI
   Handbook on foreign investment, market value and household balance sheets,
   NSDL on portfolio flows — taken from the India Policy Vitals compilation at
   https://sachindrasahu.github.io/india-policy-vitals/capital-markets/
   (built 21 December 2026), which reads each official table and publishes the
   workings. Each card names the originating source as well as the
   compilation, so a reader can check either. */

D.aifStock = {
  labels: ['Category I|venture, social, infrastructure', 'Category II|private equity and private credit', 'Category III|hedge-fund strategies'],
  series: [
    { name: 'Commitments raised', data: [1.17, 13.91, 3.61] },
    { name: 'Funds raised', data: [0.64, 4.94, 2.4] },
    { name: 'Investments made', data: [0.52, 4.48, 2.51] },
  ], unit: '₹ lakh crore', dp: 2,
  foot: 'As at Sep 2026, cumulative since 2012. The three categories sum to the published totals of 18.68, 7.99 and 7.5 lakh crore. Within Category I, funds registered as venture capital account for 0.73 lakh crore of commitments, 0.43 raised and 0.36 invested. Much of the venture money in Indian start-ups comes from funds based abroad and is not registered here, so this is the domestic registered pool, not the whole of it.'
};

D.aifTotal = {
  labels: ['2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
  series: [
    { name: 'Commitments raised', data: [0.01, 0.13, 0.23, 0.39, 0.84, 1.65, 2.82, 3.7, 4.51, 6.41, 8.34, 11.35, 13.49, 16.94] },
    { name: 'Funds raised', data: [0.01, 0.04, 0.1, 0.23, 0.41, 0.85, 1.34, 1.87, 2.3, 3.14, 3.66, 4.52, 5.63, 7.03] },
    { name: 'Investments made', data: [0, 0.03, 0.07, 0.18, 0.35, 0.61, 1.1, 1.53, 2, 2.84, 3.38, 4.07, 5.38, 6.76] },
  ], unit: '₹ lakh crore', dp: 2
};

D.aifCat1 = {
  labels: ['2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
  series: [
    { name: 'Commitments raised', data: [0, 0.06, 0.09, 0.11, 0.21, 0.28, 0.34, 0.39, 0.45, 0.53, 0.59, 0.77, 0.89, 1.05] },
    { name: 'Funds raised', data: [0, 0, 0.02, 0.04, 0.08, 0.11, 0.14, 0.18, 0.24, 0.29, 0.28, 0.41, 0.49, 0.59] },
    { name: 'Investments made', data: [0, 0, 0.01, 0.03, 0.06, 0.08, 0.11, 0.15, 0.19, 0.24, 0.24, 0.33, 0.43, 0.51] },
  ], unit: '₹ lakh crore', dp: 2
};

D.aifCat2 = {
  labels: ['2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
  series: [
    { name: 'Commitments raised', data: [0.01, 0.06, 0.12, 0.24, 0.52, 1.06, 2.05, 2.82, 3.57, 5.19, 6.94, 9.13, 10.3, 12.74] },
    { name: 'Funds raised', data: [0, 0.03, 0.06, 0.15, 0.25, 0.5, 0.84, 1.25, 1.62, 2.23, 2.66, 3.21, 3.67, 4.44] },
    { name: 'Investments made', data: [0, 0.02, 0.05, 0.12, 0.21, 0.34, 0.68, 1.01, 1.4, 1.99, 2.43, 2.76, 3.32, 4.13] },
  ], unit: '₹ lakh crore', dp: 2
};

D.aifCat3 = {
  labels: ['2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
  series: [
    { name: 'Commitments raised', data: [0, 0.01, 0.02, 0.04, 0.12, 0.31, 0.43, 0.49, 0.5, 0.69, 0.81, 1.45, 2.3, 3.15] },
    { name: 'Funds raised', data: [0, 0.01, 0.02, 0.04, 0.08, 0.24, 0.37, 0.44, 0.44, 0.61, 0.71, 0.9, 1.47, 2] },
    { name: 'Investments made', data: [0, 0, 0.02, 0.04, 0.08, 0.19, 0.31, 0.37, 0.42, 0.61, 0.71, 0.98, 1.63, 2.13] },
  ], unit: '₹ lakh crore', dp: 2
};

D.aifVc = {
  labels: ['2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
  series: [
    { name: 'Commitments raised', data: [0, 0, 0.01, 0.03, 0.13, 0.17, 0.2, 0.25, 0.28, 0.37, 0.42, 0.53, 0.62, 0.74] },
    { name: 'Funds raised', data: [0, 0, 0, 0.01, 0.03, 0.04, 0.06, 0.1, 0.13, 0.19, 0.22, 0.3, 0.37, 0.45] },
    { name: 'Investments made', data: [0, 0, 0, 0.01, 0.02, 0.03, 0.05, 0.07, 0.1, 0.16, 0.19, 0.25, 0.32, 0.39] },
  ], unit: '₹ lakh crore', dp: 2
};

D.ipoSplit = {
  labels: ['22-23', '23-24', '24-25', '25-26', '26-27|Apr\u2013Oct'],
  series: [
    { name: 'New money for the firm', data: [16.5, 34.5, 66.7, 78.9, 80.6] },
    { name: 'Paid to selling shareholders', data: [38.3, 33.4, 105.6, 109.7, 64.6] },
  ], unit: '₹ thousand crore', dp: 1,
  foot: 'Main board and SME boards together. The last column is (Apr to Oct) only, not a full year.'
};

D.primaryMix = {
  head: ['Route', '22-23', '23-24', '24-25', '25-26', '26-27 Apr–Oct'],
  align: ['', 'num', 'num', 'num', 'num', 'num'],
  rows: [
    ['IPO: new money for the firm', '0.16', '0.35', '0.67', '0.79', '0.81'],
    ['IPO: paid to selling shareholders', '0.38', '0.33', '1.06', '1.10', '0.65'],
    ['Follow-on public offers', '0.04', '0.00', '0.18', '0.00', '0.00'],
    ['Rights issues', '0.07', '0.15', '0.20', '0.46', '0.05'],
    ['Preferential allotments', '0.84', '0.45', '0.84', '1.48', '1.56'],
    ['Qualified institutional placements', '0.08', '0.69', '1.36', '0.68', '0.69'],
    ['Corporate bonds, mostly privately placed', '7.54', '8.38', '9.87', '9.00', '5.05'],
  ],
  foot: '₹ lakh crore. The last column is (Apr to Oct) only. Offers for sale through the stock exchange are published on a different definition and are not added in.'
};

D.mcapTrend = {
  labels: ['04-05', '05-06', '06-07', '07-08', '08-09', '09-10', '10-11', '11-12', '12-13', '13-14', '14-15', '15-16', '16-17', '17-18', '18-19', '19-20', '20-21', '21-22', '22-23', '23-24', '24-25', '25-26'],
  series: [{ name: 'Market capitalisation, BSE', data: [16.98, 30.22, 35.45, 51.38, 30.86, 61.66, 68.39, 62.15, 63.88, 74.15, 101.49, 94.75, 121.55, 142.25, 151.09, 113.49, 204.31, 264.07, 258.2, 386.97, 412.88, 412.41] }],
  unit: '₹ lakh crore', dp: 0
};

D.marketPe = {
  labels: ['21-22', '22-23', '23-24', '24-25', '25-26'],
  series: [{ name: 'Price-earnings ratio, BSE Sensex', data: [29.53, 22.91, 24.1, 23.2, 22.71] }],
  unit: '', dp: 1
};

D.fdiFlows = {
  labels: ['04-05', '05-06', '06-07', '07-08', '08-09', '09-10', '10-11', '11-12', '12-13', '13-14', '14-15', '15-16', '16-17', '17-18', '18-19', '19-20', '20-21', '21-22', '22-23', '23-24', '24-25', '25-26'],
  series: [
    { name: 'Gross inflows', data: [6.1, 9, 22.8, 34.8, 41.9, 37.7, 36, 46.6, 34.3, 36, 45.1, 55.6, 60.2, 61, 62, 74.4, 82, 84.8, 71.4, 71.3, 80.6, 94.8] },
    { name: 'Repatriation and disinvestment', data: [0.1, 0.1, 0.1, 0.1, 0.2, 4.6, 7, 13.6, 7.3, 5.3, 9.9, 10.7, 18, 21.5, 18.7, 18.4, 27, 28.6, 29.3, 44.5, 51.5, 54] },
    { name: 'Outward investment by Indian firms', data: [2.3, 5.9, 15, 18.8, 19.4, 15.1, 17.2, 10.9, 7.1, 9.2, 4, 8.9, 6.6, 9.1, 12.6, 13, 11, 17.6, 14, 16.7, 28.2, 33.8] },
    { name: 'Net FDI', data: [3.7, 3, 7.7, 15.9, 22.4, 18, 11.8, 22.1, 19.8, 21.6, 31.3, 36, 35.6, 30.3, 30.7, 43, 44, 38.6, 28, 10.2, 1, 6.9] },
  ], unit: '$bn', dp: 1,
  foot: 'Gross inflows less repatriation gives direct investment to India; less outward investment by Indian firms, that gives net FDI. Net FDI falls to $1.0bn in 2024-25, the lowest in the series, in the same year gross inflows reach $80.6bn.'
};

D.fpiFlows = {
  labels: ['10-11', '11-12', '12-13', '13-14', '14-15', '15-16', '16-17', '17-18', '18-19', '19-20', '20-21', '21-22', '22-23', '23-24', '24-25', '25-26', '26-27|to Nov'],
  series: [
    { name: 'Equity', data: [24.29, 9.01, 25.83, 13.44, 18.37, -2.01, 8.46, 3.96, 0.12, 1.29, 37.03, -18.47, -5.11, 25.27, -14.63, -19.69, -0.52] },
    { name: 'Debt', data: [7.93, 9.92, 5.21, -4.57, 27.32, -0.51, -0.87, 18.5, -6.13, -5.43, -2.22, 1.98, -0.37, 14.23, 16.86, 2.84, 5.58] },
  ], unit: '$bn', dp: 1,
  foot: 'Net purchases less sales. The last column is 2026-27 to Nov 2026 only. A third, much smaller, category covering hybrid instruments is left out; it has never exceeded $1.6bn in a year.'
};

D.hhFinancial = {
  labels: ['08-09', '09-10', '10-11', '11-12', '12-13', '13-14', '14-15', '15-16', '16-17', '17-18', '18-19', '19-20', '20-21', '21-22', '22-23', '23-24'],
  series: [
    { name: 'Gross financial assets', data: [7.27, 9.9, 10.8, 9.33, 10.64, 11.91, 12.57, 14.96, 16.15, 20.56, 22.64, 23.25, 30.67, 26.12, 29.28, 34.31] },
    { name: 'Financial liabilities', data: [1.64, 2.03, 2.78, 2.9, 3.3, 3.59, 3.77, 3.85, 4.69, 7.51, 7.71, 7.75, 7.37, 8.99, 15.96, 18.79] },
    { name: 'Net financial saving', data: [5.63, 7.86, 8.02, 6.43, 7.34, 8.32, 8.8, 11.11, 11.46, 13.06, 14.92, 15.5, 23.3, 17.13, 13.31, 15.52] },
  ], unit: '₹ lakh crore', dp: 2,
  foot: 'Flows in the year, not stocks. Net financial saving is gross assets less liabilities, and it falls to 13.31 lakh crore in 2022-23 while gross assets rise: the fall is borrowing, not a fall in saving. The 2023-24 liabilities include the merger of a large housing finance company into a bank, which moves lending between categories.'
};

/* --------------------------------------------------------- 07 SYNTHESIS */

D.chain = {
  demand: [
    { tier: 'Surface', name: 'Investment strike', note: "Firms won't build capacity at 11–12% of GDP." },
    { tier: 'Because', name: 'Thin, narrow demand', note: 'Shallow, top-heavy, debt-financed consumption.' },
    { tier: 'Because', name: 'Too few good jobs', note: 'Stalled industrialisation; gig work over factory work.' },
    { tier: 'Root', name: 'Human capital and state capacity', note: 'Under-equipped workforce, weak delivery.' }
  ],
  cost: [
    { tier: 'Surface', name: 'Cost disability', note: '10–20% net manufacturing cost gap versus peers.' },
    { tier: 'Because', name: 'Dear capital, land and power', note: 'Policy-made wedges in fuel, land, power, credit.' },
    { tier: 'Because', name: 'Shallow capital pipe', note: '77% of wealth in physical assets → 5.3% financial saving → 55% credit/GDP.' },
    { tier: 'Root', name: 'Human capital and state capacity', note: 'Weak rule of law on land and contracts; thin financial system.' }
  ]
};

D.scorecard = {
  head: ['Claim', 'Exhibits that bear on it', 'How far they settle it'],
  align: ['', '', ''],
  rows: [
    ['Narrow consuming class / pyramid', 'Blume, Bijapurkar, WIL and PRICE-Tata all converge on ~140M', 'strong|Strongly supported'],
    ['"Aggregate demand problem"', "True — but consumption is 61% of GDP; it's distribution and fragility, not share", 'part|Restate'],
    ['Muted private investment', 'Flat 11–12% for 15 years; financialisation; capex at a 20-year low', 'strong|Strongly supported'],
    ['Lack of dynamism / low R&D', '0.64% of GDP; business funds ~⅓; 2% of profit reinvested', 'strong|Strongly supported'],
    ['Business concentration', 'Real (top-20 = 80% of profit) but largely a result of formalisation', 'part|Symptom > cause'],
    ['Cost-structure constraint', 'Real in capital, fuel, land and compliance; not in corporate tax, wages or logistics', 'part|Real in parts'],
    ['Exports a spent force', 'Goods hatch closing; services exports at record highs but do not broaden the base', 'part|Half-right'],
    ['Wage growth is poor in low-tier jobs only', 'Inverted: real salaried earnings fell in 8 of 10 deciles; casual rose in all 10', 'weak|Tiers inverted'],
    ['Human capital and state capacity as root', "~50% of Grade 5 can't read Grade 2; productivity flat despite long hours", 'strong|Strongly supported']
  ]
};

D.levers = {
  xName: 'Implementation difficulty  (easier → harder)',
  yName: 'Breadth and depth of impact  (lower → higher)',
  points: [
    { x: 3.0, y: 4.0, label: 'GST rates', group: 0 },
    { x: 4.0, y: 5.2, label: 'Deregulate', group: 0 },
    { x: 5.0, y: 5.9, label: 'Bond market', group: 1 },
    { x: 5.8, y: 6.6, label: 'Tariffs / duties', group: 1 },
    { x: 8.5, y: 4.4, label: 'Fuel → GST', group: 1 },
    { x: 8.7, y: 5.9, label: 'Power / DISCOM', group: 1 },
    { x: 7.6, y: 7.4, label: 'Land / FSI', group: 2 },
    { x: 6.0, y: 7.6, label: 'R&D + competition', group: 2 },
    { x: 5.7, y: 9.2, label: 'Foundational learning', group: 2 },
    { x: 8.4, y: 8.6, label: 'Jobs + female LFPR', group: 2 },
    { x: 9.8, y: 9.9, label: 'State capacity', group: 2 }
  ],
  groups: ['Near-term', 'Medium', 'Structural']
};

D.leverTable = {
  head: ['Constraint', 'Policy lever(s)', 'Horizon', 'Key trade-off'],
  align: ['', '', '', ''],
  rows: [
    ['Thin, narrow demand', 'Labour-intensive jobs, urbanisation, female participation, skilling; transfers as a bridge', 'Structural', 'Slow; transfers-vs-investment debate'],
    ['Cost of capital', 'Deepen the corporate-bond market; banking reform; ease MSME credit', 'Medium', 'Needs institutional depth'],
    ['Fuel costs', 'Bring petroleum into GST; rationalise excise', 'Medium', 'States guard the revenue'],
    ['Land valuations', 'Liberalise FSI and zoning; digitise land records; monetise public land', 'Structural', 'Land is a state subject; politically fraught'],
    ['Power distortion', 'DISCOM reform; unwind cross-subsidy via direct transfers', 'Medium', 'Farm and household tariff politics'],
    ['Compliance burden', 'Deregulate, decriminalise, scrap size-dependent thresholds', 'Near-term', 'Feasible, but needs a sustained drive'],
    ['Export competitiveness', 'Cut tariffs, fix inverted duties, trade deals; manage the real exchange rate', 'Medium', 'External tariff walls are exogenous'],
    ['Muted private investment', 'Revive demand and policy certainty; public capex as a bridge', 'Medium', "Follows demand — can't be ordered up"],
    ['Jobless profits (K-shape)', 'Formal, labour-intensive job creation; skilling', 'Structural', 'Hard to lever directly'],
    ['Enforceability gap', 'Extend a wage floor to platform and intermediated work; portable social security', 'Medium', 'Two-thirds of workers sit below any statutory threshold'],
    ['Low R&D / dynamism', 'R&D incentives, university–industry links, competition and export discipline', 'Structural', 'Needs market size and competition, not just subsidy'],
    ['Savings and capital pipe', 'Pension reform; let EPFO, NPS and insurers into private markets; deepen the bond market', 'Medium', 'Preference for property and gold is slow to shift'],
    ['Business concentration', 'Competition-commission vigour; back the missing middle; ease entry and exit', 'Medium', 'Partly a symptom; heavy-handed antitrust is risky'],
    ['Inequality', 'Progressive taxation; public goods; quality schooling and health', 'Structural', 'Redistribution-vs-growth debate'],
    ['Human capital and state capacity', 'Foundational learning (FLN/NEP); health; administrative and fiscal-capacity reform', 'Binding', 'The meta-lever — everything above depends on it']
  ]
};

/* ------------------------------------------------- 10 FISCAL FEDERALISM */

D.fcGtr = {
  labels: ['2010-11', '2011-12', '2012-13', '2013-14', '2014-15', '2015-16', '2016-17', '2017-18',
    '2018-19', '2019-20', '2020-21', '2021-22', '2022-23', '2023-24', '2024-25', '2025-26'],
  series: [
    { name: 'Tax devolution', data: [27.7, 28.8, 28.1, 27.9, 27.1, 34.8, 35.4, 31.5, 35.9, 32.4, 29.4, 32.6, 31.1, 32.6,
      33.9, 33.3] },
    { name: 'Devolution plus Finance Commission grants', data: [31.7, 33.7, 32.5, 32.6, 32.2, 40.6, 41.0, 36.3, 40.4, 38.6, 38.5, 40.3, 36.8, 36.9,
      37.3, 36.4] }
  ], unit: '%', dp: 1,
  foot: 'The last two years are the revised and the budget estimate. The step up in 2015-16 is the Fourteenth Commission raising the share of the divisible pool from 32 to 42 per cent; the drift down after it is the pool itself shrinking as a share of gross tax revenue.'
};

D.poolShare = {
  labels: ['Thirteenth Commission|2010-11 to 2014-15', 'Fourteenth Commission|2015-16 to 2019-20',
    'Fifteenth Commission|2020-21 to 2025-26'],
  series: [{ name: 'Divisible pool', data: [89.2, 82.1, 78.3] }],
  unit: '%', dp: 1,
  foot: 'Award-period averages. The divisible pool is Union taxes less the taxes of the union territories, less cesses and surcharges, less the cost of collection. What is not in the pool is not shared at any percentage.'
};

D.outsidePool = {
  labels: ['Cesses on excise|fuel and farm', 'Health and Education|Cess',
    'Surcharge on|corporation tax', 'Surcharge on|personal income tax',
    'Agriculture cess|on imports', 'Social Welfare|Surcharge, customs',
    'National Security Cess', 'National Calamity|Contingent Duty'],
  series: [{ name: '2026-27 budget estimate', data: [118.6, 100.0, 90.0, 79.0, 30.0, 18.1, 14.0, 10.9] }],
  ordinal: 'rust', unit: '₹ thousand crore', shortUnit: '₹k cr', dp: 1,
  foot: 'In full: the excise cesses are those on motor spirit and diesel, on agriculture infrastructure and on crude oil; the Health and Education Cess is levied on both corporation tax and personal income tax; the agriculture cess on imports is the Agriculture Infrastructure and Development Cess. The eight heads together come to ₹4.61 lakh crore, against gross tax revenue of ₹44.04 lakh crore — a tenth of the Union\'s tax take, raised outside the pool that is divided with the states. The National Security Cess is new: nothing in 2024-25, ₹2,330 crore in the revised estimate for 2025-26, ₹14,000 crore budgeted for 2026-27. It is levied on pan masala and whatever else the Union notifies.'
};

D.fcWeights = {
  labels: ['Per capita income|distance', 'Population (2011)', 'Area', 'Forest and ecology',
    'Demographic|performance', 'Contribution|to GDP', 'Tax and|fiscal effort'],
  series: [
    { name: 'Fifteenth Commission, 2021-26', data: [45, 15, 15, 10, 12.5, 0, 2.5] },
    { name: 'Sixteenth Commission, 2026-31', data: [42.5, 17.5, 10, 10, 10, 10, 0] }
  ], unit: '%', dp: 1,
  foot: 'Each column sums to 100. Contribution to GDP is new — the first criterion in the history of the Finance Commissions that rewards a state for being large rather than for being poor, populous or forested.'
};

D.fcShares = {
  labels: ['Uttar Pradesh', 'Bihar', 'Madhya Pradesh', 'West Bengal', 'Maharashtra', 'Rajasthan',
    'Odisha', 'Andhra Pradesh', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Jharkhand',
    'Chhattisgarh', 'Assam', 'Kerala', 'Telangana', 'Punjab', 'Haryana',
    'Arunachal Pradesh', 'Uttarakhand', 'Himachal Pradesh', 'Tripura', 'Meghalaya',
    'Manipur', 'Mizoram', 'Nagaland', 'Goa', 'Sikkim'],
  series: [{ name: 'Share of the states\' pool, 2026-31',
    data: [17.619, 9.948, 7.347, 7.215, 6.441, 5.926, 4.42, 4.217, 4.131, 4.097, 3.755, 3.357,
      3.304, 3.258, 2.382, 2.174, 1.996, 1.361, 1.354, 1.141, 0.914, 0.641, 0.631, 0.626,
      0.564, 0.481, 0.365, 0.335] }],
  ordinal: 'teal', unit: '%', dp: 3,
  foot: 'Shares of the 41 per cent that goes to the states, not of all Union tax revenue. The twenty-eight shares sum to 100.'
};

D.fcShift = {
  labels: ['Karnataka', 'Kerala', 'Gujarat', 'Haryana', 'Punjab', 'Andhra Pradesh', 'Assam',
    'Maharashtra', 'Himachal Pradesh', 'Telangana', 'Mizoram', 'Jharkhand', 'Uttarakhand',
    'Tamil Nadu', 'Goa', 'Sikkim', 'Tripura', 'Nagaland', 'Manipur', 'Rajasthan',
    'Chhattisgarh', 'Odisha', 'Bihar', 'Meghalaya', 'West Bengal', 'Uttar Pradesh',
    'Arunachal Pradesh', 'Madhya Pradesh'],
  series: [{ name: 'Change in share', data: [0.481, 0.452, 0.275, 0.271, 0.186, 0.167, 0.128, 0.121, 0.084, 0.074, 0.064, 0.047,
      0.021, 0.017, -0.025, -0.055, -0.069, -0.089, -0.094, -0.104, -0.106, -0.11, -0.112,
      -0.139, -0.305, -0.321, -0.406, -0.503] }],
  unit: 'pp', dp: 3, noValueLabels: true,
  foot: 'The Fifteenth Commission\'s shares are published to two decimals and the Sixteenth\'s to three, so each difference carries about half a thousandth of a percentage point of rounding. Jammu and Kashmir is excluded from both: it ceased to be a state in 2019.'
};

D.transferMix = {
  labels: ['Tax devolution|untied', 'Centrally sponsored|and other schemes',
    'Loans and other|assistance', 'Finance Commission|grants', 'Delhi and Puducherry'],
  series: [{ name: '2026-27 budget estimate', data: [15.26, 6.09, 2.79, 1.29, 0.77] }],
  ordinal: 'rust', unit: '₹ lakh crore', shortUnit: '₹L cr', dp: 2,
  foot: 'Centrally sponsored and other schemes covers both the centrally sponsored schemes, which a state part-funds, and the central sector schemes it does not. The five heads of the Budget\'s own statement of transfers, which together come to ₹26.2 lakh crore (₹26,20,769 crore as published; the rounded figures here sum to ₹26.20). Loans and other assistance is mostly the ₹1.85 lakh crore of fifty-year interest-free loans for capital investment, which a state may spend only on what the Union approves.'
};

D.fcGrantsPurpose = {
  labels: ['Rural local bodies', 'Urban local bodies|basic component', 'State Disaster|Response Fund',
    'Urban local bodies|special infrastructure', 'State Disaster|Mitigation Fund',
    'Urban local bodies|urbanisation premium', 'Shared municipal|services', 'Health sector',
    'Post-devolution|revenue deficit'],
  series: [
    { name: '2025-26 revised', data: [54.314, 26.023, 24.257, 0, 9.258, 0, 0.225, 25.171, 13.705] },
    { name: '2026-27 budget', data: [55.909, 37.272, 22.574, 6.0, 5.642, 2.0, 0, 0, 0] }
  ], unit: '₹ thousand crore', shortUnit: '₹k cr', dp: 1,
  foot: 'Each column sums to its published total: ₹1.53 lakh crore for 2025-26 revised, ₹1.29 lakh crore for 2026-27. The two heads that fall to nothing are the ones the Sixteenth Commission declined to recommend.'
};

D.ownTaxStates = {
  labels: ['Goa', 'Telangana', 'Chhattisgarh', 'Uttar Pradesh', 'Maharashtra',
    'Arunachal Pradesh', 'Odisha', 'Madhya Pradesh', 'Haryana', 'Gujarat', 'Tamil Nadu',
    'Kerala', 'Rajasthan', 'Karnataka', 'Punjab', 'Uttarakhand', 'Andhra Pradesh',
    'Meghalaya', 'Jharkhand', 'Bihar', 'Himachal Pradesh', 'Assam', 'West Bengal',
    'Tripura', 'Nagaland', 'Sikkim', 'Mizoram', 'Manipur'],
  series: [{ name: 'Own tax revenue, 2023-24',
    data: [8.9, 7.7, 7.6, 7.6, 7.4, 7.3, 7.0, 7.0, 6.8, 6.7, 6.6, 6.5, 6.4, 6.3, 6.2, 6.1, 6.1,
      6.1, 6.0, 5.6, 5.6, 5.6, 5.4, 4.2, 3.9, 3.8, 3.7, 2.8] }],
  ordinal: 'ochre', unit: '%', dp: 1,
  baseline: 6.2, baselineName: 'All states',
  foot: 'Own tax revenue is what a state raises under its own powers — state GST, excise on liquor, stamp duty, vehicle and electricity taxes. All states together raised 6.2 per cent of their output in 2023-24, against 6.3 per cent in 2011-12.'
};
