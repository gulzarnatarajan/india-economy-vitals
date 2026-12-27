/* ==========================================================================
   India Vitals — card registry
   A card is written ONCE here and arranged by any number of views.
   To add one: add its data to data.js, then add an entry below, then put its
   id in a view's parts in views.js. Nothing else needs to change.

   Fields
     kind    chart | table | kpis | chain | doors | chips | gaps | prose
     title   the exhibit's own heading
     sub     one line on what is plotted
     flags   PUBLISHED | DERIVED | ESTIMATED | INDUSTRY   (provenance)
     legend  [[label, colour-token]] — omit for a single series
     source  the source line, always present
     read    the reading: what the exhibit says. Optional.
     wide    true to span both columns
   ========================================================================== */

const CARDS = {};
const C = (id, def) => { CARDS[id] = def; };

const L = {  // legend shorthands
  cat: (...names) => names.map((n, i) => [n, 'c' + (i + 1)]),
  indiaPeers: [['India', 'c1'], ['Peers', 'ctx']],
  dash: (n) => [[n, 'dash']]
};

/* ====================================================== 01 THE NARROW BASE */

C('pyramid', {
  kind: 'chart', form: 'stack', data: 'pyramid', height: '',
  title: 'Population and spending power are mirror images',
  sub: 'Share of population against share of discretionary (non-essential) spending, by income tier.',
  flags: ['INDUSTRY'],
  legend: L.cat('India1 · consuming class', 'India2 · aspirant class', 'India3 · subsistence base'),
  source: 'Blume Ventures, <i>Indus Valley Annual Report 2025</i> (India1/2/3 framework and discretionary-spend shares); Rama Bijapurkar, <i>Lilliput Land</i> (2023) for cross-validation of the income-tier cuts.',
  read: 'The consuming class that anchors private demand is small and getting <em>deeper</em>, not wider. A tier holding 10% of the population takes two-thirds of discretionary spending; the 67% at the base take 3%.'
});

C('markers', {
  kind: 'chart', form: 'hbar', data: 'markers', height: 'xtall', phone: 'xxtall', wide: true,
  title: 'The "Rule of 30" in independent markers',
  sub: 'Penetration as a share of population, or of households where indicated. Sorted from the deepest constraint upward.',
  flags: ['PUBLISHED'],
  legend: [['Aspirational discretionary', 'c1'], ['Transitional', 'c3'], ['Cheap utility — not consuming-class', 'ctx']],
  source: 'NFHS-5 (household appliances); BEE India Cooling Action Plan 2024 (air conditioners); Bain, <i>How India Shops Online</i> (e-commerce); RBI Payment System Indicators (credit cards); CBDT (income-tax filing and liability); MEA (passports); DGCA (air travel); Ministry of Tourism (outbound trips); DataReportal / Kepios 2025 (digital).',
  read: 'Whichever marker you pick — cars 8%, air conditioners 13%, passports ~10%, income-tax payers 1.5–3%, credit cards 4.6%, foreign trips 2% — the consuming class lands at about a tenth of households or fewer. Smartphones and the internet are far broader because they are cheap utilities: penetration there does not imply consuming-class membership.'
});

C('tiers', {
  kind: 'table', data: 'tiers',
  title: 'The India1 / India2 / India3 framework',
  sub: 'Each tier set against the country it resembles on income.',
  flags: ['INDUSTRY'],
  source: 'Blume Ventures, <i>Indus Valley Annual Report 2025</i>. Bijapurkar\'s separate cut agrees: 93% of households consume under ~$5,700 a year; nearly 90% have effectively no discretionary budget.'
});

C('middle-class', {
  kind: 'table', data: 'middleClass', wide: true,
  title: 'Why the size of India\'s middle class varies twentyfold',
  sub: 'Same country, same data, six definitions — and a 20× spread.',
  flags: ['PUBLISHED'],
  source: 'Ministry of Finance (income-tax filer data, 2012); McKinsey Global Institute, <i>The Bird of Gold</i> (2007); Blume Ventures, <i>Indus Valley 2025</i>; Rama Bijapurkar, <i>Lilliput Land</i> (2023); PRICE / Tata Sons, <i>The Rise of India\'s Middle Class</i> (2021 and the 2031 projection); Krishnan &amp; Hatekar, <i>EPW</i> (2016).',
  read: 'Investors, governments and brands are not arguing about facts; they are arguing about definitions — and the choice steers billions of dollars of decisions. The lowest figure defines membership by tax compliance, the highest by daily spend just above poverty. Neither is wrong; they answer different questions.'
});

C('asymmetry', {
  kind: 'chart', form: 'hbar', data: 'asymmetry',
  title: 'The top 100 cities hold a fifth of the people and half the surplus',
  sub: 'Share of India-wide totals held by the top 100 cities, 2025-26.',
  flags: ['INDUSTRY'],
  legend: [['Share of India-wide total', 'c1'], ['Population baseline (19%)', 'dash']],
  source: 'PRICE / Tata Sons, <i>The Many Urban Indias</i>, July 2026; ICE 360° Household Survey 2025-26; 282 million people covered.',
  read: 'The standard optimistic case assumes a large middle India outside the top-100 cities waiting to be lifted into the consuming class. PRICE\'s own data shows those cities have already absorbed almost half of national surplus at 19% of the population. The surplus-generating layer is essentially urban, and already fully contained.'
});

C('tier-savings', {
  kind: 'chart', form: 'bar', data: 'tierSavings',
  title: 'Household savings by city tier',
  sub: 'Average annual household savings, 2025-26.',
  flags: ['INDUSTRY'],
  source: 'PRICE / Tata Sons, <i>The Many Urban Indias</i> (July 2026); ICE 360° Household Survey 2025-26.'
});

C('tier-stress', {
  kind: 'chart', form: 'bar', data: 'tierOver',
  title: 'Financially overstretched households',
  sub: 'Share of each tier\'s households that struggle to meet routine or unexpected costs.',
  flags: ['INDUSTRY'],
  source: 'PRICE / Tata Sons, <i>The Many Urban Indias</i> (July 2026). "Overstretched" = households reporting difficulty meeting routine or unexpected costs.',
  read: 'Note the reversal at the bottom: Frontier cities save marginally more than Breakout cities in percentage terms but carry the highest financial-stress rate. The tier is running close to the edge.'
});

C('price-tiers', {
  kind: 'table', data: 'priceTiers', wide: true,
  title: 'The four urban Indias',
  sub: 'PRICE\'s own city-tier framework, with the metrics that matter for consumption capacity.',
  flags: ['INDUSTRY'],
  source: 'PRICE / Tata Sons, <i>The Many Urban Indias</i> (July 2026); ICE 360° Household Survey 2025-26 (282 million people across 100 cities).',
  read: 'Even within the Big Six, PRICE reports that 24% of households are still low-income. The consuming class is a stratum <em>within</em> the Big Six, not the Big Six themselves.'
});

C('price-filter', {
  kind: 'chart', form: 'hbar', data: 'priceFilter', wide: true, phone: 'xtall',
  title: 'Tightening the definition collapses 715 million onto 140 million',
  sub: 'Population count as the definition of "middle income" is tightened, using PRICE\'s own tier data.',
  flags: ['DERIVED'],
  source: 'PRICE 2031 projection: ₹6–36 lakh household income band ≈ 170 million households × 4.2 people. PRICE mid-tier only (Boomtowns and above): ~80 million households × 4. Real surplus filter (household savings ₹4 lakh+ a year — the capacity for one car, one flight, one insurance policy): Big Six plus the top half of Boomtowns ≈ 33 million households. Blume Ventures anchor (independent bottom-up model): ~30 million households.',
  read: 'The two numbers are not in conflict; they answer different questions. PRICE\'s 715 million by 2031 measures how many Indians will earn enough not to be poor. Blume\'s 140 million measures how many can act as a consuming class today — the market a brand can actually sell a car, an air conditioner or a health-insurance policy to. For macro planning, investment sizing and export strategy, the 140 million is the binding one.'
});

C('demand', {
  kind: 'table', data: 'demand', wide: true,
  title: 'Demand, savings and household balance sheets',
  sub: 'Consumption is 61% of GDP. The problem is its quality, not its share.',
  flags: ['PUBLISHED'],
  source: 'World Bank; NSO / MoSPI; RBI; ICRA; Business Standard; FT / Sensor Tower.',
  read: 'The constraint is not the consumption share of GDP — it is that there are too few middle-income earners to generate broad, income-financed volume. That points policy at jobs, wages and investment, not at "stimulating consumption."'
});

/* ====================================================== 02 THE COST WEDGE */

C('cost-table', {
  kind: 'table', data: 'costTable', wide: true,
  title: 'A rich country\'s costs on a poor country\'s income',
  sub: 'Each parameter judged against what India\'s income level (~$11k PPP per capita) would predict. Units differ by row and are never summed into an index.',
  flags: ['PUBLISHED', 'ESTIMATED'],
  source: 'Tax Foundation; India-Briefing; CSEP; NCAER / DPIIT; EY; OECD; GlobalPetrolPrices; CBRE; Cushman &amp; Wakefield; NBER (China land).',
  read: 'India is not uniformly high-cost or uniformly low-cost. On this comparison it is above peers on capital, power, fuel, land and compliance, close to them on logistics, and below them on corporate tax and wages. Each column is a separate measurement against a different peer set, so the pattern is a set of positions rather than a single index.'
});

C('capital-rates', {
  kind: 'chart', form: 'grouped', data: 'capitalRates', wide: true,
  title: 'Borrowing rates across the credit stack',
  sub: 'Nominal rates, 2025 to early 2026. The mid-corporate and MSME spreads are the widest.',
  flags: ['PUBLISHED'],
  legend: L.cat('India', 'Vietnam', 'United States', 'China'),
  source: 'RBI (weighted-average lending rate, MCLR); People\'s Bank of China (LPR); US Federal Reserve and Moody\'s (Aaa); ChinaBond; SIDBI and bank disclosures (MSME); State Bank of Vietnam.',
  read: 'An Indian mid-cap pays roughly two to three times the bond yield a Chinese mid-cap pays, and about 50% more than a US one. After inflation the gap narrows but does not vanish: India\'s real lending rate (~5%) sits about two points above China\'s, and the real MSME rate is among the world\'s highest. Combined with credit availability stuck at 55% of GDP, Indian firms face the worst combination of dear <em>and</em> scarce capital among large economies.'
});

C('real-rates', {
  kind: 'table', data: 'realRates', wide: true,
  title: 'The price of borrowing — nominal and real',
  sub: 'Inflation deducted to give the real rate, which is what an investment hurdle actually has to clear.',
  flags: ['PUBLISHED', 'DERIVED'],
  source: 'RBI Handbook of Statistics 2025; People\'s Bank of China; US Federal Reserve H.15 and Moody\'s; ChinaBond; SIDBI; State Bank of Vietnam. Real rates computed by deducting latest CPI.'
});

