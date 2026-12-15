const res = await fetch(
  'https://www.mixsextoy.com/index.php?route=product/search&search=&limit=100&page=1',
  { headers: { 'User-Agent': 'Mozilla/5.0' } },
)
const t = await res.text()
console.log('len', t.length)
const i = t.indexOf('product-thumb')
console.log('thumb idx', i)
console.log(t.slice(Math.max(0, i - 80), i + 1200))
console.log('thumb count', (t.match(/product-thumb/g) || []).length)
console.log('product_id count', (t.match(/product_id=/g) || []).length)
console.log('h4 count', (t.match(/<h4/g) || []).length)
