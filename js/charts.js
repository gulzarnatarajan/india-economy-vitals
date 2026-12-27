/* ==========================================================================
   India Vitals — chart engine
   One builder per form. Every chart gets the same defaults, so a new card
   inherits the house style without restating it.
   Rules enforced here: fixed categorical order, never a second y-axis,
   recessive grid, 4px rounded data-ends, 2px lines, >=8px markers,
   2px surface gap between stacked segments.
   ========================================================================== */

const CSSV = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

const CO = {};            // colour tokens, read once from CSS
const RAMP = {};

function initColours() {
  ['ink', 'ink-2', 'ink-3', 'line', 'line-2', 'panel', 'paper', 'ctx', 'ctx-2',
    'c1', 'c2', 'c3', 'c4'].forEach(n => CO[n] = CSSV('--' + n));
  CO.grid = 'rgba(134,121,95,.22)';
  RAMP.rust = [1, 2, 3, 4, 5].map(i => CSSV('--rust-' + i));
  RAMP.teal = [1, 2, 3, 4, 5].map(i => CSSV('--teal-' + i));
  RAMP.ochre = [1, 2, 3, 4].map(i => CSSV('--ochre-' + i));
}

/* The categorical order. Never cycled: a 5th series is a data-modelling
   decision, not a colour decision. */
const CAT = () => [CO.c1, CO.c2, CO.c3, CO.c4];

function seriesColour(i, n) {
  const c = CAT();
  if (i < c.length) return c[i];
  throw new Error('India Vitals: ' + n + ' series — fold the extras into "Other" or split the card.');
}

/* An ordered ramp reads dark-to-light down a sorted bar list. */
function rampColours(name, n) {
  const r = RAMP[name] || RAMP.rust;
  if (n === 1) return [r[3]];
  // walk from the darkest usable step outward so the first (largest) bar is darkest
  const idx = [];
  for (let i = 0; i < n; i++) idx.push(Math.round((r.length - 1) - i * (r.length - 2) / Math.max(1, n - 1)));
  return idx.map(i => r[Math.max(0, Math.min(r.length - 1, i))]);
}

function applyDefaults() {
  /* Registered globally, so every chart gets the readout strip without a
     builder having to remember it. */
  Chart.register(readout);
  const C = Chart.defaults;
  C.font.family = "'IBM Plex Mono', monospace";
  C.font.size = 11.5;
  C.color = CO['ink-2'];
  C.borderColor = CO.line;
  C.maintainAspectRatio = false;
  C.responsive = true;
  C.animation = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? false : { duration: 320 };
  C.plugins.legend.display = false;          // legends are rendered in HTML

  /* Hovering anywhere in a category's column or row brings up its readings.
     The default — nearest mark, cursor must intersect it — means a 6px bar or a
     2px line only answers when hit exactly, which reads as a chart that does
     nothing. Bubble charts opt back out: there, each mark is its own dataset. */
  C.interaction = { mode: 'index', intersect: false, axis: 'xy' };
  C.hover = { mode: 'index', intersect: false };
  C.onHover = (_e, els, chart) => {
    chart.canvas.style.cursor = els.length ? 'crosshair' : 'default';
  };

  const t = C.plugins.tooltip;
  t.backgroundColor = CO.ink; t.titleColor = CO.paper; t.bodyColor = '#E8DFCB';
  t.padding = 10; t.cornerRadius = 3; t.displayColors = false;
  t.borderColor = 'rgba(247,242,231,.20)'; t.borderWidth = 1;
  t.position = 'nearest'; t.caretPadding = 8; t.caretSize = 5;
  t.titleMarginBottom = 6; t.boxWidth = 8; t.boxHeight = 8; t.boxPadding = 5;
  t.usePointStyle = true;
  t.titleFont = { family: "'IBM Plex Mono', monospace", size: 11.5, weight: '600' };
  t.bodyFont = { family: "'IBM Plex Mono', monospace", size: 12 };
  // '|' is the dashboard's line-break marker for axis labels; a tooltip has one line.
  t.callbacks.title = (items) => (items.length ? String(items[0].label || '').replace(/\|/g, ' ') : '');
}

/* ---------- the readout strip ----------
   Chart.js draws its tooltip onto the canvas. That puts it behind a pixel
   surface, an animation loop and a device-pixel ratio, and when any of those
   misbehaves the chart simply looks inert — nothing on the page says it was
   ever meant to answer. The strip below is ordinary HTML sitting against the
   plot: it is there before the cursor is, it says what it is for, and it fills
   in from the same tooltip model, so no card has to describe its numbers
   twice. The canvas tooltip stays. This is the copy that cannot fail quietly,
   and it is also the one that answers a tap. */
