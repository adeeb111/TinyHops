// One companion drawing for the stage, the illustrated reader and lesson diagrams.
const pipArt=(look=0,mood='ok')=>`<g class="story-pip" fill="var(--metal,#abe8eb)" stroke="#21394a" stroke-width="1.6" stroke-linejoin="round">
 <ellipse cx="0" cy="-2" rx="20" ry="2.5" fill="#091e35" opacity=".25" stroke="none"/>
 <rect x="-14" y="-12" width="11" height="11" rx="5"/><rect x="3" y="-12" width="11" height="11" rx="5"/>
 <rect x="-14" y="-27" width="28" height="21" rx="10" fill="#fff1cf"/>
 <ellipse cx="-14" cy="-14" rx="4" ry="6"/><ellipse cx="14" cy="-14" rx="4" ry="6"/>
 <g class="pip-helmet"><path d="M0 -49l-2 -11" stroke-width="2.4"/><circle cx="-2" cy="-60" r="3.4" fill="#ffc13e"/>
 <rect x="-21" y="-53" width="42" height="31" rx="15" fill="#fff3d8"/>
 <path d="M-20 -39Q-21 -22 0 -22Q20 -22 20 -39Q17 -34 0 -34Q-17 -34 -20 -39" stroke="none"/>
 <g transform="translate(${look*.65} 0)"><rect x="-17" y="-48" width="34" height="22" rx="11" fill="#09283d"/>
 <g class="pip-eyes" fill="${mood==='sad'?'#ffb669':'#6bfaff'}" stroke="none"><ellipse cx="-7" cy="-37" rx="3.2" ry="5"/><ellipse cx="7" cy="-37" rx="3.2" ry="5"/></g>
 <path class="pip-smile" d="M-11 -36q4 -7 8 0m6 0q4 -7 8 0" stroke="#6bfaff" fill="none" stroke-linecap="round" stroke-width="2.8"/></g></g>
 <path d="M-10 -22Q-24 -28 -28 -20Q-16 -21 -12 -17L-23 -13Q-14 -10 -9 -18Q9 -16 14 -23L13 -26Q3 -21 -10 -22Z" fill="#ffc134" stroke="#a96216" stroke-width="1.1"/>
 <circle cx="0" cy="-13" r="2.3" fill="#008e8a" stroke="none"/></g>`;
// The cast: small drawn people for the stories. x is the middle, y the bottom, look -3..3 turns the head.
const CH=(x,y,who,mood='ok',look=0,z=1)=>{const l=look,eye=`<circle cx="${l-4.5}" cy="-41" r="1.7" class="ey"/><circle cx="${l+4.5}" cy="-41" r="1.7" class="ey"/>`,mo=`<path class="l" d="${{ok:`M${l-4} -36Q${l} -32 ${l+4} -36`,sad:`M${l-4} -33Q${l} -37 ${l+4} -33`,hm:`M${l-3} -34.5H${l+3}`}[mood]}"/>`,
 body=c=>`<path class="${c}" d="M-20 0V-13C-20 -25 -11 -29 0 -29S20 -25 20 -13V0Z"/>`,head='<circle cx="0" cy="-42" r="13" class="f"/>',top=c=>`<path class="${c}" d="M-13 -41C-15 -60 15 -60 13 -41C${9+l} -50 ${-3+l} -51 -13 -41Z"/>`;
 const D={nadia:`<path class="k" d="M-16 -40C-19 -63 19 -63 16 -40V-25H-16Z"/>${body('g')}${head}${top('k')}${eye}${mo}`,
 omar:`${body('g')}${head}<path class="k" d="M-13 -46C-10 -59 10 -59 13 -46C7 -51 -7 -51 -13 -46Z"/>${eye}<path class="k" d="M${l-7} -34.5C${l-5} -39 ${l+5} -39 ${l+7} -34.5C${l+3} -36 ${l-3} -36 ${l-7} -34.5Z"/><path class="l" d="M${l-3} ${mood=='ok'?-33:-32}Q${l} ${mood=='ok'?-31:-33} ${l+3} ${mood=='ok'?-33:-32}"/>`,
 june:`${body('f')}<circle cx="-11" cy="-51" r="6" class="g"/><circle cx="0" cy="-56" r="7" class="g"/><circle cx="11" cy="-51" r="6" class="g"/><circle cx="-14" cy="-42" r="5" class="g"/><circle cx="14" cy="-42" r="5" class="g"/>${head}${eye}${mo}`,
 sam:`${body('f')}<path class="l" d="M-7 -28L0 -20L7 -28"/>${head}${top('g')}${eye}${mo}<path class="l" d="M-14 -42A14 15 0 0 1 14 -42M-13 -35Q-11 -29 ${l-4} -30"/><rect x="-17" y="-46" width="6" height="11" rx="3" class="k"/><rect x="11" y="-46" width="6" height="11" rx="3" class="k"/>`,
 ines:`${body('k')}<circle cx="0" cy="-59" r="6" class="g"/>${head}${top('g')}${eye}${mo}<circle cx="${l-5}" cy="-41" r="4.6" class="l"/><circle cx="${l+5}" cy="-41" r="4.6" class="l"/>`,
 tom:`${body('g')}<path class="f" d="M-9 0V-16H9V0M-9 -16L-12 -26M9 -16L12 -26"/>${head}<path class="k" d="M-14 -44C-14 -61 14 -61 14 -44Z"/><rect x="${l>=0?-8:-20}" y="-47" width="28" height="4.5" rx="2" class="k"/>${eye}${mo}`,
 bot:who==='bot'?pipArt(l,mood):''};
 return `<g class="ch p-${who}" transform="translate(${x} ${y}) scale(${z})">${D[who]}</g>`};
