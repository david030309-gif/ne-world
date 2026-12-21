#!/usr/bin/env python3
"""Sharp pictures for video posts (David, 21.12.2026: the Trump video looked blurry).

For a video post the Telegram page only gives a small preview (often 320 px wide), which the app stretches
over the whole column. This script opens the post's public embed page (t.me/<channel>/<num>?embed=1), takes
the direct link to the video file and grabs one full-size frame with ffmpeg (it reads only the start of the
file). If that frame is bigger than the old picture, it replaces img/<id>.jpg; thumbs.py then remakes the
smaller copies. Every post is tried once (img/vposters.json keeps the list), at most LIMIT posts per run.
Run by update-posts.yml after the posts are read. Needs ffmpeg and Pillow."""
import json, os, re, shutil, subprocess, urllib.request
from PIL import Image

LIMIT = 12
try:
    FF = shutil.which('ffmpeg') or __import__('imageio_ffmpeg').get_ffmpeg_exe()
except Exception:
    raise SystemExit('no ffmpeg')
DONE_F = 'img/vposters.json'
CH = {'ch': 'golosswiss', 'uk': 'NeMyfair', 'eho': 'ehochweiz'}
posts = json.load(open('posts.json', encoding='utf-8'))
done = set(json.load(open(DONE_F))) if os.path.exists(DONE_F) else set()
made = tried = 0
for key, chan in CH.items():
    for p in posts.get(key, []):
        if tried >= LIMIT: break
        pid, img = p.get('id'), p.get('img')
        if not p.get('video') or not img or pid in done or not os.path.exists(img): continue
        try: old_w = Image.open(img).width
        except Exception: old_w = 0
        if old_w >= 900: done.add(pid); continue
        tried += 1
        num = pid.split('-')[1]
        try:
            req = urllib.request.Request(f'https://t.me/{chan}/{num}?embed=1&mode=tme', headers={'User-Agent': 'Mozilla/5.0 (Glob poster bot)'})
            html = urllib.request.urlopen(req, timeout=20).read().decode('utf-8', 'replace')
            m = re.search(r'<video[^>]+src="([^"]+)"', html)
            if not m: print('no video link', pid); done.add(pid); continue
            src = m.group(1).replace('&amp;', '&')
            tmp = img + '.new.jpg'
            for ss in ('1.5', '0.3'):
                r = subprocess.run([FF, '-v', 'error', '-y', '-ss', ss, '-i', src, '-frames:v', '1', '-q:v', '2', tmp], timeout=90)
                if r.returncode == 0 and os.path.exists(tmp): break
            done.add(pid)
            if not os.path.exists(tmp): print('no frame', pid); continue
            fr = Image.open(tmp)
            if fr.width > old_w and sum(fr.convert('L').resize((32, 32)).getdata()) > 32 * 32 * 12:   # bigger and not a black frame
                os.replace(tmp, img); made += 1; print('sharp poster', pid, old_w, '->', fr.width)
            else:
                os.remove(tmp); print('kept', pid)
        except Exception as e:
            print('skip', pid, e)
json.dump(sorted(done), open(DONE_F, 'w'))
print('video posters made:', made, 'tried:', tried)