const esc = (v) => String(v).replace(/[&<>"]/g, (ch) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

/* One box for the whole page, moved to the cursor rather than one strip per
   card. It is a plain element outside the canvas, so it is not bound to the
   render loop, the device-pixel ratio or the chart's own clipping — the three
   things that can leave a canvas-drawn tooltip invisible — and it is still
   where the eye already is. */
let ROBOX = null;

function readoutBox() {
  if (ROBOX && ROBOX.isConnected) return ROBOX;
  ROBOX = document.createElement('div');
  ROBOX.className = 'ro-pop';
  ROBOX.setAttribute('role', 'status');
  ROBOX.setAttribute('aria-live', 'polite');
  document.body.appendChild(ROBOX);
  return ROBOX;
}

function hideReadout() {
  if (ROBOX) { ROBOX.classList.remove('on'); ROBOX.textContent = ''; }
}

/* Placed from the canvas box and the event's chart-relative position rather
   than from clientX/clientY, because a touch event carries the latter in a
   different shape and a tap should answer like a hover. */
function placeReadout(box, chart, ev) {
  const r = chart.canvas.getBoundingClientRect();
  const x = r.left + (ev && typeof ev.x === 'number' ? ev.x : r.width / 2);
  const y = r.top + (ev && typeof ev.y === 'number' ? ev.y : r.height / 2);
  const pad = 8;
  const gap = 18;
  // Measured off-screen in the same frame, so nothing paints at the corner first.
  box.style.left = '-9999px';
  box.style.top = '0px';
  box.classList.add('on');
  const w = box.offsetWidth;
  const h = box.offsetHeight;
  let left = x + gap;
  let top = y + gap;
  if (left + w + pad > window.innerWidth) left = x - gap - w;
  if (left < pad) left = Math.max(pad, Math.min(x - w / 2, window.innerWidth - w - pad));
  if (top + h + pad > window.innerHeight) top = y - gap - h;
  if (top < pad) top = pad;
  box.style.left = Math.round(left) + 'px';
  box.style.top = Math.round(top) + 'px';
}

const readout = {
  id: 'readout',
  /* The canvas tooltip is kept alive and stopped at the last moment. Setting
     `enabled: false` would be the obvious way to silence it, and it is the
     wrong one: that also stops the tooltip model resolving its title and its
     body, which is what the box below reads. Cancelling the draw leaves every
     other path exactly as it was, and leaves one box on screen instead of two.
     Measured: with `enabled: false`, body comes back empty on every chart. */
  beforeTooltipDraw() { return false; },
  afterEvent(chart, args) {
    const t = chart.tooltip;
    const act = (t && t.getActiveElements) ? t.getActiveElements() : [];
    if (!act.length || args.inChartArea === false) { hideReadout(); return; }
    const box = readoutBox();
    /* title and body are plain assignments on the tooltip model, written the
       moment the pointer lands. Only the box's geometry and its opacity are
       animated — which is exactly the part this strip does without. */
    const title = (t.title || []).join(' ').replace(/\|/g, ' ').trim();
    const cols = t.labelColors || [];
    const many = (t.body || []).length > 1;
    const parts = (t.body || []).map((b, i) => {
      const line = (b.lines || []).join(' · ');
      if (!line) return '';
      const c = cols[i] && cols[i].backgroundColor;
      const sw = (many && typeof c === 'string')
        ? '<i class="ro-sw" style="background:' + esc(c) + '"></i>' : '';
      return '<span class="ro-v">' + sw + esc(line) + '</span>';
    }).filter(Boolean);
    /* Some exhibits name the mark and put nothing after it — a scatter whose
       axes already carry the two readings. A name is still an answer. */
    if (!parts.length && !title) { hideReadout(); return; }
    box.innerHTML = (title ? '<b class="ro-k">' + esc(title) + '</b>' : '') + parts.join('');
    placeReadout(box, chart, args.event);
  }
};

/* One tooltip config. A swatch appears only when more than one series shares
   the box, since with a single series it would say nothing the title does not. */
function tip(d, label, extra) {
  const multi = (d.series || []).length > 1;
  return Object.assign({
    displayColors: multi,
    // A reference line is context, not a reading: it carries order 99 and is
    // kept out of the box, where it would otherwise repeat its own value at
    // every point on the chart.
    filter: (c) => c.dataset.order !== 99,
    callbacks: { label: label }
  }, extra || {});
}

/* A dashed rule down the hovered reading, so the eye can carry a value on a
   long series back to its year without drifting between the lines. */
const crosshair = {
  id: 'crosshair',
  afterDatasetsDraw(c) {
    const act = (c.tooltip && c.tooltip.getActiveElements) ? c.tooltip.getActiveElements() : [];
    if (!act.length) return;
    const x = act[0].element.x;
    const ctx = c.ctx;
    ctx.save();
    ctx.strokeStyle = CO['ink-3']; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(x, c.chartArea.top); ctx.lineTo(x, c.chartArea.bottom); ctx.stroke();
    ctx.restore();
  }
};

/* ---------- formatting ---------- */
function fmt(v, unit, dp) {
  if (v === null || v === undefined) return '—';
  const u = unit || '';
  const n = Number(v);
  const s = Math.abs(n) >= 10000 ? n.toLocaleString('en-IN') : n.toFixed(dp ?? 1).replace(/\.0+$/, '');
  if (u === '%') return s + '%';
  if (u.startsWith('%')) return s + '%' + u.slice(1);
  if (u.startsWith('$')) return '$' + s + u.slice(1);
  if (u.startsWith('₹')) return '₹' + s + u.slice(1);
  return u ? s + ' ' + u : s;
}
const axisFmt = (unit) => (v) => {
  if (unit === '%') return v + '%';
  if (unit === '$') return '$' + (Math.abs(v) >= 1000 ? (v / 1000) + 'k' : v);
  if (unit === '$bn') return '$' + v + 'bn';
  if (unit === '$/m²' || unit === '$/litre') return '$' + v;
  if (unit === '₹/kWh') return '₹' + v;
  if (unit === '₹/month') return '₹' + (v / 1000) + 'k';
  if (unit === '₹L') return '₹' + v + 'L';
  return v;
};

/* ---------- axes ---------- */
const gx = (unit, extra = {}) => Object.assign({
  grid: { color: CO.grid, drawTicks: false },
  border: { display: false },
  ticks: { padding: 6, color: CO['ink-3'], callback: function (v) { return axisFmt(unit)(this.getLabelForValue ? this.getLabelForValue(v) : v); } }
}, extra);

const gy = (unit, extra = {}) => Object.assign({
  grid: { color: CO.grid, drawTicks: false },
  border: { display: false },
  ticks: { padding: 8, color: CO['ink-3'], callback: axisFmt(unit) }
}, extra);

/* Category labels wrap rather than collide or rotate. Rotated labels are
   harder to read and steal vertical space from the plot, so we never rotate.

   There are two kinds of break. A '|' is an author's hard break and is always
   honoured, whatever the width: it separates a name from its gloss, and the
   two should never run together. Everything else is folded only when it has
   to be — at spaces first, then inside a word at a hyphen it already has
   ("Self-employment", "business-formation") or at a soft hyphen the author
   put there (U+00AD, invisible until it is used, as in "Semi\u00ADconductors").
   Breaking a word anywhere else was tried and reverted: the extra lines
   collide with the rows above and below, which is worse than the overflow. */
const SOFT = '\u00AD';

function foldWord(word, maxChars) {
  const plain = word.split(SOFT).join('');
  if (plain.length <= maxChars) return [plain];
  // the last break point that still leaves a line within the budget
  const out = [];
  let rest = word;
  for (;;) {
    const plainRest = rest.split(SOFT).join('');
    if (plainRest.length <= maxChars) { out.push(plainRest); return out; }
    let cut = -1;
    for (let i = 0; i < rest.length; i++) {
      const before = rest.slice(0, i + 1);
      const shown = before.split(SOFT).join('').length + (rest[i] === SOFT ? 1 : 0);
      if (shown > maxChars) break;
      if (rest[i] === '-' || rest[i] === SOFT) cut = i;
    }
    if (cut < 0) { out.push(plainRest); return out; }   // nowhere safe to fold
    out.push(rest.slice(0, cut).split(SOFT).join('') + '-');
    rest = rest.slice(cut + 1);
  }
}

function wrapLabel(text, maxChars) {
  const out = [];
  String(text).split('|').forEach(part => {
    part = part.trim();
    let line = '';
    part.split(' ').forEach(word => {
      foldWord(word, maxChars).forEach((w, i) => {
        if (!line) line = w;
        else if (i === 0 && (line + ' ' + w).length <= maxChars) line += ' ' + w;
        else { out.push(line); line = w; }
      });
    });
    if (line) out.push(line);
  });
  return out;
}

/* A category label on a horizontal axis gets only the width that axis is
   allowed — about a third of the chart, which on a phone is 100px. A fixed
   wrap point therefore reads fine on a laptop and arrives clipped to
   "imachal Pradesh" on a handset, so the wrap follows the layout instead.

   The pixels-per-character have to be measured, not assumed: the tick font
   is not the same on every chart (a dot plot runs half a point larger than a
   bar), and a constant tuned on the bars clipped the "A" off "Arunachal
   Pradesh" on the dot plots. IBM Plex Mono is monospaced, so one advance
   width converts pixels to characters exactly. The measurement is cached per
   scale against the font it was taken with, so a resize that changes the
   font size retakes it. */
function advanceWidth(scale) {
  const ctx = scale.ctx;
  if (!ctx) return 6.9;
  let font;
  try { font = scale._resolveTickFontOptions(0).string; } catch (e) { font = null; }
  if (!font) return 6.9;
  if (scale.$advFont === font && scale.$adv) return scale.$adv;
  const prev = ctx.font;
  ctx.font = font;
  const w = ctx.measureText('M').width || 6.9;
  ctx.font = prev;
  scale.$advFont = font;
  scale.$adv = w;
  return w;
}

function fitLabel(scale, text) {
  /* 16px, not 10: the axis keeps its own tick padding inside this width, and
     the last few pixels are where a clipped glyph goes. */
  const room = Math.max(56, (scale.maxWidth || scale.width || 160) - 16);
  return wrapLabel(text, Math.max(8, Math.min(24, Math.floor(room / advanceWidth(scale)))));
}

/* Below 360px the plot canvas is about 240px wide, and Chart.js gives a
   vertical axis at most half of what is left once the value labels have their
   room — about 85px. At 11px that is twelve characters, one short of
   "Chhattisgarh", and the axis cannot be widened because the bars would have
   nowhere to go. So on a screen that narrow the tick type loses a point and a
   half, which buys two characters and a shorter line. Nothing above 360px
   changes. Chart.js re-reads a scriptable font on every update, so this
   follows a rotation without a reload, and fitLabel measures whatever it
   resolves to rather than assuming. */
/* The narrow breakpoint is the chart's OWN width, not the window's.
   A 320px layout puts a 238px canvas on screen, and a 360px layout a 280px
   one, so 280 is the same breakpoint measured on the thing the label actually
   has to fit inside. Keying it off window.innerWidth looked equivalent and is
   not: a scaled display, a zoomed page, or a narrow pane inside a wide window
   all lay the page out at one width while innerWidth reports another, and the
   axis then reserves room for type it is not drawing. Measured here at a
   439px window laying out a 238px card. */
const NARROW = 360;        /* window px — the CSS breakpoint, for the fallback */
const NARROW_PLOT = 280;   /* canvas px — the same breakpoint, measured locally */
const isNarrow = (c) => (c && c.width ? c.width < NARROW_PLOT : window.innerWidth < NARROW);
const tickFont = (size) => (ctx) => ({ size: isNarrow(ctx && ctx.chart) ? size - 1.5 : size });

const catAxis = (extra = {}) => Object.assign({
  grid: { display: false }, border: { color: CO.line },
  ticks: {
    padding: 6, color: CO.ink, autoSkip: false, maxRotation: 0, font: tickFont(12),
    callback: function (v) {
      const n = Math.max(1, this.chart.data.labels.length);
      // roughly how many 6.6px mono characters fit in one category slot
      const fits = Math.max(7, Math.floor((this.width / n - 6) / 6.6));
      return wrapLabel(this.getLabelForValue(v), fits);
    }
  }
}, extra);

/* ---------- a dashed reference line, as a dataset so it shares the scale ---- */
function refLine(d, n) {
  return {
    type: 'line', label: d.refName || 'reference', data: new Array(n).fill(d.ref),
    borderColor: CO['ink-3'], borderDash: [5, 5], borderWidth: 1.2,
    pointRadius: 0, pointHitRadius: 0, fill: false, tension: 0, order: 99
  };
}

/* ---------- value labels on bars (selective, never every point) ---------- */
const valueLabels = (unit, dp, horizontal, shortUnit) => ({
  id: 'valueLabels',
  afterDatasetsDraw(c) {
    const ctx = c.ctx;
    ctx.save();
    ctx.font = "600 11px 'IBM Plex Mono', monospace";

    /* A long unit — "₹126 thousand crore" — does not fit beside a bar on a
       phone. Rather than let it run off the canvas, or reserve so much room for
       it that the category names lose theirs, the labels fall back to a short
       unit and then to the bare number. The choice is made once for the whole
       chart, not bar by bar: a column reading "₹126k cr" above "₹24.3 thousand
       crore" looks like a bug rather than a decision. The unit is still spelled
       out in the card's sub-line, the tooltip and the table. */
    let form = unit;
    if (horizontal) {
      const fits = (u) => c.data.datasets.every((ds, di) => {
        if (ds.type === 'line' || ds._noLabel) return true;
        return c.getDatasetMeta(di).data.every((bar, i) => {
          const v = ds.data[i];
          if (v === null || v === undefined) return true;
          const x = (v < 0 ? (bar.base ?? bar.x) : bar.x) + 7;
          return x + ctx.measureText(fmt(v, u, dp)).width <= c.width - 2;
        });
      });
      if (!fits(form)) form = shortUnit || '';
      if (!fits(form)) form = '';
    }

    c.data.datasets.forEach((ds, di) => {
      if (ds.type === 'line' || ds._noLabel) return;
      c.getDatasetMeta(di).data.forEach((bar, i) => {
        const v = ds.data[i]; if (v === null || v === undefined) return;
        ctx.fillStyle = CO['ink-2'];           // text ink, never the series colour
        const txt = fmt(v, horizontal ? form : unit, dp);
        if (horizontal) {
          // a negative bar's label goes to the RIGHT of the zero line, into clear
          // space — to its left sit the category labels, which it would collide with
          ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          const zero = bar.base ?? bar.x;
          ctx.fillText(txt, (v < 0 ? zero : bar.x) + 7, bar.y);
        } else {
          ctx.textAlign = 'center';
          ctx.textBaseline = v < 0 ? 'top' : 'bottom';
          ctx.fillText(txt, bar.x, bar.y + (v < 0 ? 6 : -6));
        }
      });
    });
    ctx.restore();
  }
});

/* ---------- collision-aware point labels for scatter / bubble ---------- */
const pointLabels = {
  id: 'pointLabels',
  afterDatasetsDraw(c) {
    const ctx = c.ctx; ctx.save();
    ctx.font = "600 10.5px 'IBM Plex Mono', monospace";
    ctx.fillStyle = CO.ink;
    const pts = c.data.datasets.map((d, i) => {
      const m = c.getDatasetMeta(i).data[0];
      return m ? { label: d.label, bx: m.x, by: m.y, r: m.options.radius || 7 } : null;
    }).filter(Boolean);
    const placed = [];
    const hit = (a, b) => !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
    pts.forEach(p => {
      const w = ctx.measureText(p.label).width, h = 11, gap = p.r + 5;
      const cands = [
        { dx: gap, dy: 3, al: 'left' }, { dx: -gap, dy: 3, al: 'right' },
        { dx: 0, dy: -gap - 2, al: 'center' }, { dx: 0, dy: gap + h - 1, al: 'center' },
        { dx: gap, dy: -gap - 2, al: 'left' }, { dx: -gap, dy: -gap - 2, al: 'right' }
      ];
      let got = null;
      for (const k of cands) {
        const tx = p.bx + k.dx, ty = p.by + k.dy;
        const x1 = k.al === 'left' ? tx : k.al === 'right' ? tx - w : tx - w / 2;
        const rect = { x1: x1 - 2, x2: x1 + w + 2, y1: ty - h, y2: ty + 3 };
        const onBubble = pts.some(q => q !== p &&
          Math.hypot((rect.x1 + rect.x2) / 2 - q.bx, (rect.y1 + rect.y2) / 2 - q.by) < q.r + 4);
        if (!onBubble && !placed.some(r => hit(rect, r))) { got = { ...k, rect, tx, ty }; break; }
      }
      if (!got) {
        const k = cands[0], tx = p.bx + k.dx, ty = p.by + k.dy;
        got = { ...k, tx, ty, rect: { x1: tx - 2, x2: tx + w + 2, y1: ty - h, y2: ty + 3 } };
      }
      ctx.textAlign = got.al; ctx.fillText(p.label, got.tx, got.ty); placed.push(got.rect);
    });
    ctx.restore();
  }
};

/* ==========================================================================
   Builders — each returns a Chart.js config for one exhibit key
   ========================================================================== */
const CH = {};

/* Vertical bars, one series. `india` or `band` tints individual bars. */
CH.bar = (d, o = {}) => {
  const n = d.labels.length;
  let colours;
  if (d.ordinal) colours = rampColours(d.ordinal, n);
  else if (d.india) colours = d.india.map(f => f ? CO.c1 : CO.ctx);
  else if (d.band) colours = d.band.map(b => [CO.c1, CO.c3, CO.ctx][b]);
  else if (d.pair) colours = d.pair.map(b => b ? CO.c2 : CO.c1);
  else colours = new Array(n).fill(CO.c1);
  const ds = [{
    data: d.series[0].data, backgroundColor: colours,
    borderRadius: { topLeft: 4, topRight: 4 }, borderSkipped: 'bottom',
    barPercentage: 0.66, categoryPercentage: 0.8
  }];
  if (d.ref !== undefined) ds.push(refLine(d, n));
  return {
    type: 'bar',
    data: { labels: d.labels, datasets: ds },
    options: {
      layout: { padding: { top: 22, right: 8, bottom: d.zero ? 14 : 0 } },
      scales: {
        x: catAxis(),
        y: gy(d.unit, Object.assign({
          beginAtZero: true,
          grid: { color: (c) => c.tick.value === 0 ? CO['ink-3'] : CO.grid, drawTicks: false }
        }, o.y))
      },
      plugins: { tooltip: tip(d, c => fmt(c.raw, d.unit, d.dp)) }
    },
    plugins: [valueLabels(d.unit, d.dp, false)]
  };
};

/* Horizontal bars — for long category names or a ranked list. */
CH.hbar = (d) => {
  const n = d.labels.length;
  let colours;
  if (d.ordinal) colours = rampColours(d.ordinal, n);
  else if (d.band) colours = d.band.map(b => [CO.c1, CO.c3, CO.ctx][b]);
  else if (d.india) colours = d.india.map(f => f ? CO.c1 : CO.ctx);
  else colours = new Array(n).fill(CO.c1);
  const ds = [{
    data: d.series[0].data, backgroundColor: colours,
    borderRadius: { topRight: 4, bottomRight: 4 }, borderSkipped: 'left',
    barPercentage: 0.72, categoryPercentage: 0.84
  }];
  if (d.baseline !== undefined) {
    ds.unshift({
      type: 'line', label: d.baselineName, data: new Array(n).fill(d.baseline),
      borderColor: CO['ink-3'], borderDash: [5, 5], borderWidth: 1.2, pointRadius: 0, order: 99
    });
  }
  const vals = d.series[0].data.filter(v => v != null);
  const maxv = Math.max(...vals), minv = Math.min(...vals, 0);
  // a bar below zero needs room on the left, and a zero line to read against
  const neg = minv < 0;
  return {
    type: 'bar',
    data: { labels: d.labels, datasets: ds },
    options: {
      indexAxis: 'y',
      layout: {
        padding: {
          /* Reserve room for the longest value label rather than a fixed guess,
             or a long unit like "127.7 million" gets clipped at the card edge —
             but never more than a third of the canvas. On a phone the full
             reservation for "₹126 thousand crore" is half the width, which
             leaves the category axis too narrow for its own names; past the cap
             the label shortens instead (see valueLabels). */
          right: (ctx) => {
            if (d.noValueLabels) return 8;
            const want = Math.max(54, Math.max(...vals.map(v => fmt(v, d.unit, d.dp).length)) * 7 + 12);
            const w = ctx.chart && ctx.chart.width;
            return w ? Math.min(want, Math.round(w * 0.34)) : want;
          },
          /* Without value labels a negative bar needs room for the bar alone,
             not for a number beyond it. That matters only on a phone, where a
             diverging ranking of twenty-eight states has to pay for padding at
             both ends out of a 238px canvas and the names lose every pixel of
             it. See `noValueLabels` below. */
          left: neg ? (d.noValueLabels ? 20 : 40) : 0
        }
      },
      scales: {
        x: {
          display: false, beginAtZero: true,
          max: maxv * 1.16, min: neg ? minv * 1.6 : 0,
          grid: neg
            ? { display: true, color: (c) => c.tick.value === 0 ? CO['ink-3'] : 'transparent', drawTicks: false }
            : { display: false }
        },
        y: catAxis({ ticks: { color: CO.ink, autoSkip: false, padding: 6, font: tickFont(11), callback: function (v) { return fitLabel(this, this.getLabelForValue(v)); } } })
      },
      plugins: { tooltip: tip(d, c => fmt(c.raw, d.unit, d.dp)) }
    },
    /* `noValueLabels` drops the number beside every bar. It is for a ranking
       long enough that a number on each row is clutter rather than
       information — the dataviz rule against labelling every point — and where
       the room they need is room the category names cannot spare. The values
       stay in the hover tooltip and in the table view, so nothing is lost. */
    plugins: d.noValueLabels ? [] : [valueLabels(d.unit, d.dp, true, d.shortUnit)]
  };
};

/* Grouped bars
 — up to four series, fixed colour order. */
CH.grouped = (d, o = {}) => {
  const ds = d.series.map((s, i) => ({
    label: s.name, data: s.data, backgroundColor: seriesColour(i, d.series.length),
    borderRadius: { topLeft: 4, topRight: 4 }, borderSkipped: 'bottom',
    borderColor: CO.panel, borderWidth: { top: 0, left: 1, right: 1, bottom: 0 },
    barPercentage: 0.8, categoryPercentage: 0.74
  }));
  const log = d.log;
  return {
    type: 'bar',
    data: { labels: d.labels, datasets: ds },
    options: {
      layout: { padding: { top: 10, right: 8 } },
      scales: {
        x: catAxis(),
        y: gy(d.unit, Object.assign(log
          ? { type: 'logarithmic', min: 0.1, ticks: { color: CO['ink-3'], padding: 8, callback: v => [0.1, 0.3, 1, 3, 10, 30, 100, 300, 1000].includes(v) ? axisFmt(d.unit)(v) : '' } }
          : { beginAtZero: !d.zero,
              grid: { color: (c) => c.tick.value === 0 ? CO['ink-3'] : CO.grid, drawTicks: false } }, o.y))
      },
      plugins: { tooltip: tip(d, c => c.dataset.label + ': ' + fmt(c.raw, d.unit, d.dp)) }
    }
  };
};

/* Dot plot — the right form when values span orders of magnitude. Position,
   not length, carries the value, so a log axis is legitimate here (it is not
   for bars, whose length would no longer encode the number). */
CH.dots = (d) => {
  const ds = d.series.map((s, i) => ({
    label: s.name, data: s.data, showLine: false,
    borderColor: seriesColour(i, d.series.length),
    backgroundColor: seriesColour(i, d.series.length),
    pointStyle: 'circle', pointRadius: 6, pointHoverRadius: 8, pointHitRadius: 16,
    pointBorderColor: CO.panel, pointBorderWidth: 2
  }));
  const DECADE = [0.1, 1, 10, 100, 1000];
  const shown = (v) => !d.log || DECADE.includes(v);
  const val = {
    type: d.log ? 'logarithmic' : 'linear',
    min: d.log ? 0.1 : 0,
    grid: { color: (c) => shown(c.tick.value) ? CO.grid : 'transparent', drawTicks: false },
    border: { display: false },
    ticks: {
      padding: 6, color: CO['ink-3'], maxRotation: 0, autoSkip: false,
      callback: v => shown(v) ? axisFmt(d.unit)(v) : ''
    }
  };
  const scales = {
    x: val,
    y: catAxis({ offset: true, ticks: { color: CO.ink, autoSkip: false, padding: 8, font: tickFont(12), callback: function (v) { return fitLabel(this, this.getLabelForValue(v)); } } })
  };
  // A ranking of every state runs well past a screen, and a scale that sits
  // only at the foot of it cannot be read from the top. Repeat it above — with
  // both axes pinned to the same explicit bounds, or the empty one would pick
  // its own and the two would disagree.
  if (d.labels.length > 18) {
    const all = d.series.reduce((a, s) => a.concat(s.data), []).filter(v => v != null);
    const hi = Math.max.apply(null, all);
    // Round the bound up to a half-decade so the last tick reads 0.35 or 15,000
    // rather than whatever the largest state happens to be.
    const step = Math.pow(10, Math.floor(Math.log10(hi))) / 2;
    val.min = d.log ? 0.1 : 0;
    // ...and round the product, or binary floating point hands back 0.35000000000000003
    val.max = Number((Math.ceil(hi / step) * step).toPrecision(12));
    scales.x2 = Object.assign({}, val, { position: 'top', grid: { display: false } });
  }
  return {
    type: 'line',
    data: { labels: d.labels, datasets: ds },
    options: {
      indexAxis: 'y',
      layout: { padding: { right: 16, left: 4 } },
      scales: scales,
      plugins: { tooltip: tip(d, c => c.dataset.label + ': ' + fmt(c.raw, d.unit, d.dp)) }
    }
  };
};

/* Stacked bars — shares that sum to a whole. 2px surface gap between segments. */
CH.stack = (d, o = {}) => {
  const horizontal = o.horizontal !== false;
  // A fixed bar thickness suits the handful of rows these usually have. A
  // ranking of all 36 states is not that, so past a dozen rows the bars size
  // themselves to the plot instead of overflowing it.
  const many = d.labels.length > 12;
  const thickness = many ? undefined : (o.thickness || 38);
  const ds = d.series.map((s, i) => ({
    label: s.name, data: s.data, backgroundColor: seriesColour(i, d.series.length),
    borderColor: CO.panel, borderWidth: 2, borderRadius: 2,
    barThickness: thickness,
    barPercentage: many ? 0.78 : undefined, categoryPercentage: many ? 0.86 : undefined
  }));
  const cat = catAxis({ stacked: true, ticks: { color: CO.ink, autoSkip: false, padding: 8, font: tickFont(12), callback: function (v) { return fitLabel(this, this.getLabelForValue(v)); } } });
  const val = { stacked: true, max: 100, grid: { color: CO.grid, drawTicks: false }, border: { display: false }, ticks: { padding: 6, color: CO['ink-3'], callback: axisFmt(d.unit) } };
  return {
    type: 'bar',
    data: { labels: d.labels, datasets: ds },
    options: {
      indexAxis: horizontal ? 'y' : 'x',
      scales: horizontal ? { x: val, y: cat } : { x: cat, y: val },
      plugins: { tooltip: tip(d, c => c.dataset.label + ': ' + fmt(c.raw, d.unit, d.dp)) }
    }
  };
};

/* Lines over time. */
CH.line = (d) => {
  const ds = d.series.map((s, i) => ({
    label: s.name, data: s.data,
    borderColor: seriesColour(i, d.series.length),
    backgroundColor: seriesColour(i, d.series.length),
    borderWidth: i === 0 ? 2.5 : 2, tension: 0.3,
    // show the readings themselves on a short series; a long one would turn into beads
    pointRadius: d.labels.length <= 12 ? 3.5 : 0,
    pointBackgroundColor: seriesColour(i, d.series.length),
    pointBorderColor: CO.panel, pointBorderWidth: 1.5,
    pointHoverRadius: 5.5, pointHitRadius: 14,
    spanGaps: false
  }));
  if (d.ref !== undefined) ds.push(refLine(d, d.labels.length));
  return {
    type: 'line',
    data: { labels: d.labels, datasets: ds },
    options: {
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: Object.assign(gx(), { ticks: { padding: 6, color: CO['ink-3'], maxRotation: 0, autoSkip: true, maxTicksLimit: 12 } }),
        y: gy(d.unit, { grid: { color: (c) => c.tick.value === 0 ? CO['ink-3'] : CO.grid, drawTicks: false } })
      },
      plugins: { tooltip: tip(d, c => c.dataset.label + ': ' + fmt(c.raw, d.unit, d.dp)) }
    },
    plugins: [crosshair]
  };
};

/* Area under one line — for a single share series. */
CH.area = (d) => {
  const cfg = CH.line(d);
  cfg.data.datasets[0].fill = true;
  cfg.data.datasets[0].backgroundColor = 'rgba(178,58,28,.10)';
  cfg.data.datasets[0].pointRadius = 3;
  return cfg;
};

/* Range bars — a low-to-high band per category. */
CH.range = (d, o = {}) => {
  const horizontal = o.horizontal !== false;
  const colours = d.india ? d.india.map(f => f ? CO.c1 : CO.ctx) : new Array(d.labels.length).fill(CO.c1);
  // a zero-width range is a single published value: give it a visible tick
  const top = Math.max(...d.ranges.map(r => r[1]));
  const lo = d.ranges.map(r => r[0]);
  const span = d.ranges.map(r => Math.max(r[1] - r[0], top * 0.006));
  return {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [
        { label: 'min', data: lo, backgroundColor: 'transparent', borderWidth: 0, stack: 's', _noLabel: true },
        { label: 'range', data: span, backgroundColor: colours, borderRadius: 4, stack: 's', barPercentage: 0.62, _noLabel: true }
      ]
    },
    options: {
      indexAxis: horizontal ? 'y' : 'x',
      layout: {
        padding: {
          /* Same cap as hbar: 96px of a 238px canvas is 40% of a phone, and the
             names lose what the range labels take. The ends are short once the
             unit is stripped, so a third is enough for them. */
          right: horizontal
            ? (ctx) => { const w = ctx.chart && ctx.chart.width; return w ? Math.min(96, Math.round(w * 0.34)) : 96; }
            : 8,
          top: horizontal ? 0 : 22
        }
      },
      scales: horizontal
        ? { x: { stacked: true, beginAtZero: true, grid: { color: CO.grid, drawTicks: false }, border: { display: false }, ticks: { padding: 6, color: CO['ink-3'], callback: axisFmt(d.unit) } },
            y: catAxis({ stacked: true, ticks: { color: CO.ink, autoSkip: false, padding: 6, font: tickFont(11), callback: function (v) { return fitLabel(this, this.getLabelForValue(v)); } } }) }
        : { x: catAxis({ stacked: true }),
            y: { stacked: true, beginAtZero: true, grid: { color: CO.grid, drawTicks: false }, border: { display: false }, ticks: { padding: 8, color: CO['ink-3'], callback: axisFmt(d.unit) } } },
      plugins: {
        tooltip: {
          filter: c => c.dataset.label !== 'min',
          callbacks: { label: c => fmt(d.ranges[c.dataIndex][0], d.unit, d.dp) + ' – ' + fmt(d.ranges[c.dataIndex][1], d.unit, d.dp) }
        }
      }
    },
    plugins: [{
      id: 'rangeEnds',
      afterDatasetsDraw(c) {
        const ctx = c.ctx; ctx.save();
        ctx.font = '600 ' + (isNarrow(c) ? 9.5 : 11) + "px 'IBM Plex Mono', monospace";
        ctx.fillStyle = CO['ink-2'];
        // the unit is on the axis; show it once on the low end only
        const bare = (v) => fmt(v, d.unit, d.dp).replace(/\s?(\/m²|\/litre|\/kWh|lakh p\.a\.|%|bn)$/, '');
        c.getDatasetMeta(1).data.forEach((bar, i) => {
          const r = d.ranges[i];
          const txt = r[0] === r[1] ? bare(r[0]) : bare(r[0]) + '–' + bare(r[1]).replace(/^[$₹]/, '');
          if (horizontal) { ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt, bar.x + 7, bar.y); }
          else { ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(txt, bar.x, bar.y - 6); }
        });
        ctx.restore();
      }
    }]
  };
};

