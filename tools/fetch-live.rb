# frozen_string_literal: true
#
# Rebuilds data/live.json from MoSPI's eSankhyiki open API.
#
#   ruby tools/fetch-live.rb            # fetch and write
#   ruby tools/fetch-live.rb --dry-run  # fetch and print, write nothing
#
# Every series here comes straight from the official API, so when MoSPI
# releases a new year the dashboard picks it up on the next run with no edit to
# any file. Exhibits whose sources are reports rather than feeds stay in
# js/data.js and are not touched by this script.
#
# A series that fails to fetch keeps the value already in data/live.json and is
# recorded in the run log, so one bad response never blanks a chart.

require 'json'
require 'time'
require_relative 'mospi'

ROOT = File.expand_path('..', __dir__)
OUT  = File.join(ROOT, 'data', 'live.json')
DRY  = ARGV.include?('--dry-run')

previous = File.exist?(OUT) ? JSON.parse(File.read(OUT)) : { 'series' => {} }
series = {}
log = []

def num(v)
  return nil if v.nil? || v.to_s.strip.empty? || v.to_s.strip == '-'

  Float(v.to_s.delete(',')) rescue nil
end

# Builds one series, and keeps the last good value if the fetch fails.
def build(key, label, series, log, previous)
  t = Time.now
  value = yield
  raise 'builder returned nothing' if value.nil?

  series[key] = value
  log << { 'key' => key, 'what' => label, 'status' => 'ok', 'seconds' => (Time.now - t).round(1) }
  warn "  ok    #{key}"
rescue StandardError => e
  kept = previous.dig('series', key)
  series[key] = kept if kept
  log << { 'key' => key, 'what' => label, 'status' => kept ? 'kept-previous' : 'failed',
           'error' => "#{e.class}: #{e.message}"[0, 300] }
  warn "  FAIL  #{key} — #{e.message}"
end

# ---------------------------------------------------------------------------
# National Accounts: the investment and saving picture
# ---------------------------------------------------------------------------

# MoSPI publishes the national accounts on two base years at once. The 2011-12
# series carries the history and stops at 2023-24; the 2022-23 series starts at
# 2022-23 and runs a year further. They are not two vintages of one number —
# they are two different measurements, and for 2023-24 they put household
# saving at 18.1% and 20.3% of GDP respectively. Nothing here ever joins them.
#
# The consequence for this file is that a ratio must never take its denominator
# from a base other than its numerator's, which is the quietest way to publish
# a wrong number. So the denominator is a parameter everywhere below, not a
# global that happens to be right.
BASE_OLD = '2011-12'
BASE_NEW = '2022-23'
BASES = [BASE_OLD, BASE_NEW].freeze

GDP = Hash.new { |h, k| h[k] = {} }       # base => year => { v:, revision: }
NAS_REV = Hash.new { |h, k| h[k] = {} }   # base => year => revision

def nas_series(indicator, extra = {}, base = BASE_OLD)
  MoSPI.nas({ base_year: base, series: 'Current', frequency_code: 1,
              indicator_code: indicator }.merge(extra))
end

# MoSPI publishes several vintages of the same year (Advance, Provisional,
# Revised, Final). Only one row per year may survive, and it must be the most
# settled estimate available — otherwise a revision would read as a change in
# the economy.
REVISION_RANK = ['Final Estimates', 'Third Revised Estimates', 'Second Revised Estimates',
                 'First Revised Estimates', 'Provisional Estimates',
                 'Second Advance Estimates', 'First Advance Estimates'].freeze

def best_by_year(rows, field = 'current_price')
  out = {}
  rows.each do |r|
    y = r['year']
    v = num(r[field])
    next if y.nil? || v.nil?

    rank = REVISION_RANK.index(r['revision']) || 99
    cur = out[y]
    out[y] = { v: v, rank: rank, revision: r['revision'] } if cur.nil? || rank < cur[:rank]
  end
  out
end

def fy_label(y)
  y.to_s.sub(/\A(\d{2})(\d{2})-(\d{2})\z/, '\2-\3')
end

