// Small story beats around the original lesson text. Each spread has a
// concrete problem and an optional prediction whose outcome is explained.
const StoryReader=(()=>{
 const stories={
  "whatai": [
    [
      "The post office opens at eight. At eight past eight, a little metal hand pokes out from under the mail. “A bit of help?”",
      "“My Wi-Fi works. Why did the price go up?”",
      "I nearly sent that one to repairs. The writer needs someone to explain the price, so it belongs in Billing."
    ],
    [
      "Pip underlines the word “bill” in red. Then the very same letter gets a blue line under “down”.",
      "What if we always let “down” win?",
      "“Can you bring my bill down?” would go to repairs. One word can mean two different things."
    ],
    [
      "You put the rulebook back on the shelf and pull out yesterday’s mail. Every envelope has a stamp showing where it went.",
      "What if I stamp every example “Billing”?",
      "Then even “modem offline” gives Billing votes. My counts remember the stamps you gave me, including the wrong ones."
    ],
    [
      "The cart rolls away with the old mail. On the desk sits a single sheet of tally marks.",
      "Can I still sort a letter after the cart leaves?",
      "Yes. This sorter only needs the counts it learned. Those counts are the model."
    ],
    [
      "Pip finds a little wooden box inside a bigger one. There’s a smaller one inside that, too.",
      "Does every AI learn from examples?",
      "A chess program can search ahead using rules a person wrote. It can make clever moves without learning from old games."
    ],
    [
      "A letter arrives from Montreal. Pip reaches for the moving-house stamp before opening the envelope.",
      "What did the envelope actually say?",
      "“I haven’t moved in ten years. My internet stopped this morning.” The city was a shortcut that worked on yesterday’s mail."
    ],
    [
      "The last letter is on the desk. For the first time all morning, you can see the wood beneath it.",
      "Would I spot my own mistake tomorrow?",
      "Only if someone tells me where the letter belonged and I use that correction. Tomorrow’s job has a number we can measure."
    ]
  ],
  "learns": [
    [
      "The repair crew phones from a cottage on the hill. “We’ve got two rooms to wire. Can we make it home by supper?”",
      "If I allow one hour per room, how far off am I?",
      "I promised two hours. The crew took six. My estimate was four hours short, so my next guess should go up."
    ],
    [
      "Pip writes “two hours” in pencil and leaves room for an eraser. The crew hands over a six-hour timesheet.",
      "Why leave room for another guess?",
      "My first small correction takes me from 2 to 3.6 hours. I’m still short, but the gap has shrunk from 4 to 2.4."
    ],
    [
      "One small hop leaves Pip short of the flag. A great leap lands on the other side of it.",
      "What happens at a learning rate of 0.5?",
      "My guess jumps from 2 hours to 10, then back to 2. I cross the right answer every time without getting any closer."
    ],
    [
      "You leave Pip a pencil, one instruction and the whole afternoon. By tea time the page is full of tiny corrections.",
      "Why do my last few steps barely move?",
      "The error is getting smaller. With the same learning rate and the same two rooms, a smaller error makes a smaller update."
    ],
    [
      "The next cottage has three rooms. Pip happily writes “six hours” before anyone has asked.",
      "Did I learn the job or memorize the timesheet?",
      "At three hours per room, this house takes nine hours. A new house can expose a bad shortcut that the old house never could."
    ],
    [
      "A family at the top of the hill has five rooms. This time you let Pip take the call.",
      "Can I promise exactly fifteen hours?",
      "Fifteen is the estimate from the pattern we learned. We never taught the model about thick walls or a broken drill."
    ]
  ],
  "neural": [
    [
      "A customer says the connection is dead. On the wall behind Pip, the little green light says everything is fine.",
      "Who should I call first?",
      "Start with the customer. A healthy network monitor can still miss a loose cable inside one house."
    ],
    [
      "Pip clips two wires onto a lamp. One wire can help turn it on. The other can cancel that signal.",
      "If both reports are 1, will the lamp glow?",
      "The customer adds one and the monitor takes one away. The sum is zero, and this lamp only glows above zero."
    ],
    [
      "The night operator leaves a note. “Wake me if the two reports disagree. Either way round.”",
      "Why can’t I just turn both weights up?",
      "Then two reports together would produce the strongest signal. That’s exactly when the operator wants silence."
    ],
    [
      "Pip hangs two small lamps above a larger one. Each little lamp watches for its own kind of disagreement.",
      "Which wire would hide a silent outage?",
      "Cut the monitor-only path. If the monitor sees trouble before the customer does, the final lamp will stay dark."
    ],
    [
      "Both reports agree. The alarm is ringing anyway. Pip follows the glow back through the wires.",
      "Which knob is making the false alarm?",
      "In this example the monitor adds to the first neuron. Turn its weight down until it cancels the customer’s signal."
    ],
    [
      "The alarm falls quiet. A fresh email slides under the door. It contains no ones or zeros, just the word “modem”.",
      "Can I feed that straight into my circuit?",
      "The circuit knows how to multiply numbers. We still have to decide which numbers should stand for the word."
    ]
  ],
  "words": [
    [
      "Pip tries to enter “modem” on a calculator. There’s a moment of silence. “Which button is M?”",
      "Would the five letter codes be enough?",
      "They let me rebuild the spelling. They give me no obvious clue that a modem has more in common with a router than with a melon."
    ],
    [
      "Three pots sit in a row on the garden bench. You swap the labels underneath them. Nothing about the plants changes.",
      "Did moving the numbers change the meaning?",
      "No. A dictionary number works like a coat-check ticket. The next ticket could belong to absolutely anyone."
    ],
    [
      "In the garden, a banana and a router are easy to separate. The coffee maker gives Pip pause.",
      "Where would a coffee maker grow?",
      "It’s a device that prepares a drink. Two scores let it share something with both ends of our map."
    ],
    [
      "A gardener leaves a gap in a sentence. “I unplugged the ___ and plugged it back in.” Pip looks around the greenhouse.",
      "Which two words could grow close together?",
      "Modem and router fit many of the same gaps. Repeated contexts give a model a reason to learn similar representations."
    ],
    [
      "A long vine curls around a sign that reads “reconnecting”. Pip gets out a tiny pair of shears.",
      "Could I reuse a piece in “connected”?",
      "Yes. A vocabulary with “connect” can use it in both words. A different tokenizer may choose different cuts."
    ],
    [
      "At the garden gate, Pip has a word in one hand and a list of numbers in the other.",
      "Which comes first, the piece or the numbers?",
      "First split the text into tokens. Then look up a vector for each token. Now the network has something it can calculate with."
    ]
  ],
  "models": [
    [
      "At sunset, the road forks. There’s a different word on every sign. Behind Pip, a sentence waits for its ending.",
      "Could a modem lose its hat?",
      "In a story, absolutely. In a repair note I’d expect “signal”. The words so far change which endings are likely."
    ],
    [
      "Six old repair notes lie face down. Each time you turn one over, Pip gets to see how the sentence really ended.",
      "Four of the six say “signal”. Is the seventh decided?",
      "No. Those examples give me a reason to favour “signal”. They can’t tell me exactly what the next person wrote."
    ],
    [
      "The first sign says “The capital of Canada is”. Pip starts down a familiar road. Then you change the sign.",
      "What if the sentence begins with melting ice cream?",
      "Ottawa is still the capital. It just stopped being a useful way to finish this sentence."
    ],
    [
      "The wide road looks safe. The little trail through the grass looks much more interesting. “Can we try that one?”",
      "Can I make an unlikely word impossible?",
      "Try a low top-p. Once the wider paths cover enough probability, the remaining paths close. Temperature changes the odds before that cut."
    ],
    [
      "You ask for help restarting a modem. Pip politely writes a second question underneath yours.",
      "Why did I ask another question?",
      "A list of questions is a perfectly plausible continuation. Examples of helpful replies teach the model what the user wanted instead."
    ],
    [
      "Pip has a very confident explanation for ERR-4471. The repair log is lying open on the desk.",
      "Would a more confident voice make my answer true?",
      "The provider’s log says the signal was lost. The story about overheating sounds technical, but the evidence contradicts it."
    ],
    [
      "Three notes fit on the little desk. When a fourth arrives, the oldest one slips off the edge.",
      "Where did Ada’s name go?",
      "It was on the first note. Without that note or a saved reminder in view, I have no reliable way to recover the name."
    ],
    [
      "You type two words before breakfast. Pip races to show you how much can happen before the reply arrives.",
      "Does “Hello there” arrive in one jump?",
      "In our example the model chooses “Hello” first. That choice becomes part of the input when it chooses what comes next."
    ],
    [
      "Night has fallen over the village. Pip opens the repair log and pulls up a chair. There’s one last sentence to write.",
      "What would help me answer the next unfamiliar error code?",
      "Bring the relevant page of the manual into view before I answer. Finding that page is the retrieval part of RAG."
    ]
  ]
};
 const palettes=['#a44722','#286b49','#146378','#237352','#694491','#9e5521'];
 const artLabels=['Pip surrounded by a flurry of morning mail','Pip measures a path between cottages','Pip tracing a glowing wire in the workshop','Pip examines a banana beside a router','Pip at three golden paths at sunset','Pip reads by lamplight'];
 let size=1;
 try{size=[0,1,2].includes(Number(localStorage.getItem('book-size')??1))?Number(localStorage.getItem('book-size')??1):1}catch{}


 // The first sentences of the page lead into its own picture. They move, so
 // nothing is said twice.
 function openWith(intro,reader){
   const p=reader.querySelector(':scope > p:not([class])');
   if(!p||p.previousElementSibling!==reader.firstElementChild)return;
   intro.classList.add('bk-own');
   const tail=p.nextElementSibling;
   let cut=-1;
   if(p.textContent.length>230)for(const m of p.innerHTML.matchAll(/[.?!]["”]? (?=[A-Z"“<])/g)){
     const head=p.innerHTML.slice(0,m.index+m[0].length),t=document.createElement('p');t.innerHTML=head;
     if(t.textContent.length>210)break;
     if(t.innerHTML===head&&t.textContent.length>50)cut=head.length
   }
   const first=document.createElement('p');
   if(cut<0){first.append(...p.childNodes);p.remove()}
   else{first.innerHTML=p.innerHTML.slice(0,cut);p.innerHTML=p.innerHTML.slice(cut)}
   intro.replaceChildren(first);
   if(cut<0&&/:\s*$/.test(first.textContent)&&tail&&!tail.matches('details,figure,.do,.use,.mr'))intro.append(tail)
 }

 function mount(view,id,n){
   const page=view.querySelector('.pt .crs'),bar=document.querySelector('#bar .w');
   if(!page||!bar)return;
   const reader=page.querySelector('.pb-reader'),scene=page.querySelector('.pb'),body=reader||page;
   const lesson=MODS.find(m=>m.id===id).t, parts=PARTS[id],last=n===parts.length-1;
   const index=PictureBook.lessons.indexOf(id);
   const h=page.querySelector('h1'),segs=page.querySelector('.segs');
   const node=(tag,c,t)=>{const e=document.createElement(tag);e.className=c;if(t!=null)e.textContent=t;return e};
   const me=IslandPlay.myRobot();
   const clean=str=>str.replace(/\bPip\b/g,()=>me.n);
   const tools=node('div','bk-tools');
   const label=node('button','bk-size','Aa');
   label.type='button';label.setAttribute('aria-label','Change reading text size');
   const chapter=node('details','bk-chapter');
   const toc=node('summary','bk-toc',(n+1)+' / '+parts.length);
   toc.setAttribute('aria-label','Page '+(n+1)+' of '+parts.length+'. Choose a page.');
   const list=node('div','bk-index');
   list.append(node('strong','',lesson));
   const href=i=>'#learn-'+id+'-'+(i+1);
   parts.forEach((p,i)=>{
     const a=node('a','');a.append(node('b','',i+1),node('span','',p.t));
     if(i===n)a.setAttribute('aria-current','page');
     a.href=href(i);a.onclick=()=>{chapter.open=false};list.append(a)
   });
   chapter.append(toc,list);chapter.onkeydown=e=>{if(e.key==='Escape'){chapter.open=false;toc.focus()}};
   chapter.onfocusout=()=>setTimeout(()=>{if(!chapter.contains(document.activeElement))chapter.open=false},0);
   page.addEventListener('pointerdown',()=>{chapter.open=false});
   const back=bar.querySelector('a');
   bar.classList.add('bk-bar');bar.replaceChildren(back,chapter,tools);
   tools.append(label);
   const applySize=()=>{
     page.style.setProperty('--booksize',['1.03rem','1.2rem','1.38rem'][size]);
     label.title=['Compact','Regular','Large'][size]+' text. Tap to change.';
     label.dataset.size=size;
   };
   label.onclick=()=>{
     const anchor=[...body.children].find(e=>e.getBoundingClientRect().bottom>60&&e.getBoundingClientRect().top>=0);
     const offset=anchor?.getBoundingClientRect().top;
     size=(size+1)%3;applySize();
     try{localStorage.setItem('book-size',size)}catch{}
     if(anchor)window.scrollBy({top:anchor.getBoundingClientRect().top-offset,behavior:'instant'})
   };
   applySize();
   const details=node('div','bk-heading');
   const plate=last?5:index;
   const city=index>=5;
   const world=Math.max(0,TRACKS.findIndex(t=>t[4].some(u=>u[2].includes(id))));
   page.style.setProperty('--tintInk',palettes[plate]||palettes[world]);
   if(!city&&(n===0||last&&index>=0)){
     const art=node('div','bk-art '+(index>=0?'bk-a'+plate:'bk-atlas qm-p'+world));
     art.setAttribute('role','img');
     art.setAttribute('aria-label',index>=0?artLabels[plate]:TRACKS[world][0]);
     for(let i=0;i<6;i++)art.append(node('i',''));
     details.append(art)
   }
   details.append(node('div','bk-label',lesson));
   h.before(details);
   if(reader){
     const [lead,task,yes,right,no,wrong]=Chapters[id].pages[n];
     const [opening,question,answer]=city?[lead,'What if I choose “'+no+'”?',wrong.split('~')[1]]:stories[id][n];
     page.classList.add('bk-story');
     if(last){
       const memo=node('section','st-memo');
       memo.append(node('h2','','To remember'));
       const bullets=node('ol','');
       const own=Desk.points[id];
       (own?own.slice(0,4):Chapters[id].remember).forEach(t=>{const li=node('li','');li.innerHTML='<span>'+(own?cmd(t):t)+'</span>';bullets.append(li)});
       memo.append(bullets);
       h.after(memo)
     }
     body.querySelector(':scope > svg')?.remove();
     const intro=node('div','bk-intro',clean(opening)),own=scene.classList.contains('pw');
     if(own)openWith(intro,reader);
     if(!city&&n>0&&!last){
       const tile=[0,5,9,13,17][index]+n-1;
       const spot=node('span','bk-spot');
       spot.setAttribute('aria-hidden','true');
       spot.style.setProperty('--col',(tile%4)*100/3+'%');
       spot.style.setProperty('--row',Math.floor(tile/4)*20+'%');
       intro.prepend(spot);
       intro.classList.add('bk-illustrated')
     }
     if(city&&!own){
       const token=node('span','st-stamp');token.setAttribute('aria-hidden','true');
       PictureBook.paint(token,id);
       intro.prepend(token);
       intro.classList.add('bk-illustrated','st-lead')
     }
     // The first five lessons open their story in the text, above the paragraphs.
     if(city)h.after(intro);
     else{
       reader.querySelector('summary').after(intro);
       const art=details.querySelector('.bk-art');if(art)intro.before(art)
     }
     const aside=node('details','bk-notes');
     const query=node('summary','');
     const portrait=node('span','st-portrait');portrait.innerHTML=PictureBook.robot();
     portrait.setAttribute('aria-hidden','true');
     const ask=node('span','');
     ask.append(node('b','',me.n+' wonders'),node('span','',clean(question)));
     query.append(portrait,ask);
     aside.append(query,node('p','',clean(answer)));
     const extra=body.querySelector(':scope > .do,:scope > .use,:scope > .mr,:scope > .seh,:scope > .mrq');
     const insert=extra||body.querySelector(':scope > .pb-finish');
     if(!Machines[id]&&!own)body.insertBefore(aside,insert);
     // Keep the alternate exercise available without burying the next paragraph.
     const challenge=body.querySelector(':scope > .do');
     const fold=node('details','mr bk-extra');
     if(challenge){
       challenge.before(fold);
       fold.append(node('summary','',own?'A quick question':'Another way to try it'),challenge)
     }
     page.classList.add('bk-open','st-playing');
     if(city)page.classList.add('st-city');
     // One page in one order: scene, explanation, points. The explanation is open
     // until the reader closes it, and closing it moves nothing above it. Moving
     // pictures and simulations stay between the paragraphs that explain them.
     const finish=reader.querySelector('.pb-finish, .fnd'),memo=page.querySelector('.st-memo');
     reader.before(scene);
     if(memo){
       reader.after(memo);
       if(finish)memo.after(finish)
     }
     const heading=reader.querySelector('summary');
     if(heading===reader.lastElementChild)reader.hidden=true;
     // Only a tip or an extra left: no heading that promises an explanation.
     const bare=own&&![...reader.children].some(e=>e!==heading&&!e.matches('details,.use,.mrq'));
     reader.classList.toggle('bk-tips',bare);
     heading.onclick=e=>{
       e.preventDefault();reader.open=!reader.open;
       try{localStorage.setItem('book-text',reader.open?1:0)}catch{}
     };
     const practice=location.hash.endsWith('-practice');
     if(practice&&challenge)fold.open=true;
     let closed=false;
     try{closed=localStorage.getItem('book-text')==='0'}catch{}
     reader.open=bare||!closed||practice||/-(read|x\d+)$/.test(location.hash);
     if(practice&&challenge)requestAnimationFrame(()=>challenge.scrollIntoView({block:'center'}))
   }else{
     page.classList.add('bk-open','bk-standard');
     if(back.textContent.length>15)back.lastChild.textContent='Back';
   }
 }
 return {mount}
})();

