'use client';

import { useState } from 'react';
import { Award, ChevronDown, Github, Globe, Trophy } from 'lucide-react';
import { COMPETITIONS, EXPERIENCES, PROFILE_DATA, SKILL_GROUPS, pickText } from '@/data/portfolioData';
import { rv } from '@/motion';
import GithubActivity from '@/GithubActivity';
import type { Lang } from '@/lib/site';
import Img from '../Img';
import { SectionHeader } from '../ui';
import { card, chip } from '../styles';

const SECTIONS = [
  { id: 'experience', en: 'Experience', tr: 'Deneyim' },
  { id: 'skills', en: 'Skills', tr: 'Beceriler' },
  { id: 'github', en: 'GitHub', tr: 'GitHub' },
  { id: 'awards', en: 'Awards', tr: 'Dereceler' },
  { id: 'education', en: 'Education', tr: 'Eğitim' },
];
const anchor = 'scroll-mt-28 md:scroll-mt-20';

export default function AboutPage({ lang }: { lang: Lang }) {
  const t = (en: string, tr: string) => (lang === 'en' ? en : tr);
  const [openExp, setOpenExp] = useState<Record<string, boolean>>({});
  const toggleExp = (id: string) => setOpenExp((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <section className="max-w-6xl mx-auto px-5 pt-16 sm:pt-24">
        <div className="hero-in max-w-3xl">
          <div className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent mb-3">{t('About', 'Hakkımda')}</div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">{PROFILE_DATA.title[lang]}</h1>
          <p className="mt-4 text-lg text-muted leading-relaxed">{PROFILE_DATA.summary[lang]}</p>
        </div>
        <nav aria-label={t('On this page', 'Bu sayfada')} style={{ animationDelay: '70ms' }} className="hero-in mt-8 flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full bg-chip border border-line/60 text-muted hover:text-accent hover:border-line-strong text-xs font-mono font-medium px-3.5 py-1.5 transition-colors"
            >
              {t(s.en, s.tr)}
            </a>
          ))}
        </nav>
      </section>

      {/* EXPERIENCE: compact summary cards with on-demand details */}
      <section id="experience" className={`max-w-6xl mx-auto px-5 py-14 sm:py-20 ${anchor}`}>
        <SectionHeader
          eyebrow={t('Experience', 'Deneyim')}
          title={t('Where I’ve worked', 'Çalıştığım yerler')}
          desc={t(
            'Internship, team and freelance work across ML, backend and web.',
            'ML, backend ve web alanlarında staj, takım ve freelance işler.',
          )}
        />
        <div className="space-y-4">
          {EXPERIENCES.map((exp) => {
            const expanded = !!openExp[exp.id];
            const bullets = exp.bullets[lang];
            const extraCount = Math.max(0, bullets.length - 1);
            return (
              <article key={exp.id} {...rv} data-glow className={`${card} p-5 sm:p-6`}>
                <div className="flex flex-col lg:flex-row lg:items-start gap-5">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-xs text-subtle">{exp.period[lang]}</span>
                      <span className="text-faint">·</span>
                      <span className="font-mono text-xs text-muted">{exp.type[lang]}</span>
                      <span className="text-faint">·</span>
                      <span className="font-mono text-xs text-subtle">{exp.location[lang]}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="text-lg sm:text-xl font-semibold text-ink">{exp.role[lang]}</h3>
                      <span className="text-accent font-medium text-sm">@ {exp.company}</span>
                    </div>
                    {exp.mentors && <p className="mt-1 text-xs text-subtle">{exp.mentors[lang]}</p>}

                    <p className="mt-3 text-sm leading-relaxed text-muted">{bullets[0]}</p>

                    {expanded && extraCount > 0 && (
                      <ul className="filter-in mt-3 pt-3 border-t border-line/60 space-y-2 text-sm leading-relaxed text-body">
                        {bullets.slice(1).map((b, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                      {extraCount > 0 && (
                        <button
                          type="button"
                          onClick={() => toggleExp(exp.id)}
                          aria-expanded={expanded}
                          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                        >
                          {expanded
                            ? t('Hide details', 'Ayrıntıları gizle')
                            : t(`Show details (+${extraCount})`, `Ayrıntıları gör (+${extraCount})`)}
                          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                      {exp.liveUrl && (
                        <a href={exp.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-accent transition-colors">
                          <Globe className="w-3.5 h-3.5" /> {t('Live site', 'Canlı site')}
                        </a>
                      )}
                      {exp.repoUrl && (
                        <a href={exp.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-accent transition-colors">
                          <Github className="w-3.5 h-3.5" /> Repo
                        </a>
                      )}
                      <div className="flex flex-wrap gap-1.5 sm:ml-auto">
                        {exp.tags.slice(0, 4).map((tag, ti) => (
                          <span key={ti} className={chip}>
                            {pickText(tag, lang)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {exp.image && (
                    <a
                      href={exp.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="lg:w-56 shrink-0 block overflow-hidden rounded-xl border border-line/80 bg-inset"
                    >
                      <Img
                        src={`/${exp.image}`}
                        alt={t(`${exp.company} website`, `${exp.company} web sitesi`)}
                        sizes="(min-width: 1024px) 224px, calc(100vw - 82px)"
                        className="block w-full aspect-[16/10] object-cover object-top"
                      />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className={`bg-band border-y border-line/70 ${anchor}`}>
        <div className="max-w-6xl mx-auto px-5 py-14 sm:py-20">
          <SectionHeader eyebrow={t('Skills', 'Beceriler')} title={t('Technical stack', 'Teknik yetkinlikler')} />
          <div className="grid md:grid-cols-2 gap-4">
            {SKILL_GROUPS.map((g) => (
              <div key={g.code} {...rv} data-glow className={`${card} p-5`}>
                <h3 className="text-sm font-semibold text-ink mb-3">{g.title[lang]}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {g.skills.map((s) => (
                    <span key={s} className={chip}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div id="github" className={`mt-4 ${anchor}`}>
            <GithubActivity lang={lang} profileUrl={PROFILE_DATA.github} cardClass={card} />
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section id="awards" className={`max-w-6xl mx-auto px-5 py-14 sm:py-20 ${anchor}`}>
        <SectionHeader eyebrow={t('Competitions', 'Yarışmalar')} title={t('Awards & events', 'Dereceler ve etkinlikler')} />
        <div className="grid md:grid-cols-2 gap-4">
          {COMPETITIONS.map((c, i) => (
            <div key={i} {...rv} data-glow className={`${card} p-5 flex gap-3.5 ${c.highlight ? 'border-accent/40' : ''}`}>
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${c.highlight ? 'bg-[#C2410C] text-white dark:bg-[#F59E0B] dark:text-[#0B0D14]' : 'bg-chip text-subtle'}`}>
                {c.highlight ? <Trophy className="w-4 h-4" /> : <Award className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <div className="font-mono text-xs text-subtle">{typeof c.date === 'string' ? c.date : c.date[lang]}</div>
                <h3 className="mt-0.5 text-base font-semibold text-ink leading-snug">{c.title[lang]}</h3>
                <p className="mt-1 text-sm text-muted">{c.result[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION & COMMUNITY: unified compact 3-column hairline strip */}
      <section id="education" className={`bg-band border-t border-line/70 ${anchor}`}>
        <div className="max-w-6xl mx-auto px-5 py-14 sm:py-20">
          <SectionHeader eyebrow={t('Background', 'Geçmiş')} title={t('Education & community', 'Eğitim ve topluluk')} />
          <div
            {...rv}
            data-glow
            className={`${card} grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line/80 overflow-hidden`}
          >
            <div className="p-5 sm:p-6">
              <div className="font-mono text-xs text-accent font-medium">01 · {t('Education', 'Eğitim')}</div>
              <h3 className="mt-2.5 text-base font-semibold text-ink">{PROFILE_DATA.education.school[lang]}</h3>
              <p className="mt-0.5 text-sm text-muted">{PROFILE_DATA.education.degree[lang]}</p>
              <div className="mt-3 pt-3 border-t border-line/60 flex items-center justify-between text-xs font-mono">
                <span className="text-subtle">{PROFILE_DATA.education.period[lang]}</span>
                <span className="font-semibold text-ink">GPA {PROFILE_DATA.education.gpa}</span>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <div className="font-mono text-xs text-accent font-medium">02 · {t('Languages', 'Diller')}</div>
              <ul className="mt-3 divide-y divide-line/60 text-sm">
                <li className="py-2 first:pt-0 flex items-center justify-between">
                  <span className="text-body">{t('Turkish', 'Türkçe')}</span>
                  <span className="font-mono text-xs font-medium text-ink">{t('Native', 'Ana dil')}</span>
                </li>
                <li className="py-2 last:pb-0 flex items-center justify-between">
                  <span className="text-body">{t('English', 'İngilizce')}</span>
                  <span className="font-mono text-xs font-medium text-ink">{t('C1 Advanced', 'C1 İleri')}</span>
                </li>
              </ul>
            </div>

            <div className="p-5 sm:p-6">
              <div className="font-mono text-xs text-accent font-medium">03 · {t('Community', 'Topluluk')}</div>
              <ul className="mt-3 divide-y divide-line/60 text-sm">
                <li className="py-2 first:pt-0 flex items-center justify-between gap-3">
                  <span className="font-medium text-ink">CENGA</span>
                  <span className="text-xs text-muted text-right">{t('Social Events Coordinator', 'Sosyal Etkinlikler Koor.')}</span>
                </li>
                <li className="py-2 flex items-center justify-between gap-3">
                  <span className="font-medium text-ink">TEMA</span>
                  <span className="text-xs text-muted text-right">{t('Volunteer (5 yrs, inactive)', 'Gönüllü (5 yıl, pasif)')}</span>
                </li>
                <li className="py-2 last:pb-0 flex items-center justify-between gap-3">
                  <span className="font-medium text-ink">Kaggle</span>
                  <a href={PROFILE_DATA.kaggle} target="_blank" rel="noreferrer" className="font-mono text-xs font-medium text-accent hover:underline">
                    @sleymankara
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
