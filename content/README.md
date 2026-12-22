# Content

Blog posts live here as Markdown. The site reads them at build time (`npm run build`), so a new post goes live with the next deploy.

## Adding a post

1. Pick a slug: lowercase words joined by `-`, for example `feature-selection-notes`. It becomes the URL: `/blog/feature-selection-notes/` (English) and `/tr/blog/feature-selection-notes/` (Turkish).
2. Create both `content/blog/<slug>/en.md` and `content/blog/<slug>/tr.md`.
3. Start the file with frontmatter, then write the post in Markdown:

```markdown
---
title: Feature selection notes
date: 2026-11-20
kind: article
summary: One or two sentences shown on the post card, in search results and in link previews.
cover: /images/blog/feature-selection-notes/cover.jpg
youtube: abcDEF12345
tags: [machine-learning, xgboost]
draft: true
---

The post starts here.
```

4. Preview with `npm run dev` (drafts are visible there), then remove `draft: true` (or set it to `false`) to publish.

## Frontmatter

| Field | Required | Meaning |
| --- | --- | --- |
| `title` | yes | Post title. |
| `date` | yes | Publication date, `YYYY-MM-DD`. Posts are listed newest first. |
| `kind` | yes | `article` (long-form, shows reading time, the only kind on the home page), `note` (short), or `video`. |
| `summary` | yes | Short description for cards, the meta description and RSS. |
| `cover` | no | Image path under `public/`, starting with `/`. Used on the card, at the top of the post and as the link-preview image. |
| `youtube` | no | YouTube video id (the 11 characters after `watch?v=`). Shows a player at the top of the post (it loads only after a click). |
| `tags` | no | List of short labels shown under the post. A tag that two or more posts share also becomes a filter on the blog page. |
| `updated` | no | Day of the last real change, `YYYY-MM-DD`, not before `date`. Shown next to the date and given to search engines. |
| `series`, `part` | no | Series id and the post's number in it (1, 2, 3...). The list of parts on every post of the series is built from these. Give a new series its name in `SERIES_LABEL` in `src/lib/site.ts`. |
| `draft` | no | `true` keeps the post out of production builds; it is still visible in `npm run dev`. |

## Languages

- Every published post needs both languages, with the same `date`, `kind`, `cover`, `series`, `part` and `updated`. `npm run check` fails otherwise, and so does the deploy.
- Each post links to the other language.

## Images

Put images in `public/images/blog/<slug>/` and reference them from the root: `![Alt text](/images/blog/<slug>/chart.png)`. Smaller WebP copies are made at build time (`scripts/images.mjs`), so add the original at full size, about 1280 px wide.

## Supported Markdown

GitHub-flavored Markdown: headings, bold, italic, strikethrough, links, lists, task lists, blockquotes, images, tables and fenced code blocks with a language (` ```ts `, ` ```python `, ` ```bash `, ...) for syntax highlighting. `content/blog/markdown-sample/` is a draft that uses all of them; it is for checking styles and never published.

## Videos

Videos are not imported automatically. To put a video on the blog, write a post with `kind: video` and `youtube: <id>`; it gets a card in the list and a page with the player.

## When there is nothing to show

With no published posts, the Blog link is hidden from the header and the Links page, and `/blog/` shows an empty state. The home page "Latest writing" block appears only when there is at least one published `article`.
