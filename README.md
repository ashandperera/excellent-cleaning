# Excellent Cleaning by Hewas

Static landing page for Excellent Cleaning by Hewas, Kelaniya.

This folder is a self-contained static site: HTML, CSS, JavaScript, and images. It does not need PHP, MySQL, or a build step.

## Open locally with XAMPP

1. Keep this project at `C:\xampp\htdocs\excellent-cleaning`.
2. Start **Apache** in the XAMPP Control Panel.
3. Open [http://localhost/excellent-cleaning/](http://localhost/excellent-cleaning/) in a browser.

If Apache is already running, the URL above is enough. MySQL is not required.

## Open without XAMPP

From this folder:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/`. Serve from this directory so relative paths to `css/`, `js/`, and `assets/` resolve.

## What this is

A single mobile-first page. Call and WhatsApp are the booking paths. There is no CMS, database, or form backend. Demo forms stay on the page and do not send. A quote modal opens after the first scroll.

Motion libraries are vendored locally: GSAP 3.15.1 with ScrollTrigger in `js/vendor/`, and Lenis 1.3.32 in `js/vendor/` plus `css/vendor/lenis.css`. The page does not need a CDN for those files.

## Contact used on the page

- Phone / WhatsApp: 077 286 7528
- Email: info@excellentcleaning.lk
- Address: No. 214/1A, Mewella Road, Pethiyagoda, Kelaniya

## Deploy on cPanel

Git Version Control on the cPanel account `ceywedsl` copies this repo into `/home/ceywedsl/public_html/excellentcleaning.lk/` via `.cpanel.yml`, same pattern as SNL (`snl.ceyweds.lk`). The checked-out branch must be clean before Deploy.

## Photographs on the page

Job photographs used on the landing page are cleaned copies in `assets/clean/`. Originals under `assets/work/` and `assets/ba/` stay on disk and may still carry marketing watermarks. The page should point at `assets/clean/` for sofas, carpets, chairs, mattresses, tiles, headlights, stairs, dining chairs, and car seats.