C('power', {
  kind: 'chart', form: 'bar', data: 'power', wide: true,
  title: 'Industrial power tariff',
  sub: 'Major Indian manufacturing states against peer country averages, converted at about ₹85 to the dollar.',
  flags: ['PUBLISHED'],
  legend: L.indiaPeers,
  source: 'State electricity regulatory commissions (2025); CSEP; India-Briefing. China\'s effective rate for large industry is below its ~$0.088 average after subsidies.',
  read: 'A typical Indian factory pays 25–60% more for grid power than its Chinese counterpart, before adding 15–25% for diesel back-up against unreliable supply. The price is the cross-subsidy bill: industry overpays so that farms and households can pay near zero.'
});

C('ind-land', {
  kind: 'chart', form: 'range', data: 'indLand', height: 'tall',
  title: 'Industrial land — outright purchase price',
  sub: 'India shows freehold; China and Vietnam are 50-year land-use rights, with no foreign freehold.',
  flags: ['PUBLISHED'],
  legend: L.indiaPeers,
  source: 'MIDC / KIADB / SIDCO rate cards (2024-25); CBRE; Cushman &amp; Wakefield (Vietnam); He, Nelson &amp; Su (NBER WP 30504) and IECZ rate cards (China).',
  read: 'The land gap is the largest single piece of the cost wedge: roughly 5–15× a comparable Chinese tier-2 city and 1–4× a Vietnamese peer. It is policy-made. China\'s local governments subsidise industrial land to attract production; India restricts supply through floor-space limits, fragmented titles and slow acquisition, and treats land as a fiscal asset.'
});

C('fuel', {
  kind: 'chart', form: 'bar', data: 'fuel',
  title: 'Petrol price per litre',
  sub: 'Retail, after tax, early 2026.',
  flags: ['PUBLISHED'],
  legend: L.indiaPeers,
  source: 'GlobalPetrolPrices.com (retail petrol prices, January 2026); PPAC (India daily price series).',
  read: 'Kept outside GST as a revenue mainstay, petrol and diesel carry stacked central excise plus state VAT — roughly half the pump price is tax. In raw dollars India\'s fuel is dearer than China\'s, Vietnam\'s or America\'s, on a fraction of their incomes. Diesel tax feeds straight into logistics costs.'
});

C('saving-tree', {
  kind: 'tree', data: 'savingTree', wide: true,
  title: 'The map of saving and capital',
  sub: 'Where saving comes from, and the four cuts that describe how it reaches someone who uses it. Each populated branch links to the exhibit behind it.',
  read: 'The map is drawn so the gaps are visible. Four domestic saving sectors are read live from the national accounts and add to the published total. The external branch — direct and portfolio investment — has no exhibit here yet; so do debt, banks and tenor, and venture capital is not yet split from growth and buyout. The household split between financial and physical assets, and the public/private split of risk capital, rest on compiled estimates rather than an official series, and are marked as such.'
});

C('saving-sector-now', {
  kind: 'chart', form: 'bar', data: 'savingSectorNow', live: true,
  title: 'Who does the saving',
  sub: 'Gross saving by institutional sector, as a share of GDP at current prices, on the 2022-23 base — the newer of the two national-accounts series, and the one that carries the most recent year.',
  flags: ['PUBLISHED'],
  source: 'MoSPI National Accounts Statistics, via the eSankhyiki open API.',
  read: 'Households are the largest saving sector, at roughly three-fifths of the total. General government saving is negative: a government that runs a revenue deficit consumes more than its current receipts, and the national accounts record that as dissaving. The four add to the published total gross saving, which is the arithmetic check the fetcher runs on every year before it writes any of them.'
});

C('saving-sector', {
  kind: 'chart', form: 'grouped', data: 'savingSector', live: true, wide: true,
  filter: { label: 'Base year', options: [
    { data: 'savingSector', name: '2022-23 base — current',
      form: 'grouped',
      title: 'Saving by sector, on the current base',
      sub: 'Gross saving by institutional sector, as a share of GDP at current prices, on the 2022-23 base.',
      read: 'Three years, and all of them up: total gross saving rises from 30.3% of GDP in 2022-23 to 34.7% in 2024-25, with households rising from 20.1% to 21.5% and government dissaving shrinking from −2.3% to −0.3%. This is the series MoSPI now publishes, and it is the one the figures elsewhere on this page are taken from.' },
    { data: 'savingSectorOld', name: '2011-12 base — the history',
      form: 'line',
      title: 'Saving by sector, on the superseded base',
      sub: 'The same four sectors on the 2011-12 base, which carries the history and stops at 2023-24.',
      read: 'Household saving falls from 23.6% of GDP in 2011-12 to 18.1% in 2023-24, while private corporate saving moves between roughly 9.5% and 12%. General government saving is negative throughout and reaches −6.7% in 2020-21, the year of the pandemic deficit. Total gross saving falls by about four percentage points of GDP across the period.' }
  ] },
  title: 'Saving by sector, on the current base',
  sub: 'Gross saving by institutional sector, as a share of GDP at current prices, on the 2022-23 base.',
  flags: ['PUBLISHED'],
  legend: L.cat('Households', 'Private corporate', 'Public corporate', 'General government'),
  source: 'MoSPI National Accounts Statistics, via the eSankhyiki open API.',
  foot: 'The two series are separate measurements and are never joined. For 2023-24, which both cover, the older base puts household saving at 18.1% of GDP and the newer at 20.3%, and total gross saving at 30.7% against 32.5%. A line drawn through both would be an artefact of the rebasing, not a movement in the economy.'
});

C('aif-stock', {
  kind: 'chart', form: 'grouped', data: 'aifStock', wide: true,
  title: 'The private pool, by category',
  sub: 'Alternative Investment Funds registered with SEBI: commitments raised, money actually raised against those commitments, and money invested. Cumulative since 2012.',
  flags: ['PUBLISHED'],
  legend: L.cat('Commitments raised', 'Funds raised', 'Investments made'),
  source: 'SEBI, cumulative commitments raised, funds raised and investments made by Alternative Investment Funds, published quarterly. Compiled by <a href="https://sachindrasahu.github.io/india-policy-vitals/capital-markets/">India Policy Vitals</a> from the SEBI quarterly tables.',
  read: 'The three stages are not the same quantity. A commitment is a promise by an investor to put money in when the fund calls it; funds raised is what has been called; investments made is what has gone out to companies. Across all categories, commitments are 18.68 lakh crore and investments 7.50 lakh crore, so roughly two-fifths of what has been promised has reached a company. Category II — private equity and private credit — is three-quarters of the pool. Category I, which holds the venture and infrastructure funds, is about one-sixteenth of it.'
});

C('aif-trend', {
  kind: 'chart', form: 'line', data: 'aifTotal', wide: true,
  filter: { label: 'Category', options: [
    { data: 'aifTotal', name: 'All categories' },
    { data: 'aifCat2', name: 'Category II' },
    { data: 'aifCat3', name: 'Category III' },
    { data: 'aifCat1', name: 'Category I' },
    { data: 'aifVc', name: 'Registered venture capital' }
  ] },
  title: 'The private pool, year by year',
  sub: 'The same three stages at each March, cumulative since the category was created in 2012.',
  flags: ['PUBLISHED'],
  legend: L.cat('Commitments raised', 'Funds raised', 'Investments made'),
  source: 'SEBI, cumulative commitments raised, funds raised and investments made by Alternative Investment Funds, published quarterly. Compiled by <a href="https://sachindrasahu.github.io/india-policy-vitals/capital-markets/">India Policy Vitals</a> from the SEBI quarterly tables.',
  read: 'The pool grows from almost nothing in 2013 to 16.94 lakh crore of commitments by March 2026. The gap between commitments and investments widens as it grows, which is what a young asset class looks like: money is promised before it is called, and called before it is deployed. The venture capital line is the one to read against the rest — it is close to flat in the most recent years while the total continues to rise.'
});

C('ipo-split', {
  kind: 'chart', form: 'grouped', data: 'ipoSplit',
  title: 'What an initial public offering is for',
  sub: 'Money raised through IPOs, split between new shares issued by the firm and existing shares sold by its owners.',
  flags: ['PUBLISHED'],
  legend: L.cat('New money for the firm', 'Paid to selling shareholders'),
  source: 'SEBI Bulletin, consolidated table of money raised through the primary market. Compiled by <a href="https://sachindrasahu.github.io/india-policy-vitals/capital-markets/">India Policy Vitals</a>, every issue read.',
  read: 'Only the first bar is capital formation: it is money that reaches the company and can be spent on something. The second is a change of owner — existing shareholders selling to new ones, with nothing added to the firm. In 2024-25 and 2025-26 the second exceeded the first. The distinction is invisible in the headline figure for money raised, which adds them together.'
});

C('primary-mix', {
  kind: 'table', data: 'primaryMix', wide: true,
  title: 'Every route by which firms raised money',
  sub: 'The primary market in full, in lakh crore, alongside the corporate bond market.',
  flags: ['PUBLISHED'],
  source: 'SEBI Bulletin, consolidated table of money raised through the primary market. Compiled by <a href="https://sachindrasahu.github.io/india-policy-vitals/capital-markets/">India Policy Vitals</a>, every issue read.',
  read: 'Public equity is the smallest of these. Preferential allotments and qualified institutional placements — shares sold to selected investors rather than to the public — raise more than IPOs do, and corporate bonds raise several times the whole of equity. A dashboard that discussed only the IPO market would be discussing the smallest channel.'
});

C('market-value', {
  kind: 'chart', form: 'line', data: 'mcapTrend', wide: true,
  filter: { label: 'Measure', options: [
    { data: 'mcapTrend', name: 'Market capitalisation',
      title: 'What the listed market is worth',
      sub: 'Market capitalisation of companies listed on the BSE, at the end of each financial year.',
      legend: [['Market capitalisation', 'c1']],
      read: 'Listed market value rises from about 17 lakh crore in 2004-05 to about 412 lakh crore in 2024-25, and is flat in the year after. This is a valuation, not money raised: it moves with prices as much as with issuance, and the primary-market exhibits above are the part that reaches firms.' },
    { data: 'marketPe', name: 'Price-earnings ratio',
      title: 'What the market pays for a rupee of earnings',
      sub: 'Price-earnings ratio of the BSE Sensex, at the end of each financial year.',
      legend: [['Price-earnings ratio', 'c1']],
      read: 'The ratio falls from 29.5 at the end of 2021-22 to 22.7 at the end of 2025-26. The Handbook publishes it for these five years on this basis; earlier years are on definitions that are not joined to it here.' }
  ] },
  title: 'What the listed market is worth',
  sub: 'Market capitalisation of companies listed on the BSE, at the end of each financial year.',
  flags: ['PUBLISHED'],
  legend: [['Market capitalisation', 'c1']],
  source: 'Reserve Bank of India, Handbook of Statistics on the Indian Economy 2025-26. Compiled by <a href="https://sachindrasahu.github.io/india-policy-vitals/capital-markets/">India Policy Vitals</a>.'
});

