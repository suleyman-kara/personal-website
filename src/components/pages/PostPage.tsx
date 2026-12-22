import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROFILE_DATA } from '@/data/portfolioData';
import type { Post, SeriesPart } from '@/lib/content';
import { KIND_LABEL, SERIES_LABEL, SITE_URL, absoluteUrl, formatDate, localePath, otherLang, readingTimeLabel, tagPath, type Lang } from '@/lib/site';
import Img from '../Img';
import YouTubeEmbed from '../YouTubeEmbed';
import LangLink from '../LangLink';
import PostEnhancements from '../PostEnhancements';
import { badge, card, lift, nudgeLeft, nudgeRight } from '../styles';

type Neighbor = Pick<Post, 'slug' | 'title'> | null;

/** Tells search engines this page is an article, who wrote it and when. */
function postJsonLd(lang: Lang, post: Post) {
  const url = absoluteUrl(localePath(lang, `/blog/${post.slug}/`));
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    ...(post.cover ? { image: absoluteUrl(post.cover) } : {}),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: lang,
    url,
    mainEntityOfPage: url,
    author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: PROFILE_DATA.name, url: `${SITE_URL}/` },
    ...(post.tags.length ? { keywords: post.tags.join(', ') } : {}),
    ...(post.series
      ? { isPartOf: { '@type': 'CreativeWorkSeries', name: SERIES_LABEL[post.series]?.[lang] ?? post.series }, position: post.part }
      : {}),
  };
}

export default function PostPage({
  lang,
  post,
  html,
  older,
  newer,
  otherExists,
  series,
  sharedTags,
  project,
}: {
  lang: Lang;
  post: Post;
  html: string;
  older: Neighbor;
  newer: Neighbor;
  otherExists: boolean;
  /** All parts of this post's series, in order; empty when it is on its own. */
  series: SeriesPart[];
  /** Tags that at least one other post has too: only those are worth a link. */
  sharedTags: string[];
  /** The project this post is about. */
  project: { id: string; name: string } | null;
}) {
  const t = (en: string, tr: string) => (lang === 'en' ? en : tr);
  const postHref = (slug: string) => localePath(lang, `/blog/${slug}/`);
  const other = otherLang(lang);

  return (
    <article className="max-w-3xl mx-auto px-5 pt-10 sm:pt-14 pb-16 sm:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd(lang, post)).replace(/</g, '\\u003c') }}
      />
      <Link href={localePath(lang, '/blog/')} className="hero-in group inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent transition-colors">
        <ArrowLeft className={`w-4 h-4 ${nudgeLeft}`} /> {t('All posts', 'Tüm yazılar')}
      </Link>

      <header className="hero-in mt-8" style={{ animationDelay: '40ms' }}>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
          <span className={`${badge} font-medium px-2.5 py-1 text-xs`}>{KIND_LABEL[post.kind][lang]}</span>
          <time dateTime={post.date} className="text-subtle">
            {formatDate(lang, post.date)}
          </time>
          {post.kind === 'article' && <span className="text-subtle">· {readingTimeLabel(lang, post.readingMinutes)}</span>}
          {post.updated && (
            <span className="text-subtle">
              · {t('Updated', 'Güncellendi:')} <time dateTime={post.updated}>{formatDate(lang, post.updated)}</time>
            </span>
          )}
        </div>
        <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">{post.title}</h1>
        <p className="mt-5 text-lg sm:text-xl leading-relaxed text-muted">{post.summary}</p>
        {otherExists && (
          <p className="mt-5 text-sm text-subtle">
            <LangLink lang={other} href={localePath(other, `/blog/${post.slug}/`)} className="font-medium text-accent hover:underline">
              {lang === 'en' ? 'Bu yazının Türkçesi de var.' : 'This post is also available in English.'}
            </LangLink>
          </p>
        )}
      </header>

      {post.youtube ? (
        <div className="hero-in mt-10" style={{ animationDelay: '100ms' }}>
          <YouTubeEmbed id={post.youtube} title={post.title} lang={lang} />
        </div>
      ) : (
        post.cover && (
          <figure className="hero-in mt-10 overflow-hidden rounded-2xl border border-line/80" style={{ animationDelay: '100ms' }}>
            <Img src={post.cover} alt="" sizes="(min-width: 768px) 728px, calc(100vw - 42px)" priority className="block w-full h-auto" />
          </figure>
        )
      )}

      {series.length > 1 && (
        <nav
          aria-label={t('Posts in this series', 'Serideki yazılar')}
          className="hero-in mt-8 rounded-2xl bg-card border border-line/80 px-4 py-3.5"
          style={{ animationDelay: '120ms' }}
        >
          <div className="font-mono text-[11px] font-medium text-accent mb-2">
            {SERIES_LABEL[post.series!]?.[lang] ?? post.series} · {t('Part', 'Bölüm')} {post.part}/{series.length}
          </div>
          <ol className="space-y-1.5 text-sm leading-snug">
            {series.map((p) => (
              <li key={p.slug} className="flex gap-2.5">
                <span className="font-mono text-xs leading-5 text-subtle">{p.part}</span>
                {p.slug === post.slug ? (
                  <span aria-current="page" className="font-medium text-ink">
                    {p.title}
                  </span>
                ) : (
                  <Link href={postHref(p.slug)} className="text-muted hover:text-accent transition-colors">
                    {p.title}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      <PostEnhancements lang={lang} />

      <div className="hero-in prose-post mt-10" style={{ animationDelay: '160ms' }} dangerouslySetInnerHTML={{ __html: html }} />

      {project && (
        <p className="mt-12 text-[15px] text-muted">
          {t('This post is about ', 'Bu yazının projesi: ')}
          <Link href={localePath(lang, `/projects/${project.id}/`)} className="font-medium text-accent hover:underline">
            {project.name}
          </Link>
          {t('. The project page has the full picture.', '. Bütün resim proje sayfasında.')}
        </p>
      )}

      {post.tags.length > 0 && (
        <ul className={`${project ? 'mt-6' : 'mt-10'} flex flex-wrap gap-2`} aria-label={t('Tags', 'Etiketler')}>
          {post.tags.map((tag) => {
            const chipClass = 'inline-flex items-center rounded-full bg-chip text-muted text-xs font-medium px-2.5 py-1';
            return (
              <li key={tag}>
                {sharedTags.includes(tag) ? (
                  <Link href={tagPath(lang, tag)} className={`${chipClass} hover:text-accent transition-colors`}>
                    #{tag}
                  </Link>
                ) : (
                  <span className={chipClass}>#{tag}</span>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {(older || newer) && (
        <nav aria-label={t('More posts', 'Diğer yazılar')} className="mt-16 pt-8 border-t border-line/70 grid sm:grid-cols-2 gap-4">
          {older ? (
            <Link href={postHref(older.slug)} data-glow className={`group ${card} ${lift} p-5 block`}>
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                <ArrowLeft className={`w-3.5 h-3.5 ${nudgeLeft}`} /> {t('Older post', 'Önceki yazı')}
              </span>
              <span className="mt-1.5 block font-semibold text-ink">{older.title}</span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {newer && (
            <Link href={postHref(newer.slug)} data-glow className={`group ${card} ${lift} p-5 block sm:text-right`}>
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                {t('Newer post', 'Sonraki yazı')} <ArrowRight className={`w-3.5 h-3.5 ${nudgeRight}`} />
              </span>
              <span className="mt-1.5 block font-semibold text-ink">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
