// World navigation and lesson progress.
const Quest=(()=>{
 const worlds=['AI Origins','Smart City','Inside the Mind','AI Factory','Discovery Island','Real World'];
 const paint=['#007f71','#b44a22','#7543c2','#ae500e','#087386','#1e62ad'];
 const ids=i=>TRACKS[i][4].flatMap(u=>u[2]);
 const art=i=>`<span class="qm-image qm-p${i}" aria-hidden="true"></span>`;
 const name=()=>IslandPlay.myRobot().n;
 const pip=()=>PictureBook.robot();
 const progress=(n,m)=>`<span class="qm-progress"><i style="width:${n*100/m}%"></i></span>`;
 const feature=['school','library','backpack','works','grove','rail'];
 const visited=(s,id)=>PARTS[id].filter((_,n)=>s.game['story.'+id+'.'+n]).length;
 // Resume a real bookmark (including restored progress), then offer the next
 // unfinished lesson in the course. Solving a scene never marks a lesson done.
 function bookmark(s){
   let last;
   try{last=localStorage.getItem('at-last')||localStorage.getItem('picture-last')}catch{}
   const next=ORDER.find(k=>!FIN(k,s));
   const id=ORDER.includes(last)&&!FIN(last,s)?last:next||ORDER[0];
   const page=next?partAt(id):1;
   const resume=next&&(id===last||page>1||PSEEN(id,page-1,s)||visited(s,id)>0);
   return {id,page,resume,review:!next,href:'#learn-'+id+'-'+page}
 }
 const topics=['Teach a machine','Use AI in daily life','See how models think','Build tools and agents','Test new ideas','Explore real apps'];
 // Shared illustrated headings use the same companion as the live lessons.
 function cover(kind,meta,title,lead,actions=''){
   return `<div class="wing-cover wing-${kind}">
    <div class="wing-copy"><div class="wing-meta">${meta}</div><h1 tabindex="-1">${title}</h1>
    <p>${lead}</p>${actions?'<div class="wing-actions">'+actions+'</div>':''}</div>
    <span class="wing-pip" aria-hidden="true">${pip()}</span>
   </div>`
 }
 function shortcuts(){
   return `<div class="qm-links">
    <a href="#home-path">${IC('route')} Your path</a>
    <a href="#exam">${IC('graduation-cap')} Exam concepts</a>
    <a href="#play-labs">${IC('flask-conical')} Labs</a>
    <a href="#learn-models-4">${IC('play')} Word trails</a>
   </div>`
 }
 function hub(s,home=false,guide=''){
   const {id,page,resume,review,href}=bookmark(s);
   const done=ORDER.filter(k=>FIN(k,s)).length;
   const first=!done&&!resume&&id===ORDER[0];
   const world=worlds.find((_,i)=>ids(i).includes(id));
   const title=MODS.find(m=>m.id===id).t;
   const heading=review?'All worlds complete':first?'Learn AI with '+name():title;
   const lead=review?'You finished all '+done+' lessons. Revisit a favourite or play the first story again.':
     first?'Two hundred emails just arrived. Can you teach '+name()+' where each one goes?':
     resume?PARTS[id][page-1].t:HOOK[id][1];
   const meta=review?'Your journey · '+done+' / '+ORDER.length:
     world+' · Lesson '+(ORDER.indexOf(id)+1)+' · '+(resume?'Page '+page+' of '+PARTS[id].length:minOf(id)+' min');
   const bot=`<a class="qm-pip" href="#play-robot" aria-label="Customize ${name()}">${pip()}</a>`;
   const buttons=`<div class="qm-actions"><a class="qm-main" href="${href}">${review?'Play again':resume?'Continue':first?'Start playing':'Start lesson'} ${IC('arrow-right')}</a></div>`;
   const intro=home?`<div class="qm-resume qm-hero">
      ${bot}<div class="qm-copy"><div class="qm-meta">${meta}</div><h1 tabindex="-1">${heading}</h1><p>${lead}</p>${buttons}</div>
     </div>
     <div class="qm-heading"><h2>Explore the worlds</h2><a href="#library">${IC('library')} All lessons</a></div>`:
     `<div class="qm-heading"><div><small>${done} of ${ORDER.length} lessons complete</small><h1 tabindex="-1">Your lessons</h1></div><a href="#library">${IC('library')} All lessons</a></div>
     <div class="qm-resume qm-compact">${bot}<div class="qm-current"><span>${meta}</span><strong>${title}</strong></div>${buttons}</div>`;
   return `<div class="qm qm-hub ${home?'qm-homepage':'qm-catalog'}">${intro}
     <div class="qm-worlds">${worlds.map((name,i)=>{
       const list=ids(i),n=list.filter(k=>FIN(k,s)).length;
       return `<a href="#world-${i+1}" style="--world:${paint[i]}"><div class="qm-cover">${art(i)}<b>${i+1}</b></div>
       <div><strong>${name}</strong><span>${topics[i]}</span>
         <div class="qm-count">${n===list.length?'Complete':n?n+' of '+list.length+' complete':list.length+' lessons'} ${IC('arrow-right')}</div>
         ${n?progress(n,list.length):''}</div></a>`
     }).join('')}</div>
     ${shortcuts()}
     ${guide?'<details class="qm-guide"><summary>How TinyHops works</summary>'+guide+'</details>':''}</div>`
 }
 // A broken system after the lesson that explains it.
 const repair=(id,s)=>{const c=CASEOF(id);return c&&c.less[0]===id?`<a class="qm-level qm-repair" href="#fix-${c.id}"><b>${s.fix[c.id]===2?'✓':IC('bug')}</b><span><strong>Repair it: ${c.t}</strong><span>Something is broken. Find out why.</span></span><small>${s.fix[c.id]===2?'Repaired':'Open'} ›</small></a>`:''};
 function world(i,s){
   const list=ids(i),n=list.filter(id=>FIN(id,s)).length;
   const game=feature[i],level=IslandPlay.progress(s).resume(game);
   return `<div class="qm qm-world" style="--world:${paint[i]}">
    <div class="qm-banner">${art(i)}<div><small>WORLD ${i+1} · ${n} / ${list.length}</small><h1 tabindex="-1">${worlds[i]}</h1></div></div>
    ${TRACKS[i][4].map(([name,,group],unit)=>`<h2${name==='Living with AI'?' id="living-with-ai"':''}>${name}</h2>${group.map(id=>{
       const idx=PictureBook.lessons.indexOf(id),seen=idx>=0?visited(s,id):0;
       return `<a class="qm-level" href="#learn-${id}-${partAt(id)}"><b>${FIN(id,s)?'✓':ORDER.indexOf(id)+1}</b><span><strong>${MODS.find(m=>m.id===id).t}</strong>${idx>=0?`<span>${HOOK[id][0]}</span>${seen?progress(Math.min(seen,PARTS[id].length),PARTS[id].length):''}`:''}</span><small>${FIN(id,s)?'Review':partAt(id)>1?'Resume':idx>=0?'Play':'Read'} ›</small></a>${repair(id,s)}`
    }).join('')}${unit===0?`<a class="qm-main" style="margin-top:16px" href="#play-${game}-${level}">${IC('play')} Play ${IslandRules.games[game].name}</a>`:''}`).join('')}</div>`
 }
 return {hub,world,worlds,art,cover,bookmark}
})();
