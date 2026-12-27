# Adding a card

A *card* is one exhibit: a chart or table, its heading, its source line and its
reading. You write it once; any number of views can show it.

Adding one is always the same four steps, and only the last one is easy to
forget.

---

## The four steps

### 1. Put the numbers in `js/data.js`

Nothing else in the project holds a number. Add one key:

```js
D.rndSpend = {
  labels: ['2010-11', '2015-16', '2020-21', '2023-24'],
  series: [{ name: 'R&D, % of GDP', data: [0.82, 0.69, 0.66, 0.64] }],
  unit: '%', dp: 2
};
```

If the source publishes 2010 and 2023 but not the years between, give it two
points. **Do not fill the gap.** If a year genuinely has no figure, write `null`
and the line will break there rather than draw through it.

### 2. Register the card in `js/cards.js`

```js
C('rnd-spend', {
  kind: 'chart', form: 'line', data: 'rndSpend',
  title: 'R&D spending has drifted down for a decade',
  sub: 'Gross expenditure on R&D as a share of GDP.',
  flags: ['PUBLISHED'],
  source: 'DST, <i>Research and Development Statistics</i> (2024); Economic Survey 2025-26.',
  read: 'The ratio has fallen in every reading since 2010 even as GDP grew, so the absolute rise in spending has not kept pace with the economy.'
});
```

The id (`'rnd-spend'`) is what views refer to, and it is also the deep link:
`#corporate/@rnd-spend` opens that view scrolled to this exhibit.

### 3. Name it in a view in `js/views.js`

Find the view, find the part, add the id to its list:

```js
['Why the base stays narrow', 'Capability, not just capital.',
  ['rnd', 'rnd-score', 'rnd-spend']],
```

Put it in as many views as it belongs in. It is one card either way.

### 4. Run `./bump.sh`

```bash
./bump.sh
```

This increments `?v=` on every asset link in `index.html`. Skip it and returning
visitors — including you, on reload — keep the cached old files and conclude the
change did not work.

---

## Card kinds

| `kind` | What it is | What it needs |
|---|---|---|
| `chart` | a Chart.js exhibit | `form`, `data` |
| `table` | a table straight from `rows` data | `data`; `shade: true` to heat-shade numbers |
| `kpis` | a row of headline figures | `items: [{v, l, note}]` |
| `chain` | the surface → because → root causal strip | `data`, holding `demand` and `cost` arrays |
| `doors` | the "choose your view" links | `items` |
| `chips` | the topic links | `items` |
| `prose` | lead-in and body pairs in a card | `items: [[lead, body], ...]` |
| `essay` | running paragraphs, for an argument | `paras: ['...', '...']` |

---

## Adding a card that updates itself

If MoSPI's API publishes the series, the card can read it rather than carry a
frozen copy.

1. **Build the series in `tools/fetch-live.rb`.** Add a `grab 'myKey' do … end`
   block that returns the same shape `data.js` uses — `labels`, `series`, `unit`,
   `dp`, plus `source` and `asof`. `tools/mospi.rb` has helpers for the three
   datasets in use (`MoSPI.plfs`, `MoSPI.nas`, `MoSPI.hces`) and for shortening
   state names.
2. **Register the card with `live: true`** and `data: 'myKey'`. Leave a
   plausible frozen copy in `data.js` under the same key: it is what renders if
   the feed is ever unreachable.
3. **Run the scripts.**

   ```bash
   ruby tools/fetch-live.rb && ruby tools/validate.rb --deep
   ```

   `validate.rb` refuses a series with fewer than two labels, duplicate labels, a
   value outside the plausible range for its unit, or a `live: true` card whose
   key the feed does not contain. Fix what it names; do not loosen the bound.
4. **Commit `data/live.json` with the change.** The weekly Action rewrites it,
   but the file has to exist for the first render.

Five traps, all of which have already produced a wrong number here:

- **National Accounts publish an economy-wide row *and* one row per
  institutional sector.** Take the total, or gross saving reads 1.4% of GDP.
- **PLFS returns the headline row alongside religion, social-group and
  education splits** for the same state and year. Filter to the row where those
  are all `all` and `weekly_status` is `PS+SS`.
- **HCES publishes every figure twice,** with and without imputation. MoSPI
  quotes the "Without Imputation" one.
- **PLFS indicator 4 (the employment mix) speaks a different dialect:** its
  years are calendar rounds ("PLFS 2025", not "2023-24"), it takes no age or
  education filter, and every query returns a row per industry division beside
  the all-industry row. Keep only the row whose `industry` is null. Its three
  status categories must sum to 100 in every state; `validate.rb` checks that,
  because a sum that is not 100 means a breakdown row crept in.
