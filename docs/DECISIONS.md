# Decisions and open items

## Decided

| Topic     | Decision                                                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Framework | Next.js (App Router), JavaScript                                                                                                                 |
| Routes    | Same as lezood.com (`/services`, `/portfolio`, `/about`, `/contact`, `/partners/apply`, `/partner/login`) plus `/privacy`, `/terms`, `/security` |
| Animation | GSAP + ScrollTrigger + Lenis; three.js pinned to 0.158.0                                                                                         |
| Styling   | Plain CSS with design tokens (the theme from the redesign file)                                                                                  |
| Hosting   | Vercel                                                                                                                                           |

## Decisions made while building

| Step | Decision                                                                    | Why                                                                  |
| ---- | --------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 2    | CSS split keeps the original import order; `responsive.css` stays last      | The cascade must not change, so the look stays identical             |
| 2    | Fonts through `next/font/local`, with the width axis declared               | Preloaded, same-origin, no layout shift; headings use `font-stretch` |
| 3    | Nav is always visible (the old hide-on-scroll behaviour was dropped)        | Reported as annoying; keeps "Book a call" always in reach            |
| 3    | Nav highlights the current route (`usePathname`) instead of scroll position | Pages are now separate routes                                        |
| 3    | Footer is pinned to the bottom of short pages (`layout.css`)                | Short pages (404, placeholders) left a gap below the footer          |
| 3    | Background three.js scene is loaded with a dynamic import                   | Keeps the first paint fast                                           |
| 3    | Browser checks are functions in `@/lib/env`                                 | Client components are also rendered on the server                    |

## Open (the default is used until you decide)

| Topic                                                                 | Default                                 |
| --------------------------------------------------------------------- | --------------------------------------- |
| Brand colour: theme is green, old logo files are called `logo-purple` | Green accent, refresh the logo to match |
| Light theme                                                           | Dark only                               |
| Offer banner ("Limited Q2 offer")                                     | Removed (it is outdated)                |
| Team page                                                             | Roles only until real names and photos  |
| Languages                                                             | English only                            |
| Backend for forms and partner login                                   | Placeholders until an endpoint exists   |

## Content problems found on the old site (fix before launch)

- Numbers disagree: home says "50+ shipped" and "50+ case studies"; portfolio says "18+" and lists 12 projects; about says 5 engineers.
- Two different WhatsApp numbers: +92 311 4910259 (contact, home) and +44 7429 560458 (footer).
- Testimonials name companies (OrthoCloud, Aura Luxury, ApexFlow AI) that appear nowhere else on the site.
- Claims to verify: SOC2 mapped, AES-256, 99.99% uptime SLA, Lighthouse 99/100, 99.8% on time.
- Privacy, Terms and Security links on the old site point to `#`.
- Every page shares the same og:title and description; og:image is a small 512px logo.
- "Limited Q2 offer" and "Sprints open for Q2" are stale.