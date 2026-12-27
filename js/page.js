/* ==========================================================================
   India Vitals — page
   Routing is the URL hash: #view  or  #view/@card-id to jump to one exhibit.
   Nothing here knows anything about a particular exhibit.
   ========================================================================== */

const $ = (id) => document.getElementById(id);
const H = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
};
const live = [];   // live Chart instances, destroyed on view change

/* ------------------------------------------------------------ renderers */

function renderKpis(def) {
  const box = H('div', 'kpis');
  def.items.forEach(k => {
    const t = H('div', 'kpi' + (k.c ? ' ' + k.c : ''));
    t.append(H('b', '', k.v), H('span', '', k.l));
    if (k.s) t.append(H('em', '', k.s));
    box.append(t);
  });
  return box;
}

function renderDoors() {
  const box = H('div', 'doors');
  THEMES.forEach(t => {
    const open = t.subs.filter(s => s.view);
    const a = H('a', 'door' + (open.length ? '' : ' door-empty'));
    a.href = '#t/' + t.key;
    a.append(H('b', '', t.name), H('span', '', t.q),
             H('em', '', open.length ? open.length + ' of ' + t.subs.length + ' sub-themes populated'
                                     : 'nothing plotted yet'));
    box.append(a);
  });
  return box;
}

function renderChips() {
  const ul = H('ul', 'chips');
  TOPICS.forEach(([label, view, card]) => {
    const li = H('li');
    const a = H('a', '', label);
    a.href = '#' + view + '/@' + card;
    li.append(a); ul.append(li);
  });
  return ul;
}

/* ------------------------------------------------- one state at a time */

/* The ranked exhibits answer "who is highest". This answers the other
   question — "where does my state sit on all of them" — without making the
   reader scroll thirteen rankings and count rows. Same series, one slice.

   No national average is shown, because none of these live series publishes
   one and a mean of state figures is not a national figure: it would need
   population weights this feed does not carry. The median of the states
   shown is a real, stated statistic, so that is what sits beside the value. */
let PROFILE_STATE = 'Uttar Pradesh';

function renderProfile(def) {
  const wrap = H('div', 'wide');
  const names = [...new Set(def.measures.flatMap(m => (D[m.data] || {}).labels || []))].sort();
  if (!names.length) {
    wrap.append(H('p', 'src', 'No state series are loaded.'));
    return wrap;
  }
  if (names.indexOf(PROFILE_STATE) === -1) PROFILE_STATE = names[0];

  const ctl = H('div', 'ctls');
  const lab = H('label', 'ctl', 'State or union territory ');
  const sel = H('select');
  names.forEach(s => { const o = H('option', '', s); o.value = s; sel.append(o); });
  sel.value = PROFILE_STATE;
  lab.append(sel);
  ctl.append(lab);

  const box = H('div', 'kpis');
  const note = H('p', 'src');

  const draw = () => {
    box.replaceChildren();
    const missing = [];
    def.measures.forEach(m => {
      const d = D[m.data];
      if (!d) return;
      const i = (d.labels || []).indexOf(PROFILE_STATE);
      const s = (d.series || [])[m.i || 0];
      if (!s) return;
      if (i === -1 || s.data[i] === null || s.data[i] === undefined) { missing.push(m.label); return; }
      const v = s.data[i];
      /* Rank among the entries that actually have a figure, high to low unless
         the measure reads better low — stated either way, never implied. */
      const vals = s.data.map((x, k) => [x, d.labels[k]]).filter(x => x[0] !== null && x[0] !== undefined);
      const sorted = [...vals].sort((a, b) => b[0] - a[0]);
      const rank = sorted.findIndex(x => x[1] === PROFILE_STATE) + 1;
      const mid = [...vals].map(x => x[0]).sort((a, b) => a - b);
      const raw = mid.length % 2 ? mid[(mid.length - 1) / 2]
                                 : (mid[mid.length / 2 - 1] + mid[mid.length / 2]) / 2;
      /* An even count puts the median between two figures. Show it at the
         series' own precision — a rupee series does not carry half-rupees. */
      const med = Number(raw.toFixed(d.dp === undefined ? 1 : d.dp));
      const t = H('div', 'kpi' + (m.c ? ' ' + m.c : ''));
      t.append(H('b', '', fmt(v, d.unit, d.dp)), H('span', '', m.label));
      t.append(H('em', '', rank + ' of ' + vals.length + ' highest \u00b7 median '
        + fmt(med, d.unit, d.dp)));
      box.append(t);
    });
    note.innerHTML = 'Source: every figure is the same series as the ranked exhibit it comes from, '
      + 'sliced to one state \u2014 see the <a href="#states">ranked view</a> for each one\u2019s source '
      + 'line and provenance flag. Rank counts only the states and union territories that carry a '
      + 'figure for that measure, so the denominator differs between tiles and is shown on each. '
      + 'The median is of those same entries and is computed here, not published.'
      + (missing.length ? ' <b>Not published for ' + PROFILE_STATE + ':</b> ' + missing.join('; ') + '.' : '');
  };

  sel.onchange = () => { PROFILE_STATE = sel.value; draw(); };
  draw();
  wrap.append(ctl, box, note);
  return wrap;
}

