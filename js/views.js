/* ==========================================================================
   India Vitals — views
   The dashboard is arranged by SUBJECT, not by reader. A view is one theme:
   labour, consumption, investment, capital, the corporate sector, costs,
   geography — plus an overview that states the argument straight through, and
   a closing view that asks what follows from it.

   A view is { name, eyebrow, h1, lede, parts }, where each part is
   [ heading, sub-heading, [card ids] ]. A card may appear in more than one
   view: it is written once in cards.js and only arranged here.

   Every view ends with what it cannot answer. That section is not decoration:
   it is the difference between a dashboard and a claim.
   ========================================================================== */

/* Every view, once. The front page and the tab strips are built from THEMES
   in js/topics.js, not from this; validate.rb checks the two agree, so a view
   added here and forgotten there fails the build rather than going missing. */
const ORDER = ['overview', 'labour', 'consumption', 'investment', 'saving', 'capital',
  'corporate', 'costs', 'states', 'state-profile', 'fiscal', 'what-follows'];
const GAP = 'What this view cannot answer yet';

/* ---------------------------------------------------- headline tile sets */

C('vitals', {
  kind: 'kpis', wide: true,
  items: [
    { v: '~140M', l: 'people in the consuming class, where four methods converge — about 10% of India' },
    { v: '11–12%', l: 'of GDP: private corporate investment, roughly flat for 15 years' },
    { v: '13.5%', l: 'of the decade\'s net job additions were protected formal jobs', s: 'On the EPFO-based measure: 23%' },
    { v: '~0.5%', l: 'of GDP reaches private markets — against ~17% in the US' },
    { v: '0.64%', l: 'of GDP spent on R&D; business funds barely a third', c: 'ochre' },
    { v: '40.1%', l: 'of national wealth held by the top 1%', c: 'ochre' },
    { v: '~50%', l: 'of Grade 5 children cannot read a Grade 2 text', c: 'ochre' },
    { v: '244M', l: 'self-employed workers earning under ₹10,000 a month', c: 'ochre' }
  ]
});

C('vitals-gov', {
  kind: 'kpis', wide: true,
  items: [
    { v: '~½', l: 'of the petrol pump price is tax — fuel sits outside GST' },
    { v: '₹9.04', l: 'per kWh: the highest industrial power tariff among eight major manufacturing states' },
    { v: '5–15×', l: 'what a comparable Chinese tier-2 city charges for industrial land', c: 'ochre' },
    { v: '9.79 L', l: 'unfilled central government posts — 24% of sanctioned strength', c: 'ochre' }
  ]
});

C('vitals-labour', {
  kind: 'kpis', wide: true,
  items: [
    { v: '₹15,000', l: 'median monthly earnings of India\'s 145 million regular salaried workers', s: 'Mean ₹22,699 — a 1.51× skew' },
    { v: '−3.3%', l: 'cumulative real change in regular-salaried earnings, 2017-18 → 2023-24', s: 'Negative in 8 of 10 deciles' },
    { v: '+9.6%', l: 'cumulative real change in casual-labour earnings, same period', s: 'Positive in all 10 deciles', c: 'teal' },
    { v: '5.2%', l: 'corporate profit as a share of GDP, FY26 — the highest in the series', s: '2.6× the FY20 level', c: 'ochre' }
  ]
});

C('vitals-capital', {
  kind: 'kpis', wide: true,
  items: [
    { v: '₹8.5 L cr', l: 'domestic public-equity inflows in FY26, powered by systematic investment plans', c: 'teal' },
    { v: '₹1.8 L cr', l: 'domestic private risk capital — about 70% of it individual money' },
    { v: '₹0', l: 'of EPFO and NPS assets in alternative investment funds, on ₹39 lakh crore held' },
    { v: '₹43 L cr', l: 'BSE 500 financial investments — nearly four times their capex', c: 'ochre' }
  ]
});

/* ------------------------------------------------------------ narrative */

/* ------------------------------------------------------------ summaries */

