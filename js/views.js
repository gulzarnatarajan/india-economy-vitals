/* ==========================================================================
   India Vitals — views
   The same cards, arranged around the question each reader actually asks.
   A view is { name, eyebrow, h1, lede, parts }, where each part is
   [ heading, sub-heading, [card ids] ].
   Every view ends with what it cannot answer. That section is not decoration:
   it is the difference between a dashboard and a claim.
   ========================================================================== */

const ORDER = ['overview', 'government', 'think-tanks', 'academia', 'private-sector'];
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

C('findings', {
  kind: 'prose', wide: true,
  title: 'Five findings',
  sub: 'Each comes from an exhibit in this view or in the academic one.',
  items: [
    ['The consuming class is Mexico-sized, and four independent methods agree.', 'Income surveys, bottom-up spending models, asset penetration and PRICE\'s own urban-tier data all land near 140 million people — about a tenth of India. <a href="#think-tanks/@markers">See the markers →</a>'],
    ['The wage-growth debate has the tiers the wrong way round.', 'Real earnings of regular salaried workers fell in eight of ten deciles while casual labourers gained in all ten. The worst-hit decile was the ₹17,000–21,000 band. <a href="#think-tanks/@decile-growth">See the decile data →</a>'],
    ['Job quality and pay have come apart.', 'Contracts, provident-fund coverage and paid leave all spread between 2017-18 and 2025 — a 14.1% gain. Real pay inside those jobs fell 3.8%. <a href="#think-tanks/@lqi-vs-pay">See the divergence →</a>'],
    ['The K-shape sits at the top 1%, not the top decile.', 'Everyone above ₹32,000 a month lost real ground over six years. Only the threshold above ₹75,000 gained. The professional middle class is on the lower arm. <a href="#think-tanks/@thresholds">See the thresholds →</a>'],
    ['India\'s costs are a wedge, not a level.', 'High where policy makes them so — capital, power, fuel, land, compliance — and a genuine advantage on corporate tax and wages. Factory wages are the lowest in Asia and the net cost disability is still 10–20%. <a href="#private-sector/@disability">See the disability →</a>']
  ]
});

/* --------------------------------------------------------------- gaps */

const GAPS = {
  government: [
    ['Whether a particular scheme is working', 'That needs each scheme\'s own records. None are loaded here, and the three official job counts for electronics manufacturing alone differ by a factor of two.'],
    ['State and district figures', 'Almost everything here is national. Industrial power tariffs and industrial land are the only state-level cuts, and they stop at the state.'],
    ['A single cost index', 'Units differ across the cost table — per cent, dollars per kWh, dollars per litre, share of GDP — and are deliberately never summed. There is no one number for "how expensive is India".']
  ],
  'think-tanks': [
    ['Several cuts at once', 'For example young women graduates in one state. Official tables give a few cuts at a time; the rest needs the PLFS unit records.'],
    ['Salary bands and median pay by group', 'Official tables give averages only. Medians and the spread of pay need the unit records.'],
    ['The size of the gig workforce', 'Every official statement traces to one NITI Aayog brief of June 2022. e-Shram has registered about 1.2 million platform workers against an estimated 12 million. This is the weakest number on the dashboard; it could plausibly be 8 million or 18 million.']
  ],
  academia: [
    ['Standard errors', 'Not published for pay, education, or the groups used in the quality index. Any cut of your own needs the unit records.'],
    ['The joint distribution of contract, social security and paid leave', 'PLFS publishes each separately and the share with none of the three, but not the share with all three. The protected tier is therefore derived, with a defensible range of 31–42%. This is the single highest-value next computation.'],
    ['Two incompatible employment totals', 'RBI KLEMS puts FY24 employment at 643.3 million; PLFS 2025 implies 616 million. The gap is partly definitional and partly a population denominator fifteen years past its last census. The two are never mixed in one calculation here.'],
    ['Conditions of employment by industry or occupation', 'MoSPI never crosses them. The quality index therefore reports only the groups it can, and treats the ranking as robust and the levels as indicative.']
  ],
  'private-sector': [
    ['Pay by industry within a state', 'The biggest gap for this reader. It needs the PLFS unit records.'],
    ['Vacancies', 'Not in the data used here. Naukri JobSpeak is the usual proxy and is not loaded.'],
    ['The intermediated workforce outside factories', 'The 6.6 million contract-worker figure counts registered factories only. It omits outsourced government staff, hospital and hotel outsourcing, and the staffing industry outside manufacturing — plausibly 2.5 to 4 times as many again, with no official series measuring it.']
  ]
};

