# Home

The personal site of Arel Kair: [arelkair.dev](https://arelkair.dev).

## Features

- A home page with the topics, the Wii Party recompilation as a diagram, the projects and the contact links
- A blog at `/blog`, written in Markdown
- Black and white (`#111111` and `#F5F5F5`), set in Geist, with the Moon haze gradient on the moon
- The logo: a loop, round outside and square inside, unrolled into a line, as a recompiler unrolls an emulator's loop. Masters in `brand/`
- Motion with GSAP and smooth scrolling with Lenis, both off when the system asks for reduced motion

## Development

```
npm install
npm run dev      http://localhost:4321
npm run build    type check and build into dist/
```

## Writing a blog post

Create a Markdown file in `src/content/blog/`. The file name becomes the address: `src/content/blog/first-post.md` is published at `/blog/first-post`.

```markdown
---
title: The title of the post
date: 2026-12-02
description: One optional line shown in the list.
draft: false
---

The text, in Markdown.
```

A post with `draft: true` appears in `npm run dev` but is left out of the published site. Images go in `public/blog/` and are linked as `/blog/<file>`.
