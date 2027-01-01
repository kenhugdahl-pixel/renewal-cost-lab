'use strict'
const id = key => document.getElementById(key)
const fields = Array.from(document.querySelectorAll('select'))
function render() {
  const result = evaluate(fields.map(field => field.selectedIndex))
  id('decision').dataset.tone = result.tone
  for (const key of ['status', 'detail', 'next']) id(key).textContent = result[key]
  id('metrics').replaceChildren(...result.metrics.map(([label, value]) => {
    const pair = document.createElement('div')
    const term = document.createElement('dt')
    const data = document.createElement('dd')
    term.textContent = label
    data.textContent = value
    pair.append(term, data)
    return pair
  }))
}
for (const field of fields) field.addEventListener('change', render)
id('reset').addEventListener('click', () => {
  for (const field of fields) field.selectedIndex = 0
  render()
})
render()
