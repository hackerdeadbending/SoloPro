import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {DEFAULT_PLAN,monthlyPlan,scenarioPlan,planCsv,normalizePlan} from '../src/planner.js';
import {plannerCopy} from '../src/planner-copy.js';
const p=monthlyPlan(3000,650,20,2000,80);
assert.deepEqual(p,{income:3000,expenses:650,profit:2350,reserve:470,available:1880,target:2000,shortfall:120,progress:94,goalRevenue:3150,hourly:39.38});
assert.equal(monthlyPlan(100,300,30,200,40).available,-200);
assert.equal(monthlyPlan(100,300,30,200,40).reserve,0);
assert.equal(monthlyPlan(100,300,30,200,40).shortfall,400);
assert.equal(monthlyPlan(100,0,100,0,0).goalRevenue,0);
assert.equal(monthlyPlan(100,0,100,1,1).goalRevenue,null);
assert.equal(monthlyPlan(100,0,0,0,0).progress,null);
assert.equal(monthlyPlan('invalid',-50,999,0,0).income,0);
assert.equal(monthlyPlan(100,0,0,0,0).hourly,null);
assert.equal(normalizePlan({months:99}).months,6);
assert.equal(monthlyPlan(0,1.005,0).available,-1.01);
const assumptions={...DEFAULT_PLAN,income:1000,expenses:400,reservePercent:20,target:500,down:20,up:30,costChange:10,opening:100,months:3,hours:40};
const [low,base,high]=scenarioPlan(assumptions);
assert.deepEqual([low.income,low.expenses,low.available,low.ending],[800,440,288,964]);
assert.deepEqual([base.income,base.expenses,base.available,base.ending],[1000,400,480,1540]);
assert.deepEqual([high.income,high.expenses,high.available,high.ending],[1300,440,688,2164]);
assert.equal(scenarioPlan({...assumptions,income:0,expenses:100,opening:150})[1].firstNegative,2);
assert.equal(scenarioPlan({...assumptions,income:1e9,up:100})[2].income,2e9);
const csv=planCsv(assumptions,'EUR');
assert.equal(csv.trim().split('\r\n').length,10);
assert(csv.includes('base,EUR,3,1000.00,400.00,120.00,480.00,1540.00'));
for(const locale of ['English','Italian','Ukrainian','Russian','French','Japanese']){
 const copy=plannerCopy(locale);
 assert(copy.nav&&copy.heading&&copy.reserveHint&&copy.premiumFeatureText&&copy.csv);
}
const source=await readFile('src/pages/FinancePlanner.jsx','utf8');
assert(source.includes('app.securityReady&&app.premiumActive'));
assert(source.includes('{premium?<section'));
assert(source.includes("to=\"/premium\""));
for(const file of ['src/pages/SmartMessages.jsx','src/utils/smartTrial.js','api/smart-trial.js']) {
 await assert.rejects(access(file));
}
const pricing=await readFile('dist/pricing.html','utf8');
assert(!/smart messages|smart messenger|7-day free trial/i.test(pricing));
console.log('PASS: Free planner calculations, reserve limits, target and hourly revenue; downside/base/upside projections, negative-balance detection, 3-month CSV, currency and localization, Premium UI gate, old feature removed.');