C('fdi-flows', {
  kind: 'chart', form: 'line', data: 'fdiFlows', wide: true,
  title: 'Direct investment, in and out',
  sub: 'Foreign direct investment on a balance-of-payments basis, in US dollars.',
  flags: ['PUBLISHED'],
  legend: L.cat('Gross inflows', 'Repatriation and disinvestment', 'Outward investment by Indian firms', 'Net FDI'),
  source: 'Reserve Bank of India, Handbook of Statistics on the Indian Economy 2025-26. Compiled by <a href="https://sachindrasahu.github.io/india-policy-vitals/capital-markets/">India Policy Vitals</a>.',
  read: 'The four lines are one subtraction. Gross inflows reach a record $94.8bn in 2025-26, and net FDI is $6.9bn, after $1.0bn in 2024-25 — the lowest in the series. The two things that opened the gap are repatriation and disinvestment, which rose from about $18bn before 2020 to $54bn, and outward investment by Indian firms, which rose to $33.8bn. Gross inflows and net FDI answer different questions and the headline number is usually the gross one.'
});

C('fpi-flows', {
  kind: 'chart', form: 'grouped', data: 'fpiFlows', wide: true,
  title: 'Portfolio money, in and out',
  sub: 'Net foreign portfolio investment by financial year, in US dollars. Negative means net selling.',
  flags: ['PUBLISHED'],
  legend: L.cat('Equity', 'Debt'),
  source: 'NSDL FPI Monitor, net investment by month and type. Compiled by <a href="https://sachindrasahu.github.io/india-policy-vitals/capital-markets/">India Policy Vitals</a>.',
  read: 'Portfolio flows reverse in a way direct investment does not: equity records $37.0bn of net buying in 2020-21 and $19.7bn of net selling in 2025-26. Debt and equity do not move together — 2024-25 combines the largest equity outflow of the period with $16.9bn into debt, following India\'s inclusion in global bond indices. This is money that can leave, and the exhibits above on direct investment and private funds are money that is harder to withdraw.'
});

C('hh-financial', {
  kind: 'chart', form: 'line', data: 'hhFinancial', wide: true,
  title: 'What households save in financial form, after what they borrow',
  sub: 'Household gross financial assets, financial liabilities and the net of the two, as flows in each year.',
  flags: ['PUBLISHED'],
  legend: L.cat('Gross financial assets', 'Financial liabilities', 'Net financial saving'),
  source: 'Reserve Bank of India, Handbook of Statistics on the Indian Economy 2025-26. Compiled by <a href="https://sachindrasahu.github.io/india-policy-vitals/capital-markets/">India Policy Vitals</a>.',
  read: 'Gross financial assets rise throughout. Net financial saving does not: it peaks at 23.3 lakh crore in 2020-21 and falls to 13.31 lakh crore in 2022-23, because liabilities rose faster than assets. Reported as a fall in household saving, that movement is mostly a rise in household borrowing. The two lines have to be read together, which is why the gross figure alone is not shown anywhere on this dashboard.'
});

C('savings-mix', {
  kind: 'chart', form: 'stack', data: 'savingsMix',
  title: 'Where Indians save, and where others do',
  sub: 'Share of household saving going into physical assets against financial assets.',
  flags: ['PUBLISHED', 'ESTIMATED'],
  legend: L.cat('Physical (real estate and gold)', 'Financial assets'),
  source: 'RBI Handbook of Statistics (India: ₹38.4 lakh crore in physical assets against ₹3.4 lakh crore in net financial assets, FY24); BIS WP 312; Seafarer Funds; Allianz Global Wealth Report. Peer figures are indicative shares of new flow.'
});

C('capital-pipe', {
  kind: 'table', data: 'capitalPipe', wide: true,
  title: 'The leak in the capital pipe',
  sub: 'India saves at China-comparable rates and channels two-thirds of it into bricks and gold.',
  flags: ['PUBLISHED'],
  source: 'World Bank; RBI; People\'s Bank of China; BIS; IMF Article IV reports.',
  read: 'The causal chain in one line: physical-asset preference (land and gold) → low household financial savings (5.3% of GDP) → shallow bank deposits and bond market → low credit-to-GDP (55%) → dear capital (~9% against ~3.5% in China). The same wealth-allocation pattern that raises land prices raises the cost of capital. It is one mechanism, not two.'
});

C('per-capita', {
  kind: 'chart', form: 'bar', data: 'perCapita', wide: true,
  title: 'GDP per capita, PPP',
  sub: 'International dollars, 2024. The US (~$86,000) is omitted for scale.',
  flags: ['PUBLISHED'],
  legend: L.indiaPeers,
  source: 'IMF World Economic Outlook (April 2025); World Bank WDI 2024.',
  read: 'These costs sit on incomes below regional peers: per-capita output trails Vietnam and Indonesia and is under half of China\'s. Several of the cost items are set administratively — tariffs, levies and administered prices — and several are not. The exhibit shows the levels; which of them can be changed, and how quickly, is a policy judgement rather than something these figures establish.'
});

/* ========================================================== 03 EXPORTS */

C('labour-export', {
  kind: 'chart', form: 'bar', data: 'labourExport',
  title: 'Losing the labour-intensive escape hatch',
  sub: 'Share of global apparel, textile, leather and footwear exports.',
  flags: ['PUBLISHED'],
  legend: L.indiaPeers,
  source: 'WTO Statistical Review 2024; UN Comtrade (HS 61–64: apparel, textiles, leather, footwear).',
  read: 'India\'s share fell from 4.5% in 2013 to 3.5% in 2022 while Bangladesh and Vietnam gained. The East Asian escape from thin domestic demand was to sell into rich-country demand instead — and that is the door the cost wedge helps to close.'
});

C('sector-exports', {
  kind: 'chart', form: 'dots', data: 'sectorExports', wide: true,
  title: 'Who took the space India left vacant',
  sub: 'Latest annual exports. Log scale — each gridline is roughly three times the one below, so position, not bar length, carries the value.',
  flags: ['PUBLISHED'],
  legend: L.cat('India', 'Vietnam', 'Bangladesh', 'China'),
  source: 'WTO; LEFASO; AEPC; ICEA; <i>Business of Fashion</i>.',
  read: 'Vietnam built a $130bn electronics export base, $44bn in apparel and $27bn in footwear from a far smaller, poorer economy. Vietnam\'s total exports almost match India\'s on about a fourteenth of the population.'
});

C('disability', {
  kind: 'chart', form: 'range', data: 'disability',
  title: 'Net manufacturing cost disability, by sector',
  sub: 'Composite cost gap including tariffs on inputs, scale, power, logistics and finance. Lower is more competitive.',
  flags: ['ESTIMATED'],
  source: 'Blends the 2019 industry-government deep-dive (semiconductors 8–9%); India-Briefing and sector reports (electronics 10–20%); textile-industry tariff-disadvantage estimates; ICRA and DSIR (footwear). Read as central tendencies, not point figures.',
  read: 'Indian factory wages (~$2.10 an hour) are the lowest in Asia — about two-thirds of Vietnam\'s and a third of China\'s. So if India loses on net cost, the disability is entirely in non-wage factors: capital, power, logistics, scale, tariffs on inputs, and labour productivity. India enters every labour-intensive sector with the world\'s cheapest workers and exits with a 10–20% cost disability.'
});

C('external', {
  kind: 'table', data: 'externalScore',
  title: 'India\'s external scorecard',
  sub: 'Services keep the current account afloat — but the booming part does not broaden the base.',
  flags: ['PUBLISHED'],
  source: 'DGCIS / EXIM Bank; WTO; World Bank; Ministry of Commerce; GTRI.',
  read: 'Exports are not dead — services exports are at record highs. But they are skill-intensive, employ relatively few, and concentrate income in the top decile, so the part that works deepens the pyramid rather than widening it.'
});

/* ============================================ 04 INVESTMENT AND DYNAMISM */

C('invest', {
  kind: 'chart', form: 'line', data: 'invest', wide: true,
  title: 'Private corporate investment, fifteen years',
  sub: 'Gross fixed capital formation as a share of GDP, total against private corporate.',
  flags: ['PUBLISHED', 'ESTIMATED'],
  legend: [...L.cat('Total GFCF', 'Private corporate'), ['~30% "healthy" threshold', 'dash']],
  source: 'MoSPI National Accounts Statistics (GFCF back-series); RBI Handbook of Statistics (institutional-sector split). The private corporate series is indicative — the MoSPI split is available annually only from FY12 onward.',
  read: 'Total investment fell from a 35.8% peak in 2007-08. Public capital expenditure has since risen substantially; private corporate investment has stayed near 11–12% of GDP throughout. Over the same period firms reduced debt and increased financial assets, which is shown in the corporate exhibits. The series here records the levels and the timing; it does not show why firms chose as they did.'
});

C('firms-did', {
  kind: 'table', data: 'firmsDid',
  title: 'What firms did with the money instead',
  sub: 'Deleveraged, cash-rich — and still not building.',
  flags: ['PUBLISHED'],
  source: 'MoSPI back-series; RBI OBICUS; NIPFP; CMIE. Even the 2019 corporate-tax cut funded debt repayment, not expansion.'
});

C('proxies', {
  kind: 'chart', form: 'line', data: 'proxies', height: 'tall', wide: true,
  title: 'Physical proxies against real GDP',
  sub: 'Annual percentage change, FY02 to FY26. Volume proxies are compared with real GDP, never nominal.',
  flags: ['PUBLISHED'],
  legend: L.cat('Real GDP', 'Cement (capex proxy)', 'Two-wheelers (consumer proxy)', 'Diesel (HSD)'),
  source: 'MoSPI (real GDP back-series); CMA / IBEF (cement); SIAM (two-wheelers); PPAC (high-speed diesel). Growth rates smoothed where necessary for readability; annual dispersion is real.',
  read: 'Physical volume proxies do not move together here: capex-linked commodities grew faster than real GDP over the period, and broad consumption proxies more slowly. Proxies track the national accounts imperfectly at the best of times — they cover different baskets and miss services almost entirely — so the gap is a flag for further checking rather than a measurement of error in the headline series.'
});

C('proxy-cagr', {
  kind: 'table', data: 'proxyCagr', wide: true,
  title: 'Compound growth over three windows',
  sub: 'Six physical proxies against real GDP. Ordered from fastest to slowest over the last eleven years.',
  flags: ['DERIVED'],
  source: 'Computed from MoSPI, CEA, SIAM, CEAMA, CMA, Joint Plant Committee and PPAC annual series.',
  read: 'Two-wheelers grew at just 1.0% a year since FY15 and diesel at 2.5% — under half of real GDP growth. Cement and steel outpaced it. The proxy split does not prove GDP is wrong: services genuinely do not burn diesel or pour cement. It does show that growth is real but narrow.'
});