function renderGaps(viewKey) {
  const box = H('div', 'gaps');
  (GAPS[viewKey] || []).forEach(([title, body]) => {
    const g = H('div', 'gap');
    g.append(H('b', '', title), H('span', '', body));
    box.append(g);
  });
  return box;
}

/* ---------------------------------------------------------------- the tree
   A map of a subject, drawn as a nested list rather than on a canvas: it is
   the one exhibit a reader should be able to copy, search, read aloud and
   follow by keyboard, and every populated branch is a link to the exhibit
   that populates it. Branches with nothing behind them say so rather than
   being quietly left out — an incomplete map that admits it is more use than
   a tidy one that does not. */
function renderTree(def) {
  const d = D[def.data];
  const box = H('div', 'tree');
  if (!d) { box.append(H('p', 'src', 'No data for <b>' + def.data + '</b>.')); return box; }

  const node = (nd) => {
    const li = H('li');
    const row = H('div', 'tree-row');
    const name = nd.card ? H('a', 'tree-n') : H('span', 'tree-n');
    name.textContent = nd.n;
    if (nd.card) name.href = '#' + nd.card;
    row.append(name);
    if (nd.v) row.append(H('b', 'tree-v', nd.v));
    if (nd.est) {
      const i = H('i', 'tree-est', 'est.');
      i.title = 'A compiled industry estimate, not an official series.';
      row.append(i);
    }
    if (nd.gap) row.append(H('em', 'tree-gap', nd.gap));
    li.append(row);
    if (nd.kids && nd.kids.length) {
      const ul = H('ul');
      nd.kids.forEach(k => ul.append(node(k)));
      li.append(ul);
    }
    return li;
  };

  (d.groups || []).forEach(g => {
    const grp = H('section', 'tree-grp');
    grp.append(H('h4', 'tree-head', g.head));
    if (g.sub) grp.append(H('p', 'tree-sub', g.sub));
    const ul = H('ul', 'tree-top');
    g.roots.forEach(r => ul.append(node(r)));
    grp.append(ul);
    box.append(grp);
  });
  if (d.foot) box.append(H('p', 'src', d.foot));
  return box;
}

function renderChain(def) {
  const d = D[def.data];
  const box = H('div');
  [['Demand side', d.demand], ['Cost and supply side', d.cost]].forEach(([name, rows]) => {
    box.append(H('p', 'part-no', name));
    const r = H('div', 'chain-row');
    rows.forEach(l => {
      const cls = 'link' + (l.tier === 'Root' ? ' root' : l.tier === 'Surface' ? ' surface' : '');
      const el = H('div', cls);
      el.append(H('u', '', l.tier), H('b', '', l.name), H('span', '', l.note));
      r.append(el);
    });
    box.append(r);
  });
  return box;
}

