# Cleaning-service motion and smoothness

Sashwell motion extracted from https://sashwell.pages.dev/ on 31 Dec 2026. Clenzo hover extracted from https://kits.mokotheme.top/clenzo/ the same day. Recolor and retime to the project. Do not copy demo content.

Motion is a separate layer. `motion.js` can be deleted and the page still works. Effects run only when `<html>` has class `motion`.

## Gate

Turn motion on only when both are true:

- `prefers-reduced-motion` is not `reduce`
- The visitor has not pressed Reduce motion in the footer

Sashwell stores that choice and reloads. A tiny head script applies theme and motion before first paint so there is no flash.

When motion is off:

- No heading wipe, stagger, fog, magnetic pull, card lift, photo scale, or view-transition wipe
- Counters show the final number immediately
- Dialogs appear without clip or fade
- Autoplay lists stay still or jump to the end state

Also kill CSS animation under `@media (prefers-reduced-motion: reduce)`.

Clenzo ships Elementor's reduced-motion kill for transitions, but it has no `html.motion` gate, no Reduce motion switch, and no marquee pause. House work still uses the Sashwell gate.

## Timing tokens

| Token | Value | Use |
| --- | --- | --- |
| `--dur-1` | 120 ms | tick fade, tiny state |
| `--dur-2` | 240 ms | hover color, tick fill |
| `--dur-3` | 480 ms | dialogs, magnetic settle, dock |
| `--dur-4` | 900 ms | heading wipe |
| `--ease-out` | `cubic-bezier(.2, .8, .2, 1)` | most UI motion |
| `--ease-wipe` | `cubic-bezier(.7, 0, .2, 1)` | squeegee, off-canvas, page wipe |
| polish | `cubic-bezier(.22, 1, .36, 1)` | dock, cards, underlines, image scale |

Keep hover under 300 ms. Entrance can run 600–900 ms. One hero wipe may run 1.6–1.8 s.

Clenzo observed values, for study: button color 300 ms, card lift 400 ms, image grow 300 ms to `scale(1.1)`, counters 1600 ms, service marquee 28 s linear infinite.

## Smoothness rules

- Animate `transform` / `translate` / `scale` / `opacity` / `clip-path` / `stroke-dashoffset`
- Use `will-change` only on the few elements that actually move
- Scroll and rail meters: passive listener + `requestAnimationFrame`
- IntersectionObserver fires once, threshold about 0.15–0.5, rootMargin `0px 0px -8% 0px`
- Hover intent delay about 60 ms on case and crew rows so the panel does not flicker
- Submenu close delay about 120 ms
- Images: WebP, `srcset`, lazy below the fold, reserved width and height
- `backdrop-filter` on header, trust chips, dock, and before/after sheet. Keep the blur local

## Catalogue

### Hero

- Live kicker dot pulses every 2.4 s
- Lemon squeegee stroke draws across the giant word in 1.8 s after 0.5 s, wipe easing
- Cut-out figure rises 1.5 rem and fades in over 1 s
- Optional fogged-glass canvas: pointer wipes condensation; idle squeegee pass after 9 s. Skip on coarse pointers if it fights scroll

House note: Excellent Cleaning uses a still photo hero (real floor-machine job). Do not add fog, lemon wipe, or a stock cut-out on that first screen. Clenzo's hero is a still photo with a booking card; do not add a second hero animation there either.

### Headings

`.reveal` splits into words. Each word sits in a clip and rises from `translateY(108%)` over 0.9 s, 45 ms apart.

Keep the real heading text in the HTML. Set `aria-label` to the full phrase. If JS fails, the heading stays visible.

### Stagger

`[data-stagger]` children start at `opacity: 0; translateY(16px)` and settle over 0.6 s, 60 ms apart.

Use on fact boards, promise cards, and short lists. Do not stagger the hero CTA.

### Proof board

- Sign-off feed loops over 24 s, linear
- Pause button, pause on hover, pause when off-screen
- Live dot blinks
- Arc, bars, and fill draw in when the board enters view
- Numbers count up over 1.4 s. Final value is already in the HTML

Clenzo counters run 1.6 s from `0` to the target. House work still paints the final figure in the HTML first.

### Promises

- Pointer light follows `--mx` / `--my`
- Product card flips on hover or tap, 0.9 s
- Weekday chip pops in
- Signature path draws over 1.6 s
- Sheet ticks pop in sequence

### Job sheets

Live sheets tick and wipe one line every 90 ms. The wipe is a 1 px rule growing to full width over 560 ms. Optional loop pauses on hover or focus.

### Services

Row title nudges 0.5 rem. Arrow circle fills and rotates -45°. On desktop a photo fades in beside the row, unrotating from -4°.

