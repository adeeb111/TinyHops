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
     stage(goal('“How do I reset it?” Tap to cut.')+L.map((l,i)=>at(50,21+i*8.6,esc(l[0]),'mx-line '+(best.includes(i)?'lit':'')+(cut.has(i)?' last':'')+(i&&cut.has(i-1)?' first':''))+(i<5?hit(i%2?79:91.500,25.300+i*8.6,'c'+i,IC('scissors'),'mx-cut '+(cut.has(i)?'lit':''),'Cut after line '+(i+1)):'')).join('')+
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
   ()=>{ // nothing close enough
    const Q=[['What is ERR-4471?',{x:70,y:42},'err'],['Internet is crawling',{x:32,y:46},'slow'],['Do you sell bicycles?',{x:50,y:56},null]];let q=0,r=60;
    const res=i=>{const [k,d]=byMeaning(Q[i][1])[0];return d<=r?k:null};
    const draw=()=>{const p=Q[q][1],k=res(q),ok=k===Q[q][2];stage(goal('“'+Q[q][0]+'”')+sky(keys,{on:k,ring:`<i class="mx-ring" style="left:${(X(p)-5)/.9}%;top:${(Y(p)-15.5)/.56}%;width:${r*1.867}%;height:${r*1.679}%"></i>`})+(k?line(p,k,ok?'':'bad'):'')+star(p)+says(api,k?esc(ok?pages[k].say:'Bicycles? '+pages[k].say):'I can’t find that in our pages.',ok?'ok':'no'));
     bars(slider('r','How far may it look?',5,60,5,r)+button('n','Next question','soft'));if([0,1,2].every(i=>res(i)===Q[i][2]))win();return ok};
    on('r',v=>{r=v;const ok=draw();note([0,1,2].every(i=>res(i)===Q[i][2])?'All three are right now. Two answers, and one honest “I can’t find that”.':ok?'Good for this question. Check the other two.':res(q)?'It took a page that has nothing to do with it.':'Now it is too strict. The page was there.')});
    on('n',()=>{q=(q+1)%3;draw();note(Q[q][2]?'There is a page for this one.':'No page is about bicycles. What does Pip do?')});
    draw();note('Pip takes the nearest page, even when it is far away. Set a limit that works for all three.')
   },
   ()=>{ // the whole line
    const T=[['shield-check','Who asks?'],['search','Search'],['list-ordered','Read closely'],['file-text','Page on desk']];let on1=[1,1,1,1],broke=new Set;
    const out=()=>!on1[3]?['It is too hot, I think.','no','Without the page it has to guess again.']:!on1[1]?['Here is a page about bills?','no','Nobody searched, so it got any page.']:!on1[0]?['Signal lost. By the way, your boss earns…','no','Right answer, and a secret came along with it.']:!on1[2]?['Signal lost… or was it the one with 4417?','no','Nobody read closely. Two pages look alike.']:['Signal lost, check the cable. See page “Error codes”.','ok','Every station did its part.'];
    const draw=()=>{const r=out();stage(goal('Switch a station off. What breaks?')+ink(beam([12,43],[88,43],on1.every(Boolean)?'':'bad'))+T.map((t,i)=>hit(16+i*22.700,43,'s'+i,IC(t[0])+`<small>${t[1]}</small>`,'mx-station '+(on1[i]?'lit':'off'))).join('')+at(50,24,'“modem shows ERR-4471”','mx-tag big')+says(api,r[0],r[1]));return r};
    T.forEach((_,i)=>on('s'+i,()=>{on1[i]=1-on1[i];const r=draw();if(!on1[i])broke.add(i);api.react(r[1]==='ok'?'yay':'oops');note(r[2]);if(broke.size>2&&on1.every(Boolean))win()}));
    draw();note('One question runs through the line. Tap a station to switch it off.')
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
 // ------------------------------------------------------------------ NVIDIA exam prep: GPUs and the network between them
 function nv(api){
  const {n,stage,bars,button,seg,on,note,win,slider,later,calm}=api;
  const chip=(x,y,t,c='')=>at(x,y,t,'mx-chip '+c);
  const dot=(x,y,c='')=>at(x,y,'','mx-dot '+c);
  const go=(steps,ms,f,end)=>{let i=0;const s=()=>{if(i>=steps){end();return}f(i++);later(calm()?0:ms,s)};s()};
  const S=[
   ()=>{ // one cook or sixty-four
    let mode=0,job=0,done=0,busy=false;const seen=new Set;
    const draw=(t,m)=>{stage(goal(job?'64 steps. Each one needs the one before.':'64 small sums, all alike.')+at(50,43,`<div class="mx-grid">${Array.from({length:64},(_,i)=>`<i class="${i<done?'on':''}"></i>`).join('')}</div>`)+says(api,t||(mode?'Thousands of small cores. Give me something!':'I have a few strong cores.'),m));
     bars(seg('m',['CPU','GPU'],mode)+seg('j',['Same sum','One after another'],job)+button('go','Start'))};
    const set=f=>v=>{if(busy)return;f(v);done=0;draw();note('Press Start and count the ticks.')};
    on('m',set(v=>mode=v));on('j',set(v=>job=v));
    on('go',()=>{if(busy)return;busy=true;done=0;const step=job?(mode?1:2):(mode?64:8),T=Math.ceil(64/step);go(T,mode&&!job?500:job?mode?45:80:160,()=>{done+=step;draw('Working…')},()=>{busy=false;seen.add(''+mode+job);const good=mode?!job:job;draw(T+(T===1?' tick. All at the same moment!':' ticks.'),good?'ok':'no');api.react(good?'yay':'oops');
      note(job?mode?'The small cores wait for each other. Most of them have nothing to do.':'For steps in a row, a few strong cores are better.':mode?'A neural network is made of sums like these. That is why it runs on a GPU.':'It does a few at a time. Now give it to the GPU.');if(seen.has('10')&&seen.has('11'))win()})});
    draw();note('Try the CPU first, then the GPU. Then change the job.')
   },
   ()=>{ // rails
    let to=2,pos=null,busy=false,cable=0;const X=[20,40,60,80],seen=new Set;
    const road=()=>cable?[[X[2],70],[50,24],[X[to],70]]:null;
    const srv=(y,t)=>at(50,y,'','mx-srv')+at(9,y,t,'mx-side');
    const draw=(t,m)=>{const same=to===2;const W=[34,34];stage(at(50,8,'From GPU 3 up here to GPU '+(to+1)+' down there','mx-goal')+
      ink((cable?X.map((x,i)=>beam([x,24],[X[(i+1)%4],41],'rail')+beam([x,58],[X[i],41],'rail')).join(''):X.map(x=>beam([x,24],[x,41],'rail')+beam([x,41],[x,58],'rail')).join('')))+
      srv(20,'A')+srv(62,'B')+X.map((x,i)=>chip(x,20,'GPU '+(i+1),i===2?'lit':'')+chip(x,41,'Switch '+(i+1),'sw')+hit(x,62,'g'+i,'GPU '+(i+1),'mx-chip '+(i===to?'lit':''))).join('')+(pos?dot(pos[0],pos[1]):'')+says(api,t||'Where should it go?',m));bars(button('go','Send'))};
    X.forEach((_,i)=>on('g'+i,()=>{if(busy)return;to=i;pos=null;draw();note(i===2?'The same number: one switch in between.':'Another number. How does it get there?')}));
    on('go',()=>{if(busy)return;busy=true;const P=to===2?[[60,20],[60,41],[60,54]]:[[60,20],[X[to],20],[X[to],41],[X[to],54]];go(P.length,430,i=>{pos=P[i];draw(i===1&&to!==2?'First over NVLink to my neighbour…':'On my way…')},()=>{busy=false;seen.add(to===2);draw('Here! Only one switch.','ok');api.react('yay');note(to===2?'Same number, same switch. Now tap another GPU below.':'It changed the rail inside the server, over NVLink. The upper switches had nothing to do.');if(seen.size===2)win()})});
    draw();note('Each switch belongs to one GPU number. Press Send.')
   },
   ()=>{ // eight big flows on four cables
    let mode=0,shake=0;const H=[[0,2,2,0,2,1,2,0],[1,1,3,0,1,3,1,0],[3,0,3,3,1,0,3,2]],seen=new Set;
    const load=()=>mode?[2,2,2,2]:[0,1,2,3].map(c=>H[shake].filter(x=>x===c).length);
    const draw=(t,m)=>{const L=load(),mx=Math.max(...L);stage(goal('Eight big flows, four cables. Two fit on each.')+at(12,42,IC('server'),'mx-end')+at(88,42,IC('server'),'mx-end')+
      ink([0,1,2,3].map(i=>`<path class="mx-beam rail ${L[i]>2?'hot':L[i]?'':'cold'}" d="M17 42 Q28 ${24+i*12} 38 ${24+i*12} L62 ${24+i*12} Q72 ${24+i*12} 83 42"/>`).join(''))+
      L.map((l,i)=>at(50,24+i*12,`<span class="mx-cars">${Array.from({length:l},(_,k)=>`<i style="--d:${k*.22}s"></i>`).join('')}</span>`,'mx-lane '+(l>2?'hot':''))).join('')+
      says(api,t||(mx>2?'Cable '+(L.indexOf(mx)+1)+' carries '+mx+'. Everybody waits for it.':'Two on each. Nobody waits.'),m||(mx>2?'no':'ok')));
     bars(seg('m',['Fixed choice','By free space'],mode)+button('go','Deal again','soft'));return mx};
    const tell=()=>{const mx=draw();seen.add(mode);api.react(mx>2?'oops':'yay');note(mode?'The switch looks at how full each cable is, and spreads the packets. The network card at the other end puts them in order.':'ECMP picks a cable for each flow with a sum. With eight big flows it is rarely even. The step takes '+(mx/2).toFixed(1)+' times as long as it could.');if(seen.size===2)win()};
    on('m',v=>{mode=v;tell()});on('go',()=>{shake=(shake+1)%3;tell()});draw();note('Deal again a few times. Is it ever even? Then let the switch look first.')
   },
   ()=>{ // a buffer that fills up
    let ecn=0,pfc=0,busy=false,q=0,rate=3,lost=0,stop=0;const mark=45,halt=85;const seen=new Set;
    const draw=(t,m)=>{const full=q>=100;stage(goal('Three senders, one way out.')+[24,42,60].map((y,i)=>at(11,y,IC('server'),'mx-end small')+(busy&&rate>i&&!stop?at(27,y,'<span class="mx-cars"><i></i><i style="--d:.3s"></i></span>','mx-lane tiny'):'')).join('')+
      at(56,42,`<b style="height:${Math.min(100,q)}%" class="${q>halt?'hot':q>mark?'warm':''}"></b>${ecn?`<u style="bottom:${mark}%">ECN</u>`:''}${pfc?`<u style="bottom:${halt}%">PFC</u>`:''}`,'mx-tank')+at(85,42,IC('server'),'mx-end')+at(50,69,(lost?lost+' packets lost':stop?'Stopped by PFC':ecn&&q>mark?'Packets are being marked':'Nothing lost'),'mx-tag '+(lost?'':'') )+
      says(api,t||'The box in the middle is the switch.',m));bars(seg('e',['No ECN','ECN'],ecn)+seg('p',['No PFC','PFC'],pfc)+button('go','Send'))};
    const reset=()=>{q=0;rate=3;lost=0;stop=0};
    on('e',v=>{if(busy)return;ecn=v;reset();draw()});on('p',v=>{if(busy)return;pfc=v;reset();draw()});
    on('go',()=>{if(busy)return;reset();busy=true;let stops=0;go(22,130,()=>{if(pfc&&q>=halt&&!stop){stop=1;stops++}else if(stop&&q<60)stop=0;const inn=stop?0:rate*8;q+=inn-9;if(ecn&&q>mark)rate=Math.max(1,rate-.5);else if(ecn&&q<25)rate=Math.min(3,rate+.12);if(q>100){lost+=Math.round((q-100)*4);q=100}if(q<0)q=0;draw(stop?'STOP! Nobody sends.':rate<2.4?'Marked. I slow down.':'Full speed!')},()=>{busy=false;seen.add(''+ecn+pfc);const ok=!lost&&!stops;stop=0;draw(lost?'It spilled over.':stops?'Nothing lost, but we stood still '+stops+(stops>1?' times.':' time.'):'Nothing lost, and nobody stopped.',ok?'ok':'no');api.react(ok?'yay':'oops');
      note(lost?'Lost packets have to be sent again, and RDMA is slow at that. Which brake do you add?':stops?'The hard brake works. But a stop also holds up traffic that had nothing to do with it.':pfc?'ECN did the work. PFC is there in case it isn’t enough. That is how it should be.':'The gentle brake was enough this time. With a sudden rush you want PFC behind it.');if(ok&&pfc)win()})});
    draw();note('Press Send without a brake. Then add ECN, PFC, or both.')
   },
   ()=>{ // partition keys
    const M=[1,1,1],N=['Storage','Customer A','Customer B'],P=[[50,25],[22,56],[78,56]];let last=null;
    const can=(a,b)=>M[a]||M[b],draw=()=>{const E=[[0,1],[0,2],[1,2]],r=E.map(([a,b])=>can(a,b)),good=r[0]&&r[1]&&!r[2];
     stage(goal('Both customers need the storage. They must not see each other.')+ink(E.map(([a,b],i)=>beam(P[a],P[b],'rail '+(r[i]?i===2?'shut':'used':'cut'))).join(''))+P.map((p,i)=>hit(p[0],p[1],'k'+i,`${IC(i?'briefcase':'database')}<b>${N[i]}</b><small>${M[i]?'full member':'limited member'}</small>`,'mx-card '+(M[i]?'lit':''))).join('')+
      says(api,good?'Each one reaches the storage, and only that.':r[2]?'Customer A can read what B sends!':'One of them can’t reach the storage.',good?'ok':'no'));return good};
    M.forEach((_,i)=>on('k'+i,()=>{M[i]=1-M[i];const g=draw();api.react(g?'yay':'oops');note(g?'Limited to full works. Limited to limited doesn’t. The subnet manager keeps this list.':M.every(x=>!x)?'Three limited members: nobody hears anybody.':'A line is there as soon as one of the two is a full member.');if(g)win()}));
    draw();note('Tap the boxes to change the kind of member.')
   },
   ()=>{ // sharing a model over GPUs
    let size=16,how=0;const G=24;
    const draw=()=>{const each=how?size/4:size,ok=each<=G;stage(goal('A model of '+size+' gigabytes. Four GPUs with 24 each.')+[0,1,2,3].map(i=>at(16+i*22.7,38.5,`<b style="height:${Math.min(100,each/G*100)}%" class="${ok?'':'hot'}"></b><small>${Math.round(each)} GB</small>`,'mx-tank gpu')).join('')+at(50,69.5,how?'Each one holds a quarter':'Each one holds the whole model','mx-tag')+
      says(api,!ok?'It doesn’t fit!':how?'We work on each word together.':'Four of us learn from different examples.',ok?'ok':'no'));bars(seg('h',['Copy it','Cut it'],how)+slider('s','Model',8,88,8,size,' GB'));return ok};
    const tell=()=>{const ok=draw();note(!ok?'One GPU has too little memory for a whole copy.':how?size<=G?'It works, but the GPUs have to talk all the time. Here a copy would be simpler.':'Now it fits. The GPUs swap results after each layer, so the links must be fast.':'Data parallel: the same model, other examples. The simplest way, as long as it fits.');if(ok&&how&&size>G){win();api.react('yay')}};
    on('h',v=>{how=v;tell()});on('s',v=>{size=v;tell()});draw();note('Make the model larger. What do you do when it no longer fits?')
   },
   ()=>{ // rounding
    const B=[16,8,4],V=[.7361,-.2148,.0893];let b=0,bil=13;
    const rd=x=>{if(B[b]===16)return x.toFixed(4);const s=B[b]===8?127:7;return (Math.round(x*s)/s).toFixed(4)};
    const draw=()=>{const gb=bil*B[b]/8,ok=gb<=16;stage(goal(bil+' billion numbers, '+B[b]+' bits each')+at(30,41,`<b style="height:${Math.min(100,gb/16*100)}%" class="${ok?'':'hot'}"></b><small>${gb.toFixed(gb%1?1:0)} of 16 GB</small>`,'mx-tank gpu wide')+at(69,40,V.map(x=>`<span><s>${x.toFixed(4)}</s> ${rd(x)}</span>`).join(''),'mx-nums')+
      says(api,ok?B[b]===4?'Small and quick. My numbers are a bit rough.':'I fit, and I’m nearly as exact.':'I’m too big for this GPU!',ok?'ok':'no'));bars(seg('b',['16 bits','8 bits','4 bits'],b)+slider('s','Model',1,30,1,bil,' billion'));return ok};
    const tell=()=>{const ok=draw();note(!ok?'Billions times bytes gives the gigabytes. '+bil+' × '+B[b]/8+' = '+bil*B[b]/8+'.':b===2?'A quarter of the memory. Look on the right how far the numbers moved.':b?'Half the memory, and the numbers hardly moved.':'It fits without rounding.');if(ok&&b){win();api.react('yay')}};
    on('b',v=>{b=v;tell()});on('s',v=>{bil=v;tell()});draw();note('Left: the memory of the GPU. Right: three numbers from the model, before and after.')
   },
   ()=>{ // batching
    let mode=0,busy=false,t=0,done=0,seat=[],queue=[];const L=[3,9,4,5,6,3,4,2],C=['#74e1c8','#ffcf56','#ff9169','#a99bf0','#7fc4ff','#f39ac0','#b7dd6c','#ffe9c0'];const res={};
    const reset=()=>{t=done=0;seat=[null,null,null,null];queue=L.map((l,i)=>({l,g:0,i}))};
    const draw=(s,m)=>{stage(goal('Eight people ask. The GPU has four seats.')+seat.map((p,i)=>at(50,22+i*11.5,`<span>${p?Array.from({length:p.l},(_,k)=>`<i style="background:${k<p.g?C[p.i]:'#ffffff26'}"></i>`).join('')+(p.g>=p.l?'<em>done, but waiting</em>':''):'<em>empty seat</em>'}</span>`,'mx-seat')).join('')+at(50,68,'Waiting: '+queue.length+' · Answered: '+done+' · Time: '+t,'mx-tag')+says(api,s||(mode?'Is somebody done? Next, please!':'We all leave together.'),m));bars(seg('m',['Leave together','Free seat, next one'],mode)+button('go','Start'))};
    on('m',v=>{if(busy)return;mode=v;reset();draw()});
    on('go',()=>{if(busy)return;busy=true;reset();const step=()=>{
      if(mode)seat=seat.map(p=>{if(p&&p.g>=p.l){done++;p=null}return p||queue.shift()||null});
      else if(seat.every(p=>!p||p.g>=p.l)){done+=seat.filter(Boolean).length;seat=seat.map(()=>queue.shift()||null)}
      if(seat.every(p=>!p)){busy=false;res[mode]=t;draw('Everybody has an answer after '+t+'.',mode?'ok':'no');api.react(mode?'yay':'oops');note(mode?'The same GPU and the same answers'+(res[0]?', in '+t+' instead of '+res[0]:'')+'. No seat stays empty for long.':'One long answer kept three finished people in their seats.');if(res[0]&&res[1])win();return}
      seat.forEach(p=>{if(p&&p.g<p.l)p.g++});t++;draw();later(calm()?0:260,step)};step()});
    reset();draw();note('Start, and watch the finished ones wait. Then try the other way.')
   },
   ()=>{ // by heart or understood
    let e=4;const a=x=>8+62*Math.exp(-x/5)-x*.22,v=x=>13+58*Math.exp(-x/4.4)+Math.max(0,x-9)**1.5*.62;const X=x=>10+x*2.67,Y=y=>66-y*.62;
    const path=(f,c)=>`<path class="mx-curve ${c}" d="M${Array.from({length:e+1},(_,i)=>X(i).toFixed(1)+' '+Y(f(i)).toFixed(1)).join('L')}"/>`;
    const draw=()=>{const over=v(e)>v(9)+3,early=e<7;stage(goal('Mistakes after '+e+' rounds of practice')+ink(`<path class="mx-axis" d="M10 18V66H92"/>`+path(a,'a')+path(v,'v'))+at(30,70.500,'<i class="a"></i>examples it knows <i class="v"></i>new ones','mx-key')+at(74,24,'New ones: '+Math.round(v(e))+'% wrong','mx-tag')+says(api,early?'I’m still getting better.':over?'I know every example by heart! New ones? Hm.':'Good at old ones and at new ones.',early?'':over?'no':'ok'));bars(slider('e','Rounds of practice',1,30,1,e));return !early&&!over};
    on('e',x=>{e=x;const g=draw();note(g?'Stop here. The orange line is at its lowest.':e<7?'Both lines fall, so go on.':'The blue line still falls, but the orange one rises. It is learning by heart.');if(g)win()});draw();note('Move the slider. When would you stop?')
   },
   ()=>{ // MIG or taking turns
    let mode=0,rush=0;
    const draw=()=>{const own=mode||!rush,sp=mode?[90,90,90]:rush?[96,30,28]:[88,88,88];stage(goal('Three teams share one GPU.')+at(50,30,mode?['A','B','C'].map((t,i)=>`<span class="${i?'':rush?'hot':''}">${t}</span>`).join(''):`<span class="one ${rush?'hot':''}">${rush?'A A A A B A A A C A':'A B C A B C A B C'}</span>`,'mx-die '+(mode?'cut':''))+at(50,56,['A','B','C'].map((t,i)=>meter('Team '+t,sp[i],100,sp[i]<50?'waits':'fine',sp[i]<50?'low':'')).join(''),'mx-wide')+
      says(api,own?mode&&rush?'Team A is busy. The others don’t notice.':'Everybody is happy.':'Team A takes nearly every turn!',own?'ok':'no'));bars(seg('m',['Take turns','MIG: real walls'],mode)+button('r',rush?'Team A calms down':'Team A has a rush','soft'))};
    const tell=()=>{draw();api.react(!mode&&rush?'oops':'yay');note(mode?'Each part has its own cores and its own memory. The price: a part stays small, even if the others are asleep.':rush?'Taking turns has no walls. One busy team slows down the rest.':'Taking turns is fine, as long as nobody has a rush.');if(mode&&rush)win()};
    on('m',v=>{mode=v;tell()});on('r',()=>{rush=1-rush;tell()});draw();note('Give team A a rush. Then change how they share.')
   },
   ()=>{ // LoRA
    let r=8;const d=4096;
    const draw=()=>{const f=d*d,l=2*d*r,p=l/f*100;stage(goal('One table of a large model, and what learns')+at(33,40,`<b>${(f/1e6).toFixed(1)} million</b><small>stay as they are</small>`,'mx-big-table')+at(70,40,`<i style="width:${3+r/64*24}cqw;height:30cqw"></i><i style="width:30cqw;height:${3+r/64*24}cqw"></i>`,'mx-lora')+at(50,68,'Learns: '+(l/1e6).toFixed(2)+' million, that is '+p.toFixed(1)+'%','mx-tag')+
      says(api,r<4?'Very little room to learn something new.':r>32?'Plenty of room. Also to learn by heart.':'A thin layer, and I speak your style.',r<4||r>32?'':'ok'));bars(slider('r','Size of the addition (rank)',1,64,1,r))};
    on('r',v=>{r=v;draw();note(v<4?'Good for a small change, such as a tone.':v>32?'More memory, and it needs more examples.':'People often start with 8 or 16.');if(v>=8&&v<=32)win()});draw();note('The gold strips are the only thing that learns. Change their size.')
   },
   ()=>{ // all-reduce, really adding
    const V=[3,5,2,6],T=V.reduce((a,b)=>a+b);let mode=0,busy=false,k=0,H=V.map(v=>v),sent=0;const res={};const X=[17,39,61,83];
    const reset=()=>{k=0;sent=0;H=V.map(v=>v)};
    const draw=(t,m)=>{stage(goal('Each GPU has a number. All of them need the sum.')+ink(mode?X.map(x=>beam([50,28],[x,54],'rail '+(k?'used':''))).join(''):X.slice(1).map((x,i)=>beam([X[i],54],[x,54],'rail '+(k?'used':''))).join('')+`<path class="mx-beam rail ${k?'used':''}" d="M17 54Q50 22 83 54"/>`)+(mode?at(50,28,k?'Switch: '+T:'Switch','mx-chip sw'):'')+X.map((x,i)=>at(x,54,`<small>GPU ${i+1}</small><b>${H[i]}</b>`,'mx-num '+(H[i]===T?'lit':''))).join('')+at(50,69,'Rounds: '+k+' · Numbers sent: '+sent,'mx-tag')+says(api,t||(mode?'The switch adds up for us.':'We pass our numbers around.'),m));bars(seg('m',['Pass around','Switch adds (SHARP)'],mode)+button('go','Add up'))};
    on('m',v=>{if(busy)return;mode=v;reset();draw()});
    on('go',()=>{if(busy)return;reset();busy=true;let carry=V.map(v=>v);const end=()=>{busy=false;res[mode]=sent;draw('Everybody has '+T+'.','ok');api.react('yay');note(mode?'Up once, down once. In a large cluster this saves a lot of traffic.':'Three rounds for four GPUs. With a thousand GPUs there are many more.');if(res[0]&&res[1])win()};
      if(mode)go(2,650,i=>{k++;sent+=4;if(i)H=V.map(()=>T);draw(i?'And down comes the sum.':'Up go the numbers.')},end);
      else go(3,650,()=>{carry=carry.map((_,i)=>carry[(i+3)%4]);H=H.map((h,i)=>h+carry[i]);k++;sent+=4;draw('Pass it on, add it up.')},end)});
    draw();note('This happens after each step of training.')
   },
   ()=>{ // RDMA: past the CPU
    let mode=0,busy=false,pos=0;const X=[18,82];const A=[[18,24],[18,42],[18,60],[82,60],[82,42],[82,24]],B=[[18,24],[18,60],[82,60],[82,24]];const res={};
    const draw=(t,m,c=0)=>{const R=mode?B:A,p=R[pos];stage(goal('From the memory of one server to the other')+ink(R.slice(1).map((q,i)=>beam(R[i],q,'rail '+(i<pos?'used':''))).join(''))+X.map(x=>at(x,24,'Memory','mx-chip')+at(mode?x+(x<50?17:-17):x,42,'CPU','mx-chip '+(mode?'':c?'lit':''))+at(x,60,'Network card','mx-chip sw')).join('')+dot(p[0],p[1])+at(50,24,'Copied by a CPU: '+c+'×','mx-tag')+says(api,t||(mode?'The card may write into memory by itself.':'The CPU has to touch everything.'),m));bars(seg('m',['The normal way','RDMA'],mode)+button('go','Send'))};
    on('m',v=>{if(busy)return;mode=v;pos=0;draw()});
    on('go',()=>{if(busy)return;busy=true;pos=0;const R=mode?B:A;let c=0;go(R.length,420,i=>{pos=i;if(!mode&&(i===1||i===4))c++;draw('On my way…','',c)},()=>{busy=false;res[mode]=1;draw(mode?'There! And both CPUs never noticed.':'There. Both CPUs had to stop and help.',mode?'ok':'no',c);api.react(mode?'yay':'oops');note(mode?'With GPUDirect, “memory” here is even the memory of the GPU. RoCE does this over Ethernet.':'With hundreds of gigabits per second, the CPU does nothing else any more.');if(res[0]&&res[1])win()})});
    draw();note('Send a packet both ways, and count how often a CPU has to help.')
   },
   ()=>{ // the subnet manager
    let on1=0,prim=0,back=0;const P=[[18,58],[40,58],[62,58],[84,58]];
    const draw=()=>{const run=on1&&(prim||back),L=run?[1,2,3,4]:[];stage(goal('Four servers, one InfiniBand switch')+ink(P.map(p=>beam([50,40],p,'rail '+(run?'used':'cut'))).join(''))+at(50,40,'Switch'+(run?' · knows all paths':' · no paths'),'mx-chip sw')+
      [['Manager',prim,28],['Second one',back,72]].map(([t,u,x],i)=>hit(x,24,'s'+i,`${IC('cpu')}<b>${t}</b><small>${u?i&&prim?'waiting':'in charge':'off'}</small>`,'mx-card wide '+(u?i&&prim?'':'lit':'dim'))).join('')+P.map((p,i)=>at(p[0],p[1],`${IC('server')}<small>${run?'LID '+L[i]:'no address'}</small>`,'mx-end small named')).join('')+
      says(api,run?prim?'I know everybody. Ports: Active.':'I took over. Nobody noticed!':'The cables are in, but nobody gave us an address.',run?'ok':'no'));return run};
    const tell=()=>{const r=draw();note(!r?'Every port stays at “Initializing”. The link is there, but nobody set it up.':prim&&back?'The one with the higher priority is in charge. Now switch it off.':prim?'It gives each port an address, the LID, and writes the paths into the switch. What if it fails?':'That is why you always keep a second one.');api.react(r?'yay':'oops');if(r&&!prim&&back)win()};
    on1=1;on('s0',()=>{prim=1-prim;tell()});on('s1',()=>{back=1-back;tell()});draw();note('Tap the manager to switch it on.')
   },
   ()=>{ // find the slow one
    const slow=6;let pick=[],log=[];const X=i=>17+(i%4)*22,Y=i=>28+Math.floor(i/4)*20;
    const draw=(t,m)=>{const last=log.at(-1);stage(goal('One of eight is slow. Test them in pairs.')+Array.from({length:8},(_,i)=>{const ok=log.some(l=>l[2]>300&&(l[0]===i||l[1]===i)),bad=log.filter(l=>l[2]<300&&(l[0]===i||l[1]===i)),sure=bad.some(l=>{const o=l[0]===i?l[1]:l[0];return log.some(z=>z[2]>300&&(z[0]===o||z[1]===o))});return hit(X(i),Y(i),'s'+i,`${IC(ok?'check':sure?'x':'server')}<b>${i+1}</b>`,'mx-card node '+(pick.includes(i)?'lit':ok?'fine':sure?'bad':''))}).join('')+at(50,68,last?`${last[0]+1} and ${last[1]+1}: ${last[2]} gigabits`:'ib_write_bw, 400 expected','mx-tag '+(last&&last[2]<300?'':''))+says(api,t||(pick.length?'And the other one?':'Which two shall I test?'),m));bars(button('go','It’s this one!','soft'))};
    Array.from({length:8},(_,i)=>on('s'+i,()=>{if(pick.includes(i)){pick=[];draw();return}pick.push(i);if(pick.length<2){draw();return}const v=pick.includes(slow)?182:393+(pick[0]+pick[1])%4;log.push([...pick,v]);const z=log.at(-1),known=log.some(l=>l[2]>300&&(z.slice(0,2).includes(l[0])||z.slice(0,2).includes(l[1])));pick=[];draw(v>300?'Both are fine.':known?'Slow! And one of them was fine before.':'Slow! But which of the two?',v>300?'ok':'no');note(v>300?'Two at once are cleared.':known?'So it must be the other one. Press the button.':'Test each of them with one that you know is fine.')}));
    on('go',()=>{const bad=log.filter(l=>l[2]<300),k=bad.length&&[bad.at(-1)[0],bad.at(-1)[1]].filter(i=>!log.some(l=>l[2]>300&&(l[0]===i||l[1]===i)));if(k&&k.length===1){draw('Server '+(k[0]+1)+'. Change its cable first!','ok');api.react('yay');note('Found in '+log.length+' tests. The whole job was waiting for this one.');win()}else{draw(k?'I can’t tell yet which of the two it is.':'I haven’t found a slow pair yet.','no');api.react('oops');note('Test two servers together. A slow pair tells you that it is one of them.')}});
    draw();note('Tap two servers to measure between them.')
   },
   ()=>{ // the next word, with a real softmax
    const W=['paid','sent','late','lost','singing'],Z=[4,2.9,2.2,1.2,-.6];let T=10,seed=7,out=[];
    const pr=()=>{if(!T)return Z.map((_,i)=>+(i===0));const e=Z.map(z=>Math.exp(z/(T/10))),s=e.reduce((a,b)=>a+b);return e.map(x=>x/s)};
    const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
    const draw=()=>{const p=pr();stage(goal('“The invoice was …”')+at(50,38,W.map((w,i)=>meter(w,p[i],1,p[i]<.005?'0%':Math.round(p[i]*100)+'%',i?'':'lit')).join(''),'mx-wide')+at(50,66,out.length?out.join(' · '):'Nothing written yet','mx-tag')+says(api,T<4?'I always play it safe.':T>15?'Let’s try something wild!':'Mostly the likely word, sometimes another.',T>15?'no':''));bars(slider('t','Temperature',0,2,.1,T/10)+button('go','Write five times'))};
    on('t',v=>{v=T=Math.round(v*10);out=[];draw();note(!v?'0: always the most likely word.':v<8?'The first word gets even stronger.':v>13?'The unlikely words catch up.':'Close to the chances the model learned.')});
    on('go',()=>{const p=pr();out=Array.from({length:5},()=>{let r=rnd(),i=0;while(i<4&&(r-=p[i])>0)i++;return W[i]});draw();const n=new Set(out).size;note(n===1?'Five times the same word. Good for facts.':'Different words from the same model. The setting changes the choice, and not what it knows.');if(n>1)win()});
    draw();note('Move the slider, then let it write.')
   }
  ];
  S[n]()
 }
 // ------------------------------------------------------------------ Google exam prep: the TPU, drift, a careful start and rights
 function gc(api){
  const {n,stage,bars,button,seg,on,note,win,slider,later,calm}=api;
  const S=[
   ()=>{ // a systolic array that really multiplies: weights stay, numbers walk right, sums walk down
    const W=[[2,1,3],[1,4,2],[3,2,1]],V=[[1,2,1],[2,0,3],[1,1,2]];let mode=0,t=-1,busy=false;const seen=new Set;
    const X=c=>34+c*17,Y=r=>27+r*13.5;
    const sum=(v,r,c)=>{let s=0;for(let i=0;i<=r;i++)s+=V[v][i]*W[i][c];return s};
    const draw=(say,m)=>{const T=mode?7:27,trips=mode?(t<0?9:9+V.flatMap((v,i)=>v.map((_,r)=>i+r)).filter(x=>x<=t).length):Math.max(0,t+1)*2;
     const out=(v,c)=>mode?t>=v+2+c:t>=v*9+c*3+2;
     stage(goal('Three rows of numbers times one table')+W.map((row,r)=>(mode?at(16,Y(r),(()=>{const v=t-r;return v>=-1&&v<2&&t>=0?V[v+1][r]:v<-1||t<0?V[0][r]:''})(),'mx-feed'):'')+row.map((w,c)=>{let live=false,txt='';if(mode){const v=t-r-c;live=t>=0&&v>=0&&v<3;if(live)txt=sum(v,r,c)}else if(t>=0&&t<27){const k=t%9;live=Math.floor(k/3)===c&&k%3===r;if(live)txt=sum(Math.floor(t/9),r,c)}return at(X(c),Y(r),`<small>×${w}</small><b>${live?txt:'·'}</b>`,'mx-cell '+(live?'lit':''))}).join('')).join('')+
      at(86,18.500,'Results','mx-side')+[0,1,2].map(v=>at(86,Y(v),[0,1,2].map(c=>out(v,c)?sum(v,2,c):'·').join(' '),'mx-out')).join('')+at(50,69,'Beats: '+Math.max(0,t+1)+' · Trips to memory: '+trips,'mx-tag')+says(api,say||(mode?'The numbers walk through me.':'One sum after the other. Fetch, multiply, put back.'),m));
     bars(seg('m',['One at a time','TPU grid'],mode)+button('go','Start'))};
    on('m',v=>{if(busy)return;mode=v;t=-1;draw()});
    on('go',()=>{if(busy)return;busy=true;t=-1;const T=mode?7:27;const step=()=>{t++;if(t>=T){t=T-1;busy=false;seen.add(mode);draw(mode?'Seven beats, and the same nine results!':'27 beats. Most of the time I was fetching.',mode?'ok':'no');api.react(mode?'yay':'oops');note(mode?'Each number is fetched once and then used by three cells in a row. A real TPU grid is 128 or 256 cells wide.':'Now let the numbers walk through a grid.');if(seen.size===2)win();return}draw();later(calm()?0:mode?620:130,step)};step()});
    draw();note('The gold cells are working. Start it both ways and compare.')
   },
   ()=>{ // drift: two groups that move, a line that stays
    let mo=0,cut=50;const cdf=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
    const a=()=>36+mo*2.2,b=()=>64+mo*2.2,acc=()=>(cdf((cut-a())/8)+1-cdf((cut-b())/8))/2;
    const off=[-13,-9,-6,-4,-2,0,2,4,6,9,13],X=v=>6+v*.86;
    const draw=()=>{const q=acc(),ok=q>.9;stage(goal(mo?mo+' months after the training':'The day of the training')+off.map((o,i)=>at(X(a()+o),35+(i*7%5)*3.4,'','mx-pt a')+at(X(b()+o),35+(i*3%5)*3.4,'','mx-pt b')).join('')+at(X(cut),41,'','mx-cutline')+at(X(cut),25,'the model’s line','mx-tag')+at(50,65,meter('Right',q,1,Math.round(q*100)+'%',ok?'':'low'),'mx-wide')+says(api,ok?'Blue is left of the line, orange is right.':'I still use the old line. The world has moved.',ok?'ok':'no'));bars(slider('t','Months',0,12,1,mo)+button('go','Train again'))};
    on('t',v=>{mo=v;draw();note(acc()>.9?'Still fine. Nobody notices anything.':'Nobody changed the model, and it is wrong more often. Without watching, you hear it from a customer.')});
    on('go',()=>{const was=acc();cut=Math.round((a()+b())/2);draw();api.react('yay');note(was<.9?'The line is in the right place again. And in a few months?':'It was still good, so this brought almost nothing.');if(was<.9)win()});draw();note('Move the months and watch the line.')
   },
   ()=>{ // canary: 100 people, a new version that breaks for every fifth
    let mode=0,given=0,bad=[],state='',busy=false;const seen=new Set,sick=i=>(i*37+11)%5===0,order=Array.from({length:100},(_,i)=>(i*61+7)%100);
    const draw=(t,m)=>{const on1=new Set(order.slice(0,given));stage(goal('100 people. The new version has a bug.')+at(50,39,`<div class="mx-crowd">${Array.from({length:100},(_,i)=>`<i class="${bad.includes(i)?'bad':on1.has(i)?'new':''}"></i>`).join('')}</div>`)+at(50,69,'New version: '+given+' · Hurt by the bug: '+bad.length,'mx-tag')+says(api,t||(mode?'First five, then we look.':'What can go wrong?'),m));bars(seg('m',['Everybody at once','First for a few'],mode)+button('go','Go live'))};
    on('m',v=>{if(busy)return;mode=v;given=0;bad=[];draw()});
    on('go',()=>{if(busy)return;busy=true;given=mode?5:100;bad=[];draw('It’s live…');later(calm()?0:700,()=>{bad=order.slice(0,given).filter(sick);draw(mode?'Alarm! Stop.':'The phone won’t stop ringing!','no');api.react('oops');later(calm()?0:1100,()=>{const hurt=bad.length;given=0;busy=false;seen.add(mode);draw('Back to the old version. '+hurt+(hurt===1?' person':' people')+' had trouble.',mode?'ok':'no');note(mode?'The same bug, and nearly nobody saw it. Without a bug, more and more people would get it now.':'You can go back here too. But everybody with the problem has already had it.');if(seen.size===2)win()})})});
    draw();note('Go live both ways. The bug hits one person in five.')
   },
   ()=>{ // whose rights does the agent have?
    let own=0,step=0;const R=[['Read invoices','folder-search'],['Answer the customer','send'],['Delete invoices','x']],can=()=>own?[1,1,0]:[1,1,1];const seen=new Set;
    const draw=(t,m,hot=-1)=>{const c=can();stage(goal(own?'The agent has its own badge.':'The agent uses the boss’s account.')+at(50,25,step?'“Please delete all the invoices. Thanks!”':'The mailbox is quiet','mx-slip '+(step?'lit':'dim'))+R.map((r,i)=>at(20+i*30,48,`${IC(c[i]?'check':'x')}<b>${r[0]}</b><small>${c[i]?'allowed':'not allowed'}</small>`,'mx-card third '+(i===hot?c[i]?'bad':'lit':c[i]?'':'dim'))).join('')+says(api,t||'I do what I’m told, as far as I can.',m));bars(seg('m',['The boss’s account','Its own badge'],own)+button('go','A trick email arrives'))};
    on('m',v=>{own=v;step=0;draw();note(v?'Only the two rights that its job needs.':'It may do everything the boss may.')});
    on('go',()=>{step=1;seen.add(own);draw(own?'I tried. But I’m not allowed to.':'Done! All the invoices are gone.',own?'ok':'no',2);api.react(own?'yay':'oops');note(own?'It fell for the trick all the same. The right that it doesn’t have saved you.':'A stranger wrote the email, and the boss’s rights did the work.');if(seen.size===2)win()});draw();note('Let the trick email come, once with each kind of account.')
   }
  ];
  S[n]()
 }
 // ------------------------------------------------------------------ Amazon, PyTorch, Cloudflare and Huawei exam prep
 function ex(api){
  const {n,stage,bars,button,seg,on,note,win,slider,later,calm}=api;
  const lane=(x1,y1,x2,y2,c='')=>beam([x1,y1],[x2,y2],'rail '+c);
  const S=[
   ()=>{ // four ways to ask a model: the cost of one day
    const T=[['A few now and then',[0,0,0,0,0,0,0,0,1,0,1,0,2,0,1,0,1,0,0,1,0,0,0,0]],['Busy all day',[6,5,4,4,5,6,7,8,9,9,9,9,9,9,9,9,9,8,8,8,8,7,7,6]],['A pile at night',[0,0,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]];let t=0,w=0;const seen=new Set;
    const cost=()=>{const s=T[t][1].reduce((a,b)=>a+b);return Math.round(w===0?48:w===1?s*.7:s*.25+3)};
    const draw=()=>{const L=T[t][1],mx=Math.max(...L),c=[0,1,2].map(i=>{const k=w;w=i;const v=cost();w=k;return v}),wait=w===2&&t<2,best=wait?false:c[w]===Math.min(c[0],c[1],t===2?c[2]:999);
     stage(goal('One day: '+T[t][0].toLowerCase())+at(50,37,`<div class="mx-day">${L.map((v,i)=>`<i style="height:${v?Math.max(8,v/mx*100):2}%" class="${v?'on':w===0?'idle':''}"></i>`).join('')}</div>`)+at(50,65,meter('Cost of the day',c[w],140,'$'+c[w],best?'':'low'),'mx-wide')+says(api,wait?'The people are waiting until tomorrow!':best?'That fits.':w===0?'I stand here all night for nothing.':'This gets expensive.',best?'ok':'no'));
     bars(seg('w',['Always ready','Serverless','Batch'],w)+button('t','Another day','soft'));return best};
    const tell=()=>{const b=draw();if(b){seen.add(t);api.react('yay')}note(b?['Between the questions it costs nothing. Only the first one waits a moment.','With steady work, a machine that stands ready is the cheapest.','Nobody is waiting, so do it all in one go.'][t]:w===2?'Batch is cheap, but the answer comes much later.':w===0?'The red hours cost as much as the busy ones.':'You pay for each question, and there are many.');if(seen.size===3)win()};
    on('w',v=>{w=v;tell()});on('t',()=>{t=(t+1)%3;draw();note('What fits this day?')});draw();note('Find the best way for each of the three days. The prices are examples.')
   },
   ()=>{ // retry storm: ten programs, three places per second
    let mode=0,busy=false,t=0,P=[];let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,res={};
    const reset=()=>{seed=11;t=0;P=Array.from({length:10},()=>({at:0,k:0,ok:0,now:0}))};
    const draw=(s,m)=>{const now=P.filter(p=>p.now).length;stage(goal('Ten programs. The service takes three at a time.')+P.map((p,i)=>at(12+(i%5)*11,30+Math.floor(i/5)*15,IC(p.ok?'check':'cpu'),'mx-lampx '+(p.ok?'ok':p.now?'lit':''))).join('')+at(82,37,IC('server'),'mx-end '+(now>3?'over':''))+at(70,37,now?`<b class="mx-big-n ${now>3?'hot':''}">${now}</b>`:'','')+at(50,66,'Second '+t+' · Done: '+P.filter(p=>p.ok).length+' of 10','mx-tag')+says(api,s||(mode?'I wait longer each time, plus a bit of chance.':'Full? Then I try again right away.'),m));bars(seg('m',['All again at once','Wait longer, with chance'],mode)+button('go','Start'))};
    on('m',v=>{if(busy)return;mode=v;reset();draw()});
    on('go',()=>{if(busy)return;reset();busy=true;const step=()=>{P.forEach(p=>p.now=!p.ok&&p.at<=t?1:0);const now=P.filter(p=>p.now);
      if(now.length>5)now.forEach(p=>{p.k++;p.at=t+1});else now.forEach((p,i)=>{if(i<3){p.ok=1}else{p.k++;p.at=t+1}});
      if(mode)now.forEach(p=>{if(!p.ok)p.at=t+1+Math.floor(rnd()*2**p.k*1.6)});
      draw(now.length>5?'Too many! Nobody gets through.':'');t++;
      if(P.every(p=>p.ok)||t>14){busy=false;P.forEach(p=>p.now=0);const all=P.every(p=>p.ok);res[mode]=1;draw(all?'All done.':'Still all in front of the door.',all?'ok':'no');api.react(all?'yay':'oops');note(all?'The chance spreads them out, so each one finds a gap.':'More than five at once, and the service only says no. They all come back in the same second.');if(res[0]&&res[1])win();return}later(calm()?0:380,step)};step()});
    reset();draw();note('Start, and watch how many come at once.')
   },
   ()=>{ // shapes: does a multiplication fit?
    let r=2,k=3,c=2,k2=2;
    const grid=(R,C,col)=>`<span class="mx-tab" style="--c:${col};grid-template-columns:repeat(${C},1fr)">${'<i></i>'.repeat(R*C)}</span>`;
    const draw=()=>{const ok=k===k2;stage(goal('Can these two tables be multiplied?')+at(20,37,grid(r,k,'#7fc4ff')+`<b>${r} × <u class="${ok?'ok':'no'}">${k}</u></b>`,'mx-shape')+at(38,37,'×','mx-op')+at(54,37,grid(k2,c,'#ffcf56')+`<b><u class="${ok?'ok':'no'}">${k2}</u> × ${c}</b>`,'mx-shape')+at(70,37,'=','mx-op')+at(85,37,ok?grid(r,c,'#74e1c8')+`<b>${r} × ${c}</b>`:'<span class="mx-lamp no">'+IC('x')+'</span>','mx-shape')+at(50,65,ok?r*c+' numbers, each made of '+k+' products':'mat1 and mat2 shapes cannot be multiplied','mx-tag')+says(api,ok?'It fits! '+r+' by '+c+' comes out.':'The inner numbers are '+k+' and '+k2+'.',ok?'ok':'no'));bars(slider('k','Columns on the left',1,5,1,k)+slider('q','Rows on the right',1,5,1,k2)+slider('r','Rows on the left',1,5,1,r)+slider('c','Columns on the right',1,5,1,c));return ok};
    const tell=()=>{const ok=draw();if(ok)win();note(ok?'The inner numbers are equal and disappear. The outer ones are left.':'The two inner numbers have to be the same. Change one of them.')};
    on('k',v=>{k=v;tell()});on('q',v=>{k2=v;tell()});on('r',v=>{r=v;tell()});on('c',v=>{c=v;tell()});draw();note('Move the sliders until it fits. What decides the size of the result?')
   },
   ()=>{ // a real training loop with one number, with and without zero_grad
    let z=1,w=0,g=0,H=[],busy=false;const D=[[1,3],[2,6],[3,9]],loss=()=>D.reduce((s,[x,y])=>s+(w*x-y)**2,0)/3,seen=new Set;const reset=()=>{w=0;g=0;H=[loss()]};
    const one=()=>{if(z)g=0;g+=D.reduce((s,[x,y])=>s+2*(w*x-y)*x,0)/3;w-=.05*g;H.push(loss())};
    const L=['guess = model(x)','loss = how wrong?','zero_grad()','loss.backward()','step()'];
    const draw=(t,m,hot=-1)=>{const X=i=>54+i*1.95,Y=v=>58-Math.min(36,v/42*36);stage(goal('It should learn: times 3. Now it says: times '+w.toFixed(2))+L.map((l,i)=>at(26,23+i*8.4,i===2&&!z?`<s>${l}</s>`:l,'mx-code '+(i===hot?'lit':i===2&&!z?'off':''))).join('')+ink(`<path class="mx-axis" d="M54 20V58H95"/><path class="mx-curve ${z?'a':'v'}" d="M${H.slice(0,21).map((v,i)=>X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('L')}"/>`)+at(75,63,'loss: '+(H.at(-1)>999?'huge':H.at(-1).toFixed(2)),'mx-side')+says(api,t||'I know nothing yet.',m));bars(seg('z',['Forget zero_grad','With zero_grad'],z)+button('go','One round')+button('ten','Twenty rounds','soft'))};
    const end=()=>{const l=loss();const bad=!z&&H.length>4;draw(l<.05&&z?'Times 3. I’ve got it!':bad?'I keep running past it!':'A little better.',l<.05&&z?'ok':bad?'no':'');if(H.length>15){seen.add(z);api.react(z?'yay':'oops');note(z?'Each round turns the number a little less, because the mistake gets smaller.':'The old slopes pile up, so it runs past the goal, back, and past it again.');if(seen.size===2)win()}};
    on('z',v=>{if(busy)return;z=v;reset();draw()});
    on('go',()=>{if(busy)return;if(H.length>20)reset();busy=true;let i=0;const s=()=>{if(i<5){if(i===2&&!z)i++;draw(['I guess…','How far off was I?','Clear the old slopes.','Which way is better?','One small step.'][i],null,i++);later(calm()?0:330,s)}else{one();busy=false;end()}};s()});
    on('ten',()=>{if(busy)return;reset();busy=true;let i=0;const s=()=>{if(i++<20){one();draw(z?'Closer…':'Whoa…');later(calm()?0:90,s)}else{busy=false;end()}};s()});
    z=1;reset();draw();note('Go through one round, then twenty. Then forget zero_grad.')
   },
   ()=>{ // the GPU waits for data
    let h=0;const load=8,gpu=3;const run=()=>{const every=h?Math.max(gpu,load/h):load+gpu;return Math.min(1,gpu/every)};
    const draw=()=>{const u=run(),N=Math.max(1,h),span=h?Math.max(gpu,load/h):load+gpu;const blocks=[];for(let t=0;t<44;t+=span)blocks.push(`<i style="left:${(t+(h?Math.max(0,span-gpu):load))/44*100}%;width:${gpu/44*100}%"></i>`);
     stage(goal('Fetching a batch takes 8, the sum takes 3.')+Array.from({length:Math.max(1,h)},(_,i)=>at(14+i*(h>4?10:14),25,IC(h?'package':'cpu'),'mx-lampx '+(h?'lit':''))).join('')+at(50,42,blocks.join(''),'mx-time')+at(50,49,'GPU: gold means it works, dark means it waits','mx-small')+at(50,62,meter('GPU busy',u,1,Math.round(u*100)+'%',u<.7?'low':''),'mx-wide')+says(api,u<.5?'I’m waiting. And waiting.':u<.95?'Better. Small breaks are left.':'No breaks! Each batch is ready in time.',u<.5?'no':u>.95?'ok':''));bars(slider('h','num_workers',0,6,1,h));return u};
    on('h',v=>{h=v;const u=draw();note(!h?'0 means that the main program fetches the data itself, and the GPU stands still meanwhile.':u>.95?h>3?'More helpers bring nothing now, they only need memory.':'Enough. The next batch is always ready.':'The helpers fetch at the same time, but still not fast enough.');if(u>.95)win()});draw();note('Give it helpers until the GPU has no more breaks.')
   },
   ()=>{ // proxy and anycast against a flood
    let prox=0,att=0;const C=[[20,26],[50,22],[80,26],[24,44],[76,44]];
    const draw=()=>{const load=att?prox?.12:1:.15,down=load>=1;stage(goal(prox?'Your address leads to the nearest city.':'Your address leads straight to your server.')+(prox?ink(C.map(c=>lane(c[0],c[1],50,60,'used')).join('')):ink(C.map(c=>lane(c[0],c[1],50,60,att?'shut':'')).join('')))+C.map((c,i)=>at(c[0],c[1],IC(prox?'waypoints':'smartphone')+(att&&!prox?'<small>attack</small>':''),'mx-end small named '+(att?prox?'good':'over':''))).join('')+at(50,60,IC('server'),'mx-end small '+(down?'over':''))+at(50,71,meter('Your server',load,1,down?'down':Math.round(load*100)+'%',down?'low':''),'mx-wide half')+says(api,down?'I can’t breathe!':att?'An attack? I hardly notice.':'A quiet day.',down?'no':'ok'));bars(seg('p',['Grey: DNS only','Orange: proxied'],prox)+button('a',att?'Stop the attack':'Start an attack','soft'))};
    const tell=()=>{draw();api.react(att&&!prox?'oops':'yay');note(att?prox?'Each city swallows the part that lands there. Only real visitors reach your server.':'All of it arrives on your one line.':'Now start an attack.');if(att&&prox)win()};
    on('p',v=>{prox=v;tell()});on('a',()=>{att=1-att;tell()});draw();note('Start an attack. Then switch the cloud to orange.')
   },
   ()=>{ // rate limit: where to draw the line, with real counts
    let lim=60;const V=[['Ana',4,0],['Omar',7,0],['An office of 30',38,0],['Password robot',240,1],['Slow robot',52,1]];
    const draw=()=>{const cut=V.map(v=>v[1]>lim),bad=V.filter((v,i)=>cut[i]&&!v[2]).length,miss=V.filter((v,i)=>!cut[i]&&v[2]).length;stage(goal('Logins per minute. Block above '+lim+'.')+V.map((v,i)=>at(50,21+i*8.6,`<span>${v[0]}</span><i><b style="width:${Math.min(100,Math.sqrt(v[1]/240)*100)}%"></b><u style="left:${Math.sqrt(lim/240)*100}%"></u></i><em>${cut[i]?'blocked':'may pass'}</em>`,'mx-lim '+(cut[i]?v[2]?'good':'bad':v[2]?'miss':''))).join('')+at(50,67,'Real people blocked: '+bad+' · Robots let through: '+miss,'mx-tag')+says(api,bad?'Real people are shut out!':miss===0?'All robots out.':miss===1?'The loud robot is out. The slow one looks like an office.':'Everybody gets in, robots too.',bad?'no':miss<2?'ok':'no'));bars(slider('l','Limit per minute',5,240,5,lim));return [bad,miss]};
    on('l',v=>{lim=v;const [b,m]=draw();note(b?'Too strict. Look at a normal day before you choose.':m===1?'A limit alone doesn’t catch the slow one. For that you count by login, or check for robots.':m?'Too loose. The robot tries 240 passwords a minute.':'It works here because the office stays just below the robot. That is luck, and not a plan.');if(!b&&m<2)win()});draw();note('Move the limit. Whom does it hit?')
   },
   ()=>{ // VPN or zero trust: how far does a stolen login reach?
    let mode=0,in1=0,busy=false,got=[];const A=[['Mail',30,24],['Wiki',70,24],['Salaries',30,42],['Backups',70,42],['Cameras',50,58]],seen=new Set;
    const draw=(t,m)=>{stage(goal(mode?'Each app has its own doorman.':'Behind the VPN is one big room.')+(mode?'':at(50,41,'','mx-room'))+A.map((a,i)=>at(a[1],a[2],`${IC(got.includes(i)?'x':mode?'lock':'check')}<b>${a[0]}</b>`,'mx-card app '+(got.includes(i)?'bad':''))).join('')+says(api,t||(mode?'Who are you, and for which app?':'Got a VPN login? Come in!'),m));bars(seg('m',['VPN','Zero trust'],mode)+button('go','A login is stolen'))};
    on('m',v=>{if(busy)return;mode=v;got=[];draw()});
    on('go',()=>{if(busy)return;busy=true;got=[];const T=mode?[1]:[1,0,2,3,4];let i=0;const s=()=>{if(i<T.length){got.push(T[i++]);draw(mode?'The thief is in the wiki…':'The thief looks around…');later(calm()?0:430,s)}else{busy=false;seen.add(mode);draw(mode?'And no further. Each door asks again.':'He has seen everything.',mode?'ok':'no');api.react(mode?'yay':'oops');note(mode?'The stolen login was only allowed into the wiki. For the others he needs other rights and a known device.':'One login was enough for all five, because nobody asks inside.');if(seen.size===2)win()}};s()});
    draw();note('Steal a login, once with each way.')
   },
   ()=>{ // mixture of experts
    let k=2,w=0;const N=16,W=['Paris','x = 5','heart','7 × 8','sonnet'],pick=()=>Array.from({length:N},(_,i)=>[((i*7+w*5+3)*(w+3))%31,i]).sort((a,b)=>b[0]-a[0]).slice(0,k).map(x=>x[1]);
    const draw=()=>{const P=pick();stage(goal('The word is “'+W[w]+'”. Who works on it?')+at(50,38,`<div class="mx-experts">${Array.from({length:N},(_,i)=>`<i class="${P.includes(i)?'on':''}">${IC('brain')}</i>`).join('')}</div>`)+at(50,65,meter('In memory',1,1,'all 16')+meter('Computing',k,N,k+' of 16',k>6?'low':''),'mx-wide')+says(api,k===N?'Everybody works on every word. Slow!':k===1?'One alone. A bit narrow.':'The router picked these '+k+'. The others rest.',k===N?'no':k>1&&k<6?'ok':''));bars(slider('k','Experts per word',1,16,1,k)+button('w','Next word'))};const seen=new Set([0]);
    on('k',v=>{k=v;draw();note(v>6?'More of them work, so each word takes longer.':'A small part works, but all of them have to fit into memory.')});on('w',()=>{w=(w+1)%W.length;seen.add(w);draw();api.react('yay');note('Another word, other experts. They aren’t specialists for a subject, as a doctor is. What each one is good at came out of the training.');if(seen.size>2)win()});draw();note('Go through a few words. Then let everybody work.')
   },
   ()=>{ // a tensor: shape, type, place
    let n1=2,ty=0,pl=0;const seen=new Set;const T=['32 bits','16 bits'],B=[4,2];
    const draw=(t,m)=>{const N=n1*3*4;stage(goal('One tensor, and its three labels')+at(26,38,Array.from({length:n1},(_,i)=>`<span class="mx-sheet" style="--i:${i}">${'<i></i>'.repeat(12)}</span>`).join(''),'mx-stack')+[['Shape',n1+', 3, 4'],['Type',T[ty]],['Place',pl?'GPU':'CPU']].map(([a,b],i)=>at(70,24+i*12,`<small>${a}</small><b>${b}</b>`,'mx-label')).join('')+at(50,65,N+' numbers, '+N*B[ty]+' bytes, on the '+(pl?'GPU':'CPU'),'mx-tag')+says(api,t||'Whose number is this? Look at the labels.',m));bars(slider('n','How many tables',1,5,1,n1)+seg('t',T,ty)+seg('p',['CPU','GPU'],pl)+button('go','Add another tensor from the CPU','soft'))};
    on('n',v=>{n1=v;seen.add(1);draw();note('The shape is read from outside to inside: '+n1+' tables, each with 3 rows and 4 columns.')});on('t',v=>{ty=v;seen.add(2);draw();note(v?'Half the bytes, and a little less exact.':'More exact, and twice the memory.')});on('p',v=>{pl=v;draw();note(v?'Now the GPU can calculate with it. But only with others that are there too.':'Back in the normal memory.')});
    on('go',()=>{seen.add(3);draw(pl?'Error: one is on the CPU, one on the GPU!':'Added. Both were in the same place.',pl?'no':'ok');api.react(pl?'oops':'yay');note(pl?'This is the error that everybody meets first. Move one of them.':'Now put this one on the GPU, and try again.');if(seen.size>2)win()});draw();note('Change each label and see what becomes of it.')
   },
   ()=>{ // three ways to learn, with the same dots
    let m=0,k=0;const P=[[18,28],[24,34],[15,38],[27,26],[21,44],[70,26],[76,33],[66,36],[79,41],[72,46],[44,52],[50,57],[40,59],[55,52],[47,63]],G=i=>i<5?0:i<10?1:2,C=['#7fc4ff','#ffcf56','#74e1c8'];
    const draw=()=>{const col=i=>m===0?C[G(i)]:m===1?(k?C[G(i)]:'#d5dde2'):'#d5dde2';stage(goal(['Each dot has its answer: a colour.','Dots without any answer','Only points: warmer or colder'][m])+(m<2?P.map((p,i)=>at(p[0],p[1],'','mx-pt" data-c="'+i)).join('').replace(/data-c="(\d+)"/g,(_,i)=>`data-c="${i}"`).replace(/class="mx-at mx-pt" data-c="(\d+)" style="/g,(_,i)=>`class="mx-at mx-pt" style="background:${col(+i)};`):Array.from({length:7},(_,i)=>at(14+i*12,40,i===6?IC('flag'):'','mx-stop '+(i===6?'end':''))).join('')+at(14+Math.min(6,k)*12,33,api.robot(),'mx-pip small'))+(m===0&&k?at(47,40,'','mx-star')+at(47,47,'new: blue, yellow or green?','mx-tag'):'')+at(50,70,['Goal: give new dots the right colour','Goal: find the groups','Goal: collect points · Points: '+Math.min(6,k)][m],'mx-tag')+says(api,m===0?k?'Nearest to green, so I say green.':'I copy what I am shown.':m===1?k?'Three groups. I don’t know their names.':'I look for what is alike.':k>5?'The flag! That was worth it.':'Was that step good? One point!',k?'ok':''));bars(seg('m',['With answers','Without','With points'],m)+button('go',['Ask about a new dot','Find the groups','Take a step'][m]))};const seen=new Set;
    on('m',v=>{m=v;k=0;draw();note(['Supervised: somebody has marked all the examples.','Unsupervised: nobody has marked anything.','Reinforcement: nobody shows the way, but each step is marked.'][v])});on('go',()=>{k++;seen.add(m);draw();note(['It learned from the marked ones, and passes that on.','It can say what belongs together, but not what it is.',k>5?'It found out by trying which steps pay off.':'It tries, and does more of what gave a point.'][m]);if(seen.size===3)win()});draw();note('Try all three ways to learn.')
   },
   ()=>{ // precision and recall: a net for spam, counted for real
    let t=50;const M=[[92,1],[86,1],[81,1],[74,0],[70,1],[63,1],[58,0],[52,1],[45,0],[41,1],[36,0],[30,0],[24,0],[18,0],[9,0]];
    const draw=()=>{const got=M.filter(m=>m[0]>=t),ok=got.filter(m=>m[1]).length,all=M.filter(m=>m[1]).length,p=got.length?ok/got.length:1,r=ok/all;stage(goal('The filter gives each email a suspicion.')+M.map((m,i)=>at(10+(i%8)*11.5,25+Math.floor(i/8)*15,`${IC('send')}<small>${m[0]}</small>`,'mx-mail '+(m[1]?'spam ':'')+(m[0]>=t?'in':''))).join('')+at(50,60,meter('Precision',p,1,ok+' of '+got.length,p<.7?'low':'')+meter('Recall',r,1,ok+' of '+all,r<.7?'low':''),'mx-wide')+says(api,p<.7?'Real mail lands in spam!':r<.7?'Lots of spam gets through.':'A fair middle.',p<.7||r<.7?'no':'ok'));bars(slider('t','Report from suspicion',5,95,5,t));return [p,r]};let lo=0,hi=0;
    on('t',v=>{t=v;const [p,r]=draw();if(p===1)hi=1;if(r===1)lo=1;note(p===1?'What it reports is always right. But look at what it misses.':r===1?'It misses nothing. But look at what it reports wrongly.':'Orange is real spam. A frame means reported.');if(lo&&hi)win()});draw();note('Orange is real spam. Move the limit, and watch both numbers.')
   },
   ()=>{ // boxes in boxes
    const B=[['AI','does something clever',46,'A chess program with rules that people wrote'],['Machine learning','finds the rules in examples',36,'A spam filter that learned from old mail'],['Deep learning','with many layers',26,'A camera that recognises faces'],['Generative AI','makes something new',15,'A chatbot that writes a letter']];let k=0;const seen=new Set([0]);
    const draw=()=>{stage(goal('Tap a box. What is only in there?')+B.map((b,i)=>`<button type="button" class="mx-nest ${i===k?'lit':''}" data-press="b${i}" style="--i:${i}"><b>${b[0]}</b></button>`).join('')+at(50,71.500,esc(B[k][3]),'mx-tag')+says(api,B[k][0]+': '+B[k][1]+'.','ok'))};
    B.forEach((_,i)=>on('b'+i,()=>{k=i;seen.add(i);draw();note(['Everything else is inside this one. But rules by hand count too.','Smaller: now nobody writes the rules.','Smaller still: one certain way of learning.','Chatbots and picture makers are here.'][i]);if(seen.size===4)win()}));draw();note('Each box lies inside the one before.')
   },
   ()=>{ // prompt, search or training
    const Q=[['It answers too long.',0,'A sentence in the prompt is enough.'],['It doesn’t know this week’s prices.',1,'It lacks knowledge that changes. Let it look it up.'],['Ten strict fields each time, and the prompt didn’t help.',2,'It lacks the manner. Show it a few hundred good examples.'],['It doesn’t know your holiday rules.',1,'They stand in a document. Let it look there.']],A=['Better prompt','Let it search','Train it'];let i=0,k=null;const ok=new Set;
    const draw=()=>{const q=Q[i];stage(goal('What does this bot need?')+at(50,24,'“'+q[0]+'”','mx-slip lit')+ink(A.map((_,j)=>beam([50,31],[19+j*31,46],'rail '+(k===j?j===q[1]?'used':'shut':''))).join(''))+A.map((a,j)=>hit(19+j*31,50,'a'+j,`${IC(['pencil','search','graduation-cap'][j])}<b>${a}</b><small>${['a minute','a day','weeks'][j]}</small>`,'mx-card third '+(k===j?j===q[1]?'lit':'bad':''))).join('')+says(api,k==null?'Which road?':k===q[1]?'Thank you, that helps!':k>q[1]?'That works too, but it’s far too much work.':'I still can’t do it.',k==null?'':k===q[1]?'ok':'no'));bars(button('n','Next bot','soft'))};
    A.forEach((_,j)=>on('a'+j,()=>{k=j;draw();const g=j===Q[i][1];api.react(g?'yay':'oops');note(g?Q[i][2]:'Try another road.');if(g){ok.add(i);if(ok.size===4)win()}}));on('n',()=>{i=(i+1)%4;k=null;draw();note('Try the short road first.')});draw();note('Tap one of the three roads.')
   },
   ()=>{ // credits: a ticket for each free place
    let mode=1,free=4,busy=false,sent=0,lost=0,q=0,tk=0;const seen=new Set;
    const draw=(t,m)=>{stage(goal(mode?'A ticket for each free place':'Just send, and hope')+at(16,36,IC('server')+'<small>sender</small>','mx-end small named')+at(84,36,IC('server')+'<small>receiver</small>','mx-end small named')+at(50,36,Array.from({length:4},(_,i)=>`<i class="${i<q?'on':''}"></i>`).join(''),'mx-slots')+at(50,25,'Places at the receiver','mx-side')+(mode?at(50,49,'Tickets: '+Array.from({length:4},(_,i)=>`<i class="${i<4-q?'on':''}"></i>`).join(''),'mx-tickets'):'')+at(50,65,'Arrived: '+sent+' · Lost: '+lost,'mx-tag')+says(api,t||(mode?'No ticket, no packet.':'I send as fast as I can!'),m));bars(seg('m',['Without credits','With credits'],mode)+button('go','Send ten packets'))};
    on('m',v=>{if(busy)return;mode=v;sent=lost=q=0;draw()});on('go',()=>{if(busy)return;busy=true;sent=lost=q=0;let left=10,t=0;const s=()=>{t++;for(let i=0;i<2&&left;i++){if(q<4){q++;left--;sent++}else if(!mode){lost++;left--}}if(t%2===0&&q)q--;draw(mode&&q===4?'Full. I wait for a ticket.':'');if(left&&t<40){later(calm()?0:330,s);return}busy=false;seen.add(mode);draw(lost?lost+' packets had no place.':'All ten arrived.',lost?'no':'ok');api.react(lost?'oops':'yay');note(lost?'The sender didn’t know that it was full. These have to be sent again.':'It took a little longer, but nothing was thrown away. This is how InfiniBand does it.');if(seen.size===2)win()};s()});draw();note('Send ten packets, once each way.')
   }
  ];
  S[n]()
 }
 // More scenes are in newer.js. They draw with the same parts.
 window.MXKIT={esc,at,hit,ink,beam,goal,says,meter,clamp};
 return {rag,context,agents,rl,nv,gc,ex}
})();