/* -------------------------------------------------------------- topics */

const TOPICS = [
  ['The consuming class', 'think-tanks', 'markers'],
  ['The cost wedge', 'government', 'cost-table'],
  ['Cost of capital', 'private-sector', 'capital-rates'],
  ['The investment strike', 'academia', 'invest'],
  ['Physical proxies', 'academia', 'proxies'],
  ['Wage growth by tier', 'think-tanks', 'decile-growth'],
  ['The 616-million lattice', 'academia', 'lattice'],
  ['Job quality against pay', 'think-tanks', 'lqi-vs-pay'],
  ['Profits without prosperity', 'think-tanks', 'profit-sales'],
  ['Risk capital', 'private-sector', 'savings-funnel'],
  ['R&D and exports', 'academia', 'flywheel'],
  ['Inequality', 'think-tanks', 'inequality'],
  ['The reform map', 'government', 'levers']
];

/* --------------------------------------------------------------- views */

const VIEWS = {

  overview: {
    name: 'Overview',
    eyebrow: 'Structural diagnostic · Indian economy',
    h1: 'Is India\'s growth broad-based?',
    lede: 'India grows fast, on a thin foundation. The constraints on sustained, broad-based growth — in numbers, from official sources, with every exhibit carrying its own source line. Start with the headline figures, or open the view built for your work.',
    parts: [
      ['Where things stand', 'Eight figures that frame everything below.', ['vitals']],
      ['Choose your view', 'The same evidence, arranged around the questions each reader asks.', ['doors']],
      ['Or go straight to a topic', 'Each link opens the main exhibit on that topic.', ['topics']],
      ['The shape of the market', 'Who can actually buy — the demand blade.', ['pyramid', 'markers']],
      ['The two blades', 'A cost structure distorted upward in specific places, sitting on low-income demand.', ['invest', 'cost-table']],
      ['How it all links up', 'Strip the thesis to its skeleton and it is a hierarchy of causes.', ['chain']]
    ]
  },

  government: {
    name: 'Senior government',
    eyebrow: 'For a review meeting',
    h1: 'What is the binding constraint, and what can I say about it?',
    lede: 'The diagnosis, then the levers, sorted by what policy can move quickly and what it cannot. Each lever carries its horizon and its trade-off, and the scorecard says plainly which claims the evidence supports.',
    parts: [
      ['The policy-made costs, in four numbers', 'These are the ones a government can change.', ['vitals-gov']],
      ['The diagnosis in one page', 'Two chains, one root.', ['chain']],
      ['What is policy-made, and therefore actionable', 'Fuel, power and land are not market outcomes. They are decisions.', ['cost-table', 'fuel', 'power', 'ind-land']],
      ['What is slow and binding', 'The foundations, and why statute does not reach most workers.', ['foundations', 'firm-size', 'decade-decomp']],
      ['The levers, ranked by impact against difficulty', 'A menu of options and trade-offs, not prescriptions.', ['levers', 'lever-table']],
      ['The verdict you can quote', 'Claim by claim, with the evidence for each.', ['scorecard']],
      [GAP, '', ['gaps']]
    ]
  },

  'think-tanks': {
    name: 'Think tanks',
    eyebrow: 'For commentary and analysis',
    h1: 'What is the story, and what stands out?',
    lede: 'Findings in neutral wording, each traceable to an exhibit and a source. Where this dashboard contradicts the standard account — on wage growth, on where the K-shape sits, on whether formalisation raises pay — the contradiction is set out with the data that produces it.',
    parts: [
      ['Five findings', 'Each comes from an exhibit in this view or in the academic one.', ['findings']],
      ['The narrow base', 'Four independent methods, one answer.', ['pyramid', 'markers', 'middle-class', 'price-filter']],
      ['Who gains and who does not', 'The headline correction: the tiers in the wage debate are inverted.', ['vitals-labour', 'decile-growth', 'thresholds', 'lqi-vs-pay', 'inequality', 'income-dist']],
      ['Profits without prosperity', 'The other blade of the scissors, and why it is sector-specific.', ['profit-sales', 'profit-gdp', 'prof-wage', 'scissors', 'net-income-share']],
      ['Where the profit sits', 'Concentration is real — but read it as a symptom of formalisation before reading it as a cause.', ['concentration', 'duopolies', 'surplus']],
      ['Urban stratification', 'The consuming class is a stratum inside the Big Six, not the Big Six themselves.', ['asymmetry', 'tier-savings', 'tier-stress', 'price-tiers']],
      [GAP, '', ['gaps']]
    ]
  },

  academia: {
    name: 'Academia',
    eyebrow: 'For citation',
    h1: 'Is the trend real, and what drives it?',
    lede: 'The longest consistent series available for each question, with breaks marked, definitions stated, derived quantities labelled as derived, and unpublished years left blank rather than interpolated. Where a number is a construct rather than a published statistic, the card says so.',
    parts: [
      ['The longest consistent series', 'Where a twenty-five-year run exists, it is used.', ['invest', 'firms-did', 'inequality', 'contract-share', 'agri-share']],
      ['Can the headline number be trusted', 'Volume proxies against real GDP, and what the split does and does not prove.', ['proxies', 'proxy-cagr']],
      ['Measurement and construct', 'The three places this dashboard builds a quantity that no official series publishes.', ['lattice', 'lqi-vs-pay', 'lqi-groups', 'net-income-share']],
      ['What drives the trend', 'The savings-to-capital mechanism, and the market-size constraint on R&D.', ['capital-pipe', 'savings-funnel', 'flywheel', 'rnd', 'rnd-score', 'ind-china-korea']],
      ['The supply side of good jobs', 'Protected-job creation against the inflow it must absorb.', ['decade-decomp', 'supply', 'channels']],
      [GAP, '', ['gaps']]
    ]
  },

  'private-sector': {
    name: 'Private sector',
    eyebrow: 'For sizing and siting',
    h1: 'Where is demand, what does labour cost, and where is the capital?',
    lede: 'Market size as finely as the data allows, the full cost stack against peers, what labour actually costs and what it is protected by, and why the capital that should fund private businesses is parked in public markets instead.',
    parts: [
      ['How big is the market, really', 'Pick the wrong marker and you mis-size your market by an order of magnitude.', ['price-filter', 'tiers', 'markers', 'per-capita', 'demand']],
      ['What it costs to produce here', 'Capital, power, land and fuel — the four policy-made wedges.', ['capital-rates', 'real-rates', 'power', 'ind-land', 'fuel']],
      ['Labour: price, protection and supply', 'What a worker costs, what a job comes with, and which firms the law reaches.', ['vitals-labour', 'quantiles', 'earn-ladder', 'pay-ladder', 'pay-reconcile', 'firm-size', 'gig', 'it-split', 'fresher']],
      ['Where the capital is', 'A large savings pool, almost none of it reaching private markets.', ['vitals-capital', 'savings-mix', 'savings-funnel', 'fin-assets', 'risk-capital-gdp', 'private-sources', 'who-controls', 'corp-financial']],
      ['Where the export door is open, and where it is closing', 'The net cost disability at the factory gate.', ['sector-exports', 'disability', 'labour-export', 'external']],
      [GAP, '', ['gaps']]
    ]
  }
};

