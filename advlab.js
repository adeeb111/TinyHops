// The experiments of "Beyond the basics". All of them really calculate, in the page, with small programs.
const ADV=(()=>{
const RND=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},
 clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),softmax=z=>{const m=Math.max(...z),e=z.map(v=>Math.exp(v-m)),s=e.reduce((a,b)=>a+b,0);return e.map(v=>v/s)},argm=a=>a.indexOf(Math.max(...a)),
 gauss=r=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.283*r()),
 // ---- a maze and a learner: S start, G goal, X pit, # wall
 MAZE=t=>{const R=t.trim().split('\n').map(x=>x.trim()),w=R[0].length,h=R.length,c=R.join('');return{w,h,c,S:c.indexOf('S'),G:c.indexOf('G'),free:[...c].map((x,i)=>x!='#'?i:-1).filter(i=>i>=0)}},
 DIR=[[0,-1],[1,0],[0,1],[-1,0]],
 go=(m,s,a)=>{const x=s%m.w+DIR[a][0],y=(s/m.w|0)+DIR[a][1],n=x<0||y<0||x>=m.w||y>=m.h?s:y*m.w+x;return m.c[n]=='#'?s:n},
 QT=m=>Array.from({length:m.w*m.h},()=>[0,0,0,0]),
 best=(q,r)=>{const m=Math.max(...q),b=[0,1,2,3].filter(i=>q[i]==m);return b[r()*b.length|0]},
 // one attempt. o: eps curiosity, max steps, from start, model (what it remembers), plan (imagined steps for each real one)
 TRY=(m,Q,r,o={})=>{let s=o.from??m.S,n=0;const eps=o.eps??.15,al=.5,ga=.95,M=o.model;const up=(s,a,R,t,end)=>{Q[s][a]+=al*(R+(end?0:ga*Math.max(...Q[t]))-Q[s][a])};
  for(;n<(o.max||400);){const a=r()<eps?r()*4|0:best(Q[s],r),t=go(m,s,a),x=m.c[t],end=x=='G'||x=='X',R=x=='G'?1:x=='X'?-1:0;up(s,a,R,t,end);n++;if(M){M.set(s*4+a,[R,t,end]);const K=[...M.keys()];for(let i=0;i<(o.plan||0);i++){const k=K[r()*K.length|0],[R2,t2,e2]=M.get(k);up(k>>2,k&3,R2,t2,e2)}}s=t;if(end)return{n,win:x=='G'}}return{n,win:false}},
 WALK=(m,Q)=>{let s=m.S;const P=[s];while(P.length<200){if(Math.max(...Q[s])<=0)break;const a=argm(Q[s]),t=go(m,s,a);P.push(t);s=t;if(m.c[s]=='G')return{P,win:1};if(m.c[s]=='X'||P.indexOf(s)<P.length-1)break}return{P,win:0}},
 GRID=(m,Q,at)=>{const C=Math.min(34,340/m.w),x0=(360-C*m.w)/2,H=C*m.h+8;let mx=1e-6;if(Q)Q.forEach(q=>mx=Math.max(mx,...q));return[H,[...m.c].map((c,i)=>{const x=x0+i%m.w*C,y=4+(i/m.w|0)*C,v=Q?Math.max(...Q[i]):0,cx=x+C/2,cy=y+C/2;let s=`<rect x="${(x+1).toFixed(1)}" y="${(y+1).toFixed(1)}" width="${C-2}" height="${C-2}" rx="4" class="${c=='#'?'wal':c=='G'?'c4':c=='X'?'c2':'cel'}"/>`;if(v>0&&!'#GX'.includes(c)){s+=`<rect x="${(x+1).toFixed(1)}" y="${(y+1).toFixed(1)}" width="${C-2}" height="${C-2}" rx="4" class="c1" opacity="${(.12+.6*v/mx).toFixed(2)}"/>`;const a=argm(Q[i]),d=DIR[a],p=[-d[1],d[0]],q=C*.2;s+=`<path d="M${cx+d[0]*q} ${cy+d[1]*q}L${cx-d[0]*q+p[0]*q} ${cy-d[1]*q+p[1]*q}L${cx-d[0]*q-p[0]*q} ${cy-d[1]*q-p[1]*q}Z" class="arw"/>`}if(c=='S'&&!(v>0))s+=FT(cx,cy+4,'S','b');return s}).join('')+(at!=null?`<circle cx="${x0+at%m.w*C+C/2}" cy="${4+(at/m.w|0)*C+C/2}" r="${C*.3}" class="bugm"/>`:'')]},
 M1=MAZE(`S..#....
 .#...#..
 .#.#..#.
 ...#X...
 .#...#.G`),
 M2=MAZE(`S...#.......
 .##.#.####..
 ..#...#.....
 #.#####.###.
 ..#...#.#...
 .##.#...#.#.
 ....#.#...#G`),
 M3=MAZE(`S...#.......
 .##.#.####..
 ..#...#.....
 #.#####.###.
 ..#...#.#...
 .##.#...#.##
 ....#.#....G`),
 // how many real steps until the way is reliable
 NEED=(m,o,seed)=>{const r=RND(seed),Q=QT(m),M=o.plan?new Map:null;let st=0;for(let e=0;e<400;e++){st+=TRY(m,Q,r,{eps:.1,max:2000,model:M,plan:o.plan}).n;if(WALK(m,Q).win)return st}return st},
 // three students in the big maze
 DISTS=m=>{const D=Array(m.c.length).fill(1e9),q=[m.G];D[m.G]=0;while(q.length){const s=q.shift();for(let a=0;a<4;a++){const t=go(m,s,a);if(t!=s&&D[t]>D[s]+1){D[t]=D[s]+1;q.push(t)}}}return D},
 SCHOOL=(kind,seed)=>{const r=RND(seed),m=M2,Q=QT(m);let st=0,e=0;if(kind=='moved'){const r2=RND(seed+99);for(let i=0;i<300;i++)TRY(M3,Q,r2,{max:2000,eps:.25})}const D=DISTS(m),F=m.free.filter(i=>D[i]<1e8&&i!=m.G).sort((a,b)=>D[a]-D[b]);let lim=3;for(;e<600;e++){let from=m.S;if(kind=='easy'&&lim<D[m.S]){const c=F.filter(i=>D[i]<=lim&&D[i]>lim-4);from=c[r()*c.length|0]}const t=TRY(m,Q,r,{max:60,eps:.2,from});st+=t.n;if(kind=='easy'&&F.filter(i=>D[i]<=lim&&D[i]>lim-4).every(i=>Math.max(...Q[i])>0))lim+=2;if(WALK(m,Q).win)break}return{Q,tries:e+1,steps:st}},
 // ---- a tiny network, two inputs, one hidden layer
 MOONS=(n,seed,no)=>{const r=RND(seed);return Array.from({length:n},(_,i)=>{const k=i%2,t=Math.PI*r();return[(k?1-Math.cos(t):Math.cos(t))-.5+gauss(r)*no,(k?.5-Math.sin(t):Math.sin(t))-.25+gauss(r)*no,k]})},
 NETT=(H,D,ep,seed)=>{const r=RND(seed),W=Array.from({length:H},()=>[gauss(r)*1.5,gauss(r)*1.5,gauss(r)]),V=Array.from({length:H},()=>gauss(r)*.3);let b=0,lr=.6;const mW=W.map(w=>w.map(()=>0)),mV=V.map(()=>0);let mb=0;for(let e=0;e<ep;e++){const gW=W.map(()=>[0,0,0]),gV=V.map(()=>0);let gb=0;for(const[x,y,k]of D){const h=W.map(w=>Math.tanh(w[0]*x+w[1]*y+w[2]));let z=b;for(let j=0;j<H;j++)z+=V[j]*h[j];const p=1/(1+Math.exp(-z)),d=(p-k)/D.length;gb+=d;for(let j=0;j<H;j++){gV[j]+=d*h[j];const u=d*V[j]*(1-h[j]*h[j]);gW[j][0]+=u*x;gW[j][1]+=u*y;gW[j][2]+=u}}for(let j=0;j<H;j++){mV[j]=.9*mV[j]+gV[j];V[j]-=lr*mV[j];for(let i=0;i<3;i++){mW[j][i]=.9*mW[j][i]+gW[j][i];W[j][i]-=lr*mW[j][i]}}mb=.9*mb+gb;b-=lr*mb}return{W,V,b}},
 RUNN=(N,x,y,off)=>{let z=N.b;for(let j=0;j<N.V.length;j++)if(!off||!off.has(j))z+=N.V[j]*Math.tanh(N.W[j][0]*x+N.W[j][1]*y+N.W[j][2]);return z},
 ACC=(N,D,off)=>D.filter(d=>(RUNN(N,d[0],d[1],off)>0)==!!d[2]).length/D.length,
 // cut the weakest connections, then round what is left. bits 1..8
 CUT=(N,cut,bits)=>{const all=[...N.W.flat(),...N.V],s=all.map(Math.abs).sort((a,b)=>a-b),lim=cut?s[Math.min(s.length-1,Math.floor(s.length*cut)-1)]:-1,f=(v,mx)=>{if(Math.abs(v)<=lim)return 0;if(bits>=16)return v;const n=Math.max(1,2**(bits-1)-1);return Math.round(v/mx*n)/n*mx||(bits==1?Math.sign(v)*mx:0)},a=Math.max(...N.W.flat().map(Math.abs)),c=Math.max(...N.V.map(Math.abs));return{W:N.W.map(w=>w.map(v=>f(v,a))),V:N.V.map(v=>f(v,c)),b:N.b,left:all.filter(v=>Math.abs(v)>lim).length,all:all.length}},
 MAPN=(fn,D,o={})=>{const w=o.w||300,h=o.h||170,x0=o.x??(360-w)/2,y0=o.y??4,nx=o.nx||30,ny=o.ny||17,X=v=>x0+(v+1.9)/3.8*w,Y=v=>y0+h-(v+1.1)/2.2*h;let s='';for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const z=fn((i+.5)/nx*3.8-1.9,(j+.5)/ny*2.2-1.1);s+=`<rect x="${(x0+i*w/nx).toFixed(1)}" y="${(y0+h-(j+1)*h/ny).toFixed(1)}" width="${(w/nx+.6).toFixed(1)}" height="${(h/ny+.6).toFixed(1)}" class="${z>0?'c2':'c1'}" opacity="${(.12+.45*Math.min(1,Math.abs(z)/(o.k||4))).toFixed(2)}"/>`}return s+(D||[]).map(d=>`<circle cx="${X(d[0]).toFixed(1)}" cy="${Y(d[1]).toFixed(1)}" r="3" class="${d[2]?'c2':'c1'}" stroke="var(--bg)"/>`).join('')},
 // ---- 8 by 8 pictures: a cross, a ring, a stroke
 SHAPES=[(x,y)=>x==3||x==4||y==3||y==4,(x,y)=>{const d=Math.hypot(x-3.5,y-3.5);return d>1.9&&d<3.6},(x,y)=>Math.abs(x+y-7)<=1],SNAME=['cross','ring','stroke'],
 PIC=(k,r,no)=>Array.from({length:64},(_,i)=>clamp((SHAPES[k](i%8,i/8|0)?.8:.2)+gauss(r)*no,0,1)),
 SEER=()=>{const r=RND(5),D=Array.from({length:240},(_,i)=>[PIC(i%3,r,.22),i%3]),W=[0,1,2].map(()=>Array(65).fill(0));for(let e=0;e<60;e++){const g=W.map(()=>Array(65).fill(0));for(const[p,k]of D){const q=softmax(W.map(w=>w.reduce((a,v,i)=>a+v*(i<64?p[i]-.5:1),0)));q.forEach((v,c)=>{const d=v-(c==k);for(let i=0;i<65;i++)g[c][i]+=d*(i<64?p[i]-.5:1)})}W.forEach((w,c)=>w.forEach((_,i)=>w[i]-=.03*g[c][i]))}return W},
 SEE8=(W,p)=>softmax(W.map(w=>w.reduce((a,v,i)=>a+v*(i<64?p[i]-.5:1),0))),
 // ---- evolution: a way around two walls
 WALLS=[[130,0,14,112],[226,62,14,118]],
 FLY=g=>{let x=20,y=90,a=0;const P=[[x,y]];for(const t of g){a=clamp(a+t,-1.5,1.5);x+=9*Math.cos(a);y+=9*Math.sin(a);if(y<4||y>176||x>356||WALLS.some(w=>x>w[0]-3&&x<w[0]+w[2]+3&&y>w[1]&&y<w[1]+w[3])){return{P,hit:1,d:Math.hypot(330-x,90-y)}}P.push([x,y]);if(Math.hypot(330-x,90-y)<14)return{P,win:1,d:0}}return{P,d:Math.hypot(330-x,90-y)}},
 // the score: how close it came, and whether it got past each wall
 FIT=f=>f.win?2000-f.P.length*5:1000-f.d-(f.hit?60:0),
 EVO=(pop,r,mu)=>{const S=pop.map(g=>({g,f:FIT(FLY(g))})).sort((a,b)=>b.f-a.f),top=S.slice(0,10);return[S[0].g,S[1].g,...Array.from({length:pop.length-2},()=>{const a=top[r()*10|0].g,b=top[r()*10|0].g,c=r()*a.length|0;return a.map((v,i)=>(i<c?v:b[i])+(r()<.12?gauss(r)*mu:0))})]},
 // ---- a swarm that collects
 SWARM=(n,mode,seed)=>{const r=RND(seed),W=18,H=10,it=new Set;while(it.size<26)it.add(r()*W*H|0);const seen=new Uint8Array(W*H),B=Array.from({length:n},(_,i)=>({x:W/2|0,y:H/2|0,i})),fr=[];let t=0,got=0;const goals=new Map;
  while(it.size&&t<3000){for(const b of B){let gx,gy;if(mode=='alone'){const k=r()*4|0;b.x=clamp(b.x+DIR[k][0],0,W-1);b.y=clamp(b.y+DIR[k][1],0,H-1)}else{const own=p=>mode=='zones'?((p%W)*n/W|0)==b.i:true;let bst=null,bd=1e9;for(let p=0;p<W*H;p++)if(!seen[p]&&own(p)){if(mode=='talk'&&[...goals].some(([k,v])=>k!=b.i&&v==p))continue;const d=Math.abs(p%W-b.x)+Math.abs((p/W|0)-b.y);if(d<bd){bd=d;bst=p}}if(bst!=null){goals.set(b.i,bst);const dx=bst%W-b.x,dy=(bst/W|0)-b.y;if(Math.abs(dx)>=Math.abs(dy)&&dx)b.x+=Math.sign(dx);else b.y+=Math.sign(dy)}}const p=b.y*W+b.x;seen[p]=1;it.delete(p)}t++;if(t<=400)fr.push([B.map(b=>[b.x,b.y]),new Set(it)])}return{t,fr,W,H}},
 // ---- guess a code: 4 places, 5 letters
 CODES=Array.from({length:625},(_,i)=>[i/125|0,(i/25|0)%5,(i/5|0)%5,i%5]),FITS=(a,b)=>a.reduce((s,v,i)=>s+(v==b[i]),0),
 CRACK=(kind,sec,r)=>{const L=[];let C=CODES.map((_,i)=>i);for(;L.length<4000;){const g=C[r()*C.length|0],f=FITS(CODES[g],sec);L.push([CODES[g],f]);if(f==4)break;if(kind=='notes')C=C.filter(i=>i!=g);if(kind=='thinks')C=C.filter(i=>i!=g&&FITS(CODES[i],CODES[g])==f)}return L},
 // ---- a net that reads digits, with and without the rule a + b = c
 READ=(d,no,r)=>softmax(Array.from({length:10},(_,i)=>(i==d?2.2:0)+gauss(r)*no)),
 RULE=(A,B,C)=>{let m=-1,o;for(let a=0;a<10;a++)for(let b=0;a+b<10;b++){const p=A[a]*B[b]*C[a+b];if(p>m){m=p;o=[a,b,a+b]}}return o},
 SUMS=(no,n,seed)=>{const r=RND(seed);let k=0,l=0;for(let i=0;i<n;i++){const a=r()*10|0,b=r()*(10-a)|0,T=[a,b,a+b],P=T.map(d=>READ(d,no,r)),x=P.map(argm),y=RULE(...P);k+=x.every((v,j)=>v==T[j]);l+=y.every((v,j)=>v==T[j])}return[k/n,l/n]},
 // ---- did the restart help? Bad lines get restarted more often.
 LINES=(coin,seed)=>{const r=RND(seed),D=[];for(let i=0;i<4000;i++){const bad=r()<.4,re=coin?r()<.5:r()<(bad?.85:.12),ok=r()<(bad?.35:.85)+(re?.12:0);D.push([bad,re,ok])}const f=(q)=>{const L=D.filter(q);return L.length?L.filter(d=>d[2]).length/L.length:0};return{all:[f(d=>d[1]),f(d=>!d[1])],bad:[f(d=>d[0]&&d[1]),f(d=>d[0]&&!d[1])],good:[f(d=>!d[0]&&d[1]),f(d=>!d[0]&&!d[1])]}},
 // ---- how many bits does a text need, if you guess the next letter from the last k?
 BITS=(t,k)=>{const C=new Map;let b=0;const per=[];for(let i=0;i<t.length;i++){let p=1/64;for(let j=0;j<=k&&j<=i;j++){const m=C.get(t.slice(i-j,i)+'|'+j);if(m){const n=m.n,c=m[t[i]]||0,u=m.u;p=(c+u*p)/(n+u)}}const v=-Math.log2(p);b+=v;per.push(v);for(let j=0;j<=k&&j<=i;j++){const q=t.slice(i-j,i)+'|'+j;let m=C.get(q);if(!m)C.set(q,m=Object.assign(Object.create(null),{n:0,u:0}));if(!m[t[i]])m.u++;m[t[i]]=(m[t[i]]||0)+1;m.n++}}return{b,per}},
 // ---- trust: share or cheat, many times
 PLAYERS={kind:['Always shares',()=>1],cheat:['Always cheats',()=>0],copy:['Copies you',(me,you)=>you.length?you.at(-1):1],grudge:['Never forgives',(me,you)=>you.every(x=>x)?1:0],forgive:['Copies, but forgives',(me,you,r)=>!you.length||you.at(-1)||r()<.25?1:0]},
 MATCH=(a,b,n,no,r)=>{const A=[],B=[];let x=0,y=0;for(let i=0;i<n;i++){let p=PLAYERS[a][1](A,B,r),q=PLAYERS[b][1](B,A,r);if(r()<no)p=1-p;if(r()<no)q=1-q;A.push(p);B.push(q);x+=p?q?3:0:q?5:1;y+=q?p?3:0:p?5:1}return[x/n,y/n]},
 CUP=(pop,no,gens,seed)=>{const r=RND(seed),K=Object.keys(PLAYERS),T={};K.forEach(a=>K.forEach(b=>{let s=0;for(let i=0;i<6;i++)s+=MATCH(a,b,100,no,r)[0];T[a+b]=s/6}));let P={...pop};const H=[P];for(let g=0;g<gens;g++){const F={};let tot=0;K.forEach(a=>{F[a]=K.reduce((s,b)=>s+P[b]*T[a+b],0);tot+=P[a]*F[a]});P=Object.fromEntries(K.map(a=>[a,P[a]*F[a]/tot]));H.push(P)}return H},
 COLL=n=>{const L=[n];while(n!=1&&L.length<2000){n=n%2?3*n+1:n/2;L.push(n)}return L};
return{DISTS,RND,M1,M2,QT,TRY,WALK,GRID,NEED,SCHOOL,MOONS,NETT,RUNN,ACC,CUT,MAPN,SHAPES,SNAME,PIC,SEER,SEE8,WALLS,FLY,FIT,EVO,SWARM,CODES,FITS,CRACK,READ,RULE,SUMS,LINES,BITS,PLAYERS,CUP,COLL,argm,gauss,clamp}})();
