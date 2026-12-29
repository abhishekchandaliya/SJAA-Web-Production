# Makes the pictures shown when a project link is shared (WhatsApp, LinkedIn). Run after adding a project:
#   python scripts/share-images.py
import json, os, subprocess
from PIL import Image, ImageOps
os.makedirs('public/images/share', exist_ok=True)
for slug, src in json.loads(subprocess.check_output(['node', 'scripts/share-images.mjs'], text=True).strip().splitlines()[-1]):
    im = Image.open('public' + src).convert('RGB')
    ImageOps.fit(im, (1200, 630), Image.LANCZOS).save(f'public/images/share/{slug}.jpg', quality=80, optimize=True, progressive=True)
Image.open('public/images/og-image.webp').convert('RGB').save('public/images/og-image.jpg', quality=84, optimize=True, progressive=True)
