"""Exercise the actual game controls, with deterministic animation frames."""
async def check_islands(browser,base,ck,errors):
    c=await browser.new_context(viewport={'width':390,'height':844},has_touch=True)
    g=await c.new_page()
    g.set_default_timeout(5000)
    g.on('pageerror',lambda e:errors.append(str(e)))
    await g.add_init_script("""// Manual frames let us inspect each junction before the next train.
    let seed=4711;Math.random=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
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
        await g.wait_for_function("h=>location.hash==='#play'+h && !!document.querySelector(!h||h==='-robot'?'.play-hub':'.ip-scene')",arg=h,polling=30)
    async def click(name):
        await g.evaluate("name=>document.querySelector('[data-act='+name+']').click()",name)
    await go('')
    ck('all six games are on Play',await g.locator('.game-card').count()==6 and await g.is_visible('header'))
    ck('the companion from the lessons is on Play',await g.locator('.play-hub .story-pip').count()==1)
    await g.evaluate("document.querySelector('.game-card').click()")
    await g.wait_for_function('!!document.querySelector(".ip-junction")',polling=30)
    ck('first visit explains the game',await g.locator('dialog .ip-demo').count()==1)
    await click('resume')
    await g.evaluate('advance(60)')
    ck('first train waits for the right track',await g.locator('.ip-hand:not([hidden])').count()==1 and await g.inner_text('.ip-count')=='0 / 6')
    await click('flip')
    await g.evaluate('advance(40)')
    ck('right track delivers',await g.inner_text('.ip-count')=='1 / 6')
    await click('read')
    ck('Read freezes the current board',await g.evaluate('''()=>{
        const train=document.querySelector('.ip-train'),top=train.style.top;
        advance(80);
        return document.querySelector('dialog[open] .game-prose') && train.style.top===top;
    }'''))
    await click('resume')
    ck('Back to play keeps the delivery',await g.inner_text('.ip-count')=='1 / 6')
    await click('how')
    ck('question mark shows the rule again',await g.locator('dialog .ip-demo').count()==1)
    await click('resume')
    await go('-rail-2')
    await g.wait_for_function('document.querySelector(".ip-title small").textContent.endsWith("2")',polling=30)
    await click('pause')
    ck('pause freezes train',await g.evaluate("""()=>{
      const train=document.querySelector('.ip-train'),start=train.style.top;
      advance(80);return document.querySelector('dialog').open&&train.style.top===start
    }"""))
    await click('resume')
    await g.evaluate('advance(50)')
    ck('wrong track offers rescue',await g.locator('[data-act=rescue]').count()==1)
    await click('rescue')
    await click('flip')
    await click('brake')
    await g.evaluate('advance(30)')
    ck('slow motion buys time',await g.inner_text('.ip-count')=='0 / 8')
    await click('pause')
    await click('retry')
    for game in ['rail','grove','works','school','library','backpack']:
        for level in range(1,6):
            await go('-'+game+'-'+str(level))
            await g.wait_for_function("x=>document.querySelector('.ip-shell').classList.contains('ip-'+x[0])&&document.querySelector('.ip-title small').textContent.endsWith(x[1])",arg=[game,str(level)],polling=30)
            ok=await g.evaluate("""game=>{
              const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
              q('dialog [data-act=adopt]')?.click();
              if(q('dialog').open)q('dialog [data-act=resume]').click();
              if(game==='rail'){
                const j=q('.ip-junction');
                for(let k=0;k<1500&&!q('dialog').open;k++){
                  const moon=!!q('.ip-train .ip-moon');
                  if(moon!==j.classList.contains('right'))j.click();
                  advance(1);
                }
              }else if(game==='school'){
                const n=+q('.ip-title small').textContent.slice(-1);
                const lessons={1:[0,3],2:[0,3,4,7],4:[0,2,3,5,6]}[n]||[];
                for(const i of lessons){q('[data-act=teach][data-i="'+i+'"]').click();advance(8)}
                if(n===3)for(;;){
                  const wrong=all('.ip-dot').find(b=>{const [,kind,label]=b.getAttribute('aria-label').match(/^(\\w+) taught as (\\w+)/);return kind!==label});
                  if(!wrong)break;wrong.click();
                }
                if(n===5)q('[data-act=dial][data-i="1"]').click();
                q('[data-act=try]').click();advance(400);
              }else if(game==='library'){
                const n=+q('.ip-title small').textContent.slice(-1),tap=s=>all(s).forEach(b=>b.click());
                if(n===1)for(const t of ['Bakery','Dentist','Ferry','Cinema'])q('[data-act=add][aria-label*="'+t+'"]').click();
                if([2,3,5].includes(n))q('[data-act=pick][data-i="1"]').click();
                if(n===4)for(const y of ['2009','2011','2014'])q('[data-act=book][aria-label*="from '+y+'"]').click();
                q('[data-act=try]').click();
                for(let k=0;k<8&&!q('dialog').open;k++){advance(20);q('[data-act=next]').click()}
              }else if(game==='backpack'){
                const n=+q('.ip-title small').textContent.slice(-1);
                const moves={1:['+','+','match','+','+','cat','+','+','duck','+'],2:['+','cliff','+','+','Water','+','+','+','+'],
                 3:['+','+','Cabin','+','Weather','+','+'],4:['+','+','Boat','+','Rope','+','Lamp','+','+','+'],
                 5:['+','#pin','Not in','+','#note','Parrot','+','+','+','#toss','200','+','+','One more','+']}[n];
                for(const m of moves){
                  if(m==='+')q('[data-act=put]').click();
                  else if(m[0]==='#')q('[data-act=tool][data-x='+m.slice(1)+']').click();
                  else q('[data-act=block][aria-label*="'+m+'"]').click();
                }
                q('[data-act=try]').click();
                for(let k=0;k<8&&!q('dialog').open;k++)q('[data-act=next]').click();
              }else if(game==='grove'){
                const board=Array(25).fill('.');
                for(const pad of all('.ip-pad')){
                  board[+pad.dataset.i]=pad.classList.contains('here')?'S':pad.classList.contains('portal')?'E':pad.querySelector('.friend')?'B':pad.querySelector('.ip-key')?'K':pad.querySelector('.ip-lock')?'G':pad.classList.contains('thick')?'T':'#';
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
                  for(const d of i===start||b.classList.contains('ip-bolted')?[dir(b)]:[0,1,2,3]){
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
            if level==5:
                ck(game+' finishes with three takeaways',await g.locator('dialog .game-recap li').count()==3)
    await g.goto(base+'?islands#play-tf')
    await g.wait_for_function("document.querySelector('#view h1')?.textContent==='Labs'",polling=30)
    ck('old quick games are gone',await g.get_by_text('Quick games').count()==0)
    await go('-robot')
    ck('robot page shows every skill',await g.locator('.game-card').count()==3 and await g.locator('.level-trail .earned').count()==15)
    await click('edit')
    await g.fill('.ip-name input','Nova')
    await g.evaluate("document.querySelectorAll('[data-act=shell]')[2].click()")
    await click('adopt')
    await g.goto(base+'?islands#you')
    await g.wait_for_selector('.personal-stats')
    ck('You shows the same companion and all progress',
       'Nova' in await g.inner_text('.personal h1') and
       '90 / 90' in await g.inner_text('.personal-stats') and
       '30 / 30' in await g.inner_text('.personal-stats'))
    await g.reload()
    await go('')
    ck('all stars saved across reload',await g.locator('.game-view small').count()==6 and await g.evaluate("[...document.querySelectorAll('.game-view small')].every(e=>e.textContent.trim()==='15 / 15')"))
    await g.evaluate("document.querySelector('a[href=\"#play-labs-projects\"]').click()")
    await g.wait_for_function("""!!document.querySelector('.lab-grid a[href="#way-pown"]')""",polling=30)
    ck('course returns from full screen',await g.locator('header').is_visible())
    await c.close()
