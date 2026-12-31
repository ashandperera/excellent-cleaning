# Excellent Cleaning Clenzo Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. The user asked for the plan and then execution in the same flow. After this file is saved, implement immediately. Do not stop to ask which execution approach to use. Do not commit unless the user later asks.

**Goal:** Rebuild the Excellent Cleaning landing page as a Clenzo-kind cleaning catalog, recolored to cyan and charcoal, still using the real logo, the sofa wipe, Call and WhatsApp, and only sourced facts.

**Architecture:** One static page in `c:\xampp\htdocs\excellent-cleaning`. Clean copies of watermarked photographs land in `assets/clean/`. `index.html`, `css/styles.css`, and `js/main.js` are rewritten in place. Vendored GSAP, ScrollTrigger, and Lenis stay. Motion runs only when `html.motion` is present.

**Tech Stack:** HTML, CSS, JavaScript, Pillow for image cleanup, Google Fonts already used, local GSAP 3.15.1, ScrollTrigger, Lenis 1.3.32.

## Global Constraints

- Work only inside `c:\xampp\htdocs\excellent-cleaning`. Do not modify `sl-auto-care`, `Brand documents`, `c:\xampp\htdocs\img`, or `_master_req.txt`.
- Keep the official logo unaltered. Use `assets/work/logo-lockup.png` in the header and footer. Favicon stays `assets/cropped-ExcellentCleaning.png`.
- Palette stays paper / ink / charcoal / cyan from current `css/styles.css`. Do not paste Clenzo lime `#86F23E`, forest `#062A1E`, or cream `#F5F3E9`.
- Type stays Bricolage Grotesque for headings and Source Serif 4 for body. Body is at least 16px. Every label, nav link, caption, and form label is at least 16px. Do not keep `--text-small: 0.9375rem` or `font-size: 0.82rem`.
- Hero remains the real sofa wipe with a cyan blade. Do not add fog, a stock cut-out person, or a second hero animation.
- First screen shows real work, the headline, one proof sentence, Call, and WhatsApp.
- At 1280 by 800, the wipe, headline, proof sentence, and both actions are visible without scrolling.
- Conversion is Call `tel:+94772867528` and WhatsApp `https://wa.me/94772867528`. Display phone is `077 286 7528`. Never write `0772 867 528`.
- Do not invent prices, hours, branches, staff counts, named testimonials, insurance, or “best in Sri Lanka”. Omit hours and open-now. Do not claim Colombo or Kandy branches.
- Do not ship a calculator total or Clenzo package prices. Price path copy is “Call for a price”.
- Do not use Clenzo demo facts: 128 Harbor Street, Springfield, +880 123 456 7890, 30,000+ customers, 2,000+ reviews, $89 / $149, 40-point checklist, newsletter, named team.
- Facts allowed on the page: Excellent Cleaning by Hewas; established 2019; We’re the Dust Busters; Google 3.9 from 148 reviews; Facebook about 37.1K; Instagram about 15.3K; No. 214/1A, Mewella Road, Pethiyagoda, Kelaniya; `info@excellentcleaning.lk`; the two existing unnamed Google excerpts.
- Services to list, each with three tasks: sofa and upholstery, mattress, carpet and rugs, leather, curtains, domestic, floors, office, vehicle detailing, pet stain and odour.
- Before/after drag only for matched pairs after cleanup: sofa, carpet, loveseat, black headlight, red headlight. Unmatched jobs are stills: chair, mattress, tile, dining chair, stair, car interior.
- Prefer real crew photographs. Crop Facebook chrome rather than generating people. Generate a human or job photo only if no usable real photograph exists for that slot.
- Generated people must look like a Sri Lankan cleaning crew. No fake logos, watermarks, or readable fake phone numbers.
- Do not ship Facebook composites, stock sofa/floor/car polish graphics, or blank service icons.
- Motion gate: `html.motion` only when `prefers-reduced-motion` is not reduce and the visitor has not pressed Reduce motion. Footer Reduce motion switch. Timings 120 / 240 / 480 / 900 ms. Clenzo card lift 8px. Photo scale 1.06. Animate transform, opacity, clip-path. No Clenzo marquee.
- Tap targets at least 44px. Before/after handle 48px. Keyboard arrows on the compare. No sideways scroll at 360px.
- Cache-bust to `css/styles.css?v=16` and `js/main.js?v=15`.
- Verification after implementation: desktop, 360px, before/after drag, keyboard compare, reduced motion, form submit, and the checklist script.
- Do not commit unless asked.

---

## Locked design decisions

These decisions are closed. Do not reopen them during implementation.

