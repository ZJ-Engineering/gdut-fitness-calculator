const assert = require('assert');
const { calculate } = require('../utils/scoring');

function sample(gender = 'male', grade = 1) {
  return { gender, grade, height: 170, weight: 60, lung: 5040, sprint: 6.7,
    reach: 24.9, jump: 273, strength: 19, endurance: 197 };
}
function run(input) { return calculate(Object.assign(sample(), input)); }
function score(out, key) { return out.items.find(item => item.key === key).score; }

// Four independent all-perfect threshold fixtures, including both bonus caps.
const perfect = [
  { gender:'male', grade:1, height:170,weight:60,lung:5040,sprint:6.7,reach:24.9,jump:273,strength:29,endurance:162 },
  { gender:'male', grade:3, height:170,weight:60,lung:5140,sprint:6.6,reach:25.1,jump:275,strength:30,endurance:160 },
  { gender:'female', grade:2, height:160,weight:52,lung:3400,sprint:7.5,reach:25.8,jump:207,strength:69,endurance:148 },
  { gender:'female', grade:4, height:160,weight:52,lung:3450,sprint:7.4,reach:26.3,jump:208,strength:70,endurance:146 }
];
for (const input of perfect) {
  const result = calculate(input);
  assert.strictEqual(result.standardScore, 100);
  assert.strictEqual(result.bonusStrength, 10);
  assert.strictEqual(result.bonusEndurance, 10);
  assert.strictEqual(result.total, 120);
  assert.strictEqual(result.gradeLabel, '优秀');
}

// 100/95 thresholds, direction of comparisons, and the gaps in male pull-up scores.
assert.strictEqual(score(run({lung:5039}), 'lung'),95);
assert.strictEqual(score(run({sprint:6.71}), 'sprint'),95);
assert.strictEqual(score(run({reach:-1.4}), 'reach'),0);
assert.strictEqual(score(run({jump:182}), 'jump'),0);
assert.strictEqual(score(run({strength:14}), 'strength'),76);
assert.strictEqual(score(run({strength:0}), 'strength'),0);
assert.strictEqual(score(run({endurance:198}), 'endurance'),95);
assert.strictEqual(score(calculate(Object.assign(sample('female',4), {lung:2050})), 'lung'),60);
assert.strictEqual(score(calculate(Object.assign(sample('female',4), {endurance:283})), 'endurance'),40);

// Independently constructed mixed-score totals exercise weights and grade boundaries.
const at60 = {height:170,weight:90,lung:3100,sprint:9.1,reach:3.7,jump:208,strength:10,endurance:272};
assert.strictEqual(run(at60).total,60);
assert.strictEqual(run(at60).gradeLabel,'及格');
assert.strictEqual(run({...at60,lung:3099}).gradeLabel,'不及格');
const at80 = {height:170,weight:50,lung:4300,sprint:7.1,reach:17.7,jump:248,strength:15,endurance:222};
assert.strictEqual(run(at80).total,80);
assert.strictEqual(run(at80).gradeLabel,'良好');
assert.strictEqual(run({...at80,lung:4299}).gradeLabel,'及格');
const at90 = {height:170,weight:60,lung:4300,sprint:6.9,reach:21.3,jump:263,strength:17,endurance:207};
assert.strictEqual(run(at90).total,90);
assert.strictEqual(run(at90).gradeLabel,'优秀');
assert.strictEqual(run({...at90,lung:4299}).gradeLabel,'良好');

// Independent bonus boundary checks: threshold itself and one below each threshold.
for (const [sex, grade, strength100, strengthSteps, run100, runSteps] of [
  ['male',1,19,[1,2,3,4,5,6,7,8,9,10],197,[4,8,12,16,20,23,26,29,32,35]],
  ['male',3,20,[1,2,3,4,5,6,7,8,9,10],195,[4,8,12,16,20,23,26,29,32,35]],
  ['female',2,56,[2,4,6,7,8,9,10,11,12,13],198,[5,10,15,20,25,30,35,40,45,50]],
  ['female',4,57,[2,4,6,7,8,9,10,11,12,13],196,[5,10,15,20,25,30,35,40,45,50]]
]) {
  const input = sample(sex,grade);
  strengthSteps.forEach((delta, i) => {
    assert.strictEqual(calculate({...input,strength:strength100+delta}).bonusStrength, i+1);
    assert.strictEqual(calculate({...input,strength:strength100+delta-1}).bonusStrength, i);
  });
  runSteps.forEach((delta, i) => {
    assert.strictEqual(calculate({...input,endurance:run100-delta}).bonusEndurance, i+1);
    assert.strictEqual(calculate({...input,endurance:run100-delta+1}).bonusEndurance, i);
  });
}

// Documented assumption: BMI is rounded to one decimal before table lookup.
assert.strictEqual(run({height:100,weight:17.84}).bmiScore,80);
assert.strictEqual(run({height:100,weight:17.86}).bmiScore,100);
assert.strictEqual(run({height:100,weight:23.96}).bmiScore,80);
assert.strictEqual(run({height:100,weight:27.96}).bmiScore,60);
assert.strictEqual(calculate({...sample('female',1),height:100,weight:17.16}).bmiScore,100);

// No accidental numeric conversion of missing/whitespace/invalid entries.
for (const [key, value] of [['height',''],['reach','   '],['strength',-1],['strength',1.5],['endurance',0],['lung',NaN],['grade',5],['gender','other']]) {
  assert.throws(() => run({[key]:value}));
}
const veryLow = run({height:170,weight:90,lung:1,sprint:100,reach:-20,jump:0,strength:0,endurance:1000});
assert.strictEqual(veryLow.total,9);
assert.strictEqual(veryLow.gradeLabel,'不及格');
assert.strictEqual(veryLow.items.reduce((n,item) => n + item.weight,0),100);
console.log('scoring tests passed');
