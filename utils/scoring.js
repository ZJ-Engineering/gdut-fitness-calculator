// Sources: GDUT's published 2014 standard: https://tyb.gdut.edu.cn/info/1114/1811.htm
// Additional-score thresholds: https://fdty.fudan.edu.cn/b0/31/c29222a307249/page.htm
// Endurance times in this module are always seconds, never decimal minutes.
const SCORES = [100, 95, 90, 85, 80, 78, 76, 74, 72, 70, 68, 66, 64, 62, 60, 50, 40, 30, 20, 10];

const TABLES = {
  male: [
    {
      lung: [5040,4920,4800,4550,4300,4180,4060,3940,3820,3700,3580,3460,3340,3220,3100,2940,2780,2620,2460,2300],
      sprint: [6.7,6.8,6.9,7,7.1,7.3,7.5,7.7,7.9,8.1,8.3,8.5,8.7,8.9,9.1,9.3,9.5,9.7,9.9,10.1],
      reach: [24.9,23.1,21.3,19.5,17.7,16.3,14.9,13.5,12.1,10.7,9.3,7.9,6.5,5.1,3.7,2.7,1.7,0.7,-0.3,-1.3],
      jump: [273,268,263,256,248,244,240,236,232,228,224,220,216,212,208,203,198,193,188,183],
      strength: [[19,100],[18,95],[17,90],[16,85],[15,80],[14,76],[13,72],[12,68],[11,64],[10,60],[9,50],[8,40],[7,30],[6,20],[5,10]],
      endurance: [197,202,207,214,222,227,232,237,242,247,252,257,262,267,272,292,312,332,352,372]
    },
    {
      lung: [5140,5020,4900,4650,4400,4280,4160,4040,3920,3800,3680,3560,3440,3320,3200,3030,2860,2690,2520,2350],
      sprint: [6.6,6.7,6.8,6.9,7,7.2,7.4,7.6,7.8,8,8.2,8.4,8.6,8.8,9,9.2,9.4,9.6,9.8,10],
      reach: [25.1,23.3,21.5,19.9,18.2,16.8,15.4,14,12.6,11.2,9.8,8.4,7,5.6,4.2,3.2,2.2,1.2,0.2,-0.8],
      jump: [275,270,265,258,250,246,242,238,234,230,226,222,218,214,210,205,200,195,190,185],
      strength: [[20,100],[19,95],[18,90],[17,85],[16,80],[15,76],[14,72],[13,68],[12,64],[11,60],[10,50],[9,40],[8,30],[7,20],[6,10]],
      endurance: [195,200,205,212,220,225,230,235,240,245,250,255,260,265,270,290,310,330,350,370]
    }
  ],
  female: [
    {
      lung: [3400,3350,3300,3150,3000,2900,2800,2700,2600,2500,2400,2300,2200,2100,2000,1960,1920,1880,1840,1800],
      sprint: [7.5,7.6,7.7,8,8.3,8.5,8.7,8.9,9.1,9.3,9.5,9.7,9.9,10.1,10.3,10.5,10.7,10.9,11.1,11.3],
      reach: [25.8,24,22.2,20.6,19,17.7,16.4,15.1,13.8,12.5,11.2,9.9,8.6,7.3,6,5.2,4.4,3.6,2.8,2],
      jump: [207,201,195,188,181,178,175,172,169,166,163,160,157,154,151,146,141,136,131,126],
      strength: [56,54,52,49,46,44,42,40,38,36,34,32,30,28,26,24,22,20,18,16],
      endurance: [198,204,210,217,224,229,234,239,244,249,254,259,264,269,274,284,294,304,314,324]
    },
    {
      lung: [3450,3400,3350,3200,3050,2950,2850,2750,2650,2550,2450,2350,2250,2150,2050,2010,1970,1930,1890,1850],
      sprint: [7.4,7.5,7.6,7.9,8.2,8.4,8.6,8.8,9,9.2,9.4,9.6,9.8,10,10.2,10.4,10.6,10.8,11,11.2],
      reach: [26.3,24.4,22.4,21,19.5,18.2,16.9,15.6,14.3,13,11.7,10.4,9.1,7.8,6.5,5.7,4.9,4.1,3.3,2.5],
      jump: [208,202,196,189,182,179,176,173,170,167,164,161,158,155,152,147,142,137,132,127],
      strength: [57,55,53,50,47,45,43,41,39,37,35,33,31,29,27,25,23,21,19,17],
      endurance: [196,202,208,215,222,227,232,237,242,247,252,257,262,267,272,282,292,302,312,322]
    }
  ]
};

