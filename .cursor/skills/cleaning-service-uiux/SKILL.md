---
name: cleaning-service-uiux
description: Designs and reviews cleaning-service websites using Sashwell, CleanMate, and Clenzo patterns, including quote and booking heroes, overlapping about photos, service compare sliders, three-package pricing, four-column footers, a single chat FAB with delayed greeting, checkable proof, and gated motion. Use when designing, building, reviewing, or animating a cleaning, maid, janitorial, carpet, sofa, or home-services UI, landing page, booking flow, chat dock, or when the user mentions Sashwell, CleanMate, Clenzo, motion, smoothness, or cleaning-site UI/UX.
---

# Cleaning-service UI/UX

House skill for cleaning, maid, and home-service sites. Patterns come from three live templates. Brand, photos, and facts come from the project.

## Sources

- Sashwell: https://sashwell.pages.dev/ — quote hero, checkable claims, job sheets, before/after, booking estimate, wipe motion
- CleanMate: https://quanticalabs.com/CleanMate/Template/ — photo hero, cost calculator, service catalog, room checklist, sticky contact
- Clenzo: https://kits.mokotheme.top/clenzo/ — booking-form hero, two-tone headings, photo service cards, three-step process, package pricing, card-lift hover

Read [reference.md](reference.md) for layout, tokens, and page recipes. Read [motion.md](motion.md) for timings, header hide, and the chat dock.

## Before any UI work

1. Read the project's `PRODUCT.md`, `DESIGN.md`, and existing CSS tokens if they exist.
2. Keep the project's logo, colors, type, and real photographs.
3. Use only facts the business can stand behind. If a price, hour, review count, or staff name is missing, omit it.
4. Recolor template patterns to the project palette. Do not paste Sashwell blue, CleanMate green, or Clenzo lime and forest over a different logo.
5. One business per site. Do not mix another company's copy, photos, or contact into this page.

## Core principle

A cleaning site has to prove the work, make the job scannable, and put a price or a phone path in reach. Proof, list, and contact beat slogans. Motion should feel like a wipe, a tick, or a short card lift, not a slideshow.

## House landing (agreed)

When the brief is a **single high-end landing**, use the Clenzo sequence. Sashwell quote-calculator and CleanMate inner pages stay available when the brief needs them.

1. Dark utility bar, then sticky header
2. Photo hero, two-tone headline, trust chips, booking card
3. Promise strip overlapping the hero
4. About the crew — overlapping photos
5. Services — compare sliders on the service photos only
6. Sourced stats
7. Three steps
8. Google reviews carousel
9. Three packages, usual choice in the center
10. Find us
11. Final CTA
12. Four-column footer plus giant full-name wordmark
13. One chat FAB, bottom right

Leads are Call and WhatsApp. Forms are demo unless a backend exists. Say so on the form.

## First screen

Must show:

- Real work or crew photograph
- One specific headline
- One sentence of proof or method
- Primary action: Request a visit, Call, or WhatsApp
- Secondary action: services or the other contact path

Clenzo pattern: dark photo hero, two-tone headline, trust chips, booking card on the right, overlapping promise strip.

Hero chips, only if true: eco-friendly products, insured and vetted crews, satisfaction. A customer-count chip only with a sourced figure.

## Sashwell design craft

Use when the project has no stronger local system, or when the brief is a quote calculator:

- Hero sits in a rounded frame inset from the viewport
- Header is a glass pill: blur, light fill, one filled CTA
- Section heads: numbered eyebrow, large tight heading, second clause in a softer gray
- Alternate white, mist, and one ink band
- Proof is a board of numbers with evidence beside each figure
- Services are editorial rows: number, name, tasks, starting price
- Before/after uses a squeegee handle
- Footer is a dark close: large CTA, phone, then a giant faded wordmark

Type: display grotesque, tight tracking, `text-wrap: balance`. Body 16–17 px. Numbers use tabular figures.

## Clenzo design craft

Default catalog landing:

- Dark utility bar: address and email on the left; doorstep plus socials on the right
- Main bar: logo, nav, phone CTA. Phone screens: hamburger icon (not the word Menu); utility bar shows only doorstep and socials
- Hero headline is heavy grotesque; one clause can take the action color
- Booking card: avatar row + rating only as chrome, then name, phone, service, suburb, one button. Clenzo-tight field gaps. `minmax(0, 1fr)` so inputs cannot overflow
- Promise strip: larger filled icons, small secondary line, extra space
- About: overlapping photos, years badge, two proof tiles, Discover more, avatars + Google rating
- Service cards: photo, name, task sentence. Compare sliders live on those photos
- Dark stats band only with sourced numbers
- How it works: three numbered steps
- Pricing: three packages; **center** card is Popular and featured
- Footer: four columns, no fake Terms/Privacy pages; giant faded **full company name**

## Components

### Header

- Sticky. Hide on scroll down, show on scroll up. With smooth-scroll libraries, accumulate deltas until about 8 px before toggling.
- Desktop: logo, 4–6 links, one filled Call CTA.
- Phone: hamburger. Do not add a floating Call button.
- Outbound links (social, maps, mail, Google) open in a new tab.

### Quote card and forms