1. **Look:** Clenzo-kind cleaning landing from [ThemeForest Clenzo preview](https://preview.themeforest.net/item/clenzo-cleaning-services-elementor-template-kit/full_screen_preview/65791957) and [Clenzo kit](https://kits.mokotheme.top/clenzo/). Recolor to Excellent Cleaning cyan and charcoal. Keep the real logo.
2. **Take from Clenzo:** dark utility bar; sticky main bar (house override of Clenzo’s static header); two-tone headings; cyan dot plus uppercase eyebrow; photo service cards with overlapping badge; overlapping three-promise strip; sourced stats band; three numbered how-it-works steps on a crew photo band; before/after split copy plus drag; one featured review plus stacked cards; dark CTA band; card lift 6–8px; photo scale 1.06; pill buttons.
3. **Leave behind from Clenzo:** lime, forest, cream page ground, package pricing, newsletter, team cards, blog, inner kit pages, contact-first booking card as the only price path, 13–14px labels, unpausable marquee, demo copy and demo facts.
4. **House overrides:** sofa wipe stays; Call and WhatsApp stay; no invented prices; single landing page; Bricolage and Source Serif 4 stay; tile-white paper stays; Sashwell smoothness for glass dock, stagger, ticks, and `html.motion`.
5. **Hero card:** white rounded card on the right at desktop with Google 3.9 from 148, Call, and WhatsApp. No name, phone, or email fields in the hero.
6. **Form:** later on the page, fields are name, phone, service, suburb, notes. Submit opens WhatsApp. After submit text: “WhatsApp opens with this note. If it does not open, call 077 286 7528.”
7. **Job sheet:** included tasks grouped by job type. No invented skipped lines and no invented come-back guarantee.
8. **Promises the page can stand behind:** real before and after photographs; Call or WhatsApp with the item and town; crew works on site from Pethiyagoda, Kelaniya.
9. **Radius:** cards and frames 18px. Buttons pill. Current 2px radius is retired for this redesign.
10. **Hours:** unknown. Omit hours and open-now.

## Current page gaps

The live page at `http://localhost/excellent-cleaning/` already has a sofa wipe, Call/WhatsApp, a service list, crew photos, two Google excerpts, and a mobile dock. It still fails the cleaning-service skill in these places:

| Skill check | Live page now | Plan closes it by |
| --- | --- | --- |
| First screen | Wipe, headline, Call/WhatsApp. No trust chips. Header is a solid charcoal bar, not Clenzo utility plus main. | Utility bar, two-tone headline, chips, Call/WhatsApp card, wipe kept. |
| Page order | Facts are two paragraphs. No promises, job sheet, price path, or final CTA band. | Skill home sequence on one page. |
| Proof | One prose line, not a sourced board. | Four sourced tiles: 2019, Google 3.9 / 148, Facebook about 37.1K, Instagram about 15.3K. |
| Services | Eight slogan rows, not three tasks each. No photo catalog. | Photo cards plus a task list with three tasks each. |
| Before/after | Sofa and carpet still show the logo watermark. Other jobs unused. | Cleaned matched pairs; unmatched jobs as stills. |
| Job sheet | Missing. | Included-task sheet grouped by job. |
| Contact | Form has service, area, note. Missing name and phone. | Name, phone, service, suburb, notes. |
| Mobile dock | Present, hides at 720px. Not a glass dock. | Glass dock, hide when footer contacts are on screen. |
| Motion | Reduced-motion CSS only. No `html.motion`, no Reduce motion switch. | Gate, footer switch, stagger, card lift. |
| Copy | Better than Elementor, still thin on tasks. Small labels under 16px. | Crew-lead copy. All text 16px or larger. |
| Photos | Logo watermarks, Before/After labels, FOLLOW US bars. | `assets/clean/` copies. |

## File map

| Path | Responsibility |
| --- | --- |
| `scripts/clean-images.py` | Crop chrome, inpaint corner watermarks and labels, write `assets/clean/`. |
| `scripts/check-landing.py` | Checklist: required sections, sourced facts, forbidden demo strings, 16px tokens, clean image paths. |
| `assets/clean/*.jpg` | Cleaned job, crew, and still photographs used by the page. |
| `index.html` | Full landing markup, head motion script, cache-bust. |
| `css/styles.css` | Clenzo layout recolored to cyan/charcoal, 16px floor, motion gate styles. |
| `js/main.js` | Compare, menu, WhatsApp form, motion gate, stagger, dock, Reduce motion. |
| `DESIGN.md` | Record the Clenzo catalog layout, 18px cards, sofa wipe, and cleaned image folder. |
| `README.md` | Note `assets/clean/` and that watermarks stay only on the unused originals. |
| `docs/_tmp_preview/` | Delete. Planning leftovers, not site files. |

Do not edit `js/vendor/*`, `css/vendor/lenis.css`, or original files under `assets/work/` and `assets/ba/` except reading them as sources.

## Image inventory and action list

### Keep and ship as-is

- `assets/work/logo-lockup.png` — header and footer logo
- `assets/cropped-ExcellentCleaning.png` — favicon
- `assets/work/crew-floor.jpg` — how-it-works band and crew rail
- `assets/work/crew-window.jpg` — crew rail; face already blurred

### Crop Facebook chrome, then ship

Write the crop to `assets/clean/`.

- `assets/work/crew-bed.jpg` ? `assets/clean/crew-bed.jpg` (remove bottom FOLLOW US bar)
- `assets/work/sofa-extract.webp` ? `assets/clean/sofa-extract.jpg` (same photograph, remove bar)
- `assets/work/floor-machine.webp` ? use `assets/work/crew-floor.jpg` instead; floor-machine has a thin footer bar
- `assets/work/window.webp` ? use `assets/work/crew-window.jpg` instead; window.webp has a thin footer bar

### Regenerate or inpaint, then ship

Every file below has a logo watermark, a Before/After label, a blue marketing frame, or a combination. Output JPEG to `assets/clean/` with the same stem.

Matched drag pairs:

- `assets/work/sofa-before.jpg` ? `assets/clean/sofa-before.jpg`
- `assets/work/sofa-after.jpg` ? `assets/clean/sofa-after.jpg`
- `assets/work/carpet-before.jpg` ? `assets/clean/carpet-before.jpg`
- `assets/work/carpet-after.jpg` ? `assets/clean/carpet-after.jpg`
- `assets/work/loveseat-before.jpg` ? `assets/clean/loveseat-before.jpg`
- `assets/work/loveseat-after.jpg` ? `assets/clean/loveseat-after.jpg` (also remove the “After” word)
- `assets/work/headlight-before.jpg` ? `assets/clean/headlight-before.jpg`
- `assets/work/headlight-after.jpg` ? `assets/clean/headlight-after.jpg`
- `assets/ba/headlight-red-before.webp` ? `assets/clean/headlight-red-before.jpg`
- `assets/ba/headlight-red-after.webp` ? `assets/clean/headlight-red-after.jpg`

Stills (camera not locked; do not use as wipes):

- `assets/work/chair-before.jpg` ? `assets/clean/chair-before.jpg`
- `assets/work/chair-after.jpg` ? `assets/clean/chair-after.jpg`
- `assets/work/mattress-before.jpg` ? `assets/clean/mattress-before.jpg`
- `assets/work/mattress-after.jpg` ? `assets/clean/mattress-after.jpg`
- `assets/work/tile-before.jpg` ? `assets/clean/tile-before.jpg`
- `assets/work/tile-after.jpg` ? `assets/clean/tile-after.jpg`
- `assets/work/dining-before.jpg` ? `assets/clean/dining-before.jpg`
- `assets/work/dining-after.jpg` ? `assets/clean/dining-after.jpg`
- `assets/work/stair-before.jpg` ? `assets/clean/stair-before.jpg` (also remove the inset photo)
- `assets/work/stair-after.jpg` ? `assets/clean/stair-after.jpg`
- `assets/work/car-before.jpg` ? `assets/clean/car-before.jpg` (remove “Before”)
- `assets/work/car-after.jpg` ? `assets/clean/car-after.jpg` (remove “After”)

Also clean if a later visual check shows the page still points at them:

- `assets/ba/sofa-before.webp`, `sofa-after.webp`, `carpet-before.webp`, `carpet-after.webp`, `loveseat-before.webp`, `loveseat-after.webp`, `headlight-before.webp`, `headlight-after.webp`, `headlight2-before.webp`, `headlight2-after.webp`, `chair-before.webp`, `chair-after.webp`, `mattress-before.webp`, `mattress-after.webp`, `tile-before.webp`, `tile-after.webp`, `dining-before.webp`, `dining-after.webp`, `interior-before.webp`, `interior-after.webp`

The page itself should point at `assets/clean/*.jpg`, not at `assets/ba/`.

### Do not ship

- `assets/1.png` through `assets/10.png`, `assets/1-1.png` through `assets/3-4.png`, `assets/70-min.jpeg` through `assets/137-min.jpeg`, numbered social cards, Facebook ID jpgs
- `assets/4.png`, `assets/6.png` — FOLLOW US composites
- `assets/Sofa-Cleaning-min.png`, `Sofa-Cleaning-min-1.png`, `Sofa-Cleaning-min-2.png`, `floor-polish.png`, `car-polish.png` — stock
- `assets/sofa.png`, `Mattress.png`, `Domestic-Cleaning.png`, `floor-cleaning.png`, `office.png`, `vehicle-detailing.png` — blank icons
- `assets/logo.png`, `assets/ExcellentCleaning.png`, `assets/work/logo.png` — keep on disk, do not replace the lockup

### Human photographs

Real crew exists: `crew-floor.jpg`, `crew-window.jpg`, and croppable `crew-bed.jpg`. Do not generate crew unless those three fail visual QA after crop. If generation is required, the prompt is:

```text
Photoreal documentary photo of a Sri Lankan cleaning crew member in a grey and blue work polo, wiping a wooden window frame in a Colombo-area house, daylight, no logos, no watermarks, no readable phone numbers, no brand marks, no stock smile pose.
```

Service cards that have no dedicated real photo use a related cleaned still or crew crop: curtains use `crew-window.jpg`; leather uses cleaned loveseat after; pet stain uses cleaned carpet after; domestic uses `crew-floor.jpg`. Do not generate fake before/after job proof.

## Page order to ship

1. Skip link
2. Dark utility bar: address, email, Facebook, Instagram. No hours.
3. Sticky charcoal header: logo, Work / Services / Prices / Find us, Call pill, Menu
4. Hero: sofa wipe in a rounded frame; two-tone H1; proof sentence; chips; Call/WhatsApp card
5. Overlapping three-promise strip
6. Sourced facts board
7. Service photo cards plus task list
8. Job sheet
9. Before/after gallery
10. Crew photographs
11. How a job starts, three steps on a crew-floor band
12. Price path: Call for a price
13. Reviews
14. WhatsApp form and talk-now details
15. Address and map. No hours.
16. Final CTA band
17. Footer with Reduce motion
18. Mobile Call / WhatsApp dock

Nav targets: `#work`, `#services`, `#price`, `#find`. `#book` remains on the form section.

## Copy to ship

Headline: `We’re the Dust Busters` with `Dust Busters` in cyan.

Proof sentence: `Sofa, carpet, mattress and tile cleaning from Kelaniya since 2019.`

Hero hint: `Drag the cyan blade. Photographs from Excellent Cleaning.`

Hero chips: `Established 2019`, `Google 3.9 from 148 reviews`, `Pethiyagoda, Kelaniya`

Promises:

1. `The photographs are the jobs.` `Sofa, carpet, mattress, chair, tile and headlight work from this crew.`
2. `Call with the item and the town.` `There is no online checkout. The number is 077 286 7528.`
3. `The crew works on site.` `From No. 214/1A, Mewella Road, Pethiyagoda, Kelaniya.`

Service tasks:

- Sofa and upholstery: Vacuum the fabric. Treat marked cushions and arms. Extract foam and soil.
- Mattress: Vacuum the sleeping surface. Treat yellowed patches. Work single through king and cot sizes.
- Carpet and rugs: Vacuum the pile. Treat traffic lanes. Lift matted fibre.
- Leather: Wipe the hide. Treat marked seats. Finish recliner and dining leather.
- Curtains: Take down or clean in place as agreed on the call. Wash drapes. Rehang when dry.
- Domestic: Kitchen surfaces. Washrooms. Glass and dust.
- Floors: Tile and grout. Marble, terrazzo, terracotta. Wood where the crew is booked.
- Office: Computer chairs. Partitions. Tables.
- Vehicle detailing: Interior seats and trim. Cut and polish. Headlight polishing.
- Pet stain and odour: Find the marked patch. Treat the stain. Work the odour in carpet or fabric.

Job sheet intro: `What a visit covers. Extra rooms are agreed on the call.`

Price path: `Call for a price. Say the item, the size, and the town.`

Reviews: keep the two current excerpts. Footer each as `Google review`. Do not add names or suburbs.

Final CTA: `Send the job.` Buttons Call and WhatsApp.

---

### Task 1: Baseline check script

**Files:**
- Create: `c:\xampp\htdocs\excellent-cleaning\scripts\check-landing.py`
- Test: run that script against the current page

**Interfaces:**
- Consumes: current `index.html`, `css/styles.css`, `js/main.js`
- Produces: `scripts/check-landing.py` with `main()` exiting `0` on pass and `1` on fail

- [ ] **Step 1: Write the failing check script**

Create `scripts/check-landing.py` with this complete content:

```python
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
```

- [ ] **Step 2: Run the script and confirm it fails**

Run from `c:\xampp\htdocs\excellent-cleaning`:

```powershell
python scripts\check-landing.py
```

Expected: `FAIL` and missing-section / missing-clean-image lines. The live page must still be the old markup at this step.

- [ ] **Step 3: Leave the live HTML, CSS, and JS unchanged**

Do not edit `index.html`, `css/styles.css`, or `js/main.js` in this task.

---

### Task 2: Clean and crop photographs

**Files:**
- Create: `c:\xampp\htdocs\excellent-cleaning\scripts\clean-images.py`
- Create: `c:\xampp\htdocs\excellent-cleaning\assets\clean\` JPEGs listed in the inventory
- Delete: `c:\xampp\htdocs\excellent-cleaning\docs\_tmp_preview\`

**Interfaces:**
- Consumes: originals under `assets/work/` and `assets/ba/headlight-red-*.webp`
- Produces: `assets/clean/<stem>.jpg` files named in Task 1

- [ ] **Step 1: Write the cleanup script**

Create `scripts/clean-images.py` with this complete content:

```python
#!/usr/bin/env python3
from pathlib import Path
from PIL import Image, ImageFilter, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "clean"
OUT.mkdir(parents=True, exist_ok=True)


def load(path):
    im = Image.open(path).convert("RGB")
    return im


def save(im, name):
    dest = OUT / name
    im.save(dest, "JPEG", quality=90, optimize=True)
    print("wrote", dest.relative_to(ROOT), im.size)


def cover_box(im, box):
    x0, y0, x1, y1 = box
    x0 = max(0, x0)
    y0 = max(0, y0)
    x1 = min(im.width, x1)
    y1 = min(im.height, y1)
    sample_x = max(0, x0 - 12)
    patch = im.crop((sample_x, y0, min(im.width, sample_x + 8), y1)).resize((x1 - x0, y1 - y0))
    im.paste(patch, (x0, y0))
    blur = im.crop((x0, y0, x1, y1)).filter(ImageFilter.GaussianBlur(radius=2))
    im.paste(blur, (x0, y0))
    return im


def top_right_logo(im):
    w, h = im.size
    return cover_box(im, (int(w * 0.72), 0, w, int(h * 0.18)))


def bottom_left_label(im):
    w, h = im.size
    return cover_box(im, (0, int(h * 0.88), int(w * 0.28), h))


def crop_bottom(im, px):
    return im.crop((0, 0, im.width, max(1, im.height - px)))


def crop_stair_inset(im):
    w, h = im.size
    return cover_box(im, (int(w * 0.62), int(h * 0.68), w, h))


jobs = [
    (ROOT / "assets/work/sofa-before.jpg", "sofa-before.jpg", ["logo"]),
    (ROOT / "assets/work/sofa-after.jpg", "sofa-after.jpg", ["logo"]),
    (ROOT / "assets/work/carpet-before.jpg", "carpet-before.jpg", ["logo"]),
    (ROOT / "assets/work/carpet-after.jpg", "carpet-after.jpg", ["logo"]),
    (ROOT / "assets/work/loveseat-before.jpg", "loveseat-before.jpg", ["logo"]),
    (ROOT / "assets/work/loveseat-after.jpg", "loveseat-after.jpg", ["logo", "label"]),
    (ROOT / "assets/work/headlight-before.jpg", "headlight-before.jpg", ["logo"]),
    (ROOT / "assets/work/headlight-after.jpg", "headlight-after.jpg", ["logo"]),
    (ROOT / "assets/ba/headlight-red-before.webp", "headlight-red-before.jpg", ["frame", "logo", "label"]),
    (ROOT / "assets/ba/headlight-red-after.webp", "headlight-red-after.jpg", ["frame", "logo", "label"]),
    (ROOT / "assets/work/chair-before.jpg", "chair-before.jpg", ["logo"]),
    (ROOT / "assets/work/chair-after.jpg", "chair-after.jpg", ["logo"]),
    (ROOT / "assets/work/mattress-before.jpg", "mattress-before.jpg", ["logo"]),
    (ROOT / "assets/work/mattress-after.jpg", "mattress-after.jpg", ["logo"]),
    (ROOT / "assets/work/tile-before.jpg", "tile-before.jpg", ["logo"]),
    (ROOT / "assets/work/tile-after.jpg", "tile-after.jpg", ["logo"]),
    (ROOT / "assets/work/dining-before.jpg", "dining-before.jpg", ["logo"]),
    (ROOT / "assets/work/dining-after.jpg", "dining-after.jpg", ["logo"]),
    (ROOT / "assets/work/stair-before.jpg", "stair-before.jpg", ["logo", "inset"]),
    (ROOT / "assets/work/stair-after.jpg", "stair-after.jpg", ["logo"]),
    (ROOT / "assets/work/car-before.jpg", "car-before.jpg", ["label"]),
    (ROOT / "assets/work/car-after.jpg", "car-after.jpg", ["label"]),
]

for src, name, ops in jobs:
    im = load(src)
    if "frame" in ops:
        w, h = im.size
        im = im.crop((int(w * 0.06), int(h * 0.04), int(w * 0.94), int(h * 0.92)))
    if "logo" in ops:
        im = top_right_logo(im)
    if "label" in ops:
        im = bottom_left_label(im)
    if "inset" in ops:
        im = crop_stair_inset(im)
    save(im, name)

bed = load(ROOT / "assets/work/crew-bed.jpg")
save(crop_bottom(bed, int(bed.height * 0.08)), "crew-bed.jpg")
extract = load(ROOT / "assets/work/sofa-extract.webp")
save(crop_bottom(extract, int(extract.height * 0.08)), "sofa-extract.jpg")
print("done")
```

- [ ] **Step 2: Run the cleanup script**

```powershell
python scripts\clean-images.py
```

Expected: `wrote assets\clean\...` for every stem in Task 1, then `done`.

- [ ] **Step 3: Visually inspect every cleaned JPEG**

Open each file in `assets/clean/`. Reject a file if the logo, Before/After word, blue frame, FOLLOW US bar, or stair inset is still readable, or if the inpaint smear is obvious across the subject. For a rejected file, regenerate with the original as a reference image and this prompt, then overwrite the same `assets/clean/` path:

```text
Photoreal copy of the reference photograph. Keep the same furniture, fabric, floor, vehicle, crop, lighting and camera. Remove the Excellent Cleaning logo watermark, any Before or After caption, any blue marketing frame, and any inset photo. Do not add a logo, watermark, phone number, or new objects.
```

Use a 16:9 frame for sofa, carpet, loveseat and headlights. Use 3:4 for chair, mattress, tile, dining, stair and car seats.

- [ ] **Step 4: Confirm crew crops**

`assets/clean/crew-bed.jpg` and `assets/clean/sofa-extract.jpg` must show the worker and the dirty mattress base with no FOLLOW US bar. If the crop cuts the worker’s head or the vacuum, recrop with a smaller bottom trim.

- [ ] **Step 5: Delete planning preview leftovers**

```powershell
Remove-Item -Recurse -Force "c:\xampp\htdocs\excellent-cleaning\docs\_tmp_preview"
```

Expected: the folder is gone. Live `index.html` still unchanged.

---

### Task 3: Rewrite the landing markup

**Files:**
- Modify: `c:\xampp\htdocs\excellent-cleaning\index.html`

**Interfaces:**
- Consumes: cleaned images from Task 2, logo lockup, current contact facts
- Produces: section ids `top`, `promises`, `facts`, `services`, `sheet`, `work`, `price`, `reviews`, `book`, `find`, `cta`; form fields `fullname`, `phone`, `service`, `place`, `note`; button `#reduce-motion`

- [ ] **Step 1: Replace `index.html` with the complete markup below**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Excellent Cleaning by Hewas, Kelaniya</title>
  <meta name="description" content="Carpet, sofa, mattress and tile cleaning from Pethiyagoda, Kelaniya. Established 2019. Call or WhatsApp 077 286 7528.">
  <link rel="icon" href="assets/cropped-ExcellentCleaning.png">
  <script>
    (function () {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var stored = false;
      try { stored = localStorage.getItem("ec-reduce-motion") === "1"; } catch (err) {}
      if (!reduce && !stored) document.documentElement.classList.add("motion");
    })();
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/vendor/lenis.css?v=11">
  <link rel="stylesheet" href="css/styles.css?v=16">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>

  <div class="utility-bar">
    <div class="wrap utility-row">
      <p>No. 214/1A, Mewella Road, Pethiyagoda, Kelaniya</p>
      <p><a href="mailto:info@excellentcleaning.lk">info@excellentcleaning.lk</a></p>
      <p class="utility-social">
        <a href="https://web.facebook.com/excellentcleaningbyhewas">Facebook</a>
        <a href="https://www.instagram.com/excellent_cleaning_by_hewas_/">Instagram</a>
      </p>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-row">
      <a class="logo" href="#top" aria-label="Excellent Cleaning, services by Hewas">
        <img src="assets/work/logo-lockup.png" alt="" width="220" height="104">
        <span class="logo-name">Excellent Cleaning</span>
      </a>
      <nav class="nav" aria-label="Page">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#price">Prices</a>
        <a href="#find">Find us</a>
      </nav>
      <a class="header-call" href="tel:+94772867528">Call 077 286 7528</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav">Menu</button>
    </div>
    <nav id="mobile-nav" class="mobile-nav" hidden>
      <a href="#work">Work</a>
      <a href="#services">Services</a>
      <a href="#price">Prices</a>
      <a href="#find">Find us</a>
      <a href="tel:+94772867528">Call 077 286 7528</a>
      <a href="https://wa.me/94772867528">WhatsApp</a>
      <p>No. 214/1A, Mewella Road, Pethiyagoda, Kelaniya</p>
    </nav>
  </header>

  <main id="main">
    <section class="hero" id="top">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> Kelaniya crew</p>
          <h1>We’re the <span class="tone">Dust Busters</span></h1>
          <p class="hero-lead">Sofa, carpet, mattress and tile cleaning from Kelaniya since 2019.</p>
          <ul class="hero-chips">
            <li>Established 2019</li>
            <li>Google 3.9 from 148 reviews</li>
            <li>Pethiyagoda, Kelaniya</li>
          </ul>
        </div>
        <div class="hero-stage">
          <div class="compare compare-hero" data-compare data-lenis-prevent style="--wipe: 46%">
            <img class="compare-after" src="assets/clean/sofa-after.jpg" alt="Beige sectional sofa after cleaning, cushions even and light" width="1028" height="580">
            <img class="compare-before" src="assets/clean/sofa-before.jpg" alt="Same beige sectional sofa before cleaning, fabric darkened and marked" width="1028" height="580">
            <button class="compare-handle" type="button" role="slider" aria-label="Drag to compare sofa before and after" aria-valuemin="4" aria-valuemax="96" aria-valuenow="46" aria-orientation="horizontal">
              <span class="blade" aria-hidden="true"></span>
              <span class="grip" aria-hidden="true"></span>
            </button>
            <div class="compare-labels" aria-hidden="true">
              <span>Before</span>
              <span>After</span>
            </div>
          </div>
          <p class="hero-hint">Drag the cyan blade. Photographs from Excellent Cleaning.</p>
        </div>
        <aside class="hero-card">
          <p class="hero-card-kicker">Google listing</p>
          <p class="hero-card-score">3.9 <span>from 148 reviews</span></p>
          <p>Call with the item and the town. WhatsApp if you want to send a photo first.</p>
          <a class="btn btn-primary" href="tel:+94772867528">Call 077 286 7528</a>
          <a class="btn btn-secondary" href="https://wa.me/94772867528">WhatsApp</a>
        </aside>
      </div>
    </section>

    <section class="promise-strip" id="promises" aria-label="What you can check">
      <div class="wrap promise-grid" data-stagger>
        <article>
          <h2>The photographs are the jobs</h2>
          <p>Sofa, carpet, mattress, chair, tile and headlight work from this crew.</p>
        </article>
        <article>
          <h2>Call with the item and the town</h2>
          <p>There is no online checkout. The number is 077 286 7528.</p>
        </article>
        <article>
          <h2>The crew works on site</h2>
          <p>From No. 214/1A, Mewella Road, Pethiyagoda, Kelaniya.</p>
        </article>
      </div>
    </section>

    <section class="section wrap" id="facts">
      <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> On the record</p>
      <h2>Facts with a <span class="tone">source</span></h2>
      <div class="fact-board" data-stagger>
        <article>
          <p class="fact-figure">2019</p>
          <p>Established in Kelaniya. Excellent Cleaning by Hewas.</p>
        </article>
        <article>
          <p class="fact-figure">3.9</p>
          <p>Google rating from 148 reviews.</p>
        </article>
        <article>
          <p class="fact-figure">37.1K</p>
          <p>Facebook followers, about.</p>
        </article>
        <article>
          <p class="fact-figure">15.3K</p>
          <p>Instagram followers, about.</p>
        </article>
      </div>
    </section>

    <section class="section wrap" id="services">
      <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> Our services</p>
      <h2>What the crew <span class="tone">cleans</span></h2>
      <p class="section-lead">Residential and commercial. Call with the item and size.</p>
      <div class="service-grid" data-stagger>
        <article class="card">
          <img src="assets/clean/sofa-after.jpg" alt="Cleaned beige sectional sofa" width="1028" height="580">
          <span class="card-badge">01</span>
          <h3>Sofa and upholstery</h3>
          <p>Vacuum the fabric. Treat marked cushions and arms. Extract foam and soil.</p>
        </article>
        <article class="card">
          <img src="assets/clean/mattress-after.jpg" alt="White mattress after cleaning" width="764" height="972">
          <span class="card-badge">02</span>
          <h3>Mattress</h3>
          <p>Vacuum the sleeping surface. Treat yellowed patches. Work single through king and cot sizes.</p>
        </article>
        <article class="card">
          <img src="assets/clean/carpet-after.jpg" alt="Shag carpet after cleaning, fibres lifted" width="882" height="482">
          <span class="card-badge">03</span>
          <h3>Carpet and rugs</h3>
          <p>Vacuum the pile. Treat traffic lanes. Lift matted fibre.</p>
        </article>
        <article class="card">
          <img src="assets/clean/loveseat-after.jpg" alt="Loveseat after cleaning, seat pads even" width="882" height="580">
          <span class="card-badge">04</span>
          <h3>Leather</h3>
          <p>Wipe the hide. Treat marked seats. Finish recliner and dining leather.</p>
        </article>
        <article class="card">
          <img src="assets/work/crew-window.jpg" alt="Crew member wiping a wooden window frame" width="1442" height="1186">
          <span class="card-badge">05</span>
          <h3>Curtains</h3>
          <p>Take down or clean in place as agreed on the call. Wash drapes. Rehang when dry.</p>
        </article>
        <article class="card">
          <img src="assets/work/crew-floor.jpg" alt="Crew member polishing a wood floor with a rotary machine" width="1442" height="1186">
          <span class="card-badge">06</span>
          <h3>Domestic</h3>
          <p>Kitchen surfaces. Washrooms. Glass and dust.</p>
        </article>
        <article class="card">
          <img src="assets/clean/tile-after.jpg" alt="Floor tiles after cleaning" width="685" height="931">
          <span class="card-badge">07</span>
          <h3>Floors</h3>
          <p>Tile and grout. Marble, terrazzo, terracotta. Wood where the crew is booked.</p>
        </article>
        <article class="card">
          <img src="assets/clean/chair-after.jpg" alt="Red office chair after cleaning" width="768" height="965">
          <span class="card-badge">08</span>
          <h3>Office</h3>
          <p>Computer chairs. Partitions. Tables.</p>
        </article>
        <article class="card">
          <img src="assets/clean/headlight-after.jpg" alt="Black car headlight after polishing" width="768" height="965">
          <span class="card-badge">09</span>
          <h3>Vehicle detailing</h3>
          <p>Interior seats and trim. Cut and polish. Headlight polishing.</p>
        </article>
        <article class="card">
          <img src="assets/clean/carpet-before.jpg" alt="Carpet pile before cleaning, used here to show stained fibre" width="882" height="482">
          <span class="card-badge">10</span>
          <h3>Pet stain and odour</h3>
          <p>Find the marked patch. Treat the stain. Work the odour in carpet or fabric.</p>
        </article>
      </div>
      <ol class="task-list">
        <li><strong>Sofa and upholstery.</strong> Vacuum the fabric. Treat marked cushions and arms. Extract foam and soil.</li>
        <li><strong>Mattress.</strong> Vacuum the sleeping surface. Treat yellowed patches. Work single through king and cot sizes.</li>
        <li><strong>Carpet and rugs.</strong> Vacuum the pile. Treat traffic lanes. Lift matted fibre.</li>
        <li><strong>Leather.</strong> Wipe the hide. Treat marked seats. Finish recliner and dining leather.</li>
        <li><strong>Curtains.</strong> Take down or clean in place as agreed on the call. Wash drapes. Rehang when dry.</li>
        <li><strong>Domestic.</strong> Kitchen surfaces. Washrooms. Glass and dust.</li>
        <li><strong>Floors.</strong> Tile and grout. Marble, terrazzo, terracotta. Wood where the crew is booked.</li>
        <li><strong>Office.</strong> Computer chairs. Partitions. Tables.</li>
        <li><strong>Vehicle detailing.</strong> Interior seats and trim. Cut and polish. Headlight polishing.</li>
        <li><strong>Pet stain and odour.</strong> Find the marked patch. Treat the stain. Work the odour in carpet or fabric.</li>
      </ol>
    </section>

    <section class="section wrap" id="sheet">
      <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> Job sheet</p>
      <h2>On the sheet for a <span class="tone">visit</span></h2>
      <p class="section-lead">What a visit covers. Extra rooms are agreed on the call.</p>
      <div class="job-sheet">
        <section>
          <h3>Sofa visit</h3>
          <ul>
            <li>Vacuum the fabric</li>
            <li>Treat marked cushions and arms</li>
            <li>Extract foam and soil</li>
            <li>Wipe arms and the front rail</li>
          </ul>
        </section>
        <section>
          <h3>Mattress visit</h3>
          <ul>
            <li>Vacuum the sleeping surface</li>
            <li>Treat yellowed patches</li>
            <li>Work the sides the crew can reach</li>
          </ul>
        </section>
        <section>
          <h3>Carpet visit</h3>
          <ul>
            <li>Vacuum the pile</li>
            <li>Treat traffic lanes and pet marks</li>
            <li>Lift matted fibre</li>
          </ul>
        </section>
        <section>
          <h3>Floor visit</h3>
          <ul>
            <li>Sweep or vacuum first</li>
            <li>Wash tile and grout</li>
            <li>Machine work on wood when booked</li>
          </ul>
        </section>
      </div>
    </section>

    <section class="section wrap" id="work">
      <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> Recent jobs</p>
      <h2>Pull the dirt <span class="tone">off</span></h2>
      <p class="section-lead">Drag the matched pairs. Other jobs are stills, because the camera did not stay locked.</p>

      <div class="job">
        <div>
          <h3>Carpet</h3>
          <p>Matted pile on the left. Lifted fibre on the right.</p>
        </div>
        <div class="compare compare-wide" data-compare data-lenis-prevent style="--wipe: 52%">
          <img class="compare-after" src="assets/clean/carpet-after.jpg" alt="Shag carpet after cleaning, fibres lifted and pale" width="882" height="482">
          <img class="compare-before" src="assets/clean/carpet-before.jpg" alt="Shag carpet before cleaning, fibres grey and matted" width="882" height="482">
          <button class="compare-handle" type="button" role="slider" aria-label="Drag to compare carpet before and after" aria-valuemin="4" aria-valuemax="96" aria-valuenow="52">
            <span class="blade" aria-hidden="true"></span>
            <span class="grip" aria-hidden="true"></span>
          </button>
          <div class="compare-labels" aria-hidden="true"><span>Before</span><span>After</span></div>
        </div>
      </div>

      <div class="job job-flip">
        <div>
          <h3>Loveseat</h3>
          <p>Marked seat pads, then the same pads cleaned.</p>
        </div>
        <div class="compare compare-wide" data-compare data-lenis-prevent style="--wipe: 52%">
          <img class="compare-after" src="assets/clean/loveseat-after.jpg" alt="Loveseat after cleaning, seat pads even and light" width="882" height="580">
          <img class="compare-before" src="assets/clean/loveseat-before.jpg" alt="Loveseat before cleaning, seat pads marked and dull" width="882" height="580">
          <button class="compare-handle" type="button" role="slider" aria-label="Drag to compare loveseat before and after" aria-valuemin="4" aria-valuemax="96" aria-valuenow="52">
            <span class="blade" aria-hidden="true"></span>
            <span class="grip" aria-hidden="true"></span>
          </button>
          <div class="compare-labels" aria-hidden="true"><span>Before</span><span>After</span></div>
        </div>
      </div>

      <div class="job">
        <div>
          <h3>Headlight</h3>
          <p>Clouded lens, then the same lamp polished.</p>
        </div>
        <div class="compare compare-portrait" data-compare data-lenis-prevent style="--wipe: 52%">
          <img class="compare-after" src="assets/clean/headlight-after.jpg" alt="Black car headlight after polishing, lens clear" width="768" height="965">
          <img class="compare-before" src="assets/clean/headlight-before.jpg" alt="Black car headlight before polishing, lens clouded" width="768" height="965">
          <button class="compare-handle" type="button" role="slider" aria-label="Drag to compare headlight before and after" aria-valuemin="4" aria-valuemax="96" aria-valuenow="52">
            <span class="blade" aria-hidden="true"></span>
            <span class="grip" aria-hidden="true"></span>
          </button>
          <div class="compare-labels" aria-hidden="true"><span>Before</span><span>After</span></div>
        </div>
      </div>

      <div class="job job-flip">
        <div>
          <h3>Red car headlight</h3>
          <p>Same lamp, yellowed then polished.</p>
        </div>
        <div class="compare compare-wide" data-compare data-lenis-prevent style="--wipe: 52%">
          <img class="compare-after" src="assets/clean/headlight-red-after.jpg" alt="Red car headlight after polishing, lens clear" width="1400" height="900">
          <img class="compare-before" src="assets/clean/headlight-red-before.jpg" alt="Red car headlight before polishing, lens yellowed" width="1400" height="900">
          <button class="compare-handle" type="button" role="slider" aria-label="Drag to compare red headlight before and after" aria-valuemin="4" aria-valuemax="96" aria-valuenow="52">
            <span class="blade" aria-hidden="true"></span>
            <span class="grip" aria-hidden="true"></span>
          </button>
          <div class="compare-labels" aria-hidden="true"><span>Before</span><span>After</span></div>
        </div>
      </div>

      <div class="stills-block">
        <h3>Computer chair</h3>
        <p>Stills, because the camera did not stay locked.</p>
        <div class="stills">
          <figure>
            <img src="assets/clean/chair-before.jpg" alt="Red office chair before cleaning, fabric faded and marked" width="768" height="965">
            <figcaption>Chair before.</figcaption>
          </figure>
          <figure>
            <img src="assets/clean/chair-after.jpg" alt="Red office chair after cleaning, fabric restored to a bright red" width="768" height="965">
            <figcaption>Chair after.</figcaption>
          </figure>
        </div>
      </div>

      <div class="stills-block">
        <h3>Mattress</h3>
        <p>Stills, because the camera did not stay locked.</p>
        <div class="stills">
          <figure>
            <img src="assets/clean/mattress-before.jpg" alt="White mattress before cleaning, yellowed and stained" width="764" height="972">
            <figcaption>Mattress before.</figcaption>
          </figure>
          <figure>
            <img src="assets/clean/mattress-after.jpg" alt="White mattress after cleaning, surface bright" width="764" height="972">
            <figcaption>Mattress after.</figcaption>
          </figure>
        </div>
      </div>

      <div class="stills">
        <figure>
          <img src="assets/clean/tile-before.jpg" alt="Speckled floor tiles before cleaning, stained and dull" width="684" height="931">
          <figcaption>Tile before.</figcaption>
        </figure>
        <figure>
          <img src="assets/clean/tile-after.jpg" alt="Speckled floor tiles after cleaning, grout and surface restored" width="685" height="931">
          <figcaption>Tile after.</figcaption>
        </figure>
      </div>
      <p class="stills-note">Tile frames, shown side by side. Not a matched wipe.</p>

      <div class="stills-block">
        <h3>Dining chair</h3>
        <p>Stills, because the room and the light changed.</p>
        <div class="stills">
          <figure>
            <img src="assets/clean/dining-before.jpg" alt="Dining chair before cleaning, fabric marked" width="768" height="965">
            <figcaption>Dining chair before.</figcaption>
          </figure>
          <figure>
            <img src="assets/clean/dining-after.jpg" alt="Dining chair after cleaning, fabric even" width="768" height="965">
            <figcaption>Dining chair after.</figcaption>
          </figure>
        </div>
      </div>

      <div class="stills-block">
        <h3>Wood stair</h3>
        <p>Stills, because the before frame carried an inset and the crop moved.</p>
        <div class="stills">
          <figure>
            <img src="assets/clean/stair-before.jpg" alt="Wood stair before cleaning, treads dull" width="768" height="965">
            <figcaption>Stair before.</figcaption>
          </figure>
          <figure>
            <img src="assets/clean/stair-after.jpg" alt="Wood stair after cleaning, treads bright" width="768" height="965">
            <figcaption>Stair after.</figcaption>
          </figure>
        </div>
      </div>

      <div class="stills-block">
        <h3>Car seat</h3>
        <p>Stills, because the camera angle changed.</p>
        <div class="stills">
          <figure>
            <img src="assets/clean/car-before.jpg" alt="Car seat before cleaning, fabric stained" width="768" height="965">
            <figcaption>Seat before.</figcaption>
          </figure>
          <figure>
            <img src="assets/clean/car-after.jpg" alt="Car seat after cleaning, fabric even and dark" width="768" height="965">
            <figcaption>Seat after.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section wrap">
      <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> On the job</p>
      <h2>The crew at <span class="tone">work</span></h2>
      <div class="crew">
        <figure>
          <img src="assets/work/crew-floor.jpg" alt="Crew member polishing a wood floor with a rotary machine" width="1442" height="1186" loading="lazy">
          <figcaption>Floor work on site.</figcaption>
        </figure>
        <figure>
          <img src="assets/work/crew-window.jpg" alt="Crew member wiping a wooden window frame" width="1442" height="1186" loading="lazy">
          <figcaption>Detail work on glass and frames.</figcaption>
        </figure>
        <figure>
          <img src="assets/clean/crew-bed.jpg" alt="Crew member extracting a mattress base with a vacuum" width="1200" height="1200" loading="lazy">
          <figcaption>Mattress base, vacuum on the boards.</figcaption>
        </figure>
      </div>
    </section>

    <section class="steps-band">
      <div class="wrap">
        <p class="eyebrow eyebrow-on-dark"><span class="eyebrow-dot" aria-hidden="true"></span> How a job starts</p>
        <h2>Three steps, then the <span class="tone">finish</span></h2>
        <ol class="ticket" data-stagger>
          <li>
            <h3>Call or WhatsApp</h3>
            <p>Say what needs cleaning and where you are. The number is 077 286 7528.</p>
          </li>
          <li>
            <h3>Agree the visit</h3>
            <p>The crew confirms the work. There is no online checkout on this page.</p>
          </li>
          <li>
            <h3>See the finish</h3>
            <p>The finish is the after photograph: fabric, tile, glass, or paint.</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section wrap" id="price">
      <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> Price</p>
      <h2>Call for a <span class="tone">price</span></h2>
      <p class="section-lead">Call for a price. Say the item, the size, and the town. This page does not list rates.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="tel:+94772867528">Call 077 286 7528</a>
        <a class="btn btn-secondary" href="https://wa.me/94772867528">WhatsApp</a>
      </div>
    </section>

    <section class="section wrap" id="reviews">
      <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> Reviews</p>
      <h2>From the Google <span class="tone">listing</span></h2>
      <p class="section-lead">Google 3.9 from 148 reviews. Excerpts below, unnamed.</p>
      <div class="reviews">
        <blockquote class="review-feature">
          <p>They provided an excellent service at an unbeatable price. I was very satisfied with their service from the moment I booked until the completion of the job.</p>
          <footer>Google review</footer>
        </blockquote>
        <blockquote>
          <p>We got our house cleaned by them after some construction work and they did a wonderful job. The team was punctual and the pricing is also very convinient.</p>
          <footer>Google review</footer>
        </blockquote>
      </div>
    </section>

    <section class="section book" id="book">
      <div class="wrap book-grid">
        <div>
          <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> WhatsApp</p>
          <h2>Send the job on <span class="tone">WhatsApp</span></h2>
          <p class="section-lead">Opens WhatsApp with your note. Nothing is stored here.</p>
          <form id="whatsapp-form">
            <label>Name
              <input name="fullname" type="text" autocomplete="name" required>
            </label>
            <label>Phone
              <input name="phone" type="tel" autocomplete="tel" required>
            </label>
            <label>Service
              <select name="service">
                <option>Sofa cleaning</option>
                <option>Carpet cleaning</option>
                <option>Mattress cleaning</option>
                <option>Leather cleaning</option>
                <option>Curtain cleaning</option>
                <option>Tile or floor cleaning</option>
                <option>Domestic cleaning</option>
                <option>Office cleaning</option>
                <option>Vehicle detailing</option>
                <option>Pet stain and odour</option>
                <option>Something else</option>
              </select>
            </label>
            <label>Suburb
              <input name="place" type="text" autocomplete="address-level2" placeholder="Kelaniya, or your town">
            </label>
            <label>Note
              <textarea name="note" placeholder="What needs cleaning, and roughly how many items"></textarea>
            </label>
            <button class="btn btn-primary" type="submit">Open WhatsApp</button>
            <p id="form-status" class="form-status" hidden>WhatsApp opens with this note. If it does not open, call 077 286 7528.</p>
          </form>
        </div>
        <div>
          <h2>Talk now</h2>
          <p>Phone and WhatsApp: <a href="tel:+94772867528">077 286 7528</a></p>
          <p>Email: <a href="mailto:info@excellentcleaning.lk">info@excellentcleaning.lk</a></p>
          <p>No. 214/1A, Mewella Road, Pethiyagoda, Kelaniya</p>
          <p><a class="btn btn-secondary" href="https://wa.me/94772867528">Message on WhatsApp</a></p>
        </div>
      </div>
    </section>

    <section class="section wrap" id="find">
      <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> Find us</p>
      <h2>Pethiyagoda, <span class="tone">Kelaniya</span></h2>
      <p class="section-lead">No. 214/1A, Mewella Road.</p>
      <iframe class="map-frame" data-lenis-prevent title="Map of Excellent Cleaning at No. 214/1A, Mewella Road, Pethiyagoda, Kelaniya" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=No.%20214/1A%2C%20Mewella%20Road%2C%20Pethiyagoda%2C%20Kelaniya&amp;output=embed"></iframe>
      <p><a href="https://www.google.com/maps/search/?api=1&amp;query=No.+214/1A,+Mewella+Road,+Pethiyagoda,+Kelaniya">Get directions</a></p>
    </section>

    <section class="cta-band" id="cta">
      <div class="wrap cta-row">
        <div>
          <h2>Send the job.</h2>
          <p>Call or WhatsApp 077 286 7528.</p>
        </div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="tel:+94772867528">Call 077 286 7528</a>
          <a class="btn btn-secondary btn-on-dark" href="https://wa.me/94772867528">WhatsApp</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <img src="assets/work/logo-lockup.png" alt="" width="200" height="94">
        <p>Excellent Cleaning by Hewas. Established 2019.</p>
      </div>
      <div>
        <ul>
          <li><a href="tel:+94772867528">077 286 7528</a></li>
          <li><a href="https://wa.me/94772867528">WhatsApp</a></li>
          <li><a href="mailto:info@excellentcleaning.lk">info@excellentcleaning.lk</a></li>
          <li>No. 214/1A, Mewella Road, Pethiyagoda, Kelaniya</li>
          <li><a href="https://web.facebook.com/excellentcleaningbyhewas">Facebook</a></li>
          <li><a href="https://www.instagram.com/excellent_cleaning_by_hewas_/">Instagram</a></li>
          <li><a href="https://www.tiktok.com/@excellent_cleaning_">TikTok</a></li>
        </ul>
      </div>
      <div>
        <button class="btn btn-secondary btn-on-dark" type="button" id="reduce-motion">Reduce motion</button>
      </div>
    </div>
  </footer>

  <div class="sticky-bar">
    <a class="call" href="tel:+94772867528">Call</a>
    <a class="wa" href="https://wa.me/94772867528">WhatsApp</a>
  </div>

  <script src="js/vendor/gsap.min.js"></script>
  <script src="js/vendor/ScrollTrigger.min.js"></script>
  <script src="js/vendor/lenis.min.js"></script>
  <script src="js/main.js?v=15"></script>
</body>
</html>
```

- [ ] **Step 2: Confirm the new ids exist**

```powershell
Select-String -Path index.html -Pattern 'id="(top|promises|facts|services|sheet|work|price|reviews|book|find|cta)"'
```

Expected: one match for each id.

---

### Task 4: Rewrite the stylesheet

**Files:**
- Modify: `c:\xampp\htdocs\excellent-cleaning\css\styles.css`

**Interfaces:**
- Consumes: class names from Task 3
- Produces: 16px type floor, 18px cards, utility bar, hero grid, promise strip, fact board, service cards, job sheet, steps band, CTA band, glass dock, `.motion` hover and stagger

- [ ] **Step 1: Replace `css/styles.css` with the complete stylesheet below**

```css
:root {
  --paper: oklch(0.965 0.008 230);
  --paper-2: oklch(0.935 0.012 228);
  --paper-3: oklch(0.90 0.014 226);
  --ink: oklch(0.20 0.025 250);
  --ink-soft: oklch(0.38 0.02 248);
  --ink-faint: oklch(0.48 0.018 246);
  --charcoal: oklch(0.16 0.018 250);
  --charcoal-2: oklch(0.22 0.02 248);
  --on-dark: oklch(0.96 0.008 230);
  --on-dark-soft: oklch(0.82 0.02 230);
  --cyan: oklch(0.74 0.13 228);
  --cyan-deep: oklch(0.46 0.12 245);
  --cyan-ink: oklch(0.22 0.04 245);
  --rule: oklch(0.20 0.02 250 / 0.14);
  --rule-dark: oklch(0.96 0.008 230 / 0.16);
  --focus: oklch(0.62 0.14 230);
  --shadow: 0 18px 40px oklch(0.16 0.018 250 / 0.16);
  --label-fade: oklch(0.16 0.018 250 / 0.72);
  --label-fade-clear: oklch(0.16 0.018 250 / 0);
  --font-display: "Bricolage Grotesque", "Segoe UI", sans-serif;
  --font-body: "Source Serif 4", "Palatino Linotype", Palatino, serif;
  --text-display: clamp(2.15rem, 5.4vw, 3.6rem);
  --text-h2: clamp(1.7rem, 3.2vw, 2.6rem);
  --text-h3: clamp(1.2rem, 2vw, 1.45rem);
  --text-body: 1.0625rem;
  --text-small: 1rem;
  --space-2xs: 0.25rem;
  --space-xs: 0.5rem;
  --space-sm: 0.75rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2.5rem;
  --space-2xl: 4rem;
  --space-3xl: 6rem;
  --radius: 18px;
  --radius-pill: 999px;
  --container: 72rem;
  --utility-h: 2.75rem;
  --header-h: 5.15rem;
  --sticky-h: 4.25rem;
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-wipe: cubic-bezier(0.7, 0, 0.2, 1);
  --dur-1: 120ms;
  --dur-2: 240ms;
  --dur-3: 480ms;
  --dur-4: 900ms;
  --z-sticky: 200;
  --z-nav: 300;
}

*,
*::before,
*::after { box-sizing: border-box; }

html, body { overflow-x: clip; }
html { scroll-behavior: smooth; }
html.lenis-on { scroll-behavior: auto; }

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: var(--text-body);
  line-height: 1.6;
  font-synthesis: none;
}

