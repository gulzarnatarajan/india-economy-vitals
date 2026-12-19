# India Vitals

A dashboard of the constraints on India's growth, in numbers, arranged for four
kinds of reader. Built as a static site — no framework, no build step, no
dependencies beyond Chart.js from a CDN. Open `index.html` and it works.

**Live:** _(fill in once GitHub Pages is on — see "Publishing" below)_

## What it is

Five views over one body of evidence:

| View | Question it answers | Who it is for |
|---|---|---|
| Overview | Is India's growth broad-based? | anyone arriving cold |
| Senior government | What is the binding constraint, and what can I say about it? | a review meeting |
| Think tanks | What is the story, and which numbers carry it? | a brief or an op-ed |
| Academia | Is the trend real, and what drives it? | citation |
| Private sector | Where is demand, what does labour cost, and where is the capital? | sizing and siting |

The same exhibits appear in more than one view. **A card is written once and
arranged many times** — that is the whole architecture, and it is why adding
something is cheap.

Each view ends with *"What this view cannot answer yet"* — an explicit list of
the questions the evidence does not reach. Keep that honest as you add material.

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
js/charts.js      the chart engine: builders, colour rules, the table twin
js/cards.js       the registry: one entry per exhibit (title, source, reading)
js/views.js       the five views, the gap lists, the topic links, the method note
js/page.js        the router and the renderers. You will rarely touch this.
```

The split matters. **Numbers live in `data.js` and nowhere else.** A chart never
contains a literal. That is what makes the sources checkable.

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
files and your change appears not to have happened.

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
4. **Every chart has a table.** "Show data" under each exhibit prints the same
   numbers, generated from the same object, for screen readers and for anyone
   who wants to check the figure.
5. **Every exhibit carries its own source line.** No exceptions, including the
   ones that are only an author's synthesis — those say so.
6. **The two employment yardsticks are never mixed.** PLFS (usual status, 616M)
   and EPFO (formal payroll) count different things; the method note explains
   which is which and the January 2025 PLFS break is marked where it matters.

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

The palette is the one from the Narrow Base dashboard, with one change: teal was
raised from `#2C6657` to `#007A5E` to clear the chroma floor, and a fourth slot
was added. Sequential ramps (`--rust-1..5`, `--teal-1..5`, `--ochre-1..4`) run
light to dark with monotone lightness.

## Sources

Compiled from three pieces of prior work — a structural diagnostic of the narrow
base, a risk-capital study, and a segmentation of the labour market — and
cross-checked against MoSPI, RBI, the Economic Survey, the World Inequality Lab,
ASER, Blume Ventures and PRICE / Tata Sons. Every exhibit names its own source.

Primary hypothesis: *Urbanomics*.
