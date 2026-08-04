# Portfolio — Abu Hurairah

A Vite + React 19 + TypeScript single-page portfolio for Abu Hurairah,
full-stack web & AI developer, ported from the "Davies" HTML template. Home
page, a Projects list, and a Project detail page — all content lives in
editable data files.

> **Licensing:** the visual design, imagery and icon font come from a
> commercial ThemeForest-style template (themesflat / wpriverthemes). Make sure
> you hold a valid licence before deploying this publicly.

---

## Quick start

```bash
npm install
cp .env.example .env      # then fill in VITE_SITE_URL
npm run dev               # http://localhost:5173
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with HMR |
| `npm run build` | Regenerates the sitemap, type-checks, then builds to `dist/` |
| `npm run build:static` | `build` + prerenders every route to static HTML (see [SEO](#seo)) |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | ESLint, including `jsx-a11y` |
| `npm run type-check` | `tsc --noEmit` |
| `npm run format` | Prettier over `src/` |
| `npm run verify <url>` | 37 end-to-end checks against a running server (see below) |
| `npm run audit:css` | Flags class names used in components that no stylesheet defines |

`npm run verify http://localhost:4173` drives a headless browser through the
interaction checklist: accent persistence, mobile menu focus/Escape/scroll-lock,
pricing tabs, FAQ accordion, the three counters, both carousels, contact-form
validation, routing and deep links, reduced motion, and horizontal overflow at
320px. Run it after any significant change.

`npm run audit:css` exists because dropping Bootstrap left utility classes
behind in the markup. Most of its output is false positives (ids, icon names);
scan for anything that looks like a layout or colour utility.

---

## Adding a project

Append one object to `src/data/projects.ts`. Nothing else needs to change — the
list page, search, category counts, tag cloud, pagination, detail page,
prev/next navigation, sitemap and JSON-LD are all derived from that array.

```ts
{
  slug: 'my-project',          // becomes /projects/my-project — must be unique
  title: 'My Project',
  excerpt: 'One line, used on cards and as the meta description.',
  category: 'Web Design',      // categories and their counts are derived
  tags: ['Website Design'],    // as is the tag list
  date: '2025-09-01',          // ISO; drives ordering (newest first)
  client: 'Acme',              // optional
  role: 'Design & Build',      // optional
  year: '2025',
  cover: 'section/work-1.jpg', // path relative to src/assets/images
  gallery: ['section/work-1.jpg', 'blog/blog-2.jpg'],  // optional
  body: ['First paragraph.', 'Second paragraph.'],
  quote: { text: 'Optional pull quote.', author: 'Someone' },
  featured: true,              // promotes it into the home-page ticker
}
```

Drop new images anywhere under `src/assets/images/` and reference them by the
path *below* that folder. TypeScript will flag a missing or misspelled field at
build time.

### Other content

Every other section reads from its own file in `src/data/`:

| File | Drives |
|---|---|
| `site.ts` | Name, email, timezone, socials, hero copy |
| `nav.ts` | Header, mobile menu and footer navigation |
| `services.ts` | The pinned Services section |
| `process.ts` | The three process cards |
| `experience.ts` | About-me intro and the work-history list |
| `techStack.ts` | Tech stack rows |
| `brands.ts` | Partner logo grid — **empty**, section disabled in `Home.tsx` |
| `awards.ts` | Delivery tallies (the headline total is summed, not typed in) |
| `testimonials.ts` | Testimonial carousel (**empty**) and the three stat counters |
| `pricing.ts` | Engagement models — **rates are placeholders** |
| `faq.ts` | FAQ accordion |
| `templates.ts` | "Live products" carousel |
| `theme.ts` | The eight accent colours |

### Before you go public

Three things ship deliberately unfinished rather than fabricated, because a
personal site that invents its own social proof is worse than one that omits
it:

- **`testimonials.ts` is empty.** The carousel and its heading are hidden while
  it is; the stat counters below still render. Add real quotes and the whole
  block returns with no component changes.
- **`brands.ts` is empty** and `<Brands />` is commented out of
  `pages/Home.tsx`. The SVGs in `assets/images/brand/` are the template's
  invented marks — add real client logos before re-enabling.
- **`pricing.ts` carries placeholder rates.** Set your real numbers, or replace
  every `price` value with something like `'On request'`.

Project entries state only what is verifiable (stack, purpose, live URL); the
`date` fields are approximate and drive ordering only, and `cover`/`gallery`
still point at template artwork until real screenshots replace them.

`scripts/verify.mjs` asserts a handful of content values (stat counters, a
category name, a search term, a slug) from constants at the top of the file —
update those alongside the data.

---

## Changing the accent colours

`src/data/theme.ts` holds the eight swatches. Each `id` matches a
`[data-color-primary=...]` block in `src/styles/tokens.css`, which sets
`--primary` and `--primary-rgb`. To change one, edit both the `hex` in
`theme.ts` (used for the swatch button) and the matching token block.

The chosen accent is stored in `localStorage` and applied to `<html>` by an
inline script in `index.html` before first paint, so there is no colour flash
on reload.