/* --------------------------------------------------------------- method */

const METHOD = `
<p><b>Read this before quoting a number.</b> Every exhibit carries its own source line, and a provenance
flag: <span class="flag published">published</span> means taken directly from an official release,
<span class="flag derived">derived</span> means computed here from published aggregates with the method stated,
<span class="flag estimated">estimated</span> means a judgemental estimate where no official series exists, and
<span class="flag industry">industry</span> means an industry-body or consultancy figure that is not
independently auditable.</p>

<h3>Two yardsticks, never mixed</h3>
<p>Employment counts are PLFS 2025, persons aged 15 and above, usual status (principal plus subsidiary),
against a total of 616 million. Decade totals and growth decompositions use RBI India-KLEMS, which puts FY24
employment at 643.3 million. The gap is partly definitional and partly a population denominator fifteen years
past its last census. The two series are never combined within a single calculation.</p>

<h3>Breaks in the series</h3>
<p>The PLFS sampling design changed in January 2025 and the reference period moved from July–June to the
calendar year. MoSPI's own press note states that 2025 "may not be strictly comparable" with earlier years.
Growth calculations therefore stop at 2023-24 and use the consistent 2017-18 to 2023-24 window; 2025 is used
only for cross-sectional structure. GDP back-series, employment surveys and consumption-survey
discontinuities are all contested.</p>

<h3>What is plotted, and what is not</h3>
<p>Where a source publishes endpoints but not a path, only the endpoints are drawn. Where a year is
unpublished, the line breaks rather than being interpolated. Where a figure is a residual of two published
numbers, the card says so. Several exhibits in the source material carried interpolated intermediate years;
those have been reduced to their published anchors here.</p>

<h3>How calculations are done</h3>
<p>Real series are deflated by CPI-Combined (2012=100), MoSPI annual averages; the compound annual increase
over 2017-18 to 2023-24 was 5.33%. Casual daily wages are converted at 25 working days a month. Net corporate
income is defined as staff cost plus operating profit — a construct, not a published statistic, and not
comparable with the ASI net-value-added series shown alongside it. Cost comparisons are converted at about
₹85 to the dollar.</p>

<h3>Known weaknesses</h3>
<ul>
  <li><b>The protected tier is derived.</b> PLFS publishes each condition of employment separately but not the
  share holding all three. The central estimate is 35% of regular salaried, with a defensible range of 31–42%.
  The headline "13.5% of net additions were protected" should always be quoted with that range.</li>
  <li><b>The gig workforce is the weakest number here.</b> Every official statement traces to one NITI Aayog
  brief of June 2022.</li>
  <li><b>Survey data under-captures the top.</b> PLFS implies about 2.2 million salaried workers above ₹1 lakh
  a month; income-tax filings show far more individuals above ₹10 lakh a year. The executive tier should be
  read as a lower bound, and every inequality measure computed from PLFS as understated.</li>
  <li><b>Inequality estimates are a lower bound</b> by their own authors' account, who note that Indian
  economic data quality is poor and has declined.</li>
</ul>

<h3>Not here yet</h3>
<p>State and district cuts beyond industrial power and land; fiscal federalism; the rupee and external
exposure; sector atlases; GDP decomposition; incremental capital-output ratios against East Asia; corporate
size distribution. Each exists as separate work and will be folded in.</p>

<h3>Colour and accessibility</h3>
<p>The four series colours are fixed in order and were checked against the OKLab lightness band, a chroma
floor, all-pairs colour-vision-deficiency separation, a normal-vision separation floor and 3:1 contrast
against the card surface. No chart uses a second vertical axis. Every chart has a table view beneath it.</p>
`;