/* Running prose, for the one card that argues rather than plots. */
function renderEssay(def) {
  const box = H('div', 'essay');
  def.paras.forEach(p => box.append(H('p', '', p)));
  return box;
}

function renderProse(def) {
  const box = H('div', 'gaps');
  def.items.forEach(([t, b]) => {
    const g = H('div', 'gap');
    g.append(H('b', '', t), H('span', '', b));
    box.append(g);
  });
  return box;
}

const PILL = { strong: 'strong', part: 'part', weak: 'weak', ok: 'strong' };

function renderTable(def) {
  const d = D[def.data];
  const wrap = H('div', 'tbl-wrap on');
  const t = H('table');
  const thead = H('thead');
  const tr = H('tr');
  d.head.forEach((h, i) => {
    const th = H('th', (d.align && d.align[i] === 'num') ? 'num' : '', h);
    tr.append(th);
  });
  thead.append(tr); t.append(thead);

  // for the shaded lattice: find the largest numeric cell
  let max = 0;
  if (def.shade) d.rows.forEach(r => r.slice(1).forEach(c => { const n = parseFloat(c); if (!isNaN(n)) max = Math.max(max, n); }));

  const tb = H('tbody');
  d.rows.forEach(r => {
    const row = H('tr');
    r.forEach((c, i) => {
      const isNum = d.align && d.align[i] === 'num';
      const td = H('td', isNum ? 'num' : '');
      const m = String(c).match(/^(strong|part|weak|ok)\|(.*)$/);
      if (m) {
        td.append(H('span', 'pill ' + PILL[m[1]], m[2]));
      } else {
        td.innerHTML = c;
        if (def.shade && isNum) {
          const n = parseFloat(c);
          if (!isNaN(n) && max > 0) {
            const a = Math.pow(n / max, 0.42) * 0.8;
            td.style.background = 'rgba(178,58,28,' + a.toFixed(3) + ')';
            if (a > 0.45) { td.style.color = '#F7F2E7'; td.style.fontWeight = '600'; }
          }
        }
      }
      row.append(td);
    });
    tb.append(row);
  });
  t.append(tb);
  wrap.append(t);
  return wrap;
}

