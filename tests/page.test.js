const assert = require('assert')
let page
global.Page = function (definition) {
  page = definition
  page.setData = function (changes) { Object.assign(page.data, changes) }
}
global.wx = { setClipboardData: function () {} }
require('../pages/index/index')
function input(key, value) {
  page.onFieldInput({ currentTarget: { dataset: { key } }, detail: { value: String(value) } })
}
assert.strictEqual(page.data.result, null)
const fullMarks = { height: 170, weight: 60, lung: 5040, sprint: 6.7, reach: 24.9, jump: 273, strength: 19, enduranceMinutes: 3, enduranceSeconds: 17 }
Object.keys(fullMarks).forEach(function (key) { input(key, fullMarks[key]) })
assert.strictEqual(page.data.result.total, '100')
assert.strictEqual(page.data.result.level, '优秀')
assert.strictEqual(page.data.result.items.length, 7)
input('enduranceSeconds', 60)
assert.strictEqual(page.data.result, null)
assert.match(page.data.errorMessage, /0–59/)
input('enduranceSeconds', 0)
assert.strictEqual(page.data.result.total, '104')
page.selectGender({ currentTarget: { dataset: { gender: 'female' } } })
assert.strictEqual(page.data.result, null)
assert.strictEqual(page.data.values.strength, '')
assert.strictEqual(page.data.values.enduranceMinutes, '')
assert.strictEqual(page.data.values.enduranceSeconds, '')
assert.strictEqual(page.data.values.height, '170')
input('reach', -2.5)
assert.strictEqual(page.data.values.reach, '-2.5')
page.clearAll()
assert.strictEqual(page.data.fields.every(function (field) { return field.value === '' }), true)

// Edge cases: grade change, zero endurance rejection, and safe clipboard copy
page.onGradeChange({ detail: { value: '2' } })
assert.strictEqual(page.data.gradeIndex, 2)
let copied = null
global.wx.setClipboardData = function (opts) { copied = opts.data }
page.copyReference({ currentTarget: { dataset: {} } })
assert.strictEqual(copied, null)
page.copyReference({ currentTarget: { dataset: { url: 'https://tyb.gdut.edu.cn/info/1114/1811.htm' } } })
assert.strictEqual(copied, 'https://tyb.gdut.edu.cn/info/1114/1811.htm')
console.log('页面交互测试通过')