- Fields: name, phone, service, suburb. Demo forms declare that nothing is stored.
- If rates exist, show the total before asking for a phone number. If they do not, do not invent a calculator.
- Phone only: Call and WhatsApp at the **bottom of the form**, not as extra FABs.
- Quote modal may open once on deep scroll. Session-store that it was seen. Esc closes; focus returns to the opener.

### About the crew

- Clenzo overlap: main **8 / 7**, inset **4 / 3** at about 53–60% of main width, hanging bottom-right. Years badge hangs top-right of the main frame.
- 8 px white outline on both frames.
- Photos **fill** the boxes. Wrap each `img` in an overflow-hidden frame. The image is `position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover`. Global `img { height: auto }` will letterbox if you put `aspect-ratio` on the image itself.
- Crop white margins out of source files. Do not leave empty space inside the rounded frames.
- Years figure is derived from a real start year, not invented.

### Services and before/after

- Each service: name, 3 tasks, photo.
- Put compare sliders on the **existing service images**. Do not add a second “see the difference” gallery. Other page photos stay still.
- Handle at least 48 px, Before/After labels, keyboard arrows. Same spot, same light, matched pair.

### Photos

- Real job photos only.
- Frames that use a fixed ratio must cover, not contain.
- Prefer wrappers with `overflow: hidden` over `aspect-ratio` on the `img`.

### Proof and reviews

- Numbers need a source: Google rating and count, years, photographed jobs.
- Review cards: Google G, original listing quotes, readable carousel. Do not invent named testimonials.
- Dummy avatars are visual chrome only. They are not fake customers.

### Pricing

- Three packages on the first view. The usual package is the **center** featured card (dark, Popular, slightly lifted).
- List what is included. Note visiting charges or conditions when they apply.
- Do not copy Clenzo’s `$89 / $149 / $229`.

### Contact and chat dock

- **One** FAB, bottom-right, every breakpoint. Custom **stroke of the logo mark** (simple brush/swoosh + sparkles), not a person and not a generic chat bubble. Inverse: charcoal fill, action-color stroke.
- Do not float Call or WhatsApp.
- FAB may enter after ~1.6 s. Greeting waits until the visitor has **stayed 10 s**. Typing pill, then the message for **7 s**, then hide toward the icon. Bubble sits **above** the icon, right-aligned. Skip or cancel if the quote modal is already open.
- Typing is a compact pill with three bouncing dots, no close button. Full message shows the close control.

### Footer

- Four columns: company links, services, contact.
- Giant faded wordmark of the **entire** company name. It may overflow the viewport. Do not clip it to the first word.
- `html` background matches footer charcoal so no paper strip shows past the footer.

## Motion and smoothness

The page must work with motion deleted. Gate behind `html.motion`. Footer Reduce motion switch. Details in [motion.md](motion.md).

- Animate `transform`, `opacity`, `clip-path`, `stroke-dashoffset`
- Clenzo hover: 300 ms color, 400 ms card lift of 6–8 px, photo scale about 1.06
- Hero offer stays visible on first paint
- Chat greeting is the only auto message; it must hide itself

## Visual system

When the project has no tokens yet:

- Paper: cool off-white. Dark bands: navy `#021528`, not `#070e15`. One action color from the logo.
- Display grotesque for headings. Body: a simple sans at 16–17 px, line-height 1.5–1.6.
- Cards 16–28 px radius. Tap targets 44 px.
- Two-tone headings: ink plus one action-color clause.

When the project already has tokens, those win.

## Copy

Write like a crew lead: rooms, tasks, times, suburbs, phone.

- Specific: "Inside oven, fridge, extractor" beats "sparkling clean".
- Checkable: "signed sheet after every visit" beats "trusted professionals".
- Local: suburb and coverage beat "best in the city".
- Never "best in [country]" without a source.

## Accessibility

- WCAG AA contrast, visible focus, 44 px targets, labeled fields, alt text on work photos.
- Compare sliders work with keyboard and thumb.
- No sideways scroll at 360 px. Clip `overflow-x` on `html` if a wordmark overflows.
- Dialogs close with Esc. Focus returns to the opener.
- Body stays at 16 px.

## Do not ship

- Purple gradients, glass blobs, fake “trusted by” logo rows
- Stock smiles as the only proof when real job photos exist
- Invented prices, hours, branches, ratings, or named testimonials
- Empty white inside photo frames
- Floating Call plus WhatsApp plus a chat FAB
- Greeting that fires on first paint
- Footer wordmark that drops half the name
- Paper strip below the footer
- Body text under 16 px
- Demo leftovers from Sashwell, CleanMate, or Clenzo

## Review checklist

- [ ] First screen shows work, offer, and a contact or quote path
- [ ] Services list tasks; compare lives on those photos
- [ ] About frames are filled, outlined, overlapped, with a real years badge
- [ ] Proof is real and sourced (Google rating and count if used)
- [ ] Three packages; usual choice is the center card
- [ ] Call / WhatsApp sit on the form (phone); one logo FAB bottom-right
- [ ] Greeting waits 10 s, shows 7 s, sits above the icon
- [ ] Footer shows the full company name
- [ ] Project brand tokens were used; dark navy is `#021528` unless overridden
- [ ] Motion is gated and gone under reduced motion
- [ ] No demo copy or demo facts from the templates remain
