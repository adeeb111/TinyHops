// The way through the course: one stop per lesson. Every stop is open.
// Each lesson starts with a question that you may have had yourself, and one line about what you will do.
const HOOK={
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
MINS={clip:420,whatai:680,learns:625,neural:707,words:573,models:899,delegate:355,verify:336,safety:353,career:355,breakin:535,banks:540,aisec:713,mind:454,values:455,rag:628,prompts:1252,context:946,evals:1021,gpt:846,gptsys:879,gemini:873,serving:851,open:677,small:470,paper:770,tinyown:577,bigown:618,yours:972,diffusion:374,voice:183,search:311,stream:237,forget:270,belief:250,langs:956,api:382,agentic:743,tools:292,agents:280,skills:839,memory:572,mcpwire:311,higgs:238,code:387,frames:294,studio:242,made:232,anatomy:408,adeebometer:205,pdfbrick:206,veraxfer:219,scenebrick:250,lifethrift:211,topogram:224,mindbot:340,doors:299},
// words read at 180 a minute, and a little time for each exercise
minOf=id=>Math.max(2,Math.round((MINS[id]||400)/180+.35*(PARTS[id]?.length||5))),
PWHO=['nadia','omar','bot','june','tom','ines'],POFF=[0,46,66,46,0,-46,-66,-46],

TRAIL=({st,done,ic,bar,HP,goal})=>{
 const S=st,T=id=>MODS.find(m=>m.id==id).t,went=id=>(PARTS[id]||[]).filter((_,i)=>S().part[id+'.'+i]).length,begun=()=>Object.keys(S().part).length||Object.keys(S().best).length,
 // where you are: the lesson you left open, or the first one you haven't finished
 cur=()=>{let l='';try{l=localStorage.getItem('at-last')||''}catch(e){}return ORDER.includes(l)&&!done(l)?l:ORDER.find(x=>!done(x))},
 // something to do at the end of each part of the way
 treat=u=>{for(const l of u[2]){const c=CASEOF(l);if(c)return['#fix-'+c.id,'Repair it: '+c.t,S().fix[c.id]]}for(const l of u[2])if(LABF[l])return['#way-'+LABF[l],LABX[LABF[l]][0],S().part['way.'+LABF[l]]];return u[3]=='image'||u[3]=='compass'?['#way-net','Train a network',S().part['way.net']]:u[3]=='shield-check'||u[3]=='shield-alert'?['#play-scam','Scam or safe?',S().game.scam]:u[3]=='building-2'?['#way-plan','Design challenges',S().part['way.plan']]:null},LABF={rag:'raglab',agents:'build',small:'models',gpt:'net',tinyown:'net'},
 link=(a,b,on)=>`<svg class="lk" viewBox="0 0 320 34" aria-hidden="true"><path d="M${160+a} 2C${160+a} 20 ${160+b} 14 ${160+b} 32" class="${on?'on':''}"/></svg>`,
 card=(id,n,k)=>{const g=went(id),N=PARTS[id].length;return `<div class="hcd"><p class="sm">Lesson ${n} · ${minOf(id)} minutes</p><h3>${HOOK[id][0]}</h3><p>${HOOK[id][1]}</p>${g?bar(g/N*100):''}<a class="btn" href="#learn-${id}">${done(id)?'Do it again':g?'Continue':'Start'}</a></div>`},
 stop=(id,i,c,open,prev)=>{const x=POFF[i%8],n=ORDER.indexOf(id)+1,d=done(id),is=id==c,g=went(id)/PARTS[id].length,big=Math.abs(x)==66,R=2*Math.PI*40;
  return `${i?link(prev,x,d||is):''}<li class="${d?'dn2':is?'cu':''}${open?' op':''}" id="hop-${id}" style="--x:${x}px"><button type="button" data-hop="${id}" aria-expanded="${!!open}" aria-label="Lesson ${n}: ${HOOK[id][0]}${d?', done':is?', next':''}"><svg class="rg" viewBox="0 0 88 88" aria-hidden="true"><circle cx="44" cy="44" r="40"/>${g&&!d?`<circle cx="44" cy="44" r="40" class="g" stroke-dasharray="${g*R} ${R}" transform="rotate(-90 44 44)"/>`:''}</svg><span class="nd">${d?ic('ok'):lic(id)}</span></button>${big?`<svg class="vz who" viewBox="0 0 70 84" aria-hidden="true" style="${x>0?'left':'right'}:calc(50% - 150px)">${CH(35,78,PWHO[n%6],is?'ok':'ok',x>0?3:-3,1.15)}</svg>`:''}${open?card(id,n,is):`<p class="hl">${HOOK[id][0]}</p>`}</li>`},
 unit=(t,u,k,c,op)=>{const L=u[2];let i=0,p=0;const T0=treat(u),x=POFF[L.length%8];return `<section class="un" aria-label="${u[0]}"><div class="ub"><p>${TRACKS[t][0]}, part ${k+1} of ${TRACKS[t][4].length}</p><h2>${u[0].split(':')[0]}</h2></div><ol>${L.map(id=>{const h=stop(id,i,c,id==op,p);p=POFF[i%8];i++;return h}).join('')}${T0?`${link(p,x,0)}<li class="tr ${T0[2]?'dn2':''}" style="--x:${x}px"><a href="${T0[0]}" aria-label="${VE(T0[1])}"><span class="nd">${IC(T0[0].startsWith('#fix')?XI.bug:XI.lab)}</span></a><p class="hl">${VE(T0[1])}</p></li>`:''}</ol></section>`},
 // the last step: the exams, for people who want the certificate
 exams=()=>fold(ic('exam'),'Claude exam prep','The last step, if you want the certificate',`<ul class="mods">${EXAMS.map((e,i)=>row('#exam-'+i,ic(S().best['exam-'+e[1]]>=70?'ok':'exam'),e[0].replace(', ',': '),'For '+e[4].toLowerCase())).join('')}</ul>`),
 path=(op)=>{const c=cur(),ct=c?trackOf(c):0,ot=op?trackOf(op):ct;return `<div class="trl">${TRACKS.map((t,i)=>{const L=t[4].flatMap(u=>u[2]),k=L.filter(done).length;if(i==ct)return `<div class="tk now">${t[4].map((u,k)=>unit(i,u,k,c,op===undefined?c:op)).join('')}</div>`;return `<details class="tk" data-t="${i}" ${i==ct||i==ot?'open':''}><summary>${IC(t[2])}<span><strong>${t[0]}</strong><span class="sm mute">${k?`${k} of ${L.length} lessons done`:L.length+' lessons'}</span></span></summary>${t[4].map((u,k)=>unit(i,u,k,c,op===undefined?c:op)).join('')}</details>`}).join('')}${exams()}</div>`},
 // under the welcome: what a lesson is like, what you get out of it, and how hard it is
 LEVEL=[['Easy',1],['Easy',1],['Some thinking',2],['The hardest part',3],['Easy',1]],
 more=()=>{const M=ORDER.map(minOf),st=[[`${CH(30,84,'june','hm',3,1.1)}<rect x="56" y="22" width="52" height="30" rx="9" class="bub"/><path d="M66 32h32M66 41h20" class="dl t"/>`,'A small problem','Somebody is stuck at work.'],[`<path d="M22 60H98" class="dl"/><circle cx="66" cy="60" r="12" class="c1"/><rect x="22" y="22" width="22" height="16" rx="4" class="c3"/><rect x="50" y="22" width="22" height="16" rx="4" class="c3"/><rect x="78" y="22" width="20" height="16" rx="4" class="mc0"/>`,'You try it','Move something and see what happens.'],[`${[0,1,2].map(i=>`<rect x="22" y="${16+i*24}" width="76" height="18" rx="6" class="${i==1?'c4':'mc0'}"/>`).join('')}<path d="M54 49l5 5 9-10" class="ckw"/>`,'You check yourself','A few quick questions at the end.']];
  return `<div class="inf"><h2>How a lesson works</h2><ol class="stp">${st.map(s=>`<li><svg class="vz" viewBox="0 0 120 92" aria-hidden="true">${s[0]}</svg><p><strong>${s[1]}</strong><span class="sm mute">${s[2]}</span></p></li>`).join('')}</ol>
  <h2>What you can do afterwards</h2><ul class="tick">${['Explain to a friend how a chatbot writes its answers','Spot an answer that is made up','Let an AI answer from your own documents','Build a tiny model, and an agent that stays in line'].map(t=>`<li class="ok">${IC('circle-check')}<span>${t}</span></li>`).join('')}</ul>
  <h2>How hard is it?</h2><p>You need no maths and no code to start. A lesson takes ${Math.min(...M)} to ${Math.max(...M)} minutes.</p><ul class="lvh">${TRACKS.map((t,i)=>`<li><span>${IC(t[2])}<strong>${t[0]}</strong></span><span class="lvb" aria-hidden="true">${[1,2,3].map(k=>`<i class="${k<=LEVEL[i][1]?'on':''}"></i>`).join('')}</span><span class="sm mute">${LEVEL[i][0]}, ${t[4].flatMap(u=>u[2]).length} lessons</span></li>`).join('')}</ul></div>`},
 hero=()=>`<section class="wel"><div class="w"><svg class="vz" viewBox="0 0 320 132" aria-hidden="true"><path d="M44 112Q84 20 124 112M124 112Q174 -6 224 112" class="hp"/><path d="M16 113H304" class="hg"/>${CH(44,112,'nadia','ok',4,1.05)}${CH(268,112,'bot','ok',-4,1.25)}<g class="pkt"><rect x="-8" y="-8" width="16" height="16" rx="4"/></g></svg><p class="sm mute">Small steps. Big understanding.</p><h1 tabindex="-1">AI isn't magic.<br>Come see how it works.</h1><p>Learn by playing and building. You need no experience.</p><a class="btn big" href="#learn-${cur()}">${begun()?`Continue lesson ${ORDER.indexOf(cur())+1}`:'Start your first lesson'}</a><p class="sm mute">${begun()?HOOK[cur()][0]:`Free. ${minOf(ORDER[0])} minutes. Nothing is locked.`}</p><div class="door"><h2>Your journey starts here</h2><ul>${[['#home-'+ORDER[0],'g1','grn','lightbulb','Understand AI','Start with the basics'],['#play','b1','blue',XI.lab,'Experiment with AI','Learn by doing'],['#home-langs','a1','amb','blocks','Build with AI','Create something useful'],['#home-made','t1','teal','hammer','Real projects','Six apps, made and maintained with AI']].map(d=>`<li><a href="${d[0]}"><span class="di" style="background:var(--${d[1]});color:var(--${d[2]})">${IC(d[3])}</span><span><strong>${d[4]}</strong><span class="sm mute">${d[5]}</span></span>${ic('next')}</a></li>`).join('')}</ul></div>${more()}</div></section>`,
 home=(el,op)=>{const x=op===null?null:ORDER.includes(op)?op:undefined;if(!ORDER.some(done)&&op===undefined){el.onclick=null;el.innerHTML=hero();return}el.innerHTML=`<h1 class="vh" tabindex="-1">Your path</h1><section class="trs"><div class="w"><a class="far" href="#you"><span><strong>${ORDER.filter(done).length} of ${ORDER.length}</strong> lessons done</span>${bar(ORDER.filter(done).length/ORDER.length*100)}</a>${path(x)}</div></section>`;el.onclick=e=>{const b=e.target.closest('[data-hop]');if(!b)return;const id=b.dataset.hop,o=b.getAttribute('aria-expanded')=='true',y=b.getBoundingClientRect().top,keep=[...el.querySelectorAll('.tk')].map(d=>d.open);home(el,o?null:id);el.querySelectorAll('.tk').forEach((d,i)=>d.open=keep[i]);const n=el.querySelector('#hop-'+id+' button');scrollBy({top:n.getBoundingClientRect().top-y,behavior:'instant'});n.focus({preventScroll:true})}},
 go=(el,id)=>{const n=el.querySelector('#hop-'+(id||cur()));if(n){const r=n.getBoundingClientRect();if(r.bottom>innerHeight-120||r.top<0)scrollBy({top:r.top-innerHeight*.25,behavior:'instant'})}},
 // Learn: everything there is, for people who look for something
 rowL=id=>`<li data-f="${(T(id)+' '+HOOK[id][0]+' '+HOOK[id][1]).toLowerCase().replace(/"/g,'')}"><a href="#learn-${id}">${lic(id)}<span><strong>${HOOK[id][0]}</strong><span class="sm mute">${T(id)} · ${minOf(id)} min</span></span>${done(id)?ic('ok'):ic('next')}</a></li>`,
 row=(h,i,t,s)=>`<li><a href="${h}">${i}<span><strong>${t}</strong><span class="sm mute">${s}</span></span>${ic('next')}</a></li>`,
 fold=(i,t,s,b,o)=>`<details class="tk" ${o?'open':''}><summary>${i}<span><strong>${t}</strong><span class="sm mute">${s}</span></span></summary>${b}</details>`,
 learn=()=>`<section class="lib"><div class="w"><h1 tabindex="-1">What do you want to know?</h1><input type="text" id="lf" placeholder="Try: agent, bank, picture" aria-label="Search the lessons" autocomplete="off"><p id="lm" class="mute" role="status" hidden></p><div class="fds">${TRACKS.map((t,i)=>fold(IC(t[2]),t[0],t[1]+', '+t[4].flatMap(u=>u[2]).length+' lessons',`<ul class="mods">${t[4].flatMap(u=>u[2]).map(rowL).join('')}</ul>`)).join('')}${exams()}</div><h2 class="lh">Or take a shortcut</h2><div class="fds">${fold(IC(XI.map||'compass'),'Only what you need','A short way for one goal',HP.pathList())}${fold(ic('find'),'Look something up','Words, papers and projects',`<ul class="mods">${row('#words',ic('find'),'Word list','Every term in one sentence')}${row('#way-papers',ic('book'),'Four papers that changed AI','As pictures')}${row('#learn-repos',ic('book'),'Projects to study','Open code on GitHub')}${row('#survive',ic('shield'),'Something feels wrong?','What to do when it may be a scam')}</ul>`)}</div></div></section>`,
 learnRun=el=>{const i=el.querySelector('#lf'),m=el.querySelector('#lm');i.oninput=()=>{const q=i.value.toLowerCase().trim();let n=0;el.querySelectorAll('.fds>.tk').forEach(d=>{const L=[...d.querySelectorAll('li[data-f]')];let k=0;L.forEach(x=>{const y=!q||q.split(/\s+/).every(w=>x.dataset.f.includes(w));x.hidden=!y;k+=y});n+=q?k:0;d.hidden=!!q&&!k;d.open=!!q&&k>0});m.hidden=!q;m.innerHTML=q?n?`${n} lesson${n>1?'s':''}`:'No lesson has that word. <a href="#words">Look in the word list</a>':''}},
 // Play: one suggestion, and the rest folded
 play=G=>{const D=k=>S().part['way.'+k],p=['question','raglab','build','inside','net','agent','models','rag','plan'].find(k=>!D(k))||'question',t=LABX[p]||[WAYS[p].t,WAYS[p].d];return{p,t}},
 // You: how far you are, and what is waiting
 you=(due,slips,exam)=>{const n=ORDER.filter(done).length,c=cur(),f=due?['#cards-due',`Repeat ${due} card${due>1?'s':''}`]:slips?['#again',`Practise ${slips} mistake${slips>1?'s':''}`]:c?['#learn-'+c,begun()?`Continue lesson ${ORDER.indexOf(c)+1}`:'Start your first lesson']:['#exam','Take a practice exam'];return `<section class="lib"><div class="w"><h1 tabindex="-1">You</h1><div class="ytop"><svg class="vz" viewBox="0 0 80 92" aria-hidden="true">${CH(40,86,'nadia',n?'ok':'ok',2,1.3)}</svg><div><p><strong>${n} of ${ORDER.length} lessons done</strong></p>${bar(n/ORDER.length*100)}</div></div><p><a class="btn big" href="${f[0]}">${f[1]}</a></p><ul class="mods">${row('#cards',ic('card'),'Memory cards',due?due+' to repeat today':'Nothing to repeat today')}${row('#again',IC(XI.turn),'Your mistakes',slips?slips+' to practise':'None right now')}${row('#progress',IC(XI.level),'Your skill tree','What you know, can use and can fix')}${row('#progress',IC(XI.share),'Save your progress','To a file, or to another phone')}</ul></div></section>`},
 // the end of a hop
 after=(id,ok,n,all,home)=>{const x=HP.nextOf(id);return `<div class="aft"><svg class="vz" viewBox="0 0 320 120" aria-hidden="true"><path d="M60 100Q160 -36 260 100" class="hp"/><path d="M16 101H304" class="hg"/><circle cx="60" cy="101" r="13" class="${ok?'c4':'mc0'}"/><circle cx="260" cy="101" r="13" class="mc0"/>${CH(160,100,PWHO[ORDER.indexOf(id)%6],ok?'ok':'hm',0,1.15)}<g class="pkt ${ok?'one':'no'}"><rect x="-8" y="-8" width="16" height="16" rx="4"/></g></svg><h1 tabindex="-1">${ok?`Lesson ${ORDER.indexOf(id)+1} done`:'Nearly there'}</h1><p>${n} of ${all} right.${ok?'':' You can miss one. Look at the answers below, and try again.'}</p>${ok&&x?`<p class="mute">Next: ${HOOK[x][0]}</p>`:''}<div class="aftb">${ok?`<a class="btn big" href="${x?'#learn-'+x:'#you'}">${x?'Next lesson':'See what you can do'}</a>`:'<button type="button" class="btn big" id="ag">Try again</button>'}${ok?`<a class="qk" href="#home">Back to the path</a>`:x?`<a class="qk" href="#learn-${x}">Go on to the next lesson</a>`:''}</div></div>`};
 return{home,go,learn,learnRun,play,you,after,cur,row,fold}};
// Type "good morning" and follow it, step by step.
LABX.type=['You type "good morning"','Follow a few words from your keyboard to the answer.',(el,done)=>{const d=document.createElement('div');d.className='typ';el.append(d);LAB2.type(d);d.addEventListener('click',()=>{if(/\b9 of 9\b/.test(d.textContent))done()})}];
