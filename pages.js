// Splits a list into pages of 12. The numbers only show up when there is more than one page
const PER = 12
function paged({ list, box, nav, top, label, draw }) {
  const total = Math.max(1, Math.ceil(list.length / PER))
  const now = () => Math.min(total, Math.max(1, parseInt(new URLSearchParams(location.search).get('p')) || 1))
  const show = () => {
    const p = now()
    draw(list.slice((p - 1) * PER, p * PER), p)
    nav.hidden = total < 2
    const near = [...new Set([1, p - 1, p, p + 1, total])].filter(n => n > 0 && n <= total).sort((a, b) => a - b)
    let last = 0
    nav.innerHTML = near.map(n => {
      const gap = n - last === 2 ? link(n - 1, p) : n - last > 2 ? '<i aria-hidden="true">…</i>' : ''
      last = n
      return gap + link(n, p)
    }).join('')
  }
  const link = (n, p) => `<a href="?p=${n}" aria-label="${label} ${n}"${n === p ? ' aria-current="page"' : ''}>${n}</a>`
  nav.addEventListener('click', e => {
    const a = e.target.closest('a')
    if (!a || e.metaKey || e.ctrlKey) return
    e.preventDefault()
    history.pushState(null, '', a.getAttribute('href'))
    show()
    top.scrollIntoView()
  })
  addEventListener('popstate', show)
  show()
}
