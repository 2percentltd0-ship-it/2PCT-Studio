"""Makes a lighter copy of every large project image, for phones and small screens.
   images/x/name.webp (wider than 1300 px)  ->  images/x/name-1200.webp (1200 px wide)
   Run after adding images:  python3 tools/make-small.py   (needs: pip install pillow)"""
import os, sys
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'images')
skip = ('logos', 'site', 'category-covers')
made = 0
for d, _, files in os.walk(root):
    if os.path.relpath(d, root).split(os.sep)[0] in skip: continue
    for f in files:
        if not f.endswith('.webp') or f.endswith('-1200.webp'): continue
        src = os.path.join(d, f); dst = src[:-5] + '-1200.webp'
        if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src): continue
        im = Image.open(src)
        if im.width <= 1300: continue
        h = round(im.height * 1200 / im.width)
        im.convert('RGB').resize((1200, h), Image.LANCZOS).save(dst, 'WEBP', quality=82, method=6)
        made += 1
# list of images that have a small copy, with the big width, read by the site scripts
import json
have = {}
for d, _, files in os.walk(root):
    for f in files:
        if f.endswith('-1200.webp'):
            big = os.path.join(d, f[:-10] + '.webp')
            if os.path.exists(big):
                rel = os.path.relpath(big, os.path.join(root, '..')).replace(os.sep, '/')
                have[rel] = Image.open(big).width
with open(os.path.join(root, 'small-images.js'), 'w') as fh:
    fh.write('window.SMALL_IMAGES = ' + json.dumps(have, separators=(',', ':'), sort_keys=True) + ';\n')
print(f'{made} small images made, {len(have)} listed')
