"""Uses the course like a learner: the search laboratory, the final projects, and practice from mistakes.

python -m http.server 8765 &
python tests/learning.py http://localhost:8765/
"""
import asyncio,sys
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
        for i in range(n):
            x=g.locator('.do [data-o1]').nth(i)
            if not await x.is_disabled(): await x.click()
            m=await miss()
            if m: break
        ck('exercise mistake kept',any(k.startswith('p.') for k in m)); 
        await go('again'); await ov('again full'); ck('exercise listed',await g.get_by_text('Do the exercise again').count())
        await go(f'learn-{d[0]}-{d[1]}'); 
        good=await g.evaluate(f"(()=>{{const f=o=>{{if(o&&typeof o=='object'){{if(Array.isArray(o.o)&&Array.isArray(o.o[0]))return o.o.findIndex(x=>x[1]);for(const k in o){{const r=f(o[k]);if(r>=0)return r}}}}return -1}};return f(PARTS['{d[0]}'][{d[1]-1}].do)}})()")
        await g.click(f'.do [data-o1="{good}"]'); ck('exercise off the list',not await miss())
        await go('learn-'+d[0]); await g.goto(B+f'#learn-{d[0]}-{await g.evaluate("PARTS["+repr(d[0])+"].length")}'); await g.wait_for_timeout(200); await g.click('[data-quiz]')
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
        ck('no page errors',not E); print(*E[:4]); await b.close()
asyncio.run(main()); sys.exit(any(not x for _,x in OUT))
