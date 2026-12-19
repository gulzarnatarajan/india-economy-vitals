# Faithful Ruby port of dataviz scripts/validate_palette.js (categorical checks)
BAND = { 'light' => [0.43, 0.78], 'dark' => [0.48, 0.70] }
CHROMA_FLOOR = 0.10
CVD_TARGET = 8.0; CVD_FLOOR = 6.0
NORMAL_FLOOR = 15.0
CONTRAST_MIN = 3.0
MACHADO = {
  'protan' => [[0.152286,1.052583,-0.204868],[0.114503,0.786281,0.099216],[-0.003882,-0.048116,1.051998]],
  'deutan' => [[0.367322,0.860646,-0.227968],[0.280085,0.672501,0.047413],[-0.011820,0.042940,0.968881]],
  'tritan' => [[1.255528,-0.076749,-0.178779],[-0.078411,0.930809,0.147602],[0.004733,0.691367,0.303900]],
}
def hex2srgb(h) h=h.strip.sub(/^#/,''); [0,2,4].map{|i| h[i,2].to_i(16)/255.0 } end
def s2lin(c) c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4 end
def lin(h) hex2srgb(h).map{|c| s2lin(c) } end
def rel_lum(h) r,g,b = lin(h); 0.2126*r + 0.7152*g + 0.0722*b end
def contrast(a,b) hi,lo = [rel_lum(a), rel_lum(b)].sort.reverse; (hi+0.05)/(lo+0.05) end
def cbrt(x) x < 0 ? -((-x)**(1.0/3)) : x**(1.0/3) end
def oklab_from_lin(rgb)
  r,g,b = rgb
  l = cbrt(0.4122214708*r + 0.5363325363*g + 0.0514459929*b)
  m = cbrt(0.2119034982*r + 0.6806995451*g + 0.1073969566*b)
  s = cbrt(0.0883024619*r + 0.2817188376*g + 0.6299787005*b)
  [0.2104542553*l + 0.7936177850*m - 0.0040720468*s,
   1.9779984951*l - 2.4285922050*m + 0.4505937099*s,
   0.0259040371*l + 0.7827717662*m - 0.8086757660*s]
end
def oklch(h) l,a,b = oklab_from_lin(lin(h)); [l, Math.hypot(a,b)] end
def simulate(h,kind)
  r,g,b = lin(h); m = MACHADO[kind]
  (0..2).map{|i| [[m[i][0]*r + m[i][1]*g + m[i][2]*b, 0].max, 1].min }
end
def delta_e(h1,h2,kind=nil)
  a = oklab_from_lin(kind ? simulate(h1,kind) : lin(h1))
  b = oklab_from_lin(kind ? simulate(h2,kind) : lin(h2))
  100 * Math.sqrt((a[0]-b[0])**2 + (a[1]-b[1])**2 + (a[2]-b[2])**2)
end

pal = ARGV[0].split(','); mode = ARGV[1] || 'light'; surface = ARGV[2] || '#ffffff'
pairs = ARGV[3] || 'adjacent'
lo,hi = BAND[mode]
puts "PALETTE #{pal.join(' ')}  mode=#{mode} surface=#{surface} pairs=#{pairs}"
off = pal.select{|c| l=oklch(c)[0]; l<lo || l>hi }.map{|c| [c, oklch(c)[0].round(3)] }
puts "  Lightness band      #{off.empty? ? 'PASS' : 'FAIL'}  #{off.empty? ? "all #{pal.size} inside L #{lo}-#{hi}" : "outside: #{off.inspect}"}"
lowc = pal.select{|c| oklch(c)[1] < CHROMA_FLOOR }.map{|c| [c, oklch(c)[1].round(3)] }
puts "  Chroma floor        #{lowc.empty? ? 'PASS' : 'FAIL'}  #{lowc.empty? ? "all >= #{CHROMA_FLOOR}" : "below: #{lowc.inspect}"}"
n = pal.size
pl = pairs=='all' ? (0...n).flat_map{|i| ((i+1)...n).map{|j| [i,j] } } : (0...(n-1)).map{|i| [i,i+1] }
worst = nil
['protan','deutan'].each{|k| pl.each{|i,j| d = delta_e(pal[i],pal[j],k); worst = [d,k,pal[i],pal[j]] if worst.nil? || d < worst[0] } }
tri = pl.map{|i,j| delta_e(pal[i],pal[j],'tritan') }.min
st = worst[0] >= CVD_TARGET ? 'PASS' : (worst[0] >= CVD_FLOOR ? 'FLOOR' : 'FAIL')
puts "  CVD separation      #{st}  worst #{worst[3]}<->#{worst[2]} dE #{worst[0].round(1)} (#{worst[1]}) · tritan #{tri.round(1)}"
nw = nil; pl.each{|i,j| d = delta_e(pal[i],pal[j]); nw = [d,pal[i],pal[j]] if nw.nil? || d < nw[0] }
puts "  Normal-vision floor #{nw[0] >= NORMAL_FLOOR ? 'PASS' : 'FAIL'}  worst #{nw[2]}<->#{nw[1]} dE #{nw[0].round(1)}"
low = pal.select{|c| contrast(c,surface) < CONTRAST_MIN }.map{|c| [c, contrast(c,surface).round(2)] }
puts "  Contrast vs surface #{low.empty? ? 'PASS' : 'RELIEF'}  #{low.empty? ? "all >= 3:1" : low.inspect}"
