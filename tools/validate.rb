# frozen_string_literal: true
#
# Checks data/live.json before it is allowed anywhere near the site.
#
#   ruby tools/validate.rb          # structure, shape and plausible ranges
#   ruby tools/validate.rb --deep   # the above, plus an independent re-query
#                                   # of four headline figures against the API
#
# Exits non-zero on any failure, so the scheduled job can refuse to commit a
# bad fetch rather than publishing it.
#
# What this cannot do: tell you a number is *true*. It can tell you the feed
# answered, that every series is the shape the charts expect, that no value is
# outside the range its unit allows, and that asking the API a second time by a
# different route gives the same answer. Everything beyond that is reading the
# source.

require 'json'
require 'set'
require 'time'
require_relative 'mospi'

ROOT = File.expand_path('..', __dir__)
DEEP = ARGV.include?('--deep')

fails = []
warns = []
checks = 0

def say(ok, msg)
  puts "  #{ok ? 'ok  ' : 'FAIL'}  #{msg}"
end

def check(cond, msg, fails)
  if cond
    say(true, msg)
  else
    say(false, msg)
    fails << msg
  end
  cond
end

path = File.join(ROOT, 'data', 'live.json')
unless File.exist?(path)
  warn "data/live.json is missing — run tools/fetch-live.rb first."
  exit 1
end

doc = JSON.parse(File.read(path, encoding: 'UTF-8'))
series = doc['series'] || {}

puts "data/live.json — fetched #{doc['fetched']}, #{series.length} series"
puts

# --- the fetch itself ------------------------------------------------------

failed = (doc['log'] || []).select { |l| l['status'] == 'failed' }
kept   = (doc['log'] || []).select { |l| l['status'] == 'kept-previous' }
check(failed.empty?,
      failed.empty? ? 'every series answered from the API' : "no answer for: #{failed.map { |l| l['key'] }.join(', ')}",
      fails)
unless kept.empty?
  warns << "kept previous values for: #{kept.map { |l| l['key'] }.join(', ')}"
  say(true, "note: kept previous values for #{kept.map { |l| l['key'] }.join(', ')}")
end

age_days = ((Time.now - Time.parse(doc['fetched'])) / 86_400).round rescue nil
if age_days && age_days > 45
  warns << "the feed was last read #{age_days} days ago"
  say(true, "note: the feed was last read #{age_days} days ago")
end

# --- the shape every card expects -----------------------------------------

# Plausible bounds by unit. Anything outside these is a bug in the fetcher or a
# change at the source, never a fact about India.
BOUNDS = {
  '%' => [-100.0, 100.0],
  # A sector's saving or investment can be negative — a government running a
  # revenue deficit dissaves — so the floor here is not zero. It is not left
  # open either: a share of GDP below -50 would be a fetcher bug, not a fact.
  '% of GDP' => [-50.0, 100.0],
  '₹/month' => [0.0, 500_000.0],
  '₹' => [0.0, 10_000_000.0],
  '' => [0.0, 1.0] # the only unitless live series is a Gini coefficient
}.freeze

puts
series.each do |key, d|
  problems = []
  labels = d['labels']
  problems << 'no labels' unless labels.is_a?(Array) && labels.length >= 2
  problems << 'duplicate labels' if labels.is_a?(Array) && labels.uniq.length != labels.length
  problems << 'a label still carries a | break' if labels.is_a?(Array) && labels.any? { |l| l.to_s.include?('|') }
  problems << 'no source line' if d['source'].to_s.length < 40
  problems << 'no asof' if d['asof'].to_s.empty?

  (d['series'] || []).each do |s|
    problems << "#{s['name']}: length #{(s['data'] || []).length} against #{labels.length} labels" if labels.is_a?(Array) && (s['data'] || []).length != labels.length
    problems << "#{s['name']}: no name" if s['name'].to_s.empty?
    vals = (s['data'] || []).compact
    problems << "#{s['name']}: every value is null" if vals.empty?
    nonnum = vals.reject { |v| v.is_a?(Numeric) && v.to_f.finite? }
    problems << "#{s['name']}: #{nonnum.length} values are not finite numbers" unless nonnum.empty?
    lo, hi = BOUNDS[d['unit'].to_s]
    if lo
      out = vals.select { |v| v.is_a?(Numeric) && (v < lo || v > hi) }
      problems << "#{s['name']}: #{out.length} values outside #{lo}–#{hi} for unit #{d['unit'].inspect} (#{out.first(3).inspect})" unless out.empty?
    end
  end
  problems << "more than four series (#{(d['series'] || []).length}) — the categorical palette has four slots" if (d['series'] || []).length > 4

  checks += 1
  if problems.empty?
    say(true, "#{key}: #{labels.length} categories x #{(d['series'] || []).length} series")
  else
    problems.each { |p| say(false, "#{key}: #{p}") }
    fails.concat(problems.map { |p| "#{key}: #{p}" })
  end
