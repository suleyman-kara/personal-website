# suleymankara.com

Source of [suleymankara.com](https://suleymankara.com), Süleyman Kara's personal site: projects, a blog, an about page and links, in English (`/`) and Turkish (`/tr/`).

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript, exported as static files into `dist/`
- Tailwind CSS 3
- Markdown posts, read at build time with `gray-matter` and `marked`, highlighted with Shiki
- `sharp` for resized WebP images
- GitHub Pages for hosting

## Run and build

Needs Node 22.

```bash
npm ci
npm run dev                  # http://localhost:3000, drafts visible
npm run typecheck
npm run build                # static export into dist/
node scripts/check-site.mjs  # checks the export
```

`check-site.mjs` looks for broken internal links and anchors, missing SEO tags and alt texts, invalid sitemap, RSS or JSON-LD, TR/EN mismatches between posts, private IP addresses and copy that should not be published. It does not check external links.

## Folders

| Path | Contents |
| --- | --- |
| `src/app/` | Routes: `(en)` at the root, `(tr)` under `/tr/` |
| `src/components/`, `src/lib/` | UI, content loading, SEO and feeds |
| `src/data/` | Profile and project data, GitHub activity snapshot |
| `content/blog/` | Blog posts |
| `public/` | Images and other static files |
| `scripts/` | Image resizing, post-build cleanup, GitHub fetch, export check |

## Adding a post

See [content/README.md](content/README.md).

## Deploys

- A push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml): it fetches GitHub activity, builds, checks the export and publishes it to GitHub Pages. A failed check stops the deploy, so the previous version stays live.
- The same workflow also runs daily at 04:17 UTC and can be started by hand.
- Pull requests to `main` run [`check.yml`](.github/workflows/check.yml): type check, build and export check.
- [`github-activity.yml`](.github/workflows/github-activity.yml) runs daily at 03:43 UTC and commits `src/data/github.json` when it has changed. If the fetch fails, the existing file is kept.

## Türkçe

[suleymankara.com](https://suleymankara.com) adresindeki kişisel sitemin kaynak kodu: projeler, blog, hakkımda ve bağlantılar sayfaları, Türkçe ve İngilizce. Next.js ile statik olarak üretilip GitHub Pages'te yayınlanıyor. `npm ci` ve `npm run dev` ile yerelde çalışır; yeni yazı eklemek için [content/README.md](content/README.md) dosyasına bakın.
