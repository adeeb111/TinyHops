// Each Basics page starts with a single manipulable illustration.
// All scene state belongs to that page. The lesson reader is mounted separately.
const PictureBook=(()=>{
 const lessons=Object.keys(Chapters);
 const places=lessons.map(id=>Chapters[id].place);
 const scenery=[0,1,2,3,1];

 const text=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
 const robot=()=>`<svg class="pb-bot" aria-hidden="true" viewBox="-28 -64 56 66" style="--metal:${IslandPlay.myRobot().c}">${pipArt()}</svg>`;
 const item=(x,y,v,c='')=>`<div class="pb-obj ${c}" style="left:${x}%;top:${y}%">${v}</div>`;
 const tap=(x,y,id,v,c='')=>`<button type="button" class="pb-obj pb-tap ${c}" style="left:${x}%;top:${y}%" data-press="${id}">${v}</button>`;
 const banner=v=>item(50,11,v,'pb-sign');
 const line=(a,b,c,d,w=3,color='#237e84')=>`<path d="M${a} ${b} L${c} ${d}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
 const svg=inner=>`<svg aria-hidden="true" class="pb-ink" viewBox="0 0 360 300" preserveAspectRatio="none">${inner}</svg>`;
 const place=(x,y)=>item(x,y,robot(),'pb-player');
 const drag=(x,y,label)=>`<button type="button" class="pb-drag pb-obj" aria-label="${label}" style="left:${x}%;top:${y}%">${robot()}</button>`;
 
 const fixed=n=>Number(n.toFixed(2));
 const point=(e,el)=>{const r=el.getBoundingClientRect();return [(e.clientX-r.x)/r.width*100,(e.clientY-r.y)/r.height*100]};
 // Each spread and its Read thumbnail use the same painted tile.
 function paint(el,id){
   const {tile}=Chapters[id], i=lessons.indexOf(id)-5;
   if(tile!=null)el.classList.add('st-voyage');
   el.style.setProperty('--cx',(tile!=null?tile%4*100/3:i%2*100)+'%');
   el.style.setProperty('--cy',(tile!=null?Math.floor(tile/4)*25:Math.floor(i/2)*100/3)+'%');
 }
 // What the lesson already has is better than a choice between two cards. A page
 // with a simulation or a moving picture uses that as its scene.
 function real(id,n){
   if(lessons.indexOf(id)<5||Machines[id])return null;
   const p=PARTS[id][n];
   return typeof p.do?.k==='function'?'.do':p.mov?'.mv1':p.b.some(x=>x[0]==='try')?'.ty':p.b.some(x=>x[0]==='fig')?'.fg':p.do?'.do':null
 }
 // The painting is the top of the frame. The robot says what the picture shows
 // or what there is to do. The picture itself keeps its own controls.
 function frame(box,part,id,n,done){
   const scenery=document.createElement('div'),talk=document.createElement('div'),face=document.createElement('span');
   box.className='pb pw';box.textContent='';
   scenery.className='pb-board st-board sv-top';scenery.setAttribute('aria-hidden','true');paint(scenery,id);
   talk.className='sv-talk';face.className='sv-face';face.innerHTML=robot();talk.append(face);
   const task=PARTS[id][n].do,pic=part.matches('.do')&&part.parentElement?.querySelector(':scope > .pw-pic');
   box.append(scenery);if(pic&&!pic.querySelector('details,pre,button'))box.append(pic);box.append(part);
   if(part.matches('.do')&&task.k==='sort'){
     const p=document.createElement('p');p.setAttribute('aria-live','polite');p.innerHTML=cmd(task.q);
     part.replaceChildren(talk);talk.append(p);
     const key='p.'+id+'.'+n,tell=wrong=>part.dispatchEvent(new CustomEvent('exercise-result',{bubbles:true,detail:{key,wrong}}));
     const say=(t,mood)=>{p.innerHTML=cmd(t);talk.dataset.mood=mood;const bot=face.firstChild;if(mood&&!calm())bot.animate(mood==='ok'?[{translate:'0 0'},{translate:'0 -9px'},{translate:'0 0'}]:[{rotate:'0deg'},{rotate:'-12deg'},{rotate:'9deg'},{rotate:'0deg'}],{duration:380})};
     Desk.trays(part,task,scenery,say,()=>{let missed=false;return {miss:()=>{missed=true;tell(true)},done:()=>{if(!missed)tell(false);done()}}});
     box.classList.add('pw-desk');return
   }
   const words=part.querySelector(':scope > .mc,:scope > figcaption')||part.querySelector(':scope > p');
   if(words){words.before(talk);talk.append(words)}
   const steps=part.querySelector('.fc span');
   const seen=()=>{const m=steps?.textContent.match(/(\d+) of (\d+)/);if(!steps||m&&m[1]===m[2])done()};
   part.addEventListener('click',()=>setTimeout(seen,0));part.addEventListener('input',seen)
 }
 function attach(view,id,n,state,save){
   const index=lessons.indexOf(id);
   if(index<0)return;
   try{localStorage.setItem('picture-last',id)}catch{}
   const crs=view.querySelector('.pt .crs'),h=crs.querySelector('h1'),reader=document.createElement('details');
   crs.style.setProperty('--metal',IslandPlay.myRobot().c);
   reader.className='pb-reader';
   reader.innerHTML=`<summary>${IC('book-open-check')} The explanation</summary>`;
   while(h.nextSibling)reader.append(h.nextSibling);

   const box=document.createElement('div');box.className='pb';
   crs.append(box,reader);crs.classList.add('pb-page');
   const actions=view.querySelector('.pnav'),next=actions.querySelector('#pn');
   if(n<PARTS[id].length-1)next.textContent='Next';
   else if(next.hasAttribute('data-fin')){
     const forward=document.createElement('a');forward.className='btn';forward.href=NEXTL(id);forward.textContent='Next lesson';
     next.removeAttribute('id');next.className='pb-finish';next.textContent='Mark as finished';
     reader.append(next);forward.id='pn';actions.querySelector('.w').append(forward);
   }
   const part=real(id,n)&&reader.querySelector(real(id,n));
   if(part){
     const key='story.'+id+'.'+n;
     frame(box,part,id,n,()=>{if(!state.game[key]){state.game[key]=1;save()}});
     return
   }
   const name=IslandPlay.myRobot().n;
   box.innerHTML=`<div class="pb-board ${index>=5?'st-board st-'+id:'pb-bg'+scenery[index]}"><div class="pb-field"></div></div>
    <div class="pb-panel"></div><div class="pb-comment"><div aria-live="polite" class="pb-says"></div><button type="button" data-rewind aria-label="Reset scene">${IC('refresh-cw')}</button></div>`;
   const board=box.firstChild,field=board.firstChild,panel=box.querySelector('.pb-panel'),says=box.querySelector('.pb-says');
   if(index>=5)paint(board,id);
   if(Machines[id])box.classList.add('mx');
   const q=s=>box.querySelector(s);
   const clean=s=>s.replace(/\bPip\b/g,()=>name);
   function note(s){says.textContent=clean(s)}
   let actionsMap={},moving=false;
   function stage(markup){
     const actor='.pb-drag,.pb-player,.mx-pip',before=field.querySelector(actor)?.getBoundingClientRect();
     const focusKey=field.contains(document.activeElement)?document.activeElement.dataset.press:null;
     field.innerHTML=markup;
     if(focusKey!=null)field.querySelector('[data-press="'+focusKey+'"]')?.focus({preventScroll:true});
     if(!before||calm())return;
     const pip=field.querySelector(actor);
     if(!pip)return;
     const after=pip.getBoundingClientRect(),dx=before.x-after.x,dy=before.y-after.y;
     if(Math.hypot(dx,dy)>8&&index!==4){
       const arc=Math.min(26,Math.hypot(dx,dy)*.25);
       pip.animate([{translate:dx+'px '+dy+'px'},{translate:dx*.42+'px '+(dy*.42-arc)+'px'},{translate:'0 0'}],{duration:350,easing:'ease-out'})
     }
   }
   function react(mood){
     board.dataset.mood=mood;
     if(calm())return;
     const bot=q('.pb-bot');
     bot?.animate(mood==='oops'?[{rotate:'0deg'},{rotate:'-13deg'},{rotate:'9deg'},{rotate:'-5deg'},{rotate:'0deg'}]:
       [{translate:'0 0'},{translate:'0 -8px',rotate:'5deg'},{translate:'0 0'}],{duration:410})
   }
   function fly(k,fail){
     const stamp=document.createElement('span');stamp.className='pb-envelope';stamp.setAttribute('aria-hidden','true');
     if(calm())return;
     board.append(stamp);
     const origin={left:'50%',top:'27%',rotate:'-9deg',opacity:1},
       dest={left:k?'76%':'24%',top:'72%',rotate:k?'16deg':'-16deg',opacity:1};
     stamp.animate(fail?[origin,dest,{...origin,opacity:0}]:[origin,{...dest,offset:.86},{...dest,opacity:0}],{duration:fail?650:510,easing:'ease-in-out'}).onfinish=()=>stamp.remove()
   }
   function bars(...children){panel.innerHTML=children.join('')}
   const button=(id,label,cls='')=>`<button class="pb-act ${cls}" type="button" data-press="${id}">${label}</button>`;
   const slider=(key,label,min,max,step,val,unit='')=>`<label class="pb-slider"><span>${label} <output>${val}${unit}</output></span><input aria-label="${label}" data-slide="${key}" type="range" value="${val}" min="${min}" max="${max}" step="${step}" data-unit="${unit}"></label>`;
   const register=(key,f)=>actionsMap[key]=f;
   // One decision per spread, shared by Play and Read. Only a successful
   // decision counts toward the map. Reading and navigation stay independent.
   const chapter=Chapters[id], [,task,yes,positive,no,negative]=chapter.pages[n];
   const city=index>=5, game=document.createElement('div');
   let solved=false;
   const progressKey='story.'+id+'.'+n;
   // Shuffle a balanced deck once per lesson, so neither side always wins.
   const sides=chapter.pages.map((_,i)=>(i+index)%2);
   let seed=id.split('').reduce((s,c)=>Math.imul(31,s)+c.charCodeAt(0),1);
   for(let i=sides.length-1;i>0;i--){
     seed=(Math.imul(seed,1664525)+1013904223)>>>0;
     const j=Math.floor(seed/4294967296*(i+1));
     [sides[i],sides[j]]=[sides[j],sides[i]];
   }
   const order=sides[n];
   const swap=order?[1,0]:[0,1];
   game.className='st-decision';
   if(!city)box.append(game);
   function record(){
     if(!solved)return;
     if(!state.game[progressKey]){state.game[progressKey]=1;save()}
   }
   function outcome(k){
     const [label,why]=(k===0?positive:negative).split('~');
     return {label,why}
   }
   function choose(k){
     if(moving)return;
     const {label,why}=outcome(k);
     solved=k===0;
     record();
     box.dataset.outcome=solved?'pass':'retry';
     if(city){
       renderCity(k);
       note(why);
     }else{
       actionsMap.demonstrate?.(k);
       game.querySelectorAll('[data-decision]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.decision===k)));
       game.querySelector('output').textContent=label+' · '+why;
     }
     react(solved?'yay':'oops');
   }
   function drawDecision(){
     delete box.dataset.outcome;
     solved=false;
     if(city){
       renderCity();
       movable((x,y)=>{
         if(x<=40||x>=60)choose(swap[Number(x>=50)]);
         else renderCity()
       });
       note('Drag Pip to a choice or tap it. You can try both.');
     }else{
       game.innerHTML='<strong>'+text(task)+'</strong><div>'+swap.map(k=>'<button data-decision="'+k+'" type="button" aria-pressed="false">'+text(k?no:yes)+'</button>').join('')+'</div><output aria-live="polite"></output>';
       game.querySelectorAll('button').forEach(b=>b.onclick=()=>choose(+b.dataset.decision));
     }
   }
   // Physical objects and signals on each of the eight desks.
   function machine(k){
     const lit=k!=null,good=k===0;
     const ink=lit?good?'#80ffe3':'#ff9873':'#ffcf68';
     const body={
       delegate:'<circle cx="48" cy="36" r="26"/><path d="M48 18V36 L'+(good?66:lit?30:55)+' '+(lit?41:21)+'"/><path d="M42 4h12"/>',
       verify:'<path d="M15 8h46v52H15z M24 20h24M24 29h16"/><circle cx="58" cy="36" r="17" fill="#142f40"/><path d="M71 50l14 14"/>',
       safety:'<rect x="26" y="30" width="44" height="32" rx="7"/><path d="M34 30V20a14 14 0 1 1 28 0v'+(lit&&!good?0:10)+'M48 43v7"/>',
       career:'<path d="M19 19h58v42H19z M37 18V9h22v9M19 35h58 M44 32v9h8v-9"/>',
       rag:'<path d="M12 56h72 M19 53V13h14v40 M38 53V9h15v44 M70 54L57 17l12-4 13 37z M23 24h6M42 19h7"/>',
       prompts:'<path d="M12 9h71v43H41L25 64V52H12z M23 22l9 8-9 8M43 38h22"/>',
       context:'<path d="M11 22v-9h29l9 9h31v11M8 28h78l-9 32H18z M35 41h25"/>',
       evals:'<path d="M11 59h75M22 50V35M39 50V21M56 50V29M73 50V'+(lit&&!good?45:9)+'" stroke-width="8"/>'
     }[id];
     return '<svg class="st-machine" aria-hidden="true" viewBox="0 0 96 72" fill="none" stroke="'+ink+'" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
   }
// The same two endpoints are usable by touch, dragging Pip or a keyboard.
   // Switch the mechanism in the illustration, not just the feedback colour.
   function voyageArt(k){
     const good=k===0,bad=k===1,lit=k!=null;
     const gold='#ffd87a',paper='#fff5ce',ink='#143047',teal='#74e1db',red='#ff956e';
     const light=lit?(bad?red:'#7dffc5'):gold;
     const range=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
     const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
     const path=(d,c,w=3,fill='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'"/>';
     const box=(x,y,w,h,c,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
     const turn=(a,v,x=0,y=0)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+v+'</g>';
     const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-weight="800" font-family="system-ui" text-anchor="middle" fill="'+ink+'" font-size="15" stroke="none">'+text(t)+'</text>';
     const tick=()=>bad?path('M-8 -8L8 8M8 -8L-8 8',red,6):path('M-12 0l8 8 16-17',light,6);
     const seal=()=>dot(0,0,18,ink)+(lit?tick():dot(0,0,8,gold));
     let art='';
     if(['breakin','banks','aisec','ap2','hire'].includes(id)){
       // The vault catches on a single hinge if a check was missed.
       art=box(-33,-33,66,66,'#7cbfc0',8)+box(-27,-27,54,54,ink)+
         range(4,i=>box(-20,11-i*7,27,7,gold))+
         turn(bad?36:good?0:-9,box(-29,-28,58,56,light,7)+dot(0,0,21,ink)+
           range(6,i=>turn(i*60,path('M0 0V-16',light,4)))+dot(0,0,8,paper),27,25);
     }else if(['values','belief','lifethrift','trust','mind'].includes(id)){
       const angle=bad?23:good?0:-10;
       const pan=x=>turn(-angle,path('M'+(x-16)+' 9l16-25 16 25Z',gold,2)+
         dot(x,2,10,x<0?teal:light)+path('M'+(x-16)+' 9q16 23 32 0Z',ink,2,gold),x,-16);
       art=path('M0 -22V29M-23 30H23',ink,10)+path('M0 -22V29M-23 30H23',gold,5)+
         turn(angle,path('M-34 -16H34',ink,8)+path('M-34 -16H34',gold,4)+pan(-32)+pan(32),0,-16)+dot(0,-16,6,paper);
     }else if(['gpt','paper','tinyown','gemini','interp','shrink','neurosym','gptsys','small','cogarch'].includes(id)){
       const nodes=[-24,0,24];
       art=nodes.map((y,i)=>nodes.map((z,j)=>{
         const hit=lit&&(i===n%3||j===(n+k)%3);
         return path('M-34 '+y+'L34 '+z,hit?light:ink,hit?5:2)
       }).join('')).join('')+nodes.map((y,i)=>dot(-34,y,9,i===n%3?light:paper)+dot(34,y,9,lit&&i===(n+k)%3?light:teal)).join('');
       if(id==='gpt'&&n===0)art+=box(-25,-11,50,22,light)+label(0,5,good?'sea':bad?'?':'port');
     }else if(['serving','bigown','veraxfer','frames','a2a','agentic','protos'].includes(id)){
       const count=good?5:bad?2:3;
       art=path('M-46 25H46M-46 31H46',paper)+box(-41,-10,82,29,ink,8)+
         box(-39,-21,78,35,light,5)+range(5,i=>box(i*14-33,-13,10,18,i<count?ink:paper,2))+
         range(3,i=>dot(i*29-29,18,9,ink)+dot(i*29-29,18,4,gold));
       if(bad)art=turn(-12,art);
     }else if(['diffusion','scenebrick','clip','higgs','agui','fool','anatomy'].includes(id)){
       art=box(-42,-30,84,60,paper)+box(-35,-23,70,45,teal)+dot(15,-9,9,gold)+
         path('M-34 19L-13 -12 6 12 21 0 34 19Z',ink,2,'#377d75')+
         range(good?0:bad?34:15,i=>box((i*23+n*11)%60-32,(i*17)%38-20,7,6,[red,ink,paper][i%3],1));
       if(id==='scenebrick'&&n===3)art+=box(-34,-14,68,27,good?ink:paper)+(good?'':label(0,5,'12 Pine'));
     }else if(['voice','adeebometer','stream','singular','agi','selfimp','cause'].includes(id)){
       art=box(-43,-30,86,60,ink,8)+range(3,i=>path('M-36 '+(i*16-16)+'h72','#30566c',1))+
        (id==='voice'?range(11,i=>{const h=bad?4:Math.abs(Math.sin(i+n))*22+2;return box(i*7-37,-h,4,2*h,light,2)}):
          path('M-36 14l14 -9 13 3 9 -18 12 9 '+(bad?'9 20 15 0':good?'12 -3 12 -14':'12 9 12 -12'),light,4));
     }else if(['rl','easy','worldm','search','evolve','swarm'].includes(id)){
       const points=[[-36,16],[-12,-13],[12,7],[36,-18]];
       art=path(bad?'M-36 16Q-20 -40 0 28':'M-36 16L-12 -13 12 7 36 -18',ink,7)+
         path(bad?'M-36 16Q-20 -40 0 28':'M-36 16L-12 -13 12 7 36 -18',light,4)+
         points.map(([x,y],i)=>dot(x,y,10,i===3?gold:paper)).join('')+
         (bad?dot(0,28,8,red):dot(good?36:-36,good?-18:16,6,good?'#109564':ink));
       if(id==='rl'&&!n){
         const y=bad?-12:7;
         art='<g transform="translate(0 '+y+')">'+path('M-18 7Q-45 0 -36 -11',ink,7)+box(-24,-10,40,29,gold,13)+
           box(-19,12,11,bad?17:10,gold)+box(5,6,10,bad?23:16,gold)+dot(10,-14,17,gold)+dot(0,-17,10,'#9c5334')+dot(16,-18,3,ink)+dot(26,-10,5,ink)+'</g>'+
           dot(37,lit?y-10:-29,6,light);
       }
     }else if(['topogram','onto','mcpwire','langs','api','agents','doors','tools','rules','studio','code','yours'].includes(id)){
       art=path('M-34 20V-18H0V20H34V-18',ink,9)+path('M-34 20V-18H0V20H34V-18',light,4)+
         range(3,i=>box(i*34-44,i===1?10:-28,20,20,i===1?teal:paper))+
         (bad?box(9,12,16,16,red)+path('M13 16l8 8m0-8 -8 8',ink):dot(34,20,8,light));
     }else if(['limits','reflect','memory','forget'].includes(id)){
       art=dot(0,0,35,gold)+dot(0,0,29,ink)+range(12,i=>turn(i*30,path('M0 -24V-21',paper)))+
         turn((n+1)*30,path('M0 0V-13',teal,5))+turn(bad?164:good?0:50,path('M0 0V-20',light,4))+dot(0,0,4,paper);
     }else{
       const page=box(-24,-29,48,58,paper)+range(4,i=>box(-15,i*9-18,i===3?17:30,4,i===0?'#b45f42':'#52868e',1));
       art=turn(-18,page)+turn(bad?31:good?0:9,page)+'<g transform="translate(18 16)">'+seal()+'</g>';
     }
     return '<g stroke="'+ink+'" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">'+art+'</g>'
   }

   function renderCity(k){
     const active=k!=null,x=active?(k===swap[0]?25:75):50;
     const voyage=chapter.tile!=null;
     const hardware=voyage?['key','ticket','project','meter','book','meter','file','clipping','project','ticket','key','clipping','file','project','key','ticket','meter','book','file','clipping'][chapter.tile]:['ticket','clipping','key','project','book','type','file','meter'][index-5];
     const outcomeLabel=active?outcome(k).label:'';
     const obj=(v,i)=>tap(25+50*i,80,'pick'+v,
       '<span>'+text(clean(v?no:yes))+'</span>', 'st-option st-'+hardware+(v===k?' st-chosen':''))
       .replace('data-press=', 'data-decision="'+v+'" aria-pressed="'+(v===k)+'" data-press=');
     const wire=[0,1].map(i=>{
       const on=swap[i]===k;
       return '<path d="M180 130 Q180 177 '+(90+i*180)+' 210" fill="none" stroke="'+(on?k?'#ff8a62':'#7bf0bf':'#ffe2a4')+'" stroke-width="'+(on?7:3)+'" stroke-dasharray="'+(on?'11 5':'3 7')+'"/>'
     }).join('');
     const art=voyage?'<g class="st-art" transform="translate('+(active?180:65)+' '+(active?151:139)+')">'+voyageArt(k)+'</g>':'';
     stage(svg(wire+art)+item(50,16,text(clean(task)),'st-task')+
       (voyage?'':item(active?50:15,46,machine(k),'st-facet'))+
       (active?place(x,48):drag(50,48,'Move '+text(name)+' to one of the two objects'))+
       swap.map(obj).join('')+
       (active?item(50,32,(k?'↶ ':'✓ ')+text(clean(outcomeLabel)),'st-result'):''));
     board.querySelectorAll('[data-decision]').forEach(b=>{
       if(active&&+b.dataset.decision===k)b.classList.add('st-selected');
     });
   }
   function doIt(key,val,el){if(!moving&&Object.hasOwn(actionsMap,key)){actionsMap[key](val,el)}}
   box.onclick=e=>{const b=e.target.closest('[data-press]');if(b)doIt(b.dataset.press,b.dataset.val==null?null:+b.dataset.val,b)};
   box.oninput=e=>{const r=e.target;if(r.dataset.slide){r.previousElementSibling.querySelector('output').value=r.value+r.dataset.unit;doIt(r.dataset.slide,+r.value,r)}};
   function movable(done){
     let active=null;
     board.onpointerdown=e=>{
       const target=e.target.closest('.pb-drag');
       if(!target||moving)return;
       e.preventDefault();active=target;board.setPointerCapture(e.pointerId)
     };
     board.onpointermove=e=>{if(!active)return;const [x,y]=point(e,board);active.style.left=Math.min(93,Math.max(7,x))+'%';active.style.top=Math.min(91,Math.max(9,y))+'%'};
     board.onpointerup=e=>{if(!active)return;active=null;done(...point(e,board))};
     board.onpointercancel=()=>{active=null;start()};
     board.onkeydown=e=>{
       if(!e.target.closest('.pb-drag'))return;
       if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
         e.preventDefault();const {left,top}=e.target.style;
         const dx=e.key==='ArrowLeft'?-10:e.key==='ArrowRight'?10:0,dy=e.key==='ArrowUp'?-10:e.key==='ArrowDown'?10:0;
         done(parseFloat(left)+dx,parseFloat(top)+dy);q('.pb-drag')?.focus({preventScroll:true})
       }
     };
   }
   // What a machine gets to draw with. An old timer never touches a new scene.
   let turn=0;
   function machinery(){
     const mine=++turn;
     Machines[id]({n,calm,robot,react,button,register,on:register,note,bars,
       slider:(key,label,min,max,step,val,unit='')=>slider(key,label,min,max,step,val,unit),
       seg:(key,labels,cur)=>`<span class="mx-seg" role="group">${labels.map((t,i)=>`<button type="button" data-press="${key}" data-val="${i}" aria-pressed="${i===+cur}">${t}</button>`).join('')}</span>`,
       stage:html=>stage(clean(html)),
       unit:()=>board.clientHeight/100||3.4,
       later:(ms,f)=>setTimeout(()=>{if(mine===turn&&board.isConnected)f()},ms),
       win:()=>{solved=true;record()}});
   }
   function start(){
     board.dataset.mood='';actionsMap={};bars();note('');stage('');moving=false;
     if(Machines[id]){solved=false;machinery();return}
     if(!city)[post,hill,signals,garden,trails][index]();
     else swap.forEach(k=>register('pick'+k,()=>choose(k)));
     drawDecision();
   }
   q('[data-rewind]').onclick=()=>{if(!moving)start()};
   function post(){
     const letters=[['My bill doubled',0],['Internet is down',1],['Modem offline',1],['I paid twice',0]];
     let j=0,counts=[0,0],priority=0;
     const desk=(x,k,title,num)=>tap(x,76,k,`<i>${IC(k?'wrench':'wallet')}</i>${title}<small>${num}</small>`,'pb-desk');
     if(n===4){
       const sets=['Artificial intelligence','Machine learning','Deep learning','Modern LLMs'];
       function draw(){stage(sets.slice(0,j+1).map((v,i)=>`<button type="button" class="pb-nest" data-press="zoom" style="inset:${5+i*11}% ${4+i*6}% ${4+i*4}%;background:${['#005362','#147f76','#1662a0','#5a44ac'][i]}">${v}</button>`).join('')+place(50,68))}
       register('demonstrate',k=>{j=k?0:1;draw()});
       draw();note('Tap a box to look inside. Where does a modern chatbot fit?');
       bars(button('zoom','Open the next box'));
       register('zoom',()=>{j=(j+1)%4;draw();q('.pb-panel button').textContent=j===3?'Close the boxes':'Open the next box';note(['A rule-based chess engine can count as AI.','Machine learning uses examples to find patterns.','Deep learning uses many layers of neurons.','Modern large language models use deep learning to predict tokens.'][j])});return
     }
     if(n===3){
       const list=['Examples','Training','Model','Prediction'];
       const draw=()=>stage(banner(['Labelled emails','Count the words','Keep the counts','Sort new mail'][j])+svg(line(60,180,300,180,16,'#503625')+line(60,180,300,180,9,'#edba64'))+
         list.map((v,i)=>tap(17+22*i,60,i,IC(['mail','settings','brain','send'][i].replace('mail','notebook-text').replace('settings','cpu')),i===j?'pb-lit':'')).join('')+place(17+j*22,39)+item(50,85,list[j],'pb-sign'));
       register('demonstrate',k=>{j=k?0:2;draw()});
       draw();note('Tap a station on the belt to follow one message.');list.forEach((v,i)=>register(i,()=>{j=i;draw();note(['The old emails and their labels are the training data.','Training counts which words appear in each team’s mail.','The stored counts are our tiny model.','The model uses those counts to choose a team for a new message.'][i])}));return
     }
     if(n===5){
       const draw=()=>stage(banner('Mail from Montreal')+place(50,39)+desk(24,0,'Moving',counts[0]+3)+desk(76,1,'Faults',counts[1])+item(50,55,counts[1]>3+counts[0]?'Predicts Faults':counts[1]===3+counts[0]?'Tie':'Predicts Moving','pb-sign'));
       register('demonstrate',k=>actionsMap[k?0:1]());
       draw();note('Every Montreal example says “Moving”. Add real fault reports from the same city.');
       register(0,()=>{counts[0]++;draw();note('More examples of the same kind make the shortcut stronger.')});
       register(1,()=>{counts[1]++;draw();note('City alone cannot tell us what broke. The predictions reflect the examples we chose.')});
       bars(button(1,'Add a Montreal fault'));return
     }
     if(n===1){
       let second=false;
       function draw(){const t=second?'Please bring my bill down.':'My bill arrived. Internet down.';
         stage(banner(priority?'“down” wins':'“bill” wins')+item(50,32,t.replace(priority?'down':'bill',v=>'<mark>'+v+'</mark>'),'pb-letter')+desk(24,0,'Billing',priority?'':'1 letter')+desk(76,1,'Faults',priority?'1 letter':'')+place(priority?76:24,50))}
       draw();bars(button('flip','Swap the rule'),button('other','Change email','soft'));note('Tap a desk to give its word priority. Can one rule handle both messages?');
       register('demonstrate',k=>{second=true;priority=k;judge()});
       function judge(){draw();react(priority===Number(!second)?'yay':'oops');note(priority===Number(!second)?'Right desk this time. Try the other email with the same rule.':second?'“Down” means a lower price here. The rule missed the meaning.':'The bill is fine. The customer is reporting a fault.')}
       register(0,()=>{priority=0;judge()});register(1,()=>{priority=1;judge()});register('flip',()=>{priority=1-priority;judge()});register('other',()=>{second=!second;judge()});return
     }
     const train=n===2,summary=n===6;
     const rows=summary?[['Internet offline',1],['Refund my bill',0],['Bill paid twice',0]]:train?[['Modem offline',1],['High bill',0],['Internet offline',1],['Bill refund',0]]:letters;
     const learned=[{},{}];
     register('demonstrate',k=>{if(n===6){fly(k,!!k);return}
       const to=train?1-k:k;
       fly(to,!!k)
     });
     function draw(){
       if(j===rows.length){
         const t='Modem offline again',score=learned.map(c=>t.toLowerCase().split(' ').reduce((s,w)=>s+(c[w]||0),0));
         const to=score[1]>score[0]?1:0;
         stage(banner(train?'New mail · '+t:'All delivered')+desk(24,0,'Billing',train?score[0]+' votes':counts[0])+desk(76,1,'Faults',train?score[1]+' votes':counts[1])+place(train?(to?76:24):50,44));
         note(train?'Pip counted familiar words. The new email went to '+(to?'Faults.':'Billing.')+' Your labels taught that choice.':'You sorted by meaning. A model needs examples that show how you did it.');
         bars(button('repeat','New shift'));return
       }
       stage(banner((train?'Training':'Inbox')+' · '+(j+1)+' / '+rows.length)+desk(24,0,'Billing',counts[0])+desk(76,1,'Faults',counts[1])+item(50,27,rows[j][0],'pb-letter')+drag(50,46,'Drag the letter carrier to a desk'));
     }
     function deliver(k){
       if(j>=rows.length)return;
       if(k!==rows[j][1]&&!train){
         note(k?'“The line works fine,” says the technician. Who can check the price?':'“The bill looks fine,” says the clerk. Who can fix a connection?');
         draw();fly(k,true);react('oops');return
       }
       const map=learned[k];for(const w of rows[j][0].toLowerCase().split(' '))map[w]=(map[w]||0)+1;
       const message=rows[j][0];
       counts[k]++;j++;
       note(train?'I saved “'+message+'” under '+(k?'Faults':'Billing')+'. Each word now votes for that team.':
            k?'“We’ll check the line.” That letter reached a technician.':'“Let’s check those charges.” The billing clerk has it.');
       draw();fly(k,false);react('yay')
     }
     draw();note(train?'Teach Pip where each message belongs. Even a mistaken label counts.':summary?'One more shift. Sort three messages by what the sender needs.':'Drag Pip to a desk or tap it. Billing handles money and Faults handles repairs.');
     register(0,()=>deliver(0));register(1,()=>deliver(1));register('repeat',start);
     movable((x,y)=>{if(y>55||x<38||x>62)deliver(x>50?1:0);else draw()})
   }

   function hill(){
     let knob=1,rate=.1,rooms=n===5?5:2,round=0;
     
     const x=h=>12+76*h/Math.max(12,rooms*4);
     function showHill(){
       const h=knob*rooms,actual=rooms*3;
       const bound=t=>Math.max(10,Math.min(90,x(t)));
       const pos=bound(h),end=bound(actual);
       const cottages=Array.from({length:rooms},(_,i)=>`<span class="pb-house" style="left:${50+(i-(rooms-1)/2)*14}%"><b></b></span>`).join('');
       stage(banner(rooms+' rooms · '+fixed(knob)+' h each')+cottages+
         svg(line(32,207,328,207,19,'#886138')+line(32,207,328,207,13,'#ffe5ac')+
           line(pos*3.6,207,end*3.6,207,7,'#f2803b')+line(end*3.6,156,end*3.6,218,4,'#243540'))+
         item(end,45,actual+' h','pb-goal')+(n===0||n===5?drag(pos,62,'Move the estimate'):place(pos,62))+
         item(50,86,'Guess '+fixed(h)+' h · '+(n===3?'Loss '+fixed((h-actual)**2/2):'Gap '+fixed(Math.abs(h-actual))+' h'),'pb-sign'))
     }
     function train(){
       const prev=knob,err=rooms*knob-3*rooms;
       knob-=rate*rooms*err;round++;showHill();react(Math.abs(3-knob)<Math.abs(3-prev)?'yay':'oops');
       note(Math.abs(knob-3)<.002?'Pip reached the flag. With almost no error, the knob barely moves.':
        rate>.5?'Each jump passes the flag and lands farther away. Try a smaller learning rate.':
        rate===.5?'The jump keeps the same size. Pip will bounce forever.':
        n===3?'Step '+round+' changed the knob from '+fixed(prev)+' to '+fixed(knob)+'. The loss measures half the squared error.':
        'Pip was '+fixed(Math.abs(err))+' hours '+(err<0?'early':'late')+'. The next step depends on the new gap.')
     }
     function setKnob(v){
       knob=Math.round(Math.max(0,Math.min(6,v))*10)/10;showHill();
       const el=q('[data-slide="hours"]');if(el){el.value=knob;el.previousElementSibling.querySelector('output').value=knob+' h'}
       react(knob===3?'yay':'think');
       note(knob===3?'Right on the flag. Three hours per room predicts this job exactly.':'One more hour per room moves the guess by '+rooms+' hours.')
     }
     register('demonstrate',k=>{
       if(n===0||n===5){setKnob(k?(n===0?6:1.6):3);return}
       if(n===2){
         rate=k ? .6 : .1;knob=1;round=0;
         const el=q('[data-slide="rate"]');el.value=rate;el.previousElementSibling.querySelector('output').value=rate;
         train();return
       }
       knob=n===1?(k ? .6 : 1.8):(k?5:1.8);
       showHill()
     });
     if(n===0||n===5){
       bars(slider('hours','Per room',0,6,.1,knob,' h'));
       movable(x=>setKnob((x-12)*Math.max(12,rooms*4)/76/rooms));register('hours',setKnob);
       note(n?'A new customer has five rooms. Drag Pip to the finishing time.':'Two rooms took six hours. Turn the knob or drag Pip along the path.')
     }else if(n===4){
       knob=3;let memory=true;
       register('demonstrate',k=>{rooms=3;memory=!!k;q('[data-press="switch"]').textContent=memory?'Use the pattern':'Memorize instead';test()});
       function test(){knob=memory?6/rooms:3;showHill();note(memory?'Pip memorized “six hours”. That only works for two rooms.':'Pip learned three hours per room. Try another house.')}
       bars(button('more','New house'),button('switch','Use the pattern','soft'));
       register('more',()=>{rooms=rooms%5+1;test()});register('switch',(_,el)=>{memory=!memory;el.textContent=memory?'Memorize instead':'Use the pattern';test()});
       note('Pip memorized one answer. Give the team a different house.')
     }else{
       bars(n===2?slider('rate','Learning rate',.05,.6,.05,rate):'',button('step',n===3?'Run one line':'Take a step'));
       register('rate',v=>{knob=1;rate=v;showHill();note('Back to the starting point. Watch how far the same error sends Pip.')});
       register('step',()=>{if(Math.abs(knob)>30){knob=1;showHill();note('Pip ran off the hill. Try a smaller step.');return}train()});
       note(n===2?'Try 0.5, then 0.6. Take three steps at each speed.':n===3?'Run the update again and again. Watch the loss shrink.':'Pip guessed two hours. Take a step toward the time the job really took.')
     }
     showHill()
   }
   function signals(){
     let a=1,b=0,weight=n===4?1:-1,link=n!==2,turn=0;
     const pair=n>=2,wire=(x,y,u,v,on)=>line(x,y,u,v,9,'#111c3e')+line(x,y,u,v,on?5:2,on?'#71ffdf':'#536e9b');
     function draw(){
       const upper=a+weight*b>0,lower=b-a>0&&link,lit=upper||pair&&lower;
       let wires=wire(58,104,182,107,a)+wire(58,215,182,107,b)+wire(182,107,296,155,upper);
       if(pair)wires+=wire(58,104,182,210,a&&link)+wire(58,215,182,210,b&&link)+wire(182,210,296,155,lower);
       const source=(key,y,label,v)=>tap(16,y,key,label+'<small>'+(v?'1 · Down':'0 · Fine')+'</small>',v?'pb-lit':'');
       stage(banner(n===4?'Training · '+turn+' updates':pair?'Warn on disagreement':'Only the customer?')+svg(wires)
         +source('a',35,'Customer',a)+source('b',72,'Monitor',b)
         +tap(51,36,'sign',(pair?'C only':a+' '+(weight>0?'+':'−')+' '+b)+'<small>'+(upper?'ON':'OFF')+'</small>',upper?'pb-lit':'')
         +(pair?tap(51,70,'cut',link?'M only':'Cut wire',''+(lower?'pb-lit':'')):item(51,69,'Weight '+(weight>0?'+1':'−1'),'pb-sign'))+
         place(83,48)+item(83,68,lit?'YES':'NO',lit?'pb-goal':'pb-sign')+
         item(50,90,n===4?'Monitor weight '+(weight>0?'+1':weight):pair?(lit===(a!==b)?'Correct warning state':lit?'False alarm':'Missed the disagreement'):'Sum '+(a+weight*b)+' · fires above 0','pb-sign'));
       return lit
     }
     function check(){
       const result=draw();react(result===(pair?a!==b:!!(a&&!b))?'yay':'oops');
       note(pair?(result!==(a!==b)?(n===4?'The monitor is making the first neuron fire. Train with both reports down.':'One path is missing. Connect the second neuron to catch monitor-only warnings.'):
          a===b?'Both sources agree. Neither detector needs to fire.':(a?'The customer':'The monitor')+' is the only one reporting trouble.'):
         weight===1?'A positive monitor weight adds the reports. Try turning both on.':result?'Only the customer sees an outage. Pip can start with the home connection.':'The monitor subtracts one when it sees trouble. The neuron fires only above zero.')
     }
     register('demonstrate',k=>{
       if(n===0){a=1;b=0}
       if(n===1||n===4){a=b=1;weight=k?1:-1}
       if(n===2||n===3){a=0;b=1;link=!k}
       if(n===5){a=b=1;weight=-1}
       draw()
     });
     if(n===2||n===4){a=n===4?1:0;b=1}
     register('a',()=>{a=1-a;check()});register('b',()=>{b=1-b;check()});
     register('sign',()=>{if(n===1){weight*=-1;check()}else{a=1-a;check()}});
     register('cut',()=>{link=!link;check()});
     if(n===4){
       register('train',()=>{
         if(a&&b&&weight>-1){weight--;turn++;draw();note(weight===0?'That neuron still fires. Another correction can bring the sum to zero.':'Now the reports cancel. Try switching one off.')}
         else note('This example gives no correction to the first neuron. Turn both inputs on.')
       });bars(button('train','Correct the first neuron'))
     }else if(n===1)bars(button('sign','Flip the monitor weight'));
     else if(pair)bars(button('cut','Connect or cut the wire'));
     draw();note(['Turn the reports on and off. Can Pip see trouble that only the customer notices?','Flip the minus sign. What happens if both sides report an outage?','The monitor sees trouble, but Pip missed it. Connect the cut wire.','Break the lower path. Which warning disappears?','Both sources agree, but the light is on. Correct the first neuron until it goes dark.','Try all four pairs of reports. Break a wire to see what each neuron contributes.'][n])
   }


   function garden(){
     let j=0;
     if(n===0||n===1){
       let tokens=['banana','modem','router'];
       function row(){
         stage(banner(n?'A dictionary in a row':'How do we multiply “modem”?')+place(n?20+tokens.indexOf('modem')*30:50,41)+
           svg(line(40,190,320,190,9,'#55382b'))+
           (n?tokens.map((w,i)=>tap(20+i*30,65,i,w+'<small>#'+(i+1)+'</small>',w==='modem'?'pb-lit':'')).join(''):
           'modem'.split('').map((ch,i)=>tap(15+i*17.5,66,i,j>i?ch.charCodeAt(0):ch,j>i?'pb-lit':'')).join('')))
       }
       function move(i){
         if(n){const k=i===1?2:1;[tokens[i],tokens[k]]=[tokens[k],tokens[i]];note('The numbers changed, but the words still mean the same thing. Nearby IDs need not be related.')}
         else{j=j===5?0:j+1;note(j?'These numbers encode letters. They tell Pip how to spell “modem”, but what does it do?':'Try encoding the letters again.')}
         row()
       }
       register('demonstrate',k=>{if(n===0)j=k?0:5;else tokens=k?['banana','modem','router']:['router','banana','modem'];row()});
       for(let i=0;i<5;i++)register(i,()=>move(i));
       row();bars(button('action',n?'Shuffle the IDs':'Encode a letter'));register('action',()=>move(0));
       note(n?'Tap a word to trade its number with a neighbour.':'Tap the letters to turn the word into numbers.');return
     }
     if(n===4){
       const cuts=[['reconnecting'],['re','connecting'],['re','connect','ing'],['r','e','c','o','n','n','e','c','t','i','n','g']];
       function cut(){
         stage(banner('reconnecting')+place(50,38)+item(50,61,cuts[j].map(w=>'<b>'+w+'</b>').join(''),'pb-chunks')+
           tap(50,83,'cut',cuts[j].length+' '+(j===0?'piece':'pieces')+' · Cut again','pb-lit'))
       }
       register('demonstrate',k=>{j=k?3:2;cut()});
       register('cut',()=>{j=(j+1)%4;cut();note(['A whole word can use one token if the vocabulary contains it.','The same prefix can be reused in “rewrite”.','Now “connect” can also help spell “connected”. These splits depend on the tokenizer.','Letters work too, but twelve pieces take up more space.'][j])});
       cut();note('Cut the word into reusable pieces. How many fit in one message?');return
     }
     let device=3,food=2,word=n===5?'pear':'modem';
     const x=d=>14+d*7.1,y=f=>80-f*5;
     const seeds=[['banana',1,9],['router',9,1],['coffee maker',6,5]];
     function map(){
       const px=x(device),py=y(food);
       const dots=seeds.map(([label,d,f],i)=>{
         const near=Math.abs(x(d)-px)<(i===2?24:18)&&Math.abs(y(f)-py)<20;
         if(!near)return tap(x(d),y(f),i,label,'pb-seed');
         return item(x(d),y(f),'','pb-pin')+tap(x(d),y(f)+(i===0?22:i===1?-22:py>y(f)?-22:22),i,label,'pb-seed')
       }).join('');
       stage(banner(n===3?['I reset the router','I reset the modem','Plug in the router','Plug in the modem'][j%4]:word+' · device '+device+' · food '+food)+
         svg(line(37,248,325,248,3,'#225f54')+line(37,248,37,70,3,'#225f54')+
          line(px*3.6,py*3,px*3.6,248,2,'#fff')+line(37,py*3,px*3.6,py*3,2,'#fff'))+
         dots+item(73,91,'Device →','pb-axis')+item(9,52,'Food ↑','pb-axis pb-vert')+
         (n===3?place(px,py):drag(px,py,'Move '+word+' on the map')))
     }
     function position(d,f){
       device=Math.min(10,Math.max(0,Math.round(d)));food=Math.min(10,Math.max(0,Math.round(f)));
       map();const nearest=seeds.slice().sort((a,b)=>Math.hypot(a[1]-device,a[2]-food)-Math.hypot(b[1]-device,b[2]-food))[0][0];
       const expected=word==='modem'?'router':'banana';
       react(expected===nearest?'yay':'think');
       note(expected===nearest?'“'+word+'” and “'+nearest+'” now have similar scores. That pair of numbers is a tiny embedding.':
       '“'+nearest+'” is the nearest neighbour now. Would you put “'+word+'” closer to “'+expected+'”?')
     }
     if(n===3){
       register('read',()=>{j++;if(j%2===1){device=Math.min(9,device+2);food=Math.max(1,food-1)}map();note(j%2?'“Modem” fits where “router” did. In this toy map, shared contexts bring them closer.':'Pip saw a new phrase with “router”. What else fits there?')});
       bars(button('read','Read the next line'));note('Read one line at a time. Watch where “modem” grows.')
     }else{
       movable((u,v)=>position((u-14)/7.1,(80-v)/5));
       note('Drag Pip with “'+word+'” toward similar words. Up means more food, right means more device.')
     }
     register('demonstrate',k=>{const [,d,f]=seeds[n===5?k:1-k];position(d,f)});
     seeds.forEach(([,d,f],i)=>register(i,()=>n===3?actionsMap.read():position(d,f)));map()
   }
   function trails(){
     let j=0,step=0,mode=0;
     if(n===0||n===3||n===8){
       let temp=1,top=1;
       const starts=[['The modem has lost its',['signal','connection','hat']],['Today my robot',['found','built','ate']],['My router',['needs','wants','dreams']]];
       const next={
         signal:['again','today','forever'],connection:['again','overnight','mysteriously'],hat:['again','outside','yesterday'],
         found:['a','my','seven'],built:['a','my','seven'],ate:['a','my','seven'],a:['radio','satellite','cloud'],my:['radio','laptop','sandwich'],seven:['radios','lamps','clouds'],
         needs:['a','my','seven'],wants:['a','my','seven'],dreams:['of','about','in'],of:['cables','signals','cake'],about:['cables','signals','cake'],in:['colour','packets','riddles']
       };
       const [prompt,first]=starts[n===0?0:n===3?1:2];let sentence=prompt,opts=first;
       const weights=()=>{
         const p=(step===0?[.76,.20,.04]:[.64,.29,.07]).map(v=>v**(1/temp));
         const sum=p.reduce((a,b)=>a+b);let total=0;
         const kept=p.map(v=>{if(total>=top-1e-10)return 0;total+=v/sum;return v/sum});
         return kept.map(v=>v/total)
       };
       const ends=[98,174,249];
       function roads(){
         const p=weights();
         const path=i=>'M50 177 C136 177 151 '+ends[i]+' 261 '+ends[i];
         const trail=(i,width,color,dash='')=>`<path d="${path(i)}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" ${dash}/>`;
         stage(banner(sentence+(opts?' …':'.'))+svg(p.map((v,i)=>v?trail(i,8+v*36,'#93592e')+trail(i,5+v*36,'#ffda87')+trail(i,1.8,'#fff7d8','stroke-dasharray="4 7"'):trail(i,3,'#607057','stroke-dasharray="3 7"')).join(''))+
           (opts?opts.map((w,i)=>`<button type="button" class="pb-obj pb-tap pb-road" data-press="${i}" style="left:81%;top:${ends[i]/3}%" ${p[i]?'':'disabled'}>${w}<small>${p[i]?(p[i]<.005?'&lt;1':Math.round(100*p[i]))+'%':'closed'}</small></button>`).join('')+place(14,55):
           item(50,59,'Sentence complete','pb-sign')+place(50,40)))
       }
       function hop(i){
         if(!opts||!weights()[i])return;
         moving=true;panel.querySelectorAll("input,button").forEach(el=>el.disabled=true);
         const actor=q('.pb-player'),t0=performance.now();
         function walk(now){
           if(!box.isConnected)return;
           const u=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-t0)/680),v=1-u;
           actor.style.left=(50*v*v*v+3*136*u*v*v+3*151*u*u*v+226*u*u*u)/3.6+'%';
           actor.style.top=(177+(ends[i]-177)*u*u*(3-2*u))/3-4-3*Math.abs(Math.sin(4*Math.PI*u))+'%';
           if(u<1){requestAnimationFrame(walk);return}
           const last=opts[i];sentence+=' '+last;opts=next[last];step++;moving=false;panel.querySelectorAll("input,button").forEach(el=>el.disabled=false);
           roads();react(!opts||i===2?'yay':'think');q('[data-press="go"]').textContent=opts?'Walk again':'New sentence';
           note(opts?(last==='ate'?'“Ate”? I hope the next word is edible. Each choice changes the next set of paths.':last==='seven'?'Now I need a plural. Look at the endings on those signs.':'I picked “'+last+'”. See how the paths have changed for my next word?'):
             '“'+sentence+'.” That took '+step+' choices, one word at a time.')
         }
         requestAnimationFrame(walk)
       }
       register('demonstrate',k=>{
         if(n===8)return;
         sentence=prompt;step=0;opts=first;
         if(n===0){const nextWord=first[k?2:0];sentence+=' '+nextWord;step=1;opts=next[nextWord]}
         else{
           temp=k ? .3 : 2.5;top=1;
           for(const [key,v] of [['heat',temp],['top',1]]){
             const slider=q('[data-slide="'+key+'"]');slider.value=v;slider.previousElementSibling.querySelector('output').value=v
           }
         }
         roads();q('[data-press="go"]').textContent=n===0?'Walk again':clean('Let Pip walk')
       });
       [0,1,2].forEach(i=>register(i,()=>hop(i)));
       register('go',()=>{
         if(!opts){sentence=prompt;opts=first;step=0;roads();q('[data-press="go"]').textContent=clean('Let Pip walk');note('Try the same start with a different setting.');return}
         let r=Math.random();const p=weights();hop(p.findIndex((v,i)=>(r-=v)<0||i===2))
       });
       register('heat',v=>{temp=v;roads();note(v>1?'Higher temperature evens out the chances. The narrow paths get wider.':'Lower temperature favours the widest path. Watch the percentages on the signs.')});
       register('top',v=>{top=v;roads();note('Top-p keeps the most likely words until their chances add up to at least '+Math.round(v*100)+'%. Pip chooses among the open paths.')});
       bars(button('go',text(clean('Let Pip walk'))),n===0?'':slider('heat','Surprise',.3,2.5,.1,1),n===3?slider('top','Top-p',.2,1,.05,1):'');
       roads();note(n===3?'Turn up Surprise and watch the paths widen. Let Pip choose or tap a sign.':'A wider road is more likely. Send Pip walking or pick a word yourself.');return
     }


     if(n===1){
       const data=['signal','signal','power','signal','power','signal'],counts=[0,0];
       function draw(){
         stage(banner('The modem lost its …')+place(50,39)+item(50,55,j?data[j-1]:'?','pb-sign')+
          ['signal','power'].map((word,i)=>tap(25+50*i,77,'reveal',word+'<small>'+counts[i]+' / '+j+'</small>','pb-desk')).join(''))
       }
       register('demonstrate',k=>{j=k?1:6;counts[0]=k?1:4;counts[1]=k?0:2;draw();q('.pb-panel button').textContent=k?'Uncover a word':'Start over'});
       draw();bars(button('reveal','Uncover a word'));note('Pip has six repair notes. Reveal the last word in each one.');
       register('reveal',()=>{if(j===6){start();return}counts[+(data[j++]==='power')]++;draw();note('“Signal” ended '+counts[0]+' of '+j+' notes. A real model adjusts weights to predict hidden words.');if(j===6)q('.pb-panel button').textContent='Start over'});return
     }
     if(n===6){
       const log=['My name is Ada','I live in Ottawa','I have a modem','It is blue','My name?'];
       function draw(){stage(banner('Window · 3 messages')+place(17,51)+log.slice(Math.max(j-2,0),j+1).map((v,i)=>item(62,31+i*20,v,'pb-letter')).join('')+item(50,89,j>2?'Name unknown':'I see Ada','pb-sign'))}
       register('demonstrate',k=>{j=k?4:0;draw()});
       draw();bars(button('roll','Send a message'));note('Add a line and watch the oldest message slide out.');
       register('roll',()=>{j=(j+1)%5;draw();note(j>2?'“Ada” fell outside this window. Pip can only use the messages still in view.':'Pip can still see your name. A real context window is measured in tokens.')});return
     }
     if(n===7){
       const steps=['good morning','good | morning','[0.3, 0.8] · [0.7, 0.1]','Hello 70% · Good 30%','Hello there!'];
       function draw(){stage(banner(['Phone','Tokens','Example vectors','Next word','Reply'][j])+svg(line(42,204,315,204,15,'#8f5931')+line(42,204,315,204,9,'#ffe6ae'))+place(12+j*19,54)+item(50,30,steps[j],'pb-letter')+steps.map((_,i)=>tap(12+i*19,75,i,i+1,i===j?'pb-lit':'')).join(''))}
       function go(k){j=k;draw();note(['Start with the message on your phone.','The tokenizer splits the greeting into pieces.','Each piece becomes a list of numbers. These are tiny examples.','The network gives each possible next piece a chance.','Pip chose Hello and repeated the process to finish the reply.'][j])}
       register('demonstrate',k=>go(k?3:4));
       steps.forEach((_,i)=>register(i,()=>go(i)));bars(button('send','Follow the message'));register('send',()=>go((j+1)%5));go(0);return
     }
     const [title,choices,replies,tip,after]={
      2:['Finish the sentence',['The capital of Canada is …','The ice cream …'],['Ottawa','melted'], 'Change the opening words and watch the prediction.','The opening words changed what fits next. A model can learn facts while practising prediction.'],
      4:['How do I restart my modem?',['Continue a list','Answer the user'],['How do I check my signal?','Restart it with the power button.'],'Change the training goal. What comes after the question?','Examples of helpful replies teach an assistant to answer a question instead of writing another one.'],
      5:['What does ERR-4471 mean?',['Guess from the code','Open the repair log'],['The modem overheated.','Provider log · Lost signal'], 'Check the confident guess against the provider’s own repair log.','The first answer sounded plausible and was wrong. That invented detail is a hallucination.']
     }[n];
     function showPair(){stage(banner(title)+place(50,48)+item(50,27,choices[mode],'pb-sign')+tap(50,77,'swap',replies[mode],'pb-letter'))}
     register('demonstrate',k=>{mode=n===2?k:1-k;showPair();q('.pb-panel button').textContent=choices[1-mode]});
     showPair();bars(button('swap',choices[1]));note(tip);
     register('swap',()=>{mode=1-mode;showPair();q('.pb-panel button').textContent=choices[1-mode];note(mode?after:tip)})
   }
   start()
 }
 // One working scene outside a lesson, for the exam topics. The same board, robot and buttons.
 function mount(box,id,n,place){
   box.className='pb mx';const name=IslandPlay.myRobot().n;
   box.innerHTML=`<div class="pb-board st-board"><div class="pb-field"></div></div><div class="pb-panel"></div><div class="pb-comment"><div aria-live="polite" class="pb-says"></div><button type="button" data-rewind aria-label="Reset scene">${IC('refresh-cw')}</button></div>`;
   box.style.setProperty('--metal',IslandPlay.myRobot().c);
   const board=box.firstChild,field=board.firstChild,panel=box.querySelector('.pb-panel'),says=box.querySelector('.pb-says');
   paint(board,place);
   const clean=s=>String(s).replace(/\bPip\b/g,()=>name),fit=s=>s.replace(/<small><\/small>/g,'');
   let acts={},turn=0;
   const slider=(key,label,min,max,step,val,unit='')=>`<label class="pb-slider"><span>${label} <output>${val}${unit}</output></span><input aria-label="${label}" data-slide="${key}" type="range" value="${val}" min="${min}" max="${max}" step="${step}" data-unit="${unit}"></label>`;
   const put=(el,html)=>{ // keep a slider under the finger while it moves
     const f=el.contains(document.activeElement)?document.activeElement:null,key=f?.dataset.press,val=f?.dataset.val,slide=f?.dataset.slide;
     if(slide&&html.includes('data-slide="'+slide+'"')){
       const t=document.createElement('div');t.innerHTML=html;
       if(t.children.length===el.children.length){[...t.children].forEach((x,i)=>{const o=el.children[i];if(!o.contains(f)&&o.outerHTML!==x.outerHTML)o.replaceWith(x)});return}
     }
     el.innerHTML=html;
     if(key!=null)el.querySelector('[data-press="'+key+'"]'+(val!=null?'[data-val="'+val+'"]':''))?.focus({preventScroll:true})
   };
   const run=()=>{const mine=++turn;acts={};board.dataset.mood='';panel.innerHTML='';
     Machines[id]({n,calm,robot,
       react:mood=>{board.dataset.mood=mood;if(!calm())box.querySelector('.pb-bot')?.animate(mood==='oops'?[{rotate:'0deg'},{rotate:'-13deg'},{rotate:'9deg'},{rotate:'0deg'}]:[{translate:'0 0'},{translate:'0 -8px'},{translate:'0 0'}],{duration:380})},
       button:(k,l,c='')=>`<button class="pb-act ${c}" type="button" data-press="${k}">${l}</button>`,slider,
       seg:(k,labels,cur)=>`<span class="mx-seg" role="group">${labels.map((t,i)=>`<button type="button" data-press="${k}" data-val="${i}" aria-pressed="${i===+cur}">${t}</button>`).join('')}</span>`,
       on:(k,f)=>acts[k]=f,register:(k,f)=>acts[k]=f,note:s=>{says.textContent=clean(s)},bars:(...x)=>put(panel,x.join('')),stage:h=>put(field,fit(clean(h))),
       unit:()=>board.clientHeight/100||3.4,later:(ms,f)=>setTimeout(()=>{if(mine===turn&&board.isConnected)f()},ms),win:()=>{}})};
   box.onclick=e=>{const b=e.target.closest('[data-press]');if(b&&Object.hasOwn(acts,b.dataset.press))acts[b.dataset.press](b.dataset.val==null?null:+b.dataset.val,b)};
   box.oninput=e=>{const r=e.target;if(r.dataset.slide){r.previousElementSibling.querySelector('output').value=r.value+r.dataset.unit;acts[r.dataset.slide]?.(+r.value,r)}};
   box.querySelector('[data-rewind]').onclick=run;run()
 }
 return {attach,lessons,places,robot,paint,real,mount}
})();

