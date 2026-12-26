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
 const titles=['Robot school','The library','Pack a backpack','Robot works','Rescue grove','Sorting railway'];
 const visited=(s,id)=>PARTS[id].filter((_,n)=>s.game['story.'+id+'.'+n]).length;
 function hub(s){
   const done=ORDER.filter(k=>FIN(k,s)).length;
   let id=ORDER.find(k=>!FIN(k,s))||'whatai';
   try{const last=localStorage.getItem('picture-last');if(PictureBook.lessons.includes(last)&&!FIN(last,s))id=last}catch{}
   return `<div class="qm qm-hub">
     <div class="qm-heading"><div><small>YOUR JOURNEY · ${done} / ${ORDER.length}</small><h1 tabindex="-1">Learn by playing</h1></div></div>
     <div class="qm-resume"><a href="#play-robot" class="qm-pip">${pip()}<span>${name()}</span></a>
      <div><a class="qm-main" href="#learn-${id}-${partAt(id)}">${partAt(id)>1||visited(s,id)?'Continue':'Start'} ${PictureBook.lessons.indexOf(id)<5?'the basics':PictureBook.places[PictureBook.lessons.indexOf(id)]} ${IC('arrow-right')}</a>
      <div class="bk-switch"><a class="qm-sub" href="#library">${IC('search')} Find a lesson</a></div></div></div>
     <div class="qm-worlds">${worlds.map((name,i)=>{
       const list=ids(i),n=list.filter(k=>FIN(k,s)).length;
       return `<a href="#world-${i+1}" style="--world:${paint[i]}"><div class="qm-cover">${art(i)}<b>${i+1}</b></div>
       <div><strong>${name}</strong><span>${TRACKS[i][0]}</span>${progress(n,list.length)}<small>${n} / ${list.length} lessons</small></div></a>`
     }).join('')}</div>
     <a class="qm-level" href="#exam"><b>${IC('file-text')}</b><span><strong>Claude exam prep</strong><span>The last step, if you want the certificate</span></span><small>Open ›</small></a></div>`;
 }
 // A broken system after the lesson that explains it.
 const repair=(id,s)=>{const c=CASEOF(id);return c&&c.less[0]===id?`<a class="qm-level qm-repair" href="#fix-${c.id}"><b>${s.fix[c.id]===2?'✓':IC('bug')}</b><span><strong>Repair it: ${c.t}</strong><span>Something is broken. Find out why.</span></span><small>${s.fix[c.id]===2?'Repaired':'Open'} ›</small></a>`:''};
 function world(i,s){
   const list=ids(i),n=list.filter(id=>FIN(id,s)).length;
   return `<div class="qm qm-world" style="--world:${paint[i]}">
    <div class="qm-banner">${art(i)}<div><small>WORLD ${i+1} · ${n} / ${list.length}</small><h1 tabindex="-1">${worlds[i]}</h1></div></div>
    ${TRACKS[i][4].map(([name,,group],unit)=>`<h2${name==='Living with AI'?' id="living-with-ai"':''}>${name}</h2>${group.map(id=>{
       const idx=PictureBook.lessons.indexOf(id),seen=idx>=0?visited(s,id):0;
       return `<a class="qm-level" href="#learn-${id}-${partAt(id)}"><b>${FIN(id,s)?'✓':ORDER.indexOf(id)+1}</b><span><strong>${MODS.find(m=>m.id===id).t}</strong>${idx>=0?`<span>${HOOK[id][0]}</span>${seen?progress(Math.min(seen,PARTS[id].length),PARTS[id].length):''}`:''}</span><small>${FIN(id,s)?'Review':partAt(id)>1?'Resume':idx>=0?'Play':'Read'} ›</small></a>${repair(id,s)}`
    }).join('')}${unit===0?`<a class="qm-main" style="margin-top:16px" href="#play-${feature[i]}-1">${IC('play')} Play ${titles[i]}</a>`:''}`).join('')}</div>`
 }
 return {hub,world,worlds}
})();
