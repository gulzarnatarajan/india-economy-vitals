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

const ORDER = ['overview', 'labour', 'consumption', 'investment', 'capital',
  'corporate', 'costs', 'states', 'fiscal', 'what-follows'];
const GAP = 'What this view cannot answer yet';

/* ---------------------------------------------------- headline tile sets */

C('vitals', {
  kind: 'kpis', wide: true,
  items: [
    { v: '~140M', l: 'people in the real consuming class — about 10% of India' },
    { v: '11–12%', l: 'of GDP: private corporate investment, stuck for ~15 years' },
    { v: '13.5%', l: 'of the decade\'s net job additions were protected formal jobs', s: 'EPFO-based upper bound: 23%' },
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
    { v: '5.2%', l: 'corporate profit as a share of GDP, FY26 — an all-time high', s: '2.6× the FY20 level', c: 'ochre' }
  ]
});

C('vitals-capital', {
  kind: 'kpis', wide: true,
  items: [
    { v: '₹8.5 L cr', l: 'domestic public-equity inflows in FY26, powered by systematic investment plans', c: 'teal' },
    { v: '₹1.8 L cr', l: 'domestic private risk capital — about 70% of it individual money' },
    { v: '₹0', l: 'held in alternative investment funds by EPFO and NPS, on ₹39 lakh crore of assets' },
    { v: '₹43 L cr', l: 'BSE 500 financial investments — nearly four times their capex', c: 'ochre' }
  ]
});

/* ------------------------------------------------------------ narrative */

C('narrative', {
  kind: 'essay', wide: true,
  title: 'The narrow base',
  sub: 'The argument this dashboard sets out to test, stated plainly before any of it is plotted.',
  paras: [
    'India is growing quickly. It is also growing on a base that is narrower than the growth rate suggests — narrow in who can buy, narrow in who invests, and narrow in who holds work that pays enough to accumulate anything. The question here is not whether growth is fast. It is whether the foundation under it is wide enough for that growth to last.',
    'Start with demand. Roughly a tenth of the population — on the order of 140 million people — accounts for about two-thirds of all discretionary spending. Four independent methods land in the same place: income surveys, bottom-up spending models, the penetration of goods that only a consuming household buys, and per-capita consumption measured directly in the household expenditure survey. Cars reach eight per cent of households. Air conditioners thirteen. Passports about ten. Income tax is actually paid by between one and three per cent of the population. Whichever marker is picked, the consuming class is Mexico-sized inside a country of 1.4 billion.',
    'Now the other blade. Private corporate investment has sat near 11 per cent of GDP for fifteen years, through two investment cycles, a corporate tax cut and a balance-sheet clean-up. The recovery in headline investment has come from government capital expenditure and from households, not from companies. Firms more profitable than they have been in two decades are putting the proceeds into financial assets rather than capacity. A company looking at a market of 140 million buyers and a cost structure distorted upward by power, land, fuel and finance does not build the plant.',
    'Those two facts are connected, and the connection runs through the labour market. Between 2017-18 and 2023-24 the real earnings of regular salaried workers — the tier that is supposed to <i>be</i> the consuming class — fell in eight of ten deciles, while casual labourers gained in all ten. Participation rose by about ten percentage points and measured unemployment halved over the same years. More people are counted as working. The work pays less. A consuming class cannot be built out of jobs whose real pay is falling.',
    'Beneath all of it sit two foundations no cyclical measure reaches: human capital, where about half of Grade 5 children cannot read a Grade 2 text, and state capacity, where a quarter of sanctioned central-government posts are unfilled. These are the slowest constraints and the hardest to move, and they bound how wide the base can become at all.',
    'That is the hypothesis. What follows is the evidence for it, theme by theme, with every exhibit carrying its own source line and provenance flag — and with the exhibits read straight from the statistical system\'s own API marked <span class="flag live">live</span>, so that the parts of this picture able to keep themselves current do.'
  ],
  source: 'A synthesis of the exhibits in the views that follow. Each claim above is plotted and sourced in its own theme; nothing is asserted here that is not shown there.'
});