function renderChart(def, id, onKey) {
  /* `filter` lets one card stand in for several. Each option is a whole
     exhibit — its own series, title, reading, legend and source — so picking
     one swaps the card's contents rather than just its numbers. It is how a
     view offers eleven rankings without printing eleven rankings, and nothing
     is lost in the collapsing: every option keeps the text it had when it was
     a card of its own. */
  const opts = def.filter ? def.filter.options : null;
  let key = opts ? opts[0].data : def.data;

  const plot = H('div', 'plot' + (def.height ? ' ' + def.height : '') +
                           (def.phone ? ' ph-' + def.phone : ''));
  const cv = H('canvas');
  cv.setAttribute('role', 'img');
  plot.append(cv);

  /* The strip sits above the plot, in the eye's path on the way to the chart,
     and it keeps its height whether or not it is answering, so nothing below
     it moves as the cursor travels along a series. */
  const read = H('div', 'readout');
  read.dataset.hint = '<span class="ro-hint">Hover the chart to read its figures &mdash; or tap it.</span>';
  read.innerHTML = read.dataset.hint;
  read.setAttribute('aria-live', 'polite');
  cv.__readout = read;

  const btn = H('button', 'tbl-btn', 'Show data');
  btn.setAttribute('aria-expanded', 'false');
  const tv = H('div', 'tbl-wrap');
  btn.addEventListener('click', () => {
    const on = tv.classList.toggle('on');
    btn.textContent = on ? 'Hide data' : 'Show data';
    btn.setAttribute('aria-expanded', String(on));
  });

  let chart = null;
  const build = () => {
    /* The view can change between queueing this frame and running it. A chart
       built on a canvas that has since been discarded measures zero, has no
       box to observe a change in, and would sit blank in `live` for the rest
       of the session — which is the other half of "the graphs need a refresh". */
    if (!cv.isConnected) return;
    const d = D[key];
    if (chart) {
      const n = live.indexOf(chart);
      if (n !== -1) live.splice(n, 1);
      /* destroy() stops the animations itself. Calling stop() first cancels
         them twice, and the second cancel throws from inside the animator's
         own frame, where no try/catch of ours can reach it. */
      try { chart.destroy(); } catch { /* already gone */ }
      chart = null;
    }
    if (!plot.contains(cv)) plot.replaceChildren(cv);
    if (!d) { plot.innerHTML = '<p class="src">No data for <b>' + key + '</b>.</p>'; return; }
    const o = opts ? opts.find(x => x.data === key) : def;
    tv.innerHTML = tableFromData(d, o.title || def.title);
    cv.setAttribute('aria-label', (o.title || def.title) + '. ' + (o.sub || def.sub || '')
      + ' The same data is available as a table below.');
    const form = o.form || def.form;
    const builder = CH[form];
    if (!builder) { plot.innerHTML = '<p class="src">Unknown chart form: ' + form + '</p>'; return; }
    try {
      chart = new Chart(cv, builder(d, def.opts || {}));
      live.push(chart);
      /* See refit(): a chart built against a box the stylesheet has not reached
         yet measures zero and has nothing to observe a change in, so it would
         stay blank until something forced a resize. */
      if (!chart.width || !chart.height) requestAnimationFrame(() => { try { chart.resize(); } catch { /* torn down */ } });
    } catch (err) {
      plot.innerHTML = '<p class="src"><b>' + id + '</b> could not be drawn: ' + err.message + '</p>';
      console.error(id, err);
    }
  };

  let ctl = null;
  if (opts) {
    ctl = H('div', 'ctls');
    const lab = H('label', 'ctl', (def.filter.label || 'Measure') + ' ');
    const sel = H('select');
    opts.forEach(o => { const el = H('option', '', o.name); el.value = o.data; sel.append(el); });
    sel.value = key;
    sel.onchange = () => { key = sel.value; clearReadout(read); build(); if (onKey) onKey(key); };
    lab.append(sel);
    ctl.append(lab);
  }

  requestAnimationFrame(build);
  return { plot, btn, tv, ctl, read };
}

/* ------------------------------------------------------------- one card */