- **PLFS indicators 6, 7 and 8 (the three kinds of earnings) speak a third
  dialect:** inside an agriculture year they are published quarter by quarter
  rather than as one annual figure, and they take no age or education filter.
  The quarter codes ascend with the calendar inside the year (2 Jul-Sep,
  3 Oct-Dec, 4 Jan-Mar, 5 Apr-Jun), so the *highest* code is the most recent
  quarter. Use `plfs_latest_earnings_quarter`, and when two of them go on one
  chart, pin the second to the quarter code the first returned — otherwise one
  series can quietly slip a quarter ahead of the other.

---

## Chart forms

Pick by the job the data does, not by what looks good.

| `form` | Use it for | Data shape |
|---|---|---|
| `bar` | magnitude across a few named things | `labels` + one `series` |
| `hbar` | the same, when labels are long | `labels` + one `series` |
| `grouped` | 2–4 series compared across categories | `labels` + 2–4 `series` |
| `stack` | shares that sum to a whole | `labels` + `series` summing to 100 |
| `line` | change over time | `labels` (periods) + `series` |
| `area` | one quantity over time, filled | `labels` + one `series` |
| `range` | a published low–high band | `labels` + `ranges: [[lo, hi]]` |
| `dots` | values spanning orders of magnitude | `labels` + `series`, `log: true` |
| `bubble` | position on two axes, sized | `points: [{x, y, r, label, group}]` |

Extras any chart form accepts:

- `ordinal: 'rust' | 'teal' | 'ochre'` — walk a sequential ramp instead of the
  categorical hues. Use it when bars are steps of one quantity, not separate
  things.
- `india: [0, 3]` — indexes to paint in rust, the rest in context grey. The
  convention for "India against peers".
- `ref: <number>` — a dashed reference line.
- `log: true` — on `dots` and `grouped`.
- `foot: '...'` — a footnote under the exhibit, for a caveat about the data
  itself.

**Long category labels** wrap by themselves — the axis folds them at spaces to
fit the slot, and never rotates them. There are two kinds of break you can add.

A `|` is a hard break, honoured at every width: `'China|eff. large'`. Use it to
separate a name from its gloss, where the two should never run together.

A **soft hyphen** (U+00AD, written `\u00AD` in the source) is an optional one,
invisible until the word has to fold. Use it for a long single word that has
nowhere else to break — `'Semi\u00ADconductors'`, `'Pro\u00ADfessionals'` — which
on a narrow axis would otherwise arrive as "onductors". A word that already has
a hyphen ("Self-employment") needs nothing: the wrapper folds there by itself.
Do not use a `|` for this, or the word splits on a desktop too, where it fits.

If a chart still looks cramped, give the card `wide: true`, and if its names
fold to several lines on a phone, give it `phone:` as well. Shortening a label
into something vague is the last resort, not the first.

Card-level extras: `wide: true` spans both columns; `height: 'tall'` (400px),
`'xtall'` (520px) or `'states'` (840px, sized for a ranking of all 36 states and
union territories) for a chart with many rows; `legend: L.cat('A', 'B')` for the
colour key — omit it for a single series; `live: true` to read the series from
`data/live.json` and wear the `LIVE` flag.

`phone: 'tall' | 'xtall' | 'xxtall' | 'xxxtall'` overrides `height` below 560px
and nowhere else. Reach for it when the category names fold to three or more
lines on a narrow axis: a row has to be at least as tall as the lines in it, or
one row's name sits on the next. The steps are 380 / 500 / 680 / 960px, and they
look extravagant on a desktop — which is exactly why they are phone-only.
Vertical space is the cheap thing on a phone, because you scroll.

Hover is already handled. Every chart reads at the hovered position — all series
at once, with a crosshair on line charts — and reference lines are kept out of
the box. You do not configure it per card; if a tooltip needs different wording,
change the `tip()` call in that builder in `charts.js`, not the card.

---

## How wide a category label can be

The vertical axis folds a label to **at most 24 characters a line**, and on a
narrow screen to however many characters fit the axis, which at 320px is about
ten. A word longer than that with nowhere to break — `Chhattisgarh`,
`Construction` — overflows the axis by a few pixels rather than being chopped
mid-word. That is deliberate: chopping was tried twice and reverted both times,
because the extra lines collide with the rows above and below, which reads worse
than the overflow. If a label of your own is long, shorten it and put the full
name in `foot`; do not expect the folder to rescue it.

So when you write a label, count the characters between the `|` marks. Twenty
or fewer is safe. Anything above that will fold, and a label that folds to five
lines needs a `phone:` height or a shorter label — usually the shorter label.

## Twenty-eight rows and a number on each