# Several National Accounts indicators are published once for the economy and
# again for each institutional sector, as sibling rows of one query. Summing or
# sampling those together is how a 30%-of-GDP saving rate turns into 1.4%, so the
# economy-wide row is picked explicitly: the one the API labels "Total ...",
# falling back to the rows that carry no sector at all.
def total_rows(rows)
  totals = rows.select { |r| r['institutional_sector'].to_s.start_with?('Total') }
  return totals unless totals.empty?

  bare = rows.select { |r| r['institutional_sector'].nil? }
  raise 'no economy-wide rows: every row carries an institutional sector' if bare.empty?

  bare
end

BASES.each do |base|
  GDP[base] = best_by_year(total_rows(nas_series(5, {}, base)))
  NAS_REV[base] = GDP[base].transform_values { |h| h[:revision] }
  warn "  ok    GDP denominator, #{base} base: #{GDP[base].keys.length} years"
rescue StandardError => e
  warn "  FAIL  GDP denominator, #{base} base — #{e.message}"
end

def share_of_gdp(rows_by_year, years, base)
  gdp = GDP[base]
  years.map do |y|
    g = gdp[y]
    v = rows_by_year[y]
    g && v ? (v[:v] / g[:v] * 100).round(1) : nil
  end
end

# Years common to the GDP series of this base and whatever is divided by it.
def common_years(base, *maps)
  ys = maps.map(&:keys).reduce(:&) & GDP[base].keys
  ys.sort_by { |y| y.to_s[0, 4].to_i }
end

# Every national-accounts source line names its base, because two of this
# dashboard's exhibits now put the same year at different numbers and a reader
# comparing them is entitled to know why.
# A national-accounts exhibit exists once per base. The newer base is the one
# the page leads with, so it keeps the plain key; the older one, which carries
# the history, is suffixed. Each is fetched and checked on its own — a failure
# on one base never silently publishes the other in its place.
def build_both(key, label, series, log, previous)
  BASES.each do |base|
    suffix = base == BASE_OLD ? 'Old' : ''
    build("#{key}#{suffix}", "#{label}, #{base} base", series, log, previous) do
      yield(base)
    end
  end
end

def nas_source(what, base, year)
  "MoSPI National Accounts Statistics, #{what}, on the #{base} base. " \
    "Latest year #{fy_label(year)} (#{NAS_REV[base][year]})."
end

build_both('investOwner', 'GFCF by institutional sector, % of GDP', series, log, previous) do |base|
  rows = nas_series(9, {}, base)
  by = Hash.new { |h, k| h[k] = {} }
  rows.each do |r|
    sec = r['institutional_sector']
    next if sec.nil?

    by[sec][r['year']] = r
  end
  pick = lambda do |*sectors|
    totals = Hash.new(0.0)
    sectors.each do |s|
      best_by_year(by[s].values).each { |y, h| totals[y] += h[:v] }
    end
    out = {}
    totals.each { |y, v| out[y] = { v: v } }
    out
  end
  priv = pick.call('Private Non-Financial Corporations', 'Private Financial Corporations')
  hh   = pick.call('Household Sector')
  gov  = pick.call('General Government')
  pub  = pick.call('Public Non-Financial Corporations', 'Public Financial Corporations')
  years = common_years(base, priv, hh, gov, pub)
  raise 'no overlapping years' if years.empty?

  {
    'labels' => years.map { |y| fy_label(y) },
    'series' => [
      { 'name' => 'Private corporate', 'data' => share_of_gdp(priv, years, base) },
      { 'name' => 'Households', 'data' => share_of_gdp(hh, years, base) },
      { 'name' => 'General government', 'data' => share_of_gdp(gov, years, base) },
      { 'name' => 'Public corporate', 'data' => share_of_gdp(pub, years, base) }
    ],
    'unit' => '% of GDP', 'dp' => 1,
    'asof' => years.last,
    'source' => nas_source('gross fixed capital formation by institutional sector, over GDP at current prices', base, years.last) +
                ' Private corporate is non-financial plus financial private corporations.'
  }
end