function renderCard(id, viewKey) {
  const def = CARDS[id];
  if (!def) {
    const miss = H('figure', 'card wide');
    miss.append(H('p', 'src', 'Missing card: <b>' + id + '</b>'));
    return miss;
  }

  // navigation furniture renders bare, without card chrome
  if (def.kind === 'doors') { const s = H('div', 'wide'); s.append(renderDoors()); return s; }
  if (def.kind === 'chips') { const s = H('div', 'wide'); s.append(renderChips()); return s; }
  if (def.kind === 'kpis') { const s = H('div', 'wide'); s.append(renderKpis(def)); return s; }
  if (def.kind === 'profile') return renderProfile(def);

  const fig = H('figure', 'card' + (def.wide ? ' wide' : ''));
  fig.id = 'c-' + id;

  const cap = H('figcaption');
  const flagUl = H('ul', 'flags');
  const h3 = H('h3');
  const subP = H('p', 'sub');
  const legUl = H('ul', 'legend');
  cap.append(flagUl, h3, subP, legUl);
  fig.append(cap);

  /* Everything that describes the exhibit is written by one function, because
     on a filtered card every one of them changes when the dropdown moves. On
     an ordinary card it simply runs once. */
  const describe = (key, o) => {
    const isLive = Boolean(def.live) && LIVE.keys.indexOf(key) !== -1;
    const flags = (o.flags || def.flags || []).slice();
    // A live card is flagged as live only once the feed has actually answered;
    // when it has not, the card is whatever js/data.js last recorded.
    if (isLive) flags.unshift('LIVE');
    flagUl.replaceChildren(...flags.map(f => H('li', 'flag ' + f.toLowerCase(), f)));
    flagUl.hidden = !flags.length;

    const title = o.title || def.title;
    h3.textContent = title || '';
    h3.hidden = !title;
    const sub = o.sub || def.sub;
    subP.textContent = sub || '';
    subP.hidden = !sub;

    const legend = o.legend || def.legend;
    legUl.replaceChildren();
    legUl.hidden = !legend;
    if (legend) {
      legend.forEach(([label, tok]) => {
        const li = H('li');
        const i = H('i', tok === 'dash' ? 'dash' : '');
        if (tok === 'dash') i.style.color = 'var(--ink-3)';
        else i.style.background = 'var(--' + tok + ')';
        li.append(i, document.createTextNode(label));
        legUl.append(li);
      });
    }
    return isLive;
  };

  if (def.kind === 'chart') {
    const opts = def.filter ? def.filter.options : null;
    const srcP = H('p', 'src'), stampP = H('p', 'src'), footP = H('p', 'src');
    const readD = H('div', 'read');

    const setFor = (key) => {
      const o = opts ? (opts.find(x => x.data === key) || {}) : def;
      const isLive = describe(key, o);
      // A live exhibit's source line is written by the fetcher from the API's own
      // metadata, so it names the year that arrived rather than the year someone
      // typed. The card's own source line is the fallback and the attribution.
      const s = (isLive && liveSource(key)) || o.source || def.source;
      srcP.innerHTML = s ? '<b>Source.</b> ' + s : '';
      srcP.hidden = !s;
      const stamped = isLive && liveStamp();
      stampP.innerHTML = stamped
        ? '<b>Updated.</b> Read from the API on ' + liveStamp()
          + '. This exhibit refreshes itself when the source publishes; no one has to retype it.'
        : '';
      stampP.hidden = !stamped;
      const foot = D[key] && D[key].foot;
      footP.innerHTML = foot || '';
      footP.hidden = !foot;
      const read = o.read || def.read;
      readD.innerHTML = read ? '<b>Reading.</b> ' + read : '';
      readD.hidden = !read;
    };

    const { plot, btn, tv, ctl, read } = renderChart(def, id, setFor);
    if (ctl) fig.append(ctl);
    fig.append(read, plot);
    setFor(opts ? opts[0].data : def.data);
    fig.append(srcP, stampP, footP, readD, btn, tv);
  } else {
    describe(def.data, def);
    if (def.kind === 'table') {
      fig.append(renderTable(def));
      const d = D[def.data];
      if (d && d.foot) fig.append(H('p', 'src', d.foot));
      if (def.source) fig.append(H('p', 'src', '<b>Source.</b> ' + def.source));
      if (def.read) fig.append(H('div', 'read', '<b>Reading.</b> ' + def.read));
    } else if (def.kind === 'tree') {
      fig.append(renderTree(def));
      if (def.source) fig.append(H('p', 'src', '<b>Source.</b> ' + def.source));
      if (def.read) fig.append(H('div', 'read', '<b>Reading.</b> ' + def.read));
    } else if (def.kind === 'chain') {
      fig.append(renderChain(def));
      if (def.source) fig.append(H('p', 'src', '<b>Source.</b> ' + def.source));
    } else if (def.kind === 'prose') {
      fig.append(renderProse(def));
    } else if (def.kind === 'essay') {
      fig.append(renderEssay(def));
      if (def.source) fig.append(H('p', 'src', '<b>Source.</b> ' + def.source));
    }
  }

  return fig;
}