C('narrative', {
  kind: 'essay', wide: true,
  title: 'What the compiled figures show',
  sub: 'A plain summary of the measurements that follow, before any of them is plotted. Where a source work draws a causal link between two of them, this says so rather than treating the link as established.',
  paras: [
    'India\'s output is growing faster than that of any other large economy. How widely that growth is spread — across buyers, across firms that invest, across workers holding jobs that pay enough to save — is a separate question from how fast it is, and it is the question these exhibits measure. The figures below are the summary; each is plotted and sourced in the theme it belongs to.',
    'On the demand side, four methods of counting the population that accounts for most discretionary spending give similar answers. Income surveys, bottom-up spending models, the penetration of goods bought mainly by such households, and per-capita consumption in the household expenditure survey all land in the range of 130 to 150 million people, roughly a tenth of the population. Cars reach about 8 per cent of households, air conditioners 13, passports about 10. Income tax is paid by between 1 and 3 per cent of the population, depending on the base used. These are four measures of related but not identical things, which is why they are shown separately rather than averaged.',
    'On the investment side, private corporate gross fixed capital formation has stayed near 11 to 12 per cent of GDP for about fifteen years, a period that includes two investment cycles, a corporate tax cut and a bank balance-sheet clean-up. Over the same years the recovery in total capital formation came from government capital expenditure and from households. Corporate profitability reached 5.2 per cent of GDP in FY26, and the BSE 500\'s financial investments stand at close to four times their capital expenditure. The source work reads these together as firms choosing financial assets over capacity; the series themselves show the levels and the timing, not the reason.',
    'In the labour market, the real earnings of regular salaried workers fell in eight of ten deciles between 2017-18 and 2023-24, while casual labourers\' earnings rose in all ten. Over the same years, participation rose by about ten percentage points and measured unemployment roughly halved. More people are recorded as working, and the recorded pay of the salaried tier is lower in real terms. Whether the first causes the second, or both follow from something else, is not settled by these series, and the exhibits are arranged so that each can be read on its own.',
    'Two further measures move more slowly than any of the above and are published separately: learning outcomes, where about half of Grade 5 children cannot read a Grade 2 text, and filled posts in central government, where about a quarter of sanctioned positions are vacant. They are included because they bear on the same questions and are rarely shown beside them, not because a link has been demonstrated here.',
    'That is the summary. What follows is the evidence, theme by theme, each exhibit carrying its own source line and a provenance flag, and those read directly from the statistical system\'s own API marked <span class="flag live">live</span>. Where a figure is derived or estimated rather than published, the flag says so, and the reading under each exhibit states what it does and does not support.'
  ],
  source: 'A summary of the exhibits in the themes that follow. Every figure above is plotted and sourced in its own theme; nothing is asserted here that is not shown there.'
});

C('findings', {
  kind: 'prose', wide: true,
  title: 'Five measurements worth stating precisely',
  sub: 'Each is often summarised loosely. Each is plotted and sourced in its own theme, and the link goes straight to it.',
  items: [
    ['The consuming market is of the order of 140 million people, by four separate methods.', 'Income surveys, bottom-up spending models, asset penetration and the household expenditure survey\'s own per-capita figures land between roughly 130 and 150 million, about a tenth of the population. They measure related but distinct things, so they are shown separately. <a href="#consumption/@markers">See the markers →</a>'],
    ['Real earnings fell for the salaried and rose for casual labour over the same six years.', 'Regular salaried earnings fell in eight of ten deciles between 2017-18 and 2023-24; casual earnings rose in all ten. The largest salaried fall was in the ₹17,000–21,000 band. <a href="#labour/@decile-growth">See the decile data →</a>'],
    ['A job-quality index rose while real pay inside those jobs fell.', 'Written contracts, provident-fund coverage and paid leave all became more common between 2017-18 and 2025, a 14.1% gain on the composite index. Real pay in the same jobs fell 3.8%. The two are separate measurements over one period. <a href="#labour/@lqi-vs-pay">See both series →</a>'],
    ['Among salaried earners, only the band above ₹75,000 a month gained in real terms.', 'Every threshold between ₹32,000 and ₹75,000 shows a real fall over six years. <a href="#labour/@thresholds">See the thresholds →</a>'],
    ['Measured unemployment is highest in several of the richest and best-educated states.', 'The lowest recorded rates are in some of the poorest. One reading is that searching for work requires something to live on while searching; the ranking itself does not establish that. <a href="#states/@work-states">See it state by state →</a>']
  ]
});

/* ------------------------------------------------- one state at a time */

C('state-profile', {
  kind: 'profile', wide: true,
  measures: [
    { data: 'nsdpStates', i: 0, label: 'Per-capita net state domestic product, 2024-25' },
    { data: 'mpceStates', i: 0, label: 'Monthly spending per person, urban' },
    { data: 'mpceStates', i: 1, label: 'Monthly spending per person, rural' },
    { data: 'giniStates', i: 0, label: 'Consumption inequality, urban (Gini)', c: 'ochre' },
    { data: 'giniStates', i: 1, label: 'Consumption inequality, rural (Gini)', c: 'ochre' },
    { data: 'urStates', i: 0, label: 'Unemployment rate, 2023-24', c: 'ochre' },
    { data: 'wprStates', i: 0, label: 'Worker population ratio, 2023-24' },
    { data: 'lfprStates', i: 0, label: 'Labour force participation, all persons' },
    { data: 'lfprStates', i: 1, label: 'Labour force participation, women' },
    { data: 'statusStates', i: 1, label: 'Regular wage or salary, share of workers', c: 'teal' },
    { data: 'statusStates', i: 0, label: 'Self-employed, share of workers' },
    { data: 'statusStates', i: 2, label: 'Casual labour, share of workers' },
    { data: 'earnStates', i: 0, label: 'Average monthly earnings, regular workers' },
    { data: 'payKindsStates', i: 1, label: 'Self-employment monthly earnings, gross' },
    { data: 'casualStates', i: 0, label: 'Casual labour daily wage' },
    { data: 'ownTaxStates', i: 0, label: 'Own tax revenue, share of state output, 2023-24' },
    { data: 'fcShares', i: 0, label: 'Share of the states\u2019 devolution pool, 2026-31' }
  ]
});

