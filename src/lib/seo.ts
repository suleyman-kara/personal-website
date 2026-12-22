import type { Metadata } from 'next';
import { PROFILE_DATA } from '@/data/portfolioData';
import { imageAttrs } from './images';
import { existsIn } from './routes';
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteUrl, localePath, type Lang } from './site';

const OG_LOCALE: Record<Lang, string> = { en: 'en_US', tr: 'tr_TR' };
const SITE_NAME = PROFILE_DATA.name;

interface PageMeta {
  lang: Lang;
  /** Language-neutral path, e.g. '/projects/'. */
  path: string;
  /** Full title; pass `section` instead to get "Section | Süleyman Kara". */
  title?: string;
  section?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

export function pageMetadata(m: PageMeta): Metadata {
  const title = m.title ?? `${m.section} | ${SITE_NAME}`;
  const url = absoluteUrl(localePath(m.lang, m.path));
  const languages: Record<string, string> = {};
  const enExists = existsIn('en', m.path);
  const trExists = existsIn('tr', m.path);
  if (enExists) languages.en = absoluteUrl(localePath('en', m.path));
  if (trExists) languages.tr = absoluteUrl(localePath('tr', m.path));
  if (enExists && trExists) languages['x-default'] = languages.en;
  else languages['x-default'] = url;

  const isDefaultImage = !m.image;
  const image = m.image ?? DEFAULT_OG_IMAGE[m.lang];
  const { width, height } = isDefaultImage ? { width: 1200, height: 630 } : imageAttrs(image);
  const imageAlt =
    m.imageAlt ??
    (isDefaultImage
      ? m.lang === 'en'
        ? 'Süleyman Kara: I build machine learning and web products end to end.'
        : 'Süleyman Kara: Makine öğrenmesi ve web ürünlerini uçtan uca geliştiriyorum.'
      : title);
  const images = [
    {
      url: image,
      alt: imageAlt,
      ...(width && height ? { width, height } : {}),
    },
  ];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: m.description,
    alternates: {
      canonical: url,
      languages,
      types: {
        'application/rss+xml': [
          {
            url: localePath(m.lang, '/rss.xml'),
            title: m.lang === 'en' ? `${SITE_NAME} · Blog` : `${SITE_NAME} · Blog (Türkçe)`,
          },
        ],
      },
    },
    openGraph: {
      type: m.type ?? 'website',
      url,
      siteName: SITE_NAME,
      title,
      description: m.description,
      images,
      locale: OG_LOCALE[m.lang],
      alternateLocale: OG_LOCALE[m.lang === 'en' ? 'tr' : 'en'],
      ...(m.publishedTime ? { publishedTime: m.publishedTime } : {}),
      ...(m.modifiedTime ? { modifiedTime: m.modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: m.description,
      images: [image],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
        { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      ],
      apple: '/apple-touch-icon.png',
    },
    ...(m.noindex ? { robots: { index: false } } : {}),
  };
}