/* ------------------------------------------------------------- one view */

/* ------------------------------------------------------------- the nav */

/* Two rows. The first says where you are and gets you back to the map; the
   second is the current theme's sub-themes. A sub-theme with no view yet is
   still listed, disabled — the shape of the subject does not depend on which
   parts of it happen to be filled in. */
function renderNav(themeKey, viewKey) {
  const t = themeKey && THEMES.find(x => x.key === themeKey);
  /* Either row may be absent from an old cached shell; neither is required
     for the other, nor for the page below them. */
  const crumb = $('crumb');
  if (crumb) {
    crumb.replaceChildren();
    const home = H('a', 'crumb-home', 'All themes');
    home.href = '#home';
    crumb.append(home);
    if (t) {
      crumb.append(H('span', 'crumb-sep', '/'));
      const self = H('a', 'crumb-now', t.name);
      self.href = '#t/' + t.key;
      crumb.append(self);
    }
  }

  const tabs = $('tabs');
  if (!tabs) return;
  tabs.replaceChildren();
  if (!t) return;
  t.subs.forEach(s => {
    if (s.view && VIEWS[s.view]) {
      const a = H('a', '', s.name);
      a.href = '#' + s.view;
      if (s.view === viewKey) a.setAttribute('aria-current', 'page');
      tabs.append(a);
    } else {
      const span = H('span', 'tab-empty', s.name);
      span.title = 'No exhibits here yet';
      tabs.append(span);
    }
  });
  const cur = tabs.querySelector('[aria-current="page"]');
  if (cur) tabs.scrollLeft = Math.max(0, cur.offsetLeft - 40);
}

/* ------------------------------------------------------- the front page */

function renderHome() {
  $('eyebrow').textContent = 'India Vitals';
  $('h1').textContent = 'The Indian economy, theme by theme';
  $('lede').textContent = 'Each tile opens a theme. Inside it, the sub-themes that have exhibits are '
    + 'tabs across the top, and the ones that do not are listed beside them so the map shows what is '
    + 'missing as plainly as what is there. Every exhibit names its source, and those read straight '
    + 'from the statistical system\u2019s own API are marked live.';
  document.title = 'India Vitals';
  renderNav(null, null);

  const main = $('view');
  main.replaceChildren();
  const sec = H('section', 'part');
  const grid = H('div', 'tiles-grid');
  THEMES.forEach(t => {
    const open = t.subs.filter(s => s.view && VIEWS[s.view]);
    const a = H('a', 'tile-card' + (open.length ? '' : ' tile-empty'));
    a.href = '#t/' + t.key;
    a.append(H('b', '', t.name), H('span', 'tile-q', t.q));
    const ref = open.length ? THEME_STAT[t.key] : null;
    const stat = ref && CARDS[ref.card] && CARDS[ref.card].items ? CARDS[ref.card].items[ref.i] : null;
    if (stat) {
      const s = H('div', 'tile-stat');
      s.append(H('div', 'tile-v', stat.v), H('div', 'tile-l', stat.l));
      a.append(s);
    }
    a.append(H('em', 'tile-foot', open.length
      ? open.length + ' of ' + t.subs.length + ' sub-themes populated'
      : 'No exhibits yet \u00b7 ' + t.subs.length + ' sub-themes mapped'));
    grid.append(a);
  });
  sec.append(grid);
  main.append(sec);
  window.scrollTo(0, 0);
}

/* ------------------------------------------------------- an empty theme */

