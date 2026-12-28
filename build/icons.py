"""Draws the add-on's icon, a pixel-art Poké Ball on a blue tile, into icons/icon-32, 48, 96 and 128.png.

Usage: python3 -I build/icons.py [OUTPUT DIR]
Each size is a whole number of times a small drawing (24 or 32 pixels wide), so that the pixels stay square and sharp.
"""
import os
import sys
from PIL import Image

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'icons')
INK = (28, 28, 40, 255)
RED = [(255, 122, 112, 255), (238, 58, 58, 255), (188, 32, 48, 255)]          # light, middle, shadow
WHITE = [(255, 255, 255, 255), (238, 240, 248, 255), (186, 194, 216, 255)]
TILE = [(74, 128, 240, 255), (43, 89, 195, 255), (30, 62, 146, 255)]


def draw(n):
    """The icon on a grid of n x n pixels (24 or 32)."""
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    k = n / 32
    corner = 6 * k

    def tile(x, y):
        # a square with round corners; None outside
        cx = min(max(x + .5, corner), n - corner)
        cy = min(max(y + .5, corner), n - corner)
        return (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= corner ** 2

    c = n / 2
    r = 13.7 * k                  # the ball, outline included
    edge = 1.7 * k                # its outline
    band = 1.5 if n == 32 else 1  # half the height of the black band
    for y in range(n):
        for x in range(n):
            if not tile(x, y):
                continue
            top, bottom = y < max(1, n // 32), y >= n - max(1, n // 16)
            color = TILE[0] if top else TILE[2] if bottom else TILE[1]
            dx, dy = x + .5 - c, y + .5 - c
            d = (dx * dx + dy * dy) ** .5
            if d <= r:
                if d > r - edge or abs(dy) < band:
                    color = INK
                else:
                    half = RED if dy < 0 else WHITE
                    # the light comes from the top left
                    light = ((dx + 4.4 * k) ** 2 + (dy + 6 * k) ** 2) ** .5
                    dark = ((dx + 2.2 * k) ** 2 + (dy + 2.6 * k) ** 2) ** .5
                    color = half[0] if dy < 0 and light < 2.9 * k else half[2] if dark > r - 1.1 * k else half[1]
                # the button
                b = 5.1 * k
                if d <= b:
                    color = INK if d > b - 1.9 * k else WHITE[0] if d < 2.1 * k else WHITE[2]
            im.putpixel((x, y), color)
    return im


for size, grid in ((32, 32), (48, 24), (96, 32), (128, 32)):
    os.makedirs(OUT, exist_ok=True)
    draw(grid).resize((size, size), Image.NEAREST).save(os.path.join(OUT, f'icon-{size}.png'), optimize=True)
print('icons drawn')