/* --------------------------------------------------------------- gaps */

const GAPS = {
  overview: [
    ['Two incompatible employment totals', 'RBI KLEMS puts FY24 employment at 643.3 million; the labour force survey implies 616 million. The gap is partly definitional and partly a population denominator fifteen years past its last census. The two are never mixed in one calculation here.'],
    ['Whether a particular scheme is working', 'That needs each scheme\'s own records. None are loaded here, and the three official job counts for electronics manufacturing alone differ by a factor of two.'],
    ['A single index of anything', 'Units differ across the cost and market exhibits — per cent, dollars per kWh, rupees a month, share of GDP — and are deliberately never summed. There is no one number for "how expensive is India" or "how big is the market".']
  ],
  labour: [
    ['Several cuts at once', 'Young women graduates in one state, for instance. Official tables give a few cuts at a time; the rest needs the survey\'s unit records.'],
    ['Medians and the spread of pay by group', 'Official tables give means only, and the live state exhibit here is a mean. Medians need the unit records — which matters, because nationally the mean sits 1.51× above the median.'],
    ['The joint distribution of contract, social security and paid leave', 'The survey publishes each separately and the share with none of the three, but not the share with all three. The protected tier is therefore derived, with a defensible range of 31–42%. This is the single highest-value next computation.'],
    ['The size of the gig workforce', 'Every official statement traces to one NITI Aayog brief of June 2022. e-Shram has registered about 1.2 million platform workers against an estimated 12 million. This is the weakest number on the dashboard; it could plausibly be 8 million or 18 million.']
  ],
  consumption: [
    ['Income, as opposed to spending', 'India has no official household income survey. Everything on income is either modelled, taken from tax records that cover a few per cent of the population, or inferred from consumption.'],
    ['Consumption by income tier within a state', 'The expenditure survey publishes per-capita spending by state and by fractile class, but this dashboard does not yet cross the two. That cut exists in the published tables and is the obvious next live exhibit.'],
    ['Why consumption inequality looks mild', 'Consumption Ginis of 0.25–0.30 sit far below any income or wealth measure, because people at the top cannot eat proportionally more. Treat them as a floor on inequality, never as a measure of it.']
  ],
  investment: [
    ['Which revision you are reading', 'The national accounts publish each year several times — advance, provisional, revised, final. The live exhibits always take the most settled estimate available, so a figure can change when a revision lands. That is a revision, not a change in the economy.'],
    ['Capital expenditure by state', 'The state series carries output and income, not investment. There is no published state-level capital formation series to set beside the national one.'],
    ['What households are actually building', '"Household" investment in the national accounts includes unincorporated businesses, so the line mixes dwellings with small-enterprise capital. The split is not published annually.']
  ],
  saving: [
    ['Household saving split between financial and physical assets, from the national accounts', 'The split shown here is a compiled estimate. The national accounts publish the household financial and physical saving series themselves, but not through the open API endpoint this dashboard reads, so it would have to come from the published statements.'],
    ['Where foreign direct investment goes', 'The balance-of-payments total is here; the split by sector and by source country is published separately by DPIIT and is not read in yet.'],
    ['The saving–investment gap', 'Gross capital formation less gross saving should approximate the current account deficit. Computed from the two national-accounts series the open API carries, it comes out negative in seven of thirteen years, which contradicts the balance of payments: the two series are not on a common basis. It is left out rather than published with a caveat.']
  ],
  capital: [
    ['Venture capital raised from abroad', 'The private-fund figures here are the domestic registered pool. Much of the venture money in Indian start-ups is raised by funds based outside India and never appears in a SEBI return, so this understates venture capital by an unknown amount.'],
    ['What the private funds bought', 'SEBI publishes commitments, funds raised and investments by category, not by the sector or stage of the companies invested in.'],
    ['What the unlisted market is worth', 'Private-market figures come from industry trackers rather than a statistical system, and they count announced rounds rather than deployed money.'],
    ['Where pension money actually sits', 'The claim that EPFO and NPS hold nothing in alternative investment funds comes from their own disclosures, which are not uniform across years. The direction is not in doubt; the precision is.'],
    ['Household financial assets by tier', 'The savings-mix exhibits are national aggregates. Which households hold the equity, and which hold only a deposit and some gold, is not published.']
  ],
  corporate: [
    ['Anything outside the listed universe', 'The profit, concentration and research exhibits are built from listed companies, a small and unrepresentative slice of Indian business. The unincorporated sector employs the large majority of workers and is not in these series.'],
    ['Research spending by firm', 'The national research figure is a ratio to GDP. Which companies spend it, and on what, is not published in a form that can be plotted.'],
    ['Whether concentration causes or follows formalisation', 'The exhibits show that profit has concentrated. They cannot settle whether that is market power or the predictable result of activity shifting from the informal to the formal sector, and the dashboard treats it as a symptom first.']
  ],
  costs: [
    ['A single cost index', 'Units differ across the cost table — per cent, dollars per kWh, dollars per litre, share of GDP — and are deliberately never summed.'],
    ['Costs below the state', 'Industrial power tariffs and industrial land are the only state-level cuts, and they stop at the state. Within-state variation in land and power is large and is not here.'],
    ['Compliance cost', 'Everyone agrees it is heavy. No one publishes a series for it, so it appears in the reform exhibits as a judgement and nowhere as a number.']
  ],
  states: [
    ['What self-employment leaves in hand', 'Pay is now shown for all three kinds of work, but not on equal terms. The self-employment figure is gross, before the cost of inputs and stock, so the true distance between it and a salary is wider than the exhibit draws. The casual figure is a daily rate, and the survey publishes no days-worked by state, so it cannot be turned into a monthly income. All three are means, which sit above medians wherever pay is skewed. And within self-employment the survey separates own-account workers and employers from unpaid helpers in household enterprises; that split is published and is not plotted here yet.'],
    ['Anything below the state', 'The live feed stops at the state and union territory. District figures exist in the survey\'s unit records and in some published tables, but not in the API.'],
    ['Small-state samples', 'The union territories and smaller north-eastern states sit at the extremes of several of these rankings on small samples, and the top of the regular-wage ranking is held by industrial enclaves and city territories whose composition, not whose economy, puts them there. Read the middle of each list with more confidence than its ends, and treat Lakshadweep, Ladakh and the island territories as indicative.'],
    ['One year at a time, and not the same year', 'Each exhibit shows the latest year its own source publishes, so the view mixes vintages: participation, work and unemployment come from an agriculture-year round, the employment mix from a later calendar round, and all three pay exhibits from a single quarter inside a round. The exhibits are comparable across states, not against each other, and none of them is a trend. A state\'s position can move on sampling alone, so a single year\'s rank is weaker evidence than its level. Within the income exhibit the same rule costs some states their place: only those that have reported the latest year are shown, because plotting the rest on an older year would flatter or penalise them for no economic reason.'],
    ['Why the work and income rankings point opposite ways', 'The share of working-age people in work is highest in several of the poorer states and lowest in some richer ones. The exhibits establish that pattern; they cannot explain it. Distress work, farm seasonality, how unpaid family labour is counted and how long people stay in education all push in the same direction, and separating them needs the unit records.']
  ],
  fiscal: [
    ['What each state pays in', 'There is no official figure for the tax each state contributes to the Union pool, and there cannot easily be one: goods and services tax is collected where a thing is consumed, corporation tax where a company is registered, income tax where a salary is paid. Every "a rupee in, so many paise back" calculation in circulation rests on an apportionment the published data does not support. None is plotted here, which is why the gains-and-losses exhibit compares shares of the pool rather than contributions to it.'],
    ['The size of the pool, which matters more than the share', 'A state\'s inter se share is a share of 41 per cent of a pool whose own size moves with cesses, with tax buoyancy and with the Union\'s choices about what to call a levy. Half a percentage point of share, the widest move in the new award, is worth less than one bad year for the pool. The two exhibits at the top of this view are the ones that bear on the money; the formula exhibits only divide it.'],
    ['Whether the fuel levy is shared', 'The 2026-27 budget raises ₹1.70 lakh crore as a special additional excise duty on petrol and diesel. It is called neither a cess nor a surcharge, and no document read for this view states whether it sits inside the divisible pool. The question is not academic — it is close to four per cent of gross tax revenue, and it is a large part of why the pool share cannot be derived here from the Budget alone.'],
    ['The third tier', 'Panchayats and municipalities appear on this view only as a line in the Union\'s budget. What they raise themselves, what they spend it on, and how much of a state\'s own transfer reaches them is not published in any comparable annual series — a gap the Commission itself spends a chapter on, recommending that states report every transfer to local bodies separately in their accounts.'],
    ['An award that is nine months old', 'The Sixteenth Commission\'s period began on 1 April 2026. Everything here about it is a recommendation accepted by the Union government and a budget estimate built on it, not a year of accounts. The 2026-27 figures will be revised twice before they settle.'],
    ['State spending, as against state revenue', 'This view is about where the money comes from. What states do with it — the share of schooling, health, policing and local roads they actually carry, and how well — is the other half of the question and is not here yet.']
  ],
  'state-profile': [
    ['A national figure to compare against', 'None of these live series publishes an all-India value, and the mean of thirty-six state figures is not one: it would need population weights the feed does not carry. The median of the states that have a figure is shown instead, and it is computed here rather than published.'],
    ['Sampling error', 'The survey publishes standard errors for several of these rates. They are not in this feed, so a small gap between two states — or between a state and the median — may not be a real difference. Treat close figures as close, not as ordered.'],
    ['Different denominators on different tiles', 'The labour and spending series cover thirty-six states and union territories; the two fiscal series cover the twenty-eight states the Finance Commission divides between. Each tile states how many entries its rank is out of.'],
    ['Different years and different surveys', 'These come from separate collections with separate reference periods, which is why each tile carries its own. They describe one place, not one moment.'],
    ['Nothing below the state', 'Districts and cities are where most of the variation actually sits, and none of it is here.']
  ],

  'what-follows': [
    ['Whether any of this is politically possible', 'The reform map positions levers by difficulty, which is a judgement, not a measurement. It is flagged as an estimate for that reason.'],
    ['What each lever would cost', 'The table names trade-offs. It does not price them, and nothing here should be read as a fiscal estimate.'],
    ['What is not here yet', 'The rupee and external exposure; sector atlases; GDP decomposition; incremental capital-output ratios against East Asia; the corporate size distribution. Each exists as separate work and will be folded in. Fiscal federalism, which used to head this list, now has a view of its own.']
  ]
};