C('profit-measures', {
  kind: 'chart', form: 'bar', data: 'profitSales', wide: true,
  filter: {
    label: 'Profit measure',
    options: [
    {
      data: 'profitSales', name: 'Margin on sales', form: 'bar',
      title: 'Profits race ahead of sales, jobs and pay',
      sub: 'Left pair: cumulative FY19 to FY23, 5,000+ listed firms. Right pair: single year, 2024.',
      flags: ['INDUSTRY'],
      legend: [['Profit', 'c1'], ['Sales and jobs', 'c2']],
      source: 'Motilal Oswal FY23 corporate-earnings report (5,000+ listed firms, FY19–FY23 cumulative); CMIE Prowess (2024). The profit-versus-sales gap was first flagged in the Economic Survey 2023-24.',
      read: 'The employee-cost share of value added fell from 17% to 13% in 2024, while the operating-surplus share rose. The two shares are complements and sum with the rest of value added, so a fall in one is arithmetically a rise in another; what the exhibit records is which way the split moved, not a decision by any firm.'
    },
    {
      data: 'profitGdp', name: 'Profit as a share of GDP', form: 'line',
      title: 'Corporate profit as a share of GDP',
      sub: 'Nifty-500 universe. Unpublished years are left blank rather than interpolated.',
      flags: ['INDUSTRY'],
      legend: [['Nifty-500', 'c1'], ['All listed companies', 'c2'], ['Long-period average, 3.7%', 'dash']],
      source: 'Motilal Oswal Financial Services, <i>India Strategy: Corporate profit-to-GDP</i>, FY24 to FY26 editions; nominal GDP from MoSPI National Accounts.',
      read: 'Listed-company profit has risen from 2.0% of GDP in FY20 to 5.2% in FY26 — an all-time high, 2.6 times the FY20 level. Five sectors — banking and financial services, oil and gas, automobiles, metals and technology — account for 76% of the total.'
    },
    {
      data: 'profWage', name: 'Profit against wages', form: 'grouped',
      title: 'Sales, wages and profit in two revealing years',
      sub: 'Around 4,000 listed companies.',
      flags: ['PUBLISHED'],
      legend: L.cat('FY21', 'FY24'),
      source: 'SBI Research analysis of approximately 4,000 listed companies, as cited in the Economic Survey 2024-25. Corporate employment growth of 1.5% in FY24 from the same source.',
      read: 'In FY21 net sales fell 3.3% while profit after tax more than doubled and the wage bill rose 4.6%. In FY24 sales rose 6%, profit 31.7%, the wage bill 13% — against corporate employment growth of 1.5%.'
    },
    {
      data: 'netIncShare', name: 'Shares of value added', form: 'stack',
      title: 'Labour\'s share of net corporate income, by sector',
      sub: 'Net corporate income here is staff cost plus operating profit — the pool available to the two factors.',
      flags: ['DERIVED'],
      legend: L.cat('Labour\'s share', 'Capital\'s share'),
      source: 'Computed from RBI, <i>Performance of the Private Corporate Business Sector</i> — listed non-government non-financial companies, FY2025-26 annual and Q4:2025-26 releases, and the RBI Bulletin of October 2025 for the IT staff-cost ratio. This is a construct, not a published statistic.',
      read: 'This joins the two halves of the dashboard. In listed manufacturing labour takes 27.6% of the distributable surplus; in IT it takes 69.5%. But IT employs 0.97% of Indian workers. The scissors is not simply that capital is taking more — it is that the sectors which absorb labour have a low and falling labour share, while the sector with a high labour share absorbs almost no labour.'
    }
    ]
  }
});

C('surplus', {
  kind: 'table', data: 'surplus',
  title: 'Surplus capture, in figures',
  sub: 'Record profitability has not deepened the consuming class.',
  flags: ['PUBLISHED', 'INDUSTRY'],
  source: 'Motilal Oswal; CMIE; Economic Survey 2024-25; FT.'
});

C('rnd', {
  kind: 'chart', form: 'bar', data: 'rnd',
  title: 'R&D intensity against peers',
  sub: 'Gross expenditure on R&D as a share of GDP.',
  flags: ['PUBLISHED'],
  legend: [['India', 'c1'], ['Comparators', 'ctx'], ['World average ~1.5%', 'dash']],
  source: 'Economic Survey 2025-26; DST R&D Statistics; OECD Main Science and Technology Indicators.',
  read: 'India spends 0.64% of GDP on R&D, and its businesses fund barely a third of even that — against three-quarters in the US, China and Korea.'
});

C('rnd-score', {
  kind: 'table', data: 'rndScore',
  title: 'R&D scorecard',
  sub: 'The supply-side counterpart to weak demand: a corporate culture optimised for cost-cutting over innovation.',
  flags: ['PUBLISHED'],
  source: 'Economic Survey 2025-26; DST R&D Statistics; Naushad Forbes / <i>Business Standard</i>; FT.'
});

C('flywheel', {
  kind: 'chart', form: 'bubble', data: 'flywheel', height: 'tall', wide: true,
  opts: { xmax: 100, ymax: 6.5 },
  title: 'Do major exporters spend more on R&D?',
  sub: 'R&D intensity against export orientation. Bubble area is indicative only.',
  flags: ['PUBLISHED'],
  legend: L.cat('Export-driven, high R&D', 'Instructive outlier', 'India'),
  source: 'OECD Main Science and Technology Indicators (R&D intensity, latest year); UNESCO UIS.Stat; World Bank WDI (goods and services exports as a share of GDP).',
  read: 'R&D is a fixed cost that only pays off over a large, contestable market. The economies that out-research the world are either big-and-rich at home (the US) or export-driven (Korea, Germany, Taiwan). India is neither, and sits alone in the low-R&D corner. The outliers define the rule: Vietnam exports assembly, not design.'
});

C('ind-china-korea', {
  kind: 'table', data: 'indChinaKorea', wide: true,
  title: 'India, China and Korea — why the outcomes differ',
  sub: 'Korea industrialised from a far smaller, poorer market than India\'s and escaped through export discipline.',
  flags: ['PUBLISHED'],
  source: 'World Bank; OECD; St. Louis Fed; VoxDev.'
});

C('concentration', {
  kind: 'chart', form: 'grouped', data: 'concentration',
  title: 'The few take more',
  sub: 'Top-20 firms\' share, decade to 2012 against decade to 2022.',
  flags: ['INDUSTRY'],
  legend: L.cat('Decade to 2012', 'Decade to 2022'),
  source: 'Marcellus Investment Managers, <i>Winner Takes All</i> (2022–24 notes); Viral Acharya\'s Prowess-based analysis of Big-5 group profit share.',
  read: 'The same forces blamed elsewhere — GST, formalisation, infrastructure, network effects — are what created this dominance. That makes concentration look more like a result of the squeezed small-firm base than an independent cause of stagnation.'
});

C('duopolies', {
  kind: 'table', data: 'duopolies',
  title: 'Duopolies across the economy',
  sub: 'Top-two or top-three share, by sector.',
  flags: ['INDUSTRY'],
  source: 'Marcellus; Viral Acharya (Prowess); <i>Indian Express</i>.'
});

C('inequality', {
  kind: 'chart', form: 'area', data: 'inequality', wide: true,
  title: 'Top 1% share of national income, 1922 to 2023',
  sub: 'A deep U: high under the Raj, a trough in the early 1980s, then a sharp climb. Indicative reconstruction from World Inequality Lab anchors.',
  flags: ['ESTIMATED'],
  source: 'World Inequality Lab (wid.world) India series; Bharti, Chancel, Piketty &amp; Somanchi, "The Rise of the Billionaire Raj — Income and Wealth Inequality in India, 1922–2023" (WIL Working Paper 2024/09).',
  read: 'The top 1% share has returned to and exceeded its late-colonial peak. The authors stress that Indian data quality is poor and declining, and call their estimates a <em>lower bound</em>.'
});

C('income-dist', {
  kind: 'table', data: 'incomeDist',
  title: 'Income and wealth distribution, 2022-23',
  sub: 'The top 1% earns about 23 times the average Indian.',
  flags: ['PUBLISHED'],
  source: 'Bharti, Chancel, Piketty &amp; Somanchi, "The Rise of the Billionaire Raj" (2024).'
});

C('foundations', {
  kind: 'table', data: 'foundations', wide: true,
  title: 'Human capital and state capacity — the foundation that is missing',
  sub: 'Beneath demand, investment and dynamism sits the deepest constraint.',
  flags: ['PUBLISHED'],
  source: 'ASER 2024 (Pratham); RBI KLEMS; Economic Survey; ILO / Our World in Data; Bloomberg.',
  read: 'You cannot build a broad consuming class on a workforce the schooling system has under-equipped, or run it through a state that struggles to deliver. India has invested in physical capital and rules, and neglected the two inputs broad-based growth cannot do without.'
});

/* ==================================================== 05 LABOUR MARKET */

C('lattice', {
  kind: 'table', data: 'lattice', wide: true, shade: true,
  title: 'Where India\'s 616 million workers sit',
  sub: 'Enforceability tier against earnings band, in millions. Rows: who bears the employment risk. Columns: position in the earnings distribution.',
  flags: ['PUBLISHED', 'ESTIMATED'],
  source: 'Row totals from PLFS Annual Report 2025 (NSO / MoSPI), Annual Survey of Industries 2023-24 and Economic Survey 2025-26. Cell values within each row are distributed using that tier\'s own earnings distribution where published, and by judgement for tiers C and D.',
  read: 'Three facts fall straight out. <b>One:</b> tier A — a job with a contract, social security and paid leave — holds about 51 million workers, 8.3% of employment. <b>Two:</b> of the 16.2 million workers earning above ₹50,000 a month, 11.3 million are protected employees; pay and protection are the same phenomenon above the 97th percentile. <b>Three:</b> 244 million self-employed workers earn under ₹10,000 a month — 40% of all Indian employment in a single cell. Any statement about "the Indian labour market" that does not foreground that cell is describing a minority.'
});

C('quantiles', {
  kind: 'chart', form: 'bar', data: 'quantiles',
  title: '₹15,000 is not the bottom. It is the middle.',
  sub: 'Monthly earnings of regular wage and salaried employees, by quantile.',
  flags: ['PUBLISHED'],
  legend: [['Regular salaried earnings', 'c1'], ['Mean (₹22,699)', 'dash']],
  source: 'PLFS Annual Report 2025, Table 7.8 — quantiles of monthly earnings of regular wage/salaried employees, computed from MoSPI unit-level records.',
  read: 'The ₹15,000–20,000 band, routinely described as semi-skilled or entry-level pay, sits at the 50th to 63rd percentile of the entire regular-salaried workforce — and at roughly the 55th to 70th percentile of all Indian earners. The tiers in the policy conversation are set two or three rungs too high.'
});

C('earn-ladder', {
  kind: 'table', data: 'earnLadder',
  title: 'The earnings ladder, rung by rung',
  sub: 'Where each quantile of salaried pay actually sits.',
  flags: ['PUBLISHED'],
  source: 'PLFS Annual Report 2025, Table 7.8; all-earner thresholds from Institute for Competitiveness (April 2025).',
  read: 'A worker on ₹18,000 a month is better paid than roughly 60% of Indians who earn anything at all. The genuine bottom of the market is the 244 million self-employed under ₹10,000 a month and the 71 million casual workers below the same line — and almost none of them are reached by instruments aimed at salaried employment.'
});

