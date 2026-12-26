// The exercises that a lesson already has, as things on a desk. Also the last
// step of building the lessons: a page that only repeats the lesson is not a page.
const Desk=(()=>{
 const P=(id,n)=>PARTS[id][n-1];
 const sort=(q,bins,items)=>({k:'sort',q,bins,items});
 // Pages that only had text.
 P('prompts',8).do=sort('Four answers come back. Which one may pass?',['Let it through','Send it back'],[
  ['Pile: Billing. Quote: “I paid the bill twice”.',0,'The pile exists, and the sentence is in the email.'],
  ['Pile: Complaints.',1,'We have no pile with that name. It made one up.'],
  ['Quote: “I want my money back now!”',1,'That sentence isn’t in the email. What else is made up?'],
  ['Customer number: 40017.',1,'There is no number in the email. This one came out of thin air.']]);
 P('onto',4).do=sort('Can you simply write it down, or do people have to agree first?',['Write it down','Agree first'],[
  ['A modem is a device.',0,'Nobody will argue about that.'],
  ['What is a “customer”?',1,'Paid, asked, or left last year? Three departments, three answers.'],
  ['Every port has a number.',0,'You can look at it.'],
  ['When is an order “finished”?',1,'When it is paid, or when it has arrived?'],
  ['Which customer is “important”?',1,'Sales and support will never say the same.']]);
 P('neurosym',4).do=sort('A problem from the Mathematical Olympiad. Who does this part?',['The network','The strict program'],[
  ['Has the idea to draw one more line.',0,'It may be a silly idea. That is fine here.'],
  ['Checks that every step follows from the one before.',1,'It never says “looks good to me”.'],
  ['Understands the question in plain words.',0,'Language is what it is good at.'],
  ['Draws every conclusion that it can.',1,'By the rules, without getting tired.']]);
 P('squeeze',4).do=sort('Understood, or only stored?',['Understood','Only stored'],[
  ['Newton’s formula, on a stamp.',0,'All falling apples are in it, also those that nobody has seen yet.'],
  ['A phone book, learned by heart.',1,'It helps with no new name.'],
  ['Holiday photos in a zip file.',1,'Smaller, but it knows nothing about your holiday.'],
  ['You can say in one sentence why a port flaps.',0,'Then you will also recognise the next one.']]);
 P('swarm',4).do=sort('How do they agree?',['A boss','Everybody talks','Marks'],[
  ['A foreman hands out the work.',0,'Quick, as long as he is there.'],
  ['Ants follow a scent to the sugar.',2,'No ant tells another one anything.'],
  ['Twelve people in a meeting.',1,'And next week again.'],
  ['A ticket with a name on it.',2,'Everybody sees that somebody is on it.'],
  ['A half-finished page in Wikipedia.',2,'The hole itself says what is missing.']]);
 P('trust',3).do=sort('Would Tit for Tat do this?',['Yes','No'],[
  ['Starts friendly.',0,'It never cheats first.'],
  ['Cheats once, only to see what happens.',1,'The clever ones did that, and it cost them.'],
  ['Answers at once when it is cheated.',0,'So cheating it doesn’t pay.'],
  ['Stays angry for the rest of the game.',1,'It forgives as soon as the other one is friendly again.'],
  ['Does something different each time, so nobody can guess.',1,'It is easy to understand. That is why others work with it.']]);
 P('shrink',4).do=sort('Which of the four is it?',['Cut','Round','Teach','Divide'],[
  ['4 bits for each number, and not 16.',1,'Fewer digits.'],
  ['Connections close to zero are taken out.',0,'What hardly matters goes.'],
  ['A small model learns from the answers of a big one.',2,'A teacher and a student.'],
  ['Only two of the 64 experts work on a word.',3,'The others sit still.']]);
 P('fool',4).do=sort('Does it protect you against tricks?',['It helps','It doesn’t'],[
  ['You attack your own system first.',0,'That is red teaming.'],
  ['You tell nobody how it works.',1,'Somebody finds out, and then you have nothing.'],
  ['You train with the tricks that you found.',0,'The same trick doesn’t work twice.'],
  ['The car also has a map and a second camera.',0,'One fooled eye isn’t enough any more.'],
  ['You test it in rain and fog.',1,'Good to know, but that is weather and not an enemy.']]);
 P('evolve',4).do=sort('Who does it in AlphaEvolve?',['The model','The test'],[
  ['Suggests a change to the program.',0,'And not a random letter: it understands programs.'],
  ['Runs it and gives points.',1,'It can’t be talked into anything.'],
  ['Has a strange idea that nobody tried.',0,'Most of them fail. That costs little.'],
  ['Decides which ones go into the next round.',1,'Only the points count.']]);
 P('agi',4).do=sort('Which of the three would say this?',['Scale is enough','Something is missing','Wrong question'],[
  ['“Each bigger model could do something nobody expected.”',0,'So why should it stop now?'],
  ['“It has never held a cup.”',1,'A body is what is missing, some say.'],
  ['“You can do taxes and can’t cook. Are you general?”',2,'People have a jagged profile, too.'],
  ['“After its training, it learns nothing new.”',1,'For them, that is more than a detail.']]);
 P('agui',4).do=sort('An agent draws a screen in your app. Is that all right?',['All right','Stop'],[
  ['Three flights, with prices and a button.',0,'That is what it is for.'],
  ['“Your session has expired. Please type your password.”',1,'An agent never gets to ask for a password.'],
  ['A line on top: “This was made by the travel agent.”',0,'Now you know who is talking to you.'],
  ['The last “Yes, pay” button.',1,'That one belongs to the app. No AI may paint it.']]);

 P('paper',10).do={k:'order',q:'You have half an hour for the paper. Where do you begin, and what comes next?',o:['The abstract at the top','Figure 1, the two towers','Section 3.2, about attention','Table 2, the scores and the cost','The pictures on the last page'],mix:[3,1,4,0,2],
  why:['First the ten lines that say what it is about.','Then the picture. You know every block in it.','Now the one section that everybody talks about.','Then see if it was worth it.','Only the dessert is left.'],end:'Yes. The nicest pictures come last.'};

 // Four ideas that you see better when something moves.
 const live=(q,slides,draw,win)=>({q,k:(b,a,ok)=>{
  const v=slides.map(s=>s[4]);let done=0;
  b.insertAdjacentHTML('beforeend',`<svg class="vz" viewBox="0 0 360 190" role="img" aria-label="${VE(q)}"></svg><p class="dk-say" aria-live="polite"></p>${slides.map((s,i)=>`<label class="dk-slide"><span>${s[0]} <b></b></span><input type="range" min="${s[1]}" max="${s[2]}" step="${s[3]}" value="${s[4]}" data-l="${i}"></label>`).join('')}`);
  const svg=b.querySelector('svg.vz'),say=b.querySelector('.dk-say'),names=b.querySelectorAll('.dk-slide b');
  const go=()=>{const [pic,text]=draw(...v);svg.innerHTML=pic;say.textContent=text;slides.forEach((s,i)=>names[i].textContent=s[5]?s[5](v[i]):v[i])};
  b.querySelectorAll('[data-l]').forEach(e=>e.oninput=()=>{v[e.dataset.l]=+e.value;go();if(!done&&win(...v)){done=1;ok()}});go()
 }});
 const bar=(y,t,w,num,c='c1')=>`<text x="20" y="${y}" class="dk-t">${t}</text><text x="340" y="${y}" class="dk-t dk-r">${num}</text>`+`<rect x="20" y="${y+7}" width="320" height="12" rx="6" class="bx"/><rect x="20" y="${y+7}" width="${Math.max(4,Math.min(320,w))}" height="12" rx="6" class="${c}"/>`;
 P('gpt',7).do=live('Make the text twice as long. What happens to the number of looks?',[['Words',2,24,1,5]],n=>{
  const X=i=>24+i*312/Math.max(1,n-1);let s='';
  for(let i=1;i<n;i++)for(let j=0;j<i;j++)s+=`<path d="M${X(i).toFixed(1)} 128Q${((X(i)+X(j))/2).toFixed(1)} ${(128-(X(i)-X(j))*.68).toFixed(1)} ${X(j).toFixed(1)} 128" class="dk-arc"/>`;
  for(let i=0;i<n;i++)s+=`<circle cx="${X(i).toFixed(1)}" cy="130" r="5" class="dk-dot"/>`;
  const L=n*(n+1)/2;return [s+bar(158,'Looks',L*320/300,L),n<10?'Each line is one word that looks back at another one.':n<18?`${n} words, ${L} looks. The lines grow much faster than the words.`:`${n} words already need ${L} looks. That is why long texts are slow.`]
 },n=>n>=20);
 P('gemini',7).do=live('Add more chips, and look at the lines between them.',[['Chips',2,16,1,3]],n=>{
  const at=i=>[180+118*Math.cos(i/n*6.283-1.571),92+76*Math.sin(i/n*6.283-1.571)];let s='';
  for(let i=0;i<n;i++)for(let j=0;j<i;j++)s+=`<path d="M${at(i).map(v=>v.toFixed(1))}L${at(j).map(v=>v.toFixed(1))}" class="dk-arc"/>`;
  for(let i=0;i<n;i++){const [x,y]=at(i);s+=`<rect x="${(x-9).toFixed(1)}" y="${(y-9).toFixed(1)}" width="18" height="18" rx="4" class="dk-chip"/>`}
  const L=n*(n-1)/2;return [s,`${n} chips, ${L} connection${L>1?'s':''} between them. ${n<9?'Every token may have to cross one of these, in every layer.':'The chips are ready. The network between them is what everybody waits for.'}`]
 },n=>n>=12);
 P('serving',3).do=live('Make it write faster. Which slider helps?',[['How fast the chip calculates',1,10,1,2],['How wide the way from the memory is',1,10,1,2]],(chip,way)=>{
  const speed=Math.min(chip*40,way*9),wait=chip*40>way*9;
  return [`<rect x="20" y="26" width="74" height="62" rx="8" class="bx"/>`+FT(57,54,'memory','b')+FT(57,72,'all knobs','s')+`<rect x="266" y="26" width="74" height="62" rx="8" class="bx"/>`+FT(303,54,'chip','b')+FT(303,72,wait?'waits':'busy','s')+`<path d="M98 57H262" class="dk-way" stroke-width="${way*5}"/>`+bar(128,'Words per second',speed*3.4,Math.round(speed)),wait?'The chip is waiting. For each word, all the knobs have to come over from the memory.':'Now the chip has enough to do.']
 },(chip,way)=>way>=8);
 P('easy',4).do=live('Find the level where it learns the most.',[['How hard the tasks are',0,10,1,1]],h=>{
  const p=1-h/10,L=4*p*(1-p);
  return [bar(40,'Tasks that it solves',p*320,Math.round(p*100)+'%','c2')+bar(110,'What it learns',L*320,L>.9?'a lot':L>.5?'something':'hardly anything'),h<3?'It can do nearly all of them. Nice, and boring.':h>7?'It fails at nearly everything, and doesn’t find out why.':L>.9?'About half of them work out. Here each try tells it something.':'Better. But there is still a better place.']
 },h=>h===5);

 // One page less in nearly every lesson: "What you know now" said again what the
 // points to remember say. Its points and its word list go to the page before.
 const points={};
 const lessons=Object.keys(Chapters).slice(5).filter(id=>!KEPT[id]);
 for(const id of lessons){
  const L=PARTS[id],last=L.at(-1),i=L.length-1;
  if(/^What you (know|can do) now$/.test(last.t)){
   const list=last.b.find(x=>x[0]==='ul');
   points[id]=list?list[1]:last.b.filter(x=>x[0]==='p').map(x=>x[1]);
   L.pop();Chapters[id].pages.pop();
   const p=L.at(-1);
   p.b=[...p.b,...last.b.filter(x=>x[0]==='words')];
   if(last.end)p.end=(p.end||'')+last.end;
   for(const M of [USE,HOOD,CLOSER])if(M[id]?.[i]&&!M[id][i-1])M[id][i-1]=M[id][i]
  }
  L.forEach((p,n)=>{
   delete LTC[id+n];
   // Without a picture of its own, the page has its exercise as the scene.
   if(typeof p.do?.k==='string'&&!p.mov&&!p.b.some(x=>/^(fig|try)$/.test(x[0])))p.do={...p.do,now:1};
   if(p.html&&!/<details|<button|<input/.test(p.html))p.html='<div class="pw-pic">'+p.html+'</div>'
  });
  delete LTC[id+i]
 }

 // Cards in the middle, trays below. Drag a card to a tray, or tap the tray.
 function trays(box,a,scenery,say,attempt){
  const el=document.createElement('div');el.className='dk';
  el.innerHTML=`<div class="dk-field"><div class="dk-dots">${a.items.map(()=>'<i></i>').join('')}</div><div class="dk-pile"></div></div><div class="dk-bins" data-n="${a.bins.length}">${a.bins.map((t,i)=>`<button type="button" class="dk-bin" data-bin="${i}"><b></b><span>${VE(t)}</span></button>`).join('')}</div>`;
  box.prepend(el);
  const field=el.querySelector('.dk-field'),pile=el.querySelector('.dk-pile'),dots=el.querySelectorAll('.dk-dots i'),bins=[...el.querySelectorAll('.dk-bin')];
  field.prepend(scenery);
  let at=0,ok=attempt(),slip=[],busy=false;
  const card=()=>pile.querySelector('.dk-card');
  const show=()=>{
   dots.forEach((d,i)=>d.className=i<at?slip[i]?'slip':'ok':i===at?'now':'');
   if(at===a.items.length){
    pile.innerHTML='<button type="button" class="dk-again">Once more</button>';
    pile.firstChild.onclick=()=>{at=0;slip=[];ok=attempt();bins.forEach(b=>b.firstChild.textContent='');say(a.q,'');show()};return
   }
   pile.innerHTML=(at<a.items.length-1?'<div class="dk-under"></div>':'')+`<div class="dk-card">${VE(a.items[at][0])}</div>`;grab(card())
  };
  const put=j=>{
   const c=card();if(!c||busy)return;
   const [,right,why]=a.items[at],good=j===right,to=bins[j];
   if(!good){
    if(!slip[at]){slip[at]=1;ok.miss()}
    say(why,'no');to.classList.add('no');setTimeout(()=>to.classList.remove('no'),500);
    if(calm()){c.style.translate=''}
    else{const was=c.style.translate||'0px 0px';c.style.translate='';c.animate([{translate:was},{translate:'-9px 0'},{translate:'7px 0'},{translate:'0 0'}],{duration:320,easing:'ease-out'})}
    return
   }
   busy=true;
   const r=c.getBoundingClientRect(),t=to.getBoundingClientRect(),was=c.style.translate||'0px 0px',[wx=0,wy=0]=was.split(' ').map(parseFloat);
   const land=()=>{busy=false;to.firstChild.textContent=(+to.firstChild.textContent||0)+1;to.classList.add('ok');setTimeout(()=>to.classList.remove('ok'),400);at++;say(why,'ok');if(at===a.items.length)ok.done();if(el.isConnected)show()};
   if(calm()){land();return}
   c.animate([{translate:was,scale:1,opacity:1},{translate:`${wx+t.x+t.width/2-r.x-r.width/2}px ${wy+t.y+t.height/2-r.y-r.height/2}px`,scale:.25,opacity:.3}],{duration:260,easing:'ease-in-out',fill:'forwards'}).onfinish=land
  };
  // Only the card itself catches the finger, so the page still scrolls.
  function grab(c){
   let x0,y0,on=false;
   const over=x=>bins.findIndex(b=>{const r=b.getBoundingClientRect();return x>=r.left-6&&x<=r.right+6});
   const target=e=>{const y=e.clientY-y0,x=e.clientX-x0;
    const under=bins.findIndex(b=>{const r=b.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top-14&&e.clientY<=r.bottom});
    if(under>=0)return under;
    if(bins.length===2&&Math.abs(x)>70)return x<0?0:1;
    return y>46?over(e.clientX):-1};
   c.onpointerdown=e=>{if(busy)return;on=true;x0=e.clientX;y0=e.clientY;c.setPointerCapture(e.pointerId);c.classList.add('held')};
   c.onpointermove=e=>{if(!on)return;const x=e.clientX-x0,y=e.clientY-y0;c.style.translate=x+'px '+y+'px';c.style.rotate=Math.max(-9,Math.min(9,x/14))+'deg';const j=target(e);bins.forEach((b,i)=>b.classList.toggle('near',i===j))};
   const drop=e=>{if(!on)return;on=false;const j=e.type==='pointercancel'?-1:target(e);c.classList.remove('held');c.style.rotate='';bins.forEach(b=>b.classList.remove('near'));if(j>=0)put(j);else c.style.translate=''};
   c.onpointerup=drop;c.onpointercancel=drop
  }
  bins.forEach((b,j)=>b.onclick=()=>put(j));show()
 }
 return {trays,points}
})();
