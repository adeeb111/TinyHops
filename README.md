<img src="logo.svg" alt="" width="96">

# TinyHops

Learn AI one small hop at a time, from "what is AI?" to building your own model. Plain language, moving pictures, and something to try on every page.

**Open the site: https://adeeb111.github.io/TinyHops/**

- 82 lessons on one path, from the basics to building your own model. The next stop is lit up, and nothing is locked.
- Memory cards, quizzes and games, and the concepts and practice exams for the five Claude exams.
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