img { max-width: 100%; height: auto; display: block; }
a { color: var(--cyan-deep); }
::placeholder { color: var(--ink-soft); opacity: 1; }
a:hover { color: var(--ink); }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }

.skip {
  position: absolute;
  left: var(--space-md);
  top: -4rem;
  z-index: var(--z-nav);
  background: var(--cyan);
  color: var(--cyan-ink);
  padding: var(--space-sm) var(--space-md);
  text-decoration: none;
}
.skip:focus { top: var(--space-md); }

.wrap {
  width: min(100% - 2rem, var(--container));
  margin-inline: auto;
}

.utility-bar {
  background: var(--charcoal-2);
  color: var(--on-dark-soft);
  font-size: 1rem;
}
.utility-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm) var(--space-lg);
  align-items: center;
  min-height: var(--utility-h);
  padding: 0.4rem 0;
}
.utility-bar p { margin: 0; }
.utility-bar a { color: var(--on-dark); text-decoration: none; min-height: 44px; display: inline-flex; align-items: center; }
.utility-social { display: flex; gap: var(--space-md); }

.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-nav);
  background: var(--charcoal);
  color: var(--on-dark);
  min-height: var(--header-h);
  box-shadow: 0 3px 0 var(--cyan);
}
.site-header.is-scrolled {
  box-shadow: 0 3px 0 var(--cyan), 0 10px 24px oklch(0.16 0.018 250 / 0.28);
}
.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  min-height: var(--header-h);
}
.logo {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-height: 44px;
  text-decoration: none;
}
.logo img {
  height: 3.35rem;
  width: auto;
  max-width: 8.4rem;
  object-fit: contain;
  background: var(--charcoal);
}
.logo-name {
  display: block;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1rem;
  line-height: 1.15;
  color: var(--on-dark);
  max-width: 8.5ch;
}
.nav { display: none; gap: var(--space-lg); }
.nav a {
  color: var(--on-dark);
  text-decoration: none;
  font-family: var(--font-display);
  font-size: 1rem;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}
