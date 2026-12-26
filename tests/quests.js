// Browser tests. Use the on-screen controls, including the real lesson simulations.
async () => {
 const bad=[],wait=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>document.querySelector('.qm-stage '+s),
 all=s=>Array.from(document.querySelectorAll('.qm-stage '+s)),
 cleared=()=>!!document.querySelector('.qm-win'),click=s=>q(s).click(),
 taps=(s,x)=>[...x].forEach(v=>click('[data-'+s+'="'+v+'"]')),
 set=(s,v)=>{const el=q(s);el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))},
 knob=(k,v)=>set('[data-knob="'+k+'"]',v),
 val=(...vs)=>vs.forEach(v=>click('[data-v="'+v+'"]')),
 go=async id=>{
   const h='#mission-'+id;
   await new Promise(r=>{window.addEventListener('hashchange',r,{once:true});location.hash=h});
   await wait(48)
 };
 const actions={
   whatai(){taps('choice','2');click('[data-go]');click('[data-go]');taps('choice','0101')},
   learns(){knob('a',2);knob('c',2);click('.qm-main')},
   neural(){knob('d',-1);click('.qm-main')},
   words(){knob('x',2);knob('y',4);click('.qm-main');knob('x',9);knob('y',2);click('.qm-main')},
   models(){knob('k',2);for(let i=0;i<3;i++)all('button')[1].click()},
   delegate:'0110',aisec:'0110',gemini:'10210',gpt:'1010',tools:'01202',memory:'01210',code:'0121',protos:'01210',doors:'01210',
   safety:'024',breakin:'234',evals:'14',yours:'124',skills:'13',agui:'13',mindbot:'2',
   career:'013',values:'23',context:'012',gptsys:'012',serving:'023',voice:'012',agents:'023',higgs:'012',studio:'012',
   diffusion:'0000',
   search(){for(const i of [1,2,7,12,17,18,23,24])click('[data-tile="'+i+'"]')},
   verify(){set('#c-r',5)},banks(){taps('d1','235');click('[data-go]')},rag(){taps('g','1')},
   open(){set('#fm',[...q('#fm').options].find(o=>o.text.startsWith('27 ')).value);set('#fb',4)},
   small(){set('#sz',4)},tinyown(){for(let i=0;i<200&&!cleared();i++)click('[data-ct]')},
   bigown(){set('#sp1',7)},langs(){set('#wt',0);set('#wt',5)},
   ap2(){set('#ap1',100);set('#ap2n',1);val('own','w')},
   async clip(){click('[data-mk]');for(let j=0;j<40&&!cleared();j++)await wait(100)},
   onto(){taps('f','012345')},rules(){taps('r1','01234')},
   cause(){all('[data-v="1"]')[1].click();all('[data-v="0"]')[1].click();val('1')},
   belief(){set('#c-n',7)},rl(){for(let i=0;i<100&&!cleared();i++)click('[data-ten]')},
   easy(){all('[data-k1]').forEach(e=>e.click())},stream(){set('#c-r',20)},forget(){set('#c-o',30)},
   worldm(){click('[data-go]');set('#wm1',3);click('[data-go]')},
   cogarch(){taps('m','012')},neurosym(){set('#ns1',10)},squeeze(){set('#sq2',4)},
   reflect(){click('[data-all]');click('[data-hun]')},
   async swarm(){val('zones');set('#sw1',12);click('[data-go]');await wait(500)},
   trust(){val('naive','bad','mix')},
   shrink(){set('#sh2',2);for(let i=20;i<=80&&!cleared();i+=5)set('#sh1',i)},
   interp(){taps('n','00112233445500')},fool(){set('#fo1',32);all('[data-v="0"]').at(-1).click()},
   evolve(){for(let i=0;i<350&&!cleared();i++)click('[data-n]')},
   limits(){set('#li1',27)},agi(){taps('c','2')},selfimp(){set('#si1',-10);set('#si2',0);set('#si1',12)},
   singular(){set('#sg1',3);set('#sg1',18);val('1')},
   hire(){all('[data-v="solo"]')[0].click();all('[data-v="solo"]')[1].click();all('[data-v="check"]')[2].click()},
   anatomy(){taps('u','tturut')},adeebometer(){taps('b1','012')},scenebrick(){taps('r1','01')},
   lifethrift(){set('#i1',5900)},topogram(){taps('p1','0213')}
 };
 for(const id of ORDER){
   try{
     await go(id);
     if(cleared())bad.push(id+' awards on entry');
     const fn=actions[id];
     if(typeof fn==='function')await fn();
     else if(fn)taps('tile',fn);
     else if(q('.qm-stock')){const n=all('.qm-stock button').length;for(let i=0;i<n;i++)click('.qm-stock [data-tile="'+i+'"]')}
     else throw Error('missing solution');
     q('[data-test]')?.click();
     await wait(40);
     if(!cleared())bad.push(id+' unsolved '+document.querySelector('.qm-stage').innerText.slice(-140));
     if(document.documentElement.scrollWidth>innerWidth)bad.push(id+' too wide');
   }catch(e){bad.push(id+': '+e)}
 }
 return bad;
}
