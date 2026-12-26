#!/usr/bin/env python3
"""가게스토리 아이콘·표지·스플래시 파생 이미지 빌드 (원본: assets/*-src.png)"""
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(ROOT, 'assets')

def cover_resize(im, w, h):
    s = max(w / im.width, h / im.height)
    r = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x = (r.width - w) // 2
    y = (r.height - h) // 2
    return r.crop((x, y, x + w, y + h))

# ---------- splash.webp (1080x1920) : blurred fill + sharp center ----------
src = Image.open(os.path.join(A, 'splash-src.png')).convert('RGB')
W, H = 1080, 1920
bg = cover_resize(src, W, H).filter(ImageFilter.GaussianBlur(38))
bg = ImageEnhance.Brightness(bg).enhance(0.62)
fg_w = W
fg_h = round(src.height * fg_w / src.width)
fg = src.resize((fg_w, fg_h), Image.LANCZOS)
top = (H - fg_h) // 2
# 위·아래 140px를 부드럽게 페이드해서 배경과 이어 붙인다
feather = 150
mask = Image.new('L', (fg_w, fg_h), 255)
md = ImageDraw.Draw(mask)
for i in range(feather):
    v = int(255 * (i / feather) ** 1.4)
    md.line([(0, i), (fg_w, i)], fill=v)
    md.line([(0, fg_h - 1 - i), (fg_w, fg_h - 1 - i)], fill=v)
bg.paste(fg, (0, top), mask)
bg.save(os.path.join(ROOT, 'splash.webp'), 'WEBP', quality=86, method=6)
print('splash.webp', bg.size)

# ---------- og-cover.jpg (1200x630) ----------
og = Image.open(os.path.join(A, 'og-src.png')).convert('RGB')
og = cover_resize(og, 1200, 630)
og.save(os.path.join(ROOT, 'og-cover.jpg'), 'JPEG', quality=88, optimize=True)
print('og-cover.jpg', og.size)

# ---------- icon ----------
ic = Image.open(os.path.join(A, 'icon-src.png')).convert('RGB')
# 흰 배경(>245)을 잘라내 둥근 사각형 영역만 남긴다
gray = ic.convert('L')
mask = gray.point(lambda v: 255 if v < 242 else 0)
bbox = mask.getbbox()
ic = ic.crop(bbox)
side = max(ic.size)
sq = Image.new('RGB', (side, side), (30, 18, 10))
sq.paste(ic, ((side - ic.width) // 2, (side - ic.height) // 2))
print('icon crop', bbox, side)

def rounded(im, size, radius_ratio=0.22, alpha_corners=True, scale=1.0):
    """scale<1이면 안쪽에 여백을 둔 마스커블용"""
    big = im.resize((size, size), Image.LANCZOS)
    if alpha_corners:
        m = Image.new('L', (size, size), 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * radius_ratio), fill=255)
        big = big.convert('RGBA'); big.putalpha(m)
        return big
    return big

base512 = sq.resize((512, 512), Image.LANCZOS)
rounded(base512, 512, 0.22).save(os.path.join(ROOT, 'icon-512.png'))
rounded(base512, 192, 0.22).save(os.path.join(ROOT, 'icon-192.png'))
rounded(base512, 180, 0.0, alpha_corners=False).save(os.path.join(ROOT, 'apple-touch-icon.png'))
rounded(base512, 32, 0.0, alpha_corners=False).save(os.path.join(ROOT, 'favicon-32.png'))
rounded(base512, 16, 0.0, alpha_corners=False).save(os.path.join(ROOT, 'favicon-16.png'))
rounded(base512, 48, 0.0, alpha_corners=False).save(os.path.join(ROOT, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])

# maskable: 풀블리드 어두운 배경 + 가운데 78% 로고
def maskable(size):
    bgc = tuple(sq.getpixel((side // 2, 4)))
    canvas = Image.new('RGB', (size, size), bgc)
    inner = int(size * 0.78)
    im2 = sq.resize((inner, inner), Image.LANCZOS)
    canvas.paste(im2, ((size - inner) // 2, (size - inner) // 2))
    return canvas
maskable(512).save(os.path.join(ROOT, 'icon-maskable-512.png'))
maskable(192).save(os.path.join(ROOT, 'icon-maskable-192.png'))
print('icons done')