.nav a:hover { color: var(--cyan); }
.header-call {
  display: none;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 1.1rem;
  background: var(--cyan);
  color: var(--cyan-ink);
  text-decoration: none;
  font-family: var(--font-display);
  font-weight: 600;
  border-radius: var(--radius-pill);
}
.menu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  padding: 0 var(--space-sm);
  border: 1px solid var(--rule-dark);
  background: transparent;
  color: var(--on-dark);
  font-family: var(--font-display);
  font-size: 1rem;
  border-radius: var(--radius-pill);
}
.mobile-nav {
  display: grid;
  gap: var(--space-2xs);
  padding: 0 var(--space-md) var(--space-md);
}
.mobile-nav[hidden] { display: none; }
.mobile-nav a, .mobile-nav p {
  min-height: 44px;
  display: flex;
  align-items: center;
  color: var(--on-dark);
  text-decoration: none;
  font-family: var(--font-display);
  margin: 0;
}

#work, #services, #book, #find, #top, #price, #sheet, #reviews, #cta, #facts, #promises {
  scroll-margin-top: calc(var(--header-h) + 0.75rem);
}

.hero { padding: var(--space-lg) 0 var(--space-3xl); background: var(--charcoal); color: var(--on-dark); }
.hero-grid { display: grid; gap: var(--space-lg); }
.eyebrow {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0 0 var(--space-sm);
  font-family: var(--font-display);
  font-size: 1rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cyan-deep);
}
.hero .eyebrow, .eyebrow-on-dark, .steps-band .eyebrow, .cta-band .eyebrow { color: var(--cyan); }
.eyebrow-dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: var(--cyan);
}
.hero h1, .section h2, .steps-band h2, .cta-band h2 {
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: -0.03em;
  text-wrap: balance;
  overflow-wrap: break-word;
  min-width: 0;
}
.hero h1 {
  font-size: var(--text-display);
  line-height: 1.02;
  margin: 0 0 var(--space-sm);
  max-width: 14ch;
}
.tone { color: var(--cyan); }
.hero .tone { color: var(--cyan); }
.hero-lead, .hero-hint { margin: 0; max-width: 36ch; color: var(--on-dark-soft); }
.hero-chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  list-style: none;
  margin: var(--space-md) 0 0;
  padding: 0;
}
.hero-chips li {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 0 0.9rem;
  border: 1px solid var(--rule-dark);
  border-radius: var(--radius-pill);
  font-family: var(--font-display);
  font-size: 1rem;
}
.hero-stage { min-width: 0; }
.hero-hint { margin-top: var(--space-sm); font-size: 1rem; }
.hero-card {
  background: var(--paper);
  color: var(--ink);
  border-radius: var(--radius);
  padding: var(--space-lg);
  display: grid;
  gap: var(--space-sm);
  box-shadow: var(--shadow);
}
.hero-card-kicker, .hero-card p { margin: 0; }
.hero-card-score {
  font-family: var(--font-display);
  font-size: 2.4rem;
  font-weight: 700;
  margin: 0;
}
.hero-card-score span { font-size: 1rem; font-weight: 600; color: var(--ink-soft); }
.hero-actions { display: flex; flex-wrap: wrap; gap: var(--space-sm); }

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 1.2rem;
  border-radius: var(--radius-pill);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  border: 1px solid transparent;
  cursor: pointer;
}
.btn-primary { background: var(--cyan-deep); color: var(--on-dark); }
.btn-secondary { background: transparent; color: var(--ink); border-color: var(--ink); }
.btn-on-dark { color: var(--on-dark); border-color: var(--on-dark); }

