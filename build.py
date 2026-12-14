"""Build one offline HTML file without npm, network access or a private video."""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
MODULES = """
motion engine art screen6 program7 blocks street city lobby7 gateway corner
evening frontages skyline district routes actors stride flow vehicles crowd
sound play run
""".split()


def build():
    read = lambda p: p.read_text(encoding='utf-8')
    vendor = ROOT / 'vendor'
    lib = '/*\n' + read(vendor / 'LICENSE') + '*/\n' + read(vendor / 'three.min.js')
    game = '\n'.join(read(SRC / (n + '.js')) for n in MODULES)
    html = read(SRC / 'shell.html')
    for tag, content in {'/*ENGINE*/': lib, '/*APP*/': game}.items():
        if html.count(tag) != 1:
            raise ValueError(f'Expected exactly one {tag}')
        html = html.replace(tag, content)
    return html.encode('utf-8')


if __name__ == '__main__':
    result = build()
    index = ROOT / 'docs' / 'index.html'
    if '--check' in sys.argv:
        if not index.is_file() or result != index.read_bytes():
            sys.exit('Rebuild docs/index.html with python3 build.py')
    else:
        index.parent.mkdir(exist_ok=True)
        index.write_bytes(result)
    print(f'docs/index.html  {len(result):,} bytes')
