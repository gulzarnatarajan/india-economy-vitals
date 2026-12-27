# India Vitals

A dashboard of the constraints on India's growth, in numbers, arranged by theme.
Built as a static site — no framework, no build step, no dependencies beyond
Chart.js from a CDN. Open `index.html` and it works.

**Live:** <https://gulzarnatarajan.github.io/india-economy-vitals/>

## What it is

**A front page of thirteen themes, each opening to its own sub-themes.** The map
of the subject comes first and the exhibits hang off it, so that adding material
means filling a heading that already exists rather than inventing a place to put
it.

| Theme | Question it answers | Populated |
|---|---|---|
| Growth and output | How fast does output grow, and what is that growth made of? | 2 of 6 |
| Work and wages | How many people work, at what, and for how much? | 1 of 6 |
| Households | What do households earn, spend and owe? | 1 of 6 |
| Firms and investment | Who builds productive capacity, and what do firms do with their profits? | 2 of 7 |
| Saving, money and capital | Where does saving go, and what does capital cost? | 2 of 7 |
| Government and public finance | Who raises public money, and on what terms is it transferred? | 1 of 7 |
| Costs, trade and the world | What does it cost to produce in India, and what does India trade? | 1 of 6 |
| States and regions | How much of each of these differs by where you are? | 2 of 5 |
| Agriculture and the rural economy | What does farming produce, and who depends on it? | 0 of 7 |
| Infrastructure and energy | What has been built, and what does it cost to run? | 0 of 6 |
| Health, education and demography | What is the state of the population the economy draws on? | 0 of 6 |
| Environment and climate | What does production cost in emissions and resources? | 0 of 5 |
| Digital economy and technology | How much activity runs through digital systems? | 0 of 5 |

**The empty themes are the point.** Seventy-eight sub-themes are mapped and
eleven are populated. A theme with nothing under it still gets a tile, still
lists its sub-themes, and says plainly that nothing is plotted there yet. A
dashboard that showed only what it happened to have would misrepresent the
subject by omission; this one states the omission.

The same exhibits appear under more than one theme. **A card is written once and
arranged many times** — that is the whole architecture, and it is why adding
something is cheap.

Each view ends with *"What this view cannot answer yet"* — an explicit list of
the questions the evidence does not reach. Keep that honest as you add material.

## Where the figures come from

