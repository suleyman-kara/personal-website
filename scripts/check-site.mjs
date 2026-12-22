// Checks the static export before it is deployed.
//   node scripts/check-site.mjs [dir]     (default: dist; run from the repo root)
// Exits 1 and lists every problem. External links are deliberately not checked:
// a flaky third party must not block a deploy.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const ORIGIN = 'https://suleymankara.com';
const HOSTS = new Set(['suleymankara.com', 'www.suleymankara.com']);
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);
const BANNED = ['ai coding agent', 'kodlama ajan', 'sub-agent', 'agentic development'];
// Tags that do not separate words, so "AI <em>coding</em> agent" and highlighted code stay joined.
const INLINE = new Set('a abbr b code em i mark s small span strong sub sup u tspan'.split(' '));

const root = path.resolve(process.argv[2] ?? 'dist');
const problems = new Set();
const report = (where, what) => problems.add(`${where}: ${what}`);

if (!existsSync(path.join(root, 'index.html'))) {
  console.error(`check-site: no index.html in ${root}. Run "npm run build" first.`);
  process.exit(1);
}

/* ---------- files and URLs ---------- */

const files = new Set(
  readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => path.relative(root, path.join(e.parentPath, e.name)).split(path.sep).join('/'))
    // Placeholder pages for a language without posts.
    .filter((f) => !f.split('/').includes('__none__')),
);
const read = (file) => readFileSync(path.join(root, file), 'utf8');

/** The URL a file in the export is served at. */
const urlOf = (file) => new URL(file.replace(/(^|\/)index\.html$/, '$1'), `${ORIGIN}/`);

/** The exported file behind an internal URL, or null. Case-sensitive, like the server. */
function fileFor(url) {
  let p;
  try {
    p = decodeURIComponent(url.pathname).slice(1);
  } catch {
    return null;
  }
  if (p === '' || p.endsWith('/')) return files.has(`${p}index.html`) ? `${p}index.html` : null;
  if (files.has(p)) return p;
  return files.has(`${p}/index.html`) ? `${p}/index.html` : null; // served through a redirect
}

/** 'internal', 'local' (a dev server leaked into the build) or null (external, mailto:, data:, ...). */
function parse(value, base) {
  let url;
  try {
    url = new URL(value, base);
  } catch {
    return { url: null, kind: 'invalid' };
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return { url, kind: null };
  if (HOSTS.has(url.hostname)) return { url, kind: 'internal' };
  return { url, kind: LOCAL_HOSTS.has(url.hostname) ? 'local' : null };
}

/* ---------- HTML ---------- */

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) =>
  s.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (all, e) => {
    if (e[0] !== '#') return NAMED[e.toLowerCase()] ?? all;
    const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1));
    return n <= 0x10ffff ? String.fromCodePoint(n) : all;
  });