C('decile-growth', {
  kind: 'chart', form: 'grouped', data: 'decileGrowth', wide: true, height: 'tall',
  title: 'The wage-growth debate has the tiers upside down',
  sub: 'Annualised real earnings growth by employment status, 2017-18 to 2023-24. Deflated by CPI-Combined (5.33% a year).',
  flags: ['DERIVED'],
  source: 'Decile-wise nominal earnings from Institute for Competitiveness, <i>Income Inequality and Labour Markets in India</i> (April 2025), tabulated from PLFS unit-level records. Deflated using CPI-Combined annual averages (2012=100), MoSPI. Nominal decile earnings are from the source; the real growth rates plotted here are computed from them.',
  legend: L.cat('Casual labour', 'Regular wage / salaried', 'Self-employed'),
  read: '<b>Regular salaried work lost ground almost everywhere</b> — eight of ten deciles negative, worst at D7 (the ₹17,000–21,000 band: the clerk, the shop supervisor, the junior nurse, the private-school teacher). <b>Casual labour gained in every decile</b>, helped by the construction boom, minimum-wage revisions and MGNREGA as a reservation wage. <b>The genuine collapse was in self-employment\'s bottom two deciles</b> — a real loss of about a third over six years. That is where the 127.7 million net additions of the period went. It is the single most important number here and the least discussed.'
});

C('thresholds', {
  kind: 'chart', form: 'hbar', data: 'thresholds',
  title: 'Thresholds, not means',
  sub: 'Annualised real change in the earnings level marking each boundary, 2017-18 to 2023-24.',
  flags: ['DERIVED'],
  source: 'Income thresholds from Institute for Competitiveness (April 2025), PLFS unit-level tabulations. Real rates computed using CPI-Combined, MoSPI.',
  read: 'A K-shaped account usually locates the upper arm at the top decile. The threshold data locates it an order of magnitude higher. Everyone above ₹32,000 a month — the top 10% of Indian earners — lost real ground over the six years. Only the top 1%, above ₹75,000, gained. The professional middle class is on the lower arm of the K, not the upper one.'
});

C('pay-ladder', {
  kind: 'chart', form: 'hbar', data: 'payLadder', wide: true, height: 'xtall', phone: 'xxxtall',
  title: 'The three-speed pay ladder',
  sub: 'Nominal pay growth, most recent year, by measurement basis.',
  flags: ['INDUSTRY', 'PUBLISHED'],
  source: 'EY <i>Future of Pay 2026</i> and Deloitte India <i>Executive Performance and Rewards Survey 2025</i> (CEO); Aon <i>Annual Salary Increase and Turnover Survey</i>, 32nd edition (increments); PLFS Annual Report 2025 (stock means); ASI 2023-24 (factory wages); company annual reports (IT trainee pay).',
  read: 'The apparent contradiction between "salary increments are 9%" and "real wages are flat" dissolves once incumbent increments, stock averages and entry wages are separated. All three are correct; they measure different things.'
});

C('pay-reconcile', {
  kind: 'table', data: 'payReconcile', wide: true,
  title: 'Why 9% increments coexist with flat real wages',
  sub: 'Three measurement bases, and what each one is a measure of.',
  flags: ['DERIVED', 'INDUSTRY'],
  source: 'Aon 32nd edition; PLFS Annual Report 2025; company disclosures; Institute for Competitiveness (April 2025); EY and Deloitte India. Real figures computed using CPI-Combined, MoSPI.',
  read: 'The organised sector is raising the pay of people already inside it while holding the price of entry constant for two decades. Aon\'s 9.0% covers perhaps 1–2% of the workforce. PLFS\'s 5.8% is the whole stock, which absorbs two drags: new entrants joining at the bottom, and a shift of salaried employment toward low-paying employer forms. The TCS trainee series is the entry wage, up 0.32% a year in nominal terms since 2007 — a real decline of about 5.7% a year.'
});

C('firm-size', {
  kind: 'chart', form: 'bar', data: 'firmSize',
  title: 'The missing middle, and why labour law does not reach it',
  sub: 'Workers outside crop farming, by number of workers in the enterprise.',
  flags: ['PUBLISHED', 'DERIVED'],
  source: 'PLFS Annual Report 2025, Table 5.8 — workers outside crop farming by enterprise size.',
  read: '66.4% of non-farm workers are in enterprises of fewer than six people, where the Factories Act, the Industrial Disputes Act\'s retrenchment provisions, EPF and ESI mostly do not apply. Labour regulation is not the binding constraint on these firms because it does not reach them. Formalisation that works through statute cannot reach two-thirds of the workforce.'
});

C('decade-decomp', {
  kind: 'chart', form: 'hbar', data: 'decadeDecomp', wide: true,
  title: '172 million additions, 23 million protected jobs',
  sub: 'Net employment additions 2017-18 to 2023-24, by status and protection.',
  flags: ['DERIVED'],
  source: 'Totals from RBI India-KLEMS, FY24 update (475.0 million to 643.3 million). Status shares from PLFS as tabulated by the Institute for Competitiveness (April 2025). The protection rate is derived; its defensible range is 31–42%, so the 13.5% headline should always be quoted with it.',
  read: 'The majority of additions were not merely lower-quality jobs; in the employment-relation sense they were not jobs at all. Three-quarters were self-employment. Protected-job creation runs at about 3.8 million a year against roughly 5 million graduates entering and 7.5 million net labour-force growth. There is a protected tier growing at 3–4 million a year sitting on top of an unprotected mass growing at 25 million a year.'
});

C('supply', {
  kind: 'chart', form: 'bar', data: 'supply',
  title: 'Protected-job creation against labour-force entrants',
  sub: 'Annual flows.',
  flags: ['DERIVED'],
  source: 'Protected-job creation derived from PLFS and KLEMS as above. Graduate output from AISHE-based estimates. Net labour-force growth derived from roughly 13 million annual growth in the 15+ population at the PLFS 2025 participation rate of 59.3%.'
});

C('channels', {
  kind: 'chart', form: 'hbar', data: 'channels', height: 'tall', phone: 'xxtall', wide: true,
  title: 'Decade additions by identifiable channel',
  sub: 'Only the channels for which a decade change is published. Channels overlap and must not be added.',
  flags: ['DERIVED', 'INDUSTRY'],
  source: 'RBI India-KLEMS FY24; PLFS Annual Reports; ASI 2023-24; MeitY and ICEA (electronics, flagged as industry figures that range over a factor of two).'
});

C('lqi-vs-pay', {
  kind: 'chart', form: 'line', data: 'lqiVsPay',
  title: 'Job quality and real pay have moved in opposite directions',
  sub: 'Both measures describe the same workers: regular salaried employees, 2017-18 = 100.',
  flags: ['DERIVED', 'PUBLISHED'],
  legend: [['Job quality (LQI-R)', 'c1'], ['Real monthly earnings', 'c2'], ['2017-18 = 100', 'dash']],
  source: 'Quality index computed from PLFS Annual Reports 2017-18 to 2025 (written contract, social security, paid-leave eligibility). Nominal earnings anchored on Institute for Competitiveness tabulations (₹16,415 in 2017-18, ₹21,715 in 2023-24), deflated by CPI-Combined. Both series are published for every year shown and are plotted in full.',
  read: 'Over eight years the three things PLFS measures about the terms of a salaried job all improved — a 14.1% gain on the composite. Over exactly the same period and for exactly the same workers, real monthly earnings fell 3.8%. Formalisation and remuneration have come apart. Contracts and provident-fund coverage have spread; the real value of the pay inside those contracts has not.'
});

C('lqi-groups', {
  kind: 'chart', form: 'hbar', data: 'lqiGroups', height: 'tall', phone: 'xxtall',
  title: 'Labour quality by group, where it is published',
  sub: 'A 0–100 index of contractual security, social protection and paid leave. Earnings are deliberately excluded.',
  flags: ['DERIVED'],
  source: 'PLFS Annual Report 2025, Tables 5.3, 5.5 and 6.1–6.4. MoSPI never crosses conditions of employment with industry or occupation, so only the groups the source names are shown.',
  read: 'Managers are the best-paid occupation in India and score 21 on quality — pay without protection, because the division bundles salaried executives with own-account proprietors. Clerical support workers are the mirror image: the highest-quality occupation in the country at 45.5, on under half a manager\'s pay. Earnings are a poor proxy for job quality in India, and job quality a poor proxy for earnings.'
});

C('scissors', {
  kind: 'chart', form: 'line', data: 'scissors', wide: true,
  title: 'Wage share and profit share, organised manufacturing',
  sub: 'Wage share and profit share in net value added, organised manufacturing.',
  flags: ['PUBLISHED'],
  legend: L.cat('Wage share of net value added', 'Profit share (operating surplus)'),
  source: 'Annual Survey of Industries, MoSPI, and India-KLEMS (RBI / Centre for Development Economics), as compiled in Dasgupta &amp; Kar, <i>The labor market in India since the 1990s</i>, IZA World of Labor 425 (2025 update).',
  read: 'Over the period in which India\'s registered factories roughly quadrupled their real output, the proportion of that output reaching the people who made it fell by more than a third. In 1991 profits were 0.84 times the wage bill; by 2023 they were 3.08 times it.'
});




C('agri-share', {
  kind: 'chart', form: 'line', data: 'agriShare',
  title: 'The reverse structural shift',
  sub: 'Agriculture\'s share of employment. Published annual-report points only.',
  flags: ['PUBLISHED'],
  source: 'NSS Employment-Unemployment Survey 2011-12; PLFS Annual Reports 2017-18 through 2025, NSO / MoSPI.',
  read: 'The share fell to 2017-18, then rose for six years, then fell again. In absolute terms agriculture added tens of millions of workers after 2017-18 — the first sustained reversal of structural transformation in India\'s post-reform history. The surge is overwhelmingly female and overwhelmingly unpaid: helpers in household enterprises are now 15.6% of all employment.'
});

C('contract-share', {
  kind: 'chart', form: 'bar', data: 'contractShare',
  title: 'Contractualisation in registered factories',
  sub: 'Contract workers as a share of total workers.',
  flags: ['PUBLISHED'],
  source: 'Annual Survey of Industries, MoSPI. FY24 from the ASI 2023-24 press note (27 August 2025); earlier points from published ASI rounds.',
  read: 'Organised manufacturing did add about 6.4 million persons engaged over the decade — the fastest expansion in two decades. But roughly 55% of the growth in the worker category was contract labour, taking the contract share to a record 42%, while the emoluments share of value added fell four points in four years. Contractualisation is how firms expanded headcount without expanding the wage bill proportionally.'
});