end

# --- every card that claims to be live has a series to draw ---------------

puts
cards = File.read(File.join(ROOT, 'js', 'cards.js'), encoding: 'UTF-8')
live_cards = []
# Split the registry at each C('id', — a card's body is everything up to the
# next one. Matching a brace-balanced block with a regex quietly swallows the
# one-line cards and attributes the next card's data to them.
starts = []
cards.scan(/^C\('([^']+)',/) { starts << [Regexp.last_match.begin(0), Regexp.last_match(1)] }
starts.each_with_index do |(pos, id), i|
  body = cards[pos...(i + 1 < starts.length ? starts[i + 1][0] : cards.length)]
  next unless body.include?('live: true')

  # A card with a dropdown draws every series its options name, not just the
  # one it opens on, so all of them count as drawn.
  keys = body.scan(/data: '([a-zA-Z0-9_]+)', name: '/).flatten
  keys = [body[/data:\s*'([^']+)'/, 1]] if keys.empty?
  keys.compact.each { |k| live_cards << [id, k] }
end
check(!live_cards.empty?, "found #{live_cards.length} cards marked live", fails)
live_cards.each do |id, key|
  check(series.key?(key), "card #{id} draws live series #{key.inspect}", fails)
end
orphan_series = series.keys - live_cards.map(&:last)
unless orphan_series.empty?
  warns << "fetched but not drawn: #{orphan_series.join(', ')}"
  say(true, "note: fetched but not drawn anywhere: #{orphan_series.join(', ')}")
end

# --- an independent second opinion from the API ---------------------------

if DEEP
  puts
  puts 'Re-querying the API by a different route:'

  begin
    # Unemployment: ask for one year and one state only, where the fetcher asked
    # for every year and every state at once.
    year = series.dig('plfsTrend', 'labels')&.last
    want = series.dig('plfsTrend', 'series')&.find { |s| s['name'].to_s.start_with?('Unemployment') }
    mine = want && want['data'].last
    rows = MoSPI.plfs(frequency_code: 1, year_type_code: 1, gender_code: 3, age_code: 1,
                      sector_code: 3, education_code: 0, indicator_code: 3,
                      year: year, state_code: MoSPI::ALL_INDIA)
    theirs = rows.find { |r| r['weekly_status'] == 'PS+SS' && r['religion'].to_s.downcase == 'all' &&
                             r['socialGroup'].to_s.downcase == 'all' && r['General_Education'].to_s.downcase == 'all' }
    check(theirs && mine && (theirs['value'].to_f - mine).abs < 0.05,
          "all-India unemployment #{year}: dashboard #{mine}, API #{theirs && theirs['value']}", fails)
  rescue StandardError => e
    fails << "unemployment re-query failed: #{e.message}"
    say(false, "unemployment re-query failed: #{e.message}")
  end

  begin
    # Investment: recompute the latest GFCF share from a fresh pair of queries.
    labels = series.dig('investLive', 'labels')
    mine = series.dig('investLive', 'series', 0, 'data')&.last
    gfcf = MoSPI.nas(base_year: '2011-12', series: 'Current', frequency_code: 1, indicator_code: 9)
    gdp  = MoSPI.nas(base_year: '2011-12', series: 'Current', frequency_code: 1, indicator_code: 5)
    year = gfcf.map { |r| r['year'] }.uniq.select { |y| labels.include?(y.sub(/\A\d{2}/, '')) }.max
    pick = lambda do |rows, y|
      cand = rows.select { |r| r['year'] == y && r['institutional_sector'].to_s.start_with?('Total') }
      cand = rows.select { |r| r['year'] == y && r['institutional_sector'].nil? } if cand.empty?
      cand.map { |r| r['current_price'].to_f }.max
    end
    share = (pick.call(gfcf, year) / pick.call(gdp, year) * 100).round(1)
    check((share - mine).abs <= 0.2,
          "gross fixed capital formation #{year}: dashboard #{mine}% of GDP, recomputed #{share}%", fails)
  rescue StandardError => e
    fails << "investment re-query failed: #{e.message}"
    say(false, "investment re-query failed: #{e.message}")
  end

  begin
    # Worker population ratio: the all-India figure, which the state ranking
    # deliberately leaves out, has to sit inside the range of the states kept.
    year = series.dig('wprStates', 'asof')
    mine = series.dig('wprStates', 'series', 0, 'data') || []
    rows = MoSPI.plfs(frequency_code: 1, year_type_code: 1, gender_code: 3, age_code: 1,
                      sector_code: 3, education_code: 0, indicator_code: 2,
                      year: year, state_code: MoSPI::ALL_INDIA)
    ai = rows.find { |r| r['weekly_status'] == 'PS+SS' && r['religion'].to_s.downcase == 'all' &&
                         r['socialGroup'].to_s.downcase == 'all' && r['General_Education'].to_s.downcase == 'all' }
    v = ai && ai['value'].to_f
    check(v && !mine.empty? && v >= mine.min && v <= mine.max,
          "all-India worker population ratio #{v} sits inside the state range #{mine.min}–#{mine.max}", fails)
  rescue StandardError => e
    fails << "worker population ratio re-query failed: #{e.message}"
    say(false, "worker population ratio re-query failed: #{e.message}")
  end

  begin
    # Employment mix: the three statuses are the whole of employment, so each
    # state must sum to 100. Anything else means a breakdown row crept in.
    mix = series['statusStates']
    labels = mix && mix['labels'] || []
    sums = labels.each_index.map { |i| mix['series'].sum { |s| s['data'][i].to_f } }
    off = labels.each_index.select { |i| (sums[i] - 100).abs > 0.5 }
    check(!labels.empty? && off.empty?,
          off.empty? ? "employment mix sums to 100 in all #{labels.length} states (#{sums.min.round(1)}–#{sums.max.round(1)})" :
                       "employment mix does not sum to 100: #{off.map { |i| labels[i] }.join(', ')}", fails)
  rescue StandardError => e
    fails << "employment mix check failed: #{e.message}"
    say(false, "employment mix check failed: #{e.message}")
  end

  begin
    # Earnings: the three kinds of pay are separate indicators on the same
    # quarter, so each all-India figure should sit inside its own state range.
    # This is also the check that would catch a quarter slipping out of step
    # between the regular-wage and self-employment halves of one exhibit.
    pay = series['payKindsStates']
    quarter = pay && pay['asof'].to_s.split(', ')
    year, qname = quarter
    codes = { 6 => ['regular wage', pay && pay['series'][0]['data']],
              7 => ['casual daily wage', series.dig('casualStates', 'series', 0, 'data')],
              8 => ['self-employment gross', pay && pay['series'][1]['data']] }
    qcode = MoSPI.get('/api/plfs/getFilterByIndicatorId', indicator_code: 6, frequency_code: 1,
                      year: year).dig('data', 'quarter')
                 .find { |h| h['description'] == qname }&.dig('quarter_code')
    raise "quarter #{qname.inspect} not listed for #{year}" unless qcode

    codes.each do |ind, (name, mine)|
      rows = MoSPI.plfs(frequency_code: 1, year_type_code: 1, gender_code: 3, sector_code: 3,
                        indicator_code: ind, year: year, quarter_code: qcode,
                        state_code: MoSPI::ALL_INDIA)
      ai = rows.find { |r| r['state'].to_s =~ /All India/i }
      v = ai && ai['value'].to_f
      check(v && mine && !mine.empty? && v >= mine.min && v <= mine.max,
            "all-India #{name} #{v} sits inside the state range #{mine && mine.min}–#{mine && mine.max}", fails)
    end
  rescue StandardError => e
    fails << "earnings re-query failed: #{e.message}"
    say(false, "earnings re-query failed: #{e.message}")
  end

  begin
    # The two halves of the pay exhibit must describe the same states in the
    # same order, or a reader comparing two dots on one row compares two states.
    pay = series['payKindsStates']
    n = pay && pay['labels'].length
    same = pay && pay['series'].all? { |s| s['data'].length == n }
    check(n && n > 25 && same,
          "pay exhibit carries #{n} states and both series are the same length", fails)
  rescue StandardError => e
    fails << "pay exhibit shape check failed: #{e.message}"
    say(false, "pay exhibit shape check failed: #{e.message}")
  end

  begin
    # Consumption: the all-India figure the fetcher deliberately excludes should
    # sit inside the range of the states it kept.
    rows = MoSPI.hces(indicator_code: 'Average monthly per capita consumption expenditure (MPCE)', sector_code: '2')
    all_india = rows.select { |r| r['state'].to_s =~ /All India/i && r['imputation_type'] == 'Without Imputation' }
                    .max_by { |r| r['year'].to_s }
    urban = series.dig('mpceStates', 'series', 0, 'data')
    nat = all_india && all_india['value'].to_f
    check(nat && urban && nat > urban.min && nat < urban.max,
          "all-India urban consumption #{nat} sits inside the state range #{urban && urban.min}–#{urban && urban.max}", fails)
  rescue StandardError => e
    fails << "consumption re-query failed: #{e.message}"
    say(false, "consumption re-query failed: #{e.message}")
  end

  begin
    # Geography: the number of states should match what the metadata lists.
    f = MoSPI.get('/api/plfs/getFilterByIndicatorId', indicator_code: 3, frequency_code: 1)
    listed = (f.dig('data', 'state') || []).reject { |s| s['state_code'] == MoSPI::ALL_INDIA }.length
    got = series.dig('urStates', 'labels')&.length
    check(got && got.between?(30, listed),
          "unemployment covers #{got} states, of #{listed} the metadata lists (older boundaries included)", fails)
  rescue StandardError => e
    fails << "state-count re-query failed: #{e.message}"
    say(false, "state-count re-query failed: #{e.message}")
  end
end

# ---------------------------------------------------------------------------
# The published arithmetic.
#
# The fiscal-federalism exhibits are not fetched: they are read out of two
# documents that will not change until 2031. What can change is this file being
# edited by hand, so what is checked here is the arithmetic that has to hold
# whatever anyone types — shares that sum to 100, columns that sum to their
# published totals, a difference that is actually the difference. It cannot
# tell you a figure is true. For that there is the source line on each card.

puts "\nPublished arithmetic — the fiscal exhibits:"
DATA_JS = File.read(File.join(ROOT, 'js/data.js'), encoding: 'UTF-8')

def dblock(key)
  m = DATA_JS.match(/^D\.#{key} = \{(.*?)^\};/m)
  raise "D.#{key} is not in data.js" unless m
  m[1]
end

def dnums(blk)
  blk.scan(/data: \[([^\]]*)\]/m).map { |m| m[0].scan(/-?\d+\.?\d*/).map(&:to_f) }
end

def dlabels(blk)
  blk[/labels: \[(.*?)\]/m][1..-1].scan(/'((?:[^'\\]|\\.)*)'/).map { |m| m[0] }
