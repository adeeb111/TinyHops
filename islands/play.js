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
  pin:'M9 3H15L14 10 18 14H6L10 10ZM12 14V21',squash:'M4 3H20M4 21H20M12 5V10M9 8 12 11 15 8M12 19V14M9 16 12 13 15 16',down:'M12 3V20M5 13 12 20 19 13',notes:'M5 3H19V21H5ZM9 3V21M12 8H16M12 12H16',
  help:'M8.500 8.500A3.600 3.600 0 1 1 13.300 12Q12 12.600 12 14.500 M12 19V19.200',
  flag:'M5 21V3H19L16 8 19 13H5',bolt:'M14 2 4 14H11L10 22 20 9H13Z'
 };
 const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" class="ip-icon ip-${k}"><path d="${paths[k]}" fill="${['star','moon','play','pause','bolt'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${['star','moon','play','pause','bolt'].includes(k)?1:2.6}"/></svg>`;
 const button=(id,s,title,attr='')=>`<button type="button" class="ip-round" data-act="${id}" aria-label="${title}" title="${title}" ${attr}>${icon(s)}</button>`;
 const star=n=>`<span class="ip-stars" aria-label="${n} stars">${[1,2,3].map(v=>`<i class="${n>=v?'lit':''}">${icon('star')}</i>`).join('')}</span>`;
 const bot=(type='')=>`<span aria-hidden="true" class="ip-bot ${type}">${PictureBook.robot()}</span>`;
 const hand='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 14V4a2 2 0 0 1 4 0v5.500a2 2 0 0 1 4 .5a2 2 0 0 1 4 1a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.9-6-2.300l-3.600-3.600a2 2 0 0 1 2.800-2.800Z" fill="#fff5d5" stroke="#103149" stroke-width="1.600" stroke-linejoin="round"/></svg>';
 // The rules as moving pictures. A card opens the first time a rule matters; the ? opens it again.
 const mini=matchMedia('(prefers-reduced-motion: reduce)');
 const pic=(b,box='0 0 260 150')=>`<svg class="ip-demo" viewBox="${box}" aria-hidden="true">${b}</svg>`;
 const at=(x,y,b)=>`<g transform="translate(${x} ${y})">${b}</g>`;
 const move=(path,times,dur,points)=>mini.matches?'':`<animateMotion path="${path}" keyPoints="${points}" keyTimes="${times}" calcMode="linear" dur="${dur}s" repeatCount="indefinite"/>`;
 const vary=(name,values,times,dur,mode='linear')=>mini.matches?'':`<animate attributeName="${name}" values="${values}" keyTimes="${times}" calcMode="${mode}" dur="${dur}s" repeatCount="indefinite"/>`;
 const shift=(type,values,times,dur)=>mini.matches?'':`<animateTransform attributeName="transform" type="${type}" values="${values}" keyTimes="${times}" dur="${dur}s" repeatCount="indefinite"/>`;
 const glyph=(k,x,y,z,c)=>`<path transform="translate(${x-z/2} ${y-z/2}) scale(${z/24})" d="${paths[k]}" fill="${['star','moon'].includes(k)?c:'none'}" stroke="${c}" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/>`;
 const tint=['#ffb21f','#9450ee'];
 const crate=(paint,side)=>`<rect x="-14" y="-14" width="28" height="28" rx="7" fill="${tint[paint]}" stroke="#fff7d9" stroke-width="2"/>${glyph(side?'moon':'star',0,0,17,'#fff')}`;
 const house=(x,y,side)=>at(x,y,`<rect x="-21" y="-6" width="42" height="28" rx="4" fill="#f3dfba"/><path d="M-10 22V10Q0 -2 10 10V22Z" fill="#143249"/><path d="M-28 -4 0 -28 28 -4Z" fill="${tint[side]}" stroke="${tint[side]}" stroke-width="5" stroke-linejoin="round"/>${glyph(side?'moon':'star',0,-12,13,'#fff')}`);
 const robot=c=>`<g transform="translate(0 14) scale(.49)" style="--metal:${c==='#a6fbff'?myRobot().c:c}">${pipArt()}</g>`;
 const point=(x,y,extra='')=>at(x,y,`<g><g transform="translate(-8 -2) scale(1.500)">${hand.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>${extra}</g>`);
 const stone=(x,b='',extra='')=>at(x,96,`<g><ellipse cy="5" rx="25" ry="13" fill="#4f5947"/><ellipse rx="25" ry="13" fill="#7fbf4c"/>${b}${extra}</g>`);
 const tile=(x,b)=>at(x,92,`<rect x="-25" y="-25" width="50" height="50" rx="9" fill="#35536d" stroke="#8fb2c2" stroke-width="1.500"/>${b}`);
 const arrow='<path d="M-12 0H12M4 -8 12 0 4 8" fill="none" stroke="#fff5d5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
 const show={
  rail1:()=>pic(`<path d="M130 150V94" class="r"/><path d="M130 94Q124 70 46 68" class="r"/><path d="M130 94Q136 70 214 68" class="r"/>
   <path d="M130 94Q136 70 214 68" class="on">${vary('opacity','0;1;0;0','0;.17;.62;1',6,'discrete')}</path><path d="M130 94Q124 70 46 68" class="on" opacity="${mini.matches?0:1}">${vary('opacity','1;0;1;1','0;.17;.62;1',6,'discrete')}</path>
   ${house(40,42,0)}${house(220,42,1)}
   <g ${mini.matches?'transform="translate(172 72)"':''}>${crate(1,1)}${move('M130 150V94Q136 70 206 68','0;.17;.38;1',6,'0;.38;1;1')}${vary('opacity','1;1;0;0','0;.36;.4;1',6)}</g>
   ${mini.matches?'':`<g>${crate(0,0)}${move('M130 172V94Q124 70 54 68','0;.42;.63;.87;1',6,'0;0;.46;1;1')}${vary('opacity','0;0;1;1;0;0','0;.42;.44;.85;.89;1',6)}</g>`}
   <circle cx="130" cy="97" r="14" fill="#143249" stroke="#fcb743" stroke-width="4"/>
   ${point(134,102,shift('translate','0 14;0 14;0 0;0 14;0 14;0 0;0 14;0 14','0;.1;.16;.24;.54;.61;.7;1',6))}`),
  rail3:()=>pic(`${house(206,72,0)}${at(54,76,crate(1,0))}<path d="M86 76H150M140 66 150 76 140 86" class="go"/>`,'20 30 220 80'),
  rail4:()=>pic(`${at(54,76,'<rect x="-16" y="-16" width="32" height="32" rx="8" fill="#8d6a45" stroke="#e8c892" stroke-width="2"/><text y="7" text-anchor="middle" fill="#fff5d5" font-size="20" font-weight="900">?</text>')}<path d="M88 76H152M142 66 152 76 142 86" class="go"/>${at(196,76,crate(0,1))}`,'20 36 220 80'),
  grove1:()=>pic(`${stone(34,'',vary('opacity','1;1;.12;.12','0;.2;.28;1',5))}${stone(98,'',vary('opacity','1;1;.12;.12','0;.4;.48;1',5))}${stone(162,`<g>${at(0,-14,robot('#ffbf32'))}${vary('opacity','1;1;0;0','0;.42;.45;1',5)}</g>`,vary('opacity','1;1;.12;.12','0;.6;.68;1',5))}
   ${at(226,96,'<ellipse cy="4" rx="25" ry="13" fill="#0b6b62"/><ellipse rx="25" ry="13" fill="#2fe3a4" stroke="#fbdb77" stroke-width="4"/>')}
   <g ${mini.matches?'transform="translate(98 80)"':''}>${robot('#a6fbff')}${move('M34 80Q66 30 98 80Q130 30 162 80Q194 30 226 80','0;.14;.24;.34;.44;.54;.64;1',5,'0;0;.333;.333;.667;.667;1;1')}</g>`),
  grove3:()=>pic(`${stone(62,glyph('key',0,-12,30,'#ffdd48'))}<path d="M104 90H150M140 80 150 90 140 100" class="go"/>${stone(200,glyph('lock',0,-12,30,'#fffbe4'))}`,'20 48 220 80'),
  grove4:()=>pic('<g transform="translate(130 96)"><ellipse cy="14" rx="40" ry="20" fill="#4f5947"/><ellipse rx="40" ry="20" fill="#7fbf4c"/><circle cx="-9" r="5" fill="#fff5d5"/><circle cx="9" r="5" fill="#fff5d5"/></g><path d="M44 92Q74 34 112 74M104 60 112 74 97 74" class="go"/><path d="M216 92Q186 34 148 74M156 60 148 74 163 74" class="go"/>','20 46 220 90'),
  works1:()=>pic(`${tile(40,arrow)}${tile(100,`<g>${arrow}${shift('rotate','-90;-90;0;0','0;.22;.28;1',5)}</g>`)}${tile(160,arrow+'<circle cx="-19" cy="-19" r="11" fill="#ff9650"/><text x="-19" y="-14" text-anchor="middle" font-size="15" font-weight="900" fill="#0a1d38">1</text>')}${tile(220,glyph('flag',0,0,28,'#76eed7'))}
   <g ${mini.matches?'transform="translate(40 92)"':''}>${robot('#a6fbff')}${move('M40 92H220','0;.42;.86;1',5,'0;0;1;1')}</g>
   ${point(106,100,shift('translate','0 16;0 0;0 16;0 16','0;.2;.32;1',5)+vary('opacity','1;1;0;0','0;.34;.4;1',5))}`),
  school1:()=>pic(`<rect x="96" y="14" width="150" height="104" rx="24" fill="#a6fbff"/><rect x="108" y="26" width="126" height="80" rx="12" fill="#ce3e3a"/><path d="M160 106 234 48V106Z" fill="#ce3e3a"/><path d="M234 26V94Q234 106 222 106L126 26Z" fill="#e2b026"/>
   <g ${mini.matches?'transform="translate(118 74)"':'transform="translate(24 104)"'}><g>${fruitArt({kind:'apple',x:.1,y:.2}).replace('<svg','<svg width="34" height="34"')}${shift('translate','0 0;0 0;94 -30;94 -30','0;.2;.4;1',4)}</g></g>
   <g transform="translate(60 104)"><g>${fruitArt({kind:'banana',x:.9,y:.8}).replace('<svg','<svg width="34" height="34"')}${shift('translate','0 0;0 0;132 -66;132 -66','0;.5;.7;1',4)}</g></g>${point(38,122)}`),
  library1:()=>pic(`<rect x="10" y="10" width="240" height="96" rx="16" fill="#15305f"/>${[[60,40,'bread'],[190,36,'film'],[208,84,'boat']].map(([x,y,k])=>`<g transform="translate(${x-15} ${y-18})">${bookArt(k).replace('<svg','<svg width="30" height="35"')}</g>`).join('')}
   <g ${mini.matches?'transform="translate(150 62)"':''}><circle r="8" fill="#fff3a0"/><circle r="15" fill="#fff3a0" opacity=".3"/>${move('M130 134Q110 90 162 52','0;.12;.4;1',4,'0;0;1;1')}</g><path d="M164 50 182 41" class="on" stroke-width="4">${vary('opacity','0;1;1','0;.42;1',4,'discrete')}</path>${at(130,130,robot('#a6fbff'))}`),
  library2:()=>pic(`${word(66,64,'movie','#ffe27a')}${go(104,59,150,59)}${word(192,64,'film','#ffe27a')}`,'20 20 220 80'),
  library3:()=>pic(`<g transform="translate(34 24)">${bookArt('town').replace('<svg','<svg width="56" height="66"')}</g>${go(104,58,136,58)}${['swim','bread','film'].map((k,i)=>`<g transform="translate(${148+i*30} 40)">${bookArt(k).replace('<svg','<svg width="28" height="33"')}</g>`).join('')}`,'20 14 228 88'),
  library4:()=>pic(`<g transform="translate(60 24)">${bookArt('bread').replace('<svg','<svg width="52" height="60"')}</g><g transform="translate(150 24)" opacity=".5">${bookArt('bread').replace('<svg','<svg width="52" height="60"')}</g>${word(87,100,'2026','#b6f08a')}${word(177,100,'2011','#ff9c84')}`,'20 18 220 90'),
  library5:()=>pic(`${at(80,62,robot('#a6fbff'))}<path d="M112 34H214Q222 34 222 42V74Q222 82 214 82H124L108 92 112 78Z" fill="#fff8e2"/>${word(168,63,'I can’t find it','#133550')}`,'20 20 220 80'),
  backpack1:()=>pic(`<g transform="translate(75 4)">${bagArt.replace('<svg','<svg width="110" height="119"')}</g><rect x="100" y="37" width="60" height="42" fill="#20253d"/>
   <g><rect x="104" y="62" width="52" height="15" rx="4" fill="#ffd766"/>${shift('translate','0 0;0 0;0 62;0 62','0;.4;.62;1',4)}${vary('opacity','1;1;0;0','0;.55;.66;1',4)}</g><g><rect x="104" y="43" width="52" height="15" rx="4" fill="#f4e7c8"/>${shift('translate','0 0;0 0;0 19;0 19','0;.42;.52;1',4)}</g>
   <g>${mini.matches?'':'<rect x="104" y="-22" width="52" height="15" rx="4" fill="#9fd8ff"/>'}${shift('translate','0 0;0 0;0 65;0 65','0;.2;.44;1',4)}</g>`),
  backpack2:()=>pic(`<rect x="60" y="48" width="140" height="42" rx="9" fill="#ffd766"/>${glyph('pin',178,56,30,'#c23b22')}<path d="M78 64H140M78 76H122" stroke="#7a5410" stroke-width="5" stroke-linecap="round"/>`,'20 24 220 86'),
  backpack3:()=>pic(`<rect x="30" y="34" width="86" height="66" rx="9" fill="#ffd766"/><path d="M44 48H102M44 60H98M44 72H102M44 84H80" stroke="#7a5410" stroke-width="5" stroke-linecap="round"/>${go(126,67,152,67)}<rect x="162" y="56" width="76" height="22" rx="6" fill="#ffd766"/><path d="M174 67H222" stroke="#7a5410" stroke-width="5" stroke-linecap="round"/>`,'20 24 228 86'),
  backpack4:()=>pic(`<g transform="translate(40 30)">${bagArt.replace('<svg','<svg width="66" height="72"')}</g>${go(116,67,146,67)}<rect x="160" y="30" width="62" height="74" rx="6" fill="#fff8e2"/><rect x="160" y="30" width="10" height="74" fill="#c23b22"/><path d="M180 50H212M180 66H212M180 82H204" stroke="#8a7a5a" stroke-width="4" stroke-linecap="round"/>`,'20 24 220 86'),
  backpack5:()=>pic([['close',60],['pin',107],['squash',154],['notes',201]].map(([g,x])=>`<circle cx="${x}" cy="66" r="20" fill="#ffc445"/>${glyph(g,x,66,22,'#133550')}`).join(''),'20 24 220 86'),
  school3:()=>pic(`<rect x="60" y="34" width="140" height="70" rx="14" fill="#ce3e3a"/><circle cx="130" cy="69" r="27" fill="#e2b026"/><g transform="translate(112 51)">${fruitArt({kind:'apple',x:.1,y:.2}).replace('<svg','<svg width="36" height="36"')}</g>`,'20 30 220 80'),
  school5:()=>pic(`<g transform="translate(46 50)">${fruitArt({kind:'lime',x:.5,y:.2}).replace('<svg','<svg width="44" height="44"')}</g><path d="M100 72H146M136 62 146 72 136 82" class="go"/>${at(192,72,robot('#a6fbff'))}<text x="222" y="62" font-size="28" font-weight="900" fill="#ffd84d">?</text>`,'20 30 220 80'),
  works3:()=>pic(tile(130,arrow+[[-17,-17],[17,-17],[-17,17],[17,17]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fcb743" stroke="#7b4a12"/>`).join('')),'20 52 220 80')
 };
 // The same job in an AI, drawn next to what the player just did.
 const word=(x,y,t,c='#fff5d5')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="700" fill="${c}">${t}</text>`;
 const box=(x,t,on)=>`<rect x="${x-34}" y="28" width="68" height="34" rx="10" fill="${on?'#ffb42d':'#35536d'}"/>${word(x,50,t,on?'#133550':'#fff5d5')}`;
 const go=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}M${X-6} ${Y-5}L${X} ${Y}L${X-6} ${Y+5}" class="go" stroke-width="3"/>`;
 const same={
  backpack:()=>pic(`${box(44,'long chat')}${go(82,45,92,45)}${box(130,'window')}${go(168,45,178,45)}${box(216,'answer',1)}`,'0 0 260 90'),
  library:()=>pic(`${box(44,'question')}${go(82,45,92,45)}${box(130,'find page')}${go(168,45,178,45)}${box(216,'answer',1)}`,'0 0 260 90'),
  school:()=>pic(`${box(44,'examples')}${go(82,45,92,45)}${box(130,'compare')}${go(168,45,178,45)}${box(216,'answer',1)}`,'0 0 260 90'),
  rail:()=>pic(`<rect x="16" y="32" width="44" height="30" rx="5" fill="#fff5d5"/><path d="M18 35 38 50 58 35" fill="none" stroke="#103149" stroke-width="3"/>${word(38,80,'mail')}${go(68,47,92,47)}<circle cx="122" cy="47" r="22" fill="#ffb42d"/>${word(122,52,'AI','#133550')}${go(150,40,178,28)}${go(150,54,178,68)}${word(214,32,'inbox','#ffe27a')}${word(214,75,'spam','#d9b8ff')}`,'0 0 260 94'),
  grove:()=>pic(`<path d="M30 66 82 66 82 28 134 28 134 66 186 66 230 36" fill="none" stroke="#ffb42d" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M82 66H112M134 28H164" fill="none" stroke="#7d97a5" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>${at(30,66,robot('#a6fbff'))}${glyph('flag',234,24,24,'#76eed7')}`,'0 0 260 94'),
  works:()=>pic(`${box(44,'find')}${go(82,45,92,45)}${box(130,'read')}${go(168,45,178,45)}${box(216,'answer',1)}`,'0 0 260 90')
 };
 const how={
  backpack:[[1,'Mind the bag','Everything your robot hears goes into its bag. When the bag is full, the oldest note falls out. Throw out chatter, so the important notes stay.'],
   [2,'Two pins','You can’t throw out now. Pin a note and it never falls out.'],
   [3,'Squash it','Squash a long note to make it small. But look what is left of it.'],
   [4,'The notebook','Move a note to the notebook and it takes no room in the bag.'],
   [5,'All your tools','Every tool, but only a few of each. Pick one, then tap a note.']],
  library:[[1,'Fill the library','Visitors ask questions. Your robot looks for a page before it answers. Put the right books on the shelf, then open the doors.'],
   [2,'Two ways to search','It can look for the same words, or for the same meaning. Try both.'],
   [3,'Cut the book','A thick book has to be cut into pages. Find the size that works.'],
   [4,'Old pages','Some books are out of date. Look at the year, and tap one to take it out.'],
   [5,'Not in here','Some answers are in no book. Choose when your robot may use a page.']],
  school:[[1,'Teach it fruit','Tap fruit to put it in the robot’s head. Then let it try with new fruit it has never seen.'],
   [3,'Wrong labels','Somebody taught it badly. Tap a fruit in its head to take it out.'],
   [5,'I’m not sure','Strange fruit is coming. Choose how sure it must be before it answers.']],
  rail:[[1,'Sort the crates','A star crate goes to the star house, a moon crate to the moon house. Tap the round switch to turn the track.'],
   [3,'Somebody painted the crates','The colour can be wrong now. Look at the shape on the crate.'],
   [4,'Covered crates','Some crates show their shape late. Watch, then turn the track.']],
  grove:[[1,'Rescue the robots','Tap a stone to hop. Pick up every yellow robot, then go to the green portal. A stone sinks when you leave it, so plan your way.'],
   [3,'A locked gate','Fetch the key first. Then you can step on the gate.',[3,5]],
   [4,'Thick stones','A stone with two dots carries you twice.']],
  works:[[1,'Build the robot','The robot rides the belts. Tap a belt to turn it. Lead the robot past every number in order, then to the flag, and press Start.'],
   [3,'Bolted belts','A belt with bolts can’t be turned. Build your line around it.']]
 };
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
 // A chapter for each game. Progress comes from the same save as the lessons.
 function progress(state){
  const score=(id,l)=>Math.min(3,state.game[R.key(id,l)]||0);
  const total=id=>levels.reduce((s,l)=>s+score(id,l),0);
  const cleared=id=>levels.filter(l=>score(id,l)).length;
  const stars=games.reduce((s,id)=>s+total(id),0);
  const count=games.reduce((s,id)=>s+cleared(id),0);
  const resume=id=>levels.find(l=>!score(id,l))||1;
  return {score,total,cleared,stars,count,resume}
 }
 const stories={
  rail:['Which way home?','A faster train','Trust the shape','Under the cover','The last delivery'],
  grove:['A path across the pond','No turning back','The missing key','Two trips left','The last rescue'],
  works:['A route for Pip','One stop at a time','Bolted in place','Break the loop','The final assembly'],
  school:['The first apple','A bigger basket','A label mix-up','Close neighbours','A strange new fruit'],
  library:['Open the library','A different word','Where to cut','Yesterday’s news','When the shelf is silent'],
  backpack:['A note for the trip','Two precious pins','A shorter message','A spare notebook','Pack for the journey']
 };
 const url=(id,l)=>'#play-'+id+'-'+l;
 function open(root,game,n,state,save){
  const ctl=new AbortController(),on=(e,k,f)=>e.addEventListener(k,f,{signal:ctl.signal});
  let frame=0,paused=false,ended=false,active=null,last=0,focus=null;
  const $=q=>root.querySelector(q),{score,total,cleared,stars,count,resume}=progress(state);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const confetti=(amount=16)=>Array.from({length:amount},(_,i)=>`<i style="--k:${i};--x:${Math.random()*100}%;--d:${Math.random()*3}s"></i>`).join('');
  const config=R.games[game],map=!config,room=game==='robot',base='play';
  const soundbar=()=>`<div class="ip-audio">${button('sound',fx?'sound':'muted','Sound effects',`aria-pressed="${fx}"`)}${button('music','music','Music',`aria-pressed="${song}"`)}</div>`;
  const me=myRobot(),titleFor=(id,level)=>stories[id][level-1].replace('Pip',()=>me.n);
  const chapter=map?'':titleFor(game,n);
  const currentRule=config&&how[game].filter(([level,,,only])=>level<=n&&(!only||only.includes(n))).at(-1);
  function lobby(){
   const list=games.filter(id=>!room||R.games[id].robot);
   let recent;
   try{recent=localStorage.getItem('hops-last-game')}catch{}
   const next=list.includes(recent)&&cleared(recent)<5?recent:list.find(id=>cleared(id)<5)||list[0];
   const nextLevel=resume(next),again=list.every(id=>cleared(id)===5);
   const title=room?me.n:'Play';
   const meta=room?'Your robot':`${count} of 30 levels · ${stars} of 90 stars`;
   const lead=room?'Teach me to spot patterns, find answers and remember what matters.':`${R.games[next].name} · ${titleFor(next,nextLevel)}`;
   const actions=`<a class="wing-primary" href="${url(next,nextLevel)}">${again?'Play again':cleared(next)?'Continue':'Play now'} ${IC('arrow-right')}</a>${room?'<button class="edit-pip" data-act="edit">Customize</button>':`<a href="#play-robot">Your robot ${IC('arrow-right')}</a>`}`;
   const cards=list.map(id=>{
    const g=R.games[id],k=total(id);
    return `<a class="game-card" href="${url(id,resume(id))}">
     <span class="game-view view-${id}"><small>${icon('star')} ${k} / 15</small></span>
     <span class="game-name"><strong>${g.name}</strong><span>${g.job}</span>
     <span class="level-trail" aria-label="${cleared(id)} of 5 levels complete">${levels.map(l=>`<i class="${score(id,l)?'earned':''}"></i>`).join('')}</span></span></a>`
   }).join('');
   return `<div class="wing play-hub">
    ${Quest.cover(room?'den':'games',meta,title,lead,actions)}
    <div class="wing-row"><h2>${room?'Robot skills':'Six adventures'}</h2>${soundbar()}</div>
    <div class="game-shelf">${cards}</div>
    <div class="study-links"><a href="#play-labs">${IC('flask-conical')} Labs</a><a href="#play-labs-projects">${IC('hammer')} Final projects</a><a href="#you">${IC('route')} Your progress</a></div>
    <dialog class="ip-modal"></dialog></div>`
  }
  function enter(){
   if(map){root.innerHTML=lobby();$('h1').focus({preventScroll:true});return}
   document.body.classList.add('island-play');
   try{localStorage.setItem('hops-last-game',game)}catch{}
   root.innerHTML=`<div class="ip-shell play-book ip-${game}">
    <div class="game-strip">
     <a href="#play">${IC('arrow-left')} Play</a>
     <button data-act="levels" class="ip-title" aria-label="Level ${n} of 5. Choose a level"><small>Level ${n}</small> ${icon('down')}</button>
     <button data-act="read">Read</button>
    </div>
    <div class="game-steps">${levels.map(l=>`<a aria-label="Level ${l}" href="${url(game,l)}" ${l===n?'aria-current="step"':''} class="${score(game,l)?'earned':''}"></a>`).join('')}</div>
    <div class="game-chapter"><div><small>${config.name}</small><h1 tabindex="-1">${chapter}</h1></div>
     <div class="ip-count" role="status"></div>${button('pause','pause','Pause')}</div>
    <div class="ip-scene ${n===5?'ip-dusk':''}" role="region" aria-label="${config.name} level ${n}">
     <div class="ip-sky" aria-hidden="true">${confetti()}</div>
     <div class="ip-field"></div>
     <div class="game-guidance">
      <div class="game-voice">${PictureBook.robot()}<div class="ip-info" aria-live="polite"></div></div>
      <div class="ip-controls"></div>
      <div class="game-aside"><h2>${config.job}</h2><p>${currentRule[2]}</p><button data-act="read">${IC('book-open-check')} Read the explanation</button></div>
     </div>
    </div><dialog class="ip-modal"></dialog></div>`;
   $('h1').focus({preventScroll:true})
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
   paused=true;$('.ip-scene')?.classList.add('ip-frozen');
   modal.innerHTML=content;
   modal.setAttribute('aria-label',modal.querySelector('h2')?.textContent||'Game');
   if(!modal.open)modal.showModal();
   modal.querySelector('button,a')?.focus({preventScroll:true});modal.scrollTop=0;
  }
  function unpause(){
   modal.close();modal.innerHTML='';paused=false;last=performance.now();
   $('.ip-scene')?.classList.remove('ip-frozen');
   if(focus?.isConnected)focus.focus({preventScroll:true});wake();
  }
  function menu(choose){
   if(map||ended)return;
   panel(`<small>${config.name} · ${total(game)} / 15 ★</small><h2>${choose?'Choose a level':'Paused'}</h2>
    <div class="ip-levels">${levels.map(l=>`<a ${l===n?'aria-current="step"':''} href="${url(game,l)}">${l}${star(score(game,l))}</a>`).join('')}</div>
    <button class="ip-main" data-act="resume">${icon('play')} Resume</button>
    <div class="ip-options"><button data-act="retry">Restart</button><a href="#${base}">All games</a>${soundbar()}</div>`);
  }
  // Rules of this level that the player hasn't seen; all of them when asked with ?
  function teach(all){
   const list=how[game].filter(([l,,,only])=>l<=n&&(!only||only.includes(n))&&(all||!get('how-'+game+l)));
   if(!list.length)return;
   list.forEach(([l])=>{try{localStorage.setItem('hops-how-'+game+l,'1')}catch{}});
   const [first,...more]=list;
   panel(`<small>${config.name} · Level ${n}</small><h2 class="ip-rule">${first[1]}</h2>${show[game+first[0]]()}<p>${first[2]}</p>${first[0]===1?`<p class="ip-why"><b>How this works in AI</b>${config.why}</p>`:''}
    ${more.map(x=>`<div class="ip-also">${show[game+x[0]]()}<p>${x[2]}</p></div>`).join('')}
    <button class="ip-main" data-act="resume">${icon('play')} Play</button>`);
  }
  // Reading and help pause the live board. No second simulation or progress flag.
  function read(){
   panel(`<small>${config.name} · Level ${n}</small><h2>${chapter}</h2>
    <div class="ip-figure">${same[game]()}</div>
    <div class="game-prose"><p>${config.why}</p><p>${config.ideas[n-1]}</p></div>
    <button class="ip-main" data-act="resume">${icon('play')} Back to play</button>`);
  }
  function meet(){
   const m=myRobot();
   panel(`<small>Your robot</small><h2>Meet ${m.n}</h2><div class="ip-meet" style="--shell2:${m.c}">${bot('big')}</div>
    <div class="ip-shells" role="group" aria-label="Colour">${shells.map((c,i)=>`<button data-act="shell" data-c="${c}" style="background:${c}" aria-label="${['Sky blue','Apricot','Rose','Leaf green'][i]}" aria-pressed="${c===m.c}"></button>`).join('')}</div>
    <label class="ip-name">Name <input maxlength="10" value="${m.n}" autocomplete="off" spellcheck="false"></label>
    <button class="ip-main" data-act="adopt">Save changes</button><button class="game-cancel" data-act="resume">Cancel</button>`);
  }
  const memories={
   rail:['Look for a reliable clue.','A familiar colour can mislead you.','Wait for evidence when a label is hidden.'],
   grove:['Plan before you move.','Check what each step requires.','A path can use up something you need later.'],
   works:['Each step needs the right input.','Order changes the result.','Trace a wrong turn back to its source.'],
   school:['A model learns from examples.','Variety matters as much as quantity.','An uncertain model can ask for help.'],
   library:['Find evidence before answering.','Check dates and context.','Say when the answer is missing.'],
   backpack:['A conversation has a size limit.','A shorter note can lose a key detail.','Save facts you will need later.']
  };
  function finish(stars,text){
   if(ended)return;
   ended=true;const id=R.key(game,n);state.game[id]=Math.max(score(game,n),stars);save();
   click(450,1360,.35);
   const complete=cleared(game)===5;
   const next=levels.find(l=>l>n&&!score(game,l))||resume(game);
   panel(`<div class="ip-rain" aria-hidden="true">${confetti(25)}</div><small>${config.name} · Level ${n}</small>
    <h2>${complete?'Adventure complete!':'Level clear!'}</h2>${star(stars)}<p>${text}</p>
    <div class="ip-ai"><b>What you just learned</b>${same[game]()}<p>${config.ideas[n-1]}</p></div>
    ${complete||n===5?`<div class="game-recap"><b>3 things to remember</b><ol>${memories[game].map(t=>`<li>${t}</li>`).join('')}</ol></div>`:''}
    <a class="ip-main" href="${complete?'#play':url(game,next)}">${complete?'All games':'Next level'} ${icon('next')}</a>
    <div class="ip-options"><button data-act="retry">Replay</button><a href="#learn-${config.lesson}-1-read">Read the lesson</a></div>`);
  }
  const controls=(action,s,label,extra='')=>{
   $('.ip-controls').innerHTML=`${button('how','help','How to play')}<button class="ip-main" data-act="${action}">${icon(s)} ${label}</button>${extra||button('retry','retry','Restart')}`;
  };
  function wake(){
   if(!frame&&!paused&&!ended&&active?.tick&&active.running()){
    last=performance.now();frame=requestAnimationFrame(tick);
   }
  }
  function begin(){
   ended=false;if(modal.open)unpause();
   const field=$('.ip-field');field.innerHTML='';$('.ip-info').textContent='';
   active=({rail,grove,works,school,library,backpack})[game]({field,n,$,finish,controls,calm:reduced,
    info:v=>{$('.ip-info').textContent=v},count:v=>{$('.ip-count').innerHTML=v}});
   last=performance.now();wake();teach(false);
  }
  const act=(k,b)=>{
   if(k==='sound'||k==='music')return audioToggle(k);
   if(k==='edit'&&room)return meet();
   if(k==='shell'){
    modal.querySelectorAll('.ip-shells button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    modal.querySelector('.ip-meet').style.setProperty('--shell2',b.dataset.c);return click();
   }
   if(k==='adopt'){
    pet={c:modal.querySelector('[aria-pressed=true]').dataset.c,n:safe(modal.querySelector('input').value.trim())||'Pip'};
    try{localStorage.setItem('hops-robot',JSON.stringify(pet))}catch{}
    modal.close();close();return open(root,game,n,state,save)
   }
   if(map){if(k==='resume')unpause();return}
   if(k==='read')return read();
   if(k==='retry'){click();begin();return}
   if(k==='resume')return unpause();
   if(paused||ended)return;
   if(k==='pause'||k==='levels')menu(k==='levels');
   else if(k==='how')teach(true);
   else {active.action(k,b);wake()}
  };
  on(root,'click',e=>{
   unlock();const b=e.target.closest('[data-act]');
   if(b)act(b.dataset.act,b);
   const a=e.target.closest('.ip-levels a');
   if(a?.hash===location.hash){e.preventDefault();begin()}
  });
  on(modal,'cancel',e=>{e.preventDefault();if(ended)location.hash=base;else unpause()});
  on(document,'visibilitychange',()=>{
   if(document.hidden){music?.pause();if(!paused&&!map)menu(false)}
   else if(!paused)unlock();
  });
  on(window,'keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||modal.open)return;
   if(e.key==='Escape'){if(map)location.hash=room?'play':'home';else menu(false);return}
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
  const cars=R.train(n),speed=[0,2800,2300,2400,2500,1950][n]*(calm?1.5:1);
  let lane=1-cars[0].side,index=0,misses=0,phase='in',time=0,locked=0,brakes=2,slow=false;
  const sign=side=>icon(side?'moon':'star'),home=side=>side?'the moon house':'the star house';
  // On the first level three trains wait at the switch until the track is right.
  const guided=()=>n===1&&index<3;
  field.innerHTML=`<svg class="ip-track" viewBox="0 0 940 1672" preserveAspectRatio="none" aria-hidden="true"><path d="M392 700C290 672 205 610 190 480"/><path d="M548 700C650 672 735 610 766 480"/></svg>
   <span class="ip-home"></span><span class="ip-home right"></span>
   <button data-act="flip" class="ip-junction" aria-label="Switch track">${icon('turn')}</button>
   <div class="ip-train"></div><div class="ip-tail"></div><div class="ip-delivery"></div><span class="ip-hand" hidden>${hand}</span>`;
  const train=$('.ip-train'),tail=$('.ip-tail'),junction=$('.ip-junction'),notice=$('.ip-delivery'),finger=$('.ip-hand');
  const ways=field.querySelectorAll('.ip-track path'),homes=field.querySelectorAll('.ip-home');
  function guide(){
   const side=cars[index]?.side,help=guided()&&(phase==='in'||phase==='wait')||phase==='ready';
   finger.hidden=!(help&&lane!==side);
   homes.forEach((h,i)=>h.classList.toggle('aim',help&&i===side));
   if(guided()&&help)info(lane!==side?`A ${side?'moon':'star'} crate! Turn the track to the ${side?'right':'left'}.`:`Yes, now it rolls to ${home(side)}.`);
  }
  function turn(){
   junction.classList.toggle('right',!!lane);
   ways.forEach((w,i)=>w.classList.toggle('on',i===lane));
   junction.setAttribute('aria-label','Switch track. Now pointing '+(lane?'right to the moon':'left to the star'));
   guide();
  }
  function cargo(car){
   return car?`<div class="ip-wagon paint-${car.paint} ${car.covered?'covered':''}">${sign(car.side)}</div>${bot('driver')}`:'';
  }
  const name=car=>train.setAttribute('aria-label',car.side?'Moon cargo':'Star cargo');
  function setup(){
   const car=cars[index];train.innerHTML=cargo(car);tail.innerHTML=cargo(cars[index+1]);
   train.setAttribute('role','img');name(car);if(car.covered)train.setAttribute('aria-label','Covered cargo');
   count(`${icon('check')} ${index} / ${cars.length}`);notice.innerHTML='';
  }
  function pos(el,x,y,scale,angle=0){
   el.style.left=x+'%';el.style.top=y+'%';
   el.style.transform=`translate(-50%,-53%) rotate(${angle}deg) scale(${scale})`;
  }
  function draw(){
   const exiting=phase==='out'||phase==='wrong',u=exiting?Math.min(1,time/760):0;
   if(exiting){
    const side=locked?1:-1;
    pos(train,50.5+side*31.7*(1-(1-u)**2),43.6-17*u*u, .84-.23*u,calm?0:side*30*Math.sin(Math.PI*u));
    train.style.opacity=phase==='wrong'?1:Math.min(1,(1-u)*7);
   }else{
    // A waiting train stops short of the switch, so the switch stays free to tap.
    const t=phase==='ready'?.1:phase==='wait'?.52:Math.min(1,time/speed),w=train.firstChild;
    pos(train,46.7+t*3.8,65.8-t*22.2,1.08-.24*t);
    train.style.opacity=1;
    if(w.classList.contains('covered')&&(t>=.42||phase==='ready')){w.classList.remove('covered');name(cars[index])}
   }
   pos(tail,44+u*2.7,77.8-12*u,.58+u*.5);
  }
  function hud(){
   const holding=phase==='wrong',side=cars[index].side;
   controls(holding?'rescue':'flip',holding?'undo':'turn',holding?'Try again':'Turn the track',
    button('brake','bolt','Slow this train',brakes===0||holding||slow||phase==='out'?'disabled':'') );
   const b=$('[data-act=brake]');b.insertAdjacentHTML('beforeend',`<small>${brakes}</small>`);
   info(holding?`That crate has a ${side?'moon':'star'}. It belongs in ${home(side)}.`:n>=3?'Look at the shape, not the colour':'Star to the star house, moon to the moon house');
   guide();
  }
  function action(k){
   if((k==='rescue'||k==='flip')&&phase==='wrong'){
    phase='ready';time=0;lane=locked;homes.forEach(h=>h.classList.remove('no'));setup();hud();turn();draw();if(k==='rescue')return;
   }
   if(phase==='wrong')return;
   if(k==='brake'&&brakes&&!slow&&phase!=='out'){
    brakes--;slow=true;hud();if(!guided())info('This train is slow now');click(500,120,.25);return;
   }
   if(k!=='flip')return;
   lane=1-lane;click();
   if(phase==='ready'){phase='in';time=speed*.1}
   else if(phase==='wait'){phase='in';time=speed*.52}
   turn();
  }
  function tick(dt){
   if(!running())return;
   time+=dt*(slow&&phase==='in'?.35:1);
   if(phase==='in'&&guided()&&lane!==cars[index].side&&time>=speed*.52){
    phase='wait';time=0;
   }else if(phase==='in'&&time>=speed){
    locked=lane;phase='out';time=0;slow=false;hud();
   }else if(phase==='out'&&time>=760){
    const h=homes[locked];h.classList.remove('yes','no');void h.offsetWidth;
    if(locked!==cars[index].side){
     phase='wrong';misses++;h.classList.add('no');click(290,85,.29);hud();draw();return;
    }
    h.classList.add('yes');click(590,990,.14);index++;
    if(index===cars.length){
     count(`${icon('check')} ${index} / ${index}`);
     finish(Math.max(1,3-misses),misses?`${misses} crate${misses>1?'s':''} went to the wrong house first.`:'Every crate went straight home.');return;
    }
    phase='in';time=0;setup();hud();
    notice.innerHTML=`<span style="left:${locked?82:18}%">+1</span>`;
   }
   draw();
  }
  const running=()=>phase==='in'||phase==='out';
  setup();turn();draw();hud();
  return {tick,action,running,key:e=>{
   if(e.key===' '&&(!e.target.matches('button'))){action(phase==='wrong'?'rescue':'flip');return true}
   if(['ArrowLeft','ArrowRight'].includes(e.key)){if(lane!==Number(e.key==='ArrowRight'))action('flip');return true}
  }};
 }
 // Fruit drawn from the same two numbers the robot sees.
 const mix=x=>{const a=[[214,52,44],[104,176,58],[247,200,40]],i=x<.5?0:1,t=x<.5?x*2:x*2-1;return a[i].map((v,k)=>Math.round(v+(a[i+1][k]-v)*t))};
 const shade=(c,f)=>'rgb('+c.map(v=>Math.max(0,Math.min(255,Math.round(f>0?v+(255-v)*f:v*(1+f))))).join()+')';
 let serial=0;
 function fruitArt({kind,x,y}){
  const c=mix(x),id='fr'+(++serial),fill=`url(#${id})`,dark=shade(c,-.45);
  const defs=`<defs><radialGradient id="${id}" cx=".34" cy=".28" r=".85"><stop stop-color="${shade(c,.55)}"/><stop offset=".45" stop-color="${shade(c,0)}"/><stop offset="1" stop-color="${shade(c,-.38)}"/></radialGradient></defs>`;
  const leaf='<path d="M25 11Q33 1 41 6Q36 15 25 11Z" fill="#59a63a" stroke="#2f6b26"/>';
  const body={
   apple:`<path d="M24 13Q23 7 27 3" fill="none" stroke="#6b4222" stroke-width="3" stroke-linecap="round"/><path d="M24 14C13 7 4 14 4 26C4 38 14 46 20 45Q24 43 28 45C34 46 44 38 44 26C44 14 35 7 24 14Z" fill="${fill}" stroke="${dark}" stroke-width="1.500"/>${leaf}<ellipse cx="14" cy="22" rx="3" ry="6" fill="#fff" opacity=".5" transform="rotate(20 14 22)"/>`,
   banana:`<g transform="translate(24 24) scale(${(.72+y*.32).toFixed(2)} 1) translate(-24 -24)"><path d="M5 12C5 34 23 46 43 38L45 33C29 34 17 25 12 9Z" fill="${fill}" stroke="${dark}" stroke-width="1.500" stroke-linejoin="round"/><path d="M5 12 7 6 11 5 12 9Z" fill="#6b4a22"/><path d="M43 38 46 36 45 33Z" fill="#6b4a22"/><path d="M9 15C13 29 24 38 40 36" fill="none" stroke="#fff" stroke-width="2" opacity=".4"/></g>`,
   lemon:`<path d="M3 25Q7 23 10 18C16 9 32 9 38 18Q41 23 45 25Q41 28 38 32C32 41 16 41 10 32Q7 27 3 25Z" fill="${fill}" stroke="${dark}" stroke-width="1.500"/><ellipse cx="18" cy="18" rx="6" ry="3" fill="#fff" opacity=".5" transform="rotate(-24 18 18)"/>`,
   lime:`<circle cx="24" cy="25" r="17" fill="${fill}" stroke="${dark}" stroke-width="1.500"/><circle cx="24" cy="9" r="2.500" fill="#3d6b25"/><ellipse cx="17" cy="18" rx="5" ry="3" fill="#fff" opacity=".5" transform="rotate(-34 17 18)"/>`,
   cucumber:`<rect x="2" y="16" width="44" height="17" rx="8.500" fill="${fill}" stroke="${dark}" stroke-width="1.500"/><path d="M9 21H38M12 28H40" stroke="${dark}" stroke-width="1.500" stroke-dasharray="3 5" opacity=".7"/>`
  }[kind];
  return `<svg viewBox="0 0 48 48" aria-hidden="true">${defs}${body}</svg>`;
 }
 // Your robot: one colour and one name, kept on this device.
 const shells=['#a6fbff','#ffd08a','#ffb3c7','#c9f5a5'];
 let pet;try{pet=JSON.parse(localStorage.getItem('hops-robot'))}catch{}
 const safe=t=>String(t).replace(/[&<>"']/g,'');
 const myRobot=()=>pet&&shells.includes(pet.c)?{c:pet.c,n:safe(pet.n).slice(0,10)||'Pip'}:{c:shells[0],n:'Pip'};
 function school({field,n,finish,controls,info,count,calm}){
  const world=R.school(n),{slots,tray,dial}=world,words={apple:'an apple',banana:'a banana',lemon:'a lemon'};
  const ink={apple:[206,62,58],banana:[226,176,38],lemon:[112,178,72]},reaches=[9,.27,.045],G=44;
  let mind=[...world.mind],exam=[],k=0,time=0,phase='teach',right=0,tries=0,level=0,spread=null,old=[],lastMiss=null;
  const start=[...world.mind];
  field.innerHTML=`<div class="ip-pupil" style="--shell:${myRobot().c}"><span class="ip-ant"></span><span class="ip-ear"></span><span class="ip-ear r"></span>
    <span class="ip-eyes"><i></i><i></i></span>
    <div class="ip-mind"><canvas width="${G}" height="${G}"></canvas><div class="ip-dots"></div>
     <span class="ip-long">long</span><span class="ip-rnd">round</span></div>
    <span class="ip-hue"><b>red</b><b>green</b><b>yellow</b></span></div>
   <div class="ip-say" role="status"></div><div class="ip-tray"></div><span class="ip-hand" hidden>${hand}</span>`;
  const $$=q=>field.querySelector(q),dots=$$('.ip-dots'),shelf=$$('.ip-tray'),say=$$('.ip-say'),finger=$$('.ip-hand'),head=$$('.ip-pupil'),g=$$('canvas').getContext('2d');
  const reach=()=>dial?reaches[level]:9;
  const cells=()=>Array.from({length:G*G},(_,i)=>R.guess(mind,{x:(i%G+.5)/G,y:1-(Math.floor(i/G)+.5)/G},reach())?.label||'');
  let now=cells();
  function paint(){
   const im=g.createImageData(G,G);
   for(let i=0;i<G*G;i++){
    const X=(i%G+.5)/G,Y=1-(Math.floor(i/G)+.5)/G,v=spread&&Math.hypot(X-spread.x,Y-spread.y)>spread.r?old[i]:now[i];
    const c=ink[v]||[13,35,54],edge=v&&((i%G<G-1&&(now[i+1]!==now[i]))||(i<G*G-G&&now[i+G]!==now[i]))?.62:1;
    im.data.set([c[0]*edge,c[1]*edge,c[2]*edge,255],i*4);
   }
   g.putImageData(im,0,0);
  }
  function relearn(at){old=now;now=cells();spread=calm?null:{x:at?.x??.5,y:at?.y??.5,r:0};paint()}
  const place=f=>`left:${f.x*100}%;top:${100-f.y*100}%`;
  function draw(){
   const left=slots-mind.length;
   count(`${phase==='teach'?`<span class="ip-mini">${fruitArt({kind:'apple',x:.1,y:.2})}</span>`:icon('check')} ${phase==='teach'?(slots?`${mind.length} / ${slots}`:mind.length):`${right} / ${exam.length}`}`);
   dots.innerHTML=mind.map((f,i)=>`<button class="ip-dot t-${f.label}" data-act="forget" data-i="${i}" style="${place(f)}" aria-label="${f.kind} taught as ${f.label}. Take it out" ${phase!=='teach'||dial?'disabled':''}>${fruitArt(f)}</button>`).join('')
    +(phase==='teach'&&lastMiss?lastMiss.map(f=>`<span class="ip-miss" style="${place(f)}">${fruitArt(f)}</span>`).join(''):'');
   if(phase==='teach'){
    shelf.className='ip-tray'+(dial?' dial':'');
    shelf.innerHTML=dial?['Always answers','A bit careful','Very careful'].map((t,i)=>`<button data-act="dial" data-i="${i}" aria-pressed="${i===level}">${t}</button>`).join('')
     :tray.map((f,i)=>`<button class="ip-fruit" data-act="teach" data-i="${i}" ${mind.includes(f)||left<=0?'disabled':''} aria-label="Teach ${words[f.kind]}">${mind.includes(f)?'':fruitArt(f)}</button>`).join('');
    controls('try','play','Let it try',button('reset','retry','Start over'));
    field.parentElement.querySelector('[data-act=try]').disabled=!mind.length;
    field.parentElement.querySelector('[data-act=try]').classList.toggle('ip-nudge',slots>0&&!left);
    info(dial?'How sure must it be before it answers?':slots?(left?`Tap fruit to teach it. ${left} more fit${left===1?'s':''}.`:'Its head is full. Tap a fruit in there to take it out.'):'Tap a fruit in its head to take it out');
    const h=n===1&&!tries&&mind.length<2;finger.hidden=!h;
    if(h){const i=tray.findIndex(f=>!mind.includes(f)&&f.kind!==mind[0]?.kind),b=shelf.children[i],a=field.getBoundingClientRect(),r=b.getBoundingClientRect();finger.style.cssText=`left:${(r.left+r.width/2-a.left)/a.width*100}%;top:${(r.top+r.height/2-a.top)/a.height*100}%`}
   }
   paint();
  }
  const talk=t=>{say.textContent=t};
  const hello=()=>{const m=myRobot().n;return mind.length?slots?new Set(mind.map(f=>f.label)).size>1?'Now I can tell them apart. I think.':`So everything is ${words[mind[0].label]}?`:dial?'I have an answer for everything!':'Somebody taught me this. Is it all right?':`I'm ${m}. I have never seen fruit.`};
  function begin(){
   phase='test';exam=world.exam();k=0;right=0;time=0;tries++;lastMiss=[];finger.hidden=true;
   shelf.className='ip-tray belt';shelf.innerHTML='<span class="ip-roll"></span>';
   dots.querySelectorAll('.ip-dot').forEach(b=>b.disabled=true);
   dots.querySelectorAll('.ip-miss').forEach(b=>b.remove());
   controls('stop','undo','Stop');info('New fruit it has never seen');talk('Watch me!');next();
  }
  function next(){shelf.firstChild.innerHTML=fruitArt(exam[k]);shelf.firstChild.className='ip-roll in';shelf.firstChild.style.animation='none';void shelf.offsetWidth;shelf.firstChild.style.animation='';time=0;phase='roll'}
  function answer(){
   const f=exam[k],m=R.guess(mind,f,reach()),ok=(m?.label||null)===f.label;
   if(ok)right++;else lastMiss.push(f);
   dots.insertAdjacentHTML('beforeend',`<span class="ip-probe ${ok?'ok':'no'}" style="${place(f)}">${fruitArt(f)}</span>`);
   if(m){const x=(m.x-f.x)*100,y=(f.y-m.y)*100;dots.insertAdjacentHTML('beforeend',`<svg class="ip-link" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M${f.x*100} ${100-f.y*100}l${x} ${y}"/></svg>`)}
   talk(m?`${words[m.label][0].toUpperCase()+words[m.label].slice(1)}!`:'I’m not sure.');
   head.classList.remove('yes','no');void head.offsetWidth;head.classList.add(ok?'yes':'no');
   shelf.firstChild.insertAdjacentHTML('beforeend',`<b class="${ok?'ok':'no'}">${icon(ok?'check':'close')}</b>`);
   count(`${icon('check')} ${right} / ${exam.length}`);
   info(ok?m?'Right. The line shows which fruit it thought of.':'Good. It doesn’t know this, and says so.':f.label?`No, that was ${words[f.label]}. The line shows why it thought so.`:`No, that was a ${f.kind}. It never saw one.`);
   click(ok?590:290,ok?990:85,.16);phase='show';time=0;
  }
  function over(){
   if(right>=exam.length-1){finish(right===exam.length?3:2,right===exam.length?`${myRobot().n} got every new fruit right.`:`${myRobot().n} got ${right} of ${exam.length} right. Good enough to pass.`);return}
   phase='teach';draw();
   talk(`Only ${right} of ${exam.length}. Help me!`);
   info(dial?'It guessed at things it never saw. Make it more careful.':slots?'The blinking ones went wrong. Teach it one like that.':'Look for a fruit sitting in the wrong colour.');
  }
  function action(a,b){
   if(phase!=='teach'){if(a==='stop'){phase='teach';draw();talk(hello())}return}
   const i=+b?.dataset?.i;
   if(a==='teach'&&mind.length<slots&&!mind.includes(tray[i])){
    const from=b.getBoundingClientRect(),f=tray[i];mind.push(f);relearn(f);draw();talk(hello());click(380,760,.15);
    const el=dots.children[mind.length-1],to=el.getBoundingClientRect();
    if(!calm)el.animate?.([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px) scale(1.7)`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.23,1,.32,1)'});
   }else if(a==='forget'&&!dial){
    if(mind.length<2&&!slots)return;
    const f=mind.splice(i,1)[0];relearn(f);draw();talk(f.swapped?'Oh! That one was labelled wrong.':hello());click(420,200,.12);
   }else if(a==='dial'){level=i;relearn();draw();talk(['I have an answer for everything!','If it looks strange, I will say so.','I only answer when I am very sure.'][i]);click()}
   else if(a==='reset'){mind=[...start];level=0;lastMiss=null;relearn();draw();talk(hello())}
   else if(a==='try'&&mind.length){click();begin()}
  }
  function tick(dt){
   if(spread){spread.r+=dt/330;if(spread.r>1.5)spread=null;paint()}
   if(phase!=='roll'&&phase!=='show')return;
   time+=dt;
   if(phase==='roll'&&time>620)answer();
   else if(phase==='show'&&time>(right===k+1?1000:1900)){
    dots.querySelectorAll('.ip-link').forEach(e=>e.remove());
    if(++k===exam.length)over();else next();
   }
  }
  draw();talk(hello());
  return {tick,action,running:()=>!!spread||phase==='roll'||phase==='show'};
 }
 const cover={
  bread:['#c9803a','M4 12a4 4 0 0 1 3-6h10a4 4 0 0 1 3 6v7H4Z'],soup:['#c4553a','M3 11H21A9 9 0 0 1 3 11M9 3Q11 5 9 7M14 3Q16 5 14 7'],
  pills:['#2f9c7a','M12 4V20M4 12H20'],tooth:['#4a8fc4','M7 4Q12 6 17 4Q21 6 19 12Q18 20 15.500 20Q14 20 14 15H10Q10 20 8.500 20Q6 20 5 12Q3 6 7 4Z'],
  bus:['#d0a02c','M4 5H20V17H4ZM4 11H20M8 20V17M16 20V17'],boat:['#3a66b0','M3 15H21L18 20H6ZM12 15V3L19 12H12'],
  film:['#8b4fb0','M4 5H20V19H4ZM10 9L15 12L10 15Z'],swim:['#2c9fb0','M3 14Q6 11 9 14T15 14T21 14M3 19Q6 16 9 19T15 19T21 19'],
  town:['#9a5a34','M4 20V9L9 5L14 9V20M14 12H20V20M3 20H21']
 };
 const bookArt=(k,o={})=>{const [c,d]=cover[k];return `<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M9 5H41Q44 5 44 8V52H11Q6 52 6 47V9Q6 5 9 5Z" fill="#f4e7c8"/><path d="M8 48Q8 44 12 44H44V50H12Q8 50 8 48Z" fill="#dcc79a"/><path d="M9 3H40Q43 3 43 6V44H11Q6 44 6 48V7Q6 3 9 3Z" fill="${c}"/><path d="M9 3H12V44Q6 44 6 48V7Q6 3 9 3Z" fill="#0003"/><path d="M15 7H39V40H15Z" fill="none" stroke="#ffe9b0" stroke-width="1" opacity=".7"/>${o.lost?'<text x="27" y="33" text-anchor="middle" font-size="26" font-weight="900" fill="#fff5d5">?</text>':`<path transform="translate(${o.thin?18:17} ${o.thin?14:13}) scale(.83)" d="${d}" fill="none" stroke="#fff5d5" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>`}</svg>`};
 const topicIcon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${cover[k][1]}" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 function library({field,n,finish,controls,info,count,calm}){
  const world=R.library(n),{slots,tray,visitors}=world,reaches=[9,.16,.02];
  const picks=world.modes||world.cuts||(world.dial?['Always use one','Only if it fits','Only a perfect fit']:null);
  let level=0,removed=[],mine=[],phase='teach',k=0,right=0,time=0,spots=[],tries=0,missed=[];
  field.innerHTML=`<div class="ip-ask"></div><div class="ip-dome"><svg class="ip-beam" viewBox="0 0 100 100" preserveAspectRatio="none"></svg><div class="ip-books"></div><span class="ip-comet" hidden></span></div>
   <div class="ip-desk"></div><span class="ip-hand" hidden>${hand}</span>`;
  const $$=q=>field.querySelector(q),ask=$$('.ip-ask'),shelf=$$('.ip-books'),desk=$$('.ip-desk'),beam=$$('.ip-beam'),comet=$$('.ip-comet'),finger=$$('.ip-hand');
  const pages=()=>world.cuts?R.cut(level):slots?mine:world.pages.filter(p=>!removed.includes(p));
  // Books with nearly the same meaning are nudged apart so both can be tapped.
  function spread(list){
   const p=list.map((b,i)=>b.lost?{x:.14+.24*((i-1)/2),y:.06}:{x:b.x,y:b.y});
   for(let t=0;t<40;t++)for(let i=0;i<p.length;i++)for(let j=0;j<i;j++){
    const dx=p[i].x-p[j].x||.01,dy=(p[i].y-p[j].y)*.6||.01,d=Math.hypot(dx,dy);
    if(d<.19){const s=(.19-d)/d/2;p[i].x+=dx*s;p[j].x-=dx*s;p[i].y+=dy*s;p[j].y-=dy*s}
   }
   return p.map(v=>({x:Math.min(.92,Math.max(.08,v.x)),y:Math.min(.9,Math.max(.1,v.y))}));
  }
  const place=p=>`left:${p.x*100}%;top:${100-p.y*100}%`;
  const speak=(t,who)=>`<div class="ip-talk ${who}">${bot(who==='guest'?'guest':'scout')}<p>${t}</p></div>`;
  function draw(fly){
   const list=pages();spots=spread(list);
   const was=new Set([...shelf.children].map(e=>e.dataset.k));
   shelf.innerHTML=list.map((b,i)=>{const id=(b.title+(b.year||'')+b.text.length);return `<button class="ip-book" data-act="book" data-k="${id}" data-i="${i}" style="${place(spots[i])}" ${phase==='teach'&&(slots||world.remove)?'':'disabled'} aria-label="${b.title}${b.year?' from '+b.year:''}. ${slots||world.remove?'Take it out':''}">${bookArt(b.title==='Town book'?'town':b.topic,b)}${b.year?`<small>${b.year}</small>`:''}</button>`}).join('');
   if(!calm&&fly)[...shelf.children].forEach(e=>{if(!was.has(e.dataset.k))e.animate?.([{transform:'translateY(60px) scale(.5)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.23,1,.32,1)'})});
   beam.innerHTML='';comet.hidden=true;
   if(phase!=='teach')return;
   count(`${icon('grid')} ${slots?`${mine.length} / ${slots}`:list.length}`);
   const me=myRobot().n;
   ask.innerHTML=slots?`<div class="ip-wants"><p>These visitors are coming:</p><span>${[...visitors].map(v=>`<i>${topicIcon(v.topic)}</i>`).join('')}</span></div>`
    :speak(world.modes?'How should I search?':world.cuts?'This town book is thick. How shall I cut it?':world.remove?'The shelf is full. Are all these pages still right?':'What if the answer is not in here?','me');
   desk.innerHTML=picks?`<div class="ip-picks">${picks.map((t,i)=>`<button data-act="pick" data-i="${i}" aria-pressed="${i===level}">${t}</button>`).join('')}</div>`
    :slots?`<div class="ip-stack">${tray.map((b,i)=>`<button data-act="add" data-i="${i}" ${mine.includes(b)||mine.length>=slots?'disabled':''} aria-label="Put the ${b.title} book on the shelf">${mine.includes(b)?'':bookArt(b.topic)+`<small>${b.title}</small>`}</button>`).join('')}</div>`:'';
   controls('try','play','Open the doors',button('reset','retry','Start over'));
   const open=field.parentElement.querySelector('[data-act=try]');open.disabled=!list.length;open.classList.toggle('ip-nudge',slots>0&&mine.length===slots);
   info(slots?(mine.length<slots?`Tap a book to put it on the shelf. ${slots-mine.length} more fit${mine.length===slots-1?'s':''}.`:'The shelf is full. Tap a book up there to take it out.')
    :world.remove?'Tap an old page to take it out':world.modes?'Pick a way to search, then open the doors':world.cuts?'Its desk holds four sentences at a time':'When may it use a page?');
   const next=n===1&&!tries&&mine.length<1?tray.findIndex(b=>visitors.some(v=>v.topic===b.topic)):-1;
   finger.hidden=next<0;
   if(next>=0){const a=field.getBoundingClientRect(),r=desk.querySelectorAll('.ip-stack button')[next].getBoundingClientRect();finger.style.cssText=`left:${(r.left+r.width/2-a.left)/a.width*100}%;top:${(r.top+r.height/2-a.top)/a.height*100}%`}
  }
  function visit(){
   const q=visitors[k];phase='ask';time=0;draw();
   ask.innerHTML=speak(q.text,'guest');
   desk.innerHTML=speak('Let me look…','me');
   count(`${icon('check')} ${right} / ${visitors.length}`);
   controls('stop','undo','Stop');info(world.modes&&!level?'Looking for a page with the same words':'The question flies to where its meaning belongs');
   comet.hidden=false;comet.style.cssText=place({x:.5,y:1.02});
   if(calm)comet.style.cssText=place(q);
  }
  function answer(){
   const q=visitors[k],list=pages(),words=!!world.modes&&!level,careful=!!world.dial&&level>0;
   const p=R.fetchPage(list,q,{words,reach:world.dial?reaches[level]:9}),r=R.reply(p,q,careful);
   phase='show';if(r.ok)right++;else missed.push(q);
   const at=list.indexOf(p);
   if(p){
    shelf.children[at].classList.add(r.ok?'hit':'bad');
    beam.innerHTML=`<path class="${r.ok?'':'bad'}" d="M${q.x*100} ${100-q.y*100}L${spots[at].x*100} ${100-spots[at].y*100}"/>`;
   }
   comet.classList.toggle('lost',!p);
   const read=p?(world.cuts&&level===0?p.text.split('. ').slice(0,4).join('. ')+'. <s>The rest didn’t fit on the desk.</s>':p.text):'';
   const said=r.say?r.say[0].toUpperCase()+r.say.slice(1)+'.':'I can’t find that in the library.';
   desk.innerHTML=`${p?`<div class="ip-paper"><b>${p.title==='?'?'A loose sentence':p.title}${p.year?' · '+p.year:''}</b><p>${read}</p></div>`:'<div class="ip-paper none"><b>No page found</b></div>'}${speak(said,'me '+(r.ok?'ok':'no'))}`;
   info(r.ok?(p?'Right, and the page proves it.':'Good. Better than making something up.'):r.old?`Wrong. That page is from ${p.year}.`:r.made?(p?'The answer isn’t on this page, so it made one up.':'No page, so it made one up.'):q.topic?'Wrong page. It used the nearest one it had.':'Nothing in here is about that. It used the nearest page anyway.');
   count(`${icon('check')} ${right} / ${visitors.length}`);
   controls('next','next',k<visitors.length-1?'Next visitor':'Done');
   click(r.ok?590:290,r.ok?990:85,.16);
  }
  function over(){
   const all=visitors.length,me=myRobot().n;
   if(right>=(all>4?all-1:all)){finish(right===all&&tries<4?3:2,right===all?`${me} helped every visitor.`:`${me} helped ${right} of ${all} visitors. Good enough to pass.`);return}
   phase='teach';draw();
   ask.innerHTML=speak(`Only ${right} of ${all} got a true answer. Help me!`,'me');
   info(slots?`No book for this one: ${tray.find(b=>b.topic===missed[0].topic).title}. Swap one.`:world.remove?'Look at the years on the books':'Try another way');
  }
  function action(a,b){
   if(phase!=='teach'){
    if(a==='stop'){phase='teach';draw()}
    if(a==='next'&&phase==='show'){comet.classList.remove('lost');if(++k<visitors.length)visit();else over()}
    return;
   }
   const i=+b?.dataset?.i;
   if(a==='add'&&mine.length<slots&&!mine.includes(tray[i])){mine.push(tray[i]);draw(true);click(380,760,.15)}
   else if(a==='book'){
    if(slots)mine.splice(i,1);else if(world.remove&&pages().length>2)removed.push(pages()[i]);else return;
    draw();click(420,200,.12);
   }else if(a==='pick'){level=i;draw(true);click()}
   else if(a==='reset'){mine=[];removed=[];level=0;draw(true)}
   else if(a==='try'&&pages().length){tries++;k=0;right=0;missed=[];finger.hidden=true;click();visit()}
  }
  function tick(dt){
   if(phase!=='ask')return;
   time+=dt;const q=visitors[k],u=calm?1:Math.min(1,time/800),e=1-(1-u)**3;
   comet.style.cssText=place({x:.5+(q.x-.5)*e,y:1.02+(q.y-1.02)*e+Math.sin(u*Math.PI)*.08});
   if(time>1150)answer();
  }
  draw();
  return {tick,action,running:()=>phase==='ask'};
 }
 const sign={
  time:'M12 3A9 9 0 1 1 11.900 3M12 7V12L15.500 14',bridge:'M2 9Q12 3 22 9M2 15H22M6 8V20M18 8V20M12 6V15',nut:'M12 8C6 8 5 13 7 17Q9 21 12 21Q15 21 17 17C19 13 18 8 12 8M6 9Q12 3 18 9M12 5V3',
  tent:'M2 20 12 4 22 20ZM12 11 8 20M12 11 16 20',cliff:'M3 21V7H11V12H15V21M18 4V10M18 14V14.200',water:'M12 3Q19 11 19 15A7 7 0 0 1 5 15Q5 11 12 3Z',camp:'M12 3Q17 9 16 13A4 4 0 0 1 8 13Q8 10 10 9M5 21 19 17M5 17 19 21',
  bus:cover.bus[1],key:'M8 8A4 4 0 1 0 8.100 8M11 13 20 4M17 7 20 10',rain:'M7 13A4 4 0 0 1 7 6A5.500 5.500 0 0 1 17.500 7A3.500 3.500 0 0 1 17 13ZM8 17 7 20M12.500 17 11.500 20M17 17 16 20',code:'M5 11H19V21H5ZM8 11V7A4 4 0 0 1 16 7V11M9 16V16.200M12 16V16.200M15 16V16.200',
  food:'M6 3V9A3 3 0 0 0 12 9V3M9 3V21M18 21V3Q14 6 14 13H18',boat:cover.boat[1],rope:'M4 8Q8 3 12 8T20 8M4 14Q8 9 12 14T20 14M4 20Q8 15 12 20T20 20',lamp:'M8 9H16V19H8ZM10 9V6A2 2 0 0 1 14 6V9M6 21H18M12 12V15',dinner:'M3 12H21A9 9 0 0 1 3 12M8 8Q10 6 8 3M13 8Q15 6 13 3',
  talk:'M4 5H20V16H11L6 20V16H4ZM8 10.500H8.200M12 10.500H12.200M16 10.500H16.200'
 };
 const tag=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${sign[k||'talk']}" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 const bagArt='<svg viewBox="0 0 48 52" aria-hidden="true"><path d="M17 9Q17 3 24 3Q31 3 31 9" fill="none" stroke="#b5743c" stroke-width="4"/><path d="M5 26H1V42Q1 45 6 45M43 26H47V42Q47 45 42 45" fill="#b3452a"/><path d="M6 20Q6 8 18 8H30Q42 8 42 20V43Q42 49 36 49H12Q6 49 6 43Z" fill="#ec6c3d"/><path d="M11 20Q11 14 16 14H32Q37 14 37 20V41H11Z" fill="#20253d" stroke="#c58a4e" stroke-width="2"/><rect x="13.500" y="33" width="21" height="6" rx="2" fill="#ffd766"/><rect x="13.500" y="25" width="21" height="6" rx="2" fill="#f4e7c8"/></svg>';
 const verbs={toss:['close','Throw out'],pin:['pin','Pin'],squash:['squash','Squash'],note:['notes','Notebook']};
 function backpack({field,n,finish,controls,info,count,calm}){
  let t=R.trip(n),bag=[],book=[],next=0,phase='pack',tool=Object.keys(t.tools)[0],used={},right=0,k=0,tries=0,lost=null;
  const keys=Object.keys(t.tools);
  field.innerHTML=`<div class="ip-ask"></div><div class="ip-goals"></div><div class="ip-bag"></div><div class="ip-drops" aria-hidden="true"></div><div class="ip-kit"></div><span class="ip-hand" hidden>${hand}</span>`;
  const $$=q=>field.querySelector(q),ask=$$('.ip-ask'),goals=$$('.ip-goals'),win=$$('.ip-bag'),drops=$$('.ip-drops'),kit=$$('.ip-kit'),finger=$$('.ip-hand'),els=new Map();
  const coming=()=>t.notes[next],left=x=>t.tools[x]-(used[x]||0),stuck=()=>bag.reduce((s,m)=>s+(m.pinned?m.size:0),0);
  const speak=(x,who)=>`<div class="ip-talk ${who}">${bot(who==='guest'?'guest':'scout')}<p>${x}</p></div>`;
  function goalRow(){
   goals.innerHTML=t.asks.map(a=>{
    const heard=t.notes.findIndex(m=>m.k===a.k)<next,ok=R.recall(bag,book,a.k);
    return `<span class="${!heard?'':ok?'ok':'no'}" role="img" aria-label="${a.k}: ${!heard?'not heard yet':ok?'remembered':'lost'}">${tag(a.k)}</span>`}).join('');
  }
  function stack(){
   const c=coming(),risk=phase==='pack'&&c?R.falls(bag,c.size,t.cap):[];let base=0;
   for(const [m,e] of els)if(!bag.includes(m)){els.delete(m);e.remove()}
   bag.forEach((m,i)=>{
    let e=els.get(m);
    if(!e){e=document.createElement('button');e.type='button';e.dataset.act='block';els.set(m,e);win.append(e);
     if(!calm)e.animate?.([{transform:'translateY(-260%) rotate(-5deg)'},{transform:'none',offset:.7},{transform:'translateY(-7%)',offset:.85},{transform:'none'}],{duration:480,easing:'cubic-bezier(.4,0,.7,1)'})}
    e.dataset.i=i;e.className='ip-block'+(m.k?' key':'')+(m.pinned?' pinned':'')+(m.squashed?' flat':'')+(risk.includes(m)?' risk':'');
    e.style.bottom=base/t.cap*100+'%';e.style.height=m.size/t.cap*100+'%';base+=m.size;
    e.disabled=phase!=='pack';
    const txt=m.squashed?m.short:m.text;
    e.setAttribute('aria-label',txt+(risk.includes(m)?'. Falls out next':''));
    e.innerHTML=`${tag(m.k)}<span>${txt}</span>${m.pinned?`<i>${icon('pin')}</i>`:''}`;
   });
   count(`<span class="ip-mini">${bagArt}</span> ${R.load(bag)} / ${t.cap}`);
   return risk;
  }
  function tools(){
   const paper=t.tools.note?`<div class="ip-lines">${Array.from({length:t.tools.note},(_,i)=>`<p>${book[i]?tag(book[i].k)+(book[i].squashed?book[i].short:book[i].text):''}</p>`).join('')}</div>`:'';
   kit.innerHTML=(keys.length>1?`<div class="ip-toolrow">${keys.map(x=>`<button data-act="tool" data-x="${x}" aria-pressed="${x===tool}" ${left(x)?'':'disabled'}>${icon(verbs[x][0])}<b>${verbs[x][1]}</b><small>${left(x)}</small></button>`).join('')}</div>`
    :t.tools[keys[0]]<9&&keys[0]!=='note'?`<div class="ip-toolrow one"><span>${Array.from({length:t.tools[keys[0]]},(_,i)=>`<i class="${i<left(keys[0])?'':'gone'}">${icon(verbs[keys[0]][0])}</i>`).join('')}</span></div>`:'')+paper;
  }
  const hint=()=>keys.length>1?left(tool)?`${verbs[tool][1]}: tap a note in the bag`:'All your tools are used':{toss:'Tap a note to throw it out',pin:left('pin')?'Tap a note to pin it. Pinned notes never fall out.':'Both pins are used',squash:'Tap a note to squash it. Look what is left.',note:left('note')?'Tap a note to move it to the notebook':'The notebook is full'}[tool];
  function draw(){
   if(!left(tool)&&keys.length>1)tool=keys.find(left)||tool;
   const c=coming(),risk=stack();goalRow();tools();
   if(c){
    ask.innerHTML=speak(c.say,'guest');
    controls('put','down','Put it in',button('reset','retry','Start over'));
    info(risk.length?`No room! ${risk.length>1?risk.length+' old notes fall':'The oldest note falls'} out.`:bag.length?hint():'Everything it hears goes into its bag');
   }else{
    ask.innerHTML=speak('The bag is packed. Ask me anything!','me');
    controls('try','play','Ask '+myRobot().n,button('reset','retry','Start over'));info(hint());
   }
   field.parentElement.querySelector('.ip-main').classList.toggle('ip-nudge',!c||!risk.length);
   const chat=n===1&&!tries&&risk.some(m=>m.k)?bag.find(m=>!m.k):null;
   finger.hidden=!chat;
   if(chat){const a=field.getBoundingClientRect(),w=win.getBoundingClientRect(),b=bag.slice(0,bag.indexOf(chat)).reduce((s,m)=>s+m.size,0)+chat.size/2;finger.style.cssText=`left:58%;top:${(w.bottom-b/t.cap*w.height-a.top)/a.height*100}%`}
  }
  function spill(list){
   list.forEach((m,i)=>{const e=document.createElement('span');e.className='ip-drop'+(m.k?' key':'');e.innerHTML=tag(m.k)+m.text;e.style.setProperty('--i',i);drops.append(e);setTimeout(()=>e.remove(),1500+i*160)});
   if(list.length)click(240,70,.3);
  }
  function put(){
   const c=coming();if(!c)return;
   const out=R.falls(bag,c.size,t.cap);bag=bag.filter(m=>!out.includes(m));next++;
   const fits=t.cap-stuck()>=c.size;if(fits)bag.push(c);
   click(380,560,.1);draw();spill(fits?out:[...out,c]);
   const gone=out.find(m=>m.k&&!R.recall(bag,book,m.k));
   if(gone&&coming())info(`“${gone.text}” fell out. It is gone.`);
  }
  function use(i){
   const m=bag[i],how=tool;if(!m||!left(tool)&&!(tool==='pin'&&m.pinned))return;
   if(tool==='toss'){bag.splice(i,1);used.toss=(used.toss||0)+1;spill([m])}
   else if(tool==='pin'){used.pin=(used.pin||0)+(m.pinned?-1:1);m.pinned=!m.pinned;click(700,900,.1)}
   else if(tool==='squash'){if(m.squashed||m.size<2)return;m.squashed=true;m.size=1;used.squash=(used.squash||0)+1;click(500,140,.18)}
   else if(tool==='note'){bag.splice(i,1);m.pinned=false;book.push(m);used.note=(used.note||0)+1;click(420,760,.15)}
   draw();
   if(m.squashed&&m.k&&how==='squash')info(m.keeps?'Good squash. The important bit is still there.':'Too small! The part you need is gone.');
   if(how==='toss'&&m.k)info('Careful, that one was important.');
  }
  function question(){
   const a=t.asks[k],m=R.recall(bag,book,a.k),half=!m&&[...bag,...book].find(v=>v.k===a.k);
   phase='ask';stack();goalRow();
   if(m)right++;else lost=a;
   [...els.values()].forEach(e=>e.classList.remove('hit','bad'));
   const e=els.get(m||half);if(e)e.classList.add(m?'hit':'bad');
   ask.innerHTML=speak(a.q,'guest');
   const written=book.includes(m||half);
   kit.innerHTML=`${written?`<div class="ip-lines one"><p>${tag(a.k)}${m?m.text:half.short}</p></div>`:''}${speak(m?a.yes:half&&!a.no.startsWith('There')?`Something about that… ${half.short}?`:!half&&a.no.startsWith('There')?'I never heard about that.':a.no,'me '+(m?'ok':'no'))}`;
   info(m?written?'It looked in its notebook.':'It is still in the bag.':half?'You squashed that note too small.':'That note is gone, so it guesses.');
   count(`${icon('check')} ${right} / ${t.asks.length}`);
   controls('next','next',k<t.asks.length-1?'Next question':'Done');
   click(m?590:290,m?990:85,.16);
  }
  function over(){
   const all=t.asks.length,me=myRobot().n;
   if(right>=(all>3?all-1:all)){finish(right===all?3:2,right===all?`${me} remembered everything that mattered.`:`${me} remembered ${right} of ${all}. Good enough to pass.`);return}
   const was=right;reset();
   ask.innerHTML=speak(`I only knew ${was} of ${all}. Let’s pack again.`,'me');
   controls('again','retry','Pack again');info('The icons show what it has to remember');
  }
  function reset(){t=R.trip(n);bag=[];book=[];used={};next=0;k=0;right=0;phase='pack';tool=keys[0];tries++;els.forEach(e=>e.remove());els.clear();draw()}
  function action(a,b){
   if(a==='next'&&phase==='ask'){if(++k<t.asks.length)question();else over();return}
   if(phase!=='pack')return;
   if(a==='put')put();
   else if(a==='again')draw();
   else if(a==='block')use(+b.dataset.i);
   else if(a==='tool'){tool=b.dataset.x;draw();click()}
   else if(a==='reset')reset();
   else if(a==='try'&&!coming()){finger.hidden=true;k=0;right=0;question()}
  }
  draw();tries=0;
  return {action,running:()=>false,tick(){}};
 }
 const position=i=>`left:${(i%5)*20+10}%;top:${Math.floor(i/5)*20+10}%`;
 function grove({field,n,finish,controls,info,count}){
  const {board,trail}=R.grove(n,n>1&&Math.random()<.5);
  const total=board.split('B').length-1;
  let resets=0,undos=0;
  field.innerHTML=`<div class="ip-board ip-pond">${[...board].map((v,i)=>v==='.'?'':`<button class="ip-pad" data-act="hop" data-i="${i}" style="${position(i)}"></button>`).join('')}<span class="ip-rider" >${bot('scout')}</span><span class="ip-hand" hidden>${hand}</span></div>`;
  const rider=field.querySelector('.ip-rider'),finger=field.querySelector('.ip-hand'),pads=field.querySelectorAll('.ip-pad');
  const has=c=>trail.some(i=>board[i]===c);
  function draw(){
   const at=trail.at(-1),options=R.hops({board,trail}),found=trail.filter(i=>board[i]==='B').length;
   const next=n===1&&trail.length<4?R.route({board,trail})?.[0]:undefined;
   count(`${bot('tiny')}${found} / ${total}`);
   const locked=board.includes('K')&&!has('K'),closed=found<total||locked;
   pads.forEach(b=>{
    const i=+b.dataset.i,v=board[i],gone=R.sunk(board,trail,i)&&i!==at,visits=trail.filter(v=>v===i).length;
    b.className='ip-pad'+(gone?' sunk':'')+(options.includes(i)?' near':'')+(i===at?' here':'')+(v==='E'?' portal':'')+(v==='T'?' thick':'')+(v==='E'&&!closed?' open':'');
    b.disabled=gone||i===at;
    const thing=v==='B'?'Robot':v==='K'?'Key':v==='G'&&locked?'Gate':v==='E'?'Portal':v==='T'?'Thick stone':'Stone';
    b.setAttribute('aria-label',thing+', row '+(Math.floor(i/5)+1)+' column '+(i%5+1));
    b.innerHTML=gone?'':v==='T'?`<u>${'<i></i>'.repeat(2-visits)}</u>`:i===at?'':v==='B'?bot('friend'):v==='K'?icon('key'):v==='G'&&locked?icon('lock'):v==='E'?icon('flag'):'';
   });
   rider.style.cssText=position(at)+';--mine:'+myRobot().c;
   finger.hidden=next===undefined;if(next!==undefined)finger.style.cssText=position(next);
   if(trail.length>1)rider.animate?.(matchMedia('(prefers-reduced-motion: reduce)').matches?[]:[{marginTop:'0'},{marginTop:'-6%'},{marginTop:'0'}],{duration:220});
   info(!options.length?'No stone left to hop to. Undo a hop.':trail.length===2&&n===1?'See? The stone you left has sunk.':found===total&&!locked?'All aboard. Now to the green portal!':locked?'Fetch the key, it opens the gate':`${total-found} robot${total-found>1?'s':''} still waiting`);
   controls('undo','undo','Undo hop',button('reset','retry','Reset stones'));
   field.parentElement.querySelector('[data-act=undo]').disabled=trail.length===1;
  }
  function move(i){
   if(!R.hops({board,trail}).includes(i)){
    click(220,120);
    info(board[i]==='G'&&!has('K')?'Find the golden key first':board[i]==='E'?'First pick up every robot'+(board.includes('K')?' and the key':''):'Hop one stone sideways, up or down');
    return;
   }
   trail.push(i);draw();click(380,board[i]==='B'?1150:670,.17);
   if(board[i]==='E')finish(Math.max(1,3-Number(undos>0)-Number(resets>0||undos>3)),undos||resets?'Everyone is home. Fewer undos give more stars.':'Everyone is home, and you never had to go back.');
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
  const model=R.factory(n),{start,exit,belts,stations,bolted,path}=model;
  const colours=['#ff9650','#46dce7','#d3a6ff','#ffe074','#b6ef83'];
  let trace=null,time=0,index=0,trials=0,rotations=0,previous=-1,lastBelt=start;
  const fixed=i=>i===start||bolted.includes(i);
  const chip=j=>`<span class="ip-number" style="--tone:${colours[j]}">${j+1}</span>`;
  field.innerHTML=`<div class="ip-recipe">${bot('tiny')}${stations.map((_,j)=>icon('next')+chip(j)).join('')}${icon('next')}${icon('flag')}</div>
    <div class="ip-board ip-floor">${belts.map((d,i)=>{
     const m=stations.indexOf(i);
     if(i===exit)return `<span class="ip-belt ip-exit" style="${position(i)}">${icon('flag')}</span>`;
     if(d===null)return `<span class="ip-hole" style="${position(i)}"></span>`;
     return `<button data-act="rotate" data-i="${i}" style="${position(i)}" class="ip-belt ${i===start?'ip-start':''} ${bolted.includes(i)?'ip-bolted':''}" ${fixed(i)?'disabled':''}>${bolted.includes(i)?'<u><i></i><i></i><i></i><i></i></u>':''}${icon('arrow')}${m>=0?chip(m):''}</button>`;
    }).join('')}<span class="ip-rider">${bot('builder')}</span><span class="ip-hand" hidden>${hand}</span></div>`;
  const rider=field.querySelector('.ip-rider'),pieces=field.querySelectorAll('button.ip-belt'),finger=field.querySelector('.ip-hand');
  // Light up the belts the robot would ride right now.
  function flow(){
   const on=new Set;let i=start;
   while(i>=0&&i!==exit&&belts[i]!=null&&!on.has(i)){on.add(i);i=R.neighbour(i,belts[i])}
   pieces.forEach(b=>b.classList.toggle('ip-flow',!trace&&on.has(+b.dataset.i)));
   const wrong=n===1&&!trace?path.slice(0,-1).find((v,j)=>R.neighbour(v,belts[v])!==path[j+1]):undefined;
   finger.hidden=wrong===undefined;if(wrong!==undefined)finger.style.cssText=position(wrong);
   field.parentElement.querySelector('.ip-main').classList.toggle('ip-nudge',!trace&&i===exit);
  }
  function draw(){
   pieces.forEach(b=>{
    const i=+b.dataset.i,d=belts[i],m=stations.indexOf(i);
    b.style.setProperty('--direction',d*90+'deg');
    if(i===start)b.dataset.dir=d;
    b.setAttribute('aria-label',(m<0?'Belt':'Machine '+(m+1))+' pointing '+['up','right','down','left'][d]+', row '+(Math.floor(i/5)+1)+' column '+(i%5+1));
    b.disabled=fixed(i)||!!trace;
    b.classList.remove('ip-fault','ip-done');
   });
   rider.style.cssText=position(start);rider.firstChild.className='ip-bot builder';rider.firstChild.style.removeProperty('--shell');
   count(`${icon('turn')} ${rotations}`);
   controls(trace?'stop':'run',trace?'undo':'play',trace?'Stop':'Start');flow();
  }
  function action(k,b){
   if(k==='rotate'&&!trace){
    const i=+b.dataset.i;if(fixed(i))return;
    belts[i]=(belts[i]+1)%4;rotations++;draw();click(520,270);
    info('Yellow arrows show where the robot goes now');
   }else if(k==='run'&&!trace){
    trace=R.run(model);index=0;time=0;previous=-1;trials++;draw();info('Here it goes');click();
   }else if(k==='stop'&&trace){trace=null;draw();info('Tap a belt to turn it')}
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
    finish(Math.max(1,3-Number(trials>1)-Number(trials>3)),trials===1?'Your robot is ready, at the first try.':`Your robot is ready, after ${trials} tries.`);return;
   }
   const msg={edge:'It fell off. Turn the red belt.',loop:'It goes round in circles. Turn a belt in the ring.',missing:'It missed a number on the way.',order:'Wrong order. The robot needs 1 first, then 2, and so on.'};
   rider.style.cssText=position(start);info(msg[trace.result]);click(230,90,.28);trace=null;
   pieces.forEach(b=>b.disabled=fixed(+b.dataset.i));
   if(previous===exit)previous=lastBelt;
   field.querySelector(`[data-i="${previous}"]`)?.classList.add('ip-fault');
   controls('run','play','Start again');flow();
  }
  draw();info(stations.length>1?'Pass '+stations.map((_,j)=>j+1).join(', ')+', then the flag':'Pass number 1, then the flag');
  return {action,tick,running:()=>!!trace};
 }
 return {open,close,myRobot,progress,has:g=>g==='robot'||games.includes(g)};
})();
