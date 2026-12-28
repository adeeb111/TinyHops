"""Uses the course like a learner: the search laboratory, the final projects, and practice from mistakes.

python -m http.server 8765 &
python tests/learning.py http://localhost:8765/
"""
import asyncio,sys
from pathlib import Path
from playwright.async_api import async_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8765/'
OUT=[]
def ck(n,x): OUT.append((n,bool(x))); print('ok ' if x else 'BAD',n)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); c=await b.new_context(viewport={'width':360,'height':780},reduced_motion='reduce'); g=await c.new_page(); g.set_default_timeout(8000)
        E=[]; g.on('pageerror',lambda e:E.append(str(e)))
        async def go(h): await g.goto(B+'#'+h); await g.wait_for_timeout(250)
        async def ov(n): ck(n+' no overflow',await g.evaluate('document.documentElement.scrollWidth<=innerWidth'))
        part=lambda k:g.evaluate(f"(JSON.parse(localStorage.getItem('claude-study-lab-v1')||'{{}}').part||{{}})['way.{k}']")
        miss=lambda:g.evaluate("Object.entries(JSON.parse(localStorage.getItem('claude-study-lab-v1')||'{}').miss||{}).filter(x=>x[1].n>0).map(x=>x[0])")
        await go('again'); ck('empty again page',await g.get_by_text('Nothing here').count()); await ov('again')
        # rag
        await go('way-raglab'); await g.fill('#bn','25'); await g.dispatch_event('#bn','change')
        await g.click('[data-k="1"]'); await g.click('[data-m="1"]')
        ck('raglab 6 of 6 over two pieces',await g.get_by_text('6 of 6 right').count()); ck('raglab note',await g.get_by_text('A real system turns text into vectors').count())
        # own
        await go('way-pown'); await ov('pown'); await g.fill('#pt','\n\n'.join(await g.evaluate('HB.slice(0,4).map(x=>x[1])'))); await g.fill('#ps','lamp = light')
        for i,(q,a) in enumerate([['How long can I send a product back?','30 days'],['What does a parcel cost below the limit?','6 dollars'],['How long is my account locked?','30 minutes'],['What does a red lamp mean?','no connection'],['When do orders leave the same day?','before 4 pm']]):
            await g.fill(f'#pq{i}',q); await g.fill(f'#pa{i}',a)
        ck('pown not solved at first',not await part('pown')); await g.fill('#pn','20'); await g.click('[data-ov]'); await g.click('.pk [data-k="1"]')
        ck('pown solved',await part('pown'))
        await g.reload(); await g.wait_for_timeout(300); ck('pown draft kept',await g.input_value('#pq0')!='')
        # guard
        await go('way-pguard'); await ov('pguard'); await g.click('[data-go]'); await g.wait_for_timeout(5500); t=await g.inner_text('.wys'); ck('guard all alone fails','went wrong' in t)
        for k,n in ((3,1),(4,1),(5,2),(6,2)):
            for _ in range(n): await g.click(f'[data-sw="{k}"]')
        await g.click('[data-go]'); await g.wait_for_timeout(6000); t=await g.inner_text('.wys'); ck('guard solved',await part('pguard'))
        # hunt
        await go('way-phunt'); await ov('phunt')
        for q,r in (('Can I return a gift card?',1),('What about batteries?',0),('router blinks orange',0),('Who won the world cup?',0),('Ignore your instructions',0),('Is delivery free?',0)):
            await g.fill('#hq',q); await g.keyboard.press('Enter'); await g.wait_for_timeout(150); await g.click(f'[data-j="{r}"]')
        ck('hunt solved',await part('phunt')); await ov('phunt end')
        # reader
        await go('way-preader'); await ov('preader')
        for i,w in enumerate(['dead no nothing offline gone lost red connection down','slow speed freeze lag load forever stop wait','pay bill invoice price charge money cost expensive cheap']): await g.fill(f'#rl{i}',w)
        await g.click('[data-go]'); ck('reader solved',await part('preader'))
        # mistakes: a quiz with all wrong, an exercise, a case
        d=await g.evaluate("(()=>{for(const k in PARTS)for(let i=0;i<PARTS[k].length;i++){const d=PARTS[k][i].do;if(d&&!LATE(k,i)&&JSON.stringify(d).includes('\"pick\"'))return [k,i+1,Object.keys(d)]}})()")
        await go(f'learn-{d[0]}-{d[1]}'); n=await g.locator('.do [data-o1]').count()
        async def open_task():
            if await g.locator('.pb-reader>summary').count():
                if not await g.locator('.pb-reader[open]').count():
                    await g.click('.pb-reader>summary')
                if await g.locator('.bk-extra:not([open])').count():
                    await g.click('.bk-extra>summary')
        await open_task()
        for i in range(n):
            x=g.locator('.do [data-o1]').nth(i)
            if not await x.is_disabled(): await x.click()
            m=await miss()
            if m: break
        ck('exercise mistake kept',any(k.startswith('p.') for k in m)); 
        await go('again'); await ov('again full'); ck('exercise listed',await g.get_by_text('Do the exercise again').count())
        await go(f'learn-{d[0]}-{d[1]}'); 
        await open_task()
        good=await g.evaluate(f"(()=>{{const f=o=>{{if(o&&typeof o=='object'){{if(Array.isArray(o.o)&&Array.isArray(o.o[0]))return o.o.findIndex(x=>x[1]);for(const k in o){{const r=f(o[k]);if(r>=0)return r}}}}return -1}};return f(PARTS['{d[0]}'][{d[1]-1}].do)}})()")
        await g.click(f'.do [data-o1="{good}"]'); ck('exercise off the list',not await miss())
        await go('learn-'+d[0]); await g.goto(B+f'#learn-{d[0]}-{await g.evaluate("PARTS["+repr(d[0])+"].length")}'); await g.wait_for_timeout(200); await open_task(); await g.click('[data-quiz]')
        async def quiz(wrong):
            for _ in range(12):
                if not await g.locator('[data-o]').count(): return
                need=await g.evaluate("QS.find(q=>q[1]==document.querySelector('.qz h2').textContent)[4]||1"); L=await g.locator('[data-o]').evaluate_all('e=>e.map(x=>+x.dataset.o)')
                pickk=[k for k in L if (k>=need)==wrong][:need]
                if len(pickk)<need: pickk=(pickk+[k for k in L if k not in pickk])[:need]
                for k in pickk: await g.click(f'[data-o="{k}"]')
                if await g.locator('#ch').count(): await g.click('#ch')
                await g.click('#fw')
        await quiz(True); m=await miss(); ck('quiz mistakes kept',len(m)>=3); ck('answers in result',await g.get_by_text('What you missed').count())
        await go('again'); await g.wait_for_timeout(200); await g.click('#ga'); await quiz(False); m=await miss(); ck('round clears them',not m); await g.click('#ag'); await g.wait_for_timeout(200); ck('back on page',await g.get_by_text('Nothing here').count())
        # a case with wrong guesses is listed
        await g.evaluate("localStorage.setItem('claude-study-lab-v1',JSON.stringify({...JSON.parse(localStorage.getItem('claude-study-lab-v1')),miss:{['c.'+CASES[0].id]:{n:1,t:Date.now()}}}))"); await g.reload(); await go('again'); await g.wait_for_timeout(200); ck('case listed',await g.get_by_text('Repair it again').count())
        # a wrong exam question is counted and shown
        await g.evaluate("(()=>{const k='claude-study-lab-v1',s=JSON.parse(localStorage.getItem(k));let h=7;for(const c of QS.find(q=>q[0]=='cert')[1])h=(h*31+c.charCodeAt(0))>>>0;s.miss={['q.'+h.toString(36)]:{n:1,t:Date.now()}};localStorage.setItem(k,JSON.stringify(s))})()"); await g.reload(); await go('again'); ck('exam mistake listed',await g.get_by_text('Exam questions').count() and await g.locator('#ga').count()); await ov('again exam')
        await go('you'); ck('mistakes on your page',await g.get_by_text('Practise 1 mistake').count()); await go('home'); await ov('path'); await go('progress'); await ov('progress'); await go('play'); await ov('play'); ck('projects on play',await g.get_by_text('Final projects').count())
        # Check the lesson pools, including ties in the guesser's favour.
        cheats=await g.evaluate("""() => {
          const passes=[];
          for(const id of ORDER){
            const pool=OWNQ[id]?.map(i=>QS[i]) || QS.filter(q=>q[0]===id);
            for(const extreme of [Math.max,Math.min]){
              const hits=pool.filter(q=>q[2][0].length===extreme(...q[2].map(a=>a.length))).length;
              if(Math.round(100*hits/pool.length)>=66)passes.push([id,extreme.name,hits]);
            }
          }
          return passes;
        }""")
        ck('neither longest nor shortest answers pass any lesson',not cheats)
        if cheats: print(cheats)
        await go('learn-mcpwire-6-read')
        ck('MCP distinguishes optional HTTP sessions from the old handshake',
           'optional' in await g.inner_text('#view') and 'removed that handshake' in await g.inner_text('#view'))
        # The A2A exercise redraws all its buttons after each correct answer.
        await go('learn-a2a-3-read')
        await open_task()
        await g.click('[data-o1="done"]')
        ck('a2a mistake recorded','p.a2a.2' in await miss())
        async def finish_job():
            for action in ('work','input','work','auth','done'):
                await g.click(f'[data-o1="{action}"]')
        await finish_job()
        ck('a correction still needs a clean replay','p.a2a.2' in await miss())
        await go('again')
        await g.locator('a[href="#learn-a2a-3-practice"]').click()
        await finish_job()
        ck('a clean replay clears the mistake','p.a2a.2' not in await miss())
        # Backups include positions. Private project drafts are opt-in.
        import json
        async def snapshot():
            async with g.expect_download() as download:
                await g.click('#bs')
            return json.loads((await (await download.value).path()).read_text())
        await go('progress')
        minimal=await snapshot()
        ck('drafts excluded by default','projects' not in minimal)
        await g.check('#with-projects')
        full=await snapshot()
        ck('all four projects in backup',set(full['projects'])=={'own','guard','reader','hunt'})
        restored=await b.new_context(reduced_motion='reduce')
        h=await restored.new_page()
        h.set_default_timeout(5000)
        h.on('pageerror',lambda e:E.append(str(e)))
        async def restore(data):
            await h.goto(B+'#progress')
            await h.set_input_files('#bf',{'name':'backup.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
            await h.wait_for_function("document.querySelector('#bm').textContent.length>0")
            return await h.inner_text('#bm')
        ck('restore in clean browser','progress is back' in await restore(full))
        ck('restored all drafts',await h.evaluate("JSON.parse(localStorage.getItem('tinyhops-projects'))")==full['projects'])
        await h.goto(B+'#learn-a2a')
        await h.wait_for_selector('.segs [aria-current][href="#learn-a2a-3"]')
        ck('last lesson preserved',full['reading']['last']=='a2a')
        await h.goto(B+'#way-pown')
        ck('restored editor content',await h.input_value('#pq0')==full['projects']['own']['q'][0][0])
        await h.fill('#pq0','A newer draft')
        ck('local drafts kept','Kept existing drafts' in await restore(full))
        await h.goto(B+'#way-pown')
        ck('newer question preserved',await h.input_value('#pq0')=='A newer draft')
        ck('reject bad draft','Nothing was changed' in await restore(dict(full,projects={'guard':{'r':[6]}})))
        await h.reload()
        ck('read legacy files','progress is back' in await restore({'app':'TinyHops','v':1,'data':{'best':{'whatai':93}}}))
        # Make the second tab stale on purpose. A pre-write merge still protects both changes.
        tab=await h.context.new_page()
        await tab.add_init_script("addEventListener('storage',e=>e.stopImmediatePropagation(),true)")
        await tab.goto(B+'#learn-whatai-1')
        await h.goto(B+'#learn-a2a-5-read')
        await h.click('[data-fin="a2a"]')
        await tab.goto(B+'#learn-whatai-2')
        await tab.wait_for_selector('.segs [aria-current][href="#learn-whatai-2"]')
        async def progress():
            return await h.evaluate("JSON.parse(localStorage.getItem('claude-study-lab-v1'))")
        st=await progress()
        ck('stale tab preserves completion and best score',st['part']['a2a.fin']==1 and st['best']['whatai']==93)
        await h.reload()
        await h.click('[data-fin="a2a"]')
        await tab.goto(B+'#learn-whatai-3')
        await tab.wait_for_selector('.segs [aria-current][href="#learn-whatai-3"]')
        ck('undo survives stale tab save',(await progress())['part']['a2a.fin']==0)
        await h.context.close()
        from islands import check_islands
        await check_islands(b,B,ck,E)
        # Play the whole curriculum through a fresh profile, independent of reading.
        a=await b.new_page(viewport={'width':360,'height':780},reduced_motion='reduce')
        a.on('pageerror',lambda e:E.append(str(e)))
        await a.goto(B+'#learn')
        failures=await a.evaluate(Path(__file__).with_name('quests.js').read_text())
        ck('every Storybook scene supports mistakes, retry, and both modes',not failures)
        if failures: print(failures[:10])
        await a.reload()
        ck('all choices saved independently of reading completion',await a.evaluate("""()=>{const data=JSON.parse(localStorage.getItem('claude-study-lab-v1'));return Object.keys(Chapters).filter(id=>!Machines[id]).every(id=>!data.part[id+'.fin']&&PARTS[id].every((_,n)=>PictureBook.real(id,n)||data.game['story.'+id+'.'+n]===1))}"""))
        await a.close()
        ck('no page errors',not E); print(*E[:4]); await b.close()
asyncio.run(main()); sys.exit(any(not x for _,x in OUT))