`noValueLabels: true` on an `hbar` drops the number beside every bar. Use it
when the ranking is long enough that a number on each row is clutter rather than
information, and especially when the bars go both ways: a diverging chart pays
for padding at both ends, and on a phone that padding comes straight out of the
room the category names need. The values stay in the hover tooltip and in the
table view, so nothing is actually lost. `fcShift` is the example.

## One card, several series: the dropdown

A card with a `filter` stands in for several. Each option is a whole exhibit —
its own series, title, sub, legend, reading, flags and source — and picking one
swaps the card's contents, not just its numbers:

```js
C('work-states', {
  kind: 'chart', form: 'hbar', data: 'urStates',      // what it opens on
  live: true, wide: true, height: 'states',
  filter: {
    label: 'Measure',
    options: [
      { data: 'urStates', name: 'Unemployment rate',
        title: '…', sub: '…', source: '…', read: '…' },
      { data: 'lfprStates', name: 'Participation, and the gap for women',
        form: 'dots',                                  // may differ per option
        title: '…', legend: L.cat('All persons', 'Women'), read: '…' }
    ]
  }
});
```

Rules that matter:

- `data` at the card level must repeat the first option's series. The LIVE flag,
  the table twin and `validate.rb` all read it.
- An option may set `form`, so a ranking and a dot plot can live under one
  dropdown.
- Nothing is lost in the collapsing. If you fold three cards into one, carry all
  three readings across — a measure without its reading is a measure someone
  will misread.
- Use it when the alternatives answer the *same* question in different units or
  cuts. Do not use it to hide an exhibit that deserves its own place.

## One slice across many series: the profile

`kind: 'profile'` is the inverse: it takes one entity and shows every measure
for it. `state-profile` is the example. Give it `measures`, each naming a series
and which of its series index to read:

```js
measures: [
  { data: 'urStates', i: 0, label: 'Unemployment rate, 2023-24', c: 'ochre' }
]
```

It handles series with different label sets on its own — a measure the chosen
entity has no figure for is listed under "Not published for …" rather than
dropped silently. It shows a rank and the median of the entries that carry a
figure, and it never invents a national average: a mean of state figures is not
a national figure without population weights.

## Adding a theme or a sub-theme

`js/topics.js` holds the map. A sub-theme with a `view` is reachable; one
without is a heading with nothing under it, and it still appears. To fill one,
write the view in `js/views.js`, add its key to `ORDER`, and put the key on the
sub-theme. `validate.rb` fails if a view exists but no theme claims it, or if a
theme names a view that does not exist — so the two cannot drift apart.

Write questions that have more than one answer. "How much of X is Y" rather than
"why is X not Y": the second presumes its answer, and the exhibits under it can
then only be read as agreeing.

## Flags

Every card should carry at least one. They are how a reader knows what they are
looking at.

| Flag | Means |
|---|---|
| `PUBLISHED` | the number appears as-is in the cited source |
| `DERIVED` | computed from published numbers; the method note says how |
| `ESTIMATED` | a construct or an informed estimate, not a measurement |
| `INDUSTRY` | an industry or consultancy figure, not an official statistic |
| `LIVE` | added by the renderer, never by hand: the number was fetched from an API, and the card says when |

A card can carry two — `['PUBLISHED', 'ESTIMATED']` is right for a table whose
row totals are published but whose cells are apportioned.

---

## Things that will bite you

**A fifth series.** `charts.js` throws on purpose. There are four categorical
hues and a fifth would have to be invented, which breaks the one rule that keeps
colour meaningful across the whole dashboard. Fold the small ones into "Other",
or split the card in two.

**Two different units on one chart.** There is no dual axis and there will not
be one. Index both to a common base (= 100 in a chosen year) and say so in `sub`,
or make two cards.

**A new view.** Add it to `ORDER` *and* `VIEWS` *and* `GAPS` in `views.js`. The
tabs, the router and the gap block all read from those three.

**Numbers in `cards.js`.** They belong in `data.js`. If a figure is in the card
definition, nobody can check it against the table view, because the table is
generated from the data object.

---

## Checking your work

```bash
ruby -run -e httpd . -p 8777
```

Then, at <http://127.0.0.1:8777/index.html>:

1. Open the view you added the card to and look at it. Labels collide, long
   titles overflow — the only way to know is to look.
2. Click **Show data** and check the table against your source.
3. Hover across it. Every position should read, with every series in the box
   and no reference line in it.
4. Open the browser console (⌥⌘I). A card that silently fails to draw usually
   logs there.
5. Narrow the window to phone width — and check 320px as well as 375px, because
   they behave differently. Two columns become one; wide tables should scroll
   sideways inside their own box, not stretch the page; long category labels
   should wrap rather than be clipped, and no row's name should touch the row
   below it. Below 360px the tick type drops to 9.5pt, which is what lets
   "Chhattisgarh" fit in the 85px the axis gets there; if your card still does
   not fit, it needs `phone:`, a soft hyphen, or both.

