// A real neural network, small enough to train in your browser. Two numbers go in (where a dot is), one comes out (which kind it is).
const NETDATA={// each gives n dots: [x, y, kind], x and y from -1 to 1
 two:(n,r)=>Array.from({length:n},(_,i)=>{const k=i%2,g=()=>(r()+r()+r()-1.5)*.42;return[(k?.45:-.45)+g(),(k?.4:-.4)+g(),k]}),
 ring:(n,r)=>Array.from({length:n},(_,i)=>{const k=i%2,a=r()*6.283,d=k?r()*.36:.62+r()*.3;return[Math.cos(a)*d,Math.sin(a)*d,k]}),
 four:(n,r)=>Array.from({length:n},()=>{let x=r()*1.8-.9,y=r()*1.8-.9;x+=x>0?.07:-.07;y+=y>0?.07:-.07;return[x,y,x*y>0?1:0]}),
 snail:(n,r)=>Array.from({length:n},(_,i)=>{const k=i%2,t=.08+.92*r(),a=t*8+(k?3.1416:0);return[Math.sin(a)*t*.92+(r()-.5)*.05,Math.cos(a)*t*.92+(r()-.5)*.05,k]})},
RND=s=>()=>(s=s*16807%2147483647)/2147483647;
function NN(shape,seed=7){const r=RND(seed),L=[2,...shape,1],W=[],B=[];for(let l=1;l<L.length;l++){W.push(Array.from({length:L[l]},()=>Array.from({length:L[l-1]},()=>(r()+r()+r()-1.5)*1.3)));B.push(Array.from({length:L[l]},()=>(r()-.5)*.4))}
 const run=(x,y)=>{const A=[[x*2.2,y*2.2]];for(let l=0;l<W.length;l++){const p=A[l],o=[];for(let i=0;i<W[l].length;i++){let s=B[l][i];const w=W[l][i];for(let j=0;j<p.length;j++)s+=w[j]*p[j];o.push(l==W.length-1?1/(1+Math.exp(-Math.max(-30,Math.min(30,s)))):Math.tanh(s))}A.push(o)}return A},
 // One pass over the dots, ten at a time: guess, look how wrong it was, turn every knob a little.
 train=(D,lr)=>{for(let q=0;q<D.length;q+=10){const G=W.map(w=>w.map(a=>a.map(()=>0))),H=B.map(b=>b.map(()=>0)),n=Math.min(10,D.length-q);for(let z=q;z<q+n;z++){const A=run(D[z][0],D[z][1]);let e=[A.at(-1)[0]-D[z][2]];for(let l=W.length-1;l>=0;l--){const p=A[l],b=p.map(()=>0);for(let i=0;i<e.length;i++){H[l][i]+=e[i];for(let j=0;j<p.length;j++){G[l][i][j]+=e[i]*p[j];b[j]+=e[i]*W[l][i][j]}}e=b.map((v,j)=>v*(1-p[j]*p[j]))}}
  for(let l=0;l<W.length;l++)for(let i=0;i<W[l].length;i++){B[l][i]-=lr*H[l][i]/n;for(let j=0;j<W[l][i].length;j++)W[l][i][j]-=lr*G[l][i][j]/n}}},
 wrong=D=>D.filter(d=>(run(d[0],d[1]).at(-1)[0]>.5?1:0)!=d[2]).length/D.length;
 return{W,B,L,run,train,wrong}}