C('it-split', {
  kind: 'chart', form: 'line', data: 'itSplit',
  title: 'IT revenue doubled; headcount did not',
  sub: 'Tech-industry direct employment and revenue, both indexed to FY15 = 100.',
  flags: ['INDUSTRY'],
  legend: L.cat('Revenue', 'Headcount'),
  source: 'NASSCOM <i>Strategic Review</i>, annual editions through FY26.',
  read: 'IT/BPM employs 0.97% of Indian workers but, with a median employee package around ₹8 lakh at the largest firm, plausibly accounts for about a fifth of all Indian jobs paying above ₹50,000 a month. It is simultaneously a trivial employer and the single largest source of top-decile salaried income.'
});

C('fresher', {
  kind: 'chart', form: 'bar', data: 'fresher', wide: true,
  title: 'The bifurcated entry market',
  sub: 'Entry packages at the largest campus recruiters, 2026 (TCS 2007 shown for comparison).',
  flags: ['INDUSTRY'],
  source: 'Company disclosures and press reports on entry-level packages (TCS trainee 2007 and 2026; Infosys specialist tracks); Moneycontrol analysis of median fresher pay at large IT firms over a decade.',
  read: 'The mass campus track has been nominally static for nearly two decades: ₹3.16 lakh in 2007, ₹3.36 lakh in 2026. In the same firms over the same decade, median fresher pay rose 45% while CEO pay rose 835%. Both are disclosed in the same annual reports and governed by the same board. Whatever constrains entry wages in Indian IT services, it is not the sector\'s capacity to pay.'
});

C('gig', {
  kind: 'chart', form: 'grouped', data: 'gig', wide: true,
  title: 'Platform work against protected employment at the same gross pay',
  sub: 'Both columns gross about ₹26,500 a month. The comparison holds gross pay constant and varies only the employment relation.',
  flags: ['DERIVED'],
  legend: L.cat('Platform "partner"', 'Protected employee'),
  source: 'Gross earnings and cost ratio from platform-operator public statements. Employer social security computed at the statutory 12% EPF rate; paid-leave value at one month\'s pay divided by twelve.',
  read: 'Platform work is not a low-wage tier; it is a <em>no-relation</em> tier. On gross pay a full-time delivery partner sits above the 77th percentile of the salaried distribution. Net of fuel and vehicle costs, around the 68th. Adjusted for the 208–260 hours required, roughly the 40th. On total compensation the comparison is not close. The same ₹26,500 means something structurally different depending on which tier produces it.'
});

/* ====================================================== 06 RISK CAPITAL */

C('savings-funnel', {
  kind: 'chart', form: 'hbar', data: 'savingsFunnel', wide: true, phone: 'xtall',
  title: 'The savings funnel: from gross savings to risk capital',
  sub: 'Each stage of the funnel as a share of GDP, from gross saving to the pool that reaches private markets.',
  flags: ['ESTIMATED'],
  source: '"India\'s Risk Capital", compiled September 2026, from RBI, SEBI, AMFI, EPFO and NPS disclosures. Figures are approximate; the public/private split is an estimate.',
  read: 'Gross savings of ~31% of GDP exceed the US and match Germany. But physical assets absorb ~13 points, deposits take 54% of financial assets, and private markets — the business-formation pool — receive about 0.5% of GDP, against ~17% in the US. The US private-market slice alone exceeds India\'s entire household securities pool.'
});

C('fin-assets', {
  kind: 'chart', form: 'stack', data: 'finAssets',
  title: 'India\'s household portfolio is close to the inverse of North America\'s',
  sub: 'Composition of household financial assets.',
  flags: ['ESTIMATED'],
  legend: L.cat('Deposits', 'Securities', 'Insurance and pensions'),
  source: '"India\'s Risk Capital" (September 2026), from RBI household balance-sheet data and comparable regional aggregates.',
  read: 'Indian households are not risk-averse so much as liquidity-preferring. The insurance and pension pools — about 26% of GDP, and the natural anchor for private markets everywhere else — are barred from them.'
});

C('risk-capital-gdp', {
  kind: 'chart', form: 'dots', data: 'riskCapitalGdp',
  title: 'Public and private risk capital',
  sub: 'Log scale, so position carries the value. The two countries for which the source gives a split.',
  flags: ['ESTIMATED'],
  legend: L.cat('Public markets', 'Private markets'),
  source: '"India\'s Risk Capital" (September 2026).',
  read: 'Domestic money floods public equity — a record ₹8.5 lakh crore of inflows in FY26, powered by systematic investment plans — while domestic private risk capital runs at about ₹1.8 lakh crore.'
});

C('private-sources', {
  kind: 'chart', form: 'hbar', data: 'privateSources', wide: true, phone: 'tall',
  title: 'The private-capital gap: individuals, not institutions',
  sub: 'Where India\'s ₹1.8 lakh crore of domestic private risk capital comes from.',
  flags: ['DERIVED'],
  source: 'Government funds of funds (₹24,293 crore) and the ~70% individual share are published; the corporate residual is derived. EPFO and NPS hold ₹0 in alternative investment funds against ₹39 lakh crore of assets; insurers use under 1% of their permitted limit.',
  read: 'With no institutional anchor, the largest Indian private-equity fund is about 85% foreign-funded. India\'s ~15% private allocation trails the ~45% of global family offices, and skews to credit and real estate rather than private equity and venture capital.'
});

C('who-controls', {
  kind: 'table', data: 'whoControls', wide: true,
  title: 'Who controls the assets',
  sub: 'The foreign takeover is real but sector-specific — and the decisive variable is the presence of a referee.',
  flags: ['ESTIMATED'],
  source: '"India\'s Risk Capital" (September 2026), from company filings and sector reports.',
  read: 'Banks are 40–44% foreign-owned and domestically controlled, because the RBI\'s 74% cap and fit-and-proper screening are the referee that hospitals and schools lack. The distributional problem is foreign control in the absence of a referee, not foreign capital as such.'
});

C('corp-financial', {
  kind: 'chart', form: 'grouped', data: 'corpFinancial',
  title: 'Corporate savings: where does the profit go?',
  sub: 'BSE 500 companies\' financial investments. Published endpoints.',
  flags: ['INDUSTRY'],
  legend: L.cat('2015', '2025'),
  source: '"India\'s Risk Capital" (September 2026), from BSE 500 company balance sheets.',
  read: 'Corporate India\'s savings tell the same story as household savings. Financial investments reached ₹43 lakh crore in FY25 against capex of ₹11 lakh crore — nearly four times — driven partly by the Nifty 50 outperforming corporate returns in most years since FY11. The capital that could replace foreign money in private markets is being parked in liquid public-market instruments instead.'
});

/* ========================================================= 07 SYNTHESIS */

C('chain', {
  kind: 'chain', data: 'chain', wide: true,
  title: 'How it all links up',
  sub: 'Two parallel chains — the demand side and the cost side — meeting at the same root.',
  source: 'Author\'s synthesis of the diagnoses in the exhibits above.'
});

C('scorecard', {
  kind: 'table', data: 'scorecard', wide: true,
  title: 'Each claim against its evidence',
  sub: 'Each claim in the source work, the exhibits that bear on it, and how far those exhibits go towards settling it.',
  source: 'Assessment against the exhibits in this dashboard and the sources cited in each.',
  read: 'The claims divide into three kinds. Some rest on a single published series and stand or fall with it. Some are inferences drawn across two or more series, and hold only as far as the link between them does. One — concentration as a cause rather than a consequence of formalisation — is not settled either way by anything plotted here, and the row says so. The last column is an assessment, not a measurement.'
});

C('levers', {
  kind: 'chart', form: 'bubble', data: 'levers', height: 'tall', wide: true,
  opts: { xmax: 11, ymax: 11, ticks: false, pct: false },
  title: 'Proposed measures: impact against difficulty',
  sub: 'Positions are the source work\'s own scoring of each measure, not a measurement. Colour marks the horizon it assigns.',
  flags: ['ESTIMATED'],
  legend: L.cat('Near-term', 'Medium', 'Structural'),
  source: 'Author\'s synthesis of the reform levers discussed in the sources cited throughout this dashboard, positioned by institutional and political difficulty against expected impact on the narrow base.',
  read: 'As the source work scores them, the measures it rates highest for impact — state capacity, broad job creation, foundational learning — are also the ones it rates slowest and hardest. Both axes are that work\'s own judgement, not measurements, which is why this exhibit carries an ESTIMATED flag. A reader who scores impact or difficulty differently will get a different map from the same list.'
});

C('lever-table', {
  kind: 'table', data: 'leverTable', wide: true,
  title: 'Constraints and the levers that address them',
  sub: 'A menu of options and their trade-offs, not prescriptions.',
  source: 'Drawn from the diagnoses above and the reform debate in the sources cited throughout.'
});

/* =================================================== navigation furniture */

C('doors', { kind: 'doors', wide: true });
C('topics', { kind: 'chips', wide: true });

/* ====================================================== 08 LIVE FROM THE API
   Every card below is built from data/live.json, which tools/fetch-live.rb
   rewrites from MoSPI's open API. Their source lines are written by the
   fetcher from the API's own metadata, so they name the year that actually
   arrived; the `source` field here is the fallback if the feed is unreachable.
   ========================================================================== */

C('invest-live', {
  kind: 'chart', form: 'line', data: 'investLive', live: true, wide: true,
  filter: { label: 'Base year', options: [
    { data: 'investLive', name: '2022-23 base — current',
      title: 'Investment, total and private corporate',
      sub: 'Gross fixed capital formation as a share of GDP at current prices, on the 2022-23 base. Private corporate is non-financial plus financial private corporations.',
      read: 'Total gross fixed capital formation is 31.7% of GDP in 2024-25, against 32.3% in 2022-23. The private corporate share is 10.2%, against 10.9%. On this base the two move together and both edge down over the three years published.' },
    { data: 'investLiveOld', name: '2011-12 base — the history',
      title: 'Investment, on the superseded base',
      sub: 'The same two measures on the 2011-12 base, which carries the history and stops at 2023-24.',
      read: 'Total gross fixed capital formation falls from 34.3% of GDP in 2011-12 to 30.4% in 2023-24. The private corporate share falls from 11.2% to 10.1% and stays within a band of about two percentage points throughout: across thirteen years it neither recovers to its starting level nor falls much below it.' }
  ] },
  title: 'Investment, total and private corporate',
  sub: 'Gross fixed capital formation as a share of GDP at current prices, on the 2022-23 base. Private corporate is non-financial plus financial private corporations.',
  flags: ['PUBLISHED'],
  legend: L.cat('Total GFCF', 'Private corporate'),
  source: 'MoSPI National Accounts Statistics, via the eSankhyiki open API.',
  foot: 'The two bases are separate measurements and are never joined. For 2023-24, which both cover, the older base puts total gross fixed capital formation at 30.4% of GDP and the newer at 31.8%.'
});

