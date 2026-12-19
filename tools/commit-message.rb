#!/usr/bin/env ruby
# frozen_string_literal: true
#
# Prints the commit message for a data refresh: subject on the first line, body
# after a blank line. data/live.json changes on every run, because it records
# when it was read, so the subject has to say whether a figure actually moved
# rather than let every week look like news.
#
#   ruby tools/commit-message.rb

require 'json'

PATH = File.expand_path('../data/live.json', __dir__)

fresh = JSON.parse(File.read(PATH, encoding: 'UTF-8'))

previous = begin
  committed = `git show HEAD:data/live.json 2>/dev/null`
  committed.empty? ? nil : JSON.parse(committed)['series']
rescue JSON::ParserError
  nil
end

moved = previous != fresh['series']

puts(moved ? 'Refresh live data from MoSPI' : 'Re-read MoSPI; the figures are unchanged')
puts

if moved && previous
  changed = fresh['series'].keys.select { |k| previous[k] != fresh['series'][k] }
  puts "Moved: #{changed.join(', ')}" unless changed.empty?
  puts
end

puts fresh['series'].map { |k, v| "#{k} #{v['asof']}" }.join(', ')
