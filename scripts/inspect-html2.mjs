const res = await fetch(
  'https://www.mixsextoy.com/index.php?route=product/search&search=&limit=100&page=1',
  { headers: { 'User-Agent': 'Mozilla/5.0' } },
)
const t = await res.text()
const idx = t.indexOf('product_id=')
console.log(t.slice(idx - 400, idx + 900))
console.log('\n--- caption sample ---')
const c = t.indexOf('class="caption"')
console.log('caption', c, t.slice(c, c + 600))
console.log('\n--- name class ---')
const n = t.search(/class="[^"]*name[^"]*"/)
console.log(t.slice(n, n + 400))
console.log('\n--- product-layout ---')
console.log('layout', (t.match(/product-layout/g) || []).length)
console.log('product-grid item', (t.match(/class="product-layout/g) || []).length)
const pl = t.indexOf('product-layout')
console.log(t.slice(pl, pl + 800))