function renderTheme(key) {
  const t = THEMES.find(x => x.key === key);
  if (!t) return renderHome();
  const open = t.subs.filter(s => s.view && VIEWS[s.view]);
  /* A theme that has exhibits is its first sub-theme — no one wants a page
     whose only content is a link to the page they meant. */
  if (open.length) { location.replace('#' + open[0].view); return; }

  $('eyebrow').textContent = t.name;
  $('h1').textContent = t.q;
  $('lede').textContent = t.blurb;
  document.title = t.name + ' \u00b7 India Vitals';
  renderNav(t.key, null);

  const main = $('view');
  main.replaceChildren();
  const sec = H('section', 'part');
  sec.append(H('span', 'part-no', '01'));
  sec.append(H('h2', '', 'Sub-themes mapped, none populated'));
  sec.append(H('p', 'sub', 'These are the headings this theme would be built from. '
    + 'Each needs its own source and its own validation before anything is plotted under it, '
    + 'so they are listed rather than filled with approximations.'));
  const box = H('div', 'gaps');
  t.subs.forEach(s => {
    const g = H('div', 'gap');
    g.append(H('b', '', s.name), H('span', '', 'Not yet populated.'));
    box.append(g);
  });
  sec.append(box);
  main.append(sec);
  window.scrollTo(0, 0);
}

/* --------------------------------------------------------------- a view */

function renderView(key, frag) {
  const V = VIEWS[key];
  $('eyebrow').textContent = V.eyebrow;
  $('h1').textContent = V.h1;
  $('lede').textContent = V.lede;
  document.title = V.name + ' \u00b7 India Vitals';
  renderNav(VIEW_THEME[key] || null, key);

  const main = $('view');
  main.replaceChildren();

  V.parts.forEach(([heading, sub, ids], n) => {
    const sec = H('section', 'part');
    sec.append(H('span', 'part-no', String(n + 1).padStart(2, '0')));
    sec.append(H('h2', '', heading));
    if (sub) sec.append(H('p', 'sub', sub));
    if (ids.length === 1 && ids[0] === 'gaps') {
      sec.append(renderGaps(key));
    } else {
      const g = H('div', 'grid');
      ids.forEach(id => g.append(renderCard(id, key)));
      sec.append(g);
    }
    main.append(sec);
  });

  if (frag && frag[0] === '@') {
    const target = document.getElementById('c-' + frag.slice(1));
    // charts draw on the next frame and change the page height, so settle first
    if (target) setTimeout(() => target.scrollIntoView({ block: 'start' }), 220);
  } else {
    window.scrollTo(0, 0);
  }
}

/* ------------------------------------------------------------- the page */

function show() {
  try {
    route();
  } catch (err) {
    /* A render that throws used to leave whatever was on screen before, or
       nothing at all, with the failure recorded only in a console no reader
       opens. Say so on the page instead, and name the one action that fixes
       the commonest cause. */
    console.error('render', err);
    const main = $('view');
    if (!main) return;
    main.replaceChildren();
    const sec = H('section', 'part');
    sec.append(H('h2', '', 'This page did not draw'));
    sec.append(H('p', 'sub', 'Something went wrong rendering this view: '
      + (err && err.message ? err.message : String(err))
      + '. A reload that bypasses the cache usually fixes it \u2014 Ctrl-Shift-R, '
      + 'or Cmd-Shift-R on a Mac. If it survives that, the fault is in the '
      + 'dashboard rather than in your browser.'));
    const a = H('a', 'door', '');
    a.href = '#home';
    a.append(H('b', '', 'Back to all themes'));
    sec.append(a);
    main.append(sec);
  }
}

function route() {
  let hash = '';
  try { hash = decodeURIComponent(location.hash.slice(1)); } catch { /* damaged link */ }
  const bits = hash.split('/');
  const k0 = bits[0];

  // stop first: a chart torn down mid-animation keeps a frame queued, and the
  // animator then runs it against an instance that no longer has its callbacks
  while (live.length) { const ch = live.pop(); try { ch.destroy(); } catch { /* already gone */ } }

  if (!k0 || k0 === 'home') return renderHome();
  if (k0 === 't') return renderTheme(bits[1]);
  if (!VIEWS[k0]) return renderHome();
  return renderView(k0, bits[1]);
}

/* ------------------------------------------------------------ late fonts */

