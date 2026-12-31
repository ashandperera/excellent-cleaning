# Cleaning-service UI/UX reference

Observed from the live previews on 31 Dec 2026. Use as a pattern inventory. Do not copy demo copy, demo stats, or demo contact details into a client site.

## Source sites

| Template | Live preview | Role in this skill |
| --- | --- | --- |
| Sashwell | https://sashwell.pages.dev/ | Modern conversion craft: quote hero, checkable claims, job sheets, before/after, booking estimate |
| CleanMate | https://quanticalabs.com/CleanMate/Template/ | Classic cleaning IA: photo hero, calculator, service catalog, room checklist, sticky contact |
| Clenzo | https://kits.mokotheme.top/clenzo/ | Catalog conversion: booking-form hero, two-tone headings, photo service cards, 3-step process, package pricing, card-lift hover |

ThemeForest wrappers:

- Sashwell: https://preview.themeforest.net/item/sashwell-cleaning-services-html-template/full_screen_preview/66016609
- CleanMate: https://preview.themeforest.net/item/cleanmate-cleaning-company-maid-gardening-template/full_screen_preview/20493947
- Clenzo: https://preview.themeforest.net/item/clenzo-cleaning-services-elementor-template-kit/full_screen_preview/65791957

Clenzo inner pages live under `/template-kit/` (`services`, `pricing`, `about`, `contact`, `faq`, `projects`, `team`, `testimonials`).

## What to take from each

### Sashwell — take

- First viewport answers: what you get, why it is checkable, how to get a price
- Quote card in the hero: service chips, place, size, date, one button
- Trust as chips with a number and a source (`4.9`, `312 Google reviews`)
- Numbered eyebrows (`01 — ON THE RECORD`)
- Stats that cite a source and date range
- Promises shown as artifacts: rota, product label, signed sheet
- Services as a numbered list with tasks and a starting price
- Before/after with job meta: place, service, hours, crew
- Visit types as tabs: first visit, regular, office
- Pricing packages plus a line-by-line inclusion table
- Booking as four steps with a sticky live estimate
- Named crew, coverage suburbs, hours, open-now line
- Call / WhatsApp dock on small screens
- Light default, optional dark theme, 44 px targets, reduced-motion switch
- Glass header, framed hero, numbered eyebrows, editorial service rows
- Wipe motion, live job-sheet ticks, squeegee before/after hint, glass Call / WhatsApp dock

### Sashwell — leave behind

- Demo company facts, Manchester postcodes, invented reviews
- Stock cut-out hero people when real crew or work photos exist
- Search, blog, careers, and dark mode unless the brief needs them
- Copying Bricolage + blue + lemon over a different logo
- Motion that hides the first-screen offer or runs without a reduced-motion path

### CleanMate — take

- Full-bleed photographic hero with one calculator CTA
- Sticky header, logo centered, short primary nav
- Calculator in the main nav, not buried
- Why-choose-us: four reasons around one photo
- Service catalog as photo tiles with a short line of copy
- Cost calculator: home facts, extras, frequency, live total, contact capture
- Dedicated cleaning-checklist page grouped by room
- Satisfaction / come-back promise
- Project gallery
- Contact strip: phone, city, address, hours
- Green accent as a clean/fresh signal

### CleanMate — leave behind

- 14 px body text
- Revolution-style slider as the only hero
- Generic stock kitchens and smiling crews when real work exists
- Duplicate carousel items
- Vague slogans (`User-Friendly. Simple. Awesome.`)
- Animated counters with no source
- Theme purchase overlays and demo chrome
- Body copy that repeats the same satisfaction paragraph

### Clenzo — take

- Dark utility bar plus main nav with phone and a pill quote CTA
- Photo hero with a booking card: rating row, name, phone, service, email
- Trust chips under the headline
- Overlapping three-promise strip under the hero
- Two-tone section headings: ink plus one action-color clause
- Dot + uppercase eyebrow (`OUR SERVICES`)
- About split: stacked photos, years badge, two proof tiles, avatar rating
- Optional service-name marquee, only with pause and reduced-motion stop
- Photo service cards: rounded image, overlapping icon badge, name, one sentence, Read more
- Dark stats band with icon, figure, label — only if sourced
- Why-choose split: photo with a floating proof pill, checklist, four reason cards
- How it works: three numbered glass steps on a dark photo band
- Before/after with copy on the left and a drag stage on the right
- Project cards with category and date
- Team cards with role and social icons
- Dark CTA band with email and phone
- Testimonials: one featured dark quote plus stacked light cards, Google score if real
- Three pricing packages; middle card featured, dark, slightly lifted
- Inner-page photo banner with breadcrumb pill
- Card hover: lift 6–8 px, soft ink shadow, photo scale, Read more color shift
- Pill buttons with a trailing arrow, 999 px radius