const FIELDS = [
  ['height','身高'],['weight','体重'],['lung','肺活量'],['sprint','50米跑'],
  ['reach','坐位体前屈'],['jump','立定跳远'],['strength','力量项目'],['endurance','耐力跑']
];

function numberField(input, key, label) {
  const value = input[key];
  if (value === null || value === undefined || typeof value === 'boolean' ||
      (typeof value !== 'number' && typeof value !== 'string') ||
      (typeof value === 'string' && value.trim() === '') || !Number.isFinite(Number(value))) {
    throw new Error('请填写有效的' + label);
  }
  const n = Number(value);
  if ((key === 'reach' && (n < -100 || n > 100)) ||
      (key === 'strength' && (n < 0 || n > 999 || !Number.isInteger(n))) ||
      (key === 'jump' && (n < 0 || n > 1000)) ||
      (key !== 'reach' && key !== 'strength' && key !== 'jump' && n <= 0)) {
    throw new Error(label + '数值不正确，请检查');
  }
  return n;
}

function scoreStandard(value, thresholds, lowerIsBetter) {
  for (let i = 0; i < thresholds.length; i++) {
    if (lowerIsBetter ? value <= thresholds[i] : value >= thresholds[i]) return SCORES[i];
  }
  return 0;
}

function scoreStrength(value, thresholds) {
  if (Array.isArray(thresholds[0])) {
    for (let i = 0; i < thresholds.length; i++) if (value >= thresholds[i][0]) return thresholds[i][1];
    return 0;
  }
  return scoreStandard(value, thresholds, false);
}

function bonus(value, thresholds) {
  let result = 0;
  for (let i = 0; i < thresholds.length; i++) if (value >= thresholds[i]) result = i + 1;
  return result;
}

function calculate(input) {
  input = input || {};
  if (input.gender !== 'male' && input.gender !== 'female') throw new Error('请选择性别');
  const year = Number(input.grade);
  if (![1,2,3,4].includes(year)) throw new Error('请选择大一至大四年级');
  const v = {};
  FIELDS.forEach(([key, label]) => { v[key] = numberField(input, key, label); });
  const table = TABLES[input.gender][year <= 2 ? 0 : 1];
  // The published BMI table is expressed to one decimal place. Rounding here
  // closes its apparent gaps (e.g. 17.8–17.9); local device conventions may differ.
  const bmi = Math.round((v.weight / Math.pow(v.height / 100, 2) + Number.EPSILON) * 10) / 10;
  const bmiScore = bmi < (input.gender === 'male' ? 17.9 : 17.2) || bmi >= 24 ? (bmi >= 28 ? 60 : 80) : 100;
  const strengthBonus = bonus(v.strength - (Array.isArray(table.strength[0]) ? table.strength[0][0] : table.strength[0]),
    input.gender === 'male' ? [1,2,3,4,5,6,7,8,9,10] : [2,4,6,7,8,9,10,11,12,13]);
  const enduranceBonus = bonus(table.endurance[0] - v.endurance,
    input.gender === 'male' ? [4,8,12,16,20,23,26,29,32,35] : [5,10,15,20,25,30,35,40,45,50]);
  const defs = [
    ['bmi','BMI',bmiScore,15,0],
    ['lung','肺活量',scoreStandard(v.lung,table.lung,false),15,0],
    ['sprint','50米跑',scoreStandard(v.sprint,table.sprint,true),20,0],
    ['reach','坐位体前屈',scoreStandard(v.reach,table.reach,false),10,0],
    ['jump','立定跳远',scoreStandard(v.jump,table.jump,false),10,0],
    ['strength',input.gender === 'male' ? '引体向上' : '一分钟仰卧起坐',scoreStrength(v.strength,table.strength),10,strengthBonus],
    ['endurance',input.gender === 'male' ? '1000米跑' : '800米跑',scoreStandard(v.endurance,table.endurance,true),20,enduranceBonus]
  ];
  const items = defs.map(([key,label,score,weight,itemBonus]) => ({key,label,score,weight,weighted:score * weight / 100,bonus:itemBonus}));
  // Compute in integer hundredths so that threshold comparisons avoid binary drift.
  const standardHundredths = defs.reduce((sum, item) => sum + item[2] * item[3], 0);
  const standardScore = standardHundredths / 100;
  const bonusScore = strengthBonus + enduranceBonus;
  const total = (standardHundredths + bonusScore * 100) / 100;
  const gradeLabel = total >= 90 ? '优秀' : total >= 80 ? '良好' : total >= 60 ? '及格' : '不及格';
  return { bmi, bmiScore, standardScore, bonusStrength: strengthBonus, bonusEndurance: enduranceBonus, bonusScore, total, gradeLabel, items };
}

module.exports = { calculate };