---

## The contact form

`ContactForm` POSTs JSON to whatever `VITE_CONTACT_ENDPOINT` points at:

```json
{ "name": "…", "email": "…", "interest": "…", "budget": "…", "message": "…" }
```

Formspree, Resend, a Netlify/Vercel function or your own API all work. With no
endpoint set, the form still validates and gives feedback but tells the visitor
delivery is not configured — it does not report a false success.

Swap the transport in `src/utils/contact.ts`; validation lives there too.

---

## Project structure

```
src/
├── main.tsx  routes.tsx        React Router v7 (createBrowserRouter)
├── layouts/RootLayout.tsx      Chrome, smooth scroll, scroll restoration
├── pages/                      Home · Projects · ProjectDetail · NotFound
├── components/
│   ├── chrome/                 Header, MobileMenu, Footer, ColorSettings,
│   │                           Preloader, GoTop, CursorTrail
│   ├── ui/                     Button, Icon, Media, Carousel, Accordion,
│   │                           Tabs, Select, Counter, Marquee, Grid, Section
│   ├── home/                   One folder per home-page section, CSS included
│   └── projects/               Cards, sidebar, pagination, page title
├── hooks/                      GSAP reveals, Lenis, accent colour, clock,
│                               focus trap, scroll lock, media queries
├── data/                       All editable content (see above)
├── styles/                     Global token/reset/utility layer
├── types/                      Shared content interfaces
└── utils/                      assets, scroll, format, contact
```

Section-specific CSS sits next to its component; only the shared layers are in
`src/styles/`. The template's original class names are preserved throughout,
which is what keeps the visuals identical to the source.

---

## Deploying

The build is a static SPA, so the host needs a rewrite that serves
`index.html` for unmatched paths — otherwise refreshing `/projects/microxpay`
404s. Config for the common hosts is already committed:

- **Vercel** — `vercel.json`
- **Netlify** — `public/_redirects`
- **Apache** — `public/.htaccess`
- **nginx** — add `try_files $uri $uri/ /index.html;`

Set `VITE_SITE_URL` in the host's environment before building; it feeds
canonical URLs, Open Graph tags and the sitemap. Locally it is read from `.env`
(the sitemap script loads that file itself, since it runs before Vite does); a
real environment variable always wins over the file.

### SEO

Meta tags, Open Graph, Twitter cards and JSON-LD are rendered per route using
React 19's native support for hoisting `<title>` / `<meta>` (no `react-helmet`).
`sitemap.xml` and `robots.txt` are regenerated from the project data on every
build.

Crawlers that do not run JavaScript still need real HTML. `npm run build:static`
renders each route in a headless browser and writes it to
`dist/<route>/index.html`; hosts serve those directly and React hydrates over
them. It needs Chrome installed locally — skip it if your host already does
prerendering.

---

## Performance, and the preloader

Lighthouse (mobile, simulated slow 4G + 4× CPU throttling):

| | |
|---|---|
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |
| Performance | **83** |

The performance number is held down by one thing, and it is a deliberate design
choice: the eight-bar intro wipe runs for ~2.7s and covers the viewport, so
Largest Contentful Paint cannot complete until it finishes. Measured on the same
throttled profile:

- with the preloader: FCP 2.6s, **LCP 3.9s**
- with it skipped: FCP 2.2s, **LCP 2.2s**

So it costs roughly 1.7s of LCP, worth about 10 Lighthouse points. On a real
connection it is far less pronounced, and it only runs once per session.

**To drop it**, delete the `#preloader` block (and its `<style>`) from
`index.html` and remove `<Preloader />` from `RootLayout`. Nothing else depends
on it.

Everything else was already tuned: the hero video is re-encoded (27 MB → 1.4 MB)
and deferred until the browser is idle behind a poster frame, images ship as
AVIF/WebP with explicit dimensions, GSAP/Swiper/React are split into separate
cached chunks, and the project routes are lazily loaded. CLS is 0.006.

---

## Notes on the port

The template's jQuery stack was replaced rather than wrapped:

| Original | Replacement |
|---|---|
| Bootstrap CSS + JS (316 KB) | `src/styles/grid-compat.css`, ~230 lines covering the classes actually used |
| jQuery + `main.js` | React components and hooks |
| Slick (`asNavFor` pair) | Two Swipers, the image track driving the title ticker |
| `infinityslide.js` | `Marquee`, a CSS keyframe translation |
| `jquery.nice-select` | `Select`, a real accessible listbox bound to form state |
| `odometer` | `Counter` + IntersectionObserver |
| `ScrollSmooth.js` (14 KB) | Lenis, driven off GSAP's ticker |
| `animate.css` (66 KB) | Deleted — the markup never referenced it |

GSAP animations are scoped with `useGSAP`, so they revert on unmount instead of
leaking ScrollTriggers across routes, and every animation is disabled under
`prefers-reduced-motion`.

`legacy/` holds the repaired copy of the original template as a visual
reference. It is gitignored and can be deleted once you no longer need
side-by-side comparison.
