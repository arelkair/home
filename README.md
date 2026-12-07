# Home

The personal site of Arel Kair: [arelkair.dev](https://arelkair.dev).

## Features

- A single home page with the topics, the projects, the certifications and the contact links, written like a plain-text README.md
- A blog at `/blog`, written in Markdown
- Pure black with grey text in Lucida Console, no images, no motion and no JavaScript
- The logo: a loop, round outside and square inside, unrolled into a line, as a recompiler unrolls an emulator's loop. Masters in `brand/`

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
