<img src="logo.svg" alt="" width="96">

# TinyHops

Learn AI one small hop at a time, from "what is AI?" to building your own model. Plain language, moving pictures, and something to try on every page.

**Open the site: https://adeeb111.github.io/TinyHops/**

- 82 lessons on one path, from the basics to building your own model. The next stop is lit up, and nothing is locked.
- Memory cards and quizzes, and the concepts and practice exams for the five Claude exams.
- Hop Islands in Play. Six games with five levels each, 90 stars to earn and optional music.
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

## Play the curriculum

Choose **Learn** to explore six illustrated worlds. Every lesson has a mission, with 43 new activities and 39 drawn from the existing lesson simulations. **Lessons** opens the searchable reading edition. **Read lesson** returns to the original lesson and its saved reading position. In reading mode, **Step** advances a picture and **Next** moves to another part.

Try **AI Origins → Mail mix-up**. Sort two messages by keyword, switch to phrases and test new wording. Then label four messages and watch a small word-count classifier handle three new ones. These are local learning exercises. No online AI service is required.

Each world awards one robot skill on its first mission win. The workshop uses small interactive examples. Your robot shares the name and colour you chose in Hop Islands. Mission status is stored separately from reading, quiz and island results and travels with progress backups. **Continue** reopens the mission from the beginning. Partially played boards, robot preferences and the last mission link stay outside the backup.

Use `#learn`, `#world-1`, `#mission-whatai`, `#companion` and `#library` for direct navigation. The mission catalogue in `quest/missions.js` connects lesson IDs to the five introductory experiments, reusable mechanics and the course’s original activity functions. The browser suite plays each mission and reloads a completed profile.

## Hop Islands

Choose **Play** to open the island map. Tap an island to start, or tap the title of a game to choose a level. Your best stars are included in progress backups. The speaker and music controls are independent and start muted.

- **Robot School** — Teach your own robot fruit and watch what it learns. A small nearest-neighbour classifier really runs inside its head.
- **The Library** — Visitors ask questions and your robot looks for a page first. A small search by meaning really runs; you fix the library until it finds the right page (RAG).
- **The Backpack** — Everything your robot hears goes into a bag that fills up, and the oldest note falls out. Throw out, pin, squash or write down, so it still knows what matters (context window).
- **Switchyard** — Tap the junction or press Space to change tracks. Match the symbol on each crate, especially after the paint starts changing. The lightning button slows a train. Each reroute costs a star, down to one.
- **Logic Island** — Tap an adjacent stone or use the arrow keys. Rescue the bots, pick up the key if there is one and reach the portal. Stones sink behind you. Undo a hop with Backspace. A clean crossing earns three stars.
- **Robot Factory** — Turn the arrows to send the robot through the numbered machines in order, then run the line. Fix any snags and try again. One successful run on the first try earns three stars.

**Labs** on the map opens the laboratories, Fix the AI and the design challenges. The lessons behind each island are optional after a win. The game art and music load locally. The shared rules live in `islands/engine.js` and the browser handles rendering, animation and input in `islands/play.js`.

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

Unofficial. Not made or endorsed by Anthropic. Every practice question is original, and none comes from a real exam.

## Single-file edition

Run `python tools/offline.py ../TinyHops-Learn.html` to build a standalone HTML file with the games, lessons, art, audio, fonts and Python runtime. Open it in a browser. Links to outside resources and the online plain text edition still need a connection. The standalone file and website may have separate browser storage. Use a backup to move progress between them.