.compare {
  position: relative;
  isolation: isolate;
  background: var(--charcoal-2);
  min-height: 16rem;
  overflow: clip;
  touch-action: pan-y;
  user-select: none;
  cursor: ew-resize;
  border-radius: var(--radius);
}
.compare-hero { height: min(44svh, 20.5rem); min-height: 16.5rem; }
.compare-portrait { aspect-ratio: 4 / 5; }
.compare-wide { aspect-ratio: 16 / 10; }
.compare img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
.compare-after { z-index: 1; }
.compare-before { z-index: 2; clip-path: inset(0 calc(100% - var(--wipe, 52%)) 0 0); }
.compare-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--wipe, 52%);
  z-index: 3;
  width: 48px;
  transform: translateX(-50%);
  border: 0;
  padding: 0;
  background: transparent;
  cursor: ew-resize;
  touch-action: none;
}
.compare-handle .blade {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 8px;
  transform: translateX(-50%);
  background: var(--cyan);
}
.compare-handle .grip {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 48px;
  height: 56px;
  transform: translate(-50%, -50%);
  background: var(--charcoal);
  border: 2px solid var(--cyan);
  border-radius: 12px;
}
.compare-handle .grip::after {
  content: "";
  position: absolute;
  left: 8px;
  right: 8px;
  top: 50%;
  height: 8px;
  transform: translateY(-50%);
  background: var(--cyan);
}
.compare-labels {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 4;
  display: flex;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-md);
  pointer-events: none;
  font-family: var(--font-display);
  font-size: 1rem;
  color: var(--on-dark);
  background: linear-gradient(to top, var(--label-fade), var(--label-fade-clear));
}
.compare-labels span {
  padding: 0.2rem 0.55rem;
  background: var(--label-fade);
  border-radius: var(--radius-pill);
}

