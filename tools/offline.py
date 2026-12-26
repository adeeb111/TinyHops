"""Build a self-contained edition that starts on the curriculum map."""
import base64
import html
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
    if name == 'islands/play.js':
        code = code.replace('islands/bay.mp3', data('islands/bay.mp3', 'audio/mpeg'))
    return '<script>\n' + code.replace('</script', '<\\/script') + '\n</script>'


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
    page = page.replace('window.LESSON_PAGES=1', "window.LESSON_PAGES=0;if(!location.hash)location.replace('#learn')")
    page = page.replace('href="lesson/">All lessons as plain text', 'href="https://adeeb111.github.io/TinyHops/lesson/">Plain text lessons online')
    quest = (ROOT / 'quest/quest.css').read_text(encoding='utf-8')
    quest = quest.replace('url(worlds.webp)', 'url(' + data('quest/worlds.webp','image/webp') + ')')
    page = page.replace('<link rel="stylesheet" href="quest/quest.css">', '<style>' + quest + '</style>')
    page = re.sub(r'<script src="([^"]+)"></script>', script, page)
    licenses = ('LICENSE', 'LICENSE-CONTENT.txt', 'icons-LICENSE.txt', 'fonts/LICENSE.txt', 'py/LICENSE.txt')
    notes = '\n\n'.join(f'{name}\n{(ROOT/name).read_text(encoding="utf-8")}' for name in licenses)
    return page.replace('</body>', '<template id="licences">' + html.escape(notes) + '</template></body>')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Usage: python tools/offline.py output.html')
    with Path(sys.argv[1]).open('x', encoding='utf-8') as output:
        output.write(bundle())
