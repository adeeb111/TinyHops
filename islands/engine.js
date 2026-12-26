// The boards and rules are independent of the renderer. Squares are numbered
// left to right, top to bottom. A turn never wraps across a row.
const IslandRules=(()=>{
 const games={
  rail:{name:'Switchyard',job:'Sort the crates',lesson:'whatai',
   why:"AI sorts things all day: spam or not, cat or dog. Here you do its job.",
   ideas:[
    "You looked at each crate and picked one of two houses. A spam filter does that with every mail: inbox or spam.",
    "You got faster because you knew what to look for. A trained AI is fast for the same reason: the slow part, learning, is already done.",
    "Colour was a good clue until it lied. AI gets fooled the same way: in one experiment, a model told wolves from huskies by the snow behind them.",
    "You waited until you could see enough. A good AI system should do that too: say “not sure” and ask, instead of guessing.",
    "One wrong turn cost you a star. In real life a wrong sort can block a payment or hide a mail, so a person checks the important ones."
   ]},
  grove:{name:'Logic Island',job:'Rescue the robots',lesson:'search',
   why:"An AI agent has to plan its steps before it acts. Here you do the planning.",
   ideas:[
    "You thought ahead before you hopped. A route planner does that too: it tries ways on the map first and keeps one that works.",
    "One wrong hop can close the way home. A planner then goes back and tries another way, like your Undo.",
    "The key had to come before the gate. An AI agent has the same rule: first find the order, only then refund it.",
    "The thick stones were the only ones you could use twice. AI agents have limits too: time, money and a number of steps.",
    "You kept track of robots, key and stones at once. An agent needs notes for that, or it forgets what it has already done."
   ]},
  works:{name:'Robot Factory',job:'Build the robots',lesson:'frames',
   why:"Many AI apps are a line of steps, each one feeding the next. Here you build that line.",
   ideas:[
    "You built a line where each step hands over to the next. Many AI apps work like that: find the page, read it, write the answer.",
    "Number 2 needs what number 1 made. If an AI app writes the answer before it looks up the facts, it has to guess.",
    "You couldn’t turn the bolted belts, so you built around them. Real AI projects have those too: an old database, a company rule.",
    "The red belt shows where a line breaks. People who build AI apps record every step for the same reason: to find the one that failed.",
    "One wrong belt and no robot comes out. The more steps an AI takes, the more can go wrong, so you check on the way."
   ]},
  school:{robot:true,name:'Robot School',job:'Learn from examples',lesson:'learns',
   why:"This is real machine learning, small. Nobody gives the robot a rule for apples. It only compares with the fruit you showed it.",
   ideas:[
    "You never told it what an apple is. It compared each new fruit with your examples. Learning from examples is what “machine learning” means.",
    "It can only know what it was shown. An AI trained on red apples alone gets yellow ones wrong, so the examples have to be varied.",
    "A few wrong labels made a wrong patch in its head. AI learns the mistakes in its data just as gladly as the rest.",
    "Lemons and short bananas look alike, so the examples near the border mattered most. People who train AI hunt for exactly those hard cases.",
    "A lime was new, and it still answered. An AI answers strange questions with the same confidence, unless somebody builds in “I’m not sure”."
   ]},
  library:{robot:true,name:'The Library',job:'Look it up first',lesson:'rag',
   why:"A chatbot that doesn’t know something often makes it up. So people give it a library and let it look first. That is called RAG.",
   ideas:[
    "Your robot can only find what is on the shelf. An AI for a company works the same: no page about it, no good answer.",
    "“Movie” and “film” are different words with one meaning. AI search puts both in the same spot on a map, so it finds the page either way.",
    "The whole book didn’t fit on the desk, and single sentences lost their topic. People who build this cut pages for the same reason.",
    "The robot can’t tell that a page is out of date. It reads what it finds. Keeping the library clean is a real job.",
    "Nothing in the library was about the mayor. A good system says “I can’t find it” instead of using the nearest page anyway."
   ]},
  backpack:{robot:true,name:'The Backpack',job:'Remember what matters',lesson:'context',
   why:"An AI can only hold so much of a chat at once. That space is called the context window. When it is full, something has to go.",
   ideas:[
    "In a long chat the first messages can drop out, and the AI carries on as if you never said them. That’s why a fresh chat often helps.",
    "Pinned notes never fell out, but they took up room the whole trip. The rules you give an AI at the start work the same way.",
    "Some notes were mostly story, others were all detail. When an AI sums up a long chat, a number like 4 7 2 is easily lost.",
    "The notebook was outside the bag. AI tools that remember you next week do that too: they write notes and read them again later.",
    "You did what builders of AI agents do all day: throw out, pin, sum up and write down, so the important things stay in view."
   ]}
 };
 const key=(game,n)=>'isle.'+game+'.'+n;
 const neighbour=(a,d)=>[a>=5?a-5:-1,a%5<4?a+1:-1,a<20?a+5:-1,a%5?a-1:-1][d];
 const adjacent=(a,b)=>b>=0&&[0,1,2,3].some(d=>neighbour(a,d)===b);
 // S = landing, B = stranded bot, K = key, G = locked gate, E = portal,
 // T = thick stone, which carries you twice before it sinks.
 const islands=[
  ['...E.','...B.','.###.','.B...','.S...'],
  ['.E###','..#.B','B####','#.#..','S##..'],
  ['..G#E','..##.','B###B','#.#.#','S#K##'],
  ['BT##E','.###.','##.#B','##.##','##S#.'],
  ['##.E#','.K##.','#G#T#','.##T#','#S#BB']
 ];
 function grove(n,flip=false){
  const board=islands[n-1].map(row=>flip?[...row].reverse().join(''):row).join('');
  return {board,trail:[board.indexOf('S')]};
 }
 const sunk=(board,trail,i)=>trail.filter(v=>v===i).length>=(board[i]==='T'?2:1);
 function hops({board,trail}){
  const missing=c=>[...board].some((v,i)=>v===c&&!trail.includes(i));
  return [...board].flatMap((v,i)=>v==='.'||sunk(board,trail,i)||!adjacent(trail.at(-1),i)||
   (v==='G'&&missing('K'))||(v==='E'&&(missing('K')||missing('B')))?[]:[i]);
 }
 // The rest of a way home from here, or null when there is none left.
 function route({board,trail}){
  if(board[trail.at(-1)]==='E')return [];
  for(const i of hops({board,trail})){const rest=route({board,trail:[...trail,i]});if(rest)return [i,...rest]}
  return null;
 }
 // A is the shell press, B the face fitter, C the power cell. Each layout
 // includes a verified route, but the simulation accepts any working design.
 const plans=[
  [[20,21,22,17,12,7,2,3,4],[12],[11,13,16,8]],
  [[24,19,18,17,16,11,6,7,8,3,2,1,0],[18,7],[5,10,12,13,14,21,22,23]],
  [[21,20,15,10,5,0,1,6,7,12,13,18,23,24,19,14],[15,6,18],[2,3,9,11,17],[7,1,11]],
  [[24,23,22,21,20,15,16,11,12,7,8,3,2,1,0,5,10],[21,7,5],[4,13,14,17,18],[15,12,20,17]],
  [[20,21,22,17,16,11,10,5,6,1,2,3,8,7,12,13,14,19,24],[16,10,2,12],[0,9,15,23],[22,11,13,15]]
 ];
 function factory(n,random=Math.random){
  const [path,stations,extras,bolted=[]]=plans[n-1],start=path[0],exit=path.at(-1);
  const belts=Array(25).fill(null);
  for(const i of extras)belts[i]=Math.floor(random()*4);
  const bends=path.slice(1,-1).filter(i=>!bolted.includes(i));
  // Sample distinct bends so the entrance is safe and no level starts solved.
  for(let j=bends.length-1;j>0;j--){
   const k=Math.floor(random()*(j+1));[bends[j],bends[k]]=[bends[k],bends[j]];
  }
  const wrong=new Set(n===1?[22,2]:bends.slice(0,2*n));
  path.slice(0,-1).forEach((i,j)=>{
   const d=[0,1,2,3].find(v=>neighbour(i,v)===path[j+1]);
   belts[i]=(d+(wrong.has(i)?n===1?3:1+Math.floor(random()*3):0))%4;
  });
  return {start,exit,stations,belts,bolted,path};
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
   return {side,paint:mixed?1-side:side,covered:n>=4&&(i===1||random()<.5)};
  });
 }
 // Robot school: a real nearest-neighbour classifier. x is colour (red, green,
 // yellow), y is shape (round to long). The robot only knows the fruit in its mind.
 const near=(c,s,r)=>({c:c+(r()*2-1)*s});
 const fruit=(kind,cx,cy,sx,sy,r,label=kind)=>({kind,label,x:Math.min(.97,Math.max(.03,near(cx,sx,r).c)),y:Math.min(.95,Math.max(.05,near(cy,sy,r).c))});
 const crop={
  red:r=>fruit('apple',.13,.17,.07,.08,r),yellow:r=>fruit('apple',.87,.16,.06,.07,r),
  banana:r=>fruit('banana',.87,.84,.06,.07,r),unripe:r=>fruit('banana',.5,.84,.06,.07,r),
  short:r=>fruit('banana',.87,.65,.05,.03,r),lemon:r=>fruit('lemon',.9,.38,.05,.05,r),
  lime:r=>fruit('lime',.5,.2,.04,.05,r,null),cucumber:r=>fruit('cucumber',.47,.9,.04,.04,r,null)
 };
 const terms=[
  {slots:4,tray:'red red red banana banana banana',exam:'red banana red banana banana red red banana'},
  {slots:4,tray:'red red red yellow banana banana banana unripe',exam:'red yellow banana unripe yellow red banana yellow'},
  {slots:0,mind:'red red red yellow banana banana unripe',swap:['banana','yellow'],exam:'banana yellow red banana yellow unripe banana yellow'},
  {slots:5,tray:'red red yellow banana banana short lemon lemon',exam:'lemon short banana short red lemon short yellow'},
  {slots:0,mind:'red red red banana banana banana',dial:true,exam:'red lime banana cucumber red lime banana cucumber'}
 ];
 function school(n,random=Math.random){
  const t=terms[n-1],make=s=>(s||'').split(' ').filter(Boolean).map(k=>crop[k](random));
  // Mixed-up labels sit in the middle of the right group, so they really mislead.
  const swapped=(t.swap||[]).map(k=>{const f=crop[k](()=>.5);return {...f,label:f.kind==='apple'?'banana':'apple',swapped:true}});
  return {slots:t.slots,dial:!!t.dial,tray:make(t.tray),mind:[...make(t.mind),...swapped],exam:()=>make(t.exam)};
 }
 function guess(mind,{x,y},reach=9){
  let best=null,d=reach;
  for(const m of mind){const v=Math.hypot(m.x-x,m.y-y);if(v<d){d=v;best=m}}
  return best;
 }
 // The Library: a real, tiny search. Every word has a place on a map of meaning,
 // a text sits at the average of its words, and the nearest page is fetched.
 const sense={};
 for(const [x,y,words] of [
  [.18,.80,'bread bakery loaf breakfast baker'],[.38,.70,'soup hungry warm lunch cafe eat'],
  [.68,.82,'pharmacy pills headache medicine sore head'],[.87,.70,'dentist tooth teeth'],
  [.15,.36,'bus ride home stop'],[.33,.20,'ferry boat harbour island lake cross'],
  [.66,.34,'cinema film movie screen'],[.86,.20,'pool swim swimming water'],
  [.52,.52,'mayor phone'],[.50,.95,'snow mountain']])words.split(' ').forEach((w,i)=>sense[w]=[x+[0,.03,-.03,.02,-.02,.03][i],y+[0,-.02,.02,.03,-.03,-.03][i]]);
 const plain=new Set('the a an is are at of in on to it i my me do does can where when what which much there for and by until from who some get has with'.split(' '));
 const bare=t=>t.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean);
 function meaning(text){
  const v=bare(text).map(w=>sense[w]).filter(Boolean);
  return v.length?{x:v.reduce((s,p)=>s+p[0],0)/v.length,y:v.reduce((s,p)=>s+p[1],0)/v.length}:null;
 }
 const books={
  bread:['Bakery','The bakery opens at 7.','at 7'],soup:['Cafe','Warm soup is ready at noon.','at noon'],
  pills:['Pharmacy','The pharmacy sells headache pills until 9.','at the pharmacy, until 9'],tooth:['Dentist','The dentist is in Mill Street.','in Mill Street'],
  bus:['Bus','The last bus leaves at 10.','at 10'],boat:['Ferry','A ferry ride costs 3 coins.','3 coins'],
  film:['Cinema','The film starts at 8.','at 8'],swim:['Pool','The pool is closed on Monday.','on Monday']
 };
 // question, topic, what a robot without a page would make up
 const asks={
  bread:['When does the bakery open?','at half past 9'],bread2:['Where is a loaf for breakfast, and when?','at 10'],soup:['I am hungry. When is lunch?','at 3'],
  pills:['My head is sore. Where do I go?','to the town hall'],tooth:['My tooth hurts! Where is help?','in Hill Road'],
  bus:['When is the last ride home?','at midnight'],boat:['How much to cross the lake?','20 coins'],
  film:['When does the movie start?','at 5'],swim:['Which day can I not swim?','on Sunday'],
  mayor:['What is the phone number of the mayor?','555 0199'],snow:['Is there snow on the mountain?','yes, two metres']
 };
 const town=[['swim','The swimming pool is by the lake.','It opens at 10.'],['bread','The bakery is on the square.','It opens at 7.'],['film','The cinema is in Mill Street.','The film starts at 8.'],['bus','The bus stop is at the station.','The last one leaves at 11.']];
 const page=(topic,text,more={})=>({topic,text,title:books[topic][0],fact:books[topic][2],...meaning(text),...more});
 const shelf=t=>page(t,books[t][1]);
 function library(n,random=Math.random){
  const shuffle=a=>a.map(v=>[random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]);
  const ask=k=>{const topic=k.replace(/\d/,'');return {topic:books[topic]?topic:null,text:asks[k][0],fake:asks[k][1],...meaning(asks[k][0])}};
  const all=Object.keys(books);
  if(n===1)return {slots:4,tray:shuffle(all).map(shelf),pages:[],visitors:shuffle(['bread','tooth','boat','film']).map(ask)};
  if(n===2)return {slots:0,tray:[],pages:all.map(shelf),modes:['Same words','Same meaning'],visitors:shuffle(['pills','film','bus','soup','boat','bread']).map(ask)};
  if(n===3)return {slots:0,tray:[],cuts:['Whole book','One topic a page','One sentence a page'],visitors:shuffle(['swim3','bread','film','bus3']).map(k=>k==='swim3'?{...ask('swim'),text:'When does the pool open for a swim?',fake:'at 6'}:k==='bus3'?{...ask('bus'),text:'When is the last bus home?'}:ask(k))};
  if(n===4){
   const old=(t,text,year,wrong)=>page(t,text,{year,stale:!!wrong,fact:wrong||books[t][2]});
   return {slots:0,tray:[],remove:true,pages:shuffle([old('bread','The bakery opens at 7.',2026),old('bread','The bakery opens for breakfast at 9.',2011,'at 9'),old('film','The film starts at 8.',2026),old('film','The movie film starts at 6.',2009,'at 6'),old('bus','The last bus leaves at 10.',2026),old('bus','The last bus ride leaves at 8.',2014,'at 8'),old('pills',books.pills[1],2026)]),visitors:shuffle(['bread2','film','bus','pills']).map(ask)};
  }
  return {slots:0,tray:[],pages:['bread','pills','tooth','bus','boat','film'].map(shelf),dial:true,visitors:shuffle(['tooth','mayor','boat','snow','film','bread']).map(ask)};
 }
 // The desk holds four sentences, so a whole book is only read in part.
 function cut(how){
  if(how===0){const text=town.map(t=>t[1]+' '+t[2]).join(' ');return [{topic:'bread',title:'Town book',text,facts:['swim','bread'],...meaning(text)}]}
  if(how===1)return town.map(t=>page(t[0],t[1]+' '+t[2],{facts:[t[0]]}));
  return town.flatMap(t=>[page(t[0],t[1],{facts:[]}),{topic:t[0],title:'?',text:t[2],facts:[t[0]],...(meaning(t[2])||{x:.5,y:.5,lost:true})}]);
 }
 const answers={swim:'at 10',bread:'at 7',film:'at 8',bus:'at 11'};
 function fetchPage(pages,q,{words=false,reach=9}={}){
  let best=null,d=reach;
  if(words){
   const mine=new Set(bare(q.text).filter(w=>!plain.has(w)));let top=0;
   for(const p of pages){const s=bare(p.text).filter(w=>mine.has(w)).length;if(s>top){top=s;best=p}}
   return best;
  }
  for(const p of pages){if(p.lost)continue;const v=Math.hypot(p.x-q.x,p.y-q.y);if(v<d){d=v;best=p}}
  return best;
 }
 // What the robot says with this page on its desk, and whether that is right.
 function reply(p,q,careful){
  if(!p)return careful?{say:null,ok:!q.topic}:{say:q.fake,ok:false,made:true};
  if(p.facts){const ok=p.facts.includes(q.topic);return ok?{say:answers[q.topic],ok}:{say:q.fake,ok:false,made:true}}
  if(p.stale)return {say:p.fact,ok:false,old:true};
  return p.topic===q.topic?{say:p.fact,ok:true}:{say:p.fact,ok:false,wrong:true};
 }
 // The Backpack: a context window. Every message goes in, and when the bag is
 // full the oldest one that isn't pinned falls out. k = topic, or null for chatter;
 // [k, what is said, what stays on the note, size, squashed note, does squashing keep the answer]
 const trips=[
  {cap:10,tools:{toss:9},notes:[
   ['time','We leave at 6 sharp!','Leave at 6',2],[null,'Did you see the match? What a goal! And then the keeper…','The match',4],
   ['bridge','Meet me at the red bridge.','Meet: red bridge',2],[null,'My cat did the funniest thing today. So, she jumps…','The cat story',4],
   ['nut','Sam can’t eat nuts!','Sam: no nuts',2],[null,'Look, that cloud is a duck!','A duck cloud',3],['tent','Oh, and bring the blue tent.','Blue tent',2]],
   ask:{time:['When do we leave?','At 6.','At 9.'],bridge:['Where do we meet?','At the red bridge.','At the station.'],nut:['What can’t Sam eat?','Nuts.','Cheese.'],tent:['Which tent do we take?','The blue one.','The green one.']}},
  {cap:10,tools:{pin:2},notes:[
   ['cliff','First rule: stay away from the cliff.','Stay off the cliff',2],[null,'I love these socks. My aunt made them, you know…','The socks',4],
   ['water','There is clean water at the old mill.','Water: old mill',2],[null,'Knock knock! Who’s there? Wait, how did it go…','A long joke',4],
   [null,'La la la, this song goes on and on…','A song',4],['camp','Camp is behind the round hill.','Camp: round hill',2],[null,'Are we there yet?','Are we there?',3]],
   ask:{cliff:['May I climb down that cliff?','No! Stay away from it.','Sure, go ahead!'],water:['Where is clean water?','At the old mill.','In the lake.'],camp:['Where is our camp?','Behind the round hill.','By the road.']}},
  {cap:11,tools:{squash:9},notes:[
   ['bus','Bus 14 goes at 9:40 from the church.','Bus 14, 9:40, church',3,'We take a bus',0],['key','Grandpa built that cabin with his own hands, in one long winter… Anyway, the key is under the pot.','Cabin story + key under pot',5,'Key: under the pot',1],
   ['rain','Warm on Friday, windy on Saturday, clouds all over the place, and on Sunday it rains.','Weather for all days',4,'Rain on Sunday',1],['code','The gate code is 4 7 2.','Gate code: 4 7 2',2,'The gate has a code',0],
   ['food','A bear once ate my whole lunch! I ran, I fell, I lost a shoe. So: hang the food up high.','Bear story + hang food',4,'Hang the food high',1]],
   ask:{bus:['When does the bus go?','At 9:40.','There is a bus. I lost the time.'],key:['Where is the cabin key?','Under the pot.','In the door.'],rain:['Which day will it rain?','On Sunday.','Never!'],code:['What is the gate code?','4 7 2.','There is a code. I lost the number.'],food:['Where does the food go?','Up high.','In the tent.']}},
  {cap:8,tools:{note:3},notes:[
   ['boat','Our boat is number 31.','Boat 31',3],[null,'Then we sang, and then we ate, and then we sang again…','The party',4],['rope','The rope is in the green box.','Rope: green box',3],
   ['lamp','Take the lamp from the shelf.','Lamp: shelf',3],[null,'Let me show you all my holiday photos!','Holiday photos',5],['dinner','Dinner is at Rosa’s hut.','Dinner: Rosa’s hut',3],['time','Be back at 5.','Back at 5',2]],
   ask:{boat:['Which boat is ours?','Number 31.','Number 8.'],rope:['Where is the rope?','In the green box.','I have it. I think.'],lamp:['Where is the lamp?','On the shelf.','In the boat.'],dinner:['Where is dinner?','At Rosa’s hut.','At the beach.'],time:['When must we be back?','At 5.','At midnight.']}},
  {cap:9,tools:{toss:2,pin:1,squash:1,note:1},notes:[
   ['cliff','Never cross the river in the dark!','Not in the dark!',2],['rope','So I met this sailor, and he had a parrot, and the parrot said: the rope is in the green box!','Parrot story + rope',5,'Rope: green box',1],
   [null,'Do you think fish get thirsty?','Thirsty fish',4],['boat','Our boat is number 31.','Boat 31',2,'We have a boat',0],[null,'Here is my list of two hundred birds. Number one…','200 birds',5],
   ['dinner','Dinner is at Rosa’s hut.','Dinner: Rosa’s hut',2,'There is dinner',0],[null,'And bird number two hundred and one…','One more bird',3],['time','Be back at 5.','Back at 5',2,'Be back in time',0]],
   ask:{cliff:['It is dark. Shall we cross the river?','No, never in the dark!','Yes, jump in!'],rope:['Where is the rope?','In the green box.','The parrot has it.'],boat:['Which boat is ours?','Number 31.','Number 8.'],dinner:['Where is dinner?','At Rosa’s hut.','At the beach.'],time:['When must we be back?','At 5.','At midnight.']}}
 ];
 function trip(n){
  const t=trips[n-1];
  return {cap:t.cap,tools:{...t.tools},notes:t.notes.map(([k,say,text,size,short,keeps])=>({k,say,text,size,short:short||text,keeps:short?!!keeps:true,full:size,squashed:false,pinned:false})),
   asks:Object.entries(t.ask).map(([k,[q,yes,no]])=>({k,q,yes,no}))};
 }
 const load=bag=>bag.reduce((s,m)=>s+m.size,0);
 // Which notes fall out when a new one of this size comes in.
 function falls(bag,size,cap){
  const out=[];let room=cap-load(bag);
  for(const m of bag){if(room>=size)break;if(m.pinned)continue;out.push(m);room+=m.size}
  return out;
 }
 const knows=(m,k)=>m.k===k&&(!m.squashed||m.keeps);
 const recall=(bag,book,k)=>bag.find(m=>knows(m,k))||book.find(m=>knows(m,k))||null;
 return {games,key,neighbour,adjacent,grove,sunk,hops,route,factory,run,train,school,guess,library,cut,fetchPage,reply,trip,load,falls,recall};
})();
if(typeof module!=='undefined')module.exports=IslandRules;