/* -------------------------------------------------------------- topics */

const TOPICS = [
  ['The size of the consuming market', 'consumption', 'markers'],
  ['What people spend', 'states', 'mpce-states'],
  ['Private corporate investment', 'investment', 'invest-live'],
  ['Who actually invests', 'investment', 'invest-owner'],
  ['Wage growth by tier', 'labour', 'decile-growth'],
  ['Job quality against pay', 'labour', 'lqi-vs-pay'],
  ['The 616-million lattice', 'labour', 'lattice'],
  ['Unemployment by state', 'states', 'work-states'],
  ['Who gains from the new award', 'fiscal', 'fc-shift'],
  ['What the Union does not share', 'fiscal', 'outside-pool'],
  ['Women in the labour force', 'states', 'work-states'],
  ['Profit margins by sector', 'corporate', 'profit-measures'],
  ['R&D and exports', 'corporate', 'flywheel'],
  ['Risk capital', 'capital', 'savings-funnel'],
  ['The input cost stack', 'costs', 'cost-table'],
  ['Cost of capital', 'costs', 'capital-rates'],
  ['Consumption and wealth inequality', 'consumption', 'inequality'],
  ['Proposed measures', 'what-follows', 'levers']
];

/* --------------------------------------------------------------- views */

const VIEWS = {

  overview: {
    name: 'Overview',
    eyebrow: 'The Indian economy, by theme',
    h1: 'What the headline figures show',
    lede: 'Eight headline figures, a summary of what the compiled sources measured, and two of the central series. Every exhibit carries its own source line and a provenance flag; those read straight from the statistical system\'s own API are marked live. Where a reading draws a conclusion across two series, it says so.',
    parts: [
      ['Where things stand', 'Eight figures, each plotted and sourced in the themes that follow.', ['vitals']],
      ['A summary of the figures', 'What the compiled sources measured, stated before any of it is plotted.', ['narrative']],
      ['Two of the central series', 'The size of the consuming market, and private corporate investment.', ['markers', 'invest-live']],
      ['Five measurements worth stating precisely', 'Each is plotted and sourced in its own theme.', ['findings']],
      ['How the measures relate', 'Which figures bear on which. A map of the relationships, not a demonstration of them.', ['chain']],
      ['By theme', 'The exhibits, arranged by subject.', ['doors']],
      ['Or go straight to an exhibit', 'Each link opens the main exhibit on that topic.', ['topics']],
      [GAP, '', ['gaps']]
    ]
  },

  labour: {
    name: 'Labour',
    eyebrow: 'Jobs, pay and who holds them',
    h1: 'Is work paying more, and for whom?',
    lede: 'Six hundred and sixteen million workers, and what the surveys record about the work they hold and what it pays. The structure of employment, the distribution of earnings, and the change in both between 2017-18 and 2023-24 — which runs in opposite directions for salaried and casual work.',
    parts: [
      ['Where things stand', 'Four figures on pay and its direction.', ['vitals-labour']],
      ['The headline rates, refreshed from the source', 'Participation, employment and unemployment as the survey now reports them.', ['plfs-trend']],
      ['The structure of employment', 'How 616 million people are distributed across kinds of work, and how secure each is.', ['lattice', 'status-states', 'decade-decomp', 'firm-size', 'contract-share', 'agri-share']],
      ['What work pays', 'The distribution, and the many bases on which pay can be measured.', ['quantiles', 'earn-ladder', 'pay-ladder', 'pay-reconcile', 'pay-states']],
      ['Change in real earnings by tier', 'Cumulative real change between 2017-18 and 2023-24, decile by decile and threshold by threshold.', ['decile-growth', 'thresholds', 'scissors']],
      ['Job quality against pay', 'A job-quality index and real earnings over the same period, plotted together.', ['lqi-vs-pay', 'lqi-groups']],
      ['Protected-job creation and the inflow', 'New protected jobs each year set against the number of entrants to the labour force.', ['supply', 'channels', 'gig', 'it-split', 'fresher']],
      ['Human capital and state capacity', 'Two slower-moving measures that the exhibits above do not capture.', ['foundations']],
      [GAP, '', ['gaps']]
    ]
  },

  consumption: {
    name: 'Consumption',
    eyebrow: 'Who can actually buy',
    h1: 'How large is the consuming market, and how is spending spread?',
    lede: 'How large the consuming market is, counted four ways that do not quite agree, and what a person actually spends in a month, state by state. The four markers measure related but distinct things, so they are shown separately rather than reconciled into one figure.',
    parts: [
      ['The shape of the market', 'Population and spending power are mirror images.', ['pyramid', 'markers', 'middle-class', 'price-filter']],
      ['What a person actually spends', 'Consumption measured directly rather than modelled.', ['mpce-states', 'saving-demand']],
      ['The tiers, and what they are worth', 'Each tier set against the country it resembles on income.', ['tiers', 'demand', 'per-capita', 'price-tiers']],
      ['Urban stratification', 'The consuming class is a stratum inside the big cities, not the big cities themselves.', ['asymmetry', 'tier-savings', 'tier-stress']],
      ['How unevenly it is spread', 'Consumption, income and wealth give three different answers, and they are not in conflict.', ['gini-states', 'inequality', 'income-dist']],
      [GAP, '', ['gaps']]
    ]
  },

  investment: {
    name: 'Investment',
    eyebrow: 'Capital formation in the real economy',
    h1: 'How much do companies invest, and who else does?',
    lede: 'Gross fixed capital formation by the sector doing it, read from the national accounts directly on MoSPI\'s current 2022-23 base. Total investment is 31.7 per cent of GDP in 2024-25 and the private corporate share 10.2 per cent; households are the largest single investing sector. The superseded 2011-12 base, which carries thirteen years and disagrees with the newer one, is one option away on each exhibit.',
    parts: [
      ['Investment by the sector doing it', 'Gross fixed capital formation split by who is spending.', ['invest-live', 'invest-owner']],
      ['The long run', 'Twenty-one years on a consistent definition, from the published series.', ['invest', 'firms-did']],
      ['Cross-checks on the headline number', 'Physical volume proxies against the national-accounts series, and what the comparison can and cannot show.', ['proxies', 'proxy-cagr']],
      ['From saving to capital formation', 'Each stage between household saving and productive capital, with the quantity at each.', ['saving-demand', 'capital-pipe']],
      [GAP, '', ['gaps']]
    ]
  },

  saving: {
    name: 'Saving',
    eyebrow: 'Where saving comes from, and what it becomes',
    h1: 'Who saves, how much, and in what form?',
    lede: 'The four saving sectors the national accounts recognise, read live from MoSPI, and the map that places them against the rest of the subject. Gross saving is 34.7 per cent of GDP in 2024-25 on the current 2022-23 base; households supply roughly three-fifths of it, and general government supplies a negative amount. The older 2011-12 base, which carries the history and disagrees with the newer one, is one option away on the second exhibit.',
    parts: [
      ['The map', 'The whole subject on one page, with the gaps marked.', ['saving-tree']],
      ['Who saves', 'The four sectors, latest year and year by year.', ['saving-sector-now', 'saving-sector', 'saving-demand']],
      ['What households do with it', 'The split between financial and physical assets, what the financial half is held in, and what households borrow against it.', ['savings-mix', 'fin-assets', 'hh-financial']],
      ['Saving from abroad', 'Direct and portfolio investment, on a balance-of-payments basis.', ['fdi-flows', 'fpi-flows']],
      [GAP, '', ['gaps']]
    ]
  },

  capital: {
    name: 'Risk capital',
    eyebrow: 'From saving to risk capital',
    h1: 'How much saving reaches risk capital, and through what?',
    lede: 'The stages between gross saving and the capital that funds a new business, with a quantity at each, and then the two pools measured directly: registered private funds from SEBI\'s quarterly returns, and what firms actually raised in the public markets. Where saving itself comes from is a separate page.',
    parts: [
      ['Where things stand', 'Four figures on the funnel.', ['vitals-capital']],
      ['The funnel', 'Each stage, as a share of GDP.', ['savings-funnel', 'risk-capital-gdp', 'private-sources', 'who-controls']],
      ['The private pool, measured directly', 'Registered private funds, from the regulator\'s own quarterly returns.', ['aif-stock', 'aif-trend']],
      ['The public pool', 'What firms actually raise in the markets, and what the market is worth.', ['ipo-split', 'primary-mix', 'market-value']],
      ['What companies do with their profits', 'Financial investments set against capital expenditure, BSE 500.', ['corp-financial']],
      [GAP, '', ['gaps']]
    ]
  },

  corporate: {
    name: 'Corporate sector',
    eyebrow: 'Profits, concentration and research',
    h1: 'How have profits, research and concentration moved?',
    lede: 'Corporate profit as a share of output, how concentrated it is, and what firms spend on research. Profit is at the highest share in the series and R&amp;D intensity is 0.64 per cent of GDP. The concentration exhibit carries the formalisation caveat, which bears on how it is read.',
    parts: [
      ['Profits against sales and output', 'Four bases for the same question \u2014 margin, share of GDP, ratio to wages, share of value added. Pick one; the chart redraws, and its reading and source change with it.', ['profit-measures', 'surplus']],
      ['Where the profit sits', 'Concentration by sector. The exhibits carry the formalisation caveat, which bears on how it is read.', ['concentration', 'duopolies']],
      ['Research spending and exports', 'R&D intensity, who funds it, and the composition of exports alongside it.', ['rnd', 'rnd-score', 'flywheel', 'ind-china-korea']],
      [GAP, '', ['gaps']]
    ]
  },

  costs: {
    name: 'Costs and exports',
    eyebrow: 'What it costs to produce here',
    h1: 'What does it cost to produce in India, input by input?',
    lede: 'What it costs to produce in India, input by input, against peer economies: above them on capital, power, fuel, land and compliance, below them on corporate tax and wages. Each column is a separate comparison against a different peer set, and they are never summed into one index.',
    parts: [
      ['Four costs set administratively', 'Tariffs, levies and administered prices, as published.', ['vitals-gov']],
      ['The cost stack against peers', 'Unit by unit, never summed.', ['cost-table', 'capital-rates', 'real-rates', 'power', 'ind-land', 'fuel']],
      ['The aggregate comparison', 'A composite cost measure against peer economies, and export shares by sector.', ['disability', 'sector-exports', 'labour-export', 'external']],
      [GAP, '', ['gaps']]
    ]
  },

  states: {
    name: 'States',
    eyebrow: 'The same questions, geography by geography',
    h1: 'How much does each measure differ by state?',
    lede: 'Seven exhibits read straight from MoSPI\'s open API covering all thirty-six states and union territories, and two compiled cost exhibits that say so. Two of them carry a dropdown, so one ranking serves several measures. The spread from top to bottom on income per head is roughly tenfold, which is the context for every national average elsewhere on this dashboard.',
    parts: [
      ['Income', 'What the state produces per person.', ['nsdp-states']],
      ['Spending', 'What a person in it actually spends in a month, and how unevenly.', ['mpce-states', 'gini-states']],
      ['Work', 'Participation, employment and unemployment. Pick the measure; the ranking redraws.', ['work-states']],
      ['The kind of work, and what it pays', 'The mix of self-employment, wage work and casual labour, then what each pays. Pick the pay measure; the ranking redraws.', ['status-states', 'pay-states']],
      ['Costs that differ by state', 'The two cost cuts that go below the national figure.', ['power', 'ind-land']],
      [GAP, '', ['gaps']]
    ]
  },

  fiscal: {
    name: 'Federalism',
    eyebrow: 'Revenue, transfers and the Finance Commission',
    h1: 'Who raises public revenue, and how is it divided?',
    lede: 'Most of what governments do that bears on the economic base — schools, clinics, land records, policing, local roads — is a state subject; most tax is a Union one. The system that transfers between them was rebuilt this year: the Sixteenth Finance Commission reported in November 2025 and its award runs from April 2026. It left the headline share at 41 per cent and changed the criteria that earn it and what the grants buy.',
    parts: [
      ['The headline', '', ['vitals-fiscal']],
      ['The share, and what it is a share of', 'The states\' share of the divisible pool, and the pool\'s own share of gross tax revenue.', ['fc-gtr-trend', 'pool-share', 'outside-pool']],
      ['The new award', 'The criteria the Sixteenth Commission used, the resulting shares, and the change from the Fifteenth.', ['fc-weights', 'fc-shares', 'fc-shift']],
      ['How the money arrives', 'The split between untied devolution and tied transfers, and what the grants are for.', ['transfer-mix', 'fc-grants-purpose']],
      ['What a state raises itself', 'Own tax revenue as a share of state output, 2023-24.', ['own-tax-states']],
      [GAP, '', ['gaps']]
    ]
  },

  'state-profile': {
    name: 'One state at a time',
    eyebrow: 'The same series, sliced by place',
    h1: 'Every measure, for one state',
    lede: 'The ranked exhibits under The states ranked answer which state is highest on a given measure. This answers the other question: where one state sits on all of them at once. Pick a state and every figure below changes. Each tile gives the value, the rank, and how many states carry a figure for that measure \u2014 which is not the same number on every tile.',
    parts: [
      ['Pick a state', '', ['state-profile']],
      [GAP, '', ['gaps']]
    ]
  },

  'what-follows': {
    name: 'What follows',
    eyebrow: 'What is measured, what is inferred, and what is proposed',
    h1: 'What the data does not settle',
    lede: 'Each claim in the compiled work set against the exhibits that bear on it, a map of how the measures relate, and the measures that have been proposed. The last of these is the source work\'s own scoring of impact and difficulty rather than a measurement, and is flagged as such.',
    parts: [
      ['How the measures relate', 'A map of which figures bear on which. The arrows are relationships asserted by the source work, not results of a test run here.', ['chain']],
      ['Each claim against its evidence', 'What is measured, what is inferred from the measurements, and how far each is established.', ['scorecard']],
      ['Measures that have been proposed', 'Ranked by the source work on its own judgement of impact and difficulty. The ranking is an opinion, not a measurement, and is flagged as one on the exhibit.', ['levers', 'lever-table']],
      [GAP, '', ['gaps']]
    ]
  }
};