# Gross saving by institutional sector. This is the top of the saving tree: the
# six sectors the national accounts recognise, each over GDP at current prices,
# so the six read against the published total rather than against each other.
# General government saving is routinely negative — a deficit is dissaving —
# which is why these are drawn as lines and never stacked.
SAVING_SECTORS = {
  'Households' => ['Households Including NPISH'],
  'Private corporate' => ['Private Non-Financial Corporations', 'Private Financial Corporations'],
  'Public corporate' => ['Public Non-Financial Corporations', 'Public Financial Corporations'],
  'General government' => ['General Government']
}.freeze

def saving_by_sector(base)
  rows = nas_series(20, {}, base)
  by = Hash.new { |h, k| h[k] = [] }
  rows.each { |r| by[r['institutional_sector']] << r if r['institutional_sector'] }
  SAVING_SECTORS.each_value do |names|
    names.each { |n| raise "the #{base} base no longer publishes the sector #{n.inspect}" if by[n].empty? }
  end
  out = {}
  SAVING_SECTORS.each do |label, names|
    totals = Hash.new(0.0)
    seen = Hash.new(0)
    names.each do |n|
      best_by_year(by[n]).each { |y, h| totals[y] += h[:v]; seen[y] += 1 }
    end
    # A year one half of a pair has not reported yet would otherwise read as a
    # halved sector rather than as a year that is not in yet.
    out[label] = totals.select { |y, _| seen[y] == names.length }
                       .each_with_object({}) { |(y, v), h| h[y] = { v: v } }
  end
  out
end

# The four sectors are published alongside their own total. Checking the parts
# against it is what stands between a changed sector list at the source and a
# chart that is quietly wrong — so nothing is written for a year that fails.
def saving_total_check(base, years)
  tot = best_by_year(total_rows(nas_series(20, {}, base)))
  years.each_with_object({}) do |y, h|
    raise "no published total for #{y} on the #{base} base" unless tot[y]
    h[y] = (tot[y][:v] / GDP[base][y][:v] * 100).round(1)
  end
end

def saving_series(base)
  by = saving_by_sector(base)
  years = common_years(base, *by.values)
  raise "no overlapping years on the #{base} base" if years.empty?

  published = saving_total_check(base, years)
  parts = by.map { |label, m| [label, share_of_gdp(m, years, base)] }
  years.each_with_index do |y, i|
    sum = parts.sum { |_, d| d[i] || 0 }.round(1)
    raise "#{y}: sectors sum to #{sum}% against a published total of #{published[y]}%" if (sum - published[y]).abs > 0.3
  end
  [years, parts, published]
end

SAVING_WHAT = 'gross saving by institutional sector over GDP at current prices'
SAVING_NOTE = ' Corporate is non-financial plus financial corporations; households include non-profits serving households and unincorporated business.'

build_both('savingSector', 'Gross saving by institutional sector', series, log, previous) do |base|
  years, parts, published = saving_series(base)
  {
    'labels' => years.map { |y| fy_label(y) },
    'series' => parts.map { |label, data| { 'name' => label, 'data' => data } },
    'unit' => '% of GDP', 'dp' => 1,
    'asof' => years.last,
    'foot' => "The four sectors sum to the published total gross saving, which is #{published[years.last]}% of GDP in #{fy_label(years.last)}.",
    'source' => nas_source(SAVING_WHAT, base, years.last) + SAVING_NOTE
  }
end

# The composition card reads the newer base, because it is the one that carries
# the most recent year.
build('savingSectorNow', 'Gross saving by sector, latest year', series, log, previous) do
  years, parts, published = saving_series(BASE_NEW)
  y = years.last
  i = years.index(y)
  {
    'labels' => parts.map { |label, _| label },
    'series' => [{ 'name' => "Gross saving, #{fy_label(y)}", 'data' => parts.map { |_, d| d[i] } }],
    'unit' => '% of GDP', 'dp' => 1, 'ordinal' => 'teal',
    'asof' => y,
    'foot' => "The four sectors sum to the published total gross saving of #{published[y]}% of GDP. " \
              'General government saving is negative when the government runs a revenue deficit.',
    'source' => nas_source(SAVING_WHAT, BASE_NEW, y)
  }
end

