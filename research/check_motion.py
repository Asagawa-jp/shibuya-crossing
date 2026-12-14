"""Recalculate the 2-D displacement errors using only Python's standard library."""
from pathlib import Path
from math import sin, cos, hypot
from statistics import median
import json

BASE = Path(__file__).resolve().parent
DATA = json.loads((BASE / 'checks.json').read_text())
TRACK = json.loads((BASE.parent / 'src/motion.js').read_text().split('=', 1)[1].split(';')[0])


def projected_delta(point, angles):
    # Ry(-yaw) Rx(pitch) Rz(roll), transposed to transform world rays to camera coordinates.
    px, py = point
    x, y, z = (px - 960) / 1095, (540 - py) / 1095, -1
    yaw, pitch, roll = angles
    x, z = x*cos(yaw) + z*sin(yaw), -x*sin(yaw) + z*cos(yaw)
    y, z = y*cos(pitch) + z*sin(pitch), -y*sin(pitch) + z*cos(pitch)
    x, y = x*cos(roll) + y*sin(roll), -x*sin(roll) + y*cos(roll)
    return 960 - 1095*x/z - px, 540 + 1095*y/z - py


def early_at(n):
    # Original trial cadence was every third frame at 30 Hz.
    samples = DATA['early']
    q = n * 1000 / 1001 / 3
    i = min(int(q), len(samples) - 1)
    a, b = samples[i], samples[min(i + 1, len(samples) - 1)]
    return [x + (y - x)*(q - i) for x, y in zip(a, b)]


def evaluate(angles):
    residuals = []
    for a, observations in zip(angles, DATA['displacements']):
        for pt, measured in zip(DATA['points'], observations):
            if measured is None:
                continue
            u, v = projected_delta(pt, a)
            residuals.append(hypot(u - measured[0], v - measured[1]))
    return len(residuals), median(residuals)


if __name__ == '__main__':
    assert len(DATA['points']) == 34 and len(TRACK) == len(DATA['displacements']) == 750
    for label, camera, expected in [
        ('Early   300', [early_at(n) for n in range(300)], (9229, 17.991)),
        ('Current 300', TRACK[:300], (9229, .216)),
        ('Current 750', TRACK, (20911, .244)),
    ]:
        n, err = evaluate(camera)
        print(f'{label} frames | {n:5d} observations | median displacement error {err:.3f} px')
        assert (n, round(err, 3)) == expected
