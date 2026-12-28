// The way through the course: one stop per lesson. Every stop is open.
// Each lesson starts with a question that you may have had yourself, and one line about what you will do.
const HOOK={
real:['Can you still trust a picture?','Find the mistakes, until there are none left.'],
feeds:['Why does it know what you like?','Build a feed, and watch it get narrower.'],
screen:['Can it use a program like you do?','Let it look, click, and walk into a trap.'],
loops:['Can it work while you sleep?','Give a loop an end, a notebook and a brake.'],
allatonce:['Does it have to write from left to right?','Fill in the blanks, everywhere at once.'],
decide:['Does it always have to talk?','Draw the line between machine and person.'],
singular:['When will the machine overtake us?','Draw the curve on, and see why nobody agrees.'],
hire:['Would you hire an agent?','Staff a small company without going broke.'],
a2a:['Can one agent hire another?','Take a job, ask a question, and bring it to an end.'],
ap2:['May your agent pay while you sleep?','Write a slip that survives a week of traps.'],
agui:['How does an agent show you a picture?','Pack a box of bricks, and keep one thing out.'],
protos:['Which protocol do you need?','Six languages for one concert ticket.'],
onto:['How does it know what nobody told it?','Teach a machine what things are.'],
rules:['Can a machine tell you why?','Build a small reasoning engine from seven rules.'],
cause:['Did it help, or does it only look like it?','Find the cause that hides in the data.'],
rl:['How do you learn without a teacher?','Train a little learner in a maze.'],
easy:['Why does it never arrive?','Three students, one maze, three schools.'],
worldm:['Can a machine try things in its head?','Let it dream, and count the steps it saves.'],
cogarch:['Which parts does a mind need?','Take one out, and see what goes wrong.'],
neurosym:['How do you read a number under a stain?','Let a net and a rule work together.'],
squeeze:['What has guessing to do with understanding?','Press a text together until only the surprises are left.'],
reflect:['How do you open a lock in six tries?','Use what every failure tells you.'],
swarm:['How do ants manage without a boss?','Send out a swarm of little robots.'],
trust:['Does cheating pay?','Let a small society live for fifty generations.'],
shrink:['How much can you cut away?','Take scissors to a trained network.'],
interp:['What is a neuron looking at?','Open the black box, and switch one off.'],
fool:['Can you fool it without anybody noticing?','Push a picture until the machine is wrong.'],
evolve:['Can a solution grow by itself?','Breed a pilot that flies around walls.'],
selfimp:['What if it improves itself?','Two sliders, and very different futures.'],
agi:['What would "general" mean?','Draw the border yourself, and see who passes.'],
limits:['Is there something no computer can know?','Four lines of program that nobody understands.'],
whatai:['Can a computer think?','Try to sort 200 emails a day with rules. See where it breaks.'],
learns:['How does it learn without a teacher?','Turn a knob, look at the mistake, and turn it back a little.'],
neural:['What is inside the "brain"?','A few simple dots, each with its own opinion.'],
words:['How can a computer read words?','It can\'t. It reads numbers. Watch a word become one.'],
models:['Why does it always have an answer?','See how it writes, one piece of a word at a time.'],
delegate:['What should you never give to an AI?','Sort real jobs: hand over, check, or keep.'],
verify:['How do you know it isn\'t lying?','Catch a made-up answer that looks perfect.'],
safety:['Can a stranger give orders to your AI?','Read an email with a trap in it.'],
career:['Will it take your job?','Take a job apart and see which pieces move.'],
breakin:['How do attackers get in?','Follow one break-in from the first email to the end.'],
banks:['How is a bank robbed today?','No masks. Look at the ways that really happen.'],
aisec:['Why does it refuse to build an attack tool?','See AI on both sides of the door.'],
mind:['Does it understand what it says?','A room, a book of rules, and an old argument.'],
values:['Who decides what is right for a machine?','Give it a goal, and watch it take you at your word.'],
rag:['How can it answer from your own papers?','Let it look things up before it speaks.'],
prompts:['Why did it miss the point?','Fix a bad request, one line at a time.'],
context:['Why does it forget what you said?','Look at the small desk where everything has to fit.'],
evals:['Is it better, or does it only sound better?','Write a test, and be surprised.'],
gpt:['How does it know what "it" means?','Watch words look at each other.'],
gptsys:['What does ChatGPT add to the model?','Open the box around it.'],
gemini:['Why ask one expert when you have many?','Send each question to the right one.'],
serving:['How does one model talk to a million people?','Put strangers in the same bus.'],
open:['Can you own a model yourself?','Download one, and read the small print.'],
small:['Can a small model beat a big one?','Pick a job, and find the smallest that can do it.'],
paper:['Which eight people changed everything?','Read the famous paper without the maths.'],
tinyown:['Can you build one yourself?','Yes. A tiny one, in a few lines, right here.'],
bigown:['What does it take to make a ChatGPT?','Follow the road, and look at the bill.'],
yours:['Can you teach it your own job?','Change a few knobs instead of all of them.'],
diffusion:['How does it draw a cat from nothing?','Start with noise, and clean up.'],
voice:['How can it hear you?','Follow your voice through the machine and back.'],
search:['How does a map find the shortest way?','Look for a road without a language model.'],
stream:['Can it learn while it works?','Feed it one example at a time.'],
forget:['Why does it lose old skills?','Teach it something new, and test the old.'],
belief:['How sure is "probably"?','Change your mind by exactly the right amount.'],
langs:['Which programming language should you pick?','See the same small program in several of them.'],
api:['How does an app talk to a model?','Send one letter and open the answer.'],
agentic:['When does a chatbot become an assistant?','Give it hands, a memory and a job.'],
tools:['How does a model press a button?','It can\'t. See who does it for the model.'],
agents:['What stops an AI that keeps going?','Run the loop, and find the brake.'],
skills:['Can one page of text make it an expert?','Write a page, and see the difference.'],
memory:['How does it remember you tomorrow?','Look into its notebook.'],
mcpwire:['One plug for every tool?','Read what goes over the wire.'],
higgs:['Can you make a video by chatting?','Follow one wish through three systems.'],
code:['What does Claude Code read first?','Put the right words in the right file.'],
frames:['What if it crashes halfway?','Pull the plug, and start again without paying twice.'],
clip:['How do you make a video without a camera?','Write a page, take photos of it, and make your own film.'],
made:['Can you make an app if you can\'t code?','See how one person does it, and what goes wrong.'],
anatomy:['What is inside Word and Acrobat?','Open a big app and find six simple parts.'],
adeebometer:['Whose fault is it when the internet is slow?','Break a network, and find the guilty one.'],
pdfbrick:['Where does your contract go when you upload it?','Sign it without sending it anywhere.'],
veraxfer:['Why does a download break at 99 percent?','Cut a file in pieces, and help the slowest one.'],
scenebrick:['How do you catch something that lasts two seconds?','Freeze the screen, and hide a secret for good.'],
lifethrift:['What can you still spend today?','Work it out, down to the last cent.'],
topogram:['How do you turn a thousand lines into one picture?','Find the cable that nobody wrote down.'],
mindbot:['Can it think without a language model?','Take a sentence apart, and knock on the right doors.'],
doors:['Can AI agents look after your apps?','Give each one a job, and keep the last yes.'],
studio:['Could you design all of it?','You choose the parts, and defend them.']},
MINS={real:300,feeds:320,screen:330,loops:340,allatonce:310,decide:320,singular:519,hire:504,a2a:370,ap2:357,agui:327,protos:392,onto:324,rules:331,cause:263,rl:435,easy:270,worldm:354,cogarch:322,neurosym:333,squeeze:361,reflect:281,swarm:298,trust:356,shrink:322,interp:351,fool:346,evolve:325,selfimp:377,agi:306,limits:304,clip:420,whatai:680,learns:625,neural:707,words:573,models:899,delegate:355,verify:336,safety:353,career:355,breakin:535,banks:540,aisec:713,mind:454,values:455,rag:628,prompts:1252,context:946,evals:1021,gpt:846,gptsys:879,gemini:873,serving:851,open:677,small:470,paper:770,tinyown:577,bigown:618,yours:972,diffusion:374,voice:183,search:311,stream:237,forget:270,belief:250,langs:956,api:382,agentic:743,tools:292,agents:280,skills:839,memory:572,mcpwire:411,higgs:238,code:387,frames:294,studio:242,made:232,anatomy:408,adeebometer:205,pdfbrick:206,veraxfer:219,scenebrick:250,lifethrift:211,topogram:224,mindbot:340,doors:299},
// words read at 180 a minute, and a little time for each exercise
minOf=id=>Math.max(2,Math.round((MINS[id]||400)/180+.35*(PARTS[id]?.length||5))),
PWHO=['nadia','omar','bot','june','tom','ines'],

