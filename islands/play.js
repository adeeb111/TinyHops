// Shared shell. The page router owns its lifetime, including sound and input.
const IslandPlay=(()=>{
 const R=IslandRules, games=Object.keys(R.games), levels=[1,2,3,4,5];
 const paths={
  star:'M12 1 15.3 8 23 9 17.4 14.5 19 22 12 18.2 5 22 6.6 14.5 1 9 8.7 8Z',
  moon:'M20.7 14A9.5 9.5 0 0 1 10 3.3 9.4 9.4 0 1 0 20.7 14Z',
  play:'M6 3 21 12 6 21Z',pause:'M5 4H10V20H5ZM14 4H19V20H14Z',
  back:'M16 5 9 12 16 19',next:'M9 5 16 12 9 19',close:'M6 6 18 18 M6 18 18 6',
  undo:'M8 4 3 9 8 14 M3 9H14A6 6 0 0 1 14 21H10',
  retry:'M4 4V10H10 M4 10A8.5 8.5 0 1 1 5 17',
  key:'M15 2A6 6 0 1 1 13 13L5 21H2V17L10 10A6 6 0 0 1 15 2 M16 7H17',
  lock:'M5 11H19V21H5Z M8 11V7A4 4 0 0 1 16 7V11 M12 15V17',
  sound:'M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15 M19 6Q25 12 19 18',
  muted:'M3 9H7L12 5V19L7 15H3Z M16 9L22 15 M22 9L16 15',
  music:'M8 17V5L20 3V15 M8 17A3 3 0 1 1 2 17A3 3 0 0 1 8 17 M20 15A3 3 0 1 1 14 15A3 3 0 0 1 20 15',
  check:'M4 12 10 18 21 6',arrow:'M12 21V3 M4 11 12 3 20 11',
  turn:'M20 20V16Q20 9 12 9H4 M10 3 4 9 10 15',
  grid:'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',
  flag:'M5 21V3H19L16 8 19 13H5',bolt:'M14 2 4 14H11L10 22 20 9H13Z'
 };
 const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" class="ip-icon ip-${k}"><path d="${paths[k]}" fill="${['star','moon','play','pause','bolt'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${['star','moon','play','pause','bolt'].includes(k)?1:2.6}"/></svg>`;
 const button=(id,s,title,attr='')=>`<button type="button" class="ip-round" data-act="${id}" aria-label="${title}" title="${title}" ${attr}>${icon(s)}</button>`;
 const star=n=>`<span class="ip-stars" aria-label="${n} stars">${[1,2,3].map(v=>`<i class="${n>=v?'lit':''}">${icon('star')}</i>`).join('')}</span>`;
 const bot=(type='')=>`<span aria-hidden="true" class="ip-bot ${type}"><i></i><b></b></span>`;
 const get=k=>{try{return localStorage.getItem('hops-'+k)==='1'}catch{return false}};
 let ctx,music,fx=get('sound'),song=get('music'),dispose=()=>{};
 function unlock(){
  if(fx&&window.AudioContext)try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}
  if(song&&!document.hidden){
   music??=new Audio('islands/bay.mp3');music.loop=true;music.volume=.25;
   if(music.paused)music.play().catch(()=>{});
  }
 }
 function click(hz=620,end=320,length=.08){
  if(!fx||!ctx||ctx.state!=='running')return;
  const a=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
  a.type='sine';a.frequency.setValueAtTime(hz,t);a.frequency.exponentialRampToValueAtTime(end,t+length);
  g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+length);
  a.connect(g);g.connect(ctx.destination);a.start();a.stop(t+length);
 }
 function close(){dispose();dispose=()=>{};document.body.classList.remove('island-play');music?.pause()}
 function open(root,game,n,state,save){
  document.body.classList.add('island-play');
  const ctl=new AbortController(),on=(e,k,f)=>e.addEventListener(k,f,{signal:ctl.signal});
  let frame=0,paused=false,ended=false,active=null,last=0,focus=null;
  const $=q=>root.querySelector(q),score=(id,l)=>Math.min(3,state.game[R.key(id,l)]||0);
  const resume=id=>levels.find(l=>!score(id,l))||1;
  const total=id=>levels.reduce((s,l)=>s+score(id,l),0);
  const url=(id,l)=>'#play-'+id+'-'+l;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const confetti=(amount=16)=>Array.from({length:amount},(_,i)=>`<i style="--k:${i};--x:${Math.random()*100}%;--d:${Math.random()*3}s"></i>`).join('');
  const config=R.games[game],map=!config;
  const soundbar=()=>`<div class="ip-audio">${button('sound',fx?'sound':'muted','Sound effects',`aria-pressed="${fx}"`)}${button('music','music','Music',`aria-pressed="${song}"`)}</div>`;
  function enter(){
   root.innerHTML=`<div class="ip-shell ${map?'ip-map':'ip-'+game}"><div class="ip-scene ${!map&&n===5?'ip-dusk':''}">
    <div class="ip-sky" aria-hidden="true">${confetti()}</div>
    ${map?`<div class="ip-map-top"><a class="ip-round" href="#home" aria-label="Back to TinyHops">${icon('back')}</a><div class="ip-logo"><span>TinyHops</span><h1 tabindex="-1">Hop Islands</h1></div>${soundbar()}</div>

    ${games.map((id,i)=>`<a class="ip-port ip-port-${i}" href="${url(id,resume(id))}"><span class="ip-label"><strong>${R.games[id].name}</strong><small>${icon('star')} ${total(id)} / 15</small></span><span class="ip-sail">${icon('play')}</span></a>`).join('')}
    <div class="ip-bottom"><a href="#play-labs">${icon('grid')} Labs & games</a><a href="#play-labs-projects">${icon('flag')} Final projects</a></div>`:
    `<div class="ip-head"><div class="ip-count" role="status"></div><button data-act="levels" class="ip-title" title="Choose a level"><strong>${config.name}</strong><small>${n===5?'FINAL • ':''}LEVEL ${n}</small></button>${button('pause','pause','Pause')}</div>
    <div class="ip-field"></div><div class="ip-info" aria-live="polite"></div>
    <div class="ip-controls"></div>`}
   </div><dialog class="ip-modal"></dialog></div>`;
   if(map)$('h1').focus({preventScroll:true});
   else {
    const scene=$('.ip-scene');
    scene.setAttribute('role','region');scene.setAttribute('aria-label',config.name+' level '+n);
    scene.tabIndex=-1;scene.focus({preventScroll:true});
   }
  }
  enter();
  const modal=$('dialog');
  const audioToggle=k=>{
   if(k==='sound')fx=!fx;else{song=!song;if(!song)music?.pause()}
   const v=k==='sound'?fx:song;
   try{localStorage.setItem('hops-'+k,v?'1':'0')}catch{}
   unlock();click();const b=$('[data-act='+k+']');b.setAttribute('aria-pressed',v);
   if(k==='sound')b.innerHTML=icon(fx?'sound':'muted');
  };
  function panel(content){
   if(!paused)focus=document.activeElement;
   paused=true;$('.ip-scene').classList.add('ip-frozen');
   modal.innerHTML=content;
   if(!modal.open)modal.showModal();
   modal.querySelector('button,a')?.focus({preventScroll:true});
  }
  function unpause(){
   modal.close();modal.innerHTML='';paused=false;last=performance.now();
   $('.ip-scene').classList.remove('ip-frozen');
   if(focus?.isConnected)focus.focus({preventScroll:true});wake();
  }
  function menu(choose){
   if(map||ended)return;
   panel(`<small>${config.name} · ${total(game)} / 15 ★</small><h2>${choose?'Choose a level':'Paused'}</h2>
    <div class="ip-levels">${levels.map(l=>`<a ${l===n?'aria-current="step"':''} href="${url(game,l)}">${l}${star(score(game,l))}</a>`).join('')}</div>
    <button class="ip-main" data-act="resume">${icon('play')} Resume</button>
    <div class="ip-options"><button data-act="retry">Restart</button><a href="#play">Map</a>${soundbar()}</div>`);
  }
  function finish(stars,text){
   if(ended)return;
   ended=true;const id=R.key(game,n);state.game[id]=Math.max(score(game,n),stars);save();
   click(450,1360,.35);
   panel(`<div class="ip-rain" aria-hidden="true">${confetti(25)}</div><small>${config.name} · Level ${n}</small>
    <h2>${levels.every(l=>score(game,l))?'Island complete!':'Level clear!'}</h2>${star(stars)}<p>${text}</p>
    <a class="ip-main" href="${n<5?url(game,n+1):'#play'}">${n<5?'Next level':'Island map'} ${icon('next')}</a>
    <div class="ip-options"><button data-act="retry">Replay</button>${n<5?'<a href="#play">Map</a>':''}</div>
    <details><summary>How AI does this</summary><p>${config.idea}</p><a href="#learn-${config.lesson}-1">Explore the lesson</a></details>`);
  }
  const controls=(action,s,label,extra='')=>{
   $('.ip-controls').innerHTML=`${button('map','grid','Island map')}<button class="ip-main" data-act="${action}">${icon(s)} ${label}</button>${extra||button('retry','retry','Restart')}`;
  };
  function wake(){
   if(!frame&&!paused&&!ended&&active?.tick&&active.running()){
    last=performance.now();frame=requestAnimationFrame(tick);
   }
  }
  function begin(){
   ended=false;if(modal.open)unpause();
   const field=$('.ip-field');field.innerHTML='';$('.ip-info').textContent='';
   active=({rail,grove,works})[game]({field,n,$,finish,controls,calm:reduced,
    info:v=>{$('.ip-info').textContent=v},count:v=>{$('.ip-count').innerHTML=v}});
   last=performance.now();wake();
  }
  const act=(k,b)=>{
   if(k==='sound'||k==='music')return audioToggle(k);
   if(map)return;
   if(k==='map'){location.hash='play';return}
   if(k==='retry'){click();begin();return}
   if(k==='resume')return unpause();
   if(paused||ended)return;
   if(k==='pause'||k==='levels')menu(k==='levels');
   else {active.action(k,b);wake()}
  };
  on(root,'click',e=>{
   unlock();const b=e.target.closest('[data-act]');
   if(b)act(b.dataset.act,b);
   const a=e.target.closest('.ip-levels a');
   if(a?.hash===location.hash){e.preventDefault();begin()}
  });
  on(modal,'cancel',e=>{e.preventDefault();if(ended)location.hash='play';else unpause()});
  on(document,'visibilitychange',()=>{
   if(document.hidden){music?.pause();if(!paused&&!map)menu(false)}
   else if(!paused)unlock();
  });
  on(window,'keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||modal.open)return;
   if(e.key==='Escape'){if(map)location.hash='home';else menu(false);return}
   if(!map&&active?.key?.(e)){e.preventDefault();unlock();wake()}
  });
  function tick(t){
   frame=0;
   if(paused||ended||document.hidden)return;
   active.tick(Math.min(80,Math.max(0,t-last)));
   last=t;
   if(!paused&&!ended&&active.running())frame=requestAnimationFrame(tick);
  }
  if(!map)begin();
  if(song)unlock();
  dispose=()=>{cancelAnimationFrame(frame);ctl.abort();if(modal.open)modal.close()};
 }
 function rail({field,n,$,finish,controls,info,count,calm}){
  const cars=R.train(n),speed=[0,2800,2050,2240,1570,1250][n]*(calm?1.5:1);
  let lane=1-cars[0].side,index=0,misses=0,phase='ready',time=0,locked=0,brakes=2;
  const sign=side=>icon(side?'moon':'star');
  field.innerHTML=`<button data-act="flip" class="ip-junction" aria-label="Switch track">${icon('turn')}</button>
   <div class="ip-train"></div><div class="ip-tail"></div><div class="ip-delivery"></div>`;
  const train=$('.ip-train'),tail=$('.ip-tail'),junction=$('.ip-junction'),notice=$('.ip-delivery');
  function turn(){
   junction.classList.toggle('right',!!lane);
   junction.setAttribute('aria-label','Switch track. Now pointing '+(lane?'right to the moon':'left to the star'));
  }
  function cargo(car){
   return car?`<div class="ip-wagon paint-${car.paint}">${sign(car.side)}</div>${bot('driver')}`:'';
  }
  function setup(){
   const car=cars[index];train.innerHTML=cargo(car);tail.innerHTML=cargo(cars[index+1]);
   train.setAttribute('role','img');train.setAttribute('aria-label',car.side?'Moon cargo':'Star cargo');
   count(`${icon('star')} ${index} / ${cars.length}`);notice.innerHTML='';
  }
  function pos(el,x,y,scale,angle=0){
   el.style.left=x+'%';el.style.top=y+'%';
   el.style.transform=`translate(-50%,-53%) rotate(${angle}deg) scale(${scale})`;
  }
  function draw(){
   const exiting=phase==='out'||phase==='wrong';
   const u=exiting?Math.min(1,time/760):0;
   if(exiting){
    const side=locked?1:-1;
    pos(train,50.5+side*31.7*(1-(1-u)**2),43.6-17*u*u, .84-.23*u,calm?0:side*30*Math.sin(Math.PI*u));
    train.style.opacity=phase==='wrong'?1:Math.min(1,(1-u)*7);
   }else{
    const t=phase==='in'?Math.min(1,time/speed):0;
    pos(train,46.7+t*3.8,65.8-t*22.2,1.08-.24*t);
    train.style.opacity=1;
   }
   pos(tail,44+u*2.7,77.8-12*u,.58+u*.5);
  }
  function hud(){
   const holding=phase==='wrong';
   controls(holding?'rescue':'flip',holding?'undo':'turn',holding?'Try again':'Tap to switch',
    button('brake','bolt','Slow this train',brakes===0||holding||slow||phase==='out'?'disabled':'') );
   const b=$('[data-act=brake]');b.insertAdjacentHTML('beforeend',`<small>${brakes}</small>`);
   info(holding?'Wrong station! Match the symbol.':n>=3?'Match the symbol, ignore the paint':'Match each crate to its station');
  }
  let slow=false;
  function action(k){
   if((k==='rescue'||k==='flip')&&phase==='wrong'){
    phase='ready';time=0;lane=locked;setup();hud();turn();draw();if(k==='rescue')return;
   }
   if(phase==='wrong')return;
   if(k==='brake'&&brakes&&!slow&&phase!=='out'){
    brakes--;slow=true;hud();info('Slow motion');click(500,120,.25);return;
   }
   if(k!=='flip')return;
   lane=1-lane;turn();click();
   if(phase==='ready'){phase='in';time=0}
  }
  function tick(dt){
   if(phase==='ready'||phase==='wrong')return;
   time+=dt*(slow&&phase==='in'?.35:1);
   if(phase==='in'&&time>=speed){
    locked=lane;phase='out';time=0;slow=false;hud();
   }else if(phase==='out'&&time>=760){
    if(locked!==cars[index].side){
     phase='wrong';misses++;click(290,85,.29);hud();draw();return;
    }
    click(590,990,.14);index++;
    if(index===cars.length){
     count(`${icon('star')} ${index} / ${index}`);
     finish(Math.max(1,3-misses),`${index} delivered · ${misses} rerouted`);return;
    }
    phase='in';time=0;setup();hud();
    notice.innerHTML=`<span style="left:${locked?82:18}%">+1</span>`;
   }
   draw();
  }
  turn();setup();draw();hud();
  return {tick,action,running:()=>phase==='in'||phase==='out',key:e=>{
   if(e.key===' '&&(!e.target.matches('button'))){action(phase==='wrong'?'rescue':'flip');return true}
   if(['ArrowLeft','ArrowRight'].includes(e.key)){if(lane!==Number(e.key==='ArrowRight'))action('flip');return true}
  }};
 }
 const position=i=>`left:${(i%5)*20+10}%;top:${Math.floor(i/5)*20+10}%`;
 function grove({field,n,finish,controls,info,count}){
  const {board,trail}=R.grove(n,n>1&&Math.random()<.5);
  const total=board.split('B').length-1;
  let resets=0,undos=0;
  field.innerHTML=`<div class="ip-board ip-pond">${[...board].map((v,i)=>v==='.'?'':`<button class="ip-pad" data-act="hop" data-i="${i}" style="${position(i)}"></button>`).join('')}<span class="ip-rider">${bot('scout')}</span></div>`;
  const rider=field.querySelector('.ip-rider'),pads=field.querySelectorAll('.ip-pad');
  const has=c=>trail.some(i=>board[i]===c);
  function draw(){
   const at=trail.at(-1),options=R.hops({board,trail}),found=trail.filter(i=>board[i]==='B').length;
   count(`${bot('tiny')}${found} / ${total}`);
   const locked=board.includes('K')&&!has('K'),closed=found<total||locked;
   pads.forEach(b=>{
    const i=+b.dataset.i,v=board[i],gone=trail.includes(i)&&i!==at;
    b.className='ip-pad'+(gone?' sunk':'')+(options.includes(i)?' near':'')+(i===at?' here':'')+(v==='E'?' portal':'');
    b.disabled=gone||i===at;
    const thing=v==='B'?'Robot':v==='K'?'Key':v==='G'&&locked?'Gate':v==='E'?'Portal':'Stone';
    b.setAttribute('aria-label',thing+', row '+(Math.floor(i/5)+1)+' column '+(i%5+1));
    b.innerHTML=gone||i===at?'':v==='B'?bot('friend'):v==='K'?icon('key'):v==='G'&&locked?icon('lock'):v==='E'?icon(closed?'lock':'flag'):'';
   });
   rider.style.cssText=position(at);
   if(trail.length>1)rider.animate?.(matchMedia('(prefers-reduced-motion: reduce)').matches?[]:[{marginTop:'0'},{marginTop:'-6%'},{marginTop:'0'}],{duration:220});
   info(!options.length?'No way out. Undo a hop.':locked?'Find the key and rescue every bot':found===total?'Reach the glowing portal!':'Hop to each bot before the stones sink');
   controls('undo','undo','Undo hop',button('reset','retry','Reset stones'));
   field.parentElement.querySelector('[data-act=undo]').disabled=trail.length===1;
  }
  function move(i){
   if(!R.hops({board,trail}).includes(i)){
    click(220,120);
    info(board[i]==='G'&&!has('K')?'Find the golden key first':board[i]==='E'?'Bring all bots and keys to the portal':'Hop one stone sideways, up or down');
    return;
   }
   trail.push(i);draw();click(380,board[i]==='B'?1150:670,.17);
   if(board[i]==='E')finish(Math.max(1,3-Number(undos>0)-Number(resets>0||undos>3)),`${total} rescued · ${trail.length-1} hops · ${undos} undos`);
  }
  function action(k,b){
   if(k==='hop')move(+b.dataset.i);
   if(k==='undo'&&trail.length>1){trail.pop();undos++;draw();click()}
   if(k==='reset'){trail.splice(1);resets++;draw();click()}
  }
  draw();
  return {action,key:e=>{
   if(e.key==='Backspace'){action('undo');return true}
   const d=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);
   if(d<0)return;move(R.neighbour(trail.at(-1),d));return true;
  }};
 }
 function works({field,n,finish,controls,info,count}){
  const model=R.factory(n),{start,exit,belts,stations}=model;
  const colours=['#ff9650','#46dce7','#d3a6ff','#ffe074','#b6ef83'];
  let trace=null,time=0,index=0,trials=0,rotations=0,previous=-1,lastBelt=start;
  const chip=j=>`<span class="ip-number" style="--tone:${colours[j]}">${j+1}</span>`;
  field.innerHTML=`<div class="ip-recipe">${bot('tiny')}${stations.map((_,j)=>icon('next')+chip(j)).join('')}${icon('next')}${icon('flag')}</div>
    <div class="ip-board ip-floor">${belts.map((d,i)=>{
     const m=stations.indexOf(i);
     if(i===exit)return `<span class="ip-belt ip-exit" style="${position(i)}">${icon('flag')}</span>`;
     if(d===null)return `<span class="ip-hole" style="${position(i)}"></span>`;
     return `<button data-act="rotate" data-i="${i}" style="${position(i)}" class="ip-belt ${i===start?'ip-start':''}" ${i===start?'disabled':''}>${icon('arrow')}${m>=0?chip(m):''}</button>`;
    }).join('')}<span class="ip-rider">${bot('builder')}</span></div>`;
  const rider=field.querySelector('.ip-rider'),pieces=field.querySelectorAll('button.ip-belt');
  function draw(){
   pieces.forEach(b=>{
    const i=+b.dataset.i,d=belts[i],m=stations.indexOf(i);
    b.style.setProperty('--direction',d*90+'deg');
    if(i===start)b.dataset.dir=d;
    b.setAttribute('aria-label',(m<0?'Belt':'Machine '+(m+1))+' pointing '+['up','right','down','left'][d]+', row '+(Math.floor(i/5)+1)+' column '+(i%5+1));
    b.disabled=i===start||!!trace;
    b.classList.remove('ip-fault','ip-done');
   });
   rider.style.cssText=position(start);rider.firstChild.className='ip-bot builder';rider.firstChild.style.removeProperty('--shell');
   count(`${icon('turn')} ${rotations}`);
   controls(trace?'stop':'run',trace?'undo':'play',trace?'Stop':'Run line');
  }
  function action(k,b){
   if(k==='rotate'&&!trace){
    const i=+b.dataset.i;if(i===start)return;
    belts[i]=(belts[i]+1)%4;rotations++;draw();click(520,270);
    info('Pass '+stations.map((_,j)=>j+1).join(' → ')+' then reach the flag');
   }else if(k==='run'&&!trace){
    trace=R.run(model);index=0;time=0;previous=-1;trials++;draw();info('Assembly in progress');click();
   }else if(k==='stop'&&trace){trace=null;draw();info('Tap a belt to rotate it')}
  }
  function tick(dt){
   if(!trace)return;
   time+=dt;if(time<310)return;time=0;
   const step=trace.steps[index++];
   if(step){
    const {i,built}=step;previous=i;if(i!==exit)lastBelt=i;
    rider.style.cssText=position(i);
    field.querySelector(`[data-i="${i}"]`)?.classList.add('ip-done');
    if(stations.includes(i)){
     rider.firstChild.className='ip-bot builder built';
     rider.firstChild.style.setProperty('--shell',colours[built-1]||'#ff9650');
     click(430,850,.16);
    }
    return;
   }
   if(trace.result==='shipped'){
    finish(Math.max(1,3-Number(trials>1)-Number(trials>3)),`Robot shipped · ${rotations} turns · ${trials} run${trials===1?'':'s'}`);return;
   }
   const msg={edge:'Off the belt! Turn the red arrow.',loop:'Going in circles. Break the loop.',missing:'Skipped a machine. Follow the numbers.',order:'Wrong order. Follow the numbers.'};
   rider.style.cssText=position(start);info(msg[trace.result]);click(230,90,.28);trace=null;
   pieces.forEach(b=>b.disabled=+b.dataset.i===start);
   if(previous===exit)previous=lastBelt;
   field.querySelector(`[data-i="${previous}"]`)?.classList.add('ip-fault');
   controls('run','play','Run again');
  }
  draw();info('Tap belts to turn them. Follow the numbers.');
  return {action,tick,running:()=>!!trace};
 }
 return {open,close,has:g=>games.includes(g)};
})();
