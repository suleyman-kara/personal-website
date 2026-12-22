'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE_DATA, PROJECTS, pickText } from '@/data/portfolioData';
import { rv } from '@/motion';
import { HeroPhoto } from '@/fun';
import type { StreamItem } from '@/lib/content';
import { formatDate, localePath, readingTimeLabel, type Lang } from '@/lib/site';
import Img from '../Img';
import { SectionHeader } from '../ui';
import { badge, card, chip, lift, nudgeRight, nudgeUpRight, primaryBtn, secondaryBtn, textLink } from '../styles';

const WORKFLOW_STEPS = [
  {
    title: { en: 'Architecture & specs', tr: 'Mimari ve dokümantasyon' },
    desc: {
      en: 'I write down project rules, target metrics and changes, so it stays clear later why something was decided.',
      tr: 'Proje kurallarını, hedef metrikleri ve değişiklikleri yazıya döküyorum; bir kararın neden alındığı sonradan bulunabiliyor.',
    },
    tag: 'PathGuard · Servis Ağı',
  },
  {
    title: { en: 'End-to-end delivery', tr: 'Uçtan uca geliştirme' },
    desc: {
      en: 'ML pipelines, embedded firmware, Rust command-line tools, Next.js frontends: I take them from design to code and review.',
      tr: 'ML hatları, gömülü yazılım, Rust komut satırı araçları, Next.js arayüzleri: tasarımdan koda ve incelemeye kadar ilgileniyorum.',
    },
    tag: 'Python · Rust · TypeScript',
  },
  {
    title: { en: 'Verification', tr: 'Doğrulama ve test' },
    desc: {
      en: 'Database rules with RLS and triggers, leakage-safe ML validation, and Vitest / Jest / Rust test suites.',
      tr: 'RLS ve trigger ile veritabanı kuralları, sızıntısız ML doğrulaması ve Vitest / Jest / Rust test paketleri.',
    },
    tag: 'Supabase RLS · Stratified CV',
  },
  {
    title: { en: 'CI/CD & releases', tr: 'CI/CD ve sürümler' },
    desc: {
      en: 'GitHub Actions for PR pre-releases, label-driven semantic versions, scheduled rebuilds, and automated deploys.',
      tr: 'PR ön sürümleri, etiketle yönetilen semantik sürümler, zamanlanmış derlemeler ve otomatik yayın için GitHub Actions.',
    },
    tag: 'GitHub Actions · Cloudflare',
  },
];

const FEATURED = ['suiz', 'servis-agi', 'pathguard', 'dersim-hazir'];

