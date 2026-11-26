# Lezood Website

Marketing website for **Lezood** (AI and custom software studio), rebuilt in Next.js with the
theme, 3D scenes and animations from `Lezood-Website-Redesign.html`. Same routes as lezood.com.

## Status

| Step | What                                                                             | State   |
| ---- | -------------------------------------------------------------------------------- | ------- |
| 1    | Project setup, folder structure, config, one-time scripts                        | Done    |
| 2    | Design system: CSS split into modules, fonts through `next/font`                 | Done    |
| 3    | Shared layout: Nav, Footer, background, smooth scroll, progress bar, 404         | Done    |
| 4    | UI components (Button, Reveal, SpotlightCard, SectionHead, Accordion, icons)     | Done    |
| 5    | Home page, section by section (Hero 3D stack, Services, Work, Process, Why, FAQ) | Planned |
| 6    | Services and Portfolio pages (filter animation)                                  | Planned |
| 7    | About, Contact, Partners (apply + login), legal pages, per-page SEO, sitemap     | Planned |

## Tech stack

| Purpose          | Technology                                                  |
| ---------------- | ----------------------------------------------------------- |
| Framework        | Next.js 16 (App Router), React 19, JavaScript               |
| Animation        | GSAP + ScrollTrigger + `@gsap/react` (`useGSAP`)            |
| Smooth scrolling | Lenis (driven by the GSAP ticker)                           |
| 3D               | three.js **0.158.0** (pinned), loaded with a dynamic import |
| Styling          | Plain CSS with design tokens (no Tailwind)                  |
| Fonts            | Self-hosted through `next/font/local`                       |
| Code quality     | ESLint 9 (`eslint-config-next`) + Prettier                  |
| Hosting          | Vercel                                                      |

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
copy .env.example .env.local      # macOS/Linux: cp .env.example .env.local
npm run dev                       # http://localhost:3000
```

If you cloned the repo, that is all: the generated files (CSS modules, fonts, screenshots) are
already committed.

### One-time setup (only when starting from the original design file)

Put `Lezood-Website-Redesign.html` in the project root, then run these once, in this order:

```bash
npm run extract -- Lezood-Website-Redesign.html   # CSS, fonts, screenshots -> real files
npm run scaffold                                  # folder skeleton + placeholder pages
npm run split-css                                 # splits the CSS into modules
# delete src/styles/_original.css, then:
npm run format
```

Do not run `extract` again later: it would overwrite files you have edited.

## Scripts

| Command             | What it does                                                            |
| ------------------- | ----------------------------------------------------------------------- |
| `npm run dev`       | Development server                                                      |
| `npm run build`     | Production build                                                       |
| `npm run start`     | Serve the production build                                              |
| `npm run lint`      | ESLint                                                                  |
| `npm run format`    | Prettier (write)                                                        |
| `npm run extract`   | One-time: pull CSS, fonts and screenshots out of the original design    |
| `npm run scaffold`  | One-time: create folders and placeholder pages (never overwrites edits) |
| `npm run split-css` | One-time: split the extracted CSS into modules                          |

## Routes

Same URLs as lezood.com, plus the legal pages (the old site linked them to `#`).

| URL                               | Page                  | State       |
| --------------------------------- | --------------------- | ----------- |
| `/`                               | Home                  | placeholder |
| `/services`                       | Services              | placeholder |
| `/portfolio`                      | Portfolio             | placeholder |
| `/about`                          | About                 | placeholder |
| `/contact`                        | Contact               | placeholder |
| `/partners/apply`                 | Partner application   | placeholder |
| `/partner/login`                  | Partner login         | placeholder |
| `/privacy`, `/terms`, `/security` | Legal                 | placeholder |
| anything else                     | 404 (`not-found.jsx`) | done        |

## Project structure

```
├── public/images/             static files served as-is
├── scripts/                   extract.mjs, scaffold.mjs, split-css.mjs (one-time helpers)
├── docs/DECISIONS.md          decisions, open items, content problems
└── src/
    ├── app/                   routes: the folder name is the URL
    │   ├── layout.jsx         shared shell (see below)
    │   ├── page.jsx           /
    │   ├── not-found.jsx      404
    │   └── <route>/page.jsx   one folder per route
    ├── components/
    │   ├── layout/            Nav, Footer, SiteBackground, SmoothScroll, ScrollProgress
    │   ├── ui/                LogoMark, ButtonLabel (more in Step 4)
    │   ├── sections/<page>/   page sections (Step 5 onwards)
    │   ├── mocks/ forms/      animated mini UIs, contact and partner forms
    ├── data/                  all content: site.js, navigation.js (projects, FAQ ... later)
    ├── lib/                   env.js, gsap.js, scroll.js, fonts.js
    ├── three/                 network.js (background); stack.js comes in Step 5
    ├── fonts/                 woff2 files
    ├── assets/projects/       project screenshots
    └── styles/                index.css, tokens, base, typography, layout, components/, sections/, responsive
```

### The shared layout (`src/app/layout.jsx`)

Every page gets: ambient 3D background, skip link, reading-progress bar, smooth scrolling, the
floating Nav, a single `<main id="main">`, and the Footer. Pages therefore return a `<section>`
(never their own `<main>`).

## Conventions

- **Imports:** use the `@/` alias, for example `import { site } from '@/data/site'`.
- **Content lives in `src/data/`,** not inside components (numbers, links, FAQ, projects).
- **GSAP:** import from `@/lib/gsap` only (it registers the plugins once). Use `useGSAP` in
  components so animations are cleaned up automatically.
- **Browser checks:** use `prefersReducedMotion()` / `hasFinePointer()` from `@/lib/env`. They are
  functions because client components are also rendered on the server, where `window` is missing.
- **Client components** start with `'use client'`. Keep pages as server components and put the
  interactive parts in small client components.
- **three.js** is loaded only through dynamic `import()`, so it never blocks the first paint.
- **CSS import order matters.** `src/styles/index.css` keeps the original cascade order;
  `responsive.css` stays last. Add new files in the right place, not at random.
- **Reduced motion:** every animation must have a reduced-motion path.
- **Formatting:** `npm run format` before committing; `npm run lint` must pass.
- **Commits:** small, with a prefix: `feat:`, `fix:`, `docs:`, `chore:`.

## Troubleshooting

| Problem                                               | Cause and fix                                                                                      |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `matchMedia is not defined` / `window is not defined` | Browser code ran on the server. Use the helpers in `@/lib/env`, or move the code into `useEffect`. |
| Fonts look wrong or headings look wider               | `font-stretch` needs the width range declared in `src/lib/fonts.js`                                |
| 3D colours look wrong                                 | three.js was upgraded. Keep it at `0.158.0`                                                        |
| npm shows an ESLint "deprecated" notice               | Harmless. ESLint 9 is kept for `eslint-config-next` compatibility                                  |
| Page has no styling                                   | `npm run extract` and `npm run split-css` were skipped                                             |

## Before launch

- [ ] Replace placeholder pages (Steps 5 to 7)
- [ ] Settle the open items in `docs/DECISIONS.md` (numbers, WhatsApp number, testimonials, claims)
- [ ] Add `public/og.jpg` (1200x630) and a favicon
- [ ] Connect the contact and partner forms to a real endpoint
- [ ] Publish real Privacy, Terms and Security content
- [ ] Per-page SEO, sitemap and robots
- [ ] Lighthouse, mobile, keyboard and reduced-motion checks