# CLAUDE.md

This file guides AI-assisted work in the **Nildiv Creations** website project.

## Project

Nildiv Creations is a custom art and home-décor business creating personalized mandala paintings for home décor and gifting. The website is a clean, modern, responsive static site hosted on Cloudflare Pages.

**Status:** Planning. No website code should be written until `IMPLEMENTATION_PLAN.md` is approved.

## Business details

- Business name: Nildiv Creations
- Contact: Nilima — 7204766872; Divija — 9740328143
- Contact channels: phone and WhatsApp links; no backend, no email service, no online checkout at launch
- WhatsApp/call links use the assumed Indian country code `+91`
- No studio address, email, prices, delivery times, social links, or founding date have been supplied — do not invent them

## Tech stack

- Plain HTML5, CSS3, and vanilla JavaScript
- No framework and no build step
- Static assets in `assets/`
- Cloudflare Pages: build command none, output directory `/`

## Pages

- `index.html` — Home
- `about.html` — About
- `services.html` — Services
- `gallery.html` — Gallery
- `contact.html` — Contact

Every page must share the same header, navigation, footer, and contact links.

## Visual system

- Mood: gallery-like, warm, handcrafted, editorial; let the artwork supply most of the color
- Background: deep ink/charcoal
- Type: high-contrast cream; subdued gray for secondary copy
- Accents: terracotta, turquoise, marigold, and restrained rose, drawn from the supplied mandalas
- Typography: Fraunces for display headings and Manrope for body/navigation, with system-serif and system-sans fallbacks
- Layout: generous spacing, calm hierarchy, asymmetric hero, restrained transitions, rounded image frames rather than heavy card shadows
- Motion: subtle only; honor `prefers-reduced-motion`

## Content and image rules

- Supplied image `1.webp` is the business owner portrait
- Supplied image `2.webp` is the hero mandala for the front page
- All remaining supplied mandala/home-décor photos belong on the Gallery page
- Keep the supplied wording and brand intent; do not add unverified claims, prices, sizes, turnaround times, or testimonials
- Alt text must describe each artwork accurately
- Service categories must reflect visible work: custom name mandalas, mandala wall art, home décor, and gifting pieces

## Accessibility and performance

- Semantic landmarks, visible focus states, and keyboard-operable navigation
- Gallery lightbox must support Escape, arrow keys, focus trapping, and focus return
- Use responsive images with lazy loading below the fold
- Avoid layout shift by reserving image dimensions
- Check contrast against WCAG AA

## Common commands

Local preview:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Cloudflare Pages deployment settings:

- Framework preset: None
- Build command: none
- Build output directory: `/`
