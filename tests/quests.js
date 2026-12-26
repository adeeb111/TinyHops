// Use the rendered controls. Switch modes with a failed decision still in play.
async () => {
 const failures=[], expected=ORDER;
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const $=s=>document.querySelector(s);
 if(expected.length!==82||Object.keys(Chapters).length!==expected.length||expected.some(id=>!Chapters[id]))failures.push('missing chapter');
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
       const checkMemo=()=>check(document.querySelectorAll('.st-memo li').length===(n===PARTS[id].length-1?3:0),'recap');
       const decide=val=>scene.querySelector('[data-decision="'+val+'"]').click();
       if(KEPT[id]){
         // A working scene: it has something to press, and Read holds only the text.
         left+=(n%2);
         check(scene.querySelector('.mx .pb-board')||scene.classList.contains('mx')||document.querySelector('.mx'),'working scene');
         check(scene.querySelectorAll('[data-press],[data-slide]').length>0,'something to do');
         checkMemo();
         check($('#pn').getAttribute('href')||n===PARTS[id].length-1,'free navigation');
         const top=scene.getBoundingClientRect().top,head=$('.pt h1').getBoundingClientRect().height;
         $('.pb-reader>summary').click();
         check(scene.getBoundingClientRect().top===top&&$('.pt h1').getBoundingClientRect().height===head,'nothing moves');
         check(location.hash.endsWith('-read')&&!$('.pb-reader > .mv1, .pb-reader .bk-extra, .bk-notes'),'one picture per page');
         check(document.documentElement.scrollWidth<=innerWidth,'read fit');
         $('.pb-reader>summary').click();
         check(document.documentElement.scrollWidth<=innerWidth,'fit');
         continue
       }
       check(document.querySelectorAll('.pb [data-decision]').length===2,'two actions');
       if(scene.querySelector('[data-decision]').dataset.decision==='0')left++;
       if(n===PARTS[id].length-1)check($('.pb-finish')?.offsetWidth,'finish available in Play');
       const spread=PARTS[id][n],voyage=Chapters[id].tile!=null;
       if(voyage)check(scene.querySelector('.st-art g')?.childElementCount>0,'scene artwork');
       const movie=voyage&&spread.mov&&$('.bk-film .mv1');
       const lab=voyage&&typeof spread.do?.k==='function'&&$('.bk-extra .do');
       if(voyage&&spread.mov)check(movie,'animation in Play');
       if(voyage&&typeof spread.do?.k==='function')check(lab&&!lab.closest('.pb-reader'),'simulation in Play');
       checkMemo();
       check($('#pn').getAttribute('href'),'free navigation');
       check($('#bar a').hash==='#world-'+(TRACKS.findIndex(t=>t[4].some(u=>u[2].includes(id)))+1),'back link');
       check([...scene.querySelectorAll('[data-decision]')].every(b=>b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1),'choice fit');
       decide(1);
       check(scene.dataset.outcome==='retry'&&!JSON.parse(localStorage.getItem('claude-study-lab-v1')).game[k],'incorrect choice');
       check(scene.innerText.includes(Chapters[id].pages[n][5].split('~')[1]),'explanation');
       $('.pb-reader>summary').click();
       checkMemo();
       if(movie)check(movie===$('.bk-film > .mv1'),'animation stays');
       check(scene===$('.pb')&&!scene.closest('.pb-reader')&&scene.dataset.outcome==='retry'&&location.hash.endsWith('-read'),'scene stays');
       check($('.pb-reader').open,'text opens');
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
   if(Math.abs(left*2-PARTS[id].length)>1)failures.push(id+' unbalanced sides');
 }
 if(count!==561)failures.push(count+' pages');
 return failures;
}
