# Nildiv Creations — Website Implementation Plan

**Status:** Ready for approval. No website code will be written until this plan is approved.

## 1. Project goals

- Present Nildiv Creations as a warm, handcrafted, gallery-quality art studio.
- Make the mandala artwork the visual centerpiece.
- Explain the brand and the custom-commission process clearly.
- Give visitors a direct, low-friction way to call or message Nilima or Divija.
- Remain fast, accessible, responsive, and simple to host on Cloudflare Pages.

## 2. Confirmed decisions

| Decision | Choice |
|---|---|
| Tech stack | Static HTML5, CSS3, vanilla JavaScript; no build step |
| Pages | Home, About, Services, Gallery, Contact |
| Visual direction | Dark ink + mandala colors |
| Contact flow | Direct phone and WhatsApp links; no backend |
| Hosting | Cloudflare Pages |

## 3. Site map and navigation

```text
/ (index.html)       Home
/about.html          About
/services.html       Services
/gallery.html        Gallery
/contact.html        Contact
```

**Header:** brand mark + Home, About, Services, Gallery, Contact + “Commission a piece” button on desktop. On mobile, the same links live in an accessible slide-down menu.

**Footer:** short brand line, quick links, both contact numbers with call and WhatsApp actions, and a dynamic copyright year.

### Page details

#### Home

- **Hero:** “Made by hand. Made for you.” with supplied hero mandala (`2.webp`) floating over a dark ink field, concentric ring motif behind it, and two actions: “Explore the art” and “Start a custom piece.”
- **Featured works:** four selected gallery images with short, accurate captions.
- **Custom-work invitation:** three concise steps — share your idea, choose colors and size, receive your hand-painted piece.
- **Founder moment:** owner portrait (`1.webp`) paired with a short brand introduction and link to About.
- **Closing CTA:** direct call/WhatsApp links.

#### About

- Owner portrait with neutral alt text until the portrait subject is confirmed.
- Brand story based on the supplied description: creativity, personalized art, home décor, gifting, and attention to detail.
- Values section: handmade, personal, detailed.
- Studio process section: conversation, design, painting, finishing.
- No invented years of experience, awards, or client numbers.

#### Services

Service cards based on visible supplied work:

1. **Custom name mandalas** — personalized names and monograms.
2. **Mandala wall art** — circular plates, framed/tabletop pieces, and canvas work.
3. **Home décor** — small decorative pieces such as tabletop accessories and tealight holders.
4. **Gifting pieces** — bookmarks, letters, and occasion artwork.

Each card links to Contact or Gallery. Pricing is shown as “Price on request” unless the owner supplies a price list.

#### Gallery

- Dedicated page for all supplied mandala and home-décor photos.
- Responsive masonry-style grid.
- Filter chips: All, Wall art, Name pieces, Home décor, Gifting, Canvas.
- Accessible lightbox with caption, keyboard arrows, Escape, focus return, and focus trap.
- Category labels derive from what is visible in the photos; images that do not fit cleanly remain under All.

#### Contact

- Two contact cards: Nilima at 7204766872 and Divija at 9740328143.
- Buttons for Call and WhatsApp on each card.
- A lightweight “Prepare your message” form that builds a prefilled WhatsApp message (name, piece type, size/colors, occasion). It is optional; the direct links still work without JavaScript.
- Short guidance on what to share for a commission.
- No backend submission or stored personal data.

## 4. File structure

```text
/
├── index.html
├── about.html
├── services.html
├── gallery.html
├── contact.html
├── CLAUDE.md
├── IMPLEMENTATION_PLAN.md
├── robots.txt
├── sitemap.xml
├── _headers
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   ├── main.js
    │   └── gallery.js
    ├── images/
    │   ├── owner.webp
    │   ├── hero-mandala.webp
    │   └── gallery/ (optimized derivatives + descriptive names)
    └── favicon.svg
```

## 5. Typography

| Role | Family | Usage |
|---|---|---|
| Display | Fraunces | H1/H2, hero headline, section titles, pull quotes |
| Body | Manrope | Paragraphs, navigation, buttons, labels, metadata |
| Fallback | Georgia, system sans | If Google Fonts fail to load |

- Load only required weights with `display=swap` and preconnect hints.
- Display type: large, high-contrast, generous line-height reduction; letter-spacing slightly tight.
- Body type: 1rem–1.125rem, line-height 1.65.
- Eyebrows use Manrope uppercase with wide letter-spacing.
- No third type family.

