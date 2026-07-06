"""Make the white background of the pixel-art portrait transparent.

Flood-fills from the image borders over near-white pixels only, so white
highlights inside the artwork (sunglasses, etc.) are preserved.

Usage: python scripts/cutout.py <input-image> [output-png]
"""

import sys
from collections import deque

from PIL import Image

NEAR_WHITE_MIN = 228   # every channel at least this bright
MAX_CHROMA = 22        # max spread between channels (greys/whites only)


def is_background(px):
    r, g, b = px[0], px[1], px[2]
    return min(r, g, b) >= NEAR_WHITE_MIN and (max(r, g, b) - min(r, g, b)) <= MAX_CHROMA


def main() -> None:
    src = sys.argv[1]
    dst = sys.argv[2] if len(sys.argv) > 2 else "public/assets/taj-hero.png"

    img = Image.open(src).convert("RGBA")
    w, h = img.size
    px = img.load()

    seen = [[False] * w for _ in range(h)]
    queue = deque()
    for x in range(w):
        for y in (0, h - 1):
            if is_background(px[x, y]) and not seen[y][x]:
                seen[y][x] = True
                queue.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if is_background(px[x, y]) and not seen[y][x]:
                seen[y][x] = True
                queue.append((x, y))

    while queue:
        x, y = queue.popleft()
        px[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx] and is_background(px[nx, ny]):
                seen[ny][nx] = True
                queue.append((nx, ny))

    # trim fully transparent margins so the figure sits flush at the bottom
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)

    img.save(dst)
    print(f"saved {dst} ({img.size[0]}x{img.size[1]})")


if __name__ == "__main__":
    main()