export default function HomePage({ lang, articles }: { lang: Lang; articles: StreamItem[] }) {
  const t = (en: string, tr: string) => (lang === 'en' ? en : tr);
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const featured = FEATURED.map((id) => PROJECTS.find((p) => p.id === id)!).filter(Boolean);

  return (
    <>
      {/* HERO */}
      <section data-hero-light className="relative overflow-hidden">
        <div className="hero-light" />
        <div className="relative max-w-6xl mx-auto px-5 pt-12 sm:pt-20 pb-16 sm:pb-24 lg:pt-24">
          <div className="flex flex-col-reverse lg:flex-row lg:items-center gap-10 lg:gap-16">
            <div className="max-w-3xl">
              <h1 className="hero-in text-4xl min-[400px]:text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-[1.03] text-ink">
                {t('I build machine learning and web products', 'Makine öğrenmesi ve web ürünlerini')}{' '}
                <span className="font-serif italic font-normal text-accent">
                  {t('end to end.', 'uçtan uca geliştiriyorum.')}
                </span>
              </h1>
              <p className="hero-in mt-6 text-lg sm:text-xl text-muted leading-relaxed max-w-2xl" style={{ animationDelay: '70ms' }}>
                {PROFILE_DATA.summary[lang]}
              </p>
              <div className="hero-in mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: '140ms' }}>
                <Link href={localePath(lang, '/projects/')} className={primaryBtn}>
                  {t('View projects', 'Projeleri gör')} <ArrowRight className={`w-4 h-4 ${nudgeRight}`} />
                </Link>
                <a href={PROFILE_DATA.linkedin} target="_blank" rel="noreferrer" className={secondaryBtn}>
                  <Linkedin className="w-4 h-4" /> LinkedIn <ArrowUpRight className={`w-4 h-4 ${nudgeUpRight}`} />
                </a>
                <a href={PROFILE_DATA.github} target="_blank" rel="noreferrer" className={secondaryBtn}>
                  <Github className="w-4 h-4" /> GitHub <ArrowUpRight className={`w-4 h-4 ${nudgeUpRight}`} />
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full text-muted hover:text-accent text-sm font-medium px-3 py-3 transition-colors"
                >
                  <span className="relative w-4 h-4" aria-hidden>
                    <Copy className={`absolute inset-0 w-4 h-4 transition-[opacity,transform] duration-200 ease-out-expo ${copied ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`} />
                    <Check className={`absolute inset-0 w-4 h-4 text-emerald-500 transition-[opacity,transform] duration-200 ease-out-expo ${copied ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
                  </span>
                  {copied ? t('Copied!', 'Kopyalandı!') : PROFILE_DATA.email}
                </button>
              </div>
              <div className="hero-in mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-subtle" style={{ animationDelay: '210ms' }}>
                <a href="#contact" className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
                  <Briefcase className="w-4 h-4" /> {t('Open to Summer 2027 internships', '2027 yaz stajına açığım')}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> {PROFILE_DATA.location[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" /> {PROFILE_DATA.education.school[lang]}
                </span>
              </div>
            </div>
            <HeroPhoto src="/profile.jpg" alt={PROFILE_DATA.name} lang={lang} className="hero-in" style={{ animationDelay: '100ms' }} />
          </div>

          {/* Highlights: unified 4-column hairline stat strip */}
          <div
            data-glow
            className={`hero-in mt-16 ${card} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line/80 overflow-hidden`}
            style={{ animationDelay: '260ms' }}
          >
            {PROFILE_DATA.systemMetrics.map((m, i) => (
              <div key={m.code} className="p-5 sm:p-6 flex flex-col justify-between">
                <div className="font-mono text-xs text-muted flex items-baseline gap-1.5 leading-snug">
                  <span className="text-accent font-semibold shrink-0">0{i + 1}</span>
                  <span className="text-faint shrink-0">·</span>
                  <span>{m.label[lang]}</span>
                </div>
                <div className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-ink tabular-nums">
                  {pickText(m.value, lang)}
                </div>
                <div className="mt-1.5 text-xs text-subtle leading-relaxed">{m.sub[lang]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS: asymmetric showcase (1 wide lead + 3 side by side) */}
      <section className="bg-band border-y border-line/70">
        <div className="max-w-6xl mx-auto px-5 py-16 sm:py-24">
          <SectionHeader eyebrow={t('Projects', 'Projeler')} title={t('Featured projects', 'Öne çıkan projeler')} />
          {featured[0] && (() => {
            const lead = featured[0];
            const href = localePath(lang, `/projects/${lead.id}/`);
            return (
              <article {...rv} data-glow className={`${card} ${lift} overflow-hidden grid lg:grid-cols-12 mb-6`}>
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-medium text-subtle">01</span>
                    {lead.badge && (
                      <span className={`${badge} font-mono font-medium px-2.5 py-0.5 text-[11px]`}>
                        {lead.badge[lang]}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                    <Link href={href} className="hover:text-accent transition-colors">
                      {lead.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{lead.summary[lang]}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {lead.tech.slice(0, 4).map((tech) => (
                      <span key={tech} className={chip}>{tech}</span>
                    ))}
                  </div>
                  <div className="mt-auto pt-6">
                    <Link href={href} className={textLink} aria-label={t(`Explore project: ${lead.name}`, `Projeyi incele: ${lead.name}`)}>
                      {t('Explore project', 'Projeyi incele')} <ArrowRight className={`w-4 h-4 ${nudgeRight}`} />
                    </Link>
                  </div>
                </div>
                {lead.image && (
                  <Link
                    href={href}
                    tabIndex={-1}
                    aria-hidden
                    className="lg:col-span-7 block border-t lg:border-t-0 lg:border-l border-line/80 bg-inset overflow-hidden"
                  >
                    <Img
                      src={`/${lead.image}`}
                      alt=""
                      sizes="(min-width: 1024px) 648px, calc(100vw - 42px)"
                      className="block w-full h-full object-cover object-top"
                    />
                  </Link>
                )}
              </article>
            );
          })()}

          <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
            {featured.slice(1).map((p, idx) => {
              const href = localePath(lang, `/projects/${p.id}/`);
              return (
                <article key={p.id} {...rv} data-glow className={`${card} p-5 lg:p-6 flex flex-col min-w-0 ${lift}`}>
                  {p.image && (
                    <Link
                      href={href}
                      tabIndex={-1}
                      aria-hidden
                      className="block -mx-5 -mt-5 lg:-mx-6 lg:-mt-6 mb-5 overflow-hidden rounded-t-2xl border-b border-line/80 bg-inset"
                    >
                      <Img
                        src={`/${p.image}`}
                        alt=""
                        sizes="(min-width: 1112px) 354px, (min-width: 768px) 32vw, calc(100vw - 42px)"
                        className="block w-full aspect-[16/9] object-cover object-top"
                      />
                    </Link>
                  )}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-medium text-subtle">0{idx + 2}</span>
                    {p.badge && (
                      <span className={`min-w-0 truncate ${badge} font-mono font-medium px-2.5 py-0.5 text-[11px]`}>
                        {p.badge[lang]}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-ink">
                    <Link href={href} className="hover:text-accent transition-colors">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.summary[lang]}</p>
                  {!p.image && p.metrics && (
                    <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-inset border border-line/70 p-4">
                      {p.metrics.map((m, i) => (
                        <div key={i}>
                          <div className="text-xs font-medium text-muted">{m.label[lang]}</div>
                          <div className="mt-1 text-base font-semibold text-ink tabular-nums">{pickText(m.value, lang)}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto pt-5">
                    <Link href={href} className={textLink} aria-label={t(`Details: ${p.name}`, `Ayrıntılar: ${p.name}`)}>
                      {t('Details', 'Ayrıntılar')} <ArrowRight className={`w-4 h-4 ${nudgeRight}`} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          <div {...rv} className="mt-10">
            <Link href={localePath(lang, '/projects/')} className={`${secondaryBtn} text-sm`}>
              {t('All projects', 'Tüm projeler')} <ArrowRight className={`w-4 h-4 ${nudgeRight}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* LATEST WRITING: editorial row list (distinct rhythm from projects) */}
      {articles.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div {...rv} className="max-w-2xl">
              <div className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent mb-3">Blog</div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                {t('Latest ', 'Son ')}
                <span className="font-serif italic font-normal text-accent">{t('writing', 'yazılar')}</span>
              </h2>
            </div>
            <Link href={localePath(lang, '/blog/')} className={`${secondaryBtn} text-sm self-start sm:self-auto`}>
              {t('All posts', 'Tüm yazılar')} <ArrowRight className={`w-4 h-4 ${nudgeRight}`} />
            </Link>
          </div>

          <div className="border-y border-line/80 divide-y divide-line/80">
            {articles.map((a) => {
              const href = a.external ? a.href : localePath(lang, a.href);
              return (
                <Link
                  key={a.key}
                  href={href}
                  {...rv}
                  className="group py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 transition-colors hover:bg-card/50 -mx-3 px-3 rounded-xl"
                >
                  <div className="sm:w-44 shrink-0 font-mono text-xs text-muted flex sm:flex-col gap-2 sm:gap-1">
                    <time dateTime={a.date}>{formatDate(lang, a.date)}</time>
                    {a.readingMinutes && <span className="text-subtle">{readingTimeLabel(lang, a.readingMinutes)}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-semibold leading-snug text-ink group-hover:text-accent transition-colors">
                      {a.title}
                    </h3>
                    {a.summary && (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted line-clamp-2">{a.summary}</p>
                    )}
                  </div>
                  {a.image && (
                    <div className="sm:w-44 shrink-0 overflow-hidden rounded-xl border border-line/80 bg-inset">
                      <Img
                        src={a.image}
                        alt=""
                        sizes="(min-width: 640px) 176px, calc(100vw - 40px)"
                        className="block w-full aspect-video object-cover transition-transform duration-300 ease-out-expo group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* ENGINEERING WORKFLOW */}
      <section id="workflow" className="bg-band border-y border-line/70 relative overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-5 py-16 sm:py-24">
          <div {...rv} className="max-w-2xl mb-12">
            <div className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent mb-3">{t('Engineering workflow', 'Geliştirme süreci')}</div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              {t('How I build and ', 'Fikirden canlıya ')}{' '}
              <span className="font-serif italic font-normal text-accent">
                {t('ship software', 'nasıl taşıyorum')}
              </span>
            </h2>
            <p className="mt-4 text-lg text-muted leading-relaxed">{PROFILE_DATA.agenticStatement[lang]}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORKFLOW_STEPS.map((s, i) => (
              <div key={i} {...rv} data-glow className={`${card} hover:border-line-strong transition-colors p-6`}>
                <div className="font-mono text-xs font-semibold text-accent">0{i + 1}</div>
                <h3 className="mt-3 text-lg font-semibold text-ink">{s.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc[lang]}</p>
                <div className="mt-4 font-mono text-[11px] text-subtle">{s.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-5 py-16 sm:py-24 scroll-mt-28 md:scroll-mt-16">
        <div {...rv} className="max-w-6xl mx-auto rounded-3xl bg-card border border-line px-5 sm:px-8 py-14 sm:py-20 text-center dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
          <div className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent mb-3">{t('Get in touch', 'İletişim')}</div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
            {t('Let’s work ', 'Birlikte ')}
            <span className="font-serif italic font-normal text-accent">{t('together', 'çalışalım')}</span>
          </h2>
          <p className="mt-4 text-lg text-muted max-w-xl mx-auto">
            {t(
              'Open to Summer 2027 internships and part-time/hybrid roles during the semester (Adana / remote).',
              '2027 yaz stajı ve dönem içi yarı zamanlı/hibrit pozisyonlara açığım (Adana / uzaktan).',
            )}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${PROFILE_DATA.email}`} className={`${primaryBtn} text-[13px] sm:text-base`}>
              <Mail className="w-4 h-4" /> {PROFILE_DATA.email}
            </a>
            <a href={PROFILE_DATA.linkedin} target="_blank" rel="noreferrer" className={secondaryBtn}>
              <Linkedin className="w-4 h-4" /> LinkedIn <ArrowUpRight className={`w-4 h-4 ${nudgeUpRight}`} />
            </a>
            <a href={PROFILE_DATA.github} target="_blank" rel="noreferrer" className={secondaryBtn}>
              <Github className="w-4 h-4" /> GitHub <ArrowUpRight className={`w-4 h-4 ${nudgeUpRight}`} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
