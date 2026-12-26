// Shared game mechanics. Scenarios supply the pieces and constraints, never HTML from a player.
const MissionGames=(()=>{
 const hint=(b,text)=>b.querySelector('.qm-tip').textContent=text;
 const pad=(html,action)=>html+`<p class="qm-tip" role="status"></p><button class="qm-main" data-test>${action}</button>`;
 const button=(n,s,cl='')=>`<button class="${cl}" data-tile="${n}">${s}</button>`;
 const tiles=(b,fn)=>b.querySelectorAll('[data-tile]').forEach(el=>el.onclick=()=>fn(+el.dataset.tile,el));
 const progress=(n,max)=>`<div class="qm-label"><small>Delivered</small><b>${n} / ${max}</b></div><span class="qm-progress"><i style="width:${n*100/max}%"></i></span>`;
 function route(b,win,{bins,items}){
   const queue=items.slice(),sent=bins.map(()=>0);
   function draw(){
     const [name,to,clue]=queue[0];
     b.innerHTML=progress(items.length-queue.length,items.length)+`<div class="qm-letter">${IC('package')}${name}</div>
      <div class="qm-lanes">${bins.map((v,i)=>button(i,`${IC('download')} <span>${v}</span><b>${sent[i]}</b>`)).join('')}</div><p class="qm-tip" role="status">Choose a destination for this parcel.</p>`;
     tiles(b,i=>{
       if(to!==i){hint(b,clue);return}
       sent[i]++;queue.shift();
       if(queue.length)draw();else{
         b.innerHTML=progress(items.length,items.length)+`<div class="qm-lanes">${bins.map((v,i)=>`<div>${v}<b>${sent[i]} ✓</b></div>`).join('')}</div>`;
         win()
       }
     })
   }
   draw()
 }
 function build(b,win,{chain}){
   const stack=[],order=chain.map((_,i)=>i);
   for(let i=order.length-1;i>0;i--){let j=Math.floor(Math.random()*i);[order[i],order[j]]=[order[j],order[i]]}
   function draw(){
     const rack=chain.map((_,j)=>stack[j]===undefined?`<div>${j+1}</div>`:button(stack[j],chain[stack[j]][0],'qm-piece')).join('');
     b.innerHTML=pad(`<div class="qm-rack">${rack}</div><div class="qm-stock">${order.filter(i=>!stack.includes(i)).map(i=>button(i,chain[i][0])).join('')}</div>`,'Run the line');
     tiles(b,i=>{const at=stack.indexOf(i);if(at===-1)stack.push(i);else stack.splice(at,1);draw()});
     hint(b,'Tap blocks to load them from left to right. Tap again to remove.');
     b.querySelector('[data-test]').onclick=()=>{
       const slots=b.querySelectorAll('.qm-rack>*');
       const bad=chain.findIndex((_,j)=>stack[j]!==j);
       slots.forEach((el,j)=>{el.classList.toggle('qm-right',bad<0||j<bad);el.classList.toggle('qm-wrong',j===bad);el.style.transitionDelay=(j*75)+'ms'});
       if(bad>=0){hint(b,'Stopped at '+(bad+1)+'. '+chain[bad][1]);return}
       hint(b,'All stages ran in order.');win()
     }
   }
   draw()
 }
 function inspect(b,win,{items,action}){
   const selected=new Set();
   b.innerHTML=pad(`<div class="qm-sheet">${items.map(([v],i)=>button(i,v)).join('')}</div>`,action);
   tiles(b,(i,el)=>{
     if(selected.has(i))selected.delete(i);else selected.add(i);
     el.setAttribute('aria-pressed',selected.has(i));hint(b,'');
     b.querySelectorAll('.qm-wrong').forEach(n=>n.classList.remove('qm-wrong'))
   });
   hint(b,'Tap a strip to mark it. Tap again to undo.');
   b.querySelector('[data-test]').onclick=()=>{
     const j=items.findIndex(([,wanted],i)=>!!wanted!==selected.has(i));
     if(j===-1){hint(b,'All checks passed.');win();return}
     hint(b,items[j][2]);b.querySelectorAll('[data-tile]')[j].classList.add('qm-wrong')
   }
 }
 function pack(b,win,{items,limit,target,unit,points}){
   // The bars reflect actual sums. Several combinations may satisfy a brief.
   const bag=new Set();
   const bar=(name,v,max,good)=>`<div class="qm-label">${name}<b>${v} / ${max}</b></div><div class="qm-progress"><i style="width:${Math.min(100,v/max*100)}%;background:var(--${good?'cyan':'red'})"></i></div>`;
   b.innerHTML=pad(`<div class="qm-meters"></div><div class="qm-pack">${items.map(([v,c,p],i)=>button(i,`${v}<small>${c} ${unit} · +${p} ${points}</small>`)).join('')}</div>`,'Test this load');
   let cost,score;
   function update(){
     const sum=k=>[...bag].reduce((v,i)=>v+items[i][k],0);
     cost=sum(1);score=sum(2);
     b.querySelector('.qm-meters').innerHTML=bar('Max '+unit,cost,limit,cost<=limit)+bar('Target '+points,score,target,score>=target);
     hint(b,'Tap items to pack or remove them.')
   }
   tiles(b,(i,el)=>{if(bag.has(i))bag.delete(i);else bag.add(i);el.setAttribute('aria-pressed',bag.has(i));update()});
   b.querySelector('[data-test]').onclick=()=>{
     if(cost>limit)hint(b,`Over by ${cost-limit} ${unit}. Free some space.`);
     else if(score<target)hint(b,`You need ${target-score} more ${points}. Try a better trade.`);
     else{hint(b,'Within budget and on target.');win()}
   };
   update()
 }
 function path(b,win){
   const grid=['S..#.','.#...','...#.','.#..#','..#.G'].join(''),trail=[0],best=8;
   function draw(){
     const last=trail.at(-1);
     b.innerHTML=`<div class="qm-grid">${[...grid].map((v,i)=>v==='#'?'<span>◆</span>':button(i,last===i?IC('bot'):i===24?IC('flag'):trail.includes(i)?'•':'',trail.includes(i)?'qm-active':'')).join('')}</div><div class="qm-label"><strong>${trail.length-1} / ${best} steps</strong><button data-undo>↶ Undo</button></div><p class="qm-tip" role="status">Reach the flag in eight moves.</p>`;
     b.querySelectorAll('button[data-tile]').forEach(el=>{const i=+el.dataset.tile;el.setAttribute('aria-label',`Row ${1+Math.floor(i/5)}, column ${i%5+1}${i===24?', goal':''}`)});
     tiles(b,i=>{
       if(Math.abs(i%5-last%5)+Math.abs(Math.floor(i/5)-Math.floor(last/5))!==1||trail.includes(i)){hint(b,'Move one square horizontally or vertically to a fresh tile.');return}
       trail.push(i);draw()
     });
     b.querySelector('[data-undo]').onclick=()=>{if(trail.length>1){trail.pop();draw()}};
     if(last===24&&trail.length===best+1)win();
     else if(trail.length>best)hint(b,'That path took too many steps. Undo a detour.')
   }
   draw()
 }
 function pixels(b,win){
   // A toy denoiser. Each pass blends noisy pixels towards the chosen template.
   const forms=['0010001110111110111000100','0111010001100011000101110'];
   let frame=0;
   const noise=Array.from({length:25},()=>Math.random());
   b.innerHTML=`<div class="qm-pixels" role="img" aria-label="A noisy five by five image"></div><div class="qm-buttons">${button(0,'◆ Diamond')}${button(1,'○ Ring')}</div><p class="qm-tip">Guide the noise toward a diamond in four steps.</p>`;
   function draw(){
     b.querySelector('.qm-pixels').innerHTML=noise.map(v=>`<i style="opacity:${v}"></i>`).join('');
   }
   tiles(b,n=>{
     const err=()=>noise.reduce((sum,v,i)=>sum+Math.abs(v-Number(forms[0][i])),0);
     if(frame>=4)return;
     noise.forEach((v,i)=>noise[i]=(v+Number(forms[n][i]))/2);draw();frame++;
     hint(b,`Pass ${frame} / 4 · ${Math.round(100-err()*4)}% match. ${frame===4&&err()>1.6?'Retry and keep the same target.':'Aim for 94% or more.'}`);
     if(frame===4&&err()<=1.5)win()
   });draw()
 }
 return {route,build,inspect,pack,path,pixels};
})();