/* Chart.js measures axis text against whatever font is resolved at the moment
   it builds, and advanceWidth() caches that measurement under the font's name.
   If the webfont has not arrived yet, the cache holds the fallback's metrics
   under the real font's name and nothing ever invalidates it: the axis stays
   sized for a font that is no longer on screen. So wait for the fonts before
   building anything, and if they turn up late, drop the cache and re-fit. */
function refit() {
  live.forEach(ch => {
    Object.values(ch.scales).forEach(sc => { delete sc.$adv; delete sc.$advFont; });
    try { ch.resize(); ch.update('none'); } catch { /* torn down mid-flight */ }
  });
}

/* ------------------------------------------------------- a stale shell */

/* index.html is the one file a ?v= cannot bust: it IS what carries the
   version numbers. So a returning visitor can get a browser-cached shell
   from before a change together with freshly-versioned scripts that expect
   the new one. That happened here: the shell gained a breadcrumb row and a
   topics.js tag, the new page.js reached for both, found neither, and threw
   after it had already rewritten the heading — which looked, from outside,
   exactly like "the themes changed and nothing else works".

   Nothing in the markup is load-bearing any more. Whatever an old shell is
   missing gets built here, so it degrades to a slightly plainer page rather
   than a blank one. */

function assetVersion() {
  const s = document.querySelector('script[src*="page.js"]');
  const m = s && s.src.match(/[?&]v=([^&]+)/);
  return m ? m[1] : '';
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error('could not load ' + src));
    document.head.append(s);
  });
}

async function repairShell() {
  // topics.js — added to the shell when the themes went in
  if (typeof THEMES === 'undefined') {
    const v = assetVersion();
    await loadScript('js/topics.js' + (v ? '?v=' + v : ''));
  }
  // the breadcrumb row — added to the shell at the same time
  if (!$('crumb')) {
    const nav = H('nav', 'crumb');
    nav.setAttribute('aria-label', 'Where you are');
    const inner = H('div', 'wrap crumb-in');
    inner.id = 'crumb';
    nav.append(inner);
    const tabs = document.querySelector('nav.tabs');
    if (tabs && tabs.parentNode) tabs.parentNode.insertBefore(nav, tabs);
    else (document.querySelector('.top-in') || document.body).prepend(nav);
  }
}

/* ----------------------------------------------------------------- boot */

async function boot() {
  try { await repairShell(); } catch (err) { console.error('shell repair', err); }
  initColours();
  applyDefaults();
  // The live series must be merged into D before the first card is built,
  // otherwise a live exhibit would draw twice: once stale, once fresh.
  await loadLive();

  /* Fonts before the first chart — see refit(). Capped, because a blocked font
     CDN must delay the page rather than withhold it. */
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  let fontsIn = false;
  await Promise.race([fonts.then(() => { fontsIn = true; }), new Promise(r => setTimeout(r, 2500))]);

  $('method-body').innerHTML = METHOD;

  const freshness = LIVE.ok
    ? 'The exhibits marked <span class="flag live">live</span> are read straight from MoSPI\'s open API — '
      + LIVE.keys.length + ' of them, last refreshed on ' + (liveStamp() || 'an unrecorded date') + '. '
    : 'The live feed could not be read just now, so every exhibit below is the last published figure on record. ';

  $('foot-line').innerHTML = 'India Vitals · ' + freshness
    + 'Everything else is compiled from work dated June 2026 (structural diagnostic), '
    + 'September 2026 (risk capital) and November 2026 (labour market). '
    + 'Compiled source: <i>Urbanomics</i>. Cross-checked against MoSPI, RBI, the Economic Survey, '
    + 'the World Inequality Lab, ASER, Blume Ventures, PRICE / Tata Sons and the sources named on each exhibit.';
  window.addEventListener('hashchange', show);
  show();
  if (!fontsIn) fonts.then(refit);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