### Clenzo — leave behind

- Demo facts: 30,000+ customers, 2,000+ reviews, 12 years, 1,200 projects, 98%, 80 cleaners, 500+ clients
- Invented package prices (`$89` / `$149` / `$229`) unless the client supplies rates
- Lime `#86F23E` and forest `#062A1E` over a different logo
- Stock smiling crews as the only imagery
- Static header with no sticky behavior
- Hero form that asks for name, phone, and email before any estimate
- Counters that paint `0` until they animate
- Service marquee with no pause control
- 13 px uppercase labels and 15 px phone body
- Lorem ipsum on Services, Pricing, About, Contact, FAQ, and project details
- Duplicate pricing rows and duplicate team/testimonial cards
- FAQ numbering that skips (`01`, `02`, `03`, `05`)
- Contact leftovers: `domain@example.com`, `Dhaka, bangladesh`, `www.domain.com`
- Newsletter block unless the business actually mails
- Blog unless the brief needs it
- No mobile Call / WhatsApp dock

## House page recipes

### Home (agreed Clenzo landing)

1. Dark utility bar: address + email left; doorstep + socials right. Phone: doorstep + socials only
2. Sticky header: logo, Services / Prices / Reviews / Find us, Call. Phone: hamburger icon
3. Photo hero, two-tone headline, sourced trust chip, three checkable chips, booking card
4. Promise strip overlapping the hero — large filled icons, small secondary line
5. About the crew — overlapping photos, years badge, two proof tiles, Discover more, Google rating
6. Services — six cards; compare sliders on the photos that already exist
7. Sourced stats
8. Three steps
9. Google reviews carousel with a G on each card
10. Three packages; usual/popular package is the **center** featured card
11. Find us — address, map, hours only if sourced
12. Final CTA
13. Footer: four columns + giant full-name wordmark
14. One chat FAB, bottom-right. No floating Call

### Home (Sashwell quote calculator)

Use only when the brief is a live estimate, not a single Clenzo landing.

### Services

- Intro with starting prices only if real
- One block per service: who it is for, on-the-sheet tasks, time, crew, notice
- Photo catalog is allowed on this page
- Comparison table if there are packages
- FAQ that answers first-visit, products, access, missed spots

### Pricing

- Three packages maximum on the first view
- The usual package is the **center** card: Popular pill, dark fill, slightly lifted
- Frequency switch if regular visits change the rate
- Inclusions and exclusions. Visiting charges or conditions in a note when they apply
- Add-on list with prices only if real
- One worked example only if the numbers are real
- Do not paste Clenzo `$89 / $149 / $229`

### Calculator / booking

CleanMate field set:

- Area
- Bathrooms, bedrooms, living rooms
- Kitchen size
- Pets
- Supplies / eco option
- Frequency
- Extra rooms
- Fridge / oven extras
- Contact details after the estimate

Sashwell field set:

- Service type
- Place / postcode
- Bedrooms
- Date and arrival window
- Access notes
- Add-ons
- Name and mobile
- Live estimate: service, hours, add-ons, discount, total

Clenzo field set:

- Full name
- Phone
- Service
- Email
- One book button

House rule: show the total before asking for a phone number when rates exist. If rates do not exist, skip the fake total. Clenzo contact-first is allowed on a landing when Call / WhatsApp remain on the form (phone) and the form is labeled demo.

Form layout: 12 px gaps, `minmax(0, 1fr)`, `width: 100%; min-width: 0` on inputs so native min-width cannot overflow a 28-rem card. Phone-only Call + WhatsApp row under the submit button.

### Checklist

Rooms CleanMate uses: Bathroom, Kitchen, Bedroom, Living room, Laundry, Outdoors.
Sashwell upgrade: turn the list into a job sheet with done, time, skipped, signed.
Clenzo copy mentions a 40-point checklist and a team-lead walk-through. Show the tasks, not only the claim.

### Projects

- Filter by job type
- Each card: photo or before/after, place, service, time, price if real
- Clenzo cards add a category chip and a month
- One featured pair with a written sequence of the day

