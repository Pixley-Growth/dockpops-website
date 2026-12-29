#!/usr/bin/env python3
"""Make the social cards (public/og/<locale>.png), one per language.

Each card is public/og-6.png with its English text replaced: the logo and the two Pops stay, and
the headline and the line under it become that language's hero title and its "free" line
(app/i18n/<lang>.ts, hero.title / hero.free). No other words: the card says what the page says,
so it never advertises a feature a page leaves out (the Assistant on zh-Hans) or goes stale
("New in 6.0").

Run from the website folder after changing either string:  python3 tools/make-og-cards.py
Needs Pillow, NumPy and the Mac's system fonts (SF Pro Rounded, Hiragino).
"""
import re
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
BASE = ROOT / "public" / "og-6.png"
OUT = ROOT / "public" / "og"

# lang file -> output name (the page's path; English is "en").
LOCALES = {"en": "en", "de": "de", "es": "es", "fr": "fr", "ja": "ja", "zh-Hans": "zh-hans"}

FONTS = Path("/System/Library/Fonts")
ROUNDED = FONTS / "SFNSRounded.ttf"
CJK = {
    "ja": (FONTS / "ヒラギノ角ゴシック W8.ttc", FONTS / "ヒラギノ角ゴシック W4.ttc"),
    "zh-Hans": (FONTS / "Hiragino Sans GB.ttc", FONTS / "Hiragino Sans GB.ttc"),
}

# The region of the base card that held the English headline and the 6.0 line.
TEXT_BOX = (60, 250, 750, 590)
LEFT, TOP, MAX_W, MAX_H = 78, 262, 640, 312
ZWSP = "\u200b"


def strings(lang: str) -> tuple[str, str]:
    text = (ROOT / "app" / "i18n" / f"{lang}.ts").read_text(encoding="utf-8")
    m = re.search(r'hero: \{\s*title:\s*"(.*?)",.*?free:\s*"(.*?)"', text, re.S)
    if not m:
        raise SystemExit(f"{lang}: hero.title / hero.free not found")
    # The only escape the hero strings use is \uXXXX (the CJK break hints).
    decode = lambda s: re.sub(r"\\u([0-9A-Fa-f]{4})", lambda e: chr(int(e.group(1), 16)), s)
    return decode(m.group(1)), decode(m.group(2))


def font(lang: str, size: int, heavy: bool) -> ImageFont.FreeTypeFont:
    if lang in CJK:
        return ImageFont.truetype(str(CJK[lang][0 if heavy else 1]), size, index=2 if heavy and lang == "zh-Hans" else 0)  # Hiragino Sans GB: 0 = W3, 2 = W6
    f = ImageFont.truetype(str(ROUNDED), size)
    f.set_variation_by_name("Heavy" if heavy else "Medium")
    return f


def wrap(draw, text: str, f, width: int, cjk: bool) -> list[str]:
    """Words for Latin text; for Chinese and Japanese the page's own break hints (U+200B), then characters."""
    units = text.split(ZWSP) if cjk and ZWSP in text else (list(text) if cjk else text.split(" "))
    sep = "" if cjk else " "
    lines, line = [], ""
    for u in units:
        trial = f"{line}{sep}{u}" if line else u
        if draw.textlength(trial, font=f) <= width:
            line = trial
        else:
            if line:
                lines.append(line)
            line = u
            # A unit wider than the line (a long CJK hint run) breaks by character.
            while draw.textlength(line, font=f) > width and cjk:
                cut = max(i for i in range(1, len(line) + 1) if draw.textlength(line[:i], font=f) <= width)
                lines.append(line[:cut])
                line = line[cut:]
    if line:
        lines.append(line)
    return lines


def clean_base() -> Image.Image:
    """The base card with its English text removed: the text's pixels (and their antialiased
    edges) are masked, then refilled from the background around them by normalized blurring
    (blur of the unmasked pixels / blur of the mask), so the purple gradient carries on."""
    card = Image.open(BASE).convert("RGB")
    region = np.asarray(card.crop(TEXT_BOX), dtype=np.float32)
    # Text is near white; the purple background's darkest channel stays under ~120.
    text = Image.fromarray(((region.min(axis=2) > 120) * 255).astype("uint8"))
    keep = np.asarray(text.filter(ImageFilter.MaxFilter(13)), dtype=np.float32) < 128

    def blur(a: np.ndarray, radius: int) -> np.ndarray:
        img = Image.fromarray(np.clip(a, 0, 255).astype("uint8"))
        return np.asarray(img.filter(ImageFilter.GaussianBlur(radius)), dtype=np.float32)

    # Fine detail first where there's enough known background near by, wide blurs elsewhere.
    fill = np.zeros_like(region)
    unset = np.ones(keep.shape, bool)
    for radius in (14, 30, 60, 120):
        den = blur(keep * 255.0, radius) / 255.0
        num = np.stack([blur(region[..., c] * keep, radius) for c in range(3)], axis=2)
        est = num / np.maximum(den, 1e-3)[..., None]
        use = unset & (den > 0.35)
        fill[use] = est[use]
        unset &= ~use
    fill[unset] = est[unset]
    out = np.where(keep[..., None], region, fill)
    patch = Image.fromarray(np.clip(out, 0, 255).astype("uint8"))
    # A light blur over the refilled pixels only, then feather the patch's edges into the card.
    soft = patch.filter(ImageFilter.GaussianBlur(4))
    patch = Image.composite(patch, soft, Image.fromarray((keep * 255).astype("uint8")))
    w, h = patch.size
    edge = Image.new("L", (w, h), 0)
    ImageDraw.Draw(edge).rectangle((10, 10, w - 10, h - 10), fill=255)
    card.paste(patch, TEXT_BOX[:2], edge.filter(ImageFilter.GaussianBlur(6)))
    return card


def make(lang: str, base: Image.Image) -> Image.Image:
    title, sub = strings(lang)
    cjk = lang in CJK
    card = base.copy()
    draw = ImageDraw.Draw(card)
    for size in range(96, 40, -2):
        tf, sf = font(lang, size, True), font(lang, max(24, round(size * 0.32)), False)
        tl = wrap(draw, title.replace(ZWSP, ZWSP if cjk else ""), tf, MAX_W, cjk)
        sl = wrap(draw, sub, sf, MAX_W, cjk)
        t_lead, s_lead = round(size * 1.08), round(sf.size * 1.45)
        height = len(tl) * t_lead + round(size * 0.32) + len(sl) * s_lead
        if len(tl) <= 3 and len(sl) <= 2 and height <= MAX_H:
            break
    y = TOP + (MAX_H - height) // 2
    for line in tl:
        draw.text((LEFT, y), line, font=tf, fill="white")
        y += t_lead
    y += round(size * 0.32)
    for line in sl:
        draw.text((LEFT + 2, y), line, font=sf, fill=(255, 255, 255, 235))
        y += s_lead
    return card


def main():
    OUT.mkdir(exist_ok=True)
    base = clean_base()
    for lang, name in LOCALES.items():
        path = OUT / f"{name}.png"
        make(lang, base).save(path, optimize=True)
        print(path.relative_to(ROOT))


if __name__ == "__main__":
    main()
