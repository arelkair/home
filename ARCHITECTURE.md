# Architecture

The personal site of Arel Kair (arelkair.dev), built with Astro as a static site and deployed on Vercel from `main`.

## Design

Every page reads like a plain-text README.md from the 2000s: pure black, grey text in Lucida Console (Monaco, then Courier New, on other systems), one narrow column, no images, no motion and no JavaScript. The Markdown marks (`#`, `-`, `[text](url)`, `---`) are drawn by CSS pseudo-elements in `global.css`, with empty alt text so screen readers skip them. Link URLs are hidden below 40rem so lines stay short on phones.

## Files

- `src/pages/index.astro` - the home page: intro, work, certifications, contact and the legal name
- `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro` - the blog list and the post page; post Markdown gets the same marks
- `src/pages/accessibility.astro` - the accessibility statement; update its review date and text when keyboard, contrast or motion behaviour changes
- `src/content.config.ts` - the `blog` collection, read from `src/content/blog/*.md`
- `src/data/` - projects, certifications, links and the post helpers; a new certification is one entry in `certifications.ts`, linked to its Credly page
- `src/styles/global.css` - the tokens and every style
- `brand/` - the logo masters (`logo.svg`, `logo-black.svg`) and the X avatar
- `vercel.json` - security headers, including the Content Security Policy, and cache rules

## Security

The site ships no scripts; the JSON-LD block on the home page is data and is not executed. The CSP still allows `script-src 'self'` and inline styles, which the code highlighting in blog posts needs. `vercel.json` also sends HSTS (two years, with subdomains) and `Cross-Origin-Opener-Policy: same-origin`.

## Accessibility

There is no accessibility widget, on purpose: the site follows the system settings instead. `prefers-contrast: more` brightens the secondary text and the Markdown marks, and `forced-colors` uses system colours. A skip link is the first focusable element and `main` takes focus from it.