const SH=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="5" class="shd"/>`,
// a desk stands in front of whoever is behind it
DK=(x,y,w,h=34)=>SH(x+w/2,y+h+7,w/2+6)+`<rect x="${x-6}" y="${y}" width="${w+12}" height="8" rx="3" class="dkt"/><rect x="${x}" y="${y+8}" width="${w}" height="${h}" class="dkf"/>`,
PC=(x,y,t='',c='')=>`<rect x="${x-3}" y="${y-8}" width="6" height="8" class="dkt"/><rect x="${x-22}" y="${y-36}" width="44" height="29" rx="4" class="scr ${c}"/>`+(t?FT(x,y-17,t,'s '+c):''),
PP=(x,y,n,w=34)=>Array.from({length:n},(_,i)=>`<rect x="${x+(i*7%5)-2}" y="${y-4-i*4}" width="${w}" height="4" rx="1" class="pp"/>`).join(''),
BU=(x,y,w,t,tx,r=t.length)=>`<path class="bub" d="M${x+8} ${y}H${x+w-8}Q${x+w} ${y} ${x+w} ${y+8}V${y+r*17+4}Q${x+w} ${y+r*17+12} ${x+w-8} ${y+r*17+12}H${tx+7}L${tx} ${y+r*17+20}L${tx-5} ${y+r*17+12}H${x+8}Q${x} ${y+r*17+12} ${x} ${y+r*17+4}V${y+8}Q${x} ${y} ${x+8} ${y}Z"/>`+t.map((s,i)=>FT(x+w/2,y+20+i*17,s,'')).join(''),
// the back of the room, light grey
RM=(items='')=>`<g class="bk"><path d="M0 142H360"/>${items}</g>`,
WN=(x,y)=>`<rect x="${x}" y="${y}" width="54" height="44" rx="3"/><path d="M${x+27} ${y}V${y+44}M${x} ${y+22}H${x+54}"/>`,
BK=(x,y,w=92)=>`<rect x="${x}" y="${y}" width="${w}" height="${88}" rx="3"/>`+[0,1,2].map(r=>`<path d="M${x} ${y+28+r*29}H${x+w}"/>`+Array.from({length:Math.floor(w/11)-1},(_,i)=>`<rect x="${x+6+i*11}" y="${y+7+r*29+(i*5+r*3)%7}" width="7" height="${21-(i*5+r*3)%7}"/>`).join('')).join('');
// One opening scene per lesson.
const SCENE={
team:['The team: two customers in front, the helpdesk and the robot behind the desk',()=>RM(WN(20,20)+WN(290,20))+CH(156,134,'tom','ok',2,.9)+CH(206,134,'sam','ok',0,.9)+CH(256,134,'ines','ok',-2,.9)+CH(310,134,'bot','ok',-3,1.05)+DK(134,130,208,30)+SH(36,164,24)+CH(36,164,'nadia','ok',3,1.15)+SH(92,164,24)+CH(92,164,'omar','ok',3,1.15)],
whatai:['Sam at his desk with a tall stack of mail',()=>RM(WN(20,30))+PP(228,128,17,40)+CH(150,132,'sam','hm',3)+DK(70,128,220)+PP(96,128,7,40)+BU(180,8,124,['200 today'],196)],
learns:['Nadia asks Tom how long the job will take',()=>RM(WN(276,26))+SH(104,160,28)+SH(236,160,28)+CH(236,160,'nadia','ok',-3,1.15)+CH(104,160,'tom','hm',3,1.15)+`<rect x="22" y="138" width="46" height="24" rx="4" class="dkf"/><path d="M36 138V131H54V138" class="ln on"/>`+BU(150,18,124,['How long will','it take?'],226)],
neural:['Sam on the phone, his screen shows a line down',()=>RM(WN(20,28))+CH(140,132,'sam','sad',3)+DK(60,128,240)+PC(214,128,'down','dn')+PP(80,128,3)+BU(120,6,140,['Is it really down?'],150)],
words:['The robot looks at a letter it can only read as numbers',()=>RM(BK(12,40))+CH(180,132,'bot','hm',-2,1.1)+DK(110,128,220)+PC(278,128,'modem')+BU(196,8,130,['7, 2, 9 ... ?'],208)],
models:['The robot writes an answer one piece at a time',()=>RM(WN(282,24))+SH(60,160,26)+CH(60,160,'nadia','ok',3,1.1)+CH(226,132,'bot','ok',-3,1.1)+DK(150,128,180)+PP(280,128,4)+BU(96,10,150,['The modem has lost','its ...'],222)],
rag:['The robot in front of a bookcase it has never opened',()=>RM(BK(228,40,120))+SH(56,160,26)+CH(56,160,'nadia','hm',3,1.1)+CH(208,132,'bot','ok',-3,1.1)+DK(140,128,150)+BU(14,14,122,['ERR-4471?'],60)+BU(150,6,120,['It overheated!'],200)],
gemini:['A receptionist in front, specialists behind her',()=>RM()+CH(150,112,'tom','ok',0,.8)+CH(210,112,'sam','ok',0,.8)+CH(270,112,'june','ok',0,.8)+CH(330,112,'omar','hm',-2,.8)+`<g class="bk"><path d="M118 112H360"/></g>`+CH(92,134,'ines','ok',3,1.1)+DK(30,130,130)+FT(95,158,'Reception','b')+FT(240,134,'Experts','m')],
prompts:['Sam hands the robot a note',()=>RM(WN(20,26))+SH(90,160,28)+CH(90,160,'sam','ok',3,1.15)+CH(262,132,'bot','hm',-3,1.1)+DK(196,128,136)+`<rect x="126" y="112" width="42" height="30" rx="2" class="pp" transform="rotate(-8 147 127)"/><path d="M133 122l27 -4M134 129l20 -3" class="ln on" stroke-width="1.6"/>`+BU(140,12,136,['Sort this mail.'],152)],
context:['The robot almost disappears behind a full desk',()=>RM(BK(12,40))+CH(200,132,'bot','sad',0,1.1)+DK(110,128,220)+PP(118,128,16,40)+PP(238,128,20,40)+PP(280,128,11,40)+BU(206,2,118,['Who are you?'],214)],
evals:['Ines checks the answers while the robot takes a test',()=>RM(WN(20,26))+CH(120,132,'bot','hm',2,1.1)+DK(50,128,150)+PP(140,128,3,40)+SH(278,160,28)+CH(278,160,'ines','ok',-3,1.15)+`<rect x="226" y="112" width="30" height="38" rx="3" class="pp"/><path d="M232 122l3 3 6 -6M232 134l3 3 6 -6M245 123H251M245 135H251" class="ln on" stroke-width="1.6"/>`+BU(170,8,150,['16 out of 20. Again.'],262)]
};
const AV=(w,m='ok')=>`<svg class="vz av" viewBox="-24 -68 48 68" aria-hidden="true">${CH(0,0,w,m)}</svg>`,WHO={nadia:'Nadia, customer',omar:'Omar, customer',june:'June, customer',sam:'Sam, helpdesk',ines:'Ines, manager',tom:'Tom, technician',bot:'The model'},
sceneHTML=id=>SCENE[id]?`<svg class="vz scn" viewBox="0 0 360 172" role="img" aria-label="${SCENE[id][0]}">${SCENE[id][1]()}</svg>`:'',
sayHTML=x=>`<div class="sy">${AV(x[1],x[3])}<div><span class="sm mute">${WHO[x[1]]}</span><p>${cmd(x[2])}</p></div></div>`;
