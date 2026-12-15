const res = await fetch(
  'https://www.mixsextoy.com/index.php?route=product/search&search=&limit=100&page=1',
  { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0' } },
)
const t = await res.text()
const pages = [...t.matchAll(/[?&]page=(\d+)/gi)].map((x) => Number(x[1]))
console.log('max page', pages.length ? Math.max(...pages) : 0)
console.log('unique pages', [...new Set(pages)].sort((a,b)=>a-b).slice(0,30))
console.log('name links', [...t.matchAll(/class="name"\s*>\s*<a/gi)].length)
console.log('has pagination class', t.includes('pagination'))
const p = t.indexOf('class="pagination"')
console.log(t.slice(p, p + 800))