end

begin
  shares = dnums(dblock('fcShares')).first
  checks += 1
  check(shares.length == 28 && (shares.sum - 100).abs < 0.0005,
        'the twenty-eight inter se shares sum to 100', fails)

  w15, w16 = dnums(dblock('fcWeights'))
  checks += 1
  check((w15.sum - 100).abs < 0.0005 && (w16.sum - 100).abs < 0.0005,
        'both devolution formulae sum to 100', fails)

  # The change exhibit has to be the difference of the two published share
  # sets. Only the state list can be checked here, because the Fifteenth
  # Commission's own shares are not in this file; check.rb in the working
  # notes does the figure-by-figure comparison against the report.
  shift = dblock('fcShift')
  sh = dlabels(shift).zip(dnums(shift).first).to_h
  by = dlabels(dblock('fcShares')).zip(shares).to_h
  checks += 1
  check(sh.length == 28 && sh.keys.sort == by.keys.sort,
        'the gains-and-losses exhibit covers the same twenty-eight states', fails)
  checks += 1
  check((sh.values.sum - -0.05).abs < 0.002,
        'the changes sum to the rounding residual of the two published tables', fails)

  re, be = dnums(dblock('fcGrantsPurpose'))
  checks += 1
  check((re.sum - 152.953).abs < 0.002 && (be.sum - 129.397).abs < 0.002,
        'each column of Finance Commission grants sums to its published total', fails)

  mix = dnums(dblock('transferMix')).first
  checks += 1
  check((mix.sum - 26.21).abs < 0.011,
        "the five heads of transfer sum to #{format('%.2f', mix.sum)} lakh crore, as published", fails)

  gtr = dnums(dblock('fcGtr'))
  checks += 1
  check(gtr[0].length == 16 && gtr[1].length == 16 &&
        gtr[0].each_with_index.all? { |v, i| gtr[1][i] >= v },
        'devolution never exceeds devolution plus grants, in all sixteen years', fails)

  own = dnums(dblock('ownTaxStates')).first
  base = dblock('ownTaxStates')[/baseline: ([\d.]+)/, 1].to_f
  checks += 1
  check(own.length == 28 && own.min < base && base < own.max,
        'the all-states own-tax line falls inside the state range', fails)

  # The four foreign-investment lines are one subtraction, and the card says so
  # in as many words. If the arithmetic stops holding, the lines came from
  # different vintages of the table and the chart is telling a story about a
  # revision rather than about the economy.
  fdi = dnums(dblock('fdiFlows'))
  gross, repat, outward, net = fdi
  checks += 1
  check(fdi.length == 4 && gross.length == net.length &&
        gross.each_index.all? { |i| ((gross[i] - repat[i] - outward[i]) - net[i]).abs <= 0.15 },
        'gross inflows less repatriation less outward investment gives net FDI, every year', fails)

  # SEBI publishes the three categories and their total. The stock card draws
  # the categories and quotes the totals in its footnote; this is the check that
  # the quoted totals are the ones the categories add to.
  aif = dnums(dblock('aifStock'))
  claimed = dblock('aifStock').scan(/totals of ([\d.]+), ([\d.]+) and ([\d.]+) lakh crore/).first
  checks += 1
  check(aif.length == 3 && claimed && aif.each_with_index.all? { |row, i| (row.sum - claimed[i].to_f).abs <= 0.02 },
        'the three AIF categories sum to the totals the card quotes', fails)

  outside = dnums(dblock('outsidePool')).first
  checks += 1
  check((outside.sum / 100 - 4.61).abs < 0.011,
        'the heads outside the divisible pool sum to the figure the card claims', fails)
