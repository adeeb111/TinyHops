// Miniature experiments for the first five lessons. All inputs are local.
const Studio=(()=>{
 const btn=(label,n)=>`<button data-choice="${n}">${label}</button>`;
 const svg=(content,title)=>`<svg class="qm-diagram" viewBox="0 0 320 174" role="img" aria-label="${title}">${content}</svg>`;
 const line=(x,y,a,b,c='')=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" class="${c}"/>`;
 const dot=(x,y,r,c='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
 const label=(x,y,v)=>`<text x="${x}" y="${y}" text-anchor="middle">${v}</text>`;
 const range=(key,name,min,max,val)=>`<label class="qm-dial">${name}<output>${val}</output><input type="range" min="${min}" max="${max}" value="${val}" data-knob="${key}"></label>`;
 const set=(b,name,fn)=>{b.querySelector('[data-knob="'+name+'"]').oninput=e=>{
   e.target.previousElementSibling.value=e.target.value;fn(+e.target.value)
 }};
 function whatai(b,win){
   const mail=[['The bill arrived but my internet is down.',1],['Please bring my bill down.',0],
     ['My bill looks fine. My internet is down.',1],['Can you lower my bill? The price should go down.',0]];
   const examples=[['Lower my price',0],['Internet offline',1],['Cut the cost',0],['Broken modem',1]];
   const novel=[['Internet broken again',1],['Lower the cost please',0],['Modem offline today',1]];
   let pair=0,i=0;
   const bags=['Billing','Faults'],words=t=>t.toLowerCase().match(/[a-z]+/g);
   const desks=(cards)=>`<div class="qm-desks">${bags.map((name,j)=>`<div>${IC(j?'wrench':'wallet')} ${name}<div>${cards.filter(x=>x.to===j).map(x=>`<b class="${x.good?'yes':'no'}">${x.name} ${x.good?'✓':'×'}</b>`).join('')||'—'}</div></div>`).join('')}</div>`;
   function trial(rule){
     const cards=mail.slice(pair,pair+2).map(([text,team],n)=>{
       const key=rule===0?'bill':rule===1?'down':/internet is down/i.test(text)?'internet is down':text.includes('bring my bill down')?'bring my bill down':'down';
       const to=Number(key==='down'||key==='internet is down');
       return {name:'AB'[n],text:text.replace(new RegExp(key,'i'),'<mark>$&</mark>'),to,good:to===team}
     });
     const pass=cards.every(c=>c.good);
     b.innerHTML=`<div class="qm-mail">${cards.map(c=>`<div><i>${c.name}</i>${c.text}</div>`).join('')}</div>
       <div class="qm-caption">What should ${IslandPlay.myRobot().n} look for first?</div>
       <div class="qm-switch">${['“bill”','“down”','Phrases'].map(btn).join('')}</div>
       ${desks(cards)}<p class="qm-tip">${pass?'Both delivered! Will those same phrases work tomorrow?':pair&&rule===2?'“Lower my bill” is new. Falling back to “down” sends B to the wrong team.':rule===0?'A reports an outage. “Bill” sends it to Billing.':'B wants a lower price. “Down” sends it to Faults.'}</p>
       ${pass||pair?`<button class="qm-main" data-go>${pair?'Teach with examples':'Try tomorrow’s mail'} →</button>`:''}`;
     b.querySelectorAll('[data-choice]').forEach((el,n)=>{el.setAttribute('aria-pressed',n===rule);el.onclick=()=>trial(n)});
     if(pass||pair)b.querySelector('[data-go]').onclick=()=>{if(pair)train();else{pair=2;trial(2)}};
   }
   const counts=[{},{}];
   function train(){
     const [text,team]=examples[i];
     b.innerHTML=`<div class="qm-caption">Training mail · ${i+1} / 4</div><div class="qm-letter">${IC('send')}${text}</div><div class="qm-buttons">${bags.map(btn).join('')}</div>
       <div class="qm-desks">${bags.map((v,k)=>`<div>${v}<div>${Object.keys(counts[k]).join(' · ')||'—'}</div></div>`).join('')}</div><p class="qm-tip" role="status">Label each message. ${IslandPlay.myRobot().n} counts which words go to each team.</p>`;
     b.querySelectorAll('[data-choice]').forEach((el,j)=>el.onclick=()=>{
       if(j!==team){b.querySelector('p').textContent=j?'This is about the price. Try the team that changes bills.':'This needs a repair. Try the other team.';return}
       for(const word of words(text))counts[j][word]=(counts[j][word]||0)+1;
       if(++i<examples.length)train();else test();
     });
   }
   function test(){
     const cards=novel.map(([text,team],n)=>{
       const scores=counts.map(map=>words(text).reduce((v,w)=>v+(map[w]||0),0));
       const to=scores[1]>scores[0]?1:0;
       return {text,name:'ABC'[n],to,good:to===team}
     });
     b.innerHTML=`<div class="qm-caption">New mail · ${IslandPlay.myRobot().n} is sorting</div><div class="qm-mail">${cards.map(c=>`<div><i>${c.name}</i>${c.text}</div>`).join('')}</div>${desks(cards)}<p class="qm-tip">${IslandPlay.myRobot().n} added the word counts for each team. All three new messages reached the right desk.</p>`;
     if(cards.every(c=>c.good))win();
   }
   trial(0);
 }
 function learns(b,win){
   let a=1,c=0;
   b.innerHTML=`<div class="qm-art"></div><p class="qm-tip"></p>${range('a','Hours per room',0,4,a)}${range('c','Setup hours',0,4,c)}<button class="qm-main">Test a five-room job</button>`;
   const draw=()=>{
     const x=i=>30+63*i,y=i=>150-8*i;
     const error=Math.abs(a*4+c-10)+Math.abs(a+c-4);
     b.querySelector('.qm-art').innerHTML=svg([0,5,10,15].map(i=>line(28,y(i),304,y(i))+label(14,y(i)+4,i)).join('')+
       [1,2,3,4].map(i=>label(x(i),168,i+' rm')+line(x(i),y(a*i+c),x(i),y(2*i+2),'miss')).join('')+
       line(x(0),y(c),x(4),y(a*4+c),'ray')+[1,2,3,4].map(i=>dot(x(i),y(2*i+2),6,'mint')).join(''),'Room count versus hours. Jobs took 4, 6, 8 and 10 hours.');
     b.querySelector('p').textContent=error?`First job · ${a+c}h predicted, 4h actual. Last job · ${4*a+c}h predicted, 10h actual.`:'A perfect fit on the four jobs. Test one you haven’t seen.';
   };
   set(b,'a',v=>{a=v;draw()});set(b,'c',v=>{c=v;draw()});draw();
   b.querySelector('button').onclick=()=>{
     b.querySelector('p').textContent=`5 rooms · ${5*a+c}h predicted, 12h actual. `+(a===2&&c===2?'You matched the new job too!':'Make the blue line touch every green dot.');
     if(a===2&&c===2)win();
   }
 }
 function neural(b,win){
   let a=1,d=1,t=1;
   b.innerHTML=`<div class="qm-art"></div><div class="qm-lights"></div>${range('a','Customer weight',-2,2,a)}${range('d','Monitor weight',-2,2,d)}${range('t','Fire at',1,4,t)}<button class="qm-main">Test all four signals</button><p class="qm-tip">A wire can increase or suppress the signal.</p>`;
   const draw=()=>{
     b.querySelector('.qm-art').innerHTML=svg([0,1].map((j)=>line(69,j?128:40,176,84,[a,d][j]<0?'miss':'ray')+dot(57,j?128:40,21,'node')+label(57,j?133:45,[a,d][j])+label(57,j?165:12,j?'Monitor':'Customer')).join('')+line(180,84,280,84,'ray')+dot(178,84,27,'node')+label(178,89,'≥ '+t)+dot(277,84,12,'mint')+label(277,119,'Call'),'The two weighted signals add together. Fire when the total reaches the threshold.');
     const cases=['Neither','Customer','Monitor','Both'];
     b.querySelector('.qm-lights').innerHTML=cases.map((name,j)=>`<div>${name}<b class="${((j&1?a:0)+(j&2?d:0)>=t)?'on':''}">${(j&1?a:0)+(j&2?d:0)>=t?'Call':'Off'}</b></div>`).join('');
   };
   set(b,'a',v=>{a=v;draw()});set(b,'d',v=>{d=v;draw()});set(b,'t',v=>{t=v;draw()});draw();
   b.querySelector('button').onclick=()=>{
     if(a>=t&&d<t&&a+d<t)win();
     else b.querySelector('p').textContent=a<t?'The customer alone needs to reach the threshold.':'The monitor should cancel a call. Try a negative weight.';
   }
 }
 function words(b,win){
   const points=[['router',1,4],['cable',3,5],['bill',8,1],['invoice',9,3]],goals=['modem','payment'];
   let x=5,y=3,n=0;
   b.innerHTML=`<div class="qm-art"></div><p class="qm-tip"></p>${range('x','Billing relevance',0,10,x)}${range('y','Network relevance',0,6,y)}<button class="qm-main">Group this word</button>`;
   const X=x=>31+25*x,Y=y=>145-y*19;
   const near=()=>points.slice().sort((a,b)=>Math.hypot(a[1]-x,a[2]-y)-Math.hypot(b[1]-x,b[2]-y)).slice(0,2);
   function draw(){
     const neighbors=near();
     b.querySelector('.qm-art').innerHTML=svg(line(30,10,30,147)+line(30,147,303,147)+neighbors.map(p=>line(X(x),Y(y),X(p[1]),Y(p[2]),'ray')).join('')+
       points.map(([s,u,v])=>dot(X(u),Y(v),5,'mint')+label(X(u),Y(v)-10,s)).join('')+dot(X(x),Y(y),8,'target')+label(160,168,'Billing →'),'Green words on a map. Move the orange dot to choose its two closest neighbours.');
     b.querySelector('p').textContent=goals[n]+' → '+neighbors.map(p=>p[0]).join(' + ');
   }
   set(b,'x',v=>{x=v;draw()});set(b,'y',v=>{y=v;draw()});draw();
   b.querySelector('button').onclick=()=>{
     if(!near().every(p=>Math.floor(points.indexOf(p)/2)===n)){b.querySelector('p').textContent='Move the orange dot closer to both related words.';return}
     if(n)win();else {n++;draw()}
   }
 }
 function models(b,win){
   let context='A',pos=0;
   const counts={A:[['red',5],['blue',3],['sings',1]],blue:[['boat',8],['bird',5],['hill',2]],bird:[['flies',12],['sings',8],['blue',1]]};
   const target=['blue','bird','sings'];
   b.innerHTML=`<div class="qm-sentence"></div><div class="qm-tokens"></div>${range('k','Words kept',1,3,1)}<p class="qm-tip"></p>`;
   function draw(k){
     b.querySelector('.qm-sentence').textContent=['A',...target.slice(0,pos),'…'].join(' ');
     const options=counts[context],total=options.slice(0,k).reduce((s,x)=>s+x[1],0);
     b.querySelector('.qm-tokens').innerHTML=options.map(([word,w],i)=>`<button ${i>=k?'disabled':''}><span>${word}</span><i><b style="width:${i<k?100*w/total:0}%"></b></i>${i<k?Math.round(w/total*100)+'%':'Out'}</button>`).join('');
     b.querySelector('p').textContent='Keep the two strongest options and choose the next word.';
     b.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{
       if(k!==2||options[i][0]!==target[pos]){b.querySelector('p').textContent=k!==2?'Set the shortlist to two.':'That takes the story in a different direction. Try another word.';return}
       context=target[pos++];if(pos===3){b.querySelector('input').disabled=true;b.querySelector('.qm-sentence').textContent='A blue bird sings.';b.querySelector('.qm-tokens').innerHTML='';b.querySelector('p').textContent='Each new word changed the choices that came after it.';win()}else draw(k)
     })
   }
   set(b,'k',draw);draw(1);
 }
 return {whatai,learns,neural,words,models};
})();
