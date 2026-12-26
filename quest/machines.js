// One working machine per lesson. Every page of the lesson uses it for its own idea.
// The scene shows what happened. There are no right or wrong labels.
const Machines=(()=>{
 const esc=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
 const at=(x,y,v,c='')=>`<div class="mx-at ${c}" style="left:${x}%;top:${y}%">${v}</div>`;
 const hit=(x,y,id,v,c='',label='')=>`<button type="button" class="mx-at ${c}" style="left:${x}%;top:${y}%" data-press="${id}" ${label?`aria-label="${esc(label)}"`:''}>${v}</button>`;
 const ink=v=>`<svg class="mx-ink" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${v}</svg>`;
 const beam=(a,b,c='')=>`<path class="mx-beam ${c}" d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/>`;
 const goal=t=>at(50,8,esc(t),'mx-goal');
 const says=(api,t,mood='')=>`<div class="mx-talk ${mood}"><span class="mx-face">${api.robot()}</span><p>${t}</p></div>`;
 const meter=(label,v,max,txt,c='')=>`<div class="mx-meter ${c}"><span>${label}</span><i><b style="width:${Math.min(100,v/max*100)}%"></b></i><em>${txt}</em></div>`;
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

 // ------------------------------------------------------------------ RAG
 // Four help pages (and a few more later). x, y is where the text sits on the map of meaning.
 const pages={
  slow:{t:'Slow connection',c:'#2f8f86',i:'gauge',x:24,y:34,w:'slow connection restart the modem and test the speed',say:'Restart the modem, then test the speed.'},
  err:{t:'Error codes',c:'#c4553a',i:'triangle-alert',x:72,y:30,w:'the modem shows err-4471 signal lost check the cable',say:'ERR-4471 means the signal is lost. Check the cable.'},
  bill:{t:'Billing',c:'#c98f2a',i:'wallet',x:76,y:76,w:'the bill arrives on the first day of the month',say:'The bill comes on the first of the month.'},
  move:{t:'Moving house',c:'#6d58b8',i:'truck',x:25,y:78,w:'tell us your new address two weeks before you move',say:'Tell us two weeks before you move.'}
 };
 const keys=Object.keys(pages);
 const words=t=>t.toLowerCase().replace(/[^a-z0-9 -]/g,' ').split(/\s+/).filter(Boolean);
 const rare=w=>{const k=keys.filter(p=>words(pages[p].w).includes(w)).length;return k?Math.log(1+4/k)-Math.log(2):0};
 const byWords=(q,list=keys)=>list.map(k=>[k,[...new Set(words(q))].reduce((s,w)=>s+(words(pages[k].w).includes(w)?rare(w):0),0)]).sort((a,b)=>b[1]-a[1]);
 const far=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const byMeaning=(p,list=keys)=>list.map(k=>[k,far(p,pages[k])]).sort((a,b)=>a[1]-b[1]);
 const book=(p,c='')=>`<span class="mx-book ${c}" style="--c:${p.c}">${IC(p.i)}</span><small>${p.t}</small>`;
 function rag(api){
  const {n,stage,bars,button,seg,on,note,win,later,slider}=api;
  const X=p=>8+p.x*.84,Y=p=>20+p.y*.47;
  const sky=(list,opt={})=>at(50,43.5,opt.ring||'','mx-sky')+list.map(k=>{const p=opt.pages?.[k]||pages[k];return hit(X(p),Y(p),'b'+k,book(p,opt.on===k?'lit':opt.dim?.includes(k)?'dim':''),'mx-shelf')}).join('');
  const star=(p,t='')=>at(X(p),Y(p),t?`<u>${esc(t)}</u>`:'','mx-star');
  const line=(p,k,c='')=>ink(beam([X(p),Y(p)],[X(pages[k]),Y(pages[k])],c));
  const S=[
   ()=>{ // sounds sure, with or without knowing
    const Q=[['What does a modem do?','It connects your home to the internet.',1,'True. Everybody writes about modems.'],['What is ERR-4471?','Your modem is too hot. Let it cool down.',0,'The help page says: signal lost, check the cable.'],['When is the shop open?','Every day from nine to six.',0,'The sign on the door says: closed on Monday.']];
    let q=-1,seen=0,open=false;
    const draw=()=>{stage(goal('Ask Pip something. Then check it.')+Q.map((v,i)=>hit(50,24+i*13,'q'+i,esc(v[0]),'mx-slip '+(q===i?'lit':''))).join('')+
      (q<0?says(api,'Ask me anything!'):says(api,Q[q][1]))+(open?at(50,65,(Q[q][2]?IC('check'):IC('x'))+esc(Q[q][3]),'mx-truth '+(Q[q][2]?'ok':'no')):''));
     bars(q>=0?button('check','Look up the truth'):'')};
    Q.forEach((_,i)=>on('q'+i,()=>{q=i;open=false;draw();note('Pip sounds just as sure every time.')}));
    on('check',()=>{open=true;seen|=1<<q;draw();api.react(Q[q][2]?'yay':'oops');note(Q[q][2]?'It read this many times, so it knows.':'It never read this, and it still gave an answer. The voice was the same.');if((seen&6)&&(seen&1))win()});
    draw();note('It has read half the internet, but not the help pages of this company.')
   },
   ()=>{ // the page on the desk decides
    let k=null;
    const draw=()=>{stage(goal('“What is ERR-4471?” Give Pip a page.')+keys.map((p,i)=>hit(17+i*22,33,'b'+p,book(pages[p],k===p?'dim':''),'mx-shelf')).join('')+
      at(50,59,k?`<b>${pages[k].t}</b>${esc(pages[k].say)}`:'The desk is empty','mx-paper '+(k?'':'none'))+
      says(api,!k?'It is probably too hot. Let it cool down.':k==='err'?'The signal is lost. Check the cable.':'This page doesn’t say. I guess it is too hot?',k?k==='err'?'ok':'no':''))};
    keys.forEach(p=>on('b'+p,()=>{k=p;draw();api.react(p==='err'?'yay':'oops');note(p==='err'?'Same Pip, better answer. It just got an open book.':'It reads what you give it. This page has nothing about the code.');if(p==='err')win()}));
    draw();note('Tap a book to put its page on the desk.')
   },
   ()=>{ // rare words are worth more
    const W=['the','modem','err-4471'];let use=new Set(['the']);
    const draw=()=>{const r=byWords([...use].join(' ')),m=Object.fromEntries(r),top=r[0][1]>r[1][1]+1e-9?r[0][0]:null;
     stage(goal('Which word finds the page?')+W.map((w,i)=>hit(20+i*30,22,'w'+i,esc(w==='err-4471'?'ERR-4471':w),'mx-word '+(use.has(w)?'lit':''))).join('')+
      keys.map((p,i)=>at(16+i*22.7,66-m[p]*27,'','mx-col-top')+at(16+i*22.7,66,`<i style="height:${m[p]*27*api.unit()}px"></i>`,'mx-col')+at(16+i*22.7,73,book(pages[p],top===p?'lit':''),'mx-shelf')).join('')+
      (top?'':at(50,38,use.size?'No clear winner':'Pick a word','mx-tag')));
     return top};
    W.forEach((w,i)=>on('w'+i,()=>{use.has(w)?use.delete(w):use.add(w);const top=draw();note(!use.size?'Nothing to look for.':use.size===1&&use.has('the')?'“the” is on three of the four pages. It says very little.':use.has('err-4471')?'One rare word is enough. It is on a single page, so it counts most.':'“modem” is on two pages. Better than “the”, but not enough.');if(top==='err'&&use.size===1){win();api.react('yay')}}));
    draw();note('Tap words on and off. The bars show how much each page scores.')
   },
   ()=>{ // the map of meaning
    const Q=[['My internet is crawling',{x:33,y:48}],['You took my money twice',{x:66,y:62}],['I have a new address',{x:38,y:66}]];let q=0,mode=0;const ok=new Set;
    const draw=()=>{const p=Q[q][1],w=byWords(Q[q][0]),k=mode?byMeaning(p)[0][0]:w[0][1]>w[1][1]?w[0][0]:null;
     stage(goal(mode?'Close together means similar.':'Looking for the same words.')+sky(keys,{on:k})+(k?line(p,k):'')+star(p)+at(50,72,'“'+esc(Q[q][0])+'”','mx-tag big')+says(api,k?esc(pages[k].say):'I found no page with these words.',k?'ok':'no'));
     bars(seg('m',['Same words','Same meaning'],mode)+button('n','Another question','soft'));if(mode){ok.add(q);if(ok.size>1)win()}return k};
    on('m',v=>{mode=v;const k=draw();api.react(k?'yay':'oops');note(mode?'The question lands near the page that means the same. No shared word needed.':'He says “crawling”, the page says “slow”. By words, that is no match.')});
    on('n',()=>{q=(q+1)%3;const k=draw();note(k?'The beam goes to the nearest page.':'Not one word in common.')});
    draw();note('The page he needs is called “Slow connection”. Can Pip find it?')
   },
   ()=>{ // each search has a blind spot
    const twin={...pages.err,t:'ERR-4417',x:84,y:52,c:'#a8452e'},one={...pages.err,t:'ERR-4471',x:62,y:24};
    const P={slow:pages.slow,one,twin,move:pages.move};const Q=[['ERR-4471',{x:75,y:41},'one'],['the internet crawls',{x:33,y:48},'slow']];let q=0,m=1;const seen=new Set;
    const draw=()=>{const [t,p,want]=Q[q];const k=m?Object.keys(P).sort((a,b)=>far(p,P[a])-far(p,P[b]))[0]:q?null:'one';
     stage(goal('Find the page for “'+t+'”.')+sky(Object.keys(P),{pages:P,on:k})+(k?ink(beam([X(p),Y(p)],[X(P[k]),Y(P[k])],k===want?'':'bad')):'')+star(p)+says(api,k===want?'Got it: '+P[k].t+'.':k?'Here is '+P[k].t+'. Looks the same to me!':'No page has these words.',k===want?'ok':'no'));
     bars(seg('m',['By words','By meaning'],m)+button('n',q?'Ask for ERR-4471':'Ask about crawling','soft'));seen.add(q+''+m);if(seen.size===4)win();return k===want};
    const tell=ok=>{api.react(ok?'yay':'oops');note(ok?(q?'An idea: meaning finds it.':'An exact code: words find it.'):q?'Words are blind for ideas.':'Two codes, almost one spot. Meaning can’t tell them apart.')};
    on('m',v=>{m=v;tell(draw())});on('n',()=>{q=1-q;tell(draw())});tell(draw());note('To the map, two error codes are nearly the same thing. Try the other search.')
   },
   ()=>{ // raw scores depend on the unit, places don't
    const M={slow:.95,err:.8,bill:.3,move:.1},T={move:.9,err:.7,bill:.3,slow:.1};let unit=1,mode=0,flips=new Set;
    const place=o=>Object.keys(o).sort((a,b)=>o[b]-o[a]);
    const draw=()=>{const a=place(M),b=place(T),tot=Object.fromEntries(keys.map(k=>[k,mode?1/(61+a.indexOf(k))+1/(61+b.indexOf(k)):M[k]+T[k]*unit])),r=place(tot);
     const col=(x,h,list,f)=>at(x,21,h,'mx-head')+list.map((k,i)=>at(x,31+i*9.6,`<b>${i+1}</b>${pages[k].t}<em>${f(k)}</em>`,'mx-row')).join('');
     const f=v=>v>=10?Math.round(v):v.toFixed(2);
     stage(goal('Two lists. Who wins together?')+col(26,'By meaning, of 1',a,k=>M[k].toFixed(2))+col(74,'By words, of '+unit,b,k=>f(T[k]*unit))+at(50,71,`${IC('trophy')} ${pages[r[0]].t}`,'mx-tag big lit')+says(api,mode?'I only look at the places: 1st, 2nd, 3rd.':'I add up the scores.'));
     bars(seg('m',['Add the scores','Use the places'],mode)+button('u',unit===1?'Count words out of 100':'Count words out of 1','soft'));flips.add(mode+':'+unit);if(flips.size===4)win();return r[0]};
    on('m',v=>{mode=v;const w=draw();note(mode?pages[w].t+' is second on both lists. Nobody else is that good on both.':'Now the size of the numbers decides.')});
    on('u',()=>{unit=unit===1?100:1;const w=draw();note(mode?'Other numbers, same places, same winner.':unit===100?'The words now shout louder, and '+pages[w].t+' wins. Nothing else changed!':'Back to small numbers. Another winner.')});
    draw();note('Change how the word search counts, and watch the winner.')
   },
   ()=>{ // reranking
    const C=[['Red light, steady',.2],['Red light after an update',.35],['Red light blinks twice',.98],['Green light blinks',.3],['Light bulbs in the shop',.02]];let d=1;
    const draw=()=>{const read=C.slice(0,d),best=read.reduce((a,b)=>b[1]>a[1]?b:a);
     stage(goal('“The red light blinks twice.”')+C.map((c,i)=>at(50,21+i*9.4,`<b>${i+1}</b>${c[0]}<em>${i<d?Math.round(c[1]*100)+'% fits':'not read'}</em>`,'mx-row wide '+(i<d?'':'dim ')+(c===best?'lit':''))).join('')+at(50,69.5,meter('Time',d*2+1,12,d*2+1+' s'),'mx-wide')+says(api,'My answer: '+best[0]+'.',best[1]>.9?'ok':'no'));
     bars(slider('d','Read closely',1,5,1,d,d===1?' page':' pages'));return best[1]>.9};
    on('d',v=>{d=v;const ok=draw();if(ok){win();api.react('yay')}note(ok?d===3?'Third on the quick list, first after reading. And Pip is done in seven seconds.':'Still right, but it takes longer. Three was enough.':'The quick search put this one on top. Pip hasn’t read far enough.')});
    draw();note('The quick search made this list. Now let Pip read the best ones properly.')
   },
   ()=>{ // chunks
    const L=[['Restart when it is slow.',24,34],['Then test the speed.',24,40],['Hold Reset for ten seconds.',58,22],['Never do that during an update!',62,30],['Moving? Tell us early.',25,78],['Give the new address.',30,74]],q={x:58,y:24};let cut=new Set;
    const chunks=()=>{const o=[[]];L.forEach((_,i)=>{o.at(-1).push(i);if(cut.has(i))o.push([])});return o.filter(c=>c.length)};
    const draw=()=>{const cs=chunks(),mid=c=>({x:c.reduce((s,i)=>s+L[i][1],0)/c.length,y:c.reduce((s,i)=>s+L[i][2],0)/c.length}),best=cs.slice().sort((a,b)=>far(mid(a),q)-far(mid(b),q))[0];
     stage(goal('“How do I reset it?” Tap to cut.')+L.map((l,i)=>at(50,21+i*8.6,esc(l[0]),'mx-line '+(best.includes(i)?'lit':'')+(cut.has(i)?' last':'')+(i&&cut.has(i-1)?' first':''))+(i<5?hit(90,25.300+i*8.6,'c'+i,IC('scissors'),'mx-cut '+(cut.has(i)?'lit':''),'Cut after line '+(i+1)):'')).join('')+
      says(api,best.length>3?'So much text… something about resetting?':best.includes(2)&&best.includes(3)?'Hold Reset for ten seconds, but never during an update.':best.includes(2)?'Hold Reset for ten seconds!':'Restart, or move?',best.length<=3&&best.includes(2)&&best.includes(3)?'ok':'no'));
     return best};
    L.slice(0,5).forEach((_,i)=>on('c'+i,()=>{cut.has(i)?cut.delete(i):cut.add(i);const b=draw(),good=b.length<=3&&b.includes(2)&&b.includes(3);if(good){win();api.react('yay')}
     note(good?'One topic in one piece, and the warning came along.':b.length>3?'Still a big piece about several things.':b.includes(2)?'Cut too fine. The warning is in another piece, and the update breaks.':'The search took another piece.')}));
    draw();note('The gold lines are the piece that the search hands to Pip.')
   },
   ()=>{ // check before the search
    const B=[['Salary list',1,7],['Bonus plan',1,10],['Holiday rules',0,15],['Pay day',0,19],['Contract',1,23],['Lunch money',0,30]];let guard=1,boss=0;const seen=new Set;
    const draw=()=>{const may=b=>boss||!b[1],pool=guard?B:B.filter(may),took=pool.slice(0,3),left=took.filter(may);
     stage(goal((boss?'The boss':'A new colleague')+' asks about pay.')+B.map((b,i)=>at(20+(i%3)*30,28+Math.floor(i/3)*22,`<span class="mx-book ${took.includes(b)?left.includes(b)?'lit':'bad':'dim'}" style="--c:${b[1]?'#8c3b3b':'#2f8f86'}">${IC(b[1]?'lock':'book-open')}</span><small>${b[0]}</small>`,'mx-shelf')).join('')+
      at(50,68,meter('Pages for the answer',left.length,3,left.length+' of 3',left.length<3?'low':''),'mx-wide')+says(api,left.length<3?'I found more, but I may not say. Odd answer, sorry.':'Three pages you may read. Here you go!',left.length<3?'no':'ok'));
     bars(seg('g',['Guard at the door','Guard at the exit'],guard)+button('w',boss?'Ask as a colleague':'Ask as the boss','soft'));seen.add(guard+''+boss);if(seen.has('00')&&seen.size>1)win();return left.length};
    on('g',v=>{guard=v;const l=draw();note(guard?l<3?'The search picked three books, and the guard took some away again.':'The boss may read everything.':'Locked books never enter the search, so all three places go to books that may be read.')});
    on('w',()=>{boss=1-boss;draw();note(boss?'The boss has the key. Nothing is taken away.':'Red books are locked for this visitor.')});
    draw();note('Red books are secret. Where should the guard stand?')
   },
   ()=>{ // measure it
    const Q=[['err-4471',72,48,'err'],['my internet is crawling',30,44,'slow'],['money taken twice',68,66,'bill'],['new address',32,68,'move'],['signal lost',46,52,'err'],['test the speed',38,58,'slow'],['pages take ages to load',34,42,'slow'],['first day of the month',46,60,'bill']];let mode=-1,res={};
    const find=(q,m)=>{const w=byWords(q[0]).filter(v=>v[1]>.05).map(v=>v[0]),s=byMeaning({x:q[1],y:q[2]}).map(v=>v[0]);if(m===0)return w[0];if(m===1)return s[0];return keys.slice().sort((a,b)=>{const r=k=>(w.includes(k)?1/(w.indexOf(k)+1):0)+1/(s.indexOf(k)+1);return r(b)-r(a)})[0]};
    const draw=(shown=8)=>{const got=mode<0?[]:Q.map(q=>find(q,mode)===q[3]);stage(goal('Eight real questions. How many work?')+Q.map((q,i)=>at(16+(i%4)*22.700,25+Math.floor(i/4)*17,mode<0||i>=shown?'?':IC(got[i]?'check':'x'),'mx-lamp '+(mode<0||i>=shown?'':got[i]?'ok':'no'))).join('')+
      at(50,59,['By words','By meaning','Both together'].map((t,i)=>meter(t,res[i]||0,8,res[i]==null?'?':res[i]+' of 8')).join(''),'mx-wide')+says(api,mode<0?'It works great! I tried three questions.':res[mode]===8?'All eight. Now I can say it works.':'Not all of them. Good to know!'));return got};
    const run=(v,i=0)=>{mode=v;if(!i)delete res[v];draw(i);if(i<8)later(api.calm()?0:110,()=>run(v,i+1));else{res[v]=Q.filter(q=>find(q,v)===q[3]).length;draw();if(Object.keys(res).length===3)win();note(v===2?'Together they catch more than each one alone. Now you have a number to prove it.':'Red ones are questions where the wrong page came first.')}};
    ['Words','Meaning','Both'].forEach((_,i)=>on('t'+i,()=>run(i)));draw();bars(button('t0','Test words')+button('t1','Meaning')+button('t2','Both'));note('Run the same eight questions through each search.')
   },
   ()=>{ // the whole line
    const T=[['shield-check','Who asks?'],['search','Search'],['list-ordered','Read closely'],['file-text','Page on desk']];let on1=[1,1,1,1],broke=new Set;
    const out=()=>!on1[3]?['It is too hot, I think.','no','Without the page it has to guess again.']:!on1[1]?['Here is a page about bills?','no','Nobody searched, so it got any page.']:!on1[0]?['Signal lost. By the way, your boss earns…','no','Right answer, and a secret came along with it.']:!on1[2]?['Signal lost… or was it the one with 4417?','no','Nobody read closely. Two pages look alike.']:['Signal lost, check the cable. See page “Error codes”.','ok','Every station did its part.'];
    const draw=()=>{const r=out();stage(goal('Switch a station off. What breaks?')+ink(beam([12,43],[88,43],on1.every(Boolean)?'':'bad'))+T.map((t,i)=>hit(16+i*22.700,43,'s'+i,IC(t[0])+`<small>${t[1]}</small>`,'mx-station '+(on1[i]?'lit':'off'))).join('')+at(50,24,'“modem shows ERR-4471”','mx-tag big')+says(api,r[0],r[1]));return r};
    T.forEach((_,i)=>on('s'+i,()=>{on1[i]=1-on1[i];const r=draw();if(!on1[i])broke.add(i);api.react(r[1]==='ok'?'yay':'oops');note(r[2]);if(broke.size>2&&on1.every(Boolean))win()}));
    draw();note('One question runs through the line. Tap a station to switch it off.')
   },
   ()=>{ // build a question
    const W=[['modem',null],['ERR-4471',[72,34]],['crawling',[24,36]],['bill',[76,76]],['address',[25,78]]];let use=new Set([0,1]);
    const draw=()=>{const u=[...use],t=u.map(i=>W[i][0]).join(' '),pts=u.map(i=>W[i][1]).filter(Boolean),p=pts.length?{x:pts.reduce((s,v)=>s+v[0],0)/pts.length,y:pts.reduce((s,v)=>s+v[1],0)/pts.length}:{x:50,y:50};
     const w=byWords(t).filter(v=>v[1]>.05).map(v=>v[0]),m=byMeaning(p).map(v=>v[0]),pt=k=>1000*((w.includes(k)?1/(61+w.indexOf(k)):0)+(pts.length?1/(61+m.indexOf(k)):0)),r=keys.slice().sort((a,b)=>pt(b)-pt(a));
     stage(goal('Build a question from words.')+W.map((v,i)=>hit([20,52,82,32,68][i],i<3?22:33,'w'+i,v[0],'mx-word '+(use.has(i)?'lit':''))).join('')+r.map((k,i)=>at(50,45+i*8.300,meter(pages[k].t,pt(k),34,pt(k).toFixed(1),i?'':'lit'),'mx-wide')).join('')+says(api,u.length?esc(pages[r[0]].say):'Ask me something.'));return r[0]};
    let tops=new Set(['err']);W.forEach((_,i)=>on('w'+i,()=>{use.has(i)?use.delete(i):use.add(i);const k=draw();tops.add(k);if(tops.size>2)win();note(use.size?pages[k].t+' leads now. Both searches gave points for their places.':'No words, no search.')}));
    draw();note('Tap words on and off. The two searches run again each time.')
   },
   ()=>{ // nothing close enough
    const Q=[['What is ERR-4471?',{x:70,y:42},'err'],['Internet is crawling',{x:32,y:46},'slow'],['Do you sell bicycles?',{x:50,y:56},null]];let q=0,r=60;
    const res=i=>{const [k,d]=byMeaning(Q[i][1])[0];return d<=r?k:null};
    const draw=()=>{const p=Q[q][1],k=res(q),ok=k===Q[q][2];stage(goal('“'+Q[q][0]+'”')+sky(keys,{on:k,ring:`<i class="mx-ring" style="left:${(X(p)-5)/.9}%;top:${(Y(p)-15.5)/.56}%;width:${r*1.867}%;height:${r*1.679}%"></i>`})+(k?line(p,k,ok?'':'bad'):'')+star(p)+says(api,k?esc(ok?pages[k].say:'Bicycles? '+pages[k].say):'I can’t find that in our pages.',ok?'ok':'no'));
     bars(slider('r','How far may it look?',5,60,5,r)+button('n','Next question','soft'));if([0,1,2].every(i=>res(i)===Q[i][2]))win();return ok};
    on('r',v=>{r=v;const ok=draw();note([0,1,2].every(i=>res(i)===Q[i][2])?'All three are right now. Two answers, and one honest “I can’t find that”.':ok?'Good for this question. Check the other two.':res(q)?'It took a page that has nothing to do with it.':'Now it is too strict. The page was there.')});
    on('n',()=>{q=(q+1)%3;draw();note(Q[q][2]?'There is a page for this one.':'No page is about bicycles. What does Pip do?')});
    draw();note('Pip takes the nearest page, even when it is far away. Set a limit that works for all three.')
   }
  ];
  S[n]()
 }

 // -------------------------------------------------------------- CONTEXT
 function context(api){
  const {n,stage,bars,button,seg,on,note,win,slider}=api;
  const tone=['#f7d879','#9fdcc9','#f3b08c','#b9c9f2','#e6d3b1','#d9b4e6'];
  // A stack of sheets on the desk. The height of a sheet is its size.
  const desk=(list,cap,o={})=>{let y=0;const H=o.h||50,b=o.bottom||74;return `<div class="mx-pile" style="left:${o.x||50}%;top:${b-H}%;height:${H}%;width:${o.w||54}%"><s></s>${list.map((s,i)=>{const h=s.s/cap*100,v=`<${o.tap?'button type="button" data-press="p'+i+'"':'div'} class="mx-sheet ${s.c||''} ${y+s.s>cap?'over':''} ${h*H/50<7?'thin':''}" style="bottom:${y/cap*100}%;height:${h}%;--c:${s.col||tone[i%6]}"><span>${s.t}</span></${o.tap?'button':'div'}>`;y+=s.s;return v}).join('')}</div>`};
  const S=[
   ()=>{ // the room empties the desk
    let d=[],asked=0,left=false;
    const draw=(t,m)=>{stage(goal('Will Pip know your name?')+desk(d,6)+says(api,t||'Hello!',m));bars(button('hi','“I’m Sam”',d.some(s=>s.k)?'soft':'')+button('go','Leave the room','soft')+button('ask','“Who am I?”','soft')+(left&&!d.length?button('back','Bring the old chat'):''))};
    on('hi',()=>{if(!d.some(s=>s.k))d.push({t:'You: I’m Sam',s:1.6,k:1});draw('Nice to meet you, Sam!','ok');note('It is on the desk now.')});
    on('go',()=>{left=d.some(s=>s.k)||left;d=[];draw('…');note('You walked out, and the desk was cleared. Nothing stays in its head.')});
    on('back',()=>{d=[{t:'You: I’m Sam',s:1.6,k:1},{t:'Pip: Nice to meet you!',s:1.6}];draw('Let me read this first…');note('This is what the chat app does for you, every time.')});
    on('ask',()=>{const k=d.some(s=>s.k);draw(k?'You are Sam. It says so here.':'I have no idea. Have we met?',k?'ok':'no');api.react(k?'yay':'oops');note(k?left?'It didn’t remember. It read it again.':'Easy, the sheet is right there. Now leave the room and ask again.':'The desk is empty, so Pip can’t know.');if(k&&left)win()});
    draw();note('Tell Pip your name, leave the room, and come back.')
   },
   ()=>{ // choose what is sent
    const L=[['You: Two coffees and a tea.',1],['Pip: Ordered!',0],['You: Nice weather today.',0],['You: The same as before, please.',2]];let use=new Set([3]);
    const draw=()=>{const k=use.has(0)&&use.has(3);stage(goal('What does the app send along?')+L.map((l,i)=>hit(50,24+i*11.500,'l'+i,(use.has(i)?IC('check'):'')+esc(l[0]),'mx-slip left '+(use.has(i)?'lit':'dim'))).join('')+says(api,k?'Two coffees and a tea, coming up!':use.has(3)?'The same as… what, please?':'Hello?',k?'ok':'no'));return k};
    L.forEach((_,i)=>on('l'+i,()=>{use.has(i)?use.delete(i):use.add(i);const k=draw();api.react(k?'yay':'oops');if(k)win();note(k?use.size===2?'These two lines are enough. A chat app doesn’t know that, so it sends everything.':'Pip read all of it from the top, and found the order.':'If it isn’t sent, Pip has never seen it.')}));
    draw();note('Only the last line goes to Pip now. Tap lines to send them too.')
   },
   ()=>{ // the staircase
    let t=1,chats=[1],most=1;
    const total=()=>chats.reduce((s,k)=>s+k*(k+1)/2,0);
    const draw=()=>{let x=0;const all=chats.flatMap((k,c)=>Array.from({length:k},(_,i)=>[i+1,c]));
     stage(goal('Every question reads the whole chat again.')+`<div class="mx-stairs">${all.map(([h,c])=>`<i class="${c%2?'alt':''}">${Array.from({length:h},()=>'<b></b>').join('')}</i>`).join('')}</div>`+at(50,68,meter('Read so far',total(),36,total()+(total()===1?' sheet':' sheets'),total()>20?'low':''),'mx-wide')+says(api,all.length>=8?total()>20?'I have read the first sheet '+Math.max(...chats)+' times!':'Eight questions, and I’m still fresh.':'Next question?',''));
     bars(button('q',all.length<8?'Ask another question':'Start again')+button('new','New chat','soft'));return all.length};
    on('q',()=>{if(draw()>=8){chats=[1];draw();note('Try again. Can you get through eight questions with less reading?');return}chats[chats.length-1]++;const l=draw();note(l<8?'Question '+l+' made Pip read '+chats.at(-1)+(chats.at(-1)>1?' sheets.':' sheet.'):total()>20?'Eight questions, '+total()+' sheets of reading. Try it with a new chat halfway.':'Eight questions with only '+total()+' sheets. A new subject deserves a new chat.');if(l===8&&chats.length>1&&total()<=20)win()});
    on('new',()=>{if(draw()>=8)return;chats.push(1);const l=draw();note('A clean desk. This question only reads one sheet.');if(l===8&&total()<=20)win()});
    draw();note('Each column is one question. Each block is a sheet that Pip has to read.')
   },
   ()=>{ // it has to fit, with room for the answer
    const I=[['Instructions',1,'rules'],['The whole log',14,'log'],['Three lines of the log',1,'log'],['The chat',5,'chat'],['Help pages',4,'help']];let use=new Set([0,1,3]);
    const draw=()=>{const L=[...use].map(i=>({t:I[i][0],s:I[i][1],col:tone[i]})),sum=L.reduce((s,l)=>s+l.s,0),room=20-sum,has=k=>[...use].some(i=>I[i][2]===k),ok=room>=3&&has('log')&&has('chat')&&has('rules')&&has('help');
     stage(goal('Everything Pip needs, and room to answer.')+desk(L,20,{x:29,w:44,h:50})+I.map((v,i)=>hit(75,25+i*10.300,'i'+i,`${v[0]}<em>${v[1]}</em>`,'mx-slip small '+(use.has(i)?'lit':'dim'))).join('')+says(api,room<0?'It doesn’t fit. Something falls off.':room<3?'It fits, but where do I write my…':ok?'Cable 3 was loose since noon.':'I can write, but I miss something: '+(!has('log')?'the log':!has('chat')?'the chat':!has('rules')?'my instructions':'the help pages')+'.',ok?'ok':'no'));return ok};
    I.forEach((_,i)=>on('i'+i,()=>{use.has(i)?use.delete(i):use.add(i);const ok=draw();if(ok){win();api.react('yay')}note(ok?'The answer needs room on the same desk. Three lines did the work of a whole log.':'The desk holds 20. Pip needs 3 of them for its answer.')}));
    draw();note('Tap things to put them on the desk or take them off.')
   },
   ()=>{ // lost in the middle
    let pos=5,len=11;
    const see=(p,l)=>{const m=(p/(l-1)-.5)*2;return clamp(1-(1-m*m)*(l/14),.05,1)};
    const draw=()=>{const p=Math.min(pos,len-1),s=see(p,len);stage(goal('Where does Pip look?')+`<div class="mx-long">${Array.from({length:len},(_,i)=>`<i class="${i===p?'key':''}" style="opacity:${i===p?.55+see(i,len)*.45:.22+see(i,len)*.78}">${i===p?'Never refund more than $50':''}</i>`).join('')}</div>`+at(50,71,meter('Notices the rule',s,1,s>.7?'very likely':s>.4?'maybe':'hardly',s<.7?'low':''),'mx-wide')+says(api,s>.7?'Refund $80? No, the limit is $50.':s>.4?'Was there a rule about refunds?':'Refund $80? Sure, here you go!',s>.7?'ok':'no'));
     bars(slider('p','Place of the rule',1,len,1,p+1)+slider('l','Sheets',3,13,1,len));return s};
    on('p',v=>{pos=v-1;tell()});on('l',v=>{len=v;tell()});const tell=()=>{const s=draw();if(s>.7){win();api.react('yay')}note(s>.7?pos===0||pos>=len-1?'At the top or the bottom, it stands out.':'In a short pile, even the middle gets read.':'Bright sheets get attention. The middle of a long pile stays dark.')};
    draw();note('The rule sits in the middle. Move it, or make the pile shorter. (Our numbers are invented, the pattern is real.)')
   },
   ()=>{ // three ways to clear up
    let s;const fresh=()=>s={chat:4,log:9,deal:'exact',sum:false,help:false};fresh();
    const draw=()=>{const L=s.sum?[{t:s.log===9?'Summary: a log, a refund':'Summary: cable fixed, a refund',s:2,col:tone[4]}]:[{t:'Refund $312.40 before 8 March',s:2,col:tone[0],c:'key'},{t:'Friendly chat',s:s.chat,col:tone[1]},...(s.log?[{t:s.help?'Helper: cable 3 was loose':'The long log',s:s.log,col:tone[2]}]:[])];const sum=L.reduce((a,l)=>a+l.s,0);
     const room=12-sum,ok=room>=3&&!s.sum&&s.help;stage(goal('Make room, and lose nothing important.')+desk(L,12,{w:62})+says(api,s.sum?'We promised… a refund. How much? No idea.':room<0?'My desk is overflowing!':s.help?'$312.40 before 8 March, and cable 3 was loose.':s.log?'It is tight in here.':'$312.40 before 8 March. What was in the log?',ok?'ok':room<0||s.sum?'no':''));
     bars(button('throw','Throw the log away')+button('sum','Summarise')+button('help','Send a helper')+button('again','Again','soft'));return ok};
    on('throw',()=>{if(!s.sum&&s.log){s.log=0;s.help=false}draw();note('Lots of room at once. Fine, as long as you can fetch the log again.')});
    on('sum',()=>{s.sum=true;draw();api.react('oops');note('Very short! But the amount and the date are gone.')});
    on('help',()=>{if(!s.sum&&s.log){s.log=1;s.help=true}const ok=draw();if(ok){win();api.react('yay')}note(ok?'The helper read the log at its own desk, and came back with one line.':'There is no log left to read.')});
    on('again',()=>{fresh();draw();note('Back to the full desk.')});
    draw();note('Try all three ways. Each one costs something else.')
   },
   ()=>{ // facts in a cabinet
    const F=['Refund $312.40 before 8 March','Refund of about $300 in March','A refund, some time','Something about money'];let h=0,card=false;
    const draw=()=>{stage(goal('The chat goes on, and gets summed up.')+desk([{t:F[h],s:3,col:tone[4]},...(card?[{t:'CARD: $312.40, 8 March',s:3,col:tone[0],c:'key'}]:[])],9,{x:34,w:54,h:46})+hit(80,46,'cab',IC('database')+`<small>${card?'Card is on the desk':'Order records'}</small>`,'mx-cab '+(card?'lit':''))+says(api,card||h===0?'You get $312.40, before 8 March.':h===1?'You get about $300, I believe.':h===2?'There was a refund, wasn’t there?':'Money? Which money?',card||h===0?'ok':'no'));
     bars(button('hour','Another hour')+button('again','Start again','soft'))};
    on('hour',()=>{h=Math.min(3,h+1);draw();if(card&&h>1){win();api.react('yay')}note(card?'The summary fades. The card is fresh from the records every time.':h===1?'Summed up once. The amount got blurry.':'A summary of a summary. Every round loses something.')});
    on('cab',()=>{card=!card;draw();if(card&&h>1){win();api.react('yay')}note(card?'The program takes the facts from the records and puts them on the desk.':'The card is back in the cabinet.')});
    on('again',()=>{h=0;card=false;draw();note('A fresh chat.')});draw();note('Let some hours pass. Then open the cabinet.')
   },
   ()=>{ // prompt caching
    const C={rules:['Instructions',10,0],help:['Help pages',50,0],clock:['Clock: 10:41',1,1],chat:['The new question',4,1]};let o=['clock','rules','help','chat'];
    const cost=()=>{let same=true,c=0;for(const k of o){if(C[k][2])same=false;c+=C[k][1]*(same?.1:1)}return c};
    const draw=()=>{let same=true;const c=cost();stage(goal('The second request. What is still the same?')+o.map((k,i)=>{if(C[k][2])same=false;return hit(50,24+i*10.500,'u'+k,`<b>${i?IC('arrow-up'):''}</b>${C[k][0]}<em>${same?'reused':'read again'}</em>`,'mx-row wide '+(same?'lit':''),'Move '+C[k][0]+' up')}).join('')+at(50,68.500,meter('Price',c,65,c<20?'cheap':c>64?'full price':'still high',c<20?'':'low'),'mx-wide')+says(api,c<20?'I know this part already!':C[o[0]][2]?'The first line changed, so I start over.':'I know the start. The rest I read again.',c<20?'ok':'no'));return c};
    Object.keys(C).forEach(k=>on('u'+k,()=>{const i=o.indexOf(k);if(i){[o[i-1],o[i]]=[o[i],o[i-1]]}const c=draw();if(c<20){win();api.react('yay')}note(c<20?'What never changes is on top. Pip reads only the end again.':'It can reuse the top, up to the first thing that changed.')}));
    draw();note('Tap a line to move it up. Get the price down.')
   },
   ()=>{ // the whole bill
    let t=10,log=1,drop=0,cache=0;
    const run=(L=log,D=drop,Ca=cache)=>{let seen=0,sum=0;return Array.from({length:t},(_,i)=>{const k=i+1,size=.5*k+(L&&k>=3&&!(D&&k>5)?20:0);const old=D&&k===6?1:seen;const pay=Ca?Math.min(old,size)*.1+Math.max(0,size-old):size;seen=size;sum+=pay;return [size,pay,sum]})};
    const draw=()=>{const r=run(),end=r.at(-1)[2],m=30;stage(goal('Paste a log, and get the bill down again.')+`<div class="mx-bill">${r.map(v=>`<i><s style="height:${v[0]/m*100}%"></s><b style="height:${v[1]/m*100}%"></b></i>`).join('')}</div>`+at(50,67,meter('Paid',end,t*30,Math.round(end)+' thousand',end>60?'low':''),'mx-wide')+says(api,end>60?'I read that log again and again…':log?'Same log, small bill.':'Only talking. That is cheap.',end>60?'no':'ok'));
     bars(slider('t','Questions',4,16,1,t)+button('log',log?'Log: pasted':'Log: none',log?'':'soft')+button('drop',drop?'Removed after 5':'Stays in the chat',drop?'':'soft')+button('cache',cache?'Cache: on':'Cache: off',cache?'':'soft'));return end};
    const tell=()=>{const e=draw();if(log&&e<60){win();api.react('yay')}note(log?e<60?'The log came once, was used, and didn’t follow you around.':'The pale bars are on the desk. The gold part is what you pay.':'Without the log, hardly anything to pay.')};
    on('t',v=>{t=v;tell()});on('log',()=>{log=1-log;tell()});on('drop',()=>{drop=1-drop;tell()});on('cache',()=>{cache=1-cache;tell()});draw();note('The log is on the desk from question 3 on, and you pay for it every time.')
   },
   ()=>{ // the handover
    const N1=[['Order 1182',1],['Refund by 8 March',2],['Customer: Nadia',3],['We had a nice chat',0],['Something about money',0],['The whole log',0]],Q=[['Which order?','1182.'],['What did we promise?','A refund by 8 March.'],['Who is it for?','Nadia.']];let use=[],q=-1;
    const know=i=>use.some(u=>N1[u][1]===i+1);
    const draw=()=>{stage(goal(q<0?'Pack three notes for the next shift.':'“'+Q[q][0]+'”')+N1.map((v,i)=>hit(i%2?73:27,24+Math.floor(i/2)*13,'n'+i,v[0],'mx-slip small '+(use.includes(i)?'lit':''))).join('')+at(50,64,Q.map((_,i)=>`<span class="mx-lamp ${i<=q?know(i)?'ok':'no':''}">${i<=q?IC(know(i)?'check':'x'):'?'}</span>`).join(''),'mx-lamps')+says(api,q<0?use.length+' of 3 notes in the folder.':know(q)?Q[q][1]:'It isn’t in the folder.',q<0?'':know(q)?'ok':'no'));
     bars(button('go',q<0?'Hand it over':q<2?'Next question':'Pack again'))};
    N1.forEach((_,i)=>on('n'+i,()=>{if(q>=0){q=-1}use.includes(i)?use=use.filter(v=>v!==i):use.length<3?use.push(i):use=[...use.slice(1),i];draw();note('Three fit. The next shift knows nothing else.')}));
    on('go',()=>{if(!use.length){note('Put some notes in first.');return}if(q===2){q=-1;draw();note('Change the notes and try again.');return}q++;draw();api.react(know(q)?'yay':'oops');note(know(q)?'It was on the desk, so Pip knows it.':'What isn’t on the desk doesn’t exist for Pip.');if(q===2&&[0,1,2].every(know))win()});
    draw();note('Tap the notes that tomorrow’s Pip can’t do without.')
   }
  ];
  S[n]()
 }

 // --------------------------------------------------------------- AGENTS
 function agents(api){
  const {n,stage,bars,button,seg,on,note,win,slider,later,calm}=api;
  // A small railway. The fixed road follows a list, the agent searches for a way.
  const P={a:[12,58],b:[36,58],c:[62,58],d:[88,40],e:[36,32],f:[62,30]},E=['ab','bc','cd','ae','ef','fd','be'];
  const nb=(k,shut)=>E.filter(e=>e.includes(k)&&e!==shut).map(e=>e.replace(k,''));
  const way=(from,to,shut)=>{const Q=[[from]],s=new Set([from]);while(Q.length){const p=Q.shift();if(p.at(-1)===to)return p;for(const x of nb(p.at(-1),shut))if(!s.has(x)){s.add(x);Q.push([...p,x])}}return null};
  const rails=(shut,path=[])=>ink(E.map(e=>{const used=path.some((k,i)=>i&&(path[i-1]+k===e||k+path[i-1]===e));return beam(P[e[0]],P[e[1]],'rail '+(e===shut?'shut':used?'used':''))}).join(''));
  const S=[
   ()=>{
    let mode=0,shut=false,pos='a',path=['a'],busy=false,cost=0;const seen=new Set;
    const draw=(t,m)=>{stage(goal(shut?'The bridge is closed today.':'A normal day.')+rails(shut?'bc':'',path)+Object.keys(P).map(k=>at(P[k][0],P[k][1],k==='d'?IC('flag'):'','mx-stop '+(k==='d'?'end':''))).join('')+(shut?at(49,58,IC('x'),'mx-lamp no'):'')+at(P[pos][0],P[pos][1]-7,api.robot(),'mx-pip')+at(50,72,meter('Cost',cost,12,cost+' coins'),'mx-wide')+says(api,t||(mode?'I look for the way myself.':'I follow my list: stop 1, 2, 3.'),m));
     bars(seg('m',['Fixed road','Finds its way'],mode)+button('go','Go')+button('br',shut?'Open the bridge':'Close the bridge','soft'))};
    const reset=()=>{pos='a';path=['a'];cost=0;busy=false;draw()};
    on('m',v=>{if(busy)return;mode=v;reset();note(mode?'It thinks at every stop. That costs two coins a step.':'No thinking needed, one coin a step.')});
    on('br',()=>{if(busy)return;shut=!shut;reset();note(shut?'Now try both ways again.':'Everything runs as planned.')});
    on('go',()=>{if(busy)return;reset();busy=true;const plan=mode?way('a','d',shut?'bc':''):['a','b','c','d'];let i=0;const step=()=>{const next=plan[++i];if(!next){busy=false;seen.add(mode+''+ +shut);draw('Arrived!','ok');api.react('yay');note(mode?shut?'It found another way. Here the thinking was worth it.':'It arrived, for twice the price. The road was known.':'Cheap and sure. For a known road, this is all you need.');if(seen.has('00')&&seen.has('11'))win();return}
      if(!mode&&shut&&pos==='b'){busy=false;draw('My list says: go on. But there is no bridge!','no');api.react('oops');seen.add('01');note('A fixed road can’t handle a surprise.');return}pos=next;path.push(next);cost+=mode?2:1;draw();later(calm()?0:480,step)};later(calm()?0:250,step)});
    draw();note('Press Go. Then close the bridge and try both ways.')
   },
   ()=>{ // brakes
    let lim=20,job=0,k=0,busy=false,res=[null,null];const J=[['Find the blue key',6],['Find a square circle',Infinity]];
    const draw=(t,m)=>{const need=J[job][1];stage(goal(J[job][0]+'.')+`<div class="mx-loop"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="38" class="on" stroke-dasharray="${k/20*239} 239"/></svg><b>${k}</b><small>rounds</small></div>`+at(50+Math.sin(k/20*2*Math.PI*3)*21,44-Math.cos(k/20*2*Math.PI*3)*20,api.robot(),'mx-pip')+at(50,71,meter('Money',k,20,k+' coins',k>12?'low':''),'mx-wide')+says(api,t||'Think, act, look. Again?',m));
     bars(slider('l','Stop after',2,20,1,lim,lim===20?' (no brake)':' rounds')+button('go','Start')+button('j',job?'Give the easy job':'Give the impossible job','soft'))};
    const good=()=>res[0]==='found'&&res[1]==='asked';
    on('l',v=>{if(busy)return;lim=v;res=[null,null];k=0;draw();note('Try this brake on both jobs.')});on('j',()=>{if(busy)return;job=1-job;k=0;draw();note(job?'It can’t be done, but Pip doesn’t know that.':'This one takes six rounds.')});
    on('go',()=>{if(busy)return;busy=true;k=0;const step=()=>{k++;if(k>=J[job][1]){busy=false;res[job]='found';draw('Found it!','ok');api.react('yay');note(good()?'This brake lets the good job finish and stops the hopeless one.':'Done in six rounds. Now give it the impossible job.');if(good())win();return}
      if(k>=lim){busy=false;res[job]=lim===20?'broke':'asked';draw(lim===20?'All the money is gone!':'I’m stuck. Can you help me?',lim===20||!job?'no':'ok');note(lim===20?'Nothing stopped it. Twenty coins for nothing.':job?good()?'This brake lets the good job finish and stops the hopeless one.':'It stopped and asked a person. Does the easy job still work with this brake?':'Stopped too early. It would have found the key in round six.');if(good())win();return}draw();later(calm()?0:150,step)};step()});
    draw();note('Give both jobs a try, then set a brake that suits both.')
   },
   ()=>{ // helpers
    let h=0,job=0;const seen=new Set;
    const draw=()=>{const load=h?h:12,time=job?h>1?6+h*2:6:h?Math.ceil(6/h)+1:7,price=12+h*3,clash=job&&h>1;
     stage(goal(job?'Write one story, page after page.':'Search six drawers.')+at(50,30,`<span class="mx-minidesk ${h?'':'full'}"><i style="height:${h?h*8:96}%"></i></span><small>${h?'Pip’s desk: tidy':'Pip’s desk: full'}</small>`,'mx-boss')+Array.from({length:h},(_,i)=>at(50+(i-(h-1)/2)*26,52,`<span class="mx-minidesk ${clash?'bad':''}"><i style="height:${90/h+10}%"></i></span><small>Helper ${i+1}</small>`,'mx-boss')).join('')+
      at(50,68,meter('Time',time,14,time+' min',clash?'low':'')+meter('Price',price,24,price+' coins'),'mx-wide')+says(api,!h?job?'One author, one story.':'I read everything myself. Phew.':clash?'Each helper wrote another hero!':h===1?'One helper reads, I stay fresh.':'They read, and I get three lines each.',clash?'no':h&&!job?'ok':''));
     bars(slider('h','Helpers',0,3,1,h)+button('j',job?'Job: search drawers':'Job: write a story','soft'));seen.add(job+(h>1?'m':'s'));if(seen.has('0m')&&seen.has('1m'))win()};
    on('h',v=>{h=v;draw();note(job?h>1?'The parts depend on each other, so the helpers get in each other’s way.':'Alone it stays one story.':h>1?'Six separate drawers. Everybody can work at once.':h?'The pages stay on the helper’s desk.':'All pages land on one desk.')});
    on('j',()=>{job=1-job;draw();note(job?'Page two needs page one. Do helpers still help?':'Each drawer is its own little job.')});draw();note('Add helpers, and look at the desk, the time and the price.')
   },
   ()=>{ // handover note
    const I=[['The goal','Fix the light in room 4'],['What is done','The bulb is new'],['What failed','The switch on the left is dead'],['Where things are','Tools: red box']];let use=new Set,ran=false;
    const draw=()=>{const walk=[...(use.has(0)?[]:['Looks for something to do']),...(use.has(3)?[]:['Searches for the tools']),...(use.has(1)?[]:['Changes the new bulb again']),...(use.has(2)?[]:['Tries the dead switch']),use.has(0)?'Fixes the light':'Cleans the window'];
     stage(goal('Write the note for the next one.')+I.map((v,i)=>hit(27,24+i*10.500,'i'+i,(use.has(i)?IC('check'):'')+v[0],'mx-slip small '+(use.has(i)?'lit':'dim'))).join('')+at(74,40,use.size?[...use].sort().map(i=>`<p>${I[i][1]}</p>`).join(''):'<p>“Continue, please.”</p>','mx-note')+(ran?at(50,68,walk.map((w,i)=>`<span class="${i===walk.length-1&&use.has(0)?'ok':'no'}">${w}</span>`).join(''),'mx-steps'):'')+says(api,ran?use.size===4?'Done in one go. Thanks for the note!':use.has(0)?'Done, after '+walk.length+' tries.':'I cleaned the window. Was that it?':'I wasn’t here before. What do I need to know?',ran?use.size===4?'ok':'no':''));
     bars(button('go','Let the helper start'));return walk.length};
    I.forEach((_,i)=>on('i'+i,()=>{use.has(i)?use.delete(i):use.add(i);ran=false;draw();note('The helper reads this note, and nothing else.')}));
    on('go',()=>{ran=true;const l=draw();api.react(use.size===4?'yay':'oops');if(use.size===4)win();note(use.size===4?'No detours. It could start where you stopped.':'Every gap in the note costs a detour.')});draw();note('Send it off with “Continue, please” first. Then write a better note.')
   },
   ()=>{ // you are the loop
    const M=[['look_up(order 1182)','I need the order first.','run','{ paid: $312.40 }'],['look_up(order 1182)','Let me look that up… again.','stop','It already has this. It is going round in circles.'],['refund($312.40)','I’ll send the money back.','ask','Money leaves the house. A person should say yes.'],['Your refund is on its way.','That is my answer.','send','No tool any more, so the loop ends.']];let i=0,back='',ok=true,fails=0;
    const T={run:['play','Run the tool'],ask:['user-round','Ask a person'],stop:['octagon-x','Break the circle'],send:['send','Send to customer']};
    const draw=(t,m)=>{const e=i>=M.length;stage(goal(e?'The loop has ended.':'A message comes in. You are the program.')+(e?at(50,38,IC('check')+' The customer got an honest answer.','mx-tag big lit'):at(50,25,`<code>${esc(M[i][0])}</code>`,'mx-slip'))+(e?'':Object.keys(T).map((k,j)=>hit(j%2?73:27,41+Math.floor(j/2)*13,'t'+k,IC(T[k][0])+T[k][1],'mx-slip small')).join(''))+(back?at(50,67,esc(back),'mx-truth '+(ok?'ok':'no')):'')+says(api,t||(e?'Thanks for driving me!':M[i][1]),m));bars(e?button('again','Once more','soft'):'')};
    const bad={run:['The same page again. And again…','','$312.40 is gone. Nobody had agreed!','There is no tool in this message.'],ask:['Your boss: “You call me for that?”','Your boss: “Didn’t you just look that up?”','','Your boss: “Just send it.”'],stop:['Too early. Pip knows nothing yet.','','The customer waits forever.','The customer never hears from you.'],send:['The customer gets: look_up(order 1182)','The customer gets: look_up(order 1182)','You promised money that nobody sent.','']};
    Object.keys(T).forEach(k=>on('t'+k,()=>{if(i>=M.length)return;if(k===M[i][2]){ok=true;back=M[i][3];i++;draw();api.react('yay');note(back);if(i===M.length)win()}else{ok=false;fails++;back=bad[k][i]||(k==='run'?'The same page comes back. You paid twice.':'Nothing happens.');draw('Hm. That went wrong.','no');api.react('oops');note('Look at what happened, and try something else.')}}));
    on('again',()=>{i=0;back='';draw();note('The first message comes in.')});draw();note('The model can’t do anything itself. It only writes messages. What do you do with this one?')
   },
   ()=>{ // is it really done?
    let real=[1,1,0,1,0],seen=new Set,round=1;
    const draw=(t,m)=>{const all=real.every(Boolean);stage(goal('Pip says: all five lamps work.')+real.map((v,i)=>hit(14+i*18,43,'l'+i,IC(seen.has(i)?v?'lightbulb':'lightbulb-off':'circle-question-mark')+`<small>${seen.has(i)?v?'works':'dark':'lamp '+(i+1)}</small>`,'mx-bulb '+(seen.has(i)?v?'ok':'no':''),'Check lamp '+(i+1))).join('')+at(50,66,meter('Checked by you',seen.size,5,seen.size+' of 5'),'mx-wide')+says(api,t||(round===1?'Done! All five lamps work.':'Now they really work. I think.'),m));
     bars(button('ok','Believe it')+(seen.size&&[...seen].some(i=>!real[i])?button('back','Send it back'):''))};
    real.forEach((_,i)=>on('l'+i,()=>{seen.add(i);draw(real[i]?'See? It works.':'Oh. I counted that one as done.',real[i]?'ok':'no');api.react(real[i]?'yay':'oops');note(real[i]?'This one is fine.':'“Done” was only a sentence. Send it back with what you saw.');if(seen.size===5&&real.every(Boolean)){win();note('Now it is done, because you looked.')}}));
    on('back',()=>{[...seen].forEach(i=>real[i]=1);round++;seen=new Set;draw();note('It fixed what you showed it. Look again.')});
    on('ok',()=>{const dark=real.filter(v=>!v).length;draw(dark?'':'Told you!',dark?'no':'ok');api.react(dark?'oops':'yay');note(dark?'Tonight '+dark+(dark>1?' people stand':' person stands')+' in the dark.':'This time you were lucky, or you had looked.')});draw();note('Tap a lamp to check it yourself.')
   }
  ];
  S[n]()
 }

 // ------------------------------------------------------- REWARD LEARNING
 function rl(api){
  const {n,stage,bars,button,seg,on,note,win,slider,later,calm}=api;
  let seed=7;const rnd=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const coin='<svg class="mx-coin" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9"/><circle cx="10" cy="10" r="5.5"/></svg>';
  const stone=(x,y,v,o={})=>at(x,y,`<i style="--v:${clamp(v,0,1)}"></i>${o.in||''}`,'mx-stone '+(o.c||''));
  const S=[
   ()=>{ // a biscuit at the right moment
    const A=['sits','jumps','spins'];let w=[1,1,1],a=1,turns=0,given=false;
    const p=i=>w[i]/(w[0]+w[1]+w[2]),pick=()=>{let r=rnd(),i=0;while((r-=p(i))>0&&i<2)i++;return i};
    const draw=()=>{stage(goal('Teach Pip to sit. No words allowed.')+at(50,44,`<span class="mx-pose p${a}" data-t="${turns}">${api.robot()}</span>`,'mx-big')+at(50,57,'Pip '+A[a],'mx-tag big')+at(50,75,A.map((t,i)=>meter('Pip '+t,p(i),1,Math.round(p(i)*100)+'%',i?'':'lit')).join(''),'mx-wide'));bars(button('bis',coin+'Biscuit!')+button('wait','Wait','soft'))};
    const next=()=>{turns++;a=pick();draw()};
    on('bis',()=>{w[a]*=2.200;const was=a,sit=p(0)>.7;draw();api.react('yay');note(was?'You paid for “'+A[was]+'”, so you will see more of that.':sit?'Pip sits most of the time now. You never told it what you wanted.':'Good timing. Pip will do that more often.');if(sit)win();later(calm()?0:650,next)});
    on('wait',()=>{next();note('No biscuit, nothing learned.')});draw();note('Give a biscuit right after the thing you like.')
   },
   ()=>{ // real Q-learning on 5 x 4 stones
    const W=5,H=4,hole=[7,11,13],end=4,from=15;let Q,tries,pos,trail=[],busy=false,best;
    const reset=()=>{Q=Array.from({length:W*H},()=>[0,0,0,0]);tries=0;pos=from;trail=[];best=0};reset();
    const mv=(s,a)=>{const x=s%W,y=Math.floor(s/W),X=x+[0,1,0,-1][a],Y=y+[-1,0,1,0][a];return X<0||Y<0||X>=W||Y>=H?s:Y*W+X},arg=s=>{const m=Math.max(...Q[s]),b=[0,1,2,3].filter(a=>Q[s][a]===m);return b[Math.floor(rnd()*b.length)]};
    const go=eps=>{let s=from,t=[s];for(let k=0;k<40;k++){const a=rnd()<eps?Math.floor(rnd()*4):arg(s),u=mv(s,a),r=u===end?1:hole.includes(u)?-1:0,stop=r!==0;Q[s][a]+=.5*(r+(stop?0:.9*Math.max(...Q[u]))-Q[s][a]);s=u;t.push(s);if(stop)break}return t};
    const xy=s=>[14+(s%W)*18,25+Math.floor(s/W)*13.500];
    const draw=(t,m)=>{stage(goal('Pip only knows: home is good, water is bad.')+Array.from({length:W*H},(_,s)=>{const [x,y]=xy(s),v=Math.max(...Q[s]);return hole.includes(s)?at(x,y,'','mx-hole'):stone(x,y,v,{c:s===end?'home':'',in:s===end?IC('house'):v>.02?`<u style="rotate:${[0,90,180,270][Q[s].indexOf(v)]}deg">${IC('arrow-up')}</u>`:''})}).join('')+at(xy(pos)[0],xy(pos)[1]-5,api.robot(),'mx-pip small')+says(api,t||(tries?'I tried '+tries+' times.':'Where am I?'),m));bars(button('one','One try')+button('many','50 tries')+button('zero','Forget all','soft'))};
    const show=t=>{busy=true;let i=0;const step=()=>{pos=t[i];const e=i===t.length-1;if(e){busy=false;const home=pos===end;draw(home?'Home! In '+(t.length-1)+' hops.':hole.includes(pos)?'Splash!':'I’m lost.',home?'ok':'no');api.react(home?'yay':'oops');note(home?t.length-1<=8?'Shortest way. The arrows grew from the house back to the start.':'It got there. More tries will make it shorter.':'That hurt. The stone before the water is now a bad idea.');if(home&&t.length-1<=8&&tries>5)win()}else{draw();i++;later(calm()?0:t.length>14?90:210,step)}};step()};
    on('one',()=>{if(busy)return;tries++;show(go(tries>20?0:.3))});on('many',()=>{if(busy)return;for(let i=0;i<50;i++)go(.25);tries+=50;show(go(0))});on('zero',()=>{if(busy)return;reset();draw();note('Everything forgotten.')});
    draw();note('Give it one try. Then give it fifty.')
   },
   ()=>{ // hope moves backwards
    const N1=7;let V=Array(N1).fill(0),walks=0,pos=0,busy=false;
    const xy=i=>[10+i*13.300,46+(i%2?-5:5)];
    const draw=(t,m)=>{stage(goal('Only the last stone has a prize.')+Array.from({length:N1},(_,i)=>stone(...xy(i),i===N1-1?1:V[i],{c:i===N1-1?'home':'',in:i===N1-1?coin:''})).join('')+at(xy(pos)[0],xy(pos)[1]-7,api.robot(),'mx-pip small')+at(50,68,meter('Hope on the first stone',V[0],1,Math.round(V[0]*100)+'%'),'mx-wide')+says(api,t||(walks?'I walked it '+walks+(walks>1?' times.':' time.'):'Is this going anywhere?'),m));bars(button('go','Walk once')+button('ten','Walk ten times','soft'))};
    const learn=()=>{for(let i=0;i<N1-1;i++)V[i]+=.6*((i===N1-2?1:V[i+1])-V[i]);walks++};
    const lit=()=>V.slice(0,N1-1).findIndex(v=>v>.1);
    const tell=()=>{const l=lit();note(l===0?'The hope has reached the start. Now even the first step feels right.':'The glow moved back to stone '+(l+1)+'. From there it is '+(N1-1-l)+(N1-1-l>1?' steps':' step')+' to the prize.');if(l===0){win();api.react('yay')}};
    on('go',()=>{if(busy)return;busy=true;pos=0;const step=()=>{draw();if(pos===N1-1){busy=false;learn();draw('A prize!','ok');tell();return}pos++;later(calm()?0:190,step)};step()});on('ten',()=>{if(busy)return;for(let i=0;i<10;i++)learn();pos=0;draw();tell()});
    draw();note('Walk a few times, and watch where the glow goes.')
   },
   ()=>{ // curiosity
    let eps=0,res=null,best=0;
    const run=e=>{seed=2399;const pay=[2,5,1],est=[2,0,0],cnt=[1,0,0];let sum=0;const log=[];for(let i=0;i<30;i++){const a=rnd()<e?Math.floor(rnd()*3):est.indexOf(Math.max(...est)),r=Math.max(0,Math.round(pay[a]+rnd()*2-1));cnt[a]++;est[a]+=(r-est[a])/cnt[a];sum+=r;log.push(a)}return {sum,cnt,est}};
    const T=[['Left trail','#2f8f86'],['Middle trail','#c98f2a'],['Right trail','#6d58b8']];
    const draw=()=>{stage(goal('Thirty walks. Collect coins.')+T.map((t,i)=>at(20+i*30,40,`<span class="mx-trail" style="--c:${t[1]}"><i style="height:${res?res.cnt[i]/31*100:i?0:4}%"></i></span><b>${res?res.cnt[i]-(i?0:1)+' ×':'?'}</b><small>${t[0]}</small>`,'mx-trailbox')).join('')+at(50,68,meter('Coins',res?.sum||0,150,(res?.sum||0)+''),'mx-wide')+says(api,!res?'I know the left trail. It pays two coins.':res.cnt[1]<2?'Always left. It’s fine, I guess.':res.sum>104?'The middle trail pays five! Good that I looked.':'I keep wandering around…',res?res.sum>104?'ok':'no':''));bars(slider('e','Curiosity',0,100,10,Math.round(eps*100),'%')+button('go','Walk 30 times'))};
    on('e',v=>{eps=v/100;res=null;draw();note(v?'It tries something new '+v+' times out of 100.':'It never tries anything new.')});on('go',()=>{res=run(eps);best=Math.max(best,res.sum);draw();api.react(res.sum>104?'yay':'oops');if(res.sum>104)win();note(res.cnt[1]<2?'The first trail that worked, forever. It will never know what it missed.':res.sum>104?'Curious enough to find it, calm enough to use it.':'It found the good trail, but it doesn’t stay there.')});draw();note('Walk with no curiosity first. Then turn it up.')
   },
   ()=>{ // the simulator
    let real=1,t=0;const ok=k=>1-Math.exp(-k/120),falls=k=>Math.round(120*(1-Math.exp(-k/120)));
    const draw=()=>{const s=ok(t),f=falls(t),broke=real&&f>=10;stage(goal(real?'Learning to walk on real stones.':'Learning to walk in a simulator.')+at(50,41,`<span class="mx-pose ${broke||s<.4&&t?'p3':'p0'}" data-t="${t}">${api.robot()}</span>`,'mx-big '+(real?'':'sim'))+at(50,65,meter('Walks without falling',s,1,Math.round(s*100)+'%')+meter('Broken robots',real?f:0,100,(real?f:0)+'',real&&f?'low':''),'mx-wide')+says(api,!t?'One foot, then… the other?':broke&&s<.9?'Ouch. That was robot number '+f+'.':s>.9?real?'I can walk! We are out of robots.':'I can walk! And nobody got hurt.':'Getting there.',real&&f?'no':s>.9?'ok':''));bars(seg('r',['Simulator','Real robot'],real)+button('t','100 tries')+button('z','From zero','soft'));return s};
    on('r',v=>{real=v;t=0;draw();note(real?'Every fall costs a real robot.':'A fall costs nothing here. Press restart, go on.')});on('t',()=>{t+=100;const s=draw();api.react(s>.9?'yay':'think');if(s>.9&&!real)win();note(s>.9?real?'It works, but look at the pile of broken robots.':'Hundreds of falls, no damage. That’s why robots practise in a simulator first.':'Learning by trying needs a lot of tries.')});on('z',()=>{t=0;draw()});draw();note('Give the real robot 100 tries. Then use the simulator.')
   },
   ()=>{ // you get what you pay for
    let c=2,g=5,busy=false,pos=0,run=0;const loop=[[30,34],[48,28],[54,42],[36,48]],road=[[30,34],[48,28],[64,34],[78,46],[88,58]];
    const draw=(p,t,m,coins=0)=>{stage(goal('You want Pip to sail home.')+ink(loop.map((q,i)=>beam(q,loop[(i+1)%4],'rail')).join('')+road.slice(1).map((q,i)=>beam(road[i],q,'rail')).join(''))+at(54,42,coin,'mx-prize')+at(36,48,coin,'mx-prize')+at(88,58,IC('flag'),'mx-stop end')+at(p[0],p[1]-5,api.robot(),'mx-pip small')+at(38,69,meter('Coins earned',coins,24,''+coins),'mx-wide half')+says(api,t||'Tell me what counts, and I’ll do it.',m));bars(slider('c','A coin on the way',0,4,1,c)+slider('g','Reaching home',0,30,5,g)+button('go','Sail'))};
    on('c',v=>{if(busy)return;c=v;draw(loop[0]);note('Pip adds up what it can earn in twelve steps.')});on('g',v=>{if(busy)return;g=v;draw(loop[0]);note('Pip adds up what it can earn in twelve steps.')});
    on('go',()=>{if(busy)return;busy=true;const circle=6*c,home=g,goes=home>circle;const path=goes?road:Array.from({length:13},(_,i)=>loop[i%4]);let i=0,sum=0;const step=()=>{if(!goes&&(i%4===2||i%4===3))sum+=c;if(goes&&i===road.length-1)sum+=g;const e=i===path.length-1;draw(path[i],e?goes?'Home!':c?'So many coins! Home? What home?':'Nothing here is worth a trip.':'',e?goes?'ok':'no':'',sum);if(e){busy=false;api.react(goes?'yay':'oops');note(goes?'Home is worth more than going in circles ('+home+' against '+circle+'). Now it does what you meant.':'Circles pay '+circle+', home pays '+home+'. It did exactly what you paid for.');if(goes)win();return}i++;later(calm()?0:210,step)};step()});draw(loop[0]);note('Press Sail. Then change what you pay for.')
   }
  ];
  S[n]()
 }
 return {rag,context,agents,rl}
})();
