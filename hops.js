// Fix the AI, the labs, the ways through the course, and what you can do so far.
// An exercise that went wrong is remembered, until it goes well from start to end.
const SLIPS=slip=>document.addEventListener('exercise-result',e=>{
 const {key,wrong}=e.detail;
 slip(key,wrong);
});
const BOOKMARKS=()=>{
 const at={};
 for(const id of ORDER){
   const n=Number(localStorage.getItem('at-'+id));
   if(Number.isInteger(n)&&n>0&&n<=PARTS[id].length)at[id]=n;
 }
 return {at,last:localStorage.getItem('at-last'),path:localStorage.getItem('path-now'),exam:localStorage.getItem('exam-now')};
};
const restoreExtras=({reading,projects})=>{
 let kept=0;
 if(reading){
   for(const id of ORDER){
     const n=reading.at?.[id];
     if(Number.isInteger(n)&&n>0&&n<=PARTS[id].length&&!localStorage.getItem('at-'+id))
       localStorage.setItem('at-'+id,n);
   }
   if(ORDER.includes(reading.last)&&!localStorage.getItem('at-last'))localStorage.setItem('at-last',reading.last);
   for(const [k,v,max] of [['path-now',reading.path,PATHS.length],['exam-now',reading.exam,EXAMS.length-1]])
     if(typeof v==='string'&&/^\d+$/.test(v)&&+v<=max&&localStorage.getItem(k)==null)localStorage.setItem(k,v);
 }
 if(projects){
   const local=JSON.parse(localStorage.getItem(PJK)||'{}');
   for(const [key,v] of Object.entries(projects)){
     if(local[key])kept++;
     else local[key]=v;
   }
   localStorage.setItem(PJK,JSON.stringify(local));
 }
 return kept;
};
const HOPS=({st,save,merge,head,ic,bar,shuf,done,qk,slip,start,pick})=>{
 const S=st,q=s=>document.querySelector(s),num=id=>ORDER.indexOf(id)+1,T=id=>COURSE[id]?.t||MODS.find(m=>m.id==id).t,
 // Three levels: you finished it (you say so, or the quiz), you can use it (every exercise), you can fix it (its broken system).
 lv=id=>{const c=CASEOF(id),D=(PARTS[id]||[]).map((p,i)=>p.do?i:-1).filter(i=>i>=0),scenes=Machines[id]&&PARTS[id]?.every((_,i)=>S().game?.['story.'+id+'.'+i]);return[done(id)?1:0,scenes||D.length&&D.every(i=>S().part[XKEY(id,i)])?1:0,...(c?[S().fix[c.id]==2?1:0]:[])]},
 LV=['Finished','Use it','Fix it'],pips=id=>{const l=lv(id);return `<span class="lvs" role="img" aria-label="${LV.slice(0,l.length).map((t,i)=>t+': '+(l[i]?'yes':'not yet')).join(', ')}">${l.map(x=>`<i class="${x?'on':''}"></i>`).join('')}</span>`},
 sec=(h,x='')=>`<section><div class="w${x}">${h}</div></section>`,
 row=(h,i,t,s,e='')=>`<li><a href="${h}">${i}<span><strong>${t}</strong><span class="sm mute" style="display:block">${s}</span></span>${e||ic('next')}</a></li>`,
 cst=c=>S().fix[c.id]==2?'fixed':S().fix[c.id]?'fixed with help':'',
 clist=L=>`<ul class="mods">${L.map(c=>row('#fix-'+c.id,IC(XI.bug),c.t,c.at+(cst(c)?', '+cst(c):''),S().fix[c.id]==2?ic('ok'):'')).join('')}</ul>`,
 fixN=()=>CASES.filter(c=>S().fix[c.id]==2).length,
 fixHub=()=>head('Fix the AI','Twelve systems that go wrong. Look around, find the cause, repair it, and watch it run again.')+sec(`<p style="margin-bottom:12px">${fixN()} of ${CASES.length} fixed</p>${bar(fixN()/CASES.length*100)}${clist(CASES)}<p class="sm mute" style="margin-top:16px">The stories are made up. The faults are ones that real systems have.</p>`),
 casePage=c=>`<section class="pt wing-work"><div class="w crs"><span class="work-label">${IC(XI.bug)} Fix the AI</span><h1 tabindex="-1">${VE(c.t)}</h1><p class="mute">${c.at}</p>${sayHTML(['say',c.who,c.say,'sad'])}<figure class="mv1" id="cm"></figure>
 <h2>Look around</h2><p>Open what you want to see. Two of these are enough to guess, but all four are better.</p><div class="opts" id="cl">${c.look.map((l,i)=>`<button class="chip" data-l="${i}" aria-expanded="false">${l[0]}</button>`).join('')}</div><div id="cp" aria-live="polite"></div>
 <div class="do" id="c1" hidden><h2>${IC(XI.look)}What is wrong?</h2></div><div class="do" id="c2" hidden><h2>${IC('wrench')}What do you change?</h2></div><div id="c3" aria-live="polite"></div></div></section>`,
 caseRun=c=>{const seen=new Set;let bad=0;Movie(q('#cm'),c.mov);
  document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{seen.add(b.dataset.l);document.querySelectorAll('[data-l]').forEach(x=>{x.setAttribute('aria-expanded',x==b);x.setAttribute('aria-pressed',x==b);x.classList.toggle('sn1',seen.has(x.dataset.l))});q('#cp').innerHTML=`<div class="fd">${c.look[b.dataset.l][1]}</div>`;if(seen.size>1&&q('#c1').hidden){q('#c1').hidden=false}});
  const ask=(el,O,then)=>{const o=shuf(O.map((x,i)=>[x[0],i==0,x[1]]));DO.pick(el,{o},then);el.addEventListener('click',e=>{const b=e.target.closest('[data-o1]');if(b&&!o[b.dataset.o1][1]&&!b.dataset.n){b.dataset.n=1;bad++}},true)};
  ask(q('#c1'),c.cause,()=>{q('#c2').hidden=false;q('#c2').scrollIntoView({block:'nearest',behavior:calm()?'instant':'smooth'})});
  ask(q('#c2'),c.fix,()=>{const old=S().fix[c.id]||0,now=bad<2?2:1;S().fix[c.id]=Math.max(old,now);slip('c.'+c.id,now<2);save();const n=CASES[CASES.indexOf(c)+1];
   q('#c3').innerHTML=`<h2>Run it again</h2><figure class="mv1" id="cg"></figure><div class="note">${IC(XI.more)}<p>${VE(c.end)}</p></div><p style="margin-top:18px">${bad?`${bad} wrong ${bad>1?'guesses':'guess'}. `:'No wrong guess. '}${now==2?'This one counts.':'With more than one wrong guess it doesn\'t count for "Fix it" yet. Try it again in a few days.'}</p><p class="mute" style="margin-top:14px">Lessons behind this one:</p><ul class="mods">${c.less.map(l=>row('#learn-'+l,lic(l),T(l),'Lesson '+num(l),pips(l))).join('')}</ul><div class="row act">${n?`<a class="btn" href="#fix-${n.id}">Next: ${VE(n.t)}</a>`:''}<a class="btn alt" href="#fix">All systems</a></div>`;Movie(q('#cg'),c.good)})},
 // the journeys, and the map of lines that leads to them
 seen=k=>{if(!S().part['way.'+k]){S().part['way.'+k]=1;save()}},
 wayPage=x=>{const[t,d]=LABX[x]||[WAYS[x].t,WAYS[x].d];return `<section class="wpg wing-work"><div class="w"><span class="work-label">${IC('flask-conical')} Labs</span><h1 tabindex="-1">${t}</h1><p class="mute">${d}</p><div id="lb"></div></div></section>`},
 wayRun=(x,k)=>LABX[x]?LABX[x][2](q('#lb'),()=>seen(x)):WAY(q('#lb'),x,k,ok=>ok&&seen(x)),
 // the front of Play: our own rows, with a picture of what is inside
 PB=(d,t)=>`<svg class="vz thb" viewBox="0 0 132 100" aria-hidden="true">${d}</svg>`,LK=(x1,y1,x2,y2,c='tr')=>`<path d="M${x1} ${y1}L${x2} ${y2}" class="wl ${c}"/>`,SQ=(x,y,c='')=>`<rect x="${x-6}" y="${y-6}" width="12" height="12" rx="3" class="pq ${c}"/>`,
 THB={type:()=>'<rect x="44" y="8" width="52" height="82" rx="9" class="dv"/><rect x="50" y="46" width="40" height="18" rx="5" class="qbx"/>'+SQ(70,55)+DP('M56 74H84','dl t'),question:()=>CH(28,80,'nadia','ok',2,1)+LK(44,52,104,52,'go')+SQ(72,52)+DV.gpu(108,78),inside:()=>`<path d="M96 66Q70 40 38 40" class="bm" stroke-width="7"/><path d="M96 66Q92 48 98 40" class="bm" stroke-width="2" opacity=".4"/>`+TK({x:12,y:14,w:52},'dog','hi')+TK({x:72,y:14,w:50},'tired')+TK({x:78,y:58,w:38},'it','sel'),
  rag:()=>LK(30,52,104,52,'go')+CH(26,76,'omar','ok',2,.95)+DV.shelf(102,78)+SQ(64,52),
  agent:()=>LK(40,52,102,28,'')+LK(40,52,102,74,'go')+CH(34,76,'bot','ok',2,1.05)+DV.box(104,48)+DV.cash(102,94)+SQ(70,62),
  net:()=>[[20,30],[20,68]].flatMap(a=>[[60,18],[60,50],[60,82]].map((b,i)=>`<path d="M${a[0]} ${a[1]}C40 ${a[1]} 40 ${b[1]} ${b[0]} ${b[1]}" class="nw ${(i+a[1])%2?'o':''}"/>`)).join('')+'<rect x="78" y="22" width="48" height="56" rx="8" class="nf"/><ellipse cx="102" cy="50" rx="15" ry="17" class="nc"/>'+[[20,30],[20,68],[60,18],[60,50],[60,82]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" class="dv"/>`).join('')+NETDATA.ring(44,RND(4)).map(d=>`<circle cx="${102+d[0]*21}" cy="${50+d[1]*25}" r="2.1" class="${d[2]?'c1':'c2'}"/>`).join(''),
  raglab:()=>[[6,8],[70,8],[6,54],[70,54]].map((p,i)=>`<rect x="${p[0]}" y="${p[1]}" width="56" height="40" rx="5" class="pgx ${i==1?'on':''}"/>`+[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x="${p[0]+6+c*15}" y="${p[1]+7+r*8}" width="${12-(r+c)%3*2}" height="4.500" rx="1.500" class="${i==1&&(r==1||r==2)?'w3':'w1'}"/>`).join('')).join('')).join('')+'<circle cx="112" cy="34" r="15" class="dv"/><path d="M123 45L130 53" class="dl b"/>',
  build:()=>LK(66,56,28,30,'')+LK(66,56,104,30,'')+LK(66,56,104,76,'tr')+CH(66,84,'bot','ok',0,1.05)+`<g transform="translate(28 40) scale(.72)">${DV.gpu(0,0)}</g><g transform="translate(106 40) scale(.72)">${DV.slot(0,0)}</g><g transform="translate(106 94) scale(.72)">${DV.box(0,0)}</g><g transform="translate(26 94) scale(.72)">${DV.slot(0,0)}</g>`,
  models:()=>'<rect x="12" y="16" width="70" height="68" rx="9" class="dv"/>'+Array.from({length:9},(_,i)=>`<rect x="${18+i%3*20}" y="${21+(i/3|0)*20}" width="17" height="17" rx="3" class="${i<6?'mc1':'mc0'}"/>`).join('')+[0,1,2,3].map(i=>`<rect x="94" y="${26+i*13}" width="${[30,24,30,14][i]}" height="6" rx="2" class="c4"/>`).join(''),
  plan:()=>LK(24,54,108,54,'tr')+CH(20,76,'nadia','ok',2,.9)+`<g transform="translate(66 76) scale(.85)">${DV.check(0,0)}</g><g transform="translate(110 76) scale(.85)">${DV.slot(0,0)}</g><rect x="12" y="86" width="108" height="7" rx="3" class="mc0"/><rect x="12" y="86" width="74" height="7" rx="3" class="c4"/>`,
  papers:()=>[[14,20,-6],[44,14,3],[74,20,8]].map((p,i)=>`<g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]} 22 30)"><rect width="44" height="60" rx="4" class="dv"/><rect x="7" y="8" width="${26+i*2}" height="5" rx="1.500" class="c${i+1}"/>${[0,1,2,3].map(r=>`<path d="M7 ${22+r*9}H${36-r%2*8}" class="dl t"/>`).join('')}</g>`).join(''),
  pown:()=>[0,1,2].map(i=>`<rect x="${10+i*30}" y="${12+i*8}" width="50" height="60" rx="5" class="pgx ${i==2?'on':''}"/>`+(i==2?[0,1,2,3,4].map(r=>`<rect x="76" y="${40+r*9}" width="${[36,30,36,24,30][r]}" height="5" rx="2" class="${r==1||r==2?'w3':'w1'}"/>`).join(''):'')).join(''),
  pguard:()=>LK(12,50,60,50,'')+LK(60,50,118,22,'')+LK(60,50,118,50,'')+LK(60,50,118,80,'')+`<g transform="translate(62 74)">${DV.door(0,0)}</g>`+SQ(16,50)+SQ(34,50,'r')+'<rect x="104" y="14" width="22" height="16" rx="4" class="c4"/><rect x="104" y="42" width="22" height="16" rx="4" class="c2"/><rect x="104" y="72" width="22" height="16" rx="4" class="mc2"/>',
  phunt:()=>CH(40,78,'bot','ok',2,1.1)+[0,1,2,3,4,5].map(i=>`<rect x="${74+i%2*27}" y="${14+(i/2|0)*25}" width="21" height="19" rx="5" class="${i<3?'mc2':'mc0'}"/>`).join(''),
  preader:()=>'<rect x="8" y="38" width="46" height="22" rx="7" class="qbx"/>'+LK(54,49,84,22,'')+LK(54,49,84,49,'go')+LK(54,49,84,78,'')+[[14,'c1'],[41,'c4'],[69,'c2']].map(p=>`<rect x="86" y="${p[0]}" width="38" height="17" rx="5" class="${p[1]}"/>`).join(''),
  fix:()=>LK(40,52,100,52,'go r')+CH(32,76,'bot','sad',2,1.05)+DV.srv(104,78)+SQ(68,52,'r')},
 pr1=(href,k,t,s,on)=>`<li><a href="${href}">${PB(THB[k]())}<span><strong>${t}</strong><span class="sm mute">${s}</span></span>${on?ic('ok'):ic('next')}</a></li>`,
 LSH={pown:'Your text, your questions, all five found.',pguard:'Write the rules for one busy day.',phunt:'A bot with six faults. Find five.',preader:'Understand people without a language model.',raglab:'Cut pages, compare searches, use your own text.',build:'Plug the parts together and give it work.',net:'Press play and watch it learn.',models:'What fits on which device, and how fast?',plan:'A problem, a budget, and you choose the parts.'},LBO={rag:'raglab',search:'raglab',agents:'build',agentic:'build',tools:'build',memory:'build',small:'models',serving:'models',open:'models',neural:'net',learns:'net',paper:'papers',frames:'plan',studio:'plan',delegate:'plan'},labLink=id=>LBO[id]?`<a class="btn alt" href="#way-${LBO[id]}">${IC(XI.lab)}${LABX[LBO[id]][0]}</a>`:'',
 metro=group=>{
   const D=k=>S().part['way.'+k];
   const groups=[
     ['experiments','Experiments','flask-conical',['raglab','build','net','models','plan']],
     ['follow','Walkthroughs','route',['question','type','inside','rag','agent']],
     ['repair','Fix the AI','wrench',CASES.map(c=>c.id)],
     ['projects','Projects','hammer',['pown','pguard','phunt','preader']]
   ];
   const [key,title,,items]=groups.find(g=>g[0]===group)||groups[0];
   const repair=key==='repair',done=id=>repair?S().fix[id]===2:D(id);
   const complete=items.filter(done).length;
   const next=items.find(id=>!done(id))||items[0];
   const prompts={
     raglab:'Can you help your robot find the right answer in your notes?',
     build:'Give your robot tools and a job. What could go wrong?',
     net:'What does a network learn when you press Play?',
     models:'Which model will fit on your device?',
     plan:'Can you design a system that fits the brief?',
     question:'What happens when you press Send?',
     type:'Follow three messages through nine steps.',
     inside:'Watch a sentence become the next word.',
     rag:'Can you help Omar find the right answer?',
     agent:'Can your agent finish all three jobs?',
     pown:'Can your search find all five answers?',
     pguard:'What rules would keep an agent out of trouble?',
     phunt:'Six faults are hiding in a bot. Can you find five?',
     preader:'Can a computer understand people without a language model?'
   };
   const feature=repair?CASES.find(c=>c.id===next).t:prompts[next];
   const verb=complete===items.length?'Try again':repair?'Investigate':key==='projects'?'Open project':key==='follow'?'Follow along':'Open lab';
   const more={question:'Follow a message across the world.',type:'Three messages, nine steps.',inside:'Watch a sentence become the next word.',rag:'Help Omar find the right answer.',agent:'Three jobs. Make all of them go well.'};
   const cards=items.map(id=>{
      const c=repair&&CASES.find(c=>c.id===id),ok=done(id);
      const title=c?c.t:(LABX[id]?.[0]||WAYS[id].t);
      const text=c?c.at:LSH[id]||more[id];
      return `<a class="lab-card" href="#${c?'fix':'way'}-${id}">
       <span class="lab-art ${c?'repair-art':''}">${c?IC(LI[c.less.at(-1)]||'wrench'):PB(THB[id]())}</span>
       <span><strong>${title}</strong><span>${text}</span>${ok?'<small>✓ Completed</small>':c&&S().fix[id]?'<small>Fixed with help</small>':''}</span>${IC('arrow-right')}</a>`
   }).join('');
   return `<div class="wing lab-room">
   ${Quest.cover('lab','Hands-on learning','Labs',feature,`<a class="wing-primary" href="#${repair?'fix':'way'}-${next}">${verb} ${IC('arrow-right')}</a>`)}
   <div class="lab-switch" role="group" aria-label="Types of labs">${groups.map(([id,label,g])=>`<a href="#play-labs-${id}" ${id===key?'aria-current="page"':''}>${IC(g)}${label}</a>`).join('')}</div>
   <div class="wing-row"><h2>${title}</h2><span>${complete} of ${items.length} done</span></div>
   <div class="lab-grid">${cards}</div>
   <a class="wing-foot" href="#home-path">${IC('route')} Your path ${IC('arrow-right')}</a></div>`
 },
 labList=()=>`<ul class="mods pcs">${['raglab','build'].map(k=>pr1('#way-'+k,k,LABX[k][0],LSH[k],S().part['way.'+k])).join('')}${pr1('#fix','fix','Fix the AI',`Twelve broken systems, ${fixN()} fixed.`,0)}</ul><p style="margin-top:14px"><a href="#play-labs">All laboratories</a></p>`,
 // ways through the course. The one you opened last decides what comes next at the end of a lesson.
 now=()=>{try{return +localStorage.getItem('path-now')||0}catch(e){return 0}},setNow=n=>{try{localStorage.setItem('path-now',n)}catch(e){}},way=id=>{const n=now(),p=PATHS[n-1];return p&&p[4].includes(id)?n:0},
 nextOf=id=>{const n=way(id);if(!n)return ORDER[ORDER.indexOf(id)+1];return PATHS[n-1][4][PATHS[n-1][4].indexOf(id)+1]||0},
 pathList=()=>`<ul class="mods">${PATHS.map((p,i)=>{const k=p[4].filter(done).length;return row('#path-'+(i+1),IC(p[2]),p[0],`${p[1]} · ${p[4].length} lessons${k?`, ${k} finished`:''}`)}).join('')}</ul>`,
 pathPage=n=>{const p=PATHS[n-1];setNow(n);const nx=p[4].find(x=>!done(x));return head(p[0],p[3])+sec(`${nx?`<div class="row" style="margin-bottom:22px"><a class="btn" href="#learn-${nx}">${p[4].some(done)?'Go on':'Start'}: ${T(nx)}</a></div>`:''}<ol class="mods">${p[4].map((l,i)=>row('#learn-'+l,lic(l),T(l),`Step ${i+1}`,pips(l))).join('')}</ol><h2 style="margin-top:34px">And then fix these</h2>${clist(p[5].map(x=>CASES.find(c=>c.id==x)))}`)},
 // what you can do so far, and a copy of it for yourself
 progPage=()=>{const L=ORDER.map(lv),c=[0,1,2].map(i=>[L.filter(l=>l[i]).length,L.filter(l=>l.length>i).length]);return head('Your skill tree','Reading is enough to finish a lesson. The rest is there if you want more.')+sec(`<div id="tree">${TREE(lv,Math.max(300,Math.min(860,innerWidth-32)))}</div><p class="sm mute" style="margin:6px 0 28px">Each leaf is a lesson, and the ring shows a good next one. A leaf starts to turn green when you finish the lesson, and gets greener if you do more. Tap one to open it.</p><div class="two"><div>${c.map((x,i)=>`<div class="pr" style="grid-template-columns:76px minmax(0,1fr) 76px"><span>${LV[i]}</span>${bar(x[0]/x[1]*100)}<b>${x[0]} of ${x[1]}</b></div>`).join('')}<ul class="lvx"><li>${pipx(1)}<span><strong>Finished.</strong> You read it and marked it, or passed the quiz.</span></li><li>${pipx(2)}<span><strong>Use it.</strong> You did every exercise in the lesson.</span></li><li>${pipx(3)}<span><strong>Fix it.</strong> You repaired a broken system that is about it, with at most one wrong guess. ${c[2][1]} lessons have one.</span></li></ul></div>
 <div><h2 id="backup" tabindex="-1">Keep a copy</h2><p style="margin:12px 0 16px">Your progress is stored in this browser. If you clear it, it is gone. With a file you can bring it back, or take it to another device.</p><p class="sm mute">Includes reading positions. Existing bookmarks and drafts on this device take priority when restoring.</p><label class="chk" style="margin:12px 0"><input type="checkbox" id="with-projects"><span>Include project drafts. Your text and questions will be readable in the file or clipboard.</span></label><div class="row"><button class="btn" id="bs">${IC(XI.save)}Save to a file</button><button class="btn alt" id="bc">Copy as text</button></div><details class="mr" style="margin-top:12px"><summary>Bring it back</summary><p style="margin-bottom:10px">Choose the file, or paste the text. What you did here in the meantime stays.</p><label for="bf" class="btn alt" style="display:inline-flex;margin:0 0 10px">${IC(XI.load)}Choose the file</label><input type="file" id="bf" accept=".json,application/json,text/plain" class="vh"><label for="bt">Or paste the text here</label><textarea id="bt" class="ed" rows="3"></textarea><button class="btn alt" id="bl" style="margin-top:10px">Bring it back</button></details><p class="out" id="bm" aria-live="polite"></p></div></div>
 ${slips().length?`<p style="margin-top:26px"><a class="btn alt" href="#again">${IC(XI.turn)}Practise your mistakes</a></p>`:''}${TRACKS.map((t,i)=>`<h2 style="margin-top:38px">${t[0]}</h2><ul class="mods">${t[4].flatMap(p=>p[2]).map(l=>row('#learn-'+l,lic(l),T(l),'Lesson '+num(l),pips(l))).join('')}</ul>`).join('')}`)},
 // what went wrong: questions, exercises and broken systems. It decides what you practise next.
 slips=()=>weak().flatMap(w=>[...w.q,...w.p,...w.c]),NL=l=>l=='cert'?'Exam questions':T(l),
 weak=()=>{const K=Object.entries(S().miss||{}).filter(x=>x[1].n>0).sort((a,b)=>b[1].t-a[1].t).map(x=>x[0]),W={},add=(l,k,x)=>{if(!ORDER.includes(l)&&l!='cert')return;const o=W[l]=W[l]||{l,q:[],p:[],c:[]};o[k].push(x)},QI={};QS.forEach((_,i)=>QI[qk(i)]=i);K.forEach(k=>{const v=k.slice(2);if(k[0]=='q'&&QI[k]!=null)add(QS[QI[k]][0],'q',QI[k]);if(k[0]=='p'){const m=v.match(/^(\w+)\.(\d+)$/);if(m&&PARTS[m[1]]?.[m[2]]?.do)add(m[1],'p',+m[2])}if(k[0]=='c'){const c=CASES.find(c=>c.id==v);if(c)add(c.less[0],'c',c)}});return Object.values(W).sort((a,b)=>(b.q.length+b.p.length+b.c.length*2)-(a.q.length+a.p.length+a.c.length*2))},
 againPage=()=>{const W=weak(),n=W.reduce((a,w)=>a+w.q.length+w.p.length+w.c.length,0),mx=Math.max(1,...W.map(w=>w.q.length+w.p.length+w.c.length)),pl=(k,t)=>k?`${k} ${t}${k>1?'s':''}`:'',do1=w=>{const c=CASEOF(w.l);return w.p.length?['#learn-'+w.l+'-'+(LATE(w.l,w.p[0])?PARTS[w.l].length+'-x'+w.p[0]:(w.p[0]+1)+'-practice'),'Do the exercise again: '+PARTS[w.l][w.p[0]].t,XI.turn]:w.c.length?['#fix-'+w.c[0].id,'Repair it again: '+w.c[0].t,XI.bug]:c&&S().fix[c.id]!=2?['#fix-'+c.id,'Repair this: '+c.t,XI.bug]:LBO[w.l]?['#way-'+LBO[w.l],'Try it in the '+LABX[LBO[w.l]][0],XI.lab]:w.l=='cert'?['#exam','Study the exam topics',XI.more]:['#learn-'+w.l+'-1','Read the lesson once more',XI.more]};
  return head('Practise your mistakes',n?'Chosen from what you got wrong, and not from what you have read.':'')+sec(n?`${W.some(w=>w.q.length)?`<div class="row" style="margin-bottom:26px"><button class="btn" id="ga">${ic('exam')}Start a round of questions</button></div>`:''}<h2>Your weak spots</h2><div style="max-width:640px;margin:14px 0 30px">${W.slice(0,6).map(w=>`<div class="wk"><p><a href="${w.l=='cert'?'#exam':'#learn-'+w.l}">${NL(w.l)}</a><span class="sm mute">${[pl(w.q.length,'question'),pl(w.p.length,'exercise'),pl(w.c.length,'system')].filter(Boolean).join(', ')}</span></p>${bar((w.q.length+w.p.length+w.c.length)/mx*100)}</div>`).join('')}</div><h2>Do these next</h2><ul class="mods">${W.slice(0,4).map(w=>{const d=do1(w);return row(d[0],IC(d[2]),VE(d[1]),NL(w.l))}).join('')}</ul><p class="sm mute" style="margin-top:14px">Something leaves this list when you get it right.</p>`:`<p>Nothing here. When you get a question, an exercise or a broken system wrong, it is kept on this page until you get it right.</p><div class="row act"><a class="btn" href="#learn">To the lessons</a><a class="btn alt" href="#fix">${IC(XI.bug)}Fix the AI</a></div>`)},
 againRun=()=>{const g=q('#ga');if(g)g.onclick=()=>{const W=weak(),I=W.flatMap(w=>w.q).slice(0,8);for(const w of W){if(I.length>=6)break;for(const x of pick(w.l,5))if(I.length<6&&!I.includes(x))I.push(x)}start('again',shuf(I))}},
 pipx=n=>`<span class="lvs">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`,
 pack=()=>{
   const file={app:'TinyHops',v:2,saved:new Date().toISOString().slice(0,10),data:S()};
   try{
     file.reading=BOOKMARKS();
     if(q('#with-projects').checked)file.projects=projectDrafts(JSON.parse(localStorage.getItem(PJK)||'{}'));
   }catch(e){
     if(q('#with-projects').checked){q('#bm').textContent='Could not read project drafts. Uncheck the box to save progress alone.';return null}
     // A browser blocking storage can still export the in-memory score.
   }
   const text=JSON.stringify(file);
   if(new Blob([text]).size>2e6){q('#bm').textContent='Backup too large. Save progress without drafts or shorten the project text.';return null}
   return text;
 },
 // Only known fields and plain numbers get in, whatever the file says.
 unpack=t=>{let o;try{o=JSON.parse(t)}catch(e){return null}if(o?.app!=='TinyHops'||![1,2].includes(o.v)||typeof o.data!='object'||!o.data||Array.isArray(o.data))return null;const d=o.data,N=(v,m)=>Math.max(0,Math.min(m,Math.round(+v)||0)),E=x=>Object.entries(x&&typeof x=='object'?x:{}).filter(([k])=>/^[a-z0-9][\w.-]{0,59}$/i.test(k)&&k!='constructor').slice(0,5000),R=(x,f)=>Object.fromEntries(E(x).map(([k,v])=>[k,f(v)])),tm=v=>N(v?.t,Date.now());
  const projects=o.v===2&&o.projects?projectDrafts(o.projects):null;
  const marked=Object.fromEntries(E(d.marked).filter(([id])=>ORDER.includes(id)).map(([id,m])=>[id,{v:m?.v?1:0,t:tm(m)}]));
  return {reading:o.v===2?o.reading:null,projects,data:{marked,part:Object.fromEntries(E(d.part).filter(x=>x[1]).map(([k])=>[k,1])),best:R(d.best,v=>N(v,100)),game:R(d.game,v=>N(v,1000)),fix:R(d.fix,v=>N(v,2)),card:R(d.card,v=>({b:N(v?.b,5),t:tm(v)})),plan:R(d.plan,v=>({v:v?.v?1:0,t:tm(v)})),miss:R(d.miss,v=>({n:N(v?.n,9),t:tm(v)})),exam:N(d.exam,100)}}},
 progRun=re=>{
  const m=t=>q('#bm').textContent=t,load=t=>{
    let d;
    try{if(t.length<=2e6&&new Blob([t]).size<=2e6)d=unpack(t)}catch(e){}
    if(!d)return m("That isn't a valid TinyHops backup. Nothing was changed.");
    merge(d.data);
    let msg='Your progress is back.';
    try{if(restoreExtras(d))msg+=' Kept existing drafts on this device.'}
    catch(e){msg+=' Could not restore all bookmarks or drafts. Keep your backup.'}
    re();m(msg);
  };
  q('#bs').onclick=()=>{
    const text=pack();if(!text)return;
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download='tinyhops-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3);m('If no file appears, use "Copy as text" and keep the text in a note.')
  };
  q('#bc').onclick=()=>{
    const text=pack();if(!text)return;
    const f=()=>{q('#bt').value=text;q('#bt').closest('details').open=true;q('#bt').select();m('Copy the text from the field below "Bring it back".')};
    navigator.clipboard?navigator.clipboard.writeText(text).then(()=>m('Copied. Keep it in a note.'),f):f()
  };
  q('#bf').onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>2e6)return m('That file is too big to be a TinyHops file.');f.text().then(load,()=>m('The file could not be read.'))};q('#bl').onclick=()=>load(q('#bt').value.trim())},
 warn=()=>{if(q('#nosave')||!document.body)return;const e=document.createElement('div');e.id='nosave';e.className='sheet';e.setAttribute('role','status');e.innerHTML='<div><strong>Your progress isn\'t being saved</strong><p>This browser blocks it, or is full. <a href="#progress">Keep a copy yourself</a></p></div><button class="btn alt">Close</button>';e.querySelector('button').onclick=()=>e.remove();e.querySelector('a').onclick=()=>e.remove();document.body.append(e)};
 SLIPS((k,x)=>{const o=S().miss[k];slip(k,x);if(x||o?.n)save()});
 return{slips,againPage,againRun,lv,pips,fixHub,casePage,caseRun,wayPage,wayRun,metro,labLink,labList,pathList,pathPage,progPage,progRun,nextOf,way,setNow,warn,caseLink:id=>{const c=CASEOF(id);return c?`<a class="btn alt" href="#fix-${c.id}">${IC(XI.bug)}Fix a broken one</a>`:''}}};
let NEXTOF=id=>ORDER[ORDER.indexOf(id)+1],ENDAT=()=>'#learn';