TRAIL=({st,done,ic,bar,HP,goal})=>{
 const S=st,T=id=>MODS.find(m=>m.id==id).t,went=id=>(PARTS[id]||[]).filter((_,i)=>PSEEN(id,i,S())).length,begun=()=>Object.keys(S().part).length||Object.keys(S().best).length,
 // where you are: the lesson you left open, or the first one you haven't finished
 cur=()=>{const b=Quest.bookmark(S());return b.review?undefined:b.id},
 // something to do at the end of each part of the way
 treat=u=>{for(const l of u[2]){const c=CASEOF(l);if(c)return['#fix-'+c.id,'Repair it: '+c.t,S().fix[c.id]]}for(const l of u[2])if(LABF[l])return['#way-'+LABF[l],LABX[LABF[l]][0],S().part['way.'+LABF[l]]];return u[3]=='image'||u[3]=='compass'?['#way-net','Train a network',S().part['way.net']]:u[3]=='building-2'?['#way-plan','Design challenges',S().part['way.plan']]:null},LABF={rag:'raglab',agents:'build',small:'models',gpt:'net',tinyown:'net'},
 card=id=>{
   const page=done(id)?1:partAt(id),href='#learn-'+id+'-'+page;
   return `<div class="hcd stop-card"><p>${HOOK[id][1]}</p>
     <div class="stop-actions"><a class="wing-primary" href="${href}">${done(id)?'Replay':went(id)?'Continue':'Play'} ${IC('arrow-right')}</a>
     ${(S().best[id]||0)>=66?'':`<button class="qk" data-fin="${id}">${done(id)?'Undo finish':'Mark as finished'}</button>`}</div></div>`
 },
 stop=(id,c,open)=>{
   const n=ORDER.indexOf(id)+1,d=done(id),here=id===c;
   return `<li class="route-stop${here?' current':''}${d?' cleared':''}" id="hop-${id}">
    <button type="button" data-hop="${id}" aria-expanded="${open}">
     <span class="stop-num">${d?ic('ok'):n}</span>
     <span><small>${here?'Up next · ':''}${minOf(id)} min · ${PARTS[id].length} scenes</small><strong>${HOOK[id][0]}</strong></span>
     ${IC('arrow-right')}</button>${open?card(id):''}</li>`
 },
 unit=(u,c,op)=>{
   const task=treat(u);
   return `<section class="route-unit"><h3>${u[0]}</h3><ol>${u[2].map(id=>stop(id,c,id===op)).join('')}</ol>
   ${task?`<a class="route-lab" href="${task[0]}">${IC(task[2]?'circle-check':task[0].startsWith('#fix')?XI.bug:XI.lab)}<span>${VE(task[1])}</span>${IC('arrow-right')}</a>`:''}</section>`
 },
 exams=()=>`<a class="wing-foot" href="#exam">${IC('graduation-cap')} Exam concepts for ${Object.keys(COS).length} companies ${IC('arrow-right')}</a>`,
 path=op=>{
   const c=cur(),open=op===undefined?c:op,active=trackOf(open||c||ORDER[0]),total=ORDER.filter(done).length;
   const {href,resume,review}=Quest.bookmark(S());
   const action=`<a class="wing-primary" href="${href}">${review?'Play again':resume?'Continue':'Start lesson'} ${IC('arrow-right')}</a><a href="#you">Progress ${IC('arrow-right')}</a>`;
   return `<div class="wing route-page">
   ${Quest.cover('trail',total+' of '+ORDER.length+' lessons complete','Your path',c?HOOK[c][0]:'All six worlds complete. Pick a lesson to revisit.',action)}
   <div class="wing-row"><h2>Six worlds</h2><a href="#library">${IC('library')} All lessons</a></div>
   <div class="route-list">${TRACKS.map((t,i)=>{
      const list=t[4].flatMap(u=>u[2]),k=list.filter(done).length;
      return `<details class="tk route-world" data-t="${i}" ${i===active?'open':''}>
       <summary><span class="route-art">${Quest.art(i)}</span>
        <span><small>World ${i+1} · ${k} of ${list.length} done</small><strong>${Quest.worlds[i]}</strong>
        ${bar(k/list.length*100)}</span>${IC('arrow-right')}</summary>
       ${t[4].map(u=>unit(u,c,open)).join('')}</details>`
   }).join('')}</div>
   <a class="wing-foot" href="#exam">${IC('graduation-cap')} Exam concepts ${IC('arrow-right')}</a></div>`
 },
 // under the welcome: what a lesson is like, what you get out of it, and how hard it is
 LEVEL=[['Easy',1],['Easy',1],['Some thinking',2],['The hardest part',3],['Deep, but playful',2],['Easy',1]],
 more=()=>{const M=ORDER.map(minOf),st=[[`${CH(30,84,'june','hm',3,1.1)}<rect x="56" y="22" width="52" height="30" rx="9" class="bub"/><path d="M66 32h32M66 41h20" class="dl t"/>`,'A small problem','Somebody is stuck at work.'],[`<path d="M22 60H98" class="dl"/><circle cx="66" cy="60" r="12" class="c1"/><rect x="22" y="22" width="22" height="16" rx="4" class="c3"/><rect x="50" y="22" width="22" height="16" rx="4" class="c3"/><rect x="78" y="22" width="20" height="16" rx="4" class="mc0"/>`,'You try it','Move something and see what happens.'],[`${[0,1,2].map(i=>`<rect x="22" y="${16+i*24}" width="76" height="18" rx="6" class="${i==1?'c4':'mc0'}"/>`).join('')}<path d="M54 49l5 5 9-10" class="ckw"/>`,'Mark it as finished','There are quick questions too, if you like.']];
  return `<div class="inf"><h2>How a lesson works</h2><ol class="stp">${st.map(s=>`<li><svg class="vz" viewBox="0 0 120 92" aria-hidden="true">${s[0]}</svg><p><strong>${s[1]}</strong><span class="sm mute">${s[2]}</span></p></li>`).join('')}</ol>
  <h2>What you can do afterwards</h2><ul class="tick">${['Explain to a friend how a chatbot writes its answers','Spot an answer that is made up','Let an AI answer from your own documents','Build a tiny model, and an agent that stays in line'].map(t=>`<li class="ok">${IC('circle-check')}<span>${t}</span></li>`).join('')}</ul>
  <h2>How hard is it?</h2><p>You need no maths and no code to start. A lesson takes ${Math.min(...M)} to ${Math.max(...M)} minutes.</p><ul class="lvh">${TRACKS.map((t,i)=>`<li><span>${IC(t[2])}<strong>${t[0]}</strong></span><span class="lvb" aria-hidden="true">${[1,2,3].map(k=>`<i class="${k<=LEVEL[i][1]?'on':''}"></i>`).join('')}</span><span class="sm mute">${LEVEL[i][0]}, ${t[4].flatMap(u=>u[2]).length} lessons</span></li>`).join('')}</ul></div>`},
 home=(el,op)=>{
   el.innerHTML=path(ORDER.includes(op)?op:undefined);
   el.onclick=e=>{
     const b=e.target.closest('[data-hop]');
     if(!b)return;
     const y=b.getBoundingClientRect().top,prev=el.querySelector('[data-hop][aria-expanded=true]');
     if(prev){prev.setAttribute('aria-expanded','false');prev.nextElementSibling.remove()}
     if(prev!==b){b.setAttribute('aria-expanded','true');b.insertAdjacentHTML('afterend',card(b.dataset.hop))}
     scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'})
   }
 },
 go=(el,id)=>{if(!id)return;const n=el.querySelector('#hop-'+id);if(n){const r=n.getBoundingClientRect();if(r.bottom>innerHeight-120||r.top<0)scrollBy({top:r.top-innerHeight*.25,behavior:'instant'})}},
 // Learn: everything there is, for people who look for something
 rowL=id=>`<li data-f="${(T(id)+' '+HOOK[id][0]+' '+HOOK[id][1]).toLowerCase().replace(/"/g,'')}"><a href="#learn-${id}">${lic(id)}<span><strong>${HOOK[id][0]}</strong><span class="sm mute">${T(id)} · ${minOf(id)} min</span></span>${done(id)?ic('ok'):ic('next')}</a></li>`,
 row=(h,i,t,s)=>`<li><a href="${h}">${i}<span><strong>${t}</strong><span class="sm mute">${s}</span></span>${ic('next')}</a></li>`,
 fold=(i,t,s,b,o)=>`<details class="tk" ${o?'open':''}><summary>${i}<span><strong>${t}</strong><span class="sm mute">${s}</span></span></summary>${b}</details>`,
 learn=()=>`<section class="lib wing-library"><div class="w"><h1 tabindex="-1">All lessons</h1><div class="study-links"><a href="#home-path">${IC('route')} Your path</a><a href="#play-labs">${IC('flask-conical')} Labs</a><a href="#exam">${IC('graduation-cap')} Exam concepts</a></div><input type="text" id="lf" placeholder="Try: agent, bank, picture" aria-label="Search the lessons" autocomplete="off"><p id="lm" class="mute" role="status" hidden></p><div class="fds">${TRACKS.map((t,i)=>fold(IC(t[2]),t[0],t[1]+', '+t[4].flatMap(u=>u[2]).length+' lessons',`<ul class="mods">${t[4].flatMap(u=>u[2]).map(rowL).join('')}</ul>`)).join('')}${exams()}</div><h2 class="lh">Or take a shortcut</h2><div class="fds">${fold(IC(XI.map||'compass'),'Only what you need','A short way for one goal',HP.pathList())}${fold(ic('find'),'Look something up','Words, papers and projects',`<ul class="mods">${row('#words',ic('find'),'Word list','Every term in one sentence')}${row('#way-papers',ic('book'),'Four papers that changed AI','As pictures')}${row('#learn-repos',ic('book'),'Projects to study','Open code on GitHub')}${row('#survive',ic('shield'),'Something feels wrong?','What to do when it may be a scam')}</ul>`)}</div></div></section>`,
 learnRun=el=>{const i=el.querySelector('#lf'),m=el.querySelector('#lm');i.oninput=()=>{const q=i.value.toLowerCase().trim();let n=0;el.querySelectorAll('.fds>.tk').forEach(d=>{const L=[...d.querySelectorAll('li[data-f]')];let k=0;L.forEach(x=>{const y=!q||q.split(/\s+/).every(w=>x.dataset.f.includes(w));x.hidden=!y;k+=y});n+=q?k:0;d.hidden=!!q&&!k;d.open=!!q&&k>0});m.hidden=!q;m.innerHTML=q?n?`${n} lesson${n>1?'s':''}`:'No lesson has that word. <a href="#words">Look in the word list</a>':''}},
 // Personal progress is derived from the same lesson and island records as Play.
 you=(due,slips)=>{
  const s=S(),me=IslandPlay.myRobot(),{stars,count}=IslandPlay.progress(s);
  const n=ORDER.filter(done).length,b=Quest.bookmark(s),world=trackOf(b.id);
  const next=due?['#cards-due',`${due} memory card${due===1?' is':'s are'} ready to review.`,'Review cards']:
    slips?['#again',`${slips} missed question${slips===1?'':'s'} to try again.`,'Try again']:
    b.review?['#exam','All six worlds complete. Ready for the exam concepts?','Exam concepts']:
    [b.href,`${Quest.worlds[world]} · ${HOOK[b.id][0]}`,b.resume?'Continue':'Start lesson'];
  const actions=`<a class="wing-primary" href="${next[0]}">${next[2]} ${IC('arrow-right')}</a><a href="#play-robot">Your robot ${IC('arrow-right')}</a>`;
  const stat=(href,title,k,max)=>`<a href="${href}"><strong>${k}<small> / ${max}</small></strong><span>${title}</span>${bar(100*k/max)}</a>`;
  const link=(href,icon,title,desc)=>`<a href="${href}"><span>${icon}</span><span><strong>${title}</strong><small>${desc}</small></span>${IC('arrow-right')}</a>`;
  return `<div class="wing personal">
    ${Quest.cover('den','Your journey',`You &amp; ${me.n}`,next[1],actions)}
    <div class="wing-row"><h2>Your progress</h2><a href="#home-path">${IC('route')} Your path</a></div>
    <div class="personal-stats">${stat('#home-path','Lessons',n,ORDER.length)}${stat('#play','Levels',count,30)}${stat('#play','Stars',stars,90)}</div>
    <div class="wing-row"><h2>Practice &amp; review</h2></div>
    <div class="personal-tools">
     ${link('#cards',ic('card'),'Memory cards',due?due+' to review today':'Pick a topic to review')}
     ${link('#again',IC(XI.turn),slips?'Practise '+slips+' mistake'+(slips===1?'':'s'):'Your mistakes',slips?'Try the questions you missed':'Nothing to retry right now')}
     ${link('#progress',IC(XI.level),'Your skill tree','See what you can use and fix')}
     ${link('#progress-copy',IC(XI.save),'Save your progress','Back up or restore a file')}
    </div>
    <a class="wing-foot" href="#exam">${IC('graduation-cap')} Exam concepts ${IC('arrow-right')}</a>
   </div>`
 },
 // the end of a hop
 after=(id,ok,n,all,home)=>{const x=HP.nextOf(id);return `<div class="aft"><svg class="vz" viewBox="0 0 320 120" aria-hidden="true"><path d="M60 100Q160 -36 260 100" class="hp"/><path d="M16 101H304" class="hg"/><circle cx="60" cy="101" r="13" class="${ok?'c4':'mc0'}"/><circle cx="260" cy="101" r="13" class="mc0"/>${CH(160,100,PWHO[ORDER.indexOf(id)%6],ok?'ok':'hm',0,1.15)}<g class="pkt ${ok?'one':'no'}"><rect x="-8" y="-8" width="16" height="16" rx="4"/></g></svg><h1 tabindex="-1">${ok?`Lesson ${ORDER.indexOf(id)+1} done`:'Nearly there'}</h1>${all?`<p>${n} of ${all} right.${ok?'':' You can miss one. Look at the answers below, and try again.'}</p>`:''}${ok&&x?`<p class="mute">Next: ${HOOK[x][0]}</p>`:''}<div class="aftb">${ok?`<a class="btn big" href="${x?'#learn-'+x:'#you'}">${x?'Next lesson':'See what you can do'}</a>`:'<button type="button" class="btn big" id="ag">Try again</button>'}${ok?`<a class="qk" href="#home-${x||id}">Back to the path</a>`:done(id)?(x?`<a class="qk" href="#learn-${x}">Go on to the next lesson</a>`:''):`<button type="button" class="qk" data-fin="${id}">Good enough, mark it as finished</button>`}</div></div>`};
 return{home,go,more,learn,learnRun,you,after,cur,row,fold}};
// Type "good morning" and follow it, step by step.
LABX.type=['You type "good morning"','Follow a few words from your keyboard to the answer.',(el,done)=>{const d=document.createElement('div');d.className='typ';el.append(d);LAB2.type(d);d.addEventListener('click',()=>{if(/\b9 of 9\b/.test(d.textContent))done()})}];
