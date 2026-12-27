/* ==========================================================================
   India Vitals — the map of themes
   ==========================================================================
   The front page is this file. Each theme is a tile; each tile opens a page
   whose sub-themes are its tab strip. Nothing here holds data or prose about
   a finding — only the shape of the subject.

   A sub-theme with a `view` has exhibits and is reachable. One without is a
   heading with nothing under it yet: it still appears, marked as empty, so
   the map shows what is missing as plainly as what is there. That is the
   point of listing them. Fill one by writing its view in js/views.js and
   adding the key here.

   Questions are phrased so that either answer is a real answer. "How much of
   X is Y" rather than "why is X not Y" — the second presumes its own answer
   and the figures underneath cannot then be read as anything but support.
   ========================================================================== */

const THEMES = [

  {
    key: 'growth',
    name: 'Growth and output',
    q: 'How fast does output grow, and what is that growth made of?',
    blurb: 'The aggregate figures, and the composition behind them.',
    subs: [
      { name: 'The aggregate picture', view: 'overview' },
      { name: 'What the data does not settle', view: 'what-follows' },
      { name: 'Output by sector' },
      { name: 'Productivity and total factor productivity' },
      { name: 'The business cycle and nowcasts' },
      { name: 'The informal economy in the national accounts' }
    ]
  },

  {
    key: 'work',
    name: 'Work and wages',
    q: 'How many people work, at what, and for how much?',
    blurb: 'Employment, earnings and the kinds of work people hold.',
    subs: [
      { name: 'Jobs, pay and job quality', view: 'labour' },
      { name: 'Migration, internal and external' },
      { name: 'Skills, training and apprenticeships' },
      { name: 'Unpaid work and time use' },
      { name: 'Social group and gender gaps in work' },
      { name: 'Labour regulation and disputes' }
    ]
  },

  {
    key: 'households',
    name: 'Households',
    q: 'What do households earn, spend and owe?',
    blurb: 'Consumption, its distribution, and what sits on the household balance sheet.',
    subs: [
      { name: 'Spending and its distribution', view: 'consumption' },
      { name: 'Poverty lines and counts' },
      { name: 'Household debt and financial distress' },
      { name: 'Housing: cost, tenure and stock' },
      { name: 'Household income, as distinct from spending' },
      { name: 'Remittances' }
    ]
  },

  {
    key: 'firms',
    name: 'Firms and investment',
    q: 'Who builds productive capacity, and what do firms do with their profits?',
    blurb: 'Capital formation, corporate accounts, and the size distribution of firms.',
    subs: [
      { name: 'Capital formation', view: 'investment' },
      { name: 'Corporate profits, R&D and competition', view: 'corporate' },
      { name: 'The size distribution of firms' },
      { name: 'Micro, small and medium enterprises' },
      { name: 'Market concentration' },
      { name: 'Public sector enterprises' },
      { name: 'Entry, exit and insolvency' }
    ]
  },

  {
    key: 'money',
    name: 'Saving, money and capital',
    q: 'Where does saving go, and what does capital cost?',
    blurb: 'Household saving, the financial system, and the price of money.',
    subs: [
      { name: 'Where saving comes from', view: 'saving' },
      { name: 'Saving and risk capital', view: 'capital' },
      { name: 'Banking and credit' },
      { name: 'Inflation and monetary policy' },
      { name: 'Capital markets and listed equity' },
      { name: 'Insurance and pensions' },
      { name: 'Non-bank finance' }
    ]
  },

  {
    key: 'government',
    name: 'Government and public finance',
    q: 'Who raises public money, who spends it, and on what terms is it transferred?',
    blurb: 'The division of revenue between the Union and the states, and what each does with it.',
    subs: [
      { name: 'Fiscal federalism', view: 'fiscal' },
      { name: 'Taxes, GST and the tax base' },
      { name: 'Public debt and deficits' },
      { name: 'Subsidies and income transfers' },
      { name: 'State budgets and spending' },
      { name: 'Public employment' },
      { name: 'Local government finance' }
    ]
  },

  {
    key: 'external',
    name: 'Costs, trade and the world',
    q: 'What does it cost to produce in India, and what does India trade?',
    blurb: 'Input costs, exports, and the external accounts that finance the gap.',
    subs: [
      { name: 'Input costs and exports', view: 'costs' },
      { name: 'What India trades, and with whom' },
      { name: 'The current account and the rupee' },
      { name: 'Foreign direct and portfolio investment' },
      { name: 'Tariffs and trade agreements' },
      { name: 'Services exports in detail' }
    ]
  },

  {
    key: 'regions',
    name: 'States and regions',
    q: 'How much of each of these differs by where you are?',
    blurb: 'The same measures, state by state, and the gaps between them.',
    subs: [
      { name: 'The states ranked', view: 'states' },
      { name: 'One state at a time', view: 'state-profile' },
      { name: 'Cities and urbanisation' },
      { name: 'District-level measures' },
      { name: 'Regional convergence, or its absence' }
    ]
  },

  {
    key: 'farming',
    name: 'Agriculture and the rural economy',
    q: 'What does farming produce, what does it earn, and who still depends on it?',
    blurb: 'Nothing plotted here yet. Output, incomes and inputs are all published; none of it is in this dashboard.',
    subs: [
      { name: 'Crop output and yields' },
      { name: 'Farm incomes and terms of trade' },
      { name: 'Land holdings and tenancy' },
      { name: 'Irrigation, fertiliser and power subsidies' },
      { name: 'Procurement and support prices' },
      { name: 'The rural non-farm economy' },
      { name: 'Allied sectors: dairy, fisheries, livestock' }
    ]
  },

  {
    key: 'infra',
    name: 'Infrastructure and energy',
    q: 'What has been built, what does it carry, and what does it cost to run?',
    blurb: 'Nothing plotted here yet, beyond the logistics costs under Costs and trade.',
    subs: [
      { name: 'Electricity: capacity, generation and distribution' },
      { name: 'Roads, rail and ports' },
      { name: 'Logistics cost and time' },
      { name: 'Water and sanitation' },
      { name: 'Telecom and broadband' },
      { name: 'Public capital expenditure by sector' }
    ]
  },

  {
    key: 'human',
    name: 'Health, education and demography',
    q: 'What is the state of the population that the economy draws on?',
    blurb: 'Nothing plotted here yet, beyond the learning-outcome figures used in Work and wages.',
    subs: [
      { name: 'Schooling and learning outcomes' },
      { name: 'Higher education and enrolment' },
      { name: 'Health outcomes and spending' },
      { name: 'Nutrition' },
      { name: 'Population, fertility and ageing' },
      { name: 'The dependency ratio by state' }
    ]
  },

  {
    key: 'climate',
    name: 'Environment and climate',
    q: 'What does production cost in emissions and resources, and what is exposed?',
    blurb: 'Nothing plotted here yet.',
    subs: [
      { name: 'Emissions by sector' },
      { name: 'The energy transition and renewable capacity' },
      { name: 'Air and water quality' },
      { name: 'Climate exposure and agricultural risk' },
      { name: 'Forest and land use' }
    ]
  },

  {
    key: 'digital',
    name: 'Digital economy and technology',
    q: 'How much activity runs through digital systems, and who is on them?',
    blurb: 'Nothing plotted here yet, beyond the IT-sector employment split under Work and wages.',
    subs: [
      { name: 'Payments and digital public infrastructure' },
      { name: 'Internet and smartphone access' },
      { name: 'Platform and gig work' },
      { name: 'Electronics manufacturing' },
      { name: 'Research output and patents' }
    ]
  }

];

/* Which theme owns a view — so a link to #labour still lands somewhere, and so
   a view page can show the tab strip it belongs to. Built, not typed. */
const VIEW_THEME = {};
THEMES.forEach(t => t.subs.forEach(s => { if (s.view) VIEW_THEME[s.view] = t.key; }));

/* The tile's headline figure is not a new number. It points at a tile in a
   view's own "where things stand" card, and renderHome reads it from there, so
   the front page cannot drift from the view behind it and no figure enters the
   dashboard without having been checked where it was first written.

   A theme without an entry shows no figure. That is deliberate: a tile is not
   owed a number, and inventing one to fill the space is how a front page ends
   up asserting something no exhibit supports. */
const THEME_STAT = {
  work:       { card: 'vitals-labour',  i: 0 },
  households: { card: 'vitals',         i: 0 },
  firms:      { card: 'vitals',         i: 1 },
  money:      { card: 'vitals-capital', i: 0 },
  government: { card: 'vitals-fiscal',  i: 0 },
  external:   { card: 'vitals-gov',     i: 1 }
};