C('invest-owner', {
  kind: 'chart', form: 'line', data: 'investOwner', live: true, wide: true,
  filter: { label: 'Base year', options: [
    { data: 'investOwner', name: '2022-23 base — current',
      title: 'Who is doing the investing',
      sub: 'Gross fixed capital formation by institutional sector, as a share of GDP at current prices, on the 2022-23 base.',
      read: 'Households are the largest investing sector at 13.7% of GDP in 2024-25, ahead of private corporations at 10.2%. Government and public corporations together come to 7.7%, and are the only two of the four higher in 2024-25 than in 2022-23.' },
    { data: 'investOwnerOld', name: '2011-12 base — the history',
      title: 'Who is doing the investing, on the superseded base',
      sub: 'The same four sectors on the 2011-12 base, which carries the history and stops at 2023-24.',
      read: 'Households fall from 15.7% of GDP in 2011-12 to 12.7% in 2023-24, and private corporations from 11.2% to 10.1%. General government rises from 3.5% to 4.0%. In the national accounts households include unincorporated business, so the household line is dwellings plus small-enterprise capital rather than housing alone.' }
  ] },
  title: 'Who is doing the investing',
  sub: 'Gross fixed capital formation by institutional sector, as a share of GDP at current prices, on the 2022-23 base.',
  flags: ['PUBLISHED'],
  legend: L.cat('Private corporate', 'Households', 'General government', 'Public corporate'),
  source: 'MoSPI National Accounts Statistics, via the eSankhyiki open API.',
  foot: 'Households, in the national accounts, include unincorporated business, so that line is dwellings plus small-enterprise capital. The two bases are separate measurements and are never joined.'
});

C('saving-demand', {
  kind: 'chart', form: 'line', data: 'savingDemand', live: true, wide: true,
  filter: { label: 'Base year', options: [
    { data: 'savingDemand', name: '2022-23 base — current',
      title: 'Saving and consumption, as shares of GDP',
      sub: 'Gross saving and private final consumption expenditure, at current prices, on the 2022-23 base.',
      read: 'Gross saving rises from 30.3% of GDP in 2022-23 to 34.7% in 2024-25 while private final consumption is close to flat, 57.1% against 56.9%. Over these three years the saving share rises without the consumption share falling.' },
    { data: 'savingDemandOld', name: '2011-12 base — the history',
      title: 'Saving and consumption, on the superseded base',
      sub: 'The same two measures on the 2011-12 base, which carries the history and stops at 2023-24.',
      read: 'Gross saving falls from 34.6% of GDP in 2011-12 to 30.7% in 2023-24 while private final consumption rises from 56.2% to 60.2%. On this base the two move in opposite directions across the period, by about four and four points respectively.' }
  ] },
  title: 'Saving and consumption, as shares of GDP',
  sub: 'Gross saving and private final consumption expenditure, at current prices, on the 2022-23 base.',
  flags: ['PUBLISHED'],
  legend: L.cat('Gross saving', 'Private final consumption'),
  source: 'MoSPI National Accounts Statistics, via the eSankhyiki open API.',
  foot: 'For 2023-24, which both cover, the older base puts private final consumption at 60.2% of GDP and the newer at 56.5%. The two bases disagree about the direction of the saving share over the years they share, which is why they are shown apart and never joined.'
});

C('plfs-trend', {
  kind: 'chart', form: 'line', data: 'plfsTrend', live: true, wide: true,
  title: 'Participation, employment and unemployment',
  sub: 'Usual status (principal plus subsidiary), persons aged 15 and above, rural and urban together.',
  flags: ['PUBLISHED'],
  legend: L.cat('Labour force participation', 'Worker population ratio', 'Unemployment rate'),
  source: 'MoSPI Periodic Labour Force Survey, via the eSankhyiki open API.',
  read: 'Participation has risen by about ten percentage points in six years and measured unemployment has halved. Read it with the earnings exhibits rather than alone: the same period in which participation rose is the period in which real regular-salaried pay fell. More people are counted as working; the work pays less.'
});

/* ---------------------------------------------------- geography: by state */

C('nsdp-states', {
  kind: 'chart', form: 'hbar', data: 'nsdpStates', live: true, wide: true, height: 'states',
  title: 'Income per head, state by state',
  sub: 'Per-capita net state domestic product at current prices. States that have not yet reported the latest year are left out rather than back-filled.',
  flags: ['PUBLISHED'],
  source: 'MoSPI National Accounts Statistics, state series, via the eSankhyiki open API.',
  read: 'The spread from the top of this list to the bottom is roughly tenfold. Any national average on this dashboard is an average across that spread, which is why a single "Indian consumer" is a modelling convenience rather than a fact.'
});



C('status-states', {
  kind: 'chart', form: 'stack', data: 'statusStates', live: true, wide: true, height: 'states',
  title: 'What kind of work each state has',
  sub: 'Workers by broad status in employment, usual status, persons, rural and urban together. Ranked by the regular wage share.',
  flags: ['PUBLISHED'],
  legend: L.cat('Self-employed', 'Regular wage', 'Casual labour'),
  source: 'MoSPI Periodic Labour Force Survey, via the eSankhyiki open API.',
  read: 'This is the narrow base drawn as a map. A regular wage job — the kind that comes with a payslip, a provident fund number and the ability to borrow — reaches most workers only in a few small, almost entirely urban territories. In Bihar it reaches about one worker in eight, and nationally it is under a quarter. Everywhere else the majority are self-employed, a category running from a software contractor down to an unpaid helper in a family shop, which the survey counts the same way. Note that the states with the highest worker population ratios sit mostly at this end: a great deal of work, very little of it waged. The ranking is rebuilt from the latest survey round each time, so the order can shift between rounds while the shape does not.'
});





C('work-states', {
  kind: 'chart', form: 'hbar', data: 'urStates',
  live: true, wide: true, height: 'states',
  filter: {
    label: 'Measure',
    options: [
    {
      data: 'urStates', name: 'Unemployment rate',
      title: 'Unemployment, state by state',
      sub: 'Unemployment rate on usual status, persons aged 15 and above, rural and urban together.',
      flags: ['PUBLISHED'],
      source: 'MoSPI Periodic Labour Force Survey, via the eSankhyiki open API.',
      read: 'The ranking is close to the inverse of what most people expect. The states at the top of this list are among the richest and best-educated; the states at the bottom are among the poorest. Where there is no unemployment insurance and no savings to live on, not working is not an option — so low measured unemployment reads as an absence of choice rather than an abundance of jobs.'
    },
    {
      data: 'wprStates', name: 'Worker population ratio',
      title: 'How much of the adult population is working at all',
      sub: 'Worker population ratio on usual status, persons aged 15 and above, rural and urban together.',
      flags: ['PUBLISHED'],
      source: 'MoSPI Periodic Labour Force Survey, via the eSankhyiki open API.',
      read: 'This is the one labour number that cannot be gamed by definition: the share of working-age people doing any work at all. It runs from the low forties to the mid-seventies, and it moves almost opposite to income. The states at the top are poor ones where everyone works because nobody can afford not to; the states at the bottom include Delhi and Goa, where more of the adult population is studying, retired, or out of the labour force by choice. Read on its own it says nothing about whether the work is worth having — the next exhibit does.'
    },
    {
      data: 'lfprStates', name: 'Participation, and the gap for women',
      form: 'dots',
      title: 'Who is in the labour force, and the gap for women',
      sub: 'Labour force participation rate, all persons against women, usual status, aged 15 and above. Sorted by the all-persons rate.',
      flags: ['PUBLISHED'],
      legend: L.cat('All persons', 'Women'),
      source: 'MoSPI Periodic Labour Force Survey, via the eSankhyiki open API.',
      read: 'The distance between the two dots on each row is the female participation gap, and it varies far more across states than the headline rate does. In the north-eastern states and the hills the two dots nearly touch; across much of the northern plains they are twenty-five points or more apart.'
    }
    ]
  }
});

C('pay-states', {
  kind: 'chart', form: 'hbar', data: 'earnStates',
  live: true, wide: true, height: 'states',
  filter: {
    label: 'Pay measure',
    options: [
    {
      data: 'earnStates', name: 'Monthly pay, regular jobs',
      title: 'What a salaried job pays, state by state',
      sub: 'Average wage or salary earnings in the preceding month from regular wage or salaried employment. These are means, not medians.',
      flags: ['PUBLISHED'],
      source: 'MoSPI Periodic Labour Force Survey, via the eSankhyiki open API.',
      read: 'Read this against the median on the labour exhibits, not as a substitute for it. A mean sits well above the median wherever pay is skewed, and the small states and union territories at the top of this list are small samples of mostly government employment rather than high-wage labour markets.'
    },
    {
      data: 'casualStates', name: 'Daily wage, casual labour',
      title: 'What a day of casual labour pays',
      sub: 'Average wage earnings per day from casual labour work, excluding public works. A daily rate, not a monthly one: it says nothing about how many days were found.',
      flags: ['PUBLISHED'],
      source: 'MoSPI Periodic Labour Force Survey, via the eSankhyiki open API.',
      read: 'Nearly threefold between top and bottom, and the order is not the order of state income. Kerala pays a casual labourer more than twice what Chhattisgarh, Odisha or Madhya Pradesh pay, which is the long consequence of out-migration and a tight rural labour market rather than of faster growth. Because public works are excluded, this is the market rate — the rate the guarantee scheme is meant to set a floor under, not the scheme\'s own.'
    },
    {
      data: 'payKindsStates', name: 'Salary against self-employment',
      form: 'dots',
      title: 'What a salary pays, against what working for yourself grosses',
      sub: 'Average earnings per worker over about a month: regular wage or salaried employment against gross earnings from self-employment. The self-employment figure is before the cost of inputs and stock. Sorted by the regular wage figure.',
      flags: ['PUBLISHED'],
      legend: L.cat('Regular wage or salary', 'Self-employment, gross'),
      source: 'MoSPI Periodic Labour Force Survey, via the eSankhyiki open API.',
      read: 'A salary is ahead of self-employment in all but a handful of states, and this understates it: the self-employment dot is gross, before whatever the enterprise has to buy to trade. The gap is widest in the hill states of the Himalaya and the north-east — Ladakh, Nagaland, Arunachal Pradesh, Manipur, Himachal Pradesh, Sikkim — where the salaried tier is largely government and there is little else to be self-employed in. It closes or inverts in only four places: Goa, Chandigarh, Delhi and Punjab. Set this against the exhibit above it: the kind of work that pays better is the kind most states have least of.'
    }
    ]
  }
});

C('mpce-states', {
  kind: 'chart', form: 'dots', data: 'mpceStates', live: true, wide: true, height: 'states',
  title: 'What a person actually spends in a month',
  sub: 'Average monthly per-capita consumption expenditure, urban against rural, without imputation for goods received free under welfare programmes. Sorted by the urban figure.',
  flags: ['PUBLISHED'],
  legend: L.cat('Urban', 'Rural'),
  source: 'MoSPI Household Consumption Expenditure Survey, via the eSankhyiki open API.',
  read: 'This is the demand blade measured directly. Per-capita monthly spending in most states sits in four figures, not five — which is the arithmetic behind the narrow base, and the reason the consuming class is counted in tens of millions rather than hundreds.'
});

