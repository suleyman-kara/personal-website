'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { rv, useSlidingPill } from '@/motion';
import type { StreamItem } from '@/lib/content';
import { KIND_LABEL, formatDate, localePath, readingTimeLabel, tagPath, type Lang, type PostKind } from '@/lib/site';
import Img from '../Img';
import { SectionHeader } from '../ui';
import { secondaryBtn } from '../styles';

type Filter = 'all' | PostKind | `tag:${string}`;
const PAGE_SIZE = 6;
const MAX_TAGS = 4;
// The filter lives in the URL so it can be linked without a server: ?tag=suiz for a tag,
// #articles, #notes or #videos for a kind.
const HASH: Record<PostKind, string> = { article: 'articles', note: 'notes', video: 'videos' };
const KINDS = Object.keys(HASH) as PostKind[];

const matches = (item: StreamItem, f: Filter) =>
  f === 'all' || (f.startsWith('tag:') ? item.tags.includes(f.slice(4)) : item.kind === f);

/** The filter in the current URL; a tag nobody uses (an old link, the other language) means everything. */
function fromUrl(items: StreamItem[]): Filter {
  const tag = new URLSearchParams(window.location.search).get('tag');
  const wanted: Filter | undefined = tag ? `tag:${tag}` : KINDS.find((k) => `#${HASH[k]}` === window.location.hash);
  return wanted && items.some((i) => matches(i, wanted)) ? wanted : 'all';
}

function RowLink({
  href,
  external,
  className,
  style,
  reveal,
  children,
}: {
  href: string;
  external: boolean;
  className?: string;
  style?: React.CSSProperties;
  reveal: boolean;
  children: React.ReactNode;
}) {
  const anim = reveal ? rv : {};
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" {...anim} style={style} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} {...anim} style={style} className={className}>
      {children}
    </Link>
  );
}

