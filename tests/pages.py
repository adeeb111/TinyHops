"""Opens every page on a phone and on a wide screen, and answers every quiz.

python -m http.server 8765 &
python tests/pages.py http://localhost:8765/
"""
import asyncio,sys
from playwright.async_api import async_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8765/'
OUT=[]
def ck(n,x): OUT.append(bool(x)); print('ok ' if x else 'BAD',n)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); g=await b.new_page(viewport={'width':360,'height':780},reduced_motion='reduce'); g.set_default_timeout(8000)
        E=[]; at=['']; g.on('pageerror',lambda e:E.append(at[0]+': '+str(e))); g.on('response',lambda r:E.append(f'{r.status} {r.url}') if r.status>=400 else None)
        await g.goto(B)
        R=await g.evaluate("""['home','home-rag','home-path','exam-terms','play-labs','play-labs-experiments','play-labs-follow','play-labs-repair','play-labs-projects',
          ...CMAP.flatMap((topics,e)=>topics.map((_,i)=>'exam-'+e+'-'+i)),'learn','you','progress-copy','words','play',
          ...Object.keys(IslandRules.games).flatMap(id=>[1,2,3,4,5].map(n=>'play-'+id+'-'+n)),'exam','survive','cards','cards-due','progress','again','path','fix',
          'library','play-robot',...TRACKS.map((_,i)=>'world-'+(i+1)),...Object.keys(Chapters).map(id=>'learn-'+id+'-1-read'),...TRACKS.map((_,i)=>'track-'+(i+1)),...MODS.map(m=>'learn-'+m.id),...Object.keys(PARTS).flatMap(k=>PARTS[k].map((_,i)=>'learn-'+k+'-'+(i+1))),...MODS.map(m=>'cards-'+m.id),
          ...CASES.map(c=>'fix-'+c.id),...PATHS.map((_,i)=>'path-'+(i+1)),...Object.keys(WAYS).map(k=>'way-'+k),...Object.keys(LABX).map(k=>'way-'+k),...EXAMS.map((_,i)=>'exam-'+i),...Object.keys(COS).flatMap(k=>['exam-'+k,'exam-terms-'+k])]""")
        wide=[]; empty=[]
        for w in (360,1280):
            await g.set_viewport_size({'width':w,'height':780})
            for h in R:
                at[0]=h; await g.evaluate(f"location.hash='{h}'"); await g.wait_for_timeout(35)
                o,n=await g.evaluate("[document.documentElement.scrollWidth-innerWidth,(document.querySelector('main')||document.body).innerText.trim().length]")
                if o>0: wide.append((w,h,o))
                if n<60: empty.append((w,h))
        ck(f'{len(R)} pages, none wider than the screen',not wide); print(*wide[:9]) if wide else None
        ck('no empty page',not empty); print(*empty[:9]) if empty else None
        ck('every question has a lesson or an exam, and four answers',await g.evaluate("QS.every(q=>(q[0]=='cert'||MODS.some(m=>m.id==q[0]))&&q[2].length==4&&new Set(q[2]).size==4&&q[3])"))
        ck('every NVIDIA and Google topic has concepts, and its scenes exist',await g.evaluate("EXAMS.length==22&&EXAMS.every((e,i)=>CMAP[i].length==e[5].length&&CMAP[i].flat().every(c=>CERT[c]&&CERT[c].length==5))&&Object.entries(CSCN).every(([c,s])=>CERT[c]&&Machines[s[0]])"))
        ck('exam topics add up to 100',await g.evaluate("EXAMS.every(e=>e[5].reduce((a,x)=>a+x[1],0)==(e[1]=='Professional Machine Learning Engineer'?101:100))"))
        fail=[]
        for m in await g.evaluate("MODS.map(m=>[m.id,PARTS[m.id]?.length||0])"):
            at[0]=m[0]; await g.evaluate(f"location.hash='learn-{m[0]}{'-'+str(m[1]) if m[1] else ''}'"); await g.wait_for_timeout(35)
            await g.click('[data-quiz]')
            while await g.locator('#qt').count():
                await g.click('[data-o="0"]')
                if await g.locator('#ch').count(): await g.click('[data-o="1"]'); await g.click('#ch')
                await g.click('#fw')
            t=await g.inner_text('h1:visible')
            if not t.endswith('done') or await g.locator('.aftb .btn').count()!=1: fail.append((m[0],t))
        ck('every quiz can be passed',not fail); print(*fail) if fail else None
        # the way in: five menu items, one main button, and never an invitation to leave
        ck('five menu items',await g.locator('nav a').count()==5)
        await g.evaluate("localStorage.clear()"); await g.set_viewport_size({'width':360,'height':780}); await g.goto(B+'?new'); await g.wait_for_selector('.qm-hero')
        ck('root opens Home with a playable first story',
           await g.locator('nav [aria-current="page"]').get_attribute('href')=='#home' and
           await g.locator('.qm-hero .qm-main').get_attribute('href')=='#learn-whatai-1')
        await g.click('.qm-hero .qm-main')
        await g.wait_for_selector('.pb-reader[open]')
        await g.click('#pn')
        await g.wait_for_url('**#learn-whatai-2')
        # A hash change updates the URL before the lesson renders and records its page.
        await g.wait_for_selector('.segs [aria-current][href="#learn-whatai-2"]')
        await g.goto(B+'?new#home')
        await g.wait_for_selector('.qm-hero')
        ck('Home resumes the same page',
           await g.locator('.qm-hero .qm-main').get_attribute('href')=='#learn-whatai-2')
        await g.click('.qm-links a[href="#home-path"]')
        await g.wait_for_selector('.route-page')
        ck('Your Path shares the Home bookmark',
           await g.locator('.route-page .wing-cover .wing-primary').get_attribute('href')=='#learn-whatai-2')
        await g.click('#bar [data-bk]')
        await g.wait_for_selector('.qm-hero')
        await g.locator('.qm-worlds>a').nth(3).click()
        await g.wait_for_selector('.qm-level')
        await g.click('.brand')
        await g.wait_for_selector('.qm-hero')
        ck('logo returns to the same Home',await g.locator('.qm-hero .qm-main').get_attribute('href')=='#learn-whatai-2')
        await g.reload()
        await g.wait_for_selector('.qm-hero')
        await g.click('.qm-hero .qm-main')
        await g.wait_for_selector('.segs [aria-current][href="#learn-whatai-2"]')
        ck('Continue reopens page two after reload',await g.is_visible('.pb-reader[open]'))
        await g.evaluate("localStorage.clear()")
        await g.goto(B+'?first')
        await g.wait_for_selector('.qm-hero')
        ck('all six worlds and one main start',await g.locator('.qm-worlds>a').count()==6 and await g.locator('.qm-resume .qm-main').count()==1)
        await g.click('.qm-resume .qm-main')
        await g.wait_for_selector('.pb-board')
        ck('home opens the first scene',g.url.endswith('#learn-whatai-1'))
        ck('it opens the first lesson, without the menu',await g.locator('.segs').count() and not await g.locator('nav').is_visible())
        ck('no Skip',not await g.get_by_text('Skip',exact=True).count()); await g.click('#pn'); await g.wait_for_timeout(150)
        ck('Next goes on, Back goes back','-2' in g.url and await g.inner_text('#pn')=='Next')
        ck('one Next action',await g.get_by_text('Next',exact=True).count()==1)
        ck('the text is open from the start',await g.locator('.pb-reader[open]').count())
        ck('separate animation and page controls',await g.locator('.fc [data-n]').inner_text()=='Step' and await g.inner_text('#pn')=='Next')
        await g.click('.fc [data-n]')
        ck('stepping stays on page two',g.url.endswith('-2'))
        await g.click('.pb-reader>summary')
        await g.click('.pnav .alt'); await g.wait_for_timeout(150); ck('back on part 1',g.url.endswith('-1'))
        await g.goto(B+'?path#home-studio'); await g.wait_for_timeout(300); ck('every stop is there',await g.locator('[data-hop]').count()==await g.evaluate('ORDER.length') and await g.evaluate("ORDER.every(x=>HOOK[x]&&MINS[x])"))
        await g.locator('.tk').nth(3).locator('[data-hop="mcpwire"]').click(); await g.click('#hop-mcpwire .wing-primary'); await g.wait_for_timeout(200); ck('a late stop opens at once',"#learn-mcpwire" in g.url)
        await g.goto(B+'?x#library'); await g.locator('.lib .wing-foot[href="#exam"]').click(); await g.click('.co-tile.co-claude'); await g.click('.exam-card[href="#exam-0"]'); await g.wait_for_timeout(200)
        ck('exam prep is the last step in Learn',g.url.endswith('#exam-0') and await g.locator('#mk').count()==1 and 'Claude' in await g.inner_text('#bar'))
        await g.goto(B+'?co#exam'); ck('exam prep opens with one tile per company',await g.locator('.co-tile').count()==8)
        await g.click('.co-tile.co-claude'); await g.click('.exam-card[href="#exam-0"]')
        await g.select_option('#exam-choice','2')
        await g.click('.study-card[href="#exam-2-0"]')
        await g.wait_for_selector('.wing-topic .cc')
        await g.click('#bar [data-bk]')
        await g.wait_for_selector('#exam-choice')
        ck('topic returns to the chosen exam',await g.input_value('#exam-choice')=='2')
        await g.click('#mk'); ck('practice has no clock unless you ask for one',await g.locator('#tl').count()==0); await g.click('#qt')
        await g.check('#ck1'); await g.click('#mk')
        await g.click('#qt')
        await g.click('#rs')
        ck('timed practice resumes',await g.is_visible('#tl'))
        await g.click('#qt')
        await g.goto(B+'?read#exam-7-1-n9'); await g.wait_for_selector('.cc[data-c="n9"][open]'); await g.locator('.cc[data-c="n9"] .rem').scroll_into_view_if_needed(); await g.wait_for_timeout(2600)
        ck('a link opens one idea, and reading it counts',await g.evaluate("(()=>{const p=JSON.parse(localStorage.getItem('claude-study-lab-v1')).part;return p['r.n9']==1&&!p['r.n10']})()"))
        await g.goto(B+'#play-labs')
        for group,count in [('experiments',5),('follow',5),('repair',12),('projects',4)]:
            link=f'.lab-switch a[href="#play-labs-{group}"]'
            await g.click(link)
            await g.wait_for_selector(link+'[aria-current]')
            ck(group+' has all activities',await g.locator('.lab-card').count()==count)
            featured=await g.locator('.lab-room .wing-primary').get_attribute('href')
            ck(group+' suggests an activity in this group',await g.locator(f'.lab-card[href="{featured}"]').count()==1)
        await g.click('.lab-card[href="#way-pown"]')
        await g.wait_for_selector('#pq0')
        await g.click('#bar [data-bk]')
        await g.wait_for_selector('.lab-card[href="#way-pown"]')
        ck('project returns to its lab group',g.url.endswith('#play-labs-projects'))
        await g.goto(B+'?s#library'); await g.fill('#lf','bank'); ck('search finds a lesson',await g.locator('.fds li[data-f]:visible').count()>=1)
        # with motion on: Pip stays inside the wordmark, and no two animations share a name
        m=await b.new_page(viewport={'width':390,'height':800}); await m.goto(B); await m.wait_for_timeout(2500)
        ck('the logo stays whole',await m.evaluate("(()=>{const a=document.querySelector('.brand svg').getBoundingClientRect(),h=document.querySelector('.brand .hop').getBoundingClientRect();return h.right<=a.right+3&&h.bottom<=a.bottom+3&&h.left>=a.left})()"))
        ck('every animation has its own name',await m.evaluate("(()=>{const n=[...document.styleSheets].flatMap(s=>[...s.cssRules]).filter(r=>r.type==7).map(r=>r.name);return new Set(n).size==n.length})()"))
        ck('no errors on any page',not E); print(*E[:9],sep='\n') if E else None
        await b.close()
asyncio.run(main()); sys.exit(not all(OUT))