/* Bubble / scatter with direct labels. At most three groups. */
CH.bubble = (d, o = {}) => {
  const ds = d.points.map(p => {
    const col = seriesColour(p.group, 3);
    return {
      label: p.label, data: [{ x: p.x, y: p.y }],
      backgroundColor: col + 'cc', borderColor: CO.panel, borderWidth: 2,
      radius: p.r || 8, hoverRadius: (p.r || 8) + 2
    };
  });
  return {
    type: 'bubble',
    data: { datasets: ds },
    options: {
      // Every mark here is a dataset of one point, so the house default of
      // "all datasets at this index" would answer with the whole chart.
      interaction: { mode: 'nearest', intersect: true },
      hover: { mode: 'nearest', intersect: true },
      layout: { padding: { right: 96, top: 14, left: 8, bottom: 4 } },
      scales: {
        x: {
          title: { display: true, text: d.xName, color: CO['ink-2'], font: { size: 10.5 } },
          min: o.xmin ?? 0, max: o.xmax, grid: { color: CO.grid }, border: { display: false },
          ticks: { color: CO['ink-3'], display: o.ticks !== false, callback: v => o.pct === false ? v : v + '%' }
        },
        y: {
          title: { display: true, text: d.yName, color: CO['ink-2'], font: { size: 10.5 } },
          min: o.ymin ?? 0, max: o.ymax, grid: { color: CO.grid }, border: { display: false },
          ticks: { color: CO['ink-3'], display: o.ticks !== false, callback: v => o.pct === false ? v : v + '%' }
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            title: it => it[0].dataset.label,
            label: c => o.pct === false ? '' : [d.yName.split('(')[0].trim() + ': ' + c.raw.y + '%', d.xName.split('(')[0].trim() + ': ' + c.raw.x + '%']
          }
        }
      }
    },
    plugins: [pointLabels]
  };
};

