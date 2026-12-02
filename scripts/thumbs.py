#!/usr/bin/env python3
"""Smaller copies of the news photos, so a 96 px feed thumbnail no longer downloads an 800 px photo.

For every picture under img/ (not img/t/ or img/m/) it writes, when missing or older than the original:
  img/t/<same path>.webp  480 px wide  (feed thumbnails, Движ tiles, map popups)
  img/m/<same path>.webp 1000 px wide  (lead story, carousels, article photo)
The originals stay as they are (share previews and the fallback use them). Needs Pillow.
Run by the bots after they save photos (update-posts.yml, lazurka-photos.yml); safe to run any time."""
import os, sys
from PIL import Image, ImageOps

SIZES = {'t': (480, 72), 'm': (1000, 78)}
root = sys.argv[1] if len(sys.argv) > 1 else '.'
made = 0
for d, dirs, files in os.walk(os.path.join(root, 'img')):
    rel = os.path.relpath(d, os.path.join(root, 'img'))
    if rel.split(os.sep)[0] in SIZES:
        dirs[:] = []
        continue
    for f in files:
        if not f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
            continue
        src = os.path.join(d, f)
        for k, (w, q) in SIZES.items():
            out = os.path.join(root, 'img', k, '' if rel == '.' else rel, os.path.splitext(f)[0] + '.webp')
            if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(src):
                continue
            try:
                im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
                if im.width > w:
                    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
                os.makedirs(os.path.dirname(out), exist_ok=True)
                im.save(out, 'WEBP', quality=q, method=5)
                made += 1
            except Exception as e:
                print('skip', src, e)
print('thumbs made:', made)
