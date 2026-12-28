"""Build a self-contained edition that starts on the curriculum map."""
import base64
import html
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]


def data(name, mime):
    encoded = base64.b64encode((ROOT / name).read_bytes()).decode('ascii')
    return f'data:{mime};base64,{encoded}'


def script(match):
    name = match.group(1)
    code = (ROOT / name).read_text(encoding='utf-8')
    if name == 'parts.js':
        for filename in ('py/skulpt.min.js', 'py/skulpt-stdlib.js'):
            code = code.replace(filename, data(filename, 'text/javascript'))
    return '<script>\n' + code.replace('</script', '<\\/script') + '\n</script>'


def story_spreads(chapter, index, stories, lesson):
    sections = re.split(r'(?=<h2>(?!Look closer))', chapter)[1:]
    assert len(sections) == len(stories), (lesson["place"], len(sections), len(stories))
    output = []
    for n, (section, (intro, prompt, answer)) in enumerate(zip(sections, stories)):
        heading, content = section.split('</h2>', 1)
        art = ''
        if 'tile' in lesson:
            tile = lesson['tile']
            art = f'<span class="st-stamp st-voyage" style="--cx:{tile%4*100/3}%;--cy:{tile//4*25}%"></span>'
        elif index >= 5:
            x, y = (index - 5) % 2 * 100, (index - 5) // 2 * 100/3
            art = f'<span class="st-stamp" style="--cx:{x}%;--cy:{y}%"></span>'
        elif n in (0, len(stories)-1):
            tile = index if n == 0 else 5
            art = f'<div class="bk-art bk-a{tile}"></div>'
        else:
            tile = [0, 5, 9, 13, 17][index]+n-1
            art = f'<span class="bk-spot" style="--col:{(tile%4)*100/3}%;--row:{(tile//4)*20}%"></span>'
        if n == len(stories)-1:
            content = '<section class="st-memo"><h3>3 points to remember</h3><ol>' + ''.join(
                '<li>'+html.escape(t)+'</li>' for t in lesson['remember']) + '</ol></section>' + content
        _, task, a, good, b, bad = lesson['pages'][n]
        content += '<p><strong>'+html.escape(task)+'</strong></p>'
        for label, result in [(a,good),(b,bad)][::1 if n%2 else -1]:
            verdict = 'That works. ' if label == a else 'Try again. '
            content += '<details><summary>'+html.escape(label)+'</summary><p>'+verdict+html.escape(result.split('~', 1)[1])+'</p></details>'
        output.append(heading+'</h2>'+art+'<p class="fallback-intro">'+html.escape(intro)+'</p>'+content+
                      '<details class="bk-notes"><summary>'+html.escape(prompt)+'</summary><p>'+html.escape(answer)+'</p></details>')
    return ''.join(output)


def bundle():
    page = (ROOT / 'index.html').read_text(encoding='utf-8')
    page = page.replace('href="logo.svg"', 'href="' + data('logo.svg', 'image/svg+xml') + '"')
    for font in (ROOT / 'fonts').glob('*.woff2'):
        name = 'fonts/' + font.name
        page = page.replace(name, data(name, 'font/woff2'))
    css = (ROOT / 'islands/play.css').read_text(encoding='utf-8')
    for asset in (ROOT / 'islands').glob('*.webp'):
        css = css.replace('url(' + asset.name + ')', 'url(' + data('islands/' + asset.name, 'image/webp') + ')')
    page = page.replace('<link rel="stylesheet" href="islands/play.css">', '<style>' + css + '</style>')
    page = page.replace('window.LESSON_PAGES=1', 'window.LESSON_PAGES=0')
    page = page.replace('href="lesson/">All lessons as plain text', 'href="https://adeeb111.github.io/TinyHops/lesson/">Plain text lessons online')
    quest = (ROOT / 'quest/quest.css').read_text(encoding='utf-8')
    quest = quest.replace('url(games.webp)', 'url(' + data('quest/games.webp','image/webp') + ')')
    quest = quest.replace('url(adventures.webp)', 'url(' + data('quest/adventures.webp','image/webp') + ')')
    quest = quest.replace('url(places.webp)', 'url(' + data('quest/places.webp','image/webp') + ')')
    quest = quest.replace('url(horizon.webp)', 'url(' + data('quest/horizon.webp','image/webp') + ')')
    quest = quest.replace('url(voyage.webp)', 'url(' + data('quest/voyage.webp','image/webp') + ')')
    quest = quest.replace('url(city.webp)', 'url(' + data('quest/city.webp','image/webp') + ')')
    quest = quest.replace('url(worlds.webp)', 'url(' + data('quest/worlds.webp','image/webp') + ')')
    quest = quest.replace('url(spots.webp)', 'url(' + data('quest/spots.webp','image/webp') + ')')
    quest = quest.replace('url(book.webp)', 'url(' + data('quest/book.webp','image/webp') + ')')
    quest = quest.replace('url(fields.webp)', 'url(' + data('quest/fields.webp','image/webp') + ')')
    page = page.replace('<link rel="stylesheet" href="quest/quest.css">', '<style>' + quest + '</style>')
    catalog = (ROOT / "lesson/index.html").read_text(encoding="utf-8")
    chapters = []
    book = (ROOT / 'quest/reader.js').read_text(encoding='utf-8')
    stories = json.JSONDecoder().raw_decode(book.split('const stories=', 1)[1])[0]
    book_data = (ROOT / 'quest/chapters.js').read_text(encoding='utf-8')
    lessons = json.JSONDecoder().raw_decode(book_data.split('const Chapters=', 1)[1])[0]
    for key, lesson in lessons.items():
        if key not in stories:
            stories[key] = [(p[0], 'What if I choose “'+p[4]+'”?', p[5].split('~')[1]) for p in lesson['pages']]
    for index, (key, title) in enumerate(re.findall(r'<li><a href="([a-z0-9]+)/">([^<]+)</a>', catalog)):
        rendered = (ROOT / "lesson" / key / "index.html").read_text(encoding="utf-8")
        chapter = rendered[rendered.index("<h2>"):rendered.index('<p style="margin-top:36px">')]
        if key in stories:
            chapter = story_spreads(chapter, list(lessons).index(key), stories[key], lessons[key])
        expanded = ' open' if index == 0 else ''
        chapters.append(f'<details{expanded}><summary>{index+1}. {title}</summary>{chapter}</details>')
    # Every lesson page has to be in the catalogue. A forgotten one stops the build.
    assert len(chapters) == len(list((ROOT / 'lesson').glob('*/index.html')))
    reader = ('<h1>Read with Pip</h1><p>Tap a lesson to read it here. Open the file in a browser to play.</p>' + ''.join(chapters))
    a = page.index('<div id="reading-start" class="w">') + len('<div id="reading-start" class="w">')
    page = page[:a] + reader + page[page.index('</div>', a):]
    page = re.sub(r'<script src="([^"]+)"></script>', script, page)
    licenses = ('LICENSE', 'LICENSE-CONTENT.txt', 'icons-LICENSE.txt', 'fonts/LICENSE.txt', 'py/LICENSE.txt')
    notes = '\n\n'.join(f'{name}\n{(ROOT/name).read_text(encoding="utf-8")}' for name in licenses)
    return page.replace('</body>', '<template id="licences">' + html.escape(notes) + '</template></body>')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Usage: python tools/offline.py output.html')
    with Path(sys.argv[1]).open('x', encoding='utf-8') as output:
        output.write(bundle())
