// Independent source anchors, checked against public rankings on 2026-10-03.
// Update these only after verifying the corresponding source, never from generated data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={window:{}};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('data/2025_eva_air_marathon_data.js','utf8'),ctx);
const event=ctx.window.marathonData['2025_eva_air_marathon'];
assert.equal(event.metadata.source_url,'https://www.run2pix.com/report/report_w.php?EventCode=20251026&Race=MA&sn=354');
assert.deepEqual(Array.from(event.binsAndPr['2025_eva_air_marathon__MA__ALL'].sorted_seconds.slice(0,10)),
  [8292,8460,8758,8788,8990,9265,9474,9557,9648,9669],
  'MA: first ten finish times must match independently verified public ranking');
for(const [race,expected] of Object.entries({MA:8292,HM:4031,'10KM':1959})){
  const times=event.binsAndPr[`2025_eva_air_marathon__${race}__ALL`].sorted_seconds;
  assert.equal(times[0],expected,`${race}: fastest time must match verified formal ranking`);
  assert.equal(times.length,{MA:2623,HM:7145,'10KM':6592}[race],`${race}: count must match the complete formal ranking report`);
}
console.log('Source checks passed: EVA marathon 02:18:12, half 01:07:11, 10K 00:32:39.');

// Independently re-read iRunner 1608 first pages and counts on 2026-12-13.
vm.runInContext(fs.readFileSync('data/2026_hsinchu_city_marathon_data.js','utf8'),ctx);
const hsinchu=ctx.window.marathonData['2026_hsinchu_city_marathon'];
assert.equal(hsinchu.metadata.source_url,'https://irunner.biji.co/track/1608/results');
const hsinchuAnchors={
  '全程馬拉松組':[1236,42.195,[9146,9387,9442,9656,9885,10048,10057,10068,10098,10144]],
  '半程馬拉松組':[3933,21,[4150,4305,4376,4468,4582,4592,4595,4617,4660,4668]],
  '健康樂跑組':[3631,9,[1881,1930,1940,2077,2093,2141,2141,2172,2173,2188]],
  '中高學競賽組':[83,9,[2043,2066,2260,2332,2442,2453,2453,2480,2505,2515]],
  '休閒組':[3218,4,[945,1039,1075,1101,1124,1148,1154,1158,1168,1196]],
  '中小學競賽組':[157,4,[820,867,879,879,890,892,943,955,970,971]]
};
for(const [race,[count,distance,firstTen]] of Object.entries(hsinchuAnchors)){
  const times=hsinchu.binsAndPr[`2026_hsinchu_city_marathon__${race}__ALL`].sorted_seconds;
  assert.equal(times.length,count,`${race}: qualified count matches complete iRunner import`);
  assert.equal(hsinchu.metadata.race_distances_km[race],distance,`${race}: official distance`);
  assert.deepEqual(Array.from(times.slice(0,10)),firstTen,`${race}: independently verified first ten`);
}
console.log('Source checks passed: 2026 Hsinchu six individual races, counts, official distances and first ten.');
