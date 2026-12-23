const scoring = require('../../utils/scoring')

const grades = ['大一', '大二', '大三', '大四']
const baseFields = [
  { key: 'height', label: '身高', unit: 'cm', placeholder: '例如 170', type: 'digit' },
  { key: 'weight', label: '体重', unit: 'kg', placeholder: '例如 60', type: 'digit' },
  { key: 'lung', label: '肺活量', unit: 'mL', placeholder: '例如 3000', type: 'digit' },
  { key: 'sprint', label: '50 米跑', unit: '秒', placeholder: '例如 8.5', type: 'digit' },
  { key: 'reach', label: '坐位体前屈', unit: 'cm', placeholder: '例如 12.5', type: 'text', hint: '可输入负数，如 -2.5' },
  { key: 'jump', label: '立定跳远', unit: 'cm', placeholder: '例如 200', type: 'digit' }
]

function fieldsFor(gender, values) {
  const isMale = gender === 'male'
  const running = isMale ? '1000 米跑' : '800 米跑'
  return baseFields.concat([
    { key: 'strength', label: isMale ? '引体向上' : '一分钟仰卧起坐', unit: '次', placeholder: '例如 10', type: 'number' },
    { key: 'enduranceMinutes', label: running, unit: '分', placeholder: '例如 4', type: 'number' },
    { key: 'enduranceSeconds', label: '耐力跑剩余秒数', unit: '秒', placeholder: '例如 15', type: 'number', hint: '不足一分钟的秒数，0–59' }
  ]).map(function (field) {
    return Object.assign({}, field, { value: values[field.key] || '' })
  })
}

function pretty(value) {
  return String(Math.round((Number(value) + Number.EPSILON) * 100) / 100)
}

function calculateResult(gender, gradeIndex, values) {
  const fields = fieldsFor(gender, values)
  if (fields.some(function (field) { return String(field.value).trim() === '' })) {
    return { result: null, errorMessage: '' }
  }
  const numeric = {}
  for (let i = 0; i < fields.length; i++) {
    const field = fields[i]
    const value = String(field.value).trim()
    if (!/^-?(?:\d+\.?\d*|\.\d+)$/.test(value)) {
      return { result: null, errorMessage: '请检查“' + field.label + '”的输入。' }
    }
    numeric[field.key] = Number(value)
  }
  if (!Number.isInteger(numeric.enduranceMinutes) || numeric.enduranceMinutes < 0 ||
      !Number.isInteger(numeric.enduranceSeconds) || numeric.enduranceSeconds < 0 || numeric.enduranceSeconds > 59) {
    return { result: null, errorMessage: '耐力跑请填写完整分钟和 0–59 的整数秒。' }
  }
  numeric.gender = gender
  numeric.grade = gradeIndex + 1
  numeric.endurance = numeric.enduranceMinutes * 60 + numeric.enduranceSeconds
  try {
    const score = scoring.calculate(numeric)
    const labels = {
      bmi: pretty(numeric.height) + ' cm / ' + pretty(numeric.weight) + ' kg',
      lung: pretty(numeric.lung) + ' mL', sprint: pretty(numeric.sprint) + ' 秒',
      reach: pretty(numeric.reach) + ' cm', jump: pretty(numeric.jump) + ' cm',
      strength: pretty(numeric.strength) + ' 次',
      endurance: numeric.enduranceMinutes + ' 分 ' + numeric.enduranceSeconds + ' 秒'
    }
    return {
      errorMessage: '',
      result: {
        total: pretty(score.total), level: score.gradeLabel,
        standardTotal: pretty(score.standardScore), bonusTotal: pretty(score.bonusScore), bmi: pretty(score.bmi),
        items: score.items.map(function (item) {
          return Object.assign({}, item, { value: labels[item.key], weighted: pretty(item.weighted) })
        })
      }
    }
  } catch (error) {
    return { result: null, errorMessage: error && error.message ? error.message : '请检查输入的数据。' }
  }
}

Page({
  data: { gender: 'male', grades: grades, gradeIndex: 0, fields: fieldsFor('male', {}), values: {}, result: null, errorMessage: '' },
  selectGender: function (event) {
    const gender = event.currentTarget.dataset.gender
    if (gender === this.data.gender) return
    const values = Object.assign({}, this.data.values, { strength: '', enduranceMinutes: '', enduranceSeconds: '' })
    this.setData(Object.assign({ gender: gender, values: values, fields: fieldsFor(gender, values) }, calculateResult(gender, this.data.gradeIndex, values)))
  },
  onGradeChange: function (event) {
    const gradeIndex = Number(event.detail.value)
    this.setData(Object.assign({ gradeIndex: gradeIndex }, calculateResult(this.data.gender, gradeIndex, this.data.values)))
  },
  onFieldInput: function (event) {
    const values = Object.assign({}, this.data.values)
    values[event.currentTarget.dataset.key] = event.detail.value
    this.setData(Object.assign({ values: values, fields: fieldsFor(this.data.gender, values) }, calculateResult(this.data.gender, this.data.gradeIndex, values)))
  },
  clearAll: function () {
    this.setData({ values: {}, fields: fieldsFor(this.data.gender, {}), result: null, errorMessage: '' })
  },
  copyReference: function (event) {
    const url = event && event.currentTarget && event.currentTarget.dataset && event.currentTarget.dataset.url
    if (!url) return
    wx.setClipboardData({ data: url })
  }
})