C('gini-states', {
  kind: 'chart', form: 'dots', data: 'giniStates', live: true, wide: true, height: 'states',
  title: 'How unevenly that spending is spread',
  sub: 'Gini coefficient of per-capita consumption expenditure, urban against rural. Higher means more unequal. Sorted by the urban figure.',
  flags: ['PUBLISHED'],
  legend: L.cat('Urban', 'Rural'),
  source: 'MoSPI Household Consumption Expenditure Survey, via the eSankhyiki open API.',
  read: 'Consumption Ginis are low everywhere — around 0.25 to 0.30 in towns and lower in villages — and they are not a contradiction of the wealth figures elsewhere on this dashboard. People at the top of the distribution cannot eat proportionally more; they save and invest instead. Consumption inequality understates income inequality by construction, and both understate wealth inequality.'
});

/* ================================================== 10 FISCAL FEDERALISM */

C('vitals-fiscal', {
  kind: 'kpis', wide: true,
  items: [
    { v: '41%', l: 'of the divisible pool goes to the states — the Sixteenth Commission left it where it was' },
    { v: '78.3%', l: 'of gross tax revenue was actually inside that pool over the last award period' },
    { v: '₹4.6L cr', l: 'raised in 2026-27 through cesses and surcharges, which no commission can divide' },
    { v: '58p', l: 'in the rupee of what reaches a state is untied tax devolution; the rest comes with a purpose attached' },
    { v: 'nil', l: 'revenue deficit grants recommended for 2026-31 — the first award with none', c: 'ochre' },
    { v: '6.2%', l: 'of their own output is all that states together raise in their own taxes, unchanged in thirteen years', c: 'ochre' }
  ]
});

C('fc-gtr-trend', {
  kind: 'chart', form: 'line', data: 'fcGtr', wide: true, height: 'tall',
  title: 'The share the states are given, and the share they get',
  sub: 'Tax devolution, and devolution plus Finance Commission grants, as a share of the Union\'s gross tax revenue.',
  flags: ['PUBLISHED'],
  legend: L.cat('Tax devolution', 'Devolution plus Finance Commission grants'),
  source: 'Sixteenth Finance Commission, <i>Report for 2026-27 to 2030-31</i> (submitted 17 November 2025), Volume I, Table 7.5.',
  read: 'Two numbers are at work and only one of them gets argued about. The share of the divisible pool went from 32 per cent to 42 in 2015-16, and devolution duly jumped from 27 per cent of gross tax revenue to 35. It has since drifted back to 33 with the headline share barely moving. What moved was the pool. The gap between the two lines is the Union\'s own discretion — the Finance Commission grants — and at 3.1 per cent it is the narrowest in the series.'
});

C('pool-share', {
  kind: 'chart', form: 'bar', data: 'poolShare',
  title: 'What 41 per cent is 41 per cent of',
  sub: 'The divisible pool as a share of the Union\'s gross tax revenue, averaged over each award period.',
  flags: ['PUBLISHED'],
  source: 'Sixteenth Finance Commission, <i>Report for 2026-27 to 2030-31</i>, Volume I, paragraph 7.35.',
  read: 'A rupee of cess or surcharge is a rupee no commission can divide. Under the Thirteenth Commission the pool was about nine-tenths of what the Union raised in tax; under the Fifteenth it was a little over three-quarters. Run the arithmetic and the Fifteenth Commission\'s 41 per cent of a 78 per cent pool delivers what 36 per cent of the Thirteenth\'s 89 per cent pool would have. The headline share rose by nine points and the money rose by four.'
});

C('outside-pool', {
  kind: 'chart', form: 'hbar', data: 'outsidePool', wide: true, height: 'tall', phone: 'xtall',
  title: 'What the Union raises that it does not have to share',
  sub: 'Cess and surcharge heads in the 2026-27 budget estimate.',
  flags: ['PUBLISHED'],
  source: 'Union Budget 2026-27, Receipt Budget, Statement of Tax Revenue, and Budget at a Glance.',
  read: 'Article 270 shares the net proceeds of Union taxes. It does not share a cess, which is earmarked for a purpose, or a surcharge, which is a tax on a tax. In 2026-27 those two devices raise ₹4.61 lakh crore and none of it is divided. There is a further ₹1.70 lakh crore of <em>special additional excise duty</em> on fuel which is called neither a cess nor a surcharge, and neither the Budget nor the Commission\'s report says on its face which side of the line it falls on. That ambiguity is exactly why the Commission has asked the Union to publish the Comptroller and Auditor General\'s certified figure for net proceeds every year — and why the government has accepted that it should.'
});

C('fc-weights', {
  kind: 'chart', form: 'dots', data: 'fcWeights', wide: true, height: 'tall', phone: 'xtall',
  title: 'The formula has been rewritten to reward size',
  sub: 'Weight on each criterion that divides the states\' share between them.',
  flags: ['PUBLISHED'],
  legend: L.cat('Fifteenth Commission, 2021-26', 'Sixteenth Commission, 2026-31'),
  source: 'Sixteenth Finance Commission, <i>Report for 2026-27 to 2030-31</i>, Volume I, Table 8.8; the Fifteenth Commission\'s weights from Table 8.3 of the same report.',
  read: 'The Commission kept the headline 41 per cent and changed what earns it. Area falls from 15 per cent to 10, and the floor under a small state\'s area share falls from 2 per cent to 1.5. Tax and fiscal effort disappears. In their place is a criterion no Finance Commission has used before: a state\'s contribution to national output, at 10 per cent — though the Commission compares the square root of each state\'s output rather than the output itself, which deliberately blunts the advantage of the biggest. Income distance still carries 42.5 per cent, so the formula stays strongly redistributive. It is simply less so than it was.'
});

C('fc-shares', {
  kind: 'chart', form: 'hbar', data: 'fcShares', wide: true, height: 'states',
  title: 'Each state\'s share of the states\' pool, 2026-31',
  sub: 'The inter se shares recommended by the Sixteenth Finance Commission and accepted by the Union government.',
  flags: ['PUBLISHED'],
  source: 'Sixteenth Finance Commission, <i>Report for 2026-27 to 2030-31</i>, Volume I, Table 8.9.',
  read: 'Six states take more than half the pool between them, and the fourteen smallest together take less than Uttar Pradesh alone. This is what a formula weighted 42.5 per cent on income distance and 17.5 on population produces: the money follows people who are poor, and the two poorest large states are very large indeed. Read it against the state income exhibit on the geography view — the ranking here is close to the reverse of that one, which is the system working as designed.'
});

C('fc-shift', {
  kind: 'chart', form: 'hbar', data: 'fcShift', wide: true, height: 'states',
  title: 'Who gains and who loses against the last award',
  sub: 'Change in each state\'s share of the states\' pool, Sixteenth Commission against Fifteenth, in percentage points.',
  flags: ['DERIVED'],
  source: 'Table 8.9 of the Sixteenth Commission\'s report against Tables 8.4 and 8.6 of the same report, which give each state\'s share under the Eleventh to Fifteenth Commissions.',
  read: 'The expectation was that the southern states would lose again, as they did when the Commissions moved from the 1971 census to the 2011 one. They have not: Karnataka and Kerala are the two largest gainers, and Gujarat, Haryana, Punjab, Andhra Pradesh, Maharashtra and Telangana all gain with them. That is what adding a contribution-to-output criterion was always going to do. The losses fall on Madhya Pradesh, Arunachal Pradesh, Uttar Pradesh and West Bengal — on the poorest large states, and on the sparsely peopled forested ones whose area advantage was trimmed. No single state\'s move can be attributed to one criterion, because six of them changed at once. The moves are small, half a percentage point at the widest, because the Commission said plainly that it wanted a directional change and not a drastic one. The direction is away from need and towards output.'
});

C('transfer-mix', {
  kind: 'chart', form: 'hbar', data: 'transferMix', wide: true, phone: 'tall',
  title: 'How much of it the state actually decides',
  sub: 'Everything the Union transfers to states and to the two union territories with legislatures, 2026-27 budget estimate.',
  flags: ['PUBLISHED'],
  source: 'Union Budget 2026-27, Budget at a Glance, <i>Transfer of Resources to States and Union Territories with Legislature</i>.',
  read: 'Tax devolution is the only large transfer a state may spend as it chooses: ₹15.26 lakh crore of ₹26.21 lakh crore, 58 paise in the rupee. The rest arrives with a purpose already set — a centrally sponsored scheme with a matching share the state must find, a fifty-year interest-free loan released only against capital projects the Union approves, a local-body grant conditional on audited accounts being online. The mix barely moves from year to year: it was 57.8 paise in 2024-25. A Finance Commission can raise the untied share; nothing stops the Union raising the tied one alongside it.'
});

C('fc-grants-purpose', {
  kind: 'chart', form: 'dots', data: 'fcGrantsPurpose', wide: true, height: 'xtall', phone: 'xxtall',
  title: 'What the grants are now for, and what they are no longer for',
  sub: 'Finance Commission grants by purpose: the 2025-26 revised estimate against the 2026-27 budget estimate.',
  flags: ['PUBLISHED'],
  legend: L.cat('2025-26 revised', '2026-27 budget'),
  source: 'Union Budget 2026-27, Budget at a Glance, <i>Transfer of Resources to States and Union Territories with Legislature</i>; recommendations from the Sixteenth Finance Commission\'s report, Volume I, chapters 9 to 11.',
  read: 'Two heads fall to nothing. The Commission declined to recommend post-devolution revenue deficit grants, observing that they had already dwindled to near zero by 2025-26 and that expecting one weakens a state\'s incentive to raise revenue or rationalise spending. It also declined every sector-specific and state-specific grant, which is why the health line goes. What is left is almost entirely the third tier — panchayats and municipalities — and the disaster funds. Urban local bodies gain two new windows: one for wastewater infrastructure in growth centres, and one that pays a state for folding peri-urban villages into a city of a lakh or more.'
});

C('own-tax-states', {
  kind: 'chart', form: 'hbar', data: 'ownTaxStates', wide: true, height: 'states',
  title: 'What a state raises under its own powers',
  sub: 'Own tax revenue as a share of state output, 2023-24.',
  flags: ['PUBLISHED'],
  legend: L.dash('All states, 6.2%'),
  source: 'Sixteenth Finance Commission, <i>Report for 2026-27 to 2030-31</i>, Volume II, Annexure 5.5, compiled from state finance accounts.',
  read: 'The spread here is about three to one, against roughly tenfold for income per head on the geography view. That is the finding: a poor state is not markedly worse at taxing what it has, it simply has less to tax. Arunachal Pradesh now raises 7.3 per cent of its output against 3.0 per cent in 2011-12, which is the largest improvement of any state. The five north-eastern states at the bottom are where the transfer system does the most work. And the all-state figure has not moved in thirteen years — 6.3 per cent then, 6.2 per cent now — which is what makes the Commission\'s finding of "significant scope" to raise state revenues a verdict on effort rather than on capacity.'
});