build_both('investLive', 'Total and private corporate GFCF, % of GDP', series, log, previous) do |base|
  rows = nas_series(9, {}, base)
  tot = best_by_year(total_rows(rows))
  privrows = rows.select { |r| ['Private Non-Financial Corporations', 'Private Financial Corporations'].include?(r['institutional_sector']) }
  priv = Hash.new(0.0)
  best_nf = best_by_year(privrows.select { |r| r['institutional_sector'] == 'Private Non-Financial Corporations' })
  best_f  = best_by_year(privrows.select { |r| r['institutional_sector'] == 'Private Financial Corporations' })
  (best_nf.keys & best_f.keys).each { |y| priv[y] = { v: best_nf[y][:v] + best_f[y][:v] } }
  years = common_years(base, tot, priv)
  raise 'no overlapping years' if years.empty?

  {
    'labels' => years.map { |y| fy_label(y) },
    'series' => [
      { 'name' => 'Total GFCF', 'data' => share_of_gdp(tot, years, base) },
      { 'name' => 'Private corporate', 'data' => share_of_gdp(priv, years, base) }
    ],
    'ref' => 30, 'refName' => '~30% "healthy" threshold',
    'unit' => '% of GDP', 'dp' => 1,
    'asof' => years.last,
    'source' => nas_source('gross fixed capital formation over GDP at current prices', base, years.last)
  }
end

build_both('savingDemand', 'Gross saving and private consumption, % of GDP', series, log, previous) do |base|
  sav = best_by_year(total_rows(nas_series(20, {}, base)))
  pfce = best_by_year(total_rows(nas_series(10, {}, base)))
  years = common_years(base, sav, pfce)
  raise 'no overlapping years' if years.empty?

  {
    'labels' => years.map { |y| fy_label(y) },
    'series' => [
      { 'name' => 'Gross saving', 'data' => share_of_gdp(sav, years, base) },
      { 'name' => 'Private final consumption', 'data' => share_of_gdp(pfce, years, base) }
    ],
    'unit' => '% of GDP', 'dp' => 1,
    'asof' => years.last,
    'source' => nas_source('gross saving and private final consumption expenditure over GDP at current prices', base, years.last)
  }
end

build('nsdpStates', 'Per-capita net state domestic product', series, log, previous) do
  rows = MoSPI.nas(base_year: '2011-12', series: 'Current', frequency_code: 1,
                   indicator_code: 25, state_code: (1..37).to_a.join(','))
  # Keep the latest year that most states report, so the ranking compares like with like.
  counts = Hash.new(0)
  rows.each { |r| counts[r['year']] += 1 if num(r['current_price']) }
  raise 'no state rows' if counts.empty?

  year = counts.select { |_, c| c >= counts.values.max * 0.8 }.keys.max_by { |y| y.to_s[0, 4].to_i }
  take = {}
  rows.select { |r| r['year'] == year }.each do |r|
    v = num(r['current_price'])
    next unless v

    name = r['state'] || r['state_name']
    rank = REVISION_RANK.index(r['revision']) || 99
    take[name] = { v: v, rank: rank } if take[name].nil? || rank < take[name][:rank]
  end
  pairs = take.reject { |k, _| k.to_s =~ /All India|India/i }.map { |k, h| [k, h[:v]] }.sort_by { |_, v| -v }
  raise 'no states with values' if pairs.empty?

  {
    'labels' => pairs.map { |k, _| MoSPI.short(k) },
    'series' => [{ 'name' => "Per-capita NSDP, #{fy_label(year)}", 'data' => pairs.map { |_, v| v.round } }],
    'unit' => '₹', 'dp' => 0, 'ordinal' => 'rust',
    'asof' => year,
    'source' => "MoSPI National Accounts Statistics, per-capita net state domestic product at current prices, #{fy_label(year)}. States that have not reported the year are omitted."
  }
end

# ---------------------------------------------------------------------------
# PLFS: labour, nationally and by state
# ---------------------------------------------------------------------------

# Usual status (principal plus subsidiary), persons 15 and above, rural and
# urban together — the yardstick the rest of the dashboard uses.
PLFS_BASE = { frequency_code: 1, year_type_code: 1, gender_code: 3, age_code: 1,
              sector_code: 3, education_code: 0 }.freeze
PS_SS = 'PS+SS'