Most exhibits are read live from MoSPI's open API by `tools/fetch-live.rb`, or
typed from a named report. The saving-and-capital exhibits added in December
2026 — private funds, the primary market, foreign investment, market value and
household balance sheets — are official SEBI, RBI and NSDL figures taken from
the compilation at
[India Policy Vitals](https://sachindrasahu.github.io/india-policy-vitals/capital-markets/),
which reads each official table and publishes its workings. Those cards name
the originating source and the compilation both, so a reader can check either.
The RBI Handbook's own file server answers automated requests with a CAPTCHA,
which is why the figures are not fetched here directly.

## Neutrality

The dashboard reports measurements and attributes interpretations. In practice:

- **Headings ask questions that have more than one answer.** "How much do
  companies invest, and who else does?" rather than "Why do companies not
  build?" The second presumes its own answer, and every figure underneath it
  then reads as support rather than as evidence.
- **A causal claim is labelled as one.** Where a source work reads two series
  together and draws a conclusion, the card says that is what it is doing. The
  series show levels and timing; they rarely show why.
- **Opinion carries a flag.** The `ESTIMATED` flag marks exhibits whose
  positions are someone's judgement rather than a measurement — the proposed-
  measures map is the clearest case, and its reading says so in words too.
- **The front page states no figure of its own.** Each tile's headline number is
  read out of a view's own "where things stand" card, so the front page cannot
  drift from the evidence behind it, and no number enters the dashboard without
  being checked where it was first written.

## Live data

Fourteen exhibits read from **MoSPI's eSankhyiki API** (`api.mospi.gov.in`) — an open
API, no key and no account — and carry a pulsing `LIVE` flag with the date they
were last read. A GitHub Action re-fetches them every Monday, validates the
result and commits `data/live.json`, saying in the commit subject whether a
figure actually moved or the week only confirmed the published ones.

```
tools/mospi.rb       a stdlib-only client for the API (pagination, retries)
tools/fetch-live.rb  rebuilds data/live.json
tools/validate.rb    checks the feed and the wiring; --deep re-queries headlines
tools/validate-palette.rb   the six colour checks, run rather than eyeballed
tools/commit-message.rb     writes the refresh commit message
data/live.json       the committed artefact the page reads
.github/workflows/refresh-data.yml   the weekly job
```

Refresh by hand, from the project root:

```bash
ruby tools/fetch-live.rb && ruby tools/validate.rb --deep
```

`fetch-live.rb` keeps the previous value on any failure and records what failed,
so a bad fetch degrades to stale rather than to blank. `validate.rb` exits
non-zero if a series is empty, mislabelled, out of plausible bounds, or wired to
a card that no longer exists — the workflow will not commit past it.

`validate.rb` also checks the arithmetic of the published exhibits that are not
fetched — that the twenty-eight devolution shares sum to 100, that each column
of Finance Commission grants sums to its published total, that the two
devolution formulae each sum to 100. Those figures come out of documents rather
than an API, so nothing can re-fetch them; what can go wrong is someone editing
`data.js` by hand, and that is what the checks catch.

## Data that is published rather than fetched

Most exhibits are compiled from documents, and every card names its own source.
The fiscal ones come from two places worth knowing about, because both are
machine-readable and neither needs a key:

- **The Sixteenth Finance Commission's report** (`indiabudget.gov.in/doc/16fc.pdf`,
  `16fcvol1.pdf`, `16fcvol2.pdf`), laid before Parliament with the 2026-27 Budget.
  The award runs 2026-27 to 2030-31, so these figures are fixed until 2031.
  Volume I carries the formula and the state shares; Volume II the state-wise
  annexures. The text layer is readable, but the fonts are subsetted and the
  objects live in compressed object streams, so a naive extractor returns a
  substitution cipher rather than English.
- **The Budget's own spreadsheets** — `doc/Budget_at_Glance/budget_at_a_glance.xlsx`
  and `doc/rec/tr.xlsx`. These are the cleanest machine-readable fiscal source
  the government publishes, and the current year sits at a stable path. Previous
  years mostly do not: the archived `budget<year>/doc/...` paths 404 for the
  spreadsheets, so a long time series has to come from a report that prints one.

What is **not** live is everything with no machine-readable feed: PRICE, Blume,
Bain, the Institute for Competitiveness, company filings. Those are marked
`PUBLISHED` or `INDUSTRY` and dated, never `LIVE`. The method note on the site
spells out the distinction, and warns that a changed figure can be a statistical
revision rather than an economic event.

## Running it locally

Ruby ships with macOS, so no install is needed:

```bash
ruby -run -e httpd . -p 8777
```

Then open <http://127.0.0.1:8777/index.html>.

You cannot just double-click `index.html` — browsers block a page loaded from
`file://` from reading its own `js/` files. It must be served over HTTP.

## The files

```
index.html        the shell: fonts, nav, the empty containers the page fills
bump.sh           bumps the ?v= on every asset so browsers fetch your changes
css/style.css     the whole design system — colours, type, every component
js/data.js        the numbers. One object per exhibit. Nothing else.
js/topics.js      the map: thirteen themes, their sub-themes, and which are empty
js/live.js        loads data/live.json and merges it over data.js at boot
js/charts.js      the chart engine: builders, colour rules, hover, the table twin
js/cards.js       the registry: one entry per exhibit (title, source, reading)
js/views.js       the eleven views, the gap lists, the topic links, the method note
js/page.js        the router and the renderers. You will rarely touch this.
data/live.json    the fetched series, committed; rewritten by the weekly job
tools/            the Ruby fetch-and-validate scripts
```

The split matters. **Numbers live in `data.js` (or arrive in `live.json`) and
nowhere else.** A chart never contains a literal. That is what makes the sources
checkable.

## Adding to it

See **[ADDING-A-CARD.md](ADDING-A-CARD.md)**. The short version is four steps:
put the numbers in `data.js`, register the card in `cards.js`, name it in a view
in `views.js`, run `./bump.sh`.

## Publishing

