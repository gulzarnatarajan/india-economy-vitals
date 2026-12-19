/* ==========================================================================
   India Vitals — live data
   Some exhibits come from a feed rather than a report. tools/fetch-live.rb
   rewrites data/live.json from MoSPI's open API on a schedule; this file reads
   that file at page load and drops each series into D under its own key, so a
   live exhibit is built by exactly the same card machinery as a static one.

   If the file is missing or unreadable the page carries on with whatever
   js/data.js holds: a dashboard that loses a feed should lose freshness, not
   its contents.
   ========================================================================== */

const LIVE = { ok: false, fetched: null, keys: [], log: [], error: null };

async function loadLive() {
  try {
    // No cache: the point of this file is that it changes under the page.
    const res = await fetch('data/live.json?t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    Object.keys(j.series || {}).forEach(k => {
      D[k] = j.series[k];
      LIVE.keys.push(k);
    });
    LIVE.fetched = j.fetched || null;
    LIVE.log = j.log || [];
    LIVE.ok = LIVE.keys.length > 0;
  } catch (err) {
    LIVE.error = err.message;
    console.warn('India Vitals: live data unavailable (' + err.message + '). Showing the published figures only.');
  }
}

/* "19 December 2026" — the date the feed was last read, for the footer and for
   the freshness line on each live card. */
function liveStamp() {
  if (!LIVE.fetched) return null;
  const d = new Date(LIVE.fetched);
  if (isNaN(d)) return null;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

/* Every live series carries the source line the fetcher wrote from the API's
   own metadata, including which year the figures are for. */
function liveSource(key) {
  const d = D[key];
  return d && d.source ? d.source : null;
}