# One query returns the headline figure AND its breakdowns by religion, social
# group and education as sibling rows — all with the same state and year. Taking
# them all would silently overwrite the headline with whichever split came last,
# so a row counts only when every breakdown dimension reads 'all'.
def plfs_headline?(row)
  return false if row['weekly_status'] && row['weekly_status'] != PS_SS

  ['religion', 'socialGroup', 'General_Education'].each do |f|
    v = row[f]
    return false if !v.nil? && v.to_s.downcase != 'all'
  end
  true
end

def plfs_annual_years(indicator)
  f = MoSPI.get('/api/plfs/getFilterByIndicatorId', indicator_code: indicator, frequency_code: 1)
  years = (f.dig('data', 'year') || []).map { |h| h['year'] }.grep(/\A\d{4}-\d{2}\z/)
  raise 'no agriculture years listed' if years.empty?

  years.sort_by { |y| y[0, 4].to_i }
end

def plfs_latest_annual_year(indicator)
  plfs_annual_years(indicator).last
end

def plfs_by_state(indicator, year, extra = {})
  rows = MoSPI.plfs(PLFS_BASE.merge(indicator_code: indicator, year: year,
                                    state_code: MoSPI::STATE_CODES.join(',')).merge(extra))
  out = {}
  rows.each do |r|
    next unless plfs_headline?(r)

    v = num(r['value'])
    next unless v

    out[r['state']] = v
  end
  out.reject { |k, _| k.to_s =~ /All India/i }
end

build('urStates', 'Unemployment rate by state', series, log, previous) do
  year = plfs_latest_annual_year(3)
  by = plfs_by_state(3, year)
  raise 'no states' if by.empty?

  pairs = by.sort_by { |_, v| -v }
  {
    'labels' => pairs.map { |k, _| MoSPI.short(k) },
    'series' => [{ 'name' => "Unemployment rate, #{year}", 'data' => pairs.map { |_, v| v } }],
    'unit' => '%', 'dp' => 1, 'ordinal' => 'rust',
    'asof' => year,
    'source' => "MoSPI Periodic Labour Force Survey #{year}, usual status (principal plus subsidiary), persons aged 15 and above, rural and urban together."
  }
end

build('lfprStates', 'Labour force participation by state, person and female', series, log, previous) do
  year = plfs_latest_annual_year(1)
  person = plfs_by_state(1, year)
  female = plfs_by_state(1, year, gender_code: 2)
  names = (person.keys & female.keys).sort_by { |k| -person[k] }
  raise 'no states' if names.empty?

  {
    'labels' => names.map { |k| MoSPI.short(k) },
    'series' => [
      { 'name' => 'All persons', 'data' => names.map { |k| person[k] } },
      { 'name' => 'Women', 'data' => names.map { |k| female[k] } }
    ],
    'unit' => '%', 'dp' => 1,
    'asof' => year,
    'source' => "MoSPI Periodic Labour Force Survey #{year}, labour force participation rate, usual status, aged 15 and above, rural and urban together."
  }
end

# Indicators 6, 7 and 8 — the three earnings indicators — speak a different
# dialect from the rate indicators. They are published quarter by quarter inside
# an agriculture year rather than as one annual figure, and they take no age or
# education filter. The quarter codes ascend with the calendar inside the year
# (2 Jul-Sep, 3 Oct-Dec, 4 Jan-Mar, 5 Apr-Jun), so the highest code that reports
# enough states is the most recent quarter, not the first.
def plfs_quarters(indicator, year)
  f = MoSPI.get('/api/plfs/getFilterByIndicatorId', indicator_code: indicator,
                                                    frequency_code: 1, year: year)
  list = (f.dig('data', 'quarter') || []).map { |h| [h['quarter_code'], h['description']] }
  list.reject { |code, _| code.nil? }.sort_by { |code, _| -code }
end

def plfs_earnings_by_state(indicator, year, quarter)
  plfs_by_state(indicator, year, quarter_code: quarter, age_code: nil, education_code: nil)
end

