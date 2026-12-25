// Independent search of the legal moves. Never use the answer path from the designer.
const assert=require('node:assert/strict'),R=require('../islands/engine.js');
function rescue(board,trail){
 if(board[trail.at(-1)]==='E'){
  assert.ok([...board].every((v,i)=>!['B','K'].includes(v)||trail.includes(i)));
  return true;
 }
 return R.hops({board,trail}).some(i=>rescue(board,[...trail,i]));
}
function wire(model,i=model.start,path=[]){
 if(i===model.exit)return R.run(model).result==='shipped';
 if(i<0||path.includes(i)||model.belts[i]===null)return false;
 const old=model.belts[i];
 for(const d of i===model.start?[old]:[0,1,2,3]){
  model.belts[i]=d;
  if(wire(model,R.neighbour(i,d),[...path,i]))return true;
 }
 model.belts[i]=old;return false;
}
let seed=9481;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
for(const n of [1,2,3,4,5]){
 for(const flip of [true,false]){
  const {board,trail}=R.grove(n,flip);
  assert.equal(board.length,25);assert.ok(rescue(board,trail));
 }
 for(let j=0;j<12;j++){
  const model=R.factory(n,rand);
  assert.notEqual(R.run(model).result,'shipped');
  assert.ok(wire(model));
  const cars=R.train(n,rand);
  assert.equal(new Set(cars.map(c=>c.side)).size,2);
  assert.equal(cars.some(c=>c.paint!==c.side),n>=3);
 }
}
assert.deepEqual(R.hops({board:'SKGE' + '.'.repeat(21),trail:[0]}),[1]);
assert.deepEqual(R.hops({board:'SGKE' + '.'.repeat(21),trail:[0]}),[]);
assert.equal(R.adjacent(4,5),false);
const sim=(belts,stations)=>R.run({belts,start:0,exit:3,stations}).result;
assert.equal(sim([1,3,0],[]),'loop');
assert.equal(sim([1,1,1],[2,1]),'order');
assert.equal(sim([1,1,1],[1,4]),'missing');
assert.equal(sim([0],[]),'edge');
assert.equal(sim([1,1,1],[1,2]),'shipped');
console.log('ok   10 island boards, 60 conveyor and train variants, failure cases');