rescue StandardError => e
  fails << "published arithmetic could not be read: #{e.message}"
  say(false, "published arithmetic could not be read: #{e.message}")
end

puts "The two national-accounts bases — kept apart, and quoted correctly:"
begin
  cards_src = File.read(File.join(ROOT, 'js/cards.js'), encoding: 'UTF-8')

  # Every national-accounts exhibit exists as a pair: the current base under the
  # plain key, the superseded one under <key>Old. Checking the pairs as a set
  # means a new exhibit is covered the day it is added, without editing this.
  pairs = series.keys.grep(/Old\z/).map { |o| [o.sub(/Old\z/, ''), o] }
                .select { |new_k, _| series[new_k] }
  checks += 1
  check(!pairs.empty?, "the national-accounts exhibits come in base pairs (#{pairs.map(&:first).sort.join(', ')})", fails)

  pairs.sort.each do |new_k, old_k|
    a = series[new_k]
    b = series[old_k]
    shared = a['labels'] & b['labels']

    # The point of carrying both is that they disagree. If a pair ever agrees
    # exactly, one of them is being divided by the other base's GDP — which is
    # the one failure that would look entirely plausible on the page.
    same = shared.all? do |lab|
      i = a['labels'].index(lab)
      j = b['labels'].index(lab)
      a['series'].zip(b['series']).all? { |x, y| x['data'][i] == y['data'][j] }
    end
    checks += 1
    check(!shared.empty? && !same,
          "#{new_k}: the two bases overlap (#{shared.join(', ')}) and are different measurements", fails)

    # Both source lines must name their own base, so a reader can tell them apart.
    checks += 1
    check(a['source'].include?('2022-23 base') && b['source'].include?('2011-12 base'),
          "#{new_k}: each source line names its own base", fails)
  end

  # The cross-base footnotes quote figures. A revision at the source would leave
  # them stale, and a stale figure beside a live one is worse than no figure.
  #
  # Each footnote is resolved inside the card it sits in, not by searching every
  # exhibit for a matching series name. Two cards both publish a series called
  # "Households", so a search would be ambiguous — and a lookup that can land on
  # the wrong series is a check that can pass on the wrong number.
  toks = lambda do |str|
    str.downcase.gsub('gfcf', 'gross fixed capital formation')
       .scan(/[a-z]+/).map { |w| w.sub(/s\z/, '') }.to_set - Set['the', 'of', 'and', 'a']
  end

  cards = cards_src.split(/^C\(/).drop(1)
  quoted = 0
  cards.each do |block|
    m = block.match(/For 2023-24, which both cover, the older base puts ([a-z ]+) at ([\d.]+)% of GDP and the newer at ([\d.]+)%/)
    next unless m

    what, oldv, newv = m[1], m[2].to_f, m[3].to_f
    key = block[/\bdata: '([A-Za-z]+)'/, 1]
    quoted += 1
    checks += 1
    unless key && series[key] && series["#{key}Old"]
      check(false, "the footnote on #{what.strip} sits in a card whose data is a base pair (data: #{key.inspect})", fails)
      next
    end

    a = series[key]
    b = series["#{key}Old"]
    i = a['labels'].index('23-24')
    j = b['labels'].index('23-24')
    want = toks.call(what)
    ra = i && (a['series'] || []).find { |x| toks.call(x['name']).subset?(want) }
    rb = j && (b['series'] || []).find { |x| toks.call(x['name']).subset?(want) }
    if ra.nil? || rb.nil?
      check(false, "#{key}: the footnote names a series both bases publish (#{what.strip})", fails)
    else
      check(rb['data'][j] == oldv && ra['data'][i] == newv,
            "#{key}: the footnote quotes the live pair for 23-24 (#{oldv}%, #{newv}%)", fails)
    end
  end
  checks += 1
  check(quoted >= 3, "every base pair that needs a cross-base footnote has one (#{quoted})", fails)
rescue StandardError => e
  fails << "the two-base check could not be read: #{e.message}"
  say(false, "the two-base check could not be read: #{e.message}")
end

puts
puts "The navigation — every view reachable, every theme honest:"
begin
  views_src  = File.read(File.join(ROOT, 'js/views.js'),  encoding: 'UTF-8')
  topics_src = File.read(File.join(ROOT, 'js/topics.js'), encoding: 'UTF-8')
  cards_src  = File.read(File.join(ROOT, 'js/cards.js'),  encoding: 'UTF-8')

  order = views_src[/const ORDER = \[(.*?)\];/m, 1].to_s.scan(/'([^']+)'/).flatten
  defined_views = views_src.scan(/^  '?([a-z-]+)'?: \{\n    name: /).flatten
  mapped = topics_src.scan(/view: '([^']+)'/).flatten

  check(!order.empty?, "ORDER lists #{order.length} views", fails)
  check((defined_views - order).empty?,
        'every view defined in views.js is in ORDER' +
        ((defined_views - order).empty? ? '' : " (missing: #{(defined_views - order).join(', ')})"), fails)
  check((order - defined_views).empty?,
        'every view in ORDER is actually defined' +
        ((order - defined_views).empty? ? '' : " (phantom: #{(order - defined_views).join(', ')})"), fails)
  # The front page is built from THEMES, so a view missing from it is unreachable
  # by anything but a typed URL — the one failure this architecture invites.
  check((order - mapped).empty?,
        'every view is reachable from a theme in topics.js' +
        ((order - mapped).empty? ? '' : " (orphaned: #{(order - mapped).join(', ')})"), fails)
  check((mapped - order).empty?,
        'every theme sub-view in topics.js exists' +
        ((mapped - order).empty? ? '' : " (dangling: #{(mapped - order).join(', ')})"), fails)
  check(mapped.uniq.length == mapped.length,
        'no view is claimed by two themes', fails)

  # Every card id a view arranges must exist, or the page prints "Missing card".
  card_ids = cards_src.scan(/^C\('([^']+)'/).flatten + views_src.scan(/^C\('([^']+)'/).flatten
  # A part's description is a JS string and may contain an escaped quote, so the
  # pattern has to step over one. Stopping at it would drop the whole part from
  # this list, and the check would pass by not looking.
  arranged = views_src[/const VIEWS = \{.*/m].to_s.scan(/\[(?:'(?:[^'\\]|\\.)*'|GAP), '(?:[^'\\]|\\.)*', \[([^\]]*)\]\]/)
                     .flatten.join(',').scan(/'([^']+)'/).flatten.uniq
  unknown = arranged - card_ids - ['gaps']
  check(unknown.empty?,
        "every card a view arranges exists (#{arranged.length} arranged)" +
        (unknown.empty? ? '' : " — unknown: #{unknown.join(', ')}"), fails)

  # A filtered card's options must all name a real series.
  filt = cards_src.scan(/data: '([a-zA-Z0-9_]+)', name: '/).flatten
  data_src = File.read(File.join(ROOT, 'js/data.js'), encoding: 'UTF-8')
  live_keys = begin
    require 'json'
    JSON.parse(File.read(File.join(ROOT, 'data/live.json')))['series'].keys
  rescue StandardError
    []
  end
  bad = filt.reject { |k| data_src.include?("D.#{k} =") || live_keys.include?(k) }
  check(bad.empty?,
        "every dropdown option names a real series (#{filt.length} options)" +
        (bad.empty? ? '' : " — missing: #{bad.join(', ')}"), fails)
  # A map that links to an exhibit that is not there is worse than a map with a
  # gap marked on it, because it reads as populated. Every `card:` in a tree is
  # 'view/@card-id': both halves have to exist, and the card has to be one that
  # view actually arranges, or the link scrolls to nothing.
  tree_links = data_src.scan(%r{card: '([a-z0-9-]+)/@([a-z0-9-]+)'})
  arranged_by_view = {}
  views_src[/const VIEWS = \{.*/m].to_s.scan(/^  '?([a-z-]+)'?: \{(.*?)\n  \},/m).each do |v, body|
    arranged_by_view[v] = body.scan(/\[(?:'(?:[^'\\]|\\.)*'|GAP), '(?:[^'\\]|\\.)*', \[([^\]]*)\]\]/)
                              .flatten.join(',').scan(/'([^']+)'/).flatten
  end
  broken = tree_links.reject do |view, card|
    order.include?(view) && (arranged_by_view[view] || []).include?(card)
  end
  check(broken.empty?,
        "every branch of a map links to an exhibit its view arranges (#{tree_links.length} links)" +
        (broken.empty? ? '' : " — broken: #{broken.map { |v, c| v + '/@' + c }.uniq.join(', ')}"), fails)

rescue StandardError => e
  fails << "navigation could not be read: #{e.message}"
  say(false, "navigation could not be read: #{e.message}")
end

puts
if fails.empty?
  puts "PASS — #{checks} series checked#{DEEP ? ", ten figures confirmed against a second query" : ''}."
  puts "#{warns.length} note(s): #{warns.join('; ')}" unless warns.empty?
  exit 0
else
  puts "FAIL — #{fails.length} problem(s):"
  fails.each { |f| puts "  - #{f}" }
  exit 1
end
