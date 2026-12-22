import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Github, Globe, Terminal } from 'lucide-react';
import { PROJECTS, pickText, type ProjectItem } from '@/data/portfolioData';
import { formatDate, localePath, type Lang } from '@/lib/site';
import Img from '../Img';
import { badge, card, chip, lift, nudgeLeft, nudgeRight, nudgeUpRight, primaryBtn, secondaryBtn } from '../styles';

const CATEGORY: Record<ProjectItem['category'], { en: string; tr: string }> = {
  ml: { en: 'Machine Learning', tr: 'Makine Öğrenmesi' },
  web: { en: 'Web & Full-Stack', tr: 'Web & Full-Stack' },
  systems: { en: 'Systems & Automation', tr: 'Sistem & Otomasyon' },
};

export default function ProjectDetail({
  lang,
  project: p,
  posts,
}: {
  lang: Lang;
  project: ProjectItem;
  /** Published posts about this project, in reading order. */
  posts: { slug: string; title: string; date: string }[];
}) {
  const t = (en: string, tr: string) => (lang === 'en' ? en : tr);
  const i = PROJECTS.findIndex((x) => x.id === p.id);
  const prev = i > 0 ? PROJECTS[i - 1] : null;
  const next = i < PROJECTS.length - 1 ? PROJECTS[i + 1] : null;
  const story = p.story && [
    { title: t('The problem', 'Sorun'), text: p.story.problem[lang] },
    { title: t('What I decided', 'Nasıl çözdüm'), text: p.story.approach[lang] },
    { title: t('How it turned out', 'Ne çıktı'), text: p.story.outcome[lang] },
  ];
  const projectHref = (x: ProjectItem) => localePath(lang, `/projects/${x.id}/`);

  return (
    <article className="max-w-3xl mx-auto px-5 pt-10 sm:pt-14 pb-16 sm:pb-24">
      <Link href={localePath(lang, '/projects/')} className="hero-in group inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent transition-colors">
        <ArrowLeft className={`w-4 h-4 ${nudgeLeft}`} /> {t('All projects', 'Tüm projeler')}
      </Link>

      <header className="hero-in mt-8" style={{ animationDelay: '40ms' }}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          {p.badge && <span className={`${badge} font-medium px-3 py-1 text-xs`}>{p.badge[lang]}</span>}
          <span className="text-subtle">{p.period[lang]}</span>
        </div>
        <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight text-ink">{p.name}</h1>
        <p className="mt-5 text-lg sm:text-xl leading-relaxed text-muted">{p.summary[lang]}</p>
        {p.status && (
          <p className="mt-6 rounded-xl bg-inset border border-line px-4 py-3 text-[15px] leading-relaxed text-body">
            <span className="font-semibold text-ink">
              {p.status === 'paused' ? t('Paused, to be updated.', 'Pasif, güncellenecek.') : t('Discontinued.', 'İptal edildi.')}
            </span>{' '}
            {p.status === 'paused'
              ? t(
                  'I’m not working on this project right now and its plans are changing. This page describes the latest version.',
                  'Bu proje üzerinde şu an çalışmıyorum, planları değişiyor. Bu sayfa son sürümü anlatıyor.',
                )
              : t(
                  'I ended this project and no longer work on it. The code is still on GitHub.',
                  'Bu projeyi sonlandırdım, üzerinde artık çalışmıyorum. Kodu GitHub’da duruyor.',
                )}
          </p>
        )}
        {(p.liveUrl || p.repoUrl || p.links) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noreferrer" className={p.status ? secondaryBtn : primaryBtn}>
                <Globe className="w-4 h-4" /> {t('Live site', 'Canlı site')} <ArrowUpRight className={`w-4 h-4 ${nudgeUpRight}`} />
              </a>
            )}
            {p.links?.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className={secondaryBtn}>
                <Download className="w-4 h-4" /> {pickText(l.label, lang)} <ArrowUpRight className={`w-4 h-4 ${nudgeUpRight}`} />
              </a>
            ))}
            {p.repoUrl && (
              <a href={p.repoUrl} target="_blank" rel="noreferrer" className={secondaryBtn}>
                <Github className="w-4 h-4" /> GitHub <ArrowUpRight className={`w-4 h-4 ${nudgeUpRight}`} />
              </a>
            )}
          </div>
        )}
      </header>

      {p.image && (
        <figure className="hero-in mt-10 overflow-hidden rounded-2xl border border-line/80" style={{ animationDelay: '100ms' }}>
          <Img
            src={`/${p.image}`}
            alt={p.imageAlt?.[lang] ?? t(`${p.name} screenshot`, `${p.name} ekran görüntüsü`)}
            sizes="(min-width: 768px) 728px, calc(100vw - 42px)"
            priority
            className="block w-full h-auto"
          />
        </figure>
      )}

      {p.metrics && (
        <dl className="hero-in mt-10 grid grid-cols-2 sm:grid-cols-3 gap-5 rounded-2xl bg-inset border border-line/60 p-5 sm:p-6" style={{ animationDelay: '140ms' }}>
          {p.metrics.map((m, k) => (
            <div key={k}>
              <dt className="font-mono text-xs text-subtle">{m.label[lang]}</dt>
              <dd className="mt-1 font-semibold text-ink">{pickText(m.value, lang)}</dd>
            </div>
          ))}
        </dl>
      )}

      {story && (
        <section className="hero-in mt-12 border-y border-line/80 divide-y divide-line/80" style={{ animationDelay: '170ms' }}>
          {story.map((s) => (
            <div key={s.title} className="py-6 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-6">
              <h2 className="text-base font-semibold text-ink">{s.title}</h2>
              <p className="mt-2 sm:mt-0 text-[17px] leading-relaxed">{s.text}</p>
            </div>
          ))}
        </section>
      )}

      <section className="hero-in mt-12" style={{ animationDelay: '170ms' }}>
        <h2 className="text-xl font-semibold text-ink">{t('Highlights', 'Öne çıkanlar')}</h2>
        <ul className="mt-5 space-y-4 text-[17px] leading-relaxed">
          {p.bullets[lang].map((b, k) => (
            <li key={k} className="flex gap-3.5">
              <span className="mt-[11px] w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        {p.agentNote && (
          <div className="mt-8 flex gap-3 rounded-xl bg-accent/5 dark:bg-accent/[0.08] text-[15px] leading-relaxed text-body p-4">
            <Terminal className="w-4 h-4 text-accent shrink-0 mt-1" />
            <span>{p.agentNote[lang]}</span>
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold text-ink">{t('Tech', 'Teknolojiler')}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className={chip}>{CATEGORY[p.category][lang]}</span>
          {p.tech.map((x) => (
            <span key={x} className={chip}>
              {x}
            </span>
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-ink">{t('Posts about this project', 'Bu proje hakkında yazılar')}</h2>
          <ul className="mt-4 border-y border-line/80 divide-y divide-line/80">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={localePath(lang, `/blog/${post.slug}/`)} className="group flex flex-col sm:flex-row sm:items-baseline gap-x-6 gap-y-1 py-3.5">
                  <time dateTime={post.date} className="sm:w-24 shrink-0 font-mono text-xs text-subtle">
                    {formatDate(lang, post.date)}
                  </time>
                  <span className="font-medium text-ink group-hover:text-accent transition-colors">{post.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label={t('More projects', 'Diğer projeler')} className="mt-16 pt-8 border-t border-line/70 grid sm:grid-cols-2 gap-4">
        {prev ? (
          <Link href={projectHref(prev)} data-glow className={`group ${card} ${lift} p-5 block`}>
            <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
              <ArrowLeft className={`w-3.5 h-3.5 ${nudgeLeft}`} /> {t('Previous project', 'Önceki proje')}
            </span>
            <span className="mt-1.5 block font-semibold text-ink">{prev.name}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link href={projectHref(next)} data-glow className={`group ${card} ${lift} p-5 block sm:text-right`}>
            <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
              {t('Next project', 'Sonraki proje')} <ArrowRight className={`w-3.5 h-3.5 ${nudgeRight}`} />
            </span>
            <span className="mt-1.5 block font-semibold text-ink">{next.name}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