.promise-strip { margin-top: -2.5rem; position: relative; z-index: 2; }
.promise-grid {
  display: grid;
  gap: var(--space-md);
  background: var(--paper);
  border-radius: var(--radius);
  padding: var(--space-lg);
  box-shadow: var(--shadow);
}
.promise-grid h2 { font-family: var(--font-display); font-size: var(--text-h3); margin: 0 0 var(--space-xs); }
.promise-grid p { margin: 0; color: var(--ink-soft); }

.section { padding: var(--space-2xl) 0; }
.section h2, .steps-band h2, .cta-band h2 {
  font-size: var(--text-h2);
  line-height: 1.1;
  margin: 0 0 var(--space-md);
  max-width: 18ch;
}
.section-lead { margin: 0 0 var(--space-xl); max-width: 42ch; color: var(--ink-soft); }

.fact-board { display: grid; gap: var(--space-md); }
.fact-board article {
  background: var(--paper-2);
  border-radius: var(--radius);
  padding: var(--space-lg);
}
.fact-figure {
  font-family: var(--font-display);
  font-size: 2.4rem;
  font-weight: 700;
  margin: 0 0 var(--space-xs);
  font-variant-numeric: tabular-nums;
}
.fact-board p:last-child { margin: 0; color: var(--ink-soft); }

