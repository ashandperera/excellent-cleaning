#!/usr/bin/env python3
"""Write cleaned job photographs to assets/clean/.

Logos, Before/After captions, Facebook frames, and the stair inset sit in
known bands on the originals. Cropping those bands keeps the real job
pixels. Inpaint smears failed visual QA, so this script does not paint
over the subject.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "clean"
OUT.mkdir(parents=True, exist_ok=True)


def load(path):
    return Image.open(path).convert("RGB")


def save(im, name):
    dest = OUT / name
    im.save(dest, "JPEG", quality=90, optimize=True)
    print("wrote", dest.relative_to(ROOT), im.size)


def crop(path, box, name):
    im = load(path)
    save(im.crop(box), name)


def crop_bottom(path, px, name):
    im = load(path)
    save(im.crop((0, 0, im.width, max(1, im.height - px))), name)


# Matched wipe pairs: identical crop boxes so the compare stays aligned.
crop(ROOT / "assets/work/sofa-before.jpg", (0, 140, 1028, 580), "sofa-before.jpg")
crop(ROOT / "assets/work/sofa-after.jpg", (0, 140, 1028, 580), "sofa-after.jpg")
crop(ROOT / "assets/work/carpet-before.jpg", (0, 72, 882, 482), "carpet-before.jpg")
crop(ROOT / "assets/work/carpet-after.jpg", (0, 72, 882, 482), "carpet-after.jpg")
crop(ROOT / "assets/work/loveseat-before.jpg", (0, 130, 908, 490), "loveseat-before.jpg")
crop(ROOT / "assets/work/loveseat-after.jpg", (0, 130, 908, 490), "loveseat-after.jpg")
crop(ROOT / "assets/work/headlight-before.jpg", (0, 145, 760, 988), "headlight-before.jpg")
crop(ROOT / "assets/work/headlight-after.jpg", (0, 145, 760, 988), "headlight-after.jpg")
crop(ROOT / "assets/ba/headlight-red-before.webp", (202, 115, 1196, 428), "headlight-red-before.jpg")
crop(ROOT / "assets/ba/headlight-red-after.webp", (202, 115, 1196, 428), "headlight-red-after.jpg")

# Unmatched stills. Camera is not locked, so before/after need not share a crop.
crop(ROOT / "assets/work/chair-before.jpg", (0, 110, 768, 965), "chair-before.jpg")
crop(ROOT / "assets/work/chair-after.jpg", (0, 110, 768, 965), "chair-after.jpg")
crop(ROOT / "assets/work/mattress-before.jpg", (0, 95, 764, 972), "mattress-before.jpg")
crop(ROOT / "assets/work/mattress-after.jpg", (0, 110, 764, 972), "mattress-after.jpg")
crop(ROOT / "assets/work/tile-before.jpg", (0, 120, 660, 910), "tile-before.jpg")
crop(ROOT / "assets/work/tile-after.jpg", (0, 120, 616, 910), "tile-after.jpg")
crop(ROOT / "assets/work/dining-before.jpg", (0, 115, 760, 965), "dining-before.jpg")
crop(ROOT / "assets/work/dining-after.jpg", (0, 110, 720, 965), "dining-after.jpg")
crop(ROOT / "assets/work/stair-before.jpg", (0, 90, 350, 745), "stair-before.jpg")
crop(ROOT / "assets/work/stair-after.jpg", (0, 85, 540, 745), "stair-after.jpg")
crop(ROOT / "assets/work/car-before.jpg", (84, 6, 768, 930), "car-before.jpg")
crop(ROOT / "assets/work/car-after.jpg", (0, 6, 685, 930), "car-after.jpg")

bed = load(ROOT / "assets/work/crew-bed.jpg")
crop_bottom(ROOT / "assets/work/crew-bed.jpg", int(bed.height * 0.08), "crew-bed.jpg")
extract = load(ROOT / "assets/work/sofa-extract.webp")
crop_bottom(ROOT / "assets/work/sofa-extract.webp", int(extract.height * 0.08), "sofa-extract.jpg")
print("done")