# Returns the most recent quarter of the year that most states report, as
# [figures by state, quarter code, quarter name].
def plfs_latest_earnings_quarter(indicator, year, floor = 25)
  quarters = plfs_quarters(indicator, year)
  raise "no quarters listed for indicator #{indicator}" if quarters.empty?

  quarters.each do |code, name|
    by = plfs_earnings_by_state(indicator, year, code)
    return [by, code, name] if by.length >= floor
  end
  raise "no quarter of #{year} reported #{floor} states for indicator #{indicator}"
end

build('earnStates', 'Regular salaried earnings by state', series, log, previous) do
  year = plfs_latest_annual_year(6)
  by, _code, qname = plfs_latest_earnings_quarter(6, year)
  pairs = by.sort_by { |_, v| -v }
  {
    'labels' => pairs.map { |k, _| MoSPI.short(k) },
    'series' => [{ 'name' => "Average monthly earnings, #{qname}", 'data' => pairs.map { |_, v| v.round } }],
    'unit' => '₹/month', 'dp' => 0, 'ordinal' => 'teal',
    'asof' => "#{year}, #{qname}",
    'source' => "MoSPI Periodic Labour Force Survey #{year}, average wage or salary earnings in the preceding calendar month from regular wage or salaried employment, persons, rural and urban together. Earnings in an agriculture-year round are published quarter by quarter rather than as one annual figure; this is the #{qname} quarter, the most recent that most states report. These are means, not medians, and a mean sits well above the median wherever pay is skewed."
  }
end

build('casualStates', 'Casual labour daily wage by state', series, log, previous) do
  year = plfs_latest_annual_year(7)
  by, _code, qname = plfs_latest_earnings_quarter(7, year)
  pairs = by.sort_by { |_, v| -v }
  {
    'labels' => pairs.map { |k, _| MoSPI.short(k) },
    'series' => [{ 'name' => "Average daily wage, #{qname}", 'data' => pairs.map { |_, v| v.round } }],
    'unit' => '₹/day', 'dp' => 0, 'ordinal' => 'teal',
    'asof' => "#{year}, #{qname}",
    'source' => "MoSPI Periodic Labour Force Survey #{year}, average wage earnings per day from casual labour work other than public works, persons, rural and urban together, #{qname} quarter. Public works are excluded, so this is the market rate for casual labour rather than the guaranteed-employment rate. It is a daily wage and cannot be turned into a monthly figure without knowing how many days were worked, which the survey does not publish by state."
  }
end

# Regular wage earnings and self-employment earnings are published on the same
# quarters and on the same basis — rupees per worker over about a month — so the
# two go on one axis. The self-employment figure is GROSS, before the cost of
# whatever the enterprise buys to trade, which is the one asymmetry between them.
build('payKindsStates', 'Pay by kind of work, by state', series, log, previous) do
  year = plfs_latest_annual_year(6)
  wage, code, qname = plfs_latest_earnings_quarter(6, year)
  own = plfs_earnings_by_state(8, year, code)
  raise "self-employment earnings missing for #{year} #{qname}" if own.empty?

  names = (wage.keys & own.keys).sort_by { |k| -wage[k] }
  raise 'no state reports both' if names.empty?

  {
    'labels' => names.map { |k| MoSPI.short(k) },
    'series' => [
      { 'name' => 'Regular wage or salary', 'data' => names.map { |k| wage[k].round } },
      { 'name' => 'Self-employment, gross', 'data' => names.map { |k| own[k].round } }
    ],
    'unit' => '₹/month', 'dp' => 0,
    'asof' => "#{year}, #{qname}",
    'source' => "MoSPI Periodic Labour Force Survey #{year}, #{qname} quarter: average wage or salary earnings in the preceding calendar month from regular wage or salaried employment, against average gross earnings in the last thirty days from self-employment, persons, rural and urban together. Both are means per worker over about a month, which is why they share an axis. The self-employment figure is gross of the cost of inputs and stock, so the true gap in what the two kinds of work leave in hand is wider than it looks here. Sorted by the regular wage figure."
  }
end