### Contact

- Phone as a tap-to-call link
- WhatsApp
- Address and hours
- Short form: name, phone, service, suburb, notes
- Open-now only if hours are real

### How it works

Use Clenzo's three steps only with real process:

1. Book or call
2. Crew arrives and does the listed work
3. Walk-through, with a come-back rule if the business offers one

## Observed visual tokens

These are source values for study. Recolor to the client logo before use.

### Sashwell

- Ink `#0e2a47`, action `#1f6feb`, paper `#f4f6f8`, surface `#ffffff`, stone `#56606b`, line `#d9dee3`, lemon `#e3f05a`, mist `#eef3f7`, water `#e6f0fe`
- Head: Bricolage Grotesque 600/700, tracking about `-0.03em` to `-0.04em`, line-height about 1.03
- Body: Figtree, 17 px, line-height 1.6. Soft heading clause in gray `#7b8896`
- Hero frame inset 16 px desktop / 10 px phone, panel radius 28 px, content box about 1320 px
- Home header: glass pill, `rgb(255 255 255 / .84)`, blur 18 px, radius 16 px, height 72 px
- Section rhythm `--sec: clamp(3.5rem, 2rem + 4vw, 6rem)`
- Radius: 6 px base, 16–28 px cards/frames, 999 px pills
- Target 44 px. Focus 3 px action outline
- Dark theme is cool charcoal, never pure black
- Two-column splits: 7/5 section heads, 6/6 about and visits, 4/8 reviews
- Motion tokens and catalogue: [motion.md](motion.md)

### CleanMate

- Text `#303030`, white `#ffffff`, mist `#f6f6f6`, green `#56b665`
- Head: Lato. Body: Raleway, 14 px in the demo — raise to 16 px minimum in house work
- Pill CTA, centered section title, short green underline
- Photo tiles with uppercase service names

### Clenzo

- Primary `#062A1E`, secondary `#0D2A20`, deep `#041A13`, green `#0B3A2A`, moss `#1C5A3F`
- Accent lime `#86F23E`, lime hover `#A2F86A`, leaf `#5DC81A`
- Cream `#F5F3E9`, grey `#F3F4F6`, line `#DFE3DF`, mint `#EEFBE3`, on-dark `#C9DDD3`
- Text `#4A5D55`, white `#FFFFFF`, star `#FFC41F`
- Head: Bricolage Grotesque. H1 78/800, tracking `-0.035em`, line-height 1. H2 50/700, tracking `-0.02em`
- Body: Instrument Sans, 16 px, line-height 1.65. Lead 18 px. Small 14 px in the demo — raise labels and keep body at 16 px
- Content box 1240 px. Hero min-height about 820 px
- Buttons: pill, padding about 19 px 28 px, 300 ms color transition. Lime fill with forest text; dark fill with white text
- Cards: about 18–30 px radius. Featured price card radius 30 px, rest lift `-16 px`
- Stats figures: Bricolage 54/800, lime on the dark band
- Phone H1 drops to 42 px. Keep body at 16 px even though the demo uses 15 px

## Sashwell layout craft

- Home 1 is a framed marketing page. Home 2 is office-first with a live night sheet and desk calculator. Home 3 is a one-page booker with slots, then the form at the end
- Eyebrow: `01` in action color, 2.5 rem rule, uppercase label with `.14em` tracking
- Proof board: one ink tile with a live sign-off feed, one lemon tile with a ring chart, mist tiles for years and response time
- Promise cards: dotted stage, artifact, title, two lines, proof line at the bottom
- Service rows: top ink rule, hairline between rows, lemon "Most booked" tag, circular arrow
- Before/after stage is 16:9, radius 28 px, squeegee blade in white and lemon, glass job sheet in the corner
- Pricing cards lift slightly on hover; photos scale slowly
- Area list is suburb pills; optional van path animation on a simple map
- Footer: ink gradient, lemon CTA, open-now dot, giant faded wordmark

## Clenzo layout craft

- Top bar ~46 px, dark. House work: sticky main header under it, hide on scroll down
- Hero photo is darkened; copy left, white booking card right with large radius
- Promise strip is a white rounded bar pulled up over the hero
- About photos: see cluster recipe below
- Service grid is 3 columns desktop; house landing puts compare sliders on those photos
- Stats band is full-bleed dark, sourced figures only
- How-it-works steps are three numbered cards
- Featured price card is dark with action-color price and a Popular pill, **center** of three
- Skip newsletter unless the business mails
- Footer is dark, four columns, then a giant faded full-name wordmark (nowrap, overflow visible)