## 6. Color palette

| Token | Hex | Role |
|---|---|---|
| Ink | `#0B1014` | Page background |
| Ink Soft | `#121A20` | Alternate sections |
| Panel | `#182229` | Cards and surfaces |
| Cream | `#F4EDE1` | Primary text |
| Sand | `#B8B3A8` | Secondary text |
| Muted | `#859298` | Metadata |
| Terracotta | `#D18660` | Primary action / accent |
| Turquoise | `#35A9C2` | Secondary accent, hover, links |
| Marigold | `#E8B34A` | Highlights and labels |
| Rose | `#D86783` | Rare accent |
| Line | `rgba(244, 237, 225, 0.16)` | Borders and dividers |

Rules:

- Keep backgrounds primarily ink and ink-soft; use mandala colors as accents rather than large filled panels.
- Use no more than two accent colors in one section.
- Maintain WCAG AA text contrast; button labels use ink on terracotta/turquoise or cream on dark backgrounds only where contrast passes.

## 7. Layout and component plan

- 12-column desktop grid, single column mobile.
- Max content width around 1200px; generous vertical rhythm.
- Shared components:
  - Sticky translucent header with backdrop blur
  - Mobile menu toggle
  - Buttons: primary (terracotta), secondary/ghost (outlined cream), text link with arrow
  - Artwork cards with rounded image frame, caption, optional tag
  - Numbered process steps
  - Contact cards
  - Footer
- Decorative mandala-dot ring SVG used sparingly behind hero and CTA only.
- Images use `object-fit: cover` with consistent aspect ratios in grid cells; lightbox displays uncropped images.
- On mobile, keep type readable, full-width buttons, and images comfortable to tap.

## 8. Content and asset preparation

1. Create semantic asset names and convert/copy the 20 supplied images into `assets/images/`.
2. Preserve the original 19 artwork photos; avoid cropping out the piece itself.
3. Generate responsive WebP derivatives (e.g. 480w, 800w, 1200w, 1600w) for performance.
4. Write descriptive alt text for every image based on visible colors, shapes, and object type.
5. Use the supplied business description as the source of truth. Expand into clear page copy without adding unverified claims.
6. Update contact labels and WhatsApp links using `+91` country code.

## 9. JavaScript behavior

- **Mobile navigation:** toggles aria-expanded, locks scroll, closes on Escape/link click.
- **Gallery:** filtering with buttons, accessible lightbox, keyboard navigation, focus management, and image captions.
- **Contact composer:** builds a WhatsApp URL from the visitor’s inputs; validates required fields; does not store data.
- **Dynamic footer year:** updates automatically.
- **Progressive enhancement:** all key pages and contact links remain usable without JavaScript.
- No external tracking scripts or third-party frameworks.

## 10. Accessibility and performance

- Semantic landmarks: header, nav, main, section, footer.
- Visible focus rings on all interactive elements.
- Descriptive alt text and explicit image dimensions.
- Lightbox is keyboard operable and returns focus to the triggering item.
- Reduced-motion mode disables decorative animation.
- Lazy-load gallery images below the fold.
- Aim for Lighthouse performance ≥ 90 on desktop and accessibility ≥ 95.
- Test at 320px, 768px, 1024px, and 1440px widths.
- Verify telephone and WhatsApp links on mobile.

## 11. Cloudflare Pages deployment

- Framework preset: None
- Build command: none
- Build output directory: `/`
- No environment variables or server functions required
- Add `_headers` for cache and security headers
- Include `robots.txt` and `sitemap.xml`
- Verify the deployed site at the default `*.pages.dev` URL before connecting a custom domain

## 12. Implementation order

1. Curate and rename image assets.
2. Create global CSS design tokens, typography, header, footer, buttons, and page layout.
3. Build Home.
4. Build About and Services.
5. Build Gallery and lightbox.
6. Build Contact and WhatsApp composer.
7. Add responsive behavior, accessibility polish, SEO metadata, sitemap, and headers.
8. Test locally in browser at desktop and mobile widths.
9. Deploy to Cloudflare Pages and run final checks.

## 13. Open assumptions

- Phone numbers use India’s `+91` country code for web links.
- The supplied owner portrait is referred to neutrally until the owner confirms how it should be captioned.
- No pricing, address, email, social media, or delivery claims will be added until supplied.
- The launch site will be a static showcase and inquiry site, not an e-commerce store.
