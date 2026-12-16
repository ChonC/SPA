import assert from 'node:assert/strict';
import fs from 'node:fs';
import {GasDecisionProcess} from '../src/cityfind/gasfind/GasDecisionProcess.js';
import {DecisionProcess} from '../src/spa/DecisionProcess.js';
const read=path=>fs.readFileSync(new URL(path,import.meta.url),'utf8');
const hou=read('../src/houstonXML.txt'),aus=read('../src/austinXML.txt');
const rows=read('./java.tsv').trim().split('\n');
assert.equal(rows.length,128);
let n=0, count=0;
for(const row of rows){
 const [key,encoded,h,a]=row.split('\t');
 const [f,m,p]=key.split('-').map(Number);
 const dp=new GasDecisionProcess(hou);
 const choices={1:f,2:m?1:2,3:[1,2,3,4].filter(i=>m&(1<<(i-1))),4:p};
 const visited=[];
 while(dp.getTaskStatus()!==DecisionProcess.TASK_DONE){
   const q=dp.getNextQuestion();
   visited.push(q.getID());
   q.setUserChoice(choices[q.getID()]);
   q.doAction();
   assert(visited.length<=4);
 }
 assert.deepEqual(visited,m?[1,2,3,4]:[1,2,4]);
 const xml=Buffer.from(encoded,'base64').toString();
 assert.equal(dp.getUserDPH(),xml);
 for(const [city,expected] of [['houston',h],['austin',a]]){
  if(city==='austin'){
   dp.reset(aus);
   let steps=0;
   while(dp.getTaskStatus()!==DecisionProcess.TASK_DONE){
    dp.getNextQuestion().doAutoAction();assert(++steps<=4)
   }
   assert.equal(dp.getUserDPH(),xml)
  }
  assert.equal(dp.gasSAXManager.getTotalEntity(),city==='houston'?34:38);
  const list=dp.getShopListInfo();
  const sorted=list.map(s=>s.id).join(',');
  assert.equal(sorted,expected,city+' '+key);
  for(const item of list)assert(item.address&&item.phone&&item.name&&item.x&&item.y&&item.priceFor(['unlead','plus-unlead','premium-unlead','diesel'][f-1]));
  if(key==='1-1-2')console.log(city,list[0].address);
  n++;count+=list.length;
 }
}
console.log('PASS',rows.length,'DPH records,',n,'ranked lists,',count,'station entries');