build('wprStates', 'Worker population ratio by state', series, log, previous) do
  year = plfs_latest_annual_year(2)
  by = plfs_by_state(2, year)
  raise 'no states' if by.empty?

  pairs = by.sort_by { |_, v| -v }
  {
    'labels' => pairs.map { |k, _| MoSPI.short(k) },
    'series' => [{ 'name' => "Worker population ratio, #{year}", 'data' => pairs.map { |_, v| v } }],
    'unit' => '%', 'dp' => 1, 'ordinal' => 'teal',
    'asof' => year,
    'source' => "MoSPI Periodic Labour Force Survey #{year}, worker population ratio, usual status, aged 15 and above, rural and urban together. The ratio counts anyone who worked at all, on any terms, so a high reading means widespread work rather than good work — read it against the employment mix and the earnings ranking."
  }
end

# Indicator 4 speaks a different dialect from the rate indicators: its years are
# calendar rounds ("PLFS 2025"), it takes no age or education filter, and every
# query returns one row per industry division alongside the all-industry row.
# Only the row with no industry set is the state's own figure.
STATUS_CODES = { 3 => 'Self-employed', 4 => 'Regular wage', 5 => 'Casual labour' }.freeze

def plfs_status_year
  f = MoSPI.get('/api/plfs/getFilterByIndicatorId', indicator_code: 4, frequency_code: 1)
  years = (f.dig('data', 'year') || []).map { |h| h['year'] }.grep(/\APLFS \d{4}\z/)
  raise 'no calendar rounds listed' if years.empty?

  years.max_by { |y| y[/\d{4}/].to_i }
end

def plfs_status_by_state(code, year)
  rows = MoSPI.plfs(indicator_code: 4, year: year, frequency_code: 1, gender_code: 3,
                    sector_code: 3, weekly_status_code: 1,
                    broad_status_employment_code: code,
                    state_code: MoSPI::STATE_CODES.join(','))
  out = {}
  rows.each do |r|
    next unless r['industry'].nil?

    v = num(r['value'])
    out[r['state']] = v if v
  end
  out.reject { |k, _| k.to_s =~ /All India/i }
end

build('statusStates', 'Employment mix by state', series, log, previous) do
  year = plfs_status_year
  got = {}
  STATUS_CODES.each { |code, name| got[name] = plfs_status_by_state(code, year) }
  names = STATUS_CODES.values.map { |n| got[n].keys }.reduce(:&).sort_by { |k| -got['Regular wage'][k] }
  raise 'no states' if names.empty?

  # The three categories are the whole of employment, so they must sum to 100.
  # A state that does not is a sign the query picked up a breakdown row.
  names.each do |k|
    total = STATUS_CODES.values.sum { |n| got[n][k] }
    raise "#{k} sums to #{total.round(1)}, not 100" if (total - 100).abs > 0.5
  end

  {
    'labels' => names.map { |k| MoSPI.short(k) },
    'series' => STATUS_CODES.values.map { |n| { 'name' => n, 'data' => names.map { |k| got[n][k] } } },
    'unit' => '%', 'dp' => 1,
    'asof' => year.sub('PLFS ', ''),
    'source' => "MoSPI Periodic Labour Force Survey, #{year} calendar round, percentage distribution of workers by broad status in employment, usual status, persons, rural and urban together. Self-employment here includes unpaid helpers in a household enterprise. Ranked by the regular wage share, which is the thing in short supply."
  }
end

build('plfsTrend', 'Participation, employment and unemployment, all India', series, log, previous) do
  rows = {}
  [[1, 'Labour force participation'], [2, 'Worker population ratio'], [3, 'Unemployment rate']].each do |code, name|
    # year='all' is documented but returns nothing for these filters, so the
    # agriculture years are listed from the metadata and asked for by name.
    want = plfs_annual_years(code).join(',')
    r = MoSPI.plfs(PLFS_BASE.merge(indicator_code: code, year: want, state_code: MoSPI::ALL_INDIA))
    by = {}
    r.each do |x|
      next unless plfs_headline?(x)
      next unless x['year'].to_s =~ /\A\d{4}-\d{2}\z/

      v = num(x['value'])
      by[x['year']] = v if v
    end
    rows[name] = by
  end
  years = rows.values.map(&:keys).reduce(:&).sort_by { |y| y[0, 4].to_i }
  raise 'no overlapping years' if years.empty?

  {
    'labels' => years,
    'series' => rows.map { |name, by| { 'name' => name, 'data' => years.map { |y| by[y] } } },
    'unit' => '%', 'dp' => 1,
    'asof' => years.last,
    'source' => "MoSPI Periodic Labour Force Survey, annual (agriculture-year) series, usual status, persons aged 15 and above, rural and urban together. Calendar-year rounds from PLFS 2022 are on a changed sampling design and are deliberately left out."
  }
