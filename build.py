"""Build one offline HTML file without npm, network access or a private video."""
from pathlib import Path
from base64 import b64encode
import sys
import wave

ROOT = Path(__file__).resolve().parent
SRC, ASSETS = ROOT / 'src', ROOT / 'assets'
MODULES = """
motion engine art screen6 program7 blocks street city lobby7 gateway corner
evening frontages skyline district routes actors stride flow vehicles crowd
sound play run
""".split()
SCREENS = """
dip dusk-bottom dusk-top east0 east1 east2 east3 east4 magnet mint tea-side
tea west0 west1 west2 west3
""".split()


def encoded(data):
    return b64encode(data).decode('ascii')


def recording(name, rate, frames):
    with wave.open(str(ASSETS / 'audio' / (name + '.wav')), 'rb') as wav:
        if wav.getparams()[:4] != (2, 2, rate, frames):
            raise ValueError(f'{name} must be stereo signed 16-bit PCM, {rate} Hz, {frames} frames')
        data = wav.readframes(frames)
        if len(data) != frames * 4:
            raise ValueError(f'{name} is truncated')
        return encoded(data)


def build():
    read = lambda p: p.read_text(encoding='utf-8')
    vendor = ROOT / 'vendor'
    lib = '/*\n' + read(vendor / 'LICENSE') + '*/\n' + read(vendor / 'three.min.js')
    game = '\n'.join(read(SRC / (n + '.js')) for n in MODULES)
    shots = ''.join(
        f'<img id="scr-{n}" alt="" src="data:image/jpeg;base64,{encoded((ASSETS / "screens" / (n+".jpg")).read_bytes())}">'
        for n in SCREENS
    )
    html = read(SRC / 'shell.html')
    for tag, content in {
        '/*ENGINE*/': lib, '/*APP*/': game, '<!--SHOTS-->': shots,
        '__FIELD9__': recording('street-audio', 48000, 1200000),
        '__ROOM9__': recording('street-bed', 24000, 145680),
    }.items():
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
