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
  ORDER.filter(k => k !== 'overview').forEach(k => {
    const v = VIEWS[k];
    const a = H('a', 'door');
    a.href = '#' + k;
    a.append(H('b', '', v.name), H('span', '', v.h1), H('em', '', v.eyebrow));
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

function renderGaps(viewKey) {
  const box = H('div', 'gaps');
  (GAPS[viewKey] || []).forEach(([title, body]) => {
    const g = H('div', 'gap');
    g.append(H('b', '', title), H('span', '', body));
    box.append(g);
  });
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

function renderChart(def, id) {
  const d = D[def.data];
  /* `height` sizes the plot everywhere; `phone` overrides it below 560px,
     for the charts whose labels fold to three or more lines on a narrow
     axis and need the rows to be taller there than on a desktop. */
  const plot = H('div', 'plot' + (def.height ? ' ' + def.height : '') +
                           (def.phone ? ' ph-' + def.phone : ''));
  const cv = H('canvas');
  cv.setAttribute('role', 'img');
  cv.setAttribute('aria-label', def.title + '. ' + (def.sub || '') + ' The same data is available as a table below.');
  plot.append(cv);

  // table view — the accessible twin, generated from the same data
  const btn = H('button', 'tbl-btn', 'Show data');
  btn.setAttribute('aria-expanded', 'false');
  const tv = H('div', 'tbl-wrap');
  tv.innerHTML = tableFromData(d, def.title);
  btn.addEventListener('click', () => {
    const on = tv.classList.toggle('on');
    btn.textContent = on ? 'Hide data' : 'Show data';
    btn.setAttribute('aria-expanded', String(on));
  });

  queueMicrotask(() => {
    const builder = CH[def.form];
    if (!builder) { plot.innerHTML = '<p class="src">Unknown chart form: ' + def.form + '</p>'; return; }
    try { live.push(new Chart(cv, builder(d, def.opts || {}))); }
    catch (err) {
      plot.innerHTML = '<p class="src"><b>' + id + '</b> could not be drawn: ' + err.message + '</p>';
      console.error(id, err);
    }
  });

  return { plot, btn, tv };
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

  const fig = H('figure', 'card' + (def.wide ? ' wide' : ''));
  fig.id = 'c-' + id;

  const cap = H('figcaption');
  // A live card is flagged as live only once the feed has actually answered;
  // when it has not, the card is whatever js/data.js last recorded.
  const isLive = Boolean(def.live) && LIVE.keys.indexOf(def.data) !== -1;
  const flags = (def.flags || []).slice();
  if (isLive) flags.unshift('LIVE');
  if (flags.length) {
    const ul = H('ul', 'flags');
    flags.forEach(f => ul.append(H('li', 'flag ' + f.toLowerCase(), f)));
    cap.append(ul);
  }
  if (def.title) cap.append(H('h3', '', def.title));
  if (def.sub) cap.append(H('p', 'sub', def.sub));
  if (def.legend) {
    const ul = H('ul', 'legend');
    def.legend.forEach(([label, tok]) => {
      const li = H('li');
      const i = H('i', tok === 'dash' ? 'dash' : '');
      if (tok === 'dash') i.style.color = 'var(--ink-3)';
      else i.style.background = 'var(--' + tok + ')';
      li.append(i, document.createTextNode(label));
      ul.append(li);
    });
    cap.append(ul);
  }
  fig.append(cap);

  if (def.kind === 'chart') {
    const { plot, btn, tv } = renderChart(def, id);
    fig.append(plot);
    // A live exhibit's source line is written by the fetcher from the API's own
    // metadata, so it names the year that arrived rather than the year someone
    // typed. The card's own source line is the fallback and the attribution.
    const src = (isLive && liveSource(def.data)) || def.source;
    if (src) fig.append(H('p', 'src', '<b>Source.</b> ' + src));
    if (isLive && liveStamp()) {
      fig.append(H('p', 'src', '<b>Updated.</b> Read from the API on ' + liveStamp()
        + '. This exhibit refreshes itself when the source publishes; no one has to retype it.'));
    }
    if (D[def.data] && D[def.data].foot) fig.append(H('p', 'src', D[def.data].foot));
    if (def.read) fig.append(H('div', 'read', '<b>Reading.</b> ' + def.read));
    fig.append(btn, tv);
  } else if (def.kind === 'table') {
    fig.append(renderTable(def));
    const d = D[def.data];
    if (d.foot) fig.append(H('p', 'src', d.foot));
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

  return fig;
}

/* ------------------------------------------------------------- one view */

function show() {
  let hash = '';
  try { hash = decodeURIComponent(location.hash.slice(1)); } catch { /* damaged link */ }
  const [k0, frag] = hash.split('/');
  const key = VIEWS[k0] ? k0 : 'overview';
  const V = VIEWS[key];

  // stop first: a chart torn down mid-animation keeps a frame queued, and the
  // animator then runs it against an instance that no longer has its callbacks
  while (live.length) { const ch = live.pop(); try { ch.stop(); ch.destroy(); } catch { /* already gone */ } }

  $('eyebrow').textContent = V.eyebrow;
  $('h1').textContent = V.h1;
  $('lede').textContent = V.lede;
  document.title = (key === 'overview' ? '' : V.name + ' · ') + 'India Vitals';

  $('tabs').replaceChildren(...ORDER.map(k => {
    const a = H('a', '', VIEWS[k].name);
    a.href = '#' + k;
    if (k === key) a.setAttribute('aria-current', 'page');
    return a;
  }));
  const cur = $('tabs').children[ORDER.indexOf(key)];
  if (cur) $('tabs').scrollLeft = key === 'overview' ? 0 : cur.offsetLeft - 40;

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
    // charts draw on the next microtask and change the page height, so settle first
    if (target) setTimeout(() => target.scrollIntoView({ block: 'start' }), 180);
  } else {
    window.scrollTo(0, 0);
  }
}

/* ----------------------------------------------------------------- boot */

async function boot() {
  initColours();
  applyDefaults();
  // The live series must be merged into D before the first card is built,
  // otherwise a live exhibit would draw twice: once stale, once fresh.
  await loadLive();
  $('method-body').innerHTML = METHOD;

  const freshness = LIVE.ok
    ? 'The exhibits marked <span class="flag live">live</span> are read straight from MoSPI\'s open API — '
      + LIVE.keys.length + ' of them, last refreshed on ' + (liveStamp() || 'an unrecorded date') + '. '
    : 'The live feed could not be read just now, so every exhibit below is the last published figure on record. ';

  $('foot-line').innerHTML = 'India Vitals · ' + freshness
    + 'Everything else is compiled from work dated June 2026 (structural diagnostic), '
    + 'September 2026 (risk capital) and November 2026 (labour market). '
    + 'Primary hypothesis: <i>Urbanomics</i>. Cross-checked against MoSPI, RBI, the Economic Survey, '
    + 'the World Inequality Lab, ASER, Blume Ventures, PRICE / Tata Sons and the sources named on each exhibit.';
  window.addEventListener('hashchange', show);
  show();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