end

# ---------------------------------------------------------------------------
# HCES: consumption and its spread
# ---------------------------------------------------------------------------

HCES_MPCE = 'Average monthly per capita consumption expenditure (MPCE)'
HCES_GINI = 'Gini Coefficient for Per Capita Consumption Expenditure'

def hces_by_state(indicator, sector_code)
  rows = MoSPI.hces(indicator_code: indicator, state_code: (1..37).to_a.join(','),
                    sector_code: sector_code)
  years = rows.map { |r| r['year'] }.compact.uniq
  year = years.max_by { |y| y.to_s[0, 4].to_i }
  out = {}
  rows.each do |r|
    next unless r['year'] == year
    # Each figure is published twice: with and without an imputed value for
    # goods received free under social-welfare programmes. The headline MPCE
    # that MoSPI quotes is the one without imputation, and mixing the two would
    # make states differ for a reason that is not consumption.
    next if r['imputation_type'] && r['imputation_type'] != 'Without Imputation'

    v = num(r['value'] || r['current_price'] || r['mpce'])
    next unless v

    name = r['state'] || r['state_name']
    out[name] = v
  end
  raise "no rows for #{indicator} sector #{sector_code}" if out.empty?

  [out.reject { |k, _| k.to_s =~ /All India/i }, year]
end

build('mpceStates', 'Monthly per-capita consumption by state', series, log, previous) do
  rural, year = hces_by_state(HCES_MPCE, 1)
  urban, = hces_by_state(HCES_MPCE, 2)
  names = (rural.keys & urban.keys).sort_by { |k| -urban[k] }
  raise 'no states' if names.empty?

  {
    'labels' => names.map { |k| MoSPI.short(k) },
    'series' => [
      { 'name' => 'Urban', 'data' => names.map { |k| urban[k].round } },
      { 'name' => 'Rural', 'data' => names.map { |k| rural[k].round } }
    ],
    'unit' => '₹/month', 'dp' => 0,
    'asof' => year,
    'source' => "MoSPI Household Consumption Expenditure Survey #{year}, average monthly per-capita consumption expenditure, without imputation for items received free through social-welfare programmes."
  }
end

build('giniStates', 'Consumption inequality by state', series, log, previous) do
  rural, year = hces_by_state(HCES_GINI, 1)
  urban, = hces_by_state(HCES_GINI, 2)
  names = (rural.keys & urban.keys).sort_by { |k| -urban[k] }
  raise 'no states' if names.empty?

  {
    'labels' => names.map { |k| MoSPI.short(k) },
    'series' => [
      { 'name' => 'Urban', 'data' => names.map { |k| urban[k] } },
      { 'name' => 'Rural', 'data' => names.map { |k| rural[k] } }
    ],
    'unit' => '', 'dp' => 3,
    'asof' => year,
    'source' => "MoSPI Household Consumption Expenditure Survey #{year}, Gini coefficient of per-capita consumption expenditure. Consumption Ginis are far below income Ginis by construction and are not comparable with the wealth figures elsewhere on this dashboard."
  }
end

# ---------------------------------------------------------------------------

out = {
  'fetched' => Time.now.utc.iso8601,
  'source' => 'MoSPI eSankhyiki open API — https://api.mospi.gov.in',
  'series' => series,
  'log' => log
}

ok = log.count { |l| l['status'] == 'ok' }
warn "\n#{ok}/#{log.length} series fetched; #{log.count { |l| l['status'] != 'ok' }} fell back or failed."

if DRY
  puts JSON.pretty_generate(out)
else
  File.write(OUT, JSON.pretty_generate(out) + "\n")
  warn "wrote #{OUT}"
end

exit(log.any? { |l| l['status'] == 'failed' } ? 1 : 0)
