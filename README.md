# Portfolio and blog

A static site built with [Astro](https://astro.build). Pushing to `main` publishes it.

## Write a post

Add a file to `src/content/writing/`, for example `my-post.md`. Its name becomes the address.

```md
---
title: The title
summary: One sentence for the list and for search results.
date: 2027-01-15
draft: true
---

Your text, in Markdown.
```

Remove `draft: true` when it is ready. Drafts show on your computer and never on the live site.

To highlight a phrase, wrap it in `<mark class="mark">like this</mark>`.

## Change the rest

- Projects, links and the site address: `src/site.ts` (and the address in `public/robots.txt`)
- Your photo: `src/assets/portrait.jpg`
- Intro and About text: `src/pages/index.astro`
- Colors: the top of `src/styles/global.css`

## Run it

```sh
npm install
npm run dev
```
