// Use the rendered controls. Switch modes with a failed decision still in play.
async () => {
 const failures=[], expected=TRACKS.slice(0,2).flatMap((track,i)=>track[4].filter(([name])=>i===1||['The basics','Living with AI'].includes(name)).flatMap(u=>u[2]));
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const $=s=>document.querySelector(s);
 if(expected.length!==13||expected.some(id=>!Chapters[id]))failures.push('missing chapter');
 let count=0;
 for(const id of expected){
   if(Chapters[id]?.pages.length!==PARTS[id].length){failures.push(id+' length');continue}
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
       check(document.querySelectorAll('.pb [data-decision]').length===2,'two actions');
       checkMemo();
       check($('#pn').getAttribute('href'),'free navigation');
       check($('#bar a').hash===(TRACKS[1][4].some(u=>u[2].includes(id))?'#world-2':'#world-1'),'back link');
       decide(1);
       check(scene.dataset.outcome==='retry'&&!JSON.parse(localStorage.getItem('claude-study-lab-v1')).game[k],'incorrect choice');
       check(scene.innerText.includes(Chapters[id].pages[n][5].split('~')[1]),'explanation');
       $('.bk-mode').click();
       checkMemo();
       check(scene===$('.bk-example .pb')&&scene.dataset.outcome==='retry'&&location.hash.endsWith('-read'),'shared state');
       check(scene.querySelector('.pb-bot .story-pip'),'same robot');
       decide(0);
       check(scene.dataset.outcome==='pass'&&JSON.parse(localStorage.getItem('claude-study-lab-v1')).game[k]===1,'retry');
       check(scene.innerText.includes(Chapters[id].pages[n][3].split('~')[1]),'success message');
       $('.bk-mode').click();
       check(scene===$('.pb')&&scene.dataset.outcome==='pass','return to game');
       $('[data-rewind]').click();
       check(!scene.dataset.outcome&&JSON.parse(localStorage.getItem('claude-study-lab-v1')).game[k]===1,'reset retains saved progress');
       check(document.documentElement.scrollWidth<=innerWidth,'fit');
     }catch(e){failures.push(at+' '+e.message)}
   }
 }
 if(count!==102)failures.push(count+' pages');
 return failures;
}