C('findings', {
  kind: 'prose', wide: true,
  title: 'Five findings',
  sub: 'Each comes from an exhibit in this dashboard, and each cuts against a common reading of the data.',
  items: [
    ['The consuming class is Mexico-sized, and four independent methods agree.', 'Income surveys, bottom-up spending models, asset penetration and the household expenditure survey\'s own per-capita figures all land near 140 million people — about a tenth of India. <a href="#consumption/@markers">See the markers →</a>'],
    ['The wage-growth debate has the tiers the wrong way round.', 'Real earnings of regular salaried workers fell in eight of ten deciles while casual labourers gained in all ten. The worst-hit decile was the ₹17,000–21,000 band. <a href="#labour/@decile-growth">See the decile data →</a>'],
    ['Job quality and pay have come apart.', 'Contracts, provident-fund coverage and paid leave all spread between 2017-18 and 2025 — a 14.1% gain. Real pay inside those jobs fell 3.8%. <a href="#labour/@lqi-vs-pay">See the divergence →</a>'],
    ['The K-shape sits at the top 1%, not the top decile.', 'Everyone above ₹32,000 a month lost real ground over six years. Only the threshold above ₹75,000 gained. The professional middle class is on the lower arm. <a href="#labour/@thresholds">See the thresholds →</a>'],
    ['Low unemployment is not a sign of plenty.', 'The states with the highest measured unemployment are among the richest and best-educated; the lowest rates are in some of the poorest states. Where there is nothing to live on while searching, not working is not an option. <a href="#states/@ur-states">See it state by state →</a>']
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
  capital: [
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
  'what-follows': [
    ['Whether any of this is politically possible', 'The reform map positions levers by difficulty, which is a judgement, not a measurement. It is flagged as an estimate for that reason.'],
    ['What each lever would cost', 'The table names trade-offs. It does not price them, and nothing here should be read as a fiscal estimate.'],
    ['What is not here yet', 'The rupee and external exposure; sector atlases; GDP decomposition; incremental capital-output ratios against East Asia; the corporate size distribution. Each exists as separate work and will be folded in. Fiscal federalism, which used to head this list, now has a view of its own.']
  ]
};

/* -------------------------------------------------------------- topics */

const TOPICS = [
  ['The consuming class', 'consumption', 'markers'],
  ['What people spend', 'states', 'mpce-states'],
  ['The investment strike', 'investment', 'invest-live'],
  ['Who actually invests', 'investment', 'invest-owner'],
  ['Wage growth by tier', 'labour', 'decile-growth'],
  ['Job quality against pay', 'labour', 'lqi-vs-pay'],
  ['The 616-million lattice', 'labour', 'lattice'],
  ['Unemployment by state', 'states', 'ur-states'],
  ['Who gains from the new award', 'fiscal', 'fc-shift'],
  ['What the Union does not share', 'fiscal', 'outside-pool'],
  ['Women in the labour force', 'states', 'lfpr-states'],
  ['Profits without prosperity', 'corporate', 'profit-sales'],
  ['R&D and exports', 'corporate', 'flywheel'],
  ['Risk capital', 'capital', 'savings-funnel'],
  ['The cost wedge', 'costs', 'cost-table'],
  ['Cost of capital', 'costs', 'capital-rates'],
  ['Inequality', 'consumption', 'inequality'],
  ['The reform map', 'what-follows', 'levers']
];

/* --------------------------------------------------------------- views */

const VIEWS = {

  overview: {
    name: 'Overview',
    eyebrow: 'Structural diagnostic · Indian economy',
    h1: 'Is India\'s growth broad-based?',
    lede: 'India grows fast, on a thin foundation. The argument in full, then the evidence by theme — labour, consumption, investment, capital, the corporate sector, costs and the states — with every exhibit carrying its own source line, and those read straight from the statistical system\'s API marked as live.',
    parts: [
      ['Where things stand', 'Eight figures that frame everything below.', ['vitals']],
      ['The argument', 'Read this first. Everything after it is evidence.', ['narrative']],
      ['The two blades, one chart each', 'Narrow demand, and the investment that does not follow it.', ['markers', 'invest-live']],
      ['Five findings', 'Where this dashboard contradicts the standard account.', ['findings']],
      ['How it all links up', 'Strip the thesis to its skeleton and it is a hierarchy of causes.', ['chain']],
      ['By theme', 'The evidence, arranged by subject.', ['doors']],
      ['Or go straight to an exhibit', 'Each link opens the main exhibit on that topic.', ['topics']],
      [GAP, '', ['gaps']]
    ]
  },

  labour: {
    name: 'Labour',
    eyebrow: 'Jobs, pay and who holds them',
    h1: 'Is work paying more, and for whom?',
    lede: 'Six hundred and sixteen million workers, a minority of whom hold anything that could be called a protected job. This view sets the structure of employment against what it pays — and finds the two moving in opposite directions for exactly the tier that is supposed to be the consuming class.',
    parts: [
      ['Where things stand', 'Four figures on pay and its direction.', ['vitals-labour']],
      ['The headline rates, refreshed from the source', 'Participation, employment and unemployment as the survey now reports them.', ['plfs-trend']],
      ['The structure of employment', 'How 616 million people are distributed across kinds of work, and how secure each is.', ['lattice', 'status-states', 'decade-decomp', 'firm-size', 'contract-share', 'agri-share']],
      ['What work pays', 'The distribution, and the many bases on which pay can be measured.', ['quantiles', 'earn-ladder', 'pay-ladder', 'pay-reconcile', 'earn-states']],
      ['Who gained and who did not', 'The headline correction: the tiers in the wage debate are inverted.', ['decile-growth', 'thresholds', 'scissors']],
      ['Quality against pay', 'Formalisation spread. Real pay inside the formal jobs fell.', ['lqi-vs-pay', 'lqi-groups']],
      ['The supply of good jobs', 'Protected-job creation against the inflow it must absorb.', ['supply', 'channels', 'gig', 'it-split', 'fresher']],
      ['The foundation underneath', 'The constraint no cyclical measure reaches.', ['foundations']],
      [GAP, '', ['gaps']]
    ]
  },

  consumption: {
    name: 'Consumption',
    eyebrow: 'Who can actually buy',
    h1: 'How big is the market, really?',
    lede: 'The demand blade. Market size as finely as the data allows, from four independent directions — and measured directly, state by state, in what a person actually spends in a month. Pick the wrong marker and you mis-size your market by an order of magnitude.',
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
    h1: 'Why do companies not build?',
    lede: 'Private corporate investment has sat near 11 per cent of GDP for fifteen years, through two cycles, a corporate tax cut and a balance-sheet clean-up. The headline recovery came from government and households. These exhibits read from the national accounts directly, so they move when the accounts do.',
    parts: [
      ['The strike, and who is not on it', 'Investment by the sector doing it.', ['invest-live', 'invest-owner']],
      ['The long run', 'Twenty-one years on a consistent definition, from the published series.', ['invest', 'firms-did']],
      ['Can the headline number be trusted', 'Volume proxies against real GDP, and what the split does and does not prove.', ['proxies', 'proxy-cagr']],
      ['From saving to capital', 'The mechanism that is supposed to turn one into the other.', ['saving-demand', 'capital-pipe']],
      [GAP, '', ['gaps']]
    ]
  },

  capital: {
    name: 'Capital',
    eyebrow: 'Savings, risk capital and where it stops',
    h1: 'Why does domestic money not fund domestic business?',
    lede: 'A large and growing savings pool, almost none of which reaches private markets: about half a per cent of GDP, against roughly seventeen per cent in the United States. This view follows the money from the household to the firm and shows where it stops.',
    parts: [
      ['Where things stand', 'Four figures on the funnel.', ['vitals-capital']],
      ['What households do with their savings', 'The mix, and how it has shifted.', ['savings-mix', 'fin-assets', 'saving-demand']],
      ['The funnel', 'Each stage, and what is lost at it.', ['savings-funnel', 'risk-capital-gdp', 'private-sources', 'who-controls']],
      ['What companies do with their profits', 'Financial investments at nearly four times capital expenditure.', ['corp-financial']],
      [GAP, '', ['gaps']]
    ]
  },

  corporate: {
    name: 'Corporate sector',
    eyebrow: 'Profits, concentration and research',
    h1: 'Who is capturing the growth?',
    lede: 'Corporate profit sits at a share of GDP not seen before, and it has concentrated. Research spending has not followed. This view sets profit against wages, concentration against formalisation, and India\'s research intensity against the countries it hopes to export like.',
    parts: [
      ['Profits without prosperity', 'The other blade of the scissors, and why it is sector-specific.', ['profit-sales', 'profit-gdp', 'prof-wage', 'net-income-share', 'surplus']],
      ['Where the profit sits', 'Concentration is real — but read it as a symptom of formalisation before reading it as a cause.', ['concentration', 'duopolies']],
      ['Research and the flywheel', 'The market-size constraint on research, and what it costs in exports.', ['rnd', 'rnd-score', 'flywheel', 'ind-china-korea']],
      [GAP, '', ['gaps']]
    ]
  },

  costs: {
    name: 'Costs and exports',
    eyebrow: 'What it costs to produce here',
    h1: 'Which costs are policy-made, and what do they cost at the factory gate?',
    lede: 'A cost structure distorted upward in specific, identifiable places — capital, power, fuel, land, compliance — alongside a genuine advantage on corporate tax and wages. Fuel, power and land are not market outcomes. They are decisions, which is what makes them changeable.',
    parts: [
      ['The policy-made costs, in four numbers', 'These are the ones a government can change.', ['vitals-gov']],
      ['The cost stack against peers', 'Unit by unit, never summed.', ['cost-table', 'capital-rates', 'real-rates', 'power', 'ind-land', 'fuel']],
      ['What it adds up to at the gate', 'The net cost disability, and where the export door is open.', ['disability', 'sector-exports', 'labour-export', 'external']],
      [GAP, '', ['gaps']]
    ]
  },

  states: {
    name: 'States',
    eyebrow: 'The same questions, geography by geography',
    h1: 'How different is one India from another?',
    lede: 'The first nine exhibits are read straight from MoSPI\'s open API and cover all thirty-six states and union territories; the two cost exhibits at the end are compiled, and say so. The spread from top to bottom on income per head is roughly tenfold — which is why every national average elsewhere on this dashboard is an average across that spread.',
    parts: [
      ['Income', 'What the state produces per person.', ['nsdp-states']],
      ['Spending', 'What a person in it actually spends in a month, and how unevenly.', ['mpce-states', 'gini-states']],
      ['Work', 'Who is in the labour force, how many are working, and what happens to those looking.', ['lfpr-states', 'wpr-states', 'ur-states']],
      ['The kind of work, and what it pays', 'A regular wage job is the scarce thing, the scarcity is uneven, and the three kinds of work are not paid alike.', ['status-states', 'pay-kinds', 'casual-wage']],
      ['Costs that differ by state', 'The two cost cuts that go below the national figure.', ['power', 'ind-land']],
      [GAP, '', ['gaps']]
    ]
  },

  fiscal: {
    name: 'Federalism',
    eyebrow: 'Who raises the money, and who does the governing',
    h1: 'The states do the work the base needs. The centre collects the tax.',
    lede: 'Almost everything on this dashboard that would broaden the economic base — a school that teaches reading, a clinic that works, a land record you can rely on, a police station, a road to the next town — is a state subject. Almost all of the tax is a Union one. The system that bridges that gap was rebuilt this year: the Sixteenth Finance Commission reported in November 2025 and its award runs from April 2026. It kept the headline share exactly where it was and changed almost everything else about how it is earned and what the grants are for.',
    parts: [
      ['The headline', '', ['vitals-fiscal']],
      ['The share, and what it is a share of', 'The number that gets argued about, and the number that decides how much it is worth.', ['fc-gtr-trend', 'pool-share', 'outside-pool']],
      ['The new award', 'What the Sixteenth Commission changed, and who it moves money towards.', ['fc-weights', 'fc-shares', 'fc-shift']],
      ['What the money arrives with', 'How much of it a state may actually decide, and what the grants now buy.', ['transfer-mix', 'fc-grants-purpose']],
      ['What a state raises itself', 'The other side of the ledger, and the narrowest spread on this dashboard.', ['own-tax-states']],
      [GAP, '', ['gaps']]
    ]
  },

  'what-follows': {
    name: 'What follows',
    eyebrow: 'The diagnosis, and the levers',
    h1: 'If this is right, what should change?',
    lede: 'The argument reduced to its skeleton, a claim-by-claim assessment of how well the evidence supports it, and a map of the available levers sorted by what policy can move quickly and what it cannot. A menu of options and trade-offs, not prescriptions.',
    parts: [
      ['The diagnosis in one page', 'Two chains, one root.', ['chain']],
      ['How each claim holds up', 'Claim by claim, with the evidence for each.', ['scorecard']],
      ['The levers, ranked by impact against difficulty', 'The uncomfortable shape: the highest-impact levers are also the slowest.', ['levers', 'lever-table']],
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
