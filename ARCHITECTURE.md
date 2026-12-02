# Architecture

The personal site of Arel Kair (arelkair.dev), built with Astro as a static site and deployed on Vercel from `main`.

## Files

- `src/pages/index.astro` - the home page: topics, the Wii Party diagram, the projects and contact
- `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro` - the blog list and the post page
- `src/pages/accessibility.astro` - the accessibility statement; update its review date and text when keyboard, contrast or motion behaviour changes
- `src/content.config.ts` - the `blog` collection, read from `src/content/blog/*.md`
- `src/data/` - projects, certifications, links and the post helpers; a new certification is one entry in `certifications.ts`, linked to its Credly page
- Blog images go next to the post and are referenced with a relative path, so Astro adds their width and height
- `src/components/Mark.astro` - the header logo as one path, revealed by a mask whose stroke traces the loop and then the line
- `brand/` - the logo masters (`logo.svg`, `logo-black.svg`) and the X avatar
- `src/components/Eclipse.astro` - the moon in the hero and the 404 page: a lit circle cut by a shadow circle in a mask, so the background grid shows through the shadow, with the Moon haze gradient and grain when `haze` is set
- `src/scripts/motion.ts` - Lenis smooth scrolling and the GSAP motion
- `src/styles/global.css` - tokens, Geist font faces, the background grid on `body` and every component style
- `vercel.json` - security headers, including the Content Security Policy, and cache rules

## Motion

Two places, as the design guides ask: the page enters once on load (a mask stroke draws the header logo along the loop and then the line, and is removed when it ends; the shadow slides across the moon and the headline fades in), and the diagram arrows draw once when the diagram comes into view. The contact section has no logo. Everything else is still. Under `prefers-reduced-motion: reduce` neither Lenis nor GSAP starts and the page is static. Content hidden before the motion starts becomes visible after 2.5 s if the script never runs.

## Security

The CSP allows scripts only from the site itself (`script-src 'self'`), so Astro must keep bundling the script as a file in `/_astro/`. Inline styles are allowed for the code highlighting in blog posts. `vercel.json` also sends HSTS (two years, with subdomains) and `Cross-Origin-Opener-Policy: same-origin`.

## Accessibility

There is no accessibility widget, on purpose: the site follows the system settings instead. `prefers-reduced-motion` stops all motion, `prefers-contrast: more` brightens secondary text and drops the grid, and `forced-colors` drops the grid and uses system colours. A skip link is the first focusable element and `main` takes focus from it.
