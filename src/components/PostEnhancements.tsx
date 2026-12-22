'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { prefersReducedMotion } from '@/motion';
import type { Lang } from '@/lib/site';

interface TocItem {
  id: string;
  text: string;
}

/**
 * Progressive enhancements for blog post pages:
 * 1. 2px top reading progress bar
 * 2. Lightbox for prose diagrams & images (click, or Enter / Space from the keyboard)
 * 3. Copy button on every fenced code block
 * 4. Compact heading jump bar (when >= 3 h2s) + back-to-top button
 */
export default function PostEnhancements({ lang }: { lang: Lang }) {
  const t = (en: string, tr: string) => (lang === 'en' ? en : tr);
  const bar = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [showTop, setShowTop] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [toc, setToc] = useState<TocItem[]>([]);

  // 1. Reading progress + Back-to-top visibility
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      // Written straight to the element: re-rendering on every scroll frame would be wasted work.
      if (bar.current) bar.current.style.transform = `scaleX(${pct})`;
      setShowTop(window.scrollY > 520);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // 2. Collect h2 TOC, wire image lightbox, and inject copy buttons on <pre>
  useEffect(() => {
    const prose = document.querySelector<HTMLElement>('.prose-post');
    if (!prose) return;

    // Heading jump links (h2[id])
    const headings = Array.from(prose.querySelectorAll<HTMLHeadingElement>('h2[id]'))
      .map((h) => ({ id: h.id, text: (h.textContent ?? '').trim() }))
      .filter((h) => h.id && h.text);
    setToc(headings.length >= 3 ? headings : []);

    // Image zoom. The <img> goes inside a real button, so it is reachable and named for everyone.
    // Images that are already links keep their link.
    const imgs = Array.from(prose.querySelectorAll<HTMLImageElement>('img')).filter((img) => !img.closest('a, button'));
    const cleanups: (() => void)[] = [];
    for (const img of imgs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'zoom-btn';
      btn.setAttribute('aria-label', `${lang === 'en' ? 'Enlarge image' : 'Görseli büyüt'}: ${img.alt}`);
      btn.setAttribute('aria-haspopup', 'dialog');
      // `src` is the original file; the page itself shows a smaller copy.
      const open = () => setLightbox({ src: img.src, alt: img.alt || '' });
      btn.addEventListener('click', open);
      img.replaceWith(btn);
      btn.append(img);
      cleanups.push(() => {
        btn.removeEventListener('click', open);
        btn.replaceWith(img);
      });
    }

    // Code block copy buttons
    const copyLabel = lang === 'en' ? 'Copy' : 'Kopyala';
    const copiedLabel = lang === 'en' ? 'Copied ✓' : 'Kopyalandı ✓';
    const pres = Array.from(prose.querySelectorAll<HTMLPreElement>('pre'));
    for (const pre of pres) {
      if (pre.querySelector('.code-copy-btn')) continue;
      pre.style.position = 'relative';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-copy-btn';
      btn.textContent = copyLabel;
      btn.setAttribute('aria-label', copyLabel);
      let timer: number | undefined;
      const onCopy = async () => {
        const code = pre.querySelector('code')?.textContent ?? pre.textContent ?? '';
        try {
          await navigator.clipboard.writeText(code.trimEnd());
          btn.textContent = copiedLabel;
          btn.setAttribute('aria-label', copiedLabel);
          btn.dataset.copied = 'true';
          window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            btn.textContent = copyLabel;
            btn.setAttribute('aria-label', copyLabel);
            delete btn.dataset.copied;
          }, 1800);
        } catch {
          /* clipboard unavailable */
        }
      };
      btn.addEventListener('click', onCopy);
      pre.appendChild(btn);
      cleanups.push(() => {
        window.clearTimeout(timer);
        btn.removeEventListener('click', onCopy);
        btn.remove();
      });
    }

    return () => {
      for (const fn of cleanups) fn();
    };
  }, [lang]);

  // 3. A modal <dialog> brings Escape, the focus trap and returning focus to the image with it.
  useEffect(() => {
    if (lightbox) dialog.current?.showModal();
  }, [lightbox]);

  return (
    <>
      {/* 2px reading progress bar */}
      <div
        aria-hidden
        className="fixed top-0 left-0 right-0 z-50 h-[2px] pointer-events-none bg-transparent"
      >
        <div
          ref={bar}
          className="h-full bg-accent origin-left will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Compact on-page heading jump bar (rendered right above prose when >= 3 h2s) */}
      {toc.length >= 3 && (
        <nav
          aria-label={t('On this page', 'Bu yazıda')}
          className="hero-in mt-8 rounded-2xl bg-card border border-line/80 px-4 py-3.5"
          style={{ animationDelay: '130ms' }}
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-medium mb-2">
            {t('Jump to section', 'Bölümlere atla')}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-muted hover:text-accent transition-colors leading-relaxed"
              >
                {item.text}
              </a>
            ))}
          </div>
        </nav>
      )}

      {/* Back to top floating pill */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}
        aria-label={t('Back to top', 'Yukarı çık')}
        tabIndex={showTop ? undefined : -1}
        aria-hidden={!showTop}
        className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 rounded-full bg-card/90 backdrop-blur-md border border-line hover:border-line-strong text-ink text-xs font-medium px-3.5 py-2 shadow-lg transition-[opacity,transform,border-color] duration-200 ease-out-expo ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-3.5 h-3.5 text-accent" />
        <span className="hidden sm:inline">{t('Top', 'Yukarı')}</span>
      </button>

      {/* Lightbox modal */}
      {lightbox && (
        <dialog
          ref={dialog}
          aria-label={lightbox.alt || t('Enlarged image', 'Büyütülmüş görsel')}
          onClose={() => setLightbox(null)}
          onClick={() => dialog.current?.close()}
          className="fixed inset-0 m-0 w-screen h-dvh max-w-none max-h-none bg-black/85 backdrop-blur-sm p-4 sm:p-8 open:flex flex-col items-center justify-center gap-3 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={t('Close', 'Kapat')}
            className="fixed top-5 right-5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[82vh] w-auto h-auto rounded-xl border border-white/15 shadow-2xl cursor-default"
          />
          {lightbox.alt && (
            <p className="max-w-2xl text-center text-xs sm:text-sm text-white/75 leading-relaxed">
              {lightbox.alt}
            </p>
          )}
        </dialog>
      )}
    </>
  );
}
