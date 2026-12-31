#!/usr/bin/env python3
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
html = (ROOT / "index.html").read_text(encoding="utf-8")
css = (ROOT / "css" / "styles.css").read_text(encoding="utf-8")
js = (ROOT / "js" / "main.js").read_text(encoding="utf-8")

errors = []

required_html = [
    'id="top"',
    'id="promises"',
    'id="facts"',
    'id="services"',
    'id="sheet"',
    'id="work"',
    'id="price"',
    'id="reviews"',
    'id="book"',
    'id="find"',
    'id="cta"',
    'class="utility-bar"',
    'class="promise-strip"',
    'class="service-grid"',
    'class="job-sheet"',
    'class="sticky-bar"',
    'id="reduce-motion"',
    'assets/clean/sofa-before.jpg',
    'assets/clean/sofa-after.jpg',
    'assets/work/logo-lockup.png',
    '077 286 7528',
    'wa.me/94772867528',
    'Google 3.9',
    '148',
    '2019',
    'Pethiyagoda',
    'Call for a price',
    'css/styles.css?v=16',
    'js/main.js?v=15',
    'name="fullname"',
    'name="phone"',
    'name="service"',
    'name="place"',
    'name="note"',
]
for item in required_html:
    if item not in html:
        errors.append("HTML missing: " + item)

forbidden = [
    "0772 867 528",
    "Colombo, Kelaniya",
    "Harbor Street",
    "Springfield",
    "+880",
    "30,000",
    "2,000+ reviews",
    "$89",
    "$149",
    "best in Sri Lanka",
    "86F23E",
    "#86F23E",
    "assets/work/sofa-before.jpg",
    "assets/work/sofa-after.jpg",
    "assets/work/carpet-before.jpg",
    "assets/work/carpet-after.jpg",
]
for item in forbidden:
    if item in html or item in css:
        errors.append("Forbidden string present: " + item)

if "--text-small: 0.9375rem" in css:
    errors.append("CSS still uses --text-small 0.9375rem")
if "font-size: 0.82rem" in css:
    errors.append("CSS still uses 0.82rem labels")
if "html.motion" not in css and ".motion" not in css:
    errors.append("CSS missing motion gate selectors")
if "classList.add(\"motion\")" not in html and "classList.add('motion')" not in html:
    errors.append("Head script does not add html.motion")
if "reduce-motion" not in js:
    errors.append("JS missing reduce-motion switch handling")
if "prefers-reduced-motion" not in js:
    errors.append("JS missing prefers-reduced-motion check")

clean_needed = [
    "sofa-before.jpg",
    "sofa-after.jpg",
    "carpet-before.jpg",
    "carpet-after.jpg",
    "loveseat-before.jpg",
    "loveseat-after.jpg",
    "headlight-before.jpg",
    "headlight-after.jpg",
    "headlight-red-before.jpg",
    "headlight-red-after.jpg",
    "chair-before.jpg",
    "chair-after.jpg",
    "mattress-before.jpg",
    "mattress-after.jpg",
    "tile-before.jpg",
    "tile-after.jpg",
    "dining-before.jpg",
    "dining-after.jpg",
    "stair-before.jpg",
    "stair-after.jpg",
    "car-before.jpg",
    "car-after.jpg",
    "crew-bed.jpg",
]
clean_dir = ROOT / "assets" / "clean"
for name in clean_needed:
    path = clean_dir / name
    if not path.is_file():
        errors.append("Missing cleaned image: assets/clean/" + name)

if errors:
    print("FAIL")
    for err in errors:
        print("- " + err)
    sys.exit(1)

print("PASS")
sys.exit(0)