.service-grid { display: grid; gap: var(--space-lg); }
.card {
  position: relative;
  background: var(--paper);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  overflow: clip;
  padding-bottom: var(--space-md);
}
.card img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
.card-badge {
  position: relative;
  display: inline-grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  margin: -1.35rem 0 0 var(--space-md);
  border-radius: 50%;
  background: var(--cyan);
  color: var(--cyan-ink);
  font-family: var(--font-display);
  font-weight: 700;
}
.card h3, .card p { margin: 0; padding: 0 var(--space-md); }
.card h3 { font-family: var(--font-display); font-size: var(--text-h3); margin-top: var(--space-sm); }
.card p { color: var(--ink-soft); margin-top: var(--space-xs); }

.task-list { margin: var(--space-xl) 0 0; padding: 0; list-style: none; border-top: 3px solid var(--cyan); }
.task-list li { padding: var(--space-md) 0; border-bottom: 1px solid var(--rule); }

.job-sheet { display: grid; gap: var(--space-md); }
.job-sheet section {
  background: var(--paper-2);
  border-radius: var(--radius);
  padding: var(--space-lg);
}
.job-sheet h3 { font-family: var(--font-display); margin: 0 0 var(--space-sm); }
.job-sheet ul { margin: 0; padding-left: 1.2rem; }

.job { display: grid; gap: var(--space-md); margin-bottom: var(--space-2xl); }
.job h3 { font-family: var(--font-display); font-size: var(--text-h3); margin: 0 0 var(--space-xs); }
.job p { margin: 0; color: var(--ink-soft); max-width: 46ch; }

.stills { display: grid; gap: var(--space-md); }
.stills figure, .crew figure { margin: 0; }
.stills img, .crew img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: var(--radius); }
.crew img { aspect-ratio: 5 / 4; }
.stills-block { margin: var(--space-2xl) 0; }
.stills-block h3 { font-family: var(--font-display); font-size: var(--text-h3); margin: 0 0 var(--space-xs); }
.stills-block > p, .stills figcaption, .stills-note, .crew figcaption {
  margin-top: var(--space-xs);
  color: var(--ink-soft);
  font-size: 1rem;
}
.crew { display: grid; gap: var(--space-lg); }

.steps-band {
  background: var(--charcoal) url("../assets/work/crew-floor.jpg") center / cover no-repeat;
  color: var(--on-dark);
  padding: var(--space-3xl) 0;
  position: relative;
}
.steps-band::before {
  content: "";
  position: absolute;
  inset: 0;
  background: oklch(0.16 0.018 250 / 0.78);
}
.steps-band .wrap { position: relative; }
.ticket {
  display: grid;
  gap: var(--space-md);
  margin: var(--space-xl) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.ticket li {
  counter-increment: step;
  background: oklch(0.96 0.008 230 / 0.08);
  border: 1px solid var(--rule-dark);
  border-radius: var(--radius);
  padding: var(--space-lg);
}
.ticket li::before {
  content: counter(step);
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: var(--cyan);
  color: var(--cyan-ink);
  font-family: var(--font-display);
  font-weight: 700;
  margin-bottom: var(--space-sm);
}
.ticket h3 { font-family: var(--font-display); margin: 0 0 var(--space-xs); }
.ticket p { margin: 0; color: var(--on-dark-soft); }

.reviews { display: grid; gap: var(--space-lg); }
.reviews blockquote {
  margin: 0;
  padding: var(--space-lg);
  background: var(--paper-2);
  border-radius: var(--radius);
}
.review-feature { background: var(--charcoal); color: var(--on-dark); }
.review-feature footer { color: var(--on-dark-soft); }
.reviews p { margin: 0 0 var(--space-sm); }
.reviews footer { color: var(--ink-soft); font-size: 1rem; }

.book { background: var(--paper-2); }
.book-grid { display: grid; gap: var(--space-xl); }
form { display: grid; gap: var(--space-md); max-width: 32rem; }
label { display: grid; gap: var(--space-xs); font-family: var(--font-display); font-size: 1rem; }
input, select, textarea {
  font-family: var(--font-body);
  font-size: var(--text-body);
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--ink-faint);
  border-radius: 12px;
  min-height: 48px;
  padding: 0.7rem 0.8rem;
}
textarea { min-height: 7rem; resize: vertical; }
.form-status { margin: 0; color: var(--ink-soft); }
.map-frame { width: 100%; min-height: 18rem; border: 0; background: var(--paper-3); border-radius: var(--radius); }

.cta-band { background: var(--charcoal); color: var(--on-dark); padding: var(--space-2xl) 0; }
.cta-row { display: grid; gap: var(--space-lg); }
.cta-band p { margin: 0; color: var(--on-dark-soft); }

.site-footer {
  background: var(--charcoal-2);
  color: var(--on-dark);
  padding: var(--space-2xl) 0 calc(var(--space-2xl) + var(--sticky-h));
}
.site-footer a { color: var(--on-dark); }
.footer-grid { display: grid; gap: var(--space-xl); }
.footer-grid p, .footer-grid li { color: var(--on-dark-soft); }
.footer-grid img {
  width: min(100%, 14rem);
  height: auto;
  padding: 0.35rem 0.45rem;
  background: var(--paper);
  border-radius: 12px;
}
.footer-grid ul { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--space-2xs); }
.footer-grid a, .book-grid a:not(.btn), #find > p a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}

.sticky-bar {
  position: fixed;
  left: 0.75rem;
  right: 0.75rem;
  bottom: 0.75rem;
  z-index: var(--z-sticky);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 1px;
  background: oklch(0.16 0.018 250 / 0.88);
  backdrop-filter: blur(16px);
  padding: var(--space-xs);
  padding-bottom: max(var(--space-xs), env(safe-area-inset-bottom));
  border-radius: var(--radius-pill);
}
.sticky-bar.is-away { display: none; }
.sticky-bar a {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-family: var(--font-display);
  font-weight: 600;
  border-radius: var(--radius-pill);
}
.sticky-bar .call { background: var(--cyan); color: var(--cyan-ink); }
.sticky-bar .wa { background: transparent; color: var(--on-dark); }

.motion [data-stagger] > * {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.6s var(--ease-out), transform 0.6s var(--ease-out);
  transition-delay: calc(var(--n, 0) * 60ms);
}
.motion [data-stagger].in > * { opacity: 1; transform: none; }
.motion .card {
  transition: transform 400ms var(--ease-out), box-shadow 400ms var(--ease-out);
}
.motion .card:hover { transform: translateY(-8px); box-shadow: var(--shadow); }
.motion .card img { transition: transform 300ms var(--ease-out); }
.motion .card:hover img { transform: scale(1.06); }
.motion .btn, .motion .header-call, .motion .nav a {
  transition: transform var(--dur-1) var(--ease-out), background-color var(--dur-2) var(--ease-out), color var(--dur-2) var(--ease-out);
}

@media (min-width: 720px) {
  .nav { display: flex; }
  .header-call { display: inline-flex; }
  .menu-btn, .mobile-nav, .mobile-nav[hidden] { display: none; }
  .logo img { height: 3.7rem; max-width: 9.2rem; }
  .logo-name { font-size: 1.05rem; max-width: none; white-space: nowrap; }
  .promise-grid, .fact-board, .service-grid, .job-sheet, .ticket, .stills, .crew, .book-grid, .footer-grid, .cta-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .fact-board, .service-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .job { grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); align-items: center; gap: var(--space-xl); }
  .job-flip { grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); }
  .job-flip .compare { order: -1; }
  .site-footer { padding-bottom: var(--space-2xl); }
  .sticky-bar { display: none; }
}