If you touched a live series or the palette, run the scripts too — they catch
what looking cannot:

```bash
ruby tools/validate.rb --deep
ruby tools/validate-palette.rb "#B23A1C,#007A5E,#B07C12,#6E4B9E" light "#F7F2E7"
```

## The hover readout

Every chart card gets one for free: a box that follows the cursor and carries
the hovered reading as text. It is built by the globally registered `readout`
plugin in `js/charts.js`, which reads the same tooltip model the canvas
tooltip would have drawn, and placed by `placeReadout()` from the canvas box
and the event's chart-relative position — not from `clientX`/`clientY`, so a
tap answers like a hover.

The canvas tooltip is kept alive and cancelled at the moment it would draw,
via `beforeTooltipDraw`. Do not reach for `plugins.tooltip.enabled = false`
instead: that also stops the tooltip model resolving its title and body, which
is what the box reads, and every chart goes silent.

Nothing is needed to opt in, and there is nothing to opt out of. Two
consequences worth knowing when writing a new card:

- Whatever the card's `tooltip.callbacks.label` returns is what the box says,
  so a callback that returns `''` leaves the box showing the mark's name
  alone. That is intentional for a scatter whose axes already carry the two
  readings.
- The box wraps rather than clips, so a four-series chart grows it by a line.
  It never hides a figure.


## Footnotes, and the one that belongs to the card

A series carries its own `foot`, written by `tools/fetch-live.rb` out of what
the API actually returned — the arithmetic check it ran, the year it got. That
is the right place for anything true of *that* series.

A card may also set `foot:`, and a dropdown option may override it. That is
the place for anything true of the *relation between* a card's options, which
no single series can hold. `saving-sector` is the case it was added for: its
two options are MoSPI's two base years, and the note that they disagree where
they overlap belongs to neither series alone. Both are rendered, the series'
own first.

If a card-level footnote quotes a figure, add a check to `tools/validate.rb`
that reads the figure back out of `live.json`. A quoted number is a copy, and
a copy beside a live series goes stale silently. There is a worked example
under "the two national-accounts bases".

## Two base years, and why nothing joins them

MoSPI publishes the national accounts on a 2011-12 base and a 2022-23 base at
once. They are not two vintages of one number — they are two measurements, and
for 2023-24 they put household saving at 18.1% and 20.3% of GDP.

Every national-accounts exhibit is therefore a **pair**: `build_both` fetches
it once per base and writes two series. The current base keeps the plain key
(`savingSector`, `investLive`) and is what the card shows; the superseded one
takes an `Old` suffix (`savingSectorOld`, `investLiveOld`) and is the second
option on the same dropdown. A new one needs nothing but `build_both` — the
validator finds pairs by the suffix, so it is covered the day it is added.

Two rules follow, and the fetcher is built so neither can be broken quietly:

- **A ratio takes its denominator from its own base.** `GDP` and `NAS_REV` are
  keyed by base, `nas_series` takes a base, and `share_of_gdp` and
  `common_years` both require one. There is no default denominator to pick up
  by accident.
- **Nothing is spliced.** A series is published per base, and where both exist
  they are two options on one card, never one line. `validate.rb` asserts that
  every pair still disagrees on its shared year: if one ever agrees, it is
  being divided by the other base's GDP — the one failure that would look
  entirely plausible on the page.

A card whose dropdown spans the two bases carries a `foot:` quoting what they
say about a shared year. Write it in the form the validator reads — *"For
2023-24, which both cover, the older base puts X at N% of GDP and the newer at
M%"* — and it will be checked against `live.json` on every run, inside the card
it sits in. Two exhibits both publish a series called "Households", so the check
resolves the name within the card's own pair rather than searching for it.

Every national-accounts source line names its base, via `nas_source`.

## A map rather than an exhibit: `kind: 'tree'`

`D.<key>` holds `groups`, each with a `head`, an optional `sub`, and `roots`.
A node is `{ n, v, card, est, gap, kids }`:

- `n` — the name, the only required field.
- `v` — the figure, which must already appear on the exhibit the node links to.
  A map carries no figure of its own.
- `card` — `view/@card-id`, the exhibit that populates the branch.
- `est` — marks a figure that comes from a compiled estimate, not an official
  series. It renders as a small `est.` chip.
- `gap` — what is missing, in three or four words. A branch with nothing
  behind it says so; it is never left out to keep the map tidy.

`tools/validate.rb` checks that every `card` names a view in `ORDER` and a
card that view actually arranges, so a branch cannot quietly link to nothing.
