# frozen_string_literal: true
#
# A thin client for MoSPI's eSankhyiki open API (https://api.mospi.gov.in).
# No key, no token: the endpoints below answer anonymously. The only quirk
# worth knowing is that `limit` defaults to 10 and is capped at 200, so every
# call here pages until the server says there is nothing left.
#
# Ruby standard library only, so this runs unchanged on a GitHub Actions
# runner and on a Mac with no toolchain installed.

require 'net/http'
require 'uri'
require 'json'

module MoSPI
  BASE = 'https://api.mospi.gov.in'

  # The API platform runs an older TLS stack and rejects some modern clients;
  # a plain browser UA is what its own reference client sends.
  UA = 'Mozilla/5.0 (compatible; india-vitals/1.0)'

  PAGE = 200

  class Error < StandardError; end

  # One request. Retries on anything transient, because a scheduled job that
  # fails on a single 502 is worse than one that waits four seconds.
  def self.get(path, params = {}, tries = 4)
    uri = URI("#{BASE}#{path}")
    uri.query = URI.encode_www_form(params.reject { |_, v| v.nil? })
    last = nil
    tries.times do |i|
      sleep(1.5 * i) if i.positive?
      begin
        res = Net::HTTP.start(uri.host, uri.port, use_ssl: true, open_timeout: 20, read_timeout: 60) do |http|
          http.get(uri.request_uri, 'User-Agent' => UA, 'Accept' => 'application/json')
        end
        if res.code == '200'
          body = res.body.to_s
          # Any unknown path falls through to the portal's single-page app, so a
          # wrong endpoint arrives as HTML with a 200 rather than as a 404.
          raise Error, "#{path} returned HTML, not JSON — check the endpoint" if body.lstrip.start_with?('<')

          return JSON.parse(body)
        end
        last = "HTTP #{res.code}: #{res.body.to_s[0, 200]}"
      rescue JSON::ParserError => e
        last = "unparseable JSON: #{e.message}"
      rescue StandardError => e
        last = "#{e.class}: #{e.message}"
      end
    end
    raise Error, "#{path} failed after #{tries} tries — #{last}"
  end

  # Every record for a query, following the server's own paging.
  def self.rows(path, params = {})
    out = []
    page = 1
    loop do
      body = get(path, params.merge(limit: PAGE, page: page))
      got = body['data']
      raise Error, "#{path} returned no data array" unless got.is_a?(Array)

      out.concat(got)
      meta = body['meta_data'] || {}
      total_pages = meta['totalPages'].to_i
      break if total_pages <= page || got.empty? || page > 40

      page += 1
    end
    out
  end

  # ---- the datasets this dashboard draws on -------------------------------

  def self.plfs(params)
    rows('/api/plfs/getData', params)
  end

  def self.nas(params)
    rows('/api/nas/getNASData', params)
  end

  def self.hces(params)
    rows('/api/hces/getHcesRecords', params)
  end

  # ---- state naming -------------------------------------------------------
  #
  # Two of the API's spellings are long enough to crowd a chart; the rest are
  # left exactly as the source writes them. These are abbreviations only — no
  # '|' line breaks, because every state exhibit reads down a horizontal axis
  # where a name has the width of the card to sit in.
  # Matched on a pattern, not an exact string: the datasets spell the same
  # territory differently ("Dadra & Nagar Haveli & Daman & Diu" in the labour
  # survey, "Dadra & Nagar Haveli and Daman & Diu" in the expenditure survey),
  # and a chart that showed both spellings would look like two places.
  SHORT = [
    [/\AAndaman/i, 'A & N Islands'],
    [/\ADadra/i, 'DNH & Daman & Diu'],
    [/\AJammu/i, 'J & K']
  ].freeze

  def self.short(name)
    hit = SHORT.find { |rx, _| rx.match(name.to_s) }
    hit ? hit[1] : name
  end

  # Codes 1-38 cover every state and union territory, including the ones the API
  # keeps for pre-2020 boundaries. It returns only the codes that actually carry
  # data for the query, so asking for all of them is safe: for recent years that
  # comes back as 36 rows, with Dadra & Nagar Haveli and Daman & Diu already merged.
  STATE_CODES = (1..38).to_a.freeze
  ALL_INDIA = 99
end