/* ==========================================================================
   Table view — the accessible twin of every chart, generated from the data
   ========================================================================== */
function tableFromData(d, title) {
  const esc = (s) => String(s).replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]));
  let head, body;
  if (d.ranges) {
    head = ['Category', 'Low', 'High'];
    body = d.labels.map((l, i) => [esc(l).replace(/\|/g, ' '), fmt(d.ranges[i][0], d.unit, d.dp), fmt(d.ranges[i][1], d.unit, d.dp)]);
  } else if (d.points) {
    head = ['Item', d.xName, d.yName];
    body = d.points.map(p => [esc(p.label), p.x, p.y]);
  } else if (d.stages) {
    head = ['Stage', d.unit];
    body = d.stages.map(s => [esc(s.label), fmt(s.value, '', d.dp)]);
  } else {
    head = ['Category', ...d.series.map(s => s.name)];
    body = d.labels.map((l, i) => [esc(l).replace(/\|/g, ' '), ...d.series.map(s => fmt(s.data[i], d.unit, d.dp))]);
  }
  return '<table><caption>' + esc(title) + ' — data</caption><thead><tr>'
    + head.map((h, i) => '<th' + (i ? ' class="num"' : '') + '>' + esc(h) + '</th>').join('')
    + '</tr></thead><tbody>'
    + body.map(r => '<tr>' + r.map((c, i) => '<t' + (i ? 'd class="num"' : 'd') + '>' + c + '</td>').join('') + '</tr>').join('')
    + '</tbody></table>';
}