const TAG = /<(\/?)([a-zA-Z][\w:.-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
const ATTR = /([^\s"'=<>\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;

function attributes(source) {
  const attrs = {};
  for (const [, name, a, b, c] of source.matchAll(ATTR)) attrs[name.toLowerCase()] ??= decode(a ?? b ?? c ?? '');
  return attrs;
}

const textOf = (html) =>
  decode(html.replace(TAG, (_, _close, name) => (INLINE.has(name.toLowerCase()) ? '' : ' ')))
    .replace(/\s+/g, ' ')
    .trim();

function parsePage(file) {
  const jsonLd = [];
  const html = read(file)
    // Scripts and styles first: their content may contain "<" and "<!--".
    .replace(/<(script|style)\b((?:"[^"]*"|'[^']*'|[^'">])*)>([\s\S]*?)<\/\1\s*>/gi, (_, name, attrs, body) => {
      if (name.toLowerCase() === 'style') return ' ';
      if (attributes(attrs).type?.toLowerCase() === 'application/ld+json') jsonLd.push(body);
      return `<script${attrs}></script>`; // keep the tag so that src is still checked
    })
    .replace(/<!--[\s\S]*?-->/g, ''); // React separates adjacent text nodes with <!-- -->

  const tags = [...html.matchAll(TAG)]
    .filter((m) => !m[1])
    .map((m) => ({ name: m[2].toLowerCase(), attrs: attributes(m[3]) }));
  const ids = new Set(tags.flatMap((t) => [t.attrs.id, t.name === 'a' ? t.attrs.name : undefined]).filter(Boolean));
  const meta = (key) => tags.filter((t) => t.name === 'meta' && (t.attrs.name === key || t.attrs.property === key)).map((t) => t.attrs.content ?? '');
  const links = (rel) => tags.filter((t) => t.name === 'link' && t.attrs.rel?.toLowerCase().split(/\s+/).includes(rel)).map((t) => t.attrs);
  const noSvg = html.replace(/<svg\b[\s\S]*?<\/svg>/gi, ' '); // <svg><title> is not the page title

  return {
    file,
    url: urlOf(file),
    tags,
    ids,
    jsonLd,
    meta,
    canonical: links('canonical').map((a) => a.href ?? ''),
    alternates: links('alternate').filter((a) => a.hreflang),
    title: textOf(noSvg.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''),
    h1: tags.filter((t) => t.name === 'h1').length,
    body: textOf(html),
  };
}

const pages = new Map([...files].filter((f) => f.endsWith('.html')).sort().map((f) => [f, parsePage(f)]));

/* ---------- copy rules ---------- */

const normalize = (s) => s.replaceAll('İ', 'i').toLowerCase().replace(/[\u2010\u2011]/g, '-').replace(/\u00ad/g, '').replace(/\s+/g, ' ');

function checkBanned(where, text) {
  const haystack = normalize(text);
  for (const phrase of BANNED) if (haystack.includes(phrase)) report(where, `banned phrase "${phrase}"`);
}

// Four dot-separated numbers that are not part of a longer number or a "v1.2.3.4" version.
const IPV4 = /(?<![\w.])(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?!\d|\.\d)(\/\d{1,2})?/g;
// Naming a whole reserved range gives nothing away.
const RANGES = new Set(['10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16', '100.64.0.0/10']);

function checkPrivacy(where, text) {
  for (const m of text.matchAll(IPV4)) {
    const [a, b, c, d] = m.slice(1, 5).map(Number);
    if ([a, b, c, d].some((n) => n > 255) || RANGES.has(m[0])) continue;
    const kind =
      a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ? 'private IPv4'
      : a === 100 && b >= 64 && b <= 127 ? 'Tailscale IPv4'
      : null;
    if (kind) report(where, `${kind} address ${a}.${b}.${c}.${d}`);
  }
}

/* ---------- per page ---------- */

/** Checks that an internal target exists. Returns its file, or undefined if not internal. */
function checkTarget(where, what, value, base) {
  const { url, kind } = parse(value, base);
  if (kind === 'invalid') return void report(where, `${what} is not a valid URL: ${value}`);
  if (kind === 'local') return void report(where, `${what} points at a development server: ${value}`);
  if (kind !== 'internal') return;
  const file = fileFor(url);
  if (!file) return void report(where, `${what} does not exist in the export: ${value}`);
  return file;
}

const srcsetUrls = (v) => v.split(',').map((part) => part.trim().split(/\s+/)[0]).filter(Boolean);

for (const page of pages.values()) {
  const at = page.file;

  for (const { name, attrs } of page.tags) {
    for (const attr of ['href', 'xlink:href', 'src', 'poster', 'srcset', 'imagesrcset']) {
      if (attrs[attr] === undefined) continue;
      for (const value of attr.endsWith('srcset') ? srcsetUrls(attrs[attr]) : [attrs[attr]]) {
        const target = checkTarget(at, `<${name} ${attr}>`, value, page.url);
        if (!target || (name !== 'a' && name !== 'area') || !value.includes('#')) continue;
        let id = new URL(value, page.url).hash.slice(1).split(':~:')[0];
        try {
          id = decodeURIComponent(id);
        } catch {}
        // "#" and "#top" always scroll to the top.
        if (id && id.toLowerCase() !== 'top' && pages.has(target) && !pages.get(target).ids.has(id)) {
          report(at, `link ${value} points at a missing id "${id}"`);
        }
      }
    }
    if (name === 'img' && attrs.alt === undefined) report(at, `<img> without alt: ${attrs.src ?? '(no src)'}`);
  }

  for (const key of ['og:image', 'twitter:image']) {
    for (const value of page.meta(key)) {
      if (!value) report(at, `${key} is empty`);
      else checkTarget(at, key, value, page.url);
    }
  }

  const seo = [
    ...page.canonical.map((href) => ['canonical', href]),
    ...page.alternates.map((a) => [`hreflang="${a.hreflang}"`, a.href ?? '']),
  ];
  for (const [what, value] of seo) {
    const { kind } = parse(value, page.url);
    if (!value || kind === null) report(at, `${what} must point at ${ORIGIN}: "${value}"`);
    else checkTarget(at, what, value, page.url);
  }

  for (const alt of page.alternates) {
    if (alt.hreflang === 'x-default') continue;
    const { url, kind } = parse(alt.href ?? '', page.url);
    const other = kind === 'internal' ? pages.get(fileFor(url)) : undefined;
    if (!other || other === page) continue;
    const back = other.alternates.some((a) => {
      const r = parse(a.href ?? '', other.url);
      return a.hreflang !== 'x-default' && r.kind === 'internal' && fileFor(r.url) === page.file;
    });
    if (!back) report(at, `hreflang="${alt.hreflang}" is not reciprocal: ${other.file} does not link back`);
  }

  if (page.h1 !== 1) report(at, `expected exactly one <h1>, found ${page.h1}`);
  if (!page.title) report(at, 'missing or empty <title>');
  if (!page.meta('description').some((d) => d.trim())) report(at, 'missing or empty meta description');

  for (const block of page.jsonLd) {
    try {
      JSON.parse(block);
    } catch (e) {
      report(at, `invalid application/ld+json: ${e.message}`);
    }
  }

  const copy = [
    page.title,
    page.body,
    ...page.tags.filter((t) => t.name === 'meta').map((t) => t.attrs.content ?? ''),
    ...page.tags.flatMap((t) => [t.attrs.alt, t.attrs.title, t.attrs['aria-label']].filter(Boolean)),
    ...page.jsonLd,
  ].join(' \n ');
  checkBanned(at, copy);
  checkPrivacy(at, copy);
  checkPrivacy(at, page.tags.map((t) => t.attrs.href ?? '').join(' '));
}

/* ---------- SVG files ---------- */

for (const file of [...files].filter((f) => f.toLowerCase().endsWith('.svg')).sort()) {
  // Geometry is full of compact decimals ("10.5.3.2") that look like addresses.
  const svg = read(file).replace(/\s(?:d|points|viewBox|transform|values|keyTimes|keySplines|stroke-dasharray)\s*=\s*(?:"[^"]*"|'[^']*')/g, '');
  const text = textOf(svg);
  checkPrivacy(file, `${svg}\n${text}`);
  checkBanned(file, text);
}

/* ---------- sitemap and feeds ---------- */

/** Why `xml` is not well-formed (tags and entities only), or null. */
function xmlError(xml) {
  const body = xml.replace(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>|<!DOCTYPE[^>]*>/g, '');
  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[\da-fA-F]+);)/.test(body)) return 'unescaped "&"';
  const stack = [];
  let roots = 0;
  const rest = body.replace(TAG, (all, close, name, attrs) => {
    if (close) {
      const open = stack.pop();
      if (open !== name) stack.push(`</${name}> closes <${open ?? 'nothing'}>`);
    } else {
      if (!stack.length) roots += 1;
      if (!attrs.trimEnd().endsWith('/')) stack.push(name);
    }
    return '';
  });
  if (rest.includes('<')) return 'stray "<"';
  if (stack.length) return `unbalanced tags (${stack.join(', ')})`;
  return roots === 1 ? null : `expected one root element, found ${roots}`;
}

