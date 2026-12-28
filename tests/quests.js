// Use the rendered controls. Switch modes with a failed decision still in play.
async () => {
 const failures=[], expected=ORDER;
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const $=s=>document.querySelector(s);
 if(expected.length!==88||Object.keys(Chapters).length!==expected.length||expected.some(id=>!Chapters[id]))failures.push('missing chapter');
 const spreadTask=(id,n)=>PictureBook.real(id,n)==='.do'&&PARTS[id][n].do.k==='sort'?PARTS[id][n].do:null;
 let count=0;
 for(const id of expected){
   if(Chapters[id]?.pages.length!==PARTS[id].length){failures.push(id+' length');continue}
   let left=0;
   for(let n=0;n<PARTS[id].length;n++){
     const at=id+'-'+(n+1),hash='#learn-'+at;
     if(location.hash!==hash)await new Promise(resolve=>{
       window.addEventListener('hashchange',resolve,{once:true});location.hash=hash;
     });
     await wait(8);
     try{
       count++;
       const scene=$('.pb'),k='story.'+id+'.'+n;
       const check=(v,t)=>{if(!v)failures.push(at+' '+t)};
       const checkMemo=()=>{const c=document.querySelectorAll('.st-memo li').length;check(n===PARTS[id].length-1?c>0&&c<5:!c,'recap')};
       const decide=val=>scene.querySelector('[data-decision="'+val+'"]').click();
       if(Machines[id]){
         // A working scene: it has something to press, and Read holds only the text.
         left+=(n%2);
         check(scene.querySelector('.mx .pb-board')||scene.classList.contains('mx')||document.querySelector('.mx'),'working scene');
         check(scene.querySelectorAll('[data-press],[data-slide]').length>0,'something to do');
         checkMemo();
         check($('#pn').getAttribute('href')||n===PARTS[id].length-1,'free navigation');
         const top=scene.getBoundingClientRect().top,head=$('.pt h1').getBoundingClientRect().height;
         check($('.pb-reader').open,'text is there from the start');
         $('.pb-reader>summary').click();
         check(!$('.pb-reader').open,'text closes');
         check(scene.getBoundingClientRect().top===top&&$('.pt h1').getBoundingClientRect().height===head,'nothing moves');
         check(!$('.pb-reader > .mv1, .pb-reader .bk-extra, .bk-notes'),'one picture per page');
         check(document.documentElement.scrollWidth<=innerWidth,'read fit');
         $('.pb-reader>summary').click();
         check(document.documentElement.scrollWidth<=innerWidth,'fit');
         continue
       }
       if(PictureBook.real(id,n)){
         // The page's own simulation or moving picture is the scene. No cards.
         left+=(n%2);
         check(scene.matches('.pw')&&!document.querySelector('[data-decision],.bk-notes'),'own scene, no cards');
         check(scene.querySelector('.sv-talk :is(p,figcaption)')?.textContent.trim(),'the robot speaks');
         check($('.bk-own')?.textContent.trim(),'lead');
         check(!/:\s*$/.test($('.bk-own').textContent)||$('.bk-own').children.length>1,'lead ends');
         const task=spreadTask(id,n);
         if(task){
           // Every card once in the wrong tray, then in the right one.
           for(const [i,[,right,why]] of task.items.entries()){
             if(i===0){scene.querySelector('[data-bin="'+(right?0:1)+'"]').click();check(scene.querySelector('.sv-talk').dataset.mood==='no','wrong tray')}
             scene.querySelector('[data-bin="'+right+'"]').click();
             for(let t=0;t<60&&scene.querySelectorAll('.dk-dots .now').length&&scene.querySelectorAll('.dk-dots .ok,.dk-dots .slip').length<=i;t++)await wait(10);
           }
           check(scene.querySelector('.dk-again'),'desk empty');
           check(JSON.parse(localStorage.getItem('claude-study-lab-v1')).game[k]===1,'sorted');
         }
         const step=scene.querySelector('.fc [data-n]');
         if(step&&!step.closest('.do')){
           const total=+scene.querySelector('.fc span').textContent.split(' of ')[1];
           for(let i=1;i<total;i++)step.click();
           await wait(4);
           check(JSON.parse(localStorage.getItem('claude-study-lab-v1')).game[k]===1,'watched to the end');
         }else check(scene.querySelector('button,input,select,textarea,svg'),'something to do');
         checkMemo();
         check($('#pn').getAttribute('href'),'free navigation');
         check(document.documentElement.scrollWidth<=innerWidth,'fit');
         continue
       }
       check(document.querySelectorAll('.pb [data-decision]').length===2,'two actions');
       if(scene.querySelector('[data-decision]').dataset.decision==='0')left++;
       if(n===PARTS[id].length-1)check($('.pb-finish')?.offsetWidth,'finish available in Play');
       const spread=PARTS[id][n],voyage=Chapters[id].tile!=null;
       if(voyage)check(scene.querySelector('.st-art g')?.childElementCount>0,'scene artwork');
       const movie=voyage&&spread.mov&&$('.pb-reader > .mv1');
       const lab=voyage&&typeof spread.do?.k==='function'&&$('.pb-reader > .do');
       if(voyage&&spread.mov)check(movie,'animation in the text');
       if(voyage&&typeof spread.do?.k==='function')check(lab,'simulation in the text');
       checkMemo();
       check($('#pn').getAttribute('href'),'free navigation');
       check($('#bar a').hash==='#world-'+(TRACKS.findIndex(t=>t[4].some(u=>u[2].includes(id)))+1),'back link');
       check([...scene.querySelectorAll('[data-decision]')].every(b=>b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1),'choice fit');
       decide(1);
       check(scene.dataset.outcome==='retry'&&!JSON.parse(localStorage.getItem('claude-study-lab-v1')).game[k],'incorrect choice');
       check(scene.innerText.includes(Chapters[id].pages[n][5].split('~')[1]),'explanation');
       $('.pb-reader>summary').click();
       checkMemo();
       check(scene===$('.pb')&&!scene.closest('.pb-reader')&&scene.dataset.outcome==='retry','scene stays');
       check(!$('.pb-reader').open,'text closes');
       check(scene.querySelector('.pb-bot .story-pip'),'same robot');
       check(document.documentElement.scrollWidth<=innerWidth,'read fit');
       decide(0);
       check(scene.dataset.outcome==='pass'&&JSON.parse(localStorage.getItem('claude-study-lab-v1')).game[k]===1,'retry');
       check(scene.innerText.includes(Chapters[id].pages[n][3].split('~')[1]),'success message');
       $('.pb-reader>summary').click();
       check(scene===$('.pb')&&scene.dataset.outcome==='pass','return to game');
       $('[data-rewind]').click();
       check(!scene.dataset.outcome&&JSON.parse(localStorage.getItem('claude-study-lab-v1')).game[k]===1,'reset retains saved progress');
       check(document.documentElement.scrollWidth<=innerWidth,'fit');
     }catch(e){failures.push(at+' '+e.message)}
   }
 }
 if(count!==513)failures.push(count+' pages');
 return failures;
}
