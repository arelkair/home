# Architecture

The personal site of Arel Kair (arelkair.dev), built with Astro as a static site and deployed on Vercel from `main`.

## Design

A light gallery in the spirit of Inspora: near-white canvas, near-black ink (never pure black or white), grey secondary text, soft grey surfaces and black pills for the main actions. The type is Allo (`allo-font/friendly`, imported at the top of `global.css`), 650 to 700 for headings and 400 for text. The home page is a centred hero, a row of filter pills and a two-column grid of cards with real screenshots of the live sites. The filter is radio inputs plus `:has()` in CSS, so it needs no JavaScript; without `:has()` every card stays visible. Motion is a short fade when a card appears and a slight zoom on hover, both off with reduced motion.

Every colour token uses `light-dark()`, so the site follows the system theme. `public/theme.js`, loaded in the head, applies a saved choice (`localStorage` key `theme`) as `data-theme` on `html` before the first paint, shows the toggle in the top bar and saves each switch. Without the script the toggle stays hidden and the system theme applies.

## Files

- `src/layouts/Base.astro` - head, JSON-LD, the sticky top bar and the footer
- `src/pages/index.astro` - the home page: hero, filtered work grid (projects and certifications), contact and the legal name
- `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro` - the blog list and the post page; post Markdown is styled by `.prose`
- `src/pages/accessibility.astro` - the accessibility statement; update its review date and text when keyboard, contrast or motion behaviour changes
- `src/content.config.ts` - the `blog` collection, read from `src/content/blog/*.md`
- `src/data/` - projects (with their filter category), certifications, links and the post helpers; a new certification is one entry in `certifications.ts`, linked to its Credly page
- `src/assets/shots/` - 1440x900 screenshots of each live site, turned into WebP by `astro:assets`; retake one when its site changes
- `public/icons/` - each project's own favicon, shown on its card
- `src/styles/global.css` - the tokens and every style
- `brand/` - the logo masters (`logo.svg`, `logo-black.svg`) and the X avatar
- `vercel.json` - security headers, including the Content Security Policy, and cache rules

## Security

The only script is `public/theme.js`, served from the site itself; the JSON-LD block on the home page is data and is not executed. The CSP still allows `script-src 'self'` and inline styles, which the code highlighting in blog posts needs. `vercel.json` also sends HSTS (two years, with subdomains) and `Cross-Origin-Opener-Policy: same-origin`.

## Accessibility

There is no accessibility widget, on purpose: the site follows the system settings instead. `prefers-contrast: more` darkens the secondary text and dividers, and `forced-colors` uses system colours. A skip link is the first focusable element and `main` takes focus from it.
