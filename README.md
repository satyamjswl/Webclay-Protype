# webclay - website (React + Vite + GSAP + Lenis)

## Run
```bash
npm install
npm run dev        # local dev server
npm run build      # production build -> dist/ (deploy to Vercel, Netlify, any static host)
```

## Edit content - `src/data/config.js`
- `SITE.email`, `SITE.bookingUrl`, `SITE.socials` - contact details and links (blank = shown as pending)
- `SITE.form.endpoint` - where the contact form POSTs JSON (e.g. Formspree, Getform, your own API).
  Until it's set, the form validates and shows the enquiry ready to copy instead of claiming it was sent.
- `CLIENTS` - marquee logos (`name`, `logo` image path, `url` opens in a new tab)
- `PROJECTS` - work cards (`image: '/work/x.jpg'` in `/public/work`, or a built-in `art` key)
- `STATS` - set `verified: true` with real numbers; unverified ones show "-" + a placeholder badge
- `TESTIMONIALS` - add genuine feedback only; template cards show while the list is empty
- `SERVICES`, `STEPS`, `FAQS`, `BUDGETS`, `NEEDS`, `TIMES`

## Motion map (inspired by qclay.design, rebuilt for webclay)
| Section | Effect |
|---|---|
| Loader | counter + two-panel curtain |
| Header | sliding dot indicator, hide on scroll down, dark mode over dark sections, circular full-screen menu |
| Hero | masked word reveal, rotating "scroll down" badge with eye that follows the cursor, mouse-parallax spheres |
| Reel | window expands to full-bleed on scroll, layered mockups parallax, "Explore" cursor |
| About | pinned horizontal card track driven by vertical scroll (swipe row on mobile) |
| We Create | tilted rows of giant type stream + rotate flat, collapse into one line with cycling words |
| Works | sticky stacking cards: incoming card tilts up, previous sinks back and dims |
| Capabilities | 3D tilt + glare following the pointer, staggered entrance |
| Process | SVG line draws through five stages as you scroll |
| Stats | counters (verified only) + drifting oversized type |
| Skew list | 3D-perspective type block straightens with a colour sweep and floating particles |
| Showcase | word-by-word fill, three parallax columns, clip-path image reveals |
| Philosophy | pinned statement with drawn loop lines and the webclay mark |
| Contact | pill chips, wavy-letter submit button, full validation |
| Footer | giant wordmark letters rise in |

All scroll animations are disabled under `prefers-reduced-motion`, leaving a static, fully readable layout.

## SEO
- Page title, description, Open Graph and JSON-LD (business + services) live in `index.html`; FAQ schema is generated from `FAQS` in `src/data/config.js`.
- After you pick a domain: add `<link rel="canonical" href="https://your-domain.com/" />` to `index.html`, add an `og:image`, create `sitemap.xml`, and list it in `public/robots.txt`.
