// Navigation, the companion and mission progress. Reading positions stay independent.
const Quest=(()=>{
 const worlds=['AI Origins','Smart City','Inside the Mind','AI Factory','Discovery Island','Real World'];
 const skills=['Sort','Retrieve','Predict','Plan','Navigate','Inspect'];
 const medals=['boxes','file-search','brain','route','compass','search-check'];
 const paint=['#007f71','#b44a22','#7543c2','#ae500e','#087386','#1e62ad'];
 const ids=i=>TRACKS[i][4].flatMap(u=>u[2]);
 const art=i=>`<span class="qm-image qm-p${i}" aria-hidden="true"></span>`;
 const name=()=>IslandPlay.myRobot().n;
 const pip=()=>`<span class="ip-bot" style="--shell:${IslandPlay.myRobot().c}" aria-hidden="true"><i></i><b></b></span>`;
 const personalised=s=>s.replace(/\bPip\b/g,()=>name());
 const cleared=(s,id)=>s.game['quest.'+id]>=2;
 const abilities=s=>worlds.map((_,i)=>ids(i).some(id=>cleared(s,id)));
 const unlocked=s=>abilities(s).filter(Boolean).length;
 function resume(s){
   let last;
   try{last=localStorage.getItem('quest-last')}catch{}
   const pos=Math.max(ORDER.indexOf(last),0);
   return ORDER.slice(pos).concat(ORDER.slice(0,pos)).find(id=>!cleared(s,id))||ORDER[0];
 }
 const action=(id,s)=>`<a class="qm-main" href="#mission-${id}">${cleared(s,id)?'Replay':ORDER.some(k=>s.game['quest.'+k])?'Continue':'Start'} · ${Missions[id].title} ${IC('arrow-right')}</a>`;
 const progress=(n,m)=>`<span class="qm-progress"><i style="width:${n*100/m}%"></i></span>`;
 const status=(s,id)=>cleared(s,id)?'Cleared':s.game['quest.'+id]?'In progress':'Play';
 function hub(s){
   const id=resume(s),count=ORDER.filter(k=>cleared(s,k)).length;
   return `<div class="qm qm-hub">
     <div class="qm-heading"><div><small>YOUR ADVENTURE · ${count} / ${ORDER.length}</small><h1 tabindex="-1">Learn by playing</h1></div><a href="#library">${IC('library')} Lessons</a></div>
     <div class="qm-resume"><a href="#companion" class="qm-pip">${pip()}<span>${name()} · ${unlocked(s)}/6</span></a>
      <div>${action(id,s)}<a class="qm-sub" href="#companion">See ${name()}’s skills ${IC('arrow-right')}</a></div></div>
     <div class="qm-worlds">${worlds.map((name,i)=>{
       const list=ids(i),done=list.filter(k=>cleared(s,k)).length;
       return `<a href="#world-${i+1}" style="--world:${paint[i]}"><div class="qm-cover">${art(i)}<b>${i+1}</b></div>
       <div><strong>${name}</strong><span>${TRACKS[i][0]}</span>${progress(done,list.length)}<small>${done} / ${list.length} missions</small></div></a>`
     }).join('')}</div></div>`;
 }
 function world(i,s){
   const list=ids(i),n=list.filter(id=>cleared(s,id)).length;
   return `<div class="qm qm-world" style="--world:${paint[i]}">
    <div class="qm-banner">${art(i)}<div><small>WORLD ${i+1} · ${n} / ${list.length}</small><h1 tabindex="-1">${worlds[i]}</h1></div></div>
    ${TRACKS[i][4].map(([name,,group])=>`<h2>${name}</h2>${group.map(id=>`<a class="qm-level" href="#mission-${id}"><b>${cleared(s,id)?'✓':ORDER.indexOf(id)+1}</b><span><strong>${Missions[id].title}</strong><span>${MODS.find(m=>m.id===id).t}</span></span><small>${status(s,id)} ›</small></a>`).join('')}`).join('')}</div>`;
 }
 function companion(s){
   return `<div class="qm qm-world"><div class="qm-banner">${art(0)}<div><small>${unlocked(s)} / 6 SKILLS</small><h1 tabindex="-1">${name()}’s workshop</h1></div></div>
   <h2>Teach ${name()} a skill in each world</h2><a class="qm-read" href="#play-robot">Meet ${name()} in Hop Islands →</a><p>Clear one mission in a world to activate its skill. Try the skill on a sample job here.</p>
   ${abilities(s).map((on,i)=>`<div style="--world:${paint[i]}"><a class="qm-level" href="#world-${i+1}"><b>${IC(medals[i])}</b><span><strong>${skills[i]}</strong><span>${worlds[i]}</span></span><small>${on?'Active':'Train'} ›</small></a>
   ${on?`<details><summary>${demos[i][0]}</summary><div class="qm-skill" data-demo="${i}"></div></details>`:''}</div>`).join('')}</div>`
 }
 const demos=[
   ['Sort the mail',['My internet is down','Lower my bill','A new customer'],t=>/bill/.test(t)?'Billing':/internet/.test(t)?'Faults':'Human review'],
   ['Find a page',['ERR-4471','Moving house','ERR-9999'],t=>({'ERR-4471':'Error codes · Check the modem cable.','Moving house':'Moving house · Give two weeks of notice.'})[t]||'No matching page.'],
   ['Estimate a job',[2,4,8,12].map(n=>n+' rooms'),t=>2+2*parseInt(t)+' hours including setup'],
   ['Plan a reply',['Draft only','With approval'],t=>'Read → find evidence → draft'+(t==='Draft only'?' → stop':' → ask for approval → wait')],
   ['Find the nearest exit',['2 east, 4 north','6 east, 3 north','2 east, 2 north'],t=>{
     const [a,b]=t.match(/[0-9]+/g).map(Number);
     return (a===b?'Either exit':a<b?'East':'North')+' · '+Math.min(a,b)+' steps'
   }],
   ['Check a transfer',[3,4,5].map(n=>n+' of 5 pieces'),t=>parseInt(t)===5?'Complete · verify the file':(5-parseInt(t))+' missing · resume the transfer']
 ];
 function demoRun(){
   document.querySelectorAll('.qm-skill').forEach(el=>{
     const [title,items,run]=demos[+el.dataset.demo];
     el.innerHTML=`<select aria-label="${title}">${items.map(v=>`<option>${v}</option>`).join('')}</select><p role="status"></p>`;
     const input=el.querySelector('select');
     input.onchange=()=>{el.querySelector('p').textContent=run(input.value)};
     input.onchange()
   })
 }
 const extras={whatai:'school',learns:'school',words:'library',rag:'library',context:'backpack',memory:'backpack',search:'grove',agentic:'works',delegate:'rail'};
 function mission(view,id,s,save){
   const m=Missions[id],i=trackOf(id),n=ORDER.indexOf(id),key='quest.'+id;
   try{localStorage.setItem('quest-last',id)}catch{}
   if(!s.game[key]){s.game[key]=1;save()}
   const html=`<div class="qm qm-mission" style="--world:${paint[i]}">
    <div class="qm-banner">${art(i)}<div><small>${worlds[i].toUpperCase()} · MISSION ${n+1}</small><h1 tabindex="-1">${m.title}</h1></div></div>
    <div class="qm-instruction">${pip()}<p>${cmd(personalised(m.goal))}</p></div>
    <div class="qm-stage"></div><div class="qm-outcome" role="status"></div>
    <div class="qm-options"><button data-hint aria-expanded="false">${IC('lightbulb')} Hint</button><button data-again>${IC('refresh-cw')} Retry</button><a href="#learn-${id}">${IC('book-open-check')} Read lesson</a></div>
    <p class="qm-help" hidden>${m.hint}</p>
    ${extras[id]?`<a class="qm-read" href="#play-${extras[id]}-1">${IC('play')} Bonus game · ${IslandRules.games[extras[id]].name}</a>`:''}</div>`;
   view(html);
   const root=document.querySelector('.qm-mission'),stage=root.querySelector('.qm-stage'),hint=root.querySelector('.qm-help'),help=root.querySelector('[data-hint]');
   help.onclick=()=>{hint.hidden=!hint.hidden;help.setAttribute('aria-expanded',!hint.hidden);if(!hint.hidden)hint.scrollIntoView({block:'nearest'})};
   root.querySelector('[data-again]').onclick=()=>mission(view,id,s,save);
   let won=false,ready=false;
   function win(){
     if(!ready||won||!stage.isConnected)return;
     won=true;
     const newSkill=!abilities(s)[i];
     s.game[key]=2;save();
     const next=ORDER[n+1],end=root.querySelector('.qm-outcome');
     // Pull the recap directly from the same blocks as the reading edition.
     const recap=PARTS[id].at(-1).b.filter(block=>['ul','p'].includes(block[0]));
     const notes=courseHTML({b:recap});
     end.innerHTML=`<div class="qm-win"><strong>${IC('circle-check')} Mission clear!</strong>${newSkill?`<a href="#companion">${name()} learned to ${skills[i].toLowerCase()} →</a>`:''}<p>${cmd(personalised(m.lesson))}</p><details class="qm-recap"><summary>Lesson recap</summary>${notes}</details><a class="qm-main" href="${next?'#mission-'+next:'#learn'}">${next?'Next · '+Missions[next].title:'All worlds'} ${IC('arrow-right')}</a></div>`;
     requestAnimationFrame(()=>{if(end.isConnected)end.scrollIntoView({block:'nearest',behavior:calm()?'instant':'smooth'})});
   }
   if(m.lab){
     stage.classList.add('crs');
     stage.innerHTML='<div class="do"></div>';
     const d=PARTS[id][m.lab-1].do;
     d.k(stage.firstChild,d,win);
   }else m.play(stage,win);
   ready=true;
 }
 return {hub,world,companion,demoRun,mission,resume,cleared};
})();
