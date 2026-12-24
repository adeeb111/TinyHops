// Follow the finger. DRAG starts on pointerdown: the page still scrolls up and down, sideways belongs to the picture or card.
// o = {els: what moves, can(dir), go(dir), far: fly out before go, turn: tilt a little, on(dx): while moving}. dir is -1 for left, 1 for right.
const DRAG=(e,o)=>{if(!e.isPrimary||e.pointerType=='mouse')return;const x0=e.clientX,y0=e.clientY,id=e.pointerId,t=e.target;let lock=false,dx=0,lx=x0,lt=e.timeStamp,v=0;
 const put=x=>o.els().forEach(m=>m.style.transform=x?`translateX(${x}px)${o.turn?` rotate(${x*o.turn}deg)`:''}`:''),
 slide=(a,b,ms,then)=>{const E=o.els();if(calm()){put(0);return then?.()}let n=E.length;E.forEach(m=>{m.style.transform='';const A=m.animate([a,b],{duration:ms,easing:'cubic-bezier(.23,1,.32,1)',fill:then?'forwards':'none'});A.onfinish=()=>{if(!--n){then?.();if(then)A.cancel()}}})},
 off=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',no);o.on?.(0)},
 back=()=>slide({transform:`translateX(${shown()}px)`},{transform:'none'},220),shown=()=>o.can(Math.sign(dx))?dx:dx*.22,
 mv=z=>{if(z.pointerId!=id)return;dx=z.clientX-x0;const dy=z.clientY-y0;if(!lock){if(Math.abs(dy)>10&&Math.abs(dy)>=Math.abs(dx))return off();if(Math.abs(dx)<8||Math.abs(dx)<=Math.abs(dy))return;lock=true}
  if(z.timeStamp>lt){v=.6*(z.clientX-lx)/(z.timeStamp-lt)+.4*v;lx=z.clientX;lt=z.timeStamp}put(shown());o.on?.(shown())},
 up=z=>{if(z.pointerId!=id)return;off();if(!lock)return;const eat=c=>{if(c.isTrusted){c.preventDefault();c.stopPropagation()}};addEventListener('click',eat,true);setTimeout(()=>removeEventListener('click',eat,true),60);
  const d=Math.sign(dx),fast=Math.abs(v)>.35&&Math.sign(v)==d;if(!d||!o.can(d)||!(Math.abs(dx)>60||fast&&Math.abs(dx)>18))return back();
  if(o.far?.()){slide({transform:`translateX(${dx}px) rotate(${dx*(o.turn||0)}deg)`,opacity:1},{transform:`translateX(${d*420}px) rotate(${d*420*(o.turn||0)}deg)`,opacity:0},180,()=>o.go(d));return}
  put(0);if(o.stay){back();return o.go(d)}o.go(d);slide({transform:`translateX(${-d*48}px)`,opacity:.2},{transform:'none',opacity:1},220)},
 no=z=>{if(z.pointerId!=id)return;off();if(lock)back()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',no)};
// Every picture with steps: swipe left for the next step, right for the one before.
document.addEventListener('pointerdown',e=>{const f=e.target.closest?.('.mv1,.fg,.typ,.stage,.wyp');if(!f||e.target.closest('button,input,textarea,a,select,canvas,.mapd'))return;const b=d=>f.querySelector(d<0?'button[data-n],button[data-c=n]':'button[data-b],button[data-c=b]');
 DRAG(e,{els:()=>f.classList.contains('stage')?[f.querySelector('.sg')]:[f.querySelector('svg.vz,svg.wyv'),f.querySelector('.mc,figcaption,.tc')].filter(Boolean),can:d=>{const x=b(d);return !!x&&!x.disabled&&x.textContent!='Again'},go:d=>b(d).click()})});