export default function BlogIndex({ lang, items }: { lang: Lang; items: StreamItem[] }) {
  const t = (en: string, tr: string) => (lang === 'en' ? en : tr);
  const [filter, setFilter] = useState<Filter>('all');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [touched, setTouched] = useState(false);
  const pill = useSlidingPill<HTMLDivElement>(filter);

  useEffect(() => {
    const sync = () => {
      setFilter(fromUrl(items));
      setVisible(PAGE_SIZE);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [items]);

  const choose = (f: Filter) => {
    if (f === filter) return;
    setFilter(f);
    setVisible(PAGE_SIZE);
    setTouched(true);
    const base = localePath(lang, '/blog/');
    const url = f === 'all' ? base : f.startsWith('tag:') ? tagPath(lang, f.slice(4)) : `${base}#${HASH[f as PostKind]}`;
    window.history.replaceState(window.history.state, '', url);
  };

  // Only offer filters that narrow the list: kinds once there are two of them, tags shared by posts.
  const kinds = KINDS.filter((k) => items.some((i) => i.kind === k));
  const kindNames: Record<PostKind, string> = {
    article: t('Articles', 'Yazılar'),
    note: t('Notes', 'Notlar'),
    video: t('Videos', 'Videolar'),
  };
  const count = (tag: string) => items.filter((i) => i.tags.includes(tag)).length;
  const tags = [...new Set(items.flatMap((i) => i.tags))]
    .filter((tag) => count(tag) > 1)
    .sort((a, b) => count(b) - count(a) || a.localeCompare(b, lang))
    .slice(0, MAX_TAGS);
  // A link can ask for a tag that is not in the row; show it while it is active.
  if (filter.startsWith('tag:') && !tags.includes(filter.slice(4))) tags.push(filter.slice(4));
  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t(`All (${items.length})`, `Tümü (${items.length})`) },
    ...(kinds.length > 1 ? kinds.map((k) => ({ id: k, label: kindNames[k] })) : []),
    ...tags.map((tag) => ({ id: `tag:${tag}` as const, label: `#${tag}` })),
  ];
  const shown = items.filter((i) => matches(i, filter));
  const pageItems = shown.slice(0, visible);
  const remaining = Math.max(0, shown.length - pageItems.length);

  return (
    <section className="max-w-6xl mx-auto px-5 py-16 sm:py-24">
      <SectionHeader
        as="h1"
        eyebrow="Blog"
        title={t('Writing', 'Yazılar')}
      />
      {items.length === 0 ? (
        <p className="text-muted">{t('No posts yet.', 'Henüz yazı yok.')}</p>
      ) : (
        <>
          {filters.length > 1 && (
            <div
              ref={pill.containerRef}
              style={{ animationDelay: '50ms' }}
              className="hero-in relative flex flex-wrap sm:inline-flex gap-1 rounded-2xl sm:rounded-full bg-card border border-line p-1 mb-10"
            >
              <span ref={pill.pillRef} aria-hidden className="seg-pill absolute left-0 top-0 rounded-full bg-ink" />
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => choose(f.id)}
                  aria-pressed={filter === f.id}
                  className={`relative px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    filter === f.id ? 'text-on-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}

          {shown.length === 0 ? (
            <p className="text-muted">{t('Nothing here yet.', 'Burada henüz bir şey yok.')}</p>
          ) : (
            <>
              <div key={filter} className="border-y border-line/80 divide-y divide-line/80">
                {pageItems.map((item, i) => {
                  const href = item.external ? item.href : localePath(lang, item.href);
                  const isNewlyLoaded = i >= PAGE_SIZE;
                  const animateFilter = touched || isNewlyLoaded;
                  // On screen at load: CSS brings these in, the scroll reveal takes the rest.
                  const atTop = !animateFilter && i < 3;
                  const delayMs = isNewlyLoaded ? ((i % PAGE_SIZE) * 40) : Math.min(i, 4) * 30;
                  return (
                    <RowLink
                      key={item.key}
                      href={href}
                      external={item.external}
                      reveal={!animateFilter && !atTop}
                      style={animateFilter || atTop ? { animationDelay: `${delayMs}ms` } : undefined}
                      className={`group py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 transition-colors hover:bg-card/50 -mx-3 px-3 rounded-xl ${
                        animateFilter ? 'filter-in' : atTop ? 'hero-in' : ''
                      }`}
                    >
                      <div className="sm:w-44 shrink-0 font-mono text-xs text-muted flex flex-wrap sm:flex-col gap-x-2.5 gap-y-1">
                        <time dateTime={item.date}>{formatDate(lang, item.date)}</time>
                        {item.readingMinutes && (
                          <span className="text-subtle">{readingTimeLabel(lang, item.readingMinutes)}</span>
                        )}
                        {kinds.length > 1 && !kinds.includes(filter as PostKind) && (
                          <span className="text-[11px] text-accent font-medium">{KIND_LABEL[item.kind][lang]}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="text-lg sm:text-xl font-semibold leading-snug text-ink group-hover:text-accent transition-colors">
                          {item.title}
                          {item.external && (
                            <>
                              {' '}
                              <ArrowUpRight className="inline w-4 h-4 align-[-2px] text-subtle" aria-hidden />
                            </>
                          )}
                        </h2>
                        {item.summary && (
                          <p className="mt-1.5 text-sm leading-relaxed text-muted line-clamp-2">{item.summary}</p>
                        )}
                      </div>
                      {item.image && (
                        <div className="sm:w-48 shrink-0 overflow-hidden rounded-xl border border-line/80 bg-inset">
                          <Img
                            src={item.image}
                            alt=""
                            sizes="(min-width: 640px) 192px, calc(100vw - 40px)"
                            className="block w-full aspect-video object-cover transition-transform duration-300 ease-out-expo group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                    </RowLink>
                  );
                })}
              </div>

              {remaining > 0 && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className={`${secondaryBtn} text-sm`}
                  >
                    {t(`Load more (${remaining} left)`, `Daha fazla yükle (${remaining} kaldı)`)}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}
