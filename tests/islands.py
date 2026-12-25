"""Exercise the actual game controls, with deterministic animation frames."""
async def check_islands(browser,base,ck,errors):
    c=await browser.new_context(viewport={'width':390,'height':844},has_touch=True)
    g=await c.new_page()
    g.set_default_timeout(5000)
    g.on('pageerror',lambda e:errors.append(str(e)))
    await g.add_init_script("""// Manual frames let us inspect each junction before the next train.
    const frames=new Map();let serial=0,clock=0;
    window.requestAnimationFrame=f=>{frames.set(++serial,f);return serial};
    window.cancelAnimationFrame=i=>frames.delete(i);
    window.advance=n=>{
      clock=Math.max(clock,performance.now());
      for(let i=0;i<n;i++){
        const list=[...frames.values()];frames.clear();clock+=80;
        list.forEach(f=>f(clock));
      }
    };""")
    async def go(h):
        await g.goto(base+'?islands#play'+h)
        await g.wait_for_function('document.querySelector(".ip-scene")!==null',polling=30)
    async def click(name):
        await g.evaluate("name=>document.querySelector('[data-act='+name+']').click()",name)
    await go('')
    ck('three island games',await g.locator('.ip-port').count()==3)
    await g.evaluate("document.querySelector('.ip-port').click()")
    await g.wait_for_function('!!document.querySelector(".ip-junction")',polling=30)
    await click('flip')
    await click('pause')
    ck('pause freezes train',await g.evaluate("""()=>{
      const train=document.querySelector('.ip-train'),start=train.style.top;
      advance(80);return document.querySelector('dialog').open&&train.style.top===start
    }"""))
    await click('resume')
    await click('flip')
    await g.evaluate('advance(68)')
    ck('wrong track offers rescue',await g.locator('[data-act=rescue]').count()==1)
    await click('rescue')
    await click('flip')
    await click('brake')
    await g.evaluate('advance(45)')
    ck('slow motion buys time',await g.inner_text('.ip-count')=='0 / 6')
    await click('pause')
    await click('retry')
    for game in ['rail','grove','works']:
        for level in range(1,6):
            await go('-'+game+'-'+str(level))
            await g.wait_for_function("x=>document.querySelector('.ip-shell').classList.contains('ip-'+x[0])&&document.querySelector('.ip-title small').textContent.endsWith(x[1])",arg=[game,str(level)],polling=30)
            ok=await g.evaluate("""game=>{
              const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
              if(game==='rail'){
                const j=q('.ip-junction');
                for(let k=0;k<1500&&!q('dialog').open;k++){
                  const moon=!!q('.ip-train .ip-moon');
                  if(moon!==j.classList.contains('right'))j.click();
                  advance(1);
                }
              }else if(game==='grove'){
                const board=Array(25).fill('.');
                for(const pad of all('.ip-pad')){
                  board[+pad.dataset.i]=pad.classList.contains('here')?'S':pad.classList.contains('portal')?'E':pad.querySelector('.friend')?'B':pad.querySelector('.ip-key')?'K':pad.querySelector('.ip-lock')?'G':'#';
                }
                function walk(trail){
                  if(board[trail.at(-1)]==='E')return trail;
                  for(const next of IslandRules.hops({board,trail})){
                    const t=walk([...trail,next]);if(t)return t;
                  }
                }
                const route=walk([board.indexOf('S')]);
                route.slice(1).forEach(i=>q('[data-i="'+i+'"]').click());
              }else{
                const at=i=>q('[data-i="'+i+'"]');
                const start=+q('.ip-start').dataset.i;
                const exit=Array.from(q('.ip-floor').children).indexOf(q('.ip-exit'));
                const dir=b=>parseInt(b.style.getPropertyValue('--direction'))/90;
                function solve(i,path,machine){
                  if(i===exit)return machine===all('.ip-floor .ip-number').length+1?path:null;
                  const b=at(i);if(!b||path.some(t=>t[0]===i))return;
                  if(b.querySelector('.ip-number')&&+b.textContent!==machine++)return;
                  for(const d of i===start?[dir(b)]:[0,1,2,3]){
                    const p=solve(IslandRules.neighbour(i,d),[...path,[i,d]],machine);
                    if(p)return p;
                  }
                }
                const route=solve(start,[],1);
                for(const [i,d] of route)for(let j=0;j<4&&dir(at(i))!==d;j++)at(i).click();
                q('[data-act=run]').click();advance(115);
              }
              return q('dialog').open&&q('dialog .ip-stars')?.getAttribute('aria-label')==='3 stars';
            }""",game)
            ck(f'{game} level {level} playable',ok)
    await g.reload()
    await go('')
    ck('all stars saved across reload',await g.evaluate("[...document.querySelectorAll('.ip-label small')].every(e=>e.textContent.trim()==='15 / 15')"))
    await g.evaluate("document.querySelector('a[href=\"#play-labs-projects\"]').click()")
    await g.wait_for_function("""!!document.querySelector('details[open] a[href="#way-pown"]')""",polling=30)
    ck('course returns from full screen',await g.locator('header').is_visible())
    await c.close()