function readXml(file) {
  if (!files.has(file)) return void report(file, 'file is missing from the export');
  const xml = read(file);
  const error = xmlError(xml);
  if (error) report(file, `not well-formed XML: ${error}`);
  return xml;
}

const sitemap = readXml('sitemap.xml');
if (sitemap !== undefined) {
  const urls = [
    ...[...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map((m) => m[1]),
    ...[...sitemap.matchAll(/<xhtml:link\b[^>]*?\bhref="([^"]*)"/g)].map((m) => m[1]),
  ];
  if (!urls.length) report('sitemap.xml', 'lists no URLs');
  for (const raw of urls) {
    const value = decode(raw.trim());
    if (parse(value, ORIGIN).kind === null) report('sitemap.xml', `URL is not on ${ORIGIN}: ${value}`);
    else checkTarget('sitemap.xml', 'URL', value, ORIGIN);
  }
}

/* ---------- content: TR/EN parity and series ---------- */

const BLOG = path.join(process.cwd(), 'content', 'blog');
const published = { en: 0, tr: 0 };
const series = new Map(); // id -> Map(part -> slug)

const scalar = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v === undefined || v === null ? undefined : v);
const isDate = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

if (!existsSync(BLOG)) report('content/blog', 'directory not found (run from the repo root)');
else {
  const slugs = readdirSync(BLOG, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
  for (const slug of slugs) {
    const where = `content/blog/${slug}`;
    const posts = {};
    for (const lang of ['en', 'tr']) {
      const file = path.join(BLOG, slug, `${lang}.md`);
      if (!existsSync(file)) continue;
      try {
        const { data } = matter(readFileSync(file, 'utf8'), {}); // {} disables gray-matter's cache
        if (data.draft !== true) posts[lang] = data;
      } catch (e) {
        report(`${where}/${lang}.md`, `unreadable frontmatter: ${e.message.split('\n')[0]}`);
      }
    }
    const langs = Object.keys(posts);
    if (!langs.length) continue;
    for (const lang of langs) published[lang] += 1;
    if (langs.length === 1) report(where, `published in "${langs[0]}" only; add ${langs[0] === 'en' ? 'tr' : 'en'}.md or mark it draft`);
    else {
      for (const key of ['date', 'kind', 'cover', 'series', 'part', 'updated']) {
        const [en, tr] = [scalar(posts.en[key]), scalar(posts.tr[key])];
        if (en !== tr) report(where, `"${key}" differs between languages: en=${en ?? '(none)'}, tr=${tr ?? '(none)'}`);
      }
    }
    for (const lang of langs) {
      const at = `${where}/${lang}.md`;
      const { series: id, part } = posts[lang];
      const updated = scalar(posts[lang].updated);
      const date = scalar(posts[lang].date);
      if (updated !== undefined) {
        if (!isDate(updated)) report(at, `"updated" must be YYYY-MM-DD, got ${JSON.stringify(updated)}`);
        else if (updated < String(date)) report(at, `"updated" (${updated}) is before "date" (${date})`);
      }
      if (id == null && part == null) continue;
      if (typeof id !== 'string' || !id) report(at, '"part" needs a "series" string');
      else if (!Number.isInteger(part) || part < 1) report(at, '"series" needs a "part" that is a positive integer');
      else {
        const parts = series.get(id) ?? series.set(id, new Map()).get(id);
        const owner = parts.get(part);
        if (owner && owner !== slug) report(where, `series "${id}" part ${part} is already used by ${owner}`);
        parts.set(part, slug);
      }
    }
  }
}

for (const [id, parts] of series) {
  const missing = [];
  for (let n = 1; n <= Math.max(...parts.keys()); n++) if (!parts.has(n)) missing.push(n);
  if (missing.length) report(`series "${id}"`, `missing part ${missing.join(', ')}`);
}

for (const [lang, file] of [['en', 'rss.xml'], ['tr', 'tr/rss.xml']]) {
  const xml = readXml(file);
  if (xml === undefined) continue;
  const items = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  if (!items.length && published[lang]) report(file, 'has no items although there are published posts');
  for (const [i, item] of items.entries()) {
    const link = decode(item.match(/<link>([\s\S]*?)<\/link>/)?.[1].trim() ?? '');
    if (!link) report(file, `item ${i + 1} has no <link>`);
    else checkTarget(file, `item ${i + 1} link`, link, ORIGIN);
    if (!item.match(/<title>\s*[^<\s][\s\S]*?<\/title>/)) report(file, `item ${i + 1} has no <title>`);
  }
}

/* ---------- result ---------- */

if (problems.size) {
  console.error(`check-site: ${problems.size} problem(s)\n`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`check-site: OK (${pages.size} pages)`);
