'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Github, Globe } from 'lucide-react';
import { MINI_PROJECTS, PROJECTS } from '@/data/portfolioData';
import { rv, useSlidingPill } from '@/motion';
import { localePath, type Lang } from '@/lib/site';
import { SectionHeader } from '../ui';
import { card, chip, lift, nudgeRight, textLink } from '../styles';

type Filter = 'all' | 'ml' | 'web' | 'systems';

export default function ProjectsPage({ lang }: { lang: Lang }) {
  const t = (en: string, tr: string) => (lang === 'en' ? en : tr);
  const [filter, setFilter] = useState<Filter>('all');
  const [filterTouched, setFilterTouched] = useState(false);
  const filterPill = useSlidingPill<HTMLDivElement>(filter);

  // Projects with a screenshot come first so image cards share a row (sort is stable).
  const projects = PROJECTS.filter((p) => filter === 'all' || p.category === filter).sort(
    (a, b) => Number(!!b.image) - Number(!!a.image),
  );
  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t(`All (${PROJECTS.length})`, `Tümü (${PROJECTS.length})`) },
    { id: 'ml', label: t('Machine Learning', 'Makine Öğrenmesi') },
    { id: 'web', label: t('Web & Full-Stack', 'Web & Full-Stack') },
    { id: 'systems', label: t('Systems & Automation', 'Sistem & Otomasyon') },
  ];

  return (
    <section className="max-w-6xl mx-auto px-5 py-16 sm:py-24">
      <SectionHeader
        as="h1"
        eyebrow={t('Projects', 'Projeler')}
        title={t('Things I’ve built', 'Geliştirdiklerim')}
        desc={t(
          'Competition entries, products and tools, grouped by focus area.',
          'Yarışma projeleri, ürünler ve araçlar; odak alanına göre gruplandı.',
        )}
      />
      <div {...rv}>
        <div
          ref={filterPill.containerRef}
          className="relative flex flex-wrap sm:inline-flex gap-1 rounded-2xl sm:rounded-full bg-card border border-line p-1 mb-8 shadow-sm dark:shadow-none"
        >
          <span ref={filterPill.pillRef} aria-hidden className="seg-pill absolute left-0 top-0 rounded-full bg-ink" />
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                if (f.id === filter) return;
                setFilter(f.id);
                setFilterTouched(true);
              }}
              aria-pressed={filter === f.id}
              className={`relative px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                filter === f.id ? 'text-on-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Keyed by filter so a filter change re-mounts the cards with a quick fade-in. */}
      <div key={filter} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, i) => {
          const href = localePath(lang, `/projects/${p.id}/`);
          const extraTech = Math.max(0, p.tech.length - 3);
          return (
            <article
              key={p.id}
              {...(filterTouched ? {} : rv)}
              style={filterTouched ? { animationDelay: `${Math.min(i, 3) * 30}ms` } : undefined}
              data-glow
              className={`${card} p-5 flex flex-col min-w-0 ${lift} ${filterTouched ? 'filter-in' : ''}`}
            >
              {p.image && (
                <Link
                  href={href}
                  tabIndex={-1}
                  className="block -mx-5 -mt-5 mb-4 overflow-hidden rounded-t-2xl border-b border-line/80 bg-inset"
                >
                  <img
                    src={`/${p.image}`}
                    alt={t(`${p.name} screenshot`, `${p.name} ekran görüntüsü`)}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="block w-full aspect-[16/9] object-cover object-top"
                  />
                </Link>
              )}
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 min-w-0">
                {p.badge ? (
                  <span className="max-w-full rounded-full bg-accent/10 text-accent font-mono font-medium px-2.5 py-0.5 text-[11px] truncate">
                    {p.badge[lang]}
                  </span>
                ) : (
                  <span />
                )}
                <span className="font-mono text-[11px] text-subtle shrink-0">{p.period[lang]}</span>
              </div>

              <h2 className="mt-3 text-lg font-semibold text-ink leading-snug">
                <Link href={href} className="hover:text-accent transition-colors">
                  {p.name}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">{p.summary[lang]}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.slice(0, 3).map((x) => (
                  <span key={x} className={chip}>
                    {x}
                  </span>
                ))}
                {extraTech > 0 && <span className={chip}>+{extraTech}</span>}
              </div>

              <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-line/60">
                <Link href={href} className={textLink} aria-label={t(`${p.name} details`, `${p.name} ayrıntıları`)}>
                  {t('Details', 'Ayrıntılar')} <ArrowRight className={`w-3.5 h-3.5 ${nudgeRight}`} />
                </Link>
                <div className="flex items-center gap-3 text-xs font-medium text-subtle">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent transition-colors">
                      <Globe className="w-3.5 h-3.5" /> {t('Live', 'Canlı')}
                    </a>
                  )}
                  {p.repoUrl && (
                    <a href={p.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent transition-colors">
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <h2 {...rv} className="mt-16 mb-5 text-lg font-semibold text-ink">
        {t('Smaller projects', 'Diğer küçük projeler')}
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MINI_PROJECTS.map((m) => (
          <div key={m.name} {...rv} data-glow className={`${card} p-5 ${lift}`}>
            <div className="text-xs font-medium text-accent">{m.tech}</div>
            <div className="mt-1.5 font-semibold text-ink">{m.name}</div>
            <p className="mt-2 text-sm text-muted leading-relaxed">{m.desc[lang]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