Clenzo catalog cards: the card lifts 8 px and gains `0 30px 50px -24px` ink shadow. The photo uses Elementor grow, `scale(1.1)` over 300 ms. Read more and its arrow shift to the leaf color. Team and pricing cards lift 6 px over 400 ms. Social icons fill with the accent.

### Cases, tabs, crew, reviews

- Case photo crossfades 0.7 s and scales from 1.05 over 1.4 s
- Selected tab or chip draws a 2 px rule from the left over 0.6–0.7 s
- Tab copy rises in, 50–60 ms apart
- Day timeline highlights one step at a time on a 6 s loop. Stop under reduced motion
- Crew photo crossfades; caption rises 12 px

### Before/after

Native range drives `--pos`. First view hint: start near "before", wipe across in 1.6 s, settle near the middle in 0.7 s. Then the visitor drags. Sheet lines tick as the clean percent crosses each `data-at`.

Grip scales 1.06 on hover. Job switch crossfades photos.

Clenzo uses a Qi / TwentyTwenty horizontal drag with a lime circular handle and Before/After pills. Keep the 48 px handle and keyboard path from the house rules.

### Price

Frequency change tweens the figure over 420 ms. Without motion, swap the number instantly.

Clenzo's featured package already sits 16 px higher than its neighbors. Hover may lift a side card 6–8 px. Do not lift so far that the row jumps.

### Chrome

- Off-canvas panel wipes in with `clip-path` over 480 ms
- Search palette fades, rises, and scales from 0.98
- Dropdown fades and rises 8 px; items cascade 25 ms apart
- CTA arrow nudges 3 px on hover
- Footer links draw a lemon underline
- Social icons lift 3 px
- Theme switch uses a 450 ms view-transition crossfade
- Page change uses a 620 ms clip wipe where View Transitions exist

Clenzo chrome hover: lime button goes to lime-2; outline button fills white; dark button fills moss; header quote pill follows the lime hover; submenu item fills with accent; hamburger hover lightens. Keep the header sticky even though Clenzo's is static.

### Marquee

Clenzo runs a lime service-name ticker at 28 s linear infinite. House rule: pause on hover and focus, stop when off-screen, and freeze under reduced motion. Skip the marquee if those controls are missing.

### Header hide

House header hides on scroll down and shows on scroll up. Smooth-scroll libraries emit tiny deltas — accumulate until about 8 px before toggling `is-hidden`. Show on focus inside the header.

### Dock

House landing uses **one** chat FAB, not a Call / WhatsApp pair.

- FAB may enter after ~1.6 s (`is-in`)
- Greeting waits **10 s** of stay, then typing pill (~1.2 s), then the message for **7 s**, then hide
- Bubble sits **above** the icon. Hidden state: `translateY(10px) scale(0.92)`, origin bottom-right, 400 ms
- Typing dots: 1.15 s ease-in-out, delays 0 / 160 / 320 ms, scale 0.72 ? 1 and rise 5 px
- Cancel the 10 s timer if the quote modal opens
- Do not skip the greeting via sessionStorage
- Hide the dock while the modal or menu is open
- Inverse FAB: charcoal fill, action-color logo stroke

Sashwell's glass Call / WhatsApp dock is for calculator sites only. Clenzo has no dock.

### Magnetic CTA

Fine pointers only. Max 6 px horizontal, 4 px vertical. Transform transition 480 ms ease-out.

## Implementation sketch

```css
:root {
  --dur-1: 120ms;
  --dur-2: 240ms;
  --dur-3: 480ms;
  --ease-out: cubic-bezier(.2, .8, .2, 1);
  --ease-wipe: cubic-bezier(.7, 0, .2, 1);
}
.motion [data-stagger] > * {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity .6s var(--ease-out), transform .6s var(--ease-out);
  transition-delay: calc(var(--n, 0) * 60ms);
}
.motion [data-stagger].in > * { opacity: 1; transform: none; }
.motion .card {
  transition: transform 400ms var(--ease-out), box-shadow 400ms var(--ease-out);
}
.motion .card:hover { transform: translateY(-8px); }
.motion .card img {
  transition: transform 300ms var(--ease-out);
}
.motion .card:hover img { transform: scale(1.06); }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition: none !important;
    animation: none !important;
  }
}
```

```js
const motion = document.documentElement.classList.contains("motion");
if (motion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll("[data-stagger], .reveal").forEach((el) => io.observe(el));
}
```

House photo scale is `1.06`, not Clenzo's `1.1`, so catalog cards stay calm.

## What smoothness is not

- No layout-thrashing scroll animations
- No infinite motion without pause
- No entrance that delays the quote or Call button
- No parallax that breaks the before/after drag
- No Lenis or GSAP requirement. Sashwell is plain JS. Use a library only if the project already has one. If Lenis is present, header-hide must accumulate deltas
- No Clenzo image grow at `1.1` on every photo, and no marquee that cannot be paused
