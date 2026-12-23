// Independent source fixture: the values below are extracted from the public
// GDUT table, not from the implementation. Re-check the source when updating.
const assert = require('assert')
const { calculate } = require('../utils/scoring')
const fixture = require('./gdut-standard.fixture.json')

const base = {
  height: 170, weight: 60, lung: 3000, sprint: 9, reach: 10,
  jump: 200, strength: 10, endurance: 250
}
let count = 0
fixture.rows.forEach(function (row) {
  ;[1, 3].forEach(function (grade) {
    const value = row[grade === 1 ? 'grade1' : 'grade3']
    const input = Object.assign({}, base, { gender: row.gender, grade: grade })
    input[row.key] = value
    const item = calculate(input).items.find(function (entry) { return entry.key === row.key })
    assert.strictEqual(item.score, row.score,
      row.gender + ' grade ' + grade + ' ' + row.key + ' ' + value + ' expected ' + row.score)
    count += 1
  })
})
assert.strictEqual(count, 470)
console.log('GDUT official table audit passed: ' + count + ' thresholds')