The site is plain static files, so GitHub Pages serves the repository as-is.

```bash
./bump.sh
git add -A
git commit -m "Describe what you added"
git push
```

Pages redeploys in about a minute. `.nojekyll` is present so GitHub serves the
files untouched rather than running them through Jekyll.

**Always run `./bump.sh` before pushing.** It increments the `?v=` on every CSS
and JS link in `index.html`. Without it, returning visitors keep the cached old
files and your change appears not to have happened. `data/live.json` is exempt —
it is fetched with a timestamp and `no-store`, so the weekly job needs no bump.

## The rules the dashboard holds itself to

These are not style preferences. Breaking one makes a figure misleading.

1. **Only published numbers are plotted.** If a value is a construct, the card
   is flagged `DERIVED` or `ESTIMATED` and the method says how it was built.
   Where a source publishes endpoints but not the years between, the chart shows
   the endpoints. Gaps are left as gaps — never interpolated to make a line
   smooth.
2. **No dual axes, ever.** Two measures on two y-scales can be made to tell any
   story. Two measures of different scale become two charts, or one chart indexed
   to a common base.
3. **Colour follows the entity, never its rank.** The four series hues are fixed
   in order and never cycled. A fifth series means folding the extras into
   "Other" or splitting the card — `charts.js` throws rather than invent a hue.
4. **Every chart has a table and a tooltip.** "Show data" prints the same
   numbers, generated from the same object. Hovering reads every series at that
   position, so a reader never has to estimate a value off the axis.
5. **Every exhibit carries its own source line.** No exceptions, including the
   ones that are only an author's synthesis — those say so.
6. **The two employment yardsticks are never mixed.** PLFS (usual status, 616M)
   and EPFO (formal payroll) count different things; the method note explains
   which is which and the January 2025 PLFS break is marked where it matters.
7. **`LIVE` means fetched, not merely recent.** A card wears the flag only if
   the number on screen came from an API this week. Everything else is dated and
   left alone.

## Geography

State exhibits are **ranked bars and dot plots, not a map**. A choropleth of 36
states hides exactly what matters here — the spread between the top and the
bottom — behind area, and would force a boundary judgement the data does not
need. The reference dashboard this one follows does the same.

Two different geographies run through the dashboard and they are never mixed.
The live exhibits cover **thirty-six states and union territories**, because
that is what the survey publishes. The Federalism view covers **twenty-eight
states**, because that is who the Finance Commission divides the pool between:
the union territories are funded from the Union's own share, and Jammu and
Kashmir left the list in 2019. A state's rank on one is not comparable with its
rank on the other without saying which denominator is in play.

## Colours

Four categorical hues, validated — not chosen by eye — against the paper surface
`#F7F2E7` for lightness band, chroma floor, colour-vision-deficient separation,
normal-vision separation and contrast:

| Slot | Hex | Used for |
|---|---|---|
| `--c1` | `#B23A1C` | rust — the first series, and India in any comparison |
| `--c2` | `#007A5E` | teal |
| `--c3` | `#B07C12` | ochre |
| `--c4` | `#6E4B9E` | violet |
| `--ctx` | `#86795F` | context only — thresholds, peers, never a series |

Re-run the checks after any palette change:

```bash
ruby tools/validate-palette.rb "#B23A1C,#007A5E,#B07C12,#6E4B9E" light "#F7F2E7"
```

The palette is the one from the Narrow Base dashboard, with one change: teal was
raised from `#2C6657` to `#007A5E` to clear the chroma floor, and a fourth slot
was added. Sequential ramps (`--rust-1..5`, `--teal-1..5`, `--ochre-1..4`) run
light to dark with monotone lightness.

## Sources

Compiled from three pieces of prior work — a structural diagnostic of the narrow
base, a risk-capital study, and a segmentation of the labour market — and
cross-checked against MoSPI (National Accounts, PLFS, HCES), RBI, the Economic
Survey, the World Inequality Lab, ASER, Blume Ventures and PRICE / Tata Sons.
The fiscal view is built from the Sixteenth Finance Commission's report and the
Union Budget for 2026-27, both of them primary documents rather than compilations.
Every exhibit names its own source.

Primary hypothesis: *Urbanomics*.
