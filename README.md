<img src="logo.svg" alt="" width="96">

# TinyHops

Learn AI one small hop at a time, from "what is AI?" to building your own model. Plain language, moving pictures, and something to try on every page.

**Open the site: https://adeeb111.github.io/TinyHops/**

- Your Path opens at your current world. Play or read any of the 88 lessons, with one shared bookmark.
- Exam Prep tracks the concepts you have checked separately from each topic’s exam weight.
- Labs groups 26 activities into experiments, walkthroughs, repairs and projects.
- Memory cards and quizzes, and the concepts and practice exams for the five Claude exams.
- Storybook games in Play. Six games with five levels each, 90 stars to earn.
- Fix the AI: twelve broken systems. Find the cause, repair it, and watch it run again.
- Follow a question across the world map, through a model and back.
- Laboratories: RAG (with your own text too), an agent builder, a small network you train yourself, a model lab and design challenges.
- Four final projects without steps: your own search, rules for an agent, a hunt for faults, and understanding people without a language model.
- Practice chosen from your own mistakes.
- Four papers that changed AI, each as a picture you can change.
- Short ways through the lessons, for everyday use, IT and networking, apps, agents and more.
- Small Python programs that run in the page.
- Works on a phone, in light and dark.

## Run it

There is nothing to build or install. Download the folder and start a small web server in it:

    python -m http.server 8000

Then open http://localhost:8000. Your progress stays in your own browser. Open **Your skill tree** and use **Keep a copy** to save your progress and reading positions. Select **Include project drafts** to take all four projects with you. The backup contains readable text, including anything you pasted into the projects if you selected that option. Keep it private.

**Bring it back** accepts older progress files too. It combines scores and practice records while keeping existing bookmarks and project drafts on the destination device.

The website counts its visits with Cloudflare Web Analytics, without cookies (`count.js`). A copy you run yourself, and the single-file edition, count nothing.

## Play the curriculum

Home opens the current story where you left it. Choose **Learn** to browse six illustrated worlds, or **Your path** for the full sequence. All 88 lessons have Storybook scenes. RAG, Context, Agents and Learning from reward have working scenes that you play with; in the other lessons the scene is the page's own simulation, moving picture or exercise. Exercises with groups are cards that you drag to a tray (`quest/desk.js`). The explanation stands under the scene and can be closed. Choose **All lessons** for search and exam preparation.

Start at `#learn-whatai-1`, `#learn-delegate-1` or `#learn-rag-1`. **Next** always works. The last page of each Storybook lesson shows what to remember.

The shared robot uses the name and colour from Hop Islands. A successful choice saves a scene independently of reading, quiz scores and island stars. The authoring data lives in `quest/chapters.js`. Each page contains a story opening, a decision, and two pairs of actions and consequences. The two actions are displayed in varying order. The five original experiments keep their story openings in `quest/reader.js`. The working scenes are in `quest/machines.js`, and the pages that belong to them in `quest/pages.js`.

## Play and You

Choose **Play** to see all six adventures. Open a game and tap the level number to switch levels. **Read** pauses the board and explains the idea behind the current level. Choose **Back to play** to carry on. The last level includes three things to remember.

**You** shows your lesson progress, completed levels and stars. Choose **Your robot** to change your companion’s name and colour throughout the course. Your best stars are included in progress backups. Sound effects start muted.

- **Robot School** — Teach your own robot fruit and watch what it learns. A small nearest-neighbour classifier really runs inside its head.
- **The Library** — Visitors ask questions and your robot looks for a page first. A small search by meaning really runs; you fix the library until it finds the right page (RAG).
- **The Backpack** — Everything your robot hears goes into a bag that fills up, and the oldest note falls out. Throw out, pin, squash or write down, so it still knows what matters (context window).
- **Switchyard** — Tap the junction or press Space to change tracks. Match the symbol on each crate, especially after the paint starts changing. The lightning button slows a train. Each reroute costs a star, down to one.
- **Logic Island** — Tap an adjacent stone or use the arrow keys. Rescue the bots, pick up the key if there is one and reach the portal. Stones sink behind you. Undo a hop with Backspace. A clean crossing earns three stars.
- **Robot Factory** — Turn the arrows to send the robot through the numbered machines in order, then run the line. Fix any snags and try again. One successful run on the first try earns three stars.

**Labs** under the games opens the laboratories, Fix the AI and the design challenges. The lessons behind each island are optional after a win. The game art loads locally. The shared rules live in `islands/engine.js` and the browser handles rendering, animation and input in `islands/play.js`.

## Tests

`tests/` checks the logic, uses the laboratories and projects in a real browser, and opens every page. It runs on every push.

    node tests/logic.js
    pip install playwright && playwright install chromium
    python tests/learning.py http://localhost:8000/
    python tests/pages.py http://localhost:8000/

## The projects in the course

I build these apps myself, and the course uses them as examples: [AdeeboMeter](https://github.com/adeeb111/AdeeboMeter), [PDFBrick](https://github.com/adeeb111/PDFBrick), [VeraXfer](https://github.com/adeeb111/VeraXfer), [SceneBrick](https://github.com/adeeb111/SceneBrick), [LifeThrift](https://github.com/adeeb111/LifeThrift), MindBot, Topogram and Project ONE.

## Made with

Plain HTML, CSS and JavaScript. Fonts: IBM Plex. Icons: Lucide. Python in the browser: Skulpt. Their licences are in `fonts/`, `icons-LICENSE.txt` and `py/`.

## Licence

- The code: MIT, see `LICENSE`.
- The lessons, questions and pictures: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), see `LICENSE-CONTENT.txt`. You may share and change them, also for money, if you name "TinyHops by Adeeb Khan" and link to this page.
- The name TinyHops, the logo, and the apps shown in the course are not covered by this. The apps have licences of their own. So do the fonts, the icons and Skulpt. The coastlines come from Natural Earth (public domain) by way of world-atlas (ISC licence).

Unofficial. Not made or endorsed by any of the companies named. Every practice question is original, and none comes from a real exam.

## Single-file edition

Run `python tools/offline.py ../TinyHops-Learn.html` to build a standalone HTML file with the games, lessons, art, audio, fonts and Python runtime. Open it in a browser. Links to outside resources and the online plain text edition still need a connection. The standalone file and website may have separate browser storage. Use a backup to move progress between them.
