#!/usr/bin/env python3
"""Turns a project's logo into site/logos/<template>.webp: 160x160, trimmed
and centred on a transparent square (a logo that fills its square stays so).

usage: python3 site/logo.py <template> <file or https URL of a png/webp>
Needs Pillow. The gallery shows logos on a white tile, so take the variant
for light backgrounds. https://dashboardicons.com has most of them.
"""
import io
import os
import sys
import urllib.request

from PIL import Image

SIZE, PAD = 160, 22


def convert(data):
    im = Image.open(io.BytesIO(data)).convert("RGBA")
    box = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    if not box:
        sys.exit("the image is fully transparent")
    im = im.crop(box)
    corners = [im.getpixel((x, y))[3] for x in (0, im.width - 1) for y in (0, im.height - 1)]
    full = min(corners) > 250 and abs(im.width - im.height) <= max(im.size) * 0.05
    inner = SIZE if full else SIZE - 2 * PAD
    scale = inner / max(im.size)
    im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
    out = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    out.paste(im, ((SIZE - im.width) // 2, (SIZE - im.height) // 2))
    return out


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    name, src = sys.argv[1:]
    if src.startswith("https://"):
        data = urllib.request.urlopen(src, timeout=60).read()
    else:
        data = open(src, "rb").read()
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "logos", name + ".webp")
    convert(data).save(path, "WEBP", quality=86, method=6)
    print(path, os.path.getsize(path), "bytes")
