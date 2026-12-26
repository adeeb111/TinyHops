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
 for(const d of i===model.start||model.bolted.includes(i)?[old]:[0,1,2,3]){
  model.belts[i]=d;
  if(wire(model,R.neighbour(i,d),[...path,i]))return true;
 }
 model.belts[i]=old;return false;
}
// Robot School must really learn: typical examples fail, varied ones pass.
{
 let z=77;const rnd=()=>(z=(Math.imul(z,1664525)+1013904223)>>>0)/4294967296;
 const mark=(n,pick,reach)=>{let s=0;for(let i=0;i<200;i++){const w=R.school(n,rnd),m=pick(w);s+=w.exam().filter(f=>(R.guess(m,f,reach)?.label||null)===f.label).length/8}return s/200};
 const some=(...a)=>w=>a.map(i=>w.tray[i]);
 assert.ok(mark(1,some(0,1,2))===.5);assert.ok(mark(1,some(0,3))>.97);
 assert.ok(mark(2,some(0,1,4,5))<.8);assert.ok(mark(2,some(0,3,4,7))>.97);
 assert.ok(mark(3,w=>w.mind)<.8);assert.ok(mark(3,w=>w.mind.filter(f=>!f.swapped))>.97);
 assert.ok(mark(4,some(0,2,3,5,6))>.97);
 assert.ok(mark(5,w=>w.mind)===.5);assert.ok(mark(5,w=>w.mind,.27)>.97);
}
// The Library must really search.
{
 const right=(w,pages,o={},careful=false)=>w.visitors.filter(q=>R.reply(R.fetchPage(pages,q,o),q,careful).ok).length;
 const all=n=>R.library(n).visitors.length;let w=R.library(1);
 assert.equal(right(w,w.tray.filter(b=>w.visitors.some(v=>v.topic===b.topic))),4);
 w=R.library(2);assert.equal(right(w,w.pages),all(2));assert.ok(right(w,w.pages,{words:true})<4);
 w=R.library(3);assert.deepEqual([0,1,2].map(c=>right(w,R.cut(c))),[2,4,0]);
 w=R.library(4);assert.ok(right(w,w.pages)<4);assert.equal(right(w,w.pages.filter(p=>!p.stale)),4);
 w=R.library(5);assert.equal(right(w,w.pages),4);assert.equal(right(w,w.pages,{reach:.16},true),6);
}
// The Backpack: doing nothing must lose, and falling out must start with the oldest.
for(const [n,most] of [[1,2],[2,1],[3,3],[4,2],[5,2]]){
 const t=R.trip(n);let bag=[];
 for(const m of t.notes){const out=R.falls(bag,m.size,t.cap);bag=bag.filter(v=>!out.includes(v));if(R.load(bag)+m.size<=t.cap)bag.push(m)}
 assert.equal(t.asks.filter(a=>R.recall(bag,[],a.k)).length,most);
}
{
 const a={size:4},b={size:4,pinned:true},c={size:4};
 assert.deepEqual(R.falls([b,a,c],4,12),[a]);assert.deepEqual(R.falls([a],4,12),[]);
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
assert.deepEqual(R.hops({board:'ST#'+'.'.repeat(22),trail:[0,1,2]}),[1]);
assert.deepEqual(R.hops({board:'ST#'+'.'.repeat(22),trail:[0,1,2,1]}),[]);
const sim=(belts,stations)=>R.run({belts,start:0,exit:3,stations}).result;
assert.equal(sim([1,3,0],[]),'loop');
assert.equal(sim([1,1,1],[2,1]),'order');
assert.equal(sim([1,1,1],[1,4]),'missing');
assert.equal(sim([0],[]),'edge');
assert.equal(sim([1,1,1],[1,2]),'shipped');
console.log('ok   10 island boards, 60 conveyor and train variants, failure cases');