@media (min-width: 960px) {
  .hero-grid {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.2fr) minmax(16rem, 0.8fr);
    align-items: center;
  }
  .compare-hero { height: min(52svh, 26rem); min-height: 18rem; }
  .hero h1 { font-size: clamp(2.2rem, 3.2vw, 3.2rem); }
  .service-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .promise-grid, .ticket { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .fact-board { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .crew { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

.lenis.lenis-smooth iframe.map-frame { pointer-events: auto; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition: none !important; animation: none !important; }
}
```

- [ ] **Step 2: Confirm the 16px floor**

```powershell
Select-String -Path css\styles.css -Pattern '0\.82rem|0\.9375rem'
```

Expected: no matches.

---

### Task 5: Rewrite page JavaScript

**Files:**
- Modify: `c:\xampp\htdocs\excellent-cleaning\js\main.js`

**Interfaces:**
- Consumes: `[data-compare]`, `#whatsapp-form`, `#mobile-nav`, `#reduce-motion`, `.sticky-bar`, `[data-stagger]`, `html.motion`
- Produces: compare drag and keyboard, WhatsApp URL with name and phone, Reduce motion reload, dock hide on footer, stagger `.in`

- [ ] **Step 1: Replace `js/main.js` with the complete script below**

```javascript
(function () {
  const phone = "94772867528";
  const rootEl = document.documentElement;
  const motion = rootEl.classList.contains("motion");
  const reduceMotion = !motion;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const wideScreen = window.matchMedia("(min-width: 960px)").matches;

  rootEl.classList.add("js");

  function wipeOf(root) {
    const handle = root.querySelector(".compare-handle");
    return Number(handle && handle.getAttribute("aria-valuenow")) || 52;
  }

  function setWipe(root, percent) {
    const next = Math.min(96, Math.max(4, percent));
    const handle = root.querySelector(".compare-handle");
    root.style.setProperty("--wipe", next + "%");
    if (handle) handle.setAttribute("aria-valuenow", String(Math.round(next)));
  }

  function bindCompare(root) {
    const handle = root.querySelector(".compare-handle");
    if (!handle) return;

    let wiping = false;
    let axis = null;
    let startX = 0;
    let startY = 0;
    let intro = null;

    root._killIntro = function () {
      if (intro) {
        intro.kill();
        intro = null;
      }
    };

    function point(event) {
      return event.touches ? event.touches[0] : event;
    }

    function fromEvent(event) {
      const rect = root.getBoundingClientRect();
      return ((point(event).clientX - rect.left) / rect.width) * 100;
    }

    function capture(event) {
      if (!root.setPointerCapture || event.pointerId == null) return;
      try {
        root.setPointerCapture(event.pointerId);
      } catch (err) {}
    }

    function start(event) {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      root._killIntro();
      wiping = true;
      axis = event.pointerType === "touch" ? null : "x";
      const p = point(event);
      startX = p.clientX;
      startY = p.clientY;
      if (axis === "x") {
        capture(event);
        setWipe(root, fromEvent(event));
      }
    }

    function move(event) {
      if (!wiping) return;
      const p = point(event);
      if (axis == null) {
        const dx = Math.abs(p.clientX - startX);
        const dy = Math.abs(p.clientY - startY);
        if (dx < 8 && dy < 8) return;
        axis = dx > dy ? "x" : "y";
        if (axis === "y") {
          wiping = false;
          return;
        }
        capture(event);
      }
      if (axis !== "x") return;
      if (event.cancelable) event.preventDefault();
      setWipe(root, fromEvent(event));
    }

    function end() {
      wiping = false;
      axis = null;
    }

    root.addEventListener("pointerdown", start);
    root.addEventListener("pointermove", move, { passive: false });
    root.addEventListener("pointerup", end);
    root.addEventListener("pointercancel", end);

    handle.addEventListener("keydown", function (event) {
      root._killIntro();
      const current = wipeOf(root);
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setWipe(root, current - 4);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setWipe(root, current + 4);
      }
      if (event.key === "Home") {
        event.preventDefault();
        setWipe(root, 4);
      }
      if (event.key === "End") {
        event.preventDefault();
        setWipe(root, 96);
      }
    });

    root._introTo = function (from, to) {
      if (reduceMotion || !window.gsap) {
        setWipe(root, to);
        return;
      }
      const state = { wipe: from };
      setWipe(root, from);
      intro = window.gsap.to(state, {
        wipe: to,
        duration: 1.15,
        delay: 0.18,
        ease: "power3.out",
        onUpdate: function () {
          setWipe(root, state.wipe);
        },
        onComplete: function () {
          intro = null;
        },
      });
    };
  }

  document.querySelectorAll("[data-compare]").forEach(bindCompare);

  const menuBtn = document.querySelector(".menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    function setMenu(open) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      mobileNav.hidden = !open;
      document.body.classList.toggle("menu-open", open);
    }

    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });
  }

  const form = document.querySelector("#whatsapp-form");
  const formStatus = document.querySelector("#form-status");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const fullname = String(data.get("fullname") || "").trim();
      const tel = String(data.get("phone") || "").trim();
      const service = String(data.get("service") || "").trim();
      const place = String(data.get("place") || "").trim();
      const note = String(data.get("note") || "").trim();
      const lines = [
        "Hello Excellent Cleaning, I would like a quote.",
        fullname ? "Name: " + fullname : "",
        tel ? "Phone: " + tel : "",
        service ? "Service: " + service : "",
        place ? "Area: " + place : "",
        note ? "Note: " + note : "",
      ].filter(Boolean);
      const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
      if (formStatus) formStatus.hidden = false;
    });
  }

  const header = document.querySelector(".site-header");
  function syncHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  const reduceBtn = document.getElementById("reduce-motion");
  if (reduceBtn) {
    try {
      if (localStorage.getItem("ec-reduce-motion") === "1") {
        reduceBtn.textContent = "Allow motion";
      }
    } catch (err) {}
    reduceBtn.addEventListener("click", function () {
      let next = "1";
      try {
        next = localStorage.getItem("ec-reduce-motion") === "1" ? "0" : "1";
        localStorage.setItem("ec-reduce-motion", next);
      } catch (err) {}
      window.location.reload();
    });
  }

  const dock = document.querySelector(".sticky-bar");
  const footer = document.querySelector(".site-footer");
  if (dock && footer && "IntersectionObserver" in window) {
    const dockIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        dock.classList.toggle("is-away", entry.isIntersecting);
      });
    }, { threshold: 0.2 });
    dockIo.observe(footer);
  }

  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, index) {
      child.style.setProperty("--n", String(index));
    });
  });

  if (motion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-stagger]").forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll("[data-stagger]").forEach(function (el) {
      el.classList.add("in");
    });
  }

  const hero = document.querySelector(".compare-hero");
  if (hero && hero._introTo) {
    const rest = wipeOf(hero);
    if (!reduceMotion) hero._introTo(90, rest);
  }

  if (reduceMotion || !window.gsap) return;

  const gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  if (window.Lenis && finePointer && wideScreen) {
    const lenis = new window.Lenis({
      autoRaf: false,
      anchors: true,
      autoToggle: true,
      allowNestedScroll: true,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
    });
    rootEl.classList.add("lenis-on");
    lenis.on("scroll", function () {
      syncHeader();
      if (window.ScrollTrigger) window.ScrollTrigger.update();
    });
    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }
})();
```

- [ ] **Step 2: Confirm the motion gate strings**

```powershell
Select-String -Path js\main.js -Pattern 'reduce-motion|html|classList.contains\("motion"\)|ec-reduce-motion'
```

Expected: matches for the Reduce motion button and stored preference.

---

### Task 6: Update project docs

**Files:**
- Modify: `c:\xampp\htdocs\excellent-cleaning\DESIGN.md`
- Modify: `c:\xampp\htdocs\excellent-cleaning\README.md`

**Interfaces:**
- Consumes: locked decisions in this plan
- Produces: DESIGN.md and README.md that match the shipped page

- [ ] **Step 1: Replace `DESIGN.md` with this complete file**

```markdown
# Design

## Theme

The page is a Clenzo-kind cleaning catalog recolored to Excellent Cleaning cyan and charcoal. The first screen still opens on their own sofa, with a cyan blade you drag. Charcoal holds the utility bar and header. Tile-white holds the catalog. Cyan is the wipe, the heading clause, the primary action, and focus.

## Color

- Paper: tile white, tinted toward cyan hue 230
- Ink: charcoal from the wordmark
- Cyan: logo swoosh
- Deep blue: site blue near the current `--cyan-deep`

No Clenzo lime, forest, or cream. No purple-blue gradients.

## Typography

- Display: Bricolage Grotesque
- Body: Source Serif 4
- Body and labels stay at 16px or larger

## Components

- Utility bar plus sticky header
- Sofa squeegee comparison, 48px handle, keyboard arrows
- Overlapping three-promise strip
- Sourced fact board
- Photo service cards with task sentences, plus a numbered task list
- Job sheet of included tasks
- Call for a price band
- WhatsApp form: name, phone, service, suburb, notes
- Mobile Call and WhatsApp dock
- Footer Reduce motion switch

## Layout

Mobile first. One landing page. At 1280 by 800 the wipe, headline, one sentence, and both actions are visible without scrolling. Cards and frames use 18px radius. Buttons are pills.

Unmatched photographs stay as stills.

## Motion

`html.motion` gates stagger, card lift, and the sofa intro wipe. Reduced motion and the footer switch drop those effects. Desktop wheel scroll uses Lenis only when motion is allowed.

## Imagery

Official logo, unaltered. Cleaned job photographs live in `assets/clean/`. Crew photographs stay the real on-site shots. No stock. No Facebook composites.
```

- [ ] **Step 2: Add this paragraph to `README.md` after the contact list**

```markdown
## Photographs on the page

Job photographs used on the landing page are cleaned copies in `assets/clean/`. Originals under `assets/work/` and `assets/ba/` stay on disk and may still carry marketing watermarks. The page should point at `assets/clean/` for sofas, carpets, chairs, mattresses, tiles, headlights, stairs, dining chairs, and car seats.
```

---

### Task 7: Run the checklist and browser verification

**Files:**
- Test: `c:\xampp\htdocs\excellent-cleaning\scripts\check-landing.py`
- Test: `http://localhost/excellent-cleaning/`

**Interfaces:**
- Consumes: Tasks 2–6 outputs
- Produces: `PASS` from the checklist and a verified desktop plus 360px page

- [ ] **Step 1: Run the checklist**

```powershell
python scripts\check-landing.py
```

Expected: `PASS`

- [ ] **Step 2: Open the live page at desktop width**

Open `http://localhost/excellent-cleaning/`. Confirm the utility bar, sticky header, sofa wipe, two-tone headline, chips, Call/WhatsApp card, overlapping promises, fact board, service cards, job sheet, matched wipes, stills, price path, reviews, form, map, final CTA, and footer Reduce motion.

- [ ] **Step 3: Drag every compare and use the keyboard**

On the sofa, carpet, loveseat, black headlight, and red headlight, drag the cyan handle. Focus the handle and press ArrowLeft, ArrowRight, Home, and End. The wipe must move. Confirm cleaned photographs no longer show the logo watermark.

- [ ] **Step 4: Check 360px**

Set the viewport to 360 by 800. Confirm no sideways scroll, the dock shows Call and WhatsApp, the menu opens and closes, and the form fields stay inside the screen.

- [ ] **Step 5: Check reduced motion**

Press Reduce motion in the footer. Confirm the page reloads, the sofa wipe still drags, cards do not lift, and stagger does not hide content. Press Allow motion to restore.

- [ ] **Step 6: Submit the form**

Fill name, phone, service, suburb, and note. Submit. Confirm WhatsApp opens with those lines and the status sentence appears.

- [ ] **Step 7: Confirm isolation**

Confirm `c:\xampp\htdocs\sl-auto-care`, `Brand documents`, `c:\xampp\htdocs\img`, and `_master_req.txt` were not edited.

---

## Self-review notes

- Spec coverage: first screen, page order, proof, services as tasks, matched before/after, job sheet, contact, dock, motion gate, Reduce motion, copy voice, brand tokens, image cleanup, Clenzo recolor, sofa wipe, Call/WhatsApp, no invented prices, single page, 360px, desktop and mobile verification all have tasks.
- No placeholder tokens remain in this plan.
- Names stay consistent: `#reduce-motion`, `ec-reduce-motion`, `html.motion`, `assets/clean/`, form fields `fullname` `phone` `service` `place` `note`.
- Execution follows immediately after this plan is saved. Do not ask the user to choose an execution mode.
