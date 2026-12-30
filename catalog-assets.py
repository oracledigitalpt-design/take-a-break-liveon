from pathlib import Path
import json
import shutil
import subprocess
import sys

import numpy as np
from PIL import Image

root = Path(__file__).resolve().parent
media = root / 'dist/assets/menu'
atlases = root / 'originals/menu'


def separators(projection, count, tolerance):
    length = len(projection)
    cuts = [0]
    for index in range(1, count):
        center = length * index / count
        margin = length * tolerance
        cuts.append(min(range(round(center - margin), round(center + margin)),
                        key=lambda point: (int(projection[point]), abs(point - center))))
    return cuts + [length]


def cells(alpha, rows, columns, transpose=False):
    mask = alpha > 36
    if transpose:
        mask = mask.T
        rows, columns = columns, rows
    edges = separators(mask.sum(axis=1), rows, .10)
    boxes = {}
    for row in range(rows):
        top, bottom = edges[row:row + 2]
        vertical = separators(mask[top:bottom].sum(axis=0), columns, .105)
        for col in range(columns):
            left, right = vertical[col:col + 2]
            index = col * rows + row if transpose else row * columns + col
            boxes[index] = (top, left, bottom, right) if transpose else (left, top, right, bottom)
    return [boxes[index] for index in range(rows * columns)]


def count_edge_pixels(alpha, boxes):
    total = 0
    for left, top, right, bottom in boxes:
        m = alpha[top:bottom, left:right] > 45
        total += m[0].sum() + m[-1].sum() + m[:, 0].sum() + m[:, -1].sum()
    return int(total)


def split(name, paths):
    rows, columns = (3, 3) if len(paths) == 9 else (1, len(paths))
    source = atlases / f'{name}.png'
    with Image.open(source) as image:
        alpha = np.asarray(image.getchannel('A'))
    assert alpha.max() > 245, name
    # Some atlases retain a faint translucent backing. Remove it from the exported
    # alpha channel while keeping the ImageGen PNG intact and preserving soft edges.
    cutoff = 8 if alpha.min() == 0 else 126
    if cutoff > 8:
        alpha = (np.maximum(alpha.astype(float) - cutoff, 0) * (255 / (255 - cutoff))).astype(np.uint8)
    alpha_level = 'u<=8/255?0:u' if cutoff == 8 else f'max(0,(u-{cutoff}/255)/(1-{cutoff}/255))'
    boxes = min((cells(alpha, rows, columns), cells(alpha, rows, columns, True)),
                key=lambda bbox: count_edge_pixels(alpha, bbox))
    assert count_edge_pixels(alpha, boxes) < 70, (name, count_edge_pixels(alpha, boxes))
    for key, (x1, y1, x2, y2) in zip(paths, boxes):
        y, x = np.where(alpha[y1:y2, x1:x2] > 24)
        assert len(x) > 800, key
        left, top = max(x1, x1 + int(x.min()) - 6), max(y1, y1 + int(y.min()) - 6)
        right, bottom = min(x2, x1 + int(x.max()) + 7), min(y2, y1 + int(y.max()) + 7)
        target = media / f'{key}.webp'
        subprocess.run(['magick', str(source), '-crop', f'{right-left}x{bottom-top}+{left}+{top}', '+repage',
                        '-channel', 'A', '-fx', alpha_level, '+channel', '-bordercolor', 'none', '-border', '5',
                        '-resize', '540x540>', '-strip', '-quality', '83', '-define', 'webp:alpha-quality=94', str(target)], check=True)
        with Image.open(target) as item:
            assert item.mode == 'RGBA' and item.getchannel('A').getextrema()[0] == 0, key
    print(f'{name}: {len(paths)} WebP', flush=True)


if __name__ == '__main__':
    for name, ids in json.loads((root / 'atlas-map.json').read_text()).items():
        if (not sys.argv[1:] or name in sys.argv[1:]) and (atlases / f'{name}.png').is_file():
            split(name, ids)
