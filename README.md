# Home
The portfolio of Arel Kair: [arelkair.dev](https://arelkair.dev).
## Features
- An opening that takes a program apart into four layers as you scroll, in CSS only
- Pages for the work, the case study, about and contact
- A page for Vesna Linux, an unreleased distribution, with its progress in `src/data/vesna.ts`
- A blog in Markdown about the bugs behind Wii Party Recomp, a list of every release with a filter, and RSS
- Built with Astro, with no JavaScript sent to the browser
## Development
```
npm install
npm run dev      http://localhost:4321
npm run build    type check and build into dist/
```
## Writing a blog post
Copy `src/content/blog/_template.md`, rename the copy (its name becomes the address: `my-post.md` is `/blog/my-post`), write the post and set `draft: false`.
