# Personal Site

The portfolio of Arel Kair (arelkair.dev), built with Astro as a fully static site. The browser receives HTML with the stylesheet inlined, fonts and images; the only script is the inline speculation rules block.

## Pages

- `/home` - The opening that comes apart, Wii Party Recomp and links to the other pages. `/` redirects here (in `vercel.json` for production and `astro.config.mjs` for development)
- `/work` and `/work/wii-party-recomp` - Project index and case study, with the translated routine and the solved bugs
- `/work/vesna-linux` - Vesna Linux: what it is, the notice that it is not available, the eight phases and the plan. It also has a section on `/home` and an entry on `/work`
- `/about` - Who I am, timeline and tools
- `/blog` - The posts
- `/blog/releases` - Every release of Wii Party Recomp, with a filter
- `/contact` - Profiles
- `/rss.xml` - Posts and releases

## Structure

- `src/layouts/Base.astro` - Document head, header and footer. `plain` leaves the gradient out of the footer on pages that end in black
- `src/components/Stage.astro` - The opening; its text is in `src/data/layers.ts`
- `src/components/Hero.astro` - The title of every other page
- `src/components/Columns.astro` - The gradient columns; `down` hangs them from the top
- `src/components/Icon.astro` - Fluent UI System Icons and Simple Icons, inlined at build time. Add new names in `src/data/icons.ts` too
- `src/components/Button.astro` - Every button: solid, or `quiet` for the second choice
- `src/components/Top.astro` - The round button that goes back to the top. It is a sticky link inside a tall track that starts below the second screen, so it needs no script, and it comes to rest in the footer
- `src/components/Translation.astro`, `Bugs.astro`, `Status.astro` - Parts of the project story
- `src/data/profile.ts` - Navigation, profiles, timeline and tools
- `src/data/releases.ts` - One line per release of Wii Party Recomp. Add the new one at the top: it feeds `/blog/releases` and the RSS, and links to the download page instead of GitHub
- `src/data/vesna.ts` - Everything the site says about Vesna Linux. To update the progress, change `done` in its phase; the percentages and the columns follow. A phase without a task list uses 0 or 1 of 1
- `src/components/VesnaNotice.astro`, `VesnaPhases.astro` - The notice and the phases, fed only by that file
- `src/data/projects.ts`, `src/i18n/en.json` - The case study and its text
- `src/content/blog/*.md` - Posts in Markdown (title, description, date, draft); files starting with `_` are never published
- `src/styles/global.css` - Tokens, base styles and the few classes shared by several pages. Everything else is styled inside its component, so each page only carries the CSS it uses
- `vercel.json` - Redirect, security headers (the CSP allows no scripts except the inline speculation rules that prefetch links on hover) and a one-year cache on `/_astro/*`

## Design

One idea: the site takes a program apart. Everything else stays quiet around it.

`Stage.astro` opens the home page. A flat screen tilts in 3D as you scroll and separates into four layers, which lift off one by one: the picture, the generated C++, the PowerPC instructions and the bytes. All four show the same example routine. It is CSS only: `.stage` is a tall track with a named view timeline, its content is sticky, and every animation runs on `animation-timeline: --stage`. Browsers without scroll timelines, and people who ask for reduced motion, get the layers already separated with their four notes below.

Write those animations with separate properties (`animation-name`, `animation-timing-function`, `animation-fill-mode`). With the `animation` shorthand the build merges the timeline into it, which browsers reject, and the stage stops moving.

There is no logo: the name is written in text. The favicon is a small version of the gradient columns.

Near-black and near-white, with green where one turns into the other. `Columns.astro` draws that change with 48 CSS gradients, sharp at any size because there is no image and no blur. The system light or dark mode does not change the pages.

Instrument Sans sets everything at weights 400 and 500; the monospace face is only for code. Text starts on the left edge. Links that lead somewhere are buttons with an icon in its own tile: an arrow stays on the site, a diagonal arrow leaves it. There are no colored underlines. On hover a button only shifts its tone and its arrow moves two or three pixels in the direction it points (`.tile` in `global.css`). Nothing grows, fills or leaves. The current page is a soft tile in the header, which scrolls away with the page. The browser tab always says "Arel Kair"; the page name is only in the sharing tags. Components read `--ground`, `--ink`, `--soft`, `--line` and `--accent`, which `.light` redefines.

The contact cards fade into their gradient on hover and focus; nothing moves. With a mouse the scrollbar is a full pill with space around it and no arrows; phones keep their own, and Firefox only allows its colors and width. Gradients do not animate when a page loads. The release filter is CSS only, with radio buttons and `:has()`. On wide screens the bug cards stack over each other while scrolling. Moving between pages uses a short cross-document view transition.

## Content

Every fact on the site comes from a public source: the GitHub profile and its README, each repository's README, release notes and closed issues, the Credly badge, and what the live sites show. The routine on the home page was written as an example and is not game code. Its C++ is the unedited output of `recompiler/ppc/emit.py` in wiiparty-recomp for these words: `38A00000 7C8903A6 80C30000 7CA53214 38630004 4200FFF4 7CA32B78 4E800020`, at `80004000`. Only the indentation inside the `if` was added. If the emitter changes, run it again.

Wii Party Recomp uses its own icon and progress estimates instead of game screenshots, which would be Nintendo's content.

## Deploy

The Vercel project root must be the repository root (it used to be `src/`). Vercel detects Astro, runs `npm run build` and serves `dist/`.