/* --------------------------------------------------------------- method */

const METHOD = `
<p><b>Read this before quoting a number.</b> Every exhibit carries its own source line, and a provenance
flag: <span class="flag live">live</span> means read straight from an official API at page load,
<span class="flag published">published</span> means taken directly from an official release,
<span class="flag derived">derived</span> means computed here from published aggregates with the method stated,
<span class="flag estimated">estimated</span> means a judgemental estimate where no official series exists, and
<span class="flag industry">industry</span> means an industry-body or consultancy figure that is not
independently auditable.</p>

<h3>What "live" means, and what it does not</h3>
<p>A live exhibit is rebuilt from MoSPI's eSankhyiki open API on a schedule and committed into this
repository, so when the statistical system publishes a new year the chart changes without anyone editing it.
Its source line and its year are written by the fetcher from the API's own metadata rather than typed in.
What that does <i>not</i> mean: the national accounts publish each year several times — advance, provisional,
revised, final — and the fetcher always takes the most settled estimate available, so a figure can change
because a revision landed rather than because the economy did. Exhibits whose sources are reports, surveys
and company filings rather than feeds cannot update themselves, are not marked live, and carry the date of the
work they came from.</p>

<h3>Two yardsticks, never mixed</h3>
<p>Employment counts are PLFS 2025, persons aged 15 and above, usual status (principal plus subsidiary),
against a total of 616 million. Decade totals and growth decompositions use RBI India-KLEMS, which puts FY24
employment at 643.3 million. The gap is partly definitional and partly a population denominator fifteen years
past its last census. The two series are never combined within a single calculation.</p>

<h3>Breaks in the series</h3>
<p>The PLFS sampling design changed in January 2025 and the reference period moved from July–June to the
calendar year. MoSPI's own press note states that 2025 "may not be strictly comparable" with earlier years.
Growth calculations therefore stop at 2023-24 and use the consistent 2017-18 to 2023-24 window; 2025 is used
only for cross-sectional structure, and the live trend exhibit plots the agriculture-year rounds only. GDP
back-series, employment surveys and consumption-survey discontinuities are all contested.</p>

<h3>What is plotted, and what is not</h3>
<p>Where a source publishes endpoints but not a path, only the endpoints are drawn. Where a year is
unpublished, the line breaks rather than being interpolated. Where a figure is a residual of two published
numbers, the card says so. In the state exhibits, a state that has not reported the latest year is left out
rather than shown on an older one.</p>

<h3>How calculations are done</h3>
<p>Real series are deflated by CPI-Combined (2012=100), MoSPI annual averages; the compound annual increase
over 2017-18 to 2023-24 was 5.33%. Casual daily wages are converted at 25 working days a month. Net corporate
income is defined as staff cost plus operating profit — a construct, not a published statistic, and not
comparable with the ASI net-value-added series shown alongside it. Cost comparisons are converted at about
₹85 to the dollar. Shares of GDP in the live exhibits are computed against GDP at current prices from the same
release, so numerator and denominator always share a vintage.</p>

<h3>Known weaknesses</h3>
<ul>
  <li><b>The protected tier is derived.</b> PLFS publishes each condition of employment separately but not the
  share holding all three. The central estimate is 35% of regular salaried, with a defensible range of 31–42%.
  The headline "13.5% of net additions were protected" should always be quoted with that range.</li>
  <li><b>The gig workforce is the weakest number here.</b> Every official statement traces to one NITI Aayog
  brief of June 2022.</li>
  <li><b>Published earnings are means, not medians.</b> The live state pay exhibit is a mean, and nationally
  the mean sits 1.51× above the median. Ranking states by mean pay puts small union territories of mostly
  government employment above large labour markets.</li>
  <li><b>Survey data under-captures the top.</b> PLFS implies about 2.2 million salaried workers above ₹1 lakh
  a month; income-tax filings show far more individuals above ₹10 lakh a year. The executive tier should be
  read as a lower bound, and every inequality measure computed from PLFS as understated.</li>
  <li><b>Consumption inequality is not income inequality.</b> The state Gini exhibit measures spending, which
  cannot rise proportionally with income. Treat it as a floor.</li>
  <li><b>Inequality estimates are a lower bound</b> by their own authors' account, who note that Indian
  economic data quality is poor and has declined.</li>
</ul>

<h3>Not here yet</h3>
<p>District cuts; fiscal federalism; the rupee and external exposure; sector atlases; GDP decomposition;
incremental capital-output ratios against East Asia; corporate size distribution. Each exists as separate work
and will be folded in.</p>

<h3>Colour and accessibility</h3>
<p>The four series colours are fixed in order and were checked against the OKLab lightness band, a chroma
floor, all-pairs colour-vision-deficiency separation, a normal-vision separation floor and 3:1 contrast
against the card surface. No chart uses a second vertical axis. Every chart answers on hover and has a table
view beneath it.</p>
`;
