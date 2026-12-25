// The boards and rules are independent of the renderer. Squares are numbered
// left to right, top to bottom. A turn never wraps across a row.
const IslandRules=(()=>{
 const games={
  rail:{name:'Switchyard',lesson:'whatai',idea:'You sorted cargo by its symbol. A classifier also picks a category from clues. Colour became unreliable when the crates changed paint.'},
  grove:{name:'Logic Island',lesson:'search',idea:'When a stone sinks, your options change. A planner keeps track of the stones, the passengers and the key as well as your position.'},
  works:{name:'Robot Factory',lesson:'frames',idea:'Each machine needs the previous one’s output. In an AI workflow, a step can run successfully and still leave the next step with the wrong input.'}
 };
 const key=(game,n)=>'isle.'+game+'.'+n;
 const neighbour=(a,d)=>[a>=5?a-5:-1,a%5<4?a+1:-1,a<20?a+5:-1,a%5?a-1:-1][d];
 const adjacent=(a,b)=>b>=0&&[0,1,2,3].some(d=>neighbour(a,d)===b);
 // S = landing, B = stranded bot, K = key, G = locked gate, E = portal.
 const islands=[
  ['...E.','...B.','.###.','.B...','.S...'],
  ['.E###','..#.B','B####','#.#..','S##..'],
  ['..G#E','..##.','B###B','#.#.#','S#K##'],
  ['B###E','#.#G.','##B##','.#.#K','S###.'],
  ['E#G#B','##.##','B###K','#.#.#','S#B##']
 ];
 function grove(n,flip=false){
  const board=islands[n-1].map(row=>flip?[...row].reverse().join(''):row).join('');
  return {board,trail:[board.indexOf('S')]};
 }
 function hops({board,trail}){
  const missing=c=>[...board].some((v,i)=>v===c&&!trail.includes(i));
  return [...board].flatMap((v,i)=>v==='.'||trail.includes(i)||!adjacent(trail.at(-1),i)||
   (v==='G'&&missing('K'))||(v==='E'&&(missing('K')||missing('B')))?[]:[i]);
 }
 // A is the shell press, B the face fitter, C the power cell. Each layout
 // includes a verified route, but the simulation accepts any working design.
 const plans=[
  [[20,21,22,17,12,7,2,3,4],[12],[11,13,16,8]],
  [[24,19,18,17,16,11,6,7,8,3,2,1,0],[18,7],[5,10,12,13,14,21,22,23]],
  [[20,15,10,11,12,17,22,23,24,19,14,9,8,7,2],[11,23,9],[0,1,3,4,5,6,13,16,18,21]],
  [[22,17,16,15,10,5,6,7,12,13,14,9,4,3,2],[15,6,13,4],[0,1,8,11,18,19,20,21,23,24]],
  [[20,21,16,11,10,5,0,1,2,7,12,17,22,23,24,19,14,9,4],[11,1,12,23,9],[3,6,8,13,15,18]]
 ];
 function factory(n,random=Math.random){
  const [path,stations,extras]=plans[n-1],start=path[0],exit=path.at(-1);
  const belts=Array(25).fill(null);
  for(const i of extras)belts[i]=Math.floor(random()*4);
  const bends=path.slice(1,-1);
  // Sample distinct bends so the entrance is safe and no level starts solved.
  for(let j=bends.length-1;j>0;j--){
   const k=Math.floor(random()*(j+1));[bends[j],bends[k]]=[bends[k],bends[j]];
  }
  const wrong=new Set(n===1?[22,2]:bends.slice(0,2*n));
  path.slice(0,-1).forEach((i,j)=>{
   const d=[0,1,2,3].find(v=>neighbour(i,v)===path[j+1]);
   belts[i]=(d+(wrong.has(i)?n===1?3:1+Math.floor(random()*3):0))%4;
  });
  return {start,exit,stations,belts};
 }
 function run({start,exit,stations,belts}){
  const steps=[];let i=start,built=0;
  for(;;){
   if(i===exit)return {steps:[...steps,{i,built}],result:built===stations.length?'shipped':'missing'};
   if(i<0||belts[i]==null)return {steps,result:'edge'};
   if(steps.some(s=>s.i===i))return {steps:[...steps,{i,built}],result:'loop'};
   const machine=stations.indexOf(i);
   if(machine!==-1&&machine!==built)return {steps:[...steps,{i,built}],result:'order'};
   if(machine!==-1)built++;
   steps.push({i,built});i=neighbour(i,belts[i]);
  }
 }
 function train(n,random=Math.random){
  // Guarantee both types in every wave. Paint stops predicting the destination.
  let side=n===1?1:Math.floor(random()*2);
  return Array.from({length:4+2*n},(_,i)=>{
   if(i===1||i>1&&random()<.58)side=1-side;
   const mixed=n>=3&&(i===1||random()<.45);
   return {side,paint:mixed?1-side:side};
  });
 }
 return {games,key,neighbour,adjacent,grove,hops,factory,run,train};
})();
if(typeof module!=='undefined')module.exports=IslandRules;