## About photo cluster

Clenzo live metrics to match:

- Main frame ~636×560 ? ratio **8 / 7**
- Inset ~382×280 ? ratio **4 / 3**, about 60% of main width
- Inset hangs ~80 px off the bottom-right of the main
- Years badge hangs off the top-right of the main
- **8 px solid white** border on both frames (not box-shadow — shadows clip under `overflow-x: clip`)
- Cluster padding `0 12% 14% 0` so the hang has room
- About is one column until **960 px**, then two columns

Fill, do not letterbox:

```css
.about-photo-main,
.about-photo-inset {
  position: relative;
  overflow: hidden;
}
.about-photo-main img,
.about-photo-inset img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
}
```

Crop white bars out of the JPEG if they are in the file. `object-fit: cover` cannot hide padding that is baked into the image.

## Chat dock

- Dock is `3.5rem` square, `position: fixed`, bottom-right, safe-area aware
- One FAB. Logo mark as a **simple stroke** in the sprite (`fill: none; stroke: currentColor`). Charcoal `#021528` fill, action-color stroke
- Greeting bubble: `position: absolute; right: 0; bottom: calc(3.5rem + 0.55rem)`; width `min(16.25rem, calc(100vw - 2.6rem))`; radius `18px 18px 6px 18px`
- Typing pill is `width: auto` with three dots; no close control
- Hide animation: `translateY(10px) scale(0.92)`, origin `100% 100%`, ~400 ms
- Do not persist “greeting already shown” in sessionStorage. Do persist that the quote modal was seen

## Photo frames

Global `img { max-width: 100%; height: auto }` fights `aspect-ratio` + `object-fit` on the image itself. Always put the ratio on a wrapper.

## Interaction notes

- Before/after: clip or wipe, 48 px handle, labels, keyboard arrows, `touch-action` that still allows page scroll
- Quote chips: selected state uses the action color, not a second accent
- Calculator sliders: show the numeric value beside the track
- Sticky estimate: stays in view on desktop; stacks under the form on phone
- Mobile nav: full-height panel, contact details inside the menu, Esc closes dialogs
- FAQ: accordion buttons with `aria-expanded`
- Clenzo submenu hover fills the item with the accent color
- Clenzo service cards lift on hover; Read more shifts to the leaf color
- Motion details: [motion.md](motion.md)

## Copy patterns that worked

Sashwell:

- "A clean you can check, room by room."
- "If it isn't on the list, it isn't done."
- "Clear prices. No call-out fee."
- "Drag the line. That's the job."

CleanMate:

- "Estimate total costs of house cleaning"
- "Simple plans. Simple pricing"
- Room-by-room checklist language

Clenzo:

- "Fixed price within one working hour."
- "Missed a spot? We come back for free."
- "The same floor, two hours apart."
- Task sentences on service cards: rooms, surfaces, outcome

House rewrite rule: keep the specificity, swap in the client's real place, services, and proof.

## Project override

If the workspace is Excellent Cleaning by Hewas:

- Isolate this site. Do not mix sl-auto-care or any other business
- Tokens: charcoal `#021528`, cyan from the logo, paper off-white, Bricolage Grotesque + Source Sans 3
- Facts only: Google **3.9 / 148**, worked from Pethiyagoda since **2019**, Kelaniya address, **7+** years (2019?current year), phone **077 286 7528**. Google listing opens 7:30 AM
- Packages from the flyers: 1–2 bed **Rs. 8,000 / day**, Domestic **Rs. 20,000** (center, Popular), 3-bed **Rs. 10,000 / day**. Visiting charges / conditions apply
- Hero is the real floor-machine job photo, not a sofa wipe and not stock
- Chat FAB uses a stroke of the cyan C-swoosh + sparkles, not a person
- Greeting: 10 s stay, typing pill, message 7 s, bubble above the FAB
- About photos: `crew-window.jpg` main, `crew-bed.jpg` inset; fill the frames
- Conversion is Call / WhatsApp. Forms stay demo
- Do not invent hours tables, branches, staff counts, named testimonials, or “best in Sri Lanka”
- Do not paste Clenzo lime, forest, cream chrome, `$89` packages, or 12+ years
