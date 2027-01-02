'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const evaluate = require('./model.js')
const page = fs.readFileSync('index.html', 'utf8')
const choices = Array.from(page.matchAll(/<select>(.*?)<\/select>/gs), m => (m[1].match(/<option>/g) || []).length)
assert.deepEqual(choices, [4,3,4])
const cases = [
  [[0,0,0],"Switch costs less"],
  [[1,0,0],"Renewal costs less"],
  [[0,0,2],"Equal cost"],
  [[0,0,3],"Renewal costs less"],
  [[0,1,3],"Switch costs less"],
  [[2,0,1],"Renewal costs less"],
  [[3,2,1],"New quote needed"]
]
for (const [input, status] of cases) assert.equal(evaluate(input).status, status, String(input))
// Rows follow the four headcounts. Columns follow the three contract terms.
const breakEvenFees = [
  ['$5,040', '$10,080', '$15,120'],
  ['$2,880', '$5,760', '$8,640'],
  ['$720', '$1,440', '$2,160'],
  ['Unquoted', 'Unquoted', 'Unquoted']
]
const all = choices.reduce((seq, n) => seq.flatMap(s => Array.from({length:n}, (_, i) => [...s, i])), [[]])
for (const input of all) {
  const result = evaluate(input)
  assert.deepEqual(result, evaluate([...input]))
  assert.ok(['ok','warn','stop'].includes(result.tone))
  assert.equal(result.metrics.length, 4)
  const [demand, term] = input
  assert.deepEqual(result.metrics[3], ['Break-even fee', breakEvenFees[demand][term]], String(input))
  for (const pair of result.metrics) assert.equal(pair.length, 2)
  for (const field of [result.status, result.detail, result.next, ...result.metrics.flat()]) {
    assert.ok(typeof field === 'string' && field.trim().length > 0)
    assert.doesNotMatch(field, /undefined|Infinity|NaN/)
  }
}
for (const id of ['status','detail','metrics','next','reset','decision']) assert.ok(page.includes('id="'+id+'"'))
const ui = fs.readFileSync('view.js','utf8')
const model = fs.readFileSync('model.js','utf8')
assert.doesNotMatch(page + ui + model, /fetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|innerHTML|localStorage|document\.cookie|<iframe|<form|(?:src|href)="(?:https?:)?\/\/(?!github\.com\/kenhugdahl-pixel(?:\/|"))/i)
assert.match(page, /default-src 'none'/)
console.log(cases.length, 'reference cases and', all.length, 'combinations passed')
