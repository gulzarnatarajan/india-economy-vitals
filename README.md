# India Vitals

A dashboard of the constraints on India's growth, in numbers, arranged by theme.
Built as a static site — no framework, no build step, no dependencies beyond
Chart.js from a CDN. Open `index.html` and it works.

**Live:** <https://gulzarnatarajan.github.io/india-economy-vitals/>

## What it is

Ten views over one body of evidence, each a theme rather than an audience:

| View | Question it answers |
|---|---|
| Overview | Is India's growth broad-based? The argument, stated before any of it is plotted. |
| Labour | How many good jobs are there, who holds them, and what do they pay? |
| Consumption | How many people can actually buy things, and how much? |
| Investment | Who is building capacity, and who stopped? |
| Capital | Where does household saving go, and how much of it reaches risk? |
| Corporate sector | Are profits turning into capability — R&D, exports, competition? |
| Costs and exports | What does it cost to produce here, and which costs are policy-made? |
| States | Where in the country does each of these sit? All thirty-six, ranked. |
| Federalism | Who raises the money, who does the governing, and on what terms it is handed over. |
| What follows | The diagnosis, claim by claim, and the levers. |

The same exhibits appear in more than one view. **A card is written once and
arranged many times** — that is the whole architecture, and it is why adding
something is cheap.

Each view ends with *"What this view cannot answer yet"* — an explicit list of
the questions the evidence does not reach. Keep that honest as you add material.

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
js/live.js        loads data/live.json and merges it over data.js at boot
js/charts.js      the chart engine: builders, colour rules, hover, the table twin
js/cards.js       the registry: one entry per exhibit (title, source, reading)
js/views.js       the ten views, the gap lists, the topic links, the method note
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
